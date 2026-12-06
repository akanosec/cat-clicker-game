import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState, SaveData } from '../types';
import { computeStats, upgradesById } from '../utils/upgrades';
import { startClickLoop, stopClickLoop } from '../utils/audio';

/** How long the cat keeps spinning (and the music keeps playing) after the last click. */
const SPIN_DURATION_MS = 2000;

interface GameStore extends GameState {
  incrementClicks: () => void;
  /** Pays out passive income for the time since the last payout. Returns the amount paid. */
  collectPassiveIncome: () => number;
  /** Returns true if the upgrade was bought. */
  purchaseUpgrade: (upgradeId: string) => boolean;
  resetGame: () => void;
}

const freshSave = (): SaveData => ({
  clicks: 0,
  lifetimeClicks: 0,
  firstClickTime: null,
  lastSaved: Date.now(),
  purchasedUpgradeIds: [],
});

const freshState = (): GameState => ({
  ...freshSave(),
  ...computeStats([]),
  isSpinning: false,
});

// --- Save-data validation -------------------------------------------------
// localStorage can hold anything (old formats, hand edits, corrupted data), so
// everything read from it is checked before use. Bad values fall back to defaults.

const isNonNegativeNumber = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0;

function sanitizeSave(raw: unknown): SaveData {
  const defaults = freshSave();
  if (typeof raw !== 'object' || raw === null) return defaults;
  const r = raw as Record<string, unknown>;

  const ids = Array.isArray(r.purchasedUpgradeIds) ? r.purchasedUpgradeIds : [];
  const purchasedUpgradeIds = [
    ...new Set(ids.filter((id): id is string => typeof id === 'string' && upgradesById.has(id))),
  ];

  return {
    clicks: isNonNegativeNumber(r.clicks) ? r.clicks : defaults.clicks,
    lifetimeClicks: isNonNegativeNumber(r.lifetimeClicks) ? r.lifetimeClicks : defaults.lifetimeClicks,
    firstClickTime: isNonNegativeNumber(r.firstClickTime) ? r.firstClickTime : null,
    // A timestamp in the future (clock change, edited save) would mean negative time away.
    lastSaved: isNonNegativeNumber(r.lastSaved) ? Math.min(r.lastSaved, Date.now()) : defaults.lastSaved,
    purchasedUpgradeIds,
  };
}

// --- Store ------------------------------------------------------------------

let spinTimeout: number | undefined;

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => {
      const stopSpinning = () => {
        window.clearTimeout(spinTimeout);
        stopClickLoop();
        set({ isSpinning: false });
      };

      /** Spins the cat and plays the music, and restarts the 2-second countdown to stop. */
      const spin = () => {
        startClickLoop();
        if (!get().isSpinning) set({ isSpinning: true });
        window.clearTimeout(spinTimeout);
        spinTimeout = window.setTimeout(stopSpinning, SPIN_DURATION_MS);
      };

      /** Adds income earned since lastSaved at the current rate, and moves lastSaved to now. */
      const payOutSinceLastSave = (now: number) => {
        const { lastSaved, clicksPerSecond } = get();
        const earned = (Math.max(0, now - lastSaved) / 1000) * clicksPerSecond;
        set((state) => ({
          clicks: state.clicks + earned,
          lifetimeClicks: state.lifetimeClicks + earned,
          lastSaved: now,
        }));
        return earned;
      };

      return {
        ...freshState(),

        incrementClicks: () => {
          const now = Date.now();
          set((state) => ({
            clicks: state.clicks + state.clicksPerClick,
            lifetimeClicks: state.lifetimeClicks + state.clicksPerClick,
            firstClickTime: state.firstClickTime ?? now,
          }));
          spin();
        },

        collectPassiveIncome: () => {
          // With no passive income there's nothing to pay, so skip the state
          // update (and the localStorage write that comes with it). A stale
          // lastSaved is harmless: buying an income upgrade resets it first.
          if (get().clicksPerSecond <= 0) return 0;
          // Passive income keeps the cat spinning, just like clicking does.
          spin();
          return payOutSinceLastSave(Date.now());
        },

        purchaseUpgrade: (upgradeId) => {
          const upgrade = upgradesById.get(upgradeId);
          const state = get();
          if (!upgrade) return false;
          if (state.purchasedUpgradeIds.includes(upgradeId)) return false;
          if (upgrade.requires && !state.purchasedUpgradeIds.includes(upgrade.requires)) return false;
          if (state.clicks < upgrade.cost) return false;

          // Pay out income at the old rate first, so the new rate only counts from now on.
          payOutSinceLastSave(Date.now());

          const purchasedUpgradeIds = [...get().purchasedUpgradeIds, upgradeId];
          set((s) => ({
            clicks: s.clicks - upgrade.cost,
            purchasedUpgradeIds,
            ...computeStats(purchasedUpgradeIds),
          }));
          return true;
        },

        resetGame: () => {
          stopSpinning();
          set(freshState());
        },
      };
    },
    {
      name: 'cat-clicker-storage',
      version: 1,
      partialize: (state): SaveData => ({
        clicks: state.clicks,
        lifetimeClicks: state.lifetimeClicks,
        firstClickTime: state.firstClickTime,
        lastSaved: state.lastSaved,
        purchasedUpgradeIds: state.purchasedUpgradeIds,
      }),
      migrate: (persisted, version) => {
        // Version 0 saved the full upgrade objects. Keep only the ids of the bought ones.
        if (version === 0 && typeof persisted === 'object' && persisted !== null) {
          const old = persisted as { upgrades?: unknown };
          const purchasedUpgradeIds = Array.isArray(old.upgrades)
            ? old.upgrades
                .filter((u) => typeof u === 'object' && u !== null && u.purchased === true)
                .map((u) => u.id)
            : [];
          return { ...persisted, purchasedUpgradeIds };
        }
        return persisted;
      },
      merge: (persisted, current) => {
        const save = sanitizeSave(persisted);
        return { ...current, ...save, ...computeStats(save.purchasedUpgradeIds) };
      },
    },
  ),
);
