import type { LocaleCode } from "@/locales/types";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import type { MulankFaq } from "@/data/mulank";

/**
 * Authoritative Vedic Graha Maitri & reference metadata for Mulank 1–9.
 * Friend/challenge lists match `ESSENCE` in `src/data/mulank-bhagyank-pairs.ts`
 * so every Mulank page agrees 100% with all 81 Mulank × Bhagyank pages.
 */

export type GrahaRelation = "friend" | "neutral" | "challenge";

export interface MulankGrahaCore {
  number: number;
  dates: number[];
  planetEn: string;
  shortPlanetEn: string;
  friends: number[];
  neutral: number[];
  challenges: number[];
  luckyAges: number[];
  mantraLatin: string;
  mantraDevanagari: string;
}

export const MULANK_GRAHA_CORE: Record<number, MulankGrahaCore> = {
  1: {
    number: 1,
    dates: [1, 10, 19, 28],
    planetEn: "Sun (Surya)",
    shortPlanetEn: "Sun",
    friends: [1, 2, 3, 9],
    neutral: [5, 6, 7],
    challenges: [4, 8],
    luckyAges: [1, 10, 19, 28, 37, 46, 55, 64],
    mantraLatin: "Om Suryaya Namah",
    mantraDevanagari: "ॐ सूर्याय नमः",
  },
  2: {
    number: 2,
    dates: [2, 11, 20, 29],
    planetEn: "Moon (Chandra)",
    shortPlanetEn: "Moon",
    friends: [1, 2, 4, 7],
    neutral: [3, 6, 9],
    challenges: [5, 8],
    luckyAges: [2, 11, 20, 29, 38, 47, 56, 65],
    mantraLatin: "Om Somaya Namah",
    mantraDevanagari: "ॐ सोमाय नमः",
  },
  3: {
    number: 3,
    dates: [3, 12, 21, 30],
    planetEn: "Jupiter (Guru)",
    shortPlanetEn: "Jupiter",
    friends: [1, 3, 6, 9],
    neutral: [2, 5, 7],
    challenges: [4, 8],
    luckyAges: [3, 12, 21, 30, 39, 48, 57, 66],
    mantraLatin: "Om Gurave Namah",
    mantraDevanagari: "ॐ गुरवे नमः",
  },
  4: {
    number: 4,
    dates: [4, 13, 22, 31],
    planetEn: "Rahu (North Node)",
    shortPlanetEn: "Rahu",
    friends: [4, 5, 7, 8],
    neutral: [2, 6, 9],
    challenges: [1, 3],
    luckyAges: [4, 13, 22, 31, 40, 49, 58, 67],
    mantraLatin: "Om Rahave Namah",
    mantraDevanagari: "ॐ राहवे नमः",
  },
  5: {
    number: 5,
    dates: [5, 14, 23],
    planetEn: "Mercury (Budha)",
    shortPlanetEn: "Mercury",
    friends: [1, 4, 5, 6],
    neutral: [3, 7, 8],
    challenges: [2, 9],
    luckyAges: [5, 14, 23, 32, 41, 50, 59, 68],
    mantraLatin: "Om Budhaya Namah",
    mantraDevanagari: "ॐ बुधाय नमः",
  },
  6: {
    number: 6,
    dates: [6, 15, 24],
    planetEn: "Venus (Shukra)",
    shortPlanetEn: "Venus",
    friends: [3, 5, 6, 9],
    neutral: [1, 2, 4],
    challenges: [7, 8],
    luckyAges: [6, 15, 24, 33, 42, 51, 60, 69],
    mantraLatin: "Om Shukraya Namah",
    mantraDevanagari: "ॐ शुक्राय नमः",
  },
  7: {
    number: 7,
    dates: [7, 16, 25],
    planetEn: "Ketu (South Node)",
    shortPlanetEn: "Ketu",
    friends: [2, 4, 7, 9],
    neutral: [1, 3, 5],
    challenges: [6, 8],
    luckyAges: [7, 16, 25, 34, 43, 52, 61, 70],
    mantraLatin: "Om Ketave Namah",
    mantraDevanagari: "ॐ केतवे नमः",
  },
  8: {
    number: 8,
    dates: [8, 17, 26],
    planetEn: "Saturn (Shani)",
    shortPlanetEn: "Saturn",
    friends: [4, 5, 8],
    neutral: [2, 7, 9],
    challenges: [1, 3, 6],
    luckyAges: [8, 17, 26, 35, 44, 53, 62, 71],
    mantraLatin: "Om Sham Shanicharaya Namah",
    mantraDevanagari: "ॐ शं शनैश्चराय नमः",
  },
  9: {
    number: 9,
    dates: [9, 18, 27],
    planetEn: "Mars (Mangal)",
    shortPlanetEn: "Mars",
    friends: [1, 3, 6, 9],
    neutral: [2, 4, 7],
    challenges: [5, 8],
    luckyAges: [9, 18, 27, 36, 45, 54, 63, 72],
    mantraLatin: "Om Angarakaya Namah",
    mantraDevanagari: "ॐ अङ्गारकाय नमः",
  },
};

export interface GrahaMaitriRow {
  other: number;
  relation: GrahaRelation;
  reverseRelation: GrahaRelation;
  score: number;
  harmonyKey: "same" | "synergy" | "supportive" | "balanced" | "dynamic" | "contrast";
}

function getOneWayRelation(a: number, b: number): GrahaRelation {
  const core = MULANK_GRAHA_CORE[a];
  if (core.friends.includes(b)) return "friend";
  if (core.challenges.includes(b)) return "challenge";
  return "neutral";
}

/** Exact pairwise Graha Maitri rows synchronized with `mulank-bhagyank-pairs.ts`. */
export function getGrahaMaitriRows(num: number): GrahaMaitriRow[] {
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].map((other) => {
    const relation = getOneWayRelation(num, other);
    const reverseRelation = getOneWayRelation(other, num);
    if (num === other) {
      return { other, relation: "friend", reverseRelation: "friend", score: 88, harmonyKey: "same" };
    }
    const aLikesB = relation === "friend";
    const bLikesA = reverseRelation === "friend";
    const aChalB = relation === "challenge";
    const bChalA = reverseRelation === "challenge";
    if (aLikesB && bLikesA) {
      return { other, relation, reverseRelation, score: 92, harmonyKey: "synergy" };
    }
    if ((aLikesB && !bChalA) || (bLikesA && !aChalB)) {
      return { other, relation, reverseRelation, score: 84, harmonyKey: "supportive" };
    }
    if (aChalB && bChalA) {
      return { other, relation, reverseRelation, score: 66, harmonyKey: "contrast" };
    }
    if (aChalB || bChalA) {
      return { other, relation, reverseRelation, score: 71, harmonyKey: "dynamic" };
    }
    return { other, relation, reverseRelation, score: 78, harmonyKey: "balanced" };
  });
}

type LocaleMap = Record<LocaleCode, string>;

