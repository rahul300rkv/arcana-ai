import type { LocaleCode } from "./types";
import { TAROT_BRIDGE_REGIONAL_A } from "./mulank-bhagyank-tarot-regional-a";
import { TAROT_BRIDGE_REGIONAL_B } from "./mulank-bhagyank-tarot-regional-b";

export interface TarotSpreadPositionDef {
  position: number;
  title: string;
  prompt: string;
}

export interface TarotBridgeUi {
  eyebrow: string;
  title: string;
  intro: string;
  calcTitle: string;
  calcSub: string;
  dayLabel: string;
  monthLabel: string;
  yearLabel: string;
  targetYearLabel: string;
  useExampleBtn: string;
  mulankCardLabel: string;
  bhagyankCardLabel: string;
  birthCardLabel: string;
  personalYearLabel: string;
  secondaryLabel: string;
  unreducedTotalLabel: string;
  readingSequenceTitle: string;
  step1Label: string;
  step2Label: string;
  step3Label: string;
  step4Label: string;
  step5Label: string;
  spreadsTitle: string;
  spreadsSub: string;
  tabAlignment: string;
  tabDecision: string;
  deckMajorOnly: string;
  deckFull78: string;
  drawSpreadBtn: string;
  redrawBtn: string;
  uprightBadge: string;
  reversedBadge: string;
  readCardLink: string;
  alignmentPositions: TarotSpreadPositionDef[];
  decisionPositions: TarotSpreadPositionDef[];
  tableTitle: string;
  tableSub: string;
  colNumber: string;
  colPlanet: string;
  colPrimary: string;
  colSecondary: string;
  howInteractTitle: string;
  vehicleLabel: string;
  vehicleText: string;
  roadLabel: string;
  roadText: string;
  workedTitle: string;
  workedSubtitle: string;
  workedSketch: string;
  patternsTitle: string;
  patternsSub: string;
  remediesTitle: string;
  remediesItems: { title: string; body: string }[];
  explorePairCta: string;
}

const EN_UI: TarotBridgeUi = {
  eyebrow: "Vedic Numerology × Major Arcana",
  title: "Mulank + Bhagyank + Tarot: Complete Integration Guide",
  intro:
    "Mulank shows how you instinctively show up (the vehicle), Bhagyank reveals the recurring themes life keeps presenting (the road), and the linked Major Arcana cards give visual archetypes, timing, and practical guidance.",
  calcTitle: "Interactive Mulank, Bhagyank & 0–21 Birth Card Synthesizer",
  calcSub:
    "Enter any birth date to see your Mulank card, Bhagyank card, unreduced 0–21 Birth Card, Personal Year Tarot Bridge, and live 5-step reading sequence.",
  dayLabel: "Birth Day",
  monthLabel: "Birth Month",
  yearLabel: "Birth Year",
  targetYearLabel: "Target Year",
  useExampleBtn: "Load 29 Mar 1988 Example",
  mulankCardLabel: "Mulank (Instinctive Style)",
  bhagyankCardLabel: "Bhagyank (Life Path)",
  birthCardLabel: "0–21 Birth Card (Unreduced Total)",
  personalYearLabel: "Personal Year Tarot Bridge",
  secondaryLabel: "Secondary / Nuance:",
  unreducedTotalLabel: "Digit sum",
  readingSequenceTitle: "Live 5-Step Integrated Reading Sequence",
  step1Label: "1. Instinctive Style (Mulank)",
  step2Label: "2. Life Themes (Bhagyank)",
  step3Label: "3. Planetary Relationship",
  step4Label: "4. Tarot Archetype Interaction",
  step5Label: "5. Practical Question Lens",
  spreadsTitle: "Original Combined Numerology + Tarot Spreads",
  spreadsSub:
    "Pair your Mulank and Bhagyank numbers above with either original spread to draw real cards filtered through your birth archetypes.",
  tabAlignment: "5-Card Mulank–Bhagyank Alignment",
  tabDecision: "4-Card Decision Filter",
  deckMajorOnly: "Major Arcana (0–21)",
  deckFull78: "Full 78-Card Deck",
  drawSpreadBtn: "Draw Combined Spread",
  redrawBtn: "Draw Fresh Spread",
  uprightBadge: "Upright",
  reversedBadge: "Reversed",
  readCardLink: "Read full card guide →",
  alignmentPositions: [
    { position: 1, title: "Current Expression of Mulank", prompt: "How your instinctive root energy is showing up right now." },
    { position: 2, title: "Current Expression of Bhagyank", prompt: "What your broader destiny path is asking of you." },
    { position: 3, title: "Where Both Are in Harmony", prompt: "Natural bridge between personality and life purpose." },
    { position: 4, title: "Friction or Growth Edge", prompt: "Where planetary tension invites conscious balance." },
    { position: 5, title: "Practical Next Step", prompt: "Concrete advice aligning both numbers today." },
  ],
  decisionPositions: [
    { position: 1, title: "What My Mulank (Instinct) Wants", prompt: "Immediate personal preference or reflex around this choice." },
    { position: 2, title: "What My Bhagyank (Path) Supports", prompt: "The option that fits your long-term trajectory." },
    { position: 3, title: "Hidden Factor / Outside Influence", prompt: "Unseen context or timing affecting the decision." },
    { position: 4, title: "Outcome in Dual Alignment", prompt: "Likely result when instinct and destiny cooperate." },
  ],
  tableTitle: "1–9 Navagraha & Major Arcana Mapping (Primary + Secondary)",
  tableSub:
    "Use the primary Major Arcana as your core archetype, and bring in secondary cards when your unreduced birth total lands on 10–22 or when extra nuance is needed.",
  colNumber: "Number",
  colPlanet: "Navagraha Planet",
  colPrimary: "Primary Major Arcana",
  colSecondary: "Secondary / Related Cards",
  howInteractTitle: "How Mulank & Bhagyank Work Together",
  vehicleLabel: "Mulank = The Vehicle",
  vehicleText:
    "Calculated from your day of birth only (1–31 → 1–9). Rules first impressions, daily habits, emotional reflexes, and shines strongest in the first half of life.",
  roadLabel: "Bhagyank = The Road & Destination",
  roadText:
    "Calculated from your full DD/MM/YYYY birth date. Shapes long-term opportunities, recurring lessons, and mature purpose—while friendly or contrasting planets show how smoothly the ride feels.",
  workedTitle: "Worked Example: 29 March 1988",
  workedSubtitle: "Mulank 2 (Moon · High Priestess) + Bhagyank 4 (Rahu · The Emperor)",
  workedSketch:
    "Day 29 → 2 + 9 = 11 → 2 gives Mulank 2 (Chandra / High Priestess): observant, intuitive, emotionally attuned. Full date 2+9+0+3+1+9+8+8 = 40 → 4 gives Bhagyank 4 (Rahu / The Emperor): calls for clear structures, authority, and handling sudden or unconventional responsibilities. Growth comes when High Priestess inner knowing guides Emperor boundaries—neither hiding from leadership nor turning rigid.",
  patternsTitle: "Selected Mulank + Bhagyank + Tarot Patterns",
  patternsSub: "Explore how classic planetary pairs bridge into Major Arcana archetypes:",
  remediesTitle: "Daily Practice & Tarot Balancing Remedies",
  remediesItems: [
    {
      title: "Morning Single-Card Resonance",
      body: "Draw one card each morning and note whether it echoes your Mulank style (how you are reacting) or your Bhagyank pull (what life is teaching). Write one sentence linking it to today.",
    },
    {
      title: "Strengthening Contrasting Planets",
      body: "When your Mulank and Bhagyank rulers are inimical or neutral, meditate on the Major Arcana card of the quieter number or journal in that archetype's voice before key decisions.",
    },
    {
      title: "Pairing Vedic Timing with Imagery",
      body: "Combine your ruling planet's favorable weekday, colour, and quiet mantra reflection with its corresponding Major Arcana visual anchor for grounded weekly alignment.",
    },
  ],
  explorePairCta: "View full compatibility analysis",
};

