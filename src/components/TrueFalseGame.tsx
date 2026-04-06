import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { trueFalseQuestions } from '../data/extraGames';
import { CheckCircle2, XCircle, RefreshCcw, ArrowRight, ThumbsUp, ThumbsDown } from 'lucide-react';

const TrueFalseGame: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = trueFalseQuestions[currentIndex];

  const handleAnswer = (answer: boolean) => {
    if (showResult) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentQuestion.isCorrect) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < trueFalseQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">O'yin tugadi!</h2>
          <div className="text-5xl font-extrabold text-indigo-600 mb-6">{score} / {trueFalseQuestions.length}</div>
          <button onClick={restart} className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all mx-auto">
            <RefreshCcw className="w-5 h-5" /> Qayta boshlash
          </button>
        </motion.div>
      </div>
    );
  }

  const isUserCorrect = selectedAnswer === currentQuestion.isCorrect;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center text-sm font-bold text-slate-500">
        <span>Savol: {currentIndex + 1} / {trueFalseQuestions.length}</span>
        <span className="text-indigo-600">Ball: {score}</span>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 min-h-[300px] flex flex-col justify-between relative overflow-hidden">
        <div className="space-y-8 text-center py-8">
          <h3 className="text-2xl font-bold text-slate-800 leading-relaxed">
            "{currentQuestion.sentence}"
          </h3>
          <p className="text-slate-400 italic">Bu gap grammatik jihatdan to'g'rimi?</p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => handleAnswer(true)}
            disabled={showResult}
            className={`flex-1 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all border-2
              ${showResult && currentQuestion.isCorrect ? 'bg-emerald-500 border-emerald-500 text-white' : ''}
              ${showResult && !currentQuestion.isCorrect && selectedAnswer === true ? 'bg-rose-500 border-rose-500 text-white' : ''}
              ${!showResult ? 'bg-white border-emerald-500 text-emerald-600 hover:bg-emerald-50' : ''}
              ${showResult && selectedAnswer !== true && !currentQuestion.isCorrect ? 'opacity-50 border-slate-200 text-slate-400' : ''}
            `}
          >
            <ThumbsUp className="w-6 h-6" /> To'g'ri
          </button>
          <button
            onClick={() => handleAnswer(false)}
            disabled={showResult}
            className={`flex-1 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all border-2
              ${showResult && !currentQuestion.isCorrect ? 'bg-emerald-500 border-emerald-500 text-white' : ''}
              ${showResult && currentQuestion.isCorrect && selectedAnswer === false ? 'bg-rose-500 border-rose-500 text-white' : ''}
              ${!showResult ? 'bg-white border-rose-500 text-rose-600 hover:bg-rose-50' : ''}
              ${showResult && selectedAnswer !== false && currentQuestion.isCorrect ? 'opacity-50 border-slate-200 text-slate-400' : ''}
            `}
          >
            <ThumbsDown className="w-6 h-6" /> Noto'g'ri
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-2xl border-2 space-y-3 ${isUserCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}
          >
            <div className="flex items-center gap-2 font-bold text-xl">
              {isUserCorrect ? (
                <><CheckCircle2 className="w-6 h-6 text-emerald-600" /> <span className="text-emerald-800">Barakalla!</span></>
              ) : (
                <><XCircle className="w-6 h-6 text-rose-600" /> <span className="text-rose-800">Xato!</span></>
              )}
            </div>
            <p className="text-slate-700 font-medium">{currentQuestion.explanation}</p>
            {!currentQuestion.isCorrect && (
              <div className="pt-2 border-t border-rose-100">
                <p className="text-xs text-rose-500 uppercase font-bold">To'g'ri variant:</p>
                <p className="text-lg font-bold text-slate-800">{currentQuestion.correctVersion}</p>
              </div>
            )}
            <button
              onClick={nextQuestion}
              className="w-full mt-4 py-3 bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-900 transition-all"
            >
              Keyingisi <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TrueFalseGame;
