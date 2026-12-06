import { Upgrade } from '../types';
import { useGameStore } from '../store/gameStore';
import { playPurr } from '../utils/audio';

interface UpgradeItemProps {
  upgrade: Upgrade;
  purchased: boolean;
}

const UpgradeItem = ({ upgrade, purchased }: UpgradeItemProps) => {
  const canAfford = useGameStore((state) => state.clicks >= upgrade.cost);
  const purchaseUpgrade = useGameStore((state) => state.purchaseUpgrade);

  const isDisabled = purchased || !canAfford;

  const handlePurchase = () => {
    if (isDisabled) return;
    if (purchaseUpgrade(upgrade.id)) playPurr();
  };

  return (
    <div 
      className={`p-4 rounded-lg transition-all duration-200 ${
        purchased
          ? 'bg-green-900/50 cursor-default'
          : !isDisabled 
            ? 'bg-purple-900/50 hover:bg-purple-800/50 cursor-pointer'
            : 'bg-gray-800/50 opacity-75 cursor-not-allowed'
      } mb-2 border border-purple-500/30`}
      onClick={handlePurchase}
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-purple-200">{upgrade.name}</h3>
          <p className="text-sm text-purple-300/75">Level: {upgrade.level}</p>
        </div>
        <div className="text-right">
          <p className={`text-lg font-semibold ${
            purchased 
              ? 'text-green-400'
              : !isDisabled 
                ? 'text-green-400' 
                : 'text-red-400'
          }`}>
            {purchased ? 'Purchased' : `${upgrade.cost} cats`}
          </p>
        </div>
      </div>
      <p className="text-sm text-purple-400/90 mt-1">{upgrade.description}</p>
    </div>
  );
};

export default UpgradeItem;