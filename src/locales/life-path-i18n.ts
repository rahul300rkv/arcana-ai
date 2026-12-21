import type { NumerologyCompatibility, NumerologyPage } from "@/data/numerology";
import type { LocaleCode } from "./types";
import type { LocalizedMulankEntry, LocalizedMulankLocaleMap } from "./mulank-pages/types";
import { loadLocalizedMulankMap } from "./mulank-pages";
import { getLocalizedCardNameBySlug, getLocalizedElement, getLocalizedPlanet } from "./card-terms";
import { getLocalizedNumerologyArchetype } from "./guides-num-i18n";

export interface LocalizedNumerologyContent {
  archetype: string;
  hero: string;
  quickAnswer: string;
  calculationNote: string;
  meaning: string[];
  personality: string[];
  strengths: string[];
  weaknesses: string[];
  career: string[];
  careerPaths: string[];
  relationships: string[];
  marriage: string[];
  money: string[];
  health: string[];
  spiritual: string[];
  compatibility: NumerologyCompatibility[];
  lifeLessons: string[];
  journalPrompts: string[];
  affirmation: string;
  wordCount: number;
}

interface LifePathTemplates {
  lifePathWord: string;
  masterWord: string;
  mulankWord: string;
  hero: (num: number, arch: string, planet: string, el: string) => string;
  quickAnswer: (num: number, arch: string, planet: string, el: string) => string;
  calcNote: (num: number) => string;
  meaningIntro: (num: number, planet: string, el: string) => string;
  meaningShadow: (num: number, planet: string, weakness: string) => string;
  marriage: (num: number, planet: string) => string[];
  spiritual: (num: number, planet: string, el: string, tarot: string) => string[];
  lifeLessons: (num: number, strength: string, weakness: string, planet: string) => string[];
  journalPrompts: (num: number, planet: string) => string[];
  compatNote: (self: number, other: string, verdict: "high" | "medium" | "growth") => string;
}

