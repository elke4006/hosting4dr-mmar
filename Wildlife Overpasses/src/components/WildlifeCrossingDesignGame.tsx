import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trees, Video, Sprout, Mountain, Droplets, RotateCcw } from 'lucide-react';

type Enhancement = 'trees' | 'cctv' | 'wetland' | 'rocks';
type Animal = {
  id: string;
  name: string;
  emoji: string;
  size: 'small' | 'medium' | 'large';
  habitat: 'forest' | 'wetland' | 'mountain';
  requiresEnhancements: Enhancement[];
};

const animals: Animal[] = [
  { id: 'deer', name: 'Deer', emoji: '🦌', size: 'large', habitat: 'forest', requiresEnhancements: ['trees', 'cctv'] },
  { id: 'bear', name: 'Bear', emoji: '🐻', size: 'large', habitat: 'forest', requiresEnhancements: ['trees', 'cctv', 'rocks'] },
  { id: 'frog', name: 'Frog', emoji: '🐸', size: 'small', habitat: 'wetland', requiresEnhancements: ['wetland', 'trees'] },
  { id: 'rabbit', name: 'Rabbit', emoji: '🐰', size: 'small', habitat: 'forest', requiresEnhancements: ['trees'] },
  { id: 'fox', name: 'Fox', emoji: '🦊', size: 'medium', habitat: 'forest', requiresEnhancements: ['trees', 'cctv'] },
  { id: 'turtle', name: 'Turtle', emoji: '🐢', size: 'small', habitat: 'wetland', requiresEnhancements: ['wetland'] },
];

