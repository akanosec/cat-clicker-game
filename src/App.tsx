import { useEffect, useState } from 'react';
import Header from './components/Header';
import Cat from './components/Cat';
import UpgradeList from './components/UpgradeList';
import { useGameStore } from './store/gameStore';
import SpaceBackground from './components/SpaceBackground';

function App() {
  const collectPassiveIncome = useGameStore((state) => state.collectPassiveIncome);
  const resetGame = useGameStore((state) => state.resetGame);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [offlineEarnings, setOfflineEarnings] = useState(0);

  // On load, pay out what was earned while the game was closed.
  useEffect(() => {
    const earnings = collectPassiveIncome();
    if (earnings >= 1) {
      setOfflineEarnings(earnings);
      setShowOfflineModal(true);
    }
  }, [collectPassiveIncome]);

  // Passive income loop. Each tick pays for the actual time elapsed, so income
  // stays correct even when the browser slows timers in a background tab.
  useEffect(() => {
    const interval = setInterval(collectPassiveIncome, 100);
    return () => clearInterval(interval);
  }, [collectPassiveIncome]);
  
  return (
    <>
      <SpaceBackground />
      <div className="game-container">
        <Header />
        <Cat />
        <UpgradeList />
        
        {/* Reset button (for debugging) */}
        <div className="text-center mt-8">
          <button 
            onClick={resetGame}
            className="text-xs text-gray-400 hover:text-gray-600"
          >
            Reset Game
          </button>
        </div>
        
        {/* Offline earnings modal */}
        {showOfflineModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white text-gray-900 rounded-lg p-6 max-w-md">
              <h3 className="text-xl font-bold mb-2">Welcome Back!</h3>
              <p className="mb-4">
                While you were away, your cats generated {Math.floor(offlineEarnings)} clicks for you!
              </p>
              <button 
                className="bg-pink-500 text-white px-4 py-2 rounded-lg w-full"
                onClick={() => setShowOfflineModal(false)}
              >
                Collect
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;