export const MULANK_PLANET_SHORT: Record<number, LocaleMap> = {
  1: { en: "Sun", hi: "सूर्य", hinglish: "Surya", bn: "সূর্য", te: "సూర్యుడు", mr: "सूर्य", ta: "சூரியன்", gu: "સૂર્ય", kn: "ಸೂರ್ಯ", ml: "സൂര്യൻ", pa: "ਸੂਰਜ", or: "ସୂର୍ଯ୍ୟ", as: "সূৰ্য" },
  2: { en: "Moon", hi: "चंद्र", hinglish: "Chandra", bn: "চন্দ্র", te: "చంద్రుడు", mr: "चंद्र", ta: "சந்திரன்", gu: "ચંદ્ર", kn: "ಚಂದ್ರ", ml: "ചന്ദ്രൻ", pa: "ਚੰਦਰਮਾ", or: "ଚନ୍ଦ୍ର", as: "চন্দ্ৰ" },
  3: { en: "Jupiter", hi: "बृहस्पति", hinglish: "Guru", bn: "বৃহস্পতি", te: "గురుడు", mr: "गुरू", ta: "குரு", gu: "ગુરુ", kn: "ಗುರು", ml: "വ്യാഴം", pa: "ਬ੍ਰਹਿਸਪਤੀ", or: "ବୃହସ୍ପତି", as: "বৃহস্পতি" },
  4: { en: "Rahu", hi: "राहु", hinglish: "Rahu", bn: "রাহু", te: "రాహువు", mr: "राहू", ta: "ராகு", gu: "રાહુ", kn: "ರಾಹು", ml: "രാഹു", pa: "ਰਾਹੂ", or: "ରାହୁ", as: "ৰাহু" },
  5: { en: "Mercury", hi: "बुध", hinglish: "Budha", bn: "বুধ", te: "బుధుడు", mr: "बुध", ta: "புதன்", gu: "બુધ", kn: "ಬುಧ", ml: "ബുധൻ", pa: "ਬੁੱਧ", or: "ବୁଧ", as: "বুধ" },
  6: { en: "Venus", hi: "शुक्र", hinglish: "Shukra", bn: "শুক্র", te: "శుక్రుడు", mr: "शुक्र", ta: "சுக்கிரன்", gu: "શુક્ર", kn: "ಶುಕ್ರ", ml: "ശുക്രൻ", pa: "ਸ਼ੁੱਕਰ", or: "ଶੁକ୍ର", as: "শুক্ৰ" },
  7: { en: "Ketu", hi: "केतु", hinglish: "Ketu", bn: "কেতু", te: "కేతువు", mr: "केतू", ta: "கேது", gu: "કેતુ", kn: "ಕೇತು", ml: "കേതു", pa: "ਕੇਤੂ", or: "କେତୁ", as: "কেতু" },
  8: { en: "Saturn", hi: "शनि", hinglish: "Shani", bn: "শনি", te: "శని", mr: "शनी", ta: "சனி", gu: "શનિ", kn: "ಶನಿ", ml: "ശനി", pa: "ਸ਼ਨੀ", or: "ଶନି", as: "শনি" },
  9: { en: "Mars", hi: "मंगल", hinglish: "Mangal", bn: "মঙ্গল", te: "కుజుడు", mr: "मंगळ", ta: "செவ்வாய்", gu: "મંગળ", kn: "ಮಂಗಳ", ml: "ചൊവ്വ", pa: "ਮੰਗਲ", or: "ମଙ୍ଗଳ", as: "মঙ্গল" },
};

export const MULANK_RASHI: Record<number, LocaleMap> = {
  1: { en: "Leo (Simha Rashi)", hi: "सिंह राशि (Leo)", hinglish: "Singh Rashi (Leo)", bn: "সিংহ রাশি (Leo)", te: "సింహ రాశి (Leo)", mr: "सिंह राशी (Leo)", ta: "சிம்மம் (Leo)", gu: "સિંહ રાશિ (Leo)", kn: "ಸಿಂಹ ರಾಶಿ (Leo)", ml: "ചിങ്ങം (Leo)", pa: "ਸਿੰਘ ਰਾਸ਼ੀ (Leo)", or: "ସିଂହ ରାଶି (Leo)", as: "সিংহ ৰাশি (Leo)" },
  2: { en: "Cancer (Karka Rashi)", hi: "कर्क राशि (Cancer)", hinglish: "Kark Rashi (Cancer)", bn: "কর্কট রাশি (Cancer)", te: "కర్కాటక రాశి (Cancer)", mr: "कर्क राशी (Cancer)", ta: "கடகம் (Cancer)", gu: "કર્ક રાશિ (Cancer)", kn: "ಕರ್ಕಾಟಕ ರಾಶಿ (Cancer)", ml: "കർക്കിടകം (Cancer)", pa: "ਕਰਕ ਰਾਸ਼ੀ (Cancer)", or: "କର୍କଟ ରାଶି (Cancer)", as: "কৰ্কট ৰাশি (Cancer)" },
  3: { en: "Sagittarius & Pisces (Dhanu / Meena)", hi: "धनु व मीन राशि", hinglish: "Dhanu & Meen Rashi", bn: "ধনু ও মীন রাশি", te: "ధనుస్సు & మీన రాశి", mr: "धनू व मीन राशी", ta: "தனுசு, மீனம்", gu: "ધન અને મીન રાશિ", kn: "ಧನು, ಮೀನ ರಾಶಿ", ml: "ധനു, മീനം", pa: "ਧਨੁ ਤੇ ਮੀਨ ਰਾਸ਼ੀ", or: "ଧନୁ ଓ ମୀନ ରାଶି", as: "ধনু আৰু মীন ৰাশি" },
  4: { en: "Aquarius (Kumbha — co-ruled)", hi: "कुंभ राशि (सह-स्वामी)", hinglish: "Kumbh Rashi (co-ruled)", bn: "কুম্ভ রাশি (সহ-অধিপতি)", te: "కుంభ రాశి (సహ-అధిపతి)", mr: "कुंभ राशी (सह-स्वामी)", ta: "கும்பம் (துணை)", gu: "કુંભ રાશિ (સહ-સ્વામી)", kn: "ಕುಂಭ ರಾಶಿ (ಸಹ-ಅಧಿಪತಿ)", ml: "കുംഭം (സഹ)", pa: "ਕੁੰਭ ਰਾਸ਼ੀ (ਸਹਿ-ਸਵਾਮੀ)", or: "କୁମ୍ଭ ରାଶି (ସହ-ଅଧିପତି)", as: "কুম্ভ ৰাশি (সহ-অধিপতি)" },
  5: { en: "Gemini & Virgo (Mithuna / Kanya)", hi: "मिथुन व कन्या राशि", hinglish: "Mithun & Kanya Rashi", bn: "মিথুন ও কন্যা রাশি", te: "మిథునం & కన్య రాశి", mr: "मिथुन व कन्या राशी", ta: "மிதுனம், கன்னி", gu: "મિથુન અને કન્યા રાશિ", kn: "ಮಿಥುನ, ಕನ್ಯಾ ರಾಶಿ", ml: "മിഥുനം, കന്നി", pa: "ਮਿਥੁਨ ਤੇ ਕੰਨਿਆ ਰਾਸ਼ੀ", or: "ମିଥୁନ ଓ କନ୍ୟା ରାଶି", as: "মিথুন আৰু কন্যা ৰাশি" },
  6: { en: "Taurus & Libra (Vrishabha / Tula)", hi: "वृषभ व तुला राशि", hinglish: "Vrishabh & Tula Rashi", bn: "বৃষ ও তুলা রাশি", te: "వృషభం & తుల రాశి", mr: "वृषभ व तूळ राशी", ta: "ரிஷபம், துலாம்", gu: "વૃષભ અને તુલા રાશિ", kn: "ವೃಷಭ, ತುಲಾ ರಾಶಿ", ml: "ഇടവം, തുലാം", pa: "ਬ੍ਰਿਖ ਤੇ ਤੁਲਾ ਰਾਸ਼ੀ", or: "ବୃଷ ଓ ତୁଳା ରାଶି", as: "বৃষ আৰু তুলা ৰাশি" },
  7: { en: "Scorpio (Vrishchika — co-ruled)", hi: "वृश्चिक राशि (सह-स्वामी)", hinglish: "Vrishchik Rashi (co-ruled)", bn: "বৃশ্চিক রাশি (সহ-অধিপতি)", te: "వృశ్చిక రాశి (సహ-అధిపతి)", mr: "वृश्चिक राशी (सह-स्वामी)", ta: "விருச்சிகம் (துணை)", gu: "વૃશ્ચિક રાશિ (સહ-સ્વામી)", kn: "ವೃಶ್ಚಿಕ ರಾಶಿ (ಸಹ-ಅಧಿಪತಿ)", ml: "വൃശ്ചികം (സഹ)", pa: "ਬ੍ਰਿਸ਼ਚਕ ਰਾਸ਼ੀ (ਸਹਿ-ਸਵਾਮੀ)", or: "ବିଛା ରାଶି (ସਹਿ-ଅଧିପତି)", as: "বৃশ্চিক ৰাশি (সহ-অধিপতি)" },
  8: { en: "Capricorn & Aquarius (Makara / Kumbha)", hi: "मकर व कुंभ राशि", hinglish: "Makar & Kumbh Rashi", bn: "মকর ও কুম্ভ রাশি", te: "మకరం & కుంభ రాశి", mr: "मकर व कुंभ राशी", ta: "மகரம், கும்பம்", gu: "મકર અને કુંભ રાશિ", kn: "ಮಕರ, ಕುಂಭ ರಾಶಿ", ml: "മകരം, കുംഭം", pa: "ਮਕਰ ਤੇ ਕੁੰਭ ਰਾਸ਼ੀ", or: "ମକର ଓ କୁମ୍ଭ ରାଶି", as: "মকৰ আৰু কুম্ভ ৰাশি" },
  9: { en: "Aries & Scorpio (Mesha / Vrishchika)", hi: "मेष व वृश्चिक राशि", hinglish: "Mesh & Vrishchik Rashi", bn: "মেষ ও বৃশ্চিক রাশি", te: "మేషం & వృశ్చిక రాశి", mr: "मेष व वृश्चिक राशी", ta: "மேஷம், விருச்சிகம்", gu: "મેષ અને વૃશ્ચિક રાશિ", kn: "ಮೇಷ, ವೃಶ್ಚಿಕ ರಾಶಿ", ml: "മേടം, വൃശ്ചികം", pa: "ਮੇਖ ਤੇ ਬ੍ਰਿਸ਼ਚਕ ਰਾਸ਼ੀ", or: "ମେଷ ଓ ବିଛା ରାଶି", as: "মেষ আৰু বৃশ্চিক ৰাশি" },
};

