import type { LocaleCode } from "./types";
import type { TarotCombinationProfile } from "@/data/tarot-combinations";
import type { YesNo } from "@/data/tarot";
import { getLocalizedCardNameBySlug, getLocalizedElement } from "./card-terms";
import { getLocalizedQuickCard } from "./tarot-quick";

type NonEnLocale = Exclude<LocaleCode, "en">;
type LMap<T = string> = Record<NonEnLocale, T>;

export interface LocalizedCombinationCopy {
  themeBadge: string;
  headline: string;
  quickSummary: string;
  elementalDynamic: string;
  combinedMeaning: string[];
  loveMeaning: string[];
  careerMeaning: string[];
  cardOfTheDayNote: string;
  yesNoLabel: string;
  yesNoExplanation: string;
  advice: string[];
}

const CURATED_THEME_BADGES: Record<string, LMap> = {
  "the-high-priestess-and-ten-of-swords": {
    hi: "अंतर्ज्ञानी समापन", hinglish: "Intuitive Closure", bn: "অন্তর্জ্ঞানী সমাপ্তি",
    te: "అంతర్దృష్టి ముగింపు", mr: "अंतर्ज्ञानी समाप्ती", ta: "உள்ளுணர்வு முடிவு",
    gu: "અંતઃસ્ફુરણા સમાપન", kn: "ಒಳನೋಟದ ಮುಕ್ತಾಯ", ml: "ഉൾക്കാഴ്ചയുള്ള സമാപ്തി",
    pa: "ਅੰਤਰ-ਗਿਆਨ ਸਮਾਪਤੀ", or: "ଅନ୍ତର୍ଜ୍ଞାନୀ ସମାପ୍ତି", as: "অন্তৰ্দৃষ্টিমূলক সমাপ্তি",
  },
  "the-high-priestess-and-the-lovers": {
    hi: "आत्मिक संरेखण", hinglish: "Soul Alignment", bn: "আত্মিক সমন্বয়",
    te: "ఆత్మ సంధానం", mr: "आत्मिक सुसंगती", ta: "ஆன்ம ஒத்திசைவு",
    gu: "આત્મિક સંવાદિતા", kn: "ಆತ್ಮದ ಹೊಂದಾಣಿಕೆ", ml: "ആത്മീയ യോജിപ്പ്",
    pa: "ਆਤਮਿਕ ਤਾਲਮੇਲ", or: "ଆତ୍ମିକ ସମନ୍ୱୟ", as: "আত্মিক সংহতি",
  },
  "the-high-priestess-and-justice": {
    hi: "अनावृत सत्य", hinglish: "Unvarnished Truth", bn: "অনাবৃত সত্য",
    te: "నిష్పక్షపాత సత్యం", mr: "निर्मळ सत्य", ta: "வெளிப்படையான உண்மை",
    gu: "નિખાલસ સત્ય", kn: "ನಿರ್ಮಲ ಸತ್ಯ", ml: "വ്യക്തമായ സത്യം",
    pa: "ਨਿਰਪੱਖ ਸੱਚ", or: "ନିର୍ମଳ ସତ୍ୟ", as: "নিৰ্মল সত্য",
  },
  "the-high-priestess-and-nine-of-swords": {
    hi: "रात्रि अंतर्ज्ञान", hinglish: "Sleepless Intuition", bn: "অনিদ্র অন্তর্জ্ঞান",
    te: "నిద్రలేని అంతర్దృష్టి", mr: "रात्रीचे अंतर्ज्ञान", ta: "இரவு உள்ளுணர்வு",
    gu: "રાત્રિ અંતઃસ્ફુરણા", kn: "ರಾತ್ರಿಯ ಒಳನೋಟ", ml: "രാത്രി ഉൾക്കാഴ്ച",
    pa: "ਰਾਤ ਦਾ ਅੰਤਰ-ਗਿਆਨ", or: "ରାତ୍ରି ଅନ୍ତର୍ଜ୍ଞାନ", as: "নিশাৰ অন্তৰ্দৃষ্টি",
  },
  "the-high-priestess-and-the-moon": {
    hi: "गहन अवचेतन", hinglish: "Deep Subconscious", bn: "গভীর অবচেতন",
    te: "లోతైన ఉపచేతన", mr: "सखोल अंतर्मन", ta: "ஆழ்மன ரகசியம்",
    gu: "ગહન અવચેતન", kn: "ಆಳವಾದ ಸುಪ್ತಮನಸ್ಸು", ml: "ആഴമേറിയ ഉപബോധমനസ്സ്",
    pa: "ਡੂੰਘਾ ਅਵਚੇਤਨ", or: "ଗଭୀର ଅବଚେତନ", as: "গভীৰ অৱচেতন",
  },
  "the-high-priestess-and-the-hermit": {
    hi: "पवित्र एकांत", hinglish: "Sacred Solitude", bn: "পবিত্র একাকীত্ব",
    te: "పవిత్ర ఏకాంతం", mr: "पवित्र एकांत", ta: "புனித தனிமை",
    gu: "પવિત્ર એકાંત", kn: "ಪವಿತ್ರ ಏಕಾಂತ", ml: "പവിത്രമായ ഏകാന്തത",
    pa: "ਪਵਿੱਤਰ ਇਕਾਂਤ", or: "ପବିତ୍ର ଏକାନ୍ତ", as: "পৱিত্ৰ একান্ত",
  },
  "the-high-priestess-and-the-magician": {
    hi: "विचार से सृजन", hinglish: "Thought Into Form", bn: "চিন্তা থেকে রূপদান",
    te: "ఆలోచన నుండి సృష్టి", mr: "विचारातून निर्मिती", ta: "சிந்தனையிலிருந்து செயல்",
    gu: "વિચારથી સર્જન", kn: "ಚಿಂತನೆಯಿಂದ ಸೃಷ್ಟಿ", ml: "ചിന്തയിൽ നിന്ന് സൃഷ്ടി",
    pa: "ਵਿਚਾਰ ਤੋਂ ਸਿਰਜਣਾ", or: "ଚିନ୍ତାରୁ ସୃଷ୍ଟି", as: "চিন্তাৰ পৰা সৃষ্টি",
  },
  "nine-of-swords-and-ten-of-swords": {
    hi: "मानसिक थकान का अंत", hinglish: "End of Mental Exhaustion", bn: "মানসিক ক্লান্তির সমাপ্তি",
    te: "మానసిక అలసట ముగింపు", mr: "मानसिक थकव्याचा शेवट", ta: "மனச்சோர்வின் முடிவு",
    gu: "માનસિક થાકનો અંત", kn: "ಮಾನಸಿಕ ಆಯಾಸದ ಅಂತ್ಯ", ml: "മാനസിക ക്ഷീണത്തിന്റെ അവസാനം",
    pa: "ਮਾਨਸਿਕ ਥਕਾਵਟ ਦਾ ਅੰਤ", or: "ମାନସିକ ଥକାପଣର ଅନ୍ତ", as: "মানসিক ক্লান্তিৰ অন্ত",
  },
  "ten-of-swords-and-the-sun": {
    hi: "भोर से पहले का अंधेरा", hinglish: "Darkest Before Dawn", bn: "ভোরের আগের অন্ধকার",
    te: "వేకువకు ముందు చీకటి", mr: "पहाटेपूर्वीचा अंधार", ta: "விடியலுக்கு முன் இருள்",
    gu: "સવાર પહેલાંનો અંધકાર", kn: "ಬೆಳಗಿನ ಮುನ್ನ ಕತ್ತಲೆ", ml: "പുലരിക്ക് മുമ്പുള്ള ഇരുട്ട്",
    pa: "ਸਵੇਰ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਹਨੇਰਾ", or: "ସକାଳ ପୂର୍ବର ଅନ୍ଧକାର", as: "পুৱতিৰ আগৰ আন্ধাৰ",
  },
  "ten-of-swords-and-the-star": {
    hi: "शांत पुनर्जीवन", hinglish: "Quiet Regeneration", bn: "শান্ত পুনরুজ্জীবন",
    te: "నిశ్శబ్ద పునరుజ్జీవనం", mr: "शांत पुनरुज्जीवन", ta: "அமைதியான புத்துயிர்",
    gu: "શાંત નવજીવન", kn: "ಶಾಂತ ಪುನರುಜ್ಜೀವನ", ml: "ശാന്തമായ പുനർജന്മം",
    pa: "ਸ਼ਾਂਤ ਪੁਨਰ-ਜੀਵਨ", or: "ଶାନ୍ତ ପୁନର୍ଜୀବନ", as: "শান্ত পুনৰ্জীৱন",
  },
  "ten-of-swords-and-death": {
    hi: "पूर्ण अध्याय परिवर्तन", hinglish: "Total Chapter Reset", bn: "সম্পূর্ণ অধ্যায় বদল",
    te: "సంపూర్ణ మార్పు", mr: "संपूर्ण अध्याय बदल", ta: "முழு அத்தியாய மாற்றம்",
    gu: "સંપૂર્ણ નવો અધ્યાય", kn: "ಸಂಪೂರ್ಣ ಅಧ್ಯಾಯ ಬದಲಾವಣೆ", ml: "പൂർണ്ണമായ അധ്യായ മാറ്റം",
    pa: "ਪੂਰਾ ਅਧਿਆਇ ਬਦਲਾਅ", or: "ସମ୍ପୂର୍ଣ୍ଣ ଅଧ୍ୟାୟ ପରିବର୍ତ୍ତନ", as: "সম্পূৰ্ণ অধ্যায় পৰিৱৰ্তন",
  },
  "ten-of-swords-and-three-of-swords": {
    hi: "स्पष्ट हृदय पीड़ा", hinglish: "Unfiltered Heartache", bn: "অকপট হৃদয়বেদনা",
    te: "స్పష్టమైన హృదయ వేదన", mr: "खोलवर वेदना", ta: "வெளிப்படையான மனவேதனை",
    gu: "તીવ્ર હૃદયવેદના", kn: "ಸ್ಪಷ್ಟ ಹೃದಯ ವೇದನೆ", ml: "തീവ്രമായ ഹൃദയവേദന",
    pa: "ਦਿਲ ਦਾ ਸੱਚਾ ਦਰਦ", or: "ସ୍ପଷ୍ଟ ହୃଦୟ ବେଦନା", as: "গভীৰ হৃদয় বেদনা",
  },
  "nine-of-swords-and-the-hermit": {
    hi: "रात्रि आत्ममंथन", hinglish: "Midnight Counsel", bn: "গভীর রাতের প্রজ্ঞা",
    te: "నిశీధి వివేకం", mr: "मध्यरात्रीचे मार्गदर्शन", ta: "நள்ளிரவு ஞானம்",
    gu: "મધ્યરાત્રિ ચિંતન", kn: "ಮಧ್ಯರಾತ್ರಿಯ ವಿವೇಕ", ml: "അർദ്ധരാത്രിയിലെ വിവേകം",
    pa: "ਅੱਧੀ ਰਾਤ ਦੀ ਸਿਆਣਪ", or: "ମଧ୍ୟରାତ୍ରି ବିବେକ", as: "মাজনিশাৰ বিবেক",
  },
  "nine-of-swords-and-the-devil": {
    hi: "चिंता चक्र तोड़ना", hinglish: "Breaking Worry Loops", bn: "দুশ্চিন্তার চক্র ভাঙা",
    te: "ఆందోళన వలయాన్ని తెంచడం", mr: "चिंतेचे चक्र तोडणे", ta: "கவலைச் சுழலை உடைத்தல்",
    gu: "ચિંતાનું ચક્ર તોડવું", kn: "ಚಿಂತೆಯ ಚಕ್ರ ಮುರಿಯುವುದು", ml: "ആശങ്കാ ചക്രം തകർക്കൽ",
    pa: "ਚਿੰਤਾ ਦਾ ਚੱਕਰ ਤੋੜਨਾ", or: "ଚିନ୍ତା ଚକ୍ର ଭାଙ୍ଗିବା", as: "চিন্তাৰ চক্ৰ ভঙা",
  },
  "nine-of-swords-and-temperance": {
    hi: "मानसिक संतुलन", hinglish: "Nervous System Reset", bn: "স্নায়বিক শান্তি ও ভারসাম্য",
    te: "మానసిక సమతుల్యత", mr: "मानसिक संतुलन", ta: "மன அமைதி மீட்பு",
    gu: "માનસિક સંતુલન", kn: "ಮಾನಸಿಕ ಸಮತೋಲನ", ml: "മാനസിക സന്തുലനം",
    pa: "ਮਾਨਸਿਕ ਸੰਤੁਲਨ", or: "ମାନସିକ ସନ୍ତୁଳନ", as: "মানসিক ভাৰসাম্য",
  },
  "the-lovers-and-justice": {
    hi: "वचन और न्याय", hinglish: "Vows & Accountability", bn: "প্রতিশ্রুতি ও ন্যায়",
    te: "ప్రమాణాలు & న్యాయం", mr: "वचन व न्याय", ta: "வாக்குறுதி & நீதி",
    gu: "વચન અને ન્યાય", kn: "ಪ್ರಮಾಣ ಮತ್ತು ನ್ಯಾಯ", ml: "വാഗ്ദാനവും നീതിയും",
    pa: "ਵਚਨ ਅਤੇ ਨਿਆਂ", or: "ପ୍ରତିଶ୍ରୁତି ଓ ନ୍ୟାୟ", as: "প্ৰতিশ্ৰুতি আৰু ন্যায়",
  },
  "the-lovers-and-two-of-cups": {
    hi: "परस्पर समर्पण", hinglish: "Mutual Devotion", bn: "পারস্পরিক ভালোবাসা",
    te: "పరస్పర ప్రేమ", mr: "परस्पर समर्पण", ta: "பரஸ்பர அன்பு",
    gu: "પરસ્પર સમર્પણ", kn: "ಪರಸ್ಪರ ಪ್ರೀತಿ", ml: "പരസ്പര സ്നേഹം",
    pa: "ਆਪਸੀ ਸਮਰਪਣ", or: "ପରସ୍ପର ସମର୍ପଣ", as: "পাৰস্পৰিক অনুৰাগ",
  },
  "the-lovers-and-the-devil": {
    hi: "इच्छा बनाम स्वतंत्रता", hinglish: "Desire vs Freedom", bn: "আসক্তি বনাম স্বাধীনতা",
    te: "కోరిక vs స్వేచ్ఛ", mr: "आसक्ती विरुद्ध स्वातंत्र्य", ta: "ஆசை எதிர் சுதந்திரம்",
    gu: "લાલસા વિરુદ્ધ સ્વતંત્રતા", kn: "ಆಸೆ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯ", ml: "ആസക്തിയും സ്വാതന്ത്ര്യവും",
    pa: "ਇੱਛਾ ਬਨਾਮ ਆਜ਼ਾਦੀ", or: "ଆସକ୍ତି ବନାମ ସ୍ୱାଧୀନତା", as: "আকাংক্ষা বনাম স্বাধীনতা",
  },
  "the-lovers-and-the-tower": {
    hi: "चौंकाने वाली स्पष्टता", hinglish: "Shocking Clarity", bn: "হঠাৎ স্পষ্ট সত্য",
    te: "అకస్మాత్తుగా స్పష్టత", mr: "धक्कादायक स्पष्टता", ta: "அதிர்ச்சி தரும் தெளிவு",
    gu: "ચોંકાવનારી સ્પષ્ટતા", kn: "ಆಘಾತಕಾರಿ ಸ್ಪಷ್ಟತೆ", ml: "ഞെട്ടിക്കുന്ന വ്യക്തത",
    pa: "ਹੈਰਾਨੀਜਨਕ ਸਪਸ਼ਟਤਾ", or: "ଆଶ୍ଚର୍ଯ୍ୟଜନକ ସ୍ପଷ୍ଟତା", as: "চমকপ্ৰদ স্পষ্টতা",
  },
  "justice-and-wheel-of-fortune": {
    hi: "कर्मिक मोड़", hinglish: "Karmic Turning", bn: "কর্মফল ও ভাগ্যচক্র",
    te: "కర్మ మలుపు", mr: "कर्मिक वळण", ta: "கர்மத் திருப்பம்",
    gu: "કર્મનું વળાંક", kn: "ಕರ್ಮದ ತಿರುವು", ml: "കർമ്മപരമായ വഴിത്തിരിവ്",
    pa: "ਕਰਮ ਦਾ ਮੋੜ", or: "କର୍ମିକ ମୋଡ଼", as: "কৰ্মিক পৰিৱৰ্তন",
  },
  "justice-and-the-emperor": {
    hi: "नियम और अधिकार", hinglish: "Law & Authority", bn: "আইন ও নেতৃত্ব",
    te: "చట్టం & అధికారం", mr: "कायदा व अधिकार", ta: "சட்டம் & அதிகாரம்",
    gu: "નિયમ અને સત્તા", kn: "ಕಾನೂನು ಮತ್ತು ಅಧಿಕಾರ", ml: "നിയമവും അധികാരവും",
    pa: "ਕਾਨੂੰਨ ਅਤੇ ਅਧਿਕਾਰ", or: "ଆଇନ ଓ ଅଧିକାର", as: "আইন আৰু অধিকাৰ",
  },
  "the-fool-and-the-magician": {
    hi: "शून्य से सृजन", hinglish: "Zero to Creation", bn: "শূন্য থেকে সৃষ্টি",
    te: "శూన్యం నుండి సృష్టి", mr: "शून्यातून निर्मिती", ta: "பூஜ்ஜியத்திலிருந்து படைப்பு",
    gu: "શૂન્યમાંથી સર્જન", kn: "ಶೂನ್ಯದಿಂದ ಸೃಷ್ಟಿ", ml: "ശൂന്യതയിൽ നിന്ന് സൃഷ്ടി",
    pa: "ਸਿਫ਼ਰ ਤੋਂ ਸਿਰਜਣਾ", or: "ଶୂନ୍ୟରୁ ସୃଷ୍ଟି", as: "শূন্যৰ পৰা সৃষ্টি",
  },
  "the-fool-and-the-world": {
    hi: "पूर्ण चक्र छलांग", hinglish: "Full Circle Leap", bn: "পূর্ণ চক্রের সূচনা",
    te: "సంపూర్ణ చక్రం", mr: "पूर्ण चक्र प्रगती", ta: "முழு வட்டப் பாய்ச்சல்",
    gu: "પૂર્ણ ચક્રની છલાંગ", kn: "ಪೂರ್ಣ ಚಕ್ರದ ನೆಗೆತ", ml: "പൂർണ്ണ വലയത്തിലേക്കുള്ള കുതിപ്പ്",
    pa: "ਪੂਰਾ ਚੱਕਰ ਛਾਲ", or: "ପୂର୍ଣ୍ଣ ଚକ୍ର ଲମ୍ଫ", as: "পূৰ্ণ চক্ৰ জাঁপ",
  },
  "the-magician-and-the-sun": {
    hi: "तेजस्वी कार्यसिद्धि", hinglish: "Radiant Execution", bn: "উজ্জ্বল কর্মসাধন",
    te: "ప్రకాశవంతమైన విజయం", mr: "तेजस्वी कार्यसिद्धी", ta: "ஒளிமிகு செயல்பாடு",
    gu: "તેજસ્વી કાર્યસિદ્ધિ", kn: "ಪ್ರಕಾಶಮಾನ ಸಾಧನೆ", ml: "തിളങ്ങുന്ന വിജയം",
    pa: "ਤੇਜੱਸਵੀ ਸਫਲਤਾ", or: "ଉଜ୍ଜ୍ୱଳ ସଫଳତା", as: "উজ্জ্বল কাৰ্যসিদ্ধি",
  },
  "death-and-the-tower": {
    hi: "आमूल परिवर्तन", hinglish: "Radical Clearing", bn: "আমূল পরিবর্তন",
    te: "సమూల ప్రక్షాళన", mr: "आमूलाग्र बदल", ta: "அடிப்படை மாற்றம்",
    gu: "આમૂલ પરિવર્તન", kn: "ಆಮೂಲಾಗ್ರ ಬದಲಾವಣೆ", ml: "സമൂലമായ ശുദ്ധീകരണം",
    pa: "ਬੁਨਿਆਦੀ ਬਦਲਾਅ", or: "ଆମୂଳ ପରିବର୍ତ୍ତନ", as: "আমূল পৰিৱৰ্তন",
  },
  "death-and-the-star": {
    hi: "समापन के बाद नवजीवन", hinglish: "Renewal After Closure", bn: "সমাপ্তির পর নবজীবন",
    te: "ముగింపు తర్వాత నూతన ఆశ", mr: "समाप्तीनंतर नवसंजीवनी", ta: "முடிவுக்குப் பின் புதுப்பிறப்பு",
    gu: "સમાપન પછી નવચેતના", kn: "ಅಂತ್ಯದ ನಂತರ ನವೋದಯ", ml: "സമാപ്തിക്ക് ശേഷമുള്ള നവീകരണം",
    pa: "ਅੰਤ ਤੋਂ ਬਾਅਦ ਨਵੀਂ ਆਸ", or: "ସମାପ୍ତି ପରେ ନବଜୀବନ", as: "সমাপ্তিৰ পিছত নৱজীৱন",
  },
  "death-and-the-sun": {
    hi: "नया पुनर्जन्म", hinglish: "Phoenix Rebirth", bn: "নতুন পুনরুত্থান",
    te: "నూతన పునరుత్థానం", mr: "तेजस्वी पुनर्जन्म", ta: "புதிய மறுமலர்ச்சி",
    gu: "નવો પુનર્જન્મ", kn: "ಹೊಸ ಪುನರುತ್ಥಾನ", ml: "പുതിയ ഉയിർത്തെഴുന്നേൽപ്പ്",
    pa: "ਨਵਾਂ ਪੁਨਰ-ਉਥਾਨ", or: "ନୂଆ ପୁନରୁତ୍ଥାନ", as: "নৱ পুনৰ্জন্ম",
  },
  "the-tower-and-the-star": {
    hi: "तूफान में शांति कृपा", hinglish: "Grace Through Storm", bn: "ঝড়ের মধ্যে আশার আলো",
    te: "తుఫానులో కృప", mr: "वादळात शांत आधार", ta: "புயலിലും அமைதி",
    gu: "તોફાનમાં શાંત આશા", kn: "ಬಿರುಗಾಳಿಯಲ್ಲಿ ಆಶಾಕಿರಣ", ml: "കൊടുങ്കാറ്റിലും പ്രതീക്ഷ",
    pa: "ਤੂਫ਼ਾਨ ਵਿੱਚ ਆਸ ਦੀ ਕਿਰਨ", or: "ଝଡ଼ ଭିତରେ ଆଶାର ଆଲୋକ", as: "ধুমুহাৰ মাজত আশাৰ পোহৰ",
  },
  "the-empress-and-the-emperor": {
    hi: "समृद्ध संरचना", hinglish: "Fertile Structure", bn: "সমৃদ্ধ ও সুদৃঢ় ভিত্তি",
    te: "సమృద్ధమైన నిర్మాణం", mr: "संपन्न रचना", ta: "வளமான கட்டமைப்பு",
    gu: "સમૃદ્ધ માળખું", kn: "ಸಮೃದ್ಧ ರಚನೆ", ml: "സമൃദ്ധമായ ഘടന",
    pa: "ਖੁਸ਼ਹਾਲ ਬਣਤਰ", or: "ସମୃଦ୍ଧ ଗଠନ", as: "সমৃদ্ধ গাঁথনি",
  },
  "the-empress-and-ten-of-pentacles": {
    hi: "स्थायी पारिवारिक समृद्धि", hinglish: "Generational Abundance", bn: "বংশগত সমৃদ্ধি",
    te: "తరతరాల ఐశ్వర్యం", mr: "पिढ्यानपिढ्या समृद्धी", ta: "தலைமுறை வளம்",
    gu: "વંશપરંપરાગત સમૃદ્ધિ", kn: "ಪೀಳಿಗೆಯ ಸಮೃದ್ಧಿ", ml: "തലമുറകളോളം സമൃദ്ധി",
    pa: "ਪੀੜ੍ਹੀ ਦਰ ਪੀੜ੍ਹੀ ਖੁਸ਼ਹਾਲੀ", or: "ପାରିବାରିକ ସମୃଦ୍ଧି", as: "প্ৰজন্মজোৰা সমৃদ্ধি",
  },
  "strength-and-the-chariot": {
    hi: "शालीन विजय", hinglish: "Graceful Victory", bn: "সৌম্য বিজয়",
    te: "గౌరవప్రదమైన విజయం", mr: "संयमी विजय", ta: "அமைதியான வெற்றி",
    gu: "સૌમ્ય વિજય", kn: "ಘನತೆಯ ವಿಜಯ", ml: "ശാന്തമായ വിജയം",
    pa: "ਸ਼ਾਲੀਨ ਜਿੱਤ", or: "ଶାନ୍ତ ବିଜୟ", as: "সৌম্য বিজয়",
  },
  "wheel-of-fortune-and-ace-of-cups": {
    hi: "शुभ हृदय संयोग", hinglish: "Fortunate Heart Opening", bn: "সৌভাগ্য ও হৃদয়ের উন্মোচন",
    te: "శుభప్రదమైన హృదయ వికాసం", mr: "भाग्यशाली हृदय संयोग", ta: "நல்வாய்ப்பு & இதயத் திறப்பு",
    gu: "સૌભાગ્ય અને હૃદયનો ઉઘાડ", kn: "ಅದೃಷ್ಟದ ಹೃದಯ ಸಂಯೋಗ", ml: "സൗഭാഗ്യകരമായ ഹൃദയതുറപ്പ്",
    pa: "ਖੁਸ਼ਕਿਸਮਤ ਦਿਲ ਦਾ ਮੇਲ", or: "ଶୁଭ ହୃଦୟ ସଂଯୋଗ", as: "সৌভাগ্যৱান হৃদয়ৰ মিলন",
  },
  "the-star-and-the-sun": {
    hi: "शुद्ध तेजस्विता", hinglish: "Pure Radiance", bn: "বিশুদ্ধ উজ্জ্বলতা",
    te: "స్వచ్ఛమైన తేజస్సు", mr: "शुद्ध तेजस्विता", ta: "தூய ஒளி",
    gu: "શુદ્ધ તેજસ્વિતા", kn: "ಶುದ್ಧ ಪ್ರಕಾಶ", ml: "ശുദ്ധമായ പ്രകാശം",
    pa: "ਸ਼ੁੱਧ ਪ੍ਰਕਾਸ਼", or: "ଶୁଦ୍ଧ ତେଜ", as: "বিশুদ্ধ জ্যোতি",
  },
  "three-of-swords-and-the-star": {
    hi: "टूटे हृदय का उपचार", hinglish: "Mending Heartbreak", bn: "ভগ্ন হৃদয়ের উপশম",
    te: "గాయపడిన హృదయ ఉపశమనం", mr: "दुखावलेल्या मनावर फुंकर", ta: "மனக்காயத்தின் ஆறுதல்",
    gu: "તૂટેલા હૃદયની સારવાર", kn: "ಮುರಿದ ಹೃದಯದ ಶಮನ", ml: "തകർന്ന ഹൃദയത്തിന് ആശ്വാസം",
    pa: "ਟੁੱਟੇ ਦਿਲ ਦਾ ਇਲਾਜ", or: "ଭଗ୍ନ ହୃଦୟର ଉପଶମ", as: "ভগ্ন হৃদয়ৰ নিৰাময়",
  },
  "five-of-pentacles-and-the-sun": {
    hi: "सर्द अभाव से उजाला", hinglish: "Out From Winter", bn: "সংকট পেরিয়ে আলোর পথ",
    te: "చలి నుండి వెలుగులోకి", mr: "संकटातून प्रकाशाकडे", ta: "வறுமையிலிருந்து வெளிச்சம்",
    gu: "તંગીમાંથી પ્રકાશ તરફ", kn: "ಕಷ್ಟದಿಂದ ಬೆಳಕಿನೆಡೆಗೆ", ml: "ദുരിതത്തിൽ നിന്ന് വെളിച്ചത്തിലേക്ക്",
    pa: "ਔਖੇ ਸਮੇਂ ਤੋਂ ਰੌਸ਼ਨੀ ਵੱਲ", or: "ସଙ୍କଟରୁ ଆଲୋକକୁ", as: "সংকটৰ পৰা পোহৰলৈ",
  },
  "the-hermit-and-judgement": {
    hi: "आंतरिक पुकार", hinglish: "Inner Calling", bn: "অন্তরের ডাক",
    te: "అంతరాత్మ పిలుపు", mr: "अंतर्मनाची साद", ta: "உள் அழைப்பு",
    gu: "આંતરિક પોકાર", kn: "ಅಂತರಾತ್ಮದ ಕರೆ", ml: "ആന്തരിക വിളി",
    pa: "ਅੰਦਰੂਨੀ ਸੱਦਾ", or: "ଆନ୍ତରିକ ଆହ୍ୱାନ", as: "অন্তৰাত্মাৰ আহ্বান",
  },
};