const HI_UI: TarotBridgeUi = {
  eyebrow: "वैदिक अंक ज्योतिष × मेजर आर्काना",
  title: "मूलांक + भाग्यांक + टैरो: संपूर्ण एकीकरण गाइड",
  intro:
    "मूलांक दिखाता है कि आप स्वाभाविक रूप से कैसे व्यवहार करते हैं (वाहन), भाग्यांक जीवन के बड़े पाठ और दिशा दिखाता है (सड़क और मंजिल), और उनसे जुड़े मेजर आर्काना कार्ड स्पष्ट प्रतीक, समय और व्यावहारिक सलाह देते हैं।",
  calcTitle: "इंटरैक्टिव मूलांक, भाग्यांक और 0–21 बर्थ कार्ड सिंथेसाइज़र",
  calcSub:
    "अपनी जन्मतिथि दर्ज करें और तुरंत अपना मूलांक कार्ड, भाग्यांक कार्ड, बिना घटाया 0–21 बर्थ कार्ड, पर्सनल ईयर टैरो ब्रिज और 5-चरणीय रीडिंग क्रम देखें।",
  dayLabel: "जन्म दिन",
  monthLabel: "जन्म माह",
  yearLabel: "जन्म वर्ष",
  targetYearLabel: "लक्ष्य वर्ष",
  useExampleBtn: "29 मार्च 1988 उदाहरण लोड करें",
  mulankCardLabel: "मूलांक (सहज स्वभाव)",
  bhagyankCardLabel: "भाग्यांक (जीवन पथ)",
  birthCardLabel: "0–21 बर्थ कार्ड (अंकीय योग विधि)",
  personalYearLabel: "पर्सनल ईयर टैरो ब्रिज",
  secondaryLabel: "सहायक / सूक्ष्म कार्ड:",
  unreducedTotalLabel: "अंक योग",
  readingSequenceTitle: "आपका लाइव 5-चरणीय एकीकृत रीडिंग क्रम",
  step1Label: "1. सहज शैली (मूलांक)",
  step2Label: "2. जीवन के मुख्य विषय (भाग्यांक)",
  step3Label: "3. ग्रह संबंध (नवग्रह मित्रता)",
  step4Label: "4. टैरो आर्कटाइप संवाद",
  step5Label: "5. व्यावहारिक मार्गदर्शन",
  spreadsTitle: "मूलांक-भाग्यांक के साथ विशेष टैरो स्प्रेड्स",
  spreadsSub:
    "ऊपर चुने गए मूलांक और भाग्यांक के साथ दोनों में से कोई एक विशेष स्प्रेड चुनकर तुरंत कार्ड निकालें।",
  tabAlignment: "5-कार्ड मूलांक-भाग्यांक संरेखण",
  tabDecision: "4-कार्ड निर्णय फ़िल्टर स्प्रेड",
  deckMajorOnly: "केवल मेजर आर्काना (0–21)",
  deckFull78: "पूर्ण 78-कार्ड डेक",
  drawSpreadBtn: "स्प्रेड कार्ड निकालें",
  redrawBtn: "नए कार्ड निकालें",
  uprightBadge: "सीधा (Upright)",
  reversedBadge: "उल्टा (Reversed)",
  readCardLink: "कार्ड का पूरा अर्थ पढ़ें →",
  alignmentPositions: [
    { position: 1, title: "मूलांक की वर्तमान अभिव्यक्ति", prompt: "आपकी सहज मूल ऊर्जा आज कैसे सामने आ रही है।" },
    { position: 2, title: "भाग्यांक की वर्तमान पुकार", prompt: "जीवन का बड़ा पथ आपसे अभी क्या मांग रहा है।" },
    { position: 3, title: "दोनों के बीच सामंजस्य", prompt: "व्यक्तित्व और भाग्य के बीच प्राकृतिक तालमेल।" },
    { position: 4, title: "घर्षण या विकास का बिंदु", prompt: "जहां ग्रहों का अंतर संतुलन और सीख मांगता है।" },
    { position: 5, title: "अगला व्यावहारिक कदम", prompt: "दोनों अंकों को जोड़ने वाली सीधी सलाह।" },
  ],
  decisionPositions: [
    { position: 1, title: "मेरा मूलांक (अंतर्मन) क्या चाहता है", prompt: "इस निर्णय पर आपकी पहली स्वाभाविक प्रतिक्रिया।" },
    { position: 2, title: "मेरा भाग्यांक (जीवन पथ) क्या चुनता है", prompt: "दीर्घकालिक दिशा और अवसरों के अनुकूल विकल्प।" },
    { position: 3, title: "छिपा हुआ कारक / बाहरी प्रभाव", prompt: "परिस्थिति का अनदेखा पहलू या समय का प्रभाव।" },
    { position: 4, title: "संतुलित निर्णय का परिणाम", prompt: "दोनों अंकों के तालमेल से मिलने वाला संभावित फल।" },
  ],
  tableTitle: "1–9 नवग्रह व मेजर आर्काना तालिका (मुख्य + सहायक कार्ड)",
  tableSub:
    "मुख्य कार्ड को आधार मानें; जब पूरी जन्मतिथि का योग 10–22 पर आए या गहरी सूक्ष्मता चाहिए हो तो सहायक कार्ड जोड़ें।",
  colNumber: "अंक",
  colPlanet: "नवग्रह स्वामी",
  colPrimary: "मुख्य मेजर आर्काना",
  colSecondary: "सहायक / संबंधित कार्ड",
  howInteractTitle: "मूलांक और भाग्यांक साथ कैसे काम करते हैं",
  vehicleLabel: "मूलांक = वाहन",
  vehicleText:
    "केवल जन्म दिन (1–31 → 1–9) से निकलता है। यह आपकी पहली प्रतिक्रिया, आदतें और आत्म-छवि दिखाता है तथा जीवन के पूर्वार्ध में सबसे अधिक सक्रिय रहता है।",
  roadLabel: "भाग्यांक = मार्ग और गंतव्य",
  roadText:
    "पूरी जन्मतिथि से निकलता है। यह बड़े अवसरों और दीर्घकालिक जीवन पाठ को दर्शाता है—मित्र या विपरीत ग्रह बताते हैं कि यात्रा कितनी सहज या शिक्षाप्रद होगी।",
  workedTitle: "संपूर्ण उदाहरण: 29 मार्च 1988",
  workedSubtitle: "मूलांक 2 (चंद्र · The High Priestess) + भाग्यांक 4 (राहु · The Emperor)",
  workedSketch:
    "तारीख 29 → 2 + 9 = 11 → 2 यानी मूलांक 2 (चंद्र / हाई प्रीस्टेस): गहरी अंतर्दृष्टि, संवेदनशीलता और शांत अवलोकन। पूरी तिथि 2+9+0+3+1+9+8+8 = 40 → 4 यानी भाग्यांक 4 (राहु / द एम्परर): स्पष्ट नियम, नेतृत्व और अचानक आने वाली जिम्मेदारियां। प्रगति तब होती है जब हाई प्रीस्टेस की आंतरिक समझ एम्परर की व्यवस्था को दिशा देती है।",
  patternsTitle: "प्रमुख मूलांक + भाग्यांक + टैरो संयोजन",
  patternsSub: "जानें कि प्रसिद्ध ग्रह जोड़ियां टैरो आर्कटाइप्स में कैसे बदलती हैं:",
  remediesTitle: "दैनिक अभ्यास और ग्रह-टैरो संतुलन उपाय",
  remediesItems: [
    {
      title: "प्रातःकालीन 1-कार्ड तालमेल",
      body: "सुबह एक कार्ड निकालें और देखें कि वह आपके मूलांक (आज का व्यवहार) से जुड़ा है या भाग्यांक (जीवन का पाठ) से। एक वाक्य में अपना अनुभव लिखें।",
    },
    {
      title: "कमजोर या विपरीत ग्रह को सशक्त करना",
      body: "यदि मूलांक और भाग्यांक के स्वामी शत्रु या तटस्थ हैं, तो संतुलन के लिए कम सक्रिय अंक के मेजर आर्काना कार्ड पर ध्यान व जर्नल लेखन करें।",
    },
    {
      title: "रंग, वार और कार्ड का एकीकरण",
      body: "संबंधित ग्रह के शुभ दिन, अनुकूल रंग और शांत मंत्र के साथ उसके मेजर आर्काना प्रतीक को जोड़कर साप्ताहिक अभ्यास करें।",
    },
  ],
  explorePairCta: "पूरा संगति विश्लेषण देखें",
};

