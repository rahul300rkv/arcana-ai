import type { LocaleCode } from "@/locales/types";

export interface HistoricalSource {
  id: string;
  domain: "tarot" | "numerology" | "all";
  citation: string;
  note: string;
  url: string;
}

export const HISTORICAL_SOURCES: HistoricalSource[] = [
  {
    id: "waite-1910",
    domain: "tarot",
    citation: "Arthur Edward Waite, The Pictorial Key to the Tarot (1910)",
    note: "Foundational English-language reference for Rider-Waite-Smith Major and Minor Arcana upright and reversed meanings.",
    url: "https://archive.org/details/pictorialkeytota00wait",
  },
  {
    id: "britannica-tarot",
    domain: "tarot",
    citation: "Encyclopaedia Britannica, History & Structure of Tarot",
    note: "Historical overview of 15th-century Italian tarocchi origins, 78-card structure, and modern divinatory traditions.",
    url: "https://www.britannica.com/topic/tarot",
  },
  {
    id: "jung-synchronicity",
    domain: "tarot",
    citation: "C. G. Jung, Synchronicity: An Acausal Connecting Principle (1952)",
    note: "Psychological framework explaining symbolic reflection and meaningful coincidence without deterministic prophecy.",
    url: "https://www.britannica.com/science/synchronicity",
  },
  {
    id: "johari-numerology",
    domain: "numerology",
    citation: "Harish Johari, Numerology: With Tantra, Ayurveda, and Astrology (1990)",
    note: "Primary reference for Indian Vedic Ank Shastra principles, Mulank, Bhagyank, and Navagraha planetary rulerships (1–9).",
    url: "https://archive.org/details/numerologywithta0000joha",
  },
  {
    id: "cheiro-numbers",
    domain: "numerology",
    citation: "Cheiro, Book of Numbers (1926)",
    note: "Classical source for Chaldean 1–8 phonetic letter-value assignments (used in Namank calculations) and compound numbers.",
    url: "https://archive.org/details/cheirosbookofnum00chei",
  },
  {
    id: "britannica-numerology",
    domain: "numerology",
    citation: "Encyclopaedia Britannica, Numerology & Pythagorean Number Symbolism",
    note: "Encyclopedic background on Pythagorean digit reduction, Master Numbers 11 and 22, and historical number traditions.",
    url: "https://www.britannica.com/topic/numerology",
  },
];

export const PRIMARY_SOURCE_URLS = HISTORICAL_SOURCES.map((s) => s.url);

export function getSourcesForDomain(domain: "tarot" | "numerology" | "all" = "all"): HistoricalSource[] {
  if (domain === "all") return HISTORICAL_SOURCES;
  return HISTORICAL_SOURCES.filter((s) => s.domain === domain || s.domain === "all");
}

interface SourcesUi {
  heading: string;
  intro: string;
  compactLabel: string;
  epistemicNote: string;
}

