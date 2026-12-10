import type { LocaleCode } from "./types";

export interface BeginnersProse {
  whatParas: [string, string];
  deckCourtPara: string;
  readyIntro: string;
  readyTips: string[];
  mistakes: string[];
  faqs: { question: string; answer: string }[];
}

export interface SpreadsProse {
  contextParas: [string, string];
  exampleP1Pre1: string;
  exampleCard1: string;
  exampleP1Mid1: string;
  exampleCard2: string;
  exampleP1Mid2: string;
  exampleCard3: string;
  exampleP1End: string;
  exampleP2: string;
  synthPara: string;
  faqs: { question: string; answer: string }[];
}

export interface MeaningsProse {
  card1Paras: [string, string];
  card2Paras: [string, string];
  faqs: { question: string; answer: string }[];
}

export const BEGINNERS_PROSE: Record<LocaleCode, BeginnersProse> = {
  en: {
    whatParas: [
      "A tarot deck is a set of 78 illustrated cards split into two families: the 22 Major Arcana and the 56 Minor Arcana. Each card carries a fixed core meaning: built from its imagery, numerology, and elemental associations, but that meaning shifts depending on the question asked, the position it lands in within a spread, and the cards drawn beside it. Learning tarot is really learning two things at once: a vocabulary of 78 symbols, and a method for reading them together as a sentence rather than in isolation.",
      "Historically, tarot began as a 15th-century Italian card game before its symbolism was adopted for divination in the 18th century. Whether you approach it as a spiritual practice, a reflection tool, or simply an engaging way to structure your thinking about a decision, the mechanics are identical: shuffle, draw, and interpret. This guide walks through all three in the order a beginner actually needs them.",
    ],
    deckCourtPara:
      "Within each suit, cards Ace through 10 describe a situation unfolding in stages, and the four court cards (Page, Knight, Queen, King) represent people, personality styles, or a particular way of approaching the suit's theme: sometimes you, sometimes someone else in the question.",
    readyIntro:
      "You don't need candles or a ritual to get a useful reading, but a few habits make the practice more consistent and easier to trust:",
    readyTips: [
      'Write your question down before you shuffle, in specific rather than yes/no terms: "What do I need to understand about this job offer?" gives more to work with than "Should I take the job?"',
      "Shuffle for as long as feels right, cutting the deck once or twice. There's no required number of shuffles.",
      "Draw with your non-dominant hand if that ritual helps you feel present, but it makes no difference to the outcome: pick what keeps you focused.",
      "Read cards in the order you laid them, not the order that feels most dramatic. Skipping around breaks the narrative a spread is built to tell.",
      "Keep a simple reading journal: the question, the cards, and what you thought at the time. Beginners improve fastest by comparing early interpretations to how things actually played out.",
    ],
    mistakes: [
      "Treating every card in isolation instead of as part of a sentence the whole spread is telling.",
      "Panicking at cards like Death or The Tower: both describe transformation and disruption, not literal endings, and are among the most misunderstood cards in the deck.",
      "Re-asking the same question repeatedly until a preferred answer appears. One clear question, one reading, is more reliable than five contradictory ones.",
      "Skipping the court cards because they feel harder: they're often the fastest way to identify who else is involved in a situation.",
      "Reading for others before feeling settled reading for yourself. Confidence with your own spreads transfers directly to reading anyone else's.",
    ],
    faqs: [
      {
        question: "Do I need a special deck to start reading tarot?",
        answer:
          "No. Any standard 78-card Rider–Waite–Smith style deck works, and even a well-illustrated app deck is fine while you're learning. What matters more than the deck is consistency: using the same one while you build familiarity with its imagery.",
      },
      {
        question: "How long does it take to learn tarot?",
        answer:
          "Most beginners feel comfortable with single-card pulls within a week or two, and confident with three-card spreads within a month of regular practice. Fluency with all 78 cards in varied spreads typically takes six months to a year of consistent reading.",
      },
      {
        question: "Do reversed cards mean something bad?",
        answer:
          "Not inherently. A reversed card usually points to an internalised, blocked, delayed, or shadow version of the upright meaning, not automatic misfortune. Many beginners choose to read every card upright at first, and add reversals once the upright meanings feel solid.",
      },
      {
        question: "Can I read tarot for myself, or do I need someone else to do it?",
        answer:
          "Self-reading is not only allowed, it's how most readers build their skill. The main challenge is staying neutral about a question you're emotionally invested in, which is why writing your question down before you shuffle helps keep the reading honest.",
      },
      {
        question: "Is tarot reading predicting the future?",
        answer:
          "Tarot is best treated as a structured reflection tool: the cards surface patterns, blind spots, and likely trajectories based on the energy already in motion, rather than fixed, unchangeable events. Most practising readers treat outcomes as probable, not certain.",
      },
    ],
  },
  hi: {
    whatParas: [
      "टैरो डेक 78 सचित्र कार्डों का एक समूह है जो दो मुख्य भागों में बंटा होता है: 22 मेजर आर्काना और 56 माइनर आर्काना। हर कार्ड का एक मूल अर्थ होता है, लेकिन आपका प्रश्न, स्प्रेड में कार्ड का स्थान और पास के कार्ड मिलकर उसका सटीक संदर्भ तय करते हैं।",
      "टैरो को आध्यात्मिक मार्गदर्शन या आत्मचिंतन के व्यावहारिक साधन के रूप में उपयोग किया जाता है। इसकी प्रक्रिया बहुत सरल है: मन शांत कर सवाल तय करें, कार्ड शफल करें, कार्ड निकालें और उनके संकेतों को जीवन से जोड़ें।",
    ],
    deckCourtPara:
      "प्रत्येक सूट में ऐस (1) से 10 तक के कार्ड किसी स्थिति के क्रमिक विकास को दिखाते हैं, जबकि चार कोर्ट कार्ड (पेज, नाइट, क्वीन, किंग) किसी व्यक्ति के स्वभाव, परिपक्वता या परिस्थिति को संभालने के तरीके का संकेत देते हैं।",
    readyIntro:
      "सही और स्पष्ट टैरो रीडिंग के लिए किसी जटिल पूजा या विशेष अनुष्ठान की जरूरत नहीं है; बस इन सरल आदतों का पालन करें:",
    readyTips: [
      'शफल करने से पहले अपना सवाल स्पष्ट लिखें—जैसे "इस नौकरी को स्वीकार करने से मुझे क्या समझना चाहिए?" यह केवल हां/ना पूछने से बेहतर मार्गदर्शन देता है।',
      "जब तक मन शांत और केंद्रित महसूस न हो, तब तक आराम से कार्ड शफल करें; कोई तय गिनती आवश्यक नहीं है।",
      "जिस हाथ से आप अधिक सहज और एकाग्र महसूस करें, उसी से कार्ड चुनें—सबसे महत्वपूर्ण आपका ध्यान है।",
      "कार्डों को उसी क्रम में पढ़ें जिस क्रम में वे स्प्रेड में रखे गए हैं, ताकि एक साफ और तार्किक कहानी बन सके।",
      "एक छोटा टैरो जर्नल रखें जिसमें तारीख, सवाल और निकले कार्ड लिखें; बाद में मिलान करने से आपकी समझ तेज़ी से निखरती है।",
    ],
    mistakes: [
      "प्रत्येक कार्ड को अलग-थलग पढ़ना, बजाय पूरे स्प्रेड की साझा कहानी को समझने के।",
      "डेथ (Death) या द टावर (The Tower) जैसे कार्ड देखकर घबरा जाना—ये बदलाव और पुरानी बाधा टूटने के प्रतीक हैं, किसी अशुभ अंत के नहीं।",
      "मनचाहा उत्तर पाने के लिए एक ही सवाल को बार-बार दोहराना; एक स्पष्ट सवाल पर एक रीडिंग ही सबसे विश्वसनीय होती है।",
      "कोर्ट कार्ड (Page, Knight, Queen, King) को कठिन समझकर अनदेखा करना, जबकि वे अक्सर स्थिति में शामिल लोगों की भूमिका दिखाते हैं।",
      "खुद पर अभ्यास किए बिना दूसरों के लिए जल्दबाज़ी में रीडिंग करना।",
    ],
    faqs: [
      {
        question: "क्या टैरो सीखने के लिए किसी महंगे या विशेष डेक की आवश्यकता होती है?",
        answer:
          "नहीं। कोई भी मानक 78-कार्ड राइडर-वेट-स्मिथ शैली का डेक या स्पष्ट डिजिटल डेक सीखने के लिए पर्याप्त है। एक ही डेक से नियमित अभ्यास करना अधिक जरूरी है।",
      },
      {
        question: "टैरो रीडिंग सीखने में कितना समय लगता है?",
        answer:
          "एक-कार्ड और तीन-कार्ड रीडिंग की मूल समझ एक से चार हफ्तों के अभ्यास में आ जाती है। सभी 78 कार्डों पर मजबूत पकड़ बनाने में आमतौर पर 6 से 12 महीने का नियमित अभ्यास लगता है।",
      },
      {
        question: "क्या उल्टे (Reversed) कार्ड हमेशा अशुभ होते हैं?",
        answer:
          "बिल्कुल नहीं। उल्टा कार्ड आमतौर पर रुकी हुई ऊर्जा, आंतरिक हिचकिचाहट या देरी को दिखाता है, न कि किसी बुरे परिणाम को। शुरुआत में आप सभी कार्ड सीधे रखकर भी पढ़ सकते हैं।",
      },
      {
        question: "क्या मैं खुद अपने लिए टैरो कार्ड पढ़ सकता हूँ?",
        answer:
          "हाँ, अधिकांश टैरो रीडर खुद के लिए कार्ड निकालकर ही सीखते हैं। बस निष्पक्ष रहने के लिए पहले अपना सवाल कागज पर लिख लें।",
      },
      {
        question: "क्या टैरो भविष्य को पूरी तरह तय मानकर बताता है?",
        answer:
          "टैरो वर्तमान ऊर्जा और पैटर्न के आधार पर संभावित दिशा दिखाता है। यह अटल भविष्यवाणी के बजाय जागरूक निर्णय लेने का एक प्रभावी दर्पण है।",
      },
    ],
  },
  hinglish: {
    whatParas: [
      "Tarot deck mein total 78 cards hote hain jo do hisson mein bante hote hain: 22 Major Arcana aur 56 Minor Arcana. Har card ka apna base matlab hota hai, lekin aapka sawaal, spread ki position aur saath ke cards milkar final message tay karte hain.",
      "Tarot ko aap spiritual guidance ya apni thinking ko clear karne ke ek practical tool ki tarah use kar sakte hain. Process simple hai: clear sawaal rakhein, shuffle karein, draw karein aur connect karein.",
    ],
    deckCourtPara:
      "Har suit mein Ace se 10 tak ke cards kisi situation ke alag-alag stages dikhate hain, jabki 4 Court Cards (Page, Knight, Queen, King) kisi insaan ke nature, role ya mindset ko represent karte hain.",
    readyIntro:
      "Ek accurate reading ke liye candles ya mushkil rituals ki zaroorat nahi hai; bas kuch simple habits follow karein:",
    readyTips: [
      'Shuffle se pehle apna sawaal clear likhein — jaise "Is job offer ke baare mein mujhe kya samajhna chahiye?"',
      "Tab tak shuffle karein jab tak aap focused feel karein; shuffles ki koi fixed ginti nahi hoti.",
      "Jis haath se comfort aur focus bane usse card draw karein.",
      "Cards ko hamesha spread ke position order mein padhein taaki ek clear story bane.",
      "Ek simple tarot journal maintain karein jisse aapko apni readings track karne mein help mile.",
    ],
    mistakes: [
      "Har card ko alag padhna aur poori spread ki story miss kar dena.",
      "Death ya The Tower jaise cards dekh kar dar jaana — yeh badlav aur clarity ke symbol hain.",
      "Pasand ka jawab aane tak ek hi sawaal baar-baar poochna.",
      "Court cards ko hard samajh kar skip kar dena.",
      "Khud par practice kiye bina dusron ke liye jaldbazi mein reading karna.",
    ],
    faqs: [
      {
        question: "Kya tarot start karne ke liye special deck chahiye?",
        answer:
          "Nahi, koi bhi standard 78-card Rider-Waite-Smith deck ya AstroFree jaisa digital deck shuru karne ke liye kaafi hai.",
      },
      {
        question: "Tarot seekhne mein kitna time lagta hai?",
        answer:
          "1-card aur 3-card spreads aap 2–4 hafton mein aasani se samajh sakte hain; sabhi 78 cards mein fluency aane mein kuch mahine lagte hain.",
      },
      {
        question: "Kya reversed cards hamesha negative hote hain?",
        answer:
          "Nahi. Reversed card sirf blocked energy, delay ya andar ki hesitation dikhata hai. Beginners shuru mein sirf upright cards bhi padh sakte hain.",
      },
      {
        question: "Kya main khud apne liye tarot reading kar sakta hoon?",
        answer:
          "Bilkul, zyadaatar log self-reading se hi tarot seekhte hain. Bas sawaal ko likh kar neutral rehne ki koshish karein.",
      },
      {
        question: "Kya tarot fixed future predict karta hai?",
        answer:
          "Tarot current energy ke hisaab se likely direction aur blindspots dikhata hai, taaki aap better decisions le sakein.",
      },
    ],
  },
  bn: {
    whatParas: [
      "ট্যারো ডেকে ৭৮টি চিত্রিত কার্ড থাকে যা দুটি প্রধান ভাগে বিভক্ত: ২২টি মেজর আরকানা এবং ৫৬টি মাইনর আরকানা। প্রতিটি কার্ডের নিজস্ব মূল অর্থ থাকলেও আপনার প্রশ্ন এবং স্প্রেডের অবস্থান অনুযায়ী এর ব্যাখ্যা বদলায়।",
      "আধ্যাত্মিক চর্চা বা আত্মবিশ্লেষণের মাধ্যম হিসেবে ট্যারো ব্যবহার করা যায়। এর মূল ধাপ তিনটি: মন স্থির করে প্রশ্ন করা, কার্ড শাফল ও নির্বাচন করা এবং অর্থ অনুধাবন করা।",
    ],
    deckCourtPara:
      "প্রতিটি স্যুটে এস থেকে ১০ পর্যন্ত কার্ড পরিস্থিতির ক্রমবিকাশ দেখায় এবং চারটি কোর্ট কার্ড (পেজ, নাইট, কুইন, কিং) সংশ্লিষ্ট ব্যক্তি বা মানসিক দৃষ্টিভঙ্গি প্রকাশ করে।",
    readyIntro:
      "সঠিক ও অর্থবহ রিডিং পাওয়ার জন্য জটিল আচার-অনুষ্ঠানের প্রয়োজন নেই; এই সহজ অভ্যাসগুলো অনুসরণ করলেই যথেষ্ট:",
    readyTips: [
      "শাফল করার আগে নির্দিষ্ট প্রশ্ন লিখে নিন, যাতে প্রশ্নটি স্পষ্ট ও অর্থবহ হয়।",
      "মন শান্ত ও মনোযোগী না হওয়া পর্যন্ত স্বাভাবিকভাবে কার্ড শাফল করুন।",
      "যেভাবে আপনার মনোযোগ স্থির থাকে সেভাবেই কার্ড তুলুন।",
      "স্প্রেডের ক্রম অনুসারে কার্ডগুলো পড়ুন যাতে পুরো গল্পটি পরিষ্কার হয়।",
      "একটি ছোট রিডিং ডায়েরি রাখুন—প্রশ্ন, কার্ড ও ভাবনা লিখে রাখলে দ্রুত উন্নতি হয়।",
    ],
    mistakes: [
      "পুরো স্প্রেডের সামগ্রিক অর্থ না দেখে প্রতিটি কার্ড আলাদাভাবে পড়া।",
      "ডেথ বা দ্য টাওয়ার কার্ড দেখে ভয় পাওয়া—এগুলো মূলত পরিবর্তন ও নতুন শুরুর প্রতীক।",
      "মনের মতো উত্তর না আসা পর্যন্ত একই প্রশ্ন বারবার করা।",
      "কোর্ট কার্ডগুলোকে কঠিন ভেবে এড়িয়ে যাওয়া।",
      "নিজের ওপর নিয়মিত অনুশীলনের আগে অন্যদের রিডিং দেওয়া।",
    ],
    faqs: [
      {
        question: "ট্যারো শেখার জন্য কি বিশেষ ডেকের প্রয়োজন?",
        answer:
          "না। সাধারণ ৭৮-কার্ডের রাইডার-ওয়েট-স্মিথ ডেক বা ডিজিটাল ডেক দিয়েই শেখা শুরু করা যায়। একই ডেকের সাথে পরিচিতি বাড়ানো সবচেয়ে জরুরি।",
      },
      {
        question: "ট্যারো শিখতে কত দিন সময় লাগে?",
        answer:
          "এক থেকে চার সপ্তাহের অনুশীলনে সহজ স্প্রেড বোঝা যায়, এবং কয়েক মাসের নিয়মিত চর্চায় ৭৮টি কার্ডেই দক্ষতা আসে।",
      },
      {
        question: "উল্টো কার্ড মানেই কি খারাপ কিছু?",
        answer:
          "না। উল্টো কার্ড সাধারণত অভ্যন্তরীণ দ্বিধা, বিলম্ব বা শক্তির অবরোধ বোঝায়। নতুন অবস্থায় কেবল সোজা কার্ডও পড়া যায়।",
      },
      {
        question: "আমি কি নিজের জন্য ট্যারো পড়তে পারি?",
        answer:
          "অবশ্যই। অধিকাংশ পাঠক নিজের রিডিংয়ের মাধ্যমেই দক্ষতা অর্জন করেন।",
      },
      {
        question: "ট্যারো কি নির্দিষ্ট ভবিষ্যৎ বলে দেয়?",
        answer:
          "ট্যারো বর্তমান পরিস্থিতি ও সম্ভাব্য গতিপথ তুলে ধরে যাতে আপনি সচেতন সিদ্ধান্ত নিতে পারেন।",
      },
    ],
  },
  te: {
    whatParas: [
      "టారో డెక్‌లో 78 బొమ్మల కార్డులు ఉంటాయి: 22 మేజర్ ఆర్కానా మరియు 56 మైనర్ ఆర్కానా. ప్రతి కార్డుకు ఒక మూల అర్థం ఉంటుంది, కానీ మీరు అడిగే ప్రశ్న మరియు స్ప్రెడ్ స్థానం బట్టి ఆ అర్థం మారుతుంది.",
      "ఆధ్యాత్మిక సాధన అయినా లేదా స్వీయ పరిశీలన అయినా, టారో పద్ధతి ఒక్కటే: ప్రశాంతంగా ప్రశ్నను అనుకుని కార్డులు కలపడం, తీయడం మరియు వాటిని అన్వయించడం.",
    ],
    deckCourtPara:
      "ప్రతి సూట్‌లో ఏస్ నుండి 10 వరకు గల కార్డులు పరిస్థితి యొక్క దశలను వివరిస్తాయి, మరియు నాలుగు కోర్టు కార్డులు (పేజ్, నైట్, క్వీన్, కింగ్) వ్యక్తులు లేదా ఆలోచనా శైలిని సూచిస్తాయి.",
    readyIntro:
      "మంచి రీడింగ్ కోసం ప్రత్యేక పూజలు అవసరం లేదు; ఈ చిన్న అలవాట్లు పాటిస్తే సరిపోతుంది:",
    readyTips: [
      "కార్డులు తీసే ముందు మీ ప్రశ్నను స్పష్టంగా మరియు సూటిగా వ్రాసుకోండి.",
      "మీ మనసు స్థిరంగా ఉండే వరకు నిదానంగా షఫుల్ చేయండి.",
      "మీకు ఏకాగ్రత కలిగే విధంగా కార్డును ఎంచుకోండి.",
      "స్ప్రెడ్‌లోని క్రమం ప్రకారం కార్డులను చదవండి, అప్పుడే పూర్తి కథ అర్థమవుతుంది.",
      "మీ రీడింగ్‌లను ఒక నోట్‌బుక్‌లో వ్రాసుకోవడం వల్ల త్వరగా నైపుణ్యం పెరుగుతుంది.",
    ],
    mistakes: [
      "మొత్తం స్ప్రెడ్ అర్థాన్ని చూడకుండా ప్రతి కార్డును విడివిడిగా మాత్రమే చూడటం.",
      "డెత్ లేదా ది టవర్ కార్డులను చూసి భయపడటం — అవి కేవలం మార్పుకు సంకేతాలు మాత్రమే.",
      "నచ్చిన సమాధానం వచ్చేవరకు ఒకే ప్రశ్నను మళ్ళీ మళ్ళీ అడగడం.",
      "కోర్టు కార్డులు కష్టమని వాటిని వదిలేయడం.",
      "స్వీయ సాధన లేకుండానే ఇతరులకు రీడింగ్ చెప్పడం.",
    ],
    faqs: [
      {
        question: "టారో ప్రారంభించడానికి ప్రత్యేక డెక్ అవసరమా?",
        answer:
          "అవసరం లేదు. ఏదైనా ప్రామాణిక 78-కార్డుల రైడర్-వెయిట్ డెక్ లేదా ఆన్‌లైన్ డెక్ సరిపోతుంది.",
      },
      {
        question: "టారో నేర్చుకోవడానికి ఎంత సమయం పడుతుంది?",
        answer:
          "కొన్ని వారాల సాధనతో 1-కార్డ్ మరియు 3-కార్డ్ స్ప్రెడ్లు సులభంగా అర్థమవుతాయి; 78 కార్డులపై పట్టు రావడానికి కొన్ని నెలలు పడుతుంది.",
      },
      {
        question: "తలకిందుల కార్డులు ఎప్పుడూ చెడును సూచిస్తాయా?",
        answer:
          "కాదు. తలకిందుల కార్డు సాధారణంగా ఆలస్యం, అంతర్గత ఆలోచన లేదా అడ్డంకిని చూపుతుంది. ఆరంభంలో అన్నీ నిలువుగానే చదవవచ్చు.",
      },
      {
        question: "నేను నా కోసమే టారో చదువుకోవచ్చా?",
        answer:
          "తప్పకుండా. చాలామంది తమ కోసం కార్డులు తీస్తూనే నేర్చుకుంటారు.",
      },
      {
        question: "టారో భవిష్యత్తును పూర్తిగా నిర్ణయిస్తుందా?",
        answer:
          "టారో ప్రస్తుత శక్తుల ఆధారంగా సంభావ్య దిశను చూపే మార్గదర్శి మాత్రమే.",
      },
    ],
  },
  mr: {
    whatParas: [
      "टॅरो डेकमध्ये ७८ चित्रात्मक कार्डे असतात: २२ मेजर आर्काना आणि ५६ मायनर आर्काना. प्रत्येक कार्डचा एक मूळ अर्थ असतो, परंतु तुमचा प्रश्न आणि स्प्रेडमधील स्थान यानुसार त्याचा नेमका संदर्भ बदलतो.",
      "आत्मचिंतन किंवा निर्णय घेण्यासाठी टॅरो वापरताना पद्धत सारखीच असते: मन शांत करून प्रश्न ठरवा, कार्डे पिसून काढा आणि त्यांचा एकत्रित अर्थ लावा.",
    ],
    deckCourtPara:
      "प्रत्येक सूटमध्ये एक्का ते १० ही कार्डे परिस्थितीचे टप्पे दर्शवतात, तर चार कोर्ट कार्डे (पेज, नाइट, क्वीन, किंग) संबंधित व्यक्ती किंवा स्वभाववैशिष्ट्ये दर्शवतात.",
    readyIntro:
      "अचूक वाचनासाठी कोणत्याही क्लिष्ट विधीची गरज नाही; फक्त या सोप्या सवयी पाळा:",
    readyTips: [
      "कार्डे पिसण्यापूर्वी तुमचा प्रश्न नेमका आणि स्पष्ट शब्दांत लिहून ठेवा.",
      "मन एकाग्र होईपर्यंत निवांतपणे कार्डे पिसा.",
      "ज्या हाताने लक्ष केंद्रित राहील त्या हाताने कार्ड निवडा.",
      "स्प्रेडच्या ठरलेल्या क्रमाने कार्डे वाचा जेणेकरून पूर्ण कथा उलगडेल.",
      "प्रश्न आणि निघालेली कार्डे एका डायरीत नोंदवा; त्यामुळे अनुभव झपाट्याने वाढतो.",
    ],
    mistakes: [
      "पूर्ण स्प्रेडचा संबंध न जोडता प्रत्येक कार्ड वेगवेगळे वाचणे.",
      "डेथ किंवा द टॉवर कार्ड पाहून घाबरून जाणे—ही कार्डे बदलाची आणि नवनिर्मितीची प्रतीके आहेत.",
      "मनासारखे उत्तर मिळेपर्यंत तोच प्रश्न पुन्हा पुन्हा विचारणे.",
      "कोर्ट कार्डे कठीण वाटतात म्हणून ती दुर्लक्षित करणे.",
      "स्वतःवर पुरेसा सराव करण्याआधी इतरांचे वाचन करणे.",
    ],
    faqs: [
      {
        question: "टॅरो शिकण्यासाठी खास डेक लागतो का?",
        answer:
          "नाही. कोणताही प्रमाणित ७८-कार्ड रायडर-वेट-स्मिथ डेक किंवा डिजिटल डेक सुरुवातीसाठी पुरेसा आहे.",
      },
      {
        question: "टॅरो शिकायला किती वेळ लागतो?",
        answer:
          "नियमित सरावाने २ ते ४ आठवड्यांत सोपे स्प्रेड समजतात, तर सर्व ७८ कार्डांचा सखोल अभ्यास होण्यास काही महिने लागतात.",
      },
      {
        question: "उलटी कार्डे नेहमी वाईट असतात का?",
        answer:
          "नाही. उलटे कार्ड सहसा अडलेली ऊर्जा, विलंब किंवा अंतर्मनातील संभ्रम दाखवते.",
      },
      {
        question: "मी स्वतःसाठी टॅरो वाचन करू शकतो का?",
        answer:
          "होय, बहुतांश वाचक स्वतःसाठी सराव करूनच कौशल्य विकसित करतात.",
      },
      {
        question: "टॅरो नेमके भविष्य सांगतो का?",
        answer:
          "टॅरो वर्तमान परिस्थितीनुसार संभाव्य दिशा आणि आत्मनिरीक्षणाचे मुद्दे दाखवतो.",
      },
    ],
  },
  ta: {
    whatParas: [
      "ஒரு டாரோட் தொகுப்பில் 78 பட அட்டைகள் உள்ளன: 22 மேஜர் ஆர்கானா மற்றும் 56 மைனர் ஆர்கானா. ஒவ்வொரு அட்டைக்கும் அடிப்படைப் பொருள் இருந்தாலும், கேட்கப்படும் கேள்வியும் இடமும் அதன் துல்லியமான அர்த்தத்தைத் தீர்மானிக்கின்றன.",
      "ஆன்மீகத் தேடலோ அல்லது தெளிவான சிந்தனையோ — முறை ஒன்றேதான்: அமைதியாகக் கேள்வியை நினைத்து, அட்டைகளைக் கலைத்து, எடுத்து, ஒன்றாகப் பொருத்திப் படிக்கவும்.",
    ],
    deckCourtPara:
      "ஒவ்வொரு வகையிலும் ஏஸ் முதல் 10 வரையிலான அட்டைகள் சூழ்நிலையின் படிநிலைகளையும், நான்கு கோர்ட் அட்டைகள் (பேஜ், நைட், குயின், கிங்) மனிதர்களின் குணாதிசயங்களையும் குறிக்கின்றன.",
    readyIntro:
      "சிறந்த வாசிப்பிற்கு எந்த சிக்கலான சடங்கும் தேவையில்லை; இந்த எளிய பழக்கங்களைப் பின்பற்றுங்கள்:",
    readyTips: [
      "அட்டைகளை எடுப்பதற்கு முன் உங்கள் கேள்வியைத் தெளிவாக எழுதி வையுங்கள்.",
      "மனம் அமைதியாகும் வரை நிதானமாக அட்டைகளைக் கலையுங்கள்.",
      "உங்கள் கவனம் சிதறாத வகையில் அட்டையைத் தேர்ந்தெடுங்கள்.",
      "விரிப்பின் வரிசைப்படியே அட்டைகளைப் படியுங்கள்.",
      "ஒரு சிறிய குறிப்பேட்டில் கேள்வி மற்றும் அட்டைகளை எழுதி வைப்பது விரைவில் கற்க உதவும்.",
    ],
    mistakes: [
      "முழு விரிப்பின் தொடர்பை விட்டுவிட்டு ஒவ்வொரு அட்டையையும் தனித்தனியாகப் பார்ப்பது.",
      "டெத் அல்லது தி டவர் அட்டைகளைக் கண்டு அஞ்சுவது — இவை மாற்றத்தைக் குறிப்பவை மட்டுமே.",
      "விரும்பிய பதில் வரும் வரை ஒரே கேள்வியை மீண்டும் மீண்டும் கேட்பது.",
      "கோர்ட் அட்டைகளைக் கடினம் எனத் தவிர்ப்பது.",
      "சுய பயிற்சி இல்லாமல் மற்றவர்களுக்குப் பலன் சொல்வது.",
    ],
    faqs: [
      {
        question: "டாரோட் கற்க சிறப்பு அட்டைத் தொகுப்பு தேவையா?",
        answer:
          "இல்லை. சாதாரண 78-அட்டை ரைடர்-வெயிட்-ஸ்மித் தொகுப்பு அல்லது இணைய அட்டைகள் போதுமானவை.",
      },
      {
        question: "டாரோட் கற்றுக்கொள்ள எவ்வளவு காலம் ஆகும்?",
        answer:
          "சில வாரப் பயிற்சியில் எளிய விரிப்புகளைப் படிக்கலாம்; 78 அட்டைகளிலும் தேர்ச்சி பெற சில மாதங்கள் ஆகும்.",
      },
      {
        question: "தலைகீழ் அட்டைகள் எப்போதும் கெட்டதா?",
        answer:
          "இல்லை. அவை தாமதம், மனத் தயக்கம் அல்லது தடுக்கப்பட்ட ஆற்றலைக் குறிக்கின்றன.",
      },
      {
        question: "நான் எனக்காகவே டாரோட் படிக்கலாமா?",
        answer:
          "நிச்சயமாக. பெரும்பாலானோர் தங்களுக்குத் தாங்களே வாசித்தே கற்றுக்கொள்கிறார்கள்.",
      },
      {
        question: "டாரோட் எதிர்காலத்தை உறுதியாகச் சொல்லுமா?",
        answer:
          "தற்போதைய சூழ்நிலையின் அடிப்படையில் சாத்தியமான போக்கை மட்டுமே டாரோட் காட்டுகிறது.",
      },
    ],
  },
  gu: {
    whatParas: [
      "ટેરો ડેકમાં ૭૮ ચિત્રાત્મક કાર્ડ હોય છે: ૨૨ મેજર આર્કાના અને ૫૬ માઇનર આર્કાના. દરેક કાર્ડનો મૂળ અર્થ હોય છે, પરંતુ તમારો પ્રશ્ન અને સ્પ્રેડમાં તેનું સ્થાન ચોક્કસ સંદર્ભ આપે છે.",
      "આધ્યાત્મિક માર્ગદર્શન કે આત્મચિંતન માટે પ્રક્રિયા સરળ છે: મન શાંત કરી પ્રશ્ન પૂછો, શફલ કરો, કાર્ડ ખેંચો અને તેનો અર્થ સમજો.",
    ],
    deckCourtPara:
      "દરેક સૂટમાં એસથી ૧૦ સુધીના કાર્ડ પરિસ્થિતિના તબક્કા બતાવે છે, જ્યારે ચાર કોર્ટ કાર્ડ (પેજ, નાઇટ, ક્વીન, કિંગ) વ્યક્તિઓ અથવા સ્વભાવનો સંકેત આપે છે.",
    readyIntro:
      "ચોક્કસ રીડિંગ માટે કોઈ ખાસ વિધિની જરૂર નથી; માત્ર આ સરળ આદતો અપનાવો:",
    readyTips: [
      "શફલ કરતા પહેલા તમારો પ્રશ્ન સ્પષ્ટ શબ્દોમાં લખી લો.",
      "મન સ્થિર થાય ત્યાં સુધી આરામથી કાર્ડ શફલ કરો.",
      "પૂરા ધ્યાન અને એકાગ્રતા સાથે કાર્ડ પસંદ કરો.",
      "સ્પ્રેડના ક્રમ મુજબ કાર્ડ વાંચો જેથી સંપૂર્ણ વાર્તા સ્પષ્ટ થાય.",
      "તમારા રીડિંગની નાની નોંધપોથી રાખવાથી શીખવાની ગતિ ઝડપી બને છે.",
    ],
    mistakes: [
      "પૂરા સ્પ્રેડના સંદર્ભ વિના દરેક કાર્ડને અલગ-અલગ વાંચવું.",
      "ડેથ અથવા ધ ટાવર જેવા કાર્ડથી ડરી જવું—તે પરિવર્તનના પ્રતીક છે.",
      "મનગમતો જવાબ ન મળે ત્યાં સુધી એક જ પ્રશ્ન વારંવાર પૂછવો.",
      "કોર્ટ કાર્ડને અઘરા સમજીને છોડી દેવા.",
      "પોતાની પ્રેક્ટિસ પહેલાં અન્ય લોકો માટે રીડિંગ કરવું.",
    ],
    faqs: [
      {
        question: "શું ટેરો શીખવા માટે ખાસ ડેક જરૂરી છે?",
        answer:
          "ના, કોઈ પણ સામાન્ય ૭૮-કાર્ડ રાઇડર-વેઇટ ડેક અથવા ડિજિટલ ડેક શીખવા માટે પર્યાપ્ત છે.",
      },
      {
        question: "ટેરો શીખવામાં કેટલો સમય લાગે છે?",
        answer:
          "નિયમિત અભ્યાસથી થોડા અઠવાડિયામાં સરળ સ્પ્રેડ આવડી જાય છે અને થોડા મહિનામાં પૂરી સમજ આવે છે.",
      },
      {
        question: "શું ઊંધા કાર્ડ હંમેશા ખરાબ હોય છે?",
        answer:
          "ના. ઊંધું કાર્ડ માત્ર વિલંબ, અવરોધ કે અંદરની મૂંઝવણ દર્શાવે છે.",
      },
      {
        question: "શું હું મારા પોતાના માટે ટેરો વાંચી શકું?",
        answer:
          "હા, મોટાભાગના વાચકો પોતાના માટે પ્રેક્ટિસ કરીને જ નિપુણ બને છે.",
      },
      {
        question: "શું ટેરો ભવિષ્યની ચોક્કસ આગાહી કરે છે?",
        answer:
          "ટેરો વર્તમાન ઊર્જાના આધારે સંભવિત દિશા અને સચોટ સમજ આપે છે.",
      },
    ],
  },
  kn: {
    whatParas: [
      "ಟ್ಯಾರೋ ಡೆಕ್‌ನಲ್ಲಿ 78 ಚಿತ್ರಾತ್ಮಕ ಕಾರ್ಡ್‌ಗಳಿವೆ: 22 ಮೇಜರ್ ಅರ್ಕಾನಾ ಮತ್ತು 56 ಮೈನರ್ ಅರ್ಕಾನಾ. ಪ್ರತಿ ಕಾರ್ಡ್‌ಗೆ ಮೂಲ ಅರ್ಥವಿದ್ದರೂ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಮತ್ತು ಸ್ಪ್ರೆಡ್ ಸ್ಥಾನವು ಅದರ ನಿಖರ ಸಂದೇಶವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.",
      "ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನ ಅಥವಾ ಆತ್ಮಾವಲೋಕನಕ್ಕಾಗಿ ವಿಧಾನ ಒಂದೇ ಆಗಿರುತ್ತದೆ: ಶಾಂತ ಮನಸ್ಸಿನಿಂದ ಪ್ರಶ್ನೆ ಕೇಳಿ, ಶಫಲ್ ಮಾಡಿ, ಕಾರ್ಡ್ ಎಳೆಯಿರಿ ಮತ್ತು ಅರ್ಥೈಸಿಕೊಳ್ಳಿ.",
    ],
    deckCourtPara:
      "ಪ್ರತಿ ಸೂಟ್‌ನಲ್ಲಿ ಏಸ್‌ನಿಂದ 10 ರವರೆಗಿನ ಕಾರ್ಡ್‌ಗಳು ಸನ್ನಿವೇಶದ ಹಂತಗಳನ್ನು ತೋರಿಸುತ್ತವೆ, ಮತ್ತು ನಾಲ್ಕು ಕೋರ್ಟ್ ಕಾರ್ಡ್‌ಗಳು (ಪೇಜ್, ನೈಟ್, ಕ್ವೀನ್, ಕಿಂಗ್) ವ್ಯಕ್ತಿಗಳು ಅಥವಾ ಮನೋಭಾವವನ್ನು ಸೂಚಿಸುತ್ತವೆ.",
    readyIntro:
      "ಉತ್ತಮ ಓದುವಿಕೆಗಾಗಿ ವಿಶೇಷ ವಿಧಿಗಳ ಅಗತ್ಯವಿಲ್ಲ; ಈ ಸರಳ ಅಭ್ಯಾಸಗಳನ್ನು ಪಾಲಿಸಿ:",
    readyTips: [
      "ಕಾರ್ಡ್ ಎಳೆಯುವ ಮೊದಲು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ.",
      "ಮನಸ್ಸು ಸ್ಥಿರವಾಗುವವರೆಗೆ ನಿಧಾನವಾಗಿ ಶಫಲ್ ಮಾಡಿ.",
      "ನಿಮ್ಮ ಏಕಾಗ್ರತೆ ಇರುವ ರೀತಿಯಲ್ಲಿ ಕಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.",
      "ಸ್ಪ್ರೆಡ್‌ನ ಕ್ರಮದಂತೆ ಕಾರ್ಡ್‌ಗಳನ್ನು ಓದಿ.",
      "ಪ್ರತಿ ಓದುವಿಕೆಯನ್ನು ಡೈರಿಯಲ್ಲಿ ಬರೆದಿಟ್ಟುಕೊಳ್ಳುವುದರಿಂದ ಕಲಿಕೆ ವೇಗವಾಗುತ್ತದೆ.",
    ],
    mistakes: [
      "ಪೂರ್ಣ ಸ್ಪ್ರೆಡ್ ಅರ್ಥವನ್ನು ಬಿಟ್ಟು ಪ್ರತ್ಯೇಕ ಕಾರ್ಡ್‌ಗಳನ್ನು ಮಾತ್ರ ಓದುವುದು.",
      "ಡೆತ್ ಅಥವಾ ದಿ ಟವರ್ ಕಾರ್ಡ್ ನೋಡಿ ಭಯಪಡುವುದು — ಅವು ಬದಲಾವಣೆಯ ಸಂಕೇತಗಳಷ್ಟೇ.",
      "ಇಷ್ಟದ ಉತ್ತರ ಬರುವವರೆಗೆ ಒಂದೇ ಪ್ರಶ್ನೆಯನ್ನು ಪದೇ ಪದೇ ಕೇಳುವುದು.",
      "ಕೋರ್ಟ್ ಕಾರ್ಡ್‌ಗಳನ್ನು ಕಷ್ಟವೆಂದು ಬಿಡುವುದು.",
      "ಸ್ವಂತ ಅಭ್ಯಾಸದ ಮೊದಲು ಇತರರಿಗೆ ಓದುವುದು.",
    ],
    faqs: [
      {
        question: "ಟ್ಯಾರೋ ಕಲಿಯಲು ವಿಶೇಷ ಡೆಕ್ ಬೇಕೇ?",
        answer:
          "ಅಗತ್ಯವಿಲ್ಲ. ಯಾವುದೇ 78-ಕಾರ್ಡ್ ರೈಡರ್-ವೈಟ್ ಡೆಕ್ ಅಥವಾ ಆನ್‌ಲೈನ್ ಡೆಕ್ ಸಾಕು.",
      },
      {
        question: "ಟ್ಯಾರೋ ಕಲಿಯಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
        answer:
          "ಕೆಲವು ವಾರಗಳ ಅಭ್ಯಾಸದಿಂದ ಸರಳ ಸ್ಪ್ರೆಡ್‌ಗಳನ್ನು ಓದಬಹುದು; ಪೂರ್ಣ 78 ಕಾರ್ಡ್‌ಗಳ ಮೇಲೆ ಹಿಡಿತ ಸಾಧಿಸಲು ಕೆಲವು ತಿಂಗಳುಗಳು ಬೇಕು.",
      },
      {
        question: "ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್‌ಗಳು ಯಾವಾಗಲೂ ಕೆಟ್ಟದ್ದೇ?",
        answer:
          "ಇಲ್ಲ. ಅವು ವಿಳಂಬ, ಆಂತರಿಕ ತಡೆ ಅಥವಾ ಯೋಚನೆಯ ಅಗತ್ಯವನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತವೆ.",
      },
      {
        question: "ನನಗಾಗಿ ನಾನೇ ಟ್ಯಾರೋ ಓದಬಹುದೇ?",
        answer:
          "ಹೌದು, ಹೆಚ್ಚಿನವರು ಸ್ವಯಂ ಅಭ್ಯಾಸದ ಮೂಲಕವೇ ಕಲಿಯುತ್ತಾರೆ.",
      },
      {
        question: "ಟ್ಯಾರೋ ಭವಿಷ್ಯವನ್ನು ನಿಖರವಾಗಿ ಹೇಳುತ್ತದೆಯೇ?",
        answer:
          "ಪ್ರಸ್ತುತ ಶಕ್ತಿಗಳ ಆಧಾರದ ಮೇಲೆ ಸಂಭವನೀಯ ದಿಕ್ಕನ್ನು ತೋರಿಸುವ ಮಾರ್ಗದರ್ಶಿಯಾಗಿದೆ.",
      },
    ],
  },
  ml: {
    whatParas: [
      "ഒരു ടാരോ ഡെക്കിൽ 78 ചിത്രീകരിച്ച കാർഡുകളാണുള്ളത്: 22 മേജർ അർക്കാനയും 56 മൈനർ അർക്കാനയും. ഓരോ കാർഡിനും അടിസ്ഥാന അർത്ഥമുണ്ടെങ്കിലും നിങ്ങളുടെ ചോദ്യവും സ്ഥാനവും അനുസരിച്ച് അർത്ഥം വ്യക്തമാകുന്നു.",
      "ആത്മീയ അന്വേഷണമായാലും വ്യക്തിപരമായ ചിന്തയായാലും രീതി ഒന്നാണ്: ശാന്തമായി ചോദ്യം ചോദിക്കുക, ഷഫിൾ ചെയ്യുക, കാർഡ് എടുത്ത് വ്യാഖ്യാനിക്കുക.",
    ],
    deckCourtPara:
      "ഓരോ സ്യൂട്ടിലും ഏസ് മുതൽ 10 വരെയുള്ള കാർഡുകൾ ഘട്ടങ്ങളെ കാണിക്കുമ്പോൾ, നാല് കോർട്ട് കാർഡുകൾ (പേജ്, നൈറ്റ്, ക്വീൻ, കിംഗ്) വ്യക്തികളെയും സ്വഭാവരീതികളെയും സൂചിപ്പിക്കുന്നു.",
    readyIntro:
      "നല്ലൊരു റീഡിംഗിനായി പ്രത്യേക ചടങ്ങുകൾ ആവശ്യമില്ല; ഈ ലളിത ശീലങ്ങൾ പാലിച്ചാൽ മതി:",
    readyTips: [
      "ഷഫിൾ ചെയ്യുന്നതിന് മുമ്പ് നിങ്ങളുടെ ചോദ്യം വ്യക്തമായി എഴുതിവയ്ക്കുക.",
      "മനസ്സ് ശാന്തമാകുന്നത് വരെ സാവധാനം കാർഡുകൾ ഷഫിൾ ചെയ്യുക.",
      "ഏകാഗ്രതയോടെ കാർഡ് തിരഞ്ഞെടുക്കുക.",
      "സ്പ്രെഡിലെ ക്രമം അനുസരിച്ച് തന്നെ കാർഡുകൾ വായിക്കുക.",
      "ഒരു ചെറിയ ഡയറിയിൽ ചോദ്യങ്ങളും കാർഡുകളും കുറിച്ചുവയ്ക്കുന്നത് വേഗത്തിൽ പഠിക്കാൻ സഹായിക്കും.",
    ],
    mistakes: [
      "സ്പ്രെഡിന്റെ മൊത്തം അർത്ഥം കാണാതെ ഓരോ കാർഡും ഒറ്റയ്ക്ക് വായിക്കുന്നത്.",
      "ഡെത്ത് അല്ലെങ്കിൽ ദി ടവർ കണ്ട് ഭയപ്പെടുന്നത് — ഇവ മാറ്റത്തിന്റെ പ്രതീകങ്ങളാണ്.",
      "ഇഷ്ടമുള്ള ഉത്തരം കിട്ടുന്നത് വരെ ഒരേ ചോദ്യം വീണ്ടും ചോദിക്കുന്നത്.",
      "കോർട്ട് കാർഡുകൾ പ്രയാസമാണെന്ന് കരുതി ഒഴിവാക്കുന്നത്.",
      "സ്വന്തമായി പരിശീലിക്കാതെ മറ്റുള്ളവർക്ക് റീഡിംഗ് നൽകുന്നത്.",
    ],
    faqs: [
      {
        question: "ടാരോ പഠിക്കാൻ പ്രത്യേക ഡെക്ക് വേണോ?",
        answer:
          "വേണ്ട. സാധാരണ 78-കാർഡ് റൈഡർ-വെയ്റ്റ് ഡെക്കോ ഓൺലൈൻ ഡെക്കോ മതിയാകും.",
      },
      {
        question: "ടാരോ പഠിക്കാൻ എത്ര സമയം വേണം?",
        answer:
          "ഏതാനും ആഴ്ചത്തെ പരിശീലനത്തിലൂടെ ലളിതമായ സ്പ്രെഡുകൾ വായിക്കാം; 78 കാർഡുകളിലും പ്രാവീണ്യം നേടാൻ മാസങ്ങളെടുക്കും.",
      },
      {
        question: "തലതിരിഞ്ഞ കാർഡുകൾ എപ്പോഴും മോശമാണോ?",
        answer:
          "അല്ല. അവ താമസമോ ആന്തരിക തടസ്സമോ മാത്രമാണ് സൂചിപ്പിക്കുന്നത്.",
      },
      {
        question: "എനിക്ക് സ്വന്തമായി ടാരോ വായിക്കാമോ?",
        answer:
          "തീർച്ചയായും. മിക്കവരും സ്വയം വായിച്ചാണ് ഇത് പഠിക്കുന്നത്.",
      },
      {
        question: "ടാരോ ഭാവി പ്രവചിക്കുകയാണോ ചെയ്യുന്നത്?",
        answer:
          "നിലവിലെ സാഹചര്യങ്ങളുടെ അടിസ്ഥാനത്തിൽ സാധ്യമായ ദിശ കാണിച്ചുതരുന്ന ഒരു മാർഗ്ഗദർശി മാത്രമാണിത്.",
      },
    ],
  },
  pa: {
    whatParas: [
      "ਟੈਰੋ ਡੈੱਕ ਵਿੱਚ 78 ਤਸਵੀਰਾਂ ਵਾਲੇ ਕਾਰਡ ਹੁੰਦੇ ਹਨ: 22 ਮੇਜਰ ਆਰਕਾਨਾ ਅਤੇ 56 ਮਾਈਨਰ ਆਰਕਾਨਾ। ਹਰ ਕਾਰਡ ਦਾ ਆਪਣਾ ਮੂਲ ਅਰਥ ਹੁੰਦਾ ਹੈ, ਪਰ ਤੁਹਾਡਾ ਸਵਾਲ ਅਤੇ ਸਪਰੈੱਡ ਦੀ ਸਥਿਤੀ ਉਸ ਦਾ ਸਹੀ ਅਰਥ ਤੈਅ ਕਰਦੀ ਹੈ।",
      "ਅਧਿਆਤਮਿਕ ਖੋਜ ਹੋਵੇ ਜਾਂ ਜੀਵਨ ਦੇ ਫੈਸਲੇ, ਤਰੀਕਾ ਸੌਖਾ ਹੈ: ਮਨ ਸ਼ਾਂਤ ਕਰਕੇ ਸਵਾਲ ਪੁੱਛੋ, ਸ਼ਫਲ ਕਰੋ, ਕਾਰਡ ਕੱਢੋ ਅਤੇ ਅਰਥ ਸਮਝੋ।",
    ],
    deckCourtPara:
      "ਹਰ ਸੂਟ ਵਿੱਚ ਏਸ ਤੋਂ 10 ਤੱਕ ਦੇ ਕਾਰਡ ਸਥਿਤੀ ਦੇ ਪੜਾਅ ਦਿਖਾਉਂਦੇ ਹਨ, ਅਤੇ ਚਾਰ ਕੋਰਟ ਕਾਰਡ (ਪੇਜ, ਨਾਈਟ, ਕੁਈਨ, ਕਿੰਗ) ਲੋਕਾਂ ਅਤੇ ਸੁਭਾਅ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ।",
    readyIntro:
      "ਸਹੀ ਰੀਡਿੰਗ ਲਈ ਕਿਸੇ ਖ਼ਾਸ ਰਸਮ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ; ਬਸ ਇਹ ਆਸਾਨ ਆਦਤਾਂ ਅਪਣਾਓ:",
    readyTips: [
      "ਸ਼ਫਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣਾ ਸਵਾਲ ਸਪਸ਼ਟ ਲਿਖ ਲਓ।",
      "ਮਨ ਇਕਾਗਰ ਹੋਣ ਤੱਕ ਆਰਾਮ ਨਾਲ ਕਾਰਡ ਸ਼ਫਲ ਕਰੋ।",
      "ਪੂਰੇ ਧਿਆਨ ਨਾਲ ਆਪਣਾ ਕਾਰਡ ਚੁਣੋ।",
      "ਸਪਰੈੱਡ ਦੀ ਤਰਤੀਬ ਮੁਤਾਬਕ ਕਾਰਡ ਪੜ੍ਹੋ।",
      "ਇੱਕ ਛੋਟੀ ਡਾਇਰੀ ਵਿੱਚ ਸਵਾਲ ਅਤੇ ਕਾਰਡ ਨੋਟ ਕਰਨ ਨਾਲ ਤੇਜ਼ੀ ਨਾਲ ਸਮਝ ਆਉਂਦੀ ਹੈ।",
    ],
    mistakes: [
      "ਪੂਰੀ ਕਹਾਣੀ ਦੇਖੇ ਬਿਨਾਂ ਹਰ ਕਾਰਡ ਨੂੰ ਇਕੱਲਾ ਪੜ੍ਹਨਾ।",
      "ਡੈੱਥ ਜਾਂ ਦਿ ਟਾਵਰ ਕਾਰਡ ਦੇਖ ਕੇ ਡਰਨਾ—ਇਹ ਸਿਰਫ਼ ਬਦਲਾਅ ਦੇ ਸੰਕੇਤ ਹਨ।",
      "ਮਨਪਸੰਦ ਜਵਾਬ ਮਿਲਣ ਤੱਕ ਇੱਕੋ ਸਵਾਲ ਵਾਰ-ਵਾਰ ਪੁੱਛਣਾ।",
      "ਕੋਰਟ ਕਾਰਡਾਂ ਨੂੰ ਔਖਾ ਸਮਝ ਕੇ ਛੱਡ ਦੇਣਾ।",
      "ਖ਼ੁਦ ਅਭਿਆਸ ਕੀਤੇ ਬਿਨਾਂ ਦੂਜਿਆਂ ਦੀ ਰੀਡਿੰਗ ਕਰਨੀ।",
    ],
    faqs: [
      {
        question: "ਕੀ ਟੈਰੋ ਸਿੱਖਣ ਲਈ ਖ਼ਾਸ ਡੈੱਕ ਚਾਹੀਦਾ ਹੈ?",
        answer:
          "ਨਹੀਂ। ਕੋਈ ਵੀ 78-ਕਾਰਡ ਰਾਈਡਰ-ਵੇਟ ਡੈੱਕ ਜਾਂ ਡਿਜੀਟਲ ਡੈੱਕ ਕਾਫ਼ੀ ਹੈ।",
      },
      {
        question: "ਟੈਰੋ ਸਿੱਖਣ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?",
        answer:
          "ਕੁਝ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਸੌਖੇ ਸਪਰੈੱਡ ਸਮਝ ਆ ਜਾਂਦੇ ਹਨ; 78 ਕਾਰਡਾਂ ਵਿੱਚ ਮੁਹਾਰਤ ਲਈ ਕੁਝ ਮਹੀਨੇ ਲੱਗਦੇ ਹਨ।",
      },
      {
        question: "ਕੀ ਉਲਟੇ ਕਾਰਡ ਹਮੇਸ਼ਾ ਮਾੜੇ ਹੁੰਦੇ ਹਨ?",
        answer:
          "ਨਹੀਂ। ਉਲਟਾ ਕਾਰਡ ਸਿਰਫ਼ ਰੁਕਾਵਟ, ਦੇਰੀ ਜਾਂ ਅੰਦਰੂਨੀ ਸੋਚ ਦਾ ਸੰਕੇਤ ਹੁੰਦਾ ਹੈ।",
      },
      {
        question: "ਕੀ ਮੈਂ ਖ਼ੁਦ ਆਪਣੀ ਰੀਡਿੰਗ ਕਰ ਸਕਦਾ ਹਾਂ?",
        answer:
          "ਹਾਂ, ਜ਼ਿਆਦਾਤਰ ਲੋਕ ਆਪਣੇ ਲਈ ਰੀਡਿੰਗ ਕਰਕੇ ਹੀ ਸਿੱਖਦੇ ਹਨ।",
      },
      {
        question: "ਕੀ ਟੈਰੋ ਪੱਕਾ ਭਵਿੱਖ ਦੱਸਦਾ ਹੈ?",
        answer:
          "ਟੈਰੋ ਮੌਜੂਦਾ ਊਰਜਾ ਦੇ ਆਧਾਰ 'ਤੇ ਸੰਭਾਵਿਤ ਦਿਸ਼ਾ ਦਿਖਾਉਂਦਾ ਹੈ।",
      },
    ],
  },
  or: {
    whatParas: [
      "ଟ୍ୟାରୋ ଡେକ୍‌ରେ ୭୮ଟି ଚିତ୍ରିତ କାର୍ଡ ଥାଏ: ୨୨ଟି ମେଜର ଆର୍କାନା ଏବଂ ୫୬ଟି ମାଇନର ଆର୍କାନା। ପ୍ରତି କାର୍ଡର ମୂଳ ଅର୍ଥ ଥିଲେ ମଧ୍ୟ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଏବଂ ସ୍ପ୍ରେଡ୍ ସ୍ଥାନ ଅନୁସାରେ ଅର୍ଥ ବଦଳିଥାଏ।",
      "ଆଧ୍ୟାତ୍ମିକ ଚିନ୍ତନ ହେଉ କିମ୍ବା ନିଷ୍ପତ୍ତି ନେବା, ପଦ୍ଧତି ସମାନ: ମନ ଶାନ୍ତ କରି ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ, ଶଫଲ୍ କରନ୍ତୁ, କାର୍ଡ ବାହାର କରନ୍ତୁ ଏବଂ ବୁଝନ୍ତୁ।",
    ],
    deckCourtPara:
      "ପ୍ରତି ସ୍ୟୁଟ୍‌ରେ ଏସ୍‌ରୁ ୧୦ ପର୍ଯ୍ୟନ୍ତ କାର୍ଡ ପରିସ୍ଥିତିର ସୋପାନ ଦର୍ଶାଏ ଏବଂ ଚାରୋଟି କୋର୍ଟ କାର୍ଡ (ପେଜ୍, ନାଇଟ୍, କ୍ୱିନ୍, କିଙ୍ଗ) ବ୍ୟକ୍ତି ବା ସ୍ୱଭାବକୁ ସୂଚାଏ।",
    readyIntro:
      "ସଠିକ୍ ରିଡିଂ ପାଇଁ କୌଣସି ଜଟିଳ ବିଧିର ଆବଶ୍ୟକତା ନାହିଁ; କେବଳ ଏହି ସହଜ ଅଭ୍ୟାସ ପାଳନ କରନ୍ତୁ:",
    readyTips: [
      "ଶଫଲ୍ କରିବା ପୂର୍ବରୁ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ସ୍ପଷ୍ଟ ଭାବେ ଲେଖନ୍ତୁ।",
      "ମନ ଏକାଗ୍ର ହେବା ପର୍ଯ୍ୟନ୍ତ ଆରାମରେ କାର୍ଡ ଶଫଲ୍ କରନ୍ତୁ।",
      "ପୂର୍ଣ୍ଣ ଧ୍ୟାନର ସହ କାର୍ଡ ଚୟନ କରନ୍ତୁ।",
      "ସ୍ପ୍ରେଡ୍‌ର କ୍ରମ ଅନୁସାରେ କାର୍ଡଗୁଡ଼ିକୁ ପଢ଼ନ୍ତୁ।",
      "ପ୍ରଶ୍ନ ଓ କାର୍ଡଗୁଡ଼ିକୁ ଏକ ଖାତାରେ ଲେଖି ରଖିଲେ ଶୀଘ୍ର ଅଭିଜ୍ଞତା ବଢ଼େ।",
    ],
    mistakes: [
      "ସମ୍ପୂର୍ଣ୍ଣ ସ୍ପ୍ରେଡ୍ ନଦେଖି ପ୍ରତି କାର୍ଡକୁ ଅଲଗା ପଢ଼ିବା।",
      "ଡେଥ୍ ବା ଦି ଟାୱାର କାର୍ଡ ଦେଖି ଭୟଭୀତ ହେବା—ଏଗୁଡ଼ିକ ପରିବର୍ତ୍ତନର ପ୍ରତୀକ।",
      "ମନପସନ୍ଦ ଉତ୍ତର ପାଇବା ଯାଏଁ ଏକା ପ୍ରଶ୍ନ ବାରମ୍ବାର ପଚାରିବା।",
      "କୋର୍ଟ କାର୍ଡକୁ କଷ୍ଟ ଭାବି ଛାଡ଼ିଦେବା।",
      "ନିଜ ଅଭ୍ୟାସ ପୂର୍ବରୁ ଅନ୍ୟମାନଙ୍କ ପାଇଁ ରିଡିଂ କରିବା।",
    ],
    faqs: [
      {
        question: "ଟ୍ୟାରୋ ଶିଖିବା ପାଇଁ ସ୍ୱତନ୍ତ୍ର ଡେକ୍ ଦରକାର କି?",
        answer:
          "ନା। ଯେକୌଣସି ୭୮-କାର୍ଡ ରାଇଡର-ୱେଟ୍ ଡେକ୍ ବା ଡିଜିଟାଲ୍ ଡେକ୍ ଯଥେଷ୍ଟ।",
      },
      {
        question: "ଟ୍ୟାରୋ ଶିଖିବାକୁ କେତେ ସମୟ ଲାଗେ?",
        answer:
          "କିଛି ସପ୍ତାହ ଅଭ୍ୟାସରେ ସହଜ ସ୍ପ୍ରେଡ୍ ବୁଝିହୁଏ; ୭୮ଟି କାର୍ଡରେ ଦକ୍ଷତା ପାଇଁ କିଛି ମାସ ଲାଗେ।",
      },
      {
        question: "ଓଲଟା କାର୍ଡ ସବୁବେଳେ ଖରାପ ହୋଇଥାଏ କି?",
        answer:
          "ନା। ଓଲଟା କାର୍ଡ କେବଳ ବିଳମ୍ବ ବା ଆଭ୍ୟନ୍ତରୀଣ ବାଧା ସୂଚାଏ।",
      },
      {
        question: "ମୁଁ ନିଜ ପାଇଁ ଟ୍ୟାରୋ ପଢ଼ିପାରିବି କି?",
        answer:
          "ହଁ, ଅଧିକାଂଶ ପାଠକ ନିଜ ପାଇଁ ଅଭ୍ୟାସ କରି ଶିଖନ୍ତି।",
      },
      {
        question: "ଟ୍ୟାରୋ କ’ଣ ଭବିଷ୍ୟତର ସଠିକ୍ ଭବିଷ୍ୟବାଣୀ କରେ?",
        answer:
          "ଏହା ବର୍ତ୍ତମାନ ଶକ୍ତି ଆଧାରରେ ସମ୍ଭାବ୍ୟ ଦିଗଦର୍ଶନ ଦିଏ।",
      },
    ],
  },
  as: {
    whatParas: [
      "এটা টেৰো ডেকত ৭৮খন চিত্ৰিত কাৰ্ড থাকে: ২২খন মেজৰ আৰ্কানা আৰু ৫৬খন মাইনৰ আৰ্কানা। প্ৰতিখন কাৰ্ডৰ মূল অৰ্থ থাকিলেও আপোনাৰ প্ৰশ্ন আৰু স্প্ৰেডৰ অৱস্থান অনুসৰি ইয়াৰ অৰ্থ নিৰ্দিষ্ট হয়।",
      "আধ্যাত্মিক চিন্তা বা সিদ্ধান্ত গ্ৰহণ যিয়েই নহওক, পদ্ধতি একেই: মন শান্ত কৰি প্ৰশ্ন সোধক, শ্বাফল কৰক, কাৰ্ড টানক আৰু ব্যাখ্যা কৰক।",
    ],
    deckCourtPara:
      "প্ৰতিটো ছুইটত এছৰ পৰা ১০ লৈ কাৰ্ডবোৰে পৰিস্থিতিৰ পৰ্যায় দেখুৱায় আৰু চাৰিখন ক'ৰ্ট কাৰ্ডে (পেজ, নাইট, কুইন, কিং) ব্যক্তি বা স্বভাৱ বুজায়।",
    readyIntro:
      "সঠিক ৰিডিঙৰ বাবে কোনো কঠিন নীতি-নিয়মৰ প্ৰয়োজন নাই; কেৱল এই সহজ অভ্যাসবোৰ মানি চলক:",
    readyTips: [
      "শ্বাফল কৰাৰ আগতে আপোনাৰ প্ৰশ্নটো স্পষ্টকৈ লিখি লওক।",
      "মন শান্ত নোহোৱালৈকে আৰামত কাৰ্ড শ্বাফল কৰক।",
      "সম্পূৰ্ণ মনোযোগেৰে কাৰ্ড বাছনি কৰক।",
      "স্প্ৰেডৰ ক্ৰম অনুসৰি কাৰ্ডবোৰ পঢ়ক।",
      "প্ৰশ্ন আৰু কাৰ্ডবোৰ লিখি ৰাখিলে দ্ৰুতগতিত অভিজ্ঞতা বাঢ়ে।",
    ],
    mistakes: [
      "সম্পূৰ্ণ স্প্ৰেড নোচোৱাকৈ প্ৰতিখন কাৰ্ড অকলশৰীয়াকৈ পঢ়া।",
      "ডেথ বা দ্য টাৱাৰ কাৰ্ড দেখি ভয় খোৱা—এইবোৰ পৰিৱৰ্তনৰ প্ৰতীকহে।",
      "মনপছন্দৰ উত্তৰ নোপোৱালৈকে একেটা প্ৰশ্ন বাৰে বাৰে সোধা।",
      "ক'ৰ্ট কাৰ্ডবোৰ টান বুলি এৰি দিয়া।",
      "নিজৰ ওপৰত অনুশীলন নকৰাকৈ আনৰ বাবে ৰিডিং কৰা।",
    ],
    faqs: [
      {
        question: "টেৰো শিকিবলৈ বিশেষ ডেকৰ প্ৰয়োজন নেকি?",
        answer:
          "নহয়। যিকোনো ৭৮খন কাৰ্ডৰ ৰাইডাৰ-ৱেইট ডেক বা ডিজিটেল ডেক যথেষ্ট।",
      },
      {
        question: "টেৰো শিকিবলৈ কিমান সময় লাগে?",
        answer:
          "কেইসপ্তাহমানৰ অনুশীলনতে সহজ স্প্ৰেড শিকিব পাৰি; ৭৮খন কাৰ্ড বুজিবলৈ কেইমাহমান লাগে।",
      },
      {
        question: "ওলোটা কাৰ্ড সদায় বেয়া নেকি?",
        answer:
          "নহয়। ই কেৱল বিলম্ব বা মানসিক বাধা সূচায়।",
      },
      {
        question: "মই নিজৰ বাবে টেৰো পঢ়িব পাৰোঁনে?",
        answer:
          "নিশ্চয়। বেছিভাগ মানুহে নিজৰ বাবে পঢ়িয়েই টেৰো শিকে।",
      },
      {
        question: "টেৰোৱে নিশ্চিত ভৱিষ্যত কয়নে?",
        answer:
          "ই বৰ্তমানৰ শক্তিৰ ওপৰত ভিত্তি কৰি সম্ভাৱ্য দিশহে দেখুৱায়।",
      },
    ],
  },
};

