/** Numbers derived from which upgrades are owned. Never saved; always recomputed. */
export interface Stats {
  clicksPerClick: number;
  clicksPerSecond: number;
}

/** Everything that gets written to localStorage. */
export interface SaveData {
  clicks: number;
  lifetimeClicks: number;
  firstClickTime: number | null;
  /** Last time passive income was paid out. Used to calculate offline earnings. */
  lastSaved: number;
  purchasedUpgradeIds: string[];
}

export interface GameState extends SaveData, Stats {
  isSpinning: boolean;
}

/**
 * An upgrade as defined in code. Only its id is saved when bought, so names,
 * costs, and effects can be changed here and every player picks them up.
 */
export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  requires?: string;
  level: number;
  /** Returns the new stats after this upgrade. Applied in list order. */
  effect: (stats: Stats) => Stats;
}