interface ComboLangMeta {
  synthSuffix: string;
  headlineFmt: (a: string, b: string, badge: string) => string;
  sameElemFmt: (a: string, b: string, elem: string) => string;
  elemPairs: Record<string, string>;
  elemFallbackFmt: (elA: string, a: string, elB: string, b: string) => string;
  yesNoMap: Record<YesNo, string>;
  yesNoBothYesFmt: (a: string, b: string) => string;
  yesNoBothNoFmt: (a: string, b: string) => string;
  yesNoLeanYesFmt: (a: string, av: string, b: string, bv: string) => string;
  yesNoLeanNoFmt: (a: string, av: string, b: string, bv: string) => string;
  yesNoMaybeFmt: (a: string, b: string) => string;
  quickSummaryFmt: (a: string, kwA: string, b: string, kwB: string, badge?: string) => string;
  combinedSecondFmt: (a: string, kwA: string, b: string, kwB: string) => string;
  lovePrimaryFmt: (a: string, loveA: string, b: string, loveB: string) => string;
  loveSecondFmt: (b: string, loveB: string) => string;
  careerPrimaryFmt: (a: string, careerA: string, b: string, careerB: string) => string;
  careerSecondFmt: (b: string, careerB: string) => string;
  dailyFmt: (a: string, upA: string, b: string, upB: string) => string;
  adviceFmt: (a: string, upA: string, b: string, upB: string, elemLine: string) => [string, string, string];
}