export const SPREADS_PROSE: Record<LocaleCode, SpreadsProse> = {
  en: {
    contextParas: [
      "Beginners often treat tarot cards as fixed flashcards: The Sun equals joy, Five of Pentacles equals hardship, Three of Swords equals heartbreak. In practice, a spread's architecture acts like grammar in a sentence. A card acts as a noun or verb, while the position it lands in decides whether that energy describes a past habit, an unseen ally, a present obstacle, or an emerging solution.",
      "Consider drawing the Eight of Swords inside a Challenge position versus an Advice position. As a Challenge, it points out where overthinking or self-imposed rules have convinced you that you have fewer options than you actually do. Inside an Advice slot, however, it invites you to question unexamined assumptions immediately: noticing that the blindfold in traditional artwork is tied loosely enough to remove yourself.",
    ],
    exampleP1Pre1: 'Suppose a reader asks, "How should I approach a possible job transition next quarter?" and draws ',
    exampleCard1: "The Hermit",
    exampleP1Mid1: " (Past), ",
    exampleCard2: "Seven of Swords",
    exampleP1Mid2: " (Present), and ",
    exampleCard3: "Ace of Pentacles",
    exampleP1End: " (Future).",
    exampleP2:
      "Read mechanically, Seven of Swords might trigger alarm about betrayal. Read inside the spread arc, however, a calm narrative emerges: months of quiet private research (The Hermit) have taught you quietly to inspect fine print and keep your plans discreet until ready (Seven of Swords: tactical discretion rather than deceit), paving cleanly toward a solid, tangible offer or contract (Ace of Pentacles). Notice the shift from Air reflection to concrete Earth prosperity: discernment protects the seed.",
    synthPara:
      "When staring at four to ten cards at once, resist reading each one in isolation. First, scan the whole layout for elemental balance: an abundance of Cups points to emotional sensitivity, Wands signals creative urgency, Swords reveals heavy mental analysis, and Pentacles anchors the question in tangible stability, craft, or finances. Next, note how many Major Arcana cards appear: two or more suggest deeper life themes at play rather than minor passing moods. Finally, look at the first and last cards together as a headline summarizing where the energy starts and where it resolves.",
    faqs: [
      {
        question: "Which tarot spread should a beginner use?",
        answer:
          "Start with the Single Card or Three Card spread: few positions, crisp narrative structure, and easy to cross-check against real-world events without overwhelm.",
      },
      {
        question: "What is the Celtic Cross spread?",
        answer:
          "The Celtic Cross is a traditional ten-card layout examining present situation, immediate crossing challenge, conscious aims, subconscious roots, recent past, near future, internal stance, external influences, hopes and fears, and likely outcome.",
      },
      {
        question: "Can I use any spread for any question?",
        answer:
          "Yes, though tailored topic layouts deliver clearer contrast: Love spreads compare two partners evenly while Decision spreads illuminate blindspots between distinct paths.",
      },
      {
        question: "How should I word questions before pulling a spread?",
        answer:
          "Frame open-ended questions beginning with 'What helps me see...', 'How can I approach...', or 'What dynamic deserves attention in...' rather than passive fatalistic 'When will...' phrasing.",
      },
    ],
  },
  hi: {
    contextParas: [
      "अक्सर लोग टैरो कार्डों को तयशुदा लेबल समझ लेते हैं—जैसे द सन का अर्थ खुशी या फाइव ऑफ पेंटाकल्स का अर्थ कठिनाई। वास्तव में किसी स्प्रेड का ढांचा वाक्य के व्याकरण की तरह काम करता है। कार्ड स्वयं मूल भाव देता है, लेकिन वह जिस स्थान (Position) पर आता है वही तय करता है कि यह पुरानी आदत है, वर्तमान बाधा है या आगे का समाधान।",
      "उदाहरण के लिए, 'एट ऑफ स्वॉर्ड्स' जब 'चुनौती' के स्थान पर आता है तो वह अधिक सोचने और खुद बनाए डर की सीमाओं को दिखाता है; लेकिन जब वही कार्ड 'सलाह' के स्थान पर आता है, तो वह आपको तुरंत अपनी पुरानी धारणाओं पर सवाल उठाने और बंधन से बाहर निकलने का संकेत देता है।",
    ],
    exampleP1Pre1: 'मान लीजिए कोई पूछता है, "अगले तिमाही में नौकरी बदलने के लिए मुझे कैसे आगे बढ़ना चाहिए?" और ये कार्ड निकलते हैं: ',
    exampleCard1: "द हर्मिट",
    exampleP1Mid1: " (भूतकाल), ",
    exampleCard2: "सेवन ऑफ स्वॉर्ड्स",
    exampleP1Mid2: " (वर्तमान) और ",
    exampleCard3: "एस ऑफ पेंटाकल्स",
    exampleP1End: " (भविष्य)।",
    exampleP2:
      "अकेले पढ़ने पर सेवन ऑफ स्वॉर्ड्स से धोखे का डर लग सकता है, लेकिन तीन-कार्ड की कहानी में इसका अर्थ बिल्कुल स्पष्ट है: महीनों के शांत आत्ममंथन और शोध (द हर्मिट) के बाद अब आप सही समय तक अपनी योजनाएँ गोपनीय रखकर सावधानी से जांच-परख कर रहे हैं (सेवन ऑफ स्वॉर्ड्स: रणनीतिक विवेक), जो सीधे एक ठोस नए अवसर या अनुबंध (एस ऑफ पेंटाकल्स) की ओर ले जाता है।",
    synthPara:
      "चार से दस कार्ड एक साथ देखते समय हर कार्ड को अलग-अलग पढ़ने के बजाय पूरे लेआउट का तत्व संतुलन देखें—कप्स भावनात्मक गहराई, वैंड्स सक्रिय पहल, स्वॉर्ड्स मानसिक विश्लेषण और पेंटाकल्स ठोस आर्थिक स्थिरता दिखाते हैं। यदि दो या अधिक मेजर आर्काना कार्ड आएं तो समझें कि यह जीवन का एक महत्वपूर्ण मोड़ है। अंत में पहले और अंतिम कार्ड को जोड़कर शुरुआत से परिणाम तक की मुख्य दिशा समझें।",
    faqs: [
      {
        question: "शुरुआती लोगों को कौन सा टैरो स्प्रेड चुनना चाहिए?",
        answer:
          "सिंगल कार्ड या थ्री-कार्ड स्प्रेड से शुरुआत करें; इनमें स्थान सीमित होते हैं और स्पष्ट कहानी आसानी से समझ आती है।",
      },
      {
        question: "सेल्टिक क्रॉस स्प्रेड क्या है?",
        answer:
          "सेल्टिक क्रॉस 10 कार्डों का पारंपरिक स्प्रेड है जो वर्तमान स्थिति, बाधा, जड़ों, अतीत, भविष्य, बाहरी माहौल, आशा-भय और संभावित परिणाम का गहन विश्लेषण करता है।",
      },
      {
        question: "क्या मैं किसी भी सवाल के लिए कोई भी स्प्रेड चुन सकता हूँ?",
        answer:
          "हाँ, हालांकि विषय के अनुरूप स्प्रेड (जैसे रिश्तों के लिए लव स्प्रेड या विकल्पों के लिए डिसीजन स्प्रेड) अधिक सटीक तुलना देता है।",
      },
      {
        question: "स्प्रेड निकालने से पहले सवाल किस तरह पूछें?",
        answer:
          "'कब होगा?' के बजाय 'मुझे क्या समझना चाहिए?' या 'मैं इस स्थिति को बेहतर कैसे संभाल सकता हूँ?' जैसे खुले सवाल पूछें।",
      },
    ],
  },
  hinglish: {
    contextParas: [
      "Aksar beginners har tarot card ka ek hi fixed matlab yaad kar lete hain, lekin asal mein spread ki position sentence ke grammar ki tarah kaam karti hai. Card ka base theme position ke hisaab se badal jaata hai — ki woh past habit hai, present hurdle hai ya advice.",
      "Jaise Eight of Swords agar Challenge slot mein aaye toh overthinking dikhata hai, lekin Advice slot mein aane par woh aapko self-doubt chhod kar naye options dekhne ki salah deta hai.",
    ],
    exampleP1Pre1: 'Maan lijiye koi poochta hai, "Agle kuch mahino mein job change ko kaise approach karoon?" aur cards aate hain: ',
    exampleCard1: "The Hermit",
    exampleP1Mid1: " (Past), ",
    exampleCard2: "Seven of Swords",
    exampleP1Mid2: " (Present) aur ",
    exampleCard3: "Ace of Pentacles",
    exampleP1End: " (Future).",
    exampleP2:
      "Alag se Seven of Swords dekh kar tension ho sakti hai, par 3-card story mein iska matlab clear hai: shanti se research karne (The Hermit) ke baad ab aap apni plans discreet rakh kar smartly inspect kar rahe hain (Seven of Swords), jo aapko ek solid naye offer (Ace of Pentacles) tak le jaata hai.",
    synthPara:
      "Jab 4 se 10 cards ek saath hon, toh pehle dekhein kaunsa suit sabse zyada aaya (Cups = feelings, Wands = action, Swords = analysis, Pentacles = paisa/kaam). Agar 2 ya zyada Major Arcana hain toh maamla bada life turn hai. Aakhir mein pehle aur aakhiri card ko headline ki tarah mila kar padhein.",
    faqs: [
      {
        question: "Beginners ke liye best tarot spread kaunsa hai?",
        answer:
          "Single Card ya Three Card (Past · Present · Future) spread se shuru karein — kam cards aur clear flow ki wajah se samajhna aasaan hota hai.",
      },
      {
        question: "Celtic Cross spread kya hota hai?",
        answer:
          "Yeh 10 cards ka deep spread hai jo present, challenge, past roots, future, environment, hopes-fears aur final outcome sab cover karta hai.",
      },
      {
        question: "Kya kisi bhi sawal par koi bhi spread use kar sakte hain?",
        answer:
          "Haan, par topic-specific spreads jaise Love ya Career spreads zyada clear contrast dete hain.",
      },
      {
        question: "Reading se pehle sawal kaise frame karein?",
        answer:
          "'Kab hoga?' ke bajaye 'Mujhe is situation mein kya dekhna chahiye?' jaise open-ended sawal poochein.",
      },
    ],
  },
  bn: {
    contextParas: [
      "অনেকে প্রতিটি কার্ডের একটি স্থির অর্থ ধরে নেন, কিন্তু বাস্তবে স্প্রেডের অবস্থান বাক্যের ব্যাকরণের মতো কাজ করে। একই কার্ড অতীত অভ্যাস, বর্তমান বাধা বা ভবিষ্যতের পরামর্শ হিসেবে আলাদা রূপে ধরা দেয়।",
      "যেমন এইট অব সোর্ডস চ্যালেঞ্জের স্থানে এলে অতিরিক্ত চিন্তার ফাঁদ বোঝায়, আবার পরামর্শের স্থানে এলে নিজস্ব ভুল ধারণা ভেঙে বেরিয়ে আসার আহ্বান জানায়।",
    ],
    exampleP1Pre1: 'ধরুন কেউ জিজ্ঞেস করলেন, "আগামী ত্রৈমাসিকে চাকরি পরিবর্তনের ক্ষেত্রে কীভাবে এগোনো উচিত?" এবং উঠল ',
    exampleCard1: "দ্য হারমিট",
    exampleP1Mid1: " (অতীত), ",
    exampleCard2: "সেভেন অব সোর্ডস",
    exampleP1Mid2: " (বর্তমান) এবং ",
    exampleCard3: "এস অব পেন্টাকলস",
    exampleP1End: " (ভবিষ্যৎ)।",
    exampleP2:
      "একা দেখলে সেভেন অব সোর্ডস প্রতারণার ভয় দেখাতে পারে, কিন্তু পুরো স্প্রেডে অর্থটি স্পষ্ট: নীরব গবেষণা (দ্য হারমিট) শেষে এখন কৌশলী সতর্কতা ও গোপনীয়তা (সেভেন অব সোর্ডস) আপনাকে একটি দৃঢ় নতুন চাকরির সুযোগের (এস অব পেন্টাকলস) দিকে নিয়ে যাচ্ছে।",
    synthPara:
      "চার থেকে দশটি কার্ড একসাথে পড়ার সময় প্রতিটি কার্ড আলাদা না পড়ে স্যুটের প্রাধান্য, মেজর আরকানার সংখ্যা এবং প্রথম ও শেষ কার্ডের সংযোগ লক্ষ্য করুন। এতে পুরো পরিস্থিতির মূল সারমর্ম সহজেই ধরা পড়বে।",
    faqs: [
      {
        question: "নতুনদের কোন ট্যারো স্প্রেড ব্যবহার করা উচিত?",
        answer:
          "এক-কার্ড বা তিন-কার্ড স্প্রেড দিয়ে শুরু করা সবচেয়ে ভালো, কারণ এর কাঠামো পরিষ্কার ও সহজ।",
      },
      {
        question: "কেল্টিক ক্রস স্প্রেড কী?",
        answer:
          "এটি ১০টি কার্ডের ঐতিহ্যবাহী বিন্যাস যা বর্তমান পরিস্থিতি, বাধা, মূল ভিত্তি, পরিবেশ ও সম্ভাব্য ফলাফল বিস্তারিত দেখায়।",
      },
      {
        question: "যেকোনো প্রশ্নে কি যেকোনো স্প্রেড ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ, তবে বিষয়ভিত্তিক স্প্রেড যেমন প্রেম বা ক্যারিয়ার স্প্রেড আরও স্পষ্ট উত্তর দেয়।",
      },
      {
        question: "কার্ড তোলার আগে প্রশ্ন কীভাবে সাজানো উচিত?",
        answer:
          "'কবে হবে' না বলে 'আমি কীভাবে এই পরিস্থিতি সামলাতে পারি' ধরনের উন্মুক্ত প্রশ্ন করুন।",
      },
    ],
  },
  te: {
    contextParas: [
      "చాలామంది కార్డులకు స్థిరమైన అర్థాలు మాత్రమే ఉంటాయని అనుకుంటారు, కానీ స్ప్రెడ్‌లోని స్థానం వాక్యంలో వ్యాకరణం లాగా పనిచేస్తుంది. ఒకే కార్డు గతం, అడ్డంకి లేదా సలహా స్థానంలో వచ్చినప్పుడు దాని అర్థం మారుతుంది.",
      "ఉదాహరణకు ఎయిట్ ఆఫ్ స్వోర్డ్స్ సవాలు స్థానంలో వస్తే అతి ఆలోచనను చూపుతుంది; సలహా స్థానంలో వస్తే అపోహలను వదిలి ధైర్యంగా ముందుకు వెళ్ళమని సూచిస్తుంది.",
    ],
    exampleP1Pre1: 'ఉదాహరణకు "వచ్చే మూడు నెలల్లో ఉద్యోగ మార్పును ఎలా ప్లాన్ చేయాలి?" అనే ప్రశ్నకు ',
    exampleCard1: "ది హెర్మిట్",
    exampleP1Mid1: " (గతం), ",
    exampleCard2: "సెవెన్ ఆఫ్ స్వోర్డ్స్",
    exampleP1Mid2: " (వర్తమానం), మరియు ",
    exampleCard3: "ఏస్ ఆఫ్ పెంటకిల్స్",
    exampleP1End: " (భవిష్యత్తు) వచ్చాయని అనుకుందాం.",
    exampleP2:
      "సెవెన్ ఆఫ్ స్వోర్డ్స్‌ను విడిగా చూస్తే ఆందోళన కలగవచ్చు, కానీ కథలా చదివితే స్పష్టత వస్తుంది: నిశ్శబ్ద పరిశోధన (ది హెర్మిట్) తర్వాత జాగ్రత్తగా వ్యూహం రచించి (సెవెన్ ఆఫ్ స్వోర్డ్స్) స్థిరమైన కొత్త ఉద్యోగ అవకాశం (ఏస్ ఆఫ్ పెంటకిల్స్) వైపు అడుగు వేస్తున్నారని తెలుస్తుంది.",
    synthPara:
      "ఎక్కువ కార్డులు ఉన్నప్పుడు ముందుగా ఏ సూట్ ఎక్కువ వచ్చిందో (కప్స్ = భావాలు, వాండ్స్ = చర్య, స్వోర్డ్స్ = ఆలోచన, పెంటకిల్స్ = ఆర్థికం), ఎన్ని మేజర్ ఆర్కానా ఉన్నాయో గమనించి మొదటి మరియు చివరి కార్డును కలిపి సారాంశాన్ని చూడండి.",
    faqs: [
      {
        question: "కొత్తవారు ఏ టారో స్ప్రెడ్‌తో ప్రారంభించాలి?",
        answer:
          "సింగిల్ కార్డ్ లేదా త్రీ-కార్డ్ స్ప్రెడ్‌తో ప్రారంభించడం ఉత్తమం; ఇవి తక్కువ స్థానాలతో స్పష్టమైన ఫలితాన్ని ఇస్తాయి.",
      },
      {
        question: "సెల్టిక్ క్రాస్ స్ప్రెడ్ అంటే ఏమిటి?",
        answer:
          "ఇది ప్రస్తుత స్థితి, సవాలు, మూలాలు, బాహ్య ప్రభావాలు మరియు తుది ఫలితాన్ని చూపే 10-కార్డుల సమగ్ర లేఅవుట్.",
      },
      {
        question: "ఏ ప్రశ్నకైనా ఏ స్ప్రెడ్ అయినా వాడవచ్చా?",
        answer:
          "వాడవచ్చు, కానీ ప్రేమ లేదా కెరీర్ వంటి ప్రత్యేక స్ప్రెడ్లు మరింత స్పష్టతను ఇస్తాయి.",
      },
      {
        question: "స్ప్రెడ్ ముందు ప్రశ్న ఎలా అడగాలి?",
        answer:
          "'ఎప్పుడు జరుగుతుంది' కంటే 'ఈ విషయంలో నేను ఏమి గమనించాలి?' అని అడగడం మంచిది.",
      },
    ],
  },
  mr: {
    contextParas: [
      "बरेच नवशिक्या वाचक कार्ड्सचे ठराविक अर्थ पाठ करतात, पण प्रत्यक्षात स्प्रेडमधील स्थान वाक्यातील व्याकरणासारखे काम करते. एकच कार्ड भूतकाळ, अडथळा किंवा सल्ला या स्थानावर आल्यास त्याचा अर्थ बदलतो.",
      "उदाहरणार्थ, एट ऑफ स्वॉर्ड्स आव्हान स्थानावर आल्यास अतिविचार दाखवतो; पण सल्ला स्थानावर आल्यास स्वतःचे गैरसमज दूर करून मोकळा मार्ग शोधायला सांगतो.",
    ],
    exampleP1Pre1: 'समजा कोणी विचारले, "पुढच्या तिमाहीत नोकरी बदलाकडे मी कसे पहावे?" आणि कार्ड्स आली: ',
    exampleCard1: "द हर्मिट",
    exampleP1Mid1: " (भूतकाळ), ",
    exampleCard2: "सेव्हन ऑफ स्वॉर्ड्स",
    exampleP1Mid2: " (वर्तमान) आणि ",
    exampleCard3: "एस ऑफ पेंटॅकल्स",
    exampleP1End: " (भविष्य).",
    exampleP2:
      "फक्त सेव्हन ऑफ स्वॉर्ड्स पाहून भीती वाटू शकते, पण तीन कार्ड्सच्या प्रवाहात अर्थ स्पष्ट होतो: शांत अभ्यासानंतर (द हर्मिट) आता तुम्ही सावधगिरीने व गुप्ततेने सर्व अटी तपासत आहात (सेव्हन ऑफ स्वॉर्ड्स), ज्यामुळे तुम्हाला भक्कम नवीन संधी (एस ऑफ पेंटॅकल्स) मिळेल.",
    synthPara:
      "चार ते दहा कार्डे एकत्र वाचताना आधी कोणत्या सूटची कार्डे जास्त आहेत (तत्त्व संतुलन) ते पहा, किती मेजर आर्काना आहेत ते तपासा आणि पहिले व शेवटचे कार्ड जोडून संपूर्ण सार समजून घ्या.",
    faqs: [
      {
        question: "नवशिक्यांनी कोणता टॅरो स्प्रेड वापरावा?",
        answer:
          "एक-कार्ड किंवा तीन-कार्ड स्प्रेडने सुरुवात करा; कमी स्थानांमुळे अर्थ जोडणे सोपे जाते.",
      },
      {
        question: "सेल्टिक क्रॉस स्प्रेड म्हणजे काय?",
        answer:
          "हा १० कार्डांचा पारंपारिक स्प्रेड असून वर्तमान, आव्हान, मूळ, वातावरण व अंतिम परिणाम सविस्तर दाखवतो.",
      },
      {
        question: "कोणत्याही प्रश्नासाठी कोणताही स्प्रेड वापरता येतो का?",
        answer:
          "होय, तरीही प्रेम किंवा करिअरसाठी विशेष मांडणी वापरल्यास अधिक अचूक तुलना होते.",
      },
      {
        question: "कार्ड काढण्यापूर्वी प्रश्न कसा विचारावा?",
        answer:
          "'कधी होईल?' ऐवजी 'या परिस्थितीत मी कसे पाऊल उचलावे?' असे खुले प्रश्न विचारावेत.",
      },
    ],
  },
  ta: {
    contextParas: [
      "பலரும் அட்டைகளுக்கு நிலையான பொருள் மட்டுமே உண்டு என நினைக்கிறார்கள்; ஆனால் விரிப்பில் உள்ள இடம் ஒரு வாக்கியத்தின் இலக்கணம் போலச் செயல்படுகிறது. கடந்த காலம், சவால் அல்லது ஆலோசனை என இடத்தைப் பொறுத்து அர்த்தம் மாறும்.",
      "எடுத்துக்காட்டாக, எய்ட் ஆஃப் ஸ்வோர்ட்ஸ் சவால் இடத்தில் வந்தால் அதிக சிந்தனையைக் காட்டும்; ஆலோசனை இடத்தில் வந்தால் தேவையற்ற தயக்கத்தை உடைத்தெறியக் கூறும்.",
    ],
    exampleP1Pre1: 'உதாரணமாக "அடுத்த காலாண்டில் வேலை மாற்றத்தை எப்படி அணுகுவது?" என்ற கேள்விக்கு ',
    exampleCard1: "தி ஹெர்மிட்",
    exampleP1Mid1: " (கடந்தம்), ",
    exampleCard2: "செவன் ஆஃப் ஸ்வோர்ட்ஸ்",
    exampleP1Mid2: " (நிகழ்வு) மற்றும் ",
    exampleCard3: "ஏஸ் ஆஃப் பென்டக்கிள்ஸ்",
    exampleP1End: " (எதிர்காலம்) வந்தால்:",
    exampleP2:
      "தனியாகப் பார்த்தால் செவன் ஆஃப் ஸ்வோர்ட்ஸ் அச்சம் தரலாம்; ஆனால் இந்த வரிசையில்: அமைதியான தேடலுக்குப் (தி ஹெர்மிட்) பிறகு கவனமாகத் திட்டங்களை ரகசியமாக ஆராய்ந்து செயல்படுவது (செவன் ஆஃப் ஸ்வோர்ட்ஸ்), வலுவான புதிய வாய்ப்பிற்கு (ஏஸ் ஆஃப் பென்டக்கிள்ஸ்) வழிவகுக்கும்.",
    synthPara:
      "பல அட்டைகளை ஒன்றாகப் படிக்கும்போது முதலில் எந்த வகை அட்டைகள் அதிகம் உள்ளன, எத்தனை மேஜர் ஆர்கானா உள்ளன என்பதையும், முதல் மற்றும் கடைசி அட்டைகளின் தொடர்பையும் கவனியுங்கள்.",
    faqs: [
      {
        question: "புதியவர்கள் எந்த டாரோட் விரிப்பைப் பயன்படுத்த வேண்டும்?",
        answer:
          "ஒற்றை அட்டை அல்லது மூன்று அட்டை விரிப்பில் தொடங்குவது மிக எளிதானது மற்றும் தெளிவானது.",
      },
      {
        question: "செல்டிக் கிராஸ் விரிப்பு என்றால் என்ன?",
        answer:
          "இது நிகழ்காலம், சவால், அடித்தளம், சூழல் மற்றும் முடிவைக் காட்டும் பாரம்பரிய 10-அட்டை விரிப்பு ஆகும்.",
      },
      {
        question: "எந்தக் கேள்விக்கும் எந்த விரிப்பையும் பயன்படுத்தலாமா?",
        answer:
          "ஆம், ஆனால் காதல் அல்லது தொழில் போன்ற குறிப்பிட்ட விரிப்புகள் கூடுதல் தெளிவைத் தரும்.",
      },
      {
        question: "அட்டை எடுக்கும் முன் கேள்வியை எப்படி அமைக்க வேண்டும்?",
        answer:
          "'எப்போது நடக்கும்?' என்பதை விட 'இதில் நான் என்ன கவனிக்க வேண்டும்?' எனக் கேட்பது சிறந்தது.",
      },
    ],
  },
  gu: {
    contextParas: [
      "શરૂઆતમાં ઘણા લોકો દરેક કાર્ડનો એક જ નિશ્ચિત અર્થ માની લે છે, પરંતુ સ્પ્રેડનું સ્થાન વાક્યના વ્યાકરણની જેમ કામ કરે છે. એક જ કાર્ડ ભૂતકાળ, પડકાર કે સલાહના સ્થાન મુજબ અલગ સંદેશ આપે છે.",
      "ઉદાહરણ તરીકે એઇટ ઓફ સ્વોર્ડ્સ પડકારમાં આવે તો વધુ પડતા વિચારો બતાવે છે, પરંતુ સલાહમાં આવે તો પોતાની જ બનાવેલી મર્યાદાઓ તોડી બહાર આવવાનું સૂચન કરે છે.",
    ],
    exampleP1Pre1: 'ધારો કે કોઈ પૂછે, "આવતા ત્રિમાસિકમાં નોકરી બદલવા માટે શું કરવું જોઈએ?" અને કાર્ડ આવે: ',
    exampleCard1: "ધ હર્મિટ",
    exampleP1Mid1: " (ભૂતકાળ), ",
    exampleCard2: "સેવન ઓફ સ્વોર્ડ્સ",
    exampleP1Mid2: " (વર્તમાન) અને ",
    exampleCard3: "એસ ઓફ પેન્ટાકલ્સ",
    exampleP1End: " (ભવિષ્ય).",
    exampleP2:
      "અલગથી જોતા સેવન ઓફ સ્વોર્ડ્સ ચિંતાજનક લાગી શકે, પણ સ્પ્રેડમાં તેનો અર્થ સ્પષ્ટ છે: શાંત અભ્યાસ (ધ હર્મિટ) પછી હવે સમજદારી અને ગુપ્તતાથી આગળ વધવું (સેવન ઓફ સ્વોર્ડ્સ) તમને મજબૂત નવી તક (એસ ઓફ પેન્ટાકલ્સ) તરફ દોરી જાય છે.",
    synthPara:
      "ચારથી દસ કાર્ડ સાથે જોતી વખતે કયા સૂટના કાર્ડ વધુ છે (તત્વ સંતુલન), કેટલા મેજર આર્કાના છે અને પ્રથમ તથા અંતિમ કાર્ડ વચ્ચે શું જોડાણ છે તે જુઓ.",
    faqs: [
      {
        question: "નવા શીખનારાઓએ કયો ટેરો સ્પ્રેડ વાપરવો જોઈએ?",
        answer:
          "સિંગલ કાર્ડ અથવા થ્રી-કાર્ડ સ્પ્રેડથી શરૂઆત કરો; ઓછા સ્થાનો હોવાથી સમજવું સરળ રહે છે.",
      },
      {
        question: "સેલ્ટિક ક્રોસ સ્પ્રેડ શું છે?",
        answer:
          "તે ૧૦ કાર્ડનું પરંપરાગત લેઆઉટ છે જે વર્તમાન, પડકાર, મૂળ, પરિસ્થિતિ અને પરિણામનું ઊંડાણપૂર્વક વિશ્લેષણ કરે છે.",
      },
      {
        question: "શું કોઈ પણ પ્રશ્ન માટે કોઈ પણ સ્પ્રેડ વાપરી શકાય?",
        answer:
          "હા, જોકે પ્રેમ કે કારકિર્દી જેવા વિષય આધારિત સ્પ્રેડ વધુ સ્પષ્ટ જવાબ આપે છે.",
      },
      {
        question: "કાર્ડ ખેંચતા પહેલા પ્રશ્ન કેવી રીતે પૂછવો?",
        answer:
          "'ક્યારે થશે?' ને બદલે 'મારે શું સમજવું જોઈએ?' જેવા ખુલ્લા પ્રશ્નો પૂછો.",
      },
    ],
  },
  kn: {
    contextParas: [
      "ಅನೇಕರು ಪ್ರತಿ ಕಾರ್ಡ್‌ಗೂ ಒಂದೇ ಸ್ಥಿರ ಅರ್ಥವಿದೆ ಎಂದು ಭಾವಿಸುತ್ತಾರೆ, ಆದರೆ ಸ್ಪ್ರೆಡ್‌ನ ಸ್ಥಾನವು ವಾಕ್ಯದ ವ್ಯಾಕರಣದಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಗತ, ಸವಾಲು ಅಥವಾ ಸಲಹೆಯ ಸ್ಥಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಒಂದೇ ಕಾರ್ಡ್‌ನ ಅರ್ಥ ಬದಲಾಗುತ್ತದೆ.",
      "ಉದಾಹರಣೆಗೆ ಎಯ್ಟ್ ಆಫ್ ಸ್ವೋರ್ಡ್ಸ್ ಸವಾಲಿನ ಸ್ಥಾನದಲ್ಲಿದ್ದರೆ ಅತಿಯಾದ ಆಲೋಚನೆಯನ್ನು ಸೂಚಿಸಿದರೆ, ಸಲಹೆಯ ಸ್ಥಾನದಲ್ಲಿ ನಿಮ್ಮ ಸ್ವಯಂ ಮಿತಿಗಳನ್ನು ಮೀರಿ ಹೊರಬರಲು ಕರೆ ನೀಡುತ್ತದೆ.",
    ],
    exampleP1Pre1: 'ಉದಾಹರಣೆಗೆ "ಮುಂದಿನ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ಉದ್ಯೋಗ ಬದಲಾವಣೆಯನ್ನು ಹೇಗೆ ಎದುರಿಸಬೇಕು?" ಎಂದು ಕೇಳಿದಾಗ ',
    exampleCard1: "ದಿ ಹರ್ಮಿಟ್",
    exampleP1Mid1: " (ಭೂತ), ",
    exampleCard2: "ಸೆವೆನ್ ಆಫ್ ಸ್ವೋರ್ಡ್ಸ್",
    exampleP1Mid2: " (ವರ್ತಮಾನ) ಮತ್ತು ",
    exampleCard3: "ಏಸ್ ಆಫ್ ಪೆಂಟಕಲ್ಸ್",
    exampleP1End: " (ಭವಿಷ್ಯ) ಬಂದರೆ:",
    exampleP2:
      "ಸೆವೆನ್ ಆಫ್ ಸ್ವೋರ್ಡ್ಸ್ ಒಂಟಿಯಾಗಿ ಗಾಬರಿ ಹುಟ್ಟಿಸಿದರೂ ಕಥೆಯಲ್ಲಿ ಸ್ಪಷ್ಟ ಅರ್ಥವಿದೆ: ಶಾಂತ ಸಂಶೋಧನೆಯ (ದಿ ಹರ್ಮಿಟ್) ನಂತರ ವಿವೇಚನೆಯಿಂದ ಯೋಜನೆಗಳನ್ನು ಗೌಪ್ಯವಾಗಿಟ್ಟು ಪರಿಶೀಲಿಸುವುದು (ಸೆವೆನ್ ಆಫ್ ಸ್ವೋರ್ಡ್ಸ್) ಗಟ್ಟಿ ಹೊಸ ಅವಕಾಶಕ್ಕೆ (ಏಸ್ ಆಫ್ ಪೆಂಟಕಲ್ಸ್) ದಾರಿ ಮಾಡುತ್ತದೆ.",
    synthPara:
      "ನಾಲ್ಕರಿಂದ ಹತ್ತು ಕಾರ್ಡ್‌ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಓದುವಾಗ ಯಾವ ಸೂಟ್ ಹೆಚ್ಚಾಗಿದೆ, ಎಷ್ಟು ಮೇಜರ್ ಅರ್ಕಾನಾ ಬಂದಿವೆ ಮತ್ತು ಮೊದಲ ಹಾಗೂ ಕೊನೆಯ ಕಾರ್ಡ್ ಏನು ಹೇಳುತ್ತವೆ ಎಂಬುದನ್ನು ಗಮನಿಸಿ.",
    faqs: [
      {
        question: "ಆರಂಭಿಕರು ಯಾವ ಟ್ಯಾರೋ ಸ್ಪ್ರೆಡ್ ಬಳಸಬೇಕು?",
        answer:
          "ಸಿಂಗಲ್ ಕಾರ್ಡ್ ಅಥವಾ ತ್ರೀ-ಕಾರ್ಡ್ ಸ್ಪ್ರೆಡ್‌ನಿಂದ ಪ್ರಾರಂಭಿಸಿ; ಕಡಿಮೆ ಸ್ಥಾನಗಳಿಂದಾಗಿ ಅರ್ಥ ಮಾಡಿಕೊಳ್ಳುವುದು ಸುಲಭ.",
      },
      {
        question: "ಸೆಲ್ಟಿಕ್ ಕ್ರಾಸ್ ಸ್ಪ್ರೆಡ್ ಎಂದರೇನು?",
        answer:
          "ಇದು ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ, ಸವಾಲು, ಬೇರುಗಳು, ಬಾಹ್ಯ ಪ್ರಭಾವ ಮತ್ತು ಫಲಿತಾಂಶವನ್ನು ತೋರುವ 10-ಕಾರ್ಡ್‌ಗಳ ವಿನ್ಯಾಸವಾಗಿದೆ.",
      },
      {
        question: "ಯಾವ ಪ್ರಶ್ನೆಗೂ ಯಾವ ಸ್ಪ್ರೆಡ್ ಬೇಕಾದರೂ ಬಳಸಬಹುದೇ?",
        answer:
          "ಹೌದು, ಆದರೆ ಪ್ರೀತಿ ಅಥವಾ ವೃತ್ತಿಯಂತಹ ನಿರ್ದಿಷ್ಟ ಸ್ಪ್ರೆಡ್‌ಗಳು ಹೆಚ್ಚು ಸ್ಪಷ್ಟತೆ ನೀಡುತ್ತವೆ.",
      },
      {
        question: "ಸ್ಪ್ರೆಡ್ ಮೊದಲು ಪ್ರಶ್ನೆಯನ್ನು ಹೇಗೆ ಕೇಳಬೇಕು?",
        answer:
          "'ಯಾವಾಗ ಆಗುತ್ತದೆ?' ಬದಲು 'ನಾನು ಇದರಲ್ಲಿ ಏನು ಗಮನಿಸಬೇಕು?' ಎಂಬ ಮುಕ್ತ ಪ್ರಶ್ನೆ ಕೇಳಿ.",
      },
    ],
  },
  ml: {
    contextParas: [
      "ഓരോ കാർഡിനും സ്ഥിരമായ അർത്ഥമാണെന്ന് പലരും കരുതുന്നു, എന്നാൽ സ്പ്രെഡിലെ സ്ഥാനം ഒരു വാക്യത്തിലെ വ്യാകരണം പോലെയാണ് പ്രവർത്തിക്കുന്നത്. ഭൂതകാലം, വെല്ലുവിളി, അല്ലെങ്കിൽ ഉപദേശം എന്നിവയ്ക്കനുസരിച്ച് അർത്ഥം മാറും.",
      "ഉദാഹരണത്തിന് എയ്റ്റ് ഓഫ് സ്വോർഡ്സ് വെല്ലുവിളി സ്ഥാനത്താണെങ്കിൽ അമിത ചിന്തയെ കാണിക്കുന്നു; ഉപദേശ സ്ഥാനത്താണെങ്കിൽ തെറ്റിദ്ധാരണകൾ മാറ്റി മുന്നോട്ട് പോകാൻ നിർദ്ദേശിക്കുന്നു.",
    ],
    exampleP1Pre1: '"അടുത്ത മാസങ്ങളിൽ ജോലി മാറ്റത്തെ എങ്ങനെ സമീപിക്കണം?" എന്ന ചോദ്യത്തിന് ',
    exampleCard1: "ദി ഹെർമിറ്റ്",
    exampleP1Mid1: " (ഭൂതം), ",
    exampleCard2: "സെവൻ ഓഫ് സ്വോർഡ്സ്",
    exampleP1Mid2: " (വർത്തമാനം), ",
    exampleCard3: "ഏസ് ഓഫ് പെന്റക്കിൾസ്",
    exampleP1End: " (ഭാവി) എന്നിവ ലഭിച്ചാൽ:",
    exampleP2:
      "സെവൻ ഓഫ് സ്വോർഡ്സ് ഒറ്റയ്ക്ക് ആശങ്കയുണ്ടാക്കിയാലും കഥയിൽ അർത്ഥം വ്യക്തമാണ്: ശാന്തമായ അന്വേഷണത്തിന് (ദി ഹെർമിറ്റ്) ശേഷം തന്ത്രപരമായി വിവരങ്ങൾ സൂക്ഷിക്കുന്നത് (സെവൻ ഓഫ് സ്വോർഡ്സ്) മികച്ചൊരു പുതിയ അവസരത്തിലേക്ക് (ഏസ് ഓഫ് പെന്റക്കിൾസ്) നയിക്കും.",
    synthPara:
      "നാലു മുതൽ പത്തു കാർഡുകൾ ഒരുമിച്ച് വായിക്കുമ്പോൾ ഏത് സ്യൂട്ടാണ് കൂടുതൽ ഉള്ളതെന്നും എത്ര മേജർ അർക്കാനയുണ്ടെന്നും ആദ്യത്തെയും അവസാനത്തെയും കാർഡുകൾ തമ്മിലുള്ള ബന്ധവും ശ്രദ്ധിക്കുക.",
    faqs: [
      {
        question: "തുടക്കക്കാർ ഏത് ടാരോ സ്പ്രെഡ് ഉപയോഗിക്കണം?",
        answer:
          "ഒറ്റ കാർഡ് അല്ലെങ്കിൽ മൂന്ന് കാർഡ് സ്പ്രെഡ് ഉപയോഗിച്ച് തുടങ്ങുന്നതാണ് ഏറ്റവും ഉചിതം.",
      },
      {
        question: "സെൽറ്റിക് ക്രോസ് സ്പ്രെഡ് എന്താണ്?",
        answer:
          "നിലവിലെ അവസ്ഥ, വെല്ലുവിളി, അടിത്തറ, ബാഹ്യ സ്വാധീനങ്ങൾ, ഫലം എന്നിവ കാണിക്കുന്ന 10 കാർഡുകളുടെ രീതിയാണിത്.",
      },
      {
        question: "ഏത് ചോദ്യത്തിനും ഏത് സ്പ്രെഡും ഉപയോഗിക്കാമോ?",
        answer:
          "ഉപയോഗിക്കാം, എന്നാൽ പ്രണയം, ജോലി എന്നിവയ്ക്കുള്ള പ്രത്യേക സ്പ്രെഡുകൾ കൂടുതൽ വ്യക്തത നൽകും.",
      },
      {
        question: "കാർഡ് എടുക്കുന്നതിന് മുമ്പ് ചോദ്യം എങ്ങനെ ചോദിക്കണം?",
        answer:
          "'എപ്പോൾ നടക്കും?' എന്നതിന് പകരം 'ഞാൻ എന്താണ് ശ്രദ്ധിക്കേണ്ടത്?' എന്ന് തുറന്ന ചോദ്യമായി ചോദിക്കുക.",
      },
    ],
  },
  pa: {
    contextParas: [
      "ਅਕਸਰ ਲੋਕ ਹਰ ਕਾਰਡ ਦਾ ਇੱਕੋ ਪੱਕਾ ਮਤਲਬ ਮੰਨ ਲੈਂਦੇ ਹਨ, ਪਰ ਸਪਰੈੱਡ ਦੀ ਸਥਿਤੀ ਵਾਕ ਦੇ ਵਿਆਕਰਨ ਵਾਂਗ ਕੰਮ ਕਰਦੀ ਹੈ। ਭੂਤਕਾਲ, ਚੁਣੌਤੀ ਜਾਂ ਸਲਾਹ ਦੀ ਥਾਂ 'ਤੇ ਆਉਣ ਨਾਲ ਕਾਰਡ ਦਾ ਅਰਥ ਬਦਲ ਜਾਂਦਾ ਹੈ।",
      "ਜਿਵੇਂ ਏਟ ਆਫ ਸਵੋਰਡਸ ਚੁਣੌਤੀ ਵਾਲੀ ਥਾਂ 'ਤੇ ਆਵੇ ਤਾਂ ਜ਼ਿਆਦਾ ਸੋਚਣ ਨੂੰ ਦਿਖਾਉਂਦਾ ਹੈ, ਪਰ ਸਲਾਹ ਵਾਲੀ ਥਾਂ 'ਤੇ ਆਪਣੇ ਸ਼ੱਕ ਛੱਡ ਕੇ ਅੱਗੇ ਵਧਣ ਦਾ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ।",
    ],
    exampleP1Pre1: 'ਮੰਨ ਲਓ ਕੋਈ ਪੁੱਛੇ, "ਅਗਲੇ ਤਿੰਨ ਮਹੀਨਿਆਂ ਵਿੱਚ ਨੌਕਰੀ ਬਦਲਣ ਲਈ ਕੀ ਕਰੀਏ?" ਅਤੇ ਕਾਰਡ ਆਉਣ: ',
    exampleCard1: "ਦਿ ਹਰਮਿਟ",
    exampleP1Mid1: " (ਭੂਤਕਾਲ), ",
    exampleCard2: "ਸੈਵਨ ਆਫ ਸਵੋਰਡਸ",
    exampleP1Mid2: " (ਵਰਤਮਾਨ) ਅਤੇ ",
    exampleCard3: "ਏਸ ਆਫ ਪੈਂਟਾਕਲਸ",
    exampleP1End: " (ਭਵਿੱਖ)।",
    exampleP2:
      "ਇਕੱਲਾ ਦੇਖਣ 'ਤੇ ਸੈਵਨ ਆਫ ਸਵੋਰਡਸ ਡਰਾ ਸਕਦਾ ਹੈ, ਪਰ ਕਹਾਣੀ ਵਿੱਚ ਸਾਫ਼ ਮਤਲਬ ਹੈ: ਸ਼ਾਂਤ ਖੋਜ (ਦਿ ਹਰਮਿਟ) ਤੋਂ ਬਾਅਦ ਸੋਚ-ਸਮਝ ਕੇ ਯੋਜਨਾ ਨੂੰ ਗੁਪਤ ਰੱਖਣਾ (ਸੈਵਨ ਆਫ ਸਵੋਰਡਸ) ਇੱਕ ਮਜ਼ਬੂਤ ਨਵੇਂ ਮੌਕੇ (ਏਸ ਆਫ ਪੈਂਟਾਕਲਸ) ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ।",
    synthPara:
      "ਚਾਰ ਤੋਂ ਦਸ ਕਾਰਡ ਇਕੱਠੇ ਦੇਖਦੇ ਸਮੇਂ ਤੱਤਾਂ ਦਾ ਸੰਤੁਲਨ, ਮੇਜਰ ਆਰਕਾਨਾ ਕਾਰਡਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਪਹਿਲੇ ਤੇ ਆਖਰੀ ਕਾਰਡ ਦੇ ਜੋੜ ਵੱਲ ਧਿਆਨ ਦਿਓ।",
    faqs: [
      {
        question: "ਸ਼ੁਰੂਆਤੀ ਲੋਕਾਂ ਨੂੰ ਕਿਹੜਾ ਟੈਰੋ ਸਪਰੈੱਡ ਵਰਤਣਾ ਚਾਹੀਦਾ ਹੈ?",
        answer:
          "ਸਿੰਗਲ ਕਾਰਡ ਜਾਂ ਥ੍ਰੀ-ਕਾਰਡ ਸਪਰੈੱਡ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ; ਘੱਟ ਸਥਾਨਾਂ ਕਰਕੇ ਸਮਝਣਾ ਸੌਖਾ ਹੁੰਦਾ ਹੈ।",
      },
      {
        question: "ਸੈਲਟਿਕ ਕਰਾਸ ਸਪਰੈੱਡ ਕੀ ਹੁੰਦਾ ਹੈ?",
        answer:
          "ਇਹ 10 ਕਾਰਡਾਂ ਦਾ ਰਵਾਇਤੀ ਸਪਰੈੱਡ ਹੈ ਜੋ ਮੌਜੂਦਾ ਹਾਲਾਤ, ਚੁਣੌਤੀ, ਜੜ੍ਹਾਂ, ਮਾਹੌਲ ਅਤੇ ਨਤੀਜੇ ਨੂੰ ਵਿਸਤਾਰ ਨਾਲ ਦਿਖਾਉਂਦਾ ਹੈ।",
      },
      {
        question: "ਕੀ ਕਿਸੇ ਵੀ ਸਵਾਲ ਲਈ ਕੋਈ ਵੀ ਸਪਰੈੱਡ ਵਰਤ ਸਕਦੇ ਹਾਂ?",
        answer:
          "ਹਾਂ, ਪਰ ਪਿਆਰ ਜਾਂ ਕਰੀਅਰ ਵਰਗੇ ਵਿਸ਼ੇਸ਼ ਸਪਰੈੱਡ ਜ਼ਿਆਦਾ ਸਪਸ਼ਟ ਜਵਾਬ ਦਿੰਦੇ ਹਨ।",
      },
      {
        question: "ਸਪਰੈੱਡ ਤੋਂ ਪਹਿਲਾਂ ਸਵਾਲ ਕਿਵੇਂ ਪੁੱਛੀਏ?",
        answer:
          "'ਕਦੋਂ ਹੋਵੇਗਾ?' ਦੀ ਬਜਾਏ 'ਮੈਨੂੰ ਇਸ ਸਥਿਤੀ ਵਿੱਚ ਕੀ ਸਮਝਣਾ ਚਾਹੀਦਾ ਹੈ?' ਵਰਗੇ ਸਵਾਲ ਪੁੱਛੋ।",
      },
    ],
  },
  or: {
    contextParas: [
      "ଅନେକ ସମୟରେ ଲୋକେ ପ୍ରତି କାର୍ଡର ଗୋଟିଏ ସ୍ଥିର ଅର୍ଥ ଧରି ନିଅନ୍ତି, କିନ୍ତୁ ସ୍ପ୍ରେଡ୍‌ର ସ୍ଥାନ ବାକ୍ୟର ବ୍ୟାକରଣ ପରି କାମ କରେ। ଅତୀତ, ବାଧା ବା ପରାମର୍ଶ ସ୍ଥାନରେ ଗୋଟିଏ କାର୍ଡର ଅର୍ଥ ବଦଳିଯାଏ।",
      "ଯେପରି ଏଇଟ୍ ଅଫ୍ ସ୍ୱର୍ଡସ୍ ବାଧା ସ୍ଥାନରେ ଆସିଲେ ଅତ୍ୟଧିକ ଚିନ୍ତା ଦେଖାଏ, କିନ୍ତୁ ପରାମର୍ଶ ସ୍ଥାନରେ ଆସିଲେ ଅନାବଶ୍ୟକ ଭୟ ଛାଡ଼ି ଆଗକୁ ବଢ଼ିବାକୁ କହେ।",
    ],
    exampleP1Pre1: 'ମନେକରନ୍ତୁ କେହି ପଚାରିଲେ, "ଆଗାମୀ ତ୍ରୟମାସରେ ଚାକିରି ପରିବର୍ତ୍ତନ ପାଇଁ କିପରି ପ୍ରସ୍ତୁତ ହେବି?" ଏବଂ ବାହାରିଲା ',
    exampleCard1: "ଦି ହର୍ମିଟ୍",
    exampleP1Mid1: " (ଅତୀତ), ",
    exampleCard2: "ସେଭେନ୍ ଅଫ୍ ସ୍ୱର୍ଡସ୍",
    exampleP1Mid2: " (ବର୍ତ୍ତମାନ) ଏବଂ ",
    exampleCard3: "ଏସ୍ ଅଫ୍ ପେଣ୍ଟାକଲ୍ସ",
    exampleP1End: " (ଭବିଷ୍ୟତ)।",
    exampleP2:
      "ଏକା ଦେଖିଲେ ସେଭେନ୍ ଅଫ୍ ସ୍ୱର୍ଡସ୍ ଭୟ ଆଣିପାରେ, କିନ୍ତୁ ୩-କାର୍ଡ ଧାରାରେ ଅର୍ଥ ସ୍ପଷ୍ଟ: ଶାନ୍ତ ଗବେଷଣା (ଦି ହର୍ମିଟ୍) ପରେ ଯୋଜନାକୁ ଗୋପନୀୟ ରଖି ସତର୍କତାର ସହ ଆଗେଇବା (ସେଭେନ୍ ଅଫ୍ ସ୍ୱର୍ଡସ୍) ଏକ ଦୃଢ଼ ନୂଆ ସୁଯୋଗ (ଏସ୍ ଅଫ୍ ପେଣ୍ଟାକଲ୍ସ) ଆଣିଦେବ।",
    synthPara:
      "ଚାରିରୁ ଦଶଟି କାର୍ଡ ଏକାଠି ପଢ଼ିବା ସମୟରେ କେଉଁ ସ୍ୟୁଟ୍ ଅଧିକ ଆସିଛି, କେତୋଟି ମେଜର ଆର୍କାନା ଅଛି ଏବଂ ପ୍ରଥମ ଓ ଶେଷ କାର୍ଡର ସମ୍ପର୍କ କ’ଣ ତାହା ଦେଖନ୍ତୁ।",
    faqs: [
      {
        question: "ଆରମ୍ଭକାରୀମାନେ କେଉଁ ଟ୍ୟାରୋ ସ୍ପ୍ରେଡ୍ ବ୍ୟବହାର କରିବା ଉଚିତ?",
        answer:
          "ସିଙ୍ଗଲ୍ କାର୍ଡ କିମ୍ବା ଥ୍ରୀ-କାର୍ଡ ସ୍ପ୍ରେଡ୍‌ରୁ ଆରମ୍ଭ କରନ୍ତୁ; କମ୍ ସ୍ଥାନ ଥିବାରୁ ବୁଝିବା ସହଜ ହୁଏ।",
      },
      {
        question: "ସେଲ୍ଟିକ୍ କ୍ରସ୍ ସ୍ପ୍ରେଡ୍ କ'ଣ?",
        answer:
          "ଏହା ୧୦ଟି କାର୍ଡର ଏକ ପାରମ୍ପରିକ ବିନ୍ୟାସ ଯାହା ବର୍ତ୍ତମାନ ସ୍ଥିତି, ଆହ୍ୱାନ, ମୂଳ, ପରିବେଶ ଓ ଫଳାଫଳକୁ ବିସ୍ତୃତ ଭାବରେ ଦେଖାଏ।",
      },
      {
        question: "ଯେକୌଣସି ପ୍ରଶ୍ନ ପାଇଁ ଯେକୌଣସି ସ୍ପ୍ରେଡ୍ ବ୍ୟବହାର କରିହେବ କି?",
        answer:
          "ହଁ, କିନ୍ତୁ ପ୍ରେମ ବା କ୍ୟାରିଅର ପାଇଁ ଉଦ୍ଦିଷ୍ଟ ସ୍ପ୍ରେଡ୍ ଅଧିକ ସ୍ପଷ୍ଟ ତୁଳନା ଦିଏ।",
      },
      {
        question: "କାର୍ଡ ବାହାର କରିବା ପୂର୍ବରୁ ପ୍ରଶ୍ନ କିପରି ପଚାରିବେ?",
        answer:
          "'କେବେ ହେବ?' ବଦଳରେ 'ଏହି ପରିସ୍ଥିତିରେ ମୁଁ କ’ଣ ଦେଖିବା ଉଚିତ?' ଭଳି ଖୋଲା ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।",
      },
    ],
  },
  as: {
    contextParas: [
      "প্ৰায়ে নতুনসকলে প্ৰতিখন কাৰ্ডৰ এটা নিৰ্দিষ্ট অৰ্থ ধৰি লয়, কিন্তু স্প্ৰেডৰ অৱস্থানে বাক্যৰ ব্যাকৰণৰ দৰে কাম কৰে। অতীত, বাধা বা পৰামৰ্শৰ স্থান অনুসৰি কাৰ্ডৰ অৰ্থ সলনি হয়।",
      "যেনে এইট অৱ ছৰ্ডছ বাধাৰ স্থানত আহিলে অতিচিন্তা দেখুৱায়, কিন্তু পৰামৰ্শৰ স্থানত আহিলে নিজৰ সন্দেহ আঁতৰাই আগবাঢ়িবলৈ কয়।",
    ],
    exampleP1Pre1: 'ধৰক কোনোবাই সুধিলে, "আগন্তুক সময়ত চাকৰি সলনিৰ ক্ষেত্ৰত কেনেকৈ আগবাঢ়িব লাগে?" আৰু কাৰ্ড ওলাল ',
    exampleCard1: "দ্য হাৰ্মিট",
    exampleP1Mid1: " (অতীত), ",
    exampleCard2: "ছেভেন অৱ ছৰ্ডছ",
    exampleP1Mid2: " (বৰ্তমান) আৰু ",
    exampleCard3: "এছ অৱ পেণ্টাকলছ",
    exampleP1End: " (ভৱিষ্যত)।",
    exampleP2:
      "অকলে চালে ছেভেন অৱ ছৰ্ডছে ভয় খুৱাব পাৰে, কিন্তু ৩-কাৰ্ডৰ ধাৰাত অৰ্থ স্পষ্ট: শান্ত গৱেষণাৰ (দ্য হাৰ্মিট) পিছত কৌশলগত সাৱধানতাৰে আগবঢ়াটো (ছেভেন অৱ ছৰ্ডছ) এটা সুদৃঢ় নতুন সুযোগৰ (এছ অৱ পেণ্টাকলছ) ফালে লৈ যায়।",
    synthPara:
      "চাৰিৰ পৰা দহখন কাৰ্ড একেলগে পঢ়োঁতে কোনটো ছুইট বেছি আহিছে, কেইখন মেজৰ আৰ্কানা আছে আৰু প্ৰথম ও শেষ কাৰ্ডৰ সংযোগ কেনেকুৱা সেয়া লক্ষ্য কৰক।",
    faqs: [
      {
        question: "নতুনসকলে কোনটো টেৰো স্প্ৰেড ব্যৱহাৰ কৰা উচিত?",
        answer:
          "ছিংগল কাৰ্ড বা থ্ৰী-কাৰ্ড স্প্ৰেডেৰে আৰম্ভ কৰক; ইয়াত স্থান কম থকাত বুজিবলৈ সহজ হয়।",
      },
      {
        question: "চেল্টিক ক্ৰছ স্প্ৰেড কি?",
        answer:
          "এইটো ১০খন কাৰ্ডৰ পৰম্পৰাগত বিন্যাস যিয়ে বৰ্তমান অৱস্থা, বাধা, মূল কাৰণ, পৰিৱেশ আৰু ফলাফল স্পষ্টকৈ দেখুৱায়।",
      },
      {
        question: "যিকোনো প্ৰশ্নত যিকোনো স্প্ৰেড ব্যৱহাৰ কৰিব পাৰিনে?",
        answer:
          "পাৰি, কিন্তু প্ৰেম বা কেৰিয়াৰৰ দৰে নিৰ্দিষ্ট স্প্ৰেডবোৰে অধিক স্পষ্ট উত্তৰ দিয়ে।",
      },
      {
        question: "কাৰ্ড টনাৰ আগতে প্ৰশ্ন কেনেকৈ সুধিব লাগে?",
        answer:
          "'কেতিয়া হ'ব?' নুসুধি 'এই ক্ষেত্ৰত মই কি জনা উচিত?' এনেদৰে মুক্ত প্ৰশ্ন সোধক।",
      },
    ],
  },
};

