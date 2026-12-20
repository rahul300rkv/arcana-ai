import type { LocaleCode } from "./types";
import { getLocalizedPairTraits, localizeDays } from "./mulank-pairs-i18n";
import { getVedicRemedyRow } from "@/data/vedic-remedies-i18n";
import { getNumberEssence } from "@/data/mulank-bhagyank-pairs";

export type MaitriRelation = "friend" | "neutral" | "enemy";

/**
 * Classical Parashari Naisargika Maitri (natural planetary relationship)
 * mapped across Vedic numerology numbers 1–9:
 * 1=Sun, 2=Moon, 3=Jupiter, 4=Rahu, 5=Mercury, 6=Venus, 7=Ketu, 8=Saturn, 9=Mars.
 */
const MAITRI_MATRIX: Record<number, { friend: number[]; neutral: number[]; enemy: number[] }> = {
  1: { friend: [2, 3, 9], neutral: [5], enemy: [4, 6, 7, 8] },
  2: { friend: [1, 5], neutral: [3, 6, 8, 9], enemy: [4, 7] },
  3: { friend: [1, 2, 9], neutral: [8], enemy: [4, 5, 6, 7] },
  4: { friend: [5, 6, 8], neutral: [3, 7], enemy: [1, 2, 9] },
  5: { friend: [1, 6], neutral: [3, 4, 7, 8, 9], enemy: [2] },
  6: { friend: [4, 5, 8], neutral: [3, 7, 9], enemy: [1, 2] },
  7: { friend: [3, 5, 6], neutral: [8, 9], enemy: [1, 2, 4] },
  8: { friend: [4, 5, 6], neutral: [3, 7], enemy: [1, 2, 9] },
  9: { friend: [1, 2, 3], neutral: [6, 8], enemy: [4, 5, 7] },
};

export function getMaitri(fromNum: number, toNum: number): MaitriRelation {
  if (fromNum === toNum) return "friend";
  const row = MAITRI_MATRIX[fromNum];
  if (!row) return "neutral";
  if (row.friend.includes(toNum)) return "friend";
  if (row.enemy.includes(toNum)) return "enemy";
  return "neutral";
}

