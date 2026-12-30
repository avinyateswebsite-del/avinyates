export interface AppleLanguageItem {
  id: string;
  name: string;
  nativeName: string;
  text: string;
  tagline: string;
  fontFamily: string;
  letterSpacing?: string;
  fontWeight?: number;
}

// Order: 1. Hindi, 2. Global languages (English, Arabic, Chinese, French, Spanish, Japanese, Korean), 3. Regional languages (Malayalam, Tamil, Kannada, Telugu, Marathi)
export const APPLE_LANGUAGES: AppleLanguageItem[] = [
  // 1. Hindi
  {
    id: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    text: "अविन्द्येट्स",
    tagline: "प्रेरणादायी नवाचार",
    fontFamily: "'Noto Serif Devanagari', 'Noto Sans Devanagari', sans-serif",
    letterSpacing: "0.04em",
    fontWeight: 600,
  },
  // 2. Global Languages
  {
    id: "en",
    name: "English",
    nativeName: "English",
    text: "AVINYATES",
    tagline: "Inspiring Innovation",
    fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
    letterSpacing: "0.18em",
    fontWeight: 650,
  },
  {
    id: "ar",
    name: "Arabic",
    nativeName: "العربية",
    text: "أفينياتس",
    tagline: "إلهام الابتكار",
    fontFamily: "'Amiri', 'Noto Naskh Arabic', serif",
    letterSpacing: "0.02em",
    fontWeight: 600,
  },
  {
    id: "zh",
    name: "Chinese",
    nativeName: "中文",
    text: "阿维尼亚茨",
    tagline: "激发创新灵感",
    fontFamily: "'Noto Serif SC', 'Noto Sans SC', sans-serif",
    letterSpacing: "0.08em",
    fontWeight: 500,
  },
  {
    id: "fr",
    name: "French",
    nativeName: "Français",
    text: "AVINYATES",
    tagline: "Inspirer l'Innovation",
    fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
    letterSpacing: "0.18em",
    fontWeight: 650,
  },
  {
    id: "es",
    name: "Spanish",
    nativeName: "Español",
    text: "AVINYATES",
    tagline: "Inspirando la Innovación",
    fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
    letterSpacing: "0.18em",
    fontWeight: 650,
  },
  {
    id: "ja",
    name: "Japanese",
    nativeName: "日本語",
    text: "アヴィニエイツ",
    tagline: "革新への鼓舞",
    fontFamily: "'Noto Serif JP', 'Noto Sans JP', sans-serif",
    letterSpacing: "0.08em",
    fontWeight: 500,
  },
  {
    id: "ko",
    name: "Korean",
    nativeName: "한국어",
    text: "아비니에이츠",
    tagline: "혁신을 향한 영감",
    fontFamily: "'Noto Serif KR', 'Noto Sans KR', sans-serif",
    letterSpacing: "0.06em",
    fontWeight: 500,
  },
  // 3. Regional Languages
  {
    id: "ml",
    name: "Malayalam",
    nativeName: "മലയാളം",
    text: "അവിന്യാറ്റ്സ്",
    tagline: "നവീകരണത്തിന്റെ പ്രചോദനം",
    fontFamily: "'Noto Serif Malayalam', sans-serif",
    letterSpacing: "0.03em",
    fontWeight: 600,
  },
  {
    id: "ta",
    name: "Tamil",
    nativeName: "தமிழ்",
    text: "அவின்டேட்ஸ்",
    tagline: "புதுமையின் உத்வேகம்",
    fontFamily: "'Noto Serif Tamil', 'Noto Sans Tamil', sans-serif",
    letterSpacing: "0.03em",
    fontWeight: 500,
  },
  {
    id: "kn",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    text: "ಅವಿನ್ಯಾಟ್ಸ್",
    tagline: "ನಾವೀನ್ಯತೆಯ ಪ್ರೇರಣೆ",
    fontFamily: "'Noto Serif Kannada', sans-serif",
    letterSpacing: "0.03em",
    fontWeight: 500,
  },
  {
    id: "te",
    name: "Telugu",
    nativeName: "తెలుగు",
    text: "అవిన్యాట్స్",
    tagline: "ఆవిష్కరణల ప్రేరణ",
    fontFamily: "'Noto Serif Telugu', sans-serif",
    letterSpacing: "0.03em",
    fontWeight: 500,
  },
  {
    id: "mr",
    name: "Marathi",
    nativeName: "मराठी",
    text: "अविन्द्येट्स",
    tagline: "प्रेरणादायी नाविन्यता",
    fontFamily: "'Noto Serif Devanagari', 'Noto Sans Devanagari', sans-serif",
    letterSpacing: "0.04em",
    fontWeight: 600,
  },
];
