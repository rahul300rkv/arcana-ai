import type { LocaleCode } from "./types";

export interface GuideNumProse {
  rootsP1: string;
  rootsP2Part1: string; // e.g., "Pairing Vedic root numbers with Major Arcana tarot archetypes... Mulank 1 aligns with "
  rootsP2Mulank2Label: string; // ", Mulank 2 with "
  rootsP2Mulank4Label: string; // ", and Mulank 4 with "
  rootsP2End: string; // "."
  togetherP1Part1: string; // "Think of your three core numerology numbers like weather layered over climate. Your "
  togetherP1Part2: string; // " is your permanent psychological climate: it never changes across your lifetime. Your "
  togetherP1Part3: string; // " describes the annual season you are walking through from January to December."
  togetherP2Part1: string; // "Your "
  togetherP2Part2: string; // " narrows that seasonal arc down to a 30-day window so you can align bold starts or quiet study with monthly energy."
  mistakes: { title: string; body: string }[];
}

export interface GuideVsProse {
  traditionP1: string;
  traditionP2: string;
  mulankIntro: string;
  bhagyankIntro: string;
  togetherIntro: string;
  togetherBullets: [string, string, string];
  faqs: { question: string; answer: string }[];
}

export const GUIDE_NUM_PROSE: Record<LocaleCode, GuideNumProse> = {
  en: {
    rootsP1:
      "In traditional Indian numerology (Ank Shastra), numbers are never treated as dry arithmetic; each single digit from 1 through 9 corresponds to one of the nine classical celestial influences (Navagraha): Sun (1), Moon (2), Jupiter (3), Rahu (4), Mercury (5), Venus (6), Ketu (7), Saturn (8), and Mars (9). While Western Pythagorean numerology often focuses first on the full Life Path sum, Indian practice begins with the Mulank (the day of birth alone) because it reveals how your mind instinctively greets the world every morning.",
    rootsP2Part1:
      "Pairing Vedic root numbers with Major Arcana tarot archetypes bridges two symbolic languages that share an astonishing structural harmony: Mulank 1 aligns with ",
    rootsP2Mulank2Label: ", Mulank 2 with ",
    rootsP2Mulank4Label: ", and Mulank 4 with ",
    rootsP2End: ".",
    togetherP1Part1:
      "Think of your three core numerology numbers like weather layered over climate. Your ",
    togetherP1Part2:
      " is your permanent psychological climate: it never changes across your lifetime. Your ",
    togetherP1Part3:
      " describes the annual season you are walking through from January to December.",
    togetherP2Part1: "Your ",
    togetherP2Part2:
      " narrows that seasonal arc down to a 30-day window so you can align bold starts or quiet study with monthly energy.",
    mistakes: [
      {
        title: "Confusing Mulank with Bhagyank:",
        body: "Mulank uses only your calendar day (1–31), whereas Bhagyank sums your entire birth day, month, and four-digit year. Make sure you know which lens you are calculating.",
      },
      {
        title: "Stopping too early on two-digit totals:",
        body: "For example, being born on the 29th gives 2 + 9 = 11, which must reduce one step further (1 + 1 = 2) when finding your single-digit Mulank 1–9.",
      },
      {
        title: "Mixing target years on Personal Month:",
        body: "Always compute the Personal Year for the specific calendar year you are planning for before adding the target month digit (1–12).",
      },
    ],
  },
  hi: {
    rootsP1:
      "पारंपरिक भारतीय अंक शास्त्र में अंक केवल गणित नहीं हैं; 1 से 9 तक प्रत्येक अंक नवग्रह की एक ऊर्जा से जुड़ा है: सूर्य (1), चंद्र (2), गुरु (3), राहु (4), बुध (5), शुक्र (6), केतु (7), शनि (8) और मंगल (9)। पाश्चात्य पद्धति जहाँ पूरी जन्मतिथि के योग को प्राथमिकता देती है, वहीं भारतीय परंपरा मूलांक (केवल जन्म दिन) से शुरू करती है क्योंकि यह आपके सहज स्वभाव को दर्शाता है।",
    rootsP2Part1:
      "वैदिक मूल अंकों को मेजर आर्काना टैरो कार्ड से जोड़ने पर दोनों प्रणालियों की गहरी समानता दिखती है: मूलांक 1 ",
    rootsP2Mulank2Label: " से, मूलांक 2 ",
    rootsP2Mulank4Label: " से और मूलांक 4 ",
    rootsP2End: " से जुड़ता है।",
    togetherP1Part1: "तीनों मुख्य अंकों को जलवायु और मौसम के उदाहरण से समझें। आपका ",
    togetherP1Part2: " आपका स्थायी मानसिक स्वभाव (जलवायु) है जो जीवन भर नहीं बदलता। आपका ",
    togetherP1Part3: " जनवरी से दिसंबर तक चलने वाले वार्षिक मौसम की तरह कार्य करता है।",
    togetherP2Part1: "आपका ",
    togetherP2Part2:
      " उस वार्षिक दिशा को 30 दिनों के छोटे दायरे में लाता है, जिससे आप नए काम या चिंतन के लिए सही समय चुन सकें।",
    mistakes: [
      {
        title: "मूलांक और भाग्यांक में भ्रम:",
        body: "मूलांक केवल जन्म दिन (1–31) से बनता है, जबकि भाग्यांक में दिन, माह और वर्ष तीनों का पूरा योग होता है।",
      },
      {
        title: "दो अंकों पर जोड़ रोक देना:",
        body: "जैसे 29 तारीख को जन्म होने पर 2 + 9 = 11 आता है, जिसे मूलांक निकालने के लिए 1 + 1 = 2 तक आगे घटाना जरूरी है।",
      },
      {
        title: "पर्सनल मंथ में गलत वर्ष जोड़ना:",
        body: "महीने का अंक (1–12) जोड़ने से पहले हमेशा उसी लक्ष्य वर्ष का पर्सनल ईयर सही-सही निकालें।",
      },
    ],
  },
  hinglish: {
    rootsP1:
      "Paramparik Bhartiya Ank Shastra mein numbers sirf math nahi hote; 1 se 9 tak har digit Navagraha mein se ek grah ko represent karta hai: Surya (1), Chandra (2), Guru (3), Rahu (4), Budh (5), Shukra (6), Ketu (7), Shani (8) aur Mangal (9). Western system poore Life Path par focus karta hai, jabki Indian tradition Mulank (sirf birth day) se shuru karta hai.",
    rootsP2Part1:
      "Vedic root numbers ko Major Arcana tarot cards ke saath jodne par dono ke beech gehra taalmel dikhta hai: Mulank 1 ",
    rootsP2Mulank2Label: " se, Mulank 2 ",
    rootsP2Mulank4Label: " se aur Mulank 4 ",
    rootsP2End: " se match karta hai.",
    togetherP1Part1: "In teeno core numbers ko climate aur weather ki tarah samjhein. Aapka ",
    togetherP1Part2: " aapka permanent temperament hai jo poori zindagi fix rehta hai. Aapka ",
    togetherP1Part3: " January se December tak chalne wale saal ka main mausam dikhata hai.",
    togetherP2Part1: "Aapka ",
    togetherP2Part2:
      " usi saal ki energy ko 30 din ke window mein samjhaata hai taaki aap sahi samay par sahi action le sakein.",
    mistakes: [
      {
        title: "Mulank aur Bhagyank mein confuse hona:",
        body: "Mulank mein sirf birth day (1–31) aata hai, jabki Bhagyank mein poori birth date (day + month + year) jodi jaati hai.",
      },
      {
        title: "Do digits par ruk jaana:",
        body: "Jaise 29 tareekh par 2 + 9 = 11 aata hai, jise Mulank ke liye aage 1 + 1 = 2 tak reduce karna zaroori hai.",
      },
      {
        title: "Personal Month mein galat year lena:",
        body: "Target month (1–12) jodne se pehle hamesha usi target year ka Personal Year calculate karein.",
      },
    ],
  },
  bn: {
    rootsP1:
      "ঐতিহ্যবাহী ভারতীয় সংখ্যাতত্ত্বে ১ থেকে ৯ পর্যন্ত প্রতিটি অঙ্ক নবগ্রহের একটি শক্তির সাথে যুক্ত: সূর্য (১), চন্দ্র (২), বৃহস্পতি (৩), রাহু (৪), বুধ (৫), শুক্র (৬), কেতু (৭), শনি (৮) এবং মঙ্গল (৯)। পাশ্চাত্য পদ্ধতি পূর্ণ জন্মতারিখকে আগে দেখলেও ভারতীয় ধারা মূলাঙ্ক (শুধু জন্মদিন) দিয়ে শুরু করে।",
    rootsP2Part1:
      "বৈদিক মূল সংখ্যাকে মেজর আরকানা ট্যারো আর্কেটাইপের সাথে মেলালে গভীর সামঞ্জস্য দেখা যায়: মূলাঙ্ক ১ যুক্ত ",
    rootsP2Mulank2Label: "-এর সাথে, মূলাঙ্ক ২ যুক্ত ",
    rootsP2Mulank4Label: "-এর সাথে এবং মূলাঙ্ক ৪ যুক্ত ",
    rootsP2End: "-এর সাথে।",
    togetherP1Part1: "আপনার তিনটি মূল সংখ্যাকে জলবায়ু ও আবহাওয়ার মতো করে ভাবুন। আপনার ",
    togetherP1Part2: " হলো স্থায়ী মানসিক স্বভাব যা সারাজীবন বদলায় না। আপনার ",
    togetherP1Part3: " জানুয়ারি থেকে ডিসেম্বর পর্যন্ত পুরো বছরের বার্ষিক ধারা প্রকাশ করে।",
    togetherP2Part1: "আপনার ",
    togetherP2Part2:
      " সেই বার্ষিক ধারাকে ৩০ দিনের পরিসরে নিয়ে আসে যাতে আপনি সঠিক সময়ে উদ্যোগ নিতে পারেন।",
    mistakes: [
      {
        title: "মূলাঙ্ক ও ভাগ্যাঙ্ক গুলিয়ে ফেলা:",
        body: "মূলাঙ্ক কেবল জন্মদিন (১–৩১) থেকে নির্ধারিত হয়, আর ভাগ্যাঙ্ক দিন, মাস ও বছরের সম্পূর্ণ যোগফল থেকে আসে।",
      },
      {
        title: "দুই অঙ্কে যোগ থামিয়ে দেওয়া:",
        body: "যেমন ২৯ তারিখে ২ + ৯ = ১১ হয়; ১ থেকে ৯ মূলাঙ্ক পেতে হলে আবার ১ + ১ = ২ করতে হবে।",
      },
      {
        title: "পার্সোনাল মান্থে ভুল বছর ধরা:",
        body: "মাসের সংখ্যা (১–১২) যোগ করার আগে সর্বদা নির্দিষ্ট লক্ষ্য বছরের পার্সোনাল ইয়ার সঠিকভাবে বের করুন।",
      },
    ],
  },
  te: {
    rootsP1:
      "సంప్రదాయ భారతీయ సంఖ్యాశాస్త్రంలో 1 నుండి 9 వరకు గల ప్రతి సంఖ్య నవగ్రహాలలో ఒకదానికి ప్రతీక: సూర్యుడు (1), చంద్రుడు (2), గురుడు (3), రాహువు (4), బుధుడు (5), శుక్రుడు (6), కేతువు (7), శని (8), కుజుడు (9). భారతీయ విధానం మీ సహజ మనస్తత్వాన్ని చూపే మూలాంకం (పుట్టిన రోజు) తో ప్రారంభమవుతుంది.",
    rootsP2Part1:
      "వైదిక మూల సంఖ్యలను మేజర్ ఆర్కానా టారో కార్డులతో జతచేస్తే అద్భుతమైన పొందిక కనిపిస్తుంది: మూలాంకం 1 ",
    rootsP2Mulank2Label: " తో, మూలాంకం 2 ",
    rootsP2Mulank4Label: " తో మరియు మూలాంకం 4 ",
    rootsP2End: " తో సరిపోలుతుంది.",
    togetherP1Part1: "ఈ మూడు ప్రధాన సంఖ్యలను వాతావరణం మరియు ఋతువులా అర్థం చేసుకోండి. మీ ",
    togetherP1Part2: " జీవితాంతం మారని మీ సహజ స్వభావం. మీ ",
    togetherP1Part3: " జనవరి నుండి డిసెంబర్ వరకు ఆ ఏడాది ప్రధాన కాలాన్ని చూపుతుంది.",
    togetherP2Part1: "మీ ",
    togetherP2Part2:
      " ఆ వార్షిక శక్తిని 30 రోజుల కాలానికి తగ్గించి, ప్రతి నెలలో సరైన అడుగు వేసేలా సహాయపడుతుంది.",
    mistakes: [
      {
        title: "మూలాంకం మరియు భాగ్యాంకాన్ని గందరగోళం చేయడం:",
        body: "మూలాంకానికి కేవలం పుట్టిన తేదీలోని రోజు (1–31) మాత్రమే తీసుకుంటారు; భాగ్యాంకానికి రోజు, నెల, సంవత్సరం మొత్తం కలుపుతారు.",
      },
      {
        title: "రెండు అంకెల వద్ద ఆగిపోవడం:",
        body: "ఉదాహరణకు 29వ తేదీన పుడితే 2 + 9 = 11 వస్తుంది; ఏక అంకె మూలాంకం కోసం దాన్ని మళ్లీ 1 + 1 = 2 గా కుదించాలి.",
      },
      {
        title: "పర్సనల్ మంత్‌లో సంవత్సరం తప్పు వేయడం:",
        body: "నెల సంఖ్య (1–12) కలిపే ముందు ఎల్లప్పుడూ సంబంధిత లక్ష్య సంవత్సరం యొక్క పర్సనల్ ఇయర్‌ను లెక్కించండి.",
      },
    ],
  },
  mr: {
    rootsP1:
      "पारंपरिक भारतीय अंकशास्त्रात १ ते ९ या प्रत्येक अंकाचा संबंध नवग्रहांशी असतो: सूर्य (१), चंद्र (२), गुरू (३), राहू (४), बुध (५), शुक्र (६), केतू (७), शनि (८) आणि मंगळ (९). भारतीय पद्धत मूलांकापासून (फक्त जन्म दिवस) सुरू होते कारण तो तुमचा उपजत स्वभाव दर्शवतो.",
    rootsP2Part1:
      "वैदिक मूळ अंकांना मेजर आर्काना टॅरो कार्ड्सशी जोडल्यास सुंदर सुसंगती दिसते: मूलांक १ ",
    rootsP2Mulank2Label: " शी, मूलांक २ ",
    rootsP2Mulank4Label: " शी आणि मूलांक ४ ",
    rootsP2End: " शी जुळतो.",
    togetherP1Part1: "या तीन मुख्य अंकांना हवामान आणि ऋतूंच्या उदाहरणाने समजून घ्या. तुमचा ",
    togetherP1Part2: " हा तुमचा कायमस्वरूपी स्वभाव आहे जो आयुष्यभर स्थिर राहतो. तुमचे ",
    togetherP1Part3: " जानेवारी ते डिसेंबर दरम्यानच्या संपूर्ण वर्षाचा प्रवाह दर्शवते.",
    togetherP2Part1: "तुमचा ",
    togetherP2Part2:
      " हा वार्षिक कल ३० दिवसांच्या टप्प्यात आणतो ज्यामुळे तुम्ही प्रत्येक महिन्याची ऊर्जा योग्य वापरू शकता.",
    mistakes: [
      {
        title: "मूलांक आणि भाग्यांकात गोंधळ करणे:",
        body: "मूलांक फक्त जन्म दिवसावरून (१–३१) निघतो, तर भाग्यांकासाठी दिवस, महिना आणि संपूर्ण वर्ष यांची बेरीज करावी लागते.",
      },
      {
        title: "दोन अंकी बेरजेवर थांबणे:",
        body: "उदाहरणार्थ २९ तारखेचा जन्म असल्यास २ + ९ = ११ येते; एक अंकी मूलांकासाठी १ + १ = २ अशी पुढील बेरीज करणे आवश्यक आहे.",
      },
      {
        title: "वैयक्तिक महिन्यात चुकीचे वर्ष घेणे:",
        body: "महिन्याचा अंक (१–१२) मिळवण्यापूर्वी नेहमी त्याच लक्ष्य वर्षाचे वैयक्तिक वर्ष योग्यरीत्या काढा.",
      },
    ],
  },
  ta: {
    rootsP1:
      "பாரம்பரிய இந்திய எண் கணிதத்தில் 1 முதல் 9 வரையிலான ஒவ்வொரு எண்ணும் நவக்கிரகங்களில் ஒன்றுடன் இணைக்கப்பட்டுள்ளது: சூரியன் (1), சந்திரன் (2), குரு (3), ராகு (4), புதன் (5), சுக்கிரன் (6), கேது (7), சனி (8), செவ்வாய் (9). இந்திய முறை உங்கள் இயல்பான மனநிலையைக் காட்டும் மூல எண்ணில் (பிறந்த நாள்) இருந்து தொடங்குகிறது.",
    rootsP2Part1:
      "வேத மூல எண்களை மேஜர் ஆர்கானா டாரோட் வடிவங்களுடன் இணைக்கும்போது சிறந்த ஒற்றுமை தெரிகிறது: மூல எண் 1 ",
    rootsP2Mulank2Label: " உடனும், மூல எண் 2 ",
    rootsP2Mulank4Label: " உடனும், மூல எண் 4 ",
    rootsP2End: " உடனும் பொருந்துகிறது.",
    togetherP1Part1: "இந்த மூன்று எண்களையும் காலநிலை மற்றும் வானிலை போலக் கருதுங்கள். உங்கள் ",
    togetherP1Part2: " வாழ்நாள் முழுவதும் மாறாத உங்கள் இயல்பான குணமாகும். உங்கள் ",
    togetherP1Part3: " ஜனவரி முதல் டிசம்பர் வரையிலான அந்த ஆண்டின் போக்கைக் காட்டுகிறது.",
    togetherP2Part1: "உங்கள் ",
    togetherP2Part2:
      " அந்த ஆண்டு ஆற்றலை 30 நாள் அளவிற்குச் சுருக்கி சரியான நேரத்தில் செயல்பட உதவுகிறது.",
    mistakes: [
      {
        title: "மூல எண்ணையும் விதி எண்ணையும் குழப்புதல்:",
        body: "மூல எண் பிறந்த நாளை (1–31) மட்டுமே பயன்படுத்தும்; விதி எண் நாள், மாதம், ஆண்டு முழுவதையும் கூட்டும்.",
      },
      {
        title: "இரட்டை இலக்கத்துடன் நிறுத்துதல்:",
        body: "எடுத்துக்காட்டாக 29-ஆம் தேதி பிறந்தால் 2 + 9 = 11 வரும்; ஒற்றை இலக்க மூல எண் பெற 1 + 1 = 2 என மேலும் கூட்ட வேண்டும்.",
      },
      {
        title: "தனிப்பட்ட மாதத்தில் தவறான ஆண்டைக் கூட்டுதல்:",
        body: "மாத எண்ணை (1–12) கூட்டும் முன் எப்போதும் அந்த குறிப்பிட்ட ஆண்டின் தனிப்பட்ட ஆண்டைச் சரியாகக் கணக்கிடுங்கள்.",
      },
    ],
  },
  gu: {
    rootsP1:
      "પરંપરાગત ભારતીય અંકશાસ્ત્રમાં ૧ થી ૯ દરેક અંક નવગ્રહની ઊર્જા સાથે જોડાયેલ છે: સૂર્ય (૧), ચંદ્ર (૨), ગુરુ (૩), રાહુ (૪), બુધ (૫), શુક્ર (૬), કેતુ (૭), શનિ (૮) અને મંગળ (૯). ભારતીય પદ્ધતિ મૂળાંક (ફક્ત જન્મ દિવસ) થી શરૂ થાય છે કારણ કે તે તમારો સહજ સ્વભાવ બતાવે છે.",
    rootsP2Part1:
      "વૈદિક મૂળ અંકોને મેજર આર્કાના ટેરો કાર્ડ્સ સાથે જોડતા અદ્ભુત સુમેળ જોવા મળે છે: મૂળાંક ૧ ",
    rootsP2Mulank2Label: " સાથે, મૂળાંક ૨ ",
    rootsP2Mulank4Label: " સાથે અને મૂળાંક ૪ ",
    rootsP2End: " સાથે જોડાય છે.",
    togetherP1Part1: "આ ત્રણેય મુખ્ય અંકોને આબોહવા અને હવામાનની જેમ સમજો. તમારો ",
    togetherP1Part2: " તમારો કાયમી સ્વભાવ છે જે જીવનભર બદલાતો નથી. તમારું ",
    togetherP1Part3: " જાન્યુઆરીથી ડિસેમ્બર સુધીના વાર્ષિક વલણને દર્શાવે છે.",
    togetherP2Part1: "તમારો ",
    togetherP2Part2:
      " એ વાર્ષિક ઊર્જાને ૩૦ દિવસના ગાળામાં લાવીને યોગ્ય પગલાં લેવામાં મદદ કરે છે.",
    mistakes: [
      {
        title: "મૂળાંક અને ભાગ્યાંકમાં ગૂંચવણ:",
        body: "મૂળાંક માત્ર જન્મ દિવસ (૧–૩૧) થી બને છે, જ્યારે ભાગ્યાંકમાં દિવસ, મહિનો અને વર્ષ ત્રણેયનો સરવાળો થાય છે.",
      },
      {
        title: "બે અંકના સરવાળા પર અટકી જવું:",
        body: "દા.ત. ૨૯ તારીખે જન્મ હોય તો ૨ + ૯ = ૧૧ થાય, જેને એક અંકી મૂળાંક માટે ૧ + ૧ = ૨ સુધી ઘટાડવો જરૂરી છે.",
      },
      {
        title: "પર્સનલ મંથમાં ખોટું વર્ષ ગણવું:",
        body: "મહિનાનો અંક (૧–૧૨) ઉમેરતા પહેલા હંમેશા તે જ લક્ષ્ય વર્ષનું પર્સનલ યર ગણો.",
      },
    ],
  },
  kn: {
    rootsP1:
      "ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ 1 ರಿಂದ 9 ರವರೆಗಿನ ಪ್ರತಿ ಸಂಖ್ಯೆಯೂ ನವಗ್ರಹಗಳಲ್ಲಿ ಒಂದಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ: ಸೂರ್ಯ (1), ಚಂದ್ರ (2), ಗುರು (3), ರಾಹು (4), ಬುಧ (5), ಶುಕ್ರ (6), ಕೇತು (7), ಶನಿ (8) ಮತ್ತು ಕುಜ (9). ಭಾರತೀಯ ಪದ್ಧತಿಯು ನಿಮ್ಮ ಸಹಜ ಸ್ವಭಾವವನ್ನು ತೋರುವ ಮೂಲಾಂಕದಿಂದ (ಹುಟ್ಟಿದ ದಿನ) ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
    rootsP2Part1:
      "ವೈದಿಕ ಮೂಲ ಸಂಖ್ಯೆಗಳನ್ನು ಮೇಜರ್ ಅರ್ಕಾನಾ ಟ್ಯಾರೋ ಪ್ರತೀಕಗಳೊಂದಿಗೆ ಜೋಡಿಸಿದಾಗ ಉತ್ತಮ ಸಾಮರಸ್ಯ ಕಂಡುಬರುತ್ತದೆ: ಮೂಲಾಂಕ 1 ",
    rootsP2Mulank2Label: " ಗೆ, ಮೂಲಾಂಕ 2 ",
    rootsP2Mulank4Label: " ಗೆ ಮತ್ತು ಮೂಲಾಂಕ 4 ",
    rootsP2End: " ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.",
    togetherP1Part1: "ನಿಮ್ಮ ಮೂರು ಮುಖ್ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಹವಾಮಾನ ಮತ್ತು ಋತುಮಾನದಂತೆ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ. ನಿಮ್ಮ ",
    togetherP1Part2: " ಜೀವನಪೂರ್ತಿ ಬದಲಾಗದ ನಿಮ್ಮ ಸ್ಥಿರ ಸ್ವಭಾವ. ನಿಮ್ಮ ",
    togetherP1Part3: " ಜನವರಿಯಿಂದ ಡಿಸೆಂಬರ್‌ವರೆಗಿನ ವಾರ್ಷಿಕ ದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    togetherP2Part1: "ನಿಮ್ಮ ",
    togetherP2Part2:
      " ಆ ವಾರ್ಷಿಕ ಶಕ್ತಿಯನ್ನು 30 ದಿನಗಳ ಅವಧಿಗೆ ತಂದು ಸೂಕ್ತ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ನೆರವಾಗುತ್ತದೆ.",
    mistakes: [
      {
        title: "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕವನ್ನು ಗೊಂದಲ ಮಾಡಿಕೊಳ್ಳುವುದು:",
        body: "ಮೂಲಾಂಕವು ಕೇವಲ ಹುಟ್ಟಿದ ದಿನವನ್ನು (1–31) ಮಾತ್ರ ಬಳಸುತ್ತದೆ; ಭಾಗ್ಯಾಂಕವು ದಿನ, ತಿಂಗಳು ಮತ್ತು ವರ್ಷದ ಪೂರ್ಣ ಮೊತ್ತವನ್ನು ಬಳಸುತ್ತದೆ.",
      },
      {
        title: "ಎರಡು ಅಂಕಿಗಳ ಮೊತ್ತಕ್ಕೆ ನಿಲ್ಲಿಸುವುದು:",
        body: "ಉದಾಹರಣೆಗೆ 29ರಂದು ಜನಿಸಿದರೆ 2 + 9 = 11 ಆಗುತ್ತದೆ; ಏಕ-ಅಂಕಿ ಮೂಲಾಂಕಕ್ಕಾಗಿ 1 + 1 = 2 ವರೆಗೆ ಮುಂದುವರಿಸಬೇಕು.",
      },
      {
        title: "ಪರ್ಸನಲ್ ಮಂತ್‌ನಲ್ಲಿ ತಪ್ಪು ವರ್ಷ ಸೇರಿಸುವುದು:",
        body: "ತಿಂಗಳ ಸಂಖ್ಯೆ (1–12) ಸೇರಿಸುವ ಮೊದಲು ಯಾವಾಗಲೂ ಆ ನಿರ್ದಿಷ್ಟ ವರ್ಷದ ಪರ್ಸನಲ್ ಇಯರ್ ಅನ್ನು ಲೆಕ್ಕಹಾಕಿ.",
      },
    ],
  },
  ml: {
    rootsP1:
      "പരമ്പരാഗത ഭാരതീയ സംഖ്യാശാസ്ത്രത്തിൽ 1 മുതൽ 9 വരെയുള്ള ഓരോ സംഖ്യയും നവഗ്രഹങ്ങളിലെ ഓരോ സ്വാധീനവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു: സൂര്യൻ (1), ചന്ദ്രൻ (2), വ്യാഴം (3), രാഹു (4), ബുധൻ (5), ശുക്രൻ (6), കേതു (7), ശനി (8), ചൊവ്വ (9). ഇന്ത്യൻ രീതി നിങ്ങളുടെ സഹജമായ സ്വഭാവം കാണിക്കുന്ന മൂലാംഗത്തിൽ (ജനന ദിവസം) നിന്നാണ് തുടങ്ങുന്നത്.",
    rootsP2Part1:
      "വേദ മൂല സംഖ്യകളെ മേജർ അർക്കാന ടാരോ പ്രതീകങ്ങളുമായി ബന്ധിപ്പിക്കുമ്പോൾ വലിയ ഐക്യം കാണാം: മൂലാംഗം 1 ",
    rootsP2Mulank2Label: " യുമായും, മൂലാംഗം 2 ",
    rootsP2Mulank4Label: " യുമായും, മൂലാംഗം 4 ",
    rootsP2End: " യുമായും ചേരുന്നു.",
    togetherP1Part1: "ഈ മൂന്ന് പ്രധാന സംഖ്യകളെയും കാലാവസ്ഥയും ഋതുവും പോലെ കാണുക. നിങ്ങളുടെ ",
    togetherP1Part2: " ജീവിതകാലം മുഴുവൻ മാറാത്ത നിങ്ങളുടെ അടിസ്ഥാന സ്വഭാവമാണ്. നിങ്ങളുടെ ",
    togetherP1Part3: " ജനുവരി മുതൽ ഡിസംബർ വരെയുള്ള വാർഷിക ഗതി കാണിക്കുന്നു.",
    togetherP2Part1: "നിങ്ങളുടെ ",
    togetherP2Part2:
      " ആ വാർഷിക ഊർജ്ജത്തെ 30 ദിവസത്തെ കാലയളവിലേക്ക് ചുരുക്കി ശരിയായ ചുവടുവെപ്പുകൾ നടത്താൻ സഹായിക്കുന്നു.",
    mistakes: [
      {
        title: "മൂലാംഗവും ഭാഗ്യാങ്കവും മാറിപ്പോകുന്നത്:",
        body: "മൂലാംഗം ജനിച്ച ദിവസം (1–31) മാത്രമേ ഉപയോഗിക്കുന്നുള്ളൂ; ഭാഗ്യാങ്കത്തിന് ദിവസം, മാസം, വർഷം എന്നിവ മുഴുവൻ കൂട്ടണം.",
      },
      {
        title: "രണ്ടക്കത്തിൽ കൂട്ടൽ നിർത്തുന്നത്:",
        body: "ഉദാഹരണത്തിന് 29-ന് ജനിച്ചാൽ 2 + 9 = 11 ലഭിക്കും; ഒറ്റയക്ക മൂലാംഗത്തിനായി 1 + 1 = 2 എന്ന് വീണ്ടും ചുരുക്കണം.",
      },
      {
        title: "പേഴ്സണൽ മന്തിൽ തെറ്റായ വർഷം ചേർക്കുന്നത്:",
        body: "മാസ സംഖ്യ (1–12) കൂട്ടുന്നതിന് മുമ്പ് എപ്പോഴും ശരിയായ ലക്ഷ്യ വർഷത്തിന്റെ പേഴ്സണൽ ഇയർ കണക്കാക്കുക.",
      },
    ],
  },
  pa: {
    rootsP1:
      "ਰਵਾਇਤੀ ਭਾਰਤੀ ਅੰਕ ਵਿਗਿਆਨ ਵਿੱਚ 1 ਤੋਂ 9 ਤੱਕ ਹਰ ਅੰਕ ਨਵਗ੍ਰਹਿ ਵਿੱਚੋਂ ਇੱਕ ਨਾਲ ਜੁੜਿਆ ਹੈ: ਸੂਰਜ (1), ਚੰਦਰਮਾ (2), ਗੁਰੂ (3), ਰਾਹੂ (4), ਬੁੱਧ (5), ਸ਼ੁੱਕਰ (6), ਕੇਤੂ (7), ਸ਼ਨੀ (8) ਅਤੇ ਮੰਗਲ (9)। ਭਾਰਤੀ ਪਰੰਪਰਾ ਮੂਲਾਂਕ (ਸਿਰਫ਼ ਜਨਮ ਦਿਨ) ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ ਕਿਉਂਕਿ ਇਹ ਤੁਹਾਡੇ ਕੁਦਰਤੀ ਸੁਭਾਅ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।",
    rootsP2Part1:
      "ਵੈਦਿਕ ਮੂਲ ਅੰਕਾਂ ਨੂੰ ਮੇਜਰ ਆਰਕਾਨਾ ਟੈਰੋ ਕਾਰਡਾਂ ਨਾਲ ਜੋੜਨ 'ਤੇ ਡੂੰਘਾ ਤਾਲਮੇਲ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ: ਮੂਲਾਂਕ 1 ",
    rootsP2Mulank2Label: " ਨਾਲ, ਮੂਲਾਂਕ 2 ",
    rootsP2Mulank4Label: " ਨਾਲ ਅਤੇ ਮੂਲਾਂਕ 4 ",
    rootsP2End: " ਨਾਲ ਜੁੜਦਾ ਹੈ।",
    togetherP1Part1: "ਇਨ੍ਹਾਂ ਤਿੰਨਾਂ ਮੁੱਖ ਅੰਕਾਂ ਨੂੰ ਜਲਵਾਯੂ ਅਤੇ ਮੌਸਮ ਵਾਂਗ ਸਮਝੋ। ਤੁਹਾਡਾ ",
    togetherP1Part2: " ਤੁਹਾਡਾ ਸਥਾਈ ਸੁਭਾਅ ਹੈ ਜੋ ਸਾਰੀ ਉਮਰ ਨਹੀਂ ਬਦਲਦਾ। ਤੁਹਾਡਾ ",
    togetherP1Part3: " ਜਨਵਰੀ ਤੋਂ ਦਸੰਬਰ ਤੱਕ ਚੱਲਣ ਵਾਲੇ ਸਾਲ ਦਾ ਮੁੱਖ ਰੁਝਾਨ ਦੱਸਦਾ ਹੈ।",
    togetherP2Part1: "ਤੁਹਾਡਾ ",
    togetherP2Part2:
      " ਉਸ ਸਾਲਾਨਾ ਰਫ਼ਤਾਰ ਨੂੰ 30 ਦਿਨਾਂ ਦੇ ਸਮੇਂ ਵਿੱਚ ਸਮਝਾਉਂਦਾ ਹੈ ਤਾਂ ਜੋ ਤੁਸੀਂ ਸਹੀ ਫੈਸਲੇ ਲੈ ਸਕੋ।",
    mistakes: [
      {
        title: "ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਵਿੱਚ ਉਲਝਣ:",
        body: "ਮੂਲਾਂਕ ਵਿੱਚ ਸਿਰਫ਼ ਜਨਮ ਦਿਨ (1–31) ਲਿਆ ਜਾਂਦਾ ਹੈ, ਜਦਕਿ ਭਾਗਾਂਕ ਵਿੱਚ ਦਿਨ, ਮਹੀਨਾ ਅਤੇ ਸਾਲ ਤਿੰਨੋਂ ਜੁੜਦੇ ਹਨ।",
      },
      {
        title: "ਦੋ ਅੰਕਾਂ 'ਤੇ ਹੀ ਰੁਕ ਜਾਣਾ:",
        body: "ਜਿਵੇਂ 29 ਤਰੀਕ ਲਈ 2 + 9 = 11 ਬਣਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਮੂਲਾਂਕ ਲਈ ਅੱਗੇ 1 + 1 = 2 ਤੱਕ ਘਟਾਉਣਾ ਜ਼ਰੂਰੀ ਹੈ।",
      },
      {
        title: "ਪਰਸਨਲ ਮੰਥ ਵਿੱਚ ਗਲਤ ਸਾਲ ਜੋੜਨਾ:",
        body: "ਮਹੀਨੇ ਦਾ ਅੰਕ (1–12) ਜੋੜਨ ਤੋਂ ਪਹਿਲਾਂ ਹਮੇਸ਼ਾ ਸਹੀ ਨਿਸ਼ਾਨਾ ਸਾਲ ਦਾ ਪਰਸਨਲ ਈਅਰ ਕੱਢੋ।",
      },
    ],
  },
  or: {
    rootsP1:
      "ପାରମ୍ପରିକ ଭାରତୀୟ ଅଙ୍କଶାସ୍ତ୍ରରେ ୧ ରୁ ୯ ପର୍ଯ୍ୟନ୍ତ ପ୍ରତି ଅଙ୍କ ନବଗ୍ରହର ଏକ ଶକ୍ତି ସହ ଜଡ଼ିତ: ସୂର୍ଯ୍ୟ (୧), ଚନ୍ଦ୍ର (୨), ବୃହସ୍ପତି (୩), ରାହୁ (୪), ବୁଧ (୫), ଶୁକ୍ର (୬), କେତୁ (୭), ଶନି (୮) ଏବଂ ମଙ୍ଗଳ (୯)। ଭାରତୀୟ ପରମ୍ପରା ମୂଳାଙ୍କ (କେବଳ ଜନ୍ମ ଦିନ) ରୁ ଆରମ୍ଭ ହୁଏ କାରଣ ଏହା ଆପଣଙ୍କ ସହଜାତ ସ୍ୱଭାବ ଦର୍ଶାଏ।",
    rootsP2Part1:
      "ବୈଦିକ ମୂଳ ସଂଖ୍ୟାକୁ ମେଜର ଆର୍କାନା ଟ୍ୟାରୋ ପ୍ରତୀକ ସହ ଯୋଡ଼ିଲେ ଅଦ୍ଭୁତ ସାମଞ୍ଜସ୍ୟ ଦେଖାଯାଏ: ମୂଳାଙ୍କ ୧ ",
    rootsP2Mulank2Label: " ସହ, ମୂଳାଙ୍କ ୨ ",
    rootsP2Mulank4Label: " ସହ ଏବଂ ମୂଳାଙ୍କ ୪ ",
    rootsP2End: " ସହ ଜଡ଼ିତ।",
    togetherP1Part1: "ଏହି ତିନୋଟି ମୁଖ୍ୟ ସଂଖ୍ୟାକୁ ଜଳବାୟୁ ଓ ଋତୁ ପରି ଭାବନ୍ତୁ। ଆପଣଙ୍କ ",
    togetherP1Part2: " ହେଉଛି ଆପଣଙ୍କ ସ୍ଥାୟୀ ମାନସିକ ସ୍ୱଭାବ ଯାହା ଜୀବନସାରା ବଦଳେ ନାହିଁ। ଆପଣଙ୍କ ",
    togetherP1Part3: " ଜାନୁଆରୀରୁ ଡିସେମ୍ବର ପର୍ଯ୍ୟନ୍ତ ବାର୍ଷିକ ଧାରା ଦର୍ଶାଏ।",
    togetherP2Part1: "ଆପଣଙ୍କ ",
    togetherP2Part2:
      " ସେହି ବାର୍ଷିକ ଧାରାକୁ ୩୦ ଦିନର ଅବଧିରେ ସଙ୍କୁଚିତ କରି ସଠିକ୍ ସମୟ ବାଛିବାରେ ସାହାଯ୍ୟ କରେ।",
    mistakes: [
      {
        title: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ମଧ୍ୟରେ ଦ୍ୱନ୍ଦ୍ୱ:",
        body: "ମୂଳାଙ୍କ କେବଳ ଜନ୍ମ ଦିନ (୧–୩୧) ବ୍ୟବହାର କରେ, ଯେତେବେଳେ ଭାଗ୍ୟାଙ୍କ ଦିନ, ମାସ ଓ ବର୍ଷର ସମ୍ପୂର୍ଣ୍ଣ ଯୋଗଫଳ ନେଇଥାଏ।",
      },
      {
        title: "ଦୁଇ ଅଙ୍କରେ ଅଟକିଯିବା:",
        body: "ଯେପରି ୨୯ ତାରିଖରେ ୨ + ୯ = ୧୧ ହୁଏ, ଏକକ ଅଙ୍କ ମୂଳାଙ୍କ ପାଇଁ ପୁଣି ୧ + ୧ = ୨ କରିବାକୁ ପଡ଼ିବ।",
      },
      {
        title: "ପର୍ସନାଲ ମନ୍ଥରେ ଭୁଲ୍ ବର୍ଷ ଯୋଡ଼ିବା:",
        body: "ମାସ ସଂଖ୍ୟା (୧–୧୨) ଯୋଡ଼ିବା ପୂର୍ବରୁ ସର୍ବଦା ନିର୍ଦ୍ଦିଷ୍ଟ ଲକ୍ଷ୍ୟ ବର୍ଷର ପର୍ସନାଲ ଇୟର ଗଣନା କରନ୍ତୁ।",
      },
    ],
  },
  as: {
    rootsP1:
      "পৰম্পৰাগত ভাৰতীয় সংখ্যাশাস্ত্ৰত ১ ৰ পৰা ৯ লৈ প্ৰতিটো অংক নৱগ্ৰহৰ এটা শক্তিৰ সৈতে জড়িত: সূৰ্য (১), চন্দ্ৰ (২), বৃহস্পতি (৩), ৰাহু (৪), বুধ (৫), শুক্ৰ (৬), কেতু (৭), শনি (৮) আৰু মংগল (৯)। ভাৰতীয় ধাৰাই মূলাংক (কেৱল জন্ম দিন) ৰে আৰম্ভ কৰে কাৰণ ই আপোনাৰ সহজাত স্বভাৱ দেখুৱায়।",
    rootsP2Part1:
      "বৈদিক মূল সংখ্যাক মেজৰ আৰ্কানা টেৰো প্ৰতীকৰ সৈতে মিলালে আচৰিত সংগতি দেখা যায়: মূলাংক ১ ",
    rootsP2Mulank2Label: " ৰ সৈতে, মূলাংক ২ ",
    rootsP2Mulank4Label: " ৰ সৈতে আৰু মূলাংক ৪ ",
    rootsP2End: " ৰ সৈতে জড়িত।",
    togetherP1Part1: "আপোনাৰ তিনিটা মূল সংখ্যাক জলবায়ু আৰু বতৰৰ দৰে বুজক। আপোনাৰ ",
    togetherP1Part2: " হৈছে গোটেই জীৱন একে থকা আপোনাৰ স্থায়ী মানসিক স্বভাৱ। আপোনাৰ ",
    togetherP1Part3: " জানুৱাৰীৰ পৰা ডিচেম্বৰলৈ চলি থকা বাৰ্ষিক ধাৰা প্ৰকাশ কৰে।",
    togetherP2Part1: "আপোনাৰ ",
    togetherP2Part2:
      " সেই বাৰ্ষিক শক্তিক ৩০ দিনৰ সময়সীমালৈ আনে যাতে আপুনি সঠিক সময়ত পদক্ষেপ ল'ব পাৰে।",
    mistakes: [
      {
        title: "মূলাংক আৰু ভাগ্যাংক মিহলাই পেলোৱা:",
        body: "মূলাংকে কেৱল জন্ম দিন (১–৩১) ব্যৱহাৰ কৰে, আনহাতে ভাগ্যাংকে দিন, মাহ আৰু বছৰৰ সম্পূৰ্ণ যোগফল লয়।",
      },
      {
        title: "দুটা অংকত ৰৈ যোৱা:",
        body: "উদাহৰণস্বৰূপে ২৯ তাৰিখে ২ + ৯ = ১১ হয়; একক অংকৰ মূলাংক পাবলৈ ইয়াক ১ + ১ = ২ লৈ হ্ৰাস কৰিব লাগিব।",
      },
      {
        title: "ব্যক্তিগত মাহত ভুল বছৰ লোৱা:",
        body: "মাহৰ সংখ্যা (১–১২) যোগ কৰাৰ আগতে সদায় সঠিক লক্ষ্য বৰ্ষৰ ব্যক্তিগত বৰ্ষ গণনা কৰক।",
      },
    ],
  },
};

