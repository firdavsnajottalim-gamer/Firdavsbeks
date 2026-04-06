import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sentences, Sentence } from '../data/sentences';
import { CheckCircle2, XCircle, RefreshCcw, ArrowRight, Trophy } from 'lucide-react';

const Game: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bankWords, setBankWords] = useState<string[]>([]);
  const [lineWords, setLineWords] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const currentSentence = sentences[currentIndex];

  useEffect(() => {
    initLevel();
  }, [currentIndex]);

  const initLevel = () => {
    const shuffled = [...sentences[currentIndex].words].sort(() => Math.random() - 0.5);
    setBankWords(shuffled);
    setLineWords([]);
    setChecked(false);
    setIsCorrect(false);
    setShowResult(false);
  };

  const addToLine = (word: string, index: number) => {
    if (checked) return;
    setLineWords([...lineWords, word]);
    const newBank = [...bankWords];
    newBank.splice(index, 1);
    setBankWords(newBank);
  };

  const removeFromLine = (word: string, index: number) => {
    if (checked) return;
    setBankWords([...bankWords, word]);
    const newLine = [...lineWords];
    newLine.splice(index, 1);
    setLineWords(newLine);
  };

  const checkAnswer = () => {
    if (lineWords.length !== currentSentence.correctOrder.length) return;
    
    const isMatch = lineWords.join(' ') === currentSentence.correctOrder.join(' ');
    setIsCorrect(isMatch);
    setChecked(true);
    setShowResult(true);
    if (isMatch) setScore(s => s + 1);
  };

  const nextLevel = () => {
    if (currentIndex < sentences.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Game finished
      setShowResult(true);
    }
  };

  if (currentIndex >= sentences.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <Trophy className="w-20 h-20 text-amber-500 mb-4" />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Tabriklaymiz!</h2>
        <p className="text-slate-600 mb-6">Siz barcha 20 ta gapni muvaffaqiyatli yakunladingiz.</p>
        <div className="text-4xl font-bold text-indigo-600 mb-8">Natija: {score} / {sentences.length}</div>
        <button 
          onClick={() => { setCurrentIndex(0); setScore(0); }}
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <RefreshCcw className="w-5 h-5" />
          Qayta boshlash
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <div className="text-slate-500 font-medium">Gap: {currentIndex + 1} / {sentences.length}</div>
        <div className="text-indigo-600 font-bold">Ball: {score}</div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 min-h-[400px] flex flex-col justify-between">
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-slate-400 text-sm uppercase tracking-widest mb-2">O'zbekcha tarjimasi:</p>
            <h3 className="text-xl font-medium text-slate-700 italic">"{currentSentence.translation}"</h3>
          </div>

          {/* Target Line */}
          <div className="relative pt-12 pb-8">
            <div className="absolute inset-x-0 bottom-8 h-0.5 bg-slate-200 rounded-full" />
            <div className="flex flex-wrap justify-center gap-3 relative z-10">
              <AnimatePresence mode="popLayout">
                {lineWords.map((word, idx) => (
                  <motion.button
                    key={`${word}-${idx}`}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    onClick={() => removeFromLine(word, idx)}
                    className={`px-4 py-2 rounded-xl font-bold text-lg shadow-sm border-2 transition-all
                      ${checked 
                        ? (isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-rose-50 border-rose-500 text-rose-700')
                        : 'bg-white border-indigo-200 text-indigo-700 hover:border-indigo-400'
                      }`}
                  >
                    {word}
                  </motion.button>
                ))}
              </AnimatePresence>
              {lineWords.length === 0 && (
                <div className="text-slate-300 italic py-2">So'zlarni bu yerga tering...</div>
              )}
            </div>
          </div>
        </div>

        {/* Word Bank */}
        <div className="space-y-6">
          <div className="flex flex-wrap justify-center gap-3 p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <AnimatePresence mode="popLayout">
              {bankWords.map((word, idx) => (
                <motion.button
                  key={`${word}-${idx}`}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  onClick={() => addToLine(word, idx)}
                  disabled={checked}
                  className="px-4 py-2 bg-white rounded-xl font-bold text-lg shadow-sm border-2 border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all disabled:opacity-50"
                >
                  {word}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4">
            {!checked ? (
              <button
                onClick={checkAnswer}
                disabled={lineWords.length !== currentSentence.correctOrder.length}
                className="px-10 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                Tekshirish
              </button>
            ) : (
              <button
                onClick={nextLevel}
                className="px-10 py-3 bg-slate-800 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-900 transition-all flex items-center gap-2"
              >
                Keyingisi
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-2xl border-2 flex flex-col items-center text-center gap-2
              ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}
          >
            <div className="flex items-center gap-2 font-bold text-xl">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  To'g'ri!
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6 text-rose-600" />
                  Xato!
                </>
              )}
            </div>
            {!isCorrect && (
              <div className="mt-2">
                <p className="text-sm text-slate-500 mb-1">To'g'ri variant:</p>
                <p className="text-lg font-bold text-slate-800">{currentSentence.correctOrder.join(' ')}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Game;