export interface MulankRefUi {
  friendlyNumbers: string;
  neutralNumbers: string;
  enemyNumbers: string;
  rashi: string;
  favorableAges: string;
  mantra: string;
  grahaTitle: string;
  grahaIntro: string;
  colNumber: string;
  colPlanet: string;
  colPerspective: string;
  colMutual: string;
  colScore: string;
  relFriend: string;
  relNeutral: string;
  relChallenge: string;
  harmony: Record<GrahaMaitriRow["harmonyKey"], string>;
  combosTitle: string;
  combosIntro: string;
  viewPair: string;
}

export const MULANK_REF_UI: Record<LocaleCode, MulankRefUi> = {
  en: {
    friendlyNumbers: "Lucky / Friendly Numbers",
    neutralNumbers: "Neutral Numbers",
    enemyNumbers: "Enemy / Challenging Numbers",
    rashi: "Associated Rashi (Zodiac)",
    favorableAges: "Important / Lucky Ages",
    mantra: "Traditional Mantra",
    grahaTitle: "Friendly, Neutral & Enemy Numbers (Graha Maitri)",
    grahaIntro:
      "Classical Vedic numerology evaluates number harmony through planetary friendship (Graha Maitri). This table matches AstroFree's 81-pair Mulank × Bhagyank matrix.",
    colNumber: "Number",
    colPlanet: "Ruling Planet",
    colPerspective: "Relation",
    colMutual: "Mutual Synergy",
    colScore: "Score",
    relFriend: "Friendly",
    relNeutral: "Neutral",
    relChallenge: "Challenging",
    harmony: {
      same: "Same Planet",
      synergy: "High Synergy",
      supportive: "Supportive",
      balanced: "Balanced",
      dynamic: "Growth Tension",
      contrast: "High Contrast",
    },
    combosTitle: "All 9 Bhagyank Combinations",
    combosIntro:
      "Your Mulank describes daily instincts while your Bhagyank (full birth date) shapes long-term destiny. Explore all 9 exact pairings:",
    viewPair: "Full guide",
  },
  hi: {
    friendlyNumbers: "मित्र / शुभ अंक",
    neutralNumbers: "सम (तटस्थ) अंक",
    enemyNumbers: "शत्रु / चुनौतीपूर्ण अंक",
    rashi: "संबंधित राशि (प्रतीकात्मक)",
    favorableAges: "महत्वपूर्ण / शुभ वर्ष (उम्र)",
    mantra: "पारंपरिक मंत्र",
    grahaTitle: "मित्र, सम और शत्रु अंक (ग्रह मैत्री तालिका)",
    grahaIntro:
      "वैदिक अंक ज्योतिष में अंकों की अनुकूलता उनके स्वामी ग्रहों की मित्रता और शत्रुता (ग्रह मैत्री) से देखी जाती है। यह तालिका AstroFree की 81-जोड़ी मैट्रिक्स के अनुरूप है।",
    colNumber: "अंक",
    colPlanet: "स्वामी ग्रह",
    colPerspective: "संबंध",
    colMutual: "आपसी तालमेल",
    colScore: "स्कोर",
    relFriend: "मित्र",
    relNeutral: "सम",
    relChallenge: "चुनौतीपूर्ण",
    harmony: {
      same: "समान ग्रह",
      synergy: "उच्च सामंजस्य",
      supportive: "सहायक",
      balanced: "संतुलित",
      dynamic: "रचनात्मक तनाव",
      contrast: "धैर्य आवश्यक",
    },
    combosTitle: "सभी 9 भाग्यांक संयोजन",
    combosIntro:
      "मूलांक आपके स्वभाव और भाग्यांक (पूरी जन्मतिथि) जीवन की दिशा दर्शाता है। सभी 9 सटीक जोड़ियां देखें:",
    viewPair: "पूरी व्याख्या",
  },
  hinglish: {
    friendlyNumbers: "Friendly / Lucky Numbers",
    neutralNumbers: "Neutral Numbers",
    enemyNumbers: "Enemy / Challenging Numbers",
    rashi: "Associated Rashi (Zodiac)",
    favorableAges: "Important / Lucky Ages",
    mantra: "Traditional Mantra",
    grahaTitle: "Friendly, Neutral & Enemy Numbers (Graha Maitri)",
    grahaIntro:
      "Vedic Ank Shastra mein numbers ki dosti unke ruling planets (Graha Maitri) se dekhi jaati hai. Yeh table humari 81-pair Mulank × Bhagyank matrix se match karta hai.",
    colNumber: "Number",
    colPlanet: "Planet",
    colPerspective: "Relation",
    colMutual: "Mutual Score",
    colScore: "Score",
    relFriend: "Friendly",
    relNeutral: "Neutral",
    relChallenge: "Challenging",
    harmony: {
      same: "Same Planet",
      synergy: "Best Synergy",
      supportive: "Supportive",
      balanced: "Balanced",
      dynamic: "Growth Tension",
      contrast: "Dhairya Zaroori",
    },
    combosTitle: "Sabhi 9 Bhagyank Combinations",
    combosIntro:
      "Mulank daily nature dikhata hai aur Bhagyank (full DOB) life direction. Neeche sabhi 9 combinations dekhein:",
    viewPair: "Full guide",
  },
  bn: {
    friendlyNumbers: "মিত্র / শুভ সংখ্যা",
    neutralNumbers: "সম (নিরপেক্ষ) সংখ্যা",
    enemyNumbers: "শত্রু / চ্যালেঞ্জিং সংখ্যা",
    rashi: "সংশ্লিষ্ট রাশি",
    favorableAges: "গুরুত্বপূর্ণ / শুভ বয়স",
    mantra: "প্রথাগত মন্ত্র",
    grahaTitle: "মিত্র, সম ও শত্রু সংখ্যা (গ্রহ মৈত্রী)",
    grahaIntro:
      "বৈদিক সংখ্যাতত্ত্বে সংখ্যার সামঞ্জস্য নির্ধারিত হয় অধিপতি গ্রহের মৈত্রী অনুসারে। এই ছকটি ৮১টি মূলাঙ্ক × ভাগ্যাঙ্ক ম্যাট্রিক্সের সঙ্গে সামঞ্জস্যপূর্ণ।",
    colNumber: "সংখ্যা",
    colPlanet: "অধিপতি গ্রহ",
    colPerspective: "সম্পর্ক",
    colMutual: "পারস্পরিক সামঞ্জস্য",
    colScore: "স্কোর",
    relFriend: "মিত্র",
    relNeutral: "সম",
    relChallenge: "চ্যালেঞ্জিং",
    harmony: {
      same: "একই গ্রহ",
      synergy: "উচ্চ সামঞ্জস্য",
      supportive: "সহায়ক",
      balanced: "সন্তুলিত",
      dynamic: "বৃদ্ধির টানাপোড়েন",
      contrast: "ধৈর্য প্রয়োজন",
    },
    combosTitle: "সব ৯টি ভাগ্যাঙ্ক সমন্বয়",
    combosIntro: "আপনার মূলাঙ্কের সঙ্গে ১ থেকে ৯ প্রতিটি ভাগ্যাঙ্কের পূর্ণ বিশ্লেষণ দেখুন:",
    viewPair: "পূর্ণ গাইড",
  },
  te: {
    friendlyNumbers: "మిత్ర / శుభ సంఖ్యలు",
    neutralNumbers: "తటస్థ సంఖ్యలు",
    enemyNumbers: "శత్రు / సవాలు సంఖ్యలు",
    rashi: "సంబంధిత రాశి",
    favorableAges: "ముఖ్యమైన / శుభ వయస్సులు",
    mantra: "సంప్రదాయ మంత్రం",
    grahaTitle: "మిత్ర, తటస్థ & శత్రు సంఖ్యలు (గ్రహ మైత్రి)",
    grahaIntro: "వైదిక సంఖ్యాశాస్త్రంలో గ్రహ మైత్రి ఆధారంగా సంఖ్యల అనుకూలతను చూస్తారు.",
    colNumber: "సంఖ్య",
    colPlanet: "గ్రహం",
    colPerspective: "సంబంధం",
    colMutual: "పరస్పర సమన్వయం",
    colScore: "స్కోర్",
    relFriend: "మిత్రం",
    relNeutral: "తటస్థం",
    relChallenge: "సవాలు",
    harmony: {
      same: "ఒకే గ్రహం",
      synergy: "అత్యుత్తమ సమన్వయం",
      supportive: "సహాయకరం",
      balanced: "సమతుల్యం",
      dynamic: "అభివృద్ధి ఒత్తిడి",
      contrast: "ఓర్పు అవసరం",
    },
    combosTitle: "అన్ని 9 భాగ్యాంక జతలు",
    combosIntro: "1 నుండి 9 భాగ్యాంకాలతో అన్ని జతల పూర్తి వివరాలను చూడండి:",
    viewPair: "పూర్తి గైడ్",
  },
  mr: {
    friendlyNumbers: "मित्र / शुभ अंक",
    neutralNumbers: "सम अंक",
    enemyNumbers: "शत्रू / आव्हानात्मक अंक",
    rashi: "संबंधित राशी",
    favorableAges: "महत्त्वाची / शुभ वर्षे (वय)",
    mantra: "पारंपरिक मंत्र",
    grahaTitle: "मित्र, सम व शत्रू अंक (ग्रह मैत्री)",
    grahaIntro: "वैदिक अंकशास्त्रात अंकांची सुसंगतता स्वामी ग्रहांच्या मैत्रीनुसार ठरवली जाते.",
    colNumber: "अंक",
    colPlanet: "स्वामी ग्रह",
    colPerspective: "नाते",
    colMutual: "परस्पर समन्वय",
    colScore: "गुण",
    relFriend: "मित्र",
    relNeutral: "सम",
    relChallenge: "आव्हानात्मक",
    harmony: {
      same: "समान ग्रह",
      synergy: "उत्कृष्ट सुसंगतता",
      supportive: "पूरक",
      balanced: "संतुलित",
      dynamic: "प्रगतीचा ताण",
      contrast: "संयम आवश्यक",
    },
    combosTitle: "सर्व ९ भाग्यांक जोड्या",
    combosIntro: "१ ते ९ प्रत्येक भाग्यांकासोबतची संपूर्ण जोडी माहिती पहा:",
    viewPair: "संपूर्ण माहिती",
  },
  ta: {
    friendlyNumbers: "நட்பு / அதிர்ஷ்ட எண்கள்",
    neutralNumbers: "நடுநிலை எண்கள்",
    enemyNumbers: "பகை / சவாலான எண்கள்",
    rashi: "தொடர்புடைய ராசி",
    favorableAges: "முக்கிய / அதிர்ஷ்ட வயதுகள்",
    mantra: "பாரம்பரிய மந்திரம்",
    grahaTitle: "நட்பு, நடுநிலை & பகை எண்கள் (கிரக நட்பு)",
    grahaIntro: "வேத எண் கணிதத்தில் கிரகங்களின் நட்பின் அடிப்படையில் எண்களின் பொருத்தம் கணிக்கப்படுகிறது.",
    colNumber: "எண்",
    colPlanet: "கிரகம்",
    colPerspective: "தொடர்பு",
    colMutual: "பொருத்தம்",
    colScore: "மதிப்பெண்",
    relFriend: "நட்பு",
    relNeutral: "நடுநிலை",
    relChallenge: "சவால்",
    harmony: {
      same: "ஒரே கிரகம்",
      synergy: "சிறந்த பொருத்தம்",
      supportive: "துணை",
      balanced: "சமநிலை",
      dynamic: "வளர்ச்சி அழுத்தம்",
      contrast: "பொறுமை தேவை",
    },
    combosTitle: "9 பாக்யாங்க இணைப்புகள்",
    combosIntro: "1 முதல் 9 வரையிலான பாக்யாங்க எண்களுடனான முழுப் பலன்களைக் காண்க:",
    viewPair: "முழு வழிகாட்டி",
  },
  gu: {
    friendlyNumbers: "મિત્ર / શુભ અંકો",
    neutralNumbers: "તટસ્થ અંકો",
    enemyNumbers: "શત્રુ / પડકારરૂપ અંકો",
    rashi: "સંબંધિત રાશિ",
    favorableAges: "મહત્વના / શુભ વર્ષો (ઉંમર)",
    mantra: "પરંપરાગત મંત્ર",
    grahaTitle: "મિત્ર, તટસ્થ અને શત્રુ અંકો (ગ્રહ મૈત્રી)",
    grahaIntro: "વૈદિક અંકશાસ્ત્રમાં અંકોની સુસંગતતા ગ્રહોની મૈત્રીના આધારે જોવાય છે.",
    colNumber: "અંક",
    colPlanet: "ગ્રહ",
    colPerspective: "સંબંધ",
    colMutual: "પરસ્પર તાલમેલ",
    colScore: "સ્કોર",
    relFriend: "મિત્ર",
    relNeutral: "તટસ્થ",
    relChallenge: "પડકારરૂપ",
    harmony: {
      same: "સમાન ગ્રહ",
      synergy: "ઉત્તમ સુસંગતતા",
      supportive: "સહાયક",
      balanced: "સંતુલિત",
      dynamic: "વિકાસનો તણાવ",
      contrast: "ધૈર્ય જરૂરી",
    },
    combosTitle: "તમામ 9 ભાગ્યાંક જોડીઓ",
    combosIntro: "1 થી 9 ભાગ્યાંક સાથેની સંપૂર્ણ વિગત જુઓ:",
    viewPair: "સંપૂર્ણ માર્ગદર્શિકા",
  },
  kn: {
    friendlyNumbers: "ಮಿತ್ರ / ಶುಭ ಸಂಖ್ಯೆಗಳು",
    neutralNumbers: "ತಟಸ್ಥ ಸಂಖ್ಯೆಗಳು",
    enemyNumbers: "ಶತ್ರು / ಸವಾಲಿನ ಸಂಖ್ಯೆಗಳು",
    rashi: "ಸಂಬಂಧಿತ ರಾಶಿ",
    favorableAges: "ಮುಖ್ಯ / ಶುಭ ವಯಸ್ಸುಗಳು",
    mantra: "ಸಾಂಪ್ರದಾಯಿಕ ಮಂತ್ರ",
    grahaTitle: "ಮಿತ್ರ, ತಟಸ್ಥ & ಶತ್ರು ಸಂಖ್ಯೆಗಳು (ಗ್ರಹ ಮೈತ್ರಿ)",
    grahaIntro: "ವೈದಿಕ ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ಗ್ರಹಗಳ ಮೈತ್ರಿಯ ಆಧಾರದ ಮೇಲೆ ಸಂಖ್ಯೆಗಳ ಹೊಂದಾಣಿಕೆ ನೋಡಲಾಗುತ್ತದೆ.",
    colNumber: "ಸಂಖ್ಯೆ",
    colPlanet: "ಗ್ರಹ",
    colPerspective: "ಸಂಬಂಧ",
    colMutual: "ಪರಸ್ಪರ ಹೊಂದಾಣಿಕೆ",
    colScore: "ಅಂಕ",
    relFriend: "ಮಿತ್ರ",
    relNeutral: "ತಟಸ್ಥ",
    relChallenge: "ಸವಾಲು",
    harmony: {
      same: "ಒಂದೇ ಗ್ರಹ",
      synergy: "ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ",
      supportive: "ಸಹಾಯಕ",
      balanced: "ಸಮತೋಲನ",
      dynamic: "ಬೆಳವಣಿಗೆಯ ಒತ್ತಡ",
      contrast: "ತಾಳ್ಮೆ ಅಗತ್ಯ",
    },
    combosTitle: "ಎಲ್ಲಾ 9 ಭಾಗ್ಯಾಂಕ ಜೋಡಿಗಳು",
    combosIntro: "1 ರಿಂದ 9 ಭಾಗ್ಯಾಂಕಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣ ವಿಶ್ಲೇಷಣೆ ನೋಡಿ:",
    viewPair: "ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ",
  },
  ml: {
    friendlyNumbers: "മിത്ര / ഭാഗ്യ സംഖ്യകൾ",
    neutralNumbers: "നിഷ്പക്ഷ സംഖ്യകൾ",
    enemyNumbers: "ശത്രു / വെല്ലുവിളി സംഖ്യകൾ",
    rashi: "ബന്ധപ്പെട്ട രാശി",
    favorableAges: "പ്രധാന / ഭാഗ്യ പ്രായങ്ങൾ",
    mantra: "പരമ്പരാഗത മന്ത്രം",
    grahaTitle: "മിത്ര, നിഷ്പക്ഷ & ശത്രു സംഖ്യകൾ (ഗ്രഹ മൈത്രി)",
    grahaIntro: "വൈദിക സംഖ്യാശാസ്ത്രത്തിൽ ഗ്രഹങ്ങളുടെ സൗഹൃദത്തെ അടിസ്ഥാനമാക്കിയാണ് സംഖ്യാപൊരുത്തം കാണുന്നത്.",
    colNumber: "സംഖ്യ",
    colPlanet: "ഗ്രഹം",
    colPerspective: "ബന്ധം",
    colMutual: "പൊരുത്തം",
    colScore: "സ്കോർ",
    relFriend: "മിത്രം",
    relNeutral: "നിഷ്പക്ഷം",
    relChallenge: "വെല്ലുവിളി",
    harmony: {
      same: "ഒരേ ഗ്രഹം",
      synergy: "മികച്ച പൊരുത്തം",
      supportive: "സഹായകം",
      balanced: "സന്തുലിതം",
      dynamic: "വളർച്ചാ സമ്മർദ്ദം",
      contrast: "ക്ഷമ ആവശ്യം",
    },
    combosTitle: "9 ഭാഗ്യാംഗ ജോഡികൾ",
    combosIntro: "1 മുതൽ 9 വരെയുള്ള ഭാഗ്യാംഗ സംഖ്യകളുമായുള്ള പൂർണ്ണ ഫലങ്ങൾ കാണുക:",
    viewPair: "പൂർണ്ണ വിവരണം",
  },
  pa: {
    friendlyNumbers: "ਮਿੱਤਰ / ਸ਼ੁਭ ਅੰਕ",
    neutralNumbers: "ਸਮ (ਤਟਸਥ) ਅੰਕ",
    enemyNumbers: "ਦੁਸ਼ਮਣ / ਚੁਣੌਤੀਪੂਰਨ ਅੰਕ",
    rashi: "ਸੰਬੰਧਿਤ ਰਾਸ਼ੀ",
    favorableAges: "ਮਹੱਤਵਪੂਰਨ / ਸ਼ੁਭ ਉਮਰਾਂ",
    mantra: "ਪਰੰਪਰਾਗਤ ਮੰਤਰ",
    grahaTitle: "ਮਿੱਤਰ, ਸਮ ਤੇ ਦੁਸ਼ਮਣ ਅੰਕ (ਗ੍ਰਹਿ ਮੈਤ੍ਰੀ)",
    grahaIntro: "ਵੈਦਿਕ ਅੰਕ ਵਿਗਿਆਨ ਵਿੱਚ ਅੰਕਾਂ ਦੀ ਅਨੁਕੂਲਤਾ ਗ੍ਰਹਿਆਂ ਦੀ ਮਿੱਤਰਤਾ ਦੇ ਆਧਾਰ 'ਤੇ ਵੇਖੀ ਜਾਂਦੀ ਹੈ।",
    colNumber: "ਅੰਕ",
    colPlanet: "ਗ੍ਰਹਿ",
    colPerspective: "ਸੰਬੰਧ",
    colMutual: "ਆਪਸੀ ਤਾਲਮੇਲ",
    colScore: "ਸਕੋਰ",
    relFriend: "ਮਿੱਤਰ",
    relNeutral: "ਸਮ",
    relChallenge: "ਚੁਣੌਤੀ",
    harmony: {
      same: "ਇੱਕੋ ਗ੍ਰਹਿ",
      synergy: "ਵਧੀਆ ਤਾਲਮੇਲ",
      supportive: "ਸਹਾਇਕ",
      balanced: "ਸੰਤੁਲਿਤ",
      dynamic: "ਵਿਕਾਸ ਤਣਾਅ",
      contrast: "ਸਬਰ ਜ਼ਰੂਰੀ",
    },
    combosTitle: "ਸਭ 9 ਭਾਗਿਆਂਕ ਜੋੜੀਆਂ",
    combosIntro: "1 ਤੋਂ 9 ਭਾਗਿਆਂਕ ਨਾਲ ਪੂਰਾ ਵਿਸ਼ਲੇਸ਼ਣ ਵੇਖੋ:",
    viewPair: "ਪੂਰੀ ਗਾਈਡ",
  },
  or: {
    friendlyNumbers: "ମିତ୍ର / ଶୁଭ ସଂଖ୍ୟା",
    neutralNumbers: "ସମ ସଂଖ୍ୟା",
    enemyNumbers: "ଶତ୍ରୁ / ଆହ୍ୱାନପୂର୍ଣ୍ଣ ସଂଖ୍ୟା",
    rashi: "ସମ୍ବନ୍ଧିତ ରାଶି",
    favorableAges: "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ / ଶୁଭ ବୟସ",
    mantra: "ପାରମ୍ପରିକ ମନ୍ତ୍ର",
    grahaTitle: "ମିତ୍ର, ସମ ଓ ଶତ୍ରୁ ସଂଖ୍ୟା (ଗ୍ରହ ମୈତ୍ରୀ)",
    grahaIntro: "ବୈଦିକ ସଂଖ୍ୟାଶାସ୍ତ୍ରରେ ଗ୍ରହ ମୈତ୍ରୀ ଆଧାରରେ ସଂଖ୍ୟା ସଙ୍ଗତି ବିଚାର କରାଯାଏ।",
    colNumber: "ସଂଖ୍ୟା",
    colPlanet: "ଗ୍ରହ",
    colPerspective: "ସମ୍ପର୍କ",
    colMutual: "ପାରସ୍ପରିକ ସମନ୍ୱୟ",
    colScore: "ସ୍କୋର",
    relFriend: "ମିତ୍ର",
    relNeutral: "ସମ",
    relChallenge: "ଆହ୍ୱାନ",
    harmony: {
      same: "ସମାନ ଗ୍ରହ",
      synergy: "ଉତ୍ତମ ସମନ୍ୱୟ",
      supportive: "ସହାୟକ",
      balanced: "ସନ୍ତୁଳିତ",
      dynamic: "ବୃଦ୍ଧି ଚାପ",
      contrast: "ଧୈର୍ଯ୍ୟ ଆବଶ୍ୟକ",
    },
    combosTitle: "ସମସ୍ତ 9 ଭାଗ୍ୟାଙ୍କ ଯୋଡ଼ି",
    combosIntro: "1 ରୁ 9 ଭାଗ୍ୟାଙ୍କ ସହିତ ସମ୍ପୂର୍ଣ୍ଣ ବିଶ୍ଳେଷଣ ଦେଖନ୍ତୁ:",
    viewPair: "ପୂର୍ଣ୍ଣ ଗାଇଡ୍",
  },
  as: {
    friendlyNumbers: "মিত্ৰ / শুভ সংখ্যা",
    neutralNumbers: "সম সংখ্যা",
    enemyNumbers: "শত্ৰু / প্ৰত্যাহ্বানমূলক সংখ্যা",
    rashi: "সংশ্লিষ্ট ৰাশি",
    favorableAges: "গুৰুত্বপূৰ্ণ / শুভ বয়স",
    mantra: "পৰম্পৰাগত মন্ত্ৰ",
    grahaTitle: "মিত্ৰ, সম আৰু শত্ৰু সংখ্যা (গ্ৰহ মৈত্ৰী)",
    grahaIntro: "বৈদিক সংখ্যাতত্ত্বত গ্ৰহৰ মৈত্ৰীৰ ভিত্তিত সংখ্যাৰ সংগতি বিচাৰ কৰা হয়।",
    colNumber: "সংখ্যা",
    colPlanet: "গ্ৰহ",
    colPerspective: "সম্পৰ্ক",
    colMutual: "পাৰস্পৰিক সংগতি",
    colScore: "স্কোৰ",
    relFriend: "মিত্ৰ",
    relNeutral: "সম",
    relChallenge: "প্ৰত্যাহ্বান",
    harmony: {
      same: "একেটা গ্ৰহ",
      synergy: "উচ্চ সংগতি",
      supportive: "সহায়ক",
      balanced: "সন্তুলিত",
      dynamic: "বিকাশৰ চাপ",
      contrast: "ধৈৰ্য প্ৰয়োজন",
    },
    combosTitle: "সকলো ৯টা ভাগ্যাংক সমন্বয়",
    combosIntro: "১ৰ পৰা ৯ লৈ প্ৰতিটো ভাগ্যাংকৰ সৈতে সম্পূৰ্ণ বিশ্লেষণ চাওক:",
    viewPair: "সম্পূৰ্ণ গাইড",
  },
};