const SOURCES_UI: Record<LocaleCode, SourcesUi> = {
  en: {
    heading: "Primary Historical & Traditional Sources",
    intro:
      "Every reference guide distinguishes historical symbolism and belief-based traditions from empirical claims. Core tarot iconography, Ank Shastra rulerships, and Chaldean tables are cross-checked against standard works:",
    compactLabel: "Primary References:",
    epistemicNote:
      "Tarot and numerology are symbolic traditions presented for education and self-reflection; all arithmetic reductions run deterministically in code.",
  },
  hi: {
    heading: "प्रमुख ऐतिहासिक व पारंपरिक संदर्भ स्रोत",
    intro:
      "प्रत्येक मार्गदर्शिका पारंपरिक प्रतीकात्मकता को वैज्ञानिक तथ्यों से स्पष्ट रूप से अलग रखती है। टैरो प्रतीक, वैदिक अंक शास्त्र (मूलांक/भाग्यांक) और कैल्डियन नामांक नियम मानक संदर्भ ग्रंथों पर आधारित हैं:",
    compactLabel: "प्रमुख संदर्भ स्रोत:",
    epistemicNote:
      "टैरो और अंक ज्योतिष आत्म-चिंतन व शैक्षिक अध्ययन की पारंपरिक प्रणालियाँ हैं; सभी गणनाएँ कोड द्वारा सटीक रूप से होती हैं।",
  },
  hinglish: {
    heading: "Primary Historical & Traditional Sources",
    intro:
      "Har guide traditional symbolism ko empirical facts se alag rakhta hai. Tarot iconography, Ank Shastra aur Chaldean rules in standard references par aadharit hain:",
    compactLabel: "Primary References:",
    epistemicNote:
      "Tarot aur numerology reflection aur study ke traditional frameworks hain; sabhi math calculations deterministic code se run hoti hain.",
  },
  bn: {
    heading: "ঐতিহাসিক ও প্রথাগত প্রধান সূত্রসমূহ",
    intro:
      "প্রতিটি গাইড প্রথাগত প্রতীকবাদকে বৈজ্ঞানিক দাবির থেকে আলাদা রাখে। ট্যারো প্রতীক ও অঙ্কশাস্ত্রের নিয়মাবলী এই প্রামাণ্য গ্রন্থগুলোর ওপর ভিত্তি করে লেখা:",
    compactLabel: "মূল সূত্র:",
    epistemicNote:
      "ট্যারো ও সংখ্যাতত্ত্ব আত্ম-বিশ্লেষণ ও শিক্ষামূলক ঐতিহ্য; সমস্ত গাণিতিক হিসাব নির্ভুল কোডের মাধ্যমে সম্পন্ন হয়।",
  },
  te: {
    heading: "ప్రధాన చారిత్రక & సంప్రదాయ ఆధారాలు",
    intro:
      "ప్రతి గైడ్ సంప్రదాయ చిహ్నాలను శాస్త్రీయ ఆధారాల నుండి వేరుగా చూపుతుంది. టారో మరియు అంక శాస్త్ర నియమాలు ఈ ప్రామాణిక గ్రంథాలపై ఆధారపడి ఉన్నాయి:",
    compactLabel: "ప్రధాన ఆధారాలు:",
    epistemicNote:
      "టారో మరియు సంఖ్యాశాస్త్రం ఆత్మపరిశీలన మరియు అధ్యయనం కోసం సంప్రదాయ పద్ధతులు మాత్రమే.",
  },
  mr: {
    heading: "प्रमुख ऐतिहासिक व पारंपरिक संदर्भ ग्रंथ",
    intro:
      "प्रत्येक मार्गदर्शक पारंपरिक प्रतीके आणि वैज्ञानिक तथ्य यातील फरक स्पष्ट करते. टॅरो व अंकशास्त्राचे नियम खालील मूळ संदर्भांवर आधारित आहेत:",
    compactLabel: "मूळ संदर्भ:",
    epistemicNote:
      "टॅरो व अंकशास्त्र या आत्मचिंतनाच्या पारंपरिक पद्धती आहेत; सर्व गणिती क्रिया अचूक कोडद्वारे होतात.",
  },
  ta: {
    heading: "முதன்மை வரலாற்று மற்றும் மரபு ஆதாரங்கள்",
    intro:
      "ஒவ்வொரு வழிகாட்டியும் மரபுக் குறியீடுகளை அறிவியல் கூற்றுகளிலிருந்து தெளிவாகப் பிரிக்கிறது. டாரோட் மற்றும் எண் கணித விதிகள் கீழ்க்காணும் நூல்களை அடிப்படையாகக் கொண்டவை:",
    compactLabel: "முதன்மை ஆதாரங்கள்:",
    epistemicNote:
      "டாரோட் மற்றும் எண் கணிதம் சுய-சிந்தனைக்கான மரபு வழிகாட்டிகள் மட்டுமே; கணக்கீடுகள் துல்லியமான குறியீட்டால் செய்யப்படுகின்றன.",
  },
  gu: {
    heading: "મુખ્ય ઐતિહાસિક અને પરંપરાગત સંદર્ભો",
    intro:
      "દરેક માર્ગદર્શિકા પરંપરાગત પ્રતીકોને વૈજ્ઞાનિક તથ્યોથી અલગ રાખે છે. ટેરો અને અંકશાસ્ત્રના નિયમો આ પ્રમાણભૂત ગ્રંથો પર આધારિત છે:",
    compactLabel: "મુખ્ય સંદર્ભો:",
    epistemicNote:
      "ટેરો અને અંકશાસ્ત્ર આત્મચિંતન માટેની પરંપરાગત પદ્ધતિઓ છે; તમામ ગણતરીઓ ચોક્કસ કોડ દ્વારા થાય છે.",
  },
  kn: {
    heading: "ಪ್ರಮುಖ ಐತಿಹಾಸಿಕ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಆಕರಗಳು",
    intro:
      "ಪ್ರತಿ ಮಾರ್ಗದರ್ಶಿಯೂ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಕೇತಗಳನ್ನು ವೈಜ್ಞಾನಿಕ ಸತ್ಯಗಳಿಂದ ಪ್ರತ್ಯೇಕಿಸುತ್ತದೆ. ಟ್ಯಾರೋ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರದ ನಿಯಮಗಳು ಈ ಪ್ರಮಾಣಿತ ಕೃತಿಗಳನ್ನು ಆಧರಿಸಿವೆ:",
    compactLabel: "ಪ್ರಮುಖ ಆಕರಗಳು:",
    epistemicNote:
      "ಟ್ಯಾರೋ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರವು ಆತ್ಮಾವಲೋಕನಕ್ಕಾಗಿ ಇರುವ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳಾಗಿವೆ.",
  },
  ml: {
    heading: "പ്രധാന ചരിത്രപരവും പരമ്പരാഗതവുമായ സ്രോതസ്സുകൾ",
    intro:
      "ഓരോ ഗൈഡും പരമ്പരാഗത പ്രതീകങ്ങളെ ശാസ്ത്രീയ വസ്തുതകളിൽ നിന്ന് വ്യക്തമായി വേർതിരിക്കുന്നു. ടാരോയും സംഖ്യാശാസ്ത്രവും ഈ ആധികാരിക ഗ്രന്ഥങ്ങളെ അടിസ്ഥാനമാക്കിയാണ്:",
    compactLabel: "പ്രധാന സ്രോതസ്സുകൾ:",
    epistemicNote:
      "ടാരോയും സംഖ്യാശാസ്ത്രവും ആത്മപരിശോധനയ്ക്കുള്ള പരമ്പരാഗത രീതികൾ മാത്രമാണ്.",
  },
  pa: {
    heading: "ਪ੍ਰਮੁੱਖ ਇਤਿਹਾਸਕ ਅਤੇ ਪਰੰਪਰਾਗਤ ਸਰੋਤ",
    intro:
      "ਹਰ ਗਾਈਡ ਪਰੰਪਰਾਗਤ ਪ੍ਰਤੀਕਾਂ ਨੂੰ ਵਿਗਿਆਨਕ ਤੱਥਾਂ ਤੋਂ ਵੱਖ ਰੱਖਦੀ ਹੈ। ਟੈਰੋ ਅਤੇ ਅੰਕ ਵਿਗਿਆਨ ਦੇ ਨਿਯਮ ਇਹਨਾਂ ਪ੍ਰਮਾਣਿਕ ਗ੍ਰੰਥਾਂ 'ਤੇ ਅਧਾਰਤ ਹਨ:",
    compactLabel: "ਪ੍ਰਮੁੱਖ ਹਵਾਲੇ:",
    epistemicNote:
      "ਟੈਰੋ ਅਤੇ ਅੰਕ ਵਿਗਿਆਨ ਸਵੈ-ਚਿੰਤਨ ਦੀਆਂ ਪਰੰਪਰਾਗਤ ਪ੍ਰਣਾਲੀਆਂ ਹਨ; ਸਾਰੀ ਗਣਨਾ ਸਹੀ ਕੋਡ ਰਾਹੀਂ ਹੁੰਦੀ ਹੈ।",
  },
  or: {
    heading: "ପ୍ରମୁଖ ଐତିହାସିକ ଓ ପାରମ୍ପରିକ ଉତ୍ସ",
    intro:
      "ପ୍ରତ୍ୟେକ ଗାଇଡ୍ ପାରମ୍ପରିକ ପ୍ରତୀକକୁ ବୈଜ୍ଞାନିକ ତଥ୍ୟଠାରୁ ସ୍ପଷ୍ଟ ଭାବେ ଅଲଗା ରଖେ। ଟ୍ୟାରୋ ଓ ଅଙ୍କଶାସ୍ତ୍ର ନିୟମଗୁଡ଼ିକ ଏହି ପ୍ରାମାଣିକ ଗ୍ରନ୍ଥ ଉପରେ ଆଧାରିତ:",
    compactLabel: "ମୂଳ ଉତ୍ସ:",
    epistemicNote:
      "ଟ୍ୟାରୋ ଏବଂ ଅଙ୍କଶାସ୍ତ୍ର ଆତ୍ମଚିନ୍ତନ ପାଇଁ ପାରମ୍ପରିକ ଅଭ୍ୟାସ ମାତ୍ର।",
  },
  as: {
    heading: "প্ৰধান ঐতিহাসিক আৰু পৰম্পৰাগত উৎসসমূহ",
    intro:
      "প্ৰতিটো গাইডে পৰম্পৰাগত প্ৰতীকবাদক বৈজ্ঞানিক তথ্যৰ পৰা পৃথক ৰাখে। টেৰো আৰু সংখ্যাশাস্ত্ৰৰ নিয়মসমূহ এই প্ৰামাণিক গ্ৰন্থসমূহৰ ওপৰত আধাৰিত:",
    compactLabel: "মূল উৎস:",
    epistemicNote:
      "টেৰো আৰু সংখ্যাশাস্ত্ৰ আত্ম-বিশ্লেষণৰ পৰম্পৰাগত পদ্ধতি মাত্ৰ।",
  },
};

export function getSourcesUi(lang: LocaleCode): SourcesUi {
  return SOURCES_UI[lang] ?? SOURCES_UI.en;
}
