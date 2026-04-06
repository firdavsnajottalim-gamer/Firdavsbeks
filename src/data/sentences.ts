export interface Sentence {
  id: number;
  words: string[];
  correctOrder: string[];
  translation: string;
}

export const sentences: Sentence[] = [
  {
    id: 1,
    words: ["sleeping", "I'm", "now"],
    correctOrder: ["I'm", "sleeping", "now"],
    translation: "Men hozir uxlayapman"
  },
  {
    id: 2,
    words: ["is", "She", "reading", "book", "a"],
    correctOrder: ["She", "is", "reading", "a", "book"],
    translation: "U kitob o'qiyapti"
  },
  {
    id: 3,
    words: ["playing", "They", "are", "football"],
    correctOrder: ["They", "are", "playing", "football"],
    translation: "Ular futbol o'ynashyapti"
  },
  {
    id: 4,
    words: ["raining", "It", "is", "outside"],
    correctOrder: ["It", "is", "raining", "outside"],
    translation: "Tashqarida yomg'ir yog'yapti"
  },
  {
    id: 5,
    words: ["not", "We", "are", "watching", "TV"],
    correctOrder: ["We", "are", "not", "watching", "TV"],
    translation: "Biz televizor ko'rmayapmiz"
  },
  {
    id: 6,
    words: ["you", "Are", "listening", "to", "me?"],
    correctOrder: ["Are", "you", "listening", "to", "me?"],
    translation: "Meni eshityapsizmi?"
  },
  {
    id: 7,
    words: ["cooking", "My", "mother", "is", "dinner"],
    correctOrder: ["My", "mother", "is", "cooking", "dinner"],
    translation: "Onam kechki ovqat pishiryaptilar"
  },
  {
    id: 8,
    words: ["is", "He", "running", "fast"],
    correctOrder: ["He", "is", "running", "fast"],
    translation: "U tez yuguryapti"
  },
  {
    id: 9,
    words: ["working", "I", "am", "today"],
    correctOrder: ["I", "am", "working", "today"],
    translation: "Men bugun ishlayapman"
  },
  {
    id: 10,
    words: ["are", "What", "doing?", "you"],
    correctOrder: ["What", "are", "you", "doing?"],
    translation: "Siz nima qilyapsiz?"
  },
  {
    id: 11,
    words: ["waiting", "She", "is", "for", "bus", "the"],
    correctOrder: ["She", "is", "waiting", "for", "the", "bus"],
    translation: "U avtobus kutyapti"
  },
  {
    id: 12,
    words: ["learning", "We", "are", "English"],
    correctOrder: ["We", "are", "learning", "English"],
    translation: "Biz ingliz tilini o'rganyapmiz"
  },
  {
    id: 13,
    words: ["is", "The", "sun", "shining"],
    correctOrder: ["The", "sun", "is", "shining"],
    translation: "Quyosh charqlab turibdi"
  },
  {
    id: 14,
    words: ["coming", "They", "are", "here"],
    correctOrder: ["They", "are", "coming", "here"],
    translation: "Ular bu yerga kelyaptilar"
  },
  {
    id: 15,
    words: ["not", "is", "He", "feeling", "well"],
    correctOrder: ["He", "is", "not", "feeling", "well"],
    translation: "U o'zini yaxshi his qilmayapti"
  },
  {
    id: 16,
    words: ["you", "Are", "joking?"],
    correctOrder: ["Are", "you", "joking?"],
    translation: "Hazillashyapsizmi?"
  },
  {
    id: 17,
    words: ["writing", "I", "am", "email", "an"],
    correctOrder: ["I", "am", "writing", "an", "email"],
    translation: "Men elektron pochta yozyapman"
  },
  {
    id: 18,
    words: ["is", "Who", "singing?"],
    correctOrder: ["Who", "is", "singing?"],
    translation: "Kim qo'shiq aytyapti?"
  },
  {
    id: 19,
    words: ["looking", "We", "are", "for", "keys", "our"],
    correctOrder: ["We", "are", "looking", "for", "our", "keys"],
    translation: "Biz kalitlarimizni qidiryapmiz"
  },
  {
    id: 20,
    words: ["is", "It", "getting", "dark"],
    correctOrder: ["It", "is", "getting", "dark"],
    translation: "Qorong'i tushyapti"
  }
];
