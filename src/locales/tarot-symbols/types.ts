import type { LocaleCode } from "../types";

export interface SymbolEntry {
  name: string;
  meaning: string;
}

export type LocalizedSymbolEntry = Record<LocaleCode, SymbolEntry>;

export interface TarotSymbolDisplay {
  id: string;
  name: string;
  meaning: string;
}

export const SYMBOLS_UI: Record<
  LocaleCode,
  {
    sectionHeadingSuffix: string;
    sectionSubheading: string;
    quickLabel: string;
  }
> = {
  en: {
    sectionHeadingSuffix: "Symbols & Visual Imagery",
    sectionSubheading: "Key Rider–Waite–Smith artwork details and what each visual sign represents in a reading.",
    quickLabel: "Key Symbols",
  },
  hi: {
    sectionHeadingSuffix: "प्रतीक और दृश्य अर्थ",
    sectionSubheading: "राइडर–वेट–स्मिथ कार्ड के प्रमुख चित्र-प्रतीक और रीडिंग में उनका गूढ़ संकेत।",
    quickLabel: "प्रमुख प्रतीक",
  },
  hinglish: {
    sectionHeadingSuffix: "Symbols aur Visual Meaning",
    sectionSubheading: "Rider–Waite–Smith card ke khaas visual symbols aur reading mein unka matlab.",
    quickLabel: "Key Symbols",
  },
  bn: {
    sectionHeadingSuffix: "প্রতীক ও চিত্রের অর্থ",
    sectionSubheading: "রাইডার–ওয়েট–স্মিথ কার্ডের মূল প্রতীক এবং রিডিংয়ে সেগুলোর তাৎপর্য।",
    quickLabel: "মূল প্রতীক",
  },
  te: {
    sectionHeadingSuffix: "చిహ్నాలు మరియు దృశ్య అర్థాలు",
    sectionSubheading: "రైడర్–వైట్–స్మిత్ కార్డ్‌లోని ప్రధాన చిహ్నాలు మరియు రీడింగ్‌లో వాటి సంకేతాలు.",
    quickLabel: "ప్రధాన చిహ్నాలు",
  },
  mr: {
    sectionHeadingSuffix: "प्रतीके आणि दृश्य अर्थ",
    sectionSubheading: "रायडर–वेट–स्मिथ कार्डमधील मुख्य प्रतीके आणि वाचनातील त्यांचा अर्थ.",
    quickLabel: "मुख्य प्रतीके",
  },
  ta: {
    sectionHeadingSuffix: "சின்னங்களும் காட்சி அர்த்தங்களும்",
    sectionSubheading: "ரைடர்–வெயிட்–ஸ்மித் அட்டையின் முக்கிய சின்னங்களும் வாசிப்பில் அவற்றின் பொருளும்.",
    quickLabel: "முக்கிய சின்னங்கள்",
  },
  gu: {
    sectionHeadingSuffix: "પ્રતીકો અને દ્રશ્ય અર્થ",
    sectionSubheading: "રાઇડર–વેઇટ–સ્મિથ કાર્ડના મુખ્ય પ્રતીકો અને રીડિંગમાં તેમનો સંકેત.",
    quickLabel: "મુખ્ય પ્રતીકો",
  },
  kn: {
    sectionHeadingSuffix: "ಚಿಹ್ನೆಗಳು ಮತ್ತು ದೃಶ್ಯ ಅರ್ಥ",
    sectionSubheading: "ರೈಡರ್–ವೈಟ್–ಸ್ಮಿತ್ ಕಾರ್ಡ್‌ನ ಪ್ರಮುಖ ಚಿಹ್ನೆಗಳು ಮತ್ತು ರೀಡಿಂಗ್‌ನಲ್ಲಿ ಅವುಗಳ ಅರ್ಥ.",
    quickLabel: "ಪ್ರಮುಖ ಚಿಹ್ನೆಗಳು",
  },
  ml: {
    sectionHeadingSuffix: "ചിഹ്നങ്ങളും ദൃശ്യ അർത്ഥവും",
    sectionSubheading: "റൈഡർ–വെയ്റ്റ്–സ്മിത്ത് കാർഡിലെ പ്രധാന ചിഹ്നങ്ങളും അവയുടെ സൂചനകളും.",
    quickLabel: "പ്രധാന ചിഹ്നങ്ങൾ",
  },
  pa: {
    sectionHeadingSuffix: "ਪ੍ਰਤੀਕ ਅਤੇ ਚਿੱਤਰ ਅਰਥ",
    sectionSubheading: "ਰਾਈਡਰ–ਵੇਟ–ਸਮਿੱਥ ਕਾਰਡ ਦੇ ਮੁੱਖ ਚਿੰਨ੍ਹ ਅਤੇ ਰੀਡਿੰਗ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦਾ ਅਰਥ।",
    quickLabel: "ਮੁੱਖ ਪ੍ਰਤੀਕ",
  },
  or: {
    sectionHeadingSuffix: "ପ୍ରତୀକ ଓ ଦୃଶ୍ୟ ଅର୍ଥ",
    sectionSubheading: "ରାଇଡର୍–ୱେଟ୍–ସ୍ମିଥ୍ କାର୍ଡର ମୁଖ୍ୟ ପ୍ରତୀକ ଏବଂ ଏହାର ଗଭୀର ସଙ୍କେତ।",
    quickLabel: "ମୁଖ୍ୟ ପ୍ରତୀକ",
  },
  as: {
    sectionHeadingSuffix: "প্ৰতীক আৰু দৃশ্য অৰ্থ",
    sectionSubheading: "ৰাইডাৰ–ৱেইট–স্মিথ কাৰ্ডৰ মুখ্য প্ৰতীকসমূহ আৰু পাঠত ইয়াৰ অৰ্থ।",
    quickLabel: "মুখ্য প্ৰতীক",
  },
};