function digitalRoot(n: number): number {
  let x = Math.abs(n);
  while (x > 9) {
    x = String(x)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return x === 0 ? 9 : x;
}

const WEEKDAYS_BY_ROOT: { day: string; num: number }[] = [
  { day: "Sunday", num: 1 },
  { day: "Monday", num: 2 },
  { day: "Tuesday", num: 9 },
  { day: "Wednesday", num: 5 },
  { day: "Thursday", num: 3 },
  { day: "Friday", num: 6 },
  { day: "Saturday", num: 8 },
];

interface ExtrasUi {
  mutualRelation: string;
  friend: string;
  neutral: string;
  enemy: string;
  none: string;
  sharedLuckyDays: string;
  yearsAheadLabel: string;
  agesPairLabel: string;
  careerAgesLabel: string;
  marriageAgesLabel: string;
  friendlyBothLabel: string;
  conflictingBothLabel: string;
  partnerNumbersLabel: string;
  forecastHeading: string;
  forecastSub: string;
  colYear: string;
  colGraha: string;
  colGuidance: string;
  weekdayHeading: string;
  colWeekday: string;
  strengthsHeading: string;
  watchForHeading: string;
  crossPairsHeading: string;
  remedyRulePrefix: string;
  sameVerdict: (p: string, mWord: string, bWord: string) => string;
  ownMulankVerdict: (p: string, mWord: string, m: number, bP: string) => string;
  ownBhagyankVerdict: (p: string, bWord: string, b: number, mP: string) => string;
  bothFriendVerdict: (p: string) => string;
  bothEnemyVerdict: (p: string) => string;
  favorMulankVerdict: (p: string, mP: string, rM: string, bP: string, rB: string, mWord: string, m: number) => string;
  favorBhagyankVerdict: (p: string, mP: string, rM: string, bP: string, rB: string, bWord: string, b: number) => string;
  steadyVerdict: (p: string, mP: string, rM: string, bP: string, rB: string) => string;
  noneSharedDaysFmt: (mDay: string, mWord: string, bDay: string, bWord: string) => string;
  partnerFallbackFmt: (mWord: string, m: number, nums: string) => string;
  remedySameFmt: (p: string, deity: string, day: string, gem: string, mantra: string) => string;
  remedyPairFmt: (
    mWord: string,
    m: number,
    mP: string,
    mDeity: string,
    mDay: string,
    mGem: string,
    bWord: string,
    b: number,
    bP: string,
    bDeity: string,
    bDay: string,
    bGem: string,
  ) => string;
  turningAgeNote: (career: string, marriage: string) => string;
}

const EXTRAS_UI: Record<LocaleCode, ExtrasUi> = {
  en: {
    mutualRelation: "Mutual Graha View",
    friend: "Friendly",
    neutral: "Neutral",
    enemy: "Hostile",
    none: "None",
    sharedLuckyDays: "Shared Lucky Days",
    yearsAheadLabel: "Key Years Carrying Pair",
    agesPairLabel: "Key Ages Carrying Pair",
    careerAgesLabel: "Career Turning Ages",
    marriageAgesLabel: "Marriage Window Ages",
    friendlyBothLabel: "Friendly to Both",
    conflictingBothLabel: "At Odds With Both",
    partnerNumbersLabel: "Partner Match Numbers",
    forecastHeading: "Next 9 Years Graha Forecast (2026–2034)",
    forecastSub: "Each calendar year's ruling planet weighed against both your Mulank and Bhagyank.",
    colYear: "Year",
    colGraha: "Ruling Graha",
    colGuidance: "Guidance for This Pair",
    weekdayHeading: "All 7 Weekdays for This Pairing",
    colWeekday: "Weekday",
    strengthsHeading: "Core Strengths",
    watchForHeading: "Watch Out For",
    crossPairsHeading: "Related Cross-Pairings",
    remedyRulePrefix: "Two-Way Balance Rule:",
    sameVerdict: (p, mW, bW) => `${p} rules both ${mW} & ${bW} — peak alignment; stay grounded.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} rules your ${mW} ${m} — prioritize ${mW} initiatives over ${bP}.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} rules your ${bW} ${b} — prioritize ${bW} goals over ${mP}.`,
    bothFriendVerdict: (p) => `${p} supports both planets — strong window for launches and agreements.`,
    bothEnemyVerdict: (p) => `${p} challenges both planets — slow down, double-check details, avoid ego clashes.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} vs ${mP}: ${rM} · vs ${bP}: ${rB} — lean into ${mW} ${m} strengths.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} vs ${mP}: ${rM} · vs ${bP}: ${rB} — lean into ${bW} ${b} path.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} vs ${mP}: ${rM} · vs ${bP}: ${rB} — steady progress.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `None — ${mD} (${mW}) & ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `Choose by ${mW} ${m} friends first: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) =>
      `Focus on ${d} (${p}) every ${day}. Key gemstone/rudraksha: ${g}. Mantra: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `When ${mP} (${mW} ${m}) pulls too strongly, balance with ${mD} on ${mDay} (${mG}). When ${bP} (${bW} ${b}) needs support, honor ${bD} on ${bDay} (${bG}).`,
    turningAgeNote: (c, m) => `After age 35, key career turning ages are ${c}. Typical marriage window ages carrying this pair: ${m}.`,
  },
  hi: {
    mutualRelation: "परस्पर ग्रह दृष्टि",
    friend: "मित्र",
    neutral: "सम",
    enemy: "शत्रु",
    none: "कोई नहीं",
    sharedLuckyDays: "साझा शुभ वार",
    yearsAheadLabel: "आने वाले प्रमुख वर्ष",
    agesPairLabel: "प्रमुख आयु वर्ष",
    careerAgesLabel: "करियर मोड़ की आयु",
    marriageAgesLabel: "विवाह अनुकूल आयु",
    friendlyBothLabel: "दोनों के मित्र अंक",
    conflictingBothLabel: "दोनों के शत्रु अंक",
    partnerNumbersLabel: "विवाह व साथी अंक",
    forecastHeading: "आगामी 9 वर्षों का ग्रह पूर्वानुमान (2026–2034)",
    forecastSub: "प्रत्येक वर्ष के स्वामी ग्रह का मूलांक और भाग्यांक दोनों से पारस्परिक प्रभाव।",
    colYear: "वर्ष",
    colGraha: "स्वामी ग्रह",
    colGuidance: "इस जोड़ी के लिए मार्गदर्शन",
    weekdayHeading: "सात दिनों (रवि–शनि) का प्रभाव",
    colWeekday: "वार",
    strengthsHeading: "मुख्य शक्तियाँ",
    watchForHeading: "इनसे सावधान रहें",
    crossPairsHeading: "संबंधित विपरीत व अन्य जोड़ियाँ",
    remedyRulePrefix: "दोनों ग्रहों का संतुलन नियम:",
    sameVerdict: (p, mW, bW) => `${p} आपका ${mW} व ${bW} दोनों है — संतुलित रहकर बड़े लक्ष्य साधें।`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} आपका ${mW} ${m} ग्रह है — ${bP} की तुलना में ${mW} कार्यों को प्राथमिकता दें।`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} आपका ${bW} ${b} ग्रह है — ${mP} की तुलना में ${bW} कार्यों को आगे बढ़ाएँ।`,
    bothFriendVerdict: (p) => `${p} दोनों ग्रहों का मित्र है — नई शुरुआत व समझौतों के लिए शुभ।`,
    bothEnemyVerdict: (p) => `${p} दोनों के लिए चुनौतीपूर्ण है — जल्दबाज़ी व टकराव से बचें।`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} बनाम ${mP}: ${rM} · बनाम ${bP}: ${rB} — ${mW} ${m} के कार्य आगे बढ़ाएँ।`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} बनाम ${mP}: ${rM} · बनाम ${bP}: ${rB} — ${bW} ${b} के कार्यों पर ध्यान दें।`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} बनाम ${mP}: ${rM} · बनाम ${bP}: ${rB} — स्थिर प्रगति।`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `कोई साझा नहीं — ${mD} (${mW}) व ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `पहले ${mW} ${m} के मित्र अंक देखें: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) =>
      `हर ${day} को ${d} (${p}) की आराधना करें। रत्न/रुद्राक्ष: ${g}। मंत्र: ${mantra}।`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `जब ${mP} (${mW} ${m}) अधिक प्रबल लगे तो ${mDay} को ${mD} (${mG}) का उपाय करें। जब ${bP} (${bW} ${b}) को बल देना हो तो ${bDay} को ${bD} (${bG}) का ध्यान करें।`,
    turningAgeNote: (c, m) => `35 वर्ष के बाद करियर में मोड़ की मुख्य आयु: ${c}। विवाह विंडो में प्रमुख आयु: ${m}।`,
  },
  hinglish: {
    mutualRelation: "Mutual Graha View",
    friend: "Friendly (Mitra)",
    neutral: "Neutral (Sam)",
    enemy: "Hostile (Shatru)",
    none: "Koi nahi",
    sharedLuckyDays: "Shared Lucky Days",
    yearsAheadLabel: "Aane Wale Khaas Saal",
    agesPairLabel: "Pair Wali Khaas Umra",
    careerAgesLabel: "Career Turning Ages",
    marriageAgesLabel: "Marriage Window Ages",
    friendlyBothLabel: "Dono ke Friend Numbers",
    conflictingBothLabel: "Dono ke Conflicting Numbers",
    partnerNumbersLabel: "Partner Match Numbers",
    forecastHeading: "Agle 9 Saalon ka Graha Forecast (2026–2034)",
    forecastSub: "Har saal ka ruling graha aapke Mulank aur Bhagyank dono ke hisaab se.",
    colYear: "Saal",
    colGraha: "Graha",
    colGuidance: "Is Pair ke Liye Salah",
    weekdayHeading: "Saato Dinon (Sun–Sat) ka Asar",
    colWeekday: "Din",
    strengthsHeading: "Core Strengths",
    watchForHeading: "Watch Out For",
    crossPairsHeading: "Related Cross-Pairings",
    remedyRulePrefix: "Balance Rule:",
    sameVerdict: (p, mW, bW) => `${p} aapka ${mW} aur ${bW} dono hai — steady rehkar bade goal poore karein.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} aapka ${mW} ${m} graha hai — ${bP} se zyada ${mW} kaam push karein.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} aapka ${bW} ${b} graha hai — ${mP} se zyada ${bW} goal push karein.`,
    bothFriendVerdict: (p) => `${p} dono ka mitra hai — naye launch aur deals ke liye strong.`,
    bothEnemyVerdict: (p) => `${p} dono ke liye tight hai — patience rakhein aur jaldbaazi se bachein.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} vs ${mP}: ${rM} · vs ${bP}: ${rB} — ${mW} ${m} par focus karein.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} vs ${mP}: ${rM} · vs ${bP}: ${rB} — ${bW} ${b} kaam ko aage badhayein.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} vs ${mP}: ${rM} · vs ${bP}: ${rB} — steady progress.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `Koi common nahi — ${mD} (${mW}) aur ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `Pehle ${mW} ${m} ke friendly numbers chunein: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) =>
      `Har ${day} ko ${d} (${p}) ka upay karein. Ratna/Rudraksha: ${g}. Mantra: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `Jab ${mP} (${mW} ${m}) tez ho toh ${mDay} ko ${mD} (${mG}) karein. Jab ${bP} (${bW} ${b}) ko boost dena ho toh ${bDay} ko ${bD} (${bG}) follow karein.`,
    turningAgeNote: (c, m) => `35 ke baad career turning ages: ${c}. Shaadi window mein khaas ages: ${m}.`,
  },
  bn: {
    mutualRelation: "পারস্পরিক গ্রহ দৃষ্টি",
    friend: "মিত্র",
    neutral: "সম",
    enemy: "শত্রু",
    none: "নেই",
    sharedLuckyDays: "যৌথ শুভ বার",
    yearsAheadLabel: "আসন্ন গুরুত্বপূর্ণ বছর",
    agesPairLabel: "গুরুত্বপূর্ণ বয়সসমূহ",
    careerAgesLabel: "ক্যারিয়ার মোড়ের বয়স",
    marriageAgesLabel: "বিবাহ উপযোগী বয়স",
    friendlyBothLabel: "উভয়ের মিত্র সংখ্যা",
    conflictingBothLabel: "উভয়ের বিরোধী সংখ্যা",
    partnerNumbersLabel: "সঙ্গী ও বিবাহ সংখ্যা",
    forecastHeading: "আগামী ৯ বছরের গ্রহ পূর্বাভাস (২০২৬–২০৩৪)",
    forecastSub: "প্রতিটি বছরের অধিপতি গ্রহের সাথে মূলাঙ্ক ও ভাগ্যাঙ্কের তুলনা।",
    colYear: "বছর",
    colGraha: "অধিপতি গ্রহ",
    colGuidance: "এই জুটির নির্দেশনা",
    weekdayHeading: "সপ্তাহের সাত দিনের প্রভাব",
    colWeekday: "বার",
    strengthsHeading: "মূল শক্তি",
    watchForHeading: "সতর্ক থাকুন",
    crossPairsHeading: "সম্পর্কিত অন্যান্য জুটি",
    remedyRulePrefix: "সমন্বয় নীতি:",
    sameVerdict: (p, mW, bW) => `${p} আপনার ${mW} ও ${bW} উভয়ের অধিপতি — স্থির থেকে এগিয়ে যান।`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} আপনার ${mW} ${m} গ্রহ — ${bP}-এর চেয়ে ${mW} কাজে জোর দিন।`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} আপনার ${bW} ${b} গ্রহ — ${mP}-এর চেয়ে ${bW} কাজে জোর দিন।`,
    bothFriendVerdict: (p) => `${p} উভয়ের মিত্র — নতুন উদ্যোগের জন্য শুভ।`,
    bothEnemyVerdict: (p) => `${p} উভয়ের জন্য প্রতিকূল — ধৈর্য ধরুন।`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} বনাম ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} কাজে এগিয়ে থাকুন।`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} বনাম ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} পথে জোর দিন।`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} বনাম ${mP}: ${rM} · ${bP}: ${rB} — স্থিতিশীল অগ্রগতি।`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `নেই — ${mD} (${mW}) ও ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `প্রথমে ${mW} ${m}-এর মিত্র সংখ্যা বেছে নিন: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `প্রতি ${day} ${d} (${p})-এর উপাসনা করুন। রত্ন/রুদ্রাক্ষ: ${g}। মন্ত্র: ${mantra}।`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) বেশি প্রভাব ফেললে ${mDay} ${mD} (${mG}) করুন। ${bP} (${bW} ${b}) বাড়াতে ${bDay} ${bD} (${bG}) পালন করুন।`,
    turningAgeNote: (c, m) => `৩৫ বছরের পর ক্যারিয়ারের মোড়: ${c}। বিবাহের সম্ভাব্য বয়স: ${m}।`,
  },
  te: {
    mutualRelation: "పరస్పర గ్రహ దృష్టి",
    friend: "మిత్ర",
    neutral: "సమ",
    enemy: "శత్రు",
    none: "లేదు",
    sharedLuckyDays: "ఉమ్మడి శుభ రోజులు",
    yearsAheadLabel: "ముఖ్యమైన రాబోయే సంవత్సరాలు",
    agesPairLabel: "ముఖ్య వయస్సు సంవత్సరాలు",
    careerAgesLabel: "కెరీర్ మలుపు వయస్సులు",
    marriageAgesLabel: "వివాహ అనుకూల వయస్సులు",
    friendlyBothLabel: "ఇద్దరికీ మిత్ర సంఖ్యలు",
    conflictingBothLabel: "ఇద్దరికీ విరుద్ధ సంఖ్యలు",
    partnerNumbersLabel: "జీవిత భాగస్వామి సంఖ్యలు",
    forecastHeading: "వచ్చే 9 సంవత్సరాల గ్రహ అంచనా (2026–2034)",
    forecastSub: "ప్రతి సంవత్సరం అధిపతి గ్రహానికి మూలాంకం & భాగ్యాంకంతో సంబంధం.",
    colYear: "సంవత్సరం",
    colGraha: "గ్రహం",
    colGuidance: "ఈ జంటకు సూచన",
    weekdayHeading: "ఏడు వారాల ప్రభావం",
    colWeekday: "వారం",
    strengthsHeading: "ప్రధాన బలాలు",
    watchForHeading: "జాగ్రత్తలు",
    crossPairsHeading: "సంబంధిత ఇతర జంటలు",
    remedyRulePrefix: "సమతుల్య నియమం:",
    sameVerdict: (p, mW, bW) => `${p} మీ ${mW} & ${bW} రెండింటికీ అధిపతి — స్థిరంగా ముందుకు సాగండి.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} మీ ${mW} ${m} గ్రహం — ${bP} కంటే ${mW} పనులకు ప్రాధాన్యం ఇవ్వండి.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} మీ ${bW} ${b} గ్రహం — ${mP} కంటే ${bW} లక్ష్యాలపై దృష్టి పెట్టండి.`,
    bothFriendVerdict: (p) => `${p} రెండింటికీ మిత్రుడు — కొత్త ప్రారంభాలకు శుభం.`,
    bothEnemyVerdict: (p) => `${p} రెండింటికీ సవాల్ — తొందరపాటు వద్దు.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} బలాలను వాడుకోండి.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} దిశగా సాగండి.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — స్థిరమైన పురోగతి.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `లేవు — ${mD} (${mW}) & ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `ముందుగా ${mW} ${m} మిత్ర సంఖ్యలను చూడండి: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `ప్రతి ${day} ${d} (${p}) పూజించండి. రత్నం: ${g}. మంత్రం: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) ఎక్కువగా ప్రభావం చూపితే ${mDay} ${mD} (${mG}) చేయండి. ${bP} (${bW} ${b}) కోసం ${bDay} ${bD} (${bG}) పాటించండి.`,
    turningAgeNote: (c, m) => `35 ఏళ్ల తర్వాత కెరీర్ మలుపులు: ${c}. వివాహ అనుకూల వయస్సులు: ${m}.`,
  },
  mr: {
    mutualRelation: "परस्पर ग्रह दृष्टी",
    friend: "मित्र",
    neutral: "सम",
    enemy: "शत्रू",
    none: "नाही",
    sharedLuckyDays: "सामायिक शुभ वार",
    yearsAheadLabel: "पुढील महत्त्वाची वर्षे",
    agesPairLabel: "महत्त्वाची वये",
    careerAgesLabel: "करिअर वळणाची वये",
    marriageAgesLabel: "विवाह अनुकूल वये",
    friendlyBothLabel: "दोन्हीचे मित्र अंक",
    conflictingBothLabel: "दोन्हीचे विरोधी अंक",
    partnerNumbersLabel: "जोडीदार अनुकूल अंक",
    forecastHeading: "पुढील ९ वर्षांचा ग्रह अंदाज (२०२६–२०३४)",
    forecastSub: "प्रत्येक वर्षाच्या स्वामी ग्रहाचा मूलांक आणि भाग्यांक या दोघांशी संबंध.",
    colYear: "वर्ष",
    colGraha: "स्वामी ग्रह",
    colGuidance: "या जोडीसाठी मार्गदर्शन",
    weekdayHeading: "सातही वारांचा प्रभाव",
    colWeekday: "वार",
    strengthsHeading: "मुख्य बलस्थाने",
    watchForHeading: "काळजी घ्या",
    crossPairsHeading: "संबंधित इतर जोड्या",
    remedyRulePrefix: "समतोल नियम:",
    sameVerdict: (p, mW, bW) => `${p} तुमचा ${mW} व ${bW} दोन्ही आहे — शांतपणे मोठे ध्येय गाठा.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} तुमचा ${mW} ${m} ग्रह आहे — ${bP} पेक्षा ${mW} कामांना प्राधान्य द्या.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} तुमचा ${bW} ${b} ग्रह आहे — ${mP} पेक्षा ${bW} कामांना प्राधान्य द्या.`,
    bothFriendVerdict: (p) => `${p} दोघांचाही मित्र आहे — नवीन सुरुवातीस शुभ.`,
    bothEnemyVerdict: (p) => `${p} दोघांसाठी आव्हानात्मक — घाई टाळा.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} विरुद्ध ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} बलावर भर द्या.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} विरुद्ध ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} दिशेने जा.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} विरुद्ध ${mP}: ${rM} · ${bP}: ${rB} — स्थिर प्रगती.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `नाही — ${mD} (${mW}) व ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `प्रथम ${mW} ${m} चे मित्र अंक निवडा: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `दर ${day} रोजी ${d} (${p}) उपासना करा. रत्न: ${g}. मंत्र: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) जास्त प्रबळ असल्यास ${mDay} ला ${mD} (${mG}) करा. ${bP} (${bW} ${b}) साठी ${bDay} ला ${bD} (${bG}) पाळा.`,
    turningAgeNote: (c, m) => `३५ नंतर करिअर वळणे: ${c}. विवाह अनुकूल वये: ${m}.`,
  },
  ta: {
    mutualRelation: "பரஸ்பர கிரக உறவு",
    friend: "நட்பு",
    neutral: "சமம்",
    enemy: "பகை",
    none: "இல்லை",
    sharedLuckyDays: "பொதுவான அதிர்ஷ்ட நாட்கள்",
    yearsAheadLabel: "முக்கிய வரும் ஆண்டுகள்",
    agesPairLabel: "முக்கிய வயது ஆண்டுகள்",
    careerAgesLabel: "தொழில் திருப்ப வயதுகள்",
    marriageAgesLabel: "திருமண ஏற்ற வயதுகள்",
    friendlyBothLabel: "இருவருக்கும் நட்பு எண்கள்",
    conflictingBothLabel: "இருவருக்கும் முரண்பட்ட எண்கள்",
    partnerNumbersLabel: "துணை பொருத்த எண்கள்",
    forecastHeading: "அடுத்த 9 ஆண்டுகள் கிரக கணிப்பு (2026–2034)",
    forecastSub: "ஒவ்வொரு ஆண்டின் ஆட்சி கிரகமும் உங்கள் மூல, விதி எண்களுடன் ஒப்பீடு.",
    colYear: "ஆண்டு",
    colGraha: "கிரகம்",
    colGuidance: "இந்த இணைக்கான வழிகாட்டுதல்",
    weekdayHeading: "ஏழு கிழமைகளின் பலன்",
    colWeekday: "கிழமை",
    strengthsHeading: "முக்கிய பலங்கள்",
    watchForHeading: "கவனிக்க வேண்டியவை",
    crossPairsHeading: "தொடர்புடைய பிற இணைகள்",
    remedyRulePrefix: "சமநிலை விதி:",
    sameVerdict: (p, mW, bW) => `${p} உங்கள் ${mW}, ${bW} இரண்டிற்கும் அதிபதி — நிதானமாக செயல்படுங்கள்.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} உங்கள் ${mW} ${m} கிரகம் — ${bP} விட ${mW} பணிகளுக்கு முன்னுரிமை கொடுங்கள்.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} உங்கள் ${bW} ${b} கிரகம் — ${mP} விட ${bW} இலக்குகளில் கவனம் செலுத்துங்கள்.`,
    bothFriendVerdict: (p) => `${p} இரண்டிற்கும் நட்பானது — புதிய முயற்சிகளுக்கு உகந்தது.`,
    bothEnemyVerdict: (p) => `${p} இரண்டிற்கும் சவாலானது — அவசரம் தவிர்க்கவும்.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} மற்றும் ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} பலத்தைப் பயன்படுத்துங்கள்.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} மற்றும் ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} பாதையில் செல்லுங்கள்.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} மற்றும் ${mP}: ${rM} · ${bP}: ${rB} — சீரான முன்னேற்றம்.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `இல்லை — ${mD} (${mW}), ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `முதலில் ${mW} ${m} நட்பு எண்களைத் தேர்வு செய்யவும்: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `ஒவ்வொரு ${day} அன்றும் ${d} (${p}) வழிபடவும். கல்: ${g}. மந்திரம்: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) வலுப்பெற்றால் ${mDay} ${mD} (${mG}) வழிபாடு செய்யவும். ${bP} (${bW} ${b}) வலுப்படுத்த ${bDay} ${bD} (${bG}) பின்பற்றவும்.`,
    turningAgeNote: (c, m) => `35 வயதிற்குப் பின் தொழில் திருப்ப வயதுகள்: ${c}. திருமண ஏற்ற வயதுகள்: ${m}.`,
  },
  gu: {
    mutualRelation: "પરસ્પર ગ્રહ દૃષ્ટિ",
    friend: "મિત્ર",
    neutral: "સમ",
    enemy: "શત્રુ",
    none: "કોઈ નહીં",
    sharedLuckyDays: "સંયુક્ત શુભ વાર",
    yearsAheadLabel: "આવનારા મહત્વના વર્ષો",
    agesPairLabel: "મહત્વની ઉંમર",
    careerAgesLabel: "કારકિર્દી વળાંક ઉંમર",
    marriageAgesLabel: "લગ્ન અનુકૂળ ઉંમર",
    friendlyBothLabel: "બંનેના મિત્ર અંકો",
    conflictingBothLabel: "બંનેના વિરોધી અંકો",
    partnerNumbersLabel: "જીવનસાથી અંકો",
    forecastHeading: "આગામી 9 વર્ષનું ગ્રહ પૂર્વાનુમાન (2026–2034)",
    forecastSub: "દરેક વર્ષના સ્વામી ગ્રહનો મૂળાંક અને ભાગ્યાંક બંને સાથે સંબંધ.",
    colYear: "વર્ષ",
    colGraha: "ગ્રહ",
    colGuidance: "આ જોડી માટે માર્ગદર્શન",
    weekdayHeading: "સાતેય વારની અસર",
    colWeekday: "વાર",
    strengthsHeading: "મુખ્ય શક્તિઓ",
    watchForHeading: "સાવચેત રહો",
    crossPairsHeading: "સંબંધિત અન્ય જોડીઓ",
    remedyRulePrefix: "સંતુલન નિયમ:",
    sameVerdict: (p, mW, bW) => `${p} તમારો ${mW} અને ${bW} બંને છે — સંતુલિત રહી આગળ વધો.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} તમારો ${mW} ${m} ગ્રહ છે — ${bP} કરતાં ${mW} કાર્યોને પ્રાથમિકતા આપો.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} તમારો ${bW} ${b} ગ્રહ છે — ${mP} કરતાં ${bW} કાર્યો પર ધ્યાન આપો.`,
    bothFriendVerdict: (p) => `${p} બંનેનો મિત્ર છે — નવી શરૂઆત માટે શુભ.`,
    bothEnemyVerdict: (p) => `${p} બંને માટે પડકારજનક છે — ઉતાવળ ટાળો.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} પર ભાર મૂકો.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} દિશામાં વધો.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — સ્થિર પ્રગતિ.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `કોઈ નહીં — ${mD} (${mW}) અને ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `પહેલા ${mW} ${m} ના મિત્ર અંકો જુઓ: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `દર ${day} ના રોજ ${d} (${p}) ની પૂજા કરો. રત્ન: ${g}. મંત્ર: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) પ્રબળ હોય ત્યારે ${mDay} ના રોજ ${mD} (${mG}) કરો. ${bP} (${bW} ${b}) માટે ${bDay} ના રોજ ${bD} (${bG}) કરો.`,
    turningAgeNote: (c, m) => `35 વર્ષ પછી કારકિર્દી વળાંકની ઉંમર: ${c}. લગ્ન માટે અનુકૂળ ઉંમર: ${m}.`,
  },
  kn: {
    mutualRelation: "ಪರಸ್ಪರ ಗ್ರಹ ದೃಷ್ಟಿ",
    friend: "ಮಿತ್ರ",
    neutral: "ಸಮ",
    enemy: "ಶತ್ರು",
    none: "ಇಲ್ಲ",
    sharedLuckyDays: "ಸಾಮಾನ್ಯ ಶುಭ ದಿನಗಳು",
    yearsAheadLabel: "ಮುಂಬರುವ ಪ್ರಮುಖ ವರ್ಷಗಳು",
    agesPairLabel: "ಪ್ರಮುಖ ವಯಸ್ಸುಗಳು",
    careerAgesLabel: "ವೃತ್ತಿ ತಿರುವಿನ ವಯಸ್ಸು",
    marriageAgesLabel: "ವಿವಾಹ ಅನುಕೂಲ ವಯಸ್ಸು",
    friendlyBothLabel: "ಇಬ್ಬರಿಗೂ ಮಿತ್ರ ಸಂಖ್ಯೆಗಳು",
    conflictingBothLabel: "ಇಬ್ಬರಿಗೂ ವಿರುದ್ಧ ಸಂಖ್ಯೆಗಳು",
    partnerNumbersLabel: "ಸಂಗಾತಿ ಹೊಂದಾಣಿಕೆ ಸಂಖ್ಯೆಗಳು",
    forecastHeading: "ಮುಂದಿನ 9 ವರ್ಷಗಳ ಗ್ರಹ ಭವಿಷ್ಯ (2026–2034)",
    forecastSub: "ಪ್ರತಿ ವರ್ಷದ ಅಧಿಪತಿ ಗ್ರಹವನ್ನು ಮೂಲಾಂಕ & ಭಾಗ್ಯಾಂಕಕ್ಕೆ ಹೋಲಿಸಿ.",
    colYear: "ವರ್ಷ",
    colGraha: "ಗ್ರಹ",
    colGuidance: "ಈ ಜೋಡಿಗೆ ಮಾರ್ಗದರ್ಶನ",
    weekdayHeading: "ಏಳು ವಾರಗಳ ಪ್ರಭಾವ",
    colWeekday: "ವಾರ",
    strengthsHeading: "ಮುಖ್ಯ ಶಕ್ತಿಗಳು",
    watchForHeading: "ಎಚ್ಚರವಿರಲಿ",
    crossPairsHeading: "ಸಂಬಂಧಿತ ಇತರ ಜೋಡಿಗಳು",
    remedyRulePrefix: "ಸಮತೋಲನ ನಿಯಮ:",
    sameVerdict: (p, mW, bW) => `${p} ನಿಮ್ಮ ${mW} ಮತ್ತು ${bW} ಎರಡಕ್ಕೂ ಅಧಿಪತಿ — ಸ್ಥಿರವಾಗಿ ಮುನ್ನಡೆಯಿರಿ.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} ನಿಮ್ಮ ${mW} ${m} ಗ್ರಹ — ${bP} ಗಿಂತ ${mW} ಕೆಲಸಕ್ಕೆ ಆದ್ಯತೆ ನೀಡಿ.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} ನಿಮ್ಮ ${bW} ${b} ಗ್ರಹ — ${mP} ಗಿಂತ ${bW} ಗುರಿಗೆ ಒತ್ತು ನೀಡಿ.`,
    bothFriendVerdict: (p) => `${p} ಎರಡಕ್ಕೂ ಮಿತ್ರ — ಹೊಸ ಆರಂಭಗಳಿಗೆ ಶುಭ.`,
    bothEnemyVerdict: (p) => `${p} ಎರಡಕ್ಕೂ ಸವಾಲು — ಆತುರ ಬೇಡ.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} ಬಲ ಬಳಸಿ.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} ದಾರಿಯಲ್ಲಿ ಸಾಗಿ.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ಸ್ಥಿರ ಪ್ರಗತಿ.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `ಇಲ್ಲ — ${mD} (${mW}), ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `ಮೊದಲು ${mW} ${m} ಮಿತ್ರ ಸಂಖ್ಯೆಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `ಪ್ರತಿ ${day} ${d} (${p}) ಆರಾಧಿಸಿ. ರತ್ನ: ${g}. ಮಂತ್ರ: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) ಬಲವಾಗಿದ್ದಾಗ ${mDay} ${mD} (${mG}) ಮಾಡಿ. ${bP} (${bW} ${b}) ಗಾಗಿ ${bDay} ${bD} (${bG}) ಪಾಲಿಸಿ.`,
    turningAgeNote: (c, m) => `35ರ ನಂತರ ವೃತ್ತಿ ತಿರುವಿನ ವಯಸ್ಸುಗಳು: ${c}. ವಿವಾಹಕ್ಕೆ ಸೂಕ್ತ ವಯಸ್ಸುಗಳು: ${m}.`,
  },
  ml: {
    mutualRelation: "പരസ്പര ഗ്രഹബന്ധം",
    friend: "മിത്രം",
    neutral: "സമം",
    enemy: "ശത്രു",
    none: "ഇല്ല",
    sharedLuckyDays: "പൊതുവായ ശുഭദിനങ്ങൾ",
    yearsAheadLabel: "വരുന്ന പ്രധാന വർഷങ്ങൾ",
    agesPairLabel: "പ്രധാന പ്രായങ്ങൾ",
    careerAgesLabel: "കരിയർ മാറ്റ പ്രായങ്ങൾ",
    marriageAgesLabel: "വിവാഹ അനുകൂല പ്രായങ്ങൾ",
    friendlyBothLabel: "രണ്ടിനും മിത്ര സംഖ്യകൾ",
    conflictingBothLabel: "രണ്ടിനും വിരുദ്ധ സംഖ്യകൾ",
    partnerNumbersLabel: "പങ്കാളി സംഖ്യകൾ",
    forecastHeading: "അടുത്ത 9 വർഷത്തെ ഗ്രഹ ഫലം (2026–2034)",
    forecastSub: "ഓരോ വർഷത്തെയും അധിപതി ഗ്രഹം നിങ്ങളുടെ മൂലാംഗവും ഭാഗ്യാങ്കവുമായി താരതമ്യം.",
    colYear: "വർഷം",
    colGraha: "ഗ്രഹം",
    colGuidance: "നിർദ്ദേശം",
    weekdayHeading: "ഏഴ് ദിവസങ്ങളുടെയും ഫലം",
    colWeekday: "ദിവസം",
    strengthsHeading: "പ്രധാന ശക്തികൾ",
    watchForHeading: "ശ്രദ്ധിക്കേണ്ടവ",
    crossPairsHeading: "ബന്ധപ്പെട്ട മറ്റ് ജോടികൾ",
    remedyRulePrefix: "സന്തുലന നിയമം:",
    sameVerdict: (p, mW, bW) => `${p} നിങ്ങളുടെ ${mW}, ${bW} എന്നിവയുടെ അധിപതിയാണ് — സ്ഥിരതയോടെ മുന്നേറുക.`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} നിങ്ങളുടെ ${mW} ${m} ഗ്രഹം — ${bP}-നെക്കാൾ ${mW} കാര്യങ്ങൾക്ക് മുൻഗണന.`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} നിങ്ങളുടെ ${bW} ${b} ഗ്രഹം — ${mP}-നെക്കാൾ ${bW} ലക്ഷ്യങ്ങൾ പിന്തുടരുക.`,
    bothFriendVerdict: (p) => `${p} രണ്ടിനും മിത്രം — പുതിയ തുടക്കങ്ങൾക്ക് ശുഭം.`,
    bothEnemyVerdict: (p) => `${p} രണ്ടിനും വെല്ലുവിളി — തിടുക്കം ഒഴിവാക്കുക.`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} ശക്തി ഉപയോഗിക്കുക.`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} വഴിയിൽ ശ്രദ്ധ.`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} vs ${mP}: ${rM} · ${bP}: ${rB} — സ്ഥിരമായ പുരോഗതി.`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `ഇല്ല — ${mD} (${mW}), ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `ആദ്യം ${mW} ${m} മിത്ര സംഖ്യകൾ തിരഞ്ഞെടുക്കുക: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `എല്ലാ ${day} ദിവസവും ${d} (${p}) ആരാധിക്കുക. രത്നം: ${g}. മന്ത്രം: ${mantra}.`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) കൂടുതലായി പ്രവർത്തിക്കുമ്പോൾ ${mDay} ${mD} (${mG}) ചെയ്യുക. ${bP} (${bW} ${b}) ശക്തിപ്പെടുത്താൻ ${bDay} ${bD} (${bG}) പിന്തുടരുക.`,
    turningAgeNote: (c, m) => `35-ന് ശേഷം കരിയർ വഴിത്തിരിവുകൾ: ${c}. വിവാഹ അനുകൂല പ്രായങ്ങൾ: ${m}.`,
  },
  pa: {
    mutualRelation: "ਆਪਸੀ ਗ੍ਰਹਿ ਦ੍ਰਿਸ਼ਟੀ",
    friend: "ਮਿੱਤਰ",
    neutral: "ਸਮ",
    enemy: "ਸ਼ੱਤਰੂ",
    none: "ਕੋਈ ਨਹੀਂ",
    sharedLuckyDays: "ਸਾਂਝੇ ਸ਼ੁਭ ਦਿਨ",
    yearsAheadLabel: "ਆਉਣ ਵਾਲੇ ਖ਼ਾਸ ਸਾਲ",
    agesPairLabel: "ਮੁੱਖ ਉਮਰ ਸਾਲ",
    careerAgesLabel: "ਕਰੀਅਰ ਮੋੜ ਉਮਰ",
    marriageAgesLabel: "ਵਿਆਹ ਅਨੁਕੂਲ ਉਮਰ",
    friendlyBothLabel: "ਦੋਵਾਂ ਦੇ ਮਿੱਤਰ ਅੰਕ",
    conflictingBothLabel: "ਦੋਵਾਂ ਦੇ ਵਿਰੋਧੀ ਅੰਕ",
    partnerNumbersLabel: "ਸਾਥੀ ਅਨੁਕੂਲ ਅੰਕ",
    forecastHeading: "ਅਗਲੇ 9 ਸਾਲਾਂ ਦਾ ਗ੍ਰਹਿ ਅਨੁਮਾਨ (2026–2034)",
    forecastSub: "ਹਰ ਸਾਲ ਦੇ ਸੁਆਮੀ ਗ੍ਰਹਿ ਦੀ ਮੂਲਾਂਕ ਤੇ ਭਾਗਾਂਕ ਦੋਵਾਂ ਨਾਲ ਤੁਲਨਾ।",
    colYear: "ਸਾਲ",
    colGraha: "ਗ੍ਰਹਿ",
    colGuidance: "ਇਸ ਜੋੜੀ ਲਈ ਸਲਾਹ",
    weekdayHeading: "ਸੱਤਾਂ ਦਿਨਾਂ ਦਾ ਅਸਰ",
    colWeekday: "ਦਿਨ",
    strengthsHeading: "ਮੁੱਖ ਤਾਕਤਾਂ",
    watchForHeading: "ਸਾਵਧਾਨੀ",
    crossPairsHeading: "ਸੰਬੰਧਿਤ ਹੋਰ ਜੋੜੀਆਂ",
    remedyRulePrefix: "ਸੰਤੁਲਨ ਨਿਯਮ:",
    sameVerdict: (p, mW, bW) => `${p} ਤੁਹਾਡਾ ${mW} ਤੇ ${bW} ਦੋਵੇਂ ਹੈ — ਸੰਤੁਲਨ ਨਾਲ ਅੱਗੇ ਵਧੋ।`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} ਤੁਹਾਡਾ ${mW} ${m} ਗ੍ਰਹਿ ਹੈ — ${bP} ਤੋਂ ਵੱਧ ${mW} ਕੰਮਾਂ ਨੂੰ ਤਰਜੀਹ ਦਿਓ।`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} ਤੁਹਾਡਾ ${bW} ${b} ਗ੍ਰਹਿ ਹੈ — ${mP} ਤੋਂ ਵੱਧ ${bW} ਟੀਚੇ ਅੱਗੇ ਵਧਾਓ।`,
    bothFriendVerdict: (p) => `${p} ਦੋਵਾਂ ਦਾ ਮਿੱਤਰ ਹੈ — ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਲਈ ਸ਼ੁਭ।`,
    bothEnemyVerdict: (p) => `${p} ਦੋਵਾਂ ਲਈ ਚੁਣੌਤੀਪੂਰਨ — ਕਾਹਲੀ ਨਾ ਕਰੋ।`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} ਬਨਾਮ ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} 'ਤੇ ਧਿਆਨ ਦਿਓ।`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} ਬਨਾਮ ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} ਰਾਹ 'ਤੇ ਵਧੋ।`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} ਬਨਾਮ ${mP}: ${rM} · ${bP}: ${rB} — ਸਥਿਰ ਤਰੱਕੀ।`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `ਕੋਈ ਸਾਂਝਾ ਨਹੀਂ — ${mD} (${mW}) ਤੇ ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `ਪਹਿਲਾਂ ${mW} ${m} ਦੇ ਮਿੱਤਰ ਅੰਕ ਦੇਖੋ: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `ਹਰ ${day} ਨੂੰ ${d} (${p}) ਦੀ ਪੂਜਾ ਕਰੋ। ਰਤਨ: ${g}। ਮੰਤਰ: ${mantra}।`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) ਵਧੇ ਤਾਂ ${mDay} ਨੂੰ ${mD} (${mG}) ਕਰੋ। ${bP} (${bW} ${b}) ਲਈ ${bDay} ਨੂੰ ${bD} (${bG}) ਕਰੋ।`,
    turningAgeNote: (c, m) => `35 ਤੋਂ ਬਾਅਦ ਕਰੀਅਰ ਮੋੜ ਉਮਰ: ${c}। ਵਿਆਹ ਅਨੁਕੂਲ ਉਮਰ: ${m}।`,
  },
  or: {
    mutualRelation: "ପରସ୍ପର ଗ୍ରହ ଦୃଷ୍ଟି",
    friend: "ମିତ୍ର",
    neutral: "ସମ",
    enemy: "ଶତ୍ରୁ",
    none: "ନାହିଁ",
    sharedLuckyDays: "ମିଳିତ ଶୁଭ ବାର",
    yearsAheadLabel: "ଆଗାମୀ ପ୍ରମୁଖ ବର୍ଷ",
    agesPairLabel: "ପ୍ରମୁଖ ବୟସ",
    careerAgesLabel: "କ୍ୟାରିଅର ମୋଡ଼ ବୟସ",
    marriageAgesLabel: "ବିବାହ ଅନୁକୂଳ ବୟସ",
    friendlyBothLabel: "ଉଭୟଙ୍କର ମିତ୍ର ଅଙ୍କ",
    conflictingBothLabel: "ଉଭୟଙ୍କର ବିରୋଧୀ ଅଙ୍କ",
    partnerNumbersLabel: "ସାଥୀ ଅନୁକୂଳ ଅଙ୍କ",
    forecastHeading: "ଆଗାମୀ ୯ ବର୍ଷର ଗ୍ରହ ଫଳାଫଳ (୨୦୨୬–୨୦୩୪)",
    forecastSub: "ପ୍ରତ୍ୟେକ ବର୍ଷର ସ୍ୱାମୀ ଗ୍ରହର ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ସହ ସମ୍ପର୍କ।",
    colYear: "ବର୍ଷ",
    colGraha: "ଗ୍ରହ",
    colGuidance: "ପରାମର୍ଶ",
    weekdayHeading: "ସାତ ଦିନର ପ୍ରଭାବ",
    colWeekday: "ବାର",
    strengthsHeading: "ମୁଖ୍ୟ ଶକ୍ତି",
    watchForHeading: "ସତର୍କ ରୁହନ୍ତୁ",
    crossPairsHeading: "ସମ୍ପର୍କିତ ଅନ୍ୟ ଯୋଡ଼ି",
    remedyRulePrefix: "ସନ୍ତୁଳନ ନିୟମ:",
    sameVerdict: (p, mW, bW) => `${p} ଆପଣଙ୍କ ${mW} ଓ ${bW} ଉଭୟ — ସ୍ଥିର ରହି ଆଗକୁ ବଢ଼ନ୍ତୁ।`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} ଆପଣଙ୍କ ${mW} ${m} ଗ୍ରହ — ${bP} ଅପେକ୍ଷା ${mW} କାମକୁ ଗୁରୁତ୍ୱ ଦିଅନ୍ତୁ।`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} ଆପଣଙ୍କ ${bW} ${b} ଗ୍ରହ — ${mP} ଅପେକ୍ଷା ${bW} ଲକ୍ଷ୍ୟରେ ଧ୍ୟାନ ଦିଅନ୍ତୁ।`,
    bothFriendVerdict: (p) => `${p} ଉଭୟଙ୍କର ମିତ୍ର — ନୂଆ ଆରମ୍ଭ ପାଇଁ ଶୁଭ।`,
    bothEnemyVerdict: (p) => `${p} ଉଭୟଙ୍କ ପାଇଁ ଚ୍ୟାଲେଞ୍ଜିଂ — ତରବର ହୁଅନ୍ତୁ ନାହିଁ।`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} ବନାମ ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} ଶକ୍ତି ବ୍ୟବହାର କରନ୍ତୁ।`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} ବନାମ ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} ପଥରେ ବଢ଼ନ୍ତୁ।`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} ବନାମ ${mP}: ${rM} · ${bP}: ${rB} — ସ୍ଥିର ପ୍ରଗତି।`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `ନାହିଁ — ${mD} (${mW}) ଓ ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `ପ୍ରଥମେ ${mW} ${m} ର ମିତ୍ର ଅଙ୍କ ବାଛନ୍ତୁ: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `ପ୍ରତି ${day} ${d} (${p}) ପୂଜା କରନ୍ତୁ। ରତ୍ନ: ${g}। ମନ୍ତ୍ର: ${mantra}।`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) ପ୍ରବଳ ହେଲେ ${mDay} ${mD} (${mG}) କରନ୍ତୁ। ${bP} (${bW} ${b}) ପାଇଁ ${bDay} ${bD} (${bG}) ପାଳନ କରନ୍ତୁ।`,
    turningAgeNote: (c, m) => `୩୫ ପରେ କ୍ୟାରିଅର ମୋଡ଼ ବୟସ: ${c}। ବିବାହ ଅନୁକୂଳ ବୟସ: ${m}।`,
  },
  as: {
    mutualRelation: "পাৰস্পৰিক গ্ৰহ দৃষ্টি",
    friend: "মিত্ৰ",
    neutral: "সম",
    enemy: "শত্ৰু",
    none: "নাই",
    sharedLuckyDays: "যৌথ শুভ বাৰ",
    yearsAheadLabel: "আগন্তুক গুৰুত্বপূৰ্ণ বছৰ",
    agesPairLabel: "গুৰুত্বপূৰ্ণ বয়সসমূহ",
    careerAgesLabel: "কেৰিয়াৰ মোৰৰ বয়স",
    marriageAgesLabel: "বিবাহ উপযোগী বয়স",
    friendlyBothLabel: "দুয়োৰে মিত্ৰ সংখ্যা",
    conflictingBothLabel: "দুয়োৰে বিৰোধী সংখ্যা",
    partnerNumbersLabel: "সংগী অনুকূল সংখ্যা",
    forecastHeading: "অহা ৯ বছৰৰ গ্ৰহ পূৰ্বাভাস (২০২৬–২০৩৪)",
    forecastSub: "প্ৰতি বছৰৰ অধিপতি গ্ৰহৰ সৈতে মূলাংক আৰু ভাগ্যাংকৰ তুলনা।",
    colYear: "বছৰ",
    colGraha: "গ্ৰহ",
    colGuidance: "পৰামৰ্শ",
    weekdayHeading: "সাতোটা বাৰৰ প্ৰভাৱ",
    colWeekday: "বাৰ",
    strengthsHeading: "মূল শক্তি",
    watchForHeading: "সাৱধান হওক",
    crossPairsHeading: "সম্পৰ্কিত অন্য যুটি",
    remedyRulePrefix: "সন্তুলন নিয়ম:",
    sameVerdict: (p, mW, bW) => `${p} আপোনাৰ ${mW} আৰু ${bW} দুয়োটাৰে অধিপতি — স্থিৰভাৱে আগবাঢ়ক।`,
    ownMulankVerdict: (p, mW, m, bP) => `${p} আপোনাৰ ${mW} ${m} গ্ৰহ — ${bP} তকৈ ${mW} কামত গুৰুত্ব দিয়ক।`,
    ownBhagyankVerdict: (p, bW, b, mP) => `${p} আপোনাৰ ${bW} ${b} গ্ৰহ — ${mP} তকৈ ${bW} লক্ষ্যত ধ্যান দিয়ক।`,
    bothFriendVerdict: (p) => `${p} দুয়োৰে মিত্ৰ — নতুন আৰম্ভণিৰ বাবে শুভ।`,
    bothEnemyVerdict: (p) => `${p} দুয়োৰে বাবে প্ৰত্যাহ্বানমূলক — খৰখেদা নকৰিব।`,
    favorMulankVerdict: (p, mP, rM, bP, rB, mW, m) => `${p} বনাম ${mP}: ${rM} · ${bP}: ${rB} — ${mW} ${m} শক্তি লওক।`,
    favorBhagyankVerdict: (p, mP, rM, bP, rB, bW, b) => `${p} বনাম ${mP}: ${rM} · ${bP}: ${rB} — ${bW} ${b} পথত আগবাঢ়ক।`,
    steadyVerdict: (p, mP, rM, bP, rB) => `${p} বনাম ${mP}: ${rM} · ${bP}: ${rB} — স্থিৰ অগ্ৰগতি।`,
    noneSharedDaysFmt: (mD, mW, bD, bW) => `নাই — ${mD} (${mW}) আৰু ${bD} (${bW})`,
    partnerFallbackFmt: (mW, m, nums) => `প্ৰথমে ${mW} ${m} ৰ মিত্ৰ সংখ্যা বাছি লওক: ${nums}`,
    remedySameFmt: (p, d, day, g, mantra) => `প্ৰতি ${day} ${d} (${p}) উপাসনা কৰক। ৰত্ন: ${g}। মন্ত্ৰ: ${mantra}।`,
    remedyPairFmt: (mW, m, mP, mD, mDay, mG, bW, b, bP, bD, bDay, bG) =>
      `${mP} (${mW} ${m}) প্ৰবল হ'লে ${mDay} ${mD} (${mG}) কৰক। ${bP} (${bW} ${b}) বঢ়াবলৈ ${bDay} ${bD} (${bG}) পালন কৰক।`,
    turningAgeNote: (c, m) => `৩৫ ৰ পাছত কেৰিয়াৰ মোৰ: ${c}। বিবাহ অনুকূল বয়স: ${m}।`,
  },
};