export const GUIDE_VS_PROSE: Record<LocaleCode, GuideVsProse> = {
  en: {
    traditionP1:
      "Indian numerology, rooted in Vedic and later Pythagorean-influenced systems popularised across South Asia, treats a birth date as a compact code containing two distinct layers of information: who you naturally are, and where your life is headed. Rather than collapsing a birth date into a single number the way some Western systems do, Indian numerology deliberately separates these into Mulank and Bhagyank, and reads them as a pair, not a substitute for one another.",
    traditionP2:
      "Both numbers use the same underlying technique—digit reduction—repeatedly adding digits until a single number from 1 to 9 remains, matching the nine Navagraha planets. (Keeping Master Numbers 11, 22, or 33 unreduced comes primarily from Western/Pythagorean numerology.) Where Mulank and Bhagyank differ is which digits of your birth date go into that calculation.",
    mulankIntro:
      "Mulank, sometimes spelled Moolank, uses only your day of birth: nothing else. If you were born on a single-digit day (1 through 9), that's already your Mulank. If you were born on a double-digit day (10 through 31), you reduce it to one digit.",
    bhagyankIntro:
      "Bhagyank draws from your entire date of birth (day, month, and year together) and is reduced the same way, digit by digit, until one number remains. Because it incorporates the full date, it's understood to describe something bigger than personality: the arc your life tends to follow, the lessons that recur across decades, and the broad direction your major decisions tend to push you toward.",
    togetherIntro:
      "A complete Indian numerology profile always considers Mulank and Bhagyank as a pair, not a choice between them. Think of Mulank as your default operating mode and Bhagyank as the terrain you're operating in: the two combine to explain both how you tend to act and what you tend to end up doing with your life.",
    togetherBullets: [
      "When Mulank and Bhagyank match, personality and destiny reinforce each other: what you naturally are is also where life is steering you, often producing an unusually clear sense of purpose.",
      "When they differ, there's often a gap to bridge: your instincts (Mulank) may pull one way while your larger path (Bhagyank) asks something else of you, which many readers interpret as the central growth challenge of that person's life.",
      "Some traditions also weigh a third figure, the Namank (name number), derived from the numerological value of your name, to see how it supports or conflicts with Mulank and Bhagyank.",
    ],
    faqs: [
      {
        question: "What is Mulank and Bhagyank?",
        answer:
          "Mulank (Root or Birth Number) comes from the calendar day you were born (1–31) and describes your core personality and natural instincts. Bhagyank (Destiny Number) comes from your full date of birth (DD + MM + YYYY) and reflects your broader life path, career arc, and long-term direction.",
      },
      {
        question: "How to calculate Mulank and Bhagyank from your date of birth?",
        answer:
          "To calculate Mulank, add only the digits of your birth day until one digit (1–9) remains—for example, born on the 28th: 2 + 8 = 10, then 1 + 0 = 1. To calculate Bhagyank, add every digit of your full date of birth—for example, 28/11/1994: 2+8+1+1+1+9+9+4 = 35, then 3+5 = 8.",
      },
      {
        question: "What is the difference between Mulank and Bhagyank?",
        answer:
          "Mulank (also called Moolank) is calculated only from your day of birth and describes your core personality and instinctive nature. Bhagyank is calculated from your full date of birth and describes your life path, destiny, and the larger arc your life tends to follow.",
      },
      {
        question: "Which number matters more, Mulank or Bhagyank?",
        answer:
          "Neither outranks the other: they describe different layers. Mulank is closer to how you naturally behave day to day, while Bhagyank shapes the long-term direction and major turning points of your life. A full reading considers both together.",
      },
      {
        question: "Can Mulank and Bhagyank be the same number?",
        answer:
          "Yes. If your birth day itself already reduces cleanly and lines up with your full birth date's reduced total, the two numbers can match. When they do, most Indian numerologists read it as a sign of unusual internal alignment between your personality and your life direction.",
      },
      {
        question: "Is this the same as Western numerology's Life Path number?",
        answer:
          "Bhagyank is calculated the same way as the Western Life Path number: reducing the full birth date to a single digit. Mulank has no exact Western equivalent; it's closer to, but not identical to, a birth-day or personality number used in some Western systems.",
      },
      {
        question: "Do master numbers 11 and 22 apply to Bhagyank?",
        answer:
          "Classical Vedic Ank Shastra reduces every birth-date total down to a single digit from 1 to 9 because each number maps directly to one of the nine Navagraha planets. Keeping Master Numbers 11, 22, or 33 unreduced comes primarily from Western/Pythagorean numerology, though some modern Indian numerologists note them as secondary layers alongside the reduced 1–9 digit.",
      },
    ],
  },
  hi: {
    traditionP1:
      "भारतीय अंक ज्योतिष जन्मतिथि को दो अलग-अलग परतों में देखता है: आप स्वभाव से कैसे हैं, और आपका जीवन किस दिशा में आगे बढ़ता है। पूरी जन्मतिथि को केवल एक अंक में समेटने के बजाय भारतीय परंपरा इसे मूलांक और भाग्यांक के रूप में अलग-अलग पढ़ती है और दोनों के तालमेल का विश्लेषण करती है।",
    traditionP2:
      "दोनों अंक एक ही गणितीय नियम (अंक संक्षेपण) से निकलते हैं—जहाँ अंकों को तब तक जोड़ा जाता है जब तक 1 से 9 के बीच एकल अंक न मिले (कभी-कभी 11 और 22 को मास्टर नंबर के रूप में रखा जाता है)। अंतर केवल इस बात में है कि जन्मतिथि के कौन से अंक जोड़े जाते हैं।",
    mulankIntro:
      "मूलांक केवल आपके जन्म की तारीख (Calendar Day) से निकाला जाता है। यदि आपका जन्म 1 से 9 तारीख के बीच हुआ है तो वही आपका मूलांक है। यदि जन्म 10 से 31 तारीख के बीच हुआ है तो दोनों अंकों को जोड़कर एकल अंक बनाया जाता है।",
    bhagyankIntro:
      "भाग्यांक आपकी पूरी जन्मतिथि (दिन + महीना + वर्ष) के सभी अंकों को जोड़कर निकाला जाता है। क्योंकि इसमें पूरा जन्म विवरण शामिल होता है, यह आपके जीवन पथ, बड़े अवसरों, कर्म-चक्र और दीर्घकालिक दिशा को दर्शाता है।",
    togetherIntro:
      "पूर्ण अंक ज्योतिष विश्लेषण में मूलांक और भाग्यांक दोनों को एक साथ देखा जाता है। मूलांक आपकी स्वाभाविक कार्यशैली है और भाग्यांक वह परिस्थितियाँ व मार्ग है जहाँ जीवन आपको ले जाता है।",
    togetherBullets: [
      "जब मूलांक और भाग्यांक एक समान होते हैं, तो व्यक्ति के स्वभाव और भाग्य की दिशा में गहरा तालमेल होता है और उद्देश्य स्पष्ट रहता है।",
      "जब दोनों अलग होते हैं, तो मन की सहज इच्छा (मूलांक) और जीवन की बड़ी जिम्मेदारी (भाग्यांक) के बीच संतुलन साधना मुख्य सीख बनती है।",
      "कई विद्वान इनके साथ नामांक (नाम के अक्षरों का अंक) भी जांचते हैं ताकि देखा जा सके कि नाम की ऊर्जा मूलांक और भाग्यांक का सहयोग कर रही है या नहीं।",
    ],
    faqs: [
      {
        question: "मूलांक और भाग्यांक में मुख्य अंतर क्या है?",
        answer:
          "मूलांक केवल जन्म दिन से निकलता है और आपके मूल स्वभाव व आदतों को दिखाता है। भाग्यांक पूरी जन्मतिथि के योग से बनता है और जीवन के बड़े लक्ष्य व भाग्य दिशा को दर्शाता है।",
      },
      {
        question: "मूलांक और भाग्यांक में से कौन अधिक महत्वपूर्ण है?",
        answer:
          "दोनों समान रूप से महत्वपूर्ण हैं क्योंकि वे जीवन के दो अलग स्तर दिखाते हैं। मूलांक दैनिक व्यवहार और निर्णय क्षमता बताता है, जबकि भाग्यांक दीर्घकालिक जीवन पथ और बड़े मोड़ों को प्रभावित करता है।",
      },
      {
        question: "क्या मूलांक और भाग्यांक एक ही संख्या हो सकते हैं?",
        answer:
          "हाँ, कई लोगों के मूलांक और भाग्यांक समान होते हैं। ऐसे में व्यक्ति का आंतरिक स्वभाव और बाहरी जीवन दिशा एक ही लक्ष्य की ओर काम करते हैं।",
      },
      {
        question: "क्या भाग्यांक पाश्चात्य लाइफ पाथ नंबर जैसा ही है?",
        answer:
          "जी हाँ, भाग्यांक की गणना ठीक पाश्चात्य लाइफ पाथ नंबर जैसी ही होती है। हालांकि मूलांक की अवधारणा भारतीय अंक शास्त्र की अपनी विशेष पहचान है।",
      },
      {
        question: "क्या मास्टर नंबर 11 और 22 भाग्यांक पर लागू होते हैं?",
        answer:
          "कई आधुनिक वैदिक अंक शास्त्री भाग्यांक के कुल योग में 11 या 22 आने पर उसे विशेष मास्टर नंबर मानकर देखते हैं, साथ ही उसके मूल अंक 2 और 4 की ऊर्जा का भी विचार करते हैं।",
      },
    ],
  },
  hinglish: {
    traditionP1:
      "Indian numerology aapki birth date ko do alag layers mein padhti hai: aap andar se kaise hain (Mulank) aur aapki life ki badi disha kya hai (Bhagyank). Dono numbers ek dusre ki jagah nahi lete, balki saath milkar poora chart banate hain.",
    traditionP2:
      "Dono mein digit reduction ka rule same hai — numbers ko tab tak joda jata hai jab tak 1–9 single digit na aa jaye. Farq sirf ismein hai ki kis digit ko calculation mein liya jaata hai.",
    mulankIntro:
      "Mulank mein sirf aapki birth date ka day (1–31) liya jaata hai, mahina ya saal nahi. Agar janm 1 se 9 ke beech hai toh wahi Mulank hai; 10 se 31 ke liye dono digits ko add karke single digit nikaalte hain.",
    bhagyankIntro:
      "Bhagyank aapki poori birth date (Day + Month + Year) ko add karke nikaala jaata hai. Yeh sirf rozana ki aadat nahi balki aapke life path, career arc aur long-term destiny ko dikhata hai.",
    togetherIntro:
      "Ek complete numerology reading mein Mulank aur Bhagyank dono saath dekhe jaate hain. Mulank aapki working style hai aur Bhagyank aapki life ki journey aur opportunities ka maidan hai.",
    togetherBullets: [
      "Jab Mulank aur Bhagyank same hote hain, tab nature aur destiny ek hi disha mein push karte hain jisse clarity strong hoti hai.",
      "Jab dono alag hote hain, toh aapki instinct (Mulank) aur life demand (Bhagyank) ke beech balance banana aapki main learning hoti hai.",
      "Kai traditions mein teesra number Namank (Name Number) bhi check kiya jaata hai ki naam dono ke saath kitna supportive hai.",
    ],
    faqs: [
      {
        question: "Mulank or Bhagyank kya hota hai?",
        answer:
          "Mulank (Root Number) sirf aapki birth date ke day (1–31) se nikalta hai aur aapki natural personality aur aadat batata hai. Bhagyank (Destiny Number) poori birth date (Day + Month + Year) se banta hai aur life path, career aur kismat ki lambi disha dikhata hai.",
      },
      {
        question: "Birth date se Mulank aur Bhagyank kaise nikalein?",
        answer:
          "Mulank ke liye sirf janm din ke digits jodein (jaise 28 tareekh: 2+8 = 10, phir 1+0 = 1). Bhagyank ke liye poori birth date ke sabhi digits jodein (jaise 28/11/1994: 2+8+1+1+1+9+9+4 = 35, phir 3+5 = 8).",
      },
      {
        question: "Mulank aur Bhagyank mein kya antar hai?",
        answer:
          "Mulank sirf birth day se nikalta hai aur natural personality batata hai. Bhagyank poori birth date ke total se banta hai aur life path wa destiny dikhata hai.",
      },
      {
        question: "Mulank aur Bhagyank mein kaunsa zyada zaroori hai?",
        answer:
          "Dono apni jagah barabar important hain. Mulank daily behavior aur decision style dikhata hai, jabki Bhagyank long-term career, major turning points aur life direction tay karta hai.",
      },
      {
        question: "Kya Mulank aur Bhagyank ek hi number ho sakte hain?",
        answer:
          "Haan, kai baar birth day aur poori birth date ka total same digit par reduce hota hai. Ise personality aur destiny ke beech strong alignment maana jaata hai.",
      },
      {
        question: "Kya Bhagyank aur Western Life Path Number ek hi hain?",
        answer:
          "Bhagyank ki calculation bilkul Western Life Path Number jaisi hoti hai. Mulank Indian tradition ka unique driver number hai.",
      },
      {
        question: "Kya Master Numbers 11 aur 22 Bhagyank par laagu hote hain?",
        answer:
          "Classical Vedic Ank Shastra mein sabhi numbers ko 1–9 Navagraha digits mein reduce kiya jaata hai. Master Numbers 11, 22 aur 33 rakhne ka rule mainly Western/Pythagorean numerology se aata hai, jise kuch modern Indian numerologists alag se dekhte hain.",
      },
    ],
  },
  bn: {
    traditionP1:
      "ভারতীয় সংখ্যাতত্ত্ব জন্মতারিখকে দুটি স্তরে বিশ্লেষণ করে: আপনার সহজাত স্বভাব (মূলাঙ্ক) এবং জীবনের দীর্ঘমেয়াদী লক্ষ্য (ভাগ্যাঙ্ক)। উভয় সংখ্যা একে অপরের পরিপূরক হিসেবে কাজ করে।",
    traditionP2:
      "উভয় সংখ্যাই অঙ্ক সংক্ষিপ্তকরণ নিয়মে বের করা হয় — অর্থাৎ ১ থেকে ৯ না আসা পর্যন্ত অঙ্কগুলো যোগ করা হয়। পার্থক্য শুধু জন্মতারিখের কোন অংশটি গণনায় নেওয়া হচ্ছে।",
    mulankIntro:
      "মূলাঙ্ক কেবল আপনার জন্মদিনের তারিখ (১–৩১) থেকে নির্ধারিত হয়। ১ থেকে ৯ তারিখে জন্ম হলে সেটিই মূলাঙ্ক, আর ১০ থেকে ৩১ হলে দুটি অঙ্ক যোগ করে একক অঙ্ক বের করা হয়।",
    bhagyankIntro:
      "ভাগ্যাঙ্ক সম্পূর্ণ জন্মতারিখ (দিন + মাস + বছর) যোগ করে নির্ণয় করা হয়। এটি ব্যক্তিত্বের পাশাপাশি আপনার জীবনের বড় অধ্যায়, ভাগ্যের গতিপথ ও দীর্ঘমেয়াদী দিকনির্দেশনা প্রকাশ করে।",
    togetherIntro:
      "পূর্ণাঙ্গ সংখ্যাতত্ত্ব বিচারে মূলাঙ্ক ও ভাগ্যাঙ্ক একসাথে পড়া হয়। মূলাঙ্ক হলো আপনার স্বাভাবিক কর্মপদ্ধতি আর ভাগ্যাঙ্ক হলো জীবনের সামগ্রিক পথ।",
    togetherBullets: [
      "মূলাঙ্ক ও ভাগ্যাঙ্ক এক হলে স্বভাব ও ভাগ্য একই দিকে কাজ করে, ফলে জীবনে স্পষ্ট লক্ষ্য তৈরি হয়।",
      "ভিন্ন হলে সহজাত প্রবৃত্তি (মূলাঙ্ক) এবং জীবনের বড় চাহিদার (ভাগ্যাঙ্ক) মধ্যে ভারসাম্য গড়ে তোলাই মূল শিক্ষা হয়ে ওঠে।",
      "অনেক ক্ষেত্রে নামাঙ্ক (নামের সংখ্যাতাত্ত্বিক মান) বিচার করে দেখা হয় নামটি কীভাবে মূলাঙ্ক ও ভাগ্যাঙ্ককে সমর্থন করছে।",
    ],
    faqs: [
      {
        question: "মূলাঙ্ক ও ভাগ্যাঙ্কের মধ্যে পার্থক্য কী?",
        answer:
          "মূলাঙ্ক কেবল জন্মদিন থেকে বের হয় এবং আপনার সহজাত স্বভাব দেখায়। ভাগ্যাঙ্ক সম্পূর্ণ জন্মতারিখ যোগ করে পাওয়া যায় এবং জীবনের লক্ষ্য ও ভাগ্যপথ নির্দেশ করে।",
      },
      {
        question: "কোন সংখ্যাটি বেশি গুরুত্বপূর্ণ—মূলাঙ্ক না ভাগ্যাঙ্ক?",
        answer:
          "দুটোর গুরুত্বই সমান। মূলাঙ্ক দৈনন্দিন আচরণ নিয়ন্ত্রণ করে এবং ভাগ্যাঙ্ক দীর্ঘমেয়াদী জীবনপথ ও বড় পরিবর্তনগুলোকে প্রভাবিত করে।",
      },
      {
        question: "মূলাঙ্ক ও ভাগ্যাঙ্ক কি একই সংখ্যা হতে পারে?",
        answer:
          "হ্যাঁ। জন্মদিনের সংক্ষিপ্ত অঙ্ক ও পূর্ণ জন্মতারিখের যোগফল এক হলে দুটি সংখ্যা মিলে যায়, যা স্বভাব ও ভাগ্যের চমৎকার সামঞ্জস্য বোঝায়।",
      },
      {
        question: "ভাগ্যাঙ্ক কি পাশ্চাত্য লাইফ পাথ নম্বরের মতোই?",
        answer:
          "হ্যাঁ, ভাগ্যাঙ্ক ও লাইফ পাথ নম্বরের গণনা পদ্ধতি একই—পূর্ণ জন্মতারিখের অঙ্কগুলোকে যোগ করে সংক্ষিপ্ত করা।",
      },
      {
        question: "মাস্টার নম্বর ১১ ও ২২ কি ভাগ্যাঙ্কে প্রযোজ্য?",
        answer:
          "অনেক ভারতীয় সংখ্যাতাত্ত্বিক প্রথায় পূর্ণ জন্মতারিখের যোগফল ১১ বা ২২ হলে সেটিকে বিশেষ মাস্টার নম্বর হিসেবে বিবেচনা করা হয়।",
      },
    ],
  },
  te: {
    traditionP1:
      "భారతీయ సంఖ్యాశాస్త్రం మీ జన్మదినాన్ని రెండు కోణాల్లో చూస్తుంది: మీరు సహజంగా ఎలాంటి వారు (మూలాంకం) మరియు మీ జీవితం ఏ దిశగా వెళుతుంది (భాగ్యాంకం). ఈ రెండింటినీ కలిపి విశ్లేషిస్తారు.",
    traditionP2:
      "రెండు సంఖ్యలనూ అంకెల కుదింపు పద్ధతి ద్వారానే (1 నుండి 9 వచ్చే వరకు కలపడం) లెక్కిస్తారు. పుట్టిన తేదీలోని ఏ అంకెలను తీసుకుంటామన్నదే ప్రధాన తేడా.",
    mulankIntro:
      "మూలాంకం కేవలం మీరు పుట్టిన రోజు సంఖ్యను (1–31) మాత్రమే ఉపయోగిస్తుంది. 1 నుండి 9 మధ్య పుడితే అదే మూలాంకం; 10 నుండి 31 అయితే ఆ రెండు అంకెలను కలిపి ఏక అంకెగా మారుస్తారు.",
    bhagyankIntro:
      "భాగ్యాంకం మీ పూర్తి జన్మదినం (రోజు + నెల + సంవత్సరం) మొత్తాన్ని కలిపి లెక్కిస్తారు. ఇది మీ దీర్ఘకాలిక జీవిత మార్గం, విధి మరియు ప్రధాన మలుపులను వివరిస్తుంది.",
    togetherIntro:
      "సంపూర్ణ సంఖ్యాశాస్త్రంలో మూలాంకం మరియు భాగ్యాంకం రెండింటినీ కలిపి చదువుతారు. మూలాంకం మీ సహజ శైలి అయితే, భాగ్యాంకం మీ జీవిత ప్రయాణ మార్గాన్ని చూపుతుంది.",
    togetherBullets: [
      "మూలాంకం మరియు భాగ్యాంకం ఒకేలా ఉంటే, మీ స్వభావం మరియు విధి ఒకే దిశలో కలిసి పనిచేస్తాయి.",
      "రెండూ వేర్వేరుగా ఉన్నప్పుడు, మీ సహజ ఆలోచనలకు మరియు జీవిత గమ్యానికి మధ్య సమన్వయం సాధించడం ప్రధాన పాఠమవుతుంది.",
      "చాలా సంప్రదాయాల్లో మీ పేరు నుండి వచ్చే నామాంకం కూడా ఈ రెండు సంఖ్యలకు ఎంత అనుకూలంగా ఉందో పరిశీలిస్తారు.",
    ],
    faqs: [
      {
        question: "మూలాంకం మరియు భాగ్యాంకం మధ్య తేడా ఏమిటి?",
        answer:
          "మూలాంకం పుట్టిన రోజు నుండి మాత్రమే వస్తుంది మరియు సహజ స్వభావాన్ని చూపుతుంది. భాగ్యాంకం పూర్తి జన్మదినం నుండి లెక్కించబడుతుంది మరియు జీవిత మార్గాన్ని వివరిస్తుంది.",
      },
      {
        question: "మూలాంకం లేదా భాగ్యాంకం — ఏది ఎక్కువ ముఖ్యం?",
        answer:
          "రెండూ ముఖ్యమైనవే. మూలాంకం రోజువారీ ప్రవర్తనను ప్రభావితం చేస్తే, భాగ్యాంకం దీర్ఘకాలిక దిశను నిర్దేశిస్తుంది.",
      },
      {
        question: "మూలాంకం మరియు భాగ్యాంకం ఒకే సంఖ్య కావచ్చా?",
        answer:
          "అవును. పుట్టిన రోజు సంఖ్య మరియు పూర్తి తేదీ మొత్తం ఒకే అంకెకు వస్తే రెండూ సమానమవుతాయి. ఇది స్వభావం మరియు లక్ష్యాల మధ్య గొప్ప ఏకత్వాన్ని సూచిస్తుంది.",
      },
      {
        question: "ఇది పాశ్చాత్య లైఫ్ పాత్ నంబర్ లాంటిదేనా?",
        answer:
          "భాగ్యాంకం పాశ్చాత్య లైఫ్ పాత్ నంబర్‌తో సమానంగా పూర్తి తేదీ నుండి లెక్కిస్తారు. మూలాంకం భారతీయ సంప్రదాయానికి ప్రత్యేకమైనది.",
      },
      {
        question: "మాస్టర్ నంబర్లు 11 మరియు 22 భాగ్యాంకానికి వర్తిస్తాయా?",
        answer:
          "అనేక భారతీయ సంప్రదాయాలలో భాగ్యాంకం 11 లేదా 22 వచ్చినప్పుడు వాటిని ప్రత్యేక మాస్టర్ నంబర్లుగా పరిగణిస్తారు.",
      },
    ],
  },
  mr: {
    traditionP1:
      "भारतीय अंकशास्त्र जन्मदिनांकाचे दोन स्तरांवर वाचन करते: तुमचा मूळ स्वभाव (मूलांक) आणि आयुष्याची दीर्घकालीन दिशा (भाग्यांक). या दोन्हींचा एकत्रित अभ्यास केला जातो.",
    traditionP2:
      "दोन्ही अंक एकाच अंक संक्षेप नियमाने (१ ते ९ मिळेपर्यंत बेरीज करणे) काढले जातात; फक्त जन्मदिनांकातील कोणते अंक घेतले जातात यात फरक आहे.",
    mulankIntro:
      "मूलांकासाठी फक्त जन्म दिवस (१–३१) वापरला जातो. १ ते ९ तारखेस जन्म झाला असल्यास तोच मूलांक असतो आणि १० ते ३१ साठी दोन अंकांची बेरीज करून एक अंकी मूलांक काढला जातो.",
    bhagyankIntro:
      "भाग्यांक संपूर्ण जन्मदिनांकाची (दिवस + महिना + वर्ष) बेरीज करून काढला जातो. तो तुमच्या आयुष्यातील मोठे टप्पे, कर्मप्रवाह आणि दीर्घकालीन ध्येय दर्शवतो.",
    togetherIntro:
      "संपूर्ण अंकशास्त्र कुंडलीत मूलांक आणि भाग्यांक जोडीने पाहिले जातात. मूलांक तुमची कार्यपद्धती दाखवतो तर भाग्यांक आयुष्याचा मुख्य मार्ग दाखवतो.",
    togetherBullets: [
      "जेव्हा मूलांक आणि भाग्यांक समान असतात, तेव्हा स्वभाव आणि नशीब एकाच दिशेने काम करतात.",
      "ते वेगळे असल्यास तुमची सहज प्रवृत्ती (मूलांक) आणि जीवनाची मागणी (भाग्यांक) यांत सुवर्णमध्य साधणे महत्त्वाचे ठरते.",
      "अनेक पद्धतींमध्ये नामांक (नावाचा अंक) या दोन्ही अंकांना कशी साथ देतो हेही तपासले जाते.",
    ],
    faqs: [
      {
        question: "मूलांक आणि भाग्यांक यात काय फरक आहे?",
        answer:
          "मूलांक फक्त जन्म दिवसावरून काढला जातो आणि तो उपजत स्वभाव सांगतो. भाग्यांक संपूर्ण जन्मदिनांकावरून निघतो आणि जीवनमार्ग व नशीब दर्शवतो.",
      },
      {
        question: "मूलांक आणि भाग्यांक यांपैकी कोणता अंक अधिक महत्त्वाचा आहे?",
        answer:
          "दोन्ही अंक तितकेच महत्त्वाचे आहेत. मूलांक दैनंदिन वागणूक दाखवतो, तर भाग्यांक आयुष्याची दीर्घकालीन दिशा ठरवतो.",
      },
      {
        question: "मूलांक आणि भाग्यांक एकच अंक असू शकतात का?",
        answer:
          "होय, अनेक जणांचा मूलांक आणि भाग्यांक सारखाच येतो. अशावेळी व्यक्तिमत्त्व आणि जीवनध्येय यांच्यात उत्तम सुसंगती दिसून येते.",
      },
      {
        question: "भाग्यांक हा पाश्चात्य लाइफ पाथ नंबरसारखाच असतो का?",
        answer:
          "होय, भाग्यांकाची गणना लाइफ पाथ नंबरप्रमाणेच संपूर्ण जन्मदिनांकाची बेरीज करून केली जाते.",
      },
      {
        question: "मास्टर नंबर ११ आणि २२ भाग्यांकाला लागू होतात का?",
        answer:
          "अनेक आधुनिक भारतीय अंकशास्त्रज्ञ पूर्ण जन्मदिनांकाची बेरीज ११ किंवा २२ आल्यास तिला विशेष मास्टर नंबर मानतात.",
      },
    ],
  },
  ta: {
    traditionP1:
      "இந்திய எண் கணிதம் பிறந்த தேதியை இரண்டு அடுக்குகளாகப் படிக்கிறது: உங்கள் இயல்பான குணம் (மூல எண்) மற்றும் வாழ்க்கையின் பெரிய திசை (விதி எண்). இரண்டும் இணைந்தே முழுமையான பலனைத் தருகின்றன.",
    traditionP2:
      "இரண்டு எண்களும் இலக்கங்களை ஒற்றை எண்ணாகக் கூட்டும் முறையிலேயே கணிக்கப்படுகின்றன; பிறந்த தேதியில் எந்த இலக்கங்களை எடுத்துக்கொள்கிறோம் என்பதிலேயே வேறுபாடு உள்ளது.",
    mulankIntro:
      "மூல எண் உங்கள் பிறந்த நாளை (1–31) மட்டுமே பயன்படுத்தும். 1 முதல் 9 வரை பிறந்திருந்தால் அதுவே மூல எண்; 10 முதல் 31 வரை இருந்தால் இரு இலக்கங்களையும் கூட்டி ஒற்றை எண்ணாக்க வேண்டும்.",
    bhagyankIntro:
      "விதி எண் (பாக்யாங்க்) உங்கள் முழு பிறந்த தேதியையும் (நாள் + மாதம் + ஆண்டு) கூட்டிப் பெறப்படுகிறது. இது உங்கள் வாழ்க்கைப் பாதை, பெரிய திருப்பங்கள் மற்றும் நீண்டகால இலக்கைக் காட்டுகிறது.",
    togetherIntro:
      "முழுமையான எண் கணித ஆய்வில் மூல எண்ணும் விதி எண்ணும் ஒன்றாகவே பார்க்கப்படுகின்றன. மூல எண் உங்கள் இயல்பு என்றால், விதி எண் உங்கள் வாழ்க்கைப் பயணத்தின் பாதை ஆகும்.",
    togetherBullets: [
      "மூல எண்ணும் விதி எண்ணும் ஒன்றாக இருக்கும்போது உங்கள் குணமும் விதியும் ஒரே திசையில் இணக்கமாகச் செயல்படும்.",
      "இரண்டும் மாறுபட்டால், உங்கள் இயல்புக்கும் (மூல எண்) வாழ்க்கையின் தேவைக்கும் (விதி எண்) இடையே சமநிலை ஏற்படுத்துவதே முக்கிய பாடமாகும்.",
      "சில மரபுகளில் பெயர் எண் (நாமாங்க்) இவ்விரு எண்களுடன் எவ்வாறு ஒத்துப்போகிறது என்பதையும் ஆய்வு செய்கிறார்கள்.",
    ],
    faqs: [
      {
        question: "மூல எண்ணுக்கும் விதி எண்ணுக்கும் உள்ள வேறுபாடு என்ன?",
        answer:
          "மூல எண் பிறந்த நாளில் இருந்து மட்டுமே கணிக்கப்பட்டு இயல்பான குணத்தைக் காட்டும். விதி எண் முழு பிறந்த தேதியில் இருந்து கணிக்கப்பட்டு வாழ்க்கைப் பாதையைக் காட்டும்.",
      },
      {
        question: "மூல எண் அல்லது விதி எண் — எது அதிக முக்கியமானது?",
        answer:
          "இரண்டுமே சம முக்கியத்துவம் கொண்டவை. மூல எண் அன்றாட நடத்தையையும், விதி எண் நீண்டகால வாழ்க்கைப் போக்கையும் குறிக்கின்றன.",
      },
      {
        question: "மூல எண்ணும் விதி எண்ணும் ஒரே எண்ணாக இருக்கலாமா?",
        answer:
          "ஆம். பிறந்த நாளும் முழு பிறந்த தேதியின் கூட்டுத்தொகையும் ஒரே எண்ணாக வந்தால் இரண்டும் ஒன்றாகும்; இது குணத்திற்கும் இலக்கிற்கும் இடையிலான வலுவான ஒற்றுமையைக் காட்டுகிறது.",
      },
      {
        question: "இது மேற்கத்திய லைஃப் பாத் எண்ணைப் போன்றதா?",
        answer:
          "விதி எண் மேற்கத்திய லைஃப் பாத் எண் போலவே முழு பிறந்த தேதியைக் கூட்டி கணிக்கப்படுகிறது. மூல எண் இந்திய முறைக்குச் சிறப்பானது.",
      },
      {
        question: "மாஸ்டர் எண்கள் 11 மற்றும் 22 விதி எண்ணிற்குப் பொருந்துமா?",
        answer:
          "பல இந்திய எண் கணித மரபுகளில் முழு பிறந்த தேதியின் கூட்டுத்தொகை 11 அல்லது 22 ஆக வரும்போது அவை சிறப்பு மாஸ்டர் எண்களாகக் கருதப்படுகின்றன.",
      },
    ],
  },
  gu: {
    traditionP1:
      "ભારતીય અંકશાસ્ત્ર જન્મતારીખને બે સ્તરોમાં વાંચે છે: તમારો મૂળ સ્વભાવ (મૂળાંક) અને જીવનની લાંબા ગાળાની દિશા (ભાગ્યાંક). બંને અંકો સાથે મળીને પૂર્ણ ચિત્ર આપે છે.",
    traditionP2:
      "બંને અંકોની ગણતરી અંક સંક્ષેપના એક જ નિયમથી થાય છે (૧ થી ૯ મળે ત્યાં સુધી સરવાળો કરવો). ફક્ત જન્મતારીખના કયા અંકો ઉમેરવામાં આવે છે તેમાં જ તફાવત છે.",
    mulankIntro:
      "મૂળાંક માટે ફક્ત તમારા જન્મ દિવસની તારીખ (૧–૩૧) વપરાય છે. ૧ થી ૯ તારીખ હોય તો તે જ મૂળાંક છે, અને ૧૦ થી ૩૧ હોય તો બંને અંકનો સરવાળો કરીને એક અંક મેળવાય છે.",
    bhagyankIntro:
      "ભાગ્યાંક તમારી સંપૂર્ણ જન્મતારીખ (દિવસ + મહિનો + વર્ષ) નો સરવાળો કરીને નીકળે છે. તે તમારા જીવનનો મોટો માર્ગ, તકો અને લાંબા ગાળાની દિશા દર્શાવે છે.",
    togetherIntro:
      "પૂર્ણ અંકશાસ્ત્ર વિશ્લેષણમાં મૂળાંક અને ભાગ્યાંક બંનેને જોડી તરીકે જોવામાં આવે છે. મૂળાંક તમારી કાર્યશૈલી છે અને ભાગ્યાંક તમારો જીવનમાર્ગ છે.",
    togetherBullets: [
      "જ્યારે મૂળાંક અને ભાગ્યાંક સરખા હોય ત્યારે સ્વભાવ અને નસીબ એક જ દિશામાં સાથે ચાલે છે.",
      "જ્યારે બંને અલગ હોય ત્યારે સહજ સ્વભાવ (મૂળાંક) અને જીવનના મોટા ધ્યેય (ભાગ્યાંક) વચ્ચે સંતુલન સાધવું મુખ્ય શીખ બને છે.",
      "ઘણી પરંપરાઓમાં નામાંક (નામનો અંક) મૂળાંક અને ભાગ્યાંકને કેવો ટેકો આપે છે તે પણ તપાસવામાં આવે છે.",
    ],
    faqs: [
      {
        question: "મૂળાંક અને ભાગ્યાંક વચ્ચે શું તફાવત છે?",
        answer:
          "મૂળાંક માત્ર જન્મ દિવસ પરથી નીકળે છે અને તમારો સહજ સ્વભાવ દર્શાવે છે. ભાગ્યાંક આખી જન્મતારીખ પરથી નીકળે છે અને જીવનની દિશા દર્શાવે છે.",
      },
      {
        question: "મૂળાંક અને ભાગ્યાંકમાંથી કયો અંક વધુ મહત્વનો છે?",
        answer:
          "બંને સરખા મહત્વના છે. મૂળાંક રોજિંદા વ્યવહારને અસર કરે છે જ્યારે ભાગ્યાંક જીવનના લાંબા ગાળાના વળાંકોને આકાર આપે છે.",
      },
      {
        question: "શું મૂળાંક અને ભાગ્યાંક એક જ અંક હોઈ શકે?",
        answer:
          "હા. જન્મ દિવસ અને પૂર્ણ જન્મતારીખનો સરવાળો એક જ અંક પર આવે ત્યારે બંને સમાન થાય છે, જે વ્યક્તિત્વ અને ભાગ્યના મજબૂત તાલમેલને દર્શાવે છે.",
      },
      {
        question: "શું ભાગ્યાંક પશ્ચિમી લાઇફ પાથ નંબર જેવો જ છે?",
        answer:
          "હા, ભાગ્યાંકની ગણતરી પશ્ચિમી લાઇફ પાથ નંબરની જેમ જ પૂર્ણ જન્મતારીખના સરવાળાથી થાય છે.",
      },
      {
        question: "શું માસ્ટર નંબર ૧૧ અને ૨૨ ભાગ્યાંકમાં લાગુ પડે છે?",
        answer:
          "ઘણા ભારતીય અંકશાસ્ત્ર વિદ્વાનો પૂર્ણ જન્મતારીખનો સરવાળો ૧૧ કે ૨૨ આવે ત્યારે તેને વિશેષ માસ્ટર નંબર તરીકે પણ જુએ છે.",
      },
    ],
  },
  kn: {
    traditionP1:
      "ಭಾರತೀಯ ಸಂಖ್ಯಾಶಾಸ್ತ್ರವು ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಎರಡು ಸ್ತರಗಳಲ್ಲಿ ನೋಡುತ್ತದೆ: ನಿಮ್ಮ ಸಹಜ ಸ್ವಭಾವ (ಮೂಲಾಂಕ) ಮತ್ತು ಜೀವನದ ದೀರ್ಘಕಾಲೀನ ದಿಕ್ಕು (ಭಾಗ್ಯಾಂಕ). ಇವೆರಡನ್ನೂ ಜೋಡಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ.",
    traditionP2:
      "ಎರಡೂ ಸಂಖ್ಯೆಗಳನ್ನು ಒಂದೇ ಅಂಕಿ ಕಡಿತ ನಿಯಮದಿಂದ (1 ರಿಂದ 9 ಬರುವವರೆಗೆ ಕೂಡುವುದು) ಪಡೆಯಲಾಗುತ್ತದೆ; ಜನ್ಮ ದಿನಾಂಕದ ಯಾವ ಅಂಕಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ ಎಂಬುದರಲ್ಲಿ ಮಾತ್ರ ವ್ಯತ್ಯಾಸವಿದೆ.",
    mulankIntro:
      "ಮೂಲಾಂಕಕ್ಕೆ ಕೇವಲ ಹುಟ್ಟಿದ ದಿನದ ಸಂಖ್ಯೆಯನ್ನು (1–31) ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ. 1 ರಿಂದ 9 ರೊಳಗೆ ಜನಿಸಿದ್ದರೆ ಅದೇ ಮೂಲಾಂಕ; 10 ರಿಂದ 31 ಆದರೆ ಎರಡು ಅಂಕಿಗಳನ್ನು ಕೂಡಿ ಏಕ ಅಂಕಿ ಪಡೆಯಲಾಗುತ್ತದೆ.",
    bhagyankIntro:
      "ಭಾಗ್ಯಾಂಕವನ್ನು ನಿಮ್ಮ ಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದಿಂದ (ದಿನ + ತಿಂಗಳು + ವರ್ಷ) ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ. ಇದು ನಿಮ್ಮ ಜೀವನ ಪಥ, ದೊಡ್ಡ ತಿರುವುಗಳು ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಗುರಿಯನ್ನು ವಿವರಿಸುತ್ತದೆ.",
    togetherIntro:
      "ಸಂಪೂರ್ಣ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕವನ್ನು ಒಟ್ಟಿಗೆ ಓದಲಾಗುತ್ತದೆ. ಮೂಲಾಂಕವು ನಿಮ್ಮ ಕಾರ್ಯಶೈಲಿಯಾದರೆ, ಭಾಗ್ಯಾಂಕವು ಜೀವನದ ದಾರಿಯಾಗಿದೆ.",
    togetherBullets: [
      "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಒಂದೇ ಆಗಿದ್ದಾಗ ಸ್ವಭಾವ ಮತ್ತು ವಿಧಿ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಪರಸ್ಪರ ಬೆಂಬಲಿಸುತ್ತವೆ.",
      "ಅವು ಭಿನ್ನವಾಗಿದ್ದಾಗ, ನಿಮ್ಮ ಸಹಜ ಪ್ರವೃತ್ತಿ (ಮೂಲಾಂಕ) ಮತ್ತು ಜೀವನದ ಬೇಡಿಕೆಯ (ಭಾಗ್ಯಾಂಕ) ನಡುವೆ ಸಮತೋಲನ ತರುವುದು ಮುಖ್ಯ ಪಾಠವಾಗುತ್ತದೆ.",
      "ಕೆಲವು ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ ನಾಮಾಂಕ (ಹೆಸರಿನ ಸಂಖ್ಯೆ) ಇವೆರಡಕ್ಕೂ ಹೇಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ ಎಂಬುದನ್ನೂ ನೋಡುತ್ತಾರೆ.",
    ],
    faqs: [
      {
        question: "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕದ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?",
        answer:
          "ಮೂಲಾಂಕವನ್ನು ಹುಟ್ಟಿದ ದಿನದಿಂದ ಮಾತ್ರ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ ಮತ್ತು ಇದು ಸಹಜ ವ್ಯಕ್ತಿತ್ವವನ್ನು ತೋರಿಸುತ್ತದೆ. ಭಾಗ್ಯಾಂಕವು ಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದಿಂದ ಬರುತ್ತದೆ ಮತ್ತು ಜೀವನದ ದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
      },
      {
        question: "ಮೂಲಾಂಕ ಅಥವಾ ಭಾಗ್ಯಾಂಕ — ಯಾವುದು ಹೆಚ್ಚು ಮುಖ್ಯ?",
        answer:
          "ಎರಡೂ ಸಮಾನವಾಗಿ ಮುಖ್ಯವಾಗಿವೆ. ಮೂಲಾಂಕ ದೈನಂದಿನ ನಡವಳಿಕೆಯನ್ನು ತೋರಿಸಿದರೆ, ಭಾಗ್ಯಾಂಕ ಜೀವನದ ದೀರ್ಘಕಾಲೀನ ಗುರಿಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.",
      },
      {
        question: "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಒಂದೇ ಸಂಖ್ಯೆಯಾಗಿರಬಹುದೇ?",
        answer:
          "ಹೌದು. ಹುಟ್ಟಿದ ದಿನ ಮತ್ತು ಪೂರ್ಣ ದಿನಾಂಕದ ಮೊತ್ತವು ಒಂದೇ ಅಂಕಿಗೆ ಬಂದಾಗ ಎರಡೂ ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ; ಇದು ವ್ಯಕ್ತಿತ್ವ ಮತ್ತು ವಿಧಿಯ ನಡುವಿನ ಉತ್ತಮ ಸಾಮರಸ್ಯವನ್ನು ತೋರಿಸುತ್ತದೆ.",
      },
      {
        question: "ಭಾಗ್ಯಾಂಕವು ಪಾಶ್ಚಾತ್ಯ ಲೈಫ್ ಪಾತ್ ಸಂಖ್ಯೆಯಂತೆಯೇ ಇದೆಯೇ?",
        answer:
          "ಹೌದು, ಭಾಗ್ಯಾಂಕವನ್ನು ಪಾಶ್ಚಾತ್ಯ ಲೈಫ್ ಪಾತ್ ಸಂಖ್ಯೆಯಂತೆಯೇ ಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಕೂಡಿ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ.",
      },
      {
        question: "ಮಾಸ್ಟರ್ ಸಂಖ್ಯೆಗಳಾದ 11 ಮತ್ತು 22 ಭಾಗ್ಯಾಂಕಕ್ಕೆ ಅನ್ವಯಿಸುತ್ತವೆಯೇ?",
        answer:
          "ಹೆಚ್ಚಿನ ಭಾರತೀಯ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಪದ್ಧತಿಗಳಲ್ಲಿ ಪೂರ್ಣ ದಿನಾಂಕದ ಮೊತ್ತ 11 ಅಥವಾ 22 ಬಂದಾಗ ಅವುಗಳನ್ನು ವಿಶೇಷ ಮಾಸ್ಟರ್ ಸಂಖ್ಯೆಗಳಾಗಿ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.",
      },
    ],
  },
  ml: {
    traditionP1:
      "ഭാരതീയ സംഖ്യാശാസ്ത്രം ജനനത്തീയതിയെ രണ്ട് തലങ്ങളിലായി വായിക്കുന്നു: നിങ്ങളുടെ സഹജമായ സ്വഭാവം (മൂലാംഗം), ജീവിതത്തിന്റെ ദീർഘകാല ദിശ (ഭാഗ്യാങ്കം). ഇവ രണ്ടും ചേർത്താണ് പൂർണ്ണമായ വിലയിരുത്തൽ നടത്തുന്നത്.",
    traditionP2:
      "രണ്ട് സംഖ്യകളും ഒരേ അക്ക ചുരുക്കൽ നിയമത്തിലൂടെയാണ് (1 മുതൽ 9 വരെ എത്തുന്നത് വരെ കൂട്ടുക) കണ്ടെത്തുന്നത്; ജനനത്തീയതിയിലെ ഏത് അക്കങ്ങൾ എടുക്കുന്നു എന്നതിലാണ് വ്യത്യാസം.",
    mulankIntro:
      "മൂലാംഗത്തിന് ജനിച്ച ദിവസം (1–31) മാത്രമാണ് എടുക്കുന്നത്. 1 മുതൽ 9 വരെയുള്ള തീയതികളിലാണെങ്കിൽ അത് തന്നെയാണ് മൂലാംഗം; 10 മുതൽ 31 വരെയാണെങ്കിൽ അക്കങ്ങൾ തമ്മിൽ കൂട്ടി ഒറ്റ സംഖ്യയാക്കുന്നു.",
    bhagyankIntro:
      "ഭാഗ്യാങ്കം പൂർണ്ണ ജനനത്തീയതിയിൽ നിന്ന് (ദിവസം + മാസം + വർഷം) കണക്കാക്കുന്നു. ഇത് നിങ്ങളുടെ ജീവിതപാതയും വലിയ വഴിത്തിരിവുകളും ദീർഘകാല ലക്ഷ്യവും കാണിക്കുന്നു.",
    togetherIntro:
      "സമ്പൂർണ്ണ സംഖ്യാശാസ്ത്രത്തിൽ മൂലാംഗവും ഭാഗ്യാങ്കവും ഒരുമിച്ചാണ് വായിക്കുന്നത്. മൂലാംഗം നിങ്ങളുടെ പ്രവർത്തന രീതിയാണെങ്കിൽ ഭാഗ്യാങ്കം ജീവിതത്തിന്റെ പാതയാണ്.",
    togetherBullets: [
      "മൂലാംഗവും ഭാഗ്യാങ്കവും ഒന്നാകുമ്പോൾ സ്വഭാവവും വിധിയും ഒരേ ദിശയിൽ ശക്തമായി പ്രവർത്തിക്കുന്നു.",
      "അവ വ്യത്യസ്തമാകുമ്പോൾ, നിങ്ങളുടെ സഹജമായ സ്വഭാവവും (മൂലാംഗം) ജീവിതം ആവശ്യപ്പെടുന്ന പാതയും (ഭാഗ്യാങ്കം) തമ്മിൽ സന്തുലനം കണ്ടെത്തേണ്ടതുണ്ട്.",
      "ചില പാരമ്പര്യങ്ങളിൽ നാമസംഖ്യ (നാമാങ്കം) ഇവ രണ്ടിനും എത്രത്തോളം അനുകൂലമാണെന്നും പരിശോധിക്കുന്നു.",
    ],
    faqs: [
      {
        question: "മൂലാംഗവും ഭാഗ്യാങ്കവും തമ്മിലുള്ള വ്യത്യാസമെന്താണ്?",
        answer:
          "മൂലാംഗം ജനിച്ച ദിവസത്തിൽ നിന്ന് മാത്രം കണക്കാക്കുന്നു, അത് സഹജ സ്വഭാവം കാണിക്കുന്നു. ഭാഗ്യാങ്കം മുഴുവൻ ജനനത്തീയതിയിൽ നിന്നും കണക്കാക്കുകയും ജീവിതപാത വ്യക്തമാക്കുകയും ചെയ്യുന്നു.",
      },
      {
        question: "മൂലാംഗമാണോ ഭാഗ്യാങ്കമാണോ കൂടുതൽ പ്രധാനം?",
        answer:
          "രണ്ടിനും തുല്യ പ്രാധാന്യമാണുള്ളത്. മൂലാംഗം ദൈനംദിന പെരുമാറ്റത്തെയും ഭാഗ്യാങ്കം ദീർഘകാല ജീവിത ദിശയെയും സൂചിപ്പിക്കുന്നു.",
      },
      {
        question: "മൂലാംഗവും ഭാഗ്യാങ്കവും ഒരേ സംഖ്യയാകാമോ?",
        answer:
          "അതെ. ജനിച്ച ദിവസവും മുഴുവൻ തീയതിയുടെ തുകയും ഒരേ സംഖ്യയിലെത്തുമ്പോൾ രണ്ടും ഒന്നാകുന്നു; ഇത് വ്യക്തിത്വവും വിധിയും തമ്മിലുള്ള മികച്ച ഐക്യത്തെ സൂചിപ്പിക്കുന്നു.",
      },
      {
        question: "ഭാഗ്യാങ്കം പാശ്ചാത്യ ലൈഫ് പാത്ത് നമ്പറിന് സമാനമാണോ?",
        answer:
          "അതെ, ഭാഗ്യാങ്കവും ലൈഫ് പാത്ത് നമ്പർ പോലെ പൂർണ്ണ ജനനത്തീയതി കൂട്ടിയാണ് കണ്ടെത്തുന്നത്.",
      },
      {
        question: "മാസ്റ്റർ നമ്പറുകളായ 11, 22 എന്നിവ ഭാഗ്യാങ്കത്തിന് ബാധകമാണോ?",
        answer:
          "മിക്ക ആധുനിക ഭാരതീയ സംഖ്യാശാസ്ത്ര രീതികളിലും 11, 22 എന്നീ തുകകളെ പ്രത്യേക മാസ്റ്റർ നമ്പറുകളായി പരിഗണിക്കാറുണ്ട്.",
      },
    ],
  },
  pa: {
    traditionP1:
      "ਭਾਰਤੀ ਅੰਕ ਵਿਗਿਆਨ ਜਨਮ ਮਿਤੀ ਨੂੰ ਦੋ ਪਰਤਾਂ ਵਿੱਚ ਪੜ੍ਹਦਾ ਹੈ: ਤੁਹਾਡਾ ਕੁਦਰਤੀ ਸੁਭਾਅ (ਮੂਲਾਂਕ) ਅਤੇ ਜੀਵਨ ਦੀ ਲੰਬੇ ਸਮੇਂ ਦੀ ਦਿਸ਼ਾ (ਭਾਗਾਂਕ)। ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਨੂੰ ਇਕੱਠੇ ਜੋੜ ਕੇ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ।",
    traditionP2:
      "ਦੋਵੇਂ ਅੰਕ ਇੱਕੋ ਨਿਯਮ (1 ਤੋਂ 9 ਤੱਕ ਅੰਕਾਂ ਦਾ ਜੋੜ) ਨਾਲ ਨਿਕਲਦੇ ਹਨ; ਫ਼ਰਕ ਸਿਰਫ਼ ਇਸ ਗੱਲ ਦਾ ਹੈ ਕਿ ਜਨਮ ਮਿਤੀ ਦੇ ਕਿਹੜੇ ਅੰਕ ਲਏ ਜਾਂਦੇ ਹਨ।",
    mulankIntro:
      "ਮੂਲਾਂਕ ਵਿੱਚ ਸਿਰਫ਼ ਜਨਮ ਦਿਨ (1–31) ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਜੇ ਜਨਮ 1 ਤੋਂ 9 ਤਰੀਕ ਨੂੰ ਹੋਇਆ ਹੈ ਤਾਂ ਉਹੀ ਮੂਲਾਂਕ ਹੈ; 10 ਤੋਂ 31 ਲਈ ਦੋਵੇਂ ਅੰਕਾਂ ਨੂੰ ਜੋੜ ਕੇ ਇੱਕ ਅੰਕ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ।",
    bhagyankIntro:
      "ਭਾਗਾਂਕ ਪੂਰੀ ਜਨਮ ਮਿਤੀ (ਦਿਨ + ਮਹੀਨਾ + ਸਾਲ) ਦੇ ਸਾਰੇ ਅੰਕਾਂ ਨੂੰ ਜੋੜ ਕੇ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ। ਇਹ ਜੀਵਨ ਦੇ ਵੱਡੇ ਮੋੜ, ਕਰਮ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਦੀ ਮੰਜ਼ਿਲ ਦਰਸਾਉਂਦਾ ਹੈ।",
    togetherIntro:
      "ਪੂਰੇ ਅੰਕ ਵਿਗਿਆਨ ਵਿਸ਼ਲੇਸ਼ਣ ਵਿੱਚ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਨੂੰ ਇਕੱਠੇ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ। ਮੂਲਾਂਕ ਤੁਹਾਡਾ ਕੰਮ ਕਰਨ ਦਾ ਤਰੀਕਾ ਹੈ ਅਤੇ ਭਾਗਾਂਕ ਤੁਹਾਡੇ ਜੀਵਨ ਦਾ ਰਾਹ ਹੈ।",
    togetherBullets: [
      "ਜਦੋਂ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਇੱਕੋ ਹੁੰਦੇ ਹਨ ਤਾਂ ਸੁਭਾਅ ਅਤੇ ਕਿਸਮਤ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਮਿਲ ਕੇ ਕੰਮ ਕਰਦੇ ਹਨ।",
      "ਜਦੋਂ ਦੋਵੇਂ ਵੱਖਰੇ ਹੁੰਦੇ ਹਨ ਤਾਂ ਆਪਣੀ ਸਹਿਜ ਸੋਚ (ਮੂਲਾਂਕ) ਅਤੇ ਜੀਵਨ ਦੀ ਮੰਗ (ਭਾਗਾਂਕ) ਵਿੱਚ ਤਾਲਮੇਲ ਬਿਠਾਉਣਾ ਮੁੱਖ ਸਬਕ ਹੁੰਦਾ ਹੈ।",
      "ਕਈ ਪਰੰਪਰਾਵਾਂ ਵਿੱਚ ਨਾਮਾਂਕ (ਨਾਮ ਦਾ ਅੰਕ) ਵੀ ਜਾਂਚਿਆ ਜਾਂਦਾ ਹੈ ਕਿ ਉਹ ਦੋਵਾਂ ਅੰਕਾਂ ਦਾ ਕਿੰਨਾ ਸਾਥ ਦਿੰਦਾ ਹੈ।",
    ],
    faqs: [
      {
        question: "ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਵਿੱਚ ਕੀ ਫ਼ਰਕ ਹੈ?",
        answer:
          "ਮੂਲਾਂਕ ਸਿਰਫ਼ ਜਨਮ ਦਿਨ ਤੋਂ ਨਿਕਲਦਾ ਹੈ ਅਤੇ ਕੁਦਰਤੀ ਸੁਭਾਅ ਦੱਸਦਾ ਹੈ। ਭਾਗਾਂਕ ਪੂਰੀ ਜਨਮ ਮਿਤੀ ਤੋਂ ਬਣਦਾ ਹੈ ਅਤੇ ਜੀਵਨ ਦਾ ਮੁੱਖ ਰਾਹ ਤੇ ਕਿਸਮਤ ਦਰਸਾਉਂਦਾ ਹੈ।",
      },
      {
        question: "ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਵਿੱਚੋਂ ਕਿਹੜਾ ਜ਼ਿਆਦਾ ਜ਼ਰੂਰੀ ਹੈ?",
        answer:
          "ਦੋਵੇਂ ਬਰਾਬਰ ਮਹੱਤਵਪੂਰਨ ਹਨ। ਮੂਲਾਂਕ ਰੋਜ਼ਾਨਾ ਵਿਵਹਾਰ ਨੂੰ ਦਿਖਾਉਂਦਾ ਹੈ, ਜਦਕਿ ਭਾਗਾਂਕ ਲੰਬੇ ਸਮੇਂ ਦੀ ਜੀਵਨ ਦਿਸ਼ਾ ਤੈਅ ਕਰਦਾ ਹੈ।",
      },
      {
        question: "ਕੀ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਇੱਕੋ ਅੰਕ ਹੋ ਸਕਦੇ ਹਨ?",
        answer:
          "ਹਾਂ। ਜੇ ਜਨਮ ਦਿਨ ਅਤੇ ਪੂਰੀ ਜਨਮ ਮਿਤੀ ਦਾ ਜੋੜ ਇੱਕੋ ਅੰਕ ਬਣੇ ਤਾਂ ਦੋਵੇਂ ਮੇਲ ਖਾਂਦੇ ਹਨ, ਜੋ ਸ਼ਖ਼ਸੀਅਤ ਅਤੇ ਕਿਸਮਤ ਵਿੱਚ ਮਜ਼ਬੂਤ ਏਕਤਾ ਦਰਸਾਉਂਦਾ ਹੈ।",
      },
      {
        question: "ਕੀ ਭਾਗਾਂਕ ਪੱਛਮੀ ਲਾਈਫ ਪਾਥ ਨੰਬਰ ਵਰਗਾ ਹੀ ਹੈ?",
        answer:
          "ਹਾਂ, ਭਾਗਾਂਕ ਦੀ ਗਣਨਾ ਬਿਲਕੁਲ ਪੱਛਮੀ ਲਾਈਫ ਪਾਥ ਨੰਬਰ ਵਾਂਗ ਪੂਰੀ ਜਨਮ ਮਿਤੀ ਜੋੜ ਕੇ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।",
      },
      {
        question: "ਕੀ ਮਾਸਟਰ ਨੰਬਰ 11 ਅਤੇ 22 ਭਾਗਾਂਕ 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ?",
        answer:
          "ਬਹੁਤ ਸਾਰੀਆਂ ਭਾਰਤੀ ਪ੍ਰਣਾਲੀਆਂ ਵਿੱਚ ਪੂਰੀ ਮਿਤੀ ਦਾ ਜੋੜ 11 ਜਾਂ 22 ਆਉਣ 'ਤੇ ਇਨ੍ਹਾਂ ਨੂੰ ਖ਼ਾਸ ਮਾਸਟਰ ਨੰਬਰ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।",
      },
    ],
  },
  or: {
    traditionP1:
      "ଭାରତୀୟ ଅଙ୍କଶାସ୍ତ୍ର ଜନ୍ମ ତାରିଖକୁ ଦୁଇଟି ସ୍ତରରେ ପଢ଼େ: ଆପଣଙ୍କ ସହଜାତ ସ୍ୱଭାବ (ମୂଳାଙ୍କ) ଏବଂ ଜୀବନର ଦୀର୍ଘକାଳୀନ ଦିଗ (ଭାଗ୍ୟାଙ୍କ)। ଉଭୟକୁ ଏକାଠି ଯୋଡ଼ି ବିଶ୍ଳେଷଣ କରାଯାଏ।",
    traditionP2:
      "ଉଭୟ ସଂଖ୍ୟା ଏକା ଅଙ୍କ ସଂକ୍ଷେପ ନିୟମରେ (୧ ରୁ ୯ ଆସିବା ପର୍ଯ୍ୟନ୍ତ ଯୋଗ କରିବା) ବାହାରେ; କେବଳ ଜନ୍ମ ତାରିଖର କେଉଁ ଅଙ୍କଗୁଡ଼ିକ ନିଆଯାଏ ସେଥିରେ ପାର୍ଥକ୍ୟ ରହିଛି।",
    mulankIntro:
      "ମୂଳାଙ୍କ କେବଳ ଆପଣଙ୍କ ଜନ୍ମ ଦିନ (୧–୩୧) ବ୍ୟବହାର କରେ। ୧ ରୁ ୯ ତାରିଖରେ ଜନ୍ମ ହୋଇଥିଲେ ତାହା ହିଁ ମୂଳାଙ୍କ, ଏବଂ ୧୦ ରୁ ୩୧ ହେଲେ ଦୁଇ ଅଙ୍କ ଯୋଗ କରି ଏକକ ଅଙ୍କ ବାହାର କରାଯାଏ।",
    bhagyankIntro:
      "ଭାଗ୍ୟାଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖ (ଦିନ + ମାସ + ବର୍ଷ) ଯୋଗ କରି ନିର୍ଣ୍ଣୟ କରାଯାଏ। ଏହା ଆପଣଙ୍କ ଜୀବନ ପଥ, ବଡ଼ ପରିବର୍ତ୍ତନ ଓ ଦୀର୍ଘକାଳୀନ ଲକ୍ଷ୍ୟ ଦର୍ଶାଏ।",
    togetherIntro:
      "ସମ୍ପୂର୍ଣ୍ଣ ଅଙ୍କଶାସ୍ତ୍ରରେ ମୂଳାଙ୍କ ଏବଂ ଭାଗ୍ୟାଙ୍କକୁ ଯୋଡ଼ି ଭାବରେ ଦେଖାଯାଏ। ମୂଳାଙ୍କ ଆପଣଙ୍କ କାର୍ଯ୍ୟଶୈଳୀ ଏବଂ ଭାଗ୍ୟାଙ୍କ ହେଉଛି ଜୀବନର ମାର୍ଗ।",
    togetherBullets: [
      "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ସମାନ ହେଲେ ସ୍ୱଭାବ ଏବଂ ଭାଗ୍ୟ ଗୋଟିଏ ଦିଗରେ ପରସ୍ପରକୁ ସମର୍ଥନ କରନ୍ତି।",
      "ଉଭୟ ଭିନ୍ନ ହେଲେ ଆପଣଙ୍କ ସହଜ ପ୍ରବୃତ୍ତି (ମୂଳାଙ୍କ) ଏବଂ ଜୀବନର ଆବଶ୍ୟକତା (ଭାଗ୍ୟାଙ୍କ) ମଧ୍ୟରେ ସନ୍ତୁଳନ ରକ୍ଷା କରିବା ମୁଖ୍ୟ ଶିକ୍ଷା ହୁଏ।",
      "ଅନେକ ପରମ୍ପରାରେ ନାମାଙ୍କ (ନାମର ଅଙ୍କ) ଏହି ଦୁଇ ସଂଖ୍ୟାକୁ କିପରି ସମର୍ଥନ କରେ ତାହା ମଧ୍ୟ ଦେଖାଯାଏ।",
    ],
    faqs: [
      {
        question: "ମୂଳାଙ୍କ ଏବଂ ଭାଗ୍ୟାଙ୍କ ମଧ୍ୟରେ ପାର୍ଥକ୍ୟ କ'ଣ?",
        answer:
          "ମୂଳାଙ୍କ କେବଳ ଜନ୍ମ ଦିନରୁ ବାହାରେ ଏବଂ ସହଜାତ ବ୍ୟକ୍ତିତ୍ୱ ଦର୍ଶାଏ। ଭାଗ୍ୟାଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖରୁ ବାହାରେ ଏବଂ ଜୀବନ ପଥ ଓ ଭାଗ୍ୟ ସୂଚାଏ।",
      },
      {
        question: "ମୂଳାଙ୍କ ନା ଭାଗ୍ୟାଙ୍କ — କେଉଁଟି ଅଧିକ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ?",
        answer:
          "ଉଭୟ ସମାନ ଭାବରେ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ। ମୂଳାଙ୍କ ଦୈନନ୍ଦିନ ଆଚରଣକୁ ଦେଖାଏ, ଯେତେବେଳେ ଭାଗ୍ୟାଙ୍କ ଦୀର୍ଘକାଳୀନ ଜୀବନ ଦିଗକୁ ନିର୍ଦ୍ଧାରଣ କରେ।",
      },
      {
        question: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ଗୋଟିଏ ସଂଖ୍ୟା ହୋଇପାରିବ କି?",
        answer:
          "ହଁ। ଜନ୍ମ ଦିନ ଏବଂ ସମ୍ପୂର୍ଣ୍ଣ ତାରିଖର ଯୋଗଫଳ ଗୋଟିଏ ଅଙ୍କରେ ସମାନ ହେଲେ ଦୁଇଟି ମିଶିଯାଏ, ଯାହା ବ୍ୟକ୍ତିତ୍ୱ ଓ ଭାଗ୍ୟର ଦୃଢ଼ ସମନ୍ୱୟ ଦର୍ଶାଏ।",
      },
      {
        question: "ଭାଗ୍ୟାଙ୍କ କ'ଣ ପାଶ୍ଚାତ୍ୟ ଲାଇଫ୍ ପାଥ୍ ନମ୍ବର ପରି?",
        answer:
          "ହଁ, ଭାଗ୍ୟାଙ୍କର ଗଣନା ପାଶ୍ଚାତ୍ୟ ଲାଇଫ୍ ପାଥ୍ ନମ୍ବର ପରି ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖ ଯୋଗ କରି କରାଯାଏ।",
      },
      {
        question: "ମାଷ୍ଟର ନମ୍ବର ୧୧ ଏବଂ ୨୨ ଭାଗ୍ୟାଙ୍କରେ ପ୍ରଯୁଜ୍ୟ କି?",
        answer:
          "ଅଧିକାଂଶ ଭାରତୀୟ ଅଙ୍କଶାସ୍ତ୍ର ପଦ୍ଧତିରେ ସମ୍ପୂର୍ଣ୍ଣ ତାରିଖର ଯୋଗଫଳ ୧୧ କିମ୍ବା ୨୨ ହେଲେ ସେଗୁଡ଼ିକୁ ବିଶେଷ ମାଷ୍ଟର ନମ୍ବର ଭାବରେ ଗ୍ରହଣ କରାଯାଏ।",
      },
    ],
  },
  as: {
    traditionP1:
      "ভাৰতীয় সংখ্যাশাস্ত্ৰই জন্ম তাৰিখক দুটা স্তৰত পঢ়ে: আপোনাৰ সহজাত স্বভাৱ (মূলাংক) আৰু জীৱনৰ দীৰ্ঘম্যাদী দিশ (ভাগ্যাংক)। দুয়োটা সংখ্যা মিলি সম্পূৰ্ণ ছবিখন স্পষ্ট কৰে।",
    traditionP2:
      "দুয়োটা সংখ্যা একে অংক হ্ৰাস নিয়মৰ (১ ৰ পৰা ৯ নোহোৱালৈকে যোগ কৰা) দ্বাৰা উলিওৱা হয়; কেৱল জন্ম তাৰিখৰ কোনবোৰ অংক লোৱা হয় তাতেই পাৰ্থক্য।",
    mulankIntro:
      "মূলাংকৰ বাবে কেৱল জন্ম দিন (১–৩১) ব্যৱহাৰ কৰা হয়। ১ ৰ পৰা ৯ তাৰিখ হ'লে সেইটোৱেই মূলাংক, আৰু ১০ ৰ পৰা ৩১ হ'লে অংক দুটা যোগ কৰি একক অংক উলিওৱা হয়।",
    bhagyankIntro:
      "ভাগ্যাংক আপোনাৰ সম্পূৰ্ণ জন্ম তাৰিখ (দিন + মাহ + বছৰ) যোগ কৰি নিৰ্ণয় কৰা হয়। ই জীৱন পথ, ডাঙৰ সিদ্ধান্ত আৰু দীৰ্ঘম্যাদী লক্ষ্য প্ৰকাশ কৰে।",
    togetherIntro:
      "সম্পূৰ্ণ সংখ্যাশাস্ত্ৰ বিচাৰত মূলাংক আৰু ভাগ্যাংক একেলগে পঢ়া হয়। মূলাংক আপোনাৰ স্বাভাৱিক শৈলী আৰু ভাগ্যাংক হৈছে জীৱন যাত্ৰাৰ পথ।",
    togetherBullets: [
      "মূলাংক আৰু ভাগ্যাংক একে হ'লে স্বভাৱ আৰু ভাগ্য একে দিশত মিলি কাম কৰে।",
      "দুয়োটা বেলেগ হ'লে সহজাত প্ৰবৃত্তি (মূলাংক) আৰু জীৱনৰ দাবী (ভাগ্যাংক) ৰ মাজত ভাৰসাম্য ৰক্ষা কৰাটোৱেই মূল শিক্ষা হয়।",
      "বহু পৰম্পৰাত নামাংক (নামৰ সংখ্যা) দুয়োটা সংখ্যাৰ সৈতে কিমান অনুকূল সেয়াও চোৱা হয়।",
    ],
    faqs: [
      {
        question: "মূলাংক আৰু ভাগ্যাংকৰ মাজত পাৰ্থক্য কি?",
        answer:
          "মূলাংক কেৱল জন্ম দিনৰ পৰা ওলায় আৰু সহজাত ব্যক্তিত্ব দেখুৱায়। ভাগ্যাংক পূৰ্ণ জন্ম তাৰিখৰ পৰা ওলায় আৰু জীৱন পথ ও ভাগ্য সূচায়।",
      },
      {
        question: "মূলাংক নে ভাগ্যাংক — কোনটো বেছি গুৰুত্বপূৰ্ণ?",
        answer:
          "দুয়োটাই সমানে গুৰুত্বপূৰ্ণ। মূলাংকে দৈনন্দিন আচৰণ নিয়ন্ত্ৰণ কৰে আৰু ভাগ্যাংকে দীৰ্ঘম্যাদী জীৱনৰ দিশ নিৰ্ধাৰণ কৰে।",
      },
      {
        question: "মূলাংক আৰু ভাগ্যাংক একে সংখ্যা হ'ব পাৰেনে?",
        answer:
          "হয়। জন্ম দিন আৰু পূৰ্ণ জন্ম তাৰিখৰ যোগফল একে অংক হ'লে দুয়োটা মিলি যায়, যি স্বভাৱ আৰু লক্ষ্যৰ সুন্দৰ সমন্বয় দেখুৱায়।",
      },
      {
        question: "ভাগ্যাংক পশ্চিমীয়া লাইফ পাথ নম্বৰৰ দৰে নেকি?",
        answer:
          "হয়, ভাগ্যাংকৰ গণনা পশ্চিমীয়া লাইফ পাথ নম্বৰৰ দৰেই পূৰ্ণ জন্ম তাৰিখ যোগ কৰি কৰা হয়।",
      },
      {
        question: "মাষ্টাৰ নম্বৰ ১১ আৰু ২২ ভাগ্যাংকত প্ৰযোজ্য নেকি?",
        answer:
          "বহু ভাৰতীয় সংখ্যাশাস্ত্ৰ পদ্ধতিত পূৰ্ণ তাৰিখৰ যোগফল ১১ বা ২২ আহিলে তাক বিশেষ মাষ্টাৰ নম্বৰ হিচাপে গণ্য কৰা হয়।",
      },
    ],
  },
};

export function getGuideNumProse(lang: LocaleCode): GuideNumProse {
  return GUIDE_NUM_PROSE[lang] ?? GUIDE_NUM_PROSE.en;
}

export function getGuideVsProse(lang: LocaleCode): GuideVsProse {
  return GUIDE_VS_PROSE[lang] ?? GUIDE_VS_PROSE.en;
}

export function getGuideVsFaqs(lang: LocaleCode): { question: string; answer: string }[] {
  return (GUIDE_VS_PROSE[lang] ?? GUIDE_VS_PROSE.en).faqs;
}
