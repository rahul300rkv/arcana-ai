import type { LocaleCode } from "@/locales/types";

export interface HistoricalSource {
  id: string;
  domain: "tarot" | "numerology" | "all";
  /** Bibliographic citation title (kept in original scholarly form across locales). */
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

const SOURCE_NOTES_I18N: Record<string, Record<Exclude<LocaleCode, "en">, string>> = {
  "waite-1910": {
    hi: "राइडर-वेट-स्मिथ मेजर और माइनर आर्काना के सीधे व उल्टे अर्थों के लिए आधारभूत ऐतिहासिक संदर्भ ग्रंथ।",
    hinglish: "Rider-Waite-Smith Major aur Minor Arcana ke upright aur reversed meanings ke liye foundational reference.",
    bn: "রাইডার-ওয়েট-স্মিথ মেজর ও মাইনর আর্কানার সোজা ও উল্টো অর্থের মূল ঐতিহাসিক সূত্র।",
    te: "రైడర్-వెయిట్-స్మిత్ మేజర్, మైనర్ ఆర్కానా నిలువు మరియు తలకిందుల అర్థాలకు మూల గ్రంథం.",
    mr: "रायडर-वेट-स्मिथ मेजर व मायनर आर्कानाच्या सरळ व उलट्या अर्थांसाठी मूलभूत संदर्भ ग्रंथ.",
    ta: "ரைடர்-வெயிட்-ஸ்மித் மேஜர் மற்றும் மைனர் ஆர்கானா நேரான, தலைகீழ் அர்த்தங்களுக்கான அடிப்படை நூல்.",
    gu: "રાઇડર-વેઇટ-સ્મિથ મેજર અને માઇનર આર્કાનાના સીધા અને ઊંધા અર્થ માટેનું મૂળ સંદર્ભ પુસ્તક.",
    kn: "ರೈಡರ್-ವೈಟ್-ಸ್ಮಿತ್ ಮೇಜರ್ ಮತ್ತು ಮೈನರ್ ಆರ್ಕಾನಾದ ನೇರ, ತಲೆಕೆಳಗಾದ ಅರ್ಥಗಳ ಮೂಲ ಆಕರ ಗ್ರಂಥ.",
    ml: "റൈഡർ-വെയ്റ്റ്-സ്മിത്ത് മേജർ, മൈനർ അർക്കാന അർത്ഥങ്ങൾക്കുള്ള അടിസ്ഥാന റഫറൻസ് ഗ്രന്ഥം.",
    pa: "ਰਾਈਡਰ-ਵੇਟ-ਸਮਿੱਥ ਮੇਜਰ ਅਤੇ ਮਾਈਨਰ ਆਰਕਾਨਾ ਦੇ ਸਿੱਧੇ ਤੇ ਉਲਟੇ ਅਰਥਾਂ ਲਈ ਬੁਨਿਆਦੀ ਹਵਾਲਾ ਗ੍ਰੰਥ।",
    or: "ରାଇଡର୍-ୱେଟ୍-ସ୍ମିଥ୍ ମେଜର୍ ଓ ମାଇନର୍ ଆର୍କାନାର ସିଧା ଓ ଓଲଟା ଅର୍ଥ ପାଇଁ ମୂଳ ଆଧାର ଗ୍ରନ୍ଥ।",
    as: "ৰাইডাৰ-ৱেইট-স্মিথ মেজৰ ও মাইনৰ আৰ্কানাৰ পোন ও ওলোটা অৰ্থৰ মূল ঐতিহাসিক গ্ৰন্থ।",
  },
  "britannica-tarot": {
    hi: "15वीं सदी की इतालवी तारोची परंपरा, 78-कार्ड संरचना और आधुनिक टैरो इतिहास का प्रामाणिक विवरण।",
    hinglish: "15th-century Italian tarocchi origins, 78-card structure aur modern tarot traditions ka historical overview.",
    bn: "পঞ্চদশ শতকের ইতালীয় তারোচি উৎপত্তি, ৭৮-কার্ড কাঠামো এবং আধুনিক ট্যারো ঐতিহ্যের ঐতিহাসিক বিবরণ।",
    te: "15వ శతాబ్దపు ఇటాలియన్ టారోచి మూలాలు, 78-కార్డుల నిర్మాణం మరియు ఆధునిక సంప్రదాయాల చరిత్ర.",
    mr: "१५व्या शतकातील इटालियन तारोची मूळ, ७८-कार्ड रचना आणि आधुनिक टॅरो परंपरांचा ऐतिहासिक आढावा.",
    ta: "15-ஆம் நூற்றாண்டு இத்தாலிய டாரோச்சி தோற்றம், 78-அட்டை அமைப்பு மற்றும் நவீன மரபுகளின் வரலாற்றுப் பார்வை.",
    gu: "૧૫મી સદીની ઇટાલિયન તારોચી ઉત્પત્તિ, ૭૮-કાર્ડ માળખું અને આધુનિક ટેરો પરંપરાઓની ઐતિહાસિક માહિતી.",
    kn: "15ನೇ ಶತಮಾನದ ಇಟಾಲಿಯನ್ ಟಾರೋಚಿ ಮೂಲ, 78-ಕಾರ್ಡ್ ರಚನೆ ಮತ್ತು ಆಧುನಿಕ ಟ್ಯಾರೋ ಪರಂಪರೆಯ ಐತಿಹಾಸಿಕ ವಿವರಣೆ.",
    ml: "15-ആം നൂറ്റാണ്ടിലെ ഇറ്റാലിയൻ ടാരോച്ചി ഉത്ഭവവും 78-കാർഡ് ഘടനയും വിശദീകരിക്കുന്ന ചരിത്ര വിവരണം.",
    pa: "15ਵੀਂ ਸਦੀ ਦੇ ਇਤਾਲਵੀ ਤਾਰੋਚੀ ਮੂਲ, 78-ਕਾਰਡ ਢਾਂਚੇ ਅਤੇ ਆਧੁਨਿਕ ਟੈਰੋ ਪਰੰਪਰਾਵਾਂ ਦਾ ਇਤਿਹਾਸਕ ਵੇਰਵਾ।",
    or: "୧୫ଶ ଶତାବ୍ଦୀର ଇଟାଲୀୟ ତାରୋଚି ଉତ୍ପତ୍ତି, ୭୮-କାର୍ଡ ଗଠନ ଓ ଆଧୁନିକ ଟ୍ୟାରୋ ପରମ୍ପରାର ଐତିହାସିକ ବିବରଣୀ।",
    as: "১৫শ শতিকাৰ ইটালীয় তাৰোচ্চি উৎপত্তি, ৭৮-কাৰ্ড গাঁথনি আৰু আধুনিক টেৰো পৰম্পৰাৰ ঐতিহাসিক বিৱৰণ।",
  },
  "jung-synchronicity": {
    hi: "बिना किसी भविष्यवाणी के प्रतीकात्मक आत्म-चिंतन और सार्थक संयोग को समझाने वाला मनोवैज्ञानिक सिद्धांत।",
    hinglish: "Deterministic prophecy ke bina symbolic reflection aur meaningful coincidence samjhane wala psychological framework.",
    bn: "নিশ্চিত ভবিষ্যদ্বাণী ছাড়াই প্রতীকী আত্মচিন্তন ও অর্থবহ সমাপতন বোঝানোর মনস্তাত্ত্বিক দৃষ্টিভঙ্গি।",
    te: "భవిష్యవాణి కాకుండా ప్రతీకాత్మక ఆత్మపరిశీలన మరియు అర్థవంతమైన యాదృచ్ఛికతను వివరించే మనస్తత్వ సిద్ధాంతం.",
    mr: "निश्चित भविष्यवाणीशिवाय प्रतीकात्मक आत्मचिंतन आणि अर्थपूर्ण योगायोग स्पष्ट करणारी मानसशास्त्रीय चौकट.",
    ta: "தீர்க்கதரிசனம் இன்றி, குறியீட்டுச் சிந்தனை மற்றும் அர்த்தமுள்ள தற்செயல்களை விளக்கும் உளவியல் கோட்பாடு.",
    gu: "નિશ્ચિત ભવિષ્યવાણી વિના પ્રતીકાત્મક આત્મચિંતન અને અર્થપૂર્ણ સંયોગ સમજાવતો મનોવૈજ્ઞાનિક સિદ્ધાંત.",
    kn: "ನಿರ್ಧಾರಿತ ಭವಿಷ್ಯವಾಣಿಯಿಲ್ಲದೆ ಸಾಂಕೇತಿಕ ಚಿಂತನೆ ಮತ್ತು ಅರ್ಥಪೂರ್ಣ ಕಾಕತಾಳೀಯತೆಯನ್ನು ವಿವರಿಸುವ ಮನೋವೈಜ್ಞಾನಿಕ ದೃಷ್ಟಿಕೋನ.",
    ml: "പ്രവചനമില്ലാതെ പ്രതീകാത്മക ആത്മപരിശോധനയും അർത്ഥവത്തായ യാദൃച്ഛികതയും വിശദീകരിക്കുന്ന മനഃശാസ്ത്ര തത്ത്വം.",
    pa: "ਪੱਕੀ ਭਵਿੱਖਬਾਣੀ ਤੋਂ ਬਿਨਾਂ ਪ੍ਰਤੀਕਾਤਮਕ ਚਿੰਤਨ ਅਤੇ ਅਰਥਪੂਰਨ ਸਬੱਬ ਨੂੰ ਸਮਝਾਉਣ ਵਾਲਾ ਮਨੋਵਿਗਿਆਨਕ ਸਿਧਾਂਤ।",
    or: "ନିଶ୍ଚିତ ଭବିଷ୍ୟବାଣୀ ବିନା ପ୍ରତୀକାତ୍ମକ ଆତ୍ମଚିନ୍ତନ ଓ ଅର୍ଥପୂର୍ଣ୍ଣ ସଂଯୋଗ ବୁଝାଉଥିବା ମନୋବୈଜ୍ଞାନିକ ସିଦ୍ଧାନ୍ତ।",
    as: "নিশ্চিত ভৱিষ্যদ্বাণী অবিহনে প্ৰতীকী আত্মচিন্তন আৰু অৰ্থপূৰ্ণ সংযোগ বুজোৱা মনোবৈজ্ঞানিক ধাৰণা।",
  },
  "johari-numerology": {
    hi: "भारतीय वैदिक अंक शास्त्र, मूलांक, भाग्यांक और नवग्रह स्वामित्व (1–9) का प्रमुख प्रामाणिक स्रोत।",
    hinglish: "Indian Vedic Ank Shastra, Mulank, Bhagyank aur Navagraha planetary rulerships (1–9) ka primary reference.",
    bn: "ভারতীয় বৈদিক অঙ্কশাস্ত্র, মূলাঙ্ক, ভাগ্যাঙ্ক ও নবগ্রহ অধিপতিত্বের (১–৯) প্রধান প্রামাণ্য গ্রন্থ।",
    te: "భారతీయ వేద అంక శాస్త్రం, మూలాంకం, భాగ్యాంకం మరియు నవగ్రహ అధిపత్యాలకు (1–9) ప్రధాన ఆధారం.",
    mr: "भारतीय वैदिक अंकशास्त्र, मूलांक, भाग्यांक व नवग्रह स्वामित्वाचा (१–९) प्रमुख संदर्भ ग्रंथ.",
    ta: "இந்திய வேத எண் கணிதம், மூல எண், விதி எண் மற்றும் நவக்கிரக ஆட்சி (1–9) பற்றிய முதன்மை நூல்.",
    gu: "ભારતીય વૈદિક અંકશાસ્ત્ર, મૂળાંક, ભાગ્યાંક અને નવગ્રહ સ્વામિત્વ (૧–૯) નો મુખ્ય આધારભૂત ગ્રંથ.",
    kn: "ಭಾರತೀಯ ವೈದಿಕ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ, ಮೂಲಾಂಕ, ಭಾಗ್ಯಾಂಕ ಮತ್ತು ನವಗ್ರಹ ಅಧಿಪತ್ಯದ (1–9) ಪ್ರಮುಖ ಆಕರ.",
    ml: "ഭാരതീയ വേദ സംഖ്യാശാസ്ത്രം, മൂലാംഗം, ഭാഗ്യാങ്കം, നവഗ്രഹ അധിപത്യം (1–9) എന്നിവയുടെ പ്രധാന റഫറൻസ്.",
    pa: "ਭਾਰਤੀ ਵੈਦਿਕ ਅੰਕ ਵਿਗਿਆਨ, ਮੂਲਾਂਕ, ਭਾਗਾਂਕ ਅਤੇ ਨਵਗ੍ਰਹਿ ਸੁਆਮਿਤਾ (1–9) ਦਾ ਮੁੱਖ ਸਰੋਤ।",
    or: "ଭାରତୀୟ ବୈଦିକ ଅଙ୍କଶାସ୍ତ୍ର, ମୂଳାଙ୍କ, ଭାଗ୍ୟାଙ୍କ ଓ ନବଗ୍ରହ ଅଧିପତିତ୍ୱ (୧–୯) ର ପ୍ରମୁଖ ଆଧାର।",
    as: "ভাৰতীয় বৈদিক সংখ্যাশাস্ত্ৰ, মূলাংক, ভাগ্যাংক আৰু নৱগ্ৰহ অধিপতিত্বৰ (১–৯) মূল প্ৰামাণিক উৎস।",
  },
  "cheiro-numbers": {
    hi: "नामांक गणना में प्रयुक्त कैल्डियन 1–8 अक्षर-मान प्रणाली और संयुक्त अंकों का शास्त्रीय ग्रंथ।",
    hinglish: "Namank calculation mein use hone wali Chaldean 1–8 letter-value table aur compound numbers ka classical source.",
    bn: "নামাঙ্ক গণনায় ব্যবহৃত ক্যালডিয়ান ১–৮ অক্ষর-মান ও যৌগিক সংখ্যার ধ্রুপদী সূত্র।",
    te: "నామాంకం గణనలో వాడే కల్డియన్ 1–8 అక్షర విలువలు మరియు సంయుక్త సంఖ్యలకు శాస్త్రీయ ఆధారం.",
    mr: "नामांक गणनेसाठी वापरल्या जाणाऱ्या कॅल्डियन १–८ अक्षर-मान प्रणालीचा अभिजात स्रोत.",
    ta: "பெயர் எண் கணக்கீட்டில் பயன்படும் கால்டியன் 1–8 எழுத்து மதிப்புகள் மற்றும் கூட்டு எண்களின் பாரம்பரிய நூல்.",
    gu: "નામાંક ગણતરીમાં વપરાતી કેલ્ડિયન ૧–૮ અક્ષર-મૂલ્ય પદ્ધતિ અને સંયુક્ત અંકોનો શાસ્ત્રીય સ્ત્રોત.",
    kn: "ನಾಮಾಂಕ ಲೆಕ್ಕಾಚಾರದಲ್ಲಿ ಬಳಸುವ ಕಾಲ್ಡಿಯನ್ 1–8 ಅಕ್ಷರ ಮೌಲ್ಯಗಳು ಮತ್ತು ಸಂಯುಕ್ತ ಸಂಖ್ಯೆಗಳ ಶಾಸ್ತ್ರೀಯ ಆಕರ.",
    ml: "നാമാങ്കം കണക്കാക്കുന്ന കാൽഡിയൻ 1–8 അക്ഷര മൂല്യങ്ങളുടെയും സംയുക്ത സംഖ്യകളുടെയും ക്ലാസിക്കൽ സ്രോതസ്സ്.",
    pa: "ਨਾਮਾਂਕ ਗਣਨਾ ਵਿੱਚ ਵਰਤੀ ਜਾਂਦੀ ਕੈਲਡੀਅਨ 1–8 ਅੱਖਰ-ਮੁੱਲ ਪ੍ਰਣਾਲੀ ਦਾ ਕਲਾਸੀਕਲ ਸਰੋਤ।",
    or: "ନାମାଙ୍କ ଗଣନାରେ ବ୍ୟବହୃତ କ୍ୟାଲଡିଆନ୍ ୧–୮ ଅକ୍ଷର-ମୂଲ୍ୟ ଓ ଯୌଗିକ ସଂଖ୍ୟାର ଶାସ୍ତ୍ରୀୟ ସ୍ରୋତ।",
    as: "নামাংক গণনাত ব্যৱহৃত কেল্ডিয়ান ১–৮ আখৰ-মান আৰু যৌগিক সংখ্যাৰ ধ্ৰুপদী উৎস।",
  },
  "britannica-numerology": {
    hi: "पाइथागोरियन अंक-घटाव, मास्टर नंबर 11 और 22 तथा ऐतिहासिक अंक परंपराओं का विश्वकोशीय विवरण।",
    hinglish: "Pythagorean digit reduction, Master Numbers 11 aur 22 aur historical number traditions ka overview.",
    bn: "পিথাগোরিয়ান অঙ্ক হ্রাস, মাস্টার নম্বর ১১ ও ২২ এবং ঐতিহাসিক সংখ্যাতত্ত্বের বিশ্বকোষীয় পটভূমি।",
    te: "పైథాగరియన్ అంకెల తగ్గింపు, మాస్టర్ నంబర్లు 11, 22 మరియు చారిత్రక సంఖ్యా సంప్రదాయాల సమాచారం.",
    mr: "पायथागोरियन अंक वजाबाकी, मास्टर नंबर ११ व २२ आणि ऐतिहासिक अंक परंपरांची माहिती.",
    ta: "பித்தகோரஸ் எண் சுருக்கம், மாஸ்டர் எண்கள் 11, 22 மற்றும் வரலாற்று எண் மரபுகளின் தொகுப்பு.",
    gu: "પાયથાગોરિયન અંક ઘટાડો, માસ્ટર નંબર ૧૧ અને ૨૨ તથા ઐતિહાસિક અંક પરંપરાઓની વિગત.",
    kn: "ಪೈಥಾಗೋರಿಯನ್ ಅಂಕಿ ಸಂಕ್ಷೇಪಣೆ, ಮಾಸ್ಟರ್ ಸಂಖ್ಯೆಗಳು 11, 22 ಮತ್ತು ಐತಿಹಾಸಿಕ ಸಂಖ್ಯಾ ಪರಂಪರೆಗಳ ಹಿನ್ನೆಲೆ.",
    ml: "പൈതഗോറിയൻ അക്ക ചുരുക്കൽ, മാസ്റ്റർ സംഖ്യകൾ 11, 22 എന്നിവയുടെ ചരിത്രപരമായ വിവരണം.",
    pa: "ਪਾਈਥਾਗੋਰੀਅਨ ਅੰਕ ਘਟਾਓ, ਮਾਸਟਰ ਨੰਬਰ 11 ਅਤੇ 22 ਅਤੇ ਇਤਿਹਾਸਕ ਅੰਕ ਪਰੰਪਰਾਵਾਂ ਦਾ ਵੇਰਵਾ।",
    or: "ପାଇଥାଗୋରିଆନ୍ ଅଙ୍କ ହ୍ରାସ, ମାଷ୍ଟର ନମ୍ବର ୧୧ ଓ ୨୨ ଏବଂ ଐତିହାସିକ ଅଙ୍କ ପରମ୍ପରାର ବିବରଣୀ।",
    as: "পাইথাগোৰিয়ান অংক হ্ৰাস, মাষ্টাৰ নম্বৰ ১১ ও ২২ আৰু ঐতিহাসিক সংখ্যা পৰম্পৰাৰ বিৱৰণ।",
  },
};

export function getLocalizedSourceNote(source: HistoricalSource, lang: LocaleCode): string {
  if (lang === "en") return source.note;
  return SOURCE_NOTES_I18N[source.id]?.[lang] ?? source.note;
}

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
  citationsWord: string;
}

const SOURCES_UI: Record<LocaleCode, SourcesUi> = {
  en: {
    heading: "Primary Historical & Traditional Sources",
    intro:
      "Every reference guide distinguishes historical symbolism and belief-based traditions from empirical claims. Core tarot iconography, Ank Shastra rulerships, and Chaldean tables are cross-checked against standard works:",
    compactLabel: "Primary References:",
    epistemicNote:
      "Tarot and numerology are symbolic traditions presented for education and self-reflection; all arithmetic reductions run deterministically in code.",
    citationsWord: "Citations",
  },
  hi: {
    heading: "प्रमुख ऐतिहासिक व पारंपरिक संदर्भ स्रोत",
    intro:
      "प्रत्येक मार्गदर्शिका पारंपरिक प्रतीकात्मकता को वैज्ञानिक तथ्यों से स्पष्ट रूप से अलग रखती है। टैरो प्रतीक, वैदिक अंक शास्त्र (मूलांक/भाग्यांक) और कैल्डियन नामांक नियम मानक संदर्भ ग्रंथों पर आधारित हैं:",
    compactLabel: "प्रमुख संदर्भ स्रोत:",
    epistemicNote:
      "टैरो और अंक ज्योतिष आत्म-चिंतन व शैक्षिक अध्ययन की पारंपरिक प्रणालियाँ हैं; सभी गणनाएँ कोड द्वारा सटीक रूप से होती हैं।",
    citationsWord: "संदर्भ",
  },
  hinglish: {
    heading: "Primary Historical & Traditional Sources",
    intro:
      "Har guide traditional symbolism ko empirical facts se alag rakhta hai. Tarot iconography, Ank Shastra aur Chaldean rules in standard references par aadharit hain:",
    compactLabel: "Primary References:",
    epistemicNote:
      "Tarot aur numerology reflection aur study ke traditional frameworks hain; sabhi math calculations deterministic code se run hoti hain.",
    citationsWord: "References",
  },
  bn: {
    heading: "ঐতিহাসিক ও প্রথাগত প্রধান সূত্রসমূহ",
    intro:
      "প্রতিটি গাইড প্রথাগত প্রতীকবাদকে বৈজ্ঞানিক দাবির থেকে আলাদা রাখে। ট্যারো প্রতীক ও অঙ্কশাস্ত্রের নিয়মাবলী এই প্রামাণ্য গ্রন্থগুলোর ওপর ভিত্তি করে লেখা:",
    compactLabel: "মূল সূত্র:",
    epistemicNote:
      "ট্যারো ও সংখ্যাতত্ত্ব আত্ম-বিশ্লেষণ ও শিক্ষামূলক ঐতিহ্য; সমস্ত গাণিতিক হিসাব নির্ভুল কোডের মাধ্যমে সম্পন্ন হয়।",
    citationsWord: "তথ্যসূত্র",
  },
  te: {
    heading: "ప్రధాన చారిత్రక & సంప్రదాయ ఆధారాలు",
    intro:
      "ప్రతి గైడ్ సంప్రదాయ చిహ్నాలను శాస్త్రీయ ఆధారాల నుండి వేరుగా చూపుతుంది. టారో మరియు అంక శాస్త్ర నియమాలు ఈ ప్రామాణిక గ్రంథాలపై ఆధారపడి ఉన్నాయి:",
    compactLabel: "ప్రధాన ఆధారాలు:",
    epistemicNote:
      "టారో మరియు సంఖ్యాశాస్త్రం ఆత్మపరిశీలన మరియు అధ్యయనం కోసం సంప్రదాయ పద్ధతులు మాత్రమే.",
    citationsWord: "ఆధారాలు",
  },
  mr: {
    heading: "प्रमुख ऐतिहासिक व पारंपरिक संदर्भ ग्रंथ",
    intro:
      "प्रत्येक मार्गदर्शक पारंपरिक प्रतीके आणि वैज्ञानिक तथ्य यातील फरक स्पष्ट करते. टॅरो व अंकशास्त्राचे नियम खालील मूळ संदर्भांवर आधारित आहेत:",
    compactLabel: "मूळ संदर्भ:",
    epistemicNote:
      "टॅरो व अंकशास्त्र या आत्मचिंतनाच्या पारंपरिक पद्धती आहेत; सर्व गणिती क्रिया अचूक कोडद्वारे होतात.",
    citationsWord: "संदर्भ",
  },
  ta: {
    heading: "முதன்மை வரலாற்று மற்றும் மரபு ஆதாரங்கள்",
    intro:
      "ஒவ்வொரு வழிகாட்டியும் மரபுக் குறியீடுகளை அறிவியல் கூற்றுகளிலிருந்து தெளிவாகப் பிரிக்கிறது. டாரோட் மற்றும் எண் கணித விதிகள் கீழ்க்காணும் நூல்களை அடிப்படையாகக் கொண்டவை:",
    compactLabel: "முதன்மை ஆதாரங்கள்:",
    epistemicNote:
      "டாரோட் மற்றும் எண் கணிதம் சுய-சிந்தனைக்கான மரபு வழிகாட்டிகள் மட்டுமே; கணக்கீடுகள் துல்லியமான குறியீட்டால் செய்யப்படுகின்றன.",
    citationsWord: "ஆதாரங்கள்",
  },
  gu: {
    heading: "મુખ્ય ઐતિહાસિક અને પરંપરાગત સંદર્ભો",
    intro:
      "દરેક માર્ગદર્શિકા પરંપરાગત પ્રતીકોને વૈજ્ઞાનિક તથ્યોથી અલગ રાખે છે. ટેરો અને અંકશાસ્ત્રના નિયમો આ પ્રમાણભૂત ગ્રંથો પર આધારિત છે:",
    compactLabel: "મુખ્ય સંદર્ભો:",
    epistemicNote:
      "ટેરો અને અંકશાસ્ત્ર આત્મચિંતન માટેની પરંપરાગત પદ્ધતિઓ છે; તમામ ગણતરીઓ ચોક્કસ કોડ દ્વારા થાય છે.",
    citationsWord: "સંદર્ભો",
  },
  kn: {
    heading: "ಪ್ರಮುಖ ಐತಿಹಾಸಿಕ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಆಕರಗಳು",
    intro:
      "ಪ್ರತಿ ಮಾರ್ಗದರ್ಶಿಯೂ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಕೇತಗಳನ್ನು ವೈಜ್ಞಾನಿಕ ಸತ್ಯಗಳಿಂದ ಪ್ರತ್ಯೇಕಿಸುತ್ತದೆ. ಟ್ಯಾರೋ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರದ ನಿಯಮಗಳು ಈ ಪ್ರಮಾಣಿತ ಕೃತಿಗಳನ್ನು ಆಧರಿಸಿವೆ:",
    compactLabel: "ಪ್ರಮುಖ ಆಕರಗಳು:",
    epistemicNote:
      "ಟ್ಯಾರೋ ಮತ್ತು ಸಂಖ್ಯಾಶಾಸ್ತ್ರವು ಆತ್ಮಾವಲೋಕನಕ್ಕಾಗಿ ಇರುವ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳಾಗಿವೆ.",
    citationsWord: "ಆಕರಗಳು",
  },
  ml: {
    heading: "പ്രധാന ചരിത്രപരവും പരമ്പരാഗതവുമായ സ്രോതസ്സുകൾ",
    intro:
      "ഓരോ ഗൈഡും പരമ്പരാഗത പ്രതീകങ്ങളെ ശാസ്ത്രീയ വസ്തുതകളിൽ നിന്ന് വ്യക്തമായി വേർതിരിക്കുന്നു. ടാരോയും സംഖ്യാശാസ്ത്രവും ഈ ആധികാരിക ഗ്രന്ഥങ്ങളെ അടിസ്ഥാനമാക്കിയാണ്:",
    compactLabel: "പ്രധാന സ്രോതസ്സുകൾ:",
    epistemicNote:
      "ടാരോയും സംഖ്യാശാസ്ത്രവും ആത്മപരിശോധനയ്ക്കുള്ള പരമ്പരാഗത രീതികൾ മാത്രമാണ്.",
    citationsWord: "സ്രോതസ്സുകൾ",
  },
  pa: {
    heading: "ਪ੍ਰਮੁੱਖ ਇਤਿਹਾਸਕ ਅਤੇ ਪਰੰਪਰਾਗਤ ਸਰੋਤ",
    intro:
      "ਹਰ ਗਾਈਡ ਪਰੰਪਰਾਗਤ ਪ੍ਰਤੀਕਾਂ ਨੂੰ ਵਿਗਿਆਨਕ ਤੱਥਾਂ ਤੋਂ ਵੱਖ ਰੱਖਦੀ ਹੈ। ਟੈਰੋ ਅਤੇ ਅੰਕ ਵਿਗਿਆਨ ਦੇ ਨਿਯਮ ਇਹਨਾਂ ਪ੍ਰਮਾਣਿਕ ਗ੍ਰੰਥਾਂ 'ਤੇ ਅਧਾਰਤ ਹਨ:",
    compactLabel: "ਪ੍ਰਮੁੱਖ ਹਵਾਲੇ:",
    epistemicNote:
      "ਟੈਰੋ ਅਤੇ ਅੰਕ ਵਿਗਿਆਨ ਸਵੈ-ਚਿੰਤਨ ਦੀਆਂ ਪਰੰਪਰਾਗਤ ਪ੍ਰਣਾਲੀਆਂ ਹਨ; ਸਾਰੀ ਗਣਨਾ ਸਹੀ ਕੋਡ ਰਾਹੀਂ ਹੁੰਦੀ ਹੈ।",
    citationsWord: "ਹਵਾਲੇ",
  },
  or: {
    heading: "ପ୍ରମୁଖ ଐତିହାସିକ ଓ ପାରମ୍ପରିକ ଉତ୍ସ",
    intro:
      "ପ୍ରତ୍ୟେକ ଗାଇଡ୍ ପାରମ୍ପରିକ ପ୍ରତୀକକୁ ବୈଜ୍ଞାନିକ ତଥ୍ୟଠାରୁ ସ୍ପଷ୍ଟ ଭାବେ ଅଲଗା ରଖେ। ଟ୍ୟାରୋ ଓ ଅଙ୍କଶାସ୍ତ୍ର ନିୟମଗୁଡ଼ିକ ଏହି ପ୍ରାମାଣିକ ଗ୍ରନ୍ଥ ଉପରେ ଆଧାରିତ:",
    compactLabel: "ମୂଳ ଉତ୍ସ:",
    epistemicNote:
      "ଟ୍ୟାରୋ ଏବଂ ଅଙ୍କଶାସ୍ତ୍ର ଆତ୍ମଚିନ୍ତନ ପାଇଁ ପାରମ୍ପରିକ ଅଭ୍ୟାସ ମାତ୍ର।",
    citationsWord: "ଉତ୍ସ",
  },
  as: {
    heading: "প্ৰধান ঐতিহাসিক আৰু পৰম্পৰাগত উৎসসমূহ",
    intro:
      "প্ৰতিটো গাইডে পৰম্পৰাগত প্ৰতীকবাদক বৈজ্ঞানিক তথ্যৰ পৰা পৃথক ৰাখে। টেৰো আৰু সংখ্যাশাস্ত্ৰৰ নিয়মসমূহ এই প্ৰামাণিক গ্ৰন্থসমূহৰ ওপৰত আধাৰিত:",
    compactLabel: "মূল উৎস:",
    epistemicNote:
      "টেৰো আৰু সংখ্যাশাস্ত্ৰ আত্ম-বিশ্লেষণৰ পৰম্পৰাগত পদ্ধতি মাত্ৰ।",
    citationsWord: "উৎস",
  },
};

export function getSourcesUi(lang: LocaleCode): SourcesUi {
  return SOURCES_UI[lang] ?? SOURCES_UI.en;
}
