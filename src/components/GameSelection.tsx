import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, CheckSquare, ListChecks, Play, Sparkles } from 'lucide-react';

interface GameCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  category: string;
  onClick: () => void;
}

const GameCard: React.FC<GameCardProps> = ({ title, description, icon, iconBg, category, onClick }) => (
  <motion.div
    whileHover={{ y: -8 }}
    className="group relative bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-indigo-100/50 transition-all cursor-pointer flex flex-col h-full"
    onClick={onClick}
  >
    {/* Decorative Background Pattern */}
    <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
      <Sparkles className="w-24 h-24 text-slate-900" />
    </div>

    <div className="relative z-10 flex flex-col h-full">
      {/* Icon Container */}
      <div className="mb-6 flex justify-between items-start">
        <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-current/20`}>
          {icon}
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          <Play className="w-4 h-4 fill-current" />
        </div>
      </div>

      <div className="mt-auto">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">
          {category}
        </span>
        <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  </motion.div>
);

interface GameSelectionProps {
  onSelect: (view: 'game' | 'truefalse' | 'quiz') => void;
}

const GameSelection: React.FC<GameSelectionProps> = ({ onSelect }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black text-slate-900 mb-4"
        >
          O'yinni tanlang
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 font-medium"
        >
          Bilimingizni mustahkamlash uchun qiziqarli o'yinlardan birini tanlang
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <GameCard
          title="Gap tuzish"
          category="Puzzle"
          description="So'zlarni to'g'ri tartibda joylashtiring va gaplar tuzing. 20 ta daraja."
          icon={<Gamepad2 className="w-7 h-7" />}
          iconBg="bg-emerald-500"
          onClick={() => onSelect('game')}
        />
        <GameCard
          title="To'g'ri yoki Xato"
          category="Logic"
          description="Grammatik xatolarni toping va bilimingizni sinang. Xatolarni tuzatishni o'rganing."
          icon={<CheckSquare className="w-7 h-7" />}
          iconBg="bg-blue-500"
          onClick={() => onSelect('truefalse')}
        />
        <GameCard
          title="Bilim testi"
          category="Quiz"
          description="Stative verbs va qoidalarni test orqali mustahkamlang. Tasodifiy savollar."
          icon={<ListChecks className="w-7 h-7" />}
          iconBg="bg-purple-500"
          onClick={() => onSelect('quiz')}
        />
      </div>
    </div>
  );
};

export default GameSelection;
