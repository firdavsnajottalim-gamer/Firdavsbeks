import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizQuestions, QuizQuestion } from '../data/extraGames';
import { CheckCircle2, XCircle, RefreshCcw, ArrowRight, HelpCircle } from 'lucide-react';

const QuizGame: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  useEffect(() => {
    if (currentQuestion) {
      const options = [...currentQuestion.options].sort(() => Math.random() - 0.5);
      setShuffledOptions(options);
    }
  }, [currentIndex]);

  const handleOptionClick = (option: string) => {
    if (showResult) return;
    setSelectedOption(option);
    setShowResult(true);
    if (option === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Test yakunlandi!</h2>
          <div className="text-5xl font-extrabold text-indigo-600 mb-6">{score} / {quizQuestions.length}</div>
          <button onClick={restart} className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all mx-auto">
            <RefreshCcw className="w-5 h-5" /> Qayta boshlash
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center text-sm font-bold text-slate-500">
        <span>Savol: {currentIndex + 1} / {quizQuestions.length}</span>
        <span className="text-indigo-600">Ball: {score}</span>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 space-y-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center shrink-0">
            <HelpCircle className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 pt-2">
            {currentQuestion.question}
          </h3>
        </div>

        <div className="grid gap-3">
          {shuffledOptions.map((option, idx) => {
            const isSelected = selectedOption === option;
            const isCorrect = option === currentQuestion.correctAnswer;
            const letter = String.fromCharCode(65 + idx); // A, B, C, D

            let buttonClass = "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50";
            if (showResult) {
              if (isCorrect) buttonClass = "bg-emerald-500 border-emerald-500 text-white";
              else if (isSelected) buttonClass = "bg-rose-500 border-rose-500 text-white";
              else buttonClass = "bg-white border-slate-100 text-slate-300 opacity-50";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(option)}
                disabled={showResult}
                className={`w-full p-4 rounded-2xl border-2 font-bold text-left flex items-center gap-4 transition-all ${buttonClass}`}
              >
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border-2 
                  ${showResult && isCorrect ? 'bg-white/20 border-white' : 'bg-slate-100 border-slate-200 text-slate-500'}`}>
                  {letter}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-6 border-t border-slate-100 space-y-4"
          >
            <div className={`p-4 rounded-xl flex items-start gap-3 ${selectedOption === currentQuestion.correctAnswer ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`}>
              {selectedOption === currentQuestion.correctAnswer ? <CheckCircle2 className="w-5 h-5 mt-0.5" /> : <XCircle className="w-5 h-5 mt-0.5" />}
              <p className="font-medium">{currentQuestion.explanation}</p>
            </div>
            <button
              onClick={nextQuestion}
              className="w-full py-4 bg-slate-800 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 transition-all"
            >
              Keyingisi <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuizGame;