export function getMulankMantra(num: number, lang: LocaleCode): string {
  const core = MULANK_GRAHA_CORE[num];
  if (lang === "en" || lang === "hinglish") return core.mantraLatin;
  if (lang === "hi" || lang === "mr") return `${core.mantraDevanagari} (${core.mantraLatin})`;
  return core.mantraLatin;
}

/** Query-targeted reference FAQs synchronized between visible accordion and JSON-LD across all 13 languages. */
export function getMulankReferenceFaqs(num: number, lang: LocaleCode): MulankFaq[] {
  const core = MULANK_GRAHA_CORE[num];
  const mWord = BREADCRUMB_LABELS.mulank[lang];
  const dates = core.dates.join(", ");
  const planet = MULANK_PLANET_SHORT[num][lang];
  const friends = core.friends.join(", ");
  const neutral = core.neutral.join(", ");
  const enemies = core.challenges.join(", ");
  const rashi = MULANK_RASHI[num][lang];
  const ages = core.luckyAges.join(", ");
  const mantra = getMulankMantra(num, lang);

  const byLang: Record<LocaleCode, MulankFaq[]> = {
    en: [
      {
        question: `Which planet rules Mulank ${num} and which birth dates apply?`,
        answer: `Mulank ${num} is ruled by ${core.planetEn} and applies to anyone born on the ${dates} of any calendar month.`,
      },
      {
        question: `What are the lucky, neutral, and enemy numbers for Mulank ${num}?`,
        answer: `Friendly (lucky) numbers for Mulank ${num} are ${friends}. Neutral numbers are ${neutral}, and challenging (enemy) numbers requiring patience are ${enemies}.`,
      },
      {
        question: `What is the rashi (zodiac sign) associated with Mulank ${num}?`,
        answer: `In symbolic Vedic astrology pairings, Mulank ${num} aligns with ${rashi} through its ruling planet ${planet}. Your actual Janma Rashi still depends on your Moon position at birth.`,
      },
      {
        question: `Which years and ages are considered important for Mulank ${num}?`,
        answer: `Traditional Ank Shastra highlights ages vibrating to ${num}, such as ${ages}, as milestone or reflection years for Mulank ${num} natives.`,
      },
      {
        question: `What is the traditional mantra for Mulank ${num}?`,
        answer: `The traditional Vedic mantra associated with ${core.planetEn} is "${core.mantraLatin}" (${core.mantraDevanagari}), chanted mindfully as a reflective practice.`,
      },
    ],
    hi: [
      {
        question: `मूलांक ${num} के लिए मित्र, सम और शत्रु अंक कौन से हैं?`,
        answer: `मूलांक ${num} के मित्र (शुभ) अंक ${friends} हैं। सम अंक ${neutral} और चुनौतीपूर्ण (शत्रु) अंक ${enemies} माने जाते हैं।`,
      },
      {
        question: `मूलांक ${num} की संबंधित राशि कौन सी मानी जाती है?`,
        answer: `स्वामी ग्रह ${planet} के आधार पर मूलांक ${num} का प्रतीकात्मक संबंध ${rashi} से जोड़ा जाता है, हालांकि वास्तविक जन्म राशि कुंडली में चंद्रमा की स्थिति से निकलती है।`,
      },
      {
        question: `मूलांक ${num} वालों के लिए कौन से वर्ष (उम्र) महत्वपूर्ण होते हैं?`,
        answer: `अंक ज्योतिष के अनुसार ${ages} वर्ष की आयु मूलांक ${num} जातकों के लिए प्रमुख पड़ाव और परिवर्तन के वर्ष माने जाते हैं।`,
      },
      {
        question: `मूलांक ${num} का पारंपरिक मंत्र क्या है?`,
        answer: `${planet} ग्रह से जुड़ा पारंपरिक मंत्र "${mantra}" है, जिसका शांत मन से स्मरण किया जाता है।`,
      },
    ],
    hinglish: [
      {
        question: `Mulank ${num} ke lucky, neutral aur enemy numbers kaun se hain?`,
        answer: `Mulank ${num} ke friendly (lucky) numbers ${friends} hain. Neutral numbers ${neutral} aur challenging (enemy) numbers ${enemies} hain.`,
      },
      {
        question: `Mulank ${num} ki rashi (zodiac sign) kaun si hoti hai?`,
        answer: `Ruling planet ${planet} ke aadhar par Mulank ${num} ko ${rashi} se joda jata hai. Asli Janma Rashi birth chart mein Moon se banti hai.`,
      },
      {
        question: `Mulank ${num} ke liye kaun se saal / ages lucky maane jaate hain?`,
        answer: `Ank Shastra ke hisab se ${ages} saal ki umar Mulank ${num} walon ke liye important milestone ages maani jaati hain.`,
      },
      {
        question: `Mulank ${num} ka traditional mantra kya hai?`,
        answer: `${planet} ke liye traditional mantra "${mantra}" hai.`,
      },
    ],
    bn: [
      {
        question: `মূলাঙ্ক ${num}-এর মিত্র, সম ও শত্রু সংখ্যা কোনগুলি?`,
        answer: `মূলাঙ্ক ${num}-এর শুভ (মিত্র) সংখ্যা ${friends}। সম সংখ্যা ${neutral} এবং চ্যালেঞ্জিং (শত্রু) সংখ্যা ${enemies}।`,
      },
      {
        question: `মূলাঙ্ক ${num}-এর সংশ্লিষ্ট রাশি কোনটি?`,
        answer: `অধিপতি গ্রহ ${planet} অনুসারে মূলাঙ্ক ${num}-এর প্রতীকী সম্পর্ক ${rashi}-র সঙ্গে। প্রকৃত জন্মরাশি কুণ্ডলীতে চন্দ্রের অবস্থান থেকে নির্ধারিত হয়।`,
      },
      {
        question: `মূলাঙ্ক ${num}-এর গুরুত্বপূর্ণ বা শুভ বয়স কোনগুলি?`,
        answer: `সংখ্যাতত্ত্ব অনুযায়ী ${ages} বছর বয়স মূলাঙ্ক ${num} জাতকদের জন্য গুরুত্বপূর্ণ মাইলফলক হিসেবে বিবেচিত হয়।`,
      },
      {
        question: `মূলাঙ্ক ${num}-এর প্রথাগত মন্ত্র কী?`,
        answer: `${planet} গ্রহের প্রথাগত মন্ত্র হলো "${mantra}"।`,
      },
    ],
    te: [
      {
        question: `మూలాంకం ${num} మిత్ర, తటస్థ & శత్రు సంఖ్యలు ఏవి?`,
        answer: `మూలాంకం ${num} మిత్ర సంఖ్యలు ${friends}. తటస్థ సంఖ్యలు ${neutral} మరియు సవాలు సంఖ్యలు ${enemies}.`,
      },
      {
        question: `మూలాంకం ${num} కి సంబంధించిన రాశి ఏది?`,
        answer: `అధిపతి గ్రహం ${planet} ద్వారా ${rashi} తో ప్రతీకాత్మకంగా అనుసంధానిస్తారు.`,
      },
      {
        question: `మూలాంకం ${num} వారికి ముఖ్యమైన వయస్సులు ఏవి?`,
        answer: `సంఖ్యాశాస్త్రం ప్రకారం ${ages} సంవత్సరాల వయస్సులు ముఖ్యమైన దశలుగా పరిగణిస్తారు.`,
      },
      {
        question: `మూలాంకం ${num} సంప్రదాయ మంత్రం ఏమిటి?`,
        answer: `${planet} గ్రహానికి సంప్రదాయ మంత్రం "${mantra}".`,
      },
    ],
    mr: [
      {
        question: `मूलांक ${num} चे मित्र, सम आणि शत्रू अंक कोणते आहेत?`,
        answer: `मूलांक ${num} चे मित्र (शुभ) अंक ${friends}, सम अंक ${neutral} आणि आव्हानात्मक (शत्रू) अंक ${enemies} आहेत.`,
      },
      {
        question: `मूलांक ${num} ची संबंधित राशी कोणती?`,
        answer: `स्वामी ग्रह ${planet} नुसार मूलांक ${num} चा संबंध ${rashi} शी जोडला जातो.`,
      },
      {
        question: `मूलांक ${num} साठी महत्त्वाची वर्षे (वय) कोणती आहेत?`,
        answer: `अंकशास्त्रानुसार ${ages} ही वये मूलांक ${num} साठी महत्त्वाचे टप्पे मानले जातात.`,
      },
      {
        question: `मूलांक ${num} चा पारंपरिक मंत्र कोणता आहे?`,
        answer: `${planet} ग्रहाचा पारंपरिक मंत्र "${mantra}" आहे.`,
      },
    ],
    ta: [
      {
        question: `மூல எண் ${num}-க்கான நட்பு, நடுநிலை மற்றும் பகை எண்கள் எவை?`,
        answer: `நட்பு எண்கள் ${friends}, நடுநிலை எண்கள் ${neutral}, சவாலான (பகை) எண்கள் ${enemies}.`,
      },
      {
        question: `மூல எண் ${num}-உடன் தொடர்புடைய ராசி எது?`,
        answer: `${planet} கிரகத்தின் அடிப்படையில் ${rashi} உடன் அடையாளமாக இணைக்கப்படுகிறது.`,
      },
      {
        question: `மூல எண் ${num}-க்கு முக்கியமான வயதுகள் எவை?`,
        answer: `எண் கணிதப்படி ${ages} வயதுகள் முக்கிய மைல்கற்களாகக் கருதப்படுகின்றன.`,
      },
      {
        question: `மூல எண் ${num}-க்கான பாரம்பரிய மந்திரம் என்ன?`,
        answer: `${planet} கிரகத்திற்கான பாரம்பரிய மந்திரம் "${mantra}".`,
      },
    ],
    gu: [
      {
        question: `મૂળાંક ${num} ના મિત્ર, તટસ્થ અને શત્રુ અંકો કયા છે?`,
        answer: `મિત્ર (શુભ) અંકો ${friends}, તટસ્થ અંકો ${neutral} અને શત્રુ/પડકારરૂપ અંકો ${enemies} છે.`,
      },
      {
        question: `મૂળાંક ${num} ની સંબંધિત રાશિ કઈ છે?`,
        answer: `${planet} ગ્રહ મુજબ મૂળાંક ${num} ને ${rashi} સાથે જોડવામાં આવે છે.`,
      },
      {
        question: `મૂળાંક ${num} માટે મહત્વની ઉંમર (વર્ષો) કઈ છે?`,
        answer: `અંકશાસ્ત્ર મુજબ ${ages} વર્ષની ઉંમર મહત્વપૂર્ણ વળાંક ગણાય છે.`,
      },
      {
        question: `મૂળાંક ${num} નો પરંપરાગત મંત્ર શું છે?`,
        answer: `${planet} ગ્રહનો પરંપરાગત મંત્ર "${mantra}" છે.`,
      },
    ],
    kn: [
      {
        question: `ಮೂಲಾಂಕ ${num} ರ ಮಿತ್ರ, ತಟಸ್ಥ ಮತ್ತು ಶತ್ರು ಸಂಖ್ಯೆಗಳು ಯಾವುವು?`,
        answer: `ಮಿತ್ರ ಸಂಖ್ಯೆಗಳು ${friends}, ತಟಸ್ಥ ಸಂಖ್ಯೆಗಳು ${neutral}, ಮತ್ತು ಶತ್ರು/ಸವಾಲಿನ ಸಂಖ್ಯೆಗಳು ${enemies}.`,
      },
      {
        question: `ಮೂಲಾಂಕ ${num} ರ ಸಂಬಂಧಿತ ರಾಶಿ ಯಾವುದು?`,
        answer: `${planet} ಗ್ರಹದ ಆಧಾರದ ಮೇಲೆ ${rashi} ಜೊತೆ ಸಾಂಕೇತಿಕವಾಗಿ ಜೋಡಿಸಲಾಗುತ್ತದೆ.`,
      },
      {
        question: `ಮೂಲಾಂಕ ${num} ರ ಮುಖ್ಯ ವಯಸ್ಸುಗಳು ಯಾವುವು?`,
        answer: `ಸಂಖ್ಯಾಶಾಸ್ತ್ರದ ಪ್ರಕಾರ ${ages} ವಯಸ್ಸುಗಳು ಮಹತ್ವದ ಮೈಲಿಗಲ್ಲುಗಳು.`,
      },
      {
        question: `ಮೂಲಾಂಕ ${num} ರ ಸಾಂಪ್ರದಾಯಿಕ ಮಂತ್ರ ಯಾವುದು?`,
        answer: `${planet} ಗ್ರಹದ ಸಾಂಪ್ರದಾಯಿಕ ಮಂತ್ರ "${mantra}".`,
      },
    ],
    ml: [
      {
        question: `മൂലാംഗം ${num}-ന്റെ മിത്ര, നിഷ്പക്ഷ, ശത്രു സംഖ്യകൾ ഏവയാണ്?`,
        answer: `മിത്ര സംഖ്യകൾ ${friends}, നിഷ്പക്ഷ സംഖ്യകൾ ${neutral}, ശത്രു/വെല്ലുവിളി സംഖ്യകൾ ${enemies}.`,
      },
      {
        question: `മൂലാംഗം ${num}-മായി ബന്ധപ്പെട്ട രാശി ഏതാണ്?`,
        answer: `${planet} ഗ്രഹത്തെ അടിസ്ഥാനമാക്കി ${rashi}-യുമായി പ്രതീകാത്മകമായി ബന്ധിപ്പിക്കുന്നു.`,
      },
      {
        question: `മൂലാംഗം ${num}-ന് പ്രധാനപ്പെട്ട പ്രായങ്ങൾ ഏവയാണ്?`,
        answer: `സംഖ്യാശാസ്ത്ര പ്രകാരം ${ages} എന്നീ പ്രായങ്ങൾ പ്രധാനപ്പെട്ടവയാണ്.`,
      },
      {
        question: `മൂലാംഗം ${num}-ന്റെ പരമ്പരാഗത മന്ത്രം എന്താണ്?`,
        answer: `${planet} ഗ്രഹത്തിന്റെ പരമ്പരാഗത മന്ത്രം "${mantra}" ആണ്.`,
      },
    ],
    pa: [
      {
        question: `ਮੂਲਾਂਕ ${num} ਦੇ ਮਿੱਤਰ, ਸਮ ਅਤੇ ਦੁਸ਼ਮਣ ਅੰਕ ਕਿਹੜੇ ਹਨ?`,
        answer: `ਮਿੱਤਰ ਅੰਕ ${friends}, ਸਮ ਅੰਕ ${neutral} ਅਤੇ ਦੁਸ਼ਮਣ/ਚੁਣੌਤੀਪੂਰਨ ਅੰਕ ${enemies} ਹਨ।`,
      },
      {
        question: `ਮੂਲਾਂਕ ${num} ਦੀ ਸੰਬੰਧਿਤ ਰਾਸ਼ੀ ਕਿਹੜੀ ਹੈ?`,
        answer: `${planet} ਗ੍ਰਹਿ ਦੇ ਆਧਾਰ 'ਤੇ ${rashi} ਨਾਲ ਪ੍ਰਤੀਕਾਤਮਕ ਸੰਬੰਧ ਹੈ।`,
      },
      {
        question: `ਮੂਲਾਂਕ ${num} ਲਈ ਮਹੱਤਵਪੂਰਨ ਉਮਰਾਂ ਕਿਹੜੀਆਂ ਹਨ?`,
        answer: `ਅੰਕ ਵਿਗਿਆਨ ਅਨੁਸਾਰ ${ages} ਸਾਲ ਮਹੱਤਵਪੂਰਨ ਪੜਾਅ ਹਨ।`,
      },
      {
        question: `ਮੂਲਾਂਕ ${num} ਦਾ ਪਰੰਪਰਾਗਤ ਮੰਤਰ ਕੀ ਹੈ?`,
        answer: `${planet} ਦਾ ਪਰੰਪਰਾਗਤ ਮੰਤਰ "${mantra}" ਹੈ।`,
      },
    ],
    or: [
      {
        question: `ମୂଳାଙ୍କ ${num} ର ମିତ୍ର, ସମ ଓ ଶତ୍ରୁ ସଂଖ୍ୟା କଣ?`,
        answer: `ମିତ୍ର ସଂଖ୍ୟା ${friends}, ସମ ସଂଖ୍ୟା ${neutral}, ଏବଂ ଶତ୍ରୁ/ଆହ୍ୱାନ ସଂଖ୍ୟା ${enemies}।`,
      },
      {
        question: `ମୂଳାଙ୍କ ${num} ର ସମ୍ବନ୍ଧିତ ରାଶି କଣ?`,
        answer: `${planet} ଗ୍ରହ ଅନୁସାରେ ${rashi} ସହିତ ପ୍ରତୀକାତ୍ମକ ଭାବେ ଯୋଡ଼ାଯାଏ।`,
      },
      {
        question: `ମୂଳାଙ୍କ ${num} ପାଇଁ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ବୟସ କଣ?`,
        answer: `ସଂଖ୍ୟାଶାସ୍ତ୍ର ଅନୁସାରେ ${ages} ବୟସ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଅଟେ।`,
      },
      {
        question: `ମୂଳାଙ୍କ ${num} ର ପାରମ୍ପରିକ ମନ୍ତ୍ର କଣ?`,
        answer: `${planet} ଗ୍ରହର ପାରମ୍ପରିକ ମନ୍ତ୍ର "${mantra}"।`,
      },
    ],
    as: [
      {
        question: `মূলাংক ${num}-ৰ মিত্ৰ, সম আৰু শত্ৰু সংখ্যা কি কি?`,
        answer: `মিত্ৰ সংখ্যা ${friends}, সম সংখ্যা ${neutral}, আৰু শত্ৰু/প্ৰত্যাহ্বান সংখ্যা ${enemies}।`,
      },
      {
        question: `মূলাংক ${num}-ৰ সংশ্লিষ্ট ৰাশি কি?`,
        answer: `${planet} গ্ৰহ অনুসৰি ${rashi}-ৰ সৈতে প্ৰতীকী সংযোগ আছে।`,
      },
      {
        question: `মূলাংক ${num}-ৰ গুৰুত্বপূৰ্ণ বয়স কোনবোৰ?`,
        answer: `সংখ্যাতত্ত্ব মতে ${ages} বছৰ বয়স গুৰুত্বপূৰ্ণ।`,
      },
      {
        question: `মূলাংক ${num}-ৰ পৰম্পৰাগত মন্ত্ৰ কি?`,
        answer: `${planet} গ্ৰহৰ পৰম্পৰাগত মন্ত্ৰ "${mantra}"।`,
      },
    ],
  };

  void mWord;
  return byLang[lang];
}

/** Merge editorial FAQs with query-matched reference FAQs while avoiding exact duplicates. */
export function buildMergedMulankFaqs(
  num: number,
  baseFaqs: MulankFaq[],
  lang: LocaleCode,
): MulankFaq[] {
  const seen = new Set(baseFaqs.map((f) => f.question.trim().toLowerCase()));
  const extra = getMulankReferenceFaqs(num, lang).filter(
    (f) => !seen.has(f.question.trim().toLowerCase()),
  );
  return [...baseFaqs, ...extra];
}

/** Estimate extra words rendered by the Graha Maitri table, 9-pair hub grid, and reference FAQs. */
export function estimateMulankReferenceWordBonus(num: number, lang: LocaleCode): number {
  const refFaqs = getMulankReferenceFaqs(num, lang);
  const faqWords = refFaqs
    .flatMap((f) => [f.question, f.answer])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return faqWords + 120;
}