export interface MulankPairExtras {
  ui: ExtrasUi;
  mutualMaitriText: string;
  mToB: MaitriRelation;
  bToM: MaitriRelation;
  sharedLuckyDaysText: string;
  carryingYears: number[];
  carryingAges: number[];
  careerTurningAges: number[];
  marriageWindowAges: number[];
  friendlyBoth: number[];
  conflictingBoth: number[];
  friendlyBothText: string;
  conflictingBothText: string;
  partnerNumbersText: string;
  turningAgeNote: string;
  nineYearForecast: { year: number; root: number; planet: string; verdict: string }[];
  weekdayGuide: { day: string; root: number; planet: string; verdict: string }[];
  strengths: string[];
  watchFor: string[];
  remedyRule: string;
  crossPairs: { mulank: number; bhagyank: number; slug: string }[];
}

function relationLabel(rel: MaitriRelation, ui: ExtrasUi): string {
  return rel === "friend" ? ui.friend : rel === "enemy" ? ui.enemy : ui.neutral;
}

function formatPlanetVerdict(
  root: number,
  mulank: number,
  bhagyank: number,
  ui: ExtrasUi,
  mWord: string,
  bWord: string,
  mShort: string,
  bShort: string,
  lang: LocaleCode,
): string {
  const pShort = getLocalizedPairTraits(root, root, lang).mShort;
  if (mulank === bhagyank && root === mulank) return ui.sameVerdict(pShort, mWord, bWord);
  if (root === mulank) return ui.ownMulankVerdict(pShort, mWord, mulank, bShort);
  if (root === bhagyank) return ui.ownBhagyankVerdict(pShort, bWord, bhagyank, mShort);
  const rM = getMaitri(root, mulank);
  const rB = getMaitri(root, bhagyank);
  if (rM === "friend" && rB === "friend") return ui.bothFriendVerdict(pShort);
  if (rM === "enemy" && rB === "enemy") return ui.bothEnemyVerdict(pShort);
  const rML = relationLabel(rM, ui);
  const rBL = relationLabel(rB, ui);
  if (rM === "friend" && rB !== "friend") return ui.favorMulankVerdict(pShort, mShort, rML, bShort, rBL, mWord, mulank);
  if (rB === "friend" && rM !== "friend") return ui.favorBhagyankVerdict(pShort, mShort, rML, bShort, rBL, bWord, bhagyank);
  if (rM === "enemy" && rB === "neutral") return ui.favorBhagyankVerdict(pShort, mShort, rML, bShort, rBL, bWord, bhagyank);
  if (rB === "enemy" && rM === "neutral") return ui.favorMulankVerdict(pShort, mShort, rML, bShort, rBL, mWord, mulank);
  return ui.steadyVerdict(pShort, mShort, rML, bShort, rBL);
}