export const MEANINGS_PROSE: Record<LocaleCode, MeaningsProse> = {
  en: {
    card1Paras: [
      "Understanding deck architecture eliminates brute rote memorization. The 22 Major Arcana trump cards trace sweeping developmental chapters (courage, disillusionment, moral choice, loss, and renewal), marking turning points that outlast any single busy week. When several Major cards dominate one spread, pay close attention: you are standing at a pivotal crossroads rather than navigating ordinary administrative chores.",
      "By contrast, the 56 Minor Arcana cards mirror daily texture across four classical elements: fiery Wands fuel creative initiative, watery Cups hold shifting relationships, airy Swords sharpen candid analysis, and earthy Pentacles ground real budgets, craft, and physical wellbeing.",
    ],
    card2Paras: [
      "Inside every Minor suit, pip cards numbered Ace through Ten tell a continuous ten-step story: Aces offer pure unshaped potential; Twos negotiate balance; Fives test resilience under sudden disruption; Sixes restore constructive reciprocity; Eights accelerate craft or speed; and Tens close cycles completely before renewal starts.",
      "Above the tens sit four Court Cards. Pages embody curious learners or unexpected news, Knights rush outward with focused drive, Queens steward elemental wisdom intuitively from within, and Kings govern mature outward order. When any card lands reversed, check whether the theme is delayed, internalized silently, blocked by hesitation, or tipped slightly past healthy moderation.",
    ],
    faqs: [
      {
        question: "How many tarot cards are there?",
        answer:
          "A standard tarot deck has 78 cards: 22 Major Arcana trump cards tracing major life chapters from The Fool to The World, and 56 Minor Arcana cards split evenly across four elemental suits of 14 cards each.",
      },
      {
        question: "What does a reversed tarot card mean?",
        answer:
          "A reversed card usually softens, delays, blocks, or turns inward the upright archetype, signaling where energy feels internalized, resisted, or overdue for balanced adjustment rather than automatic doom.",
      },
      {
        question: "Which tarot deck are these meanings based on?",
        answer:
          "All meanings follow the classic 1909 Rider-Waite-Smith pictorial system illustrated by Pamela Colman Smith under Arthur Edward Waite, chosen for its clear narrative scenes across every pip card.",
      },
      {
        question: "How do the four Minor Arcana suits map to daily life?",
        answer:
          "Wands (Fire) track creativity, ambition, and courage; Cups (Water) trace relationships, intuition, and emotional depth; Swords (Air) dissect intellect, conflict, and candid truth; and Pentacles (Earth) anchor finances, physical health, craftsmanship, and steady security.",
      },
      {
        question: "Should beginners memorize keywords or read the card artwork first?",
        answer:
          "Always observe posture, color, gaze direction, and weather inside the illustration before consulting memorized keywords. Connecting visual cues directly to your spread question produces far sharper, less mechanical readings.",
      },
    ],
  },
  hi: {
    card1Paras: [
      "78-कार्ड डेक की संरचना समझने से रटने की आवश्यकता नहीं रहती। 22 मेजर आर्काना कार्ड जीवन के बड़े और गहरे अध्यायों (साहस, मोहभंग, नैतिक निर्णय, परिवर्तन और नवजीवन) को दर्शाते हैं। जब किसी रीडिंग में कई मेजर कार्ड आएं, तो समझें कि यह सामान्य दिनचर्या नहीं बल्कि जीवन का एक महत्वपूर्ण मोड़ है।",
      "इसके विपरीत, 56 माइनर आर्काना कार्ड चार तत्वों के ज़रिए दैनिक जीवन की बारीकियां दिखाते हैं: वैंड्स (अग्नि) उत्साह व पहल, कप्स (जल) रिश्ते व भावनाएं, स्वॉर्ड्स (वायु) विचार व स्पष्ट सत्य, और पेंटाकल्स (पृथ्वी) धन, काम व स्वास्थ्य को दर्शाते हैं।",
    ],
    card2Paras: [
      "हर माइनर सूट में ऐस (1) से 10 तक के अंक दस-चरणीय यात्रा बताते हैं: ऐस नई संभावना देता है, दो संतुलन साधता है, पांच अचानक चुनौती परखता है, छह सामंजस्य लौटाता है, आठ गति बढ़ाता है और दस एक चक्र को पूर्ण कर नई शुरुआत का रास्ता खोलता है।",
      "दस से ऊपर चार कोर्ट कार्ड आते हैं: पेज जिज्ञासु शुरुआत व संदेश, नाइट तेज़ कर्म, क्वीन आंतरिक समझ व संतुलन, और किंग परिपक्व नेतृत्व दिखाते हैं। जब कोई कार्ड उल्टा (Reversed) आए, तो देखें कि क्या ऊर्जा में देरी है, आंतरिक संकोच है या अतिरेक को संतुलित करने की जरूरत है।",
    ],
    faqs: [
      {
        question: "टैरो डेक में कुल कितने कार्ड होते हैं?",
        answer:
          "मानक टैरो डेक में 78 कार्ड होते हैं: 22 मेजर आर्काना कार्ड (द फूल से द वर्ल्ड तक) और चार तत्वों के 14-14 कार्डों वाले 56 माइनर आर्काना कार्ड।",
      },
      {
        question: "उल्टे (Reversed) टैरो कार्ड का क्या अर्थ होता है?",
        answer:
          "उल्टा कार्ड सीधे कार्ड की ऊर्जा में देरी, आंतरिक रुकावट या आत्म-समीक्षा की आवश्यकता को दिखाता है, न कि किसी अशुभ घटना को।",
      },
      {
        question: "ये सभी अर्थ किस टैरो डेक पर आधारित हैं?",
        answer:
          "ये व्याख्याएं क्लासिक 1909 राइडर-वेट-स्मिथ प्रणाली पर आधारित हैं, जो अपनी स्पष्ट चित्रात्मक कथाओं के लिए विश्वभर में प्रसिद्ध है।",
      },
      {
        question: "माइनर आर्काना के चार सूट दैनिक जीवन से कैसे जुड़ते हैं?",
        answer:
          "वैंड्स रचनात्मक ऊर्जा व महत्वाकांक्षा, कप्स भावनाओं व रिश्तों, स्वॉर्ड्स विचारों व निर्णय, तथा पेंटाकल्स धन, कार्य और स्वास्थ्य का प्रतिनिधित्व करते हैं।",
      },
      {
        question: "शुरुआती लोगों को कीवर्ड रटने चाहिए या कार्ड का चित्र देखना चाहिए?",
        answer:
          "हमेशा पहले कार्ड के रंग, मुद्रा और प्रतीकों को ध्यान से देखें, फिर उन्हें अपने प्रश्न और कीवर्ड से जोड़ें—इससे रीडिंग अधिक स्वाभाविक और सटीक बनती है।",
      },
    ],
  },
  hinglish: {
    card1Paras: [
      "78-card deck ka structure samajh lene se aapko meanings ratne nahi padte. 22 Major Arcana cards life ke bade chapters aur turning points (himmat, badlav, decision) dikhate hain. Jab spread mein kai Major cards aayein toh woh ek bada life crossroads hota hai.",
      "Wahin 56 Minor Arcana cards rozana ki life ko 4 elements mein dikhate hain: Wands (Fire) action aur passion, Cups (Water) pyaar aur feelings, Swords (Air) thoughts aur truth, aur Pentacles (Earth) paisa, kaam aur health.",
    ],
    card2Paras: [
      "Har Minor suit mein Ace se 10 tak ke numbers ek 10-step story batate hain: Ace nayi shuruaat, Two balance, Five disruption aur test, Six harmony, Eight speed aur Ten kisi cycle ki completion dikhata hai.",
      "Tens ke upar 4 Court Cards hote hain: Page naya learner ya khabar, Knight tez action, Queen inner wisdom aur King mature leadership. Reversed card aane par check karein ki kya woh energy delayed hai, ruki hui hai ya thodi over-balanced hai.",
    ],
    faqs: [
      {
        question: "Ek tarot deck mein kitne cards hote hain?",
        answer:
          "Standard tarot deck mein 78 cards hote hain: 22 Major Arcana (The Fool se The World) aur 56 Minor Arcana (4 suits × 14 cards).",
      },
      {
        question: "Reversed tarot card ka matlab kya hota hai?",
        answer:
          "Reversed card usually upright energy ke delay, internal block ya adjustment ki zaroorat ko dikhata hai, na ki kisi bure shakun ko.",
      },
      {
        question: "Yeh meanings kis tarot deck par based hain?",
        answer:
          "Sabhi meanings classic 1909 Rider-Waite-Smith system par based hain jiske har card mein clear visual scenes hote hain.",
      },
      {
        question: "Chaar Minor suits daily life mein kya dikhate hain?",
        answer:
          "Wands passion aur action, Cups feelings aur love, Swords logic aur truth, aur Pentacles money, career aur health ko show karte hain.",
      },
      {
        question: "Keywords yaad karein ya pehle card ki artwork dekhein?",
        answer:
          "Hamesha pehle card ke colors, expressions aur symbols dekhein aur phir unhe apne sawaal se connect karein.",
      },
    ],
  },
  bn: {
    card1Paras: [
      "৭৮টি কার্ডের কাঠামো বুঝলে অর্থ মুখস্থ করার প্রয়োজন কমে যায়। ২২টি মেজর আরকানা কার্ড জীবনের বড় মোড় ও গভীর পরিবর্তন তুলে ধরে। স্প্রেডে একাধিক মেজর কার্ড আসা মানেই বড় কোনো জীবন-অধ্যায় চলছে।",
      "অন্যদিকে ৫৬টি মাইনর আরকানা কার্ড চারটি তত্ত্বের মাধ্যমে দৈনন্দিন অভিজ্ঞতা দেখায়: ওয়ান্ডস (অগ্নি) উদ্যোগ ও সৃজনশীলতা, কাপস (জল) সম্পর্ক ও আবেগ, সোর্ডস (বায়ু) চিন্তা ও সত্য এবং পেন্টাকলস (পৃথিবী) অর্থ ও কর্মজীবন।",
    ],
    card2Paras: [
      "প্রতিটি মাইনর স্যুটে এস থেকে ১০ পর্যন্ত কার্ড ধারাবাহিক ১০ ধাপের গল্প বলে—এস শুরু, পাঁচ চ্যালেঞ্জ, আট গতি এবং দশ পূর্ণতা নির্দেশ করে।",
      "কোর্ট কার্ডগুলোর মধ্যে পেজ কৌতূহল ও বার্তা, নাইট দ্রুত পদক্ষেপ, কুইন অন্তর্জ্ঞান এবং কিং পরিপক্ব নেতৃত্ব বোঝায়। উল্টো কার্ড এলে শক্তির বিলম্ব বা অভ্যন্তরীণ দ্বিধার দিকে নজর দিন।",
    ],
    faqs: [
      {
        question: "ট্যারো ডেকে মোট কতটি কার্ড থাকে?",
        answer: "মোট ৭৮টি কার্ড: ২২টি মেজর আরকানা এবং চারটি স্যুটের ৫৬টি মাইনর আরকানা।",
      },
      {
        question: "উল্টো ট্যারো কার্ডের অর্থ কী?",
        answer: "উল্টো কার্ড সাধারণত শক্তির বিলম্ব, বাধা বা অভ্যন্তরীণ প্রতিফলন নির্দেশ করে।",
      },
      {
        question: "এই অর্থগুলো কোন ডেকের ওপর ভিত্তি করে তৈরি?",
        answer: "সব অর্থ ঐতিহ্যবাহী ১৯০৯ সালের রাইডার-ওয়েট-স্মিথ চিত্রপদ্ধতি অনুসরণ করে লেখা।",
      },
      {
        question: "চারটি মাইনর স্যুট দৈনন্দিন জীবনে কী বোঝায়?",
        answer: "ওয়ান্ডস কর্মশক্তি, কাপস আবেগ, সোর্ডস বুদ্ধিবৃত্তি এবং পেন্টাকলস অর্থ ও বস্তুগত স্থিতি বোঝায়।",
      },
      {
        question: "নতুনদের কি শব্দ মুখস্থ করা উচিত না ছবি দেখা উচিত?",
        answer: "প্রথমে কার্ডের ছবি, রঙ ও ভঙ্গি পর্যবেক্ষণ করে তারপর প্রশ্নের সাথে মূল শব্দ যুক্ত করাই সেরা পদ্ধতি।",
      },
    ],
  },
  te: {
    card1Paras: [
      "78-కార్డుల డెక్ నిర్మాణాన్ని అర్థం చేసుకుంటే బట్టీ పట్టాల్సిన అవసరం ఉండదు. 22 మేజర్ ఆర్కానా కార్డులు జీవితంలోని ప్రధాన మలుపులను చూపిస్తాయి. స్ప్రెడ్‌లో ఎక్కువ మేజర్ కార్డులు వస్తే అది సాధారణ విషయం కాదని, కీలక దశ అని అర్థం.",
      "56 మైనర్ ఆర్కానా కార్డులు నాలుగు తత్వాల ద్వారా రోజువారీ జీవితాన్ని చూపుతాయి: వాండ్స్ (అగ్ని) ఉత్సాహం, కప్స్ (జలం) సంబంధాలు, స్వోర్డ్స్ (వాయువు) ఆలోచనలు మరియు పెంటకిల్స్ (భూమి) డబ్బు & ఆరోగ్యం.",
    ],
    card2Paras: [
      "ప్రతి సూట్‌లో ఏస్ నుండి 10 వరకు సంఖ్యలు పది దశల ప్రయాణాన్ని చూపుతాయి: ఏస్ ఆరంభం, ఐదు సవాలు, ఎనిమిది వేగం మరియు పది ఒక చక్రం ముగింపును సూచిస్తాయి.",
      "కోర్టు కార్డులలో పేజ్ కొత్త వార్త, నైట్ వేగవంతమైన చర్య, క్వీన్ అంతర్గత జ్ఞానం మరియు కింగ్ పరిపక్వ నాయకత్వాన్ని సూచిస్తారు. తలకిందుల కార్డు వచ్చినప్పుడు ఆలస్యం లేదా ఆలోచనాత్మక సంయమనం అవసరమని గుర్తించండి.",
    ],
    faqs: [
      {
        question: "మొత్తం ఎన్ని టారో కార్డులు ఉంటాయి?",
        answer: "ప్రామాణిక డెక్‌లో 78 కార్డులు ఉంటాయి: 22 మేజర్ ఆర్కానా మరియు 56 మైనర్ ఆర్కానా.",
      },
      {
        question: "తలకిందుల టారో కార్డు అర్థం ఏమిటి?",
        answer: "తలకిందుల కార్డు ఆలస్యం, అంతర్గత ఆలోచన లేదా శక్తి అడ్డంకిని సూచిస్తుంది.",
      },
      {
        question: "ఈ అర్థాలు ఏ డెక్ ఆధారంగా ఉన్నాయి?",
        answer: "ఇవన్నీ క్లాసిక్ 1909 రైడర్-వెయిట్-స్మిత్ చిత్ర విధానంపై ఆధారపడి ఉన్నాయి.",
      },
      {
        question: "నాలుగు మైనర్ సూట్లు రోజువారీ జీవితానికి ఎలా వర్తిస్తాయి?",
        answer: "వాండ్స్ చర్య, కప్స్ భావాలు, స్వోర్డ్స్ ఆలోచన మరియు పెంటకిల్స్ డబ్బు & పనిని సూచిస్తాయి.",
      },
      {
        question: "ముందుగా కీవర్డ్స్ చదవాలా లేక కార్డ్ చిత్రం చూడాలా?",
        answer: "ముందు కార్డ్‌లోని రంగులు, భంగిమ మరియు చిహ్నాలను గమనించి ఆపై మీ ప్రశ్నతో కీవర్డ్స్‌ను కలపండి.",
      },
    ],
  },
  mr: {
    card1Paras: [
      "७८ कार्डांच्या डेकची रचना समजून घेतल्यास अर्थ पाठ करण्याची गरज भासत नाही. २२ मेजर आर्काना कार्डे आयुष्यातील मोठी वळणे आणि महत्त्वाचे टप्पे दाखवतात.",
      "५६ मायनर आर्काना कार्डे चार तत्त्वांद्वारे रोजचे अनुभव दर्शवतात: वँड्स (अग्नी) कृती व उत्साह, कप्स (जल) भावना व नाती, स्वॉर्ड्स (वायू) विचार व सत्य, आणि पेंटॅकल्स (पृथ्वी) पैसा व स्थैर्य.",
    ],
    card2Paras: [
      "प्रत्येक मायनर सूटमध्ये एक्का ते १० ही कार्डे दहा टप्प्यांची गोष्ट सांगतात—एक्का नवी सुरुवात, पाच परीक्षा, आठ वेग आणि दहा चक्र समाप्ती दर्शवते.",
      "कोर्ट कार्डांपैकी पेज नवे शिकणे, नाइट वेगवान कृती, क्वीन अंतर्ज्ञान आणि किंग परिपक्व नेतृत्व दाखवतात. उलटे कार्ड आल्यास विलंब किंवा अंतर्मुख होण्याची गरज लक्षात घ्या.",
    ],
    faqs: [
      {
        question: "टॅरो डेकमध्ये एकूण किती कार्डे असतात?",
        answer: "एकूण ७८ कार्डे असतात: २२ मेजर आर्काना आणि ५६ मायनर आर्काना.",
      },
      {
        question: "उलट्या टॅरो कार्डचा अर्थ काय?",
        answer: "उलटे कार्ड अडथळा, विलंब किंवा स्वतःच्या आत डोकावून पाहण्याची गरज दर्शवते.",
      },
      {
        question: "हे अर्थ कोणत्या डेकवर आधारित आहेत?",
        answer: "सर्व अर्थ १९०९ च्या प्रसिद्ध रायडर-वेट-स्मिथ चित्रपद्धतीवर आधारित आहेत.",
      },
      {
        question: "चार मायनर सूट दैनंदिन जीवनाशी कसे जोडलेले आहेत?",
        answer: "वँड्स कृती, कप्स भावना, स्वॉर्ड्स विचार आणि पेंटॅकल्स पैसा व कामाशी जोडलेले आहेत.",
      },
      {
        question: "कीवर्ड पाठ करावेत की आधी चित्र पहावे?",
        answer: "प्रथम कार्डमधील रंग, हावभाव आणि चिन्हे नीट पहा आणि नंतर प्रश्नाशी जोडा.",
      },
    ],
  },
  ta: {
    card1Paras: [
      "78 அட்டைகளின் அமைப்பைப் புரிந்துகொண்டால் பொருள்களை மனப்பாடம் செய்ய வேண்டியதில்லை. 22 மேஜர் ஆர்கானா அட்டைகள் வாழ்க்கையின் முக்கிய திருப்புமுனைகளைக் காட்டுகின்றன.",
      "56 மைனர் ஆர்கானா அட்டைகள் நான்கு பூதங்களின் வழியாக அன்றாட நிகழ்வுகளைக் காட்டுகின்றன: வாண்ட்ஸ் (நெருப்பு) செயல், கப்ஸ் (நீர்) உணர்வு, ஸ்வோர்ட்ஸ் (காற்று) சிந்தனை, பென்டக்கிள்ஸ் (நிலம்) பொருள் வளம்.",
    ],
    card2Paras: [
      "ஒவ்வொரு வகையிலும் ஏஸ் முதல் 10 வரையிலான எண்கள் பத்து படிநிலைகளைக் காட்டுகின்றன: ஏஸ் தொடக்கம், ஐந்து சவால், எட்டு வேகம், பத்து நிறைவு.",
      "கோர்ட் அட்டைகளில் பேஜ் புதிய செய்தி, நைட் விரைவான செயல், குயின் உள் ஞானம் மற்றும் கிங் முதிர்ந்த தலைமை ஆகியவற்றைக் குறிக்கின்றன. தலைகீழ் அட்டை தாமதம் அல்லது சிந்தனையைக் காட்டுகிறது.",
    ],
    faqs: [
      {
        question: "மொத்தம் எத்தனை டாரோட் அட்டைகள் உள்ளன?",
        answer: "மொத்தம் 78 அட்டைகள்: 22 மேஜர் ஆர்கானா மற்றும் 56 மைனர் ஆர்கானா.",
      },
      {
        question: "தலைகீழ் அட்டையின் பொருள் என்ன?",
        answer: "அது தாமதம், தடுக்கப்பட்ட ஆற்றல் அல்லது உள் சிந்தனையைக் குறிக்கிறது.",
      },
      {
        question: "இந்தப் பொருள்கள் எந்தத் தொகுப்பை அடிப்படையாகக் கொண்டவை?",
        answer: "1909 ரைடர்-வெயிட்-ஸ்மித் பாரம்பரிய சித்திர முறையை அடிப்படையாகக் கொண்டவை.",
      },
      {
        question: "நான்கு மைனர் வகைகளும் அன்றாட வாழ்வை எப்படிக் காட்டுகின்றன?",
        answer: "வாண்ட்ஸ் முயற்சி, கப்ஸ் உறவுகள், ஸ்வோர்ட்ஸ் சிந்தனை மற்றும் பென்டக்கிள்ஸ் நிதியை குறிக்கின்றன.",
      },
      {
        question: "முதலில் வார்த்தைகளைப் படிக்க வேண்டுமா அல்லது படத்தைப் பார்க்க வேண்டுமா?",
        answer: "எப்போதும் முதலில் படத்தின் வண்ணம் மற்றும் காட்சிகளைக் கவனித்துப் பின் கேள்வியுடன் இணைக்கவும்.",
      },
    ],
  },
  gu: {
    card1Paras: [
      "૭૮ કાર્ડની રચના સમજવાથી અર્થ ગોખવાની જરૂર રહેતી નથી. ૨૨ મેજર આર્કાના કાર્ડ જીવનના મોટા વળાંકો અને ઊંડા અધ્યાયો દર્શાવે છે.",
      "૫૬ માઇનર આર્કાના કાર્ડ ચાર તત્વો દ્વારા દૈનિક અનુભવો બતાવે છે: વેન્ડ્સ (અગ્નિ) ઉત્સાહ, કપ્સ (જળ) લાગણી, સ્વોર્ડ્સ (વાયુ) વિચાર અને પેન્ટાકલ્સ (પૃથ્વી) ધન અને કાર્ય.",
    ],
    card2Paras: [
      "દરેક સૂટમાં એસથી ૧૦ સુધીના કાર્ડ દસ તબક્કાની વાર્તા કહે છે—એસ નવી શરૂઆત, પાંચ પડકાર, આઠ ગતિ અને દસ ચક્રની પૂર્ણતા બતાવે છે.",
      "કોર્ટ કાર્ડમાં પેજ નવી શીખ, નાઇટ ઝડપી પગલું, ક્વીન આંતરિક સમજ અને કિંગ પરિપક્વ નેતૃત્વ દર્શાવે છે. ઊંધું કાર્ડ આવે ત્યારે વિલંબ અથવા આત્મનિરીક્ષણની જરૂર સમજો.",
    ],
    faqs: [
      {
        question: "ટેરો ડેકમાં કુલ કેટલા કાર્ડ હોય છે?",
        answer: "કુલ ૭૮ કાર્ડ: ૨૨ મેજર આર્કાના અને ૫૬ માઇનર આર્કાના.",
      },
      {
        question: "ઊંધા ટેરો કાર્ડનો અર્થ શું થાય?",
        answer: "ઊંધું કાર્ડ અવરોધ, વિલંબ અથવા અંદરથી સમજવાની જરૂરિયાત દર્શાવે છે.",
      },
      {
        question: "આ અર્થો કયા ડેક પર આધારિત છે?",
        answer: "બધા અર્થો ૧૯૦૯ ની ક્લાસિક રાઇડર-વેઇટ-સ્મિથ ચિત્રપદ્ધતિ પર આધારિત છે.",
      },
      {
        question: "ચાર માઇનર સૂટ રોજિંદા જીવન સાથે કેવી રીતે જોડાય છે?",
        answer: "વેન્ડ્સ ક્રિયા, કપ્સ લાગણી, સ્વોર્ડ્સ વિચાર અને પેન્ટાકલ્સ નાણાં અને સ્વાસ્થ્ય સાથે જોડાયેલા છે.",
      },
      {
        question: "કીવર્ડ્સ યાદ કરવા કે પહેલા ચિત્ર જોવું?",
        answer: "હંમેશા પહેલા કાર્ડનું ચિત્ર અને પ્રતીકો જુઓ અને પછી પ્રશ્ન સાથે જોડો.",
      },
    ],
  },
  kn: {
    card1Paras: [
      "78 ಕಾರ್ಡ್‌ಗಳ ವಿನ್ಯಾಸವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡರೆ ಅರ್ಥಗಳನ್ನು ಕಂಠಪಾಠ ಮಾಡಬೇಕಾಗಿಲ್ಲ. 22 ಮೇಜರ್ ಅರ್ಕಾನಾ ಕಾರ್ಡ್‌ಗಳು ಜೀವನದ ದೊಡ್ಡ ತಿರುವುಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ.",
      "56 ಮೈನರ್ ಅರ್ಕಾನಾ ಕಾರ್ಡ್‌ಗಳು ನಾಲ್ಕು ತತ್ವಗಳ ಮೂಲಕ ದೈನಂದಿನ ಬದುಕನ್ನು ತೋರಿಸುತ್ತವೆ: ವಾಂಡ್ಸ್ (ಅಗ್ನಿ) ಕ್ರಿಯೆ, ಕಪ್ಸ್ (ಜಲ) ಭಾವನೆ, ಸ್ವೋರ್ಡ್ಸ್ (ವಾಯು) ಚಿಂತನೆ ಮತ್ತು ಪೆಂಟಕಲ್ಸ್ (ಭೂಮಿ) ಆರ್ಥಿಕ ಸ್ಥಿತಿ.",
    ],
    card2Paras: [
      "ಪ್ರತಿ ಸೂಟ್‌ನಲ್ಲಿ ಏಸ್‌ನಿಂದ 10 ರವರೆಗಿನ ಸಂಖ್ಯೆಗಳು ಹತ್ತು ಹಂತಗಳನ್ನು ತೋರಿಸುತ್ತವೆ; ಕೋರ್ಟ್ ಕಾರ್ಡ್‌ಗಳಲ್ಲಿ ಪೇಜ್ ಕುತೂಹಲ, ನೈಟ್ ವೇಗ, ಕ್ವೀನ್ ಒಳನೋಟ ಮತ್ತು ಕಿಂಗ್ ಪ್ರಬುದ್ಧ ನಾಯಕತ್ವವನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತಾರೆ.",
      "ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್ ಬಂದಾಗ ಆ ಶಕ್ತಿ ವಿಳಂಬವಾಗಿದೆ ಅಥವಾ ಆಂತರಿಕವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕಾಗಿದೆ ಎಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
    ],
    faqs: [
      {
        question: "ಒಟ್ಟು ಎಷ್ಟು ಟ್ಯಾರೋ ಕಾರ್ಡ್‌ಗಳಿವೆ?",
        answer: "ಪ್ರಮಾಣಿತ ಡೆಕ್‌ನಲ್ಲಿ 78 ಕಾರ್ಡ್‌ಗಳಿವೆ: 22 ಮೇಜರ್ ಅರ್ಕಾನಾ ಮತ್ತು 56 ಮೈನರ್ ಅರ್ಕಾನಾ.",
      },
      {
        question: "ತಲೆಕೆಳಗಾದ ಟ್ಯಾರೋ ಕಾರ್ಡ್‌ನ ಅರ್ಥವೇನು?",
        answer: "ಇದು ವಿಳಂಬ, ಆಂತರಿಕ ತಡೆ ಅಥವಾ ಸಮತೋಲನದ ಅಗತ್ಯವನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
      },
      {
        question: "ಈ ಅರ್ಥಗಳು ಯಾವ ಡೆಕ್ ಆಧರಿಸಿವೆ?",
        answer: "ಎಲ್ಲಾ ಅರ್ಥಗಳು 1909 ರ ರೈಡರ್-ವೈಟ್-ಸ್ಮಿತ್ ಚಿತ್ರ ಪದ್ಧತಿಯನ್ನು ಆಧರಿಸಿವೆ.",
      },
      {
        question: "ನಾಲ್ಕು ಮೈನರ್ ಸೂಟ್‌ಗಳು ದೈನಂದಿನ ಬದುಕಿಗೆ ಹೇಗೆ ಸಂಬಂಧಿಸಿವೆ?",
        answer: "ವಾಂಡ್ಸ್ ಉತ್ಸಾಹ, ಕಪ್ಸ್ ಪ್ರೀತಿ, ಸ್ವೋರ್ಡ್ಸ್ ಬುದ್ಧಿ ಮತ್ತು ಪೆಂಟಕಲ್ಸ್ ಹಣ & ವೃತ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತವೆ.",
      },
      {
        question: "ಕೀವರ್ಡ್‌ಗಳನ್ನು ಕಲಿಯಬೇಕೋ ಅಥವಾ ಚಿತ್ರವನ್ನು ನೋಡಬೇಕೋ?",
        answer: "ಮೊದಲು ಕಾರ್ಡ್‌ನ ಚಿತ್ರ ಮತ್ತು ಬಣ್ಣಗಳನ್ನು ಗಮನಿಸಿ ನಂತರ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಹೊಂದಿಸಿ ಓದಿ.",
      },
    ],
  },
  ml: {
    card1Paras: [
      "78 കാർഡുകളുടെ ഘടന മനസ്സിലാക്കിയാൽ അർത്ഥങ്ങൾ കാണാതെ പഠിക്കേണ്ടി വരില്ല. 22 മേജർ അർക്കാന കാർഡുകൾ ജീവിതത്തിലെ വലിയ വഴിത്തിരിവുകളെ സൂചിപ്പിക്കുന്നു.",
      "56 മൈനർ അർക്കാന കാർഡുകൾ നാല് തത്വങ്ങളിലൂടെ ദൈനംദിന അനുഭവങ്ങൾ കാണിക്കുന്നു: വാണ്ട്സ് (അഗ്നി) പ്രവൃത്തി, കപ്പ്സ് (ജലം) വികാരം, സ്വോർഡ്സ് (വായു) ചിന്ത, പെന്റക്കിൾസ് (ഭൂമി) സാമ്പത്തികം.",
    ],
    card2Paras: [
      "ഓരോ സ്യൂട്ടിലും ഏസ് മുതൽ 10 വരെയുള്ള കാർഡുകൾ പത്ത് ഘട്ടങ്ങളെ വിവരിക്കുന്നു; പേജ്, നൈറ്റ്, ക്വീൻ, കിംഗ് എന്നിവ വ്യക്തിത്വ സ്വഭാവങ്ങളെ കാണിക്കുന്നു. തലതിരിഞ്ഞ കാർഡുകൾ താമസമോ ആത്മപരിശോധനയോ സൂചിപ്പിക്കുന്നു.",
      "കാർഡുകൾ വായിക്കുമ്പോൾ എല്ലായ്പ്പോഴും ചിത്രത്തിലെ ചിഹ്നങ്ങളെയും നിങ്ങളുടെ ചോദ്യത്തെയും ഒരുമിച്ച് ബന്ധിപ്പിക്കുക.",
    ],
    faqs: [
      {
        question: "ആകെ എത്ര ടാരോ കാർഡുകളുണ്ട്?",
        answer: "ഒരു സാധാരണ ഡെക്കിൽ 78 കാർഡുകളുണ്ട്: 22 മേജർ അർക്കാനയും 56 മൈനർ അർക്കാനയും.",
      },
      {
        question: "തലതിരിഞ്ഞ ടാരോ കാർഡിന്റെ അർത്ഥമെന്താണ്?",
        answer: "അത് സാധാരണയായി താമസമോ തടസ്സമോ ആന്തരിക ചിന്തയോ സൂചിപ്പിക്കുന്നു.",
      },
      {
        question: "ഈ അർത്ഥങ്ങൾ ഏത് ഡെക്കിനെ അടിസ്ഥാനമാക്കിയാണ്?",
        answer: "1909-ലെ ക്ലാസിക് റൈഡർ-വെയ്റ്റ്-സ്മിത്ത് സമ്പ്രദായത്തെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്.",
      },
      {
        question: "നാല് മൈനർ സ്യൂട്ടുകൾ ജീവിതത്തിൽ എന്ത് സൂചിപ്പിക്കുന്നു?",
        answer: "വാണ്ട്സ് കർമ്മശക്തി, കപ്പ്സ് ബന്ധങ്ങൾ, സ്വോർഡ്സ് ചിന്തകൾ, പെന്റക്കിൾസ് പണവും ജോലിയും കാണിക്കുന്നു.",
      },
      {
        question: "കീവേഡുകൾ പഠിക്കണോ അതോ ചിത്രം ശ്രദ്ധിക്കണോ?",
        answer: "ആദ്യം കാർഡിലെ ചിത്രവും നിറങ്ങളും ശ്രദ്ധിച്ച ശേഷം ചോദ്യവുമായി യോജിപ്പിച്ച് വായിക്കുക.",
      },
    ],
  },
  pa: {
    card1Paras: [
      "78-ਕਾਰਡ ਡੈੱਕ ਦੀ ਬਣਤਰ ਸਮਝਣ ਨਾਲ ਅਰਥ ਰੱਟਣ ਦੀ ਲੋੜ ਨਹੀਂ ਪੈਂਦੀ। 22 ਮੇਜਰ ਆਰਕਾਨਾ ਕਾਰਡ ਜੀਵਨ ਦੇ ਵੱਡੇ ਮੋੜ ਦਿਖਾਉਂਦੇ ਹਨ।",
      "56 ਮਾਈਨਰ ਆਰਕਾਨਾ ਕਾਰਡ ਚਾਰ ਤੱਤਾਂ ਰਾਹੀਂ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦਿਖਾਉਂਦੇ ਹਨ: ਵੈਂਡਸ (ਅੱਗ) ਕਾਰਜ, ਕੱਪਸ (ਪਾਣੀ) ਭਾਵਨਾ, ਸਵੋਰਡਸ (ਹਵਾ) ਵਿਚਾਰ ਅਤੇ ਪੈਂਟਾਕਲਸ (ਧਰਤੀ) ਪੈਸਾ ਤੇ ਕੰਮ।",
    ],
    card2Paras: [
      "ਹਰ ਸੂਟ ਵਿੱਚ ਏਸ ਤੋਂ 10 ਤੱਕ ਦੇ ਅੰਕ ਦਸ ਪੜਾਅ ਦਿਖਾਉਂਦੇ ਹਨ, ਅਤੇ ਕੋਰਟ ਕਾਰਡ (ਪੇਜ, ਨਾਈਟ, ਕੁਈਨ, ਕਿੰਗ) ਲੋਕਾਂ ਅਤੇ ਸੁਭਾਅ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ। ਉਲਟਾ ਕਾਰਡ ਆਉਣ 'ਤੇ ਦੇਰੀ ਜਾਂ ਆਤਮ-ਚਿੰਤਨ ਵੱਲ ਧਿਆਨ ਦਿਓ।",
      "ਕਾਰਡਾਂ ਨੂੰ ਪੜ੍ਹਦੇ ਸਮੇਂ ਹਮੇਸ਼ਾ ਤਸਵੀਰ ਅਤੇ ਆਪਣੇ ਸਵਾਲ ਨੂੰ ਇਕੱਠੇ ਜੋੜ ਕੇ ਸਮਝੋ।",
    ],
    faqs: [
      {
        question: "ਟੈਰੋ ਡੈੱਕ ਵਿੱਚ ਕਿੰਨੇ ਕਾਰਡ ਹੁੰਦੇ ਹਨ?",
        answer: "ਕੁੱਲ 78 ਕਾਰਡ: 22 ਮੇਜਰ ਆਰਕਾਨਾ ਅਤੇ 56 ਮਾਈਨਰ ਆਰਕਾਨਾ।",
      },
      {
        question: "ਉਲਟੇ ਟੈਰੋ ਕਾਰਡ ਦਾ ਕੀ ਅਰਥ ਹੈ?",
        answer: "ਇਹ ਆਮ ਤੌਰ 'ਤੇ ਦੇਰੀ, ਰੁਕਾਵਟ ਜਾਂ ਅੰਦਰੂਨੀ ਸੋਚ ਦਾ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ।",
      },
      {
        question: "ਇਹ ਅਰਥ ਕਿਸ ਡੈੱਕ 'ਤੇ ਅਧਾਰਤ ਹਨ?",
        answer: "ਇਹ ਸਾਰੇ 1909 ਦੇ ਰਾਈਡਰ-ਵੇਟ-ਸਮਿਥ ਸਿਸਟਮ 'ਤੇ ਅਧਾਰਤ ਹਨ।",
      },
      {
        question: "ਚਾਰ ਮਾਈਨਰ ਸੂਟ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਨਾਲ ਕਿਵੇਂ ਜੁੜੇ ਹਨ?",
        answer: "ਵੈਂਡਸ ਉਤਸ਼ਾਹ, ਕੱਪਸ ਰਿਸ਼ਤੇ, ਸਵੋਰਡਸ ਵਿਚਾਰ ਅਤੇ ਪੈਂਟਾਕਲਸ ਪੈਸੇ ਤੇ ਸਿਹਤ ਨਾਲ ਜੁੜੇ ਹਨ।",
      },
      {
        question: "ਕੀਵਰਡ ਯਾਦ ਕਰੀਏ ਜਾਂ ਪਹਿਲਾਂ ਤਸਵੀਰ ਦੇਖੀਏ?",
        answer: "ਪਹਿਲਾਂ ਤਸਵੀਰ ਦੇ ਰੰਗ ਤੇ ਚਿੰਨ੍ਹ ਦੇਖੋ ਅਤੇ ਫਿਰ ਆਪਣੇ ਸਵਾਲ ਨਾਲ ਜੋੜੋ।",
      },
    ],
  },
  or: {
    card1Paras: [
      "୭୮-କାର୍ଡ ଡେକ୍‌ର ଗଠନ ବୁଝିଲେ ଅର୍ଥ ଘୋଷିବାକୁ ପଡ଼େ ନାହିଁ। ୨୨ଟି ମେଜର ଆର୍କାନା କାର୍ଡ ଜୀବନର ବଡ଼ ମୋଡ଼ ଦର୍ଶାଏ।",
      "୫୬ଟି ମାଇନର ଆର୍କାନା କାର୍ଡ ଚାରୋଟି ତତ୍ତ୍ୱ ମାଧ୍ୟମରେ ଦୈନନ୍ଦିନ ଅନୁଭବ ଦେଖାଏ: ୱାଣ୍ଡସ୍ (ଅଗ୍ନି) କର୍ମ, କପ୍ସ (ଜଳ) ଭାବନା, ସ୍ୱର୍ଡସ୍ (ବାୟୁ) ଚିନ୍ତା ଏବଂ ପେଣ୍ଟାକଲ୍ସ (ପୃଥିବୀ) ଅର୍ଥ ଓ କାର୍ଯ୍ୟ।",
    ],
    card2Paras: [
      "ପ୍ରତି ସ୍ୟୁଟ୍‌ରେ ଏସ୍‌ରୁ ୧୦ ପର୍ଯ୍ୟନ୍ତ ସଂଖ୍ୟା ଦଶଟି ସୋପାନ ବୁଝାଏ ଏବଂ କୋର୍ଟ କାର୍ଡଗୁଡ଼ିକ ବ୍ୟକ୍ତିତ୍ୱ ଦର୍ଶାଏ। ଓଲଟା କାର୍ଡ ବିଳମ୍ବ ବା ଆତ୍ମଚିନ୍ତନର ସଙ୍କେତ ଦିଏ।",
      "ସର୍ବଦା ଚିତ୍ରର ପ୍ରତୀକଗୁଡ଼ିକୁ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ସହ ଯୋଡ଼ି ପଢ଼ନ୍ତୁ।",
    ],
    faqs: [
      {
        question: "ଟ୍ୟାରୋ ଡେକ୍‌ରେ କେତୋଟି କାର୍ଡ ଥାଏ?",
        answer: "ମୋଟ ୭୮ଟି କାର୍ଡ: ୨୨ଟି ମେଜର ଆର୍କାନା ଏବଂ ୫୬ଟି ମାଇନର ଆର୍କାନା।",
      },
      {
        question: "ଓଲଟା ଟ୍ୟାରୋ କାର୍ଡର ଅର୍ଥ କ'ଣ?",
        answer: "ଏହା ସାଧାରଣତଃ ବିଳମ୍ବ, ବାଧା ବା ଆଭ୍ୟନ୍ତରୀଣ ଚିନ୍ତାକୁ ସୂଚାଏ।",
      },
      {
        question: "ଏହି ଅର୍ଥଗୁଡ଼ିକ କେଉଁ ଡେକ୍ ଉପରେ ଆଧାରିତ?",
        answer: "ସମସ୍ତ ଅର୍ଥ ୧୯୦୯ର ରାଇଡର-ୱେଟ୍-ସ୍ମିଥ୍ ପ୍ରଣାଳୀ ଉପରେ ଆଧାରିତ।",
      },
      {
        question: "ଚାରୋଟି ମାଇନର ସ୍ୟୁଟ୍ ଦୈନନ୍ଦିନ ଜୀବନରେ କ'ଣ ସୂଚାଏ?",
        answer: "ୱାଣ୍ଡସ୍ ଉତ୍ସାହ, କପ୍ସ ସମ୍ପର୍କ, ସ୍ୱର୍ଡସ୍ ଚିନ୍ତା ଏବଂ ପେଣ୍ଟାକଲ୍ସ ଧନ ଓ ସ୍ୱାସ୍ଥ୍ୟ ସୂଚାଏ।",
      },
      {
        question: "ମୁଖ୍ୟ ଶବ୍ଦ ମନେ ରଖିବା ଉଚିତ ନା ଚିତ୍ର ଦେଖିବା ଉଚିତ?",
        answer: "ପ୍ରଥମେ ଚିତ୍ର ଓ ରଙ୍ଗ ଦେଖି ତା'ପରେ ପ୍ରଶ୍ନ ସହ ମିଳାଇ ପଢ଼ନ୍ତୁ।",
      },
    ],
  },
  as: {
    card1Paras: [
      "৭৮খন কাৰ্ডৰ গাঁথনি বুজিলে অৰ্থ মুখস্থ কৰাৰ প্ৰয়োজন নাথাকে। ২২খন মেজৰ আৰ্কানা কাৰ্ডে জীৱনৰ ডাঙৰ পৰিৱৰ্তনবোৰ দেখুৱায়।",
      "৫৬খন মাইনৰ আৰ্কানা কাৰ্ডে চাৰিটা তত্ত্বৰ জৰিয়তে দৈনন্দিন অভিজ্ঞতা প্ৰকাশ কৰে: ৱাণ্ডছ (অগ্নি) উদ্যোগ, কাপছ (জল) আৱেগ, ছৰ্ডছ (বায়ু) চিন্তা আৰু পেণ্টাকলছ (পৃথিৱী) ধন ও কৰ্ম।",
    ],
    card2Paras: [
      "প্ৰতিটো ছুইটত এছৰ পৰা ১০ লৈ সংখ্যাবোৰে দহটা স্তৰ বুজায় আৰু ক'ৰ্ট কাৰ্ডবোৰে ব্যক্তিত্ব দেখুৱায়। ওলোটা কাৰ্ডে বিলম্ব বা আত্মচিন্তন সূচায়।",
      "সদায় কাৰ্ডৰ ছবিৰ প্ৰতীকবোৰ আপোনাৰ প্ৰশ্নৰ সৈতে সংযোগ কৰি পঢ়ক।",
    ],
    faqs: [
      {
        question: "টেৰো ডেকত মুঠ কিমানখন কাৰ্ড থাকে?",
        answer: "মুঠ ৭৮খন কাৰ্ড: ২২খন মেজৰ আৰ্কানা আৰু ৫৬খন মাইনৰ আৰ্কানা।",
      },
      {
        question: "ওলোটা টেৰো কাৰ্ডৰ অৰ্থ কি?",
        answer: "ই সাধাৰণতে বিলম্ব, মানসিক বাধা বা ধৈৰ্যৰ প্ৰয়োজনীয়তা বুজায়।",
      },
      {
        question: "এই অৰ্থবোৰ কোন ডেকৰ ওপৰত ভিত্তি কৰি লিখা?",
        answer: "সকলো অৰ্থ ১৯০৯ চনৰ ৰাইডাৰ-ৱেইট-স্মিথ চিত্ৰপদ্ধতিৰ ওপৰত ভিত্তি কৰি লিখা।",
      },
      {
        question: "চাৰিটা মাইনৰ ছুইটে দৈনন্দিন জীৱনত কি বুজায়?",
        answer: "ৱাণ্ডছে কৰ্ম, কাপছে আৱেগ, ছৰ্ডছে চিন্তা আৰু পেণ্টাকলছে ধন ও স্বাস্থ্য বুজায়।",
      },
      {
        question: "শব্দ মুখস্থ কৰিব নে প্ৰথমে ছবিখন চাব?",
        answer: "প্ৰথমে কাৰ্ডৰ ছবি আৰু ৰং লক্ষ্য কৰি তাৰ পিছত প্ৰশ্নৰ সৈতে মিলাই পঢ়ক।",
      },
    ],
  },
};

export function getGuideVsFaqsLocale(lang: LocaleCode) {
  return (BEGINNERS_PROSE[lang] ?? BEGINNERS_PROSE.en).faqs;
}

export function getBeginnersProse(lang: LocaleCode): BeginnersProse {
  return BEGINNERS_PROSE[lang] ?? BEGINNERS_PROSE.en;
}

export function getSpreadsProse(lang: LocaleCode): SpreadsProse {
  return SPREADS_PROSE[lang] ?? SPREADS_PROSE.en;
}

export function getMeaningsProse(lang: LocaleCode): MeaningsProse {
  return MEANINGS_PROSE[lang] ?? MEANINGS_PROSE.en;
}
