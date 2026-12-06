import { useGameStore } from '../store/gameStore';

const Cat = () => {
  const incrementClicks = useGameStore((state) => state.incrementClicks);
  const isSpinning = useGameStore((state) => state.isSpinning);
  // The cat spins at half speed until the Petting Glove upgrade is bought.
  const hasPettingGlove = useGameStore((state) => state.purchasedUpgradeIds.includes('petting-glove'));

  const handleClick = () => {
    incrementClicks();
  };

  const spinImage = hasPettingGlove ? '/assets/gifs/spin-loop.gif' : '/assets/gifs/spin-loop-slow.gif';
  const catImage = isSpinning ? spinImage : '/assets/gifs/cat.gif';

  return (
    <div className="flex justify-center my-8">
      <div
        className={`cursor-pointer transition-transform ${
          isSpinning ? 'scale-110' : 'hover:scale-105'
        }`}
        onClick={handleClick}
      >
        <img
          src={catImage}
          alt="Clickable Cat"
          className={`w-48 h-48 ${isSpinning ? 'drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' : ''}`}
        />
      </div>
    </div>
  );
};

export default Cat;