export function buildMulankPairExtras(
  mulank: number,
  bhagyank: number,
  lang: LocaleCode,
): MulankPairExtras {
  const ui = EXTRAS_UI[lang] ?? EXTRAS_UI.en;
  const traits = getLocalizedPairTraits(mulank, bhagyank, lang);
  const { mWord, bWord, mShort, bShort, mGift, bGift, mBlindSpot, bBlindSpot } = traits;

  const mToB = getMaitri(mulank, bhagyank);
  const bToM = getMaitri(bhagyank, mulank);
  const mutualMaitriText =
    mulank === bhagyank
      ? `${mShort} = ${mShort} (${ui.friend})`
      : `${mShort} → ${bShort}: ${relationLabel(mToB, ui)} · ${bShort} → ${mShort}: ${relationLabel(bToM, ui)}`;

  const mBase = getNumberEssence(mulank);
  const bBase = getNumberEssence(bhagyank);
  const sharedDayEn = mBase.days.filter((d) => bBase.days.includes(d));
  const mDayPrimary = localizeDays([mBase.days[0]], lang)[0];
  const bDayPrimary = localizeDays([bBase.days[0]], lang)[0];
  const sharedLuckyDaysText =
    mulank === bhagyank
      ? localizeDays([mBase.days[0]], lang)[0]
      : sharedDayEn.length > 0
        ? localizeDays(sharedDayEn, lang).join(", ")
        : ui.noneSharedDaysFmt(mDayPrimary, `${mWord} ${mulank}`, bDayPrimary, `${bWord} ${bhagyank}`);

  const matchesPair = (val: number) => {
    const r = digitalRoot(val);
    return r === mulank || r === bhagyank;
  };
  const carryingYears: number[] = [];
  for (let y = 2026; y <= 2045 && carryingYears.length < 4; y++) {
    if (matchesPair(y)) carryingYears.push(y);
  }
  const carryingAges: number[] = [];
  for (let a = 1; a <= 45; a++) {
    if (matchesPair(a)) carryingAges.push(a);
  }
  const careerTurningAges: number[] = [];
  for (let a = 35; a <= 65; a++) {
    if (matchesPair(a)) careerTurningAges.push(a);
  }
  const marriageWindowAges: number[] = [];
  for (let a = 21; a <= 35; a++) {
    if (matchesPair(a)) marriageWindowAges.push(a);
  }

  const friendlyBoth: number[] = [];
  const conflictingBoth: number[] = [];
  for (let n = 1; n <= 9; n++) {
    const relM = getMaitri(mulank, n);
    const relB = getMaitri(bhagyank, n);
    if (relM === "friend" && relB === "friend") friendlyBoth.push(n);
    if (relM === "enemy" && relB === "enemy") conflictingBoth.push(n);
  }
  const fmtNums = (arr: number[]) =>
    arr.map((n) => `${n} (${getLocalizedPairTraits(n, n, lang).mShort})`).join(", ");
  const friendlyBothText = friendlyBoth.length > 0 ? fmtNums(friendlyBoth) : ui.none;
  const conflictingBothText = conflictingBoth.length > 0 ? fmtNums(conflictingBoth) : ui.none;
  const partnerPool = friendlyBoth.length > 0 ? friendlyBoth : mBase.friends;
  const partnerNumbersText =
    friendlyBoth.length > 0
      ? fmtNums(friendlyBoth)
      : ui.partnerFallbackFmt(mWord, mulank, fmtNums(partnerPool));

  const nineYearForecast = Array.from({ length: 9 }, (_, i) => {
    const year = 2026 + i;
    const root = digitalRoot(year);
    const planet = getLocalizedPairTraits(root, root, lang).mShort;
    const verdict = formatPlanetVerdict(root, mulank, bhagyank, ui, mWord, bWord, mShort, bShort, lang);
    return { year, root, planet, verdict };
  });

  const weekdayGuide = WEEKDAYS_BY_ROOT.map((w) => {
    const day = localizeDays([w.day], lang)[0];
    const planet = getLocalizedPairTraits(w.num, w.num, lang).mShort;
    const verdict = formatPlanetVerdict(w.num, mulank, bhagyank, ui, mWord, bWord, mShort, bShort, lang);
    return { day, root: w.num, planet, verdict };
  });

  const strengths = Array.from(
    new Set([
      `${mWord} ${mulank} (${mShort}): ${mGift}`,
      ...(mulank === bhagyank ? [] : [`${bWord} ${bhagyank} (${bShort}): ${bGift}`]),
    ]),
  );
  const watchFor = Array.from(
    new Set([
      `${mWord} ${mulank} (${mShort}): ${mBlindSpot}`,
      ...(mulank === bhagyank ? [] : [`${bWord} ${bhagyank} (${bShort}): ${bBlindSpot}`]),
    ]),
  );

  const mRem = getVedicRemedyRow(mulank, lang);
  const bRem = getVedicRemedyRow(bhagyank, lang);
  const remedyRule =
    mulank === bhagyank
      ? ui.remedySameFmt(mShort, mRem.deity, mDayPrimary, mRem.gemRudraksha.split("|")[0].trim(), mRem.mantra)
      : ui.remedyPairFmt(
          mWord,
          mulank,
          mShort,
          mRem.deity,
          mDayPrimary,
          mRem.gemRudraksha.split("|")[0].trim(),
          bWord,
          bhagyank,
          bShort,
          bRem.deity,
          bDayPrimary,
          bRem.gemRudraksha.split("|")[0].trim(),
        );

  const prevNum = (n: number) => (n === 1 ? 9 : n - 1);
  const nextNum = (n: number) => (n === 9 ? 1 : n + 1);
  const candidatePairs: [number, number][] = [
    [bhagyank, mulank],
    [mulank, nextNum(bhagyank)],
    [mulank, prevNum(bhagyank)],
    [nextNum(mulank), bhagyank],
    [prevNum(mulank), bhagyank],
    [bhagyank, nextNum(mulank)],
  ];
  const seen = new Set<string>([`mulank-${mulank}-bhagyank-${bhagyank}`]);
  const crossPairs: { mulank: number; bhagyank: number; slug: string }[] = [];
  for (const [cm, cb] of candidatePairs) {
    const slug = `mulank-${cm}-bhagyank-${cb}`;
    if (seen.has(slug)) continue;
    seen.add(slug);
    crossPairs.push({ mulank: cm, bhagyank: cb, slug });
    if (crossPairs.length >= 5) break;
  }

  return {
    ui,
    mutualMaitriText,
    mToB,
    bToM,
    sharedLuckyDaysText,
    carryingYears,
    carryingAges,
    careerTurningAges,
    marriageWindowAges,
    friendlyBoth,
    conflictingBoth,
    friendlyBothText,
    conflictingBothText,
    partnerNumbersText,
    turningAgeNote: ui.turningAgeNote(careerTurningAges.join(", "), marriageWindowAges.join(", ")),
    nineYearForecast,
    weekdayGuide,
    strengths,
    watchFor,
    remedyRule,
    crossPairs,
  };
}

