import React, { useState } from 'react';
import Lesson from './components/Lesson';
import Game from './components/Game';
import TrueFalseGame from './components/TrueFalseGame';
import QuizGame from './components/QuizGame';
import GameSelection from './components/GameSelection';
import { BookOpen, Gamepad2, Sparkles, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type View = 'lesson' | 'selection' | 'game' | 'truefalse' | 'quiz';

export default function App() {
  const [view, setView] = useState<View>('lesson');

  const handleBackToSelection = () => setView('selection');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {view !== 'lesson' && view !== 'selection' ? (
              <button 
                onClick={handleBackToSelection}
                className="p-2 hover:bg-slate-100 rounded-xl transition-colors mr-2"
              >
                <ChevronLeft className="w-6 h-6 text-slate-600" />
              </button>
            ) : (
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
            )}
            <h1 className="font-bold text-xl tracking-tight text-slate-800 hidden sm:block">
              {view === 'lesson' ? 'Present Continuous' : 'O\'yinlar Olami'}
            </h1>
          </div>
          
          <nav className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setView('lesson')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                view === 'lesson' 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Dars
            </button>
            <button
              onClick={() => setView('selection')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                view !== 'lesson' 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              O'yinlar
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {view === 'lesson' && <Lesson />}
            {view === 'selection' && <GameSelection onSelect={(v) => setView(v)} />}
            {view === 'game' && <Game />}
            {view === 'truefalse' && <TrueFalseGame />}
            {view === 'quiz' && <QuizGame />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer CTA for Lesson View */}
      {view === 'lesson' && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setView('selection')}
            className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-indigo-200 flex items-center gap-3 hover:bg-indigo-700 transition-colors"
          >
            <Gamepad2 className="w-6 h-6" />
            O'yinlarni boshlash
          </motion.button>
        </div>
      )}
    </div>
  );
}