const HINGLISH_UI: TarotBridgeUi = {
  eyebrow: "Vedic Numerology × Major Arcana",
  title: "Mulank + Bhagyank + Tarot: Complete Integration Guide",
  intro:
    "Mulank aapka instinct aur personality (vehicle) batata hai, Bhagyank life ke bade themes aur path (road & destination) dikhata hai, aur linked Major Arcana cards aapko clear visual advice aur timing dete hain.",
  calcTitle: "Interactive Mulank, Bhagyank & 0–21 Birth Card Synthesizer",
  calcSub:
    "Apni date of birth daalkar apna Mulank card, Bhagyank card, unreduced 0–21 Birth Card, Personal Year Tarot Bridge aur live 5-step reading sequence dekhein.",
  dayLabel: "Birth Day",
  monthLabel: "Birth Month",
  yearLabel: "Birth Year",
  targetYearLabel: "Target Year",
  useExampleBtn: "29 Mar 1988 Example Load Karein",
  mulankCardLabel: "Mulank (Instinctive Style)",
  bhagyankCardLabel: "Bhagyank (Life Path)",
  birthCardLabel: "0–21 Birth Card (Unreduced DOB)",
  personalYearLabel: "Personal Year Tarot Bridge",
  secondaryLabel: "Secondary Cards:",
  unreducedTotalLabel: "Digit sum",
  readingSequenceTitle: "Live 5-Step Integrated Reading Sequence",
  step1Label: "1. Instinctive Style (Mulank)",
  step2Label: "2. Life Themes (Bhagyank)",
  step3Label: "3. Planetary Relationship",
  step4Label: "4. Tarot Archetype Interaction",
  step5Label: "5. Practical Guidance",
  spreadsTitle: "Original Combined Numerology + Tarot Spreads",
  spreadsSub:
    "Apne Mulank aur Bhagyank ke saath dono mein se koi ek spread choose karke real Tarot cards draw karein.",
  tabAlignment: "5-Card Mulank–Bhagyank Alignment",
  tabDecision: "4-Card Decision Filter",
  deckMajorOnly: "Sirf Major Arcana (0–21)",
  deckFull78: "Full 78-Card Deck",
  drawSpreadBtn: "Combined Spread Draw Karein",
  redrawBtn: "Naye Cards Draw Karein",
  uprightBadge: "Upright",
  reversedBadge: "Reversed",
  readCardLink: "Full card meaning padhein →",
  alignmentPositions: [
    { position: 1, title: "Mulank ka Current Expression", prompt: "Aapki natural root energy abhi kaise dikh rahi hai." },
    { position: 2, title: "Bhagyank ki Current Demand", prompt: "Life path abhi aapse kya maang raha hai." },
    { position: 3, title: "Dono Mein Harmony", prompt: "Personality aur destiny ka sabse strong bridge." },
    { position: 4, title: "Friction ya Growth Edge", prompt: "Jahan planets ke fark se seekhne ki zaroorat hai." },
    { position: 5, title: "Practical Next Step", prompt: "Dono numbers ko align karne ki sidhi salah." },
  ],
  decisionPositions: [
    { position: 1, title: "Mulank (Instinct) Kya Chahta Hai", prompt: "Is choice par aapki pehli natural feeling." },
    { position: 2, title: "Bhagyank (Path) Kise Support Karta Hai", prompt: "Long-term growth ke saath fit hone wala option." },
    { position: 3, title: "Hidden Factor / Outside Influence", prompt: "Situation ka chhupa hua pehlu ya timing." },
    { position: 4, title: "Dono Ke Alignment Ka Outcome", prompt: "Jab instinct aur destiny saath chalein toh result." },
  ],
  tableTitle: "1–9 Navagraha & Major Arcana Mapping (Primary + Secondary)",
  tableSub:
    "Primary card ko main archetype maanein, aur jab full birth sum 10–22 par aaye ya deeper nuance chahiye ho toh secondary cards dekhein.",
  colNumber: "Number",
  colPlanet: "Navagraha Planet",
  colPrimary: "Primary Major Arcana",
  colSecondary: "Secondary / Related Cards",
  howInteractTitle: "Mulank aur Bhagyank Saath Kaise Kaam Karte Hain",
  vehicleLabel: "Mulank = Vehicle",
  vehicleText:
    "Sirf birth day (1–31 → 1–9) se banta hai. Ye aapki daily habits, first reaction aur personality dikhata hai aur life ke first half mein strongest rehta hai.",
  roadLabel: "Bhagyank = Road aur Destination",
  roadText:
    "Poori birth date se banta hai. Ye life ke bade lessons, opportunities aur mature purpose batata hai—dost ya contrasting planets safar ki smoothness dikhate hain.",
  workedTitle: "Worked Example: 29 March 1988",
  workedSubtitle: "Mulank 2 (Moon · High Priestess) + Bhagyank 4 (Rahu · The Emperor)",
  workedSketch:
    "Day 29 → 2+9=11 → 2 yani Mulank 2 (Chandra / High Priestess): intuitive, calm aur observant. Full date 2+9+0+3+1+9+8+8 = 40 → 4 yani Bhagyank 4 (Rahu / The Emperor): clear discipline, structure aur sudden responsibilities. Growth tab aati hai jab High Priestess ki inner intuition Emperor ke outer structure ko guide kare.",
  patternsTitle: "Selected Mulank + Bhagyank + Tarot Patterns",
  patternsSub: "Dekhein key planetary combinations Tarot archetypes ke saath kaise judte hain:",
  remediesTitle: "Daily Practice aur Tarot Remedies",
  remediesItems: [
    {
      title: "Morning 1-Card Resonance",
      body: "Subah ek card draw karein aur dekhein wo Mulank (aapka style) se judta hai ya Bhagyank (life ka lesson) se.",
    },
    {
      title: "Weak ya Contrasting Planet Balance",
      body: "Agar Mulank aur Bhagyank planets opposing hain, toh weaker number ke Major Arcana par meditate karein ya journal likhein.",
    },
    {
      title: "Vedic Colour, Day aur Card Anchor",
      body: "Apne ruling planet ke lucky day, colour aur mantra ke saath uska Major Arcana archetype jodein.",
    },
  ],
  explorePairCta: "Poora compatibility analysis dekhein",
};