const TEMPLATES: Record<Exclude<LocaleCode, "en">, LifePathTemplates> = {
  hi: {
    lifePathWord: "भाग्यांक",
    masterWord: "मास्टर अंक",
    mulankWord: "मूलांक",
    hero: (n, arch, p, el) =>
      `भाग्यांक ${n} (${arch}) आपकी संपूर्ण जन्मतिथि से निकला जीवन मार्ग है। ${p} और ${el} तत्व से प्रभावित यह अंक आपके दीर्घकालिक लक्ष्य, करियर की दिशा और परिपक्वता के बाद के जीवन पाठ को दर्शाता है।`,
    quickAnswer: (n, arch, p, el) =>
      `अंक ज्योतिष में भाग्यांक ${n} (${arch}) जीवन की मुख्य दिशा, कर्म और प्रमुख अवसरों का प्रतीक है। ${p} स्वामी और ${el} तत्व के प्रभाव से इस अंक के जातक अनुभव के साथ अपनी वास्तविक पहचान और स्थिर सफलता प्राप्त करते हैं।`,
    calcNote: (n) =>
      `अपनी पूरी जन्मतिथि (दिन-माह-वर्ष) के सभी अंकों को जोड़कर तब तक छोटा करें जब तक ${n} प्राप्त न हो (मास्टर अंक 11, 22, 33 को नहीं घटाया जाता)।`,
    meaningIntro: (n, p, el) =>
      `जहां मूलांक केवल जन्म की तारीख से आपका तात्कालिक स्वभाव दिखाता है, वहीं भाग्यांक ${n} आपकी संपूर्ण जन्मतिथि का योग है। ${p} ग्रह और ${el} तत्व के साथ यह बताता है कि उम्र के 28 से 32 वर्ष के बाद जीवन किन मुख्य विषयों और जिम्मेदारियों की ओर मुड़ता है।`,
    meaningShadow: (n, p, w) =>
      `भाग्यांक ${n} की मुख्य साधना ${p} की ऊर्जा को संतुलित रखना है। दबाव या जल्दबाजी के समय "${w}" जैसी प्रवृत्ति से सजग रहकर ही स्थायी प्रगति मिलती है।`,
    marriage: (n, p) => [
      `वैवाहिक और पारिवारिक जीवन में भाग्यांक ${n} के जातक ऐसे साथी के साथ अधिक सुखी रहते हैं जो उनके दीर्घकालिक लक्ष्यों और ${p} स्वभाव का सम्मान करे।`,
      `स्पष्ट संवाद, समय का साझापन और आपसी स्वतंत्रता बनाए रखने से घर का वातावरण स्थिर और स्नेहपूर्ण बना रहता है।`,
    ],
    spiritual: (n, p, el, tarot) => [
      `आध्यात्मिक दृष्टि से भाग्यांक ${n} आपको ${p} और ${el} तत्व के गुणों को सेवा व विवेक में बदलने की प्रेरणा देता है।`,
      `टैरो का "${tarot}" कार्ड इस जीवन मार्ग के आंतरिक प्रतीक को उजागर करता है — नियमित आत्मचिंतन और शांत दिनचर्या आपके अंतर्ज्ञान को स्पष्ट करती है।`,
    ],
    lifeLessons: (n, s, w, p) => [
      `अपनी प्रमुख शक्ति (${s}) का उपयोग केवल व्यक्तिगत लाभ के लिए नहीं बल्कि दीर्घकालिक मूल्य बनाने में करें।`,
      `कठिन परिस्थितियों में "${w}" से बचकर धैर्य और संतुलित निर्णय अपनाएं।`,
      `भाग्यांक ${n} पर ${p} के प्रभाव को रचनात्मक अनुशासन और कृतज्ञता के साथ साधें।`,
    ],
    journalPrompts: (n, p) => [
      `मेरे जीवन के किन निर्णयों में भाग्यांक ${n} (${p}) की वास्तविक ऊर्जा स्पष्ट दिखती है?`,
      `आने वाले 90 दिनों में मैं अपने दीर्घकालिक लक्ष्य को किस एक ठोस कदम से आगे बढ़ाऊंगा/बढ़ाऊंगी?`,
      `जब मैं तनाव में होता/होती हूं, तो कौन सी आदत मुझे वापस संतुलन में लाती है?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `भाग्यांक ${self} और अंक ${other} के बीच सहज वैचारिक तालमेल और दीर्घकालिक सहयोग बनता है।`
        : v === "medium"
          ? `भाग्यांक ${self} और अंक ${other} आपसी सम्मान व स्पष्ट संवाद के साथ एक संतुलित साझेदारी बनाते हैं।`
          : `भाग्यांक ${self} और अंक ${other} अलग दृष्टिकोण लाते हैं; धैर्य और समझदारी से यह जोड़ी गहरी परिपक्वता देती है।`,
  },
  hinglish: {
    lifePathWord: "Bhagyank",
    masterWord: "Master Number",
    mulankWord: "Mulank",
    hero: (n, arch, p, el) =>
      `Bhagyank ${n} (${arch}) aapki poori janm tithi (DD-MM-YYYY) se nikla life path number hai. ${p} aur ${el} element ke prabhav se yeh aapke long-term goals, career direction aur age 28 ke baad ke life lessons batata hai.`,
    quickAnswer: (n, arch, p, el) =>
      `Ank shastra mein Bhagyank ${n} (${arch}) aapki zindagi ki badi disha aur opportunities ko darshata hai. ${p} aur ${el} energy ke saath is number wale log experience ke saath steady growth aur clarity paate hain.`,
    calcNote: (n) =>
      `Apni poori date of birth (DD-MM-YYYY) ke sabhi digits ko add karein aur tab tak reduce karein jab tak ${n} na aa jaye (Master Numbers 11, 22, 33 ko reduce nahi karte).`,
    meaningIntro: (n, p, el) =>
      `Jahan Mulank sirf birth date se aapka daily nature batata hai, wahin Bhagyank ${n} poori birth date ka sum hai. ${p} planet aur ${el} element ke saath yeh dikhata hai ki 28 se 32 saal ki umar ke baad aapki life kis direction mein jaati hai.`,
    meaningShadow: (n, p, w) =>
      `Bhagyank ${n} ka main lesson ${p} ki energy ko balance rakhna hai. Stress mein "${w}" se bachkar consistent rehne par hi durable success milti hai.`,
    marriage: (n, p) => [
      `Shaadi aur family life mein Bhagyank ${n} wale log us partner ke saath khush rehte hain jo unke long-term vision aur ${p} nature ko samjhe.`,
      `Open communication aur mutual respect se rishta gehra aur peaceful bana rehta hai.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `Spiritual level par Bhagyank ${n} aapko ${p} aur ${el} qualities ko wisdom aur service mein badalne ki seekh deta hai.`,
      `Tarot ka "${tarot}" card is path ka core symbol hai — daily reflection aur calm routine se intuition sharp hota hai.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `Apni strength (${s}) ko sirf short-term jeet ke liye nahi balki long-term value banane mein lagayein.`,
      `Pressure mein "${w}" se bachkar patient aur clear decision lein.`,
      `Bhagyank ${n} par ${p} ke influence ko discipline aur gratitude ke saath balance karein.`,
    ],
    journalPrompts: (n, p) => [
      `Mere kaun se decisions mein Bhagyank ${n} (${p}) ki asli energy dikhti hai?`,
      `Agle 90 din mein main apne long-term goal ke liye kaun sa ek clear step loonga/loongi?`,
      `Stress ke waqt kaun si habit mujhe turant calm aur focused banati hai?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `Bhagyank ${self} aur ${other} mein natural understanding aur strong long-term support milta hai.`
        : v === "medium"
          ? `Bhagyank ${self} aur ${other} clear communication aur respect ke saath steady partnership bana sakte hain.`
          : `Bhagyank ${self} aur ${other} ke nazariye alag hote hain; patience se yeh jodi gehra growth deti hai.`,
  },
  mr: {
    lifePathWord: "भाग्यांक",
    masterWord: "मास्टर अंक",
    mulankWord: "मूलांक",
    hero: (n, arch, p, el) =>
      `भाग्यांक ${n} (${arch}) हा तुमच्या संपूर्ण जन्मतारखेवरून निघालेला जीवनमार्ग आहे. ${p} आणि ${el} तत्त्वाच्या प्रभावामुळे हा अंक तुमची दीर्घकालीन ध्येये, करिअरची दिशा आणि वयाच्या तिशीच्या सुमारास येणारे मुख्य जीवनधडे स्पष्ट करतो.`,
    quickAnswer: (n, arch, p, el) =>
      `अंकशास्त्रात भाग्यांक ${n} (${arch}) हा आयुष्याची मुख्य दिशा, कर्म आणि संधींचे प्रतीक मानला जातो. ${p} स्वामी आणि ${el} तत्त्वामुळे या अंकाचे जातक अनुभवातून स्थिर प्रगती आणि आत्मिक स्पष्टता मिळवतात.`,
    calcNote: (n) =>
      `संपूर्ण जन्मतारखेचे (दिवस-महिना-वर्ष) सर्व अंक जोडा आणि एकच अंक येईपर्यंत बेरीज करत जा (${n}); मात्र ११, २२, ३३ हे मास्टर अंक पुढे कमी केले जात नाहीत.`,
    meaningIntro: (n, p, el) =>
      `मूलांक फक्त जन्मदिवसावरून तुमचा दैनंदिन स्वभाव दाखवतो, तर भाग्यांक ${n} ही संपूर्ण जन्मतारखेची बेरीज आहे. ${p} ग्रह आणि ${el} तत्त्वाच्या संगतीने वयाच्या २८ ते ३२ नंतर आयुष्य कोणत्या दिशेने स्थिरावते हे भाग्यांकावरून स्पष्ट होते.`,
    meaningShadow: (n, p, w) =>
      `भाग्यांक ${n} ची खरी साधना म्हणजे ${p} च्या ऊर्जेचा समतोल ठेवणे. तणावाखाली "${w}" ही सवय टाळल्यास टिकाऊ यश मिळते.`,
    marriage: (n, p) => [
      `विवाह आणि कौटुंबिक जीवनात भाग्यांक ${n} च्या व्यक्तींना असा जोडीदार अनुकूल ठरतो जो त्यांच्या दीर्घकालीन स्वप्नांचा आणि ${p} स्वभावाचा आदर करतो.`,
      `मोकळा संवाद, परस्पर विश्वास आणि शांत निर्णयक्षमतेमुळे नाते अधिक दृढ राहते.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `आध्यात्मिक पातळीवर भाग्यांक ${n} तुम्हाला ${p} आणि ${el} तत्त्वाच्या गुणांचा उपयोग समाजहितासाठी व आत्मप्रगतीसाठी करायला शिकवतो.`,
      `टॅरोमधील "${tarot}" कार्ड या जीवनमार्गाचे प्रतीक आहे — नियमित चिंतन आणि शिस्तबद्ध दिनचर्येमुळे अंतर्ज्ञान बळकट होते.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `तुमच्या मुख्य ताकदीचा (${s}) उपयोग केवळ तात्पुरत्या यशासाठी नव्हे, तर दीर्घकालीन मूल्य निर्माण करण्यासाठी करा.`,
      `अडचणीच्या काळात "${w}" या प्रवृत्तीपासून सावध राहून संयमाने पाऊल उचला.`,
      `भाग्यांक ${n} वरील ${p} चा प्रभाव शिस्त आणि कृतज्ञतेने संतुलित करा.`,
    ],
    journalPrompts: (n, p) => [
      `माझ्या आयुष्यातील कोणत्या निर्णयांमध्ये भाग्यांक ${n} (${p}) ची खरी ऊर्जा दिसून येते?`,
      `पुढील ९० दिवसांत मी माझ्या मुख्य ध्येयासाठी कोणते एक ठोस पाऊल उचलणार आहे?`,
      `तणाव वाढल्यावर कोणती सवय मला पुन्हा शांत आणि एकाग्र करते?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `भाग्यांक ${self} आणि अंक ${other} यांच्यात नैसर्गिक समजूत आणि दीर्घकालीन सहकार्य असते.`
        : v === "medium"
          ? `भाग्यांक ${self} आणि अंक ${other} स्पष्ट संवाद व परस्पर आदराने स्थिर नाते तयार करू शकतात.`
          : `भाग्यांक ${self} आणि अंक ${other} यांचे दृष्टिकोन वेगळे असतात; संयमाने हे नाते उत्तम परिपक्वता देते.`,
  },
  bn: {
    lifePathWord: "ভাগ্যাঙ্ক",
    masterWord: "মাস্টার সংখ্যা",
    mulankWord: "মূলাঙ্ক",
    hero: (n, arch, p, el) =>
      `ভাগ্যাঙ্ক ${n} (${arch}) আপনার সম্পূর্ণ জন্মতারিখ থেকে নির্ণীত জীবনপথ। ${p} এবং ${el} উপাদানের প্রভাবে এই সংখ্যা আপনার দীর্ঘমেয়াদী লক্ষ্য, কর্মজীবনের দিক ও জীবনের মূল পাঠ প্রকাশ করে।`,
    quickAnswer: (n, arch, p, el) =>
      `সংখ্যাতত্ত্বে ভাগ্যাঙ্ক ${n} (${arch}) জীবনের মূল দিকনির্দেশনা ও সুযোগের প্রতীক। ${p} অধিপতি এবং ${el} উপাদানের সাহায্যে এই সংখ্যার জাতকরা অভিজ্ঞতার মধ্য দিয়ে স্থায়ী সাফল্য অর্জন করেন।`,
    calcNote: (n) =>
      `সম্পূর্ণ জন্মতারিখের (দিন-মাস-বছর) প্রতিটি অঙ্ক যোগ করে ${n} পর্যন্ত সরল করুন (মাস্টার সংখ্যা ১১, ২২, ৩৩ কমানো হয় না)।`,
    meaningIntro: (n, p, el) =>
      `মূলাঙ্ক কেবল জন্মদিন থেকে দৈনন্দিন স্বভাব দেখায়, কিন্তু ভাগ্যাঙ্ক ${n} সম্পূর্ণ জন্মতারিখের যোগফল। ${p} গ্রহ ও ${el} উপাদানসহ এটি ২৮ থেকে ৩২ বছরের পর জীবনের প্রধান দিক নির্দেশ করে।`,
    meaningShadow: (n, p, w) =>
      `ভাগ্যাঙ্ক ${n}-এর মূল চ্যালেঞ্জ হলো ${p}-এর শক্তি ভারসাম্যে রাখা। চাপের সময় "${w}" প্রবণতা থেকে সচেতন থাকলে স্থায়ী সাফল্য আসে।`,
    marriage: (n, p) => [
      `বিবাহ ও পারিবারিক জীবনে ভাগ্যাঙ্ক ${n}-এর জাতকরা এমন সঙ্গীর সঙ্গে সুখী হন যিনি তাঁদের দীর্ঘমেয়াদী লক্ষ্য এবং ${p} স্বভাবকে সম্মান করেন।`,
      `খোলামেলা যোগাযোগ ও পারস্পরিক বোঝাপড়া সম্পর্ককে গভীর এবং শান্তিপূর্ণ রাখে।`,
    ],
    spiritual: (n, p, el, tarot) => [
      `আধ্যাত্মিক পথে ভাগ্যাঙ্ক ${n} আপনাকে ${p} এবং ${el} গুণাবলি প্রজ্ঞা ও সেবায় রূপান্তর করতে অনুপ্রাণিত করে।`,
      `ট্যারোর "${tarot}" কার্ড এই জীবনপথের প্রতীক — নিয়মিত আত্মচিন্তা ও শান্ত রুটিন অন্তর্দৃষ্টি শাণিত করে।`,
    ],
    lifeLessons: (n, s, w, p) => [
      `আপনার প্রধান শক্তি (${s}) দীর্ঘমেয়াদী মূল্য সৃষ্টির কাজে ব্যবহার করুন।`,
      `কঠিন সময়ে "${w}" এড়িয়ে ধৈর্যশীল সিদ্ধান্ত নিন।`,
      `ভাগ্যাঙ্ক ${n}-এ ${p}-এর প্রভাব শৃঙ্খলা ও কৃতজ্ঞতার মাধ্যমে ভারসাম্য করুন।`,
    ],
    journalPrompts: (n, p) => [
      `আমার কোন সিদ্ধান্তে ভাগ্যাঙ্ক ${n} (${p})-এর প্রকৃত শক্তি স্পষ্টভাবে ফুটে ওঠে?`,
      `আগামী ৯০ দিনে দীর্ঘমেয়াদী লক্ষ্যের জন্য আমি কোন একটি স্পষ্ট পদক্ষেপ নেব?`,
      `মানসিক চাপে কোন অভ্যাস আমাকে দ্রুত শান্ত ও মনোযোগী করে তোলে?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ভাগ্যাঙ্ক ${self} এবং সংখ্যা ${other}-এর মধ্যে স্বাভাবিক বোঝাপড়া ও দীর্ঘমেয়াদী সহযোগিতা গড়ে ওঠে।`
        : v === "medium"
          ? `ভাগ্যাঙ্ক ${self} এবং সংখ্যা ${other} স্পষ্ট যোগাযোগ ও সম্মানের মাধ্যমে ভারসাম্যপূর্ণ সম্পর্ক গড়ে তোলে।`
          : `ভাগ্যাঙ্ক ${self} এবং সংখ্যা ${other} ভিন্ন দৃষ্টিভঙ্গি আনে; ধৈর্য থাকলে এটি গভীর পরিণত বিকাশ ঘটায়।`,
  },
  te: {
    lifePathWord: "భాగ్య సంఖ్య",
    masterWord: "మాస్టర్ సంఖ్య",
    mulankWord: "మూలాంకం",
    hero: (n, arch, p, el) =>
      `భాగ్య సంఖ్య ${n} (${arch}) మీ పూర్తి పుట్టిన తేదీ ద్వారా నిర్ణయించబడిన జీవిత మార్గం. ${p} మరియు ${el} తత్వం ప్రభావంతో ఇది మీ దీర్ఘకాలిక లక్ష్యాలు, కెరీర్ దిశ మరియు జీవిత పాఠాలను చూపుతుంది.`,
    quickAnswer: (n, arch, p, el) =>
      `సంఖ్యాశాస్త్రంలో భాగ్య సంఖ్య ${n} (${arch}) జీవిత ప్రయాణం మరియు ప్రధాన అవకాశాలను సూచిస్తుంది. ${p} అధిపతి మరియు ${el} తత్వంతో ఈ సంఖ్య గలవారు అనుభవంతో స్థిరమైన విజయాన్ని సాధిస్తారు.`,
    calcNote: (n) =>
      `మీ పూర్తి పుట్టిన తేదీ (తేదీ-నెల-సంవత్సరం) అంకెలన్నింటినీ కలిపి ${n} వచ్చే వరకు తగ్గించండి (మాస్టర్ సంఖ్యలు 11, 22, 33ను తగ్గించరు).`,
    meaningIntro: (n, p, el) =>
      `మూలాంకం రోజువారీ స్వభావాన్ని చూపితే, భాగ్య సంఖ్య ${n} పూర్తి పుట్టిన తేదీ మొత్తం. ${p} గ్రహం మరియు ${el} తత్వంతో 28–32 సంవత్సరాల తర్వాత జీవిత దిశను ఇది వివరిస్తుంది.`,
    meaningShadow: (n, p, w) =>
      `భాగ్య సంఖ్య ${n} యొక్క ముఖ్య పాఠం ${p} శక్తిని సమతుల్యంలో ఉంచడం. ఒత్తిడిలో "${w}" పట్ల అప్రమత్తంగా ఉంటే స్థిరమైన ప్రగతి లభిస్తుంది.`,
    marriage: (n, p) => [
      `వివాహ జీవితంలో భాగ్య సంఖ్య ${n} వారు తమ లక్ష్యాలు మరియు ${p} స్వభావాన్ని గౌరవించే భాగస్వామితో సంతోషంగా ఉంటారు.`,
      `స్పష్టమైన సంభాషణ మరియు పరస్పర విశ్వాసం బంధాన్ని బలంగా ఉంచుతాయి.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `ఆధ్యాత్మికంగా భాగ్య సంఖ్య ${n} మీకు ${p}, ${el} గుణాలను జ్ఞానం మరియు సేవగా మార్చాలని బోధిస్తుంది.`,
      `టారో "${tarot}" కార్డు ఈ మార్గానికి ప్రతీక — నియమిత ధ్యానం మరియు ఆత్మపరిశీలన అంతర్దృష్టిని పెంచుతాయి.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `మీ ముఖ్య బలాన్ని (${s}) దీర్ఘకాలిక విలువను నిర్మించడానికి ఉపయోగించండి.`,
      `క్లిష్ట సమయాల్లో "${w}" నివారించి ఓర్పుతో నిర్ణయాలు తీసుకోండి.`,
      `భాగ్య సంఖ్య ${n}పై ${p} ప్రభావాన్ని క్రమశిక్షణతో సమతుల్యం చేయండి.`,
    ],
    journalPrompts: (n, p) => [
      `నా ఏ నిర్ణయాలలో భాగ్య సంఖ్య ${n} (${p}) శక్తి స్పష్టంగా కనిపిస్తోంది?`,
      `వచ్చే 90 రోజుల్లో నా ప్రధాన లక్ష్యం కోసం నేను తీసుకునే ఒక స్పష్టమైన అడుగు ఏది?`,
      `ఒత్తిడిలో ఉన్నప్పుడు నన్ను తిరిగి ప్రశాంతంగా చేసే అలవాటు ఏది?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `భాగ్య సంఖ్య ${self} మరియు ${other} మధ్య సహజ అవగాహన, దీర్ఘకాలిక సహకారం ఉంటాయి.`
        : v === "medium"
          ? `భాగ్య సంఖ్య ${self} మరియు ${other} పరస్పర గౌరవంతో స్థిరమైన భాగస్వామ్యాన్ని ఏర్పరుచుకుంటారు.`
          : `భాగ్య సంఖ్య ${self} మరియు ${other} భిన్న దృక్కోణాలను తెస్తాయి; ఓర్పుతో ఇది పరిపక్వతను ఇస్తుంది.`,
  },
  ta: {
    lifePathWord: "விதி எண்",
    masterWord: "மாஸ்டர் எண்",
    mulankWord: "மூல எண்",
    hero: (n, arch, p, el) =>
      `விதி எண் ${n} (${arch}) உங்கள் முழு பிறந்த தேதியிலிருந்து கணக்கிடப்படும் வாழ்க்கைப் பாதை. ${p} மற்றும் ${el} பூதத் தன்மையால் இது உங்கள் நீண்டகால இலக்குகள், தொழில் திசை மற்றும் முக்கிய வாழ்க்கைப் பாடங்களைக் காட்டுகிறது.`,
    quickAnswer: (n, arch, p, el) =>
      `எண் கணிதத்தில் விதி எண் ${n} (${arch}) வாழ்க்கையின் மைய நோக்கம் மற்றும் வாய்ப்புகளைக் குறிக்கிறது. ${p} அதிபதி மற்றும் ${el} ஆற்றலுடன் அனுபவத்தின் மூலம் நிலையான வெற்றியைத் தருகிறது.`,
    calcNote: (n) =>
      `உங்கள் முழு பிறந்த தேதியின் (நாள்-மாதம்-ஆண்டு) அனைத்து இலக்கங்களையும் கூட்டி ${n} வரும் வரை சுருக்கவும் (மாஸ்டர் எண்கள் 11, 22, 33 சுருக்கப்படாது).`,
    meaningIntro: (n, p, el) =>
      `மூல எண் அன்றாட இயல்பை காட்ட, விதி எண் ${n} முழு பிறந்த தேதியின் கூட்டுத்தொகையாகும். ${p} கிரகம் மற்றும் ${el} தன்மையுடன் 28–32 வயதுக்குப் பிறகு வாழ்க்கைப் பாதை எப்படி அமையும் என்பதை இது விளக்குகிறது.`,
    meaningShadow: (n, p, w) =>
      `விதி எண் ${n}-இன் முக்கிய பாடம் ${p} ஆற்றலைச் சமநிலையில் வைப்பதாகும். அழுத்தமான சூழலில் "${w}" பழக்கத்தைத் தவிர்ப்பது நிலையான வளர்ச்சியைத் தரும்.`,
    marriage: (n, p) => [
      `திருமணம் மற்றும் குடும்ப வாழ்வில் விதி எண் ${n} கொண்டவர்கள் தங்கள் இலக்குகளையும் ${p} இயல்பையும் மதிக்கும் துணையுடன் மகிழ்ச்சியாக வாழ்வார்கள்.`,
      `திறந்த உரையாடலும் பரஸ்பர நம்பிக்கையும் உறவை உறுதியாக வைத்திருக்கும்.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `ஆன்மீக ரீதியாக விதி எண் ${n}, ${p} மற்றும் ${el} பண்புகளை ஞானமாகவும் சேவையாகவும் மாற்றத் தூண்டுகிறது.`,
      `டாரோட்டின் "${tarot}" அட்டை இந்தப் பாதையின் சின்னமாகும் — தினசரி சிந்தனையும் அமைதியும் உள்ளுணர்வைத் தெளிவாக்கும்.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `உங்கள் முக்கிய பலத்தை (${s}) நீண்டகால மதிப்பை உருவாக்கப் பயன்படுத்துங்கள்.`,
      `சவாலான நேரங்களில் "${w}" தவிர்த்து பொறுமையுடன் முடிவெடுங்கள்.`,
      `விதி எண் ${n} மீதான ${p} தாக்கத்தை ஒழுக்கத்துடனும் நன்றியுணர்வுடனும் சமநிலைப்படுத்துங்கள்.`,
    ],
    journalPrompts: (n, p) => [
      `என் எந்த முடிவுகளில் விதி எண் ${n} (${p}) ஆற்றல் தெளிவாகத் தெரிகிறது?`,
      `அடுத்த 90 நாட்களில் என் இலக்கை நோக்கி நான் எடுக்கும் ஒரு உறுதியான நடவடிக்கை என்ன?`,
      `மன அழுத்தம் அதிகரிக்கும்போது என்னை அமைதிப்படுத்தும் பழக்கம் எது?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `விதி எண் ${self} மற்றும் எண் ${other} இடையே இயல்பான புரிதலும் நீண்டகால ஒத்துழைப்பும் உருவாகும்.`
        : v === "medium"
          ? `விதி எண் ${self} மற்றும் எண் ${other} தெளிவான உரையாடலுடன் நிலையான உறவைக் கட்டியெழுப்பலாம்.`
          : `விதி எண் ${self} மற்றும் எண் ${other} மாறுபட்ட பார்வைகளைக் கொண்டவை; பொறுமையுடன் ஆழமான வளர்ச்சி கிடைக்கும்.`,
  },
  gu: {
    lifePathWord: "ભાગ્યાંક",
    masterWord: "માસ્ટર અંક",
    mulankWord: "મૂળાંક",
    hero: (n, arch, p, el) =>
      `ભાગ્યાંક ${n} (${arch}) એ તમારી સંપૂર્ણ જન્મ તારીખથી નીકળતો જીવનમાર્ગ છે. ${p} અને ${el} તત્વના પ્રભાવથી તે તમારા લાંબા ગાળાના ધ્યેયો, કારકિર્દીની દિશા અને જીવનપાઠ દર્શાવે છે.`,
    quickAnswer: (n, arch, p, el) =>
      `અંકશાસ્ત્રમાં ભાગ્યાંક ${n} (${arch}) જીવનની મુખ્ય દિશા અને તકોનું પ્રતીક છે. ${p} સ્વામી અને ${el} તત્વના કારણે આ અંકના જાતકો અનુભવ સાથે સ્થિર સફળતા મેળવે છે.`,
    calcNote: (n) =>
      `તમારી સંપૂર્ણ જન્મ તારીખ (દિવસ-મહિનો-વર્ષ) ના બધા અંકોનો સરવાળો કરીને ${n} સુધી ઘટાડો (માસ્ટર અંક 11, 22, 33 ઘટાડાતા નથી).`,
    meaningIntro: (n, p, el) =>
      `મૂળાંક ફક્ત જન્મદિવસથી દૈનિક સ્વભાવ બતાવે છે, જ્યારે ભાગ્યાંક ${n} સંપૂર્ણ જન્મ તારીખનો સરવાળો છે. ${p} ગ્રહ અને ${el} તત્વ સાથે તે 28–32 વર્ષ પછીના જીવનની દિશા સમજાવે છે.`,
    meaningShadow: (n, p, w) =>
      `ભાગ્યાંક ${n} નો મુખ્ય પાઠ ${p} ની ઊર્જાને સંતુલિત રાખવાનો છે. તણાવમાં "${w}" થી સાવધ રહેવાથી ટકાઉ પ્રગતિ મળે છે.`,
    marriage: (n, p) => [
      `લગ્ન અને પારિવારિક જીવનમાં ભાગ્યાંક ${n} ના જાતકો એવા જીવનસાથી સાથે સુખી રહે છે જે તેમના ધ્યેય અને ${p} સ્વભાવનો આદર કરે.`,
      `સ્પષ્ટ સંવાદ અને પરસ્પર વિશ્વાસ સંબંધને મજબૂત બનાવે છે.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `આધ્યાત્મિક રીતે ભાગ્યાંક ${n} તમને ${p} અને ${el} ગુણોને વિવેક અને સેવામાં ફેરવવાની પ્રેરણા આપે છે.`,
      `ટેરોનું "${tarot}" કાર્ડ આ જીવનમાર્ગનું પ્રતીક છે — નિયમિત આત્મચિંતનથી અંતઃપ્રેરણા વધુ સ્પષ્ટ થાય છે.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `તમારી મુખ્ય શક્તિ (${s}) નો ઉપયોગ લાંબા ગાળાના મૂલ્ય નિર્માણમાં કરો.`,
      `મુશ્કેલ સમયે "${w}" ટાળીને ધૈર્યપૂર્વક નિર્ણય લો.`,
      `ભાગ્યાંક ${n} પર ${p} ના પ્રભાવને શિસ્ત અને કૃતજ્ઞતાથી સંતુલિત કરો.`,
    ],
    journalPrompts: (n, p) => [
      `મારા કયા નિર્ણયોમાં ભાગ્યાંક ${n} (${p}) ની સાચી ઊર્જા દેખાય છે?`,
      `આવતા 90 દિવસમાં મારા ધ્યેય માટે હું કયું એક નક્કર પગલું ભરીશ?`,
      `તણાવમાં મને કઈ આદત તરત શાંત અને એકાગ્ર કરે છે?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ભાગ્યાંક ${self} અને અંક ${other} વચ્ચે કુદરતી સમજણ અને લાંબા ગાળાનો સહયોગ રહે છે.`
        : v === "medium"
          ? `ભાગ્યાંક ${self} અને અંક ${other} સ્પષ્ટ સંવાદ અને આદરથી સ્થિર ભાગીદારી બનાવે છે.`
          : `ભાગ્યાંક ${self} અને અંક ${other} અલગ દૃષ્ટિકોણ લાવે છે; ધૈર્યથી તે ઊંડો વિકાસ આપે છે.`,
  },
  kn: {
    lifePathWord: "ಭಾಗ್ಯಾಂಕ",
    masterWord: "ಮಾಸ್ಟರ್ ಸಂಖ್ಯೆ",
    mulankWord: "ಮೂಲಾಂಕ",
    hero: (n, arch, p, el) =>
      `ಭಾಗ್ಯಾಂಕ ${n} (${arch}) ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದಿಂದ ಬಂದ ಜೀವನ ಮಾರ್ಗ. ${p} ಮತ್ತು ${el} ತತ್ವದ ಪ್ರಭಾವದಿಂದ ಇದು ನಿಮ್ಮ ದೀರ್ಘಕಾಲದ ಗುರಿ, ವೃತ್ತಿ ದಿಕ್ಕು ಮತ್ತು ಜೀವನ ಪಾಠಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.`,
    quickAnswer: (n, arch, p, el) =>
      `ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ಭಾಗ್ಯಾಂಕ ${n} (${arch}) ಜೀವನದ ಮುಖ್ಯ ದಿಕ್ಕು ಮತ್ತು ಅವಕಾಶಗಳ ಸಂಕೇತ. ${p} ಅಧಿಪತಿ ಹಾಗೂ ${el} ತತ್ವದಿಂದ ಅನುಭವದೊಂದಿಗೆ ಸ್ಥಿರ ಯಶಸ್ಸು ಸಿಗುತ್ತದೆ.`,
    calcNote: (n) =>
      `ಸಂಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದ (ದಿನ-ತಿಂಗಳು-ವರ್ಷ) ಎಲ್ಲಾ ಅಂಕೆಗಳನ್ನು ಕೂಡಿ ${n} ಬರುವವರೆಗೆ ಕಡಿಮೆ ಮಾಡಿ (ಮಾಸ್ಟರ್ ಸಂಖ್ಯೆ 11, 22, 33 ಕಡಿಮೆ ಮಾಡಲಾಗುವುದಿಲ್ಲ).`,
    meaningIntro: (n, p, el) =>
      `ಮೂಲಾಂಕ ದೈನಂದಿನ ಸ್ವಭಾವ ತೋರಿಸಿದರೆ, ಭಾಗ್ಯಾಂಕ ${n} ಸಂಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದ ಮೊತ್ತವಾಗಿದೆ. ${p} ಗ್ರಹ ಮತ್ತು ${el} ತತ್ವದೊಂದಿಗೆ 28–32 ವರ್ಷಗಳ ನಂತರ ಜೀವನದ ದಿಕ್ಕನ್ನು ಇದು ವಿವರಿಸುತ್ತದೆ.`,
    meaningShadow: (n, p, w) =>
      `ಭಾಗ್ಯಾಂಕ ${n} ರ ಮುಖ್ಯ ಪಾಠ ${p} ಶಕ್ತಿಯನ್ನು ಸಮತೋಲನದಲ್ಲಿಡುವುದು. ಒತ್ತಡದಲ್ಲಿ "${w}" ನಿಂದ ಎಚ್ಚರವಾಗಿದ್ದರೆ ದೀರ್ಘಕಾಲದ ಪ್ರಗತಿ ಸಾಧ್ಯ.`,
    marriage: (n, p) => [
      `ವಿವಾಹ ಜೀವನದಲ್ಲಿ ಭಾಗ್ಯಾಂಕ ${n} ರವರು ತಮ್ಮ ಗುರಿ ಮತ್ತು ${p} ಸ್ವಭಾವವನ್ನು ಗೌರವಿಸುವ ಸಂಗಾತಿಯೊಂದಿಗೆ ಸಂತೋಷವಾಗಿರುತ್ತಾರೆ.`,
      `ಸ್ಪಷ್ಟ ಸಂವಹನ ಮತ್ತು ಪರಸ್ಪರ ನಂಬಿಕೆ ಸಂಬಂಧವನ್ನು ಗಟ್ಟಿಯಾಗಿಸುತ್ತದೆ.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `ಆಧ್ಯಾತ್ಮಿಕವಾಗಿ ಭಾಗ್ಯಾಂಕ ${n} ನಿಮಗೆ ${p} ಮತ್ತು ${el} ಗುಣಗಳನ್ನು ಜ್ಞಾನ ಮತ್ತು ಸೇವೆಯಾಗಿ ಬದಲಾಯಿಸಲು ಪ್ರೇರೇಪಿಸುತ್ತದೆ.`,
      `ಟ್ಯಾರೋ "${tarot}" ಕಾರ್ಡ್ ಈ ಮಾರ್ಗದ ಸಂಕೇತ — ನಿಯಮಿತ ಚಿಂತನೆ ಅಂತಃಪ್ರಜ್ಞೆಯನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `ನಿಮ್ಮ ಮುಖ್ಯ ಶಕ್ತಿಯನ್ನು (${s}) ದೀರ್ಘಕಾಲದ ಮೌಲ್ಯ ನಿರ್ಮಾಣಕ್ಕೆ ಬಳಸಿ.`,
      `ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ "${w}" ತಪ್ಪಿಸಿ ತಾಳ್ಮೆಯಿಂದ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಿ.`,
      `ಭಾಗ್ಯಾಂಕ ${n} ಮೇಲಿನ ${p} ಪ್ರಭಾವವನ್ನು ಶಿಸ್ತಿನಿಂದ ಸಮತೋಲನಗೊಳಿಸಿ.`,
    ],
    journalPrompts: (n, p) => [
      `ನನ್ನ ಯಾವ ನಿರ್ಧಾರಗಳಲ್ಲಿ ಭಾಗ್ಯಾಂಕ ${n} (${p}) ಶಕ್ತಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ?`,
      `ಮುಂದಿನ 90 ದಿನಗಳಲ್ಲಿ ನನ್ನ ಗುರಿಗಾಗಿ ನಾನು ತೆಗೆದುಕೊಳ್ಳುವ ಒಂದು ದೃಢ ಹೆಜ್ಜೆ ಯಾವುದು?`,
      `ಒತ್ತಡದ ಸಮಯದಲ್ಲಿ ಯಾವ ಅಭ್ಯಾಸ ನನ್ನನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತದೆ?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ಭಾಗ್ಯಾಂಕ ${self} ಮತ್ತು ${other} ನಡುವೆ ಸಹಜ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ದೀರ್ಘಕಾಲದ ಸಹಕಾರ ಇರುತ್ತದೆ.`
        : v === "medium"
          ? `ಭಾಗ್ಯಾಂಕ ${self} ಮತ್ತು ${other} ಸ್ಪಷ್ಟ ಸಂವಹನದೊಂದಿಗೆ ಸ್ಥಿರ ಸಂಬಂಧವನ್ನು ಬೆಳೆಸಬಲ್ಲರು.`
          : `ಭಾಗ್ಯಾಂಕ ${self} ಮತ್ತು ${other} ವಿಭಿನ್ನ ದೃಷ್ಟಿಕೋನ ತರುತ್ತವೆ; ತಾಳ್ಮೆಯಿಂದ ಉತ್ತಮ ಬೆಳವಣಿಗೆ ಸಾಧ್ಯ.`,
  },
  ml: {
    lifePathWord: "ഭാഗ്യാങ്കം",
    masterWord: "മാസ്റ്റർ സംഖ്യ",
    mulankWord: "മൂലാംഗം",
    hero: (n, arch, p, el) =>
      `ഭാഗ്യാങ്കം ${n} (${arch}) നിങ്ങളുടെ പൂർണ്ണ ജനനത്തീയതിയിൽ നിന്ന് ലഭിക്കുന്ന ജീവിതപാതയാണ്. ${p}, ${el} തത്ത്വങ്ങളുടെ സ്വാധീനത്തിൽ ഇത് ദീർഘകാല ലക്ഷ്യങ്ങളും തൊഴിൽ ദിശയും ജീവിതപാഠങ്ങളും വ്യക്തമാക്കുന്നു.`,
    quickAnswer: (n, arch, p, el) =>
      `സംഖ്യാശാസ്ത്രത്തിൽ ഭാഗ്യാങ്കം ${n} (${arch}) ജീവിതത്തിന്റെ പ്രധാന ദിശയെയും അവസരങ്ങളെയും സൂചിപ്പിക്കുന്നു. ${p} അധിപനും ${el} ഊർജ്ജവും ചേർന്ന് അനുഭവത്തിലൂടെ സ്ഥിരമായ വിജയം നൽകുന്നു.`,
    calcNote: (n) =>
      `പൂർണ്ണ ജനനത്തീയതിയിലെ (ദിവസം-മാസം-വർഷം) എല്ലാ അക്കങ്ങളും കൂട്ടി ${n} വരെ ചുരുക്കുക (മാസ്റ്റർ സംഖ്യകൾ 11, 22, 33 ചുരുക്കില്ല).`,
    meaningIntro: (n, p, el) =>
      `മൂലാംഗം ദൈനംദിന സ്വഭാവം കാണിക്കുമ്പോൾ ഭാഗ്യാങ്കം ${n} പൂർണ്ണ ജനനത്തീയതിയുടെ തുകയാണ്. ${p} ഗ്രഹവും ${el} തത്ത്വവും ചേർന്ന് 28–32 വയസ്സിനുശേഷമുള്ള ജീവിതപാതയെ ഇത് വിവരിക്കുന്നു.`,
    meaningShadow: (n, p, w) =>
      `ഭാഗ്യാങ്കം ${n}-ന്റെ പ്രധാന പാഠം ${p} ഊർജ്ജം സന്തുലിതമാക്കുക എന്നതാണ്. സമ്മർദ്ദത്തിൽ "${w}" ഒഴിവാക്കുന്നത് സ്ഥിരമായ പുരോഗതി നൽകും.`,
    marriage: (n, p) => [
      `വിവാഹജീവിതത്തിൽ ഭാഗ്യാങ്കം ${n} ഉള്ളവർ തങ്ങളുടെ ലക്ഷ്യങ്ങളും ${p} സ്വഭാവവും മാനിക്കുന്ന പങ്കാളിയുമായി സന്തോഷകരമായി ജീവിക്കുന്നു.`,
      `തുറന്ന ആശയവിനിമയവും പരസ്പര ബഹുമാനവും ബന്ധത്തെ ശക്തിപ്പെടുത്തും.`,
    ],
    spiritual: (n, p, el, tarot) => [
      `ആത്മീയമായി ഭാഗ്യാങ്കം ${n}, ${p}, ${el} ഗുണങ്ങളെ ജ്ഞാനമായും സേവനമായും മാറ്റാൻ പ്രചോദിപ്പിക്കുന്നു.`,
      `ടാരോയിലെ "${tarot}" കാർഡ് ഈ പാതയുടെ പ്രതീകമാണ് — പതിവായ ആത്മപരിശോധന ഉൾക്കാഴ്ച വ്യക്തമാക്കുന്നു.`,
    ],
    lifeLessons: (n, s, w, p) => [
      `നിങ്ങളുടെ പ്രധാന കഴിവ് (${s}) ദീർഘകാല മൂല്യം സൃഷ്ടിക്കാൻ ഉപയോഗിക്കുക.`,
      `പ്രതിസന്ധിയിൽ "${w}" ഒഴിവാക്കി ക്ഷമയോടെ തീരുമാനമെടുക്കുക.`,
      `ഭാഗ്യാങ്കം ${n}-ൽ ${p} സ്വാധീനത്തെ അച്ചടക്കത്തോടെ സന്തുലിതമാക്കുക.`,
    ],
    journalPrompts: (n, p) => [
      `എന്റെ ഏത് തീരുമാനങ്ങളിലാണ് ഭാഗ്യാങ്കം ${n} (${p}) ഊർജ്ജം വ്യക്തമായി കാണുന്നത്?`,
      `അടുത്ത 90 ദിവസത്തിൽ എന്റെ ലക്ഷ്യത്തിനായി ഞാൻ എടുക്കുന്ന ഒരു ഉറച്ച ചുവടുവയ്പ് എന്താണ്?`,
      `സമ്മർദ്ദത്തിൽ എന്നെ വേഗം ശാന്തനാക്കുന്ന ശീലം ഏതാണ്?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ഭാഗ്യാങ്കം ${self}-ഉം ${other}-ഉം തമ്മിൽ സ്വാഭാവിക ധാരണയും ദീർഘകാല സഹകരണവും ഉണ്ടാകുന്നു.`
        : v === "medium"
          ? `ഭാഗ്യാങ്കം ${self}-ഉം ${other}-ഉം വ്യക്തമായ ആശയവിനിമയത്തിലൂടെ സ്ഥിരമായ ബന്ധം വളർത്തുന്നു.`
          : `ഭാഗ്യാങ്കം ${self}-ഉം ${other}-ഉം വ്യത്യസ്ത കാഴ്ചപ്പാടുകൾ കൊണ്ടുവരുന്നു; ക്ഷമയോടെ ആഴമുള്ള വളർച്ച ലഭിക്കും.`,
  },
  pa: {
    lifePathWord: "ਭਾਗਿਆਂਕ",
    masterWord: "ਮਾਸਟਰ ਅੰਕ",
    mulankWord: "ਮੂਲਾਂਕ",
    hero: (n, arch, p, el) =>
      `ਭਾਗਿਆਂਕ ${n} (${arch}) ਤੁਹਾਡੀ ਪੂਰੀ ਜਨਮ ਤਾਰੀਖ ਤੋਂ ਨਿਕਲਿਆ ਜੀਵਨ ਮਾਰਗ ਹੈ। ${p} ਅਤੇ ${el} ਤੱਤ ਦੇ ਪ੍ਰਭਾਵ ਨਾਲ ਇਹ ਤੁਹਾਡੇ ਲੰਬੇ ਸਮੇਂ ਦੇ ਟੀਚੇ, ਕਰੀਅਰ ਦੀ ਦਿਸ਼ਾ ਅਤੇ ਜੀਵਨ ਸਬਕ ਦਰਸਾਉਂਦਾ ਹੈ।`,
    quickAnswer: (n, arch, p, el) =>
      `ਅੰਕ ਵਿਗਿਆਨ ਵਿੱਚ ਭਾਗਿਆਂਕ ${n} (${arch}) ਜੀਵਨ ਦੀ ਮੁੱਖ ਦਿਸ਼ਾ ਅਤੇ ਮੌਕਿਆਂ ਦਾ ਪ੍ਰਤੀਕ ਹੈ। ${p} ਸਵਾਮੀ ਅਤੇ ${el} ਤੱਤ ਨਾਲ ਅਨੁਭਵ ਰਾਹੀਂ ਸਥਿਰ ਸਫਲਤਾ ਮਿਲਦੀ ਹੈ।`,
    calcNote: (n) =>
      `ਆਪਣੀ ਪੂਰੀ ਜਨਮ ਤਾਰੀਖ (ਦਿਨ-ਮਹੀਨਾ-ਸਾਲ) ਦੇ ਸਾਰੇ ਅੰਕਾਂ ਨੂੰ ਜੋੜ ਕੇ ${n} ਤੱਕ ਘਟਾਓ (ਮਾਸਟਰ ਅੰਕ 11, 22, 33 ਨਹੀਂ ਘਟਾਏ ਜਾਂਦੇ)।`,
    meaningIntro: (n, p, el) =>
      `ਮੂਲਾਂਕ ਰੋਜ਼ਾਨਾ ਸੁਭਾਅ ਦੱਸਦਾ ਹੈ, ਜਦਕਿ ਭਾਗਿਆਂਕ ${n} ਪੂਰੀ ਜਨਮ ਤਾਰੀਖ ਦਾ ਜੋੜ ਹੈ। ${p} ਗ੍ਰਹਿ ਅਤੇ ${el} ਤੱਤ ਨਾਲ ਇਹ 28–32 ਸਾਲ ਦੀ ਉਮਰ ਤੋਂ ਬਾਅਦ ਦੀ ਦਿਸ਼ਾ ਦੱਸਦਾ ਹੈ।`,
    meaningShadow: (n, p, w) =>
      `ਭਾਗਿਆਂਕ ${n} ਦਾ ਮੁੱਖ ਸਬਕ ${p} ਦੀ ਊਰਜਾ ਨੂੰ ਸੰਤੁਲਿਤ ਰੱਖਣਾ ਹੈ। ਦਬਾਅ ਵੇਲੇ "${w}" ਤੋਂ ਬਚਣ ਨਾਲ ਸਥਿਰ ਤਰੱਕੀ ਮਿਲਦੀ ਹੈ।`,
    marriage: (n, p) => [
      `ਵਿਆਹੁਤਾ ਜੀਵਨ ਵਿੱਚ ਭਾਗਿਆਂਕ ${n} ਵਾਲੇ ਲੋਕ ਉਸ ਸਾਥੀ ਨਾਲ ਖੁਸ਼ ਰਹਿੰਦੇ ਹਨ ਜੋ ਉਨ੍ਹਾਂ ਦੇ ਟੀਚੇ ਅਤੇ ${p} ਸੁਭਾਅ ਦਾ ਸਤਿਕਾਰ ਕਰੇ।`,
      `ਖੁੱਲ੍ਹਾ ਸੰਵਾਦ ਅਤੇ ਆਪਸੀ ਭਰੋਸਾ ਰਿਸ਼ਤੇ ਨੂੰ ਮਜ਼ਬੂਤ ਰੱਖਦਾ ਹੈ।`,
    ],
    spiritual: (n, p, el, tarot) => [
      `ਅਧਿਆਤਮਕ ਪੱਧਰ 'ਤੇ ਭਾਗਿਆਂਕ ${n} ਤੁਹਾਨੂੰ ${p} ਅਤੇ ${el} ਗੁਣਾਂ ਨੂੰ ਗਿਆਨ ਅਤੇ ਸੇਵਾ ਵਿੱਚ ਬਦਲਣ ਲਈ ਪ੍ਰੇਰਦਾ ਹੈ।`,
      `ਟੈਰੋ ਦਾ "${tarot}" ਕਾਰਡ ਇਸ ਮਾਰਗ ਦਾ ਪ੍ਰਤੀਕ ਹੈ — ਨਿਯਮਿਤ ਚਿੰਤਨ ਅੰਤਰ-ਗਿਆਨ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ।`,
    ],
    lifeLessons: (n, s, w, p) => [
      `ਆਪਣੀ ਮੁੱਖ ਤਾਕਤ (${s}) ਨੂੰ ਲੰਬੇ ਸਮੇਂ ਦੀ ਕਦਰ ਬਣਾਉਣ ਲਈ ਵਰਤੋ।`,
      `ਮੁਸ਼ਕਲ ਸਮੇਂ "${w}" ਤੋਂ ਬਚ ਕੇ ਧੀਰਜ ਨਾਲ ਫ਼ੈਸਲੇ ਲਓ।`,
      `ਭਾਗਿਆਂਕ ${n} ਉੱਤੇ ${p} ਦੇ ਪ੍ਰਭਾਵ ਨੂੰ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਸੰਤੁਲਿਤ ਕਰੋ।`,
    ],
    journalPrompts: (n, p) => [
      `ਮੇਰੇ ਕਿਹੜੇ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਭਾਗਿਆਂਕ ${n} (${p}) ਦੀ ਅਸਲੀ ਊਰਜਾ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ?`,
      `ਅਗਲੇ 90 ਦਿਨਾਂ ਵਿੱਚ ਆਪਣੇ ਟੀਚੇ ਲਈ ਮੈਂ ਕਿਹੜਾ ਇੱਕ ਪੱਕਾ ਕਦਮ ਚੁੱਕਾਂਗਾ/ਚੁੱਕਾਂਗੀ?`,
      `ਤਣਾਅ ਵਿੱਚ ਕਿਹੜੀ ਆਦਤ ਮੈਨੂੰ ਸ਼ਾਂਤ ਅਤੇ ਕੇਂਦਰਿਤ ਕਰਦੀ ਹੈ?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ਭਾਗਿਆਂਕ ${self} ਅਤੇ ਅੰਕ ${other} ਵਿਚਕਾਰ ਕੁਦਰਤੀ ਸਮਝ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਦਾ ਸਹਿਯੋਗ ਹੁੰਦਾ ਹੈ।`
        : v === "medium"
          ? `ਭਾਗਿਆਂਕ ${self} ਅਤੇ ਅੰਕ ${other} ਸਪਸ਼ਟ ਸੰਵਾਦ ਅਤੇ ਆਦਰ ਨਾਲ ਸਥਿਰ ਸਾਂਝੇਦਾਰੀ ਬਣਾਉਂਦੇ ਹਨ।`
          : `ਭਾਗਿਆਂਕ ${self} ਅਤੇ ਅੰਕ ${other} ਵੱਖਰੇ ਨਜ਼ਰੀਏ ਲਿਆਉਂਦੇ ਹਨ; ਧੀਰਜ ਨਾਲ ਇਹ ਡੂੰਘਾ ਵਿਕਾਸ ਦਿੰਦਾ ਹੈ।`,
  },
  or: {
    lifePathWord: "ଭାଗ୍ୟାଙ୍କ",
    masterWord: "ମାଷ୍ଟର ସଂଖ୍ୟା",
    mulankWord: "ମୂଳାଙ୍କ",
    hero: (n, arch, p, el) =>
      `ଭାଗ୍ୟାଙ୍କ ${n} (${arch}) ଆପଣଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖରୁ ନିର୍ମିତ ଜୀବନ ପଥ। ${p} ଓ ${el} ତତ୍ତ୍ଵ ପ୍ରଭାବରେ ଏହା ଦୀର୍ଘକାଳୀନ ଲକ୍ଷ୍ୟ, କ୍ୟାରିଅର ଦିଗ ଏବଂ ଜୀବନ ଶିକ୍ଷା ଦର୍ଶାଏ।`,
    quickAnswer: (n, arch, p, el) =>
      `ଅଙ୍କଶାସ୍ତ୍ରରେ ଭାଗ୍ୟାଙ୍କ ${n} (${arch}) ଜୀବନର ମୁଖ୍ୟ ଦିଗ ଓ ସୁଯୋଗର ପ୍ରତୀକ। ${p} ଅଧିପତି ଓ ${el} ତତ୍ତ୍ଵ ସହ ଅନୁଭବରୁ ସ୍ଥିର ସଫଳତା ମିଳେ।`,
    calcNote: (n) =>
      `ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖ (ଦିନ-ମାସ-ବର୍ଷ) ର ସମସ୍ତ ଅଙ୍କ ଯୋଗ କରି ${n} ପର୍ଯ୍ୟନ୍ତ ହ୍ରାସ କରନ୍ତୁ (ମାଷ୍ଟର ସଂଖ୍ୟା ୧୧, ୨୨, ୩୩ ହ୍ରାସ କରାଯାଏ ନାହିଁ)।`,
    meaningIntro: (n, p, el) =>
      `ମୂଳାଙ୍କ ଦୈନନ୍ଦିନ ସ୍ଵଭାବ ଦର୍ଶାଇଲେ ଭାଗ୍ୟାଙ୍କ ${n} ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖର ଯୋଗଫଳ। ${p} ଗ୍ରହ ଓ ${el} ତତ୍ତ୍ଵ ସହ ଏହା ୨୮–୩୨ ବର୍ଷ ପରେ ଜୀବନର ଦିଗ ବୁଝାଏ।`,
    meaningShadow: (n, p, w) =>
      `ଭାଗ୍ୟାଙ୍କ ${n} ର ମୁଖ୍ୟ ଶିକ୍ଷା ${p} ଶକ୍ତିକୁ ସନ୍ତୁଳିତ ରଖିବା। ଚାପ ସମୟରେ "${w}" ରୁ ଦୂରେଇ ରହିଲେ ସ୍ଥାୟୀ ପ୍ରଗତି ମିଳେ।`,
    marriage: (n, p) => [
      `ବିବାହ ଜୀବନରେ ଭାଗ୍ୟାଙ୍କ ${n} ବ୍ୟକ୍ତିମାନେ ତାଙ୍କ ଲକ୍ଷ୍ୟ ଓ ${p} ସ୍ଵଭାବକୁ ସମ୍ମାନ କରୁଥିବା ସାଥୀଙ୍କ ସହ ଖୁସିରେ ରହନ୍ତି।`,
      `ସ୍ପଷ୍ଟ ଆଲୋଚନା ଓ ପରସ୍ପର ବିଶ୍ଵାସ ସମ୍ପର୍କକୁ ଦୃଢ଼ କରେ।`,
    ],
    spiritual: (n, p, el, tarot) => [
      `ଆଧ୍ୟାତ୍ମିକ ଦୃଷ୍ଟିରୁ ଭାଗ୍ୟାଙ୍କ ${n} ଆପଣଙ୍କୁ ${p} ଓ ${el} ଗୁଣକୁ ଜ୍ଞାନ ଏବଂ ସେବାରେ ପରିଣତ କରିବାକୁ ପ୍ରେରଣା ଦିଏ।`,
      `ଟ୍ୟାରୋ "${tarot}" କାର୍ଡ ଏହି ପଥର ପ୍ରତୀକ — ନିୟମିତ ଆତ୍ମଚିନ୍ତନ ଅନ୍ତର୍ଜ୍ଞାନକୁ ସ୍ପଷ୍ଟ କରେ।`,
    ],
    lifeLessons: (n, s, w, p) => [
      `ଆପଣଙ୍କ ମୁଖ୍ୟ ଶକ୍ତି (${s}) କୁ ଦୀର୍ଘକାଳୀନ ମୂଲ୍ୟ ସୃଷ୍ଟିରେ ଲଗାନ୍ତୁ।`,
      `କଠିନ ସମୟରେ "${w}" ଏଡ଼ାଇ ଧୈର୍ଯ୍ୟର ସହ ନିଷ୍ପତ୍ତି ନିଅନ୍ତୁ।`,
      `ଭାଗ୍ୟାଙ୍କ ${n} ଉପରେ ${p} ପ୍ରଭାବକୁ ଶୃଙ୍ଖଳା ସହ ସନ୍ତୁଳିତ କରନ୍ତୁ।`,
    ],
    journalPrompts: (n, p) => [
      `ମୋର କେଉଁ ନିଷ୍ପତ୍ତିରେ ଭାଗ୍ୟାଙ୍କ ${n} (${p}) ଶକ୍ତି ସ୍ପଷ୍ଟ ଭାବେ ଦେଖାଯାଏ?`,
      `ଆଗାମୀ ୯୦ ଦିନରେ ମୋ ଲକ୍ଷ୍ୟ ପାଇଁ ମୁଁ କେଉଁ ଗୋଟିଏ ସ୍ପଷ୍ଟ ପଦକ୍ଷେପ ନେବି?`,
      `ଚାପ ସମୟରେ କେଉଁ ଅଭ୍ୟାସ ମୋତେ ଶାନ୍ତ କରେ?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ଭାଗ୍ୟାଙ୍କ ${self} ଓ ${other} ମଧ୍ୟରେ ସ୍ଵାଭାବିକ ବୁଝାମଣା ଓ ଦୀର୍ଘକାଳୀନ ସହଯୋଗ ରହିଥାଏ।`
        : v === "medium"
          ? `ଭାଗ୍ୟାଙ୍କ ${self} ଓ ${other} ସ୍ପଷ୍ଟ ଆଲୋଚନା ଓ ସମ୍ମାନ ସହ ସ୍ଥିର ସମ୍ପର୍କ ଗଢ଼ନ୍ତି।`
          : `ଭାଗ୍ୟାଙ୍କ ${self} ଓ ${other} ଭିନ୍ନ ଦୃଷ୍ଟିକୋଣ ଆଣନ୍ତି; ଧୈର୍ଯ୍ୟରେ ଏହା ଗଭୀର ପରିପକ୍ଵତା ଦିଏ।`,
  },
  as: {
    lifePathWord: "ভাগ্যাংক",
    masterWord: "মাষ্টাৰ সংখ্যা",
    mulankWord: "মূলাংক",
    hero: (n, arch, p, el) =>
      `ভাগ্যাংক ${n} (${arch}) আপোনাৰ সম্পূৰ্ণ জন্ম তাৰিখৰ পৰা নিৰ্ণীত জীৱনপথ। ${p} আৰু ${el} উপাদানৰ প্ৰভাৱত ই দীৰ্ঘম্যাদী লক্ষ্য, কেৰিয়াৰৰ দিশ আৰু জীৱন পাঠ প্ৰকাশ কৰে।`,
    quickAnswer: (n, arch, p, el) =>
      `সংখ্যাশাস্ত্ৰত ভাগ্যাংক ${n} (${arch}) জীৱনৰ মূল দিশ আৰু সুযোগৰ প্ৰতীক। ${p} অধিপতি আৰু ${el} শক্তিৰে অভিজ্ঞতাৰ মাজেৰে স্থায়ী সফলতা আহে।`,
    calcNote: (n) =>
      `সম্পূৰ্ণ জন্ম তাৰিখৰ (দিন-মাহ-বছৰ) সকলো অংক যোগ কৰি ${n} লৈ হ্ৰাস কৰক (মাষ্টাৰ সংখ্যা ১১, ২২, ৩৩ হ্ৰাস নকৰে)।`,
    meaningIntro: (n, p, el) =>
      `মূলাংকে দৈনন্দিন স্বভাৱ দেখুৱাই, আনহাতে ভাগ্যাংক ${n} সম্পূৰ্ণ জন্ম তাৰিখৰ যোগফল। ${p} গ্ৰহ আৰু ${el} উপাদানৰ সৈতে ই ২৮–৩২ বছৰৰ পাছৰ জীৱনৰ দিশ বুজায়।`,
    meaningShadow: (n, p, w) =>
      `ভাগ্যাংক ${n}-ৰ মূল পাঠ হৈছে ${p} শক্তিক সন্তুলনত ৰখা। চাপৰ সময়ত "${w}" ৰ পৰা সাৱধান হ'লে স্থায়ী উন্নতি হয়।`,
    marriage: (n, p) => [
      `বিবাহ আৰু পৰিয়ালত ভাগ্যাংক ${n}-ৰ ব্যক্তিসকল তেনে সংগীৰ সৈতে সুখী হয় যিয়ে তেওঁলোকৰ লক্ষ্য আৰু ${p} স্বভাৱক সন্মান কৰে।`,
      `মুকলি আলোচনা আৰু পাৰস্পৰিক বিশ্বাসে সম্পৰ্কক গভীৰ কৰে।`,
    ],
    spiritual: (n, p, el, tarot) => [
      `আধ্যাত্মিকভাৱে ভাগ্যাংক ${n}-এ আপোনাক ${p} আৰু ${el} গুণক জ্ঞান আৰু সেৱালৈ ৰূপান্তৰ কৰিবলৈ প্ৰেৰণা দিয়ে।`,
      `টেৰো "${tarot}" কাৰ্ড এই পথৰ প্ৰতীক — নিয়মীয়া আত্মচিন্তনে অন্তৰ্দৃষ্টি স্পষ্ট কৰে।`,
    ],
    lifeLessons: (n, s, w, p) => [
      `আপোনাৰ মূল শক্তি (${s}) দীৰ্ঘম্যাদী মূল্য সৃষ্টিত ব্যৱহাৰ কৰক।`,
      `কঠিন সময়ত "${w}" এৰাই ধৈৰ্য্যৰে সিদ্ধান্ত লওক।`,
      `ভাগ্যাংক ${n}-ত ${p} প্ৰভাৱক অনুশাসনৰ সৈতে সন্তুলিত কৰক।`,
    ],
    journalPrompts: (n, p) => [
      `মোৰ কোন সিদ্ধান্তত ভাগ্যাংক ${n} (${p}) শক্তি স্পষ্টকৈ প্ৰকাশ পায়?`,
      `অহা ৯০ দিনত মোৰ লক্ষ্যৰ বাবে মই কোন এটা নিৰ্দিষ্ট পদক্ষেপ ল'ম?`,
      `চাপৰ সময়ত কোন অভ্যাসে মোক শান্ত আৰু মনোযোগী কৰে?`,
    ],
    compatNote: (self, other, v) =>
      v === "high"
        ? `ভাগ্যাংক ${self} আৰু ${other}-ৰ মাজত স্বাভাৱিক বুজাবুজি আৰু দীৰ্ঘম্যাদী সহযোগিতা থাকে।`
        : v === "medium"
          ? `ভাগ্যাংক ${self} আৰু ${other} স্পষ্ট আলোচনা আৰু সন্মানৰ দ্বাৰা স্থিৰ সম্পৰ্ক গঢ়ে।`
          : `ভাগ্যাংক ${self} আৰু ${other} ভিন্ন দৃষ্টিভংগী আনে; ধৈৰ্য্য থাকিলে গভীৰ বিকাশ হয়।`,
  },
};

function countWords(parts: (string | undefined)[]): number {
  return parts
    .filter(Boolean)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * Loads the localized Mulank entry map for any non-English locale (including Hindi via `hi-mulank.ts`).
 */
export async function loadAnyLocalizedMulankMap(
  lang: Exclude<LocaleCode, "en">,
): Promise<LocalizedMulankLocaleMap | null> {
  if (lang === "hi") {
    const { HI_MULANK_PAGES } = await import("@/data/hi-mulank");
    const map = {} as LocalizedMulankLocaleMap;
    for (const p of HI_MULANK_PAGES) {
      map[p.number] = {
        archetype: p.archetype,
        hero: p.hero,
        deity: p.deity,
        direction: p.direction,
        gemstone: p.gemstone,
        meaning: p.meaning,
        personality: p.personality,
        strengths: p.strengths,
        weaknesses: p.weaknesses,
        career: p.career,
        careerPaths: p.careerPaths,
        love: p.love,
        health: p.health,
        money: p.money,
        remedies: p.remedies,
        compatibilityNotes: Object.fromEntries(p.compatibility.map((c) => [c.number, c.note])),
        famous: [],
        affirmation: p.affirmation,
        journalPrompts: [],
        faqs: p.faqs,
      };
    }
    return map;
  }
  return loadLocalizedMulankMap(lang);
}

/**
 * Builds rich, authentic, non-English body content for `/<lang>/numerology/life-path-*`
 * and `/<lang>/numerology/master-number-*`.
 */
export async function buildLocalizedNumerologyContent(
  page: NumerologyPage,
  lang: LocaleCode,
): Promise<LocalizedNumerologyContent | undefined> {
  if (lang === "en") return undefined;
  const tpl = TEMPLATES[lang];
  const map = await loadAnyLocalizedMulankMap(lang);
  const baseDigit = page.number === 11 ? 2 : page.number === 22 ? 4 : page.number === 33 ? 6 : page.number;
  const entry: LocalizedMulankEntry | undefined = map?.[baseDigit];

  const localizedPlanet = getLocalizedPlanet(page.planet, lang);
  const localizedElement = getLocalizedElement(page.element, lang);
  const localizedTarot = getLocalizedCardNameBySlug(page.tarotSlug, page.tarotCard, lang);
  const archetype = getLocalizedNumerologyArchetype(page.slug, page.archetype, lang);

  const primaryStrength = entry?.strengths?.[0] ?? archetype;
  const primaryWeakness = entry?.weaknesses?.[0] ?? archetype;

  const meaning = [
    tpl.meaningIntro(page.number, localizedPlanet, localizedElement),
    ...(entry?.meaning ?? []),
    tpl.meaningShadow(page.number, localizedPlanet, primaryWeakness),
  ];
  const personality = entry?.personality ?? [tpl.hero(page.number, archetype, localizedPlanet, localizedElement)];
  const strengths = entry?.strengths ?? [];
  const weaknesses = entry?.weaknesses ?? [];
  const career = entry?.career ?? [];
  const careerPaths = entry?.careerPaths ?? [];
  const relationships = entry?.love ?? [];
  const marriage = tpl.marriage(page.number, localizedPlanet);
  const money = entry?.money ?? [];
  const health = entry?.health ?? [];
  const spiritual = tpl.spiritual(page.number, localizedPlanet, localizedElement, localizedTarot);
  const compatibility: NumerologyCompatibility[] = page.compatibility.map((c) => {
    const numKey = /^[1-9]$/.test(c.number.trim()) ? Number(c.number.trim()) : null;
    const note =
      (!page.isMaster && numKey && entry?.compatibilityNotes?.[numKey]) ||
      tpl.compatNote(page.number, c.number, c.verdict);
    return { ...c, note };
  });
  const lifeLessons = tpl.lifeLessons(page.number, primaryStrength, primaryWeakness, localizedPlanet);
  const journalPrompts = tpl.journalPrompts(page.number, localizedPlanet);
  const affirmation = entry?.affirmation ?? tpl.quickAnswer(page.number, archetype, localizedPlanet, localizedElement);
  const hero = tpl.hero(page.number, archetype, localizedPlanet, localizedElement);
  const quickAnswer = tpl.quickAnswer(page.number, archetype, localizedPlanet, localizedElement);
  const calculationNote = tpl.calcNote(page.number);

  const wordCount = countWords([
    hero,
    quickAnswer,
    calculationNote,
    ...meaning,
    ...personality,
    ...strengths,
    ...weaknesses,
    ...career,
    ...careerPaths,
    ...relationships,
    ...marriage,
    ...money,
    ...health,
    ...spiritual,
    ...compatibility.map((c) => c.note),
    ...lifeLessons,
    ...journalPrompts,
    affirmation,
  ]);

  return {
    archetype,
    hero,
    quickAnswer,
    calculationNote,
    meaning,
    personality,
    strengths,
    weaknesses,
    career,
    careerPaths,
    relationships,
    marriage,
    money,
    health,
    spiritual,
    compatibility,
    lifeLessons,
    journalPrompts,
    affirmation,
    wordCount: Math.max(wordCount, 280),
  };
}