export function countMulankPairWords(
  p: {
    headline: string;
    summary: string;
    harmonyLabel: string;
    innerVsOuter: string[];
    careerAlignment: string[];
    careerRoles: string[];
    loveDynamics: string[];
    moneyAndTiming: string[];
    tarotBridge: { synthesis: string };
    remedies: string[];
    faqs: { question: string; answer: string }[];
  },
  extras: MulankPairExtras,
): number {
  return [
    p.headline,
    p.summary,
    p.harmonyLabel,
    ...p.innerVsOuter,
    ...p.careerAlignment,
    ...p.careerRoles,
    ...p.loveDynamics,
    ...p.moneyAndTiming,
    p.tarotBridge.synthesis,
    ...p.remedies,
    extras.mutualMaitriText,
    extras.sharedLuckyDaysText,
    extras.turningAgeNote,
    extras.remedyRule,
    ...extras.strengths,
    ...extras.watchFor,
    ...extras.nineYearForecast.map((r) => `${r.year} ${r.planet} ${r.verdict}`),
    ...extras.weekdayGuide.map((w) => `${w.day} ${w.planet} ${w.verdict}`),
    ...p.faqs.flatMap((f) => [f.question, f.answer]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export interface PairRedesignUi {
  jumpSnapshot: string;
  jumpStrengths: string;
  jumpCareer: string;
  jumpLove: string;
  jumpForecast: string;
  jumpWeekdays: string;
  jumpRemedies: string;
  jumpFaq: string;
  inlineCtaLabel: string;
  inlineCtaSub: string;
  fromMulank: (mWord: string, m: number) => string;
  fromBhagyank: (bWord: string, b: number) => string;
  scoreLow: string;
  scoreMid: string;
  scoreHigh: string;
}

const REDESIGN_UI: Record<LocaleCode, PairRedesignUi> = {
  en: {
    jumpSnapshot: "Snapshot",
    jumpStrengths: "Strengths",
    jumpCareer: "Career",
    jumpLove: "Love",
    jumpForecast: "9-Yr Forecast",
    jumpWeekdays: "Weekdays",
    jumpRemedies: "Remedies",
    jumpFaq: "FAQ",
    inlineCtaLabel: "Check your Mulank & Bhagyank free",
    inlineCtaSub: "Enter your birth date to confirm your exact numbers and Lo Shu grid.",
    fromMulank: (w, n) => `From ${w} ${n}`,
    fromBhagyank: (w, n) => `From ${w} ${n}`,
    scoreLow: "High growth contrast",
    scoreMid: "Balanced mix",
    scoreHigh: "Natural synergy",
  },
  hi: {
    jumpSnapshot: "सारांश",
    jumpStrengths: "शक्तियाँ",
    jumpCareer: "करियर",
    jumpLove: "प्रेम-विवाह",
    jumpForecast: "9-वर्ष फल",
    jumpWeekdays: "वार",
    jumpRemedies: "उपाय",
    jumpFaq: "प्रश्न",
    inlineCtaLabel: "अपना मूलांक व भाग्यांक निःशुल्क जानें",
    inlineCtaSub: "जन्मतिथि दर्ज कर अपने सटीक अंक और लो शू ग्रिड देखें।",
    fromMulank: (w, n) => `${w} ${n} से`,
    fromBhagyank: (w, n) => `${w} ${n} से`,
    scoreLow: "उच्च विकास व सीख",
    scoreMid: "संतुलित योग",
    scoreHigh: "स्वाभाविक तालमेल",
  },
  hinglish: {
    jumpSnapshot: "Snapshot",
    jumpStrengths: "Strengths",
    jumpCareer: "Career",
    jumpLove: "Love",
    jumpForecast: "9-Saal",
    jumpWeekdays: "Din",
    jumpRemedies: "Upay",
    jumpFaq: "FAQ",
    inlineCtaLabel: "Apna Mulank & Bhagyank free check karein",
    inlineCtaSub: "Date of birth daalein aur apne exact numbers aur Lo Shu grid dekhein.",
    fromMulank: (w, n) => `${w} ${n} se`,
    fromBhagyank: (w, n) => `${w} ${n} se`,
    scoreLow: "High growth contrast",
    scoreMid: "Balanced mix",
    scoreHigh: "Natural synergy",
  },
  bn: {
    jumpSnapshot: "সারাংশ",
    jumpStrengths: "শক্তি",
    jumpCareer: "ক্যারিয়ার",
    jumpLove: "প্রেম",
    jumpForecast: "৯-বছর",
    jumpWeekdays: "বার",
    jumpRemedies: "প্রতিকার",
    jumpFaq: "প্রশ্ন",
    inlineCtaLabel: "ফ্রিতে আপনার মূলাঙ্ক ও ভাগ্যাঙ্ক দেখুন",
    inlineCtaSub: "জন্মতারিখ দিয়ে সঠিক সংখ্যা ও লো শু গ্রিড যাচাই করুন।",
    fromMulank: (w, n) => `${w} ${n} থেকে`,
    fromBhagyank: (w, n) => `${w} ${n} থেকে`,
    scoreLow: "উচ্চ বিকাশের যোগ",
    scoreMid: "ভারসাম্যপূর্ণ",
    scoreHigh: "স্বাভাবিক সমন্বয়",
  },
  te: {
    jumpSnapshot: "సారాంశం",
    jumpStrengths: "బలాలు",
    jumpCareer: "కెరీర్",
    jumpLove: "ప్రేమ",
    jumpForecast: "9-ఏళ్లు",
    jumpWeekdays: "వారాలు",
    jumpRemedies: "పరిహారాలు",
    jumpFaq: "ప్రశ్నలు",
    inlineCtaLabel: "మీ మూలాంకం & భాగ్యాంకం ఉచితంగా చూడండి",
    inlineCtaSub: "పుట్టిన తేదీని నమోదు చేసి ఖచ్చితమైన సంఖ్యలను తనిఖీ చేయండి.",
    fromMulank: (w, n) => `${w} ${n} నుండి`,
    fromBhagyank: (w, n) => `${w} ${n} నుండి`,
    scoreLow: "అధిక వృద్ధి వైవిధ్యం",
    scoreMid: "సమతుల్య కలయిక",
    scoreHigh: "సహజ సమన్వయం",
  },
  mr: {
    jumpSnapshot: "सारांश",
    jumpStrengths: "बलस्थाने",
    jumpCareer: "करिअर",
    jumpLove: "प्रेम-विवाह",
    jumpForecast: "९-वर्षे",
    jumpWeekdays: "वार",
    jumpRemedies: "उपाय",
    jumpFaq: "प्रश्न",
    inlineCtaLabel: "तुमचा मूलांक व भाग्यांक मोफत तपासा",
    inlineCtaSub: "जन्मतारीख टाकून तुमचे अचूक अंक आणि लो शू ग्रिड पहा.",
    fromMulank: (w, n) => `${w} ${n} मधून`,
    fromBhagyank: (w, n) => `${w} ${n} मधून`,
    scoreLow: "उच्च प्रगतीचा विरोधाभास",
    scoreMid: "संतुलित संयोग",
    scoreHigh: "नैसर्गिक सुसंगती",
  },
  ta: {
    jumpSnapshot: "சுருக்கம்",
    jumpStrengths: "பலங்கள்",
    jumpCareer: "தொழில்",
    jumpLove: "காதல்",
    jumpForecast: "9-ஆண்டு",
    jumpWeekdays: "நாட்கள்",
    jumpRemedies: "பரிகாரம்",
    jumpFaq: "கேள்விகள்",
    inlineCtaLabel: "உங்கள் மூல, விதி எண்களை இலவசமாகப் பாருங்கள்",
    inlineCtaSub: "பிறந்த தேதியை உள்ளிட்டு சரியான எண்களை உறுதி செய்யுங்கள்.",
    fromMulank: (w, n) => `${w} ${n} வழி`,
    fromBhagyank: (w, n) => `${w} ${n} வழி`,
    scoreLow: "உயர் வளர்ச்சி மாறுபாடு",
    scoreMid: "சமநிலை இணைப்பு",
    scoreHigh: "இயற்கை ஒத்திசைவு",
  },
  gu: {
    jumpSnapshot: "સારાંશ",
    jumpStrengths: "શક્તિઓ",
    jumpCareer: "કારકિર્દી",
    jumpLove: "પ્રેમ-લગ્ન",
    jumpForecast: "9-વર્ષ",
    jumpWeekdays: "વાર",
    jumpRemedies: "ઉપાય",
    jumpFaq: "પ્રશ્નો",
    inlineCtaLabel: "તમારો મૂળાંક અને ભાગ્યાંક ફ્રીમાં જાણો",
    inlineCtaSub: "જન્મતારીખ નાખી સચોટ અંકો અને લો શૂ ગ્રિડ જુઓ.",
    fromMulank: (w, n) => `${w} ${n} થી`,
    fromBhagyank: (w, n) => `${w} ${n} થી`,
    scoreLow: "ઉચ્ચ વિકાસ વિરોધાભાસ",
    scoreMid: "સંતુલિત સંયોગ",
    scoreHigh: "કુદરતી સુમેળ",
  },
  kn: {
    jumpSnapshot: "ಸಾರಾಂಶ",
    jumpStrengths: "ಶಕ್ತಿಗಳು",
    jumpCareer: "ವೃತ್ತಿ",
    jumpLove: "ಪ್ರೀತಿ",
    jumpForecast: "9-ವರ್ಷ",
    jumpWeekdays: "ವಾರಗಳು",
    jumpRemedies: "ಪರಿಹಾರ",
    jumpFaq: "ಪ್ರಶ್ನೆಗಳು",
    inlineCtaLabel: "ನಿಮ್ಮ ಮೂಲಾಂಕ & ಭಾಗ್ಯಾಂಕ ಉಚಿತವಾಗಿ ನೋಡಿ",
    inlineCtaSub: "ಹುಟ್ಟಿದ ದಿನಾಂಕ ನಮೂದಿಸಿ ನಿಖರ ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    fromMulank: (w, n) => `${w} ${n} ಇಂದ`,
    fromBhagyank: (w, n) => `${w} ${n} ಇಂದ`,
    scoreLow: "ಹೆಚ್ಚಿನ ಬೆಳವಣಿಗೆಯ ವ್ಯತ್ಯಾಸ",
    scoreMid: "ಸಮತೋಲಿತ ಸಂಯೋಗ",
    scoreHigh: "ಸಹಜ ಹೊಂದಾಣಿಕೆ",
  },
  ml: {
    jumpSnapshot: "സംഗ്രഹം",
    jumpStrengths: "ശക്തികൾ",
    jumpCareer: "കരിയർ",
    jumpLove: "പ്രണയം",
    jumpForecast: "9-വർഷം",
    jumpWeekdays: "ദിനങ്ങൾ",
    jumpRemedies: "പരിഹാരം",
    jumpFaq: "ചോദ്യങ്ങൾ",
    inlineCtaLabel: "നിങ്ങളുടെ മൂലാംഗവും ഭാഗ്യാങ്കവും സൗജന്യമായി കാണുക",
    inlineCtaSub: "ജനനത്തീയതി നൽകി കൃത്യമായ സംഖ്യകൾ പരിശോധിക്കുക.",
    fromMulank: (w, n) => `${w} ${n} വഴി`,
    fromBhagyank: (w, n) => `${w} ${n} വഴി`,
    scoreLow: "ഉയർന്ന വളർച്ചാ വ്യത്യാസം",
    scoreMid: "സന്തുലിത സംയോഗം",
    scoreHigh: "സ്വാഭാവിക യോജിപ്പ്",
  },
  pa: {
    jumpSnapshot: "ਸਾਰ",
    jumpStrengths: "ਤਾਕਤਾਂ",
    jumpCareer: "ਕਰੀਅਰ",
    jumpLove: "ਪਿਆਰ-ਵਿਆਹ",
    jumpForecast: "9-ਸਾਲ",
    jumpWeekdays: "ਦਿਨ",
    jumpRemedies: "ਉਪਾਅ",
    jumpFaq: "ਸਵਾਲ",
    inlineCtaLabel: "ਆਪਣਾ ਮੂਲਾਂਕ ਤੇ ਭਾਗਾਂਕ ਮੁਫ਼ਤ ਜਾਣੋ",
    inlineCtaSub: "ਜਨਮ ਮਿਤੀ ਪਾ ਕੇ ਆਪਣੇ ਸਹੀ ਅੰਕ ਤੇ ਲੋ ਸ਼ੂ ਗਰਿਡ ਦੇਖੋ।",
    fromMulank: (w, n) => `${w} ${n} ਤੋਂ`,
    fromBhagyank: (w, n) => `${w} ${n} ਤੋਂ`,
    scoreLow: "ਉੱਚ ਵਿਕਾਸ ਅੰਤਰ",
    scoreMid: "ਸੰਤੁਲਿਤ ਮੇਲ",
    scoreHigh: "ਕੁਦਰਤੀ ਤਾਲਮੇਲ",
  },
  or: {
    jumpSnapshot: "ସାରାଂଶ",
    jumpStrengths: "ଶକ୍ତି",
    jumpCareer: "କ୍ୟାରିଅର",
    jumpLove: "ପ୍ରେମ",
    jumpForecast: "୯-ବର୍ଷ",
    jumpWeekdays: "ବାର",
    jumpRemedies: "ଉପାୟ",
    jumpFaq: "ପ୍ରଶ୍ନ",
    inlineCtaLabel: "ଆପଣଙ୍କ ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ମାଗଣାରେ ଦେଖନ୍ତୁ",
    inlineCtaSub: "ଜନ୍ମତାରିଖ ଦେଇ ସଠିକ୍ ଅଙ୍କ ଓ ଲୋ ଶୁ ଗ୍ରିଡ୍ ଯାଞ୍ଚ କରନ୍ତୁ।",
    fromMulank: (w, n) => `${w} ${n} ରୁ`,
    fromBhagyank: (w, n) => `${w} ${n} ରୁ`,
    scoreLow: "ଉଚ୍ଚ ବିକାଶ ପାର୍ଥକ୍ୟ",
    scoreMid: "ସନ୍ତୁଳିତ ସଂଯୋଗ",
    scoreHigh: "ସ୍ୱାଭାବିକ ସମନ୍ୱୟ",
  },
  as: {
    jumpSnapshot: "সাৰাংশ",
    jumpStrengths: "শক্তি",
    jumpCareer: "কেৰিয়াৰ",
    jumpLove: "প্ৰেম",
    jumpForecast: "৯-বছৰ",
    jumpWeekdays: "বাৰ",
    jumpRemedies: "প্ৰতিকাৰ",
    jumpFaq: "প্ৰশ্ন",
    inlineCtaLabel: "আপোনাৰ মূলাংক আৰু ভাগ্যাংক বিনামূলীয়াকৈ চাওক",
    inlineCtaSub: "জন্মতাৰিখ দি সঠিক সংখ্যা আৰু লো শু গ্ৰিড পৰীক্ষা কৰক।",
    fromMulank: (w, n) => `${w} ${n} ৰ পৰা`,
    fromBhagyank: (w, n) => `${w} ${n} ৰ পৰা`,
    scoreLow: "উচ্চ বিকাশৰ পাৰ্থক্য",
    scoreMid: "সন্তুলিত সংযোগ",
    scoreHigh: "স্বাভাৱিক সমন্বয়",
  },
};

export function getPairRedesignUi(lang: LocaleCode): PairRedesignUi {
  return REDESIGN_UI[lang] ?? REDESIGN_UI.en;
}

const COLOUR_HEX: Record<string, string> = {
  "Sun gold": "#D4AF37",
  Amber: "#F59E0B",
  "Pearl white": "#F1F5F9",
  Silver: "#CBD5E1",
  "Saffron yellow": "#FACC15",
  "Warm cream": "#FEF3C7",
  "Electric blue": "#38BDF8",
  "Slate grey": "#64748B",
  "Emerald green": "#10B981",
  Ivory: "#FFFFF0",
  "Rose ivory": "#FCE7F3",
  "Pastel blue": "#93C5FD",
  "Soft gold": "#EAB308",
  "Misty green": "#6EE7B7",
  "Midnight navy": "#1E3A8A",
  Charcoal: "#334155",
  Crimson: "#DC2626",
  "Coral saffron": "#FB7185",
};

export function getColourSwatchHex(englishColourName: string): string {
  return COLOUR_HEX[englishColourName] ?? "#D4AF37";
}
