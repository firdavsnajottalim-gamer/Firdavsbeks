export interface TrueFalseQuestion {
  id: number;
  sentence: string;
  isCorrect: boolean;
  explanation: string;
  correctVersion?: string;
}

export const trueFalseQuestions: TrueFalseQuestion[] = [
  {
    id: 1,
    sentence: "I am knowing the answer.",
    isCorrect: false,
    explanation: "'Know' - holat fe'li, -ing olmaydi.",
    correctVersion: "I know the answer."
  },
  {
    id: 2,
    sentence: "She is dancing at the moment.",
    isCorrect: true,
    explanation: "Hozir sodir bo'layotgan harakat uchun to'g'ri ishlatilgan."
  },
  {
    id: 3,
    sentence: "They is playing tennis.",
    isCorrect: false,
    explanation: "'They' bilan 'are' ishlatilishi kerak.",
    correctVersion: "They are playing tennis."
  },
  {
    id: 4,
    sentence: "I am having a big car.",
    isCorrect: false,
    explanation: "Egalik ma'nosida 'have' -ing olmaydi.",
    correctVersion: "I have a big car."
  },
  {
    id: 5,
    sentence: "Listen! The birds are singing.",
    isCorrect: true,
    explanation: "Sezgi a'zolari orqali hozirgi harakatni ifodalashda to'g'ri."
  },
  {
    id: 6,
    sentence: "He is writeing a letter.",
    isCorrect: false,
    explanation: "-e bilan tugagan fe'llarda 'e' tushib qoladi.",
    correctVersion: "He is writing a letter."
  },
  {
    id: 7,
    sentence: "We are understanding you.",
    isCorrect: false,
    explanation: "'Understand' - aqliy holat fe'li, -ing olmaydi.",
    correctVersion: "We understand you."
  },
  {
    id: 8,
    sentence: "Are you liking this movie?",
    isCorrect: false,
    explanation: "'Like' - hissiyot fe'li, -ing olmaydi.",
    correctVersion: "Do you like this movie?"
  },
  {
    id: 9,
    sentence: "I am thinking you are right.",
    isCorrect: false,
    explanation: "Fikr bildirishda 'think' -ing olmaydi.",
    correctVersion: "I think you are right."
  },
  {
    id: 10,
    sentence: "Look! The cat is runing.",
    isCorrect: false,
    explanation: "Qisqa unli + undosh bilan tugasa, undosh ikkilanadi.",
    correctVersion: "Look! The cat is running."
  }
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Qaysi fe'l 'Stative Verb' (holat fe'li) hisoblanadi?",
    options: ["Run", "Eat", "Know", "Jump"],
    correctAnswer: "Know",
    explanation: "'Know' (bilmoq) aqliy holatni bildiradi va odatda -ing olmaydi."
  },
  {
    id: 2,
    question: "Berilganlardan qaysi biri holat fe'li?",
    options: ["Believe", "Walk", "Sing", "Dance"],
    correctAnswer: "Believe",
    explanation: "'Believe' (ishonmoq) fikriy holatni ifodalaydi."
  },
  {
    id: 3,
    question: "Qaysi fe'l odatda Present Continuous (-ing) zamonida ishlatilmaydi?",
    options: ["Play", "Love", "Cook", "Read"],
    correctAnswer: "Love",
    explanation: "'Love' (sevmoq) hissiyot fe'li bo'lib, u davomli zamonda ishlatilmaydi."
  },
  {
    id: 4,
    question: "Holat fe'lini toping:",
    options: ["Understand", "Write", "Speak", "Listen"],
    correctAnswer: "Understand",
    explanation: "'Understand' (tushunmoq) aqliy jarayonni bildiradi."
  },
  {
    id: 5,
    question: "Qaysi fe'l harakatni emas, balki egalikni bildiradi?",
    options: ["Belong", "Go", "Come", "Bring"],
    correctAnswer: "Belong",
    explanation: "'Belong' (tegishli bo'lmoq) egalikni bildiruvchi holat fe'lidir."
  },
  {
    id: 6,
    question: "Sezgi a'zolariga oid holat fe'lini aniqlang:",
    options: ["Hear", "Shout", "Talk", "Whisper"],
    correctAnswer: "Hear",
    explanation: "'Hear' (eshitmoq) ixtiyorsiz sezgi fe'li hisoblanadi."
  },
  {
    id: 7,
    question: "Qaysi fe'l 'Stative Verb' guruhiga kiradi?",
    options: ["Remember", "Forget", "Think (fikr)", "Hammasi to'g'ri"],
    correctAnswer: "Hammasi to'g'ri",
    explanation: "Eslab qolish, unutish va shaxsiy fikr bildirish - bularning barchasi holat fe'llaridir."
  },
  {
    id: 8,
    question: "Egalikni bildiruvchi holat fe'lini toping:",
    options: ["Own", "Buy", "Sell", "Rent"],
    correctAnswer: "Own",
    explanation: "'Own' (egalik qilmoq) narsaning kimga tegishli ekanligini bildiradi."
  },
  {
    id: 9,
    question: "Qaysi fe'l holatni bildiradi?",
    options: ["Seem", "Watch", "Stare", "Look (at)"],
    correctAnswer: "Seem",
    explanation: "'Seem' (tuyulmoq) tashqi ko'rinish yoki holatni bildiradi."
  },
  {
    id: 10,
    question: "Ehtiyojni bildiruvchi holat fe'lini tanlang:",
    options: ["Need", "Take", "Give", "Put"],
    correctAnswer: "Need",
    explanation: "'Need' (muhtoj bo'lmoq/kerak bo'lmoq) holatni ifodalaydi."
  }
];