export function WildlifeCrossingDesignGame() {
  const [enhancements, setEnhancements] = useState<Enhancement[]>([]);
  const [crossingAnimals, setCrossingAnimals] = useState<Animal[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);

  const toggleEnhancement = (enhancement: Enhancement) => {
    setEnhancements(prev => {
      const newEnhancements = prev.includes(enhancement)
        ? prev.filter(e => e !== enhancement)
        : [...prev, enhancement];
      
      // Check which animals can now use the crossing
      updateCrossingAnimals(newEnhancements);
      return newEnhancements;
    });
  };

  const updateCrossingAnimals = (currentEnhancements: Enhancement[]) => {
    const availableAnimals = animals.filter(animal => 
      animal.requiresEnhancements.every(req => currentEnhancements.includes(req))
    );
    setCrossingAnimals(availableAnimals);
    
    // Show celebration when all enhancements are added
    if (currentEnhancements.length === 4) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  const reset = () => {
    setEnhancements([]);
    setCrossingAnimals([]);
    setShowCelebration(false);
  };

  const hasEnhancement = (enhancement: Enhancement) => enhancements.includes(enhancement);

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-8 shadow-xl mb-12">
      <div className="text-center mb-8">
        <h3 className="text-2xl mb-3">Interactive: Design a Successful Wildlife Crossing</h3>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A wildlife crossing alone isn't enough. Add the right features to make it usable for different species!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Side - The Crossing Visualization */}
        <div className="relative">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="text-center mb-4">Wildlife Crossing</h4>
            
            {/* The Crossing Canvas */}
            <div className="relative bg-gradient-to-b from-sky-200 to-emerald-100 rounded-lg h-80 overflow-hidden">
              {/* Background - Road underneath */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-700">
                <div className="absolute inset-0 flex items-center justify-center gap-4">
                  <div className="w-12 h-1 bg-yellow-400"></div>
                  <div className="w-12 h-1 bg-yellow-400"></div>
                  <div className="w-12 h-1 bg-yellow-400"></div>
                </div>
              </div>

              {/* Bridge Structure */}
              <div className="absolute bottom-14 left-0 right-0 h-16 bg-gradient-to-b from-emerald-700 to-emerald-800 border-t-4 border-emerald-900">
                {/* Bridge supports */}
                <div className="absolute -bottom-14 left-8 w-4 h-14 bg-gray-600"></div>
                <div className="absolute -bottom-14 right-8 w-4 h-14 bg-gray-600"></div>
              </div>

              {/* Enhancement Layers */}
              <AnimatePresence>
                {/* Trees */}
                {hasEnhancement('trees') && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-28 left-0 right-0 flex justify-around px-4"
                  >
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="text-4xl">🌲</div>
                    ))}
                  </motion.div>
                )}

                {/* Wetland features */}
                {hasEnhancement('wetland') && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-20 left-1/4 right-1/4"
                  >
                    <div className="bg-blue-300 rounded-full h-8 w-32 mx-auto opacity-60"></div>
                    <div className="text-center text-2xl">💧</div>
                  </motion.div>
                )}

                {/* Rocks */}
                {hasEnhancement('rocks') && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-20 left-4 flex gap-2"
                  >
                    <div className="text-3xl">🪨</div>
                    <div className="text-2xl">🪨</div>
                  </motion.div>
                )}

                {/* CCTV */}
                {hasEnhancement('cctv') && (
                  <motion.div
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-4 right-4"
                  >
                    <div className="bg-gray-800 p-2 rounded-lg">
                      <Video className="text-red-500" size={24} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animals using the crossing */}
              <AnimatePresence mode="popLayout">
                {crossingAnimals.map((animal, index) => (
                  <motion.div
                    key={animal.id}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ 
                      x: [0, 280], 
                      opacity: 1,
                      transition: {
                        x: {
                          duration: 4 + index,
                          repeat: Infinity,
                          ease: 'linear',
                        }
                      }
                    }}
                    exit={{ opacity: 0 }}
                    className="absolute"
                    style={{
                      top: `${30 + index * 15}%`,
                      fontSize: animal.size === 'large' ? '48px' : animal.size === 'medium' ? '36px' : '24px'
                    }}
                  >
                    {animal.emoji}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Empty state message */}
              {crossingAnimals.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-gray-500 bg-white/80 backdrop-blur-sm p-4 rounded-lg">
                    <p className="text-lg">No animals using the crossing yet...</p>
                    <p className="text-sm">Add features to attract wildlife!</p>
                  </div>
                </div>
              )}

              {/* Celebration overlay */}
              {showCelebration && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-2">🎉</div>
                    <p className="text-2xl text-emerald-800">Great Design!</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Animals Counter */}
            <div className="mt-4 p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Species using this crossing:</span>
                <span className="text-xl">{crossingAnimals.length}/{animals.length}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {crossingAnimals.map(animal => (
                  <motion.span
                    key={animal.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-white px-3 py-1 rounded-full text-sm flex items-center gap-1"
                  >
                    <span>{animal.emoji}</span>
                    <span>{animal.name}</span>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Enhancement Tools */}
        <div className="space-y-4">
          <h4 className="text-center mb-4">Add Features to Your Crossing</h4>

          {/* Trees Enhancement */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleEnhancement('trees')}
            className={`w-full p-6 rounded-xl border-2 transition-all ${
              hasEnhancement('trees')
                ? 'bg-emerald-100 border-emerald-500'
                : 'bg-white border-gray-200 hover:border-emerald-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${hasEnhancement('trees') ? 'bg-emerald-200' : 'bg-gray-100'}`}>
                <Trees className={hasEnhancement('trees') ? 'text-emerald-700' : 'text-gray-500'} size={32} />
              </div>
              <div className="text-left flex-1">
                <h5 className="mb-1">Native Vegetation 🌲</h5>
                <p className="text-sm text-gray-600">
                  Plant trees and shrubs to create natural cover and familiar habitat for forest species
                </p>
                <p className="text-xs text-emerald-600 mt-2">
                  Attracts: Deer, Bears, Rabbits, Foxes
                </p>
              </div>
              {hasEnhancement('trees') && (
                <div className="text-emerald-600 text-2xl">✓</div>
              )}
            </div>
          </motion.button>

          {/* CCTV Enhancement */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleEnhancement('cctv')}
            className={`w-full p-6 rounded-xl border-2 transition-all ${
              hasEnhancement('cctv')
                ? 'bg-blue-100 border-blue-500'
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${hasEnhancement('cctv') ? 'bg-blue-200' : 'bg-gray-100'}`}>
                <Video className={hasEnhancement('cctv') ? 'text-blue-700' : 'text-gray-500'} size={32} />
              </div>
              <div className="text-left flex-1">
                <h5 className="mb-1">Monitoring System 📹</h5>
                <p className="text-sm text-gray-600">
                  Install CCTV cameras to monitor usage and ensure safety for larger cautious species
                </p>
                <p className="text-xs text-blue-600 mt-2">
                  Attracts: Deer, Bears, Foxes (cautious species)
                </p>
              </div>
              {hasEnhancement('cctv') && (
                <div className="text-blue-600 text-2xl">✓</div>
              )}
            </div>
          </motion.button>

          {/* Wetland Enhancement */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleEnhancement('wetland')}
            className={`w-full p-6 rounded-xl border-2 transition-all ${
              hasEnhancement('wetland')
                ? 'bg-cyan-100 border-cyan-500'
                : 'bg-white border-gray-200 hover:border-cyan-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${hasEnhancement('wetland') ? 'bg-cyan-200' : 'bg-gray-100'}`}>
                <Droplets className={hasEnhancement('wetland') ? 'text-cyan-700' : 'text-gray-500'} size={32} />
              </div>
              <div className="text-left flex-1">
                <h5 className="mb-1">Wetland Features 💧</h5>
                <p className="text-sm text-gray-600">
                  Add small ponds and moist areas for amphibians and reptiles
                </p>
                <p className="text-xs text-cyan-600 mt-2">
                  Attracts: Frogs, Turtles (wetland species)
                </p>
              </div>
              {hasEnhancement('wetland') && (
                <div className="text-cyan-600 text-2xl">✓</div>
              )}
            </div>
          </motion.button>

          {/* Rocks Enhancement */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleEnhancement('rocks')}
            className={`w-full p-6 rounded-xl border-2 transition-all ${
              hasEnhancement('rocks')
                ? 'bg-amber-100 border-amber-500'
                : 'bg-white border-gray-200 hover:border-amber-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${hasEnhancement('rocks') ? 'bg-amber-200' : 'bg-gray-100'}`}>
                <Mountain className={hasEnhancement('rocks') ? 'text-amber-700' : 'text-gray-500'} size={32} />
              </div>
              <div className="text-left flex-1">
                <h5 className="mb-1">Rocky Terrain 🪨</h5>
                <p className="text-sm text-gray-600">
                  Add rocks and varied terrain for species that need shelter and diverse landscapes
                </p>
                <p className="text-xs text-amber-600 mt-2">
                  Attracts: Bears (need shelter and varied terrain)
                </p>
              </div>
              {hasEnhancement('rocks') && (
                <div className="text-amber-600 text-2xl">✓</div>
              )}
            </div>
          </motion.button>

          {/* Reset Button */}
          <button
            onClick={reset}
            className="w-full mt-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} />
            Reset Design
          </button>

          {/* Progress Indicator */}
          <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg">
            <p className="text-sm text-gray-700 mb-2">
              <strong>Design Quality:</strong>
            </p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(enhancements.length / 4) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {enhancements.length === 0 && "Start adding features to make the crossing usable!"}
              {enhancements.length === 1 && "Good start! Keep adding more features."}
              {enhancements.length === 2 && "Making progress! More species are using it."}
              {enhancements.length === 3 && "Almost there! Add one more feature."}
              {enhancements.length === 4 && "🎉 Great! All species can use this crossing!"}
            </p>
          </div>
        </div>
      </div>

      {/* Educational Summary */}
      <div className="mt-8 p-6 bg-white rounded-xl border-2 border-emerald-200">
        <h5 className="mb-3">💡 Key Lesson</h5>
        <p className="text-gray-700">
          Just building a wildlife crossing isn't enough. Successful crossings must be designed with 
          <strong> species-specific features</strong>, include <strong>monitoring systems</strong>, and provide 
          <strong> diverse habitat elements</strong> to serve different ecological needs. A well-designed crossing 
          can support multiple species from tiny frogs to large bears!
        </p>
      </div>
    </div>
  );
}