const COMBO_META: Record<NonEnLocale, ComboLangMeta> = {
  hi: {
    synthSuffix: "संयोजन",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} और ${b} दोनों ${elem} तत्व के हैं, जिससे इस विषय में ${elem} ऊर्जा अत्यंत प्रबल हो जाती है।`,
    elemPairs: {
      "Air+Fire": "अग्नि (उत्साह, पहल) और वायु (विचार, स्पष्टता) मिलकर विचारों को तुरंत साहसिक निर्णय और संवाद में बदलते हैं।",
      "Earth+Water": "जल (भावना, अंतर्ज्ञान) पृथ्वी (व्यावहारिक स्थिरता) को सींचता है, जिससे भाव ठोस और टिकाऊ रूप लेते हैं।",
      "Air+Water": "जल (मन की गहराई) और वायु (तर्क, विश्लेषण) का संगम आंतरिक अंतर्ज्ञान को स्पष्ट सीमाओं और तथ्यों से संतुलित करता है।",
      "Earth+Fire": "अग्नि (तेज़ प्रेरणा) और पृथ्वी (धैर्य, संरचना) साथ आकर बड़ी महत्वाकांक्षा को स्थिर वास्तविक परिणाम देते हैं।",
      "Air+Earth": "वायु (रणनीतिक सोच) और पृथ्वी (ठोस तथ्य) योजनाओं को वास्तविक समय, बजट और मेहनत की कसौटी पर परखते हैं।",
      "Fire+Water": "अग्नि (तीव्र इच्छा) और जल (गहरी संवेदना) मिलकर गहन परिवर्तन लाते हैं; भावनाओं और आवेग में संतुलन जरूरी है।",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) और ${elB} (${b}) मिलकर आपकी आंतरिक तैयारी और बाहरी परिस्थितियों को जोड़ते हैं।`,
    yesNoMap: { yes: "हां", no: "ना", maybe: "शायद" },
    yesNoBothYesFmt: (a, b) => `${a} और ${b} दोनों सीधे होने पर स्पष्ट 'हां' की ओर झुकते हैं, जो आत्मविश्वासपूर्ण प्रगति दर्शाता है।`,
    yesNoBothNoFmt: (a, b) => `${a} और ${b} दोनों अभी 'ना' या रुककर दिशा बदलने की सलाह देते हैं ताकि अनावश्यक नुकसान न हो।`,
    yesNoLeanYesFmt: (a, av, b, bv) => `साथ में यह जोड़ी सावधानीपूर्वक 'हां' की ओर झुकती है (${a}: ${av}, ${b}: ${bv}); शर्तें स्पष्ट रखकर आगे बढ़ें।`,
    yesNoLeanNoFmt: (a, av, b, bv) => `यह संयोग अभी 'ना' या प्रतीक्षा की सलाह देता है (${a}: ${av}, ${b}: ${bv}); निर्णय लेने से पहले रुककर समीक्षा करें।`,
    yesNoMaybeFmt: (a, b) => `${a} और ${b} विपरीत ऊर्जाओं को संतुलित करते हैं; अंतिम परिणाम आपके समय और सचेत चुनाव पर निर्भर करेगा।`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) और ${b} (${kwB}) का ${badge ? `"${badge}" ` : ""}संयोग दिखाता है कि पहला कार्ड जड़ या वर्तमान स्थिति खोलता है और दूसरा कार्ड अगले परिणाम की दिशा तय करता है।`,
    combinedSecondFmt: (a, kwA, b, kwB) =>
      `${a} जहाँ ${kwA} को सक्रिय करता है, वहीं ${b} ध्यान को ${kwB} की ओर मोड़ता है। दोनों को जोड़कर देखें कि भीतर किस ईमानदारी से आगे ठोस परिणाम बनेगा।`,
    lovePrimaryFmt: (a, loveA, b, _loveB) =>
      `प्रेम और रिश्तों में ${a} भावनात्मक आधार दिखाता है (${loveA}) जबकि ${b} बताता है कि यह रिश्ता अगले किस मोड़ पर खुलेगा।`,
    loveSecondFmt: (b, loveB) => `${b} का संदेश: ${loveB}`,
    careerPrimaryFmt: (a, careerA, b, _careerB) =>
      `करियर और कार्यक्षेत्र में ${a} आपकी वर्तमान स्थिति दर्शाता है (${careerA}) और ${b} आने वाले व्यावहारिक परिणाम की दिशा बताता है।`,
    careerSecondFmt: (b, careerB) => `${b} का कार्य-संकेत: ${careerB}`,
    dailyFmt: (a, upA, b, upB) =>
      `आज के दिन ${a} की ऊर्जा (${upA}) से दिन शुरू करें और दोपहर के महत्वपूर्ण निर्णयों में ${b} (${upB}) के संकेत को ध्यान में रखें।`,
    adviceFmt: (a, upA, b, upB, elemLine) => [
      `${a} की मुख्य सीख अपनाएं: ${upA}`,
      `${b} के व्यावहारिक कदम पर चलें: ${upB}`,
      `अगले 72 घंटों के फैसलों में इस तत्व-तालमेल पर ध्यान दें: ${elemLine}`,
    ],
  },
  hinglish: {
    synthSuffix: "Synthesis",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} aur ${b} dono ${elem} element carry karte hain, jisse aapke sawal mein ${elem} energy kaafi strong ho jaati hai.`,
    elemPairs: {
      "Air+Fire": "Fire (josh, action) aur Air (vichar, clarity) milkar ideas ko tezi se bold decisions mein badalte hain.",
      "Earth+Water": "Water (feelings, intuition) Earth (practical reality) ko mazboot aur tikau shape deta hai.",
      "Air+Water": "Water (dil aur intuition) aur Air (logic, analysis) ke milan se bheetar ki samajh saaf boundaries ke saath aati hai.",
      "Earth+Fire": "Fire (motivation) aur Earth (patience, structure) saath aakar goals ko real-world results mein badalte hain.",
      "Air+Earth": "Air (soch) aur Earth (haqeeqat) plans ko numbers, timeline aur mehnat se check karne ko kehte hain.",
      "Fire+Water": "Fire (passion) aur Water (emotions) saath aakar bada badlav laate hain; jazbaat aur action ka balance zaroori hai.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) aur ${elB} (${b}) milkar andar ki taiyari aur bahari halat ko jodte hain.`,
    yesNoMap: { yes: "Yes", no: "No", maybe: "Maybe" },
    yesNoBothYesFmt: (a, b) => `${a} aur ${b} dono upright 'Yes' ki taraf jhukte hain, jo clear confidence ke saath aage badhne ka sanket hai.`,
    yesNoBothNoFmt: (a, b) => `${a} aur ${b} dono abhi 'No' ya rasta badalne ki salah dete hain taaki nuksaan se bacha ja sake.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `Yeh pair savdhani ke saath 'Yes' ki taraf lean karta hai (${a}: ${av}, ${b}: ${bv}); zaroori shartein verify karke aage badhein.`,
    yesNoLeanNoFmt: (a, av, b, bv) => `Yeh pairing abhi 'No' ya thoda rukne ka sanket deti hai (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} aur ${b} balanced contrast dikhate hain; aapka outcome sahi timing aur clear choice par depend karega.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) ke saath ${b} (${kwB}) aana ${badge ? `(${badge}) ` : ""}dikhata hai ki pehla card opening mood set karta hai aur doosra card agla nateeja tai karta hai.`,
    combinedSecondFmt: (a, kwA, b, kwB) =>
      `${a} ${kwA} ki energy laata hai, jabki ${b} focus ko ${kwB} par shift karta hai. Dono ko milakar dekhein ki kaunsa practical step sabse zaroori hai.`,
    lovePrimaryFmt: (a, loveA, b, _loveB) =>
      `Love readings mein ${a} rishte ka core tone dikhata hai (${loveA}) aur ${b} agle kadam ka ishara karta hai.`,
    loveSecondFmt: (b, loveB) => `${b} ka relationship insight: ${loveB}`,
    careerPrimaryFmt: (a, careerA, b, _careerB) =>
      `Career mein ${a} aapki current position batata hai (${careerA}) aur ${b} aane wale practical result ko dikhata hai.`,
    careerSecondFmt: (b, careerB) => `${b} ka work direction: ${careerB}`,
    dailyFmt: (a, upA, b, upB) =>
      `Aaj subah ${a} ki energy (${upA}) ke saath shuru karein aur shaam ke decisions mein ${b} (${upB}) ka balance rakhein.`,
    adviceFmt: (a, upA, b, upB, elemLine) => [
      `${a} ki salah: ${upA}`,
      `${b} ka action step: ${upB}`,
      `Agle 72 hours mein is dynamic ka dhyan rakhein: ${elemLine}`,
    ],
  },
  bn: {
    synthSuffix: "সমন্বয়",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} ও ${b} উভয়েই ${elem} তত্ত্বের কার্ড হওয়ায় আপনার প্রশ্নে ${elem} শক্তি বহুগুণ বৃদ্ধি পেয়েছে।`,
    elemPairs: {
      "Air+Fire": "অগ্নি (উদ্যম) ও বায়ু (চিন্তা) মিলে ধারণাকে দ্রুত সিদ্ধান্ত ও কাজে রূপান্তরিত করে।",
      "Earth+Water": "জল (আবেগ) ও পৃথিবী (বাস্তবতা) মিলে অনুভূতিকে স্থায়ী ও দৃঢ় রূপ দেয়।",
      "Air+Water": "জল (অন্তর্জ্ঞান) ও বায়ু (যুক্তি) অন্তরের সত্যকে স্পষ্ট সীমা ও প্রমাণের সাথে যুক্ত করে।",
      "Earth+Fire": "অগ্নি (উৎসাহ) ও পৃথিবী (ধৈর্য) একসাথে লক্ষ্যকে বাস্তব সাফল্যে পরিণত করে।",
      "Air+Earth": "বায়ু (পরিকল্পনা) ও পৃথিবী (তথ্য) কাজের সময়সূচি ও বাস্তব ফলাফল যাচাই করতে সাহায্য করে।",
      "Fire+Water": "অগ্নি (আবেগ) ও জল (গভীর অনুভূতি) গভীর পরিবর্তন আনে; আবেগ ও কর্মের ভারসাম্য প্রয়োজন।",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) এবং ${elB} (${b}) একসাথে আপনার প্রস্তুতি ও বাইরের পরিস্থিতিকে যুক্ত করে।`,
    yesNoMap: { yes: "হ্যাঁ", no: "না", maybe: "হয়তো" },
    yesNoBothYesFmt: (a, b) => `${a} ও ${b} উভয়ই সোজা অবস্থায় 'হ্যাঁ' নির্দেশ করে, যা আত্মবিশ্বাসের সাথে এগিয়ে যাওয়ার শুভ সংকেত।`,
    yesNoBothNoFmt: (a, b) => `${a} ও ${b} উভয়ই আপাতত 'না' বা একটু থেমে পথ পুনর্বিবেচনা করার পরামর্শ দেয়।`,
    yesNoLeanYesFmt: (a, av, b, bv) => `এই জুটি সতর্ক 'হ্যাঁ'-এর দিকে ইঙ্গিত করে (${a}: ${av}, ${b}: ${bv}); শর্ত যাচাই করে এগোন।`,
    yesNoLeanNoFmt: (a, av, b, bv) => `এই সংযোগ আপাতত 'না' বা অপেক্ষার সংকেত দেয় (${a}: ${av}, ${b}: ${bv})।`,
    yesNoMaybeFmt: (a, b) => `${a} ও ${b} পরস্পর বিপরীত শক্তির ভারসাম্য দেখাচ্ছে; চূড়ান্ত ফল নির্ভর করবে সঠিক সময়ের ওপর।`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) ও ${b} (${kwB})-এর ${badge ? `${badge} ` : ""}মিলন দেখায় যে প্রথম কার্ড বর্তমান প্রেক্ষাপট ও দ্বিতীয় কার্ড পরবর্তী পরিণতি নির্দেশ করে।`,
    combinedSecondFmt: (a, kwA, b, kwB) =>
      `${a} আনে ${kwA}-এর শক্তি, আর ${b} মনোযোগ ফেরায় ${kwB}-এর দিকে। দুটির সমন্বয় স্পষ্ট পদক্ষেপের পথ দেখায়।`,
    lovePrimaryFmt: (a, loveA, b, _loveB) => `প্রেমের ক্ষেত্রে ${a} সম্পর্কের বর্তমান সুর (${loveA}) ও ${b} পরবর্তী দিকনির্দেশ দেখায়।`,
    loveSecondFmt: (b, loveB) => `${b}-এর বার্তা: ${loveB}`,
    careerPrimaryFmt: (a, careerA, b, _careerB) => `কর্মক্ষেত্রে ${a} বর্তমান অবস্থান (${careerA}) এবং ${b} পরবর্তী কর্মফল নির্দেশ করে।`,
    careerSecondFmt: (b, careerB) => `${b}-এর কর্ম-সংকেত: ${careerB}`,
    dailyFmt: (a, upA, b, upB) => `আজ ${a}-এর শক্তি (${upA}) নিয়ে শুরু করুন এবং গুরুত্বপূর্ণ সিদ্ধান্তে ${b} (${upB}) অনুসরণ করুন।`,
    adviceFmt: (a, upA, b, upB, elemLine) => [upA, upB, elemLine],
  },
  te: {
    synthSuffix: "కలయిక",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} మరియు ${b} రెండూ ${elem} తత్వానికి చెందినవి కావడంతో ఈ విషయంలో ${elem} శక్తి బలంగా ఉంది.`,
    elemPairs: {
      "Air+Fire": "అగ్ని (ఉత్సాహం) మరియు వాయువు (ఆలోచన) కలిసి ఆలోచనలను త్వరగా నిర్ణయాలుగా మారుస్తాయి.",
      "Earth+Water": "జలం (భావన) భూమి (స్థిరత్వం) ను పోషిస్తూ ఆలోచనలకు బలమైన రూపాన్ని ఇస్తుంది.",
      "Air+Water": "జలం (అంతర్దృష్టి) మరియు వాయువు (తర్కం) మనసులోని భావాలను స్పష్టమైన హద్దులతో సమతుల్యం చేస్తాయి.",
      "Earth+Fire": "అగ్ని (ప్రేరణ) మరియు భూమి (ఓపిక) కలిసి లక్ష్యాలను స్థిరమైన ఫలితాలుగా మారుస్తాయి.",
      "Air+Earth": "వాయువు (ఆలోచన) మరియు భూమి (వాస్తవాలు) ప్రణాళికలను ఆచరణాత్మకంగా పరీక్షించమని చెబుతాయి.",
      "Fire+Water": "అగ్ని (ఆశయం) మరియు జలం (లోతైన భావాలు) కలిసి బలమైన మార్పును తెస్తాయి.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) మరియు ${elB} (${b}) కలిసి అంతర్గత మరియు బాహ్య పరిస్థితులను అనుసంధానిస్తాయి.`,
    yesNoMap: { yes: "అవును", no: "కాదు", maybe: "బహుశా" },
    yesNoBothYesFmt: (a, b) => `${a} మరియు ${b} రెండూ 'అవును' వైపు మొగ్గు చూపుతున్నాయి, ఇది నమ్మకంతో ముందుకు సాగే శుభ సూచన.`,
    yesNoBothNoFmt: (a, b) => `${a} మరియు ${b} రెండూ ప్రస్తుతం 'కాదు' లేదా ఆచితూచి ఆగాలని సూచిస్తున్నాయి.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `ఈ జంట జాగ్రత్తతో కూడిన 'అవును' సూచిస్తుంది (${a}: ${av}, ${b}: ${bv}).`,
    yesNoLeanNoFmt: (a, av, b, bv) => `ఈ కలయిక ప్రస్తుతం 'కాదు' లేదా వేచి చూడమని చెబుతుంది (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} మరియు ${b} సమతుల్య శక్తులను చూపుతున్నాయి; సరైన సమయం మరియు మీ నిర్ణయంపై ఫలితం ఆధారపడి ఉంటుంది.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) తో పాటు ${b} (${kwB}) రావడం ${badge ? `(${badge}) ` : ""}ప్రస్తుత పరిస్థితి నుండి తదుపరి ఫలితం వైపు ప్రయాణాన్ని చూపుతుంది.`,
    combinedSecondFmt: (a, kwA, b, kwB) =>
      `${a} ${kwA} ను సూచించగా, ${b} దృష్టిని ${kwB} వైపు మళ్లిస్తుంది.`,
    lovePrimaryFmt: (a, loveA, b, _loveB) => `ప్రేమలో ${a} ప్రస్తుత భావాలను (${loveA}) మరియు ${b} తదుపరి దశను చూపుతాయి.`,
    loveSecondFmt: (b, loveB) => `${b} సూచన: ${loveB}`,
    careerPrimaryFmt: (a, careerA, b, _careerB) => `కెరీర్‌లో ${a} ప్రస్తుత స్థితిని (${careerA}) మరియు ${b} తదుపరి పురోగతిని తెలుపుతాయి.`,
    careerSecondFmt: (b, careerB) => `${b} వృత్తి మార్గదర్శనం: ${careerB}`,
    dailyFmt: (a, upA, b, upB) => `ఈరోజు ${a} (${upA}) తో ప్రారంభించి ${b} (${upB}) మార్గదర్శనంతో ముందుకు సాగండి.`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  mr: {
    synthSuffix: "संयोजन",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} आणि ${b} ही दोन्ही कार्डे ${elem} तत्त्वाची असल्याने या विषयात ${elem} ऊर्जा प्रबळ ठरते.`,
    elemPairs: {
      "Air+Fire": "अग्नी (उत्साह) आणि वायू (विचार) एकत्र येऊन विचारांचे झटपट ठाम निर्णयांत रूपांतर करतात.",
      "Earth+Water": "जल (भावना) पृथ्वीला (व्यावहारिक स्थैर्य) बळ देते, ज्यामुळे भावनांना भक्कम रूप मिळते.",
      "Air+Water": "जल (अंतर्ज्ञान) आणि वायू (तर्क) मनातील जाणिवेला स्पष्ट मर्यादा आणि तथ्यांची जोड देतात.",
      "Earth+Fire": "अग्नी (प्रेरणा) आणि पृथ्वी (संयम) एकत्र येऊन मोठ्या ध्येयांना टिकाऊ फळ देतात.",
      "Air+Earth": "वायू (नियोजन) आणि पृथ्वी (वास्तव्य) योजनांना वेळेच्या आणि कष्टाच्या कसोटीवर तपासतात.",
      "Fire+Water": "अग्नी (तीव्र इच्छा) आणि जल (खोल संवेदना) सखोल परिवर्तन घडवतात.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) आणि ${elB} (${b}) मिळून आंतरिक तयारी व बाह्य परिस्थिती यांचा संगम साधतात.`,
    yesNoMap: { yes: "होय", no: "नाही", maybe: "कदाचित" },
    yesNoBothYesFmt: (a, b) => `${a} आणि ${b} दोन्ही 'होय' कडे झुकतात, जे आत्मविश्वासाने पुढे जाण्याचे शुभ चिन्ह आहे.`,
    yesNoBothNoFmt: (a, b) => `${a} आणि ${b} दोन्ही सध्या 'नाही' किंवा थांबून फेरविचार करण्याचा सल्ला देतात.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `ही जोडी विचारपूर्वक 'होय' सुचवते (${a}: ${av}, ${b}: ${bv}); अटी तपासून पुढे चला.`,
    yesNoLeanNoFmt: (a, av, b, bv) => `हा संयोग सध्या 'नाही' किंवा प्रतीक्षा करण्याचे सुचवतो (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} आणि ${b} परस्पर पूरक ऊर्जा दर्शवतात; अंतिम यश तुमच्या वेळेवर व निवडीवर अवलंबून राहील.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) सोबत ${b} (${kwB}) येणे ${badge ? `(${badge}) ` : ""}दाखवते की पहिले कार्ड मूळ स्थिती उघडते आणि दुसरे कार्ड पुढील परिणाम ठरवते.`,
    combinedSecondFmt: (a, kwA, b, kwB) =>
      `${a} ${kwA} सक्रिय करते, तर ${b} लक्ष ${kwB} कडे वळवते.`,
    lovePrimaryFmt: (a, loveA, b, _loveB) => `प्रेमसंबंधात ${a} भावनिक स्थिती (${loveA}) व ${b} नात्याची पुढील दिशा दर्शवते.`,
    loveSecondFmt: (b, loveB) => `${b} चा संदेश: ${loveB}`,
    careerPrimaryFmt: (a, careerA, b, _careerB) => `करिअरमध्ये ${a} सध्याची ताकद (${careerA}) व ${b} आगामी फळ स्पष्ट करते.`,
    careerSecondFmt: (b, careerB) => `${b} चा करिअर संकेत: ${careerB}`,
    dailyFmt: (a, upA, b, upB) => `आजच्या दिवसाची सुरुवात ${a} (${upA}) ने करा आणि निर्णयांमध्ये ${b} (${upB}) चा समतोल ठेवा.`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  ta: {
    synthSuffix: "இணைப்பு",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} மற்றும் ${b} இரண்டும் ${elem} தத்துவத்தைக் கொண்டதால் இந்தக் கேள்வியில் ${elem} சக்தி மிகுந்துள்ளது.`,
    elemPairs: {
      "Air+Fire": "நெருப்பு (செயல்) மற்றும் காற்று (சிந்தனை) இணைந்து எண்ணங்களை விரைவான முடிவுகளாக மாற்றுகின்றன.",
      "Earth+Water": "நீர் (உணர்வு) நிலத்தை (நிலைத்தன்மை) வளப்படுத்தி உணர்வுகளுக்கு உறுதியான வடிவம் கொடுக்கிறது.",
      "Air+Water": "நீர் (உள்ளுணர்வு) மற்றும் காற்று (தர்க்கம்) இணைந்து தெளிவான எல்லைகளை அமைக்க உதவுகின்றன.",
      "Earth+Fire": "நெருப்பு (உந்துதல்) மற்றும் நிலம் (பொறுமை) இணைந்து நீடித்த வெற்றியைத் தருகின்றன.",
      "Air+Earth": "காற்று (திட்டம்) மற்றும் நிலம் (உண்மை) திட்டங்களை நடைமுறைச் சோதனைக்கு உட்படுத்துகின்றன.",
      "Fire+Water": "நெருப்பு (ஆர்வம்) மற்றும் நீர் (ஆழம்) இணைந்து ஆழமான மாற்றத்தை உருவாக்குகின்றன.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) மற்றும் ${elB} (${b}) இணைந்து உங்கள் உள்ளார்ந்த தயார்நிலையையும் வெளிச் சூழலையும் இணைக்கின்றன.`,
    yesNoMap: { yes: "ஆம்", no: "இல்லை", maybe: "இருக்கலாம்" },
    yesNoBothYesFmt: (a, b) => `${a} மற்றும் ${b} இரண்டும் 'ஆம்' என்பதைக் காட்டுகின்றன; நம்பிக்கையுடன் முன்னேறலாம்.`,
    yesNoBothNoFmt: (a, b) => `${a} மற்றும் ${b} இரண்டும் தற்போது 'இல்லை' அல்லது சற்று காத்திருக்க அறிவுறுத்துகின்றன.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `இந்த இணைப்பு கவனமான 'ஆம்' என்பதைக் குறிக்கிறது (${a}: ${av}, ${b}: ${bv}).`,
    yesNoLeanNoFmt: (a, av, b, bv) => `இந்த இணைப்பு தற்போது 'இல்லை' அல்லது காத்திருப்பைச் சுட்டிக்காட்டுகிறது (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} மற்றும் ${b} சமநிலையான ஆற்றல்களைக் காட்டுகின்றன; சரியான நேரமும் முடிவும் முக்கியம்.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) உடன் ${b} (${kwB}) இணைவது ${badge ? `(${badge}) ` : ""}தொடக்க சூழ்நிலையையும் அதன் அடுத்த விளைவையும் தெளிவுபடுத்துகிறது.`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a} ${kwA} சக்தியைத் தர, ${b} கவனத்தை ${kwB} பக்கம் திருப்புகிறது.`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `காதலில் ${a} இதய நிலையைக் காட்டுகிறது (${loveA}).`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `தொழிலில் ${a} தற்போதைய நிலையைக் காட்டுகிறது (${careerA}).`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `இன்று ${a} (${upA}) ஆற்றலுடன் தொடங்கி ${b} (${upB}) வழிகாட்டுதலுடன் செயல்படுங்கள்.`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  gu: {
    synthSuffix: "સંયોજન",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} અને ${b} બંને ${elem} તત્વના હોવાથી તમારા પ્રશ્નમાં ${elem} ઊર્જા પ્રબળ બને છે.`,
    elemPairs: {
      "Air+Fire": "અગ્નિ (ઉત્સાહ) અને વાયુ (વિચાર) મળીને વિચારોને ઝડપથી સ્પષ્ટ નિર્ણયમાં ફેરવે છે.",
      "Earth+Water": "જળ (લાગણી) પૃથ્વી (વ્યવહારિક સ્થિરતા) ને પોષણ આપી ટકાઉ રૂપ આપે છે.",
      "Air+Water": "જળ (અંતઃસ્ફુરણા) અને વાયુ (તર્ક) અંદરની સમજને સ્પષ્ટ સીમાઓ સાથે સંતુલિત કરે છે.",
      "Earth+Fire": "અગ્નિ (પ્રેરણા) અને પૃથ્વી (ધીરજ) મળીને નક્કર પરિણામો આપે છે.",
      "Air+Earth": "વાયુ (આયોજન) અને પૃથ્વી (હકીકત) યોજનાઓને વાસ્તવિક મહેનત પર ચકાસવા કહે છે.",
      "Fire+Water": "અગ્નિ (ઇચ્છા) અને જળ (ઊંડાણ) મળીને ઊંડું પરિવર્તન લાવે છે.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) અને ${elB} (${b}) મળીને આંતરિક અને બાહ્ય પરિસ્થિતિને જોડે છે.`,
    yesNoMap: { yes: "હા", no: "ના", maybe: "કદાચ" },
    yesNoBothYesFmt: (a, b) => `${a} અને ${b} બંને 'હા' તરફ ઝુકે છે, જે આત્મવિશ્વાસ સાથે આગળ વધવાનો શુભ સંકેત છે.`,
    yesNoBothNoFmt: (a, b) => `${a} અને ${b} બંને હાલ 'ના' અથવા થોભીને વિચારવાની સલાહ આપે છે.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `આ જોડી સાવચેતીપૂર્વક 'હા' સૂચવે છે (${a}: ${av}, ${b}: ${bv}).`,
    yesNoLeanNoFmt: (a, av, b, bv) => `આ સંયોજન હાલ 'ના' અથવા રાહ જોવાનો સંકેત આપે છે (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} અને ${b} સંતુલિત ઊર્જા દર્શાવે છે; પરિણામ તમારા સમય અને પસંદગી પર નિર્ભર છે.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) સાથે ${b} (${kwB}) આવવું ${badge ? `(${badge}) ` : ""}શરૂઆતની સ્થિતિ અને તેના પરિણામને જોડે છે.`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a} ${kwA} લાવે છે જ્યારે ${b} ધ્યાન ${kwB} તરફ લઈ જાય છે.`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `પ્રેમમાં ${a} મુખ્ય ભાવના (${loveA}) દર્શાવે છે.`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `કરિયરમાં ${a} વર્તમાન સ્થિતિ (${careerA}) દર્શાવે છે.`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `આજે ${a} (${upA}) થી શરૂઆત કરો અને ${b} (${upB}) નો સંતુલિત ઉપયોગ કરો.`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  kn: {
    synthSuffix: "ಸಂಯೋಜನೆ",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} ಮತ್ತು ${b} ಎರಡೂ ${elem} ತತ್ವವನ್ನು ಹೊಂದಿದ್ದು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯಲ್ಲಿ ${elem} ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ.`,
    elemPairs: {
      "Air+Fire": "ಅಗ್ನಿ (ಉತ್ಸಾಹ) ಮತ್ತು ವಾಯು (ಚಿಂತನೆ) ಸೇರಿ ಆಲೋಚನೆಗಳನ್ನು ತ್ವರಿತ ನಿರ್ಧಾರಗಳಾಗಿ ಬದಲಾಯಿಸುತ್ತವೆ.",
      "Earth+Water": "ಜಲ (ಭಾವನೆ) ಭೂಮಿಗೆ (ಸ್ಥಿರತೆ) ಶಕ್ತಿ ನೀಡಿ ಗಟ್ಟಿಯಾದ ರೂಪ ಕೊಡುತ್ತದೆ.",
      "Air+Water": "ಜಲ (ಒಳನೋಟ) ಮತ್ತು ವಾಯು (ತರ್ಕ) ಆಂತರಿಕ ತಿಳುವಳಿಕೆಯನ್ನು ಸ್ಪಷ್ಟ ಗಡಿಗಳೊಂದಿಗೆ ಸಮತೋಲನಗೊಳಿಸುತ್ತವೆ.",
      "Earth+Fire": "ಅಗ್ನಿ (ಪ್ರೇರಣೆ) ಮತ್ತು ಭೂಮಿ (ತಾಳ್ಮೆ) ಸೇರಿ ಶಾಶ್ವತ ಫಲಿತಾಂಶಗಳನ್ನು ತರುತ್ತವೆ.",
      "Air+Earth": "ವಾಯು (ಯೋಜನೆ) ಮತ್ತು ಭೂಮಿ (ವಾಸ್ತವ) ಯೋಜನೆಗಳನ್ನು ಪ್ರಾಯೋಗಿಕವಾಗಿ ಪರೀಕ್ಷಿಸಲು ಹೇಳುತ್ತವೆ.",
      "Fire+Water": "ಅಗ್ನಿ (ಆಸೆ) ಮತ್ತು ಜಲ (ಆಳ) ಸೇರಿ ಆಳವಾದ ಬದಲಾವಣೆಯನ್ನು ತರುತ್ತವೆ.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) ಮತ್ತು ${elB} (${b}) ಸೇರಿ ಆಂತರಿಕ ಹಾಗೂ ಬಾಹ್ಯ ಸ್ಥಿತಿಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ.`,
    yesNoMap: { yes: "ಹೌದು", no: "ಇಲ್ಲ", maybe: "ಬಹುಶಃ" },
    yesNoBothYesFmt: (a, b) => `${a} ಮತ್ತು ${b} ಎರಡೂ 'ಹೌದು' ಎಂದು ಸೂಚಿಸುತ್ತವೆ, ಇದು ಆತ್ಮವಿಶ್ವಾಸದ ಮುನ್ನಡೆಯ ಸಂಕೇತವಾಗಿದೆ.`,
    yesNoBothNoFmt: (a, b) => `${a} ಮತ್ತು ${b} ಎರಡೂ ಸದ್ಯಕ್ಕೆ 'ಇಲ್ಲ' ಅಥವಾ ಎಚ್ಚರಿಕೆಯಿಂದ ನಿಲ್ಲಲು ಸಲಹೆ ನೀಡುತ್ತವೆ.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `ಈ ಜೋಡಿ ಎಚ್ಚರಿಕೆಯ 'ಹೌದು' ಸೂಚಿಸುತ್ತದೆ (${a}: ${av}, ${b}: ${bv}).`,
    yesNoLeanNoFmt: (a, av, b, bv) => `ಈ ಸಂಯೋಜನೆ ಸದ್ಯಕ್ಕೆ 'ಇಲ್ಲ' ಅಥವಾ ಕಾಯುವಿಕೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} ಮತ್ತು ${b} ಸಮತೋಲಿತ ಶಕ್ತಿಗಳನ್ನು ತೋರಿಸುತ್ತವೆ; ಫಲಿತಾಂಶವು ಸಮಯ ಮತ್ತು ಆಯ್ಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) ಜೊತೆಗೆ ${b} (${kwB}) ಬರುವುದು ${badge ? `(${badge}) ` : ""}ಆರಂಭಿಕ ಪರಿಸ್ಥಿತಿ ಮತ್ತು ಮುಂದಿನ ಫಲಿತಾಂಶವನ್ನು ತೋರಿಸುತ್ತದೆ.`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a} ${kwA} ತರುತ್ತದೆ ಮತ್ತು ${b} ಗಮನವನ್ನು ${kwB} ಕಡೆಗೆ ತಿರುಗಿಸುತ್ತದೆ.`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `ಪ್ರೀತಿಯಲ್ಲಿ ${a} ಮೂಲ ಭಾವನೆಯನ್ನು (${loveA}) ತೋರಿಸುತ್ತದೆ.`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `ವೃತ್ತಿಯಲ್ಲಿ ${a} ಪ್ರಸ್ತುತ ಸ್ಥಿತಿಯನ್ನು (${careerA}) ತೋರಿಸುತ್ತದೆ.`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `ಇಂದು ${a} (${upA}) ಶಕ್ತಿಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ ${b} (${upB}) ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ.`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  ml: {
    synthSuffix: "സംയോജനം",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} ഉം ${b} ഉം ${elem} തത്വത്തിലുള്ള കാർഡുകളായതിനാൽ ഈ ചോദ്യത്തിൽ ${elem} ഊർജ്ജം ശക്തമാണ്.`,
    elemPairs: {
      "Air+Fire": "അഗ്നിയും (ഉത്സാഹം) വായുവും (ചിന്ത) ചേർന്ന് ആശയങ്ങളെ വേഗത്തിലുള്ള തീരുമാനങ്ങളാക്കുന്നു.",
      "Earth+Water": "ജലം (വികാരം) ഭൂമിയെ (സ്ഥിരത) പോഷിപ്പിച്ച് വികാരങ്ങൾക്ക് ഉറച്ച രൂപം നൽകുന്നു.",
      "Air+Water": "ജലവും (ഉൾക്കാഴ്ച) വായുവും (യുക്തി) മനസ്സിലെ അറിവിനെ വ്യക്തമായ അതിരുകളോടെ സന്തുലിതമാക്കുന്നു.",
      "Earth+Fire": "അഗ്നിയും (പ്രചോദനം) ഭൂമിയും (ക്ഷമ) ചേർന്ന് ശാശ്വതമായ ഫലം നൽകുന്നു.",
      "Air+Earth": "വായുവും (ആസൂത്രണം) ഭൂമിയും (യാഥാർത്ഥ്യം) പ്രായോഗിക പരിശ്രമം ആവശ്യപ്പെടുന്നു.",
      "Fire+Water": "അഗ്നിയും (തീവ്രത) ജലവും (ആഴം) ചേർന്ന് വലിയ മാറ്റങ്ങൾ സൃഷ്ടിക്കുന്നു.",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) ഉം ${elB} (${b}) ഉം ചേർന്ന് ആന്തരിക തയ്യാറെടുപ്പും ബാഹ്യ സാഹചര്യവും യോജിപ്പിക്കുന്നു.`,
    yesNoMap: { yes: "അതെ", no: "ഇല്ല", maybe: "ഒരുപക്ഷേ" },
    yesNoBothYesFmt: (a, b) => `${a} ഉം ${b} ഉം 'അതെ' എന്ന് സൂചിപ്പിക്കുന്നു; ആത്മവിശ്വാസത്തോടെ മുന്നോട്ട് പോകാം.`,
    yesNoBothNoFmt: (a, b) => `${a} ഉം ${b} ഉം ഇപ്പോൾ 'ഇല്ല' അല്ലെങ്കിൽ അല്പം കാത്തിരിക്കാൻ നിർദ്ദേശിക്കുന്നു.`,
    yesNoLeanYesFmt: (a, av, b, bv) => `ഈ ജോഡി ജാഗ്രതയോടെയുള്ള 'അതെ' സൂചിപ്പിക്കുന്നു (${a}: ${av}, ${b}: ${bv}).`,
    yesNoLeanNoFmt: (a, av, b, bv) => `ഈ സംയോജനം ഇപ്പോൾ 'ഇല്ല' അല്ലെങ്കിൽ കാത്തിരിപ്പ് നിർദ്ദേശിക്കുന്നു (${a}: ${av}, ${b}: ${bv}).`,
    yesNoMaybeFmt: (a, b) => `${a} ഉം ${b} ഉം സന്തുലിത ഊർജ്ജം കാണിക്കുന്നു; ഫലം സമയത്തെയും തീരുമാനത്തെയും ആശ്രയിച്ചിരിക്കും.`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) ഒപ്പം ${b} (${kwB}) വരുന്നത് ${badge ? `(${badge}) ` : ""}ആദ്യ സാഹചര്യത്തെയും തുടർന്നുള്ള ഫലത്തെയും വ്യക്തമാക്കുന്നു.`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a} ${kwA} നൽകുമ്പോൾ ${b} ശ്രദ്ധയെ ${kwB} എന്നതിലേക്ക് നയിക്കുന്നു.`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `പ്രണയത്തിൽ ${a} പ്രാരംഭ വികാരം (${loveA}) കാണിക്കുന്നു.`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `കരിയറിൽ ${a} ഇപ്പോഴത്തെ അവസ്ഥ (${careerA}) കാണിക്കുന്നു.`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `ഇന്ന് ${a} (${upA}) ഉപയോഗിച്ച് തുടങ്ങി ${b} (${upB}) വഴി മുന്നോട്ട് നീങ്ങുക.`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  pa: {
    synthSuffix: "ਸੁਮੇਲ",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} ਅਤੇ ${b} ਦੋਵੇਂ ${elem} ਤੱਤ ਦੇ ਹਨ, ਜਿਸ ਨਾਲ ਤੁਹਾਡੇ ਸਵਾਲ ਵਿੱਚ ${elem} ਊਰਜਾ ਬਹੁਤ ਪ੍ਰਬਲ ਹੋ ਜਾਂਦੀ ਹੈ।`,
    elemPairs: {
      "Air+Fire": "ਅੱਗ (ਉਤਸ਼ਾਹ) ਅਤੇ ਹਵਾ (ਵਿਚਾਰ) ਮਿਲ ਕੇ ਸੋਚ ਨੂੰ ਤੁਰੰਤ ਫੈਸਲਿਆਂ ਵਿੱਚ ਬਦਲਦੇ ਹਨ।",
      "Earth+Water": "ਪਾਣੀ (ਭਾਵਨਾ) ਧਰਤੀ (ਸਥਿਰਤਾ) ਨੂੰ ਪੱਕਾ ਅਤੇ ਮਜ਼ਬੂਤ ਰੂਪ ਦਿੰਦਾ ਹੈ।",
      "Air+Water": "ਪਾਣੀ (ਅੰਤਰ-ਗਿਆਨ) ਅਤੇ ਹਵਾ (ਤਰਕ) ਦਿਲ ਦੀ ਆਵਾਜ਼ ਨੂੰ ਸਾਫ਼ ਸੀਮਾਵਾਂ ਨਾਲ ਸੰਤੁਲਿਤ ਕਰਦੇ ਹਨ।",
      "Earth+Fire": "ਅੱਗ (ਪ੍ਰੇਰਣਾ) ਅਤੇ ਧਰਤੀ (ਸਬਰ) ਮਿਲ ਕੇ ਪੱਕੇ ਨਤੀਜੇ ਲਿਆਉਂਦੇ ਹਨ।",
      "Air+Earth": "ਹਵਾ (ਯੋਜਨਾ) ਅਤੇ ਧਰਤੀ (ਹਕੀਕਤ) ਸਖ਼ਤ ਮਿਹਨਤ ਅਤੇ ਜਾਂਚ ਦੀ ਮੰਗ ਕਰਦੇ ਹਨ।",
      "Fire+Water": "ਅੱਗ (ਜਜ਼ਬਾ) ਅਤੇ ਪਾਣੀ (ਡੂੰਘਾਈ) ਮਿਲ ਕੇ ਵੱਡਾ ਬਦਲਾਅ ਲਿਆਉਂਦੇ ਹਨ।",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) ਅਤੇ ${elB} (${b}) ਮਿਲ ਕੇ ਅੰਦਰੂਨੀ ਤਿਆਰੀ ਅਤੇ ਬਾਹਰੀ ਹਾਲਾਤਾਂ ਨੂੰ ਜੋੜਦੇ ਹਨ।`,
    yesNoMap: { yes: "ਹਾਂ", no: "ਨਾਂਹ", maybe: "ਸ਼ਾਇਦ" },
    yesNoBothYesFmt: (a, b) => `${a} ਅਤੇ ${b} ਦੋਵੇਂ 'ਹਾਂ' ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ, ਜੋ ਭਰੋਸੇ ਨਾਲ ਅੱਗੇ ਵਧਣ ਦਾ ਸ਼ੁਭ ਸੰਕੇਤ ਹੈ।`,
    yesNoBothNoFmt: (a, b) => `${a} ਅਤੇ ${b} ਦੋਵੇਂ ਫਿਲਹਾਲ 'ਨਾਂਹ' ਜਾਂ ਰੁਕ ਕੇ ਵਿਚਾਰ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੰਦੇ ਹਨ।`,
    yesNoLeanYesFmt: (a, av, b, bv) => `ਇਹ ਜੋੜੀ ਸਾਵਧਾਨੀ ਨਾਲ 'ਹਾਂ' ਦਿਖਾਉਂਦੀ ਹੈ (${a}: ${av}, ${b}: ${bv})।`,
    yesNoLeanNoFmt: (a, av, b, bv) => `ਇਹ ਸੁਮੇਲ ਫਿਲਹਾਲ 'ਨਾਂਹ' ਜਾਂ ਇੰਤਜ਼ਾਰ ਦਾ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ (${a}: ${av}, ${b}: ${bv})।`,
    yesNoMaybeFmt: (a, b) => `${a} ਅਤੇ ${b} ਸੰਤੁਲਿਤ ਊਰਜਾ ਦਿਖਾਉਂਦੇ ਹਨ; ਨਤੀਜਾ ਤੁਹਾਡੇ ਸਹੀ ਸਮੇਂ 'ਤੇ ਨਿਰਭਰ ਕਰੇਗਾ।`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) ਦੇ ਨਾਲ ${b} (${kwB}) ਆਉਣਾ ${badge ? `(${badge}) ` : ""}ਮੌਜੂਦਾ ਸਥਿਤੀ ਅਤੇ ਅਗਲੇ ਨਤੀਜੇ ਨੂੰ ਜੋੜ ਕੇ ਦਿਖਾਉਂਦਾ ਹੈ।`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a} ${kwA} ਲਿਆਉਂਦਾ ਹੈ ਜਦਕਿ ${b} ਧਿਆਨ ਨੂੰ ${kwB} ਵੱਲ ਮੋੜਦਾ ਹੈ।`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `ਪਿਆਰ ਵਿੱਚ ${a} ਮੁੱਖ ਭਾਵਨਾ (${loveA}) ਦਰਸਾਉਂਦਾ ਹੈ।`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `ਕਰੀਅਰ ਵਿੱਚ ${a} ਮੌਜੂਦਾ ਸਥਿਤੀ (${careerA}) ਦਿਖਾਉਂਦਾ ਹੈ।`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `ਅੱਜ ${a} (${upA}) ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰੋ ਅਤੇ ${b} (${upB}) ਦੀ ਸੇਧ ਨਾਲ ਅੱਗੇ ਵਧੋ।`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  or: {
    synthSuffix: "ସଂଯୋଗ",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} ଏବଂ ${b} ଉଭୟ ${elem} ତତ୍ତ୍ୱର ହୋଇଥିବାରୁ ଆପଣଙ୍କ ପ୍ରଶ୍ନରେ ${elem} ଶକ୍ତି ପ୍ରବଳ ହୋଇଛି।`,
    elemPairs: {
      "Air+Fire": "ଅଗ୍ନି (ଉତ୍ସାହ) ଓ ବାୟୁ (ଚିନ୍ତା) ମିଶି ଚିନ୍ତାଧାରାକୁ ଦ୍ରୁତ ନିଷ୍ପତ୍ତିରେ ପରିଣତ କରେ।",
      "Earth+Water": "ଜଳ (ଭାବନା) ପୃଥିବୀକୁ (ସ୍ଥିରତା) ପୋଷଣ କରି ଦୃଢ଼ ରୂପ ଦିଏ।",
      "Air+Water": "ଜଳ (ଅନ୍ତର୍ଜ୍ଞାନ) ଓ ବାୟୁ (ତର୍କ) ଭିତରର ସତ୍ୟକୁ ସ୍ପଷ୍ଟ ସୀମା ସହ ସନ୍ତୁଳିତ କରେ।",
      "Earth+Fire": "ଅଗ୍ନି (ପ୍ରେରଣା) ଓ ପୃଥିବୀ (ଧୈର୍ଯ୍ୟ) ମିଶି ସ୍ଥାୟୀ ଫଳ ଦିଏ।",
      "Air+Earth": "ବାୟୁ (ଯୋଜନା) ଓ ପୃଥିବୀ (ବାସ୍ତବତା) କଠିନ ପରିଶ୍ରମ ଓ ଯାଞ୍ଚ ଆବଶ୍ୟକ କରେ।",
      "Fire+Water": "ଅଗ୍ନି (ଆଗ୍ରହ) ଓ ଜଳ (ଗଭୀରତା) ମିଶି ଗଭୀର ପରିବର୍ତ୍ତନ ଆଣେ।",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) ଓ ${elB} (${b}) ମିଶି ଆଭ୍ୟନ୍ତରୀଣ ଓ ବାହ୍ୟ ପରିସ୍ଥିତିକୁ ଯୋଡ଼ନ୍ତି।`,
    yesNoMap: { yes: "ହଁ", no: "ନା", maybe: "ହୁଏତ" },
    yesNoBothYesFmt: (a, b) => `${a} ଓ ${b} ଉଭୟ 'ହଁ' ଆଡ଼କୁ ଇଙ୍ଗିତ କରୁଛନ୍ତି, ଯାହା ଆତ୍ମବିଶ୍ୱାସ ସହ ଆଗକୁ ବଢ଼ିବାର ଶୁଭ ସଙ୍କେତ।`,
    yesNoBothNoFmt: (a, b) => `${a} ଓ ${b} ଉଭୟ ଏବେ 'ନା' କିମ୍ବା ଟିକିଏ ଅଟକି ଚିନ୍ତା କରିବାର ପରାମର୍ଶ ଦିଅନ୍ତି।`,
    yesNoLeanYesFmt: (a, av, b, bv) => `ଏହି ଯୋଡ଼ି ସତର୍କତାର ସହ 'ହଁ' ସୂଚାଏ (${a}: ${av}, ${b}: ${bv})।`,
    yesNoLeanNoFmt: (a, av, b, bv) => `ଏହି ସଂଯୋଗ ଏବେ 'ନା' କିମ୍ବା ଅପେକ୍ଷାର ସଙ୍କେତ ଦିଏ (${a}: ${av}, ${b}: ${bv})।`,
    yesNoMaybeFmt: (a, b) => `${a} ଓ ${b} ସନ୍ତୁଳିତ ଶକ୍ତି ଦେଖାଉଛନ୍ତି; ଫଳାଫଳ ଆପଣଙ୍କ ସଠିକ୍ ସମୟ ଉପରେ ନିର୍ଭର କରେ।`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA}) ସହିତ ${b} (${kwB}) ଆସିବା ${badge ? `(${badge}) ` : ""}ବର୍ତ୍ତମାନ ସ୍ଥିତି ଓ ପରବର୍ତ୍ତୀ ଫଳାଫଳକୁ ଯୋଡ଼ି ଦେଖାଏ।`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a} ${kwA} ଆଣୁଥିବା ବେଳେ ${b} ଧ୍ୟାନକୁ ${kwB} ଆଡ଼କୁ ନିଏ।`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `ପ୍ରେମରେ ${a} ମୂଳ ଭାବନା (${loveA}) ସୂଚାଏ।`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `କ୍ୟାରିୟରରେ ${a} ବର୍ତ୍ତମାନ ସ୍ଥିତି (${careerA}) ଦର୍ଶାଏ।`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `ଆଜି ${a} (${upA}) ରୁ ଆରମ୍ଭ କରି ${b} (${upB}) ର ଦିଗଦର୍ଶନରେ ଚାଲନ୍ତୁ।`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
  as: {
    synthSuffix: "সংযোগ",
    headlineFmt: (a, b, badge) => `${a} + ${b} — ${badge}`,
    sameElemFmt: (a, b, elem) => `${a} আৰু ${b} দুয়োখন ${elem} তত্ত্বৰ হোৱাৰ বাবে আপোনাৰ প্ৰশ্নত ${elem} শক্তি অত্যন্ত প্ৰবল হৈছে।`,
    elemPairs: {
      "Air+Fire": "অগ্নি (উদ্যম) আৰু বায়ু (চিন্তা) মিলি ধাৰণাবোৰক দ্ৰুত সিদ্ধান্তলৈ ৰূপান্তৰিত কৰে।",
      "Earth+Water": "জল (আৱেগ) আৰু পৃথিৱী (স্থিৰতা) মিলি অনুভূতিক স্থায়ী ৰূপ দিয়ে।",
      "Air+Water": "জল (অন্তৰ্দৃষ্টি) আৰু বায়ু (যুক্তি) মিলি মনৰ জ্ঞানক স্পষ্ট সীমাৰে ভাৰসাম্য কৰে।",
      "Earth+Fire": "অগ্নি (উৎসাহ) আৰু পৃথিৱী (ধৈৰ্য) মিলি স্থায়ী ফল দিয়ে।",
      "Air+Earth": "বায়ু (পৰিকল্পনা) আৰু পৃথিৱী (বাস্তৱ) মিলি কঠোৰ পৰিশ্ৰম ও পৰীক্ষা বিচাৰে।",
      "Fire+Water": "অগ্নি (ইচ্ছা) আৰু জল (গভীৰতা) মিলি গভীৰ পৰিৱৰ্তন আনে।",
    },
    elemFallbackFmt: (elA, a, elB, b) => `${elA} (${a}) আৰু ${elB} (${b}) মিলি আভ্যন্তৰীণ আৰু বাহ্যিক পৰিস্থিতিক সংযোগ কৰে।`,
    yesNoMap: { yes: "হয়", no: "নহয়", maybe: "হয়তো" },
    yesNoBothYesFmt: (a, b) => `${a} আৰু ${b} দুয়োখনে 'হয়' ইংগিত দিছে, যি আত্মবিশ্বাসেৰে আগবঢ়াৰ শুভ সংকেত।`,
    yesNoBothNoFmt: (a, b) => `${a} আৰু ${b} দুয়োখনে এতিয়া 'নহয়' বা অলপ ৰৈ চিন্তা কৰাৰ পৰামৰ্শ দিছে।`,
    yesNoLeanYesFmt: (a, av, b, bv) => `এই যোৰাই সাৱধানতাৰে 'হয়' সূচায় (${a}: ${av}, ${b}: ${bv})।`,
    yesNoLeanNoFmt: (a, av, b, bv) => `এই সংযোগে এতিয়া 'নহয়' বা অপেক্ষাৰ ইংগিত দিয়ে (${a}: ${av}, ${b}: ${bv})।`,
    yesNoMaybeFmt: (a, b) => `${a} আৰু ${b}-ই ভাৰসাম্য শক্তি দেখুৱাইছে; ফলাফল আপোনাৰ সঠিক সময় ও পছন্দৰ ওপৰত নিৰ্ভৰ কৰিব।`,
    quickSummaryFmt: (a, kwA, b, kwB, badge) =>
      `${a} (${kwA})-ৰ সৈতে ${b} (${kwB}) অহাটো ${badge ? `(${badge}) ` : ""}আৰম্ভণিৰ অৱস্থা আৰু পৰৱৰ্তী ফলাফলক স্পষ্ট কৰে।`,
    combinedSecondFmt: (a, kwA, b, kwB) => `${a}-ই ${kwA} আনে আৰু ${b}-ই মনোযোগ ${kwB}-ৰ দিশলৈ ঘূৰায়।`,
    lovePrimaryFmt: (a, loveA, _b, _loveB) => `প্ৰেমত ${a}-ই মূল আৱেগ (${loveA}) দেখুৱায়।`,
    loveSecondFmt: (_b, loveB) => loveB,
    careerPrimaryFmt: (a, careerA, _b, _careerB) => `কেৰিয়াৰত ${a}-ই বৰ্তমান স্থিতি (${careerA}) সূচায়।`,
    careerSecondFmt: (_b, careerB) => careerB,
    dailyFmt: (a, upA, b, upB) => `আজি ${a} (${upA})-ৰ সৈতে আৰম্ভ কৰি ${b} (${upB})-ৰ দিশ অনুসৰি চলক।`,
    adviceFmt: (_a, upA, _b, upB, elemLine) => [upA, upB, elemLine],
  },
};

