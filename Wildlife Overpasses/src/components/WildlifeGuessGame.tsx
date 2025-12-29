import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { CheckCircle2, XCircle, TrendingUp, Info } from 'lucide-react';
import { Card } from './ui/card';

const CORRECT_ANSWER = 616;
const TOLERANCE = 50; // Consider answers within 50 as close

export function WildlifeGuessGame() {
  const [guess, setGuess] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<'correct' | 'close' | 'incorrect' | null>(null);

  const handleSubmit = () => {
    const guessNum = parseInt(guess);
    if (isNaN(guessNum) || guessNum < 0) return;

    setSubmitted(true);
    
    if (guessNum === CORRECT_ANSWER) {
      setResult('correct');
    } else if (Math.abs(guessNum - CORRECT_ANSWER) <= TOLERANCE) {
      setResult('close');
    } else {
      setResult('incorrect');
    }
  };

  const handleReset = () => {
    setGuess('');
    setSubmitted(false);
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-8 bg-gradient-to-br from-emerald-50 to-blue-50 border-2 border-emerald-200">
        <div className="text-center mb-8">
          <h3 className="mb-3 flex items-center justify-center gap-2">
            <TrendingUp className="text-emerald-600" size={28} />
            Test Your Knowledge
          </h3>
          <p className="text-gray-700">
            How many wildlife passages do you think are currently in operation in South Korea?
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex gap-4 items-start justify-center">
                <div className="flex-1 max-w-xs">
                  <Input
                    type="number"
                    min="0"
                    placeholder="Enter your guess"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                    className="text-center h-14 border-2 border-emerald-300"
                  />
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button
                  onClick={handleSubmit}
                  disabled={!guess}
                  className="bg-emerald-600 hover:bg-emerald-700 px-8 h-12"
                >
                  Submit Guess
                </Button>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex gap-2 items-start">
                  <Info className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                  <p className="text-blue-900">
                    Hint: South Korea has been progressively building wildlife passages since the early 2000s, with a focus on mountainous regions where wildlife corridors are critical.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-6"
            >
              <div className={`p-8 rounded-xl border-2 ${
                result === 'correct' 
                  ? 'bg-emerald-100 border-emerald-400' 
                  : result === 'close'
                  ? 'bg-amber-100 border-amber-400'
                  : 'bg-blue-100 border-blue-400'
              }`}>
                <div className="flex items-center justify-center gap-3 mb-4">
                  {result === 'correct' ? (
                    <CheckCircle2 className="text-emerald-600" size={48} />
                  ) : result === 'close' ? (
                    <TrendingUp className="text-amber-600" size={48} />
                  ) : (
                    <XCircle className="text-blue-600" size={48} />
                  )}
                  <h4 className={
                    result === 'correct' 
                      ? 'text-emerald-900' 
                      : result === 'close'
                      ? 'text-amber-900'
                      : 'text-blue-900'
                  }>
                    {result === 'correct' 
                      ? 'Exactly Right!' 
                      : result === 'close'
                      ? 'Very Close!'
                      : 'Good Try!'}
                  </h4>
                </div>

                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-8 text-xl">
                    <div>
                      <p className="text-gray-600">Your guess</p>
                      <p>{guess}</p>
                    </div>
                    <div className="text-gray-400">→</div>
                    <div>
                      <p className="text-gray-600">Actual number</p>
                      <p className={
                        result === 'correct' 
                          ? 'text-emerald-700' 
                          : result === 'close'
                          ? 'text-amber-700'
                          : 'text-blue-700'
                      }>{CORRECT_ANSWER}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-300 text-left">
                    <p className="text-gray-700 mb-3">
                      <strong>South Korea has {CORRECT_ANSWER} wildlife crossing structures</strong> (as of 2025), consisting of a mix of overpasses and underpasses.
                    </p>
                    <p className="text-gray-600">
                      These structures primarily serve species like:
                    </p>
                    <ul className="mt-2 space-y-1 text-gray-600 ml-4">
                      <li>• Korean water deer (<em>Hydropotes inermis argyropus</em>)</li>
                      <li>• Roe deer (<em>Capreolus pygargus</em>)</li>
                      <li>• Asian black bear (<em>Ursus thibetanus</em>)</li>
                      <li>• Korean goral (<em>Naemorhedus caudatus</em>)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                >
                  Try Again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}