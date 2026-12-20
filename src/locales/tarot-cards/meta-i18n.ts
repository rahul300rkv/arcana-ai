import type { LocaleCode } from "../types";
import type { YesNo } from "@/data/tarot";

type NonEnLocale = Exclude<LocaleCode, "en">;

export interface TarotCardLocaleMeta {
  majorCardFmt: (n: number) => string;
  aceRootFmt: (element: string) => string;
  courtCardFmt: (rank: string, suit: string) => string;
  pipCardFmt: (n: number, suit: string) => string;
  reversedExtras: Record<"major" | "wands" | "cups" | "swords" | "pentacles", string[]>;
  introFmt: (name: string, kw: string, elem: string, planet: string, zodiac: string) => string;
  overviewSecondFmt: (name: string, arcana: string, suit: string, elem: string, planet: string, zodiac: string, essence: string) => string;
  uprightMainFmt: (name: string, upright: string, essence: string) => string;
  uprightSecondFmt: (name: string, advice1: string) => string;
  reversedMainFmt: (name: string, reversed: string) => string;
  reversedSecondFmt: (name: string, essence: string) => string;
  outcomeUpFmt: (name: string, kw: string, essence: string) => string;
  outcomeRevFmt: (name: string, revKw: string) => string;
  pastFmt: (name: string, essence: string) => string;
  presentFmt: (name: string, upright: string) => string;
  futureFmt: (name: string, kw: string, advice1: string) => string;
  loveSecondFmt: (name: string, reversed: string, elem: string) => string;
  careerSecondFmt: (name: string, reversed: string) => string;
  financeSecondFmt: (name: string, reversed: string) => string;
  healthSecondFmt: (name: string, elem: string, reversed: string) => string;
  spiritualSecondFmt: (name: string, planet: string, essence: string) => string;
  yesNoUpFmt: (name: string, verdict: YesNo, meaning: string) => string;
  yesNoRevFmt: (name: string, verdict: YesNo, meaning: string) => string;
  watchOutFmt: (revKw: string, reversed: string) => string;
  adviceThirdFmt: (name: string, elem: string, planet: string) => string;
  promptThirdFmt: (name: string, essence: string) => string;
}

export const TAROT_CARD_LOCALE_META: Record<NonEnLocale, TarotCardLocaleMeta> = {
  hi: {
    majorCardFmt: (n) => `${n}: मेजर आर्काना का कार्ड ${n + 1}`,
    aceRootFmt: (el) => `इक्का (Ace): ${el} तत्व का मूल स्वरूप`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} का राजदरबार (Court) कार्ड`,
    pipCardFmt: (n, suit) => `${n}: ${suit} का अंक कार्ड`,
    reversedExtras: {
      major: ["अवरुद्ध ऊर्जा", "आंतरिक सबक", "देरी", "आत्मनिरीक्षण"],
      wands: ["बिखरी ऊर्जा", "रचनात्मक अवरोध", "अधीरता", "थकान"],
      cups: ["भावनात्मक दूरी", "संकोच", "मूड बदलाव", "भीतरी प्रसंस्करण"],
      swords: ["मानसिक धुंध", "अति-विश्लेषण", "संवाद भ्रम", "आत्म-संदेह"],
      pentacles: ["आर्थिक सावधानी", "धीमी प्रगति", "अति-परिश्रम", "अस्थिरता"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) कार्ड राइडर–वेट–स्मिथ प्रतीकों, ${elem} तत्व की गति और ${zodiac} राशि में स्थित ${planet} के गहन ज्योतिषीय प्रभाव को दर्शाता है।`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""} से संबंधित ${name} कार्ड ${elem} तत्व तथा ${planet} (${zodiac}) से जुड़ा है। ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} सीधा (Upright) आने पर ${upright} को प्रमुखता से प्रकट करता है। ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `${name} की सकारात्मक ऊर्जा स्पष्ट और व्यावहारिक कदम उठाने से खिलती है। ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} उल्टा (Reversed) आने पर ${reversed} की ओर संकेत करता है, जिससे ऊर्जा बाहर प्रकट होने के बजाय भीतर अटक सकती है।`,
    reversedSecondFmt: (name, essence) =>
      `ऐसे में हड़बड़ी के बजाय आत्म-मंथन करें और याद रखें: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `भविष्य के स्थान पर सीधा ${name} कार्ड ${kw} के माध्यम से स्पष्ट प्रगति का मार्ग खोलता है। ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `भविष्य के स्थान पर उल्टा ${name} आने से गति धीमी हो सकती है और ${revKw} से जुड़े बिंदुओं को सुधारने की आवश्यकता रहती है।`,
    pastFmt: (name, essence) =>
      `भूतकाल में ${name} की भूमिका ने नींव रखी: ${essence}`,
    presentFmt: (name, upright) =>
      `वर्तमान में ${name} की मुख्य ऊर्जा सक्रिय है: ${upright}।`,
    futureFmt: (name, kw, advice1) =>
      `आगे बढ़ते हुए ${kw} के प्रभाव स्पष्ट होंगे। ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `उल्टी स्थिति में ${name} (${elem} तत्व) रिश्तों में ${reversed} से बचने तथा ईमानदार संवाद रखने की सलाह देता है।`,
    careerSecondFmt: (name, reversed) =>
      `यदि यह कार्ड उल्टा आए तो कार्यस्थल पर ${reversed} पर ध्यान दें और महत्वपूर्ण निर्णय जल्दबाजी में न लें।`,
    financeSecondFmt: (name, reversed) =>
      `उल्टा कार्ड धन के मामले में ${reversed} से सतर्क रहने और बजट स्पष्ट रखने की चेतावनी देता है।`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} तत्व की असंतुलित स्थिति या उल्टे प्रभाव में ${reversed} तनाव बढ़ा सकता है; विश्राम और नियमित दिनचर्या अपनाएं।`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} के प्रभाव से ${name} सिखाता है कि ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `सीधा ${name} स्पष्ट "हां (Yes)" का संकेत देता है — ${m} की सकारात्मक ऊर्जा आगे बढ़ने का समर्थन करती है।`
        : v === "no"
          ? `सीधा ${name} अभी "ना (No)" की ओर इशारा करता है — ${m} के कारण निर्णय लेने से पहले रुककर परखना जरूरी है।`
          : `सीधा ${name} "शायद (Maybe)" उत्तर देता है — ${m} के बीच परिणाम आपके समय और स्पष्ट कदम पर निर्भर करेगा।`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `उल्टा ${name} भी धीरे-धीरे "हां (Yes)" की ओर बढ़ता है, बशर्ते ${m} की बाधा शांत की जाए।`
        : v === "no"
          ? `उल्टा ${name} फिलहाल "ना (No)" दिखाता है क्योंकि ${m} स्पष्टता में रुकावट डाल रहा है।`
          : `उल्टा ${name} "शायद (Maybe)" दर्शाता है — ${m} को सुधारने के बाद ही अंतिम कदम उठाएं।`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ध्यान रखें कि ${reversed} की प्रवृत्ति आज संतुलन न बिगाड़े।`,
    adviceThirdFmt: (name, elem, planet) => `${name} के ${elem} तत्व और ${planet} गुण के अनुसार संतुलित व सजग कदम उठाएं।`,
    promptThirdFmt: (name, essence) => `${name} का यह मूल संदेश आज मेरे जीवन में कहाँ लागू हो रहा है: "${essence}"?`,
  },

  hinglish: {
    majorCardFmt: (n) => `${n}: Major Arcana Card ${n + 1}`,
    aceRootFmt: (el) => `Ace: ${el} Element ka Root`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} ka Court Card`,
    pipCardFmt: (n, suit) => `${n}: ${suit} ka Pip Card`,
    reversedExtras: {
      major: ["Ruki hui energy", "Inner lesson", "Delay", "Self-reflection"],
      wands: ["Bikhra focus", "Creative block", "Jaldbaazi", "Burnout risk"],
      cups: ["Emotional distance", "Guarded dil", "Moodiness", "Andar ka bojh"],
      swords: ["Mental fog", "Overthinking", "Galatfehmi", "Self-doubt"],
      pentacles: ["Paison mein savdhani", "Slow growth", "Overwork", "Grounding ki kami"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) ko Rider–Waite–Smith symbolism, ${elem} element ki energy aur ${zodiac} mein ${planet} ke influence ke saath samjha jata hai.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""} ka ${name} card ${elem} tatva aur ${planet} (${zodiac}) se juda hai. ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} upright aane par ${upright} ki energy ko saaf dikhata hai. ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `Is card ka best result tab milta hai jab aap clear aur grounded action lete hain. ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} reversed aane par ${reversed} ki taraf ishara karta hai, jahan energy bahar nikalne ke bajay andar atki hui mehsoos hoti hai.`,
    reversedSecondFmt: (name, essence) =>
      `Jaldbaazi se bachein aur is core lesson par dhyan dein: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `Future position mein upright ${name} ${kw} ke zariye positive movement laata hai. ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `Future slot mein reversed ${name} speed kam kar sakta hai aur ${revKw} ko theek karne ki zaroorat dikhata hai.`,
    pastFmt: (name, essence) => `Past mein ${name} ne is chapter ki buniyaad rakhi: ${essence}`,
    presentFmt: (name, upright) => `Aaj ke present mein ${name} ki energy active hai: ${upright}.`,
    futureFmt: (name, kw, advice1) => `Aane wale samay mein ${kw} ka asar badhega. ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `Reversed ${name} (${elem} energy) love mein ${reversed} se bachne aur honest baat karne ki salah deta hai.`,
    careerSecondFmt: (name, reversed) =>
      `Reversed aane par career mein ${reversed} par nazar rakhein aur bina soche bada risk na lein.`,
    financeSecondFmt: (name, reversed) =>
      `Reversed position mein paison ko lekar ${reversed} se savdhan rahein aur budget tight rakhein.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} element aur reversed sthiti mein ${reversed} thakan badha sakta hai; sleep aur routine balance karein.`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} ki energy ke saath ${name} sikhata hai ki ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `Upright ${name} ka jawab "Yes (Haan)" hai — ${m} aapko confidence ke saath aage badhne ka green signal deta hai.`
        : v === "no"
          ? `Upright ${name} abhi "No (Nahi)" ki taraf jhukta hai kyunki ${m} rukaawat ban sakta hai.`
          : `Upright ${name} "Maybe" dikhata hai — ${m} ke beech sahi timing aur clarity ka intezar karein.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `Reversed ${name} dhire-dhire "Yes" ki taraf aata hai jab ${m} clear ho jaye.`
        : v === "no"
          ? `Reversed ${name} abhi "No" signal deta hai kyunki ${m} clarity ko dhundhla kar raha hai.`
          : `Reversed ${name} "Maybe" hai — ${m} ko solve karne ke baad hi final step lein.`,
    watchOutFmt: (revKw, reversed) => `${revKw}: dhyan rakhein ki ${reversed} aaj ka mood ya plan kharab na kare.`,
    adviceThirdFmt: (name, elem, planet) => `${name} ki ${elem} energy aur ${planet} balance ke hisaab se calm action lein.`,
    promptThirdFmt: (name, essence) => `${name} ka yeh message meri abhi ki situation mein kaise fit hota hai: "${essence}"?`,
  },

  bn: {
    majorCardFmt: (n) => `${n}: মেজর আর্কানার ${n + 1} নং কার্ড`,
    aceRootFmt: (el) => `টেক্কা (Ace): ${el} তত্ত্বের মূল উৎস`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit}-এর কোর্ট কার্ড`,
    pipCardFmt: (n, suit) => `${n}: ${suit}-এর সংখ্যা কার্ড`,
    reversedExtras: {
      major: ["রুদ্ধ শক্তি", "অন্তর্নিহিত শিক্ষা", "বিলম্ব", "আত্মবিশ্লেষণ"],
      wands: ["বিক্ষিপ্ত মনোযোগ", "সৃজনশীল বাধা", "অধৈর্য", "ক্লান্তি"],
      cups: ["মানসিক দূরত্ব", "সঙ্কোচ", "মেজাজের ওঠানামা", "অন্তর্মুখী আবেগ"],
      swords: ["মানসিক ধোঁয়াশা", "অতিরিক্ত চিন্তা", "ভুল বোঝাবুঝি", "আত্মসন্দেহ"],
      pentacles: ["আর্থিক সতর্কতা", "ধীর অগ্রগতি", "অতিরিক্ত পরিশ্রম", "অস্থিরতা"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) কার্ডটি রাইডার–ওয়েট–স্মিথ প্রতীক, ${elem} তত্ত্বের প্রবাহ এবং ${zodiac} রাশিতে ${planet} গ্রহের জ্যোতিষীয় প্রভাবের আলোকে ব্যাখ্যা করা হয়েছে।`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}-এর অন্তর্ভুক্ত ${name} ${elem} তত্ত্ব এবং ${planet} (${zodiac})-এর সঙ্গে যুক্ত। ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} সোজা (Upright) এলে ${upright}-এর স্পষ্ট প্রকাশ ঘটে। ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `স্থির ও সচেতন পদক্ষেপ নিলে এই কার্ডের শুভ ফল দ্রুত ধরা দেয়। ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} উল্টো (Reversed) অবস্থায় এলে ${reversed}-এর ইঙ্গিত দেয়, যেখানে শক্তি বাইরে প্রকাশ না পেয়ে ভেতরে আটকে থাকতে পারে।`,
    reversedSecondFmt: (name, essence) =>
      `তাড়াহুড়ো না করে নিজেকে সময় দিন এবং মূল শিক্ষাটি মনে রাখুন: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ভবিষ্যৎ অবস্থানে সোজা ${name} ${kw}-এর মাধ্যমে সুস্পষ্ট উন্নতির পথ খুলে দেয়। ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ভবিষ্যৎ অবস্থানে উল্টো ${name} এলে গতি কিছুটা ধীর হতে পারে এবং ${revKw} কাটিয়ে ওঠার প্রয়োজন দেখা দেয়।`,
    pastFmt: (name, essence) => `অতীতে ${name} বর্তমান পরিস্থিতির ভিত্তি গড়ে তুলেছে: ${essence}`,
    presentFmt: (name, upright) => `বর্তমানে ${name}-এর মূল বার্তা সক্রিয় রয়েছে: ${upright}।`,
    futureFmt: (name, kw, advice1) => `আগামী দিনে ${kw}-এর প্রভাব স্পষ্ট হবে। ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `উল্টো ${name} (${elem} তত্ত্ব) সম্পর্কে ${reversed} এড়িয়ে খোলামেলা কথাবার্তা বলার নির্দেশ দেয়।`,
    careerSecondFmt: (name, reversed) =>
      `উল্টো অবস্থায় কর্মক্ষেত্রে ${reversed} সম্পর্কে সতর্ক থাকুন এবং তথ্য যাচাই না করে বড় সিদ্ধান্ত নেবেন না।`,
    financeSecondFmt: (name, reversed) =>
      `উল্টো কার্ড অর্থে ${reversed} থেকে সাবধান থাকতে এবং ব্যয়ে ভারসাম্য বজায় রাখতে বলে।`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} তত্ত্বের ভারসাম্যহীনতা বা উল্টো প্রভাবে ${reversed} মানসিক চাপ বাড়াতে পারে; বিশ্রাম ও নিয়মিত ঘুম জরুরি।`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet}-এর প্রভাবে ${name} শেখায় যে ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `সোজা ${name} দৃঢ়ভাবে "হ্যাঁ (Yes)" নির্দেশ করে — ${m} আপনার এগিয়ে যাওয়াকে সমর্থন করে।`
        : v === "no"
          ? `সোজা ${name} আপাতত "না (No)" বলে — ${m}-এর কারণে সিদ্ধান্ত নেওয়ার আগে থেমে যাচাই করুন।`
          : `সোজা ${name} "হয়তো (Maybe)" ইঙ্গিত দেয় — ${m}-এর মধ্যে সঠিক সময় ও সচেতন পদক্ষেপ ফলাফল নির্ধারণ করবে।`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `উল্টো ${name} ধীরে ধীরে "হ্যাঁ (Yes)"-এর দিকে খোলে, তবে আগে ${m} দূর করতে হবে।`
        : v === "no"
          ? `উল্টো ${name} এখন "না (No)" নির্দেশ করে কারণ ${m} স্পষ্ট দৃষ্টিকে ঢেকে দিচ্ছে।`
          : `উল্টো ${name} "হয়তো (Maybe)" বোঝায় — ${m} সামলে নিয়ে তবেই পরবর্তী পদক্ষেপ নিন।`,
    watchOutFmt: (revKw, reversed) => `${revKw}: সতর্ক থাকুন যেন ${reversed} আজকের ভারসাম্য নষ্ট না করে।`,
    adviceThirdFmt: (name, elem, planet) => `${name}-এর ${elem} ও ${planet} শক্তি অনুযায়ী শান্ত ও বাস্তবসম্মত পদক্ষেপ নিন।`,
    promptThirdFmt: (name, essence) => `${name}-এর এই মূল কথা আমার বর্তমান জীবনে কোথায় প্রযোজ্য: "${essence}"?`,
  },

  te: {
    majorCardFmt: (n) => `${n}: మేజర్ ఆర్కానా ${n + 1}వ కార్డు`,
    aceRootFmt: (el) => `ఏస్ (Ace): ${el} తత్వ మూల శక్తి`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} కోర్ట్ కార్డు`,
    pipCardFmt: (n, suit) => `${n}: ${suit} అంకె కార్డు`,
    reversedExtras: {
      major: ["నిలిచిన శక్తి", "లోపలి పాఠం", "ఆలస్యం", "ఆత్మపరిశీలన"],
      wands: ["చెల్లాచెదురైన దృష్టి", "సృజనాత్మక ఆటంకం", "అసహనం", "అలసట"],
      cups: ["భావోద్వేగ దూరం", "సంకోచం", "మూడ్ మార్పులు", "లోపలి ఆలోచన"],
      swords: ["మానసిక గందరగోళం", "అతి ఆలోచన", "సంభాషణ లోపం", "స్వీయ సందేహం"],
      pentacles: ["ఆర్థిక జాగ్రత్త", "నెమ్మది పురోగతి", "అధిక శ్రమ", "స్థిరత్వ లోపం"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) కార్డును రైడర్–వెయిట్–స్మిత్ ప్రతీకలు, ${elem} తత్వం మరియు ${zodiac} రాశిలో ${planet} గ్రహ ప్రభావం ద్వారా వివరంగా తెలుసుకోండి.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}కు చెందిన ${name} కార్డు ${elem} తత్వం మరియు ${planet} (${zodiac})తో అనుసంధానమై ఉంటుంది. ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} నిలువుగా (Upright) వచ్చినప్పుడు ${upright} స్పష్టంగా కనిపిస్తుంది. ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `నిలకడైన మరియు ఆచరణాత్మక అడుగు వేస్తే ఈ కార్డు పూర్తి ఫలితాన్ని ఇస్తుంది. ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} తలకిందులుగా (Reversed) వచ్చినప్పుడు ${reversed} సూచిస్తుంది; శక్తి బయటకు రాకుండా లోపల నిలిచిపోయే అవకాశం ఉంది.`,
    reversedSecondFmt: (name, essence) =>
      `తొందరపడకుండా కొంత సమయం ఆగి ఈ ప్రధాన సత్యాన్ని గుర్తుంచుకోండి: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `భవిష్యత్ స్థానంలో నిలువు ${name} ${kw} ద్వారా సానుకూల పురోగతిని అందిస్తుంది. ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `భవిష్యత్ స్థానంలో తలకిందుల ${name} వేగాన్ని తగ్గించి ${revKw} అంశాలను సరిదిద్దుకోవాలని సూచిస్తుంది.`,
    pastFmt: (name, essence) => `భూతకాలంలో ${name} ప్రస్తుత పరిస్థితికి పునాది వేసింది: ${essence}`,
    presentFmt: (name, upright) => `వర్తమానంలో ${name} శక్తి ప్రధానంగా నడుస్తోంది: ${upright}.`,
    futureFmt: (name, kw, advice1) => `భవిష్యత్తులో ${kw} ప్రభావం బలపడుతుంది. ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `తలకిందుల ${name} (${elem} తత్వం) ప్రేమలో ${reversed} నుండి దూరంగా ఉండి నిజాయితీగా మాట్లాడమని చెబుతుంది.`,
    careerSecondFmt: (name, reversed) =>
      `తలకిందులుగా వచ్చినప్పుడు పనిలో ${reversed} పట్ల అప్రమత్తంగా ఉండండి మరియు తొందరపాటు నిర్ణయాలు తీసుకోకండి.`,
    financeSecondFmt: (name, reversed) =>
      `తలకిందుల స్థితి ఆర్థిక విషయాల్లో ${reversed} పట్ల జాగ్రత్త వహించి బడ్జెట్‌ను నియంత్రించాలని సూచిస్తుంది.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} తత్వ అసమతుల్యత లేదా తలకిందుల స్థితిలో ${reversed} ఒత్తిడిని పెంచవచ్చు; విశ్రాంతి మరియు నిద్రకు ప్రాధాన్యత ఇవ్వండి.`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} ప్రభావంతో ${name} నేర్పే ఆధ్యాత్మిక సత్యం: ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `నిలువు ${name} స్పష్టంగా "అవును (Yes)" అని చెబుతుంది — ${m} మీ ముందడుగుకు బలాన్నిస్తుంది.`
        : v === "no"
          ? `నిలువు ${name} ప్రస్తుతానికి "కాదు (No)" అని సూచిస్తుంది — ${m} కారణంగా నిర్ణయాన్ని వాయిదా వేయడం మంచిది.`
          : `నిలువు ${name} "బహుశా (Maybe)" అని అర్థం ఇస్తుంది — ${m} మధ్య సరైన సమయం మరియు స్పష్టత మీద ఫలితం ఆధారపడి ఉంటుంది.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `తలకిందుల ${name} నెమ్మదిగా "అవును (Yes)" వైపు మళ్లుతుంది, కానీ ముందుగా ${m} తొలగాలి.`
        : v === "no"
          ? `తలకిందుల ${name} ఇప్పుడు "కాదు (No)" వైపు మొగ్గు చూపుతుంది ఎందుకంటే ${m} స్పష్టతను అడ్డుకుంటోంది.`
          : `తలకిందుల ${name} "బహుశా (Maybe)" సూచిస్తుంది — ${m} సరిదిద్దిన తర్వాతే కీలక నిర్ణయం తీసుకోండి.`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ఈ రోజు ${reversed} మీ సమతుల్యతను దెబ్బతీయకుండా చూసుకోండి.`,
    adviceThirdFmt: (name, elem, planet) => `${name} కార్డులోని ${elem} మరియు ${planet} శక్తిని అనుసరించి ప్రశాంతంగా నిర్ణయం తీసుకోండి.`,
    promptThirdFmt: (name, essence) => `${name} చెబుతున్న ఈ సారాంశం నా ప్రస్తుత జీవితంలో ఎక్కడ వర్తిస్తుంది: "${essence}"?`,
  },

  mr: {
    majorCardFmt: (n) => `${n}: मेजर आर्कानाचे ${n + 1} वे कार्ड`,
    aceRootFmt: (el) => `एक्का (Ace): ${el} तत्त्वाचे मूळ रूप`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} चे दरबारी कार्ड`,
    pipCardFmt: (n, suit) => `${n}: ${suit} चे अंक कार्ड`,
    reversedExtras: {
      major: ["अडलेली ऊर्जा", "आंतरिक धडा", "विलंब", "आत्मपरीक्षण"],
      wands: ["विस्कळीत लक्ष", "सर्जनशील अडथळा", "उतावीळपणा", "थकवा"],
      cups: ["भावनिक अंतर", "संकोच", "मनाची अस्थिरता", "अंतर्मुख भावना"],
      swords: ["मानसिक गोंधळ", "अतिविचार", "गैरसमज", "आत्मसंदेह"],
      pentacles: ["आर्थिक सावधगिरी", "मंद प्रगती", "अतिश्रम", "अस्थिरता"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) कार्ड रायडर–वेट–स्मिथ चिन्हे, ${elem} तत्त्वाचा प्रवाह आणि ${zodiac} राशीतील ${planet} ग्रहाच्या प्रभावावरून समजावून सांगितले आहे.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""} मधील ${name} हे कार्ड ${elem} तत्त्व आणि ${planet} (${zodiac}) शी जोडलेले आहे. ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} सरळ (Upright) आल्यास ${upright} स्पष्टपणे दिसून येते. ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `स्थिर आणि व्यावहारिक कृती केल्यास या कार्डची सकारात्मक ऊर्जा उत्तम फळ देते. ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} उलटा (Reversed) आल्यास ${reversed} दर्शवतो, जिथे ऊर्जा बाहेर पडण्याऐवजी आत अडकून राहू शकते.`,
    reversedSecondFmt: (name, essence) =>
      `घाई न करता शांतपणे विचार करा आणि हा मुख्य संदेश लक्षात ठेवा: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `भविष्य स्थानामध्ये सरळ ${name} ${kw} च्या मदतीने प्रगतीचा मार्ग मोकळा करतो. ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `भविष्य स्थानामध्ये उलटा ${name} वेग मंदावतो आणि ${revKw} बाबत सुधारणा करण्याचा सल्ला देतो.`,
    pastFmt: (name, essence) => `भूतकाळात ${name} ने सद्यस्थितीचा पाया रचला: ${essence}`,
    presentFmt: (name, upright) => `सध्याच्या वर्तमानात ${name} ची मुख्य ऊर्जा सक्रिय आहे: ${upright}.`,
    futureFmt: (name, kw, advice1) => `येणाऱ्या काळात ${kw} चा प्रभाव वाढेल. ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `उलटा ${name} (${elem} तत्त्व) नात्यात ${reversed} टाळून मोकळा आणि प्रामाणिक संवाद साधण्यास सांगतो.`,
    careerSecondFmt: (name, reversed) =>
      `उलट्या स्थितीत कामाच्या ठिकाणी ${reversed} कडे लक्ष द्या आणि घाईत मोठे करार करू नका.`,
    financeSecondFmt: (name, reversed) =>
      `उलटे कार्ड आर्थिक बाबींत ${reversed} पासून सावध राहून खर्चावर नियंत्रण ठेवण्याचे सूचित करते.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} तत्त्वाचा असमतोल किंवा उलट्या स्थितीत ${reversed} मुळे ताण वाढू शकतो; पुरेशी विश्रांती घ्या.`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} च्या प्रभावाने ${name} शिकवतो की ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `सरळ ${name} स्पष्टपणे "होय (Yes)" उत्तर देतो — ${m} तुम्हाला आत्मविश्वासाने पुढे जाण्याचे बळ देते.`
        : v === "no"
          ? `सरळ ${name} सध्या "नाही (No)" दर्शवतो — ${m} मुळे निर्णय घेण्यापूर्वी थांबून तपासणी करणे योग्य ठरेल.`
          : `सरळ ${name} "कदाचित (Maybe)" संकेत देतो — ${m} मध्ये योग्य वेळ आणि स्पष्ट कृतीवर निकाल अवलंबून आहे.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `उलटा ${name} हळूहळू "होय (Yes)" कडे झुकतो, परंतु आधी ${m} दूर करावे लागेल.`
        : v === "no"
          ? `उलटा ${name} आत्ता "नाही (No)" दर्शवतो कारण ${m} मुळे स्पष्टता येत नाही.`
          : `उलटा ${name} "कदाचित (Maybe)" सांगतो — ${m} सुधारल्यानंतरच ठोस पाऊल उचला.`,
    watchOutFmt: (revKw, reversed) => `${revKw}: आज ${reversed} मुळे तुमचा समतोल बिघडू नये याची काळजी घ्या.`,
    adviceThirdFmt: (name, elem, planet) => `${name} मधील ${elem} आणि ${planet} ऊर्जेनुसार शांत व सुयोग्य निर्णय घ्या.`,
    promptThirdFmt: (name, essence) => `${name} चा हा मुख्य संदेश माझ्या सध्याच्या जीवनात कुठे लागू होतो: "${essence}"?`,
  },

  ta: {
    majorCardFmt: (n) => `${n}: மேஜர் ஆர்கானாவின் ${n + 1}வது அட்டை`,
    aceRootFmt: (el) => `ஏஸ்: ${el} மூல சக்தி`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} அரசவை அட்டை`,
    pipCardFmt: (n, suit) => `${n}: ${suit} எண் அட்டை`,
    reversedExtras: {
      major: ["தடைப்பட்ட சக்தி", "உள் பாடம்", "தாமதம்", "சுய பரிசோதனை"],
      wands: ["சிதறிய கவனம்", "படைப்புத் தடை", "அவசரம்", "களைப்பு"],
      cups: ["உணர்வு இடைவெளி", "தயக்கம்", "மனநிலை மாற்றம்", "உள் சிந்தனை"],
      swords: ["மன குழப்பம்", "அதிக சிந்தனை", "தவறான புரிதல்", "சுய சந்தேகம்"],
      pentacles: ["நிதி எச்சரிக்கை", "மெதுவான வளர்ச்சி", "அதிக உழைப்பு", "நிலையற்ற தன்மை"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) அட்டை ரைடர்–வெயிட்–ஸ்மித் சின்னங்கள், ${elem} இயக்கம் மற்றும் ${zodiac} ராசியில் ${planet} கிரக ஆதிக்கத்தின் அடிப்படையில் விளக்கப்படுகிறது.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""} பிரிவைச் சேர்ந்த ${name} ${elem} மற்றும் ${planet} (${zodiac}) உடன் தொடர்புடையது. ${essence}`,
    uprightMainFmt: (name, upright) =>
      `${name} நேராக வரும்போது, ${upright} சார்ந்த புதிய வாய்ப்புகளும் தெளிவான முன்னேற்றமும் உருவாகின்றன.`,
    uprightSecondFmt: (name) =>
      `${name} அட்டையின் நற்பலனை முழுமையாகப் பெற, அவசரமின்றி ஒழுங்கான செயல் திட்டத்துடன் தொடர்ந்து முன்னேறுங்கள்.`,
    reversedMainFmt: (name, reversed) =>
      `${name} தலைகீழாக வரும்போது, ${reversed} போன்ற தடைகள் ஆற்றலைத் தற்காலிகமாக மெதுவாக்கலாம்.`,
    reversedSecondFmt: () =>
      `அவசர முடிவுகளைத் தவிர்த்து, பழைய பழக்கங்களைச் சீரமைத்துத் தெளிவான கால வரம்புடன் அடுத்த அடியை எடுங்கள்.`,
    outcomeUpFmt: (name, kw) =>
      `எதிர்கால நிலையில் நேர் ${name} வருவது, ${kw} வழியாக நிலையான வளர்ச்சியையும் எதிர்பார்த்த பலனையும் உறுதி செய்கிறது.`,
    outcomeRevFmt: (name, revKw) =>
      `எதிர்கால நிலையில் தலைகீழ் ${name} தோன்றினால், ${revKw} ஆகியவற்றைச் சரிசெய்து கொண்டு நிதானமாகச் செயல்பட வேண்டும் என்பதை உணர்த்துகிறது.`,
    pastFmt: (name, kw) =>
      `கடந்த கால நிலையில் ${name}, நீங்கள் கடந்து வந்த ${kw} சார்ந்த அடிப்படை அனுபவங்களையும் கற்றல் பாடங்களையும் பிரதிபலிக்கிறது.`,
    presentFmt: (name, upright) =>
      `நிகழ்காலத்தில் ${name} தோன்றுவது, தற்போது ${upright} மீதான உங்கள் கவனமும் அன்றாட முயற்சியுமே அடுத்த கட்டத்தைத் தீர்மானிக்கும் என்பதைக் காட்டுகிறது.`,
    futureFmt: (name, kw, advice1) =>
      `எதிர்காலத்தில் ${name} அட்டையின் ${kw} சார்ந்த வாய்ப்புகள் விரிவடையும். ${advice1}`,
    loveSecondFmt: (name, reversed) =>
      `தலைகீழ் நிலையில் உறவுகளில் ${reversed} போன்ற சிக்கல்களைத் தவிர்க்க வெளிப்படையாகவும் பொறுமையாகவும் உரையாடுங்கள்.`,
    careerSecondFmt: (name, reversed) =>
      `பணியிடத்தில் ${reversed} குறித்த எச்சரிக்கையுடன், தெளிவான இலக்குகளை வகுத்துச் செயல்படுவது நல்ல பலனைத் தரும்.`,
    financeSecondFmt: (name, reversed) =>
      `பண விஷயங்களில் ${reversed} தவிர்த்து, திட்டமிட்ட சேமிப்பிலும் வரவு செலவு சமநிலையிலும் கவனம் செலுத்துங்கள்.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} சமநிலையின்மை அல்லது தலைகீழ் நிலையில் ${reversed} மன அழுத்தத்தை அதிகரிக்கலாம்; போதிய ஓய்வு அவசியம்.`,
    spiritualSecondFmt: (name, planet) =>
      `${planet} தன்மையுடன் இணைந்து, ${name} அட்டை அன்றாட வாழ்க்கையிலேயே ஆழ்ந்த விழிப்புணர்வையும் நிதானத்தையும் வளர்க்க உதவுகிறது.`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `நேர் நிலை ${name} உறுதியாக "ஆம் (Yes)" என்று கூறுகிறது — ${m} உங்களுக்குத் தெளிவான ஆதரவைத் தருகிறது.`
        : v === "no"
          ? `நேர் நிலை ${name} தற்போது "இல்லை (No)" என உணர்த்துகிறது — ${m} காரணமாக சற்று நிறுத்தி யோசிப்பது நல்லது.`
          : `நேர் நிலை ${name} "இருக்கலாம் (Maybe)" எனப் பதிலளிக்கிறது — ${m} சூழலில் சரியான நேரமும் முயற்சியும் முடிவைத் தீர்மானிக்கும்.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `தலைகீழ் ${name} மெல்ல "ஆம் (Yes)" நோக்கி நகர்கிறது, ஆனால் முதலில் ${m} நீங்க வேண்டும்.`
        : v === "no"
          ? `தலைகீழ் ${name} இப்போது "இல்லை (No)" எனக் காட்டுகிறது, ஏனெனில் ${m} தெளிவை மறைக்கிறது.`
          : `தலைகீழ் ${name} "இருக்கலாம் (Maybe)" குறிக்கிறது — ${m} சரி செய்த பின்னரே முடிவெடுக்கவும்.`,
    watchOutFmt: (revKw) =>
      `இன்று ${revKw} போன்ற தடைகளால் வேகம் குறையாமல், சிறிய உறுதியான அடிகளில் கவனம் செலுத்துங்கள்.`,
    adviceThirdFmt: (name, elem, planet) => `${name} அட்டையின் ${elem} மற்றும் ${planet} இயல்புக்கு ஏற்ப நிதானமாகச் செயல்படுங்கள்.`,
    promptThirdFmt: (name, essence) => `${name} உணர்த்தும் இந்தக் கருத்து என் தற்போதைய வாழ்வில் எங்கு பொருந்துகிறது: "${essence}"?`,
  },

  gu: {
    majorCardFmt: (n) => `${n}: મેજર આર્કાનાનું ${n + 1}મું કાર્ડ`,
    aceRootFmt: (el) => `એક્કો (Ace): ${el} તત્વનું મૂળ સ્વરૂપ`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit}નું રાજદરબારી કાર્ડ`,
    pipCardFmt: (n, suit) => `${n}: ${suit}નું અંક કાર્ડ`,
    reversedExtras: {
      major: ["અટકેલી ઊર્જા", "આંતરિક બોધ", "વિલંબ", "આત્મનિરીક્ષણ"],
      wands: ["વિખરાયેલું ધ્યાન", "સર્જનાત્મક અવરોધ", "ઉતાવળ", "થાક"],
      cups: ["ભાવનાત્મક અંતર", "સંકોચ", "મૂડ બદલાવ", "આંતરિક મંથન"],
      swords: ["માનસિક ધૂંધળાશ", "અતિવિચાર", "ગેરસમજ", "આત્મસંદેહ"],
      pentacles: ["નાણાકીય સાવચેતી", "ધીમી પ્રગતિ", "અતિશય કામ", "અસ્થિરતા"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) કાર્ડ રાઇડર–વેઇટ–સ્મિથ પ્રતીકો, ${elem} તત્વની ઊર્જા અને ${zodiac} રાશિમાં ${planet} ગ્રહના પ્રભાવ સાથે સમજાવવામાં આવ્યું છે.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}નું ${name} કાર્ડ ${elem} તત્વ અને ${planet} (${zodiac}) સાથે જોડાયેલું છે. ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} સીધું (Upright) આવે ત્યારે ${upright} સ્પષ્ટ રીતે પ્રગટ થાય છે. ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `સ્થિર અને સમજદારીભર્યું પગલું ભરવાથી આ કાર્ડની સકારાત્મક શક્તિ પૂર્ણ ખીલે છે. ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} ઊંધું (Reversed) આવે ત્યારે ${reversed} દર્શાવે છે, જ્યાં ઊર્જા બહાર આવવાને બદલે અંદર અટવાઈ શકે છે.`,
    reversedSecondFmt: (name, essence) =>
      `ઉતાવળ કર્યા વિના થોભો અને આ મુખ્ય બોધને યાદ રાખો: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ભવિષ્યના સ્થાને સીધું ${name} ${kw} દ્વારા પ્રગતિનો સ્પષ્ટ માર્ગ ખોલે છે. ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ભવિષ્યના સ્થાને ઊંધું ${name} ગતિ ધીમી કરી શકે છે અને ${revKw} સુધારવાની જરૂર દર્શાવે છે.`,
    pastFmt: (name, essence) => `ભૂતકાળમાં ${name} એ વર્તમાન પરિસ્થિતિનો પાયો નાખ્યો છે: ${essence}`,
    presentFmt: (name, upright) => `વર્તમાનમાં ${name} ની મુખ્ય ઊર્જા સક્રિય છે: ${upright}.`,
    futureFmt: (name, kw, advice1) => `આગળ જતાં ${kw} ની અસર વધશે. ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `ઊંધું ${name} (${elem} તત્વ) સંબંધોમાં ${reversed} ટાળીને સ્પષ્ટ અને સાચો સંવાદ રાખવા જણાવે છે.`,
    careerSecondFmt: (name, reversed) =>
      `ઊંધી સ્થિતિમાં કાર્યક્ષેત્રે ${reversed} પ્રત્યે સાવધ રહો અને ઉતાવળે નિર્ણય ન લો.`,
    financeSecondFmt: (name, reversed) =>
      `ઊંધું કાર્ડ નાણાંમાં ${reversed} થી બચીને બજેટ સંતુલિત રાખવાનો સંકેત આપે છે.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} તત્વના અસંતુલન કે ઊંધી સ્થિતિમાં ${reversed} તણાવ વધારી શકે છે; પૂરતો આરામ લો.`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} ના પ્રભાવથી ${name} શીખવે છે કે ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `સીધું ${name} સ્પષ્ટ "હા (Yes)" દર્શાવે છે — ${m} તમને વિશ્વાસથી આગળ વધવાનો સંકેત આપે છે.`
        : v === "no"
          ? `સીધું ${name} હાલ પૂરતું "ના (No)" સૂચવે છે — ${m} ને કારણે નિર્ણય લેતા પહેલા રોકાઈને વિચારવું જરૂરી છે.`
          : `સીધું ${name} "કદાચ (Maybe)" જવાબ આપે છે — ${m} વચ્ચે યોગ્ય સમય અને સ્પષ્ટ પગલાં પર પરિણામ આધારિત રહેશે.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `ઊંધું ${name} ધીમે ધીમે "હા (Yes)" તરફ ખૂલે છે, જો ${m} નો અવરોધ શાંત કરવામાં આવે.`
        : v === "no"
          ? `ઊંધું ${name} અત્યારે "ના (No)" દર્શાવે છે કારણ કે ${m} સ્પષ્ટતાને અવરોધે છે.`
          : `ઊંધું ${name} "કદાચ (Maybe)" સૂચવે છે — ${m} સુધાર્યા પછી જ અંતિમ નિર્ણય લો.`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ધ્યાન રાખો કે ${reversed} આજે તમારું સંતુલન ન બગાડે.`,
    adviceThirdFmt: (name, elem, planet) => `${name} ના ${elem} તત્વ અને ${planet} ના ગુણ પ્રમાણે શાંત અને સમજદાર પગલું લો.`,
    promptThirdFmt: (name, essence) => `${name} નો આ મૂળ સંદેશ મારા આજના જીવનમાં ક્યાં લાગુ પડે છે: "${essence}"?`,
  },

  kn: {
    majorCardFmt: (n) => `${n}: ಮೇಜರ್ ಆರ್ಕಾನಾದ ${n + 1}ನೇ ಕಾರ್ಡ್`,
    aceRootFmt: (el) => `ಏಸ್ (Ace): ${el} ತತ್ವದ ಮೂಲ ಶಕ್ತಿ`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} ದರ್ಬಾರ್ ಕಾರ್ಡ್`,
    pipCardFmt: (n, suit) => `${n}: ${suit} ಸಂಖ್ಯಾ ಕಾರ್ಡ್`,
    reversedExtras: {
      major: ["ತಡೆಹಿಡಿದ ಶಕ್ತಿ", "ಆಂತರಿಕ ಪಾಠ", "ವಿಳಂಬ", "ಆತ್ಮಾವಲೋಕನ"],
      wands: ["ಚದುರಿದ ಗಮನ", "ಸೃಜನಾತ್ಮಕ ಅಡೆತಡೆ", "ಆತುರ", "ಆಯಾಸ"],
      cups: ["ಭಾವನಾತ್ಮಕ ಅಂತರ", "ಹಿಂಜರಿಕೆ", "ಮನಸ್ಥಿತಿ ಬದಲಾವಣೆ", "ಆಂತರಿಕ ಚಿಂತನೆ"],
      swords: ["ಮಾನಸಿಕ ಗೊಂದಲ", "ಅತಿ ಆಲೋಚನೆ", "ತಪ್ಪು ತಿಳುವಳಿಕೆ", "ಆತ್ಮಸಂದೇಹ"],
      pentacles: ["ಆರ್ಥಿಕ ಎಚ್ಚರಿಕೆ", "ನಿಧಾನ ಪ್ರಗತಿ", "ಅತಿಯಾದ ಶ್ರಮ", "ಅಸ್ಥಿರತೆ"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) ಕಾರ್ಡನ್ನು ರೈಡರ್–ವೇಟ್–ಸ್ಮಿತ್ ಸಂಕೇತಗಳು, ${elem} ತತ್ವದ ಚಲನೆ ಮತ್ತು ${zodiac} ರಾಶಿಯಲ್ಲಿ ${planet} ಗ್ರಹದ ಪ್ರಭಾವದೊಂದಿಗೆ ವಿವರಿಸಲಾಗಿದೆ.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}ಗೆ ಸೇರಿದ ${name} ಕಾರ್ಡ್ ${elem} ತತ್ವ ಮತ್ತು ${planet} (${zodiac}) ನೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿದೆ. ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} ನೇರವಾಗಿ (Upright) ಬಂದಾಗ ${upright} ಸ್ಪಷ್ಟವಾಗಿ ಗೋಚರಿಸುತ್ತದೆ. ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `ಸ್ಥಿರ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಹೆಜ್ಜೆ ಇಟ್ಟಾಗ ಈ ಕಾರ್ಡ್‌ನ ಶುಭ ಫಲವು ಪೂರ್ಣವಾಗಿ ಪ್ರಕಟವಾಗುತ್ತದೆ. ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} ತಲೆಕೆಳಗಾಗಿ (Reversed) ಬಂದಾಗ ${reversed} ಸೂಚಿಸುತ್ತದೆ; ಶಕ್ತಿ ಹೊರಹೊಮ್ಮದೆ ಒಳಗೆ ಸಿಲುಕಿಕೊಳ್ಳಬಹುದು.`,
    reversedSecondFmt: (name, essence) =>
      `ಆತುರಪಡದೆ ಸ್ವಲ್ಪ ವಿರಾಮ ತೆಗೆದುಕೊಂಡು ಈ ಮುಖ್ಯ ಸತ್ಯವನ್ನು ಸ್ಮರಿಸಿ: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ಭವಿಷ್ಯದ ಸ್ಥಾನದಲ್ಲಿ ನೇರ ${name} ${kw} ಮೂಲಕ ಸಕಾರಾತ್ಮಕ ಪ್ರಗತಿಗೆ ದಾರಿ ಮಾಡಿಕೊಡುತ್ತದೆ. ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ಭವಿಷ್ಯದ ಸ್ಥಾನದಲ್ಲಿ ತಲೆಕೆಳಗಾದ ${name} ವೇಗವನ್ನು ನಿಧಾನಗೊಳಿಸಿ ${revKw} ಅಂಶಗಳನ್ನು ಸರಿಪಡಿಸಲು ಸೂಚಿಸುತ್ತದೆ.`,
    pastFmt: (name, essence) => `ಭೂತಕಾಲದಲ್ಲಿ ${name} ಪ್ರಸ್ತುತ ಪರಿಸ್ಥಿತಿಗೆ ಬುನಾದಿ ಹಾಕಿದೆ: ${essence}`,
    presentFmt: (name, upright) => `ವರ್ತಮಾನದಲ್ಲಿ ${name} ಕಾರ್ಡ್‌ನ ಮುಖ್ಯ ಶಕ್ತಿ ಸಕ್ರಿಯವಾಗಿದೆ: ${upright}.`,
    futureFmt: (name, kw, advice1) => `ಮುಂದಿನ ದಿನಗಳಲ್ಲಿ ${kw} ಪ್ರಭಾವ ಹೆಚ್ಚಾಗಲಿದೆ. ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `ತಲೆಕೆಳಗಾದ ${name} (${elem} ತತ್ವ) ಪ್ರೀತಿಯಲ್ಲಿ ${reversed} ತಪ್ಪಿಸಿ ಪ್ರಾಮಾಣಿಕವಾಗಿ ಮಾತನಾಡಲು ತಿಳಿಸುತ್ತದೆ.`,
    careerSecondFmt: (name, reversed) =>
      `ತಲೆಕೆಳಗಾದಾಗ ವೃತ್ತಿಯಲ್ಲಿ ${reversed} ಬಗ್ಗೆ ಎಚ್ಚರವಿರಲಿ ಮತ್ತು ತರಾತುರಿಯಲ್ಲಿ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ.`,
    financeSecondFmt: (name, reversed) =>
      `ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್ ಹಣಕಾಸಿನಲ್ಲಿ ${reversed} ತಪ್ಪಿಸಿ ಬಜೆಟ್ ಸಮತೋಲನ ಕಾಯ್ದುಕೊಳ್ಳಲು ಸೂಚಿಸುತ್ತದೆ.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} ತತ್ವದ ಅಸಮತೋಲನ ಅಥವಾ ತಲೆಕೆಳಗಾದ ಸ್ಥಿತಿಯಲ್ಲಿ ${reversed} ಒತ್ತಡ ಹೆಚ್ಚಿಸಬಹುದು; ವಿಶ್ರಾಂತಿಗೆ ಗಮನ ನೀಡಿ.`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} ಪ್ರಭಾವದೊಂದಿಗೆ ${name} ಕಲಿಸುವ ಆಧ್ಯಾತ್ಮಿಕ ಪಾಠ: ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `ನೇರ ${name} ಸ್ಪಷ್ಟವಾಗಿ "ಹೌದು (Yes)" ಸೂಚಿಸುತ್ತದೆ — ${m} ನಿಮ್ಮ ಮುನ್ನಡೆಗೆ ಬಲ ನೀಡುತ್ತದೆ.`
        : v === "no"
          ? `ನೇರ ${name} ಸದ್ಯಕ್ಕೆ "ಇಲ್ಲ (No)" ಎನ್ನುತ್ತದೆ — ${m} ಕಾರಣದಿಂದ ನಿರ್ಧಾರಕ್ಕೂ ಮುನ್ನ ತಾಳ್ಮೆಯಿಂದ ಪರೀಕ್ಷಿಸಿ.`
          : `ನೇರ ${name} "ಬಹುಶಃ (Maybe)" ಉತ್ತರ ನೀಡುತ್ತದೆ — ${m} ನಡುವೆ ಸರಿಯಾದ ಸಮಯ ಮತ್ತು ಸ್ಪಷ್ಟತೆಯ ಮೇಲೆ ಫಲಿತಾಂಶ ನಿಂತಿದೆ.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `ತಲೆಕೆಳಗಾದ ${name} ನಿಧಾನವಾಗಿ "ಹೌದು (Yes)" ಕಡೆಗೆ ತಿರುಗುತ್ತದೆ, ಆದರೆ ಮೊದಲು ${m} ನಿವಾರಣೆಯಾಗಬೇಕು.`
        : v === "no"
          ? `ತಲೆಕೆಳಗಾದ ${name} ಈಗ "ಇಲ್ಲ (No)" ಸೂಚಿಸುತ್ತದೆ ಏಕೆಂದರೆ ${m} ಸ್ಪಷ್ಟತೆಯನ್ನು ಮರೆಮಾಡುತ್ತಿದೆ.`
          : `ತಲೆಕೆಳಗಾದ ${name} "ಬಹುಶಃ (Maybe)" ತೋರಿಸುತ್ತದೆ — ${m} ಸರಿಪಡಿಸಿದ ನಂತರವೇ ಅಂತಿಮ ಹೆಜ್ಜೆ ಇಡಿ.`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ಇಂದು ${reversed} ನಿಮ್ಮ ಸಮತೋಲನವನ್ನು ಕದಡದಂತೆ ಜಾಗ್ರತೆ ವಹಿಸಿ.`,
    adviceThirdFmt: (name, elem, planet) => `${name} ಕಾರ್ಡ್‌ನ ${elem} ಮತ್ತು ${planet} ಗುಣಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಶಾಂತವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿ.`,
    promptThirdFmt: (name, essence) => `${name} ನೀಡುವ ಈ ಮುಖ್ಯ ಸಂದೇಶ ನನ್ನ ಇಂದಿನ ಜೀವನದಲ್ಲಿ ಎಲ್ಲಿ ಅನ್ವಯವಾಗುತ್ತದೆ: "${essence}"?`,
  },

  ml: {
    majorCardFmt: (n) => `${n}: മേജർ അർക്കാനയിലെ ${n + 1}-ാം കാർഡ്`,
    aceRootFmt: (el) => `ഏസ് (Ace): ${el} തത്വത്തിന്റെ മൂലശക്തി`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} കോർട്ട് കാർഡ്`,
    pipCardFmt: (n, suit) => `${n}: ${suit} സംഖ്യാ കാർഡ്`,
    reversedExtras: {
      major: ["തടസ്സപ്പെട്ട ഊർജ്ജം", "ആന്തരിക പാഠം", "കാലതാമസം", "ആത്മപരിശോധന"],
      wands: ["ചിതറിയ ശ്രദ്ധ", "സർഗ്ഗാത്മക തടസ്സം", "തിടുക്കം", "ക്ഷീണം"],
      cups: ["വൈകാരിക അകലം", "മടി", "മാനസികാവസ്ഥാ മാറ്റം", "ഉള്ളിലെ ചിന്ത"],
      swords: ["മാനസിക ആശയക്കുഴപ്പം", "അമിതചിന്ത", "തെറ്റിദ്ധാരണ", "ആത്മസന്ദേഹം"],
      pentacles: ["സാമ്പത്തിക ജാഗ്രത", "മന്ദഗതി", "അമിതാധ്വാനം", "അസ്ഥിരത"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) കാർഡ് റൈഡർ–വെയ്റ്റ്–സ്മിത്ത് പ്രതീകങ്ങൾ, ${elem} തത്വത്തിന്റെ ഒഴുക്ക്, ${zodiac} രാശിയിലെ ${planet} സ്വാധീനം എന്നിവയിലൂടെ വിശദീകരിക്കുന്നു.`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}-ൽ ഉൾപ്പെടുന്ന ${name} കാർഡ് ${elem} തത്വവുമായും ${planet} (${zodiac})-യുമായും ബന്ധപ്പെട്ടിരിക്കുന്നു. ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} നേരെയായി (Upright) വരുമ്പോൾ ${upright} വ്യക്തമായി പ്രകടമാകുന്നു. ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `വ്യക്തവും പ്രായോഗികവുമായ നീക്കത്തിലൂടെ ഈ കാർഡിന്റെ ശുഭഫലം പൂർണ്ണമായി ലഭിക്കും. ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} തലതിരിഞ്ഞ് (Reversed) വരുമ്പോൾ ${reversed} സൂചിപ്പിക്കുന്നു; ഊർജ്ജം പുറത്തേക്ക് വരാതെ ഉള്ളിൽ തങ്ങിനിൽക്കാം.`,
    reversedSecondFmt: (name, essence) =>
      `തിടുക്കം കൂട്ടാതെ ശാന്തമായി ചിന്തിച്ച് ഈ അടിസ്ഥാന പാഠം ഓർക്കുക: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ഭാവി സ്ഥാനത്ത് നേരെയുള്ള ${name} ${kw} വഴി വ്യക്തമായ പുരോഗതി കൊണ്ടുവരുന്നു. ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ഭാവി സ്ഥാനത്ത് തലതിരിഞ്ഞ ${name} വേഗത കുറയ്ക്കുകയും ${revKw} പരിഹരിക്കേണ്ടതിന്റെ ആവശ്യകത കാണിക്കുകയും ചെയ്യുന്നു.`,
    pastFmt: (name, essence) => `ഭൂതകാലത്തിൽ ${name} ഇപ്പോഴത്തെ അവസ്ഥയ്ക്ക് അടിത്തറയിട്ടു: ${essence}`,
    presentFmt: (name, upright) => `വർത്തമാനകാലത്ത് ${name} കാർഡിന്റെ പ്രധാന ഊർജ്ജം സജീവമാണ്: ${upright}.`,
    futureFmt: (name, kw, advice1) => `വരാനിരിക്കുന്ന സമയത്ത് ${kw} സ്വാധീനം വർദ്ധിക്കും. ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `തലതിരിഞ്ഞ ${name} (${elem} തത്വം) ബന്ധങ്ങളിൽ ${reversed} ഒഴിവാക്കി സത്യസന്ധമായി സംസാരിക്കാൻ നിർദ്ദേശിക്കുന്നു.`,
    careerSecondFmt: (name, reversed) =>
      `തലതിരിഞ്ഞ നിലയിൽ ജോലിസ്ഥലത്ത് ${reversed} ശ്രദ്ധിക്കുകയും തിടുക്കത്തിലുള്ള തീരുമാനങ്ങൾ ഒഴിവാക്കുകയും ചെയ്യുക.`,
    financeSecondFmt: (name, reversed) =>
      `തലതിരിഞ്ഞ കാർഡ് സാമ്പത്തികത്തിൽ ${reversed} ഒഴിവാക്കി ബജറ്റ് കൃത്യമായി പാലിക്കാൻ ഓർമ്മിപ്പിക്കുന്നു.`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} തത്വത്തിലെ അസന്തുലിതാവസ്ഥയോ തലതിരിഞ്ഞ അവസ്ഥയോ ${reversed} സമ്മർദ്ദം കൂട്ടാം; മതിയായ വിശ്രമം എടുക്കുക.`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet}-ന്റെ സ്വാധീനത്തിൽ ${name} നൽകുന്ന ആത്മീയ പാഠം: ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `നേരെയുള്ള ${name} വ്യക്തമായി "അതെ (Yes)" സൂചിപ്പിക്കുന്നു — ${m} നിങ്ങളെ ആത്മവിശ്വാസത്തോടെ മുന്നോട്ട് നയിക്കുന്നു.`
        : v === "no"
          ? `നേരെയുള്ള ${name} ഇപ്പോൾ "ഇല്ല (No)" എന്ന് പറയുന്നു — ${m} കാരണം തീരുമാനമെടുക്കും മുമ്പ് അല്പം കാത്തിരിക്കുക.`
          : `നേരെയുള്ള ${name} "ഒരുപക്ഷേ (Maybe)" സൂചിപ്പിക്കുന്നു — ${m} ഇടയിൽ ശരിയായ സമയവും വ്യക്തതയും ഫലത്തെ നിർണ്ണയിക്കും.`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `തലതിരിഞ്ഞ ${name} പതിയെ "അതെ (Yes)" ലേക്ക് തുറക്കുന്നു, പക്ഷെ ആദ്യം ${m} നീങ്ങണം.`
        : v === "no"
          ? `തലതിരിഞ്ഞ ${name} ഇപ്പോൾ "ഇല്ല (No)" കാണിക്കുന്നു, കാരണം ${m} വ്യക്തത തടസ്സപ്പെടുത്തുന്നു.`
          : `തലതിരിഞ്ഞ ${name} "ഒരുപക്ഷേ (Maybe)" സൂചിപ്പിക്കുന്നു — ${m} തിരുത്തിയ ശേഷമേ അന്തിമ നീക്കം നടത്താവൂ.`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ഇന്ന് ${reversed} നിങ്ങളുടെ സമാധാനം കെടുത്താതിരിക്കാൻ ശ്രദ്ധിക്കുക.`,
    adviceThirdFmt: (name, elem, planet) => `${name} കാർഡിന്റെ ${elem}, ${planet} ഗുണങ്ങൾക്ക് അനുസരിച്ച് ശാന്തമായി പ്രവർത്തിക്കുക.`,
    promptThirdFmt: (name, essence) => `${name} പറയുന്ന ഈ പ്രധാന സന്ദേശം എന്റെ ഇപ്പോഴത്തെ ജീവിതത്തിൽ എവിടെ ബാധകമാണ്: "${essence}"?`,
  },

  pa: {
    majorCardFmt: (n) => `${n}: ਮੇਜਰ ਆਰਕਾਨਾ ਦਾ ${n + 1}ਵਾਂ ਕਾਰਡ`,
    aceRootFmt: (el) => `ਇੱਕਾ (Ace): ${el} ਤੱਤ ਦਾ ਮੂਲ ਰੂਪ`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit} ਦਾ ਦਰਬਾਰੀ ਕਾਰਡ`,
    pipCardFmt: (n, suit) => `${n}: ${suit} ਦਾ ਅੰਕ ਕਾਰਡ`,
    reversedExtras: {
      major: ["ਰੁਕੀ ਊਰਜਾ", "ਅੰਦਰੂਨੀ ਸਬਕ", "ਦੇਰੀ", "ਆਤਮ-ਚਿੰਤਨ"],
      wands: ["ਬਿਖਰਿਆ ਧਿਆਨ", "ਰਚਨਾਤਮਕ ਰੁਕਾਵਟ", "ਕਾਹਲੀ", "ਥਕਾਵਟ"],
      cups: ["ਭਾਵਨਾਤਮਕ ਦੂਰੀ", "ਝਿਜਕ", "ਮਨ ਦੀ ਅਸਥਿਰਤਾ", "ਅੰਦਰੂਨੀ ਸੋਚ"],
      swords: ["ਮਾਨਸਿਕ ਧੁੰਦ", "ਬੇਲੋੜੀ ਸੋਚ", "ਗਲਤਫਹਿਮੀ", "ਆਤਮ-ਸ਼ੱਕ"],
      pentacles: ["ਆਰਥਿਕ ਸਾਵਧਾਨੀ", "ਹੌਲੀ ਤਰੱਕੀ", "ਜ਼ਿਆਦਾ ਮਿਹਨਤ", "ਅਸਥਿਰਤਾ"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) ਕਾਰਡ ਰਾਈਡਰ–ਵੇਟ–ਸਮਿਥ ਚਿੰਨ੍ਹਾਂ, ${elem} ਤੱਤ ਦੀ ਊਰਜਾ ਅਤੇ ${zodiac} ਰਾਸ਼ੀ ਵਿੱਚ ${planet} ਗ੍ਰਹਿ ਦੇ ਪ੍ਰਭਾਵ ਨਾਲ ਸਮਝਾਇਆ ਗਿਆ ਹੈ।`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""} ਨਾਲ ਸਬੰਧਤ ${name} ਕਾਰਡ ${elem} ਤੱਤ ਅਤੇ ${planet} (${zodiac}) ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ। ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} ਸਿੱਧਾ (Upright) ਆਉਣ 'ਤੇ ${upright} ਨੂੰ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ ਦਿਖਾਉਂਦਾ ਹੈ। ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `ਸੰਤੁਲਿਤ ਅਤੇ ਠੋਸ ਕਦਮ ਚੁੱਕਣ ਨਾਲ ਇਸ ਕਾਰਡ ਦੀ ਸ਼ੁਭ ਊਰਜਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖਿੜਦੀ ਹੈ। ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} ਉਲਟਾ (Reversed) ਆਉਣ 'ਤੇ ${reversed} ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਜਿੱਥੇ ਊਰਜਾ ਬਾਹਰ ਨਿਕਲਣ ਦੀ ਬਜਾਏ ਅੰਦਰ ਅਟਕੀ ਰਹਿ ਸਕਦੀ ਹੈ।`,
    reversedSecondFmt: (name, essence) =>
      `ਕਾਹਲੀ ਕੀਤੇ ਬਿਨਾਂ ਥੋੜ੍ਹਾ ਰੁਕੋ ਅਤੇ ਇਸ ਮੁੱਖ ਸਬਕ ਨੂੰ ਯਾਦ ਰੱਖੋ: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ਭਵਿੱਖ ਸਥਾਨ ਵਿੱਚ ਸਿੱਧਾ ${name} ${kw} ਰਾਹੀਂ ਅੱਗੇ ਵਧਣ ਦਾ ਸਪਸ਼ਟ ਰਾਹ ਖੋਲ੍ਹਦਾ ਹੈ। ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ਭਵਿੱਖ ਸਥਾਨ ਵਿੱਚ ਉਲਟਾ ${name} ਰਫ਼ਤਾਰ ਹੌਲੀ ਕਰ ਸਕਦਾ ਹੈ ਅਤੇ ${revKw} ਨੂੰ ਸੁਧਾਰਨ ਦੀ ਲੋੜ ਦਿਖਾਉਂਦਾ ਹੈ।`,
    pastFmt: (name, essence) => `ਭੂਤਕਾਲ ਵਿੱਚ ${name} ਨੇ ਮੌਜੂਦਾ ਹਾਲਾਤਾਂ ਦੀ ਨੀਂਹ ਰੱਖੀ: ${essence}`,
    presentFmt: (name, upright) => `ਵਰਤਮਾਨ ਵਿੱਚ ${name} ਦੀ ਮੁੱਖ ਊਰਜਾ ਸਰਗਰਮ ਹੈ: ${upright}।`,
    futureFmt: (name, kw, advice1) => `ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਵਿੱਚ ${kw} ਦਾ ਅਸਰ ਵਧੇਗਾ। ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `ਉਲਟਾ ${name} (${elem} ਤੱਤ) ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ${reversed} ਤੋਂ ਬਚ ਕੇ ਸਪਸ਼ਟ ਅਤੇ ਸੱਚੀ ਗੱਲਬਾਤ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੰਦਾ ਹੈ।`,
    careerSecondFmt: (name, reversed) =>
      `ਉਲਟੀ ਸਥਿਤੀ ਵਿੱਚ ਕੰਮਕਾਜ 'ਚ ${reversed} ਪ੍ਰਤੀ ਸੁਚੇਤ ਰਹੋ ਅਤੇ ਕਾਹਲੀ ਵਿੱਚ ਵੱਡੇ ਫੈਸਲੇ ਨਾ ਲਓ।`,
    financeSecondFmt: (name, reversed) =>
      `ਉਲਟਾ ਕਾਰਡ ਪੈਸਿਆਂ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ${reversed} ਤੋਂ ਬਚਣ ਅਤੇ ਬਜਟ ਸਹੀ ਰੱਖਣ ਦਾ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ।`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} ਤੱਤ ਦੇ ਅਸੰਤੁਲਨ ਜਾਂ ਉਲਟੇ ਪ੍ਰਭਾਵ ਵਿੱਚ ${reversed} ਤਣਾਅ ਵਧਾ ਸਕਦਾ ਹੈ; ਪੂਰਾ ਆਰਾਮ ਜ਼ਰੂਰੀ ਹੈ।`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet} ਦੇ ਪ੍ਰਭਾਵ ਨਾਲ ${name} ਸਿਖਾਉਂਦਾ ਹੈ ਕਿ ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `ਸਿੱਧਾ ${name} ਸਾਫ਼ ਤੌਰ 'ਤੇ "ਹਾਂ (Yes)" ਦਰਸਾਉਂਦਾ ਹੈ — ${m} ਤੁਹਾਨੂੰ ਭਰੋਸੇ ਨਾਲ ਅੱਗੇ ਵਧਣ ਦਾ ਸਮਰਥਨ ਦਿੰਦਾ ਹੈ।`
        : v === "no"
          ? `ਸਿੱਧਾ ${name} ਫਿਲਹਾਲ "ਨਾਂਹ (No)" ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ — ${m} ਕਾਰਨ ਫੈਸਲੇ ਤੋਂ ਪਹਿਲਾਂ ਰੁਕ ਕੇ ਸੋਚਣਾ ਬਿਹਤਰ ਹੈ।`
          : `ਸਿੱਧਾ ${name} "ਸ਼ਾਇਦ (Maybe)" ਜਵਾਬ ਦਿੰਦਾ ਹੈ — ${m} ਦੇ ਵਿੱਚ ਸਹੀ ਸਮੇਂ ਅਤੇ ਸਪਸ਼ਟ ਕਦਮ 'ਤੇ ਨਤੀਜਾ ਨਿਰਭਰ ਕਰੇਗਾ।`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `ਉਲਟਾ ${name} ਹੌਲੀ-ਹੌਲੀ "ਹਾਂ (Yes)" ਵੱਲ ਖੁੱਲ੍ਹਦਾ ਹੈ, ਬਸ਼ਰਤੇ ${m} ਦੀ ਰੁਕਾਵਟ ਦੂਰ ਹੋਵੇ।`
        : v === "no"
          ? `ਉਲਟਾ ${name} ਇਸ ਵੇਲੇ "ਨਾਂਹ (No)" ਦਿਖਾਉਂਦਾ ਹੈ ਕਿਉਂਕਿ ${m} ਸਪਸ਼ਟਤਾ ਵਿੱਚ ਰੁਕਾਵਟ ਪਾ ਰਿਹਾ ਹੈ।`
          : `ਉਲਟਾ ${name} "ਸ਼ਾਇਦ (Maybe)" ਦਰਸਾਉਂਦਾ ਹੈ — ${m} ਸੁਧਾਰਨ ਤੋਂ ਬਾਅਦ ਹੀ ਅਗਲਾ ਕਦਮ ਚੁੱਕੋ।`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ਧਿਆਨ ਰੱਖੋ ਕਿ ${reversed} ਅੱਜ ਤੁਹਾਡਾ ਸੰਤੁਲਨ ਨਾ ਵਿਗਾੜੇ।`,
    adviceThirdFmt: (name, elem, planet) => `${name} ਦੇ ${elem} ਤੱਤ ਅਤੇ ${planet} ਗੁਣ ਅਨੁਸਾਰ ਸ਼ਾਂਤ ਅਤੇ ਸਹੀ ਕਦਮ ਚੁੱਕੋ।`,
    promptThirdFmt: (name, essence) => `${name} ਦਾ ਇਹ ਮੁੱਖ ਸੁਨੇਹਾ ਮੇਰੀ ਮੌਜੂਦਾ ਜ਼ਿੰਦਗੀ ਵਿੱਚ ਕਿੱਥੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ: "${essence}"?`,
  },

  or: {
    majorCardFmt: (n) => `${n}: ମେଜର୍ ଆର୍କାନାର ${n + 1}ତମ କାର୍ଡ`,
    aceRootFmt: (el) => `ଏକ୍କା (Ace): ${el} ତତ୍ତ୍ୱର ମୂଳ ରୂପ`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit}ର ଦରବାରୀ କାର୍ଡ`,
    pipCardFmt: (n, suit) => `${n}: ${suit}ର ସଂଖ୍ୟା କାର୍ଡ`,
    reversedExtras: {
      major: ["ଅବରୋଧ ଶକ୍ତି", "ଆନ୍ତରିକ ଶିକ୍ଷା", "ବିଳମ୍ବ", "ଆତ୍ମସମୀକ୍ଷା"],
      wands: ["ବିକ୍ଷିପ୍ତ ଧ୍ୟାନ", "ସୃଜନଶୀଳ ବାଧା", "ତରବରିଆ", "କ୍ଳାନ୍ତି"],
      cups: ["ଭାବନାତ୍ମକ ଦୂରତା", "ସଙ୍କୋଚ", "ମନର ଅସ୍ଥିରତା", "ଅନ୍ତର୍ମୁଖୀ ଭାବନା"],
      swords: ["ମାନସିକ ଦ୍ୱନ୍ଦ୍ୱ", "ଅତ୍ୟଧିକ ଚିନ୍ତା", "ଭୁଲ୍ ବୁଝାମଣା", "ଆତ୍ମସନ୍ଦେହ"],
      pentacles: ["ଆର୍ଥିକ ସତର୍କତା", "ଧୀର ଉନ୍ନତି", "ଅତ୍ୟଧିକ ଶ୍ରମ", "ଅସ୍ଥିରତା"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) କାର୍ଡ ରାଇଡର୍–ୱେଟ୍–ସ୍ମିଥ୍ ପ୍ରତୀକ, ${elem} ତତ୍ତ୍ୱର ଗତି ଏବଂ ${zodiac} ରାଶିରେ ${planet} ଗ୍ରହର ପ୍ରଭାବ ଆଧାରରେ ବ୍ୟାଖ୍ୟା କରାଯାଇଛି।`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}ର ${name} କାର୍ଡ ${elem} ତତ୍ତ୍ୱ ଏବଂ ${planet} (${zodiac}) ସହିତ ଜଡ଼ିତ। ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} ସିଧା (Upright) ଆସିଲେ ${upright} ସ୍ପଷ୍ଟ ଭାବରେ ପ୍ରକାଶ ପାଏ। ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `ସ୍ଥିର ଏବଂ ବାସ୍ତବବାଦୀ ପଦକ୍ଷେପ ନେଲେ ଏହି କାର୍ଡର ଶୁଭ ଫଳ ପୂର୍ଣ୍ଣ ମିଳିଥାଏ। ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} ଓଲଟା (Reversed) ଆସିଲେ ${reversed} ସୂଚାଏ, ଯେଉଁଠି ଶକ୍ତି ବାହାରକୁ ନ ଆସି ଭିତରେ ଅଟକି ରହିପାରେ।`,
    reversedSecondFmt: (name, essence) =>
      `ତରବରିଆ ନ ହୋଇ ଟିକିଏ ଅଟକନ୍ତୁ ଏବଂ ଏହି ମୂଳ ଶିକ୍ଷା ମନେରଖନ୍ତୁ: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ଭବିଷ୍ୟତ ସ୍ଥାନରେ ସିଧା ${name} ${kw} ମାଧ୍ୟମରେ ଉନ୍ନତିର ବାଟ ଖୋଲିଦିଏ। ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ଭବିଷ୍ୟତ ସ୍ଥାନରେ ଓଲଟା ${name} ଗତିକୁ ଧୀର କରିପାରେ ଏବଂ ${revKw} ସୁଧାରିବାର ଆବଶ୍ୟକତା ଦର୍ଶାଏ।`,
    pastFmt: (name, essence) => `ଅତୀତରେ ${name} ବର୍ତ୍ତମାନ ପରିସ୍ଥିତିର ମୂଳଦୁଆ ପକାଇଛି: ${essence}`,
    presentFmt: (name, upright) => `ବର୍ତ୍ତମାନ ${name} କାର୍ଡର ମୁଖ୍ୟ ଶକ୍ତି ସକ୍ରିୟ ଅଛି: ${upright}।`,
    futureFmt: (name, kw, advice1) => `ଆଗାମୀ ସମୟରେ ${kw}ର ପ୍ରଭାବ ବଢ଼ିବ। ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `ଓଲଟା ${name} (${elem} ତତ୍ତ୍ୱ) ସମ୍ପର୍କରେ ${reversed} ଏଡ଼ାଇ ସତ୍ୟ ଓ ଖୋଲା କଥାବାର୍ତ୍ତା କରିବାକୁ ପରାମର୍ଶ ଦିଏ।`,
    careerSecondFmt: (name, reversed) =>
      `ଓଲଟା ସ୍ଥିତିରେ କର୍ମକ୍ଷେତ୍ରରେ ${reversed} ପ୍ରତି ସତର୍କ ରୁହନ୍ତୁ ଏବଂ ତରବରିଆ ନିଷ୍ପତ୍ତି ନିଅନ୍ତୁ ନାହିଁ।`,
    financeSecondFmt: (name, reversed) =>
      `ଓଲଟା କାର୍ଡ ଅର୍ଥନୀତିରେ ${reversed}ରୁ ଦୂରେଇ ରହି ବଜେଟ୍ ସନ୍ତୁଳିତ ରଖିବାକୁ ସୂଚାଏ।`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} ତତ୍ତ୍ୱର ଅସନ୍ତୁଳନ କିମ୍ବା ଓଲଟା ସ୍ଥିତିରେ ${reversed} ଚାପ ବଢ଼ାଇପାରେ; ପର୍ଯ୍ୟାପ୍ତ ବିଶ୍ରାମ ନିଅନ୍ତୁ।`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet}ର ପ୍ରଭାବରେ ${name} ଶିଖାଏ ଯେ ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `ସିଧା ${name} ସ୍ପଷ୍ଟ ଭାବରେ "ହଁ (Yes)" ସୂଚାଏ — ${m} ଆପଣଙ୍କୁ ବିଶ୍ୱାସର ସହ ଆଗକୁ ବଢ଼ିବାକୁ ସମର୍ଥନ କରେ।`
        : v === "no"
          ? `ସିଧା ${name} ବର୍ତ୍ତମାନ ପାଇଁ "ନା (No)" ଦର୍ଶାଏ — ${m} କାରଣରୁ ନିଷ୍ପତ୍ତି ନେବା ପୂର୍ବରୁ ଅଟକି ପରୀକ୍ଷା କରନ୍ତୁ।`
          : `ସିଧା ${name} "ହୁଏତ (Maybe)" ଉତ୍ତର ଦିଏ — ${m} ମଧ୍ୟରେ ସଠିକ୍ ସମୟ ଓ ସ୍ପଷ୍ଟ ପଦକ୍ଷେପ ଉପରେ ଫଳାଫଳ ନିର୍ଭର କରିବ।`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `ଓଲଟା ${name} ଧୀରେ ଧୀରେ "ହଁ (Yes)" ଆଡ଼କୁ ଖୋଲେ, ଯଦି ${m}ର ବାଧା ଦୂର ହୁଏ।`
        : v === "no"
          ? `ଓଲଟା ${name} ଏବେ "ନା (No)" ଦେଖାଏ କାରଣ ${m} ସ୍ପଷ୍ଟତାରେ ବାଧା ସୃଷ୍ଟି କରୁଛି।`
          : `ଓଲଟା ${name} "ହୁଏତ (Maybe)" ସୂଚାଏ — ${m} ସୁଧାରିବା ପରେ ହିଁ ଚୂଡ଼ାନ୍ତ ପଦକ୍ଷେପ ନିଅନ୍ତୁ।`,
    watchOutFmt: (revKw, reversed) => `${revKw}: ଆଜି ${reversed} ଯେପରି ଆପଣଙ୍କ ସନ୍ତୁଳନ ନ ଭାଙ୍ଗେ ସେଥିପ୍ରତି ସଚେତନ ରୁହନ୍ତୁ।`,
    adviceThirdFmt: (name, elem, planet) => `${name}ର ${elem} ତତ୍ତ୍ୱ ଓ ${planet} ଗୁଣ ଅନୁଯାୟୀ ଶାନ୍ତ ଓ ସଠିକ୍ ପଦକ୍ଷେପ ନିଅନ୍ତୁ।`,
    promptThirdFmt: (name, essence) => `${name}ର ଏହି ମୂଳ ସନ୍ଦେଶ ମୋର ବର୍ତ୍ତମାନ ଜୀବନରେ କେଉଁଠି ଲାଗୁ ହେଉଛି: "${essence}"?`,
  },

  as: {
    majorCardFmt: (n) => `${n}: মেজৰ আৰ্কানাৰ ${n + 1} নং কাৰ্ড`,
    aceRootFmt: (el) => `টেক্কা (Ace): ${el} তত্ত্বৰ মূল উৎস`,
    courtCardFmt: (rank, suit) => `${rank}: ${suit}ৰ কোৰ্ট কাৰ্ড`,
    pipCardFmt: (n, suit) => `${n}: ${suit}ৰ সংখ্যা কাৰ্ড`,
    reversedExtras: {
      major: ["আবদ্ধ শক্তি", "আভ্যন্তৰীণ শিক্ষা", "বিলম্ব", "আত্মবিশ্লেষণ"],
      wands: ["বিক্ষিপ্ত মনোযোগ", "সৃজনশীল বাধা", "অধৈৰ্য", "ক্লান্তি"],
      cups: ["মানসিক দূৰত্ব", "সংকোচ", "মনৰ অস্থিৰতা", "ভিতৰুৱা ভাৱনা"],
      swords: ["মানসিক ধোঁৱাময়", "অতি চিন্তা", "ভুল বুজাবুজি", "আত্মসন্দেহ"],
      pentacles: ["আৰ্থিক সাৱধানতা", "মন্থৰ অগ্ৰগতি", "অতিৰিক্ত শ্ৰম", "অস্থিৰতা"],
    },
    introFmt: (name, kw, elem, planet, zodiac) =>
      `${name} (${kw}) কাৰ্ডখন ৰাইডাৰ–ৱেইট–স্মিথ প্ৰতীক, ${elem} তত্ত্বৰ গতি আৰু ${zodiac} ৰাশিত ${planet} গ্ৰহৰ প্ৰভাৱৰ সৈতে ব্যাখ্যা কৰা হৈছে।`,
    overviewSecondFmt: (name, arcana, suit, elem, planet, zodiac, essence) =>
      `${arcana}${suit ? ` · ${suit}` : ""}ৰ অন্তৰ্গত ${name} কাৰ্ড ${elem} তত্ত্ব আৰু ${planet} (${zodiac})ৰ সৈতে জড়িত। ${essence}`,
    uprightMainFmt: (name, upright, essence) =>
      `${name} পোনে পোনে (Upright) আহিলে ${upright} স্পষ্টভাৱে প্ৰকাশ পায়। ${essence}`,
    uprightSecondFmt: (name, advice1) =>
      `স্থিৰ আৰু বাস্তৱমুখী পদক্ষেপ ল’লে এই কাৰ্ডৰ শুভ ফল পূৰ্ণৰূপে পোৱা যায়। ${advice1}`,
    reversedMainFmt: (name, reversed) =>
      `${name} ওলোটাকৈ (Reversed) আহিলে ${reversed} সূচায়, য’ত শক্তি বাহিৰলৈ নাহি ভিতৰত আবদ্ধ হৈ থাকিব পাৰে।`,
    reversedSecondFmt: (name, essence) =>
      `খৰখেদা নকৰি অলপ ৰৈ এই মূল শিক্ষাটো মনত ৰাখক: ${essence}`,
    outcomeUpFmt: (name, kw, essence) =>
      `ভৱিষ্যতৰ স্থানত পোনে পোনে অহা ${name} কাৰ্ডে ${kw}ৰ জৰিয়তে উন্নতিৰ বাট মুকলি কৰে। ${essence}`,
    outcomeRevFmt: (name, revKw) =>
      `ভৱিষ্যতৰ স্থানত ওলোটা ${name} কাৰ্ডে গতি মন্থৰ কৰিব পাৰে আৰু ${revKw} শুধৰণি কৰাৰ প্ৰয়োজনীয়তা দেখুৱায়।`,
    pastFmt: (name, essence) => `অতীতত ${name} কাৰ্ডে বৰ্তমান পৰিস্থিতিৰ ভেটি গঢ়ি তুলিছে: ${essence}`,
    presentFmt: (name, upright) => `বৰ্তমানত ${name} কাৰ্ডৰ মূল শক্তি সক্ৰিয় হৈ আছে: ${upright}।`,
    futureFmt: (name, kw, advice1) => `অনাগত দিনত ${kw}ৰ প্ৰভাৱ স্পষ্ট হ’ব। ${advice1}`,
    loveSecondFmt: (name, reversed, elem) =>
      `ওলোটা ${name} (${elem} তত্ত্ব) কাৰ্ডে সম্পৰ্কত ${reversed} এৰাই চলি স্পষ্ট আৰু সঁচা কথা পাতিবলৈ কয়।`,
    careerSecondFmt: (name, reversed) =>
      `ওলোটা অৱস্থাত কৰ্মক্ষেত্ৰত ${reversed}ৰ প্ৰতি সতৰ্ক থাকক আৰু খৰখেদাকৈ ডাঙৰ সিদ্ধান্ত নল’ব।`,
    financeSecondFmt: (name, reversed) =>
      `ওলোটা কাৰ্ডে ধনৰ ক্ষেত্ৰত ${reversed}ৰ পৰা আঁতৰি থাকি বাজেট নিয়ন্ত্ৰণত ৰাখিবলৈ পৰামৰ্শ দিয়ে।`,
    healthSecondFmt: (name, elem, reversed) =>
      `${elem} তত্ত্বৰ ভাৰসাম্যহীনতা বা ওলোটা অৱস্থাত ${reversed} মানসিক চাপ বঢ়াব পাৰে; পৰ্যাপ্ত জিৰণি লওক।`,
    spiritualSecondFmt: (name, planet, essence) =>
      `${planet}ৰ প্ৰভাৱত ${name} কাৰ্ডে শিকায় যে ${essence}`,
    yesNoUpFmt: (name, v, m) =>
      v === "yes"
        ? `পোনে পোনে অহা ${name} স্পষ্টভাৱে "হয় (Yes)" সূচায় — ${m}ই আপোনাক আত্মবিশ্বাসেৰে আগবাঢ়িবলৈ সহায় কৰে।`
        : v === "no"
          ? `পোনে পোনে অহা ${name} বৰ্তমানলৈ "নহয় (No)" বুলি কয় — ${m}ৰ বাবে সিদ্ধান্ত লোৱাৰ আগতে ৰৈ পৰীক্ষা কৰা উচিত।`
          : `পোনে পোনে অহা ${name} "হয়তো (Maybe)" উত্তৰ দিয়ে — ${m}ৰ মাজত সঠিক সময় আৰু স্পষ্ট পদক্ষেপৰ ওপৰত ফলাফল নিৰ্ভৰ কৰিব।`,
    yesNoRevFmt: (name, v, m) =>
      v === "yes"
        ? `ওলোটা ${name} লাহে লাহে "হয় (Yes)"ৰ ফালে খোলে, যদিহে ${m}ৰ বাধা আঁতৰ হয়।`
        : v === "no"
          ? `ওলোটা ${name} এতিয়া "নহয় (No)" দেখুৱায় কাৰণ ${m}ই স্পষ্টতাত বাধা দি আছে।`
          : `ওলোটা ${name} "হয়তো (Maybe)" সূচায় — ${m} শুধৰোৱাৰ পিছতহে চূড়ান্ত সিদ্ধান্ত লওক।`,
    watchOutFmt: (revKw, reversed) => `${revKw}: আজি ${reversed}ই যাতে আপোনাৰ ভাৰসাম্য নষ্ট নকৰে তাৰ প্ৰতি সজাগ থাকক।`,
    adviceThirdFmt: (name, elem, planet) => `${name}ৰ ${elem} তত্ত্ব আৰু ${planet} গুণ অনুসৰি শান্ত আৰু সঠিক পদক্ষেপ লওক।`,
    promptThirdFmt: (name, essence) => `${name} কাৰ্ডৰ এই মূল বাৰ্তা মোৰ বৰ্তমান জীৱনত ক’ত প্ৰযোজ্য হৈছে: "${essence}"?`,
  },
};