export function getLocalizedCombo(
  combo: TarotCombinationProfile,
  lang: LocaleCode,
): LocalizedCombinationCopy {
  if (lang === "en") {
    return {
      themeBadge: combo.themeBadge,
      headline: combo.headline,
      quickSummary: combo.quickSummary,
      elementalDynamic: combo.elementalDynamic,
      combinedMeaning: combo.combinedMeaning,
      loveMeaning: combo.loveMeaning,
      careerMeaning: combo.careerMeaning,
      cardOfTheDayNote: combo.cardOfTheDayNote,
      yesNoLabel: combo.yesNoCombined.label,
      yesNoExplanation: combo.yesNoCombined.explanation,
      advice: combo.advice,
    };
  }

  const m = COMBO_META[lang];
  const locA = getLocalizedCardNameBySlug(combo.cardASlug, combo.cardA.name, lang);
  const locB = getLocalizedCardNameBySlug(combo.cardBSlug, combo.cardB.name, lang);
  const elA = getLocalizedElement(combo.cardA.element, lang);
  const elB = getLocalizedElement(combo.cardB.element, lang);
  const quickA = getLocalizedQuickCard(combo.cardA.id, lang);
  const quickB = getLocalizedQuickCard(combo.cardB.id, lang);

  const kwA = (quickA?.keywords ?? combo.cardA.cardKeywords).slice(0, 3).join(", ");
  const kwB = (quickB?.keywords ?? combo.cardB.cardKeywords).slice(0, 3).join(", ");
  const upA = quickA?.upright ?? combo.cardA.upright[0] ?? "";
  const upB = quickB?.upright ?? combo.cardB.upright[0] ?? "";
  const loveA = quickA?.love ?? combo.cardA.love[0] ?? "";
  const loveB = quickB?.love ?? combo.cardB.love[0] ?? "";
  const careerA = quickA?.career ?? combo.cardA.career[0] ?? "";
  const careerB = quickB?.career ?? combo.cardB.career[0] ?? "";

  const curatedBadge = CURATED_THEME_BADGES[combo.slug]?.[lang];
  const themeBadge = curatedBadge ?? `${elA} × ${elB} ${m.synthSuffix}`;

  let elementalDynamic: string;
  if (combo.cardA.element === combo.cardB.element) {
    elementalDynamic = m.sameElemFmt(locA, locB, elA);
  } else {
    const pairKey = [combo.cardA.element, combo.cardB.element].sort().join("+");
    elementalDynamic = m.elemPairs[pairKey] ?? m.elemFallbackFmt(elA, locA, elB, locB);
  }

  const scoreMap: Record<YesNo, number> = { yes: 1, maybe: 0, no: -1 };
  const total = scoreMap[combo.cardA.yesNo] + scoreMap[combo.cardB.yesNo];
  let yesNoExplanation: string;
  if (total >= 2) {
    yesNoExplanation = m.yesNoBothYesFmt(locA, locB);
  } else if (total <= -2) {
    yesNoExplanation = m.yesNoBothNoFmt(locA, locB);
  } else if (total === 1) {
    yesNoExplanation = m.yesNoLeanYesFmt(locA, m.yesNoMap[combo.cardA.yesNo], locB, m.yesNoMap[combo.cardB.yesNo]);
  } else if (total === -1) {
    yesNoExplanation = m.yesNoLeanNoFmt(locA, m.yesNoMap[combo.cardA.yesNo], locB, m.yesNoMap[combo.cardB.yesNo]);
  } else {
    yesNoExplanation = m.yesNoMaybeFmt(locA, locB);
  }

  const quickSummary = m.quickSummaryFmt(locA, kwA, locB, kwB, curatedBadge);

  return {
    themeBadge,
    headline: m.headlineFmt(locA, locB, themeBadge),
    quickSummary,
    elementalDynamic,
    combinedMeaning: [
      quickSummary,
      m.combinedSecondFmt(locA, kwA, locB, kwB),
      elementalDynamic,
    ],
    loveMeaning: [
      m.lovePrimaryFmt(locA, loveA, locB, loveB),
      m.loveSecondFmt(locB, loveB),
    ],
    careerMeaning: [
      m.careerPrimaryFmt(locA, careerA, locB, careerB),
      m.careerSecondFmt(locB, careerB),
    ],
    cardOfTheDayNote: m.dailyFmt(locA, upA, locB, upB),
    yesNoLabel: m.yesNoMap[combo.yesNoCombined.verdict],
    yesNoExplanation,
    advice: m.adviceFmt(locA, upA, locB, upB, elementalDynamic),
  };
}

