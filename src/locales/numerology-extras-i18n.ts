import type { LocaleCode } from "./types";

export interface NumerologyExtrasUi {
  // Alphabet Chart
  alphaEyebrow: string;
  alphaTitle: string;
  alphaSub: string;
  alphaColNum: string;
  alphaColLetters: string;
  alphaColPlanet: string;
  alphaNineNote: string;
  alphaPythagoreanNote: string;

  // Name x DOB Compatibility
  dobOptionalLabel: string;
  dobOptionalHint: string;
  compatEyebrow: string;
  compatFriendly: string;
  compatNeutral: string;
  compatChallenge: string;
  compatWithMulank: string;
  compatWithBhagyank: string;

  // Mobile Number Numerology Calculator
  mobileEyebrow: string;
  mobileTitle: string;
  mobileSub: string;
  mobileInputLabel: string;
  mobilePlaceholder: string;
  mobileBirthNumLabel: string;
  mobileBirthNumAuto: string;
  mobileTotalLabel: string;
  mobileRootLabel: string;
  mobileLast4Label: string;
  mobileCompatLabel: string;
  mobilePlanetPrefix: string;
  mobilePrivacyNote: string;

  // Language bridge
  langBarLabel: string;
  hindiNumLink: string;
  hinglishNumLink: string;
  englishNumLink: string;
}

const DEFAULT_UI: NumerologyExtrasUi = {
  alphaEyebrow: "Chaldean Reference Chart",
  alphaTitle: "Numerology Alphabets Chart (A–Z Letter Values)",
  alphaSub:
    "Vedic and Indian numerology uses the Chaldean sound-vibration table (values 1–8) to calculate Name Number (Namank).",
  alphaColNum: "Number",
  alphaColLetters: "Alphabets (A–Z)",
  alphaColPlanet: "Ruling Planet",
  alphaNineNote: "Number 9 (Mars) is sacred and never assigned to any alphabet in Chaldean numerology—9 appears only as a final sum.",
  alphaPythagoreanNote: "Pythagorean alternative uses 1–9 sequentially (A=1..I=9, J=1..R=9, S=1..Z=8).",

  dobOptionalLabel: "Date of Birth (Optional — Check Name × DOB Harmony)",
  dobOptionalHint: "Enter your birth date to test whether your Name Number supports your Mulank & Bhagyank.",
  compatEyebrow: "Name × Date of Birth Alignment",
  compatFriendly: "Friendly & Supportive",
  compatNeutral: "Neutral / Balanced",
  compatChallenge: "Needs Spelling Balance",
  compatWithMulank: "With Mulank",
  compatWithBhagyank: "With Bhagyank",

  mobileEyebrow: "Phone Vibration Tool",
  mobileTitle: "Mobile Number Numerology Calculator",
  mobileSub:
    "Sum all digits of your phone number to find its ruling single digit (1–9), last-4-digit tone, and compatibility with your birth number.",
  mobileInputLabel: "Enter Mobile Number (digits only)",
  mobilePlaceholder: "e.g. 9876543210",
  mobileBirthNumLabel: "Your Mulank (Birth Root 1–9)",
  mobileBirthNumAuto: "Any / None",
  mobileTotalLabel: "Compound Total",
  mobileRootLabel: "Mobile Number Root",
  mobileLast4Label: "Last 4 Digits",
  mobileCompatLabel: "Birth Harmony",
  mobilePlanetPrefix: "Ruled by",
  mobilePrivacyNote: "Calculated 100% in your browser—your phone number is never sent or saved.",

  langBarLabel: "Read Numerology in Hindi:",
  hindiNumLink: "अंक ज्योतिष कैलकुलेटर हिंदी में (Numerology in Hindi)",
  hinglishNumLink: "Hinglish Numerology",
  englishNumLink: "English Numerology Calculator",
};

