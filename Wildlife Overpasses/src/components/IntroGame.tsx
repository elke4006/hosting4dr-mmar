import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, ChevronDown } from 'lucide-react';
import standardHighwayImage from 'figma:asset/cfa385ec7f1b84af586d2e40a8f43884c3f4d61b.png';
import wildlifeOverpassImage from 'figma:asset/6b4fa82bfd22ae1a4a91ddedb93ed791704d42f8.png';

type GameState = 'intro' | 'choosing' | 'left-result' | 'right-result';

export function IntroGame() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  const handleChoice = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setGameState('left-result');
    } else {
      setGameState('right-result');
    }
  };

  const resetGame = () => {
    setGameState('intro');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center max-w-2xl"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white mb-6"
            >
              Welcome, Driver
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl text-white/90 mb-8"
            >
              You're driving through a wildlife habitat zone.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              onClick={() => setGameState('choosing')}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xl font-semibold transition-colors"
            >
              Start Your Journey
            </motion.button>
          </motion.div>
        )}

        {gameState === 'choosing' && (
          <motion.div
            key="choosing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-5xl"
          >
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white text-center mb-8"
            >
              Choose Your Route
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center text-gray-300 mb-8 text-lg"
            >
              Which path will you take to reach your destination safely?
            </motion.p>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Split View Container */}
                <div className="flex w-full aspect-[16/9]">
                  {/* Left Side - Standard Highway */}
                  <div className="relative w-1/2 overflow-hidden">
                    <img 
                      src={standardHighwayImage} 
                      alt="Standard highway" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right Side - With Wildlife Overpass */}
                  <div className="relative w-1/2 overflow-hidden">
                    <img 
                      src={wildlifeOverpassImage} 
                      alt="Wildlife overpass" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Left Path Clickable Area */}
                <button
                  onClick={() => handleChoice('left')}
                  onMouseEnter={() => setHoveredSide('left')}
                  onMouseLeave={() => setHoveredSide(null)}
                  className="absolute top-0 left-0 w-1/2 h-full cursor-pointer group"
                  aria-label="Choose left path"
                >
                  <div className={`absolute inset-0 transition-all duration-300 ${
                    hoveredSide === 'left' 
                      ? 'bg-red-500/40' 
                      : 'bg-transparent hover:bg-red-500/20'
                  }`}>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <motion.div
                        animate={{ 
                          scale: hoveredSide === 'left' ? 1.2 : 1,
                          opacity: hoveredSide === 'left' ? 1 : 0.7
                        }}
                        className="bg-slate-900/90 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-red-500"
                      >
                        <ArrowLeft className="text-red-400" size={32} />
                      </motion.div>
                    </div>
                  </div>
                </button>

                {/* Right Path Clickable Area */}
                <button
                  onClick={() => handleChoice('right')}
                  onMouseEnter={() => setHoveredSide('right')}
                  onMouseLeave={() => setHoveredSide(null)}
                  className="absolute top-0 right-0 w-1/2 h-full cursor-pointer group"
                  aria-label="Choose right path"
                >
                  <div className={`absolute inset-0 transition-all duration-300 ${
                    hoveredSide === 'right' 
                      ? 'bg-emerald-500/40' 
                      : 'bg-transparent hover:bg-emerald-500/20'
                  }`}>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <motion.div
                        animate={{ 
                          scale: hoveredSide === 'right' ? 1.2 : 1,
                          opacity: hoveredSide === 'right' ? 1 : 0.7
                        }}
                        className="bg-slate-900/90 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-emerald-500"
                      >
                        <ArrowRight className="text-emerald-400" size={32} />
                      </motion.div>
                    </div>
                  </div>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {gameState === 'left-result' && (
          <motion.div
            key="left-result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center max-w-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="text-9xl mb-6"
            >
              ⚠️
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-red-500 mb-4"
            >
              Wildlife Collision!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-white/90 mb-6"
            >
              A deer suddenly crossed the highway. Without a wildlife overpass, animals must cross roads directly, leading to dangerous collisions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-red-900/30 border border-red-500/50 rounded-lg p-6 mb-8"
            >
              <p className="text-white/80 mb-2">
                <strong className="text-red-400">Consequences:</strong>
              </p>
              <ul className="text-left text-white/70 space-y-2">
                <li>• Risk to driver and passengers</li>
                <li>• Loss of wildlife</li>
                <li>• Habitat fragmentation continues</li>
                <li>• Biodiversity decline</li>
              </ul>
            </motion.div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
              >
                <RotateCcw size={20} />
                Try Again
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'right-result' && (
          <motion.div
            key="right-result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center max-w-2xl"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="text-9xl mb-6"
            >
              ✅
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-emerald-500 mb-4"
            >
              Safe Arrival!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-white/90 mb-6"
            >
              You reached your destination safely! The wildlife overpass allowed deer to cross above the highway, protecting both wildlife and drivers.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-emerald-900/30 border border-emerald-500/50 rounded-lg p-6 mb-8"
            >
              <p className="text-white/80 mb-2">
                <strong className="text-emerald-400">Benefits:</strong>
              </p>
              <ul className="text-left text-white/70 space-y-2">
                <li>• Safe travel for humans</li>
                <li>• Protected wildlife migration</li>
                <li>• Connected habitats</li>
                <li>• Preserved biodiversity</li>
              </ul>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-white/70 mb-6 text-lg"
            >
              Wildlife overpasses are the solution. Let's explore how Korea and Sweden are leading the way.
            </motion.p>
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 mx-auto"
            >
              <RotateCcw size={20} />
              Try Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}