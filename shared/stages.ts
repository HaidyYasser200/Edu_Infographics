export const STAGES = [
  {
    id: 1,
    number: 1,
    arabicTitle: "ما هو الإنفوجرافيك؟",
    arabicDescription: "تعلم أساسيات الإنفوجرافيك وأهميته في نقل المعلومات بشكل بصري",
    gameType: "multipleChoice",
    icon: "🎨",
  },
  {
    id: 2,
    number: 2,
    arabicTitle: "أنواع الإنفوجرافيك",
    arabicDescription: "اكتشف أنواع الإنفوجرافيك المختلفة واستخداماتها",
    gameType: "matching",
    icon: "📊",
  },
  {
    id: 3,
    number: 3,
    arabicTitle: "التسلسل البصري",
    arabicDescription: "فهم كيفية توجيه انتباه المشاهد من خلال التسلسل البصري",
    gameType: "dragDrop",
    icon: "👁️",
  },
  {
    id: 4,
    number: 4,
    arabicTitle: "الألوان والخطوط",
    arabicDescription: "اختر الألوان والخطوط المناسبة لتصميمك",
    gameType: "fillBlank",
    icon: "🎨",
  },
  {
    id: 5,
    number: 5,
    arabicTitle: "الأيقونات والرموز",
    arabicDescription: "استخدام الأيقونات والرموز بفعالية في التصميم",
    gameType: "multipleChoice",
    icon: "⭐",
  },
  {
    id: 6,
    number: 6,
    arabicTitle: "قواعد التصميم",
    arabicDescription: "تعلم القواعد الأساسية لتصميم إنفوجرافيك احترافي",
    gameType: "matching",
    icon: "📐",
  },
  {
    id: 7,
    number: 7,
    arabicTitle: "عرض البيانات",
    arabicDescription: "طرق فعالة لعرض البيانات والإحصائيات",
    gameType: "dragDrop",
    icon: "📈",
  },
  {
    id: 8,
    number: 8,
    arabicTitle: "أخطاء شائعة",
    arabicDescription: "تعرف على الأخطاء الشائعة وكيفية تجنبها",
    gameType: "fillBlank",
    icon: "⚠️",
  },
  {
    id: 9,
    number: 9,
    arabicTitle: "تحليل نماذج حقيقية",
    arabicDescription: "حلل نماذج إنفوجرافيك حقيقية من الشركات المشهورة",
    gameType: "matching",
    icon: "🔍",
  },
  {
    id: 10,
    number: 10,
    arabicTitle: "التحدي النهائي",
    arabicDescription: "اختبر جميع ما تعلمته في تحدٍ شامل",
    gameType: "multipleChoice",
    icon: "🏆",
  },
];

export const GAME_TYPES = {
  matching: "توصيل",
  fillBlank: "أكمل الفراغ",
  multipleChoice: "اختيار من متعدد",
  dragDrop: "سحب وإفلات",
};

export const EMOTIONS = {
  happy: "سعيد 😊",
  neutral: "محايد 😐",
  bored: "ملل 😴",
  angry: "غضب 😠",
  confused: "حيرة 🤔",
};

export type GameType = keyof typeof GAME_TYPES;
export type Emotion = keyof typeof EMOTIONS;