const DATA: Record<LocaleCode, NumerologyExtrasUi> = {
  en: DEFAULT_UI,
  hi: {
    alphaEyebrow: "कैल्डियन अक्षर तालिका",
    alphaTitle: "अंक ज्योतिष अक्षर चार्ट (A–Z Numerology Alphabets)",
    alphaSub:
      "भारतीय व वैदिक अंक ज्योतिष में नामांक निकालने के लिए कैल्डियन प्रणाली (1 से 8 मान) का उपयोग किया जाता है।",
    alphaColNum: "अंक",
    alphaColLetters: "अक्षर (A–Z)",
    alphaColPlanet: "स्वामी ग्रह",
    alphaNineNote: "कैल्डियन अंकशास्त्र में अंक 9 (मंगल) किसी अक्षर को नहीं दिया जाता—यह केवल नाम के कुल योग से बनता है।",
    alphaPythagoreanNote: "पाइथागोरस प्रणाली में 1 से 9 तक क्रमिक मान (A=1 से Z=8) उपयोग होते हैं।",

    dobOptionalLabel: "जन्म तिथि (वैकल्पिक — नाम और जन्मतिथि का मेल जांचें)",
    dobOptionalHint: "देखें कि आपका नामांक आपके मूलांक और भाग्यांक के मित्रवत है या नहीं।",
    compatEyebrow: "नाम × जन्म तिथि संगतता",
    compatFriendly: "मित्रवत एवं शुभ",
    compatNeutral: "सम / संतुलित",
    compatChallenge: "वर्तनी संतुलन उपयोगी",
    compatWithMulank: "मूलांक के साथ",
    compatWithBhagyank: "भाग्यांक के साथ",

    mobileEyebrow: "मोबाइल अंक जांच",
    mobileTitle: "मोबाइल नंबर अंक ज्योतिष कैलकुलेटर",
    mobileSub:
      "अपने 10-अंकीय मोबाइल नंबर के सभी अंकों का कुल योग, मुख्य अंक (1–9), अंतिम 4 अंकों की ऊर्जा और मूलांक से मित्रता जांचें।",
    mobileInputLabel: "मोबाइल नंबर दर्ज करें",
    mobilePlaceholder: "जैसे: 9876543210",
    mobileBirthNumLabel: "आपका मूलांक (1–9)",
    mobileBirthNumAuto: "चुनें / कोई नहीं",
    mobileTotalLabel: "कुल योग",
    mobileRootLabel: "मोबाइल मुख्य अंक",
    mobileLast4Label: "अंतिम 4 अंक",
    mobileCompatLabel: "मूलांक संगतता",
    mobilePlanetPrefix: "स्वामी ग्रह:",
    mobilePrivacyNote: "यह गणना पूरी तरह आपके ब्राउज़र में होती है—आपका नंबर कहीं सेव नहीं होता।",

    langBarLabel: "भाषा चुनें:",
    hindiNumLink: "अंक ज्योतिष कैलकुलेटर हिंदी में",
    hinglishNumLink: "Hinglish में देखें",
    englishNumLink: "English Numerology",
  },
  hinglish: {
    alphaEyebrow: "Chaldean Alphabet Table",
    alphaTitle: "Numerology Alphabets Chart (A–Z Letters ke Numbers)",
    alphaSub:
      "Indian numerology mein Name Number (Namank) nikalne ke liye Chaldean letter values (1–8) use ki jaati hain.",
    alphaColNum: "Number",
    alphaColLetters: "Letters (A–Z)",
    alphaColPlanet: "Grah Swami",
    alphaNineNote: "Chaldean system mein 9 number kisi letter ko nahi milta—sirf total sum se 9 aata hai.",
    alphaPythagoreanNote: "Pythagorean table mein A=1..I=9, J=1..R=9 aur S=1..Z=8 hota hai.",

    dobOptionalLabel: "Date of Birth (Optional — Name × DOB Compatibility)",
    dobOptionalHint: "Apni birth date daalkar check karein ki aapka Namank Mulank aur Bhagyank ke friendly hai ya nahi.",
    compatEyebrow: "Name × Date of Birth Alignment",
    compatFriendly: "Friendly & Shubh",
    compatNeutral: "Neutral / Balanced",
    compatChallenge: "Spelling Balance Check Karein",
    compatWithMulank: "Mulank ke saath",
    compatWithBhagyank: "Bhagyank ke saath",

    mobileEyebrow: "Mobile Number Numerology",
    mobileTitle: "Mobile Number Numerology Calculator",
    mobileSub:
      "Apne 10-digit phone number ka total sum, single root number (1–9), last 4 digits aur Mulank compatibility turant dekhein.",
    mobileInputLabel: "Mobile Number Daalein",
    mobilePlaceholder: "Jaise: 9876543210",
    mobileBirthNumLabel: "Aapka Mulank (1–9)",
    mobileBirthNumAuto: "Koi Nahi",
    mobileTotalLabel: "Total Sum",
    mobileRootLabel: "Mobile Root Number",
    mobileLast4Label: "Last 4 Digits",
    mobileCompatLabel: "Birth Harmony",
    mobilePlanetPrefix: "Swami Grah:",
    mobilePrivacyNote: "100% browser calculation—aapka phone number kahin save ya send nahi hota.",

    langBarLabel: "Hindi mein padhein:",
    hindiNumLink: "अंक ज्योतिष हिंदी में (Numerology in Hindi)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  bn: {
    alphaEyebrow: "ক্যালডিয়ান বর্ণমালা চার্ট",
    alphaTitle: "সংখ্যাতত্ত্ব বর্ণমালা চার্ট (A–Z অক্ষরের মান)",
    alphaSub: "ভারতীয় সংখ্যাতত্ত্বে নামাঙ্ক নির্ণয়ের জন্য ক্যালডিয়ান ১–৮ মান ব্যবহৃত হয়।",
    alphaColNum: "সংখ্যা",
    alphaColLetters: "অক্ষর (A–Z)",
    alphaColPlanet: "অধিপতি গ্রহ",
    alphaNineNote: "ক্যালডিয়ান পদ্ধতিতে ৯ কোনো অক্ষরের সাথে যুক্ত নয়—কেবল যোগফল হিসেবে আসে।",
    alphaPythagoreanNote: "পাইথাগোরিয়ান পদ্ধতিতে A=1 থেকে Z=8 পর্যন্ত ১–৯ ক্রম ব্যবহৃত হয়।",

    dobOptionalLabel: "জন্মতারিখ (ঐচ্ছিক — নাম × জন্মতারিখ সামঞ্জস্য)",
    dobOptionalHint: "আপনার নামাঙ্ক মূলাঙ্ক ও ভাগ্যাঙ্কের সাথে বন্ধুত্বপূর্ণ কি না দেখুন।",
    compatEyebrow: "নাম × জন্মতারিখ সামঞ্জস্য",
    compatFriendly: "বন্ধুত্বপূর্ণ ও শুভ",
    compatNeutral: "নিরপেক্ষ / ভারসাম্যপূর্ণ",
    compatChallenge: "বানান সমন্বয় প্রয়োজন",
    compatWithMulank: "মূলাঙ্কের সাথে",
    compatWithBhagyank: "ভাগ্যাঙ্কের সাথে",

    mobileEyebrow: "মোবাইল নম্বর সংখ্যাতত্ত্ব",
    mobileTitle: "মোবাইল নম্বর নিউমেরোলজি ক্যালকুলেটর",
    mobileSub: "আপনার ফোন নম্বরের মোট যোগফল, মূল সংখ্যা (১–৯) এবং জন্ম সংখ্যার সাথে সামঞ্জস্য জানুন।",
    mobileInputLabel: "মোবাইল নম্বর লিখুন",
    mobilePlaceholder: "যেমন: 9876543210",
    mobileBirthNumLabel: "আপনার মূলাঙ্ক (১–৯)",
    mobileBirthNumAuto: "বাছাই করুন",
    mobileTotalLabel: "মোট যোগফল",
    mobileRootLabel: "মোবাইল মূল সংখ্যা",
    mobileLast4Label: "শেষ ৪ অঙ্ক",
    mobileCompatLabel: "জন্ম সামঞ্জস্য",
    mobilePlanetPrefix: "গ্রহ:",
    mobilePrivacyNote: "সম্পূর্ণ আপনার ব্রাউজারে গণনা হয়—নম্বর সংরক্ষণ করা হয় না।",

    langBarLabel: "অন্য ভাষা:",
    hindiNumLink: "হিন্দি নিউমেরোলজি (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  te: {
    alphaEyebrow: "కాల్డియన్ అక్షర పట్టిక",
    alphaTitle: "సంఖ్యాశాస్త్ర అక్షరాల చార్ట్ (A–Z విలువలు)",
    alphaSub: "భారతీయ సంఖ్యాశాస్త్రంలో నామాంకం కోసం 1–8 కాల్డియన్ అక్షర విలువలు ఉపయోగిస్తారు.",
    alphaColNum: "సంఖ్య",
    alphaColLetters: "అక్షరాలు (A–Z)",
    alphaColPlanet: "అధిపతి గ్రహం",
    alphaNineNote: "కాల్డియన్ పద్ధతిలో 9 ఏ అక్షరానికీ కేటాయించబడదు—మొత్తం ద్వారా మాత్రమే వస్తుంది.",
    alphaPythagoreanNote: "పైథాగరియన్ పద్ధతిలో 1 నుండి 9 వరకు వరుస సంఖ్యలు ఉపయోగిస్తారు.",

    dobOptionalLabel: "పుట్టిన తేదీ (ఐచ్ఛికం — పేరు × పుట్టిన తేదీ సరిపోలిక)",
    dobOptionalHint: "మీ పేరు సంఖ్య మీ మూలాంకం మరియు భాగ్యాంకానికి అనుకూలమో చూడండి.",
    compatEyebrow: "పేరు × పుట్టిన తేదీ అనుకూలత",
    compatFriendly: "మిత్ర & శుభప్రదం",
    compatNeutral: "సమతుల్యం",
    compatChallenge: "స్పెల్లింగ్ మార్పు పరిశీలించండి",
    compatWithMulank: "మూలాంకంతో",
    compatWithBhagyank: "భాగ్యాంకంతో",

    mobileEyebrow: "మొబైల్ నంబర్ సంఖ్యాశాస్త్రం",
    mobileTitle: "మొబైల్ నంబర్ న్యూమరాలజీ క్యాలిక్యులేటర్",
    mobileSub: "మీ ఫోన్ నంబర్ మొత్తం, ఏక సంఖ్య (1–9), చివరి 4 అంకెలు మరియు జన్మ సంఖ్య అనుకూలత చూడండి.",
    mobileInputLabel: "మొబైల్ నంబర్ నమోదు చేయండి",
    mobilePlaceholder: "ఉదా: 9876543210",
    mobileBirthNumLabel: "మీ మూలాంకం (1–9)",
    mobileBirthNumAuto: "ఎంచుకోండి",
    mobileTotalLabel: "మొత్తం",
    mobileRootLabel: "మొబైల్ మూల సంఖ్య",
    mobileLast4Label: "చివరి 4 అంకెలు",
    mobileCompatLabel: "జన్మ అనుకూలత",
    mobilePlanetPrefix: "గ్రహం:",
    mobilePrivacyNote: "మీ బ్రౌజర్‌లోనే లెక్కించబడుతుంది—నంబర్ సేవ్ చేయబడదు.",

    langBarLabel: "ఇతర భాషలు:",
    hindiNumLink: "హిందీ న్యూమరాలజీ (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  mr: {
    alphaEyebrow: "कॅल्डियन अक्षर तक्ता",
    alphaTitle: "अंकशास्त्र अक्षर तक्ता (A–Z मूल्ये)",
    alphaSub: "भारतीय अंकशास्त्रात नामांक काढण्यासाठी १–८ कॅल्डियन अक्षर मूल्ये वापरली जातात.",
    alphaColNum: "अंक",
    alphaColLetters: "अक्षरे (A–Z)",
    alphaColPlanet: "स्वामी ग्रह",
    alphaNineNote: "कॅल्डियन पद्धतीत ९ हा अंक कोणत्याही अक्षराला दिला जात नाही—तो केवळ बेरजेतून येतो.",
    alphaPythagoreanNote: "पायथागोरस पद्धतीत १ ते ९ क्रमाने मूल्ये वापरतात.",

    dobOptionalLabel: "जन्मतारीख (ऐच्छिक — नाव × जन्मतारीख सुसंगतता)",
    dobOptionalHint: "तुमचा नामांक मूलांक आणि भाग्यांकाशी मित्रत्वपूर्ण आहे का ते पहा.",
    compatEyebrow: "नाव × जन्मतारीख जुळवणी",
    compatFriendly: "मित्र व शुभ",
    compatNeutral: "सम / संतुलित",
    compatChallenge: "शब्दरचना संतुलन तपासा",
    compatWithMulank: "मूलांकासह",
    compatWithBhagyank: "भाग्यांकासह",

    mobileEyebrow: "मोबाईल नंबर अंकशास्त्र",
    mobileTitle: "मोबाईल नंबर अंकशास्त्र कॅल्क्युलेटर",
    mobileSub: "तुमच्या फोन नंबरची एकूण बेरीज, मूळ अंक (१–९), शेवटचे ४ अंक आणि मूलांकाशी सुसंगतता तपासा.",
    mobileInputLabel: "मोबाईल नंबर टाका",
    mobilePlaceholder: "उदा. 9876543210",
    mobileBirthNumLabel: "तुमचा मूलांक (१–९)",
    mobileBirthNumAuto: "निवडा",
    mobileTotalLabel: "एकूण बेरीज",
    mobileRootLabel: "मोबाईल मूळ अंक",
    mobileLast4Label: "शेवटचे ४ अंक",
    mobileCompatLabel: "जन्म सुसंगतता",
    mobilePlanetPrefix: "स्वामी ग्रह:",
    mobilePrivacyNote: "गणना फक्त तुमच्या ब्राउझरमध्ये होते—नंबर जतन केला जात नाही.",

    langBarLabel: "इतर भाषा:",
    hindiNumLink: "हिंदी अंकशास्त्र (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  ta: {
    alphaEyebrow: "கால்டியன் எழுத்து அட்டவணை",
    alphaTitle: "எண் கணித எழுத்து அட்டவணை (A–Z மதிப்புகள்)",
    alphaSub: "இந்திய எண் கணிதத்தில் பெயர் எண்ணுக்கு கால்டியன் 1–8 மதிப்புகள் பயன்படுத்தப்படுகின்றன.",
    alphaColNum: "எண்",
    alphaColLetters: "எழுத்துகள் (A–Z)",
    alphaColPlanet: "ஆளும் கிரகம்",
    alphaNineNote: "கால்டியன் முறையில் 9 எந்த எழுத்துக்கும் வழங்கப்படாது—கூட்டுத்தொகையில் மட்டுமே வரும்.",
    alphaPythagoreanNote: "பைதாகரஸ் முறையில் 1 முதல் 9 வரை வரிசையாகப் பயன்படுத்தப்படும்.",

    dobOptionalLabel: "பிறந்த தேதி (விருப்பம் — பெயர் × பிறந்த தேதி பொருத்தம்)",
    dobOptionalHint: "உங்கள் பெயர் எண் பிறப்பு மற்றும் விதி எண்ணுடன் ஒத்துப்போகிறதா எனப் பாருங்கள்.",
    compatEyebrow: "பெயர் × பிறந்த தேதி பொருத்தம்",
    compatFriendly: "நட்பு மற்றும் சுபம்",
    compatNeutral: "சமநிலை",
    compatChallenge: "எழுத்து மாற்றம் உதவலாம்",
    compatWithMulank: "மூல எண்ணுடன்",
    compatWithBhagyank: "விதி எண்ணுடன்",

    mobileEyebrow: "மொபைல் எண் கணிதம்",
    mobileTitle: "மொபைல் எண் எண் கணித கால்குலேட்டர்",
    mobileSub: "உங்கள் தொலைபேசி எண்ணின் மொத்த கூட்டுத்தொகை, ஒற்றை எண் (1–9) மற்றும் பிறந்த எண்ணுடன் பொருத்தத்தைப் பாருங்கள்.",
    mobileInputLabel: "மொபைல் எண்ணை உள்ளிடவும்",
    mobilePlaceholder: "எ.கா: 9876543210",
    mobileBirthNumLabel: "உங்கள் மூல எண் (1–9)",
    mobileBirthNumAuto: "தேர்வு செய்க",
    mobileTotalLabel: "மொத்த கூட்டுத்தொகை",
    mobileRootLabel: "மொபைல் அடிப்படை எண்",
    mobileLast4Label: "கடைசி 4 இலக்கங்கள்",
    mobileCompatLabel: "பிறந்த தேதி பொருத்தம்",
    mobilePlanetPrefix: "கிரகம்:",
    mobilePrivacyNote: "உங்கள் உலாவியிலேயே கணக்கிடப்படும்—எண் சேமிக்கப்படாது.",

    langBarLabel: "பிற மொழிகள்:",
    hindiNumLink: "இந்தி எண் கணிதம் (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  gu: {
    alphaEyebrow: "કેલ્ડિયન અક્ષર કોષ્ટક",
    alphaTitle: "અંકશાસ્ત્ર અક્ષર ચાર્ટ (A–Z મૂલ્યો)",
    alphaSub: "ભારતીય અંકશાસ્ત્રમાં નામાંક ગણવા માટે 1–8 કેલ્ડિયન મૂલ્યો વપરાય છે.",
    alphaColNum: "અંક",
    alphaColLetters: "અક્ષરો (A–Z)",
    alphaColPlanet: "સ્વામી ગ્રહ",
    alphaNineNote: "કેલ્ડિયન પદ્ધતિમાં 9 કોઈ અક્ષરને મળતો નથી—તે માત્ર કુલ સરવાળાથી આવે છે.",
    alphaPythagoreanNote: "પાયથાગોરિયન પદ્ધતિમાં 1 થી 9 ક્રમિક મૂલ્યો વપરાય છે.",

    dobOptionalLabel: "જન્મ તારીખ (વૈકલ્પિક — નામ × જન્મ તારીખ સુમેળ)",
    dobOptionalHint: "તપાસો કે તમારો નામાંક મૂલાંક અને ભાગ્યાંક સાથે મિત્ર છે કે નહીં.",
    compatEyebrow: "નામ × જન્મ તારીખ સુમેળ",
    compatFriendly: "મિત્ર અને શુભ",
    compatNeutral: "સંતુલિત / તટસ્થ",
    compatChallenge: "સ્પેલિંગ સંતુલન ચકાસો",
    compatWithMulank: "મૂલાંક સાથે",
    compatWithBhagyank: "ભાગ્યાંક સાથે",

    mobileEyebrow: "મોબાઈલ નંબર અંકશાસ્ત્ર",
    mobileTitle: "મોબાઈલ નંબર ન્યુમરોલોજી કેલ્ક્યુલેટર",
    mobileSub: "તમારા ફોન નંબરનો કુલ સરવાળો, મુખ્ય અંક (1–9), છેલ્લા 4 અંકો અને મૂલાંક સાથે સુમેળ જુઓ.",
    mobileInputLabel: "મોબાઈલ નંબર દાખલ કરો",
    mobilePlaceholder: "દા.ત. 9876543210",
    mobileBirthNumLabel: "તમારો મૂલાંક (1–9)",
    mobileBirthNumAuto: "પસંદ કરો",
    mobileTotalLabel: "કુલ સરવાળો",
    mobileRootLabel: "મોબાઈલ મૂળ અંક",
    mobileLast4Label: "છેલ્લા 4 અંક",
    mobileCompatLabel: "જન્મ સુમેળ",
    mobilePlanetPrefix: "ગ્રહ:",
    mobilePrivacyNote: "તમારા બ્રાઉઝરમાં જ ગણતરી થાય છે—નંબર સાચવવામાં આવતો નથી.",

    langBarLabel: "અન્ય ભાષા:",
    hindiNumLink: "હિન્દી અંકશાસ્ત્ર (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  kn: {
    alphaEyebrow: "ಕ್ಯಾಲ್ಡಿಯನ್ ಅಕ್ಷರ ಪಟ್ಟಿ",
    alphaTitle: "ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಅಕ್ಷರ ಚಾರ್ಟ್ (A–Z ಮೌಲ್ಯಗಳು)",
    alphaSub: "ಭಾರತೀಯ ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ನಾಮಾಂಕ ಲೆಕ್ಕಾಚಾರಕ್ಕೆ 1–8 ಕ್ಯಾಲ್ಡಿಯನ್ ಮೌಲ್ಯಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.",
    alphaColNum: "ಸಂಖ್ಯೆ",
    alphaColLetters: "ಅಕ್ಷರಗಳು (A–Z)",
    alphaColPlanet: "ಗ್ರಹ",
    alphaNineNote: "ಕ್ಯಾಲ್ಡಿಯನ್ ಪದ್ಧತಿಯಲ್ಲಿ 9 ಯಾವ ಅಕ್ಷರಕ್ಕೂ ಸೇರಿಲ್ಲ—ಮೊತ್ತದಿಂದ ಮಾತ್ರ ಬರುತ್ತದೆ.",
    alphaPythagoreanNote: "ಪೈಥಾಗೊರಿಯನ್ ವಿಧಾನದಲ್ಲಿ 1 ರಿಂದ 9 ರವರೆಗೆ ಅನುಕ್ರಮ ಮೌಲ್ಯಗಳಿರುತ್ತವೆ.",

    dobOptionalLabel: "ಜನ್ಮ ದಿನಾಂಕ (ಐಚ್ಛಿಕ — ಹೆಸರು × ಜನ್ಮ ದಿನಾಂಕ ಹೊಂದಾಣಿಕೆ)",
    dobOptionalHint: "ನಿಮ್ಮ ನಾಮಾಂಕವು ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕಕ್ಕೆ ಸ್ನೇಹಪರವಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
    compatEyebrow: "ಹೆಸರು × ಜನ್ಮ ದಿನಾಂಕ ಹೊಂದಾಣಿಕೆ",
    compatFriendly: "ಸ್ನೇಹಪರ ಮತ್ತು ಶುಭ",
    compatNeutral: "ಸಮತೋಲಿತ",
    compatChallenge: "ಕಾಗುಣಿತ ಹೊಂದಾಣಿಕೆ ನೋಡಿ",
    compatWithMulank: "ಮೂಲಾಂಕದೊಂದಿಗೆ",
    compatWithBhagyank: "ಭಾಗ್ಯಾಂಕದೊಂದಿಗೆ",

    mobileEyebrow: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ",
    mobileTitle: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    mobileSub: "ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆಯ ಒಟ್ಟು ಮೊತ್ತ, ಮೂಲ ಸಂಖ್ಯೆ (1–9), ಕೊನೆಯ 4 ಅಂಕೆಗಳು ಮತ್ತು ಜನ್ಮ ಹೊಂದಾಣಿಕೆ ನೋಡಿ.",
    mobileInputLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
    mobilePlaceholder: "ಉದಾ: 9876543210",
    mobileBirthNumLabel: "ನಿಮ್ಮ ಮೂಲಾಂಕ (1–9)",
    mobileBirthNumAuto: "ಆಯ್ಕೆಮಾಡಿ",
    mobileTotalLabel: "ಒಟ್ಟು ಮೊತ್ತ",
    mobileRootLabel: "ಮೊಬೈಲ್ ಮೂಲ ಸಂಖ್ಯೆ",
    mobileLast4Label: "ಕೊನೆಯ 4 ಅಂಕೆಗಳು",
    mobileCompatLabel: "ಜನ್ಮ ಹೊಂದಾಣಿಕೆ",
    mobilePlanetPrefix: "ಗ್ರಹ:",
    mobilePrivacyNote: "ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಲೆಕ್ಕಾಚಾರವಾಗುತ್ತದೆ—ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.",

    langBarLabel: "ಇತರೆ ಭಾಷೆ:",
    hindiNumLink: "ಹಿಂದಿ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  ml: {
    alphaEyebrow: "കാൽഡിയൻ അക്ഷര പട്ടിക",
    alphaTitle: "സംഖ്യാശാസ്ത്ര അക്ഷര ചാർട്ട് (A–Z മൂല്യങ്ങൾ)",
    alphaSub: "ഭാരതീയ സംഖ്യാശാസ്ത്രത്തിൽ നാമസംഖ്യയ്ക്കായി കാൽഡിയൻ 1–8 മൂല്യങ്ങളാണ് ഉപയോഗിക്കുന്നത്.",
    alphaColNum: "സംഖ്യ",
    alphaColLetters: "അക്ഷരങ്ങൾ (A–Z)",
    alphaColPlanet: "ഗ്രഹം",
    alphaNineNote: "കാൽഡിയൻ രീതിയിൽ 9 ഒരു അക്ഷരത്തിനും നൽകാറില്ല—ആകെ തുകയിൽ നിന്നേ ലഭിക്കൂ.",
    alphaPythagoreanNote: "പൈതഗോറിയൻ രീതിയിൽ 1 മുതൽ 9 വരെ ക്രമത്തിൽ ഉപയോഗിക്കുന്നു.",

    dobOptionalLabel: "ജനനത്തീയതി (ഐച്ഛികം — പേരും ജനനത്തീയതിയും തമ്മിലുള്ള പൊരുത്തം)",
    dobOptionalHint: "നിങ്ങളുടെ നാമസംഖ്യ ജന്മസംഖ്യയുമായി പൊരുത്തപ്പെടുന്നുണ്ടോ എന്ന് പരിശോധിക്കുക.",
    compatEyebrow: "പേര് × ജനനത്തീയതി പൊരുത്തം",
    compatFriendly: "അനുകൂലം & ശുഭം",
    compatNeutral: "സന്തുലിതം",
    compatChallenge: "അക്ഷരക്രമം പരിശോധിക്കുക",
    compatWithMulank: "മൂലാംഗവുമായി",
    compatWithBhagyank: "ഭാഗ്യാംഗവുമായി",

    mobileEyebrow: "മൊബൈൽ നമ്പർ സംഖ്യാശാസ്ത്രം",
    mobileTitle: "മൊബൈൽ നമ്പർ ന്യൂമറോളജി കാൽക്കുലേറ്റർ",
    mobileSub: "ഫോൺ നമ്പറിന്റെ ആകെ തുക, ഒറ്റ സംഖ്യ (1–9), അവസാന 4 അക്കങ്ങൾ, ജന്മസംഖ്യാ പൊരുത്തം എന്നിവ അറിയുക.",
    mobileInputLabel: "മൊബൈൽ നമ്പർ നൽകുക",
    mobilePlaceholder: "ഉദാ: 9876543210",
    mobileBirthNumLabel: "നിങ്ങളുടെ മൂലാംഗം (1–9)",
    mobileBirthNumAuto: "തിരഞ്ഞെടുക്കുക",
    mobileTotalLabel: "ആകെ തുക",
    mobileRootLabel: "മൊബൈൽ റൂട്ട് സംഖ്യ",
    mobileLast4Label: "അവസാന 4 അക്കങ്ങൾ",
    mobileCompatLabel: "ജന്മ പൊരുത്തം",
    mobilePlanetPrefix: "ഗ്രഹം:",
    mobilePrivacyNote: "നിങ്ങളുടെ ബ്രൗസറിൽ തന്നെ കണക്കാക്കുന്നു—നമ്പർ സൂക്ഷിക്കുന്നില്ല.",

    langBarLabel: "മറ്റ് ഭാഷകൾ:",
    hindiNumLink: "ഹിന്ദി ന്യൂമറോളജി (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  pa: {
    alphaEyebrow: "ਕੈਲਡੀਅਨ ਅੱਖਰ ਸਾਰਣੀ",
    alphaTitle: "ਅੰਕ ਵਿਗਿਆਨ ਅੱਖਰ ਚਾਰਟ (A–Z ਮੁੱਲ)",
    alphaSub: "ਭਾਰਤੀ ਅੰਕ ਵਿਗਿਆਨ ਵਿੱਚ ਨਾਮ ਅੰਕ ਕੱਢਣ ਲਈ ਕੈਲਡੀਅਨ 1–8 ਮੁੱਲ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",
    alphaColNum: "ਅੰਕ",
    alphaColLetters: "ਅੱਖਰ (A–Z)",
    alphaColPlanet: "ਗ੍ਰਹਿ",
    alphaNineNote: "ਕੈਲਡੀਅਨ ਪ੍ਰਣਾਲੀ ਵਿੱਚ 9 ਕਿਸੇ ਅੱਖਰ ਨੂੰ ਨਹੀਂ ਮਿਲਦਾ—ਸਿਰਫ਼ ਜੋੜ ਤੋਂ ਬਣਦਾ ਹੈ।",
    alphaPythagoreanNote: "ਪਾਈਥਾਗੋਰੀਅਨ ਪ੍ਰਣਾਲੀ ਵਿੱਚ 1 ਤੋਂ 9 ਲਗਾਤਾਰ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",

    dobOptionalLabel: "ਜਨਮ ਮਿਤੀ (ਵਿਕਲਪਿਕ — ਨਾਮ × ਜਨਮ ਮਿਤੀ ਮੇਲ)",
    dobOptionalHint: "ਦੇਖੋ ਕਿ ਤੁਹਾਡਾ ਨਾਮ ਅੰਕ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਿਆਂਕ ਦੇ ਮਿੱਤਰ ਹੈ ਜਾਂ ਨਹੀਂ।",
    compatEyebrow: "ਨਾਮ × ਜਨਮ ਮਿਤੀ ਅਨੁਕੂਲਤਾ",
    compatFriendly: "ਮਿੱਤਰ ਅਤੇ ਸ਼ੁਭ",
    compatNeutral: "ਸੰਤੁਲਿਤ",
    compatChallenge: "ਸ਼ਬਦ-ਜੋੜ ਸੰਤੁਲਨ ਦੇਖੋ",
    compatWithMulank: "ਮੂਲਾਂਕ ਨਾਲ",
    compatWithBhagyank: "ਭਾਗਿਆਂਕ ਨਾਲ",

    mobileEyebrow: "ਮੋਬਾਈਲ ਨੰਬਰ ਅੰਕ ਵਿਗਿਆਨ",
    mobileTitle: "ਮੋਬਾਈਲ ਨੰਬਰ ਨਿਊਮੇਰੋਲੋਜੀ ਕੈਲਕੁਲੇਟਰ",
    mobileSub: "ਆਪਣੇ ਫ਼ੋਨ ਨੰਬਰ ਦਾ ਕੁੱਲ ਜੋੜ, ਮੁੱਖ ਅੰਕ (1–9), ਆਖ਼ਰੀ 4 ਅੰਕ ਅਤੇ ਮੂਲਾਂਕ ਮੇਲ ਦੇਖੋ।",
    mobileInputLabel: "ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ",
    mobilePlaceholder: "ਜਿਵੇਂ: 9876543210",
    mobileBirthNumLabel: "ਤੁਹਾਡਾ ਮੂਲਾਂਕ (1–9)",
    mobileBirthNumAuto: "ਚੁਣੋ",
    mobileTotalLabel: "ਕੁੱਲ ਜੋੜ",
    mobileRootLabel: "ਮੋਬਾਈਲ ਮੂਲ ਅੰਕ",
    mobileLast4Label: "ਆਖ਼ਰੀ 4 ਅੰਕ",
    mobileCompatLabel: "ਜਨਮ ਮੇਲ",
    mobilePlanetPrefix: "ਗ੍ਰਹਿ:",
    mobilePrivacyNote: "ਗਣਨਾ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹੁੰਦੀ ਹੈ—ਨੰਬਰ ਸੇਵ ਨਹੀਂ ਹੁੰਦਾ।",

    langBarLabel: "ਹੋਰ ਭਾਸ਼ਾ:",
    hindiNumLink: "ਹਿੰਦੀ ਅੰਕ ਵਿਗਿਆਨ (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  or: {
    alphaEyebrow: "କାଲଡିଆନ୍ ଅକ୍ଷର ତାଲିକା",
    alphaTitle: "ସଂଖ୍ୟାଶାସ୍ତ୍ର ଅକ୍ଷର ଚାର୍ଟ (A–Z ମୂଲ୍ୟ)",
    alphaSub: "ଭାରତୀୟ ସଂଖ୍ୟାଶାସ୍ତ୍ରରେ ନାମାଙ୍କ ଗଣନା ପାଇଁ କାଲଡିଆନ୍ ୧–୮ ମୂଲ୍ୟ ବ୍ୟବହୃତ ହୁଏ।",
    alphaColNum: "ସଂଖ୍ୟା",
    alphaColLetters: "ଅକ୍ଷର (A–Z)",
    alphaColPlanet: "ଗ୍ରହ",
    alphaNineNote: "କାଲଡିଆନ୍ ପଦ୍ଧତିରେ ୯ କୌଣସି ଅକ୍ଷରକୁ ଦିଆଯାଏ ନାହିଁ—କେବଳ ଯୋଗଫଳରୁ ଆସେ।",
    alphaPythagoreanNote: "ପାଇଥାଗୋରିଆନ୍ ପଦ୍ଧତିରେ ୧ ରୁ ୯ କ୍ରମିକ ମୂଲ୍ୟ ବ୍ୟବହୃତ ହୁଏ।",

    dobOptionalLabel: "ଜନ୍ମ ତାରିଖ (ଇଚ୍ଛାଧୀନ — ନାମ × ଜନ୍ମ ତାରିଖ ମେଳ)",
    dobOptionalHint: "ଆପଣଙ୍କ ନାମାଙ୍କ ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ସହ ମିତ୍ର କି ନାହିଁ ଦେଖନ୍ତୁ।",
    compatEyebrow: "ନାମ × ଜନ୍ମ ତାରିଖ ସାମଞ୍ଜସ୍ୟ",
    compatFriendly: "ମିତ୍ର ଓ ଶୁଭ",
    compatNeutral: "ସନ୍ତୁଳିତ",
    compatChallenge: "ବର୍ଣ୍ଣାନୁସାରେ ସନ୍ତୁଳନ ଦେଖନ୍ତୁ",
    compatWithMulank: "ମୂଳାଙ୍କ ସହ",
    compatWithBhagyank: "ଭାଗ୍ୟାଙ୍କ ସହ",

    mobileEyebrow: "ମୋବାଇଲ୍ ନମ୍ବର ସଂଖ୍ୟାଶାସ୍ତ୍ର",
    mobileTitle: "ମୋବାଇଲ୍ ନମ୍ବର ନ୍ୟୁମେରୋଲୋଜି କ୍ୟାଲକୁଲେଟର୍",
    mobileSub: "ଫୋନ୍ ନମ୍ବରର ମୋଟ ଯୋଗଫଳ, ମୂଳ ସଂଖ୍ୟା (୧–୯), ଶେଷ ୪ ଅଙ୍କ ଓ ମୂଳାଙ୍କ ମେଳ ଜାଣନ୍ତୁ।",
    mobileInputLabel: "ମୋବାଇଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ",
    mobilePlaceholder: "ଉଦା: 9876543210",
    mobileBirthNumLabel: "ଆପଣଙ୍କ ମୂଳାଙ୍କ (୧–୯)",
    mobileBirthNumAuto: "ବାଛନ୍ତୁ",
    mobileTotalLabel: "ମୋଟ ଯୋଗଫଳ",
    mobileRootLabel: "ମୋବାଇଲ୍ ମୂଳ ସଂଖ୍ୟା",
    mobileLast4Label: "ଶେଷ ୪ ଅଙ୍କ",
    mobileCompatLabel: "ଜନ୍ମ ମେଳ",
    mobilePlanetPrefix: "ଗ୍ରହ:",
    mobilePrivacyNote: "ସମ୍ପୂର୍ଣ୍ଣ ବ୍ରାଉଜରରେ ଗଣନା ହୁଏ—ନମ୍ବର ସଂରକ୍ଷିତ ହୁଏ ନାହିଁ।",

    langBarLabel: "ଅନ୍ୟ ଭାଷା:",
    hindiNumLink: "ହିନ୍ଦୀ ସଂଖ୍ୟାଶାସ୍ତ୍ର (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
  as: {
    alphaEyebrow: "কেল্ডিয়ান বৰ্ণমালা তালিকা",
    alphaTitle: "সংখ্যাতত্ত্ব বৰ্ণমালা চাৰ্ট (A–Z মান)",
    alphaSub: "ভাৰতীয় সংখ্যাতত্ত্বত নামাংক গণনাৰ বাবে কেল্ডিয়ান ১–৮ মান ব্যৱহাৰ কৰা হয়।",
    alphaColNum: "সংখ্যা",
    alphaColLetters: "আখৰ (A–Z)",
    alphaColPlanet: "গ্ৰহ",
    alphaNineNote: "কেল্ডিয়ান পদ্ধতিত ৯ কোনো আখৰক দিয়া নহয়—কেৱল যোগফলৰ পৰাহে আহে।",
    alphaPythagoreanNote: "পাইথাগোৰিয়ান পদ্ধতিত ১ ৰ পৰা ৯ লৈ ক্ৰমিক মান ব্যৱহাৰ হয়।",

    dobOptionalLabel: "জন্ম তাৰিখ (ঐচ্ছিক — নাম × জন্ম তাৰিখ মিল)",
    dobOptionalHint: "আপোনাৰ নামাংক মূলাংক আৰু ভাগ্যাংকৰ সৈতে মিত্ৰ নেকি চাওক।",
    compatEyebrow: "নাম × জন্ম তাৰিখ সামঞ্জস্য",
    compatFriendly: "মিত্ৰ আৰু শুভ",
    compatNeutral: "সন্তুলিত",
    compatChallenge: "বানান সন্তুলন চাব পাৰে",
    compatWithMulank: "মূলাংকৰ সৈতে",
    compatWithBhagyank: "ভাগ্যাংকৰ সৈতে",

    mobileEyebrow: "ম'বাইল নম্বৰ সংখ্যাতত্ত্ব",
    mobileTitle: "ম'বাইল নম্বৰ নিউমেৰ'লজী কেলকুলেটৰ",
    mobileSub: "আপোনাৰ ফোন নম্বৰৰ মুঠ যোগফল, মূল সংখ্যা (১–৯), শেষৰ ৪টা অংক আৰু মূলাংকৰ মিল চাওক।",
    mobileInputLabel: "ম'বাইল নম্বৰ লিখক",
    mobilePlaceholder: "যেনে: 9876543210",
    mobileBirthNumLabel: "আপোনাৰ মূলাংক (১–৯)",
    mobileBirthNumAuto: "বাছনি কৰক",
    mobileTotalLabel: "মুঠ যোগফল",
    mobileRootLabel: "ম'বাইল মূল সংখ্যা",
    mobileLast4Label: "শেষৰ ৪টা অংক",
    mobileCompatLabel: "জন্ম সামঞ্জস্য",
    mobilePlanetPrefix: "গ্ৰহ:",
    mobilePrivacyNote: "আপোনাৰ ব্ৰাউজাৰতে গণনা হয়—নম্বৰ সংৰক্ষণ কৰা নহয়।",

    langBarLabel: "অন্য ভাষা:",
    hindiNumLink: "হিন্দী সংখ্যাতত্ত্ব (/hi/numerology)",
    hinglishNumLink: "Hinglish Numerology",
    englishNumLink: "English Numerology",
  },
};

export function getNumerologyExtrasUi(lang: LocaleCode): NumerologyExtrasUi {
  return DATA[lang] ?? DEFAULT_UI;
}

export type CompatVerdict = "friendly" | "neutral" | "challenge";

export function evaluateNumberHarmony(
  birthNum: number,
  targetNum: number,
  friends: number[],
  challenges: number[],
): CompatVerdict {
  if (birthNum === targetNum || friends.includes(targetNum)) return "friendly";
  if (challenges.includes(targetNum)) return "challenge";
  return "neutral";
}
