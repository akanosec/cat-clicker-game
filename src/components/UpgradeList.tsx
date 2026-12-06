import { useGameStore } from '../store/gameStore';
import { upgrades } from '../utils/upgrades';
import UpgradeItem from './UpgradeItem';

const UpgradeList = () => {
  const purchasedUpgradeIds = useGameStore((state) => state.purchasedUpgradeIds);
  const owned = new Set(purchasedUpgradeIds);

  // Show an upgrade only once the upgrade it requires (if any) is owned.
  const visibleUpgrades = upgrades.filter((upgrade) => !upgrade.requires || owned.has(upgrade.requires));

  return (
    <div className="bg-gray-900/80 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-2xl font-bold mb-4 text-center text-pink-400">
        Cat Premium Enhancements Shop
      </h2>
      <div className="space-y-3">
        {visibleUpgrades.map((upgrade) => (
          <UpgradeItem key={upgrade.id} upgrade={upgrade} purchased={owned.has(upgrade.id)} />
        ))}
      </div>
    </div>
  );
};

export default UpgradeList;