export const COMBINATIONS_HUB_FAQS_BY_LANG: Record<LocaleCode, { question: string; answer: string }[]> = {
  en: [
    {
      question: "How do you read two tarot cards together?",
      answer:
        "Treat the first card as the root energy, mood, or opening situation, and the second card as the modifier, direction, or outcome shaping it. Notice how their elements interact: for example, Water (Cups) cools or deepens Fire (Wands), while Air (Swords) sharpens hidden intuition from Major Arcana cards like The High Priestess.",
    },
    {
      question: "Can I check any two cards from the 78-card deck here?",
      answer:
        "Yes. Use the interactive Two-Card Combination Explorer at the top of this page to select any two cards from all 78 Major and Minor Arcana cards for instant combined symbolism, love guidance, career insight, and combined Yes or No leaning.",
    },
    {
      question: "What does it mean when The High Priestess appears with Ten of Swords?",
      answer:
        "The High Priestess with Ten of Swords signals quiet intuitive confirmation that a painful cycle or hidden doubt has finally reached complete closure. Nothing more needs to be forced open; rest in quiet discernment as dawn clears the old weight.",
    },
    {
      question: "Do reversed cards change a tarot combination?",
      answer:
        "Yes. A reversed card either turns the pairing inward (private feelings, hesitation, delayed closure) or highlights resistance to the second card's outcome. Start by reading the upright bridge first, then factor in where resistance sits.",
    },
  ],
  hi: [
    {
      question: "दो टैरो कार्ड एक साथ कैसे पढ़े जाते हैं?",
      answer: "पहले कार्ड को वर्तमान स्थिति या मूल ऊर्जा मानें और दूसरे कार्ड को उसके परिणाम, दिशा या बदलाव के रूप में पढ़ें। दोनों कार्डों के तत्वों (अग्नि, जल, वायु, पृथ्वी) का मेल भी समझें।",
    },
    {
      question: "क्या यहाँ 78 कार्डों में से किसी भी दो कार्ड का मिलान देख सकते हैं?",
      answer: "हां। ऊपर दिए गए इंटरएक्टिव टू-कार्ड एक्सप्लोरर में सभी 78 मेजर और माइनर आर्काना कार्डों में से कोई भी दो कार्ड चुनकर तुरंत संयुक्त अर्थ, प्रेम, करियर और हां/ना संकेत देख सकते हैं।",
    },
    {
      question: "उलटे (Reversed) कार्ड होने पर संयोजन का अर्थ कैसे बदलता है?",
      answer: "उल्टा कार्ड आने पर जोड़ी की ऊर्जा भीतर की ओर मुड़ जाती है या देरी, हिचकिचाहट व आंतरिक अवरोध को दर्शाती है। पहले सीधा संबंध समझें फिर अवरोध देखें।",
    },
  ],
  hinglish: [
    {
      question: "Do tarot cards ko ek saath kaise padhte hain?",
      answer: "Pehla card current mood ya root situation dikhata hai, aur doosra card aage ka direction ya result batata hai. Dono cards ke elements ka combination bhi dhyan se dekhein.",
    },
    {
      question: "Kya yahan 78-card deck ke kisi bhi do cards ka combination check kar sakte hain?",
      answer: "Haan, upar diye gaye Two-Card Explorer se aap sabhi 78 Major aur Minor Arcana cards mein se koi bhi 2 select karke turant love, career aur Yes/No synthesis dekh sakte hain.",
    },
    {
      question: "Kya reversed cards combination ka meaning badalte hain?",
      answer: "Haan, reversed card energy ko inward ya delay kar sakta hai. Pehle upright bridge samjhein aur phir dekhein ki kis card mein resistance aa rahi hai.",
    },
  ],
  bn: [
    {
      question: "একসাথে দুটি ট্যারো কার্ড কীভাবে পড়বেন?",
      answer: "প্রথম কার্ডকে বর্তমান অবস্থা বা মূল শক্তি হিসেবে ধরুন এবং দ্বিতীয় কার্ডটিকে তার পরবর্তী দিক বা ফলাফল হিসেবে দেখুন। দুটি কার্ডের তত্ত্বগত মিলও বিবেচনা করুন।",
    },
    {
      question: "এখানে কি ৭৮টি কার্ডের যেকোনো দুটির মিলন দেখা যায়?",
      answer: "হ্যাঁ, উপরের ইন্টারঅ্যাক্টিভ এক্সপ্লোরার থেকে ৭৮টি কার্ডের যেকোনো দুটি বেছে নিয়ে প্রেম, ক্যারিয়ার ও হ্যাঁ/না নির্দেশনা দেখতে পারবেন।",
    },
    {
      question: "উল্টো (Reversed) কার্ড কি কম্বিনেশনের অর্থ পরিবর্তন করে?",
      answer: "হ্যাঁ, উল্টো কার্ড এলে শক্তির প্রবাহে বিলম্ব বা অন্তর্মুখী বাধা তৈরি হয়। প্রথমে সোজা অর্থ বুঝে তারপর বাধার স্থানটি বিচার করুন।",
    },
  ],
  te: [
    {
      question: "రెండు టారో కార్డులను కలిపి ఎలా చదవాలి?",
      answer: "మొదటి కార్డును ప్రస్తుత పరిస్థితి లేదా మూల శక్తిగా, రెండవ కార్డును దాని తదుపరి దిశ లేదా ఫలితంగా పరిగణించి చదవాలి.",
    },
    {
      question: "78 కార్డులలో ఏ రెండు కార్డులనైనా ఇక్కడ సరిపోల్చవచ్చా?",
      answer: "అవును, పైనున్న టూ-కార్డ్ ఎక్స్‌ప్లోరర్‌లో ఏవైనా రెండు కార్డులను ఎంచుకుని ప్రేమ, కెరీర్ మరియు Yes/No వివరాలు చూడవచ్చు.",
    },
    {
      question: "తలకిందుల కార్డులు కాంబినేషన్ అర్థాన్ని మారుస్తాయా?",
      answer: "అవును, తలకిందుల కార్డు ఆలస్యాన్ని లేదా అంతర్గత అడ్డంకిని సూచిస్తుంది.",
    },
  ],
  mr: [
    {
      question: "दोन टॅरो कार्डे एकत्र कशी वाचली जातात?",
      answer: "पहिले कार्ड मूळ परिस्थिती किंवा ऊर्जा मानून दुसरे कार्ड त्याचा पुढील परिणाम किंवा दिशा म्हणून वाचावे. दोन्ही कार्डांच्या तत्त्वांचा संगम देखील लक्षात घ्या.",
    },
    {
      question: "येथे ७८ कार्डांपैकी कोणत्याही दोन कार्डांची जोडी तपासता येते का?",
      answer: "होय, वरील टू-कार्ड एक्सप्लोररमधून तुम्ही सर्व ७८ कार्डांमधून कोणतीही दोन कार्डे निवडून प्रेम, करिअर व होय/नाही अर्थ पाहू शकता.",
    },
    {
      question: "उलट्या कार्डांमुळे संयोजनाचा अर्थ बदलतो का?",
      answer: "होय, उलटे कार्ड आल्यास विलंब किंवा अंतर्गत अडथळा दर्शविला जातो. आधी सरळ संबंध समजून घेऊन मग अडथळा पहा.",
    },
  ],
  ta: [
    {
      question: "இரண்டு டாரோட் அட்டைகளை ஒன்றாகப் படிப்பது எப்படி?",
      answer: "முதல் அட்டையைத் தற்போதைய நிலையாகவும் இரண்டாவது அட்டையை அதன் விளைவு அல்லது திசையாகவும் கருதிப் படிக்க வேண்டும்.",
    },
    {
      question: "78 அட்டைகளில் எந்த இரண்டு அட்டைகளையும் இங்கே இணைத்துப் பார்க்கலாமா?",
      answer: "ஆம், மேலே உள்ள டூ-கார்டு தேடல் கருவியில் எந்த இரண்டு அட்டைகளையும் தேர்வு செய்து காதல், தொழில் மற்றும் Yes/No பலன்களை உடனே பார்க்கலாம்.",
    },
    {
      question: "தலைகீழ் அட்டைகள் இணைப்பின் பொருளை மாற்றுமா?",
      answer: "ஆம், தலைகீழ் அட்டை தாமதம் அல்லது உள்மனத் தடையைக் குறிக்கும்.",
    },
  ],
  gu: [
    {
      question: "બે ટેરો કાર્ડ સાથે કેવી રીતે વાંચવા?",
      answer: "પહેલા કાર્ડને વર્તમાન સ્થિતિ અને બીજા કાર્ડને તેના આવનારા પરિણામ કે દિશા તરીકે વાંચો, અને બંનેના તત્વોનું સંયોજન પણ જુઓ.",
    },
    {
      question: "શું અહીં ૭૮માંથી કોઈ પણ બે કાર્ડનું સંયોજન તપાસી શકાય?",
      answer: "હા, ઉપરના ટૂ-કાર્ડ એક્સપ્લોરરથી કોઈ પણ બે કાર્ડ પસંદ કરીને પ્રેમ, કરિયર અને હા/ના માર્ગદર્શન તરત મેળવી શકો છો.",
    },
    {
      question: "શું ઊંધા કાર્ડ સંયોજનનો અર્થ બદલે છે?",
      answer: "હા, ઊંધું કાર્ડ વિલંબ અથવા આંતરિક અવરોધ સૂચવે છે.",
    },
  ],
  kn: [
    {
      question: "ಎರಡು ಟ್ಯಾರೋ ಕಾರ್ಡ್‌ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಹೇಗೆ ಓದಬೇಕು?",
      answer: "ಮೊದಲ ಕಾರ್ಡ್ ಅನ್ನು ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ ಎಂದು ಮತ್ತು ಎರಡನೆಯದನ್ನು ಮುಂದಿನ ಫಲಿತಾಂಶ ಅಥವಾ ದಿಕ್ಕು ಎಂದು ಪರಿಗಣಿಸಿ ಓದಿ.",
    },
    {
      question: "ಇಲ್ಲಿ 78 ಕಾರ್ಡ್‌ಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಎರಡು ಕಾರ್ಡ್‌ಗಳನ್ನು ಪರೀಕ್ಷಿಸಬಹುದೇ?",
      answer: "ಹೌದು, ಮೇಲಿನ ಟೂ-ಕಾರ್ಡ್ ಎಕ್ಸ್‌ಪ್ಲೋರರ್ ಮೂಲಕ ಯಾವುದೇ ಎರಡು ಕಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ ಪ್ರೀತಿ, ವೃತ್ತಿ ಮತ್ತು ಹೌದು/ಇಲ್ಲ ಫಲಿತಾಂಶ ನೋಡಬಹುದು.",
    },
    {
      question: "ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್‌ಗಳು ಜೋಡಿಯ ಅರ್ಥವನ್ನು ಬದಲಾಯಿಸುತ್ತವೆಯೇ?",
      answer: "ಹೌದು, ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್ ವಿಳಂಬ ಅಥವಾ ಆಂತರಿಕ ಅಡೆತಡೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    },
  ],
  ml: [
    {
      question: "രണ്ട് ടാരോ കാർഡുകൾ ഒരുമിച്ച് എങ്ങനെ വായിക്കാം?",
      answer: "ആദ്യ കാർഡിനെ നിലവിലെ സാഹചര്യമായും രണ്ടാമത്തേതിനെ വരാനിരിക്കുന്ന ഫലമായോ ദിശയായോ കണ്ട് വായിക്കുക.",
    },
    {
      question: "78 കാർഡുകളിൽ ഏത് രണ്ട് കാർഡുകളുടെയും സംയോജനം ഇവിടെ പരിശോധിക്കാമോ?",
      answer: "അതെ, മുകളിലുള്ള ടൂ-കാർഡ് എക്സ്‌പ്ലോററിൽ ഏത് രണ്ട് കാർഡുകളും തിരഞ്ഞെടുത്ത് പ്രണയം, കരിയർ, അതെ/ഇല്ല ഫലങ്ങൾ കാണാം.",
    },
    {
      question: "തലതിരിഞ്ഞ കാർഡുകൾ സംയോജനത്തിന്റെ അർത്ഥം മാറ്റുമോ?",
      answer: "അതെ, തലതിരിഞ്ഞ കാർഡ് കാലതാമസമോ ആന്തരിക തടസ്സമോ സൂചിപ്പിക്കുന്നു.",
    },
  ],
  pa: [
    {
      question: "ਦੋ ਟੈਰੋ ਕਾਰਡ ਇਕੱਠੇ ਕਿਵੇਂ ਪੜ੍ਹੇ ਜਾਂਦੇ ਹਨ?",
      answer: "ਪਹਿਲੇ ਕਾਰਡ ਨੂੰ ਮੌਜੂਦਾ ਸਥਿਤੀ ਅਤੇ ਦੂਜੇ ਕਾਰਡ ਨੂੰ ਆਉਣ ਵਾਲੇ ਨਤੀਜੇ ਜਾਂ ਦਿਸ਼ਾ ਵਜੋਂ ਪੜ੍ਹੋ।",
    },
    {
      question: "ਕੀ ਇੱਥੇ 78 ਕਾਰਡਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਦੋ ਕਾਰਡਾਂ ਦਾ ਸੁਮੇਲ ਦੇਖਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
      answer: "ਹਾਂ, ਉੱਪਰ ਦਿੱਤੇ ਟੂ-ਕਾਰਡ ਐਕਸਪਲੋਰਰ ਤੋਂ ਕੋਈ ਵੀ ਦੋ ਕਾਰਡ ਚੁਣ ਕੇ ਪਿਆਰ, ਕਰੀਅਰ ਅਤੇ ਹਾਂ/ਨਾਂਹ ਸੰਕੇਤ ਦੇਖ ਸਕਦੇ ਹੋ।",
    },
    {
      question: "ਕੀ ਉਲਟੇ ਕਾਰਡ ਸੁਮੇਲ ਦਾ ਅਰਥ ਬਦਲਦੇ ਹਨ?",
      answer: "ਹਾਂ, ਉਲਟਾ ਕਾਰਡ ਦੇਰੀ ਜਾਂ ਅੰਦਰੂਨੀ ਰੁਕਾਵਟ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।",
    },
  ],
  or: [
    {
      question: "ଦୁଇଟି ଟ୍ୟାରୋ କାର୍ଡ ଏକାଠି କିପରି ପଢ଼ିବେ?",
      answer: "ପ୍ରଥମ କାର୍ଡକୁ ବର୍ତ୍ତମାନର ସ୍ଥିତି ଏବଂ ଦ୍ୱିତୀୟ କାର୍ଡକୁ ପରବର୍ତ୍ତୀ ଫଳାଫଳ ବା ଦିଗ ଭାବେ ପଢ଼ନ୍ତୁ।",
    },
    {
      question: "ଏଠାରେ ୭୮ଟି କାର୍ଡ ମଧ୍ୟରୁ ଯେକୌଣସି ଦୁଇଟି କାର୍ଡର ସଂଯୋଗ ଦେଖିହେବ କି?",
      answer: "ହଁ, ଉପରୋକ୍ତ ଟୁ-କାର୍ଡ ଏକ୍ସପ୍ଲୋରରରେ ଯେକୌଣସି ଦୁଇଟି କାର୍ଡ ବାଛି ପ୍ରେମ, କ୍ୟାରିୟର୍ ଓ ହଁ/ନା ଫଳାଫଳ ଦେଖିପାରିବେ।",
    },
    {
      question: "ଓଲଟା କାର୍ଡ ସଂଯୋଗର ଅର୍ଥ ବଦଳାଏ କି?",
      answer: "ହଁ, ଓଲଟା କାର୍ଡ ବିଳମ୍ବ କିମ୍ବା ଆଭ୍ୟନ୍ତରୀଣ ବାଧା ସୂଚାଏ।",
    },
  ],
  as: [
    {
      question: "দুখন টেৰো কাৰ্ড একেলগে কেনেকৈ পঢ়া হয়?",
      answer: "প্ৰথম কাৰ্ডখনক বৰ্তমান অৱস্থা আৰু দ্বিতীয় কাৰ্ডখনক পৰৱৰ্তী ফলাফল বা দিশ হিচাপে পঢ়ক।",
    },
    {
      question: "ইয়াত ৭৮খন কাৰ্ডৰ যিকোনো দুখনৰ সংযোগ চাব পাৰিনে?",
      answer: "হয়, ওপৰৰ টু-কাৰ্ড এক্সপ্ল'ৰাৰত যিকোনো দুখন কাৰ্ড বাছি প্ৰেম, কেৰিয়াৰ আৰু হয়/নহয় সংকেত চাব পাৰে।",
    },
    {
      question: "ওলোটা কাৰ্ডে সংযোগৰ অৰ্থ সলনি কৰেনে?",
      answer: "হয়, ওলোটা কাৰ্ডে পলম বা আভ্যন্তৰীণ বাধাৰ ইংগিত দিয়ে।",
    },
  ],
};

export function getLocalizedComboHubFaqs(lang: LocaleCode): { question: string; answer: string }[] {
  return COMBINATIONS_HUB_FAQS_BY_LANG[lang] ?? COMBINATIONS_HUB_FAQS_BY_LANG.en;
}