const REGIONAL_HEADINGS: Record<
  Exclude<LocaleCode, "en" | "hi" | "hinglish">,
  Pick<
    TarotBridgeUi,
    | "title"
    | "calcTitle"
    | "dayLabel"
    | "monthLabel"
    | "yearLabel"
    | "targetYearLabel"
    | "birthCardLabel"
    | "personalYearLabel"
    | "spreadsTitle"
    | "tabAlignment"
    | "tabDecision"
    | "drawSpreadBtn"
    | "tableTitle"
    | "workedTitle"
    | "patternsTitle"
    | "remediesTitle"
    | "explorePairCta"
  >
> = {
  bn: {
    title: "মূলাঙ্ক + ভাগ্যাঙ্ক + ট্যারো: সম্পূর্ণ সমন্বয় গাইড",
    calcTitle: "ইন্টারেক্টিভ মূলাঙ্ক, ভাগ্যাঙ্ক ও ০–২১ বার্থ কার্ড",
    dayLabel: "জন্মদিন",
    monthLabel: "জন্মমাস",
    yearLabel: "জন্মসাল",
    targetYearLabel: "লক্ষ্য বছর",
    birthCardLabel: "০–২১ বার্থ কার্ড",
    personalYearLabel: "পার্সোনাল ইয়ার ট্যারো",
    spreadsTitle: "মূলাঙ্ক-ভাগ্যাঙ্ক ও ট্যারো কম্বাইন্ড স্প্রেড",
    tabAlignment: "৫-কার্ড সমন্বয় স্প্রেড",
    tabDecision: "৪-কার্ড সিদ্ধান্ত ফিল্টার",
    drawSpreadBtn: "কার্ড তুলুন",
    tableTitle: "১–৯ নবগ্রহ ও মেজর আর্কানা তালিকা",
    workedTitle: "বাস্তব উদাহরণ: ২৯ মার্চ ১৯৮৮",
    patternsTitle: "প্রধান মূলাঙ্ক + ভাগ্যাঙ্ক + ট্যারো যোগ",
    remediesTitle: "দৈনিক চর্চা ও গ্রহ-ট্যারো প্রতিকার",
    explorePairCta: "সম্পূর্ণ সামঞ্জস্য দেখুন",
  },
  te: {
    title: "మూలాంకం + భాగ్యాంకం + టారో: పూర్తి సమన్వయ గైడ్",
    calcTitle: "ఇంటరాక్టివ్ మూలాంకం, భాగ్యాంకం & 0–21 బర్త్ కార్డ్",
    dayLabel: "పుట్టిన రోజు",
    monthLabel: "పుట్టిన నెల",
    yearLabel: "పుట్టిన సంవత్సరం",
    targetYearLabel: "లక్ష్య సంవత్సరం",
    birthCardLabel: "0–21 బర్త్ కార్డ్",
    personalYearLabel: "పర్సనల్ ఇయర్ టారో",
    spreadsTitle: "మూలాంకం–భాగ్యాంకం కంబైన్డ్ టారో స్ప్రెడ్స్",
    tabAlignment: "5-కార్డుల సమన్వయ స్ప్రెడ్",
    tabDecision: "4-కార్డుల నిర్ణయ స్ప్రెడ్",
    drawSpreadBtn: "కార్డులు తీయండి",
    tableTitle: "1–9 నవగ్రహ & మేజర్ ఆర్కానా పట్టిక",
    workedTitle: "ఉదాహరణ: 29 మార్చి 1988",
    patternsTitle: "ప్రముఖ మూలాంకం + భాగ్యాంకం + టారో జతలు",
    remediesTitle: "రోజువారీ సాధన & గ్రహ-టారో పరిహారాలు",
    explorePairCta: "పూర్తి అనుకూలత చూడండి",
  },
  mr: {
    title: "मूलांक + भाग्यांक + टॅरो: संपूर्ण समन्वय मार्गदर्शक",
    calcTitle: "इंटरॲक्टिव्ह मूलांक, भाग्यांक आणि ०–२१ बर्थ कार्ड",
    dayLabel: "जन्म दिवस",
    monthLabel: "जन्म महिना",
    yearLabel: "जन्म वर्ष",
    targetYearLabel: "लक्ष्य वर्ष",
    birthCardLabel: "०–२१ बर्थ कार्ड",
    personalYearLabel: "पर्सनल इयर टॅरो",
    spreadsTitle: "मूलांक-भाग्यांक संयुक्त टॅरो स्प्रेड्स",
    tabAlignment: "५-कार्ड समन्वय स्प्रेड",
    tabDecision: "४-कार्ड निर्णय फिल्टर",
    drawSpreadBtn: "कार्ड काढा",
    tableTitle: "१–९ नवग्रह व मेजर आर्काना तक्ता",
    workedTitle: "संपूर्ण उदाहरण: २९ मार्च १९८८",
    patternsTitle: "निवडक मूलांक + भाग्यांक + टॅरो योग",
    remediesTitle: "दैनिक सराव आणि ग्रह-टॅरो उपाय",
    explorePairCta: "संपूर्ण सुसंगतता पहा",
  },
  ta: {
    title: "மூல எண் + விதி எண் + டாரோட்: முழு வழிகாட்டி",
    calcTitle: "மூல எண், விதி எண் & 0–21 பிறப்பு அட்டை",
    dayLabel: "பிறந்த நாள்",
    monthLabel: "பிறந்த மாதம்",
    yearLabel: "பிறந்த ஆண்டு",
    targetYearLabel: "இலக்கு ஆண்டு",
    birthCardLabel: "0–21 பிறப்பு அட்டை",
    personalYearLabel: "தனிப்பட்ட ஆண்டு டாரோட்",
    spreadsTitle: "ஒருங்கிணைந்த டாரோட் விரிப்புகள்",
    tabAlignment: "5-அட்டை இணைவு விரிப்பு",
    tabDecision: "4-அட்டை முடிவு விரிப்பு",
    drawSpreadBtn: "அட்டைகளை எடுக்கவும்",
    tableTitle: "1–9 நவக்கிரகம் & மேஜர் ஆர்கானா அட்டவணை",
    workedTitle: "உதாரணம்: 29 மார்ச் 1988",
    patternsTitle: "முக்கிய மூல எண் + விதி எண் + டாரோட் இணைப்புகள்",
    remediesTitle: "தினசரி பயிற்சி & கிரக-டாரோட் பரிகாரங்கள்",
    explorePairCta: "முழு பொருத்தத்தைக் காண்க",
  },
  gu: {
    title: "મૂળાંક + ભાગ્યાંક + ટેરો: સંપૂર્ણ માર્ગદર્શિકા",
    calcTitle: "મૂળાંક, ભાગ્યાંક અને ૦–૨૧ બર્થ કાર્ડ કેલ્ક્યુલેટર",
    dayLabel: "જન્મ દિવસ",
    monthLabel: "જન્મ મહિનો",
    yearLabel: "જન્મ વર્ષ",
    targetYearLabel: "લક્ષ્ય વર્ષ",
    birthCardLabel: "૦–૨૧ બર્થ કાર્ડ",
    personalYearLabel: "પર્સનલ યર ટેરો",
    spreadsTitle: "સંયુક્ત ન્યુમેરોલોજી + ટેરો સ્પ્રેડ્સ",
    tabAlignment: "૫-કાર્ડ સંવાદિતા સ્પ્રેડ",
    tabDecision: "૪-કાર્ડ નિર્ણય ફિલ્ટર",
    drawSpreadBtn: "કાર્ડ ખેંચો",
    tableTitle: "૧–૯ નવગ્રહ અને મેજર આર્કાના કોષ્ટક",
    workedTitle: "ઉદાહરણ: ૨૯ માર્ચ ૧૯૮૮",
    patternsTitle: "પસંદગીના મૂળાંક + ભાગ્યાંક + ટેરો યોગ",
    remediesTitle: "દૈનિક અભ્યાસ અને ગ્રહ-ટેરો ઉપાય",
    explorePairCta: "સંપૂર્ણ સુસંગતતા જુઓ",
  },
  kn: {
    title: "ಮೂಲಾಂಕ + ಭಾಗ್ಯಾಂಕ + ಟ್ಯಾರೋ: ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ",
    calcTitle: "ಮೂಲಾಂಕ, ಭಾಗ್ಯಾಂಕ ಮತ್ತು 0–21 ಬರ್ತ್ ಕಾರ್ಡ್",
    dayLabel: "ಜನ್ಮ ದಿನ",
    monthLabel: "ಜನ್ಮ ತಿಂಗಳು",
    yearLabel: "ಜನ್ಮ ವರ್ಷ",
    targetYearLabel: "ಗುರಿ ವರ್ಷ",
    birthCardLabel: "0–21 ಬರ್ತ್ ಕಾರ್ಡ್",
    personalYearLabel: "ಪರ್ಸನಲ್ ಇಯರ್ ಟ್ಯಾರೋ",
    spreadsTitle: "ಸಂಯೋಜಿತ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ + ಟ್ಯಾರೋ ಸ್ಪ್ರೆಡ್",
    tabAlignment: "5-ಕಾರ್ಡ್ ಹೊಂದಾಣಿಕೆ ಸ್ಪ್ರೆಡ್",
    tabDecision: "4-ಕಾರ್ಡ್ ನಿರ್ಧಾರ ಸ್ಪ್ರೆಡ್",
    drawSpreadBtn: "ಕಾರ್ಡ್ ಎಳೆಯಿರಿ",
    tableTitle: "1–9 ನವಗ್ರಹ ಮತ್ತು ಮೇಜರ್ ಆರ್ಕಾನಾ ಪಟ್ಟಿ",
    workedTitle: "ಉದಾಹರಣೆ: 29 ಮಾರ್ಚ್ 1988",
    patternsTitle: "ಪ್ರಮುಖ ಮೂಲಾಂಕ + ಭಾಗ್ಯಾಂಕ + ಟ್ಯಾರೋ ಜೋಡಿಗಳು",
    remediesTitle: "ದೈನಂದಿನ ಅಭ್ಯಾಸ ಮತ್ತು ಪರಿಹಾರಗಳು",
    explorePairCta: "ಪೂರ್ಣ ಹೊಂದಾಣಿಕೆ ನೋಡಿ",
  },
  ml: {
    title: "മൂലാംഗം + ഭാഗ്യാങ്കം + ടാരോ: സമ്പൂർണ്ണ ഗൈഡ്",
    calcTitle: "മൂലാംഗം, ഭാഗ്യാങ്കം & 0–21 ബർത്ത് കാർഡ്",
    dayLabel: "ജനന ദിവസം",
    monthLabel: "ജനന മാസം",
    yearLabel: "ജനന വർഷം",
    targetYearLabel: "ലക്ഷ്യ വർഷം",
    birthCardLabel: "0–21 ബർത്ത് കാർഡ്",
    personalYearLabel: "പേഴ്സണൽ ഇയർ ടാരോ",
    spreadsTitle: "സംയുക്ത ന്യൂമറോളജി + ടാരോ സ്പ്രെഡുകൾ",
    tabAlignment: "5-കാർഡ് പൊരുത്ത സ്പ്രെഡ്",
    tabDecision: "4-കാർഡ് തീരുമാന സ്പ്രെഡ്",
    drawSpreadBtn: "കാർഡുകൾ എടുക്കുക",
    tableTitle: "1–9 നവഗ്രഹങ്ങളും മേജർ അർക്കാനയും",
    workedTitle: "ഉദാഹരണം: 29 മാർച്ച് 1988",
    patternsTitle: "പ്രധാന മൂലാംഗം + ഭാഗ്യാങ്കം + ടാരോ ജോഡികൾ",
    remediesTitle: "ദൈനംദിന പരിശീലനവും പരിഹാരങ്ങളും",
    explorePairCta: "പൂർണ്ണ പൊരുത്തം കാണുക",
  },
  pa: {
    title: "ਮੂਲਾਂਕ + ਭਾਗਾਂਕ + ਟੈਰੋ: ਪੂਰੀ ਗਾਈਡ",
    calcTitle: "ਮੂਲਾਂਕ, ਭਾਗਾਂਕ ਅਤੇ 0–21 ਬਰਥ ਕਾਰਡ",
    dayLabel: "ਜਨਮ ਦਿਨ",
    monthLabel: "ਜਨਮ ਮਹੀਨਾ",
    yearLabel: "ਜਨਮ ਸਾਲ",
    targetYearLabel: "ਟੀਚਾ ਸਾਲ",
    birthCardLabel: "0–21 ਬਰਥ ਕਾਰਡ",
    personalYearLabel: "ਪਰਸਨਲ ਈਅਰ ਟੈਰੋ",
    spreadsTitle: "ਸੰਯੁਕਤ ਅੰਕ ਵਿਗਿਆਨ + ਟੈਰੋ ਸਪਰੈੱਡ",
    tabAlignment: "5-ਕਾਰਡ ਤਾਲਮੇਲ ਸਪਰੈੱਡ",
    tabDecision: "4-ਕਾਰਡ ਫੈਸਲਾ ਫਿਲਟਰ",
    drawSpreadBtn: "ਕਾਰਡ ਕੱਢੋ",
    tableTitle: "1–9 ਨਵਗ੍ਰਹਿ ਅਤੇ ਮੇਜਰ ਆਰਕਾਨਾ ਸੂਚੀ",
    workedTitle: "ਉਦਾਹਰਨ: 29 ਮਾਰਚ 1988",
    patternsTitle: "ਪ੍ਰਮੁੱਖ ਮੂਲਾਂਕ + ਭਾਗਾਂਕ + ਟੈਰੋ ਜੋੜੀਆਂ",
    remediesTitle: "ਰੋਜ਼ਾਨਾ ਅਭਿਆਸ ਅਤੇ ਉਪਾਅ",
    explorePairCta: "ਪੂਰੀ ਅਨੁਕੂਲਤਾ ਦੇਖੋ",
  },
  or: {
    title: "ମୂଳାଙ୍କ + ଭାଗ୍ୟାଙ୍କ + ଟ୍ୟାରୋ: ସମ୍ପୂର୍ଣ୍ଣ ଗାଇଡ୍",
    calcTitle: "ମୂଳାଙ୍କ, ଭାଗ୍ୟାଙ୍କ ଓ 0–21 ବର୍ଥ କାର୍ଡ",
    dayLabel: "ଜନ୍ମ ଦିନ",
    monthLabel: "ଜନ୍ମ ମାସ",
    yearLabel: "ଜନ୍ମ ବର୍ଷ",
    targetYearLabel: "ଲକ୍ଷ୍ୟ ବର୍ଷ",
    birthCardLabel: "0–21 ବର୍ଥ କାର୍ଡ",
    personalYearLabel: "ପର୍ସନାଲ୍ ଇୟର ଟ୍ୟାରୋ",
    spreadsTitle: "ସଂଯୁକ୍ତ ଅଙ୍କଶାସ୍ତ୍ର + ଟ୍ୟାରୋ ସ୍ପ୍ରେଡ୍",
    tabAlignment: "5-କାର୍ଡ ସମନ୍ୱୟ ସ୍ପ୍ରେଡ୍",
    tabDecision: "4-କାର୍ଡ ନିଷ୍ପତ୍ତି ସ୍ପ୍ରେଡ୍",
    drawSpreadBtn: "କାର୍ଡ ବାହାର କରନ୍ତୁ",
    tableTitle: "1–9 ନବଗ୍ରହ ଓ ମେଜର ଆର୍କାନା ତାଲିକା",
    workedTitle: "ଉଦାହରଣ: 29 ମାର୍ଚ୍ଚ 1988",
    patternsTitle: "ପ୍ରମୁଖ ମୂଳାଙ୍କ + ଭାଗ୍ୟାଙ୍କ + ଟ୍ୟାରୋ ଯୋଡ଼ି",
    remediesTitle: "ଦୈନିକ ଅଭ୍ୟାସ ଓ ଉପାୟ",
    explorePairCta: "ସମ୍ପୂର୍ଣ୍ଣ ସଙ୍ଗତି ଦେଖନ୍ତୁ",
  },
  as: {
    title: "মূলাংক + ভাগ্যাংক + টেৰো: সম্পূৰ্ণ গাইড",
    calcTitle: "মূলাংক, ভাগ্যাংক আৰু 0–21 বাৰ্থ কাৰ্ড",
    dayLabel: "জন্ম দিন",
    monthLabel: "জন্ম মাহ",
    yearLabel: "জন্ম বছৰ",
    targetYearLabel: "লক্ষ্য বছৰ",
    birthCardLabel: "0–21 বাৰ্থ কাৰ্ড",
    personalYearLabel: "পাৰ্চনেল ইয়েৰ টেৰো",
    spreadsTitle: "সংযুক্ত সংখ্যাশাস্ত্ৰ + টেৰো স্প্ৰেড",
    tabAlignment: "5-কাৰ্ড সমন্বয় স্প্ৰেড",
    tabDecision: "4-কাৰ্ড সিদ্ধান্ত স্প্ৰেড",
    drawSpreadBtn: "কাৰ্ড টানক",
    tableTitle: "1–9 নৱগ্ৰহ ও মেজৰ আৰ্কানা তালিকা",
    workedTitle: "উদাহৰণ: 29 মাৰ্চ 1988",
    patternsTitle: "প্ৰধান মূলাংক + ভাগ্যাংক + টেৰো যোৰা",
    remediesTitle: "দৈনিক অভ্যাস ও প্ৰতিকাৰ",
    explorePairCta: "সম্পূৰ্ণ সংগতি চাওক",
  },
};

const ALL_REGIONAL_UI: Record<Exclude<LocaleCode, "en" | "hi" | "hinglish">, TarotBridgeUi> = {
  ...TAROT_BRIDGE_REGIONAL_A,
  ...TAROT_BRIDGE_REGIONAL_B,
};

export function getTarotBridgeUi(lang: LocaleCode): TarotBridgeUi {
  if (lang === "hi") return HI_UI;
  if (lang === "hinglish") return HINGLISH_UI;
  if (lang === "en") return EN_UI;
  return { ...ALL_REGIONAL_UI[lang], ...REGIONAL_HEADINGS[lang] };
}
