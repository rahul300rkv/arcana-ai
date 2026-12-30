import type { LocaleCode } from "./types";
import type { MulankBhagyankProfile, PairHarmony } from "@/data/mulank-bhagyank-pairs";
import { buildMulankBhagyankPair, getNumberEssence, PAIRS_UPDATED } from "@/data/mulank-bhagyank-pairs";
import { getLocalizedCardNameBySlug } from "./card-terms";

const MULANK_WORD: Record<LocaleCode, string> = {
  en: "Mulank", hi: "मूलांक", hinglish: "Mulank", bn: "মূলাঙ্ক",
  te: "మూలాంకం", mr: "मूलांक", ta: "மூல எண்", gu: "મૂળાંક",
  kn: "ಮೂಲಾಂಕ", ml: "മൂലാംഗം", pa: "ਮੂਲਾਂਕ", or: "ମୂଳାଙ୍କ", as: "মূলাংক",
};

const BHAGYANK_WORD: Record<LocaleCode, string> = {
  en: "Bhagyank", hi: "भाग्यांक", hinglish: "Bhagyank", bn: "ভাগ্যাঙ্ক",
  te: "భాగ్యాంకం", mr: "भाग्यांक", ta: "விதி எண்", gu: "ભાગ્યાંક",
  kn: "ಭಾಗ್ಯಾಂಕ", ml: "ഭാഗ്യാങ്കം", pa: "ਭਾਗਾਂਕ", or: "ଭାଗ୍ୟାଙ୍କ", as: "ভাগ্যাংক",
};

type LMap<T = string> = Record<LocaleCode, T>;

const SHORT_PLANET: Record<number, LMap> = {
  1: {
    en: "Surya", hi: "सूर्य", hinglish: "Surya", bn: "সূর্য", te: "సూర్య", mr: "सूर्य",
    ta: "சூரியன்", gu: "સૂર્ય", kn: "ಸೂರ್ಯ", ml: "സൂര്യൻ", pa: "ਸੂਰਜ", or: "ସୂର୍ଯ୍ୟ", as: "সূৰ্য",
  },
  2: {
    en: "Chandra", hi: "चंद्र", hinglish: "Chandra", bn: "চন্দ্র", te: "చంద్ర", mr: "चंद्र",
    ta: "சந்திரன்", gu: "ચંદ્ર", kn: "ಚಂದ್ರ", ml: "ചന്ദ്രൻ", pa: "ਚੰਦਰ", or: "ଚନ୍ଦ୍ର", as: "চন্দ্ৰ",
  },
  3: {
    en: "Guru", hi: "गुरु", hinglish: "Guru", bn: "বৃহস্পতি", te: "గురు", mr: "गुरू",
    ta: "குரு", gu: "ગુરુ", kn: "ಗುರು", ml: "ഗുരു", pa: "ਗੁਰੂ", or: "ଗୁରୁ", as: "গুৰু",
  },
  4: {
    en: "Rahu", hi: "राहु", hinglish: "Rahu", bn: "রাহু", te: "రాహు", mr: "राहू",
    ta: "ராகு", gu: "રાહુ", kn: "ರಾಹು", ml: "രാഹു", pa: "ਰਾਹੂ", or: "ରାହୁ", as: "ৰাহু",
  },
  5: {
    en: "Budha", hi: "बुध", hinglish: "Budha", bn: "বুধ", te: "బుధ", mr: "बुध",
    ta: "புதன்", gu: "બુધ", kn: "ಬುಧ", ml: "ബുധൻ", pa: "ਬੁੱਧ", or: "ବୁଧ", as: "বুধ",
  },
  6: {
    en: "Shukra", hi: "शुक्र", hinglish: "Shukra", bn: "শুক্র", te: "శుక్ర", mr: "शुक्र",
    ta: "சுக்கிரன்", gu: "શુક્ર", kn: "ಶುಕ್ರ", ml: "ശുക്രൻ", pa: "ਸ਼ੁੱਕਰ", or: "ଶୁକ୍ର", as: "শুক্ৰ",
  },
  7: {
    en: "Ketu", hi: "केतु", hinglish: "Ketu", bn: "কেতু", te: "కేతు", mr: "केतू",
    ta: "கேது", gu: "કેતુ", kn: "ಕೇತು", ml: "കേതു", pa: "ਕੇਤੂ", or: "କେତୁ", as: "কেতু",
  },
  8: {
    en: "Shani", hi: "शनि", hinglish: "Shani", bn: "শনি", te: "శని", mr: "शनी",
    ta: "சனி", gu: "શનિ", kn: "ಶನಿ", ml: "ശനി", pa: "ਸ਼ਨੀ", or: "ଶନି", as: "শনি",
  },
  9: {
    en: "Mangal", hi: "मंगल", hinglish: "Mangal", bn: "মঙ্গল", te: "కుజ", mr: "मंगळ",
    ta: "செவ்வாய்", gu: "મંગળ", kn: "ಮಂಗಳ", ml: "ചൊവ്വ", pa: "ਮੰਗਲ", or: "ମଙ୍ଗଳ", as: "মঙ্গল",
  },
};

const DAY_NAMES: Record<string, LMap> = {
  Sunday: {
    en: "Sunday", hi: "रविवार", hinglish: "Ravivar (Sunday)", bn: "রবিবার", te: "ఆదివారం", mr: "रविवार",
    ta: "ஞாயிறு", gu: "રવિવાર", kn: "ಭಾನುವಾರ", ml: "ഞായറാഴ്ച", pa: "ਐਤਵਾਰ", or: "ରବିବାର", as: "দেওবাৰ",
  },
  Monday: {
    en: "Monday", hi: "सोमवार", hinglish: "Somvar (Monday)", bn: "সোমবার", te: "సోమవారం", mr: "सोमवार",
    ta: "திங்கள்", gu: "સોમવાર", kn: "ಸೋಮವಾರ", ml: "തിങ്കളാഴ്ച", pa: "ਸੋਮਵਾਰ", or: "ସୋମବାର", as: "সোমবাৰ",
  },
  Tuesday: {
    en: "Tuesday", hi: "मंगलवार", hinglish: "Mangalvar (Tuesday)", bn: "মঙ্গলবার", te: "మంగళవారం", mr: "मंगळवार",
    ta: "செவ்வாய்", gu: "મંગળવાર", kn: "ಮಂಗಳವಾರ", ml: "ചൊവ്വാഴ്ച", pa: "ਮੰਗਲਵਾਰ", or: "ମଙ୍ଗଳବାର", as: "মঙ্গলবাৰ",
  },
  Wednesday: {
    en: "Wednesday", hi: "बुधवार", hinglish: "Budhvar (Wednesday)", bn: "বুধবার", te: "బుధవారం", mr: "बुधवार",
    ta: "புதன்", gu: "બુધવાર", kn: "ಬುಧವಾರ", ml: "ബുധനാഴ്ച", pa: "ਬੁੱਧਵਾਰ", or: "ବୁଧବାର", as: "বুধবাৰ",
  },
  Thursday: {
    en: "Thursday", hi: "गुरुवार", hinglish: "Guruvar (Thursday)", bn: "বৃহস্পতিবার", te: "గురువారం", mr: "गुरुवार",
    ta: "வியாழன்", gu: "ગુરુવાર", kn: "ಗುರುವಾರ", ml: "വ്യാഴാഴ്ച", pa: "ਵੀਰਵਾਰ", or: "ଗୁରୁବାର", as: "বৃহস্পতিবাৰ",
  },
  Friday: {
    en: "Friday", hi: "शुक्रवार", hinglish: "Shukravar (Friday)", bn: "शुक्रবার".replace("शुक्र", "শুক্র"), te: "శుక్రవారం", mr: "शुक्रवार",
    ta: "வெள்ளி", gu: "શુક્રવાર", kn: "ಶುಕ್ರವಾರ", ml: "വെള്ളിയാഴ്ച", pa: "ਸ਼ੁੱਕਰਵਾਰ", or: "ଶୁକ୍ରବାର", as: "শুক্ৰবাৰ",
  },
  Saturday: {
    en: "Saturday", hi: "शनिवार", hinglish: "Shanivar (Saturday)", bn: "শনিবার", te: "శనివారం", mr: "शनिवार",
    ta: "சனி", gu: "શનિવાર", kn: "ಶನಿವಾರ", ml: "ശനിയാഴ്ച", pa: "ਸ਼ਨੀਵਾਰ", or: "ଶନିବାର", as: "শনিবাৰ",
  },
};

const COLOUR_NAMES: Record<string, LMap> = {
  "Sun gold": {
    en: "Sun gold", hi: "सूर्य सुनहरा", hinglish: "Sun gold", bn: "সোনালি", te: "సూర్య బంగారు", mr: "सूर्य सोनेरी",
    ta: "சூரிய பொன்னிறம்", gu: "સોનેરી", kn: "ಸೂರ್ಯ ಚಿನ್ನದ ಬಣ್ಣ", ml: "സ്വർണ്ണ നിറം", pa: "ਸੁਨਹਿਰੀ", or: "ସୁନେଲି", as: "সোণালী",
  },
  Amber: {
    en: "Amber", hi: "अंबर नारंगी", hinglish: "Amber", bn: "অ্যাম্বার কমলা", te: "అంబర్", mr: "अंबर केशरी",
    ta: "அம்பர்", gu: "કેસરી અંબર", kn: "ಅಂಬರ್", ml: "ആംബർ", pa: "ਅੰਬਰ", or: "ଅମ୍ବର", as: "এম্বাৰ",
  },
  "Pearl white": {
    en: "Pearl white", hi: "मोती सफेद", hinglish: "Pearl white", bn: "মুক্তো সাদা", te: "ముత్యపు తెలుపు", mr: "मोती पांढरा",
    ta: "முத்து வெள்ளை", gu: "મોતી સફેદ", kn: "ಮುತ್ತು ಬಿಳಿ", ml: "മുത്തു വെള്ള", pa: "ਮੋਤੀ ਚਿੱਟਾ", or: "ମୋତି ଧଳା", as: "মুকুতা বগা",
  },
  Silver: {
    en: "Silver", hi: "चांदी रंग", hinglish: "Silver", bn: "রুপালি", te: "వెండి", mr: "चंदेरी",
    ta: "வெள்ளி", gu: "ચાંદી", kn: "ಬೆಳ್ಳಿ", ml: "വെള്ളി", pa: "ਚਾਂਦੀ", or: "ରୂପା", as: "ৰূপালী",
  },
  "Saffron yellow": {
    en: "Saffron yellow", hi: "केसरिया पीला", hinglish: "Saffron yellow", bn: "জাফরান হলুদ", te: "కుంకుమ పసుపు", mr: "केशरी पिवळा",
    ta: "குங்கும மஞ்சள்", gu: "કેસરિયો પીળો", kn: "ಕೇಸರಿ ಹಳದಿ", ml: "കുങ്കുമ മഞ്ഞ", pa: "ਕੇਸਰੀ ਪੀਲਾ", or: "କେଶରୀ ହଳଦିଆ", as: "কেশৰ হালধীয়া",
  },
  "Warm cream": {
    en: "Warm cream", hi: "क्रीम रंग", hinglish: "Warm cream", bn: "ক্রিম রঙ", te: "క్రీమ్", mr: "फिका क्रीम",
    ta: "கிரீம் நிறம்", gu: "ક્રીમ", kn: "ಕ್ರೀಮ್", ml: "ക്രീം", pa: "ਕਰੀਮ", or: "କ୍ରିମ୍", as: "ক্ৰীম",
  },
  "Electric blue": {
    en: "Electric blue", hi: "इलेक्ट्रिक नीला", hinglish: "Electric blue", bn: "ইলেকট্রিক নীল", te: "నీలం", mr: "गडद निळा",
    ta: "நீலம்", gu: "ઈલેક્ટ્રિક વાદળી", kn: "ನೀಲಿ", ml: "നീല", pa: "ਨੀਲਾ", or: "ନୀଳ", as: "নীলা",
  },
  "Slate grey": {
    en: "Slate grey", hi: "स्लेटी ग्रे", hinglish: "Slate grey", bn: "স্লেট ধূসর", te: "స్లేట్ గ్రే", mr: "राखाडी",
    ta: "சாம்பல் நிறம்", gu: "સ્લેટ ગ્રે", kn: "ಬೂದು", ml: "ചാരനിറം", pa: "ਸਲੇਟੀ", or: "ଧୂସର", as: "ধোঁৱা বৰণ",
  },
  "Emerald green": {
    en: "Emerald green", hi: "पन्ना हरा", hinglish: "Emerald green", bn: "পান্না সবুজ", te: "పచ్చ", mr: "पाचू हिरवा",
    ta: "மரகதப் பச்சை", gu: "પન્ના લીલો", kn: "ಪಚ್ಚೆ ಹಸಿರು", ml: "മരതക പച്ച", pa: "ਪੰਨਾ ਹਰਾ", or: "ପନ୍ନା ସବୁଜ", as: "পান্না সেউজীয়া",
  },
  Ivory: {
    en: "Ivory", hi: "हाथीदांत सफेद", hinglish: "Ivory", bn: "হলদেটে সাদা", te: "దంతపు తెలుపు", mr: "हस्तिदंती पांढरा",
    ta: "தந்த வெள்ளை", gu: "હાથીદાંત સફેદ", kn: "ದಂತದ ಬಿಳಿ", ml: "ഐവറി", pa: "ਹਾਥੀਦੰਦ ਚਿੱਟਾ", or: "ହାତୀଦାନ୍ତ ଧଳା", as: "আইভৰী",
  },
  "Rose ivory": {
    en: "Rose ivory", hi: "गुलाबी क्रीम", hinglish: "Rose ivory", bn: "গোলাপি সাদা", te: "గులాబీ తెలుపు", mr: "गुलाबी क्रीम",
    ta: "ரோஸ் வெள்ளை", gu: "ગુલાબી સફેદ", kn: "ಗುಲಾಬಿ ಬಿಳಿ", ml: "റോസ് വെള്ള", pa: "ਗੁਲਾਬੀ ਕਰੀਮ", or: "ଗୋଲାପୀ ଧଳା", as: "গোলাপী বগা",
  },
  "Pastel blue": {
    en: "Pastel blue", hi: "हल्का नीला", hinglish: "Pastel blue", bn: "হালকা নীল", te: "లేత నీలం", mr: "फिकट निळा",
    ta: "மென் நீலம்", gu: "આછો વાદળી", kn: "ತಿಳಿ ನೀಲಿ", ml: "ഇളം നീല", pa: "ਹਲਕਾ ਨੀਲਾ", or: "ହାଲୁକା ନୀଳ", as: "পাতল নীলা",
  },
  "Soft gold": {
    en: "Soft gold", hi: "हल्का सुनहरा", hinglish: "Soft gold", bn: "হালকা সোনালি", te: "లేత బంగారు", mr: "मृदू सोनेरी",
    ta: "மென் பொன்னிறம்", gu: "આછો સોનેરી", kn: "ತಿಳಿ ಚಿನ್ನ", ml: "മൃദു സ്വർണ്ണം", pa: "ਹਲਕਾ ਸੁਨਹਿਰੀ", or: "ହାଲୁକା ସୁନେଲି", as: "পাতল সোণালী",
  },
  "Misty green": {
    en: "Misty green", hi: "हल्का हरा", hinglish: "Misty green", bn: "হালকা সবুজ", te: "లేత ఆకుపచ్చ", mr: "सौम्य हिरवा",
    ta: "மென் பச்சை", gu: "આછો લીલો", kn: "ತಿಳಿ ಹಸಿರು", ml: "ഇളം പച്ച", pa: "ਹਲਕਾ ਹਰਾ", or: "ହାଲୁକା ସବୁଜ", as: "পাতল সেউজীয়া",
  },
  "Midnight navy": {
    en: "Midnight navy", hi: "गहरा नेवी नीला", hinglish: "Midnight navy", bn: "গাঢ় নীল", te: "ముదురు నీలం", mr: "गडद नेव्ही निळा",
    ta: "கருநீலம்", gu: "ઘેરો વાદળી", kn: "ಗಾಢ ನೀಲಿ", ml: "കടും നീല", pa: "ਗੂੜ੍ਹਾ ਨੀਲਾ", or: "ଗାଢ଼ ନୀଳ", as: "ডাঠ নীলা",
  },
  Charcoal: {
    en: "Charcoal", hi: "चारकोल काला", hinglish: "Charcoal", bn: "কালচে ধূসর", te: "నలుపు బూడిద", mr: "गडद काळा-राखाडी",
    ta: "கரி நிறம்", gu: "ચારકોલ", kn: "ಕಡು ಬೂದು", ml: "കടും ചാരനിറം", pa: "ਚਾਰਕੋਲ", or: "କଳା ଧୂସର", as: "ক’লা ধোঁৱা",
  },
  Crimson: {
    en: "Crimson", hi: "गहरा लाल", hinglish: "Crimson", bn: "গাঢ় লাল", te: "ముదురు ఎరుపు", mr: "गडद लाल",
    ta: "அடர் சிவப்பு", gu: "ઘેરો લાલ", kn: "ಗಾಢ ಕೆಂಪು", ml: "കടും ചുവപ്പ്", pa: "ਗੂੜ੍ਹਾ ਲਾਲ", or: "ଗାଢ଼ ଲାଲ", as: "গাঢ় ৰঙা",
  },
  "Coral saffron": {
    en: "Coral saffron", hi: "मूंगा केसरिया", hinglish: "Coral saffron", bn: "প্রবাল লাল-কমলা", te: "పగడపు ఎరుపు", mr: "पोवळा भगवा",
    ta: "பவளச் சிவப்பு", gu: "પરવાળા કેસરી", kn: "ಹವಳ ಕೆಂಪು", ml: "പവിഴ നിറം", pa: "ਮੂੰਗਾ ਕੇਸਰੀ", or: "ପ୍ରବାଳ ରଙ୍ଗ", as: "পোৱাল ৰং",
  },
  "Soft cream": {
    en: "Soft cream", hi: "हल्का क्रीम", hinglish: "Halka cream", bn: "হালকা ক্রিম", te: "లేత క్రీమ్", mr: "सौम्य क्रीम",
    ta: "மென் கிரீம்", gu: "આછો ક્રીમ", kn: "ತಿಳಿ ಕ್ರೀಮ್", ml: "ഇളം ക്രീം", pa: "ਹਲਕਾ ਕਰੀਮ", or: "ହାଲୁକା କ୍ରିମ୍", as: "পাতল ক্ৰীম",
  },
  "Moon silver": {
    en: "Moon silver", hi: "चांदनी रूपहला", hinglish: "Chandni silver", bn: "রুপালি চাঁদনি", te: "చంద్ర వెండి", mr: "चंद्र चंदेरी",
    ta: "நிலவு வெள்ளி", gu: "ચંદ્ર ચાંદી", kn: "ಚಂದ್ರ ಬೆಳ್ಳಿ", ml: "നിലാവെള്ളി", pa: "ਚਾਂਦਨੀ ਚਾਂਦੀ", or: "ଚାନ୍ଦିନୀ ରୂପା", as: "জোনাকী ৰূপালী",
  },
  "Turmeric yellow": {
    en: "Turmeric yellow", hi: "हल्दी पीला", hinglish: "Haldi peela", bn: "হলুদ", te: "పసుపు", mr: "हळदी पिवळा",
    ta: "மஞ்சள்", gu: "હળદર પીળો", kn: "ಅರಿಶಿನ ಹಳದಿ", ml: "മഞ്ഞൾ മഞ്ഞ", pa: "ਹਲਦੀ ਪੀਲਾ", or: "ହଳଦୀ ହଳଦିଆ", as: "হালধীয়া",
  },
  "Saffron gold": {
    en: "Saffron gold", hi: "केसरिया सुनहरा", hinglish: "Kesariya sunahra", bn: "জাফরানি সোনালি", te: "కుంకుమ బంగారు", mr: "केशरी सोनेरी",
    ta: "குங்கும பொன்னிறம்", gu: "કેસર સોનેરી", kn: "ಕೇಸರಿ ಚಿನ್ನ", ml: "കുങ്കുമ സ്വർണ്ണം", pa: "ਕੇਸਰੀ ਸੁਨਹਿਰੀ", or: "କେଶରୀ ସୁନେଲି", as: "কেশৰ সোণালী",
  },
  "Warm amber": {
    en: "Warm amber", hi: "गर्म अंबर", hinglish: "Garam amber", bn: "উষ্ণ অ্যাম্বার", te: "వెచ్చని అంబర్", mr: "उबदार अंबर",
    ta: "இளஞ்சூட்டு அம்பர்", gu: "હૂંફાળો અંબર", kn: "ಬೆಚ್ಚಗಿನ ಅಂಬರ್", ml: "ഊഷ്മള ആംബർ", pa: "ਨਿੱਘਾ ਅੰਬਰ", or: "ଉଷ୍ଣ ଅମ୍ବର", as: "উষ্ণ এম্বাৰ",
  },
  "Smoke grey": {
    en: "Smoke grey", hi: "धुंधला स्लेटी", hinglish: "Dhundhla grey", bn: "ধোঁয়াটে ধূসর", te: "పొగ బూడిద", mr: "धूसर राखाडी",
    ta: "புகை சாம்பல்", gu: "ધુમાડિયો રાખોડી", kn: "ಹೊಗೆ ಬೂದು", ml: "പുക ചാരനിറം", pa: "ਧੂੰਆਂ ਸਲੇਟੀ", or: "ଧୂଆଁ ଧୂସର", as: "ধোঁৱা ছাঁই",
  },
  "Earthy khaki": {
    en: "Earthy khaki", hi: "मिट्टी जैसा खाकी", hinglish: "Mitti khaki", bn: "মাটি রঙা খাকি", te: "మట్టి ఖాకీ", mr: "मातकट खाकी",
    ta: "மண் காக்கி", gu: "માટી ખાખી", kn: "ಮಣ್ಣಿನ ಖಾಕಿ", ml: "മൺ കാക്കി", pa: "ਮਿੱਟੀ ਖਾਕੀ", or: "ମାଟିଆ ଖାକି", as: "মাটিয়া খাকী",
  },
  "Mint green": {
    en: "Mint green", hi: "पुदीना हरा", hinglish: "Pudina hara", bn: "পুদিনা সবুজ", te: "పుదీనా ఆకుపచ్చ", mr: "पुदिना हिरवा",
    ta: "புதினா பச்சை", gu: "ફુદીનો લીલો", kn: "ಪುದೀನಾ ಹಸಿರು", ml: "പുതിന പച്ച", pa: "ਪੁਦੀਨਾ ਹਰਾ", or: "ପୁଦିନା ସବୁଜ", as: "পদিনা সেউজীয়া",
  },
  Turquoise: {
    en: "Turquoise", hi: "फ़िरोज़ी नीला", hinglish: "Firozi", bn: "ফিরোজা", te: "టర్కోయిష్", mr: "फिरोजी",
    ta: "நீலப்பச்சை", gu: "ફિરોઝી", kn: "ನೀಲಹಸಿರು", ml: "ടർക്കോയ്‌സ്", pa: "ਫ਼ਿਰੋਜ਼ੀ", or: "ଫିରୋଜୀ", as: "ফিৰোজা",
  },
  "Silver slate": {
    en: "Silver slate", hi: "रूपहला स्लेटी", hinglish: "Silver slate", bn: "রুপালি স্লেট", te: "వెండి స్లేట్", mr: "चंदेरी राखाडी",
    ta: "வெள்ளி சாம்பல்", gu: "ચાંદી સ્લેટ", kn: "ಬೆಳ್ಳಿ ಬೂದು", ml: "വെള്ളി ചാരം", pa: "ਚਾਂਦੀ ਸਲੇਟੀ", or: "ରୂପା ଧୂସର", as: "ৰূপালী ধোঁৱা",
  },
  "Soft pastel white": {
    en: "Soft pastel white", hi: "कोमल सफेद", hinglish: "Komal safed", bn: "কোমল সাদা", te: "మృదువైన తెలుపు", mr: "सौम्य पांढरा",
    ta: "மென் வெள்ளை", gu: "હળવો સફેદ", kn: "ಮೃದು ಬಿಳಿ", ml: "മൃദു വെള്ള", pa: "ਨਰਮ ਚਿੱਟਾ", or: "କୋମଳ ଧଳା", as: "কোমল বগা",
  },
  "Muted rose": {
    en: "Muted rose", hi: "हल्का गुलाबी", hinglish: "Halka gulabi", bn: "স্নিগ্ধ গোলাপি", te: "లేత గులాబీ", mr: "फिकट गुलाबी",
    ta: "மென் ரோஜா", gu: "આછો ગુલાબી", kn: "ತಿಳಿ ಗುಲಾಬಿ", ml: "ഇളം റോസ്", pa: "ਹਲਕਾ ਗੁਲਾਬੀ", or: "ହାଲୁକା ଗୋଲାପୀ", as: "পাতল গোলাপী",
  },
  "Sky blue": {
    en: "Sky blue", hi: "आसमानी नीला", hinglish: "Aasmani neela", bn: "আকাশি নীল", te: "ఆకాశ నీలం", mr: "आकाशी निळा",
    ta: "வான் நீலம்", gu: "આકાશી વાદળી", kn: "ಆಕಾಶ ನೀಲಿ", ml: "ആകാശ നീല", pa: "ਅਸਮਾਨੀ ਨੀਲਾ", or: "ଆକାଶୀ ନୀଳ", as: "আকাশী নীলা",
  },
  "Muted violet": {
    en: "Muted violet", hi: "हल्का बैंगनी", hinglish: "Halka baingani", bn: "স্নিগ্ধ বেগুনি", te: "లేత ఊదా", mr: "सौम्य जांभळा",
    ta: "மென் ஊதா", gu: "આછો જાંબલી", kn: "ತಿಳಿ ನೇರಳೆ", ml: "ഇളം വയലറ്റ്", pa: "ਹਲਕਾ ਜਾਮਨੀ", or: "ହାଲୁକା ବାଇଗଣୀ", as: "পাতল বেঙুনীয়া",
  },
  "Sea green": {
    en: "Sea green", hi: "समुद्री हरा", hinglish: "Samudri hara", bn: "সমুদ্র সবুজ", te: "సముద్ర ఆకుపచ్చ", mr: "समुद्री हिरवा",
    ta: "கடல் பச்சை", gu: "દરિયાઈ લીલો", kn: "ಸಮುದ್ರ ಹಸಿರು", ml: "കടൽ പച്ച", pa: "ਸਮੁੰਦਰੀ ਹਰਾ", or: "ସମୁଦ୍ର ସବୁଜ", as: "সাগৰীয় সেউজীয়া",
  },
  "Obsidian black": {
    en: "Obsidian black", hi: "गहरा काला", hinglish: "Gahra kala", bn: "গাঢ় কালো", te: "ముదురు నలుపు", mr: "गडद काळा",
    ta: "ஆழ் கருப்பு", gu: "ઘેરો કાળો", kn: "ಗಾಢ ಕಪ್ಪು", ml: "കടും കറുപ്പ്", pa: "ਗੂੜ੍ਹਾ ਕਾਲਾ", or: "ଗାଢ଼ କଳା", as: "ডাঠ ক’লা",
  },
  "Charcoal grey": {
    en: "Charcoal grey", hi: "गहरा स्लेटी", hinglish: "Gahra grey", bn: "গাঢ় ধূসর", te: "ముదురు బూడిద", mr: "गडद राखाडी",
    ta: "அடர் சாம்பல்", gu: "ઘેરો રાખોડી", kn: "ಗಾಢ ಬೂದು", ml: "കടും ചാരനിറം", pa: "ਗੂੜ੍ਹਾ ਸਲੇਟੀ", or: "ଗାଢ଼ ଧୂସର", as: "ডাঠ ছাঁই",
  },
  "Warm coral": {
    en: "Warm coral", hi: "मूंगा नारंगी", hinglish: "Moonga coral", bn: "উষ্ণ প্রবাল", te: "వెచ్చని పగడపు", mr: "पोवळा केशरी",
    ta: "பவள நிறம்", gu: "પરવાળા રંગ", kn: "ಹವಳ ಬಣ್ಣ", ml: "ഊഷ്മള പവിഴം", pa: "ਨਿੱਘਾ ਮੂੰਗਾ", or: "ଉଷ୍ଣ ପ୍ରବାଳ", as: "উষ্ণ পোৱাল",
  },
  "Earthy maroon": {
    en: "Earthy maroon", hi: "गहरा मैरून", hinglish: "Gahra maroon", bn: "মাটি মেরুন", te: "ముదురు మెరూన్", mr: "गडद मरून",
    ta: "மண் மெரூன்", gu: "મરૂન", kn: "ಕಡು ಮೆರೂನ್", ml: "മെറൂൺ", pa: "ਗੂੜ੍ਹਾ ਮੈਰੂਨ", or: "ଗାଢ଼ ମେରୁନ୍", as: "ডাঠ মেৰুণ",
  },
  "Clean terracotta": {
    en: "Clean terracotta", hi: "टेराकोटा लाल", hinglish: "Terracotta lal", bn: "টেরাকোটা", te: "టెర్రాకోటా", mr: "टेराकोटा लाल",
    ta: "சுடுமண் சிவப்பு", gu: "ટેરાકોટા", kn: "ಟೆರಾಕೋಟಾ", ml: "ടെറാക്കോട്ട", pa: "ਟੇਰਾਕੋਟਾ", or: "ଟେରାକୋଟା", as: "টেৰাকোটা",
  },
};

const HARMONY_LABELS: Record<
  "same" | "bothFriend" | "oneFriend" | "bothChallenge" | "oneChallenge" | "neutral",
  LMap
> = {
  same: {
    en: "Pure Amplification (Same Planet)",
    hi: "शुद्ध संवर्धन (एक ही ग्रह)",
    hinglish: "Pure Amplification (Same Planet)",
    bn: "বিশুদ্ধ সংবর্ধন (একই গ্রহ)",
    te: "శుద్ధ సంవర్ధన (ఒకే గ్రహం)",
    mr: "शुद्ध संवर्धन (एकच ग्रह)",
    ta: "தூய பெருக்கம் (ஒரே கிரகம்)",
    gu: "શુદ્ધ સંવર્ધન (એક જ ગ્રહ)",
    kn: "ಶುದ್ಧ ವರ್ಧನೆ (ಒಂದೇ ಗ್ರಹ)",
    ml: "ശുദ്ധ വർദ്ധന (ഒരേ ഗ്രഹം)",
    pa: "ਸ਼ੁੱਧ ਵਾਧਾ (ਇੱਕੋ ਗ੍ਰਹਿ)",
    or: "ଶୁଦ୍ଧ ସଂବର୍ଦ୍ଧନ (ଏକ ଗ୍ରହ)",
    as: "বিশুদ্ধ বৰ্ধন (একেটা গ্ৰহ)",
  },
  bothFriend: {
    en: "High Planetary Synergy",
    hi: "उच्च ग्रह मैत्री",
    hinglish: "High Planetary Synergy",
    bn: "উচ্চ গ্রহ মৈত্রী",
    te: "ఉత్తమ గ్రహ మైత్రి",
    mr: "उच्च ग्रह मैत्री",
    ta: "உயர் கிரக நட்பு",
    gu: "ઉચ્ચ ગ્રહ મૈત્રી",
    kn: "ಉತ್ತಮ ಗ್ರಹ ಮೈತ್ರಿ",
    ml: "ഉയർന്ന ഗ്രഹ സൗഹൃദം",
    pa: "ਉੱਚ ਗ੍ਰਹਿ ਮਿੱਤਰਤਾ",
    or: "ଉଚ୍ଚ ଗ୍ରହ ମୈତ୍ରୀ",
    as: "উচ্চ গ্ৰহ মিত্ৰতা",
  },
  oneFriend: {
    en: "Supportive Alignment",
    hi: "सहायक सामंजस्य",
    hinglish: "Supportive Alignment",
    bn: "সহায়ক সমন্বয়",
    te: "సహాయక సమన్వయం",
    mr: "पूरक सुसंगतता",
    ta: "ஆதரவான இணைவு",
    gu: "સહાયક સંવાદિતા",
    kn: "ಪೂರಕ ಹೊಂದಾಣಿಕೆ",
    ml: "പിന്തുണയ്ക്കുന്ന പൊരുത്തം",
    pa: "ਸਹਾਇਕ ਤਾਲਮੇਲ",
    or: "ସହାୟକ ସମନ୍ୱୟ",
    as: "সহায়ক সমন্বয়",
  },
  bothChallenge: {
    en: "High-Contrast Mastery",
    hi: "उच्च-विरोधाभास साधना",
    hinglish: "High-Contrast Mastery",
    bn: "বৈপরীত্যে দক্ষতা",
    te: "విరుద్ధ శక్తుల సాధన",
    mr: "उच्च-विरोधाभासी प्रभुत्व",
    ta: "மாறுபட்ட சக்தி ஆளுமை",
    gu: "વિરોધાભાસી નિપુણતા",
    kn: "ವೈರುಧ್ಯದ ಪರಿಣತಿ",
    ml: "വൈരുദ്ധ്യത്തിൻ്റെ മികവ്",
    pa: "ਉੱਚ-ਟਕਰਾਅ ਨਿਪੁੰਨਤਾ",
    or: "ବିରୋଧାଭାସୀ ଦକ୍ଷତା",
    as: "বিপৰীতমুখী দক্ষতা",
  },
  oneChallenge: {
    en: "Creative Tension (Growth)",
    hi: "सृजनात्मक तनाव (प्रगति)",
    hinglish: "Creative Tension (Growth)",
    bn: "সৃজনশীল টানাপোড়েন (উন্নতি)",
    te: "సృజనాత్మక ఘర్షణ (అభివృద్ధి)",
    mr: "सृजनशील तणाव (प्रगती)",
    ta: "ஆக்கப்பூர்வ சவால் (வளர்ச்சி)",
    gu: "સર્જનાત્મક તણાવ (પ્રગતિ)",
    kn: "ಸೃಜನಶೀಲ ಒತ್ತಡ (ಬೆಳವಣಿಗೆ)",
    ml: "സൃഷ്ടിപരമായ വെല്ലുവിളി (വളർച്ച)",
    pa: "ਰਚਨਾਤਮਕ ਤਣਾਅ (ਤਰੱਕੀ)",
    or: "ସୃଜନଶୀଳ ଚାପ (ଅଭିବୃଦ୍ଧି)",
    as: "সৃষ্টিশীল চাপ (বিকাশ)",
  },
  neutral: {
    en: "Balanced Neutrality",
    hi: "संतुलित तटस्थता",
    hinglish: "Balanced Neutrality",
    bn: "ভারসাম্যপূর্ণ নিরপেক্ষতা",
    te: "సమతుల్య తటస్థత",
    mr: "संतुलित तटस्थता",
    ta: "சமநிலையான நடுநிலைமை",
    gu: "સંતુલિત તટસ્થતા",
    kn: "ಸಮತೋಲಿತ ತಟಸ್ಥತೆ",
    ml: "സന്തുലിത നിഷ്പക്ഷത",
    pa: "ਸੰਤੁਲਿਤ ਨਿਰਪੱਖਤਾ",
    or: "ସନ୍ତୁଳਿਤ ନିରପେକ୍ଷତା",
    as: "ভাৰসাম্যপূৰ্ণ নিৰপেক্ষতা",
  },
};

interface LocalEssence {
  innerDrive: string;
  destinyPull: string;
  gift: string;
  blindSpot: string;
  careers: [string, string, string];
  loveNeed: string;
  remedy: string;
}

const ESSENCE_I18N: Record<Exclude<LocaleCode, "en">, Record<number, LocalEssence>> = {
  mr: {
    1: {
      innerDrive: "स्वायत्तता, निर्णायक पुढाकार आणि स्पष्ट वैयक्तिक जबाबदारी",
      destinyPull: "स्वतंत्र नेतृत्व स्वीकारणे आणि नवीन क्षेत्रात पाऊल टाकणे",
      gift: "स्पष्ट कार्यकारी धैर्य आणि स्वतःचा मार्ग निर्माण करण्याची जिद्द",
      blindSpot: "हळू काम करणाऱ्या सहकाऱ्यांबद्दल अधीरता आणि श्रेय न मिळाल्यास अहंकार",
      careers: ["संस्थापक व व्यवस्थापकीय संचालक", "प्रशासकीय नेतृत्व", "वैद्यकीय व शल्यचिकित्सा प्रमुख"],
      loveNeed: "थेट आदर, निष्ठावान आपुलकी आणि खेळांशिवाय स्पष्ट मर्यादा",
      remedy: "रविवारी सकाळी तांब्याच्या भांड्यातून सूर्याला अर्घ्य द्या आणि सहकाऱ्यांसोबत श्रेय मोकळेपणाने वाटा.",
    },
    2: {
      innerDrive: "भावनिक संवेदनशीलता, मुत्सद्देगिरी आणि विचारपूर्वक समेट",
      destinyPull: "विश्वासावर आधारित भागीदारी, उपचारात्मक वातावरण आणि अंतर्ज्ञानी कला घडवणे",
      gift: "न बोलताही परिस्थितीतील भावना अचूक ओळखण्याची आणि शांत संवाद टिकवण्याची ताकद",
      blindSpot: "तात्पुरती शांतता टिकवण्यासाठी स्वतःच्या खऱ्या अंतःप्रेरणेवर शंका घेणे",
      careers: ["मानसशास्त्र व समुपदेशन", "संपादकीय व डिझाइन दिग्दर्शन", "लोकसंपर्क व मुत्सद्देगिरी"],
      loveNeed: "भावनिक पारदर्शकता, सौम्य आश्वासन आणि घरातील शांत वातावरण",
      remedy: "झोपेची वेळ नियमित ठेवा, सोमवारी चांदीच्या किंवा स्वच्छ काचेच्या पेल्यातून पाणी प्या आणि स्पष्ट मर्यादा वेळेत सांगा.",
    },
    3: {
      innerDrive: "आशावाद, अध्यापन, नैतिक स्पष्टता आणि अभिव्यक्तीचा विस्तार",
      destinyPull: "मार्गदर्शन, संस्थात्मक वाढ, प्रकाशन आणि सल्लागार अधिकार",
      gift: "क्लिष्ट सत्य सोप्या शब्दांत मांडणे आणि सहकाऱ्यांचा उत्साह वाढवणे",
      blindSpot: "एकाच वेळी अनेक आकर्षक प्रकल्पांमध्ये लक्ष विखुरणे",
      careers: ["सल्लागार व संपत्ती नियोजन", "उच्च शिक्षण व प्रकाशन", "कायदे व धोरण सल्ला"],
      loveNeed: "बौद्धिक कुतूहल, विनोदबुद्धी आणि नैतिक आदर",
      remedy: "दर गुरुवारी गुरू व वरिष्ठांचा आदर करा, एका वेळी एकच मुख्य प्रकल्प पूर्ण करा आणि पिवळ्या किंवा क्रीम रंगाचा वापर करा.",
    },
    4: {
      innerDrive: "पद्धतशीर विश्लेषण, दिखाऊपणाबद्दल शंका आणि वेगळ्या पद्धतीने समस्या सोडवणे",
      destinyPull: "भक्कम पायाभूत सुविधा, तांत्रिक प्रभुत्व आणि मूलभूत सुधारणा घडवणे",
      gift: "प्रकल्प कोसळण्यापूर्वीच रचनेतील त्रुटी शोधणे आणि तात्पुरत्या प्रवाहांवर टिकून राहणे",
      blindSpot: "वादविवादात अति-कठोरता आणि बदलाच्या काळात दीर्घकाळ अविश्वास",
      careers: ["सिस्टम्स आर्किटेक्चर व अभियांत्रिकी", "परिमाणात्मक संशोधन", "औद्योगिक व्यवस्थापन"],
      loveNeed: "अढळ विश्वासार्हता, प्रामाणिक संवाद आणि मानसिक शांततेसाठी थोडी मोकळी जागा",
      remedy: "कामाची जागा स्वच्छ ठेवा, बुधवारी नियोजनाची सवय जपा आणि स्पष्ट अभिप्राय सौम्य शब्दांत मांडा.",
    },
    5: {
      innerDrive: "जिज्ञासा, वेगवान व्यावसायिक चातुर्य, लवचिकता आणि स्वातंत्र्य",
      destinyPull: "बाजारपेठ, माध्यमे, तंत्रज्ञान आणि विविध जनसंपर्क वेगाने जोडणे",
      gift: "नवीन कल्पना विविध लोकांपर्यंत वेगाने पोहोचवणे आणि दबावाखाली चपळ बदल करणे",
      blindSpot: "मोठा फायदा मिळण्याआधीच अस्थिरतेमुळे प्रकल्प अर्धवट सोडणे",
      careers: ["प्रॉडक्ट स्ट्रॅटेजी व ग्रोथ", "गुंतवणूक व इक्विटी व्यापार", "संवाद व माध्यमे"],
      loveNeed: "मोकळा संवाद, नावीन्य आणि संशयाशिवाय वैयक्तिक स्वातंत्र्य",
      remedy: "दर बुधवारी आठवड्याची तीन मुख्य कामे लिहा आणि स्क्रीनपासून दूर निसर्गात थोडा वेळ घालवा.",
    },
    6: {
      innerDrive: "सौंदर्यदृष्टी, नातेसंबंधांची काळजी, उबदारपणा आणि दर्जा",
      destinyPull: "कुटुंब, सर्जनशील व्यवसाय, आदरातिथ्य आणि सामाजिक सौंदर्य जपणे",
      gift: "सामान्य जागांनाही आपुलकीचे आणि विश्वासाचे रूप देण्याची कला",
      blindSpot: "प्रत्येकाला खूश ठेवण्याच्या प्रयत्नात स्वतःवर अति-ताण घेणे",
      careers: ["डिझाइन व वास्तुकला", "आदरातिथ्य व लक्झरी ब्रँड", "आरोग्य व वेलनेस"],
      loveNeed: "सातत्यपूर्ण प्रेमभाव, घरातील सुंदर वातावरण आणि परस्पर कदर",
      remedy: "शुक्रवारची संध्याकाळ कृतज्ञता व सौंदर्यासाठी राखीव ठेवा आणि चैनीच्या खर्चाचा बचतीशी समतोल राखा.",
    },
    7: {
      innerDrive: "खोल चिंतन, एकांत, अंतर्ज्ञानी पडताळणी आणि गोंगाटापासून दूर राहणे",
      destinyPull: "मौलिक संशोधन, आध्यात्मिक विवेक आणि सखोल विशेष प्रावीण्य",
      gift: "वरवरच्या दिखाव्यामागील मूळ सत्य अचूक भेदण्याची क्षमता",
      blindSpot: "आपल्या गरजा स्पष्ट बोलण्याऐवजी एकांतात स्वतःला बंदिस्त करणे",
      careers: ["सखोल संशोधन व डेटा सायन्स", "सायबर सुरक्षा व फॉरेन्सिक्स", "तत्त्वज्ञान व समग्र उपचार"],
      loveNeed: "खाजगी विश्रांतीचा आदर आणि मनापासून होणारा सखोल संवाद",
      remedy: "दर आठवड्याला विचारांचे लेखन करा, प्राण्यांची सेवा करा आणि जवळच्या मित्रांशी नियमित संवाद साधा.",
    },
    8: {
      innerDrive: "चिकाटी, उत्तरदायित्व, संस्थात्मक शिस्त आणि दीर्घकालीन दृष्टी",
      destinyPull: "मोठ्या जबाबदाऱ्या, कायदा, अर्थकारण आणि वयाच्या ३२ नंतर स्थिर यश सांभाळणे",
      gift: "कठीण काळातही न डगमगता शांत राहण्याचा संयम",
      blindSpot: "भावनिक कोरडेपणा आणि कठीण संघर्षच एकमेव प्रामाणिक मार्ग असल्याचे मानणे",
      careers: ["कॉर्पोरेट अर्थकारण व कायदा", "रिअल इस्टेट व पायाभूत सुविधा", "ऑपरेशन्स व प्रशासन"],
      loveNeed: "जबाबदारीवर आधारलेली निष्ठा आणि निवांत सहवास",
      remedy: "शनिवारी वडीलधाऱ्यांचा व श्रमिकांचा आदर करा, विश्रांतीची वेळ पाळा आणि घरात आपुलकी व्यक्त करा.",
    },
    9: {
      innerDrive: "संरक्षणात्मक धैर्य, शारीरिक ऊर्जा, आदर्शवाद आणि निर्णायक कृती",
      destinyPull: "मानवतावादी कार्य, धाडसी बदल आणि खंबीर समाजसेवा घडवणे",
      gift: "संकटकाळात शांतपणे पुढाकार घेणे आणि अवघड जबाबदाऱ्या पूर्णत्वाला नेणे",
      blindSpot: "नियम व दिरंगाईमुळे तीव्र राग येणे",
      careers: ["आपत्कालीन वैद्यक व शस्त्रक्रिया", "संरक्षण, धोरण व नागरी सेवा", "बांधकाम व क्रीडा"],
      loveNeed: "खंबीर निष्ठा, उत्साह आणि वादानंतर अहंकार बाजूला ठेवून समजूतदारपणा",
      remedy: "मंगळवारी सकाळी नियमित व्यायामातून ऊर्जा सकारात्मक दिशेला वळवा आणि तीक्ष्ण उत्तर देण्यापूर्वी थोडा वेळ थांबा.",
    },
  },
  hi: {
    1: {
      innerDrive: "स्वायत्तता, निर्णायक पहल और स्पष्ट व्यक्तिगत जिम्मेदारी",
      destinyPull: "स्वतंत्र नेतृत्व संभालना और नए क्षेत्रों में अग्रणी बनना",
      gift: "स्पष्ट कार्यकारी साहस और स्वयं रास्ता बनाने का संकल्प",
      blindSpot: "धीमे साथियों के प्रति अधीरता और श्रेय न मिलने पर अहंकार",
      careers: ["संस्थापक और प्रबंध निदेशक", "प्रशासनिक नेतृत्व", "चिकित्सा एवं शल्य प्रमुख"],
      loveNeed: "सीधा सम्मान, निष्ठावान स्नेह और स्पष्ट व्यक्तिगत सीमाएँ",
      remedy: "रविवार सुबह तांबे के लोटे से सूर्य को जल अर्पित करें और टीम के साथ श्रेय साझा करें।",
    },
    2: {
      innerDrive: "भावनात्मक संवेदनशीलता, कूटनीति और शांत मध्यस्थता",
      destinyPull: "विश्वास-आधारित साझेदारी, सौहार्दपूर्ण माहौल और अंतर्ज्ञानी कला निर्माण",
      gift: "अनकही भावनाओं को पहचानने और शांत संवाद बनाए रखने की क्षमता",
      blindSpot: "शांति बनाए रखने के लिए अपने सहज अंतर्ज्ञान पर संदेह करना",
      careers: ["मनोविज्ञान और परामर्श", "संपादकीय एवं डिज़ाइन निर्देशन", "जनसंपर्क और कूटनीति"],
      loveNeed: "भावनात्मक पारदर्शिता, कोमल आश्वासन और शांत घरेलू वातावरण",
      remedy: "सोने का समय नियमित रखें, सोमवार को चांदी या साफ कांच के गिलास से पानी पिएं और सीमाएँ समय पर कहें।",
    },
    3: {
      innerDrive: "आशावाद, शिक्षण, नैतिक स्पष्टता और अभिव्यक्ति का विस्तार",
      destinyPull: "मार्गदर्शन, संस्थागत विकास, प्रकाशन और सलाहकार भूमिका",
      gift: "जटिल सत्य को सरल शब्दों में समझाने और उत्साह बढ़ाने की कला",
      blindSpot: "एक साथ कई आकर्षक योजनाओं में ध्यान बिखेर देना",
      careers: ["सलाहकार एवं धन रणनीति", "उच्च शिक्षा और प्रकाशन", "कानूनी एवं नीति परामर्श"],
      loveNeed: "बौद्धिक जिज्ञासा, हास्य और नैतिक सम्मान",
      remedy: "हर गुरुवार गुरुओं और बड़ों का सम्मान करें, एक समय में एक मुख्य लक्ष्य पूरा करें और हल्का पीला रंग अपनाएं।",
    },
    4: {
      innerDrive: "व्यवस्थित विश्लेषण, व्यावहारिक जांच और अनोखा समाधान कौशल",
      destinyPull: "मजबूत ढांचा, तकनीकी दक्षता और ठोस सुधार निर्मित करना",
      gift: "काम बिगड़ने से पहले संरचनात्मक कमी पहचान लेना और टिकाऊ रहना",
      blindSpot: "बहस में अधिक कठोरता और बदलाव के समय संदेह बनाए रखना",
      careers: ["सिस्टम्स आर्किटेक्चर और इंजीनियरिंग", "मात्रात्मक शोध", "औद्योगिक संचालन"],
      loveNeed: "अटूट विश्वसनीयता, ईमानदार बात और मानसिक विश्राम का समय",
      remedy: "कार्यस्थान स्वच्छ रखें, बुधवार को योजना बनाने की आदत डालें और तीखी प्रतिक्रिया को विनम्र रखें।",
    },
    5: {
      innerDrive: "जिज्ञासा, तेज व्यावसायिक सूझबूझ, लचीलापन और स्वतंत्रता",
      destinyPull: "बाज़ार, मीडिया, तकनीक और विविध लोगों को तेजी से जोड़ना",
      gift: "विचारों को तेजी से पहुँचाने और दबाव में तुरंत ढल जाने की क्षमता",
      blindSpot: "बड़ा लाभ मिलने से ठीक पहले बेचैनी में दिशा बदल लेना",
      careers: ["प्रोडक्ट रणनीति और ग्रोथ", "निवेश और ट्रेडिंग", "संचार और मीडिया"],
      loveNeed: "सहज संवाद, नयापन और अनावश्यक संदेह के बिना स्वतंत्रता",
      remedy: "हर बुधवार सप्ताह के तीन जरूरी लक्ष्य लिखें और स्क्रीन से दूर प्रकृति में समय बिताएं।",
    },
    6: {
      innerDrive: "सौंदर्यबोध, रिश्तों की देखभाल, अपनापन और गुणवत्ता",
      destinyPull: "परिवार, रचनात्मक व्यापार, आतिथ्य और सामुदायिक सौहार्द संभालना",
      gift: "साधारण माहौल को भी गर्मजोशी और भरोसे से भर देने की कला",
      blindSpot: "सबको खुश करने के प्रयास में स्वयं पर अधिक बोझ डाल लेना",
      careers: ["डिज़ाइन और वास्तुकला", "हॉस्पिटैलिटी और ब्रांड निर्माण", "स्वास्थ्य एवं वेलनेस"],
      loveNeed: "निरंतर स्नेह, सुंदर घरेलू माहौल और आपसी कदर",
      remedy: "शुक्रवार की शाम कृतज्ञता और कला के लिए रखें तथा विलासिता और बचत में संतुलन बनाए रखें।",
    },
    7: {
      innerDrive: "गहन चिंतन, एकांत, आत्म-परीक्षण और शोर से दूरी",
      destinyPull: "मौलिक शोध, आध्यात्मिक विवेक और गहरी विशेषज्ञता हासिल करना",
      gift: "दिखावे के पीछे छिपे मूल सत्य को स्पष्ट रूप से देख लेना",
      blindSpot: "अपनी जरूरत बताने के बजाय स्वयं को अकेलेपन में समेट लेना",
      careers: ["गहन शोध और डेटा साइंस", "साइबर सुरक्षा और फॉरेंसिक्स", "दर्शन और समग्र चिकित्सा"],
      loveNeed: "एकांत समय का सम्मान और सच्चा मानसिक जुड़ाव",
      remedy: "साप्ताहिक आत्म-चिंतन लिखें, मूक प्राणियों की सेवा करें और मित्रों से सहज संपर्क बनाए रखें।",
    },
    8: {
      innerDrive: "धैर्य, जवाबदेही, संस्थागत अनुशासन और दीर्घकालिक दृष्टि",
      destinyPull: "बड़े पैमाने, कानून, वित्त और 32 वर्ष की आयु के बाद स्थायी सफलता संभालना",
      gift: "कठिन परिस्थितियों में भी शांत और स्थिर बने रहने का साहस",
      blindSpot: "भावनात्मक दूरी और हर सफलता के लिए केवल भारी संघर्ष को जरूरी मानना",
      careers: ["कॉर्पोरेट वित्त और कानून", "रियल एस्टेट और बुनियादी ढांचा", "प्रबंधन और शासन"],
      loveNeed: "जिम्मेदारी पर टिकी निष्ठा और धैर्यपूर्ण साथ",
      remedy: "शनिवार को बड़ों और श्रमिकों का सम्मान करें, विश्राम का नियम रखें और घर में स्नेह व्यक्त करें।",
    },
    9: {
      innerDrive: "रक्षात्मक साहस, शारीरिक ऊर्जा, आदर्शवाद और निर्णायक कदम",
      destinyPull: "मानवतावादी कार्यों, साहसिक सुधारों और दृढ़ सेवा का नेतृत्व करना",
      gift: "संकट के समय शांति से आगे बढ़ना और कठिन कार्य पूर्ण करना",
      blindSpot: "धीमी प्रक्रिया या अड़चन पर तुरंत क्रोधित हो जाना",
      careers: ["आपातकालीन चिकित्सा और सर्जरी", "रक्षा, नीति और जनसेवा", "निर्माण और खेल जगत"],
      loveNeed: "अटूट वफादारी, ऊर्जा और बहस के बाद सहज मेलमिलाप",
      remedy: "मंगलवार सुबह नियमित व्यायाम से ऊर्जा संतुलित करें और तीखी प्रतिक्रिया से पहले एक दिन रुकें।",
    },
  },
  hinglish: {
    1: {
      innerDrive: "autonomy, fast initiative aur clear personal ownership",
      destinyPull: "independent leadership lena aur naye raaste banana",
      gift: "strong executive courage aur khud ka vision aage badhane ki taqat",
      blindSpot: "slow teammates ke saath impatience aur credit na milne par ego",
      careers: ["Founder & Managing Director", "Administrative Leadership", "Medical & Clinical Lead"],
      loveNeed: "seedha respect, loyal warmth aur clear personal boundaries",
      remedy: "Sunday subah Surya ko jal dein aur apni team ke saath credit khulkar share karein.",
    },
    2: {
      innerDrive: "emotional samajh, diplomacy aur shaant mediation",
      destinyPull: "trust-based partnerships, healing spaces aur intuitive kaam build karna",
      gift: "unspoken feelings samajhne aur calm dialogue banaye rakhne ki kala",
      blindSpot: "peace banaye rakhne ke chakkar mein apni intuition par doubt karna",
      careers: ["Psychology & Counseling", "Editorial & Design Direction", "People Operations"],
      loveNeed: "emotional honesty, gentle reassurance aur shaant ghar ka mahol",
      remedy: "Sleep timing fixed rakhein, Monday ko clean glass ya silver se paani piyein aur apni baat waqt par kahein.",
    },
    3: {
      innerDrive: "optimism, teaching, moral clarity aur creative expansion",
      destinyPull: "mentorship, growth, publishing aur advisory leadership",
      gift: "complex baaton ko aasani se samjhana aur sabka morale upar rakhna",
      blindSpot: "ek saath bahut saare projects mein focus bhatakna",
      careers: ["Advisory & Wealth Strategy", "Education & Publishing", "Legal & Policy Counsel"],
      loveNeed: "intellectual curiosity, humor aur mutual respect",
      remedy: "Har Thursday mentors ka samman karein, ek flagship kaam poora karne ke baad naya shuru karein.",
    },
    4: {
      innerDrive: "systematic analysis, practical logic aur unique problem-solving",
      destinyPull: "strong systems, technical mastery aur solid structure build karna",
      gift: "problem aane se pehle flaws pakad lena aur trends se pare tikaau rehna",
      blindSpot: "debate mein zyada rigidity aur badlav par lamba shak",
      careers: ["Systems Architecture & Engineering", "Quantitative Research", "Industrial Operations"],
      loveNeed: "steady reliability, honest speech aur mental space",
      remedy: "Workspace saaf rakhein, Wednesday ko planning routine banayein aur feedback narmi se dein.",
    },
    5: {
      innerDrive: "curiosity, sharp business sense, adaptability aur freedom",
      destinyPull: "markets, media, technology aur networks ko tezi se jodna",
      gift: "naye ideas fast convey karna aur pressure mein smoothly pivot karna",
      blindSpot: "bade payoff se theek pehle restlessness mein project chhodna",
      careers: ["Product Strategy & Growth", "Venture & Equity Trading", "Communications & Media"],
      loveNeed: "playful conversation, freshness aur bina jealousy ke personal space",
      remedy: "Har Wednesday hafte ke 3 fixed priorities likhein aur screens se door waqt bitayein.",
    },
    6: {
      innerDrive: "aesthetic harmony, relational care, warmth aur quality",
      destinyPull: "ghar, creative business, hospitality aur community stewardship",
      gift: "ordinary jagahon ko bhi warm aur high-trust banana",
      blindSpot: "sabko khush rakhne mein khud par zyada pressure lena",
      careers: ["Design & Architecture", "Hospitality & Luxury Brand", "Healthcare & Wellness"],
      loveNeed: "consistent affection, sundar ghar aur mutual appreciation",
      remedy: "Friday shaam gratitude aur creativity ko dein aur luxury kharch ke saath savings track karein.",
    },
    7: {
      innerDrive: "deep thinking, solitude, intuitive verification aur shor se doori",
      destinyPull: "original research, spiritual discernment aur deep mastery",
      gift: "surface dikhawe ke peeche asli sach turant pehchan lena",
      blindSpot: "apni needs batane ki jagah khud ko isolate kar lena",
      careers: ["Deep Research & Data Science", "Cybersecurity & Forensics", "Philosophy & Wellness"],
      loveNeed: "private recharge time ka respect aur gehri mental connection",
      remedy: "Har hafte journal likhein, bezubaan jaanwaron ki seva karein aur close friends se touch mein rahein.",
    },
    8: {
      innerDrive: "endurance, accountability, discipline aur long-term vision",
      destinyPull: "scale, law, finance aur age 32 ke baad lasting structures sambhalna",
      gift: "bade setbacks mein bhi shaant aur composed rehne ki shakti",
      blindSpot: "emotional doori aur har cheez ke liye mushkil raaste ko hi sahi manna",
      careers: ["Corporate Finance & Law", "Real Estate & Infrastructure", "Operations & Governance"],
      loveNeed: "responsible loyalty aur bina jaldbazi ka saath",
      remedy: "Saturday ko elders aur staff ka respect karein, proper rest lein aur ghar par warmth dikhayein.",
    },
    9: {
      innerDrive: "protective courage, physical stamina, idealism aur bold action",
      destinyPull: "humanitarian kaam, brave turnarounds aur resilient service",
      gift: "crisis mein calmly step in karna aur mushkil chapters poora karna",
      blindSpot: "slow systems ya delay dekhkar tez gussa aana",
      careers: ["Emergency Medicine & Surgery", "Defense & Policy Action", "Construction & Athletics"],
      loveNeed: "strong loyalty, vitality aur jhagde ke baad ego-free sulah",
      remedy: "Tuesday subah exercise se excess energy channel karein aur sharp reply se pehle 24 ghante pause lein.",
    },
  },
  bn: {
    1: {
      innerDrive: "স্বাধীনতা, দৃঢ় উদ্যোগ এবং স্পষ্ট ব্যক্তিগত দায়িত্ব",
      destinyPull: "স্বতন্ত্র নেতৃত্ব গ্রহণ এবং নতুন পথে অগ্রণী ভূমিকা পালন",
      gift: "সাহসী সিদ্ধান্ত ক্ষমতা এবং নিজস্ব পথ তৈরি করার দৃঢ়তা",
      blindSpot: "ধীর সহকর্মীদের প্রতি অধৈর্য এবং স্বীকৃতি না পেলে অহংবোধ",
      careers: ["প্রতিষ্ঠাতা ও ব্যবস্থাপনা পরিচালক", "প্রশাসনিক নেতৃত্ব", "চিকিৎসা ও সার্জারি প্রধান"],
      loveNeed: "সরাসরি সম্মান, বিশ্বস্ত উষ্ণতা এবং স্পষ্ট সীমারেখা",
      remedy: "রবিবার সকালে তামার পাত্রে সূর্যকে জল অর্পণ করুন এবং দলের সাথে সাফল্যের কৃতিত্ব ভাগ করুন।",
    },
    2: {
      innerDrive: "আবেগগত সংবেদনশীলতা, কূটনীতি এবং শান্ত মধ্যস্থতা",
      destinyPull: "বিশ্বাসভিত্তিক সম্পর্ক, শান্তিপূর্ণ পরিবেশ এবং সৃজনশীল কাজ গড়া",
      gift: "না বলা অনুভূতি বোঝা এবং শান্ত সংলাপ বজায় রাখার ক্ষমতা",
      blindSpot: "শান্তি রক্ষার তাগিদে নিজের সহজাত অন্তর্দৃষ্টিকে সন্দেহ করা",
      careers: ["মনোবিজ্ঞান ও পরামর্শ", "সম্পাদনা ও ডিজাইন নির্দেশনা", "জনসংযোগ ও কূটনীতি"],
      loveNeed: "আবেগগত স্বচ্ছতা, মৃদু আশ্বাস এবং শান্ত পারিবারিক পরিবেশ",
      remedy: "নিয়মিত ঘুমের সময় বজায় রাখুন, সোমবার কাচ বা রুপোর পাত্রে জল পান করুন।",
    },
    3: {
      innerDrive: "আশাবাদ, শিক্ষাদান, নৈতিক স্পষ্টতা এবং সৃজনশীল বিস্তার",
      destinyPull: "পরামর্শদান, প্রাতিষ্ঠানিক প্রসার, প্রকাশনা এবং নেতৃত্ব",
      gift: "জটিল বিষয় সহজভাবে তুলে ধরা ও সবার মনোবল বাড়ানো",
      blindSpot: "একসাথে অনেক প্রকল্পে মন ছড়িয়ে দেওয়া",
      careers: ["পরামর্শ ও সম্পদ পরিকল্পনা", "উচ্চশিক্ষা ও প্রকাশনা", "আইনি ও নীতি পরামর্শ"],
      loveNeed: "বৌদ্ধিক কৌতূহল, রসবোধ এবং নৈতিক সম্মান",
      remedy: "প্রতি বৃহস্পতিবার গুরুজনদের সম্মান জানান এবং একটি বড় কাজ শেষ করে পরেরটি ধরুন।",
    },
    4: {
      innerDrive: "সুশৃঙ্খল বিশ্লেষণ, বাস্তববাদ এবং ব্যতিক্রমী সমাধান ক্ষমতা",
      destinyPull: "দৃঢ় কাঠামো, কারিগরি দক্ষতা এবং স্থায়ী সংস্কার তৈরি",
      gift: "সমস্যা বড় হওয়ার আগেই কাঠামোর ত্রুটি ধরতে পারা",
      blindSpot: "তর্কে অতিরিক্ত অনমনীয়তা এবং পরিবর্তনে দীর্ঘ অবিশ্বাস",
      careers: ["সিস্টেম আর্কিটেকচার ও ইঞ্জিনিয়ারিং", "গবেষণা ও বিশ্লেষণ", "শিল্প পরিচালনা"],
      loveNeed: "স্থির নির্ভরযোগ্যতা, সৎ কথা এবং মানসিক বিশ্রামের পরিসর",
      remedy: "কাজের জায়গা পরিষ্কার রাখুন এবং বুধবার পরিকল্পনার অভ্যাস গড়ে তুলুন।",
    },
    5: {
      innerDrive: "কৌতূহল, দ্রুত বাণিজ্যিক বুদ্ধি, মানিয়ে নেওয়ার ক্ষমতা ও স্বাধীনতা",
      destinyPull: "বাজার, মিডিয়া, প্রযুক্তি ও মানুষজনকে দ্রুত যুক্ত করা",
      gift: "নতুন ধারণা দ্রুত ছড়িয়ে দেওয়া এবং চাপেও মানিয়ে চলা",
      blindSpot: "ফল পাওয়ার ঠিক আগে অস্থিরতায় কাজ বদলে ফেলা",
      careers: ["প্রোডাক্ট ও গ্রোথ স্ট্র্যাটেজি", "বিনিয়োগ ও বাণিজ্য", "যোগাযোগ ও মিডিয়া"],
      loveNeed: "সহজ আলাপ, নতুনত্ব এবং সন্দেহমুক্ত ব্যক্তিগত স্বাধীনতা",
      remedy: "প্রতি বুধবার সপ্তাহের ৩টি মূল অগ্রাধিকার লিখে রাখুন এবং প্রকৃতির সান্নিধ্যে সময় কাটান।",
    },
    6: {
      innerDrive: "নান্দনিক রুচি, সম্পর্কের যত্ন, উষ্ণতা এবং গুণমান",
      destinyPull: "পরিবার, সৃজনশীল ব্যবসা, আতিথেয়তা ও সামাজিক সৌন্দর্য রক্ষা",
      gift: "সাধারণ পরিবেশকেও আন্তরিক ও বিশ্বাসযোগ্য করে তোলা",
      blindSpot: "সবাইকে খুশি রাখতে গিয়ে নিজের ওপর অতিরিক্ত চাপ নেওয়া",
      careers: ["ডিজাইন ও স্থাপত্য", "আতিথেয়তা ও ব্র্যান্ডিং", "স্বাস্থ্যসেবা ও সুস্থতা"],
      loveNeed: "নিয়মিত ভালোবাসা, সুন্দর ঘর এবং পারস্পরিক মূল্যায়ন",
      remedy: "শুক্রবার সন্ধ্যায় কৃতজ্ঞতা ও শিল্পচর্চায় সময় দিন এবং ব্যয় ও সঞ্চয়ে ভারসাম্য রাখুন।",
    },
    7: {
      innerDrive: "গভীর অনুসন্ধান, নির্জনতা, আত্মবিশ্লেষণ এবং কোলাহল থেকে দূরত্ব",
      destinyPull: "মৌলিক গবেষণা, আধ্যাত্মিক প্রজ্ঞা ও বিশেষ দক্ষতা অর্জন",
      gift: "বাহ্যিক আড়ম্বরের আড়ালে লুকোনো মূল সত্য চিনে নেওয়া",
      blindSpot: "নিজের প্রয়োজন না বলে একাকিত্বে গুটিয়ে যাওয়া",
      careers: ["গবেষণা ও ডেটা সায়েন্স", "সাইবার নিরাপত্তা ও ফরেনসিক্স", "দর্শন ও সামগ্রিক চিকিৎসা"],
      loveNeed: "ব্যক্তিগত নিরিবিলি সময়ের সম্মান এবং গভীর মানসিক সংযোগ",
      remedy: "সাপ্তাহিক জার্নাল লিখুন, প্রাণীদের যত্ন নিন এবং প্রিয়জনদের সাথে যোগাযোগ রাখুন।",
    },
    8: {
      innerDrive: "সহনশীলতা, দায়িত্ববোধ, শৃঙ্খলা এবং দীর্ঘমেয়াদী লক্ষ্য",
      destinyPull: "বড় প্রতিষ্ঠান, আইন, অর্থনীতি এবং ৩২ বছর পর স্থায়ী সাফল্য গড়া",
      gift: "দীর্ঘ প্রতিকূলতাতেও শান্ত ও স্থির থাকার অসাধারণ ক্ষমতা",
      blindSpot: "আবেগ প্রকাশে সংযম এবং কেবল কঠিন পথকেই সঠিক মনে করা",
      careers: ["কর্পোরেট ফিন্যান্স ও আইন", "রিয়েল এস্টেট ও অবকাঠামো", "অপারেশনস ও প্রশাসন"],
      loveNeed: "দায়িত্বশীল বিশ্বস্ততা এবং ধৈর্যশীল উপস্থিতি",
      remedy: "শনিবার প্রবীণ ও কর্মীদের সম্মান দিন, পর্যাপ্ত বিশ্রাম নিন এবং পরিবারে উষ্ণতা বজায় রাখুন।",
    },
    9: {
      innerDrive: "রক্ষণশীল সাহস, শারীরিক শক্তি, আদর্শবাদ ও দৃঢ় পদক্ষেপ",
      destinyPull: "মানবকল্যাণ, সাহসী পরিবর্তন এবং দৃঢ় সেবামূলক কাজ",
      gift: "সংকটের মুহূর্তে শান্তভাবে দায়িত্ব নিয়ে কাজ শেষ করা",
      blindSpot: "আমলাতান্ত্রিক বিলম্বে দ্রুত মেজাজ হারানো",
      careers: ["জরুরি চিকিৎসা ও সার্জারি", "প্রতিরক্ষা ও জননীতি", "নির্মাণ ও ক্রীড়া"],
      loveNeed: "দৃঢ় বিশ্বস্ততা, প্রাণশক্তি এবং রাগের পর অহংহীন মীমাংসা",
      remedy: "মঙ্গলবার সকালে নিয়মিত ব্যায়ামে শক্তি সঞ্চালন করুন এবং কড়া উত্তরের আগে একটু থামুন।",
    },
  },
  te: {
    1: {
      innerDrive: "స్వతంత్రత, నిర్ణయాత్మక చొరవ మరియు స్పష్టమైన బాధ్యత",
      destinyPull: "స్వతంత్ర నాయకత్వం మరియు కొత్త రంగాలలో ముందడుగు వేయడం",
      gift: "ధైర్యమైన నిర్ణయాలు మరియు స్వంత దారిని నిర్మించే పట్టుదల",
      blindSpot: "నెమ్మదైన వారిపై అసహనం మరియు గుర్తింపు లేనప్పుడు అహం",
      careers: ["వ్యవస్థాపకులు & మేనేజింగ్ డైరెక్టర్", "పరిపాలన నాయకత్వం", "వైద్య & శస్త్రచికిత్స అధిపతి"],
      loveNeed: "నేరుగా గౌరవం, నిజాయితీ ప్రేమ మరియు స్పష్టమైన హద్దులు",
      remedy: "ఆదివారం ఉదయం రాగి పాత్రతో సూర్యునికి అర్ఘ్యం ఇవ్వండి మరియు సహచరులకు క్రెడిట్ పంచండి.",
    },
    2: {
      innerDrive: "భావోద్వేగ అవగాహన, దౌత్యం మరియు శాంత మధ్యవర్తిత్వం",
      destinyPull: "నమ్మకమైన భాగస్వామ్యం, ప్రశాంత వాతావరణం మరియు సృజనాత్మకత",
      gift: "చెప్పని భావాలను గ్రహించి శాంతంగా సంభాషణ నడపడం",
      blindSpot: "శాంతి కోసం స్వంత అంతర్దృష్టిని సందేహించడం",
      careers: ["మనోవిజ్ఞానం & కౌన్సెలింగ్", "ఎడిటోరియల్ & డిజైన్", "ప్రజా సంబంధాలు"],
      loveNeed: "భావోద్వేగ నిజాయితీ, మృదువైన భరోసా మరియు ప్రశాంత ఇల్లు",
      remedy: "నిద్ర సమయాన్ని క్రమబద్ధం చేసుకోండి, సోమవారం వెండి లేదా గాజు గ్లాసులో నీరు త్రాగండి.",
    },
    3: {
      innerDrive: "ఆశావాదం, బోధన, నైతిక స్పష్టత మరియు విస్తరణ",
      destinyPull: "మార్గదర్శకత్వం, సంస్థాగత వృద్ధి, ప్రచురణ మరియు సలహా పదవి",
      gift: "క్లిష్ట విషయాలను సులభంగా వివరించి అందరి ఉత్సాహాన్ని పెంచడం",
      blindSpot: "ఒకేసారి అనేక పనులలో దృష్టిని చెదరగొట్టుకోవడం",
      careers: ["సంపద & వ్యాపార సలహా", "ఉన్నత విద్య & ప్రచురణ", "న్యాయ & విధాన సలహా"],
      loveNeed: "మేధోపరమైన ఆసక్తి, హాస్యం మరియు గౌరవం",
      remedy: "గురువారాలు గురువులను గౌరవించండి మరియు ఒక ప్రధాన పని పూర్తి చేసిన తర్వాతే కొత్తది చేపట్టండి.",
    },
    4: {
      innerDrive: "క్రమబద్ధమైన విశ్లేషణ, వాస్తవికత మరియు వినూత్న పరిష్కారం",
      destinyPull: "బలమైన మౌలిక సదుపాయాలు, సాంకేతిక నైపుణ్యం మరియు సంస్కరణలు",
      gift: "సమస్య రాకముందే లోపాలను గుర్తించే పదునైన చూపు",
      blindSpot: "చర్చలలో మొండితనం మరియు మార్పులపై అపనమ్మకం",
      careers: ["సిస్టమ్స్ ఆర్కిటెక్చర్ & ఇంజనీరింగ్", "పరిశోధన & విశ్లేషణ", "పారిశ్రామిక నిర్వహణ"],
      loveNeed: "స్థిరమైన నమ్మకం, నిజాయితీ మాట మరియు మానసిక ప్రశాంతత",
      remedy: "పని ప్రదేశాన్ని శుభ్రంగా ఉంచుకోండి మరియు బుధవారాలు ప్రణాళికా అలవాటు చేసుకోండి.",
    },
    5: {
      innerDrive: "కుతూహలం, వేగవంతమైన వ్యాపార చాతుర్యం, మార్పు మరియు స్వేచ్ఛ",
      destinyPull: "మార్కెట్లు, మీడియా, టెక్నాలజీ మరియు వ్యక్తులను వేగంగా కలపడం",
      gift: "కొత్త ఆలోచనలను త్వరగా చేరవేసి ఒత్తిడిలోనూ మారగల సామర్థ్యం",
      blindSpot: "ఫలితం వచ్చే సమయానికి అస్థిరతతో పనిని వదిలేయడం",
      careers: ["ప్రొడక్ట్ స్ట్రాటజీ & గ్రోత్", "వెంచర్ & ట్రేడింగ్", "కమ్యూనికేషన్స్ & మీడియా"],
      loveNeed: "ఉల్లాసమైన సంభాషణ, కొత్తదనం మరియు స్వేచ్ఛ",
      remedy: "ప్రతి బుధవారం వారానికి 3 ముఖ్య లక్ష్యాలు రాసుకోండి మరియు ప్రకృతిలో సమయం గడపండి.",
    },
    6: {
      innerDrive: "సౌందర్య దృష్టి, బంధాల పట్ల శ్రద్ధ, ఆప్యాయత మరియు నాణ్యత",
      destinyPull: "కుటుంబం, సృజనాత్మక వ్యాపారం, ఆతిథ్యం మరియు సమాజ శ్రేయస్సు",
      gift: "సాధారణ ప్రదేశాలను కూడా ఆత్మీయంగా మరియు నమ్మకంగా మార్చడం",
      blindSpot: "అందరినీ సంతోషపెట్టడానికి స్వంత ఆరోగ్యాన్ని నిర్లక్ష్యం చేయడం",
      careers: ["డిజైన్ & ఆర్కిటెక్చర్", "హాస్పిటాలిటీ & బ్రాండింగ్", "ఆరోగ్యం & వెల్నెస్"],
      loveNeed: "స్థిరమైన ప్రేమ, అందమైన ఇల్లు మరియు పరస్పర గుర్తింపు",
      remedy: "శుక్రవారం సాయంత్రం కృతజ్ఞత మరియు కళలకు కేటాయించి ఖర్చులు సమతుల్యం చేయండి.",
    },
    7: {
      innerDrive: "లోతైన పరిశీలన, ఏకాంతం, అంతర్దృష్టి మరియు ప్రశాంతత",
      destinyPull: "మౌలిక పరిశోధన, ఆధ్యాత్మిక వివేకం మరియు ప్రత్యేక నైపుణ్యం",
      gift: "పైపై ఆడంబరాల వెనుక ఉన్న అసలు సత్యాన్ని గ్రహించడం",
      blindSpot: "అవసరాలు చెప్పకుండా ఒంటరితనంలోకి వెళ్లిపోవడం",
      careers: ["పరిశోధన & డేటా సైన్స్", "సైబర్ సెక్యూరిటీ", "తత్వశాస్త్రం & వైద్యం"],
      loveNeed: "వ్యక్తిగత ప్రశాంతతకు గౌరవం మరియు లోతైన మనోబంధం",
      remedy: "వారానికొకసారి ఆలోచనలు రాయండి, మూగజీవాలకు సహాయం చేయండి.",
    },
    8: {
      innerDrive: "ఓర్పు, బాధ్యత, సంస్థాగత క్రమశిక్షణ మరియు దీర్ఘదృష్టి",
      destinyPull: "పెద్ద సంస్థలు, న్యాయం, ఆర్థికం మరియు 32 ఏళ్ల తర్వాత స్థిర విజయం",
      gift: "కష్టకాలంలోనూ చలించని స్థిరత్వం",
      blindSpot: "భావోద్వేగాలను దాచడం మరియు కష్టమే ఏకైక మార్గమని నమ్మడం",
      careers: ["కార్పొరేట్ ఫైనాన్స్ & లా", "రియల్ ఎస్టేట్ & మౌలిక వసతులు", "పరిపాలన"],
      loveNeed: "బాధ్యతతో కూడిన విశ్వాసం మరియు ప్రశాంత సహచర్యం",
      remedy: "శనివారం పెద్దలను, శ్రామికులను గౌరవించండి మరియు ఇంట్లో ఆప్యాయత చూపండి.",
    },
    9: {
      innerDrive: "రక్షణ ధైర్యం, శారీరక బలం, ఆదర్శవాదం మరియు దృఢ చర్య",
      destinyPull: "మానవతా సేవ, ధైర్యమైన మార్పులు మరియు దృఢమైన నాయకత్వం",
      gift: "సంక్షోభంలో శాంతంగా ముందుకు వచ్చి పనిని పూర్తి చేయడం",
      blindSpot: "ఆలస్యాలను చూసి త్వరగా కోపం తెచ్చుకోవడం",
      careers: ["ఎమర్జెన్సీ మెడిసిన్ & సర్జరీ", "రక్షణ, పాలసీ & సేవ", "నిర్మాణం & క్రీడలు"],
      loveNeed: "గట్టి నమ్మకం, ఉత్సాహం మరియు వివాదం తర్వాత అహం లేని రాజీ",
      remedy: "మంగళవారం ఉదయం వ్యాయామంతో శక్తిని సమతుల్యం చేయండి మరియు కోపంలో వెంటనే స్పందించవద్దు.",
    },
  },
  ta: {
    1: {
      innerDrive: "சுயாட்சி, உறுதியான முன்முயற்சி மற்றும் தனிப்பட்ட பொறுப்புணர்வு",
      destinyPull: "சுயாதீன தலைமைத்துவம் மற்றும் புதிய துறைகளில் முன்னோடியாகத் திகழ்தல்",
      gift: "துணிச்சலான முடிவெடுக்கும் திறன் மற்றும் சொந்தப் பாதையை உருவாக்கும் உறுதி",
      blindSpot: "மெதுவானவர்களிடம் பொறுமையின்மை மற்றும் அங்கீகாரம் இல்லாதபோது கர்வம்",
      careers: ["நிறுவனர் & நிர்வாக இயக்குநர்", "நிர்வாகத் தலைமை", "மருத்துவ & அறுவை சிகிச்சைத் தலைவர்"],
      loveNeed: "நேரடியான மரியாதை, உண்மையான அன்பு மற்றும் தெளிவான எல்லைகள்",
      remedy: "ஞாயிறு காலை செம்பு பாத்திரத்தில் சூரியனுக்கு நீர் அர்ப்பணித்து, குழுவினருடன் புகழைப் பகிருங்கள்.",
    },
    2: {
      innerDrive: "உணர்வுப்பூர்வ நுண்ணறிவு, இராஜதந்திரம் மற்றும் அமைதியான சமரசம்",
      destinyPull: "நம்பிக்கை சார்ந்த கூட்டாண்மை மற்றும் அமைதியான சூழலை உருவாக்குதல்",
      gift: "சொல்லப்படாத உணர்வுகளைப் புரிந்து அமைதியான உரையாடலைப் பேணுதல்",
      blindSpot: "அமைதியைக் காக்க உங்கள் உள்ளுணர்வைச் சந்தேகிப்பது",
      careers: ["உளவியல் & ஆலோசனை", "எழுத்து & வடிவமைப்பு", "மனிதவளம் & உறவு மேலாண்மை"],
      loveNeed: "உணர்வு வெளிப்படைத்தன்மை, மென்மையான ஆறுதல் மற்றும் அமைதியான இல்லம்",
      remedy: "தூங்கும் நேரத்தைச் சீராக வைத்திருங்கள்; திங்கள் அன்று கண்ணாடி அல்லது வெள்ளிப் பாத்திரத்தில் நீர் அருந்துங்கள்.",
    },
    3: {
      innerDrive: "நம்பிக்கை, கற்பித்தல், ஒழுக்கத் தெளிவு மற்றும் கருத்துப் பரவல்",
      destinyPull: "வழிகாட்டுதல், கல்வி வளர்ச்சி, பதிப்பகம் மற்றும் ஆலோசனைத் தலைமை",
      gift: "சிக்கலான உண்மைகளை எளிமையாக விளக்கி மற்றவர்களை உற்சாகப்படுத்துதல்",
      blindSpot: "ஒரே நேரத்தில் பல திட்டங்களில் கவனத்தைச் சிதறவிடுவது",
      careers: ["நிதி & ஆலோசனை", "உயர்கல்வி & பதிப்பகம்", "சட்டம் & கொள்கை ஆலோசனை"],
      loveNeed: "அறிவார்ந்த ஆர்வம், நகைச்சுவை மற்றும் மரியாதை",
      remedy: "வியாழக்கிழமைகளில் குருமார்களை மதித்து, ஒரு பெரிய வேலையை முடித்த பின் அடுத்ததைத் தொடங்குங்கள்.",
    },
    4: {
      innerDrive: "முறையான பகுப்பாய்வு, எதார்த்தப் பார்வை மற்றும் தனித்துவமான தீர்வு",
      destinyPull: "வலுவான கட்டமைப்பு, தொழில்நுட்பத் தேர்ச்சி மற்றும் சீர்திருத்தம்",
      gift: "பிரச்சனை வரும் முன்பே கட்டமைப்புக் குறைகளைக் கண்டறியும் நுட்பம்",
      blindSpot: "விவாதத்தில் அதிகப் பிடிவாதம் மற்றும் மாற்றத்தில் தயக்கம்",
      careers: ["சிஸ்டம்ஸ் ஆர்க்கிடெக்சர் & பொறியியல்", "ஆய்வு & தரவு", "தொழில்துறை நிர்வாகம்"],
      loveNeed: "நிலையான நம்பகத்தன்மை, நேர்மையான பேச்சு மற்றும் மன அமைதி",
      remedy: "பணியிடத்தைத் தூய்மையாக வைத்திருங்கள்; புதன்கிழமைகளில் திட்டமிடும் பழக்கத்தை வளர்க்கவும்.",
    },
    5: {
      innerDrive: "ஆர்வம், விரைவான வணிக அறிவு, நெகிழ்வுத்தன்மை மற்றும் சுதந்திரம்",
      destinyPull: "சந்தை, ஊடகம், தொழில்நுட்பம் மற்றும் மக்களை விரைவாக இணைத்தல்",
      gift: "புதிய கருத்துக்களை விரைவாகப் பரப்பி அழுத்தத்தில் எளிதாக மாறும் திறன்",
      blindSpot: "வெற்றி கிட்டும் நேரத்தில் சலிப்பால் பாதியை விட்டு விலகுதல்",
      careers: ["தயாரிப்பு உத்தி & வளர்ச்சி", "முதலீடு & வர்த்தகம்", "தகவல் தொடர்பு & ஊடகம்"],
      loveNeed: "மகிழ்ச்சியான உரையாடல், புதுமை மற்றும் சுதந்திரம்",
      remedy: "புதன்கிழமை தோறும் வாரத்தின் 3 முக்கிய இலக்குகளை எழுதி, இயற்கையோடு நேரம் செலவிடுங்கள்.",
    },
    6: {
      innerDrive: "அழகியல், உறவுப் பராமரிப்பு, அன்பு மற்றும் தரம்",
      destinyPull: "குடும்பம், படைப்பாற்றல் வணிகம், விருந்தோம்பல் மற்றும் சமூக நலன்",
      gift: "சாதாரண இடத்தையும் அன்பும் நம்பிக்கையும் நிறைந்ததாக மாற்றுதல்",
      blindSpot: "அனைவரையும் திருப்திப்படுத்த அளவுக்கு அதிகமாகச் சிரமப்படுதல்",
      careers: ["வடிவமைப்பு & கட்டிடக்கலை", "விருந்தோம்பல் & பிராண்டிங்", "மருத்துவம் & நல்வாழ்வு"],
      loveNeed: "தொடர்ச்சியான பாசம், அழகான இல்லம் மற்றும் பரஸ்பர பாராட்டு",
      remedy: "வெள்ளி மாலையை நன்றி உணர்வுக்கும் கலைக்கும் ஒதுக்கி, செலவுகளைச் சமநிலைப்படுத்துங்கள்.",
    },
    7: {
      innerDrive: "ஆழ்ந்த சிந்தனை, தனிமை, உள்ளுணர்வு ஆய்வு மற்றும் அமைதி",
      destinyPull: "அசல் ஆராய்ச்சி, ஆன்மீக விவேகம் மற்றும் ஆழ்ந்த புலமை",
      gift: "வெளித்தோற்றத்திற்குப் பின்னால் உள்ள உண்மையைத் தெளிவாகக் காணுதல்",
      blindSpot: "தேவைகளைப் பேசாமல் தனிமைக்குள் ஒதுங்குவது",
      careers: ["ஆராய்ச்சி & தரவு அறிவியல்", "சைபர் பாதுகாப்பு", "தத்துவம் & முழுமை மருத்துவம்"],
      loveNeed: "தனிப்பட்ட ஓய்வு நேரத்திற்கு மதிப்பும் ஆழ்ந்த மன இணைப்பும்",
      remedy: "வாராந்திர சிந்தனைக் குறிப்புகள் எழுதி, விலங்குகளுக்கு உதவுங்கள்.",
    },
    8: {
      innerDrive: "பொறுமை, பொறுப்புக்கூறல், ஒழுக்கம் மற்றும் நீண்டகாலப் பார்வை",
      destinyPull: "பெரிய நிர்வாகம், சட்டம், நிதி மற்றும் 32 வயதிற்குப் பிறகு நிலையான வெற்றி",
      gift: "கடும் சவால்களிலும் கலங்காத மன உறுதி",
      blindSpot: "உணர்வுகளை மறைத்து கடின உழைப்பை மட்டுமே வழியாக நினைப்பது",
      careers: ["கார்ப்பரேட் நிதி & சட்டம்", "ரியல் எஸ்டேட் & கட்டமைப்பு", "நிர்வாகம் & ஆட்சி"],
      loveNeed: "பொறுப்பான விசுவாசம் மற்றும் அமைதியான துணை",
      remedy: "சனிக்கிழமைகளில் பெரியோரையும் தொழிலாளர்களையும் மதித்து, வீட்டில் அன்பை வெளிப்படுத்துங்கள்.",
    },
    9: {
      innerDrive: "பாதுகாப்புத் துணிச்சல், உடல் வலிமை, இலட்சியம் மற்றும் உறுதியான செயல்",
      destinyPull: "மனிதநேயப் பணி, துணிச்சலான மாற்றம் மற்றும் உறுதியான சேவை",
      gift: "நெருக்கடியில் அமைதியாக முன்நின்று பணிகளை வெற்றிகரமாக முடித்தல்",
      blindSpot: "தாமதங்களைக் கண்டு விரைவில் கோபப்படுவது",
      careers: ["அவசர மருத்துவம் & அறுவை சிகிச்சை", "பாதுகாப்பு & பொதுக் கொள்கை", "கட்டுமானம் & விளையாட்டு"],
      loveNeed: "உறுதியான நம்பிக்கை, உற்சாகம் மற்றும் சண்டைக்குப் பின் ஈகோ இல்லாத சமரசம்",
      remedy: "செவ்வாய் காலை உடற்பயிற்சி செய்து கோபத்தைக் கட்டுப்படுத்தி நிதானமாகப் பேசுங்கள்.",
    },
  },
  gu: {
    1: {
      innerDrive: "સ્વાયત્તતા, નિર્ણાયક પહેલ અને સ્પષ્ટ વ્યક્તિગત જવાબદારી",
      destinyPull: "સ્વતંત્ર નેતૃત્વ સંભાળવું અને નવા ક્ષેત્રમાં પ્રથમ પગલું મૂકવું",
      gift: "સ્પષ્ટ વહીવટી હિંમત અને પોતાનો માર્ગ બનાવવાની દ્રઢતા",
      blindSpot: "ધીમા સાથીઓ પ્રત્યે અધીરાઈ અને શ્રેય ન મળતાં અહંકાર",
      careers: ["સ્થાપક અને મેનેજિંગ ડિરેક્ટર", "વહીવટી નેતૃત્વ", "તબીબી અને સર્જિકલ વડા"],
      loveNeed: "સીધું સન્માન, વફાદાર ઉષ્મા અને સ્પષ્ટ મર્યાદાઓ",
      remedy: "રવિવારે સવારે તાંબાના પાત્રથી સૂર્યને જળ અર્પણ કરો અને ટીમ સાથે શ્રેય વહેંચો.",
    },
    2: {
      innerDrive: "ભાવનાત્મક સમજ, મુત્સદ્દીગીરી અને શાંત મધ્યસ્થી",
      destinyPull: "વિશ્વાસપૂર્ણ ભાગીદારી, શાંત વાતાવરણ અને અંતર્જ્ઞાની સર્જન",
      gift: "વણકહી લાગણીઓ સમજવાની અને શાંત સંવાદ જાળવવાની આવડત",
      blindSpot: "શાંતિ જાળવવા માટે પોતાની આંતરસૂઝ પર શંકા કરવી",
      careers: ["મનોવિજ્ઞાન અને કાઉન્સેલિંગ", "એડિટોરિયલ અને ડિઝાઇન", "જનસંપર્ક"],
      loveNeed: "ભાવનાત્મક પારદર્શિતા, હળવો વિશ્વાસ અને શાંત ઘર",
      remedy: "ઊંઘનો સમય નિયમિત રાખો અને સોમવારે ચાંદી કે કાચના પ્યાલામાં પાણી પીઓ.",
    },
    3: {
      innerDrive: "આશાવાદ, શિક્ષણ, નૈતિક સ્પષ્ટતા અને સર્જનાત્મક વિસ્તાર",
      destinyPull: "માર્ગદર્શન, સંસ્થાકીય વિકાસ, પ્રકાશન અને સલાહકાર ભૂમિકા",
      gift: "જટિલ સત્યને સરળતાથી રજૂ કરીને સૌનો ઉત્સાહ વધારવો",
      blindSpot: "એકસાથે અનેક યોજનાઓમાં ધ્યાન વિખેરવું",
      careers: ["સલાહકાર અને નાણાકીય આયોજન", "ઉચ્ચ શિક્ષણ અને પ્રકાશન", "કાયદો અને નીતિ સલાહ"],
      loveNeed: "બૌદ્ધિક જિજ્ઞાસા, રમૂજ અને નૈતિક સન્માન",
      remedy: "દર ગુરુવારે ગુરુજનોનું સન્માન કરો અને એક મુખ્ય કાર્ય પૂર્ણ કરીને આગળ વધો.",
    },
    4: {
      innerDrive: "વ્યવસ્થિત વિશ્લેષણ, વ્યવહારુ દ્રષ્ટિ અને અનોખું નિરાકરણ",
      destinyPull: "મજબૂત માળખું, તકનીકી નિપુણતા અને નક્કર સુધારા",
      gift: "નુકસાન પહેલાં જ માળખાકીય ખામીઓ ઓળખી લેવાની શક્તિ",
      blindSpot: "ચર્ચામાં વધુ કડકાઈ અને પરિવર્તનમાં અવિશ્વાસ",
      careers: ["સિસ્ટમ્સ આર્કિટેક્ચર અને એન્જિનિયરિંગ", "સંશોધન અને વિશ્લેષણ", "ઔદ્યોગિક સંચાલન"],
      loveNeed: "અટલ વિશ્વસનીયતા, સાચી વાત અને માનસિક શાંતિ",
      remedy: "કાર્યસ્થળ સ્વચ્છ રાખો અને બુધવારે નિયમિત આયોજન કરો.",
    },
    5: {
      innerDrive: "જિજ્ઞાસા, ઝડપી વ્યાવસાયિક સૂઝ, અનુકૂલન અને સ્વતંત્રતા",
      destinyPull: "બજાર, મીડિયા, ટેકનોલોજી અને લોકોને ઝડપથી જોડવું",
      gift: "વિચારો ઝડપથી પહોંચાડવાની અને દબાણમાં અનુકૂળ થવાની કળા",
      blindSpot: "મોટો લાભ મળતાં પહેલાં જ અધીરાઈથી કામ છોડી દેવું",
      careers: ["પ્રોડક્ટ સ્ટ્રેટેજી અને ગ્રોથ", "રોકાણ અને ટ્રેડિંગ", "સંવાદ અને મીડિયા"],
      loveNeed: "હળવો સંવાદ, નવીનતા અને શંકા વિનાની મોકળાશ",
      remedy: "દર બુધવારે સપ્તાહના ૩ મુખ્ય લક્ષ્યો લખો અને કુદરત સાથે સમય વિતાવો.",
    },
    6: {
      innerDrive: "સૌંદર્યદ્રષ્ટિ, સંબંધોની કાળજી, હૂંફ અને ગુણવત્તા",
      destinyPull: "પરિવાર, સર્જનાત્મક વ્યવસાય, આતિથ્ય અને સામાજિક સંવાદિતા",
      gift: "સામાન્ય જગ્યાને પણ આત્મીય અને વિશ્વાસપાત્ર બનાવવી",
      blindSpot: "બધાને ખુશ રાખવામાં પોતાની પર વધુ બોજ નાખવો",
      careers: ["ડિઝાઇન અને આર્કિટેક્ચર", "હોસ્પિટાલિટી અને બ્રાન્ડિંગ", "આરોગ્ય અને વેલનેસ"],
      loveNeed: "સતત પ્રેમ, સુંદર ઘર અને પરસ્પર કદર",
      remedy: "શુક્રવારની સાંજ કૃતજ્ઞતા અને કલા માટે રાખો તથા ખર્ચ અને બચતમાં સંતુલન જાળવો.",
    },
    7: {
      innerDrive: "ઊંડું ચિંતન, એકાંત, અંતર્જ્ઞાન અને શાંતિની શોધ",
      destinyPull: "મૌલિક સંશોધન, આધ્યાત્મિક વિવેક અને ઊંડી નિપુણતા",
      gift: "બહારના દેખાવ પાછળનું મૂળ સત્ય પારખી લેવું",
      blindSpot: "જરૂરિયાતો જણાવ્યા વગર એકાંતમાં ચાલ્યા જવું",
      careers: ["ઊંડું સંશોધન અને ડેટા સાયન્સ", "સાયબર સુરક્ષા", "તત્વજ્ઞાન અને સારવાર"],
      loveNeed: "ખાનગી આરામનું સન્માન અને ઊંડો માનસિક સંબંધ",
      remedy: "સાપ્તાહિક વિચારો લખો અને અબોલ જીવોની સેવા કરો.",
    },
    8: {
      innerDrive: "ધીરજ, જવાબદારી, સંસ્થાકીય શિસ્ત અને લાંબી દ્રષ્ટિ",
      destinyPull: "મોટું સંચાલન, કાયદો, નાણાં અને ૩૨ વર્ષ પછી સ્થિર સફળતા",
      gift: "મુશ્કેલ સંજોગોમાં પણ શાંત અને સ્થિર રહેવાની તાકાત",
      blindSpot: "લાગણીઓ છુપાવવી અને માત્ર કઠિન સંઘર્ષને જ સાચો માનવો",
      careers: ["કોર્પોરેટ ફાઇનાન્સ અને કાયદો", "રિયલ એસ્ટેટ અને ઇન્ફ્રાસ્ટ્રક્ચર", "વહીવટ અને સંચાલન"],
      loveNeed: "જવાબદારીભરી વફાદારી અને ધીરજપૂર્વકનો સાથ",
      remedy: "શનિવારે વડીલો અને શ્રમિકોનું સન્માન કરો અને ઘરમાં હૂંફ વ્યક્ત કરો.",
    },
    9: {
      innerDrive: "રક્ષણાત્મક હિંમત, શારીરિક શક્તિ, આદર્શવાદ અને નિર્ણાયક પગલું",
      destinyPull: "માનવતાવાદી સેવા, હિંમતભર્યા ફેરફાર અને દ્રઢ નેતૃત્વ",
      gift: "સંકટ સમયે શાંતિથી આગળ આવીને કામ પૂર્ણ કરવું",
      blindSpot: "વિલંબ અને અડચણો પર ઝડપથી ગુસ્સે થવું",
      careers: ["ઇમરજન્સી મેડિસિન અને સર્જરી", "સંરક્ષણ અને જાહેર નીતિ", "બાંધકામ અને રમતગમત"],
      loveNeed: "મજબૂત વફાદારી, ઉત્સાહ અને વિવાદ પછી અહમ વગર સમાધાન",
      remedy: "મંગળવારે સવારે કસરતથી ઊર્જા સંતુલિત કરો અને કઠોર જવાબ પહેલાં થોડી વાર થોભો.",
    },
  },
  kn: {
    1: {
      innerDrive: "ಸ್ವಾಯತ್ತತೆ, ದೃಢವಾದ ಉಪಕ್ರಮ ಮತ್ತು ಸ್ಪಷ್ಟ ವೈಯಕ್ತಿಕ ಜವಾಬ್ದಾರಿ",
      destinyPull: "ಸ್ವತಂತ್ರ ನಾಯಕತ್ವ ಮತ್ತು ಹೊಸ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಮುನ್ನಡೆಯುವುದು",
      gift: "ಸ್ಪಷ್ಟ ಕಾರ್ಯನಿರ್ವಾಹಕ ಧೈರ್ಯ ಮತ್ತು ಸ್ವಂತ ದಾರಿ ಕಂಡುಕೊಳ್ಳುವ ಛಲ",
      blindSpot: "ನಿಧಾನಗತಿಯ ಸಹೋದ್ಯೋಗಿಗಳ ಮೇಲೆ ಅಸಹನೆ ಮತ್ತು ಮನ್ನಣೆ ಸಿగದಿದ್ದಾಗ ಅಹಂಕಾರ",
      careers: ["ಸಂಸ್ಥಾಪಕ & ವ್ಯವಸ್ಥಾಪಕ ನಿರ್ದೇಶಕ", "ಆಡಳಿತಾತ್ಮಕ ನಾಯಕತ್ವ", "ವೈದ್ಯಕೀಯ ಮುಖ್ಯಸ್ಥರು"],
      loveNeed: "ನೇರ ಗೌರವ, ನಿಷ್ಠಾವಂತ ಪ್ರೀತಿ ಮತ್ತು ಸ್ಪಷ್ಟ ಮಿತಿಗಳು",
      remedy: "ಭಾನುವಾರ ಬೆಳಿಗ್ಗೆ ತಾಮ್ರದ ಪಾತ್ರೆಯಿಂದ ಸೂರ್ಯನಿಗೆ ನೀರು ಅರ್ಪಿಸಿ ಮತ್ತು ತಂಡದೊಂದಿಗೆ ಯಶಸ್ಸು ಹಂಚಿಕೊಳ್ಳಿ.",
    },
    2: {
      innerDrive: "ಭಾವನಾತ್ಮಕ ಸಂವೇದನೆ, ರಾಜತಾಂತ್ರಿಕತೆ ಮತ್ತು ಶಾಂತ ಮಧ್ಯಸ್ಥಿಕೆ",
      destinyPull: "ನಂಬಿಕೆಯ ಪಾಲುದಾರಿಕೆ, ಶಾಂತಿಯುತ ವಾತಾವರಣ ಮತ್ತು ಅಂತರ್ಜ್ಞಾನದ ಕೆಲಸ",
      gift: "ಹೇಳದ ಭಾವನೆಗಳನ್ನು ಅರಿತು ಶಾಂತ ಸಂವಾದ ನಡೆಸುವ ಸಾಮರ್ಥ್ಯ",
      blindSpot: "ಶಾಂತಿಗಾಗಿ ನಿಮ್ಮದೇ ಒಳದನಿಯನ್ನು ಅನುಮಾನಿಸುವುದು",
      careers: ["ಮನೋವಿಜ್ಞಾನ & ಸಮಾಲೋಚನೆ", "ಸಂಪಾದಕೀಯ & ವಿನ್ಯಾಸ", "ಜನಸಂಪರ್ಕ"],
      loveNeed: "ಭಾವನಾತ್ಮಕ ಪಾರದರ್ಶಕತೆ, ಮೃದು ಭರವಸೆ ಮತ್ತು ಶಾಂತ ಮನೆ",
      remedy: "ನಿದ್ರೆಯ ವೇಳಾಪಟ್ಟಿ ಕಾಪಾಡಿಕೊಳ್ಳಿ, ಸೋಮವಾರ ಗಾಜಿನ ಅಥವಾ ಬೆಳ್ಳಿ ಲೋಟದಲ್ಲಿ ನೀರು ಕುಡಿಯಿರಿ.",
    },
    3: {
      innerDrive: "ಆಶಾವಾದ, ಬೋಧನೆ, ನೈತಿಕ ಸ್ಪಷ್ಟತೆ ಮತ್ತು ಸೃಜನಶೀಲ ವಿಸ್ತರಣೆ",
      destinyPull: "ಮಾರ್ಗದರ್ಶನ, ಸಂಸ್ಥೆಯ ಬೆಳವಣಿಗೆ, ಪ್ರಕಟಣೆ ಮತ್ತು ಸಲಹಾ ನಾಯಕತ್ವ",
      gift: "ಸಂಕೀರ್ಣ ಸತ್ಯಗಳನ್ನು ಸರಳವಾಗಿ ವಿವರಿಸಿ ಉತ್ಸಾಹ ತುಂಬುವುದು",
      blindSpot: "ಒಂದೇ ಬಾರಿಗೆ ಹಲವು ಯೋಜನೆಗಳಲ್ಲಿ ಗಮನ ಚದುರಿಸುವುದು",
      careers: ["ಸಂಪತ್ತು & ವ್ಯಾಪಾರ ಸಲಹೆ", "ಉನ್ನತ ಶಿಕ್ಷಣ & ಪ್ರಕಟಣೆ", "ಕಾನೂನು ಸಲಹೆ"],
      loveNeed: "ಬೌದ್ಧಿಕ ಕುತೂಹಲ, ಹಾಸ್ಯಪ್ರಜ್ಞೆ ಮತ್ತು ಗೌರವ",
      remedy: "ಪ್ರತಿ ಗುರುವಾರ ಗುರುಗಳನ್ನು ಗೌರವಿಸಿ ಮತ್ತು ಒಂದು ಪ್ರಮುಖ ಕೆಲಸ ಮುಗಿಸಿ ಮುಂದಿನದನ್ನು ಆರಂಭಿಸಿ.",
    },
    4: {
      innerDrive: "ವ್ಯವಸ್ಥಿತ ವಿಶ್ಲೇಷಣೆ, ಪ್ರಾಯೋಗಿಕ ನೋಟ ಮತ್ತು ಭಿನ್ನ ಪರಿಹಾರ ಕೌಶಲ್ಯ",
      destinyPull: "ಬಲವಾದ ಮೂಲಸೌಕರ್ಯ, ತಾಂತ್ರಿಕ ಪ್ರಾವೀಣ್ಯತೆ ಮತ್ತು ಸುಧಾರಣೆಗಳು",
      gift: "ಸಮಸ್ಯೆ ಬರುವ ಮುನ್ನವೇ ರಚನಾತ್ಮಕ ಲೋಪಗಳನ್ನು ಗುರುತಿಸುವುದು",
      blindSpot: "ವಾದದಲ್ಲಿ ಕಠಿಣತೆ ಮತ್ತು ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ದೀರ್ಘ ಅನುಮಾನ",
      careers: ["ಸಿಸ್ಟಮ್ಸ್ ಆರ್ಕಿಟೆಕ್ಚರ್ & ಎಂಜಿನಿಯರಿಂಗ್", "ಸಂಶೋಧನೆ & ವಿಶ್ಲೇಷಣೆ", "ಕೈಗಾರಿಕಾ ನಿರ್ವಹಣೆ"],
      loveNeed: "ಸ್ಥಿರ ವಿಶ್ವಾಸಾರ್ಹತೆ, ಪ್ರಾಮಾಣಿಕ ಮಾತು ಮತ್ತು ಮಾನಸಿಕ ವಿಶ್ರಾಂತಿ",
      remedy: "ಕೆಲಸದ ಸ್ಥಳವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ಬುಧವಾರ ಯೋಜನಾ ಅಭ್ಯಾಸ ರೂಢಿಸಿಕೊಳ್ಳಿ.",
    },
    5: {
      innerDrive: "ಕುತೂಹಲ, ತ್ವರಿತ ವ್ಯಾಪಾರ ಚಾತುರ್ಯ, ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯ",
      destinyPull: "ಮಾರುಕಟ್ಟೆ, ಮಾಧ್ಯಮ, ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಜನರನ್ನು ವೇಗವಾಗಿ ಬೆಸೆಯುವುದು",
      gift: "ಹೊಸ ವಿಚಾರಗಳನ್ನು ವೇಗವಾಗಿ ತಲುಪಿಸಿ ಒತ್ತಡದಲ್ಲಿಯೂ ಹೊಂದಿಕೊಳ್ಳುವುದು",
      blindSpot: "ಪ್ರತಿಫಲ ಸಿಗುವ ಮುನ್ನವೇ ಅಸ್ಥಿರತೆಯಿಂದ ಕೆಲಸ ಬಿಡುವುದು",
      careers: ["ಪ್ರಾಡಕ್ಟ್ ಸ್ಟ್ರಾಟಜಿ & ಗ್ರೋತ್", "ಹೂಡಿಕೆ & ವ್ಯಾಪಾರ", "ಸಂವಹನ & ಮಾಧ್ಯಮ"],
      loveNeed: "ಉಲ್ಲಾಸದ ಮಾತುಕತೆ, ನವೀನತೆ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯ",
      remedy: "ಪ್ರತಿ ಬುಧವಾರ ವಾರದ 3 ಮುಖ್ಯ ಆದ್ಯತೆಗಳನ್ನು ಬರೆದು ಪ್ರಕೃತಿಯಲ್ಲಿ ಸಮಯ ಕಳೆಯಿರಿ.",
    },
    6: {
      innerDrive: "ಸೌಂದರ್ಯ ಪ್ರಜ್ಞೆ, ಸಂಬಂಧಗಳ ಕಾಳಜಿ, ಆತ್ಮೀಯತೆ ಮತ್ತು ಗುಣಮಟ್ಟ",
      destinyPull: "ಕುಟುಂಬ, ಸೃಜನಶೀಲ ವ್ಯಾಪಾರ, ಆತಿಥ್ಯ ಮತ್ತು ಸಾಮಾಜಿಕ ಸಾಮರಸ್ಯ",
      gift: "ಸಾಮಾನ್ಯ ಸ್ಥಳಗಳನ್ನೂ ಆತ್ಮೀಯ ಮತ್ತು ನಂಬಿಕಾರ್ಹವಾಗಿಸುವ ಕಲೆ",
      blindSpot: "ಎಲ್ಲರನ್ನೂ ಮೆಚ್ಚಿಸಲು ಹೋಗಿ ಅತಿಯಾದ ಒತ್ತಡ ತೆಗೆದುಕೊಳ್ಳುವುದು",
      careers: ["ವಿನ್ಯಾಸ & ವಾಸ್ತುಶಿಲ್ಪ", "ಆತಿಥ್ಯ & ಬ್ರಾಂಡಿಂಗ್", "ಆರೋಗ್ಯ & ಕ್ಷೇಮ"],
      loveNeed: "ನಿರಂತರ ಪ್ರೀತಿ, ಸುಂದರ ಮನೆ ಮತ್ತು ಪರಸ್ಪರ ಮೆಚ್ಚುಗೆ",
      remedy: "ಶುಕ್ರವಾರ ಸಂಜೆ ಕೃತಜ್ಞತೆಗೆ ಮೀಸಲಿಡಿ ಮತ್ತು ವೆಚ್ಚ ಹಾಗೂ ಉಳಿತಾಯವನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ.",
    },
    7: {
      innerDrive: "ಆಳವಾದ ಚಿಂತನೆ, ಏಕಾಂತ, ಅಂತರ್ಜ್ಞಾನ ಮತ್ತು ಗದ್ದಲದಿಂದ ದೂರ",
      destinyPull: "ಮೂಲ ಸಂಶೋಧನೆ, ಆಧ್ಯಾತ್ಮಿಕ ವಿವೇಕ ಮತ್ತು ವಿಶೇಷ ಪಾಂಡಿತ್ಯ",
      gift: "ಹೊರಗಿನ ಆಡಂಬರದ ಹಿಂದಿರುವ ಅಸಲಿ ಸತ್ಯವನ್ನು ಕಂಡುಹಿಡಿಯುವುದು",
      blindSpot: "ಅಗತ್ಯಗಳನ್ನು ಹೇಳದೆ ಏಕಾಂತಕ್ಕೆ ಸರಿಯುವುದು",
      careers: ["ಆಳವಾದ ಸಂಶೋಧನೆ & ಡೇಟಾ ಸೈನ್ಸ್", "ಸೈಬರ್ ಭದ್ರತೆ", "ತತ್ವಶಾಸ್ತ್ರ & ಚಿಕಿತ್ಸೆ"],
      loveNeed: "ಖಾಸಗಿ ವಿಶ್ರಾಂತಿಗೆ ಗೌರವ ಮತ್ತು ಆಳವಾದ ಮಾನಸಿಕ ಬಾಂಧವ್ಯ",
      remedy: "ವಾರಕ್ಕೊಮ್ಮೆ ಒಳನೋಟಗಳನ್ನು ಬರೆಯಿರಿ ಮತ್ತು ಪ್ರಾಣಿಗಳ ಸೇವೆ ಮಾಡಿ.",
    },
    8: {
      innerDrive: "ತಾಳ್ಮೆ, ಹೊಣೆಗಾರಿಕೆ, ಶಿಸ್ತು ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ದೃಷ್ಟಿ",
      destinyPull: "ದೊಡ್ಡ ಜವಾಬ್ದಾರಿ, ಕಾನೂನು, ಹಣಕಾಸು ಮತ್ತು 32 ವರ್ಷದ ನಂತರ ಸ್ಥಿರ ಯಶಸ್ಸು",
      gift: "ದೀರ್ಘ ಸವಾಲುಗಳ ನಡುವೆಯೂ ಶಾಂತವಾಗಿ ನಿಲ್ಲುವ ಸಂಯಮ",
      blindSpot: "ಭಾವನಾತ್ಮಕ ಅಂತರ ಮತ್ತು ಕಠಿಣ ಹೋರಾಟವೇ ಏಕೈಕ ದಾರಿ ಎಂದು ಭಾವಿಸುವುದು",
      careers: ["ಕಾರ್ಪೊರೇಟ್ ಹಣಕಾಸು & ಕಾನೂನು", "ರಿಯಲ್ ಎಸ್ಟೇಟ್ & ಮೂಲಸೌಕರ್ಯ", "ಆಡಳಿತ"],
      loveNeed: "ಜವಾಬ್ದಾರಿಯುತ ನಿಷ್ಠೆ ಮತ್ತು ಶಾಂತ ಸಹವಾಸ",
      remedy: "ಶನಿವಾರ ಹಿರಿಯರನ್ನು ಮತ್ತು ಕಾರ್ಮಿಕರನ್ನು ಗೌರವಿಸಿ, ಮನೆಯಲ್ಲಿ ಪ್ರೀತಿ ತೋರಿಸಿ.",
    },
    9: {
      innerDrive: "ರಕ್ಷಣಾತ್ಮಕ ಧೈರ್ಯ, ದೈಹಿಕ ಶಕ್ತಿ, ಆದರ್ಶವಾದ ಮತ್ತು ದೃಢ ಕ್ರಮ",
      destinyPull: "ಮಾನವೀಯ ಸೇವೆ, ಧೈರ್ಯಶಾಲಿ ಬದಲಾವಣೆ ಮತ್ತು ದೃಢ ನಾಯಕತ್ವ",
      gift: "ಸಂಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಶಾಂತವಾಗಿ ಮುನ್ನಡೆದು ಕಾರ್ಯ ಪೂರ್ಣಗೊಳಿಸುವುದು",
      blindSpot: "ವಿಳಂಬಗಳನ್ನು ಕಂಡು ತಕ್ಷಣ ಕೋಪಗೊಳ್ಳುವುದು",
      careers: ["ತುರ್ತು ವೈದ್ಯಕೀಯ & ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ", "ರಕ್ಷಣೆ & ಸಾರ್ವಜನಿಕ ನೀತಿ", "ನಿರ್ಮಾಣ & ಕ್ರೀಡೆ"],
      loveNeed: "ದೃಢ ನಿಷ್ಠೆ, ಉತ್ಸಾಹ ಮತ್ತು ಜಗಳದ ನಂತರ ಅಹಂ ರಹಿತ ರಾಜಿ",
      remedy: "ಮಂಗಳವಾರ ಬೆಳಿಗ್ಗೆ ವ್ಯಾಯಾಮದಿಂದ ಶಕ್ತಿಯನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ ಮತ್ತು ಕೋಪದಲ್ಲಿ ತಕ್ಷಣ ಉತ್ತರಿಸಬೇಡಿ.",
    },
  },
  ml: {
    1: {
      innerDrive: "സ്വാതന്ത്ര്യം, ഉറച്ച മുൻകൈ, വ്യക്തമായ വ്യക്തിഗത ഉത്തരവാദിത്തം",
      destinyPull: "സ്വതന്ത്ര നേതൃത്വം ഏറ്റെടുക്കലും പുതിയ മേഖലകളിൽ തുടക്കം കുറിക്കലും",
      gift: "വ്യക്തമായ ധൈര്യവും സ്വന്തം പാത വെട്ടിത്തുറക്കാനുള്ള ഇച്ഛാശക്തിയും",
      blindSpot: "പതുക്കെ നീങ്ങുന്നവരോടുള്ള അക്ഷമയും അംഗീകാരം കിട്ടാത്തപ്പോഴുള്ള അഹന്തയും",
      careers: ["സ്ഥാപകൻ & മാനേജിംഗ് ഡയറക്ടർ", "ഭരണ നേതൃത്വം", "മെഡിക്കൽ മേധാവി"],
      loveNeed: "നേരിട്ടുള്ള ബഹുമാനം, വിശ്വസ്തത, വ്യക്തമായ അതിരുകൾ",
      remedy: "ഞായറാഴ്ച രാവിലെ ചെമ്പ് പാത്രത്തിൽ സൂര്യന് ജലം അർപ്പിക്കുകയും ടീമുമായി വിജയം പങ്കിടുകയും ചെയ്യുക.",
    },
    2: {
      innerDrive: "വൈകാരിക സംവേദനക്ഷമത, നയതന്ത്രം, ശാന്തമായ മധ്യസ്ഥത",
      destinyPull: "വിശ്വാസത്തിലൂന്നിയ പങ്കാളിത്തവും ശാന്തമായ അന്തരീക്ഷവും ഒരുക്കുക",
      gift: "പറയാത്ത വികാരങ്ങൾ മനസ്സിലാക്കി ശാന്തമായി സംസാരിക്കാനുള്ള കഴിവ്",
      blindSpot: "സമാധാനം നിലനിർത്താൻ സ്വന്തം ഉൾവിളിയെ സംശയിക്കുക",
      careers: ["മനഃശാസ്ത്രം & കൗൺസിലിംഗ്", "എഡിറ്റോറിയൽ & ഡിസൈൻ", "പൊതുസമ്പർക്കം"],
      loveNeed: "വൈകാരിക സത്യസന്ധത, മൃദുവായ ഉറപ്പ്, ശാന്തമായ വീട്",
      remedy: "കൃത്യമായ ഉറക്ക സമയം പാലിക്കുക, തിങ്കളാഴ്ച ഗ്ലാസിലോ വെള്ളിയിലോ വെള്ളം കുടിക്കുക.",
    },
    3: {
      innerDrive: "ശുഭാപ്തിവിശ്വാസം, അധ്യാപനം, ധാർമ്മിക വ്യക്തത, സർഗ്ഗാത്മക വളർച്ച",
      destinyPull: "മാർഗ്ഗനിർദ്ദേശം, സ്ഥാപന വളർച്ച, പ്രസിദ്ധീകരണം, ഉപദേശക പദവി",
      gift: "സങ്കീർണ്ണമായ കാര്യങ്ങൾ ലളിതമായി പറഞ്ഞ് മറ്റുള്ളവരിൽ ഉണർവ് നിറയ്ക്കുക",
      blindSpot: "ഒരേസമയം പല പദ്ധതികളിൽ ശ്രദ്ധ ചിതറിക്കുക",
      careers: ["ധനകാര്യ ഉപദേശം", "ഉന്നത വിദ്യാഭ്യാസം & പ്രസിദ്ധീകരണം", "നിയമ ഉപദേശം"],
      loveNeed: "ബൗദ്ധിക കൗതുകം, നർമ്മബോധം, പരസ്പര ബഹുമാനം",
      remedy: "വ്യാഴാഴ്ചകളിൽ ഗുരുക്കന്മാരെ ബഹുമാനിക്കുക, ഒരു പ്രധാന കാര്യം പൂർത്തിയാക്കി അടുത്തതിലേക്ക് കടക്കുക.",
    },
    4: {
      innerDrive: "കൃത്യമായ വിശകലനം, പ്രായോഗികത, വ്യത്യസ്തമായ പ്രശ്നപരിഹാരം",
      destinyPull: "ശക്തമായ അടിസ്ഥാന സൗകര്യവും സാങ്കേതിക വൈദഗ്ധ്യവും പടുത്തുയർത്തൽ",
      gift: "തകരാർ സംഭവിക്കും മുൻപേ ഘടനാപരമായ പിഴവുകൾ കണ്ടെത്താനുള്ള കഴിവ്",
      blindSpot: "തർക്കങ്ങളിൽ കടുംപിടുത്തവും മാറ്റങ്ങളോട് അവിശ്വാസവും",
      careers: ["സിസ്റ്റംസ് ആർക്കിടെക്ചർ & എഞ്ചിനീയറിംഗ്", "ഗവേഷണം", "വ്യവസായ മാനേജ്മെന്റ്"],
      loveNeed: "സ്ഥിരമായ വിശ്വാസ്യത, സത്യസന്ധമായ സംസാരം, മാനസിക വിശ്രമം",
      remedy: "ജോലിസ്ഥലം വൃത്തിയായി സൂക്ഷിക്കുക, ബുധനാഴ്ചകളിൽ വ്യക്തമായ പ്ലാനിംഗ് ശീലിക്കുക.",
    },
    5: {
      innerDrive: "ജിജ്ഞാസ, വേഗത്തിലുള്ള കച്ചവട ബുദ്ധി, വഴക്കം, സ്വാതന്ത്ര്യം",
      destinyPull: "വിപണി, മാധ്യമം, സാങ്കേതികവിദ്യ, ആളുകൾ എന്നിവയെ വേഗം ബന്ധിപ്പിക്കൽ",
      gift: "ആശയങ്ങൾ വേഗത്തിൽ കൈമാറാനും സമ്മർദ്ദത്തിൽ പൊരുത്തപ്പെടാനും ഉള്ള മികവ്",
      blindSpot: "ഫലം കാണുന്നതിന് തൊട്ടുമുൻപ് അക്ഷമ കാരണം ലക്ഷ്യം മാറ്റുക",
      careers: ["പ്രൊഡക്റ്റ് സ്ട്രാറ്റജി & ഗ്രോത്ത്", "നിക്ഷേപം & ട്രേഡിംഗ്", "കമ്മ്യൂണിക്കേഷൻസ് & മീഡിയ"],
      loveNeed: "ഉല്ലാസകരമായ സംസാരം, പുതുമ, സംശയമില്ലാത്ത സ്വാതന്ത്ര്യം",
      remedy: "എല്ലാ ബുധനാഴ്ചയും ആഴ്ചയിലെ 3 പ്രധാന ലക്ഷ്യങ്ങൾ എഴുതി പ്രകൃതിയിൽ സമയം ചെലവഴിക്കുക.",
    },
    6: {
      innerDrive: "സൗന്ദര്യബോധം, ബന്ധങ്ങളിലെ കരുതൽ, സ്നേഹം, ഗുണമേന്മ",
      destinyPull: "കുടുംബം, സർഗ്ഗാത്മക ബിസിനസ്സ്, ആതിഥ്യം, സാമൂഹിക ഐക്യം",
      gift: "സാധാരണ ഇടങ്ങളെപ്പോലും ഊഷ്മളവും വിശ്വസനീയവുമാക്കാനുള്ള കഴിവ്",
      blindSpot: "എല്ലാവരെയും തൃപ്തിപ്പെടുത്താൻ ശ്രമിച്ചു സ്വയം തളരുക",
      careers: ["ഡിസൈൻ & ആർക്കിടെക്ചർ", "ഹോസ്പിറ്റാലിറ്റി & ബ്രാൻഡിംഗ്", "ആരോഗ്യം & വെൽനസ്"],
      loveNeed: "സ്ഥിരമായ സ്നേഹം, സുന്ദരമായ വീട്, പരസ്പര വിലമതിപ്പ്",
      remedy: "വെള്ളിയാഴ്ച വൈകുന്നേരം കൃതജ്ഞതയ്ക്കായി മാറ്റിവയ്ക്കുകയും ചെലവും സമ്പാദ്യവും സമതുലിതമാക്കുകയും ചെയ്യുക.",
    },
    7: {
      innerDrive: "ആഴത്തിലുള്ള ചിന്ത, ഏകാന്തത, ഉൾക്കാഴ്ച, ബഹളങ്ങളിൽ നിന്നുള്ള അകലം",
      destinyPull: "മൗലിക ഗവേഷണം, ആത്മീയ വിവേകം, ആഴത്തിലുള്ള വൈദഗ്ധ്യം",
      gift: "പുറംമോടികൾക്ക് പിന്നിലെ യഥാർത്ഥ സത്യം തിരിച്ചറിയാനുള്ള കഴിവ്",
      blindSpot: "ആവശ്യങ്ങൾ തുറന്നു പറയാതെ ഒറ്റപ്പെടലിലേക്ക് ഒതുങ്ങുക",
      careers: ["ഗവേഷണം & ഡാറ്റാ സയൻസ്", "സൈബർ സുരക്ഷ", "തത്ത്വചിന്ത & ചികിത്സ"],
      loveNeed: "സ്വകാര്യ വിശ്രമ സമയത്തോടുള്ള ബഹുമാനവും ആഴത്തിലുള്ള മാനസിക ബന്ധവും",
      remedy: "ആഴ്ചയിലൊരിക്കൽ ചിന്തകൾ എഴുതുക, ജീവികളോട് കരുണ കാണിക്കുക.",
    },
    8: {
      innerDrive: "സഹനശക്തി, ഉത്തരവാദിത്തം, അച്ചടക്കം, ദീർഘവീക്ഷണം",
      destinyPull: "വലിയ സ്ഥാപനങ്ങൾ, നിയമം, ധനകാര്യം, 32 വയസ്സിന് ശേഷം സ്ഥിര വിജയം",
      gift: "പ്രതിസന്ധികളിലും പതറാതെ നിൽക്കുന്ന മനഃസ്ഥിതി",
      blindSpot: "വൈകാരിക അകലവും കഠിനമായ കഷ്ടപ്പാട് മാത്രമാണ് ശരിയെന്ന ചിന്തയും",
      careers: ["കോർപ്പറേറ്റ് ഫിനാൻസ് & നിയമം", "റിയൽ എസ്റ്റേറ്റ്", "ഭരണം & ഓപ്പറേഷൻസ്"],
      loveNeed: "ഉത്തരവാദിത്തമുള്ള വിശ്വസ്തതയും തിരക്കില്ലാത്ത സാന്നിധ്യവും",
      remedy: "ശനിയാഴ്ച മുതിർന്നവരെയും തൊഴിലാളികളെയും ബഹുമാനിക്കുക, വീട്ടിൽ സ്നേഹം പ്രകടിപ്പിക്കുക.",
    },
    9: {
      innerDrive: "സംരക്ഷണ ധൈര്യം, കായിക ക്ഷമത, ആദർശവാദം, ഉറച്ച പ്രവർത്തനം",
      destinyPull: "മാനുഷിക സേവനം, ധീരമായ മാറ്റങ്ങൾ, ശക്തമായ പൊതുപ്രവർത്തനം",
      gift: "പ്രതിസന്ധിയിൽ ശാന്തമായി ഇടപെട്ട് ലക്ഷ്യം പൂർത്തിയാക്കാനുള്ള കരുത്ത്",
      blindSpot: "താമസം നേരിടുമ്പോൾ പെട്ടെന്നുണ്ടാകുന്ന ദേഷ്യം",
      careers: ["എമർജൻസി മെഡിസിൻ & സർജറി", "പ്രതിരോധം & നയരൂപീകരണം", "നിർമ്മാണം & കായികം"],
      loveNeed: "ഉറച്ച വിശ്വസ്തത, ഊർജ്ജം, തർക്കങ്ങൾക്ക് ശേഷം അഹന്തയില്ലാത്ത വിട്ടുവീഴ്ച",
      remedy: "ചൊവ്വാഴ്ച രാവിലെ വ്യായാമത്തിലൂടെ ഊർജ്ജം ക്രമീകരിക്കുകയും കോപത്തിൽ ഉടൻ മറുപടി പറയാതിരിക്കുകയും ചെയ്യുക.",
    },
  },
  pa: {
    1: {
      innerDrive: "ਖੁਦਮੁਖਤਿਆਰੀ, ਫੈਸਲਾਕੁੰਨ ਪਹਿਲ ਅਤੇ ਸਪਸ਼ਟ ਨਿੱਜੀ ਜ਼ਿੰਮੇਵਾਰੀ",
      destinyPull: "ਆਜ਼ਾਦ ਲੀਡਰਸ਼ਿਪ ਸੰਭਾਲਣਾ ਅਤੇ ਨਵੇਂ ਖੇਤਰਾਂ ਵਿੱਚ ਅਗਵਾਈ ਕਰਨਾ",
      gift: "ਸਪਸ਼ਟ ਪ੍ਰਬੰਧਕੀ ਹੌਸਲਾ ਅਤੇ ਆਪਣਾ ਰਾਹ ਆਪ ਬਣਾਉਣ ਦੀ ਲਗਨ",
      blindSpot: "ਹੌਲੀ ਸਾਥੀਆਂ ਪ੍ਰਤੀ ਬੇਸਬਰੀ ਅਤੇ ਸਿਹਰਾ ਨਾ ਮਿਲਣ 'ਤੇ ਹਉਮੈ",
      careers: ["ਸੰਸਥਾਪਕ ਅਤੇ ਪ੍ਰਬੰਧ ਨਿਰਦੇਸ਼ਕ", "ਪ੍ਰਸ਼ਾਸਨਿਕ ਲੀਡਰਸ਼ਿਪ", "ਮੈਡੀਕਲ ਮੁਖੀ"],
      loveNeed: "ਸਿੱਧਾ ਸਤਿਕਾਰ, ਵਫ਼ਾਦਾਰ ਪਿਆਰ ਅਤੇ ਸਪਸ਼ਟ ਸੀਮਾਵਾਂ",
      remedy: "ਐਤਵਾਰ ਸਵੇਰੇ ਤਾਂਬੇ ਦੇ ਭਾਂਡੇ ਨਾਲ ਸੂਰਜ ਨੂੰ ਜਲ ਚੜ੍ਹਾਓ ਅਤੇ ਟੀਮ ਨਾਲ ਸਿਹਰਾ ਵੰਡੋ।",
    },
    2: {
      innerDrive: "ਭਾਵਨਾਤਮਕ ਸਮਝ, ਕੂਟਨੀਤੀ ਅਤੇ ਸ਼ਾਂਤ ਵਿਚੋਲਗੀ",
      destinyPull: "ਭਰੋਸੇਮੰਦ ਭਾਈਵਾਲੀ, ਸੁਖਾਵਾਂ ਮਾਹੌਲ ਅਤੇ ਸੂਝਵਾਨ ਕਲਾ ਉਸਾਰਨਾ",
      gift: "ਅਣਕਹੀਆਂ ਭਾਵਨਾਵਾਂ ਨੂੰ ਪੜ੍ਹਨ ਅਤੇ ਸ਼ਾਂਤ ਸੰਵਾਦ ਬਣਾਈ ਰੱਖਣ ਦੀ ਤਾਕਤ",
      blindSpot: "ਸ਼ਾਂਤੀ ਬਣਾਈ ਰੱਖਣ ਲਈ ਆਪਣੇ ਅੰਤਹਕਰਨ 'ਤੇ ਸ਼ੱਕ ਕਰਨਾ",
      careers: ["ਮਨੋਵਿਗਿਆਨ ਅਤੇ ਸਲਾਹਕਾਰ", "ਸੰਪਾਦਕੀ ਅਤੇ ਡਿਜ਼ਾਈਨ", "ਲੋਕ ਸੰਪਰਕ"],
      loveNeed: "ਭਾਵਨਾਤਮਕ ਸੱਚਾਈ, ਨਰਮ ਭਰੋਸਾ ਅਤੇ ਸ਼ਾਂਤ ਘਰ",
      remedy: "ਸੌਣ ਦਾ ਸਮਾਂ ਪੱਕਾ ਰੱਖੋ ਅਤੇ ਸੋਮਵਾਰ ਨੂੰ ਸ਼ੀਸ਼ੇ ਜਾਂ ਚਾਂਦੀ ਦੇ ਗਲਾਸ ਵਿੱਚ ਪਾਣੀ ਪੀਓ।",
    },
    3: {
      innerDrive: "ਆਸ਼ਾਵਾਦ, ਸਿੱਖਿਆ, ਨੈਤਿਕ ਸਪਸ਼ਟਤਾ ਅਤੇ ਰਚਨਾਤਮਕ ਵਿਸਥਾਰ",
      destinyPull: "ਮਾਰਗਦਰਸ਼ਨ, ਸੰਸਥਾਗਤ ਵਾਧਾ, ਪ੍ਰਕਾਸ਼ਨ ਅਤੇ ਸਲਾਹਕਾਰ ਭੂਮਿਕਾ",
      gift: "ਔਖੇ ਸੱਚ ਨੂੰ ਆਸਾਨ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸਮਝਾ ਕੇ ਸਭ ਦਾ ਹੌਸਲਾ ਵਧਾਉਣਾ",
      blindSpot: "ਇੱਕੋ ਸਮੇਂ ਬਹੁਤ ਸਾਰੇ ਕੰਮਾਂ ਵਿੱਚ ਧਿਆਨ ਖਿੰਡਾਉਣਾ",
      careers: ["ਸਲਾਹਕਾਰ ਅਤੇ ਵਿੱਤੀ ਨੀਤੀ", "ਉੱਚ ਸਿੱਖਿਆ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ", "ਕਾਨੂੰਨੀ ਸਲਾਹ"],
      loveNeed: "ਬੌਧਿਕ ਜਗਿਆਸਾ, ਹਾਸਾ-ਮਜ਼ਾਕ ਅਤੇ ਨੈਤਿਕ ਸਤਿਕਾਰ",
      remedy: "ਹਰ ਵੀਰਵਾਰ ਗੁਰੂਆਂ ਅਤੇ ਵੱਡਿਆਂ ਦਾ ਸਤਿਕਾਰ ਕਰੋ ਅਤੇ ਇੱਕ ਮੁੱਖ ਕੰਮ ਪੂਰਾ ਕਰਕੇ ਅਗਲਾ ਫੜੋ।",
    },
    4: {
      innerDrive: "ਵਿਵਸਥਿਤ ਵਿਸ਼ਲੇਸ਼ਣ, ਵਿਹਾਰਕ ਸੋਚ ਅਤੇ ਅਨੋਖਾ ਹੱਲ ਕੱਢਣਾ",
      destinyPull: "ਮਜ਼ਬੂਤ ਢਾਂਚਾ, ਤਕਨੀਕੀ ਮੁਹਾਰਤ ਅਤੇ ਠੋਸ ਸੁਧਾਰ ਕਰਨਾ",
      gift: "ਨੁਕਸਾਨ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਢਾਂਚੇ ਦੀਆਂ ਕਮੀਆਂ ਫੜ ਲੈਣ ਦੀ ਸੂਝ",
      blindSpot: "ਬਹਿਸ ਵਿੱਚ ਜ਼ਿਆਦਾ ਸਖ਼ਤੀ ਅਤੇ ਬਦਲਾਅ ਪ੍ਰਤੀ ਬੇਭਰੋਸਗੀ",
      careers: ["ਸਿਸਟਮ ਆਰਕੀਟੈਕਚਰ ਅਤੇ ਇੰਜੀਨੀਅਰਿੰਗ", "ਖੋਜ ਅਤੇ ਵਿਸ਼ਲੇਸ਼ਣ", "ਉਦਯੋਗਿਕ ਪ੍ਰਬੰਧਨ"],
      loveNeed: "ਪੱਕਾ ਭਰੋਸਾ, ਸੱਚੀ ਗੱਲ ਅਤੇ ਮਾਨਸਿਕ ਆਰਾਮ",
      remedy: "ਕੰਮ ਵਾਲੀ ਥਾਂ ਸਾਫ਼ ਰੱਖੋ ਅਤੇ ਬੁੱਧਵਾਰ ਨੂੰ ਯੋਜਨਾ ਬਣਾਉਣ ਦੀ ਆਦਤ ਪਾਓ।",
    },
    5: {
      innerDrive: "ਜਗਿਆਸਾ, ਤੇਜ਼ ਵਪਾਰਕ ਸਮਝ, ਲਚਕਤਾ ਅਤੇ ਆਜ਼ਾਦੀ",
      destinyPull: "ਬਾਜ਼ਾਰ, ਮੀਡੀਆ, ਤਕਨਾਲੋਜੀ ਅਤੇ ਲੋਕਾਂ ਨੂੰ ਤੇਜ਼ੀ ਨਾਲ ਜੋੜਨਾ",
      gift: "ਨਵੇਂ ਵਿਚਾਰ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਾਉਣਾ ਅਤੇ ਦਬਾਅ ਵਿੱਚ ਖੁਦ ਨੂੰ ਢਾਲਣਾ",
      blindSpot: "ਵੱਡੇ ਫਾਇਦੇ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਬੇਚੈਨੀ ਵਿੱਚ ਕੰਮ ਛੱਡ ਦੇਣਾ",
      careers: ["ਪ੍ਰੋਡਕਟ ਰਣਨੀਤੀ ਅਤੇ ਵਿਕਾਸ", "ਨਿਵੇਸ਼ ਅਤੇ ਵਪਾਰ", "ਸੰਚਾਰ ਅਤੇ ਮੀਡੀਆ"],
      loveNeed: "ਖੁੱਲ੍ਹੀ ਗੱਲਬਾਤ, ਨਵਾਂਪਨ ਅਤੇ ਸ਼ੱਕ ਤੋਂ ਬਿਨਾਂ ਆਜ਼ਾਦੀ",
      remedy: "ਹਰ ਬੁੱਧਵਾਰ ਹਫ਼ਤੇ ਦੇ 3 ਮੁੱਖ ਟੀਚੇ ਲਿਖੋ ਅਤੇ ਕੁਦਰਤ ਵਿੱਚ ਸਮਾਂ ਬਿਤਾਓ।",
    },
    6: {
      innerDrive: "ਸੁੰਦਰਤਾ ਦੀ ਪਰਖ, ਰਿਸ਼ਤਿਆਂ ਦੀ ਸੰਭਾਲ, ਨਿੱਘ ਅਤੇ ਮਿਆਰ",
      destinyPull: "ਪਰਿਵਾਰ, ਰਚਨਾਤਮਕ ਵਪਾਰ, ਮਹਿਮਾਨਨਿਵਾਜ਼ੀ ਅਤੇ ਸਮਾਜਿਕ ਸਦਭਾਵਨਾ",
      gift: "ਆਮ ਥਾਵਾਂ ਨੂੰ ਵੀ ਨਿੱਘਾ ਅਤੇ ਭਰੋਸੇਮੰਦ ਬਣਾਉਣ ਦੀ ਕਲਾ",
      blindSpot: "ਸਭ ਨੂੰ ਖੁਸ਼ ਰੱਖਣ ਦੇ ਚੱਕਰ ਵਿੱਚ ਖੁਦ 'ਤੇ ਵਾਧੂ ਬੋਝ ਪਾਉਣਾ",
      careers: ["ਡਿਜ਼ਾਈਨ ਅਤੇ ਆਰਕੀਟੈਕਚਰ", "ਹੋਸਪਿਟੈਲਿਟੀ ਅਤੇ ਬ੍ਰਾਂਡਿੰਗ", "ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ"],
      loveNeed: "ਲਗਾਤਾਰ ਪਿਆਰ, ਸੋਹਣਾ ਘਰ ਅਤੇ ਆਪਸੀ ਕਦਰ",
      remedy: "ਸ਼ੁੱਕਰਵਾਰ ਦੀ ਸ਼ਾਮ ਸ਼ੁਕਰਗੁਜ਼ਾਰੀ ਅਤੇ ਕਲਾ ਲਈ ਰੱਖੋ ਅਤੇ ਖਰਚ ਤੇ ਬੱਚਤ ਵਿੱਚ ਸੰਤੁਲਨ ਰੱਖੋ।",
    },
    7: {
      innerDrive: "ਡੂੰਘੀ ਖੋਜ, ਇਕਾਂਤ, ਅੰਤਰ-ਦ੍ਰਿਸ਼ਟੀ ਅਤੇ ਸ਼ੋਰ ਤੋਂ ਦੂਰੀ",
      destinyPull: "ਮੌਲਿਕ ਖੋਜ, ਅਧਿਆਤਮਿਕ ਸਮਝ ਅਤੇ ਡੂੰਘੀ ਮੁਹਾਰਤ",
      gift: "ਦਿਖਾਵੇ ਦੇ ਪਿੱਛੇ ਛੁਪੇ ਅਸਲ ਸੱਚ ਨੂੰ ਪਛਾਣ ਲੈਣਾ",
      blindSpot: "ਆਪਣੀਆਂ ਲੋੜਾਂ ਦੱਸਣ ਦੀ ਬਜਾਏ ਇਕੱਲੇਪਣ ਵਿੱਚ ਚਲੇ ਜਾਣਾ",
      careers: ["ਡੂੰਘੀ ਖੋਜ ਅਤੇ ਡਾਟਾ ਸਾਇੰਸ", "ਸਾਈਬਰ ਸੁਰੱਖਿਆ", "ਦਰਸ਼ਨ ਅਤੇ ਇਲਾਜ"],
      loveNeed: "ਨਿੱਜੀ ਆਰਾਮ ਦਾ ਸਤਿਕਾਰ ਅਤੇ ਡੂੰਘਾ ਮਾਨਸਿਕ ਜੁੜਾਅ",
      remedy: "ਹਰ ਹਫ਼ਤੇ ਵਿਚਾਰ ਲਿਖੋ ਅਤੇ ਬੇਜ਼ੁਬਾਨ ਜੀਵਾਂ ਦੀ ਸੇਵਾ ਕਰੋ।",
    },
    8: {
      innerDrive: "ਸਹਿਣਸ਼ੀਲਤਾ, ਜਵਾਬਦੇਹੀ, ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਲੰਬੀ ਨਜ਼ਰ",
      destinyPull: "ਵੱਡੇ ਪ੍ਰਬੰਧ, ਕਾਨੂੰਨ, ਵਿੱਤ ਅਤੇ 32 ਸਾਲ ਤੋਂ ਬਾਅਦ ਸਥਾਈ ਸਫਲਤਾ",
      gift: "ਔਖੇ ਸਮੇਂ ਵਿੱਚ ਵੀ ਸ਼ਾਂਤ ਅਤੇ ਸਥਿਰ ਰਹਿਣ ਦੀ ਤਾਕਤ",
      blindSpot: "ਭਾਵਨਾਤਮਕ ਦੂਰੀ ਅਤੇ ਹਰ ਸਫਲਤਾ ਲਈ ਸਿਰਫ਼ ਔਖੇ ਸੰਘਰਸ਼ ਨੂੰ ਹੀ ਜ਼ਰੂਰੀ ਮੰਨਣਾ",
      careers: ["ਕਾਰਪੋਰੇਟ ਵਿੱਤ ਅਤੇ ਕਾਨੂੰਨ", "ਰੀਅਲ ਅਸਟੇਟ ਅਤੇ ਬੁਨਿਆਦੀ ਢਾਂਚਾ", "ਪ੍ਰਸ਼ਾਸਨ"],
      loveNeed: "ਜ਼ਿੰਮੇਵਾਰ ਵਫ਼ਾਦਾਰੀ ਅਤੇ ਸਹਿਜ ਸਾਥ",
      remedy: "ਸ਼ਨੀਵਾਰ ਨੂੰ ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਕਾਮਿਆਂ ਦਾ ਸਤਿਕਾਰ ਕਰੋ ਅਤੇ ਘਰ ਵਿੱਚ ਨਿੱਘ ਦਿਖਾਓ।",
    },
    9: {
      innerDrive: "ਰੱਖਿਅਕ ਹੌਸਲਾ, ਸਰੀਰਕ ਤਾਕਤ, ਆਦਰਸ਼ਵਾਦ ਅਤੇ ਫੈਸਲਾਕੁੰਨ ਕਦਮ",
      destinyPull: "ਮਨੁੱਖੀ ਸੇਵਾ, ਦਲੇਰ ਬਦਲਾਅ ਅਤੇ ਮਜ਼ਬੂਤ ਅਗਵਾਈ",
      gift: "ਮੁਸੀਬਤ ਵਿੱਚ ਸ਼ਾਂਤੀ ਨਾਲ ਅੱਗੇ ਆ ਕੇ ਕੰਮ ਪੂਰਾ ਕਰਨਾ",
      blindSpot: "ਦੇਰੀ ਹੋਣ 'ਤੇ ਜਲਦੀ ਗੁੱਸੇ ਹੋ ਜਾਣਾ",
      careers: ["ਐਮਰਜੈਂਸੀ ਮੈਡੀਸਨ ਅਤੇ ਸਰਜਰੀ", "ਰੱਖਿਆ ਅਤੇ ਲੋਕ ਨੀਤੀ", "ਨਿਰਮਾਣ ਅਤੇ ਖੇਡਾਂ"],
      loveNeed: "ਮਜ਼ਬੂਤ ਵਫ਼ਾਦਾਰੀ, ਜੋਸ਼ ਅਤੇ ਬਹਿਸ ਤੋਂ ਬਾਅਦ ਹਉਮੈ ਰਹਿਤ ਸੁਲ੍ਹਾ",
      remedy: "ਮੰਗਲਵਾਰ ਸਵੇਰੇ ਕਸਰਤ ਨਾਲ ਊਰਜਾ ਸੰਤੁਲਿਤ ਰੱਖੋ ਅਤੇ ਗੁੱਸੇ ਵਿੱਚ ਤੁਰੰਤ ਜਵਾਬ ਨਾ ਦਿਓ।",
    },
  },
  or: {
    1: {
      innerDrive: "ସ୍ୱାଧୀନତା, ଦୃଢ଼ ପଦକ୍ଷେପ ଏବଂ ସ୍ପଷ୍ଟ ବ୍ୟକ୍ତିଗତ ଦାୟିତ୍ୱ",
      destinyPull: "ସ୍ୱତନ୍ତ୍ର ନେତୃତ୍ୱ ନେବା ଏବଂ ନୂଆ କ୍ଷେତ୍ରରେ ଆଗରେ ରହିବା",
      gift: "ସ୍ପଷ୍ଟ ସାହସ ଏବଂ ନିଜ ରାସ୍ତା ନିଜେ ତିଆରି କରିବାର ଜିଦ୍",
      blindSpot: "ଧୀର ସାଥୀଙ୍କ ପ୍ରତି ଅଧୈର୍ଯ୍ୟ ଏବଂ ଶ୍ରେୟ ନ ମିଳିଲେ ଅହଂକାର",
      careers: ["ପ୍ରତିଷ୍ଠାତା ଓ ପରିଚାଳନା ନିର୍ଦ୍ଦେଶକ", "ପ୍ରଶାସନିକ ନେତୃତ୍ୱ", "ଚିକିତ୍ସା ପ୍ରମୁଖ"],
      loveNeed: "ସିଧା ସମ୍ମାନ, ବିଶ୍ୱସ୍ତ ସ୍ନେହ ଏବଂ ସ୍ପଷ୍ଟ ସୀମା",
      remedy: "ରବିବାର ସକାଳେ ତମ୍ବା ପାତ୍ରରେ ସୂର୍ଯ୍ୟଙ୍କୁ ଜଳ ଅର୍ପଣ କରନ୍ତୁ ଏବଂ ଦଳ ସହ ଶ୍ରେୟ ବାଣ୍ଟନ୍ତୁ।",
    },
    2: {
      innerDrive: "ଭାବପ୍ରବଣ ବୁଝାମଣା, କୂଟନୀତି ଏବଂ ଶାନ୍ତ ମଧ୍ୟସ୍ଥତା",
      destinyPull: "ବିଶ୍ୱାସଭିତ୍ତିକ ସହଭାଗିତା ଏବଂ ଶାନ୍ତିପୂର୍ଣ୍ଣ ପରିବେଶ ଗଢ଼ିବା",
      gift: "ଅକୁହା ଭାବନା ବୁଝି ଶାନ୍ତ ଆଲୋଚନା ବଜାୟ ରଖିବାର ଶକ୍ତି",
      blindSpot: "ଶାନ୍ତି ପାଇଁ ନିଜ ଅନ୍ତର୍ଜ୍ଞାନ ଉପରେ ସନ୍ଦେହ କରିବା",
      careers: ["ମନୋବିଜ୍ଞାନ ଓ ପରାମର୍ଶ", "ସମ୍ପାଦନା ଓ ଡିଜାଇନ୍", "ଜନସମ୍ପର୍କ"],
      loveNeed: "ଭାବପ୍ରବଣ ସ୍ପଷ୍ଟତା, କୋମଳ ଆଶ୍ୱାସନା ଏବଂ ଶାନ୍ତ ଘର",
      remedy: "ଶୋଇବା ସମୟ ନିୟମିତ ରଖନ୍ତୁ ଏବଂ ସୋମବାର କାଚ ବା ରୂପା ଗ୍ଲାସରେ ପାଣି ପିଅନ୍ତୁ।",
    },
    3: {
      innerDrive: "ଆଶାବାଦ, ଶିକ୍ଷାଦାନ, ନୈତିକ ସ୍ପଷ୍ଟତା ଏବଂ ସୃଜନଶୀଳ ବିସ୍ତାର",
      destinyPull: "ମାର୍ଗଦର୍ଶନ, ଅନୁଷ୍ଠାନିକ ବିକାଶ, ପ୍ରକାଶନ ଏବଂ ପରାମର୍ଶ ନେତୃତ୍ୱ",
      gift: "ଜଟିଳ ସତ୍ୟକୁ ସହଜରେ ବୁଝାଇ ସମସ୍ତଙ୍କ ଉତ୍ସାହ ବଢ଼ାଇବା",
      blindSpot: "ଏକାସାଙ୍ଗରେ ଅନେକ କାମରେ ଧ୍ୟାନ ବିଚ୍ଛିନ୍ନ ହେବା",
      careers: ["ପରାମର୍ଶ ଓ ଅର୍ଥ ଯୋଜନା", "ଉଚ୍ଚଶିକ୍ଷା ଓ ପ୍ରକାଶନ", "ଆଇନ ପରାମର୍ଶ"],
      loveNeed: "ବୌଦ୍ଧିକ ଜିଜ୍ଞାସା, ହାସ୍ୟରସ ଏବଂ ନୈତିକ ସମ୍ମାନ",
      remedy: "ପ୍ରତି ଗୁରୁବାର ଗୁରୁଜନଙ୍କୁ ସମ୍ମାନ ଦିଅନ୍ତୁ ଏବଂ ଗୋଟିଏ ମୁଖ୍ୟ କାମ ସାରି ନୂଆ ଆରମ୍ଭ କରନ୍ତୁ।",
    },
    4: {
      innerDrive: "ବ୍ୟବସ୍ଥିତ ବିଶ୍ଳେଷଣ, ବାସ୍ତବବାଦ ଏବଂ ଅନନ୍ୟ ସମାଧାନ ଦକ୍ଷତା",
      destinyPull: "ମଜବୁତ ଭିତ୍ତିଭୂମି, ବୈଷୟିକ ଦକ୍ଷତା ଏବଂ ସଂସ୍କାର ଗଠନ",
      gift: "କ୍ଷତି ପୂର୍ବରୁ ଗଠନଗତ ତ୍ରୁଟି ଚିହ୍ନଟ କରିବାର କ୍ଷମତା",
      blindSpot: "ତର୍କରେ ଅତ୍ୟଧିକ କଠୋରତା ଏବଂ ପରିବର୍ତ୍ତନ ପ୍ରତି ସନ୍ଦେହ",
      careers: ["ସିଷ୍ଟମ୍ସ ଆର୍କିଟେକ୍ଚର ଓ ଇଞ୍ଜିନିୟରିଂ", "ଗବେଷଣା", "ଶିଳ୍ପ ପରିଚାଳନା"],
      loveNeed: "ସ୍ଥିର ବିଶ୍ୱାସ, ସଚ୍ଚୋଟ କଥା ଏବଂ ମାନସିକ ଶାନ୍ତି",
      remedy: "କାର୍ଯ୍ୟସ୍ଥଳ ସଫା ରଖନ୍ତୁ ଏବଂ ବୁଧବାର ଯୋଜନା କରିବାର ଅଭ୍ୟାସ କରନ୍ତୁ।",
    },
    5: {
      innerDrive: "ଜିଜ୍ଞାସା, ଦ୍ରୁତ ବ୍ୟବସାୟିକ ବୁଦ୍ଧି, ନମନୀୟତା ଏବଂ ସ୍ୱାଧୀନତା",
      destinyPull: "ବଜାର, ମିଡିଆ, ପ୍ରଯୁକ୍ତିବିଦ୍ୟା ଏବଂ ଲୋକଙ୍କୁ ଦ୍ରୁତ ଯୋଡ଼ିବା",
      gift: "ନୂଆ ଚିନ୍ତାଧାରା ଶୀଘ୍ର ପହଞ୍ଚାଇବା ଏବଂ ଚାପରେ ଖାପ ଖୁଆଇବା",
      blindSpot: "ଲାଭ ମିଳିବା ପୂର୍ବରୁ ଅସ୍ଥିରତାରେ କାମ ଛାଡ଼ିଦେବା",
      careers: ["ପ୍ରଡକ୍ଟ ଷ୍ଟ୍ରାଟେଜି ଓ ଗ୍ରୋଥ୍", "ବିନିଯୋଗ ଓ ବାଣିଜ୍ୟ", "ସଂଚାର ଓ ମିଡିଆ"],
      loveNeed: "ଆନନ୍ଦଦାୟକ କଥାବାର୍ତ୍ତା, ନୂତନତ୍ୱ ଏବଂ ସ୍ୱାଧୀନତା",
      remedy: "ପ୍ରତି ବୁଧବାର ସପ୍ତାହର ୩ଟି ମୁଖ୍ୟ ଲକ୍ଷ୍ୟ ଲେଖନ୍ତୁ ଏବଂ ପ୍ରକୃତି ସହ ସମୟ ବିତାନ୍ତୁ।",
    },
    6: {
      innerDrive: "ସୌନ୍ଦର୍ଯ୍ୟବୋଧ, ସମ୍ପର୍କର ଯତ୍ନ, ଉଷ୍ମତା ଏବଂ ଗୁଣମାନ",
      destinyPull: "ପରିବାର, ସୃଜନଶୀଳ ବ୍ୟବସାୟ, ଆତିଥ୍ୟ ଏବଂ ସାମାଜିକ ସୌହାର୍ଦ୍ଦ୍ୟ",
      gift: "ସାଧାରଣ ପରିବେଶକୁ ମଧ୍ୟ ଆତ୍ମୀୟ ଓ ବିଶ୍ୱସନୀୟ କରିବାର କଳା",
      blindSpot: "ସମସ୍ତଙ୍କୁ ଖୁସି ରଖିବାକୁ ଯାଇ ନିଜ ଉପରେ ଅତିରିକ୍ତ ଚାପ ନେବା",
      careers: ["ଡିଜାଇନ୍ ଓ ସ୍ଥାପତ୍ୟ", "ଆତିଥ୍ୟ ଓ ବ୍ରାଣ୍ଡିଂ", "ସ୍ୱାସ୍ଥ୍ୟ ଓ ସୁସ୍ଥତା"],
      loveNeed: "ନିରନ୍ତର ସ୍ନେହ, ସୁନ୍ଦର ଘର ଏବଂ ପରସ୍ପର ଆଦର",
      remedy: "ଶୁକ୍ରବାର ସନ୍ଧ୍ୟା କୃତଜ୍ଞତା ପାଇଁ ରଖନ୍ତୁ ଏବଂ ଖର୍ଚ୍ଚ ଓ ସଞ୍ଚୟରେ ସନ୍ତୁଳନ ରଖନ୍ତୁ।",
    },
    7: {
      innerDrive: "ଗଭୀର ଅନୁସନ୍ଧାନ, ଏକାନ୍ତ, ଅନ୍ତର୍ଜ୍ଞାନ ଏବଂ ଶାନ୍ତି",
      destinyPull: "ମୌଳିକ ଗବେଷଣା, ଆଧ୍ୟାତ୍ମିକ ବିବେକ ଏବଂ ଗଭୀର ଦକ୍ଷତା",
      gift: "ବାହ୍ୟ ଦେଖାଣିଆ ପଛରେ ଥିବା ମୂଳ ସତ୍ୟ ଚିହ୍ନିବା",
      blindSpot: "ଆବଶ୍ୟକତା ନ କହି ଏକାକୀ ରହିଯିବା",
      careers: ["ଗଭୀର ଗବେଷଣା ଓ ଡାଟା ସାଇନ୍ସ", "ସାଇବର ସୁରକ୍ଷା", "ଦର୍ଶନ ଓ ଚିକିତ୍ସା"],
      loveNeed: "ବ୍ୟକ୍ତିଗତ ଶାନ୍ତ ସମୟର ସମ୍ମାନ ଏବଂ ଗଭୀର ମାନସିକ ସମ୍ପର୍କ",
      remedy: "ସାପ୍ତାହିକ ଅନୁଭୂତି ଲେଖନ୍ତୁ ଏବଂ ପ୍ରାଣୀମାନଙ୍କର ସେବା କରନ୍ତୁ।",
    },
    8: {
      innerDrive: "ଧୈର୍ଯ୍ୟ, ଦାୟିତ୍ୱବୋଧ, ଶୃଙ୍ଖଳା ଏବଂ ଦୀର୍ଘକାଳୀନ ଦୃଷ୍ଟି",
      destinyPull: "ବଡ଼ ପରିଚାଳନା, ଆଇନ, ଅର୍ଥ ଏବଂ ୩୨ ବର୍ଷ ପରେ ସ୍ଥାୟୀ ସଫଳତା",
      gift: "କଠିନ ପରିସ୍ଥିତିରେ ମଧ୍ୟ ଶାନ୍ତ ଓ ସ୍ଥିର ରହିବାର ଶକ୍ତି",
      blindSpot: "ଭାବପ୍ରବଣ ଦୂରତା ଏବଂ କେବଳ କଠିନ ସଂଘର୍ଷକୁ ଠିକ୍ ଭାବିବା",
      careers: ["କର୍ପୋରେଟ୍ ଫାଇନାନ୍ସ ଓ ଆଇନ", "ରିଅଲ୍ ଇଷ୍ଟେଟ୍", "ପ୍ରଶାସନ"],
      loveNeed: "ଦାୟିତ୍ୱପୂର୍ଣ୍ଣ ବିଶ୍ୱସ୍ତତା ଏବଂ ଧୈର୍ଯ୍ୟଶୀଳ ସାଥ",
      remedy: "ଶନିବାର ବୟୋଜ୍ୟେଷ୍ଠ ଓ ଶ୍ରମିକଙ୍କୁ ସମ୍ମାନ ଦିଅନ୍ତୁ ଏବଂ ଘରେ ସ୍ନେହ ଦେଖାନ୍ତୁ।",
    },
    9: {
      innerDrive: "ସୁରକ୍ଷାତ୍ମକ ସାହସ, ଶାରୀରିକ ଶକ୍ତି, ଆଦର୍ଶବାଦ ଏବଂ ଦୃଢ଼ ପଦକ୍ଷେପ",
      destinyPull: "ମାନବୀୟ ସେବା, ସାହସିକ ପରିବର୍ତ୍ତନ ଏବଂ ଦୃଢ଼ ନେତୃତ୍ୱ",
      gift: "ସଙ୍କଟ ସମୟରେ ଶାନ୍ତ ଭାବରେ ଆଗେଇ କାମ ସମ୍ପୂର୍ଣ୍ଣ କରିବା",
      blindSpot: "ବିଳମ୍ବ ଦେଖି ଶୀଘ୍ର କ୍ରୋଧିତ ହେବା",
      careers: ["ଜରୁରୀ ଚିକିତ୍ସା ଓ ସର୍ଜରୀ", "ପ୍ରତିରକ୍ଷା ଓ ଜନନୀତି", "ନିର୍ମାଣ ଓ କ୍ରୀଡ଼ା"],
      loveNeed: "ଦୃଢ଼ ବିଶ୍ୱସ୍ତତା, ଉତ୍ସାହ ଏବଂ ଝଗଡ଼ା ପରେ ଅହଂହୀନ ମିଳାମିଶା",
      remedy: "ମଙ୍ଗଳବାର ସକାଳେ ବ୍ୟାୟାମ ଦ୍ୱାରା ଶକ୍ତି ସନ୍ତୁଳିତ କରନ୍ତୁ ଏବଂ ରାଗରେ ତୁରନ୍ତ ଉତ୍ତର ଦିଅନ୍ତୁ ନାହିଁ।",
    },
  },
  as: {
    1: {
      innerDrive: "স্বায়ত্তশাসন, দৃঢ় পদক্ষেপ আৰু স্পষ্ট ব্যক্তিগত দায়িত্ব",
      destinyPull: "স্বাধীন নেতৃত্ব লোৱা আৰু নতুন ক্ষেত্ৰত বাট দেখুওৱা",
      gift: "স্পষ্ট সাহস আৰু নিজৰ পথ নিজে গঢ়াৰ দৃঢ়তা",
      blindSpot: "ধীৰ সহকৰ্মীৰ প্ৰতি অধৈৰ্য আৰু স্বীকৃতি নাপালে অহংকাৰ",
      careers: ["প্ৰতিষ্ঠাপক আৰু পৰিচালন সঞ্চালক", "প্ৰশাসনিক নেতৃত্ব", "চিকিৎসা মুৰব্বী"],
      loveNeed: "পোনপটীয়া সন্মান, বিশ্বাসী মৰম আৰু স্পষ্ট সীমা",
      remedy: "দেওবাৰে পুৱা তামৰ পাত্ৰৰে সূৰ্যক জল অৰ্পণ কৰক আৰু দলৰ সৈতে কৃতিত্ব ভগাই লওক।",
    },
    2: {
      innerDrive: "আৱেগিক সংবেদনশীলতা, কূটনীতি আৰু শান্ত মধ্যস্থতা",
      destinyPull: "বিশ্বাসভিত্তিক অংশীদাৰিত্ব আৰু শান্তিপূৰ্ণ পৰিৱেশ গঢ়া",
      gift: "নোকোৱা অনুভৱ বুজি শান্ত আলোচনা চলাই নিয়াৰ শক্তি",
      blindSpot: "শান্তি বজাই ৰাখিবলৈ নিজৰ অন্তৰ্দৃষ্টিক সন্দেহ কৰা",
      careers: ["মনোবিজ্ঞান আৰু পৰামৰ্শ", "সম্পাদনা আৰু ডিজাইন", "জনসম্পৰ্ক"],
      loveNeed: "আৱেগিক সততা, কোমল আশ্বাস আৰু শান্ত ঘৰ",
      remedy: "নিয়মীয়া টোপনিৰ সময় ৰাখক আৰু সোমবাৰে কাঁচ বা ৰূপৰ গিলাচত পানী খাওক।",
    },
    3: {
      innerDrive: "আশাবাদ, শিক্ষাদান, নৈতিক স্পষ্টতা আৰু সৃষ্টিশীল প্ৰসাৰ",
      destinyPull: "পথপ্ৰদৰ্শন, প্ৰতিষ্ঠানিক বিকাশ, প্ৰকাশন আৰু উপদেষ্টা নেতৃত্ব",
      gift: "জটিল কথা সহজকৈ বুজাই সকলোৰে উৎসাহ বঢ়োৱা",
      blindSpot: "একেলগে বহুতো কামত মনোযোগ সিঁচৰতি কৰা",
      careers: ["পৰামৰ্শ আৰু ধন পৰিকল্পনা", "উচ্চ শিক্ষা আৰু প্ৰকাশন", "আইন পৰামৰ্শ"],
      loveNeed: "বৌদ্ধিক কৌতূহল, হাস্যৰস আৰু নৈতিক সন্মান",
      remedy: "প্ৰতি বৃহস্পতিবাৰে গুৰুসকলক সন্মান জনাওক আৰু এটা মূল কাম শেষ কৰি নতুনটো আৰম্ভ কৰক।",
    },
    4: {
      innerDrive: "পদ্ধতিগত বিশ্লেষণ, বাস্তৱবাদ আৰু ব্যতিক্ৰমী সমাধান দক্ষতা",
      destinyPull: "দৃঢ় আন্তঃগাঁথনি, কাৰিকৰী দক্ষতা আৰু স্থায়ী সংস্কাৰ",
      gift: "ক্ষতি হোৱাৰ আগতেই গাঁথনিগত ত্ৰুটি ধৰিব পৰা ক্ষমতা",
      blindSpot: "তৰ্কত অত্যধিক কঠোৰতা আৰু পৰিৱৰ্তনত অবিশ্বাস",
      careers: ["চিষ্টেমছ আৰ্কিটেকচাৰ আৰু অভিযান্ত্ৰিকী", "গৱেষণা", "উদ্যোগ পৰিচালনা"],
      loveNeed: "দৃঢ় বিশ্বাসযোগ্যতা, সৎ কথা আৰু মানসিক বিশ্ৰাম",
      remedy: "কামৰ ঠাই পৰিষ্কাৰ ৰাখক আৰু বুধবাৰে পৰিকল্পনা কৰাৰ অভ্যাস গঢ়ক।",
    },
    5: {
      innerDrive: "কৌতূহল, দ্ৰুত ব্যৱসায়িক বুদ্ধি, নমনীয়তা আৰু স্বাধীনতা",
      destinyPull: "বজাৰ, মাধ্যম, প্ৰযুক্তি আৰু মানুহক দ্ৰুতভাৱে সংযোগ কৰা",
      gift: "নতুন চিন্তা দ্ৰুতভাৱে বিয়পাই চাপত খাপ খোৱাৰ দক্ষতা",
      blindSpot: "ফল পোৱাৰ আগতেই অস্থিৰতাত কাম এৰি দিয়া",
      careers: ["প্ৰডাক্ট ৰণনীতি আৰু বিকাশ", "বিনিয়োগ আৰু ব্যৱসায়", "যোগাযোগ আৰু মাধ্যম"],
      loveNeed: "প্ৰাণৱন্ত আলোচনা, নতুনত্ব আৰু স্বাধীনতা",
      remedy: "প্ৰতি বুধবাৰে সপ্তাহৰ ৩টা মূল লক্ষ্য লিখি প্ৰকৃতিৰ মাজত সময় কটাওক।",
    },
    6: {
      innerDrive: "সৌন্দৰ্যবোধ, সম্পৰ্কৰ যত্ন, মৰম আৰু গুণমান",
      destinyPull: "পৰিয়াল, সৃষ্টিশীল ব্যৱসায়, আতিথ্য আৰু সামাজিক সমন্বয়",
      gift: "সাধাৰণ ঠাইকো আপোন আৰু বিশ্বাসযোগ্য কৰি তোলাৰ কলা",
      blindSpot: "সকলোকে সুখী ৰাখিবলৈ নিজৰ ওপৰত অতিৰিক্ত বোজা লোৱা",
      careers: ["ডিজাইন আৰু স্থাপত্য", "আতিথ্য আৰু ব্ৰেণ্ডিং", "স্বাস্থ্য আৰু কল্যাণ"],
      loveNeed: "ধাৰাবাহিক মৰম, সুন্দৰ ঘৰ আৰু পাৰস্পৰিক শলাগ",
      remedy: "শুক্ৰবাৰৰ সন্ধিয়া কৃতজ্ঞতাৰ বাবে ৰাখক আৰু খৰচ-সঞ্চয়ত ভাৰসাম্য বজাই ৰাখক।",
    },
    7: {
      innerDrive: "গভীৰ অনুসন্ধান, একান্ত, অন্তৰ্দৃষ্টি আৰু শান্তি",
      destinyPull: "মৌলিক গৱেষণা, আধ্যাত্মিক বিবেক আৰু গভীৰ দক্ষতা",
      gift: "বাহ্যিক আড়ম্বৰৰ আঁৰৰ মূল সত্য চিনি পোৱা",
      blindSpot: "প্ৰয়োজন নোকোৱাকৈ একাকীত্বত সোমাই পৰা",
      careers: ["গভীৰ গৱেষণা আৰু ডাটা ছায়েন্স", "চাইবাৰ সুৰক্ষা", "দৰ্শন আৰু চিকিৎসা"],
      loveNeed: "ব্যক্তিগত নিৰিবিলি সময়ৰ সন্মান আৰু গভীৰ মানসিক সংযোগ",
      remedy: "সাপ্তাহিক চিন্তা লিপিবদ্ধ কৰক আৰু জীৱ-জন্তুৰ প্ৰতি দয়া দেখুৱাওক।",
    },
    8: {
      innerDrive: "সহনশীলতা, দায়িত্ববোধ, অনুশাসন আৰু দীৰ্ঘম্যাদী দৃষ্টি",
      destinyPull: "বৃহৎ ব্যৱস্থাপনা, আইন, বিত্ত আৰু ৩২ বছৰৰ পিছত স্থায়ী সফলতা",
      gift: "কঠিন পৰিস্থিতিতো শান্ত আৰু স্থিৰ হৈ থকাৰ শক্তি",
      blindSpot: "আৱেগিক দূৰত্ব আৰু কেৱল কঠিন সংগ্ৰামকেই সঁচা বুলি ভবা",
      careers: ["কৰ্পোৰেট বিত্ত আৰু আইন", "ৰিয়েল ইষ্টেট", "প্ৰশাসন"],
      loveNeed: "দায়িত্বশীল বিশ্বাস আৰু ধৈৰ্যশীল সংগ",
      remedy: "শনিবাৰে জ্যেষ্ঠ আৰু শ্ৰমিকসকলক সন্মান জনাই ঘৰত মৰম প্ৰকাশ কৰক।",
    },
    9: {
      innerDrive: "সুৰক্ষামূলক সাহস, শাৰীৰিক শক্তি, আদৰ্শবাদ আৰু দৃঢ় কাৰ্য",
      destinyPull: "মানৱীয় সেৱা, সাহসী পৰিৱৰ্তন আৰু দৃঢ় নেতৃত্ব",
      gift: "সংকটৰ সময়ত শান্তভাৱে আগবাঢ়ি কাম সম্পূৰ্ণ কৰা",
      blindSpot: "পলম দেখিলে খৰখেদাকৈ খং উঠা",
      careers: ["জৰুৰীকালীন চিকিৎসা আৰু অস্ত্ৰোপচাৰ", "প্ৰতিৰক্ষা আৰু জননীতি", "নিৰ্মাণ আৰু ক্ৰীড়া"],
      loveNeed: "দৃঢ় বিশ্বাস, উৎসাহ আৰু কাজিয়াৰ পিছত অহংকাৰহীন মিলন",
      remedy: "মঙলবাৰে পুৱা ব্যায়ামৰ জৰিয়তে শক্তি নিয়ন্ত্ৰণ কৰক আৰু খঙত ততালিকে উত্তৰ নিদিব।",
    },
  },
};

export interface CompatHubLocalizedContent {
  planetaryParas: string[];
  faqs: { question: string; answer: string }[];
}

export interface BestCombinationsUi {
  sectionTitle: string;
  intro: string;
  note: string;
  faqQ: string;
  faqA: string;
  pairNotes: Record<string, string>;
}

export const BEST_COMBINATION_KEYS: ReadonlyArray<readonly [number, number]> = [
  [1, 3],
  [1, 9],
  [3, 6],
  [5, 6],
  [4, 5],
  [2, 7],
];

const BEST_COMBINATIONS_UI: Record<LocaleCode, BestCombinationsUi> = {
  en: {
    sectionTitle: "Best Mulank and Bhagyank Combinations",
    intro:
      "In traditional Vedic Ank Shastra, there is no single guaranteed 'luckiest' combination—every chart reflects effort and choice. However, pairings between naturally friendly Navagraha lords (scoring 92/100 in this matrix) tend to show smoother inner alignment and less self-doubt.",
    note:
      "Contrasting pairings such as 1×8 (Sun–Saturn) or 4×1 (Rahu–Sun) are not 'bad' combinations—they often build rare resilience and leadership once early impatience matures.",
    faqQ: "What is the best Mulank and Bhagyank combination?",
    faqA:
      "There is no single best pair for everyone, but traditionally harmonious 92/100 combinations include 1×3 (Sun–Jupiter) for leadership and wisdom, 1×9 (Sun–Mars) for decisive action, 3×6 (Jupiter–Venus) for creativity and teaching, 5×6 (Mercury–Venus) for business and communication, 4×5 (Rahu–Mercury) for innovation and tech, and 2×7 (Moon–Ketu) for intuition and research.",
    pairNotes: {
      "1-3": "Strong leadership paired with wisdom, ethics, and mentoring ability.",
      "1-9": "High drive, courage, and clear follow-through under pressure.",
      "3-6": "Warm creativity, teaching skill, and balanced social harmony.",
      "5-6": "Sharp communication, business tact, and refined aesthetic taste.",
      "4-5": "Fast problem-solving, unconventional ideas, and tech adaptability.",
      "2-7": "Deep intuition, reflective research, and quiet inner clarity.",
    },
  },
  hi: {
    sectionTitle: "सर्वश्रेष्ठ मूलांक और भाग्यांक संयोजन (Best Combinations)",
    intro:
      "पारंपरिक वैदिक अंक शास्त्र में कोई एकमात्र 'सबसे भाग्यशाली' जोड़ी नहीं होती—परिणाम कर्म और संतुलन से भी बनते हैं। फिर भी नैसर्गिक मित्र ग्रहों वाली जोड़ियाँ (इस तालिका में 92/100) कम आंतरिक विरोधाभास और सहज तालमेल देती हैं।",
    note:
      "1×8 (सूर्य–शनि) या 4×1 (राहु–सूर्य) जैसी विपरीत जोड़ियाँ 'खराब' नहीं होतीं—धैर्य और अनुशासन के बाद यही लोग असाधारण नेतृत्व और स्थिरता बनाते हैं।",
    faqQ: "सबसे अच्छा मूलांक और भाग्यांक संयोजन कौन सा है?",
    faqA:
      "सबके लिए कोई एक सर्वोत्तम जोड़ी नहीं होती, लेकिन पारंपरिक रूप से 92/100 स्कोर वाली मित्र जोड़ियों में 1×3 (सूर्य–गुरु), 1×9 (सूर्य–मंगल), 3×6 (गुरु–शुक्र), 5×6 (बुध–शुक्र), 4×5 (राहु–बुध) और 2×7 (चंद्र–केतु) को सबसे सहज और प्रभावी माना जाता है।",
    pairNotes: {
      "1-3": "नेतृत्व क्षमता के साथ ज्ञान, नैतिकता और मार्गदर्शन का सुंदर मेल।",
      "1-9": "तेज कर्मशक्ति, साहस और दबाव में भी स्पष्ट निर्णय लेने की ताकत।",
      "3-6": "रचनात्मकता, शिक्षण कौशल और रिश्तों में मधुर संतुलन।",
      "5-6": "प्रभावी संवाद, व्यापारिक समझ और कलात्मक सौंदर्यबोध।",
      "4-5": "तकनीकी दक्षता, नई सोच और तेजी से समाधान निकालने की क्षमता।",
      "2-7": "गहरी अंतर्दृष्टि, शोध प्रवृत्ति और शांत मानसिक स्पष्टता।",
    },
  },
  hinglish: {
    sectionTitle: "Best Mulank and Bhagyank Combinations",
    intro:
      "Traditional Vedic Ank Shastra mein koi ek guaranteed 'luckiest' jodi nahi hoti—mehnat aur choices bhi matter karte hain. Phir bhi friendly Navagraha planets wale pairs (is matrix mein 92/100) smooth inner flow aur strong alignment dete hain.",
    note:
      "1×8 (Sun–Shani) ya 4×1 (Rahu–Sun) jaise contrasting pairs 'bad' nahi hote—early patience ke baad yahi combinations rare stability aur leadership banate hain.",
    faqQ: "Best Mulank aur Bhagyank combination kaun sa hai?",
    faqA:
      "Sabke liye ek single best pair nahi hota, par classically harmonious 92/100 pairs mein 1×3 (Sun–Jupiter), 1×9 (Sun–Mars), 3×6 (Jupiter–Venus), 5×6 (Mercury–Venus), 4×5 (Rahu–Mercury) aur 2×7 (Moon–Ketu) sabse balanced maane jaate hain.",
    pairNotes: {
      "1-3": "Leadership ke saath wisdom, ethics aur mentoring talent.",
      "1-9": "Strong drive, courage aur fast execution pressure mein bhi.",
      "3-6": "Creativity, teaching skill aur balanced social harmony.",
      "5-6": "Smart communication, business sense aur refined taste.",
      "4-5": "Unconventional thinking, quick analysis aur tech adaptability.",
      "2-7": "Deep intuition, research mindset aur calm clarity.",
    },
  },
  bn: {
    sectionTitle: "সেরা মূলাঙ্ক ও ভাগ্যাঙ্ক সমন্বয়",
    intro:
      "প্রথাগত বৈদিক সংখ্যাতত্ত্বে সবার জন্য একটি মাত্র 'সবচেয়ে ভাগ্যবান' জুটি হয় না—কর্ম ও সিদ্ধান্তও বড় ভূমিকা রাখে। তবুও মিত্র গ্রহের জুটিগুলো (এই তালিকায় ৯২/১০০) সাধারণত সহজ মানসিক সমন্বয় ও কম দ্বন্দ্ব দেয়।",
    note:
      "১×৮ (সূর্য–শনি) বা ৪×১ (রাহু–সূর্য)-এর মতো বিপরীত জুটি 'খারাপ' নয়—ধৈর্য ও অনুশীলনের পর এগুলোই অসাধারণ দৃঢ়তা ও নেতৃত্ব গড়ে তোলে।",
    faqQ: "সবচেয়ে ভালো মূলাঙ্ক ও ভাগ্যাঙ্ক সমন্বয় কোনটি?",
    faqA:
      "একটিই সর্বশ্রেষ্ঠ জুটি নেই, তবে প্রথাগত ৯২/১০০ মিত্র জুটিগুলোর মধ্যে ১×৩ (সূর্য–বৃহস্পতি), ১×৯ (সূর্য–মঙ্গল), ৩×৬ (বৃহস্পতি–শুক্র), ৫×৬ (বুধ–শুক্র), ৪×৫ (রাহু–বুধ) এবং ২×৭ (চন্দ্র–কেতু) বিশেষভাবে সামঞ্জস্যপূর্ণ।",
    pairNotes: {
      "1-3": "নেতৃত্বের সঙ্গে জ্ঞান, নীতিবোধ ও সঠিক পথ দেখানোর ক্ষমতা।",
      "1-9": "দৃঢ় সাহস, কর্মশক্তি ও চাপের মধ্যেও স্পষ্ট সিদ্ধান্ত।",
      "3-6": "সৃজনশীলতা, শিক্ষাদান ও সম্পর্কের সুন্দর ভারসাম্য।",
      "5-6": "দক্ষ যোগাযোগ, ব্যবসায়িক বুদ্ধি ও শিল্পবোধ।",
      "4-5": "নতুন চিন্তা, দ্রুত বিশ্লেষণ ও প্রযুক্তিতে স্বাচ্ছন্দ্য।",
      "2-7": "গভীর অন্তর্দৃষ্টি, গবেষণা ও শান্ত আত্মবিশ্লেষণ।",
    },
  },
  te: {
    sectionTitle: "ఉత్తమ మూలాంకం & భాగ్యాంకం కలయికలు",
    intro:
      "సంప్రదాయ వైదిక సంఖ్యాశాస్త్రంలో అందరికీ ఒకే ఒక్క 'అదృష్ట' జత ఉండదు—ప్రయత్నం, నిర్ణయాలు కూడా ముఖ్యం. అయినా మిత్ర గ్రహాల జతలు (ఈ పట్టికలో 92/100) సహజ సమతుల్యతను, స్పష్టమైన దిశను ఇస్తాయి.",
    note:
      "1×8 (సూర్యుడు–శని) లేదా 4×1 (రాహువు–సూర్యుడు) వంటి విభిన్న జతలు చెడ్డవి కావు—ఓర్పు పెరిగేకొద్దీ ఇవే గొప్ప స్థిరత్వాన్ని ఇస్తాయి.",
    faqQ: "ఉత్తమ మూలాంకం మరియు భాగ్యాంకం కలయిక ఏది?",
    faqA:
      "అందరికీ ఒకే ఉత్తమ జత ఉండదు, కానీ సంప్రదాయంగా 92/100 స్కోరు ఉన్న 1×3 (సూర్యుడు–గురు), 1×9 (సూర్యుడు–కుజుడు), 3×6 (గురు–శుక్రుడు), 5×6 (బుధుడు–శుక్రుడు), 4×5 (రాహువు–బుధుడు), 2×7 (చంద్రుడు–కేతువు) అత్యంత అనుకూలంగా పరిగణించబడతాయి.",
    pairNotes: {
      "1-3": "నాయకత్వంతో పాటు జ్ఞానం, మార్గదర్శక నైపుణ్యం.",
      "1-9": "ధైర్యం, చురుకైన ఆచరణ మరియు దృఢ సంకల్పం.",
      "3-6": "సృజనాత్మకత, బోధనా ప్రతిభ, సామాజిక సామరస్యం.",
      "5-6": "మంచి సంభాషణ, వ్యాపార దక్షత, కళాత్మక అభిరుచి.",
      "4-5": "కొత్త ఆలోచనలు, విశ్లేషణ, సాంకేతిక అనుకూలత.",
      "2-7": "లోతైన అంతర్దృష్టి, పరిశోధన, ప్రశాంతమైన స్పష్టత.",
    },
  },
  mr: {
    sectionTitle: "सर्वोत्तम मूलांक आणि भाग्यांक जोड्या",
    intro:
      "पारंपरिक वैदिक अंकशास्त्रात सर्वांसाठी एकच 'सर्वात भाग्यवान' जोडी नसते—प्रयत्न व निर्णयही तितकेच महत्त्वाचे असतात. तरीही मित्र ग्रहांच्या जोड्या (या तक्त्यात ९२/१००) कमी अंतर्गत संघर्ष व नैसर्गिक समतोल देतात.",
    note:
      "१×८ (सूर्य–शनी) किंवा ४×१ (राहू–सूर्य) सारख्या विरुद्ध जोड्या अशुभ नसतात—संयम व शिस्तीनंतर याच जोड्या मोठे यश घडवतात.",
    faqQ: "सर्वोत्तम मूलांक आणि भाग्यांक जोडी कोणती आहे?",
    faqA:
      "सर्वांसाठी एकच सर्वोत्तम जोडी नसली तरी पारंपरिक ९२/१०० गुण असलेल्या १×३ (सूर्य–गुरू), १×९ (सूर्य–मंगळ), ३×६ (गुरू–शुक्र), ५×६ (बुध–शुक्र), ४×५ (राहू–बुध) आणि २×७ (चंद्र–केतू) या जोड्या सर्वात समतोल मानल्या जातात.",
    pairNotes: {
      "1-3": "नेतृत्वाबरोबर ज्ञान, नैतिकता आणि मार्गदर्शनाची जोड.",
      "1-9": "धैर्य, वेगवान कृती आणि दबावातही ठाम निर्णयक्षमता.",
      "3-6": "सृजनशीलता, शिक्षण कौशल्य आणि नातेसंबंधातील समतोल.",
      "5-6": "प्रभावी संवाद, व्यावसायिक चातुर्य आणि कलात्मक दृष्टी.",
      "4-5": "वेगळा विचार, जलद विश्लेषण आणि तांत्रिक कौशल्य.",
      "2-7": "खोल अंतर्दृष्टी, संशोधन वृत्ती आणि शांत स्पष्टता.",
    },
  },
  ta: {
    sectionTitle: "சிறந்த மூல எண் மற்றும் விதி எண் இணைப்புகள்",
    intro:
      "பாரம்பரிய வேத எண் கணிதத்தில் அனைவருக்கும் ஒரே ஒரு 'அதிர்ஷ்ட' ஜோடி இருப்பதில்லை; முயற்சியும் தேர்வுகளும் முக்கியம். இருப்பினும் நட்பு கிரகங்களின் இணைப்புகள் (இந்த அட்டவணையில் 92/100) இயல்பான ஒத்திசைவைத் தருகின்றன.",
    note:
      "1×8 (சூரியன்–சனி) அல்லது 4×1 (ராகு–சூரியன்) போன்ற எதிர் இணைப்புகள் மோசமானவை அல்ல—பொறுமையுடன் இவை வலுவான நிலைத்தன்மையை உருவாக்கும்.",
    faqQ: "சிறந்த மூல எண் மற்றும் விதி எண் இணைப்பு எது?",
    faqA:
      "அனைவருக்கும் ஒரே சிறந்த ஜோடி இல்லை என்றாலும், 92/100 மதிப்பெண் கொண்ட 1×3 (சூரியன்–குரு), 1×9 (சூரியன்–செவ்வாய்), 3×6 (குரு–சுக்கிரன்), 5×6 (புதன்–சுக்கிரன்), 4×5 (ராகு–புதன்), 2×7 (சந்திரன்–கேது) ஆகியவை மிகவும் இணக்கமாகக் கருதப்படுகின்றன.",
    pairNotes: {
      "1-3": "தலைமைத்துவத்துடன் அறிவும் வழிகாட்டும் திறனும்.",
      "1-9": "துணிவு, செயல் வேகம் மற்றும் உறுதியான முடிவு.",
      "3-6": "படைப்பாற்றல், கற்பித்தல் மற்றும் சமூக இணக்கம்.",
      "5-6": "திறமையான தொடர்பு, வணிக நுட்பம், கலை ரசனை.",
      "4-5": "புதிய சிந்தனை, பகுப்பாய்வு மற்றும் தொழில்நுட்பத் திறன்.",
      "2-7": "ஆழ்ந்த உள்ளுணர்வு, ஆராய்ச்சி மற்றும் மன அமைதி.",
    },
  },
  gu: {
    sectionTitle: "શ્રેષ્ઠ મૂળાંક અને ભાગ્યાંક જોડીઓ",
    intro:
      "પરંપરાગત વૈદિક અંકશાસ્ત્રમાં બધા માટે એક જ 'સૌથી ભાગ્યશાળી' જોડી નથી હોતી—મહેનત અને નિર્ણયો પણ મહત્વના છે. છતાં મિત્ર ગ્રહોની જોડીઓ (આ કોષ્ટકમાં 92/100) સહજ સુમેળ અને સ્પષ્ટ દિશા આપે છે.",
    note:
      "1×8 (સૂર્ય–શનિ) કે 4×1 (રાહુ–સૂર્ય) જેવી વિપરીત જોડીઓ ખરાબ નથી—ધીરજ અને શિસ્તથી તે મોટી સ્થિરતા આપે છે.",
    faqQ: "શ્રેષ્ઠ મૂળાંક અને ભાગ્યાંક સંયોજન કયું છે?",
    faqA:
      "બધા માટે એક જ શ્રેષ્ઠ જોડી નથી, પરંતુ પરંપરાગત 92/100 સ્કોર ધરાવતી 1×3 (સૂર્ય–ગુરુ), 1×9 (સૂર્ય–મંગળ), 3×6 (ગુરુ–શુક્ર), 5×6 (બુધ–શુક્ર), 4×5 (રાહુ–બુધ) અને 2×7 (ચંદ્ર–કેતુ) સૌથી સંતુલિત મનાય છે.",
    pairNotes: {
      "1-3": "નેતૃત્વ સાથે જ્ઞાન, નૈતિકતા અને માર્ગદર્શન.",
      "1-9": "હિંમત, ઝડપી અમલ અને દબાણમાં સ્પષ્ટ નિર્ણય.",
      "3-6": "સર્જનાત્મકતા, શિક્ષણ અને સંબંધોમાં સમતુલા.",
      "5-6": "કુશળ સંવાદ, વ્યવસાયિક સૂઝ અને કલાત્મક દ્રષ્ટિ.",
      "4-5": "નવા વિચારો, વિશ્લેષણ અને ટેકનિકલ કુશળતા.",
      "2-7": "ઊંડી અંતર્દ્રષ્ટિ, સંશોધન અને શાંત સ્પષ્ટતા.",
    },
  },
  kn: {
    sectionTitle: "ಅತ್ಯುತ್ತಮ ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಸಂಯೋಜನೆಗಳು",
    intro:
      "ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ಎಲ್ಲರಿಗೂ ಒಂದೇ ಒಂದು 'ಅದೃಷ್ಟದ' ಜೋಡಿ ಇರುವುದಿಲ್ಲ—ಪ್ರಯತ್ನ ಮತ್ತು ಆಯ್ಕೆಗಳೂ ಮುಖ್ಯ. ಆದರೂ ಮಿತ್ರ ಗ್ರಹಗಳ ಜೋಡಿಗಳು (ಈ ಪಟ್ಟಿಯಲ್ಲಿ 92/100) ಸಹಜ ಹೊಂದಾಣಿಕೆಯನ್ನು ನೀಡುತ್ತವೆ.",
    note:
      "1×8 (ಸೂರ್ಯ–ಶನಿ) ಅಥವಾ 4×1 (ರಾಹು–ಸೂರ್ಯ) ಮುಂತಾದ ವಿಭಿನ್ನ ಜೋಡಿಗಳು ಕೆಟ್ಟವಲ್ಲ—ತಾಳ್ಮೆ ಮತ್ತು ಶಿಸ್ತಿನಿಂದ ಅವೇ ಉತ್ತಮ ಸ್ಥಿರತೆ ತರುತ್ತವೆ.",
    faqQ: "ಅತ್ಯುತ್ತಮ ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಸಂಯೋಜನೆ ಯಾವುದು?",
    faqA:
      "ಎಲ್ಲರಿಗೂ ಒಂದೇ ಶ್ರೇಷ್ಠ ಜೋಡಿ ಇಲ್ಲ, ಆದರೆ 92/100 ಅಂಕ ಹೊಂದಿರುವ 1×3 (ಸೂರ್ಯ–ಗುರು), 1×9 (ಸೂರ್ಯ–ಮಂಗಳ), 3×6 (ಗುರು–ಶುಕ್ರ), 5×6 (ಬುಧ–ಶುಕ್ರ), 4×5 (ರಾಹು–ಬುಧ) ಮತ್ತು 2×7 (ಚಂದ್ರ–ಕೇತು) ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಅತ್ಯಂತ ಸಮತೋಲಿತವಾಗಿವೆ.",
    pairNotes: {
      "1-3": "ನಾಯಕತ್ವದ ಜೊತೆಗೆ ಜ್ಞಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ.",
      "1-9": "ಧೈರ್ಯ, ವೇಗವಾದ ಕ್ರಿಯೆ ಮತ್ತು ದೃಢ ನಿರ್ಧಾರ.",
      "3-6": "ಸೃಜನಶೀಲತೆ, ಬೋಧನೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಸಾಮರಸ್ಯ.",
      "5-6": "ಚುರುಕಾದ ಸಂವಾದ, ವ್ಯಾಪಾರ ಬುದ್ಧಿ, ಕಲಾತ್ಮಕ ಅಭಿರುಚಿ.",
      "4-5": "ಹೊಸ ಚಿಂತನೆ, ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ತಾಂತ್ರಿಕ ಹೊಂದಾಣಿಕೆ.",
      "2-7": "ಆಳವಾದ ಅಂತರ್ದೃಷ್ಟಿ, ಸಂಶೋಧನೆ ಮತ್ತು ಶಾಂತ ಸ್ಪಷ್ಟತೆ.",
    },
  },
  ml: {
    sectionTitle: "മികച്ച മൂലാംഗവും ഭാഗ്യാങ്കവും ചേർച്ചകൾ",
    intro:
      "പരമ്പരാഗത വേദ സംഖ്യാശാസ്ത്രത്തിൽ എല്ലാവർക്കും ഒരേയൊരു 'ഭാഗ്യ' ജോഡി ഇല്ല; പരിശ്രമവും തീരുമാനങ്ങളും പ്രധാനമാണ്. എന്നിരുന്നാലും മിത്ര ഗ്രഹങ്ങളുടെ ജോഡികൾ (ഈ പട്ടികയിൽ 92/100) സ്വാഭാവിക പൊരുത്തവും വ്യക്തതയും നൽകുന്നു.",
    note:
      "1×8 (സൂര്യൻ–ശനി) അല്ലെങ്കിൽ 4×1 (രാഹു–സൂര്യൻ) പോലുള്ള വ്യത്യസ്ത ജോഡികൾ മോശമല്ല—ക്ഷമയിലൂടെ അവ വലിയ സ്ഥിരത സൃഷ്ടിക്കും.",
    faqQ: "ഏറ്റവും മികച്ച മൂലാംഗം–ഭാഗ്യാങ്കം സംയോജനം ഏതാണ്?",
    faqA:
      "ഒറ്റയൊരു മികച്ച ജോഡി എല്ലാവർക്കും ബാധകമല്ല, പക്ഷേ 92/100 സ്കോറുള്ള 1×3 (സൂര്യൻ–ഗുരു), 1×9 (സൂര്യൻ–ചൊവ്വ), 3×6 (ഗുരു–ശുക്രൻ), 5×6 (ബുധൻ–ശുക്രൻ), 4×5 (രാഹു–ബുധൻ), 2×7 (ചന്ദ്രൻ–കേതു) എന്നിവ പരമ്പരാഗതമായി ഏറെ യോജിപ്പുള്ളവയാണ്.",
    pairNotes: {
      "1-3": "നേതൃത്വത്തിനൊപ്പം അറിവും മാർഗനിർദേശവും.",
      "1-9": "ധൈര്യം, വേഗത്തിലുള്ള പ്രവൃത്തി, ഉറച്ച തീരുമാനം.",
      "3-6": "സൃഷ്ടിപരത, അധ്യാപന കഴിവ്, സൗഹൃദപരമായ സമതുലിതാവസ്ഥ.",
      "5-6": "മികച്ച ആശയവിനിമയം, ബിസിനസ് ബുദ്ധി, കലാബോധം.",
      "4-5": "പുതിയ ചിന്ത, വിശകലനം, സാങ്കേതിക പരിജ്ഞാനം.",
      "2-7": "ആഴത്തിലുള്ള ഉൾക്കാഴ്ച, ഗവേഷണം, ശാന്തത.",
    },
  },
  pa: {
    sectionTitle: "ਸਭ ਤੋਂ ਵਧੀਆ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਜੋੜੀਆਂ",
    intro:
      "ਰਵਾਇਤੀ ਵੈਦਿਕ ਅੰਕ ਸ਼ਾਸਤਰ ਵਿੱਚ ਹਰ ਕਿਸੇ ਲਈ ਇੱਕੋ 'ਸਭ ਤੋਂ ਕਿਸਮਤ ਵਾਲੀ' ਜੋੜੀ ਨਹੀਂ ਹੁੰਦੀ—ਮਿਹਨਤ ਅਤੇ ਫੈਸਲੇ ਵੀ ਅਹਿਮ ਹਨ। ਫਿਰ ਵੀ ਮਿੱਤਰ ਗ੍ਰਹਿਆਂ ਦੀਆਂ ਜੋੜੀਆਂ (ਇਸ ਸੂਚੀ ਵਿੱਚ 92/100) ਸੁਭਾਵਿਕ ਤਾਲਮੇਲ ਅਤੇ ਸਪਸ਼ਟਤਾ ਦਿੰਦੀਆਂ ਹਨ।",
    note:
      "1×8 (ਸੂਰਜ–ਸ਼ਨੀ) ਜਾਂ 4×1 (ਰਾਹੂ–ਸੂਰਜ) ਵਰਗੀਆਂ ਵੱਖਰੀਆਂ ਜੋੜੀਆਂ ਮਾੜੀਆਂ ਨਹੀਂ ਹੁੰਦੀਆਂ—ਸਬਰ ਅਤੇ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਇਹੀ ਮਜ਼ਬੂਤ ਸਫਲਤਾ ਬਣਾਉਂਦੀਆਂ ਹਨ।",
    faqQ: "ਸਭ ਤੋਂ ਵਧੀਆ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਸੰਯੋਗ ਕਿਹੜਾ ਹੈ?",
    faqA:
      "ਇੱਕੋ ਜੋੜੀ ਸਭ ਲਈ ਸਰਵੋਤਮ ਨਹੀਂ ਹੁੰਦੀ, ਪਰ ਰਵਾਇਤੀ 92/100 ਸਕੋਰ ਵਾਲੀਆਂ 1×3 (ਸੂਰਜ–ਗੁਰੂ), 1×9 (ਸੂਰਜ–ਮੰਗਲ), 3×6 (ਗੁਰੂ–ਸ਼ੁੱਕਰ), 5×6 (ਬੁੱਧ–ਸ਼ੁੱਕਰ), 4×5 (ਰਾਹੂ–ਬੁੱਧ) ਅਤੇ 2×7 (ਚੰਦਰ–ਕੇਤੂ) ਸਭ ਤੋਂ ਅਨੁਕੂਲ ਮੰਨੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।",
    pairNotes: {
      "1-3": "ਅਗਵਾਈ ਦੇ ਨਾਲ ਗਿਆਨ, ਨੈਤਿਕਤਾ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ।",
      "1-9": "ਹੌਸਲਾ, ਤੇਜ਼ ਅਮਲ ਅਤੇ ਦਬਾਅ ਵਿੱਚ ਸਹੀ ਫੈਸਲਾ।",
      "3-6": "ਰਚਨਾਤਮਕਤਾ, ਸਿੱਖਿਆ ਅਤੇ ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਸੰਤੁਲਨ।",
      "5-6": "ਚੰਗੀ ਗੱਲਬਾਤ, ਵਪਾਰਕ ਸੂਝ ਅਤੇ ਕਲਾਤਮਕ ਪਸੰਦ।",
      "4-5": "ਨਵੀਂ ਸੋਚ, ਤੇਜ਼ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਤਕਨੀਕੀ ਮੁਹਾਰਤ।",
      "2-7": "ਡੂੰਘੀ ਸਮਝ, ਖੋਜ ਰੁਚੀ ਅਤੇ ਸ਼ਾਂਤ ਸਪਸ਼ਟਤਾ।",
    },
  },
  or: {
    sectionTitle: "ସର୍ବୋତ୍ତମ ମୂଳାଙ୍କ ଏବଂ ଭାଗ୍ୟାଙ୍କ ସଂଯୋଗ",
    intro:
      "ପାରମ୍ପରିକ ବୈଦିକ ସଂଖ୍ୟାଶାସ୍ତ୍ରରେ ସମସ୍ତଙ୍କ ପାଇଁ ଗୋଟିଏ 'ସବୁଠୁ ଭାଗ୍ୟବାନ' ଯୋଡ଼ି ନଥାଏ—ପ୍ରୟାସ ଓ ନିଷ୍ପତ୍ତି ମଧ୍ୟ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ। ତଥାପି ମିତ୍ର ଗ୍ରହଙ୍କ ଯୋଡ଼ିଗୁଡ଼ିକ (ଏହି ତାଲିକାରେ ୯୨/୧୦୦) ସହଜ ସମନ୍ୱୟ ଓ ସ୍ପଷ୍ଟତା ଦିଏ।",
    note:
      "୧×୮ (ସୂର୍ଯ୍ୟ–ଶନି) ବା ୪×୧ (ରାହୁ–ସୂର୍ଯ୍ୟ) ଭଳି ଭିନ୍ନ ଯୋଡ଼ି ଖରାପ ନୁହେଁ—ଧୈର୍ଯ୍ୟ ଓ ଶୃଙ୍ଖଳା ପରେ ଏଗୁଡ଼ିକ ଦୃଢ଼ ସଫଳତା ଗଢ଼େ।",
    faqQ: "ସବୁଠାରୁ ଭଲ ମୂଳାଙ୍କ ଏବଂ ଭାଗ୍ୟାଙ୍କ ସଂଯୋଗ କେଉଁଟି?",
    faqA:
      "ସମସ୍ତଙ୍କ ପାଇଁ ଗୋଟିଏ ଶ୍ରେଷ୍ଠ ଯୋଡ଼ି ନାହିଁ, କିନ୍ତୁ ୯୨/୧୦୦ ସ୍କୋର ଥିବା ୧×୩ (ସୂର୍ଯ୍ୟ–ବୃହସ୍ପତି), ୧×୯ (ସୂର୍ଯ୍ୟ–ମଙ୍ଗଳ), ୩×୬ (ବୃହସ୍ପତି–ଶୁକ୍ର), ୫×୬ (ବୁଧ–ଶୁକ୍ର), ୪×୫ (ରାହୁ–ବୁଧ) ଏବଂ ୨×୭ (ଚନ୍ଦ୍ର–କେତୁ) ପାରମ୍ପରିକ ଭାବେ ଅତ୍ୟନ୍ତ ଅନୁକୂଳ।",
    pairNotes: {
      "1-3": "ନେତୃତ୍ୱ ସହିତ ଜ୍ଞାନ ଏବଂ ମାର୍ଗଦର୍ଶନ।",
      "1-9": "ସାହସ, ଦ୍ରୁତ କାର୍ଯ୍ୟ ଏବଂ ଦୃଢ଼ ନିଷ୍ପତ୍ତି।",
      "3-6": "ସୃଜନଶୀଳତା, ଶିକ୍ଷାଦାନ ଏବଂ ସାମାଜିକ ସନ୍ତୁଳନ।",
      "5-6": "ଦକ୍ଷ ଯୋଗାଯୋଗ, ବ୍ୟବସାୟ ବୁଦ୍ଧି ଓ କଳାତ୍ମକ ରୁଚି।",
      "4-5": "ନୂତନ ଚିନ୍ତା, ବିଶ୍ଳେଷଣ ଓ ପ୍ରଯୁକ୍ତି ଦକ୍ଷତା।",
      "2-7": "ଗଭୀର ଅନ୍ତର୍ଦୃଷ୍ଟି, ଗବେଷଣା ଓ ଶାନ୍ତ ସ୍ପଷ୍ଟତା।",
    },
  },
  as: {
    sectionTitle: "সৰ্বশ্ৰেষ্ঠ মূলাংক আৰু ভাগ্যাংক সংযোগ",
    intro:
      "পৰম্পৰাগত বৈদিক সংখ্যাতত্ত্বত সকলোৰে বাবে এটা মাত্ৰ 'সবাটোকৈ ভাগ্যৱান' যোৰা নাথাকে—পৰিশ্ৰম আৰু সিদ্ধান্তও গুৰুত্বপূৰ্ণ। তথাপি মিত্ৰ গ্ৰহৰ যোৰাবোৰে (এই তালিকাত ৯২/১০০) সহজ সমন্বয় আৰু স্পষ্টতা দিয়ে।",
    note:
      "১×৮ (সূৰ্য–শনি) বা ৪×১ (ৰাহু–সূৰ্য)-ৰ দৰে বিপৰীত যোৰা বেয়া নহয়—ধৈৰ্য্য আৰু শৃংখলাৰ জৰিয়তে ই স্থায়ী সফলতা গঢ়ে।",
    faqQ: "সবাটোকৈ ভাল মূলাংক আৰু ভাগ্যাংক সংযোগ কোনটো?",
    faqA:
      "সকলোৰে বাবে এটা শ্ৰেষ্ঠ যোৰা নাই, কিন্তু ৯২/১০০ স্ক’ৰ থকা ১×৩ (সূৰ্য–বৃহস্পতি), ১×৯ (সূৰ্য–মংগল), ৩×৬ (বৃহস্পতি–শুক্র), ৫×৬ (বুধ–শুক্র), ৪×৫ (ৰাহু–বুধ) আৰু ২×৭ (চন্দ্ৰ–কেতু) পৰম্পৰাগতভাৱে অত্যন্ত সামঞ্জস্যপূৰ্ণ।",
    pairNotes: {
      "1-3": "নেতৃত্বৰ সৈতে জ্ঞান আৰু পথপ্ৰদৰ্শন।",
      "1-9": "সাহস, দ্ৰুত কৰ্মশক্তি আৰু দৃঢ় সিদ্ধান্ত।",
      "3-6": "সৃজনশীলতা, শিক্ষাদান আৰু সামাজিক ভাৰসাম্য।",
      "5-6": "দক্ষ যোগাযোগ, ব্যৱসায়িক বুদ্ধি আৰু শিল্পবোধ।",
      "4-5": "নতুন চিন্তা, বিশ্লেষণ আৰু প্ৰযুক্তি দক্ষতা।",
      "2-7": "গভীৰ অন্তৰ্দৃষ্টি, গৱেষণা আৰু শান্ত স্পষ্টতা।",
    },
  },
};

export function getBestCombinationsUi(lang: LocaleCode): BestCombinationsUi {
  return BEST_COMBINATIONS_UI[lang] ?? BEST_COMBINATIONS_UI.en;
}

const COMPAT_HUB_CONTENT: Partial<Record<Exclude<LocaleCode, "en">, CompatHubLocalizedContent>> = {
  mr: {
    planetaryParas: [
      "पारंपरिक भारतीय अंकशास्त्र प्रत्येक मूलांक आणि भाग्यांक जोडीचे मूल्यमापन त्यांच्या स्वामी नवग्रहांच्या नैसर्गिक मैत्रीवरून करते. सूर्य (१) व गुरू (३) किंवा शुक्र (६) व बुध (५) यांसारख्या मित्र जोड्या अंतर्गत गोंधळ कमी करतात आणि नैसर्गिक प्रतिभेला सहज प्रगती देतात.",
      "शनी (८) व सूर्य (१) किंवा मंगळ (९) व बुध (५) यांसारख्या परस्परविरोधी जोड्यांना अनेकदा अशुभ मानले जाते, पण प्रत्यक्ष आयुष्यात तारुण्यातील अधीरतेवर मात केल्यावर याच व्यक्ती सर्वाधिक टिकाऊ आणि समतोल यश घडवतात.",
    ],
    faqs: [
      {
        question: "मूलांक आणि भाग्यांक जोडी काय दर्शवते?",
        answer: "तुमचा मूलांक (जन्म दिवसावरून १–९) तुमचा दैनंदिन स्वभाव आणि तात्काळ प्रतिक्रिया दाखवतो, तर भाग्यांक (संपूर्ण जन्म तारखेवरून) तुमचा दीर्घकालीन जीवनमार्ग आणि वयाच्या २८–३२ नंतरचे मुख्य ध्येय दर्शवतो.",
      },
      {
        question: "वैदिक अंकशास्त्रात मूलांक-भाग्यांक सुसंगतता कशी पाहिली जाते?",
        answer: "अंकशास्त्र १ ते ९ या अंकांना नवग्रहांशी (सूर्य, चंद्र, गुरू, राहू, बुध, शुक्र, केतू, शनी, मंगळ) जोडते आणि त्यांच्या नैसर्गिक मैत्रीनुसार गुण व समतोल ठरवले जातात.",
      },
      {
        question: "मूलांक आणि भाग्यांक विरोधी असतील (जसे १ आणि ८ किंवा ४ आणि १) तर काय करावे?",
        answer: "विरोधी ग्रह कधीही अपयश दर्शवत नाहीत. अनेक यशस्वी नेत्यांकडे १ व ८ (सूर्य-शनी) सारख्या जोड्या असतात; सुरुवातीचा संयम आणि समतोल या दोन ऊर्जांना मोठ्या ताकदीत रूपांतरित करतो.",
      },
      {
        question: "जोडीदारासोबतची सुसंगतता तपासण्यासाठी या तक्त्याचा वापर करता येतो का?",
        answer: "होय. तुमच्या मूलांकाची तुलना जोडीदाराच्या मूलांक किंवा भाग्यांकाशी करून भावनिक आणि व्यावहारिक सुसंगतता सहज तपासता येते.",
      },
    ],
  },
  hi: {
    planetaryParas: [
      "पारंपरिक भारतीय अंक शास्त्र हर मूलांक और भाग्यांक जोड़ी का मूल्यांकन उनके स्वामी नवग्रहों की नैसर्गिक मैत्री के आधार पर करता है। सूर्य (1) व गुरु (3) या शुक्र (6) व बुध (5) जैसी मित्र जोड़ियाँ आंतरिक विरोधाभास कम कर सहज प्रगति दिलाती हैं।",
      "शनि (8) व सूर्य (1) या मंगल (9) व बुध (5) जैसी विपरीत जोड़ियों को अक्सर अशुभ समझ लिया जाता है, लेकिन धैर्य और संतुलन साधने के बाद यही लोग सबसे मजबूत और स्थायी सफलता हासिल करते हैं।",
    ],
    faqs: [
      {
        question: "मूलांक और भाग्यांक की जोड़ी क्या बताती है?",
        answer: "आपका मूलांक (जन्म दिवस से 1–9) आपकी सहज प्रवृत्ति और तुरंत प्रतिक्रिया दिखाता है, जबकि भाग्यांक (पूरी जन्मतिथि से) आपका दीर्घकालीन जीवन मार्ग और 28–32 वर्ष के बाद की मुख्य दिशा दर्शाता है।",
      },
      {
        question: "वैदिक अंक ज्योतिष में मूलांक-भाग्यांक संगति कैसे परखी जाती है?",
        answer: "1 से 9 तक हर अंक का संबंध एक नवग्रह (सूर्य, चंद्र, गुरु, राहु, बुध, शुक्र, केतु, शनि, मंगल) से होता है और उनकी नैसर्गिक मैत्री से संगति का आकलन किया जाता है।",
      },
      {
        question: "यदि मूलांक और भाग्यांक आपस में विरोधी हों (जैसे 1 और 8) तो क्या होता है?",
        answer: "विरोधी ग्रह असफलता का संकेत नहीं हैं। कई सफल लोग 1 व 8 (सूर्य-शनि) या 2 व 5 जैसी जोड़ियों से आते हैं—धैर्य और अनुशासन दोनों शक्तियों को संतुलित कर देते हैं।",
      },
      {
        question: "क्या इससे जीवनसाथी की संगति भी देखी जा सकती है?",
        answer: "जी हाँ, अपने मूलांक की तुलना साथी के मूलांक या भाग्यांक से करके भावनात्मक और व्यवहारिक तालमेल देखा जा सकता है।",
      },
    ],
  },
  hinglish: {
    planetaryParas: [
      "Traditional Ank Shastra har Mulank aur Bhagyank pair ko unke ruling Navagraha planets ki dosti (Naisargika Maitri) se dekhta hai. Sun (1) aur Guru (3) ya Shukra (6) aur Budha (5) jaise pairs natural flow banate hain.",
      "Shani (8) aur Sun (1) jaise high-contrast pairs unlucky nahi hote; jab aap shuruati impatience par kaabu paa lete hain toh yahi combination sabse strong aur durable safalta deta hai.",
    ],
    faqs: [
      {
        question: "Mulank aur Bhagyank pair kya batata hai?",
        answer: "Mulank aapka daily nature aur instant instinct batata hai, jabki Bhagyank aapki long-term life direction aur 28–32 saal ke baad ka main path dikhata hai.",
      },
      {
        question: "Vedic compatibility kaise check hoti hai?",
        answer: "1 se 9 tak har ank ek Navagraha planet se juda hai, aur unki planetary friendship ke hisab se score aur balance dekha jata hai.",
      },
      {
        question: "Agar Mulank aur Bhagyank 1 aur 8 jaise contrasting hon toh kya karein?",
        answer: "High-contrast pairs failure nahi dikhate; discipline aur sabr se dono planets ki taqat milkar rare mastery banati hai.",
      },
      {
        question: "Kya partner compatibility bhi is matrix se dekh sakte hain?",
        answer: "Haan, apne Mulank ko partner ke Mulank ya Bhagyank se match karke aap relationship harmony dekh sakte hain.",
      },
    ],
  },
};

export function localizeDays(days: string[], lang: LocaleCode): string[] {
  return days.map((d) => DAY_NAMES[d]?.[lang] ?? d);
}

export function localizeColours(colours: string[], lang: LocaleCode): string[] {
  return colours.map((c) => COLOUR_NAMES[c]?.[lang] ?? c);
}

export function getLocalizedPairTraits(mulank: number, bhagyank: number, lang: LocaleCode) {
  const mBase = getNumberEssenceFromBase(mulank);
  const bBase = getNumberEssenceFromBase(bhagyank);
  const mWord = MULANK_WORD[lang];
  const bWord = BHAGYANK_WORD[lang];
  const mShort = SHORT_PLANET[mulank][lang];
  const bShort = SHORT_PLANET[bhagyank][lang];
  if (lang === "en") {
    return {
      mWord,
      bWord,
      mShort,
      bShort,
      mGift: mBase.gift,
      bGift: bBase.gift,
      mBlindSpot: mBase.blindSpot,
      bBlindSpot: bBase.blindSpot,
    };
  }
  const ess = ESSENCE_I18N[lang] ?? ESSENCE_I18N.hi;
  const m = ess[mulank];
  const b = ess[bhagyank];
  return {
    mWord,
    bWord,
    mShort,
    bShort,
    mGift: m?.gift ?? mBase.gift,
    bGift: b?.gift ?? bBase.gift,
    mBlindSpot: m?.blindSpot ?? mBase.blindSpot,
    bBlindSpot: b?.blindSpot ?? bBase.blindSpot,
  };
}

function getNumberEssenceFromBase(num: number) {
  return getNumberEssence(num);
}

export function getLocalizedCompatHubContent(lang: LocaleCode): CompatHubLocalizedContent | null {
  if (lang === "en") return null;
  const bestUi = getBestCombinationsUi(lang);
  const bestFaq = { question: bestUi.faqQ, answer: bestUi.faqA };
  if (COMPAT_HUB_CONTENT[lang]) {
    const base = COMPAT_HUB_CONTENT[lang]!;
    return {
      planetaryParas: base.planetaryParas,
      faqs: [bestFaq, ...base.faqs],
    };
  }
  // For other Indian regional languages not explicitly listed in COMPAT_HUB_CONTENT,
  // provide clean localized structure from their number essences so no raw English essay leaks.
  const e1 = ESSENCE_I18N[lang][1];
  const e3 = ESSENCE_I18N[lang][3];
  const e8 = ESSENCE_I18N[lang][8];
  const mWord = MULANK_WORD[lang];
  const bWord = BHAGYANK_WORD[lang];
  return {
    planetaryParas: [
      `${mWord} (1–9) + ${bWord} (1–9): ${SHORT_PLANET[1][lang]} (1) × ${SHORT_PLANET[3][lang]} (3) — ${e1.gift}; ${e3.destinyPull}.`,
      `${SHORT_PLANET[8][lang]} (8) × ${SHORT_PLANET[1][lang]} (1) — ${e8.gift}; ${e1.innerDrive}.`,
    ],
    faqs: [
      bestFaq,
      {
        question: `${mWord} × ${bWord} (1–9 × 1–9)`,
        answer: `${mWord}: ${e1.innerDrive}. ${bWord}: ${e1.destinyPull}.`,
      },
      {
        question: `${SHORT_PLANET[1][lang]} (1) × ${SHORT_PLANET[8][lang]} (8)`,
        answer: `${e1.remedy} ${e8.remedy}`,
      },
    ],
  };
}

interface PairEditorialOverride {
  summary: string;
  innerVsOuter: string[];
  careerAlignment: string[];
  loveDynamics: string[];
  moneyAndTiming: string[];
  faqs: { question: string; answer: string }[];
}

const PRIORITY_PAIR_OVERRIDES: Record<string, PairEditorialOverride> = {
  "hi:7-6": {
    summary:
      "मूलांक 7 (केतु) और भाग्यांक 6 (शुक्र) वाला व्यक्ति बाहर से शालीन, कलात्मक और आकर्षक दिखता है, पर भीतर से बेहद चिंतनशील, एकांतप्रिय और आध्यात्मिक होता है। केतु वैराग्य व शोध देता है, जबकि शुक्र प्रेम, सुविधा और परिवार की जिम्मेदारी सिखाता है।",
    innerVsOuter: [
      "मूलांक 7 के कारण आपका मन भीड़, दिखावे और सतही बातचीत से जल्दी थक जाता है। आप हर बात की तह तक जाना चाहते हैं और अक्सर बिना बोले ही सामने वाले की नीयत भांप लेते हैं।",
      "भाग्यांक 6 (शुक्र) आपको जीवन में घर, कला, सौंदर्य और रिश्तों की ओर खींचता है। जब मूलांक 7 और भाग्यांक 6 साथ आते हैं—जो भाग्यांक 7 मूलांक 6 के बिल्कुल उलट है—तो पहले एकांत की चाह आती है और उम्र बढ़ने के साथ समाज व परिवार में सम्मान मिलता है।",
    ],
    careerAlignment: [
      "आप ऐसे कामों में चमकते हैं जहाँ गहराई और सौंदर्यबोध दोनों हों: आर्किटेक्चर, यूआई/यूएक्स डिज़ाइन, रिसर्च, ज्योतिष/टैरो, चिकित्सा, मनोविज्ञान, लग्ज़री क्राफ्ट, कंटेंट या कंसल्टिंग।",
      "कठोर सेल्स या शोरगुल वाले दफ़्तर आपको मानसिक थकान देते हैं। विशेषज्ञ के रूप में काम करना या अपना छोटा क्वालिटी-फोकस्ड स्टूडियो/ब्रांड चलाना सबसे अनुकूल रहता है।",
    ],
    loveDynamics: [
      "प्रेम और विवाह में आप दिल से वफ़ादार होते हैं, पर अपनी भावनाएँ तुरंत ज़ाहिर नहीं करते। शुक्र आपको स्नेही और देखभाल करने वाला साथी बनाता है, जबकि केतु गलतफहमी होने पर चुप हो जाने की आदत देता है।",
      "आपके लिए ऐसा जीवनसाथी सबसे सही रहता है जो भावनात्मक गर्मजोशी भी दे और आपके व्यक्तिगत शांत समय (space) का सम्मान भी करे।",
    ],
    moneyAndTiming: [
      "शुक्र के कारण जीवन में कभी स्थायी तंगी नहीं रहती, पर केतु की उदासीनता से कई बार सही निवेश या शुल्क मांगने में देरी होती है।",
      "28 से 34 वर्ष के बीच करियर और जीवनशैली में बड़ा सकारात्मक मोड़ आता है, जब आपकी विशेषज्ञता को आर्थिक मूल्य मिलने लगता है।",
    ],
    faqs: [
      {
        question: "मूलांक 7 और भाग्यांक 6 वाले लोग कैसे होते हैं?",
        answer: "ये लोग बुद्धिमान, अंतर्मुखी लेकिन व्यवहार में सौम्य होते हैं। ये रिश्तों और सुंदरता को महत्व देते हैं, पर मानसिक शांति के लिए अकेले समय बिताना ज़रूरी समझते हैं।",
      },
      {
        question: "क्या मूलांक 7 भाग्यांक 6 का संयोग विवाह के लिए शुभ है?",
        answer: "हाँ, बशर्ते संवाद खुला रखा जाए। केतु की खामोशी और शुक्र की संवेदनशीलता में संतुलन बैठ जाए तो यह बहुत गहरा, वफ़ादार और रचनात्मक रिश्ता बनता है।",
      },
      {
        question: "मूलांक 7 भाग्यांक 6 के लिए सबसे अच्छा करियर क्या है?",
        answer: "डिज़ाइन, रिसर्च, हेल्थकेयर, काउंसलिंग, मीडिया, वास्तु/आर्किटेक्चर और डिजिटल प्रोडक्ट जैसे रचनात्मक-विश्लेषणात्मक क्षेत्र सबसे अनुकूल होते हैं।",
      },
    ],
  },
  "hi:6-7": {
    summary:
      "मूलांक 6 (शुक्र) और भाग्यांक 7 (केतु) में शुरुआत मधुर, सामाजिक और कलाप्रिय स्वभाव से होती है, जबकि जीवन की लंबी यात्रा व्यक्ति को गहराई, शोध और आत्मबोध की ओर ले जाती है। यह 7-6 से उल्टा क्रम है: पहले संसार व रिश्ते, फिर विवेक और एकांत का संतुलन।",
    innerVsOuter: [
      "मूलांक 6 के कारण पहली मुलाकात में लोग आपको मिलनसार, भरोसेमंद और सुव्यवस्थित मानते हैं। आपको सुंदर माहौल, परिवार का सुख और सम्मान स्वाभाविक रूप से पसंद है।",
      "जीवन में आगे बढ़ने पर भाग्यांक 7 (केतु) आपको सिर्फ़ दिखावे से परे असली अर्थ खोजने को प्रेरित करता है। इसी कारण 30 वर्ष के बाद आपकी प्राथमिकताएँ अधिक परिपक्व और चुनिंदा हो जाती हैं।",
    ],
    careerAlignment: [
      "शुरुआती करियर अक्सर हॉस्पिटैलिटी, फैशन, मार्केटिंग, मीडिया, शिक्षा, स्वास्थ्य या ग्राहक-सेवा में बढ़िया चलता है।",
      "परिपक्वता के साथ भाग्यांक 7 आपको रिसर्च, ब्रांड स्ट्रैटेजी, एनालिटिक्स, हीलिंग, अध्यापन या किसी एक विषय में उच्च विशेषज्ञता की ओर मोड़ता है।",
    ],
    loveDynamics: [
      "आप रिश्तों को सहेजने के लिए बहुत मेहनत करते हैं, पर कई बार बिना कहे अपेक्षाएँ बढ़ने पर निराश हो जाते हैं।",
      "स्पष्ट सीमाएँ तय करने और अपने पार्टनर के साथ शांत व गहरी बातचीत करने से वैवाहिक जीवन में लंबी स्थिरता रहती है।",
    ],
    moneyAndTiming: [
      "आकर्षक वस्तुओं और परिवार पर खर्च अधिक हो सकता है। नियमित बचत और दीर्घकालिक निवेश को आदत बनाना बेहद लाभकारी होता है।",
      "शुक्रवार को रचनात्मक योजनाओं और बुधवार को पैसों के हिसाब-किताब के लिए इस्तेमाल करने से संतुलन बना रहता है।",
    ],
    faqs: [
      {
        question: "मूलांक 6 भाग्यांक 7 और मूलांक 7 भाग्यांक 6 में क्या अंतर है?",
        answer: "मूलांक 6 भाग्यांक 7 में व्यक्ति पहले सामाजिक व परिवारमुखी होता है और धीरे-धीरे आध्यात्मिक/शोधमुखी बनता है; जबकि 7-6 में स्वभाव से एकांतप्रिय होकर बाद में जिम्मेदारियाँ व कला अपनाता है।",
      },
      {
        question: "मूलांक 6 और भाग्यांक 7 वालों की लव लाइफ कैसी रहती है?",
        answer: "ये लोग बेहद समर्पित और भावुक होते हैं। जब इन्हें भावनात्मक सुरक्षा और स्पष्ट बातचीत मिलती है, तो रिश्ता बहुत मजबूत होता है।",
      },
      {
        question: "इस जोड़ी के लिए धन की स्थिति कैसी रहती है?",
        answer: "आय के अवसर अच्छे मिलते हैं, लेकिन खर्च पर अनुशासन रखने से 32 वर्ष के बाद आर्थिक स्थिरता तेजी से बढ़ती है।",
      },
    ],
  },
  "hi:4-3": {
    summary:
      "मूलांक 4 (राहु) और भाग्यांक 3 (गुरु) वाले लोग व्यावहारिक तर्क और बड़ी दूरदर्शिता का अनोखा मेल होते हैं। जहाँ राहु हर नियम पर सवाल उठाकर नया रास्ता खोजता है, वहीं भाग्यांक 3 (गुरु) उस सोच को ज्ञान, नैतिक दिशा और नेतृत्व में बदलता है।",
    innerVsOuter: [
      "यदि आप पूछें कि मूलांक 4 और भाग्यांक 3 वाले लोग कैसे होते हैं, तो इनका दिमाग बेहद विश्लेषणात्मक, जिज्ञासु और लीक से हटकर सोचने वाला होता है। ये सुनी-सुनाई बातों पर भरोसा करने के बजाय तथ्य जांचते हैं।",
      "राहु के कारण शुरुआत में करियर या पढ़ाई में कुछ उतार-चढ़ाव व देरी महसूस हो सकती है, लेकिन 28–33 वर्ष के बाद गुरु (भाग्यांक 3) ज्ञान, प्रतिष्ठा और सही मार्गदर्शन के जरिए स्थिर उछाल देता है।",
    ],
    careerAlignment: [
      "टेक्नोलॉजी, डेटा/सॉफ्टवेयर इंजीनियरिंग, कानून, शिक्षा, मैनेजमेंट कंसल्टिंग, मीडिया, प्रकाशन, वित्त और शोध आपके लिए सबसे मजबूत क्षेत्र हैं।",
      "जब आप अपने तकनीकी या व्यावहारिक कौशल (मूलांक 4) को दूसरों को समझाने या दिशा देने (भाग्यांक 3) से जोड़ते हैं, तो वरिष्ठ पदों तक पहुँचते हैं।",
    ],
    loveDynamics: [
      "प्रेम और विवाह में आप दिखावे के बजाय बौद्धिक तालमेल और स्पष्ट ईमानदारी चाहते हैं। बहस जीतने की आदत या ज्यादा तर्क-वितर्क कभी-कभी रिश्तों में दूरी ला सकता है।",
      "गुरु का सम्मानजनक भाव अपनाकर साथी की भावनाओं को सुनने से वैवाहिक जीवन भरोसेमंद और सहयोगी बनता है।",
    ],
    moneyAndTiming: [
      "जल्दबाज़ी में किए गए जोखिम या शॉर्टकट निवेश नुकसान दे सकते हैं, इसलिए लिखित योजना और सुरक्षित बचत को प्राथमिकता दें।",
      "30 के बाद सलाहकार भूमिका, विशेषज्ञ पद या ज्ञान-आधारित व्यवसाय से स्थिर धन वृद्धि होती है।",
    ],
    faqs: [
      {
        question: "मूलांक 4 और भाग्यांक 3 वाले लोग कैसे होते हैं?",
        answer: "ये मेहनती, तर्कशील और स्वतंत्र विचारक होते हैं। राहु इन्हें अनोखी समस्या-समाधान क्षमता देता है, जबकि गुरु इन्हें ज्ञान, अनुशासन और सम्मान की ओर ले जाता है।",
      },
      {
        question: "मूलांक 4 भाग्यांक 3 का संयोग करियर में क्या देता है?",
        answer: "इंजीनियरिंग, आईटी, शिक्षा, कानून, शोध, वित्त और कंसल्टिंग में यह संयोग विशेष सफलता देता है, खासकर 28–33 की उम्र के बाद।",
      },
      {
        question: "मूलांक 4 और भाग्यांक 3 के लिए क्या सावधानी रखें?",
        answer: "अधिक शंका, ज़िद और हर बात में बहस करने से बचें। गुरुवार को योजनाबद्ध कार्य और बड़ों/मेंटर की सलाह लेना लाभकारी होता है।",
      },
    ],
  },
  "hi:4-1": {
    summary:
      "मूलांक 4 (राहु) और भाग्यांक 1 (सूर्य) एक शक्तिशाली, आत्मनिर्भर और महत्वाकांक्षी संयोग है। राहु आपको अनूठी रणनीति और कड़ी मेहनत देता है, जबकि भाग्यांक 1 (सूर्य) आपको भीड़ से आगे निकलकर अपना स्वतंत्र नाम बनाने के लिए प्रेरित करता है।",
    innerVsOuter: [
      "मूलांक 4 के कारण आप चीज़ों को अलग नज़रिए से देखते हैं और व्यवस्था की कमियों को तुरंत पकड़ लेते हैं। किसी के नीचे बिना वजह दबकर काम करना आपको पसंद नहीं आता।",
      "भाग्यांक 1 का सूर्य आपको निर्णय लेने का साहस और नेतृत्व का मंच देता है। धैर्य और विनम्रता साथ रहे तो यही संयोजन शून्य से बड़ा मुकाम खड़ा करने की ताकत रखता है।",
    ],
    careerAlignment: [
      "उद्यमिता, तकनीकी नेतृत्व, प्रोडक्ट मैनेजमेंट, सरकारी/प्रशासनिक सेवा, इंजीनियरिंग, आर्किटेक्चर, साइबर सुरक्षा और बड़े प्रोजेक्ट संचालन में बढ़िया सफलता मिलती है।",
      "अक्सर करियर के शुरुआती वर्षों में संघर्ष या अचानक बदलाव आते हैं, लेकिन लगातार मेहनत 32 वर्ष के बाद मजबूत अधिकार और पहचान दिलाती है।",
    ],
    loveDynamics: [
      "आप रिश्तों में पूरी सुरक्षा और निष्ठा देते हैं, पर स्वभाव में कभी-कभी जिद या नियंत्रण की भावना आ सकती है।",
      "अहं को किनारे रखकर जीवनसाथी को बराबर का निर्णय-अधिकार देने से प्रेम और वैवाहिक जीवन शांत व टिकाऊ रहता है।",
    ],
    moneyAndTiming: [
      "अचानक लाभ और अचानक खर्च दोनों की प्रवृत्ति रहती है। इसलिए इमरजेंसी फंड और विविध निवेश बेहद ज़रूरी हैं।",
      "रविवार और शनिवार का सही उपयोग—योजना, अनुशासन और वरिष्ठों से संवाद—आर्थिक स्थिरता बढ़ाता है।",
    ],
    faqs: [
      {
        question: "मूलांक 4 भाग्यांक 1 कैसा संयोग है?",
        answer: "यह महत्वाकांक्षी और मेहनती संयोग है। संघर्ष के बाद बड़ी पहचान और स्वतंत्र नेतृत्व दिलाता है, बशर्ते अहं और जल्दबाज़ी पर नियंत्रण रखा जाए।",
      },
      {
        question: "मूलांक 4 और भाग्यांक 1 वालों को कौन सा काम चुनना चाहिए?",
        answer: "बिज़नेस, टेक लीडरशिप, इंजीनियरिंग, प्रशासन, कानून, प्रोजेक्ट मैनेजमेंट और रिसर्च जैसे अधिकार वाले क्षेत्र सबसे अनुकूल रहते हैं।",
      },
      {
        question: "मूलांक 4 भाग्यांक 1 के लिए सरल उपाय क्या हैं?",
        answer: "काम अधूरा न छोड़ें, अहंकारपूर्ण टकराव से बचें और रविवार को सुबह कुछ समय सूर्य प्रकाश व अनुशासित दिनचर्या में बिताएँ।",
      },
    ],
  },
  "hi:9-5": {
    summary:
      "मूलांक 9 (मंगल) और भाग्यांक 5 (बुध) तेज ऊर्जा, साहस और तेज़ दिमाग का गतिशील संयोग है। मंगल आपको तुरंत कदम उठाने का जज़्बा देता है, जबकि भाग्यांक 5 (बुध) उस जोश को संवाद, व्यापार, तकनीक और लचीली रणनीति में बदल देता है।",
    innerVsOuter: [
      "आप सीधे बोलने वाले, सक्रिय और चुनौती पसंद करने वाले व्यक्ति हैं। लंबी सुस्ती या एक जैसी दिनचर्या आपको जल्दी बोर कर देती है।",
      "मंगल के जोश को जब बुध की सूझबूझ मिल जाती है, तो आप संकट के समय सबसे तेज़ समाधान खोज लेते हैं। ध्यान रखने वाली मुख्य बात केवल गुस्से और जल्दबाज़ी को संभालना है।",
    ],
    careerAlignment: [
      "मीडिया, डिजिटल मार्केटिंग, सेल्स लीडरशिप, स्टार्टअप, टेक प्रोडक्ट, डिफेंस/स्पोर्ट्स मैनेजमेंट, ट्रेडिंग, इवेंट्स और पब्लिक रिलेशंस में आप स्वाभाविक रूप से आगे रहते हैं।",
      "यात्रा, नए प्रोजेक्ट और लोगों से जुड़ने वाले काम आपकी ऊर्जा को सही दिशा देते हैं।",
    ],
    loveDynamics: [
      "प्रेम में आप जोशीले, रक्षात्मक और स्पष्टवादी होते हैं। कभी-कभी तेज़ बोल या अचानक प्रतिक्रिया सामने वाले को आहत कर सकती है।",
      "रिश्तों में आज़ादी के साथ-साथ धैर्यपूर्वक सुनने की आदत अपनाएँ तो वैवाहिक जीवन रोमांचक और भरोसेमंद बना रहता है।",
    ],
    moneyAndTiming: [
      "तेज़ निर्णय से अच्छी कमाई होती है, पर आवेश में खर्च या ओवर-ट्रेडिंग से नुकसान हो सकता है।",
      "हर बुधवार को अपनी वित्तीय प्राथमिकताओं की समीक्षा करना और मंगलवार को शांत व्यायाम से अतिरिक्त ऊर्जा संतुलित करना लाभ देता है।",
    ],
    faqs: [
      {
        question: "मूलांक 9 और भाग्यांक 5 का संयोग कैसा रहता है?",
        answer: "यह अत्यंत सक्रिय, साहसी और स्मार्ट संयोग है। व्यापार, मीडिया, मार्केटिंग और नेतृत्व में तेज़ तरक्की मिलती है यदि जल्दबाज़ी और क्रोध नियंत्रित रहे।",
      },
      {
        question: "मूलांक 9 भाग्यांक 5 वालों की शादी व रिश्ते कैसे होते हैं?",
        answer: "ये लोग प्यार में खुले, वफ़ादार और उत्साह से भरे होते हैं। बहस के दौरान 10 मिनट रुककर बात करने से रिश्ते में मधुरता बनी रहती है।",
      },
      {
        question: "मूलांक 9 भाग्यांक 5 की सबसे बड़ी ताकत क्या है?",
        answer: "मंगल का निडर साहस और बुध की तेज़ बुद्धि—यानी दबाव में भी तुरंत सही रणनीति बनाकर काम पूरा कर दिखाना।",
      },
    ],
  },
  "hi:1-5": {
    summary:
      "मूलांक 1 (सूर्य) और भाग्यांक 5 (बुध) बेहद शुभ, बुद्धिमान और तेज़ प्रगति देने वाला संयोग है (सूर्य–बुध बुधादित्य जैसा संतुलन)। इसमें नेतृत्व का आत्मविश्वास और व्यापारिक समझ दोनों एक साथ काम करते हैं।",
    innerVsOuter: [
      "मूलांक 1 आपको स्वतंत्र निर्णय लेने की प्रवृत्ति, स्पष्ट व्यक्तित्व और आगे रहकर पहल करने की ऊर्जा देता है।",
      "भाग्यांक 5 (बुध) इसमें लचीलापन, संवाद-कौशल और बदलते समय को समझने की ताकत जोड़ता है, जिससे आप सिर्फ़ अधिकार नहीं बल्कि लोकप्रियता व व्यावसायिक सफलता भी हासिल करते हैं।",
    ],
    careerAlignment: [
      "स्टार्टअप, बिज़नेस डेवलपमेंट, टेक्नोलॉजी, पत्रकारिता, मीडिया, बैंकिंग/फाइनेंस, मार्केटिंग और कंसल्टिंग में यह जोड़ी बहुत ऊँचा मुकाम देती है।",
      "आप एक अच्छे प्रबंधक और तेज़ वक्ता दोनों बन सकते हैं, बशर्ते एक साथ कई दिशाओं में ध्यान न भटके।",
    ],
    loveDynamics: [
      "रिश्तों में आपको दोस्ताना बातचीत, सम्मान और व्यक्तिगत आज़ादी पसंद है। गंभीर व बोझिल माहौल में आप असहज महसूस करते हैं।",
      "जब साथी आपके लक्ष्यों की कद्र करे और आप उन्हें पर्याप्त समय दें, तो यह जोड़ी बेहद खुशहाल और जीवंत रहती है।",
    ],
    moneyAndTiming: [
      "बुध और सूर्य की मित्रता से आय के एक से अधिक स्रोत बनते हैं। 25–32 की उम्र में सही नेटवर्क से बड़ी छलांग लगती है।",
      "बचत और लंबी अवधि के निवेश को स्वचालित (automatic) रखने से संपत्ति तेज़ी से बढ़ती है।",
    ],
    faqs: [
      {
        question: "मूलांक 1 और भाग्यांक 5 की जोड़ी कितनी शुभ है?",
        answer: "यह अत्यधिक सहायक संयोग है (84/100)। सूर्य का आत्मविश्वास और बुध की तेज़ बुद्धि मिलकर व्यापार, मीडिया, टेक और नेतृत्व में शानदार सफलता दिलाते हैं।",
      },
      {
        question: "मूलांक 1 भाग्यांक 5 वाले लोग कैसे होते हैं?",
        answer: "आत्मविश्वासी, वाक्पटु, मिलनसार और अवसर को जल्दी पहचानने वाले। ये स्वतंत्र काम या लीडरशिप रोल में सबसे खुश रहते हैं।",
      },
      {
        question: "इस संयोग में किस बात से बचना चाहिए?",
        answer: "एक साथ बहुत सारे प्रोजेक्ट शुरू करने और अधूरा छोड़ने की आदत से बचें। एकाग्रता ही सबसे बड़ी कुंजी है।",
      },
    ],
  },
  "hi:2-5": {
    summary:
      "मूलांक 2 (चंद्र) और भाग्यांक 5 (बुध) कल्पनाशीलता, मधुर संवाद और संवेदनशील बुद्धि का संयोग है। चंद्रमा आपको लोगों के मन को पढ़ने की कला देता है, जबकि भाग्यांक 5 उसे भाषा, रचनात्मकता, व्यापार और आधुनिक कौशल से जोड़ता है।",
    innerVsOuter: [
      "मूलांक 2 के कारण आप भावुक, सौम्य और दूसरों के मूड के प्रति बहुत संवेदनशील होते हैं। कठोर शब्दों या तनावपूर्ण माहौल का असर जल्दी होता है।",
      "भाग्यांक 5 (बुध) आपको मानसिक चंचलता और तेज़ सोच देता है। मन को शांत और एक दिशा में केंद्रित रखने पर यह जोड़ी बहुत रचनात्मक परिणाम देती है।",
    ],
    careerAlignment: [
      "लेखन, कम्युनिकेशन, एचआर, साइकोलॉजी, ब्रांडिंग, मीडिया, डिज़ाइन, कस्टमर सक्सेस, यात्रा, कला और ऑनलाइन व्यवसाय आपके लिए उत्कृष्ट क्षेत्र हैं।",
      "जहाँ लोगों को समझना और प्रभावशाली ढंग से बात पहुँचाना हो, वहाँ आप आसानी से भरोसा जीत लेते हैं।",
    ],
    loveDynamics: [
      "प्रेम में आप कोमल, रोमांटिक और हल्के-फुल्के हास्य को पसंद करते हैं। मूड स्विंग्स या ज़रूरत से ज़्यादा सोचना कभी-कभी गलतफहमी पैदा कर देता है।",
      "भावनाओं को मन में रखने के बजाय शांत शब्दों में साझा करने से रिश्ता गहरा और खुशहाल रहता है।",
    ],
    moneyAndTiming: [
      "मूड के आधार पर खरीदारी या अस्थिर निवेश से बचें। नियमित बजट और भरोसेमंद सलाह से आर्थिक स्थिति मजबूत होती है।",
      "सोमवार और बुधवार को नए समझौते, लेखन या योजनाएँ शुरू करना विशेष रूप से फलदायी रहता है।",
    ],
    faqs: [
      {
        question: "मूलांक 2 और भाग्यांक 5 वाले लोग कैसे होते हैं?",
        answer: "ये मधुरभाषी, कल्पनाशील, समझदार और व्यवहारकुशल होते हैं। चंद्र की भावना और बुध की बुद्धि इन्हें लोगों के साथ जल्दी जोड़ देती है।",
      },
      {
        question: "मूलांक 2 भाग्यांक 5 के लिए कौन सा करियर अच्छा है?",
        answer: "कम्युनिकेशन, कंटेंट/लेखन, एचआर, काउंसलिंग, मीडिया, मार्केटिंग, ट्रैवल और डिज़ाइन जैसे जन-संपर्क वाले क्षेत्र श्रेष्ठ होते हैं।",
      },
      {
        question: "ओवरथिंकिंग कम करने के लिए क्या करें?",
        answer: "हर विचार लिखकर स्पष्ट करें, पर्याप्त नींद लें और बुधवार को तीन प्रमुख साप्ताहिक लक्ष्य तय करके उन पर टिके रहें।",
      },
    ],
  },
  "mr:2-8": {
    summary:
      "मूलांक 2 (चंद्र) आणि भाग्यांक 8 (शनी) ही जोडी हळुवार भावना आणि कठोर वास्तव यांचा खोल संगम आहे. चंद्र तुम्हाला संवेदनशीलता, मुत्सद्देगिरी आणि लोकांची नाडी ओळखण्याची कला देतो, तर भाग्यांक 8 (शनी) संयम, मोठ्या जबाबदाऱ्या आणि वयाच्या 32 नंतर स्थिर यश घडवतो.",
    innerVsOuter: [
      "मूलांक 2 मुळे तुम्ही मनाने मऊ, सहानुभूतीशील आणि समजुतीचे असता. घरातील शांतता आणि नात्यातील आपलेपणा तुमच्यासाठी अत्यंत महत्त्वाचा असतो.",
      "भाग्यांक 8 चा शनी आयुष्यात सुरुवातीला थोडा उशीर, अधिक कष्ट किंवा जबाबदाऱ्यांचे ओझे देऊ शकतो; पण त्यामुळेच तुम्ही मानसिकदृष्ट्या अधिक खंबीर, व्यावहारिक आणि विश्वासार्ह बनता.",
    ],
    careerAlignment: [
      "कायदा, बँकिंग, फायनान्स, रिअल इस्टेट, एचआर, हेल्थकेअर, मॅनेजमेंट, सरकारी सेवा आणि दीर्घकालीन सल्लागार भूमिका तुमच्यासाठी अत्यंत योग्य ठरतात.",
      "शॉर्टकटपेक्षा सातत्य, प्रामाणिकता आणि स्पष्ट कागदपत्रांवर भर दिल्यास तीसच्या टप्प्यानंतर मोठे पद आणि आर्थिक स्थैर्य लाभते.",
    ],
    loveDynamics: [
      "नात्यांमध्ये तुम्ही मनापासून निष्ठावान असता, पण शनीच्या प्रभावामुळे भावना व्यक्त करण्यात कधीकधी संकोच किंवा उशीर होतो.",
      "मनातील गोष्टी मोकळेपणाने बोलणे आणि अनावश्यक शंका दूर ठेवणे यामुळे वैवाहिक जीवन शांत, भक्कम आणि आदरयुक्त राहते.",
    ],
    moneyAndTiming: [
      "मोठी संपत्ती अचानक नव्हे तर नियोजनबद्ध बचत, मालमत्ता आणि शिस्तबद्ध गुंतवणुकीतून उभी राहते.",
      "सोमवार व शनिवार हे दिवस महत्त्वाचे आर्थिक निर्णय आणि शांत नियोजनासाठी अनुकूल ठरतात.",
    ],
    faqs: [
      {
        question: "मूलांक 2 आणि भाग्यांक 8 ही जोडी शुभ आहे का?",
        answer: "होय. सुरुवातीच्या संघर्षानंतर ही जोडी खूप स्थिर आणि मोठे यश देते. चंद्र लोकांशी जोडतो, तर शनी दीर्घकालीन शिस्त व प्रतिष्ठा देतो.",
      },
      {
        question: "मूलांक 2 भाग्यांक 8 चे करिअर व पैसा कसा राहतो?",
        answer: "वयाच्या 30–32 नंतर स्थिर प्रगती वेग घेते. फायनान्स, प्रशासन, कायदा, व्यवस्थापन आणि सेवाक्षेत्रात उत्तम कमाई होते.",
      },
      {
        question: "या जोडीने कोणती काळजी घ्यावी?",
        answer: "अति-विचार, निराशा आणि भावना दाबून ठेवणे टाळा. नियमित दिनचर्या व स्पष्ट संवाद ठेवल्यास मानसिक ताण कमी राहतो.",
      },
    ],
  },
  "mr:3-1": {
    summary:
      "मूलांक 3 (गुरू) आणि भाग्यांक 1 (सूर्य) ही वैदिक अंकशास्त्रातील अतिशय प्रबळ व शुभ जोडी मानली जाते (92/100). गुरू तुम्हाला ज्ञान, नैतिकता आणि मार्गदर्शनाची दृष्टी देतो, तर भाग्यांक 1 चा सूर्य त्याला आत्मविश्वास, नेतृत्व आणि समाजमान्यता देतो.",
    innerVsOuter: [
      "मूलांक 3 मुळे तुमचा दृष्टिकोन सकारात्मक, अभिव्यक्ती स्पष्ट आणि इतरांना शिकवण्याची किंवा मदत करण्याची प्रवृत्ती नैसर्गिक असते.",
      "भाग्यांक 1 तुम्हाला स्वतःच्या हिमतीवर पुढे जाण्याची आणि जबाबदारी स्वीकारण्याची प्रेरणा देतो. त्यामुळे तुम्ही इतरांच्या मागे चालण्यापेक्षा स्वतःचा ठसा उमटवता.",
    ],
    careerAlignment: [
      "शिक्षण, नेतृत्व/व्यवस्थापन, प्रशासन, कायदा, सल्लागार सेवा, मीडिया, उद्योग-व्यवसाय आणि संस्था उभारणी या क्षेत्रांत मोठी प्रगती होते.",
      "जेव्हा तुम्ही स्वतःच्या ज्ञानासोबत शिस्तबद्ध कृती जोडता, तेव्हा पद, प्रतिष्ठा आणि उत्पन्न तिन्ही झपाट्याने वाढतात.",
    ],
    loveDynamics: [
      "नातेसंबंधांत तुम्हाला परस्पर आदर, स्पष्ट विचार आणि उत्साही वातावरण आवडते. कधीकधी अति-आत्मविश्वास किंवा सल्ला देण्याची सवय समोरच्याला जाचक वाटू शकते.",
      "जोडीदाराचे मत शांतपणे ऐकून घेतल्यास वैवाहिक आणि कौटुंबिक जीवन अत्यंत सुखी व अभिमानास्पद ठरते.",
    ],
    moneyAndTiming: [
      "नवीन संधी आणि उच्च पदांमुळे उत्पन्नाचे मार्ग लवकर खुलतात; दाखवेगिरीतील खर्च टाळल्यास संपत्ती उत्तम साठते.",
      "गुरुवार आणि रविवार हे नवीन उपक्रम, मुलाखती किंवा मोठ्या निर्णयांसाठी विशेष शुभ वार आहेत.",
    ],
    faqs: [
      {
        question: "मूलांक 3 आणि भाग्यांक 1 चा संयोग कसा असतो?",
        answer: "हा अत्यंत शुभ ग्रह-मैत्रीचा संयोग (92/100) आहे. यात ज्ञान (गुरू) आणि नेतृत्व (सूर्य) एकत्र आल्याने मान-सन्मान व मोठी प्रगती मिळते.",
      },
      {
        question: "मूलांक 3 भाग्यांक 1 साठी कोणते क्षेत्र सर्वोत्तम आहे?",
        answer: "व्यवस्थापन, शिक्षण, कायदा, प्रशासन, कंसल्टिंग, व्यवसाय आणि सार्वजनिक नेतृत्व ही क्षेत्रे सर्वाधिक यश देतात.",
      },
      {
        question: "या जोडीसाठी खास सल्ला कोणता?",
        answer: "अहंकार आणि एकाच वेळी अनेक जबाबदाऱ्या घेणे टाळा; ठरवलेल्या एका मोठ्या ध्येयावर लक्ष केंद्रित केल्यास उत्तम यश मिळते.",
      },
    ],
  },
};

function buildLocalizedMulankBhagyankPair(
  mulank: number,
  bhagyank: number,
  lang: LocaleCode,
): MulankBhagyankProfile {
  const base = buildMulankBhagyankPair(mulank, bhagyank);
  if (lang === "en") return base;

  const essences = ESSENCE_I18N[lang] ?? ESSENCE_I18N.hi;
  const m = essences[mulank];
  const b = essences[bhagyank];
  const mWord = MULANK_WORD[lang];
  const bWord = BHAGYANK_WORD[lang];
  const mShort = SHORT_PLANET[mulank][lang];
  const bShort = SHORT_PLANET[bhagyank][lang];
  const mPlanet = mShort;
  const bPlanet = bShort;
  const mCard = getLocalizedCardNameBySlug(base.tarotBridge.mulankTarotSlug, base.tarotBridge.mulankCard, lang);
  const bCard = getLocalizedCardNameBySlug(base.tarotBridge.bhagyankTarotSlug, base.tarotBridge.bhagyankCard, lang);
  const localDays = localizeDays(base.luckyDays, lang);
  const localColours = localizeColours(base.luckyColours, lang);
  const isSame = mulank === bhagyank;

  const harmonyKey: keyof typeof HARMONY_LABELS = isSame
    ? "same"
    : base.score >= 90
      ? "bothFriend"
      : base.score >= 82
        ? "oneFriend"
        : base.score <= 67
          ? "bothChallenge"
          : base.harmony === "dynamic"
            ? "oneChallenge"
            : "neutral";
  const harmonyLabel = HARMONY_LABELS[harmonyKey][lang];
  const careerRoles = Array.from(new Set([...m.careers, ...b.careers]));

  // Native full-prose builders for Marathi, Hindi, Hinglish, and clean localized builders for all remaining regional languages:
  if (lang === "mr") {
    const archetypeTitle = isSame
      ? `दुहेरी ${mShort} प्रभाव`
      : `${mShort} चालक · ${bShort} जीवनमार्ग`;
    const title = `${mWord} ${mulank} ${bWord} ${bhagyank} (Mulank ${mulank} Bhagyank ${bhagyank}) · ${base.score}%`;
    const description = `Mulank ${mulank} Bhagyank ${bhagyank} in Marathi (${mWord} ${mulank} आणि ${bWord} ${bhagyank}, ${mShort} × ${bShort}, ${base.score}/100): स्वभाव, प्रेम, लग्न, करिअर आणि उपाय मराठीत वाचा.`;
    const summary = isSame
      ? `जेव्हा तुमचा ${mWord} (${mulank}) आणि ${bWord} (${bhagyank}) दोन्ही एकाच ${mPlanet} ऊर्जेशी जोडलेले असतात, तेव्हा तुमची आंतरिक प्रवृत्ती आणि बाह्य दिशा एकाच दिशेने काम करतात. क्षमता दुप्पट वेगाने वाढतात, त्यामुळे ${m.blindSpot} यावर नियंत्रण ठेवणे शांततेसाठी सर्वात महत्त्वाचे ठरते.`
      : `${mWord} ${mulank} (${mPlanet}) आणि ${bWord} ${bhagyank} (${bPlanet}) यांचा संयोग "${harmonyLabel}" (${base.score}/100) दर्शवतो. तुमची दैनंदिन कार्यशैली (${m.innerDrive}) हळूहळू तुमच्या दीर्घकालीन ध्येयाशी (${b.destinyPull}) जुळते.`;
    const innerVsOuter = isSame
      ? [
          `एकाच ${mPlanet}च्या प्रभावामुळे लोक पहिल्या भेटीपासूनच तुमच्या स्वभावात सातत्य अनुभवतात. ${m.innerDrive} हे तुमचे मूळ रूप स्पष्ट दिसते.`,
          `तुमची मुख्य ताकद म्हणजे ${m.gift}; मात्र तणावाखाली ${m.blindSpot} वाढू शकतो, त्यामुळे विश्वासू सहकाऱ्यांचे मत ऐकणे लाभदायक ठरते.`,
        ]
      : [
          `तुमचा ${mWord} ${mulank} (${mPlanet}) तात्काळ निर्णयांमध्ये आणि दैनंदिन स्वभावात ${m.innerDrive} दर्शवतो.`,
          `वयाच्या २८ ते ३४ दरम्यान ${bWord} ${bhagyank} (${bPlanet}) प्रबळ होतो आणि जीवनाला ${b.destinyPull} या दिशेने नेतो. ${mShort} ची ${m.gift} आणि ${bShort} चा समतोल एकत्र आणल्यास मोठे यश मिळते.`,
        ];
    const careerAlignment = isSame
      ? [
          `अंतर्गत स्वभाव आणि बाह्य संधी एकाच रेषेत असल्यामुळे करिअरमधील दिशा लवकर स्पष्ट होते. ${m.gift} यामुळे तुम्हाला विशेष आघाडी मिळते.`,
          `एकाच पद्धतीवर अति-अवलंबून राहण्यापेक्षा वेळोवेळी नवीन सहकार्याचा स्वीकार केल्यास व्यावसायिक प्रगती स्थिर राहते.`,
        ]
      : [
          `जेव्हा ${mShort} ची ${m.innerDrive} आणि ${bShort} चा ${b.destinyPull} एकत्र काम करतात, तेव्हा करिअरमध्ये उत्तम यश मिळते.`,
          `महत्त्वाच्या कामांची सुरुवात किंवा निर्णय ${localDays.join(", ")} या दिवशी करणे अनुकूल ठरते.`,
        ];
    const loveDynamics = [
      `नातेसंबंधांत तुमचा ${mWord} ${mulank} स्वभाव ${m.loveNeed} अपेक्षा ठेवतो, तर ${bWord} ${bhagyank} दीर्घकाळात ${b.loveNeed} घडवतो.`,
      base.harmony === "dynamic"
        ? `${mShort} आणि ${bShort} यांच्यातील वेगळ्या स्वभावामुळे संवाद मोकळा ठेवणे महत्त्वाचे आहे; त्यामुळे गैरसमज टळून नाते अधिक घट्ट होते.`
        : `परस्पर आदर आणि दीर्घकालीन ध्येयांची स्पष्टता ठेवल्यास वैवाहिक आणि कौटुंबिक जीवन सुखी राहते.`,
    ];
    const moneyAndTiming = [
      `तिशीकडे वाटचाल करताना ${bWord} ${bhagyank} स्थिरावतो आणि आर्थिक स्थिती मजबूत होते. ${m.blindSpot} टाळून सातत्य ठेवल्यास संपत्ती टिकते.`,
      `या जोडीसाठी ${localDays.join(", ")} हे शुभ वार असून ${localColours.join(", ")} हे अनुकूल रंग आहेत.`,
    ];
    const remedies = Array.from(
      new Set([
        m.remedy,
        ...(isSame ? [] : [b.remedy]),
        `${localDays[0]} आणि ${localDays[1] ?? localDays[0]} शांत नियोजनासाठी राखीव ठेवा आणि घाईचे निर्णय टाळा.`,
      ]),
    );
    const synthesis = isSame
      ? `या तक्त्यावर ${mCard} हे कार्ड दोनदा प्रभाव टाकते, जे एकाग्रतेने स्वतःचे कौशल्य सिद्ध करण्याचा स्पष्ट संदेश देते.`
      : `${mCard} (${mWord} ${mulank}) तुमचे तात्काळ पाऊल दर्शवते, तर ${bCard} (${bWord} ${bhagyank}) संपूर्ण आयुष्यातील मोठा धडा स्पष्ट करते.`;
    const faqs = [
      {
        question: `${mWord} ${mulank} आणि ${bWord} ${bhagyank} ही जोडी चांगली आहे का?`,
        answer: `${harmonyLabel} (${base.score}/100) असल्यामुळे ${mPlanet} आणि ${bPlanet} यांचा समतोल साधून करिअर आणि वैयक्तिक आयुष्यात उत्तम प्रगती करता येते.`,
      },
      {
        question: `${mWord} ${mulank} आणि ${bWord} ${bhagyank} साठी कोणते करिअर योग्य आहे?`,
        answer: `${careerRoles.slice(0, 4).join(", ")} या क्षेत्रांमध्ये तुमची ${m.gift} आणि ${b.destinyPull} या दोन्ही बाजू उत्तम खुलतात.`,
      },
      {
        question: `${mWord} ${mulank} + ${bWord} ${bhagyank} चे शुभ रंग आणि वार कोणते?`,
        answer: `अनुकूल वार ${localDays.join(", ")} आहेत आणि शुभ रंग ${localColours.join(", ")} मानले जातात.`,
      },
    ];
    const mrKeywords = [
      `${mWord} ${mulank} आणि ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} जोडी`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} मराठी`,
      `${mWord} ${mulank} आणि ${bWord} ${bhagyank} लग्न`,
      `${mWord} ${mulank} आणि ${bWord} ${bhagyank} करिअर`,
      `${mWord} ${mulank} आणि ${bWord} ${bhagyank} उपाय`,
      `${mShort} ${bShort} अंकशास्त्र`,
    ];
    const mrOverride = PRIORITY_PAIR_OVERRIDES[`mr:${mulank}-${bhagyank}`];
    return {
      ...base,
      title,
      description,
      keywords: mrKeywords,
      headline: `${mWord} ${mulank} आणि ${bWord} ${bhagyank} जोडी`,
      archetypeTitle,
      mulankPlanet: mPlanet,
      bhagyankPlanet: bPlanet,
      harmonyLabel,
      summary: mrOverride?.summary ?? summary,
      innerVsOuter: mrOverride?.innerVsOuter ?? innerVsOuter,
      careerAlignment: mrOverride?.careerAlignment ?? careerAlignment,
      careerRoles,
      loveDynamics: mrOverride?.loveDynamics ?? loveDynamics,
      moneyAndTiming: mrOverride?.moneyAndTiming ?? moneyAndTiming,
      remedies,
      luckyColours: localColours,
      luckyDays: localDays,
      tarotBridge: { ...base.tarotBridge, mulankCard: mCard, bhagyankCard: bCard, synthesis },
      faqs: mrOverride?.faqs ?? faqs,
      updated: PAIRS_UPDATED,
    };
  }

  if (lang === "hi") {
    const archetypeTitle = isSame
      ? `दोहरा ${mShort} प्रभाव`
      : `${mShort} चालक · ${bShort} जीवन पथ`;
    const title = `${mWord} ${mulank} ${bWord} ${bhagyank} (Mulank ${mulank} Bhagyank ${bhagyank}) · ${base.score}%`;
    const description = `Mulank ${mulank} Bhagyank ${bhagyank} in Hindi (${mWord} ${mulank} ${bWord} ${bhagyank}, ${mShort} × ${bShort}): ${harmonyLabel} (${base.score}/100)। स्वभाव, विवाह, करियर व उपाय पढ़ें।`;
    const headline = `${mWord} ${mulank} और ${bWord} ${bhagyank} का संयोग`;
    const summary = isSame
      ? `${mWord} ${mulank} ${bWord} ${bhagyank}: जब आपका ${mWord} ${mulank} और ${bWord} ${bhagyank} दोनों ${mPlanet} से जुड़े होते हैं, तो आपका आंतरिक स्वभाव और जीवन दिशा एक ही धारा में बहते हैं। इसलिए ${m.blindSpot} पर नियंत्रण रखना सबसे बड़ा लाभ देता है।`
      : `${mWord} ${mulank} ${bWord} ${bhagyank} (${mWord} ${mulank} और ${bWord} ${bhagyank}) का संयोग ${mPlanet} व ${bPlanet} के साथ "${harmonyLabel}" (${base.score}/100) दर्शाता है। आपकी सहज प्रवृत्ति (${m.innerDrive}) धीरे-धीरे आपके बड़े लक्ष्य (${b.destinyPull}) से जुड़ती है।`;
    const innerVsOuter = isSame
      ? [
          `${mWord} ${mulank} और ${bWord} ${bhagyank} में ${mPlanet} के दोहरे प्रभाव के कारण लोग पहली मुलाकात से ही आपके व्यक्तित्व में स्पष्ट निरंतरता महसूस करते हैं।`,
          `आपकी मुख्य शक्ति ${m.gift} है, लेकिन दबाव में ${m.blindSpot} से बचना जरूरी है।`,
        ]
      : [
          `आपका ${mWord} ${mulank} (${mPlanet}) रोजमर्रा के व्यवहार में ${m.innerDrive} को दर्शाता है।`,
          `28 से 34 वर्ष की आयु के आसपास ${bWord} ${bhagyank} (${bPlanet}) सक्रिय होकर जीवन को ${b.destinyPull} की ओर मोड़ता है।`,
        ];
    const careerAlignment = [
      `जब ${mShort} की ${m.innerDrive} और ${bShort} का ${b.destinyPull} साथ मिलते हैं, तो पेशेवर जीवन में स्थायी सफलता मिलती है।`,
      `नई शुरुआत या बड़े निर्णय ${localDays.join(", ")} को लेना विशेष लाभकारी रहता है।`,
    ];
    const loveDynamics = [
      `रिश्तों में आपका ${mWord} ${mulank} स्वभाव ${m.loveNeed} चाहता है, जबकि ${bWord} ${bhagyank} समय के साथ ${b.loveNeed} को मजबूत करता है।`,
      `स्पष्ट संवाद और आपसी सम्मान बनाए रखने से प्रेम व वैवाहिक जीवन में गहरा संतुलन रहता है।`,
    ];
    const moneyAndTiming = [
      `तीस वर्ष के बाद ${bWord} ${bhagyank} स्थिर होकर आर्थिक प्रगति को गति देता है; ${m.blindSpot} से बचे रहें।`,
      `इस जोड़ी के लिए ${localDays.join(", ")} शुभ दिन तथा ${localColours.join(", ")} अनुकूल रंग हैं।`,
    ];
    const remedies = Array.from(
      new Set([
        m.remedy,
        ...(isSame ? [] : [b.remedy]),
        `${localDays[0]} और ${localDays[1] ?? localDays[0]} को शांत योजना बनाने के लिए चुनें।`,
      ]),
    );
    const synthesis = isSame
      ? `${mCard} इस चार्ट में दोहरी ऊर्जा लेकर आता है और पूरी एकाग्रता से आगे बढ़ने का संकेत देता है।`
      : `${mCard} (${mWord} ${mulank}) आपकी तात्कालिक शुरुआत है, जबकि ${bCard} (${bWord} ${bhagyank}) जीवन का दीर्घकालिक सबक दर्शाता है।`;
    const faqs = [
      {
        question: `क्या ${mWord} ${mulank} ${bWord} ${bhagyank} (${mWord} ${mulank} और ${bWord} ${bhagyank}) का संयोग शुभ है?`,
        answer: `यह ${harmonyLabel} (${base.score}/100) संयोग है, जिसमें ${mPlanet} और ${bPlanet} के संतुलन से करियर और रिश्तों में बढ़िया सफलता मिलती है।`,
      },
      {
        question: `${mWord} ${mulank} और ${bWord} ${bhagyank} के लिए कौन सा करियर उत्तम है?`,
        answer: `${careerRoles.slice(0, 4).join(", ")} जैसे क्षेत्र आपकी क्षमताओं के लिए सबसे उपयुक्त रहते हैं।`,
      },
      {
        question: `${mWord} ${mulank} + ${bWord} ${bhagyank} के शुभ रंग और दिन क्या हैं?`,
        answer: `शुभ दिन ${localDays.join(", ")} तथा शुभ रंग ${localColours.join(", ")} हैं।`,
      },
    ];
    const hiKeywords = [
      `${mWord} ${mulank} ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} और ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} और ${bWord} ${bhagyank} संयोग`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} विवाह`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} करियर`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} उपाय`,
      `${mShort} ${bShort} अंक ज्योतिष`,
    ];
    const hiOverride = PRIORITY_PAIR_OVERRIDES[`hi:${mulank}-${bhagyank}`];
    return {
      ...base,
      title,
      description,
      keywords: hiKeywords,
      headline,
      archetypeTitle,
      mulankPlanet: mPlanet,
      bhagyankPlanet: bPlanet,
      harmonyLabel,
      summary: hiOverride?.summary ?? summary,
      innerVsOuter: hiOverride?.innerVsOuter ?? innerVsOuter,
      careerAlignment: hiOverride?.careerAlignment ?? careerAlignment,
      careerRoles,
      loveDynamics: hiOverride?.loveDynamics ?? loveDynamics,
      moneyAndTiming: hiOverride?.moneyAndTiming ?? moneyAndTiming,
      remedies,
      luckyColours: localColours,
      luckyDays: localDays,
      tarotBridge: { ...base.tarotBridge, mulankCard: mCard, bhagyankCard: bCard, synthesis },
      faqs: hiOverride?.faqs ?? faqs,
      updated: PAIRS_UPDATED,
    };
  }

  if (lang === "hinglish") {
    const archetypeTitle = isSame
      ? `Double ${mShort} Energy`
      : `${mShort} Driver · ${bShort} Path`;
    const title = `Mulank ${mulank} aur Bhagyank ${bhagyank}: Jodi, Shadi & Career (${base.score}/100)`;
    const description = `Mulank ${mulank} aur Bhagyank ${bhagyank} (${mShort} × ${bShort}, ${base.score}/100): swabhav, prem, shadi, career, lucky din aur asaan upay.`;
    const headline = `Mulank ${mulank} aur Bhagyank ${bhagyank} Jodi`;
    const summary = isSame
      ? `Mulank ${mulank} aur Bhagyank ${bhagyank} wale log kaise hote hain: jab aapka ${mWord} ${mulank} aur ${bWord} ${bhagyank} dono ${mShort} se jude hon, toh andaruni swabhav aur kismat ek hi disha mein chalte hain. ${m.blindSpot} ko control rakhna sabse badi key hai.`
      : `Mulank ${mulank} aur Bhagyank ${bhagyank} wale log kaise hote hain: ${mShort} aur ${bShort} ka ye yog "${harmonyLabel}" (${base.score}/100) banata hai. Aapka rozana andaaz (${m.innerDrive}) dheere-dheere aapke bade lakshya (${b.destinyPull}) ko support karta hai.`;
    const innerVsOuter = [
      `Mulank ${mulank} Bhagyank ${bhagyank} combination mein aapka ${mWord} ${mulank} (${mPlanet}) daily habits mein ${m.innerDrive} dikhata hai aur aapki sabse badi strength ${m.gift} hai.`,
      `Age 28–34 ke aaspaas ${bWord} ${bhagyank} (${bPlanet}) strong hota hai aur life ko ${b.destinyPull} ki taraf le jaata hai.`,
    ];
    const careerAlignment = [
      `Jahan ${mShort} ki ${m.innerDrive} aur ${bShort} ka ${b.destinyPull} milte hain, wahan career mein sabse badi growth milti hai.`,
      `Important launches ya meetings ${localDays.join(", ")} ko rakhna kaafi faydemand rehta hai.`,
    ];
    const loveDynamics = [
      `Relationships mein aapka ${mWord} ${mulank} ${m.loveNeed} chahta hai, jabki ${bWord} ${bhagyank} samay ke saath ${b.loveNeed} build karta hai.`,
      `Open communication aur mutual respect rakhne se rishte mein gehra bharosa bana rehta hai.`,
    ];
    const moneyAndTiming = [
      `Late 20s ke baad ${bWord} ${bhagyank} financial stability badhata hai; ${m.blindSpot} se bachkar discipline rakhein.`,
      `Shubh din ${localDays.join(", ")} hain aur lucky colours ${localColours.join(", ")} hain.`,
    ];
    const remedies = Array.from(
      new Set([
        m.remedy,
        ...(isSame ? [] : [b.remedy]),
        `${localDays[0]} aur ${localDays[1] ?? localDays[0]} ko calm planning aur reflection ke liye use karein.`,
      ]),
    );
    const synthesis = isSame
      ? `${mCard} is chart par double focus dikhata hai—apni main craft ko bina bhatke master karne ka sanket.`
      : `${mCard} (${mWord} ${mulank}) aapki instant energy hai, aur ${bCard} (${bWord} ${bhagyank}) aapke long-term path ko dikhata hai.`;
    const faqs = [
      {
        question: `Mulank ${mulank} aur Bhagyank ${bhagyank} wale log kaise hote hain?`,
        answer: `Ank shastra ke anusaar Mulank ${mulank} aur Bhagyank ${bhagyank} ki jodi ${harmonyLabel} (${base.score}/100) yog hai. ${mShort} aur ${bShort} ko balance karke aap career, shadi aur rishton mein badi safalta paa sakte hain.`,
      },
      {
        question: `${mWord} ${mulank} aur ${bWord} ${bhagyank} ke liye best career kaunsa hai?`,
        answer: `${careerRoles.slice(0, 4).join(", ")} jaise fields mein aapki ${m.gift} khoob chalti hai.`,
      },
      {
        question: `${mWord} ${mulank} aur ${bWord} ${bhagyank} ki jodi, shadi aur lucky din kya hain?`,
        answer: `Compatibility score ${base.score}/100 (${harmonyLabel}) hai. Shubh din ${localDays.join(", ")} aur lucky colours ${localColours.join(", ")} hain.`,
      },
    ];
    const hinglishKeywords = [
      `mulank ${mulank} aur bhagyank ${bhagyank}`,
      `mulank ${mulank} bhagyank ${bhagyank} jodi`,
      `mulank ${mulank} aur bhagyank ${bhagyank} wale log kaise hote hain`,
      `mulank ${mulank} bhagyank ${bhagyank} shadi aur career`,
      `moolank ${mulank} bhagyank ${bhagyank} upay`,
      `${mShort.toLowerCase()} ${bShort.toLowerCase()} ank shastra`,
    ];
    return {
      ...base,
      title,
      description,
      keywords: hinglishKeywords,
      headline,
      archetypeTitle,
      mulankPlanet: mPlanet,
      bhagyankPlanet: bPlanet,
      harmonyLabel,
      summary,
      innerVsOuter,
      careerAlignment,
      careerRoles,
      loveDynamics,
      moneyAndTiming,
      remedies,
      luckyColours: localColours,
      luckyDays: localDays,
      tarotBridge: { ...base.tarotBridge, mulankCard: mCard, bhagyankCard: bCard, synthesis },
      faqs,
      updated: PAIRS_UPDATED,
    };
  }

  // Remaining regional Indian scripts (bn, te, ta, gu, kn, ml, pa, or, as):
  // Compose cleanly from 100% localized planets, innerDrive, destinyPull, gift, blindSpot,
  // careers, loveNeed, remedies, days, colours, and Tarot card names — zero raw English leaks!
  const archetypeTitle = isSame ? `${mShort} × ${mShort}` : `${mShort} × ${bShort}`;
  const pairTitleTail: Record<string, { full: string; short: string; meta: string }> = {
    bn: { full: "প্রেম, বিবাহ ও ক্যারিয়ার", short: "প্রেম ও ক্যারিয়ার", meta: "স্বভাব, প্রেম, বিবাহ, ক্যারিয়ার ও প্রতিকার জানুন" },
    te: { full: "ప్రేమ, వివాహం & కెరీర్", short: "ప్రేమ & కెరీర్", meta: "స్వభావం, ప్రేమ, వివాహం, కెరీర్ & పరిహారాలు చూడండి" },
    ta: { full: "காதல், திருமணம் & தொழில்", short: "காதல் & தொழில்", meta: "குணம், காதல், திருமணம், தொழில் & பரிகாரம் அறிக" },
    gu: { full: "પ્રેમ, લગ્ન અને કારકિર્દી", short: "પ્રેમ, કારકિર્દી", meta: "સ્વભાવ, પ્રેમ, લગ્ન, કારકિર્દી અને ઉપાય જાણો" },
    kn: { full: "ಪ್ರೀತಿ, ಮದುವೆ ಮತ್ತು ವೃತ್ತಿ", short: "ಪ್ರೀತಿ & ವೃತ್ತಿ", meta: "ಸ್ವಭಾವ, ಪ್ರೀತಿ, ಮದುವೆ, ವೃತ್ತಿ ಹಾಗೂ ಪರಿಹಾರ ಓದಿ" },
    ml: { full: "പ്രണയം, വിവാഹം & തൊഴിൽ", short: "പ്രണയം, തൊഴിൽ", meta: "സ്വഭാവം, പ്രണയം, വിവാഹം, തൊഴിൽ & പരിഹാരങ്ങൾ" },
    pa: { full: "ਪਿਆਰ, ਵਿਆਹ ਤੇ ਕਰੀਅਰ", short: "ਪਿਆਰ ਤੇ ਕਰੀਅਰ", meta: "ਸੁਭਾਅ, ਪਿਆਰ, ਵਿਆਹ, ਕਰੀਅਰ ਤੇ ਉਪਾਅ ਪੜ੍ਹੋ" },
    or: { full: "ପ୍ରେମ, ବିବାହ ଓ କ୍ୟାରିଅର", short: "ପ୍ରେମ ଓ କ୍ୟାରିଅର", meta: "ସ୍ୱଭାବ, ପ୍ରେମ, ବିବାହ, କ୍ୟାରିଅର ଓ ଉପାୟ ପଢ଼ନ୍ତୁ" },
    as: { full: "প্ৰেম, বিবাহ ও কেৰিয়াৰ", short: "প্ৰেম ও কেৰিয়াৰ", meta: "স্বভাৱ, প্ৰেম, বিবাহ, কেৰিয়াৰ ও প্ৰতিকাৰ জানক" },
  };
  const tail = pairTitleTail[lang] ?? pairTitleTail.bn;
  const fullPairTitle = `${mWord} ${mulank} ${bWord} ${bhagyank}: ${tail.full} (${base.score}/100)`;
  const midPairTitle = `${mWord} ${mulank} × ${bWord} ${bhagyank}: ${tail.short} (${base.score}%)`;
  const title =
    fullPairTitle.length <= 52
      ? fullPairTitle
      : midPairTitle.length <= 52
        ? midPairTitle
        : `${mWord} ${mulank} × ${bWord} ${bhagyank} (${base.score}/100): ${mShort} · ${bShort}`;
  const baseDesc = `${mWord} ${mulank} (${mPlanet}) × ${bWord} ${bhagyank} (${bPlanet}) — ${harmonyLabel} (${base.score}/100).`;
  const careerHint = careerRoles.slice(0, 2).join(", ");
  let description = `${baseDesc} ${tail.meta} (${localDays[0]}, ${localColours[0]}).`;
  if (description.length < 112) {
    description = `${baseDesc} ${tail.meta}: ${careerHint} · ${localDays[0]}.`;
  }
  if (description.length > 158) {
    const shorter = `${baseDesc} ${tail.meta}.`;
    if (shorter.length <= 158) {
      description = shorter;
    } else {
      const cut = description.slice(0, 158);
      const lastSpace = cut.lastIndexOf(" ");
      description = `${(lastSpace > 110 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s]+$/, "")}.`;
    }
  }
  const summary = `${mWord} ${mulank} (${mPlanet}): ${m.innerDrive}. ${bWord} ${bhagyank} (${bPlanet}): ${b.destinyPull}. (${harmonyLabel} · ${base.score}/100).`;
  const innerVsOuter = [
    `${mWord} ${mulank} (${mPlanet}): ${m.innerDrive} — ${m.gift}.`,
    `${bWord} ${bhagyank} (${bPlanet}): ${b.destinyPull} (${m.blindSpot}).`,
  ];
  const careerAlignment = [
    `${mShort} (${m.gift}) × ${bShort} (${b.destinyPull}): ${careerRoles.slice(0, 3).join(", ")}.`,
    `${localDays.join(" · ")} — ${b.careers.join(", ")}.`,
  ];
  const loveDynamics = [
    `${mWord} ${mulank}: ${m.loveNeed}.`,
    `${bWord} ${bhagyank}: ${b.loveNeed}.`,
  ];
  const moneyAndTiming = [
    `${bWord} ${bhagyank} (${bPlanet}): ${b.destinyPull} — ${m.blindSpot}.`,
    `${localDays.join(", ")} · ${localColours.join(", ")}.`,
  ];
  const remedies = Array.from(new Set([m.remedy, ...(isSame ? [] : [b.remedy])]));
  const synthesis = `${mCard} (${mWord} ${mulank}) × ${bCard} (${bWord} ${bhagyank}) — ${m.gift}.`;
  const faqs = [
    {
      question: `${mWord} ${mulank} × ${bWord} ${bhagyank} (${base.score}/100)?`,
      answer: `${harmonyLabel} (${base.score}/100). ${mPlanet}: ${m.innerDrive}. ${bPlanet}: ${b.destinyPull}.`,
    },
    {
      question: `${mWord} ${mulank} × ${bWord} ${bhagyank} — ${careerRoles.slice(0, 2).join(", ")}?`,
      answer: `${careerRoles.join(", ")}.`,
    },
    {
      question: `${localDays.join(", ")} · ${localColours.join(", ")}`,
      answer: `${localDays.join(", ")} — ${localColours.join(", ")}.`,
    },
  ];

  const regionalKeywordsMap: Record<string, string[]> = {
    bn: [
      `${mWord} ${mulank} ও ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} সংযোগ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} বিবাহ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ক্যারিয়ার`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} প্রতিকার`,
      `${mShort} ${bShort} সংখ্যাতত্ত্ব`,
    ],
    te: [
      `${mWord} ${mulank} మరియు ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} కలయిక`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} వివాహం`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} కెరీర్`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} పరిహారాలు`,
      `${mShort} ${bShort} సంఖ్యాశాస్త్రం`,
    ],
    ta: [
      `${mWord} ${mulank} மற்றும் ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} இணைப்பு`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} திருமணம்`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} தொழில்`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} பரிகாரம்`,
      `${mShort} ${bShort} எண் கணிதம்`,
    ],
    gu: [
      `${mWord} ${mulank} અને ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} સંયોગ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} લગ્ન`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} કારકિર્દી`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ઉપાય`,
      `${mShort} ${bShort} અંકશાસ્ત્ર`,
    ],
    kn: [
      `${mWord} ${mulank} ಮತ್ತು ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ಸಂಯೋಗ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ಮದುವೆ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ವೃತ್ತಿ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ಪರಿಹಾರ`,
      `${mShort} ${bShort} ಸಂಖ್ಯಾಶಾಸ್ತ್ರ`,
    ],
    ml: [
      `${mWord} ${mulank} ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} സംയോഗം`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} വിവാഹം`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} തൊഴിൽ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} പരിഹാരം`,
      `${mShort} ${bShort} സംഖ്യാശാസ്ത്രം`,
    ],
    pa: [
      `${mWord} ${mulank} ਅਤੇ ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ਸੰਯੋਗ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ਵਿਆਹ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ਕਰੀਅਰ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ਉਪਾਅ`,
      `${mShort} ${bShort} ਅੰਕ ਵਿਗਿਆਨ`,
    ],
    or: [
      `${mWord} ${mulank} ଓ ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ସଂଯୋଗ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ବିବାହ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} କ୍ୟାରିଅର`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} ଉପାୟ`,
      `${mShort} ${bShort} ଅଙ୍କଶାସ୍ତ୍ର`,
    ],
    as: [
      `${mWord} ${mulank} আৰু ${bWord} ${bhagyank}`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} সংযোগ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} বিবাহ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} কেৰিয়াৰ`,
      `${mWord} ${mulank} ${bWord} ${bhagyank} প্ৰতিকাৰ`,
      `${mShort} ${bShort} সংখ্যাশাস্ত্ৰ`,
    ],
  };

  return {
    ...base,
    title,
    description,
    keywords: regionalKeywordsMap[lang] ?? regionalKeywordsMap.bn,
    headline: `${mWord} ${mulank} ${bWord} ${bhagyank} ${({
      bn: "সংযোগ",
      te: "కలయిక",
      ta: "இணைப்பு",
      gu: "સંયોગ",
      kn: "ಸಂಯೋಗ",
      ml: "സംയോഗം",
      pa: "ਸੰਯੋਗ",
      or: "ସଂଯୋଗ",
      as: "সংযোগ",
    } as Record<string, string>)[lang] ?? "Combination"}`,
    archetypeTitle,
    mulankPlanet: mPlanet,
    bhagyankPlanet: bPlanet,
    harmonyLabel,
    summary,
    innerVsOuter,
    careerAlignment,
    careerRoles,
    loveDynamics,
    moneyAndTiming,
    remedies,
    luckyColours: localColours,
    luckyDays: localDays,
    tarotBridge: { ...base.tarotBridge, mulankCard: mCard, bhagyankCard: bCard, synthesis },
    faqs,
    updated: PAIRS_UPDATED,
  };
}


/** Editorial correction for the 8–3 pairing. Kept outside shared templates so the other 80 pair pages are unchanged. */
export function getLocalizedMulankBhagyankPair(mulank: number, bhagyank: number, lang: LocaleCode): MulankBhagyankProfile {
  const p = buildLocalizedMulankBhagyankPair(mulank, bhagyank, lang);
  if (mulank !== 8 || bhagyank !== 3) return p;
  const copy: Record<string, { summary: string; inner: string; career: string; love: string; money: string; faq: string }> = {
    en: {
      summary: "Mulank 8 (Saturn/Shani) describes a disciplined, patient and responsibility-led approach, while Bhagyank 3 (Jupiter/Guru) points to learning, communication and growth. The central theme is turning knowledge and ambition into lasting results. In the conventional natural planetary friendship framework, Saturn and Jupiter are neutral—not automatically enemies.",
      inner: "Bhagyank 3 describes a broader life direction shaped by learning, teaching and expansion. It does not take over at a fixed age; experience, choices and circumstances shape how these qualities develop.",
      career: "This pairing may suit work that combines structured execution with knowledge and communication, such as education, research, finance, administration, policy, consulting or publishing. Numerology cannot determine the right career; weigh your skills and interests.",
      love: "Commitment and communication both matter. Reliability is valuable, but make room for warmth, emotional expression and shared growth. These two numbers alone cannot predict marriage or relationship outcomes.",
      money: "There is no guaranteed financial turning age in this pairing. Use a realistic budget, build savings consistently and assess risks before making financial decisions.",
      faq: "It is generally described as a balanced pairing: Saturn and Jupiter are neutral in the conventional natural-friendship framework. This is a symbolic numerology interpretation, not a prediction or compatibility guarantee."
    },
    hi: {
      summary: "मूलांक 8 (शनि) दैनिक स्वभाव में अनुशासन, धैर्य और जिम्मेदारी का संकेत देता है, जबकि भाग्यांक 3 (गुरु) ज्ञान, संवाद और विस्तार से जुड़ा है। इस जोड़ी का मुख्य विषय ज्ञान और महत्वाकांक्षा को टिकाऊ परिणामों में बदलना है। पारंपरिक वैदिक नैसर्गिक ग्रह मैत्री में शनि और गुरु एक-दूसरे के प्रति सम माने जाते हैं, स्वतः शत्रु नहीं।",
      inner: "भाग्यांक 3 ज्ञान, शिक्षा और विकास से जुड़ी व्यापक जीवन-दिशा का प्रतीक है। इसके प्रभाव के लिए 28–34 वर्ष जैसी कोई निश्चित आयु निर्धारित नहीं है; अनुभव, निर्णय और परिस्थितियाँ विकास को आकार देते हैं।",
      career: "शिक्षा, शोध, वित्त, प्रशासन, नीति, परामर्श और प्रकाशन जैसे क्षेत्र अनुशासित कार्यशैली को ज्ञान व संवाद के साथ जोड़ सकते हैं। अंकशास्त्र अकेले सही करियर तय नहीं कर सकता; अपनी रुचि और कौशल भी देखें।",
      love: "रिश्तों में प्रतिबद्धता के साथ खुला संवाद जरूरी है। भरोसेमंद रहने के साथ अपनापन और भावनाएँ व्यक्त करने के लिए भी समय दें। केवल इन दो अंकों से विवाह या रिश्ते का परिणाम तय नहीं होता।",
      money: "इस जोड़ी के लिए आर्थिक स्थिरता की कोई निश्चित उम्र नहीं है। बजट बनाना, नियमित बचत और जोखिम समझकर निर्णय लेना अधिक उपयोगी है।",
      faq: "इसे सामान्यतः संतुलित जोड़ी कहा जा सकता है। पारंपरिक नैसर्गिक ग्रह मैत्री में शनि और गुरु सम माने जाते हैं। यह अंकशास्त्र की प्रतीकात्मक व्याख्या है, भविष्यवाणी या अनुकूलता की गारंटी नहीं।"
    },
    hinglish: {
      summary: "Mulank 8 (Shani) discipline, patience aur responsibility-led approach ko dikhata hai, jabki Bhagyank 3 (Guru) learning, communication aur growth se juda hai. Is pairing ka core theme knowledge aur ambition ko lasting results mein badalna hai. Conventional natural planetary friendship mein Shani aur Guru neutral maane jaate hain, automatic enemies nahi.",
      inner: "Bhagyank 3 learning, teaching aur growth se judi broader life direction batata hai. Iske liye 28–34 jaisi fixed age nahi hoti; experience, choices aur circumstances development ko shape karte hain.",
      career: "Education, research, finance, administration, policy, consulting aur publishing jaise fields structured execution ko knowledge aur communication se jod sakte hain. Numerology akeli career decide nahi karti—skills aur interests bhi dekhein.",
      love: "Relationship mein commitment ke saath open communication zaroori hai. Reliability ke saath warmth aur emotions express karne ki jagah bhi banayein. Sirf in do numbers se marriage outcome predict nahi hota.",
      money: "Is pairing ke liye koi guaranteed financial turning age nahi hai. Practical budget, regular saving aur risk ko samajhkar decisions lena zyada useful hai.",
      faq: "Isse generally balanced pairing maana ja sakta hai. Conventional natural planetary friendship mein Shani aur Guru neutral hain. Yeh symbolic numerology interpretation hai, prediction ya guarantee nahi."
    },
    mr: {
      summary: "मूलांक 8 (शनी) शिस्त, संयम आणि जबाबदारीची कार्यपद्धती दर्शवतो, तर भाग्यांक 3 (गुरू) ज्ञान, संवाद आणि विस्ताराशी जोडला जातो. ज्ञान व महत्त्वाकांक्षा यांना टिकाऊ परिणामांत रूपांतरित करणे हा या जोडीचा मुख्य विषय आहे. पारंपरिक नैसर्गिक ग्रह मैत्रीत शनी आणि गुरू परस्परांना सम मानले जातात; ते आपोआप शत्रू नाहीत.",
      inner: "भाग्यांक 3 ज्ञान, अध्यापन आणि विकासाशी संबंधित व्यापक जीवनदिशा दर्शवतो. त्यासाठी ठरावीक वय नसते; अनुभव, निर्णय आणि परिस्थिती विकासाला आकार देतात.",
      career: "शिक्षण, संशोधन, वित्त, प्रशासन, धोरण, सल्लागार सेवा आणि प्रकाशन यांसारखी क्षेत्रे शिस्तबद्ध अंमलबजावणीला ज्ञान व संवादाशी जोडू शकतात. करिअर निवडताना कौशल्ये आणि आवडीही महत्त्वाच्या आहेत.",
      love: "नात्यांत बांधिलकीसोबत मोकळा संवाद महत्त्वाचा आहे. विश्वासार्हतेबरोबर जिव्हाळा आणि भावना व्यक्त करण्यासाठीही वेळ द्या. केवळ या दोन अंकांवरून विवाहाचा परिणाम ठरत नाही.",
      money: "या जोडीसाठी आर्थिक स्थैर्याचे ठरावीक वय नाही. वास्तववादी बजेट, नियमित बचत आणि जोखीम समजून निर्णय घेणे अधिक उपयुक्त आहे.",
      faq: "ही जोडी सामान्यतः संतुलित मानली जाते. पारंपरिक नैसर्गिक ग्रह मैत्रीत शनी आणि गुरू सम आहेत. ही अंकशास्त्रातील प्रतीकात्मक मांडणी आहे, भविष्यवाणी किंवा हमी नाही."
    },
    bn: {
      summary: "মূলাঙ্ক ৮ (শনি) শৃঙ্খলা, ধৈর্য ও দায়িত্বশীল কাজের ধরন বোঝায়; ভাগ্যাঙ্ক ৩ (বৃহস্পতি) জ্ঞান, যোগাযোগ ও বিকাশের সঙ্গে যুক্ত। জ্ঞান ও উচ্চাকাঙ্ক্ষাকে দীর্ঘস্থায়ী ফলে রূপ দেওয়াই এই জুটির মূল ভাবনা। প্রচলিত প্রাকৃতিক গ্রহ-মৈত্রীতে শনি ও বৃহস্পতি পরস্পরের প্রতি নিরপেক্ষ—স্বয়ংক্রিয় শত্রু নয়।",
      inner: "ভাগ্যাঙ্ক ৩ শেখা, শিক্ষা দেওয়া ও বিকাশের বৃহত্তর জীবনদিশা বোঝায়। এর জন্য নির্দিষ্ট কোনো বয়স নেই; অভিজ্ঞতা, সিদ্ধান্ত ও পরিস্থিতি বিকাশকে প্রভাবিত করে।",
      career: "শিক্ষা, গবেষণা, অর্থনীতি, প্রশাসন, নীতি, পরামর্শ ও প্রকাশনার কাজে পরিকল্পিত বাস্তবায়নের সঙ্গে জ্ঞান ও যোগাযোগের সমন্বয় হতে পারে। শুধু সংখ্যাতত্ত্ব দিয়ে পেশা নির্ধারণ করা যায় না; দক্ষতা ও আগ্রহ বিবেচনা করুন।",
      love: "সম্পর্কে অঙ্গীকারের পাশাপাশি খোলামেলা যোগাযোগ জরুরি। নির্ভরযোগ্যতার সঙ্গে স্নেহ ও অনুভূতি প্রকাশের সুযোগ রাখুন। এই দুটি সংখ্যা একা বিবাহের ফল নির্ধারণ করে না।",
      money: "এই জুটির জন্য আর্থিক স্থিতির কোনো নির্দিষ্ট বয়স নেই। বাস্তবসম্মত বাজেট, নিয়মিত সঞ্চয় ও ঝুঁকি বুঝে সিদ্ধান্ত নেওয়া বেশি কার্যকর।",
      faq: "এই জুটিকে সাধারণত ভারসাম্যপূর্ণ বলা হয়। প্রচলিত প্রাকৃতিক গ্রহ-মৈত্রীতে শনি ও বৃহস্পতি নিরপেক্ষ। এটি সংখ্যাতত্ত্বের প্রতীকী ব্যাখ্যা, ভবিষ্যদ্বাণী বা নিশ্চয়তা নয়।"
    },
    te: {
      summary: "మూలాంకం 8 (శని) క్రమశిక్షణ, సహనం, బాధ్యతాయుతమైన పనితీరును సూచిస్తుంది; భాగ్యాంకం 3 (గురు) జ్ఞానం, సంభాషణ, అభివృద్ధితో ముడిపడి ఉంటుంది. జ్ఞానం మరియు ఆశయాలను నిలకడైన ఫలితాలుగా మార్చడం ఈ జోడీ ప్రధాన భావం. సంప్రదాయ సహజ గ్రహ మైత్రిలో శని, గురు పరస్పరం తటస్థం; స్వయంగా శత్రువులు కాదు.",
      inner: "భాగ్యాంకం 3 అభ్యాసం, బోధన, ఎదుగుదలతో కూడిన విస్తృత జీవన దిశను సూచిస్తుంది. దీనికి నిర్దిష్ట వయస్సు లేదు; అనుభవాలు, నిర్ణయాలు, పరిస్థితులు అభివృద్ధిని ప్రభావితం చేస్తాయి.",
      career: "విద్య, పరిశోధన, ఆర్థికం, పరిపాలన, విధాన రూపకల్పన, సలహా సేవలు, ప్రచురణ వంటి రంగాలు క్రమబద్ధమైన అమలును జ్ఞానం, సంభాషణతో కలుపుతాయి. వృత్తిని సంఖ్యాశాస్త్రం ఒక్కటే నిర్ణయించదు; నైపుణ్యాలు, ఆసక్తులను పరిగణించండి.",
      love: "సంబంధాల్లో నిబద్ధతతో పాటు స్పష్టమైన సంభాషణ అవసరం. నమ్మకంతో పాటు ఆప్యాయత, భావాలను వ్యక్తపరచడానికి స్థలం ఇవ్వండి. ఈ రెండు సంఖ్యలతో మాత్రమే వివాహ ఫలితాన్ని అంచనా వేయలేం.",
      money: "ఈ జోడీకి ఆర్థిక స్థిరత్వానికి నిర్దిష్ట వయస్సు లేదు. వాస్తవిక బడ్జెట్, క్రమమైన పొదుపు, ప్రమాదాలను అర్థం చేసుకుని నిర్ణయాలు తీసుకోవడం ముఖ్యం.",
      faq: "ఈ జోడీని సాధారణంగా సమతుల్యంగా భావిస్తారు. సంప్రదాయ సహజ గ్రహ మైత్రిలో శని, గురు తటస్థం. ఇది సంఖ్యాశాస్త్రంలోని ప్రతీకాత్మక వివరణ మాత్రమే; హామీ లేదా భవిష్యవాణి కాదు."
    },
    ta: {
      summary: "மூல எண் 8 (சனி) ஒழுக்கம், பொறுமை, பொறுப்புணர்வைக் குறிக்கிறது; விதி எண் 3 (குரு) அறிவு, தொடர்பு, வளர்ச்சியுடன் தொடர்புடையது. அறிவையும் இலட்சியத்தையும் நீடித்த பலன்களாக மாற்றுவதே இந்த இணைப்பின் மையக் கருத்து. பாரம்பரிய இயற்கைக் கிரக நட்பில் சனியும் குருவும் நடுநிலையானவர்கள்; தானாகவே எதிரிகள் அல்ல.",
      inner: "விதி எண் 3 கற்றல், கற்பித்தல், வளர்ச்சி சார்ந்த விரிவான வாழ்க்கைத் திசையைக் குறிக்கிறது. இதற்கு நிர்ணயிக்கப்பட்ட வயது இல்லை; அனுபவம், முடிவுகள், சூழ்நிலைகள் வளர்ச்சியை வடிவமைக்கின்றன.",
      career: "கல்வி, ஆராய்ச்சி, நிதி, நிர்வாகம், கொள்கை, ஆலோசனை, பதிப்பகம் போன்ற துறைகள் திட்டமிட்ட செயல்பாட்டையும் அறிவு மற்றும் தொடர்புத் திறனையும் இணைக்கலாம். எண் கணிதம் மட்டும் தொழிலைத் தீர்மானிக்காது; திறன்களையும் விருப்பங்களையும் மதிப்பிடுங்கள்.",
      love: "உறவில் உறுதிப்பாட்டுடன் திறந்த உரையாடலும் அவசியம். நம்பகத்தன்மையுடன் அன்பையும் உணர்வுகளையும் வெளிப்படுத்த இடமளியுங்கள். இந்த இரண்டு எண்கள் மட்டும் திருமண முடிவைக் கணிக்காது.",
      money: "இந்த இணைப்புக்கு நிதி நிலைத்தன்மை கிடைக்கும் என்று உறுதியான வயது எதுவும் இல்லை. நடைமுறை பட்ஜெட், தொடர்ச்சியான சேமிப்பு, அபாயத்தைப் புரிந்து முடிவெடுப்பது முக்கியம்.",
      faq: "இந்த இணைப்பு பொதுவாக சமநிலையானதாகக் கருதப்படுகிறது. பாரம்பரிய இயற்கைக் கிரக நட்பில் சனியும் குருவும் நடுநிலையானவர்கள். இது குறியீட்டு எண் கணித விளக்கம் மட்டுமே; கணிப்பு அல்லது உத்தரவாதம் அல்ல."
    },
    gu: {
      summary: "મૂળાંક 8 (શનિ) શિસ્ત, ધીરજ અને જવાબદારી દર્શાવે છે, જ્યારે ભાગ્યાંક 3 (ગુરુ) જ્ઞાન, સંવાદ અને વિકાસ સાથે જોડાય છે. જ્ઞાન અને મહત્ત્વાકાંક્ષાને લાંબા ગાળાનાં પરિણામોમાં ફેરવવું આ જોડાનો મુખ્ય વિચાર છે. પરંપરાગત કુદરતી ગ્રહ મૈત્રીમાં શનિ અને ગુરુ એકબીજા પ્રત્યે તટસ્થ છે; આપમેળે શત્રુ નથી.",
      inner: "ભાગ્યાંક 3 શીખવા, શીખવવા અને વિકાસની વ્યાપક જીવનદિશા દર્શાવે છે. તેના માટે કોઈ નિશ્ચિત ઉંમર નથી; અનુભવ, પસંદગીઓ અને પરિસ્થિતિઓ વિકાસ ઘડે છે.",
      career: "શિક્ષણ, સંશોધન, નાણાં, વહીવટ, નીતિ, સલાહકાર સેવા અને પ્રકાશન જેવા ક્ષેત્રો શિસ્તબદ્ધ અમલને જ્ઞાન તથા સંવાદ સાથે જોડે છે. માત્ર અંકશાસ્ત્રથી કારકિર્દી નક્કી થતી નથી; કુશળતા અને રસ પણ જુઓ.",
      love: "સંબંધોમાં પ્રતિબદ્ધતા સાથે ખુલ્લો સંવાદ જરૂરી છે. વિશ્વાસપાત્રતા ઉપરાંત હૂંફ અને લાગણીઓ વ્યક્ત કરવા જગ્યા આપો. આ બે અંક એકલા લગ્નનું પરિણામ નક્કી કરતા નથી.",
      money: "આ જોડા માટે નાણાકીય સ્થિરતાની કોઈ નિશ્ચિત ઉંમર નથી. વ્યવહારુ બજેટ, નિયમિત બચત અને જોખમ સમજીને નિર્ણય લેવો વધુ ઉપયોગી છે.",
      faq: "આ જોડાને સામાન્ય રીતે સંતુલિત માનવામાં આવે છે. પરંપરાગત કુદરતી ગ્રહ મૈત્રીમાં શનિ અને ગુરુ તટસ્થ છે. આ અંકશાસ્ત્રનું પ્રતીકાત્મક અર્થઘટન છે, આગાહી કે ખાતરી નથી."
    },
    kn: {
      summary: "ಮೂಲಾಂಕ 8 (ಶನಿ) ಶಿಸ್ತು, ತಾಳ್ಮೆ ಮತ್ತು ಜವಾಬ್ದಾರಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ; ಭಾಗ್ಯಾಂಕ 3 (ಗುರು) ಜ್ಞಾನ, ಸಂವಹನ ಮತ್ತು ಬೆಳವಣಿಗೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಜ್ಞಾನ ಮತ್ತು ಮಹತ್ವಾಕಾಂಕ್ಷೆಯನ್ನು ದೀರ್ಘಕಾಲಿಕ ಫಲಿತಾಂಶಗಳಾಗಿ ರೂಪಿಸುವುದು ಈ ಜೋಡಿಯ ಮುಖ್ಯ ಆಶಯ. ಸಾಂಪ್ರದಾಯಿಕ ನೈಸರ್ಗಿಕ ಗ್ರಹಮೈತ್ರಿಯಲ್ಲಿ ಶನಿ ಮತ್ತು ಗುರು ಪರಸ್ಪರ ತಟಸ್ಥರು; ಸ್ವಯಂ ಶತ್ರುಗಳಲ್ಲ.",
      inner: "ಭಾಗ್ಯಾಂಕ 3 ಕಲಿಕೆ, ಬೋಧನೆ ಮತ್ತು ಬೆಳವಣಿಗೆಯ ವಿಶಾಲ ಜೀವನದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಇದಕ್ಕೆ ನಿಗದಿತ ವಯಸ್ಸಿಲ್ಲ; ಅನುಭವ, ಆಯ್ಕೆಗಳು ಮತ್ತು ಸಂದರ್ಭಗಳು ಬೆಳವಣಿಗೆಯನ್ನು ರೂಪಿಸುತ್ತವೆ.",
      career: "ಶಿಕ್ಷಣ, ಸಂಶೋಧನೆ, ಹಣಕಾಸು, ಆಡಳಿತ, ನೀತಿ, ಸಲಹಾ ಸೇವೆ ಮತ್ತು ಪ್ರಕಟಣೆ ಕ್ಷೇತ್ರಗಳು ಕ್ರಮಬದ್ಧ ಕಾರ್ಯನಿರ್ವಹಣೆಯನ್ನು ಜ್ಞಾನ ಹಾಗೂ ಸಂವಹನದೊಂದಿಗೆ ಜೋಡಿಸಬಹುದು. ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಮಾತ್ರ ವೃತ್ತಿಯನ್ನು ನಿರ್ಧರಿಸುವುದಿಲ್ಲ; ಕೌಶಲ್ಯ ಮತ್ತು ಆಸಕ್ತಿಯನ್ನೂ ಪರಿಗಣಿಸಿ.",
      love: "ಸಂಬಂಧಗಳಲ್ಲಿ ಬದ್ಧತೆಯ ಜೊತೆಗೆ ಮುಕ್ತ ಸಂವಹನ ಮುಖ್ಯ. ನಂಬಿಕೆಗೆ ಜೊತೆಗೆ ಆತ್ಮೀಯತೆ ಮತ್ತು ಭಾವನೆಗಳನ್ನು ವ್ಯಕ್ತಪಡಿಸಲು ಅವಕಾಶ ನೀಡಿ. ಈ ಎರಡು ಸಂಖ್ಯೆಗಳು ಮಾತ್ರ ವಿವಾಹದ ಫಲಿತಾಂಶವನ್ನು ನಿರ್ಧರಿಸುವುದಿಲ್ಲ.",
      money: "ಈ ಜೋಡಿಗೆ ಆರ್ಥಿಕ ಸ್ಥಿರತೆಯ ಖಚಿತ ವಯಸ್ಸಿಲ್ಲ. ವಾಸ್ತವಿಕ ಬಜೆಟ್, ನಿಯಮಿತ ಉಳಿತಾಯ ಮತ್ತು ಅಪಾಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ನಿರ್ಧಾರ ಮಾಡುವುದು ಉತ್ತಮ.",
      faq: "ಈ ಜೋಡಿಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಸಮತೋಲಿತವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ಸಾಂಪ್ರದಾಯಿಕ ನೈಸರ್ಗಿಕ ಗ್ರಹಮೈತ್ರಿಯಲ್ಲಿ ಶನಿ ಮತ್ತು ಗುರು ತಟಸ್ಥರು. ಇದು ಸಂಖ್ಯಾಶಾಸ್ತ್ರದ ಸಾಂಕೇತಿಕ ವಿವರಣೆ ಮಾತ್ರ; ಭವಿಷ್ಯವಾಣಿ ಅಥವಾ ಖಾತರಿ ಅಲ್ಲ."
    },
    ml: {
      summary: "മൂലാങ്കം 8 (ശനി) അച്ചടക്കം, ക്ഷമ, ഉത്തരവാദിത്തം എന്നിവയെ സൂചിപ്പിക്കുന്നു; ഭാഗ്യാങ്കം 3 (ഗുരു) അറിവ്, ആശയവിനിമയം, വളർച്ച എന്നിവയുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു. അറിവിനെയും ലക്ഷ്യബോധത്തെയും നിലനിൽക്കുന്ന നേട്ടങ്ങളാക്കി മാറ്റുന്നതാണ് ഈ കൂട്ടിന്റെ മുഖ്യ ആശയം. പരമ്പരാഗത സ്വാഭാവിക ഗ്രഹസൗഹൃദത്തിൽ ശനിയും ഗുരുവും പരസ്പരം നിഷ്പക്ഷരാണ്; സ്വതവേ ശത്രുക്കളല്ല.",
      inner: "ഭാഗ്യാങ്കം 3 പഠനം, അധ്യാപനം, വളർച്ച എന്നിവയുമായി ബന്ധപ്പെട്ട വിശാലമായ ജീവിതദിശയെ സൂചിപ്പിക്കുന്നു. ഇതിന് നിശ്ചിത പ്രായമില്ല; അനുഭവങ്ങളും തീരുമാനങ്ങളും സാഹചര്യങ്ങളും വളർച്ചയെ രൂപപ്പെടുത്തുന്നു.",
      career: "വിദ്യാഭ്യാസം, ഗവേഷണം, ധനകാര്യം, ഭരണനിർവഹണം, നയരൂപീകരണം, ഉപദേശം, പ്രസിദ്ധീകരണം തുടങ്ങിയ മേഖലകൾ ക്രമബദ്ധമായ പ്രവർത്തനത്തെ അറിവും ആശയവിനിമയവും ചേർത്ത് ഉപയോഗിക്കാം. സംഖ്യാശാസ്ത്രം മാത്രം തൊഴിൽ തീരുമാനിക്കില്ല; കഴിവുകളും താൽപര്യങ്ങളും പരിഗണിക്കുക.",
      love: "ബന്ധങ്ങളിൽ പ്രതിബദ്ധതയ്‌ക്കൊപ്പം തുറന്ന ആശയവിനിമയവും പ്രധാനമാണ്. വിശ്വാസ്യതയ്‌ക്കൊപ്പം സ്നേഹവും വികാരപ്രകടനവും വളരാൻ ഇടം നൽകുക. ഈ രണ്ട് സംഖ്യകൾ മാത്രം വിവാഹഫലം പ്രവചിക്കില്ല.",
      money: "ഈ കൂട്ടിന് സാമ്പത്തിക സ്ഥിരത ഉറപ്പാകുന്ന നിശ്ചിത പ്രായമില്ല. യാഥാർഥ്യബോധമുള്ള ബജറ്റ്, സ്ഥിരമായ സമ്പാദ്യം, അപകടസാധ്യത മനസ്സിലാക്കിയുള്ള തീരുമാനങ്ങൾ എന്നിവയാണ് പ്രധാനം.",
      faq: "ഈ കൂട്ടിനെ പൊതുവെ സന്തുലിതമായി കണക്കാക്കുന്നു. പരമ്പരാഗത സ്വാഭാവിക ഗ്രഹസൗഹൃദത്തിൽ ശനിയും ഗുരുവും നിഷ്പക്ഷരാണ്. ഇത് സംഖ്യാശാസ്ത്രത്തിലെ പ്രതീകാത്മക വ്യാഖ്യാനമാണ്; പ്രവചനമോ ഉറപ്പോ അല്ല."
    },
    pa: {
      summary: "ਮੂਲਾਂਕ 8 (ਸ਼ਨੀ) ਅਨੁਸ਼ਾਸਨ, ਧੀਰਜ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀ ਦਰਸਾਉਂਦਾ ਹੈ, ਜਦਕਿ ਭਾਗਾਂਕ 3 (ਗੁਰੂ) ਗਿਆਨ, ਸੰਚਾਰ ਅਤੇ ਵਿਕਾਸ ਨਾਲ ਜੁੜਿਆ ਹੈ। ਗਿਆਨ ਅਤੇ ਮਹੱਤਵਾਕਾਂਖਾ ਨੂੰ ਟਿਕਾਊ ਨਤੀਜਿਆਂ ਵਿੱਚ ਬਦਲਣਾ ਇਸ ਜੋੜ ਦਾ ਮੁੱਖ ਵਿਚਾਰ ਹੈ। ਰਵਾਇਤੀ ਕੁਦਰਤੀ ਗ੍ਰਹਿ ਮਿੱਤਰਤਾ ਵਿੱਚ ਸ਼ਨੀ ਅਤੇ ਗੁਰੂ ਇੱਕ-ਦੂਜੇ ਲਈ ਨਿਰਪੱਖ ਹਨ, ਆਪਣੇ ਆਪ ਵੈਰੀ ਨਹੀਂ।",
      inner: "ਭਾਗਾਂਕ 3 ਸਿੱਖਣ, ਸਿਖਾਉਣ ਅਤੇ ਵਿਕਾਸ ਨਾਲ ਜੁੜੀ ਵੱਡੀ ਜੀਵਨ-ਦਿਸ਼ਾ ਦਰਸਾਉਂਦਾ ਹੈ। ਇਸ ਲਈ ਕੋਈ ਨਿਰਧਾਰਤ ਉਮਰ ਨਹੀਂ; ਤਜਰਬੇ, ਚੋਣਾਂ ਅਤੇ ਹਾਲਾਤ ਵਿਕਾਸ ਨੂੰ ਰੂਪ ਦਿੰਦੇ ਹਨ।",
      career: "ਸਿੱਖਿਆ, ਖੋਜ, ਵਿੱਤ, ਪ੍ਰਸ਼ਾਸਨ, ਨੀਤੀ, ਸਲਾਹਕਾਰੀ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਵਰਗੇ ਖੇਤਰ ਯੋਜਨਾਬੱਧ ਕੰਮ ਨੂੰ ਗਿਆਨ ਅਤੇ ਸੰਚਾਰ ਨਾਲ ਜੋੜ ਸਕਦੇ ਹਨ। ਅੰਕ-ਵਿਗਿਆਨ ਇਕੱਲਾ ਕਰੀਅਰ ਨਹੀਂ ਚੁਣਦਾ; ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਵੀ ਵੇਖੋ।",
      love: "ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਵਚਨਬੱਧਤਾ ਦੇ ਨਾਲ ਖੁੱਲ੍ਹਾ ਸੰਚਾਰ ਜ਼ਰੂਰੀ ਹੈ। ਭਰੋਸੇਯੋਗਤਾ ਦੇ ਨਾਲ ਪਿਆਰ ਅਤੇ ਜਜ਼ਬਾਤ ਸਾਂਝੇ ਕਰਨ ਲਈ ਵੀ ਥਾਂ ਰੱਖੋ। ਇਹ ਦੋ ਅੰਕ ਇਕੱਲੇ ਵਿਆਹ ਦਾ ਨਤੀਜਾ ਨਹੀਂ ਦੱਸਦੇ।",
      money: "ਇਸ ਜੋੜ ਲਈ ਆਰਥਿਕ ਸਥਿਰਤਾ ਦੀ ਕੋਈ ਪੱਕੀ ਉਮਰ ਨਹੀਂ। ਹਕੀਕਤੀ ਬਜਟ, ਲਗਾਤਾਰ ਬਚਤ ਅਤੇ ਜੋਖਮ ਸਮਝ ਕੇ ਫੈਸਲੇ ਕਰਨਾ ਵਧੇਰੇ ਲਾਭਕਾਰੀ ਹੈ।",
      faq: "ਇਸ ਜੋੜ ਨੂੰ ਆਮ ਤੌਰ ’ਤੇ ਸੰਤੁਲਿਤ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ। ਰਵਾਇਤੀ ਕੁਦਰਤੀ ਗ੍ਰਹਿ ਮਿੱਤਰਤਾ ਵਿੱਚ ਸ਼ਨੀ ਅਤੇ ਗੁਰੂ ਨਿਰਪੱਖ ਹਨ। ਇਹ ਅੰਕ-ਵਿਗਿਆਨ ਦੀ ਪ੍ਰਤੀਕਾਤਮਕ ਵਿਆਖਿਆ ਹੈ, ਭਵਿੱਖਬਾਣੀ ਜਾਂ ਗਾਰੰਟੀ ਨਹੀਂ।"
    },
    or: {
      summary: "ମୂଳାଙ୍କ ୮ (ଶନି) ଶୃଙ୍ଖଳା, ଧୈର୍ଯ୍ୟ ଓ ଦାୟିତ୍ୱକୁ ସୂଚାଏ; ଭାଗ୍ୟାଙ୍କ ୩ (ଗୁରୁ) ଜ୍ଞାନ, ଯୋଗାଯୋଗ ଓ ବିକାଶ ସହ ଜଡ଼ିତ। ଜ୍ଞାନ ଓ ଆକାଂକ୍ଷାକୁ ଦୀର୍ଘସ୍ଥାୟୀ ଫଳରେ ପରିଣତ କରିବା ଏହି ଯୋଡ଼ିର ମୁଖ୍ୟ ଭାବନା। ପାରମ୍ପରିକ ପ୍ରାକୃତିକ ଗ୍ରହ ମୈତ୍ରୀରେ ଶନି ଓ ଗୁରୁ ପରସ୍ପର ପ୍ରତି ନିରପେକ୍ଷ; ସ୍ୱତଃ ଶତ୍ରୁ ନୁହନ୍ତି।",
      inner: "ଭାଗ୍ୟାଙ୍କ ୩ ଶିକ୍ଷା, ଶିଖାଇବା ଓ ବିକାଶ ସହ ଜଡ଼ିତ ବ୍ୟାପକ ଜୀବନଦିଗକୁ ସୂଚାଏ। ଏଥିପାଇଁ ନିର୍ଦ୍ଦିଷ୍ଟ ବୟସ ନାହିଁ; ଅଭିଜ୍ଞତା, ନିଷ୍ପତ୍ତି ଓ ପରିସ୍ଥିତି ବିକାଶକୁ ଗଢ଼େ।",
      career: "ଶିକ୍ଷା, ଗବେଷଣା, ଅର୍ଥ, ପ୍ରଶାସନ, ନୀତି, ପରାମର୍ଶ ଓ ପ୍ରକାଶନ ଭଳି କ୍ଷେତ୍ର ଶୃଙ୍ଖଳିତ କାର୍ଯ୍ୟକୁ ଜ୍ଞାନ ଓ ଯୋଗାଯୋଗ ସହ ଯୋଡ଼ିପାରେ। କେବଳ ଅଙ୍କଶାସ୍ତ୍ର କ୍ୟାରିଅର ନିର୍ଣ୍ଣୟ କରେନାହିଁ; ଦକ୍ଷତା ଓ ରୁଚିକୁ ମଧ୍ୟ ଦେଖନ୍ତୁ।",
      love: "ସମ୍ପର୍କରେ ପ୍ରତିବଦ୍ଧତା ସହ ଖୋଲା ଆଲୋଚନା ଆବଶ୍ୟକ। ଭରସାଯୋଗ୍ୟତା ସହ ସ୍ନେହ ଓ ଭାବନା ପ୍ରକାଶ ପାଇଁ ସ୍ଥାନ ରଖନ୍ତୁ। ଏହି ଦୁଇ ଅଙ୍କ ମାତ୍ରରୁ ବିବାହର ଫଳ ଜଣାଯାଏନାହିଁ।",
      money: "ଏହି ଯୋଡ଼ି ପାଇଁ ଆର୍ଥିକ ସ୍ଥିରତାର କୌଣସି ନିଶ୍ଚିତ ବୟସ ନାହିଁ। ବାସ୍ତବ ବଜେଟ୍, ନିୟମିତ ସଞ୍ଚୟ ଓ ବିପଦ ବୁଝି ନିଷ୍ପତ୍ତି ନେବା ଉପଯୋଗୀ।",
      faq: "ଏହି ଯୋଡ଼ିକୁ ସାଧାରଣତଃ ସନ୍ତୁଳିତ ବୋଲି ଧରାଯାଏ। ପାରମ୍ପରିକ ପ୍ରାକୃତିକ ଗ୍ରହ ମୈତ୍ରୀରେ ଶନି ଓ ଗୁରୁ ନିରପେକ୍ଷ। ଏହା ଅଙ୍କଶାସ୍ତ୍ରର ପ୍ରତୀକାତ୍ମକ ବ୍ୟାଖ୍ୟା, ଭବିଷ୍ୟବାଣୀ କିମ୍ବା ନିଶ୍ଚୟତା ନୁହେଁ।"
    },
    as: {
      summary: "মূলাংক ৮ (শনি)য়ে অনুশাসন, ধৈৰ্য আৰু দায়িত্বশীল কৰ্মপদ্ধতি সূচায়; ভাগ্যাংক ৩ (গুৰু) জ্ঞান, যোগাযোগ আৰু বিকাশৰ সৈতে জড়িত। জ্ঞান আৰু উচ্চাকাংক্ষাক স্থায়ী ফললৈ ৰূপান্তৰ কৰাই এই যুটীৰ মূল ভাবনা। পৰম্পৰাগত প্ৰাকৃতিক গ্ৰহ-মিত্ৰতাত শনি আৰু গুৰু পৰস্পৰৰ প্ৰতি নিৰপেক্ষ, স্বয়ংক্ৰিয় শত্ৰু নহয়।",
      inner: "ভাগ্যাংক ৩-য়ে শিক্ষা, শিকোৱা আৰু বিকাশৰ সৈতে জড়িত বহল জীৱনদিশ সূচায়। ইয়াৰ বাবে কোনো নিৰ্দিষ্ট বয়স নাই; অভিজ্ঞতা, সিদ্ধান্ত আৰু পৰিস্থিতিয়ে বিকাশ গঢ়ে।",
      career: "শিক্ষা, গৱেষণা, বিত্ত, প্ৰশাসন, নীতি, পৰামৰ্শ আৰু প্ৰকাশনৰ দৰে ক্ষেত্ৰত শৃংখলাবদ্ধ কামৰ সৈতে জ্ঞান আৰু যোগাযোগৰ সমন্বয় ঘটিব পাৰে। কেৱল সংখ্যাশাস্ত্ৰই পেছা নিৰ্ধাৰণ নকৰে; দক্ষতা আৰু আগ্ৰহো বিবেচনা কৰক।",
      love: "সম্পৰ্কত প্ৰতিশ্ৰুতিৰ লগতে মুকলি যোগাযোগ জৰুৰী। বিশ্বাসযোগ্যতাৰ সৈতে মৰম আৰু অনুভূতি প্ৰকাশৰো স্থান ৰাখক। এই দুটা সংখ্যাই অকলে বিবাহৰ ফল নিৰ্ধাৰণ নকৰে।",
      money: "এই যুটীৰ বাবে আৰ্থিক স্থিৰতাৰ কোনো নিৰ্দিষ্ট বয়স নাই। বাস্তৱসন্মত বাজেট, নিয়মীয়া সঞ্চয় আৰু বিপদ বুজি সিদ্ধান্ত লোৱাটো অধিক উপযোগী।",
      faq: "এই যুটীক সাধাৰণতে সন্তুলিত বুলি ধৰা হয়। পৰম্পৰাগত প্ৰাকৃতিক গ্ৰহ-মিত্ৰতাত শনি আৰু গুৰু নিৰপেক্ষ। এয়া সংখ্যাশাস্ত্ৰৰ প্ৰতীকী ব্যাখ্যা, ভৱিষ্যদ্বাণী বা নিশ্চয়তা নহয়।"
    }
  };
  const c = copy[lang] ?? copy.en;
  return {
    ...p,
    harmony: "balanced",
    harmonyLabel: lang === "en" ? "Balanced Neutrality" : p.harmonyLabel,
    score: 78,
    archetypeTitle: lang === "en" ? "Disciplined Growth" : p.archetypeTitle,
    summary: c.summary,
    innerVsOuter: [p.innerVsOuter[0], c.inner],
    careerAlignment: [c.career, "Use practical evidence, skills and personal circumstances when choosing opportunities."],
    loveDynamics: [c.love, "Compatibility depends on the people, communication and shared expectations—not these two numbers alone."],
    moneyAndTiming: [c.money, p.moneyAndTiming[1] ?? ""],
    faqs: p.faqs.map((f, i) => i === 0 ? { question: f.question, answer: c.faq } : f),
    title: lang === "en" ? "Mulank 8 and Bhagyank 3: Meaning, Career, Love & Compatibility | AstroFree" : p.title,
    headline: lang === "en" ? "Mulank 8 and Bhagyank 3: Meaning, Personality, Career & Love" : p.headline,
    keywords: lang === "en" ? ["mulank 8 and bhagyank 3", "mulank 8 bhagyank 3 combination", "mulank 8 and bhagyank 3 meaning", "mulank 8 and bhagyank 3 career", "mulank 8 and bhagyank 3 love life", "mulank 8 and bhagyank 3 compatibility", "bhagyank 3 mulank 8"] : p.keywords,
    description: lang === "en" ? "Discover the meaning of Mulank 8 and Bhagyank 3. Explore Saturn and Jupiter influences, personality, career, relationships, compatibility and practical guidance." : p.description,
  };
}
