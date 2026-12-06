import { Stats, Upgrade } from '../types';

export const BASE_STATS: Stats = {
  clicksPerClick: 1,
  clicksPerSecond: 0,
};

export const upgrades: Upgrade[] = [
  {
    id: 'better-petting',
    name: 'Better Petting Technique',
    description: 'Get 2 cats per click',
    cost: 50,
    level: 1,
    effect: (stats) => ({ ...stats, clicksPerClick: 2 }),
  },
  {
    id: 'auto-petter',
    name: 'Auto Petter',
    description: 'Get 1 cat per second automatically',
    cost: 100,
    level: 1,
    effect: (stats) => ({ ...stats, clicksPerSecond: stats.clicksPerSecond + 1 }),
  },
  {
    id: 'petting-glove',
    name: 'Petting Glove',
    description: 'Get 5 cats per click',
    cost: 500,
    requires: 'better-petting',
    level: 1,
    effect: (stats) => ({ ...stats, clicksPerClick: 5 }),
  },
  {
    id: 'catnip',
    name: 'Premium Catnip',
    description: 'Double your current passive cat income per second',
    cost: 1000,
    requires: 'auto-petter',
    level: 1,
    effect: (stats) => ({ ...stats, clicksPerSecond: stats.clicksPerSecond * 2 }),
  },
  {
    id: 'laser-pointer',
    name: 'Laser Pointer',
    description: 'Get 10 cats per click',
    cost: 2000,
    requires: 'petting-glove',
    level: 1,
    effect: (stats) => ({ ...stats, clicksPerClick: 10 }),
  },
];

export const upgradesById = new Map(upgrades.map((u) => [u.id, u]));

/** Applies every owned upgrade, in the order listed above, to the base stats. */
export function computeStats(purchasedUpgradeIds: readonly string[]): Stats {
  const owned = new Set(purchasedUpgradeIds);
  return upgrades.reduce(
    (stats, upgrade) => (owned.has(upgrade.id) ? upgrade.effect(stats) : stats),
    BASE_STATS,
  );
}
