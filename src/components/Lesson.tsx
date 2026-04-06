import React from 'react';
import { motion } from 'motion/react';
import { Info, AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';

const Lesson: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8 pb-20">
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <h2 className="text-2xl font-bold text-indigo-600 mb-4 flex items-center gap-2">
          <Info className="w-6 h-6" />
          1. Tuzilishi (Formula)
        </h2>
        <p className="text-slate-600 mb-4">
          Bu zamonni yasash uchun bizga <strong>to be (am, is, are)</strong> yordamchi fe'li va asosiy fe'lga qo'shiladigan <strong>-ing</strong> qo'shimchasi kerak bo'ladi.
        </p>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="border p-3 text-left">Shakli</th>
                <th className="border p-3 text-left">Formula</th>
                <th className="border p-3 text-left">Misol</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-3 font-medium">Darak (Affirmative)</td>
                <td className="border p-3 text-indigo-600">Subject + am/is/are + V-ing</td>
                <td className="border p-3 italic text-slate-700">I am writing a letter.</td>
              </tr>
              <tr>
                <td className="border p-3 font-medium">Inkor (Negative)</td>
                <td className="border p-3 text-rose-600">Subject + am/is/are + not + V-ing</td>
                <td className="border p-3 italic text-slate-700">She is not (isn't) sleeping now.</td>
              </tr>
              <tr>
                <td className="border p-3 font-medium">So'roq (Interrogative)</td>
                <td className="border p-3 text-amber-600">Am/Is/Are + Subject + V-ing?</td>
                <td className="border p-3 italic text-slate-700">Are they playing football?</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <p className="text-sm font-medium text-indigo-800">Eslatma:</p>
          <ul className="list-disc list-inside text-indigo-700 text-sm mt-1">
            <li>I → am</li>
            <li>He, She, It → is</li>
            <li>We, You, They → are</li>
          </ul>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <h2 className="text-2xl font-bold text-indigo-600 mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-6 h-6" />
          2. Ishlatilish holatlari
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-2">Ayni damda sodir bo'layotgan ish-harakatlar:</h3>
            <p className="text-slate-600 italic">Look! It is raining. (Qarang! Yomg'ir yog'yapti.)</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-2">Vaqtinchalik holatlar (hozirgi kunlarda):</h3>
            <p className="text-slate-600 italic">I am reading an interesting book these days. (Shu kunlarda qiziqarli kitob o'qiyapman.)</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-2">Kelajakdagi aniq rejalashtirilgan ishlar:</h3>
            <p className="text-slate-600 italic">We are flying to London tomorrow. (Ertaga Londonga uchib ketyapmiz.)</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-2">Jahl yoki shikoyatni ifodalashda (always bilan):</h3>
            <p className="text-slate-600 italic">You are always losing your keys! (Sen doim kalitlaringni yo'qotib yurishingdan charchadim!)</p>
          </div>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <h2 className="text-2xl font-bold text-indigo-600 mb-4">3. Imlo qoidalari (-ing qo'shilishi)</h2>
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
            <span><strong>-e bilan tugasa</strong>, e tushib qoladi: make → making, write → writing.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
            <span><strong>Unli + Undosh bilan tugasa</strong> (qisqa so'zlarda), oxirgi undosh ikkilanadi: sit → sitting, run → running.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
            <span><strong>-ie bilan tugasa</strong>, u y ga o'zgaradi: die → dying, lie → lying.</span>
          </li>
        </ul>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-rose-50 rounded-2xl shadow-sm border border-rose-200 p-6"
      >
        <h2 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
          <AlertCircle className="w-6 h-6" />
          4. Stative Verbs (Holat fe'llari)
        </h2>
        <p className="text-rose-900 mb-4 font-medium">
          Ammo Present Continuousda shunday fe'llar borki, ularni -ing qo'shmasdan ishlatiladi, aks holda grammatik xato bo'lib qoladi.
        </p>
        <p className="text-slate-700 mb-6">
          Ular jismoniy harakatni emas, balki aqliy holat, his-tuyg'u, egalik yoki sezgini ifodalagani uchun davomli zamonda (-ing qo'shimchasi bilan) ishlatilmaydi.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-bold text-rose-800 border-b border-rose-200 pb-1">1. Hissiyot fe'llari</h3>
            <p className="text-sm text-slate-600">Like, Love, Hate, Dislike, Enjoy, Prefer, Adore.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-rose-800 border-b border-rose-200 pb-1">2. Aqliy faoliyat fe'llari</h3>
            <p className="text-sm text-slate-600">Know, Understand, Believe, Remember, Forget, Think, Mean, Doubt, Realize, Suppose.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-rose-800 border-b border-rose-200 pb-1">3. Egalik fe'llari</h3>
            <p className="text-sm text-slate-600">Have/Has (bor bo'lmoq), Own, Belong, Possess, Contain.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-rose-800 border-b border-rose-200 pb-1">4. Sezgi a'zolari fe'llari</h3>
            <p className="text-sm text-slate-600">See, Hear, Smell, Taste, Feel.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-rose-800 border-b border-rose-200 pb-1">5. Boshqa holat fe'llari</h3>
            <p className="text-sm text-slate-600">Be, Exist, Need, Want, Cost, Weight, Seem/Appear.</p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-white rounded-xl border border-rose-200">
          <h3 className="font-bold text-rose-600 mb-3 flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            ⚠️ Muhim istisno!
          </h3>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-bold">Think:</p>
              <p className="text-slate-600 italic">I think you are right. (Fikr/Holat)</p>
              <p className="text-slate-600 italic">I am thinking about the exam. (Harakat/Jarayon)</p>
            </div>
            <div>
              <p className="font-bold">Have:</p>
              <p className="text-slate-600 italic">I have a car. (Egalik)</p>
              <p className="text-slate-600 italic">I am having lunch. (Harakat)</p>
            </div>
            <div>
              <p className="font-bold">See:</p>
              <p className="text-slate-600 italic">I see a bird. (Sezgi)</p>
              <p className="text-slate-600 italic">I am seeing my doctor tomorrow. (Uchrashuv/Harakat)</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-indigo-600 rounded-2xl shadow-lg p-6 text-white"
      >
        <h2 className="text-2xl font-bold mb-4">5. Kalit so'zlar (Signal words)</h2>
        <div className="flex flex-wrap gap-3">
          {['Now', 'At the moment', 'Today', 'Listen!', 'Look!', 'These days'].map((word) => (
            <span key={word} className="px-4 py-2 bg-white/20 rounded-full font-medium backdrop-blur-sm">
              {word}
            </span>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default Lesson;
