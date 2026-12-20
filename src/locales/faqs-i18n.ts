import type { LocaleCode } from "./types";
import type { TarotPage, YesNo } from "@/data/tarot";
import type { TarotCombinationProfile } from "@/data/tarot-combinations";
import type { MulankPage } from "@/data/mulank";
import type { NumerologyPage } from "@/data/numerology";
import {
  getLocalizedArcana,
  getLocalizedCardNameBySlug,
  getLocalizedElement,
  getLocalizedPlanet,
  getLocalizedSuit,
} from "./card-terms";

export interface LocalizedFaqItem {
  question: string;
  answer: string;
}

type NonEnLocale = Exclude<LocaleCode, "en">;
type LMap<T = string> = Record<NonEnLocale, T>;

const YES_NO_VERDICT_LABEL: Record<YesNo, LMap> = {
  yes: {
    hi: "हां (Yes)",
    hinglish: "Yes (Haan)",
    bn: "হ্যাঁ (Yes)",
    te: "అవును (Yes)",
    mr: "होय (Yes)",
    ta: "ஆம் (Yes)",
    gu: "હા (Yes)",
    kn: "ಹೌದು (Yes)",
    ml: "അതെ (Yes)",
    pa: "ਹਾਂ (Yes)",
    or: "ହଁ (Yes)",
    as: "হয় (Yes)",
  },
  no: {
    hi: "ना (No)",
    hinglish: "No (Nahi)",
    bn: "না (No)",
    te: "కాదు (No)",
    mr: "नाही (No)",
    ta: "இல்லை (No)",
    gu: "ના (No)",
    kn: "ಇಲ್ಲ (No)",
    ml: "ഇല്ല (No)",
    pa: "ਨਾਂਹ (No)",
    or: "ନା (No)",
    as: "নহয় (No)",
  },
  maybe: {
    hi: "शायद / स्थिति पर निर्भर (Maybe)",
    hinglish: "Maybe (Condition par depend)",
    bn: "হয়তো / শর্তসাপেক্ষ (Maybe)",
    te: "బహుశా / పరిస్థితులపై ఆధారం (Maybe)",
    mr: "कदाचित / परिस्थितीवर अवलंबून (Maybe)",
    ta: "இருக்கலாம் / சூழ்நிலையைப் பொறுத்தது (Maybe)",
    gu: "કદાચ / પરિસ્થિતિ પર આધારિત (Maybe)",
    kn: "ಬಹುಶಃ / ಸಂದರ್ಭವನ್ನು ಅವಲಂಬಿಸಿದೆ (Maybe)",
    ml: "ഒരുപക്ഷേ / സാഹചര്യം അനുസരിച്ച് (Maybe)",
    pa: "ਸ਼ਾਇਦ / ਹਾਲਾਤਾਂ 'ਤੇ ਨਿਰਭਰ (Maybe)",
    or: "ହୁଏତ / ପରିସ୍ଥିତି ଉପରେ ନିର୍ଭର (Maybe)",
    as: "হয়তো / পৰিস্থিতিৰ ওপৰত নিৰ্ভৰ (Maybe)",
  },
};

export function getLocalizedTarotCardFaqs(
  page: TarotPage,
  lang: LocaleCode,
  locCopy?: {
    uprightKeywords: string[];
    reversedKeywords: string[];
    upright?: string[];
    reversed?: string[];
    love?: string[];
    career?: string[];
    yesNoText?: string;
    yesNoReversedText?: string;
    overview?: string[];
  },
): LocalizedFaqItem[] {
  if (lang === "en") return page.faqs;
  const name = getLocalizedCardNameBySlug(page.slug, page.name, lang);
  const arcana = getLocalizedArcana(page.arcana, lang);
  const suit = page.suit ? getLocalizedSuit(page.suit, lang) : "";
  const element = getLocalizedElement(page.element, lang);
  const planet = getLocalizedPlanet(page.planet, lang);
  const verdict = YES_NO_VERDICT_LABEL[page.yesNo][lang];
  const revVerdict = YES_NO_VERDICT_LABEL[page.yesNoReversed][lang];
  const upKw = locCopy?.uprightKeywords?.length ? locCopy.uprightKeywords : page.uprightKeywords;
  const revKw = locCopy?.reversedKeywords?.length ? locCopy.reversedKeywords : page.reversedKeywords;
  const group = suit ? `${arcana} · ${suit}` : arcana;

  const builders: Record<NonEnLocale, () => LocalizedFaqItem[]> = {
    hi: () => [
      {
        question: `${name} टैरो कार्ड का सीधा और उल्टा अर्थ क्या है?`,
        answer: `${name} (${group}) जब सीधा (Upright) आता है तो यह सकारात्मक अवसर, स्पष्टता और प्रगति का संकेत देता है। उल्टा (Reversed) आने पर यह रुकावट, भीतर झांकने की जरूरत या धैर्य रखने की सलाह देता है।`,
      },
      {
        question: `क्या ${name} हां या ना (Yes/No) टैरो रीडिंग में शुभ है?`,
        answer: `हां/ना टैरो रीडिंग में सीधा ${name} सामान्यतः "${verdict}" का संकेत देता है, जबकि उल्टा कार्ड आने पर निर्णय लेने से पहले परिस्थितियों को दोबारा परखना बेहतर होता है।`,
      },
      {
        question: `प्रेम और करियर में ${name} कार्ड क्या संकेत देता है?`,
        answer: `प्रेम और रिश्तों में यह कार्ड ईमानदार संवाद और भावनात्मक समझ पर ध्यान देने को कहता है। करियर और धन के मामलों में यह सोच-समझकर अगले कदम की योजना बनाने का मार्गदर्शन देता है।`,
      },
      {
        question: `${name} कार्ड का तत्व और ग्रह संबंध क्या है?`,
        answer: `${name} का संबंध ${element} तत्व और ${planet} से है, जो इसकी ऊर्जा, गति और मुख्य जीवन पाठ को दर्शाता है।`,
      },
      {
        question: `${name} उल्टा (Reversed) आने पर हां या ना व मुख्य शब्द क्या हैं?`,
        answer: `${name} उल्टा आने पर हां/ना रीडिंग में "${revVerdict}" संकेत देता है। प्रमुख शब्द: ${revKw.slice(0, 4).join(", ")} (सीधा: ${upKw.slice(0, 3).join(", ")})।`,
      },
    ],
    hinglish: () => [
      {
        question: `${name} tarot card ka upright aur reversed meaning kya hai?`,
        answer: `${name} (${group}) upright aane par clear progress aur naye maukon ka sanket deta hai. Reversed aane par yeh rukaawat, self-reflection aur thoda dhairya rakhne ki salah deta hai.`,
      },
      {
        question: `Yes or No tarot mein ${name} ka kya matlab hota hai?`,
        answer: `Yes/No reading mein upright ${name} card ka jhukav "${verdict}" ki taraf hota hai, jabki reversed position par decision lene se pehle facts check karna behtar rehta hai.`,
      },
      {
        question: `Love aur career ke liye ${name} card kaisa signal deta hai?`,
        answer: `Love life mein yeh honest communication aur emotional balance par dhyan dene ko kehta hai. Career aur money mein yeh steady planning aur smart action ka sanket hai.`,
      },
      {
        question: `${name} kis element aur planet se juda hai?`,
        answer: `${name} ${element} element aur ${planet} energy se juda card hai, jo iski speed aur core guidance dikhata hai.`,
      },
      {
        question: `${name} reversed keywords aur Yes/No verdict kya hai?`,
        answer: `Reversed ${name} Yes or No mein "${revVerdict}" lean karta hai. Reversed keywords: ${revKw.slice(0, 4).join(", ")} (Upright: ${upKw.slice(0, 3).join(", ")}).`,
      },
    ],
    bn: () => [
      {
        question: `${name} ট্যারো কার্ডের সোজা ও উল্টো অর্থ কী?`,
        answer: `${name} (${group}) সোজা (Upright) অবস্থায় এলে অগ্রগতি ও ইতিবাচক সম্ভাবনার ইঙ্গিত দেয়। উল্টো (Reversed) হলে সাময়িক বাধা, আত্মবিশ্লেষণ ও ধৈর্য ধরার পরামর্শ দেয়।`,
      },
      {
        question: `হ্যাঁ বা না (Yes/No) ট্যারো রিডিংয়ে ${name} কী নির্দেশ করে?`,
        answer: `হ্যাঁ/না রিডিংয়ে সোজা ${name} সাধারণত "${verdict}" ইঙ্গিত দেয়, আর উল্টো কার্ড এলে চূড়ান্ত সিদ্ধান্ত নেওয়ার আগে পরিস্থিতি পুনরায় যাচাই করা ভালো।`,
      },
      {
        question: `প্রেম ও ক্যারিয়ারে ${name} কার্ডের অর্থ কী?`,
        answer: `সম্পর্কের ক্ষেত্রে এটি স্পষ্ট যোগাযোগ ও আবেগীয় ভারসাম্যের বার্তা দেয়। ক্যারিয়ার ও অর্থে এটি পরিকল্পিত পদক্ষেপ নেওয়ার নির্দেশ দেয়।`,
      },
      {
        question: `${name} কার্ডের তত্ত্ব ও গ্রহ কী?`,
        answer: `${name} ${element} তত্ত্ব এবং ${planet}-এর সঙ্গে যুক্ত, যা এই কার্ডের মূল শক্তি নির্ধারণ করে।`,
      },
    ],
    te: () => [
      {
        question: `${name} టారో కార్డ్ నిలువు మరియు తలకిందుల అర్థం ఏమిటి?`,
        answer: `${name} (${group}) నిలువుగా (Upright) వచ్చినప్పుడు సానుకూల పురోగతిని సూచిస్తుంది. తలకిందులుగా (Reversed) వచ్చినప్పుడు ఆలస్యం, ఆత్మపరిశీలన మరియు ఓపిక అవసరమని చెబుతుంది.`,
      },
      {
        question: `అవును లేదా కాదు (Yes/No) రీడింగ్‌లో ${name} ఏమి చెబుతుంది?`,
        answer: `Yes/No రీడింగ్‌లో నిలువు ${name} సాధారణంగా "${verdict}" సూచిస్తుంది; తలకిందుల స్థితిలో నిర్ణయం తీసుకునే ముందు మరోసారి ఆలోచించడం మంచిది.`,
      },
      {
        question: `ప్రేమ మరియు కెరీర్ విషయంలో ${name} అర్థం ఏమిటి?`,
        answer: `ప్రేమలో స్పష్టమైన సంభాషణ మరియు భావోద్వేగ సమతుల్యతను సూచిస్తుంది. కెరీర్ మరియు ఆర్థిక విషయాల్లో స్థిరమైన ప్రణాళికతో ముందుకు సాగాలని చెబుతుంది.`,
      },
      {
        question: `${name} కార్డ్ తత్వం మరియు గ్రహం ఏమిటి?`,
        answer: `${name} కార్డ్ ${element} తత్వం మరియు ${planet} ప్రభావంతో అనుసంధానమై ఉంటుంది.`,
      },
    ],
    mr: () => [
      {
        question: `${name} टॅरो कार्डचा सरळ आणि उलटा अर्थ काय आहे?`,
        answer: `${name} (${group}) सरळ (Upright) आल्यास सकारात्मक प्रगती आणि स्पष्ट संधी दर्शवतो. उलटा (Reversed) आल्यास तात्पुरता अडथळा, आत्मचिंतन आणि संयम ठेवण्याचा सल्ला देतो.`,
      },
      {
        question: `होय किंवा नाही (Yes/No) टॅरो वाचनात ${name} काय संकेत देतो?`,
        answer: `होय/नाही वाचनात सरळ ${name} मुख्यतः "${verdict}" असे उत्तर दर्शवतो, तर उलट्या स्थितीत कोणताही निर्णय घेण्यापूर्वी परिस्थिती नीट तपासणे योग्य ठरते.`,
      },
      {
        question: `प्रेम आणि करिअरसाठी ${name} कार्डचा अर्थ काय?`,
        answer: `नातेसंबंधांत हे कार्ड मोकळा संवाद आणि भावनिक समतोल राखण्याचे सूचन करते. करिअर व आर्थिक निर्णयांमध्ये विचारपूर्वक पुढचे पाऊल उचलण्याचा संदेश देते.`,
      },
      {
        question: `${name} कार्डचे तत्त्व आणि ग्रह कोणते आहेत?`,
        answer: `${name} कार्ड ${element} तत्त्व आणि ${planet} यांच्याशी जोडलेले आहे.`,
      },
    ],
    ta: () => [
      {
        question: `${name} டாரோட் அட்டையின் நேர் மற்றும் தலைகீழ் பொருள் என்ன?`,
        answer: `${name} (${group}) நேராக (Upright) வரும்போது முன்னேற்றத்தையும் தெளிவான வாய்ப்பையும் குறிக்கிறது. தலைகீழாக (Reversed) வரும்போது தாமதம் மற்றும் பொறுமையுடன் சிந்திக்க வேண்டியதை உணர்த்துகிறது.`,
      },
      {
        question: `ஆம் அல்லது இல்லை (Yes/No) வாசிப்பில் ${name} என்ன பதில் தருகிறது?`,
        answer: `Yes/No வாசிப்பில் நேர் நிலை ${name} பொதுவாக "${verdict}" என்பதைக் காட்டுகிறது; தலைகீழ் நிலையில் முடிவெடுக்கும் முன் சூழலை மீண்டும் சரிபார்ப்பது நல்லது.`,
      },
      {
        question: `காதல் மற்றும் தொழிலில் ${name} அட்டையின் பலன் என்ன?`,
        answer: `உறவுகளில் வெளிப்படையான உரையாடலையும் மன சமநிலையையும் வலியுறுத்துகிறது. தொழில் மற்றும் நிதியில் திட்டமிட்ட செயல்பாட்டைக் குறிக்கிறது.`,
      },
      {
        question: page.planet.startsWith("Elemental")
          ? `${name} அட்டையின் பூதத் தன்மை என்ன?`
          : `${name} அட்டையின் பூதத் தன்மை மற்றும் கிரகம் எது?`,
        answer: page.planet.startsWith("Elemental")
          ? `${name} அட்டை ${element} தன்மையுடன் தொடர்புடையது.`
          : `${name} அட்டை ${element} தன்மை மற்றும் ${planet} கிரகத்துடன் தொடர்புடையது.`,
      },
      {
        question: `${name} தலைகீழ் (Reversed) ஆம் அல்லது இல்லை அர்த்தம் என்ன?`,
        answer: `தலைகீழ் ${name} ஆம்/இல்லை வாசிப்பில் "${revVerdict}" என உணர்த்துகிறது (${revKw.slice(0, 3).join(", ")}).`,
      },
    ],
    gu: () => [
      {
        question: `${name} ટેરો કાર્ડનો સીધો અને ઊંધો અર્થ શું થાય છે?`,
        answer: `${name} (${group}) સીધું (Upright) આવે ત્યારે સકારાત્મક પ્રગતિ અને સ્પષ્ટ તક દર્શાવે છે. ઊંધું (Reversed) આવે ત્યારે અવરોધ, આત્મચિંતન અને ધીરજ રાખવાની સલાહ આપે છે.`,
      },
      {
        question: `હા કે ના (Yes/No) ટેરો રીડિંગમાં ${name} શું સૂચવે છે?`,
        answer: `હા/ના રીડિંગમાં સીધું ${name} સામાન્ય રીતે "${verdict}" દર્શાવે છે, જ્યારે ઊંધી સ્થિતિમાં નિર્ણય લેતા પહેલા પરિસ્થિતિ ચકાસવી જરૂરી છે.`,
      },
      {
        question: `પ્રેમ અને કારકિર્દીમાં ${name} કાર્ડ શું સંકેત આપે છે?`,
        answer: `સંબંધોમાં આ કાર્ડ સ્પષ્ટ વાતચીત અને ભાવનાત્મક સંતુલન સૂચવે છે. કારકિર્દી અને નાણાંમાં સમજદારીપૂર્વક આગળ વધવાનું માર્ગદર્શન આપે છે.`,
      },
      {
        question: `${name} કાર્ડનું તત્વ અને ગ્રહ કયું છે?`,
        answer: `${name} કાર્ડ ${element} તત્વ અને ${planet} સાથે જોડાયેલું છે.`,
      },
    ],
    kn: () => [
      {
        question: `${name} ಟ್ಯಾರೋ ಕಾರ್ಡ್‌ನ ನೇರ ಮತ್ತು ತಲೆಕೆಳಗಾದ ಅರ್ಥವೇನು?`,
        answer: `${name} (${group}) ನೇರವಾಗಿ (Upright) ಬಂದಾಗ ಸಕಾರಾತ್ಮಕ ಪ್ರಗತಿ ಮತ್ತು ಸ್ಪಷ್ಟ ಅವಕಾಶವನ್ನು ಸೂಚಿಸುತ್ತದೆ. ತಲೆಕೆಳಗಾಗಿ (Reversed) ಬಂದಾಗ ತಾತ್ಕಾಲಿಕ ಅಡೆತಡೆ ಮತ್ತು ತಾಳ್ಮೆಯಿಂದ ಯೋಚಿಸುವ ಅಗತ್ಯವನ್ನು ತೋರಿಸುತ್ತದೆ.`,
      },
      {
        question: `ಹೌದು ಅಥವಾ ಇಲ್ಲ (Yes/No) ಓದುವಿಕೆಯಲ್ಲಿ ${name} ಏನು ಹೇಳುತ್ತದೆ?`,
        answer: `Yes/No ಓದುವಿಕೆಯಲ್ಲಿ ನೇರ ${name} ಸಾಮಾನ್ಯವಾಗಿ "${verdict}" ಸೂಚಿಸುತ್ತದೆ; ತಲೆಕೆಳಗಾದಾಗ ನಿರ್ಧಾರಕ್ಕೂ ಮುನ್ನ ಪರಿಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.`,
      },
      {
        question: `ಪ್ರೀತಿ ಮತ್ತು ವೃತ್ತಿಯಲ್ಲಿ ${name} ಕಾರ್ಡ್‌ನ ಅರ್ಥವೇನು?`,
        answer: `ಸಂಬಂಧಗಳಲ್ಲಿ ಮುಕ್ತ ಸಂವಾದ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಸಮತೋಲನವನ್ನು ಸೂಚಿಸುತ್ತದೆ. ವೃತ್ತಿ ಮತ್ತು ಆರ್ಥಿಕತೆಯಲ್ಲಿ ಯೋಜಿತ ಹೆಜ್ಜೆ ಇಡಲು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.`,
      },
      {
        question: `${name} ಕಾರ್ಡ್‌ನ ತತ್ವ ಮತ್ತು ಗ್ರಹ ಯಾವುದು?`,
        answer: `${name} ಕಾರ್ಡ್ ${element} ತತ್ವ ಮತ್ತು ${planet} ಜೊತೆ ಸಂಬಂಧ ಹೊಂದಿದೆ.`,
      },
    ],
    ml: () => [
      {
        question: `${name} ടാരോ കാർഡിന്റെ നേരെയുള്ളതും തലതിരിഞ്ഞതുമായ അർത്ഥമെന്ത്?`,
        answer: `${name} (${group}) നേരെയായി (Upright) വരുമ്പോൾ പുരോഗതിയും വ്യക്തതയും സൂചിപ്പിക്കുന്നു. തലതിരിഞ്ഞ് (Reversed) വരുമ്പോൾ ക്ഷമയും ആത്മപരിശോധനയും ആവശ്യമാണെന്ന് ഓർമ്മിപ്പിക്കുന്നു.`,
      },
      {
        question: `അതെ അല്ലെങ്കിൽ ഇല്ല (Yes/No) റീഡിംഗിൽ ${name} എന്ത് സൂചിപ്പിക്കുന്നു?`,
        answer: `Yes/No റീഡിംഗിൽ നേരെയുള്ള ${name} പൊതുവെ "${verdict}" നൽകുന്നു; തലതിരിഞ്ഞാൽ തീരുമാനമെടുക്കും മുമ്പ് സാഹചര്യം വീണ്ടും പരിശോധിക്കുക.`,
      },
      {
        question: `പ്രണയത്തിലും തൊഴിലിലും ${name} കാർഡ് എന്താണ് പറയുന്നത്?`,
        answer: `ബന്ധങ്ങളിൽ സത്യസന്ധമായ ആശയവിനിമയവും സന്തുലിതാവസ്ഥയും സൂചിപ്പിക്കുന്നു. തൊഴിലിലും സാമ്പത്തിക കാര്യങ്ങളിലും ആസൂത്രിതമായ നീക്കം നിർദ്ദേശിക്കുന്നു.`,
      },
      {
        question: `${name} കാർഡിന്റെ തത്വവും ഗ്രഹവും ഏതാണ്?`,
        answer: `${name} കാർഡ് ${element} തത്വവും ${planet} ഉം ആയി ബന്ധപ്പെട്ടിരിക്കുന്നു.`,
      },
    ],
    pa: () => [
      {
        question: `${name} ਟੈਰੋ ਕਾਰਡ ਦਾ ਸਿੱਧਾ ਅਤੇ ਉਲਟਾ ਅਰਥ ਕੀ ਹੈ?`,
        answer: `${name} (${group}) ਸਿੱਧਾ (Upright) ਆਉਣ 'ਤੇ ਤਰੱਕੀ ਅਤੇ ਸਪਸ਼ਟ ਮੌਕੇ ਦਰਸਾਉਂਦਾ ਹੈ। ਉਲਟਾ (Reversed) ਆਉਣ 'ਤੇ ਰੁਕਾਵਟ, ਆਤਮ-ਚਿੰਤਨ ਅਤੇ ਸਬਰ ਰੱਖਣ ਦੀ ਸਲਾਹ ਦਿੰਦਾ ਹੈ।`,
      },
      {
        question: `ਹਾਂ ਜਾਂ ਨਾਂਹ (Yes/No) ਰੀਡਿੰਗ ਵਿੱਚ ${name} ਦਾ ਕੀ ਸੰਕੇਤ ਹੈ?`,
        answer: `ਹਾਂ/ਨਾਂਹ ਰੀਡਿੰਗ ਵਿੱਚ ਸਿੱਧਾ ${name} ਆਮ ਤੌਰ 'ਤੇ "${verdict}" ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ, ਜਦਕਿ ਉਲਟਾ ਕਾਰਡ ਫੈਸਲੇ ਤੋਂ ਪਹਿਲਾਂ ਹਾਲਾਤ ਜਾਂਚਣ ਲਈ ਕਹਿੰਦਾ ਹੈ।`,
      },
      {
        question: `ਪਿਆਰ ਅਤੇ ਕਰੀਅਰ ਲਈ ${name} ਕਾਰਡ ਕੀ ਦੱਸਦਾ ਹੈ?`,
        answer: `ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਇਹ ਸਾਫ਼ ਗੱਲਬਾਤ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ ਦੀ ਸਲਾਹ ਦਿੰਦਾ ਹੈ। ਕਰੀਅਰ ਅਤੇ ਪੈਸੇ ਵਿੱਚ ਸੋਚ-ਸਮਝ ਕੇ ਕਦਮ ਵਧਾਉਣ ਦਾ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ।`,
      },
      {
        question: `${name} ਕਾਰਡ ਦਾ ਤੱਤ ਅਤੇ ਗ੍ਰਹਿ ਕਿਹੜਾ ਹੈ?`,
        answer: `${name} ਕਾਰਡ ${element} ਤੱਤ ਅਤੇ ${planet} ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ।`,
      },
    ],
    or: () => [
      {
        question: `${name} ଟ୍ୟାରୋ କାର୍ଡର ସିଧା ଏବଂ ଓଲଟା ଅର୍ଥ କ'ଣ?`,
        answer: `${name} (${group}) ସିଧା (Upright) ଆସିଲେ ଉନ୍ନତି ଓ ସ୍ପଷ୍ଟ ସୁଯୋଗକୁ ସୂଚାଏ। ଓଲଟା (Reversed) ଆସିଲେ ଅସ୍ଥାୟୀ ବାଧା ଏବଂ ଧୈର୍ଯ୍ୟ ଧରିବାର ସଙ୍କେତ ଦିଏ।`,
      },
      {
        question: `ହଁ କିମ୍ବା ନା (Yes/No) ରିଡିଂରେ ${name} କ'ଣ ସୂଚାଏ?`,
        answer: `ହଁ/ନା ରିଡିଂରେ ସିଧା ${name} ସାଧାରଣତଃ "${verdict}" ଦର୍ଶାଏ, ଏବଂ ଓଲଟା ସ୍ଥିତିରେ ନିଷ୍ପତ୍ତି ନେବା ପୂର୍ବରୁ ପରିସ୍ଥିତି ଯାଞ୍ଚ କରିବା ଉଚିତ।`,
      },
      {
        question: `ପ୍ରେମ ଏବଂ କ୍ୟାରିଅରରେ ${name} କାର୍ଡର ସଙ୍କେତ କ'ଣ?`,
        answer: `ସମ୍ପର୍କରେ ସ୍ପଷ୍ଟ କଥାବାର୍ତ୍ତା ଓ ଭାବନାତ୍ମକ ସନ୍ତୁଳନ ଉପରେ ଧ୍ୟାନ ଦେବାକୁ କହେ। କ୍ୟାରିଅର ଓ ଅର୍ଥରେ ସୁଚିନ୍ତିତ ପଦକ୍ଷେପ ନେବାର ମାର୍ଗଦର୍ଶନ ଦିଏ।`,
      },
      {
        question: `${name} କାର୍ଡର ତତ୍ତ୍ୱ ଏବଂ ଗ୍ରହ କ'ଣ?`,
        answer: `${name} କାର୍ଡ ${element} ତତ୍ତ୍ୱ ଏବଂ ${planet} ସହିତ ଜଡ଼ିତ।`,
      },
    ],
    as: () => [
      {
        question: `${name} টেৰো কাৰ্ডৰ পোনে পোনে আৰু ওলোটা অৰ্থ কি?`,
        answer: `${name} (${group}) পোনে পোনে (Upright) আহিলে উন্নতি আৰু স্পষ্ট সুযোগৰ ইংগিত দিয়ে। ওলোটা (Reversed) আহিলে সাময়িক বাধা আৰু ধৈৰ্য ধৰাৰ পৰামৰ্শ দিয়ে।`,
      },
      {
        question: `হয় বা নহয় (Yes/No) ৰিডিঙত ${name} কাৰ্ডে কি বুজায়?`,
        answer: `হয়/নহয় ৰিডিঙত পোনে পোনে ${name} সাধাৰণতে "${verdict}" ইংগিত দিয়ে; ওলোটা অৱস্থাত সিদ্ধান্ত লোৱাৰ আগতে পৰিস্থিতি পুনৰ পৰীক্ষা কৰা ভাল।`,
      },
      {
        question: `প্ৰেম আৰু কেৰিয়াৰত ${name} কাৰ্ডৰ অৰ্থ কি?`,
        answer: `সম্পৰ্কত স্পষ্ট যোগাযোগ আৰু ভাৱনাৰ ভাৰসাম্য ৰাখিবলৈ কয়। কেৰিয়াৰ আৰু অৰ্থত পৰিকল্পিত পদক্ষেপ লোৱাৰ দিশ দেখুৱায়।`,
      },
      {
        question: `${name} কাৰ্ডৰ তত্ত্ব আৰু গ্ৰহ কি?`,
        answer: `${name} কাৰ্ড ${element} তত্ত্ব আৰু ${planet}-ৰ সৈতে জড়িত।`,
      },
    ],
  };

  const base = builders[lang]();
  if (!locCopy?.upright?.[0]) return base;
  return base.map((item, idx) => {
    if (idx === 0 && locCopy.upright?.[0] && locCopy.reversed?.[0]) {
      return { question: item.question, answer: `${locCopy.upright[0]} ${locCopy.reversed[0]}` };
    }
    if (idx === 1 && locCopy.yesNoText) {
      return { question: item.question, answer: locCopy.yesNoText };
    }
    if (idx === 2 && locCopy.love?.[0] && locCopy.career?.[0]) {
      return { question: item.question, answer: `${locCopy.love[0]} ${locCopy.career[0]}` };
    }
    if (idx === 3 && locCopy.overview?.[0]) {
      return { question: item.question, answer: `${locCopy.overview[0]} (${element} · ${planet})` };
    }
    if (idx === 4 && locCopy.yesNoReversedText) {
      return { question: item.question, answer: locCopy.yesNoReversedText };
    }
    return item;
  });
}

export function getLocalizedTarotComboFaqs(
  combo: TarotCombinationProfile,
  lang: LocaleCode,
): LocalizedFaqItem[] {
  if (lang === "en") return combo.faqs;
  const a = getLocalizedCardNameBySlug(combo.cardASlug, combo.cardA.name, lang);
  const b = getLocalizedCardNameBySlug(combo.cardBSlug, combo.cardB.name, lang);
  const verdict = YES_NO_VERDICT_LABEL[combo.yesNoCombined.verdict][lang];

  const builders: Record<NonEnLocale, () => LocalizedFaqItem[]> = {
    hi: () => [
      {
        question: `टैरो रीडिंग में ${a} और ${b} एक साथ आने का क्या अर्थ है?`,
        answer: `${a} और ${b} का संयोग स्थिति के मुख्य कारण और उसके संभावित परिणाम को एक साथ जोड़कर दिखाता है। दोनों कार्ड मिलकर स्पष्ट करते हैं कि अभी किस दिशा में सावधानी या पहल की जरूरत है।`,
      },
      {
        question: `हां या ना (Yes/No) में ${a} + ${b} का उत्तर क्या होता है?`,
        answer: `यदि दोनों कार्ड सीधे हों तो ${a} और ${b} की जोड़ी सामान्यतः "${verdict}" की ओर संकेत करती है। उल्टा कार्ड आने पर समय और व्यावहारिक पहलुओं को देखकर फैसला लें।`,
      },
      {
        question: `प्रेम और करियर में ${a} और ${b} क्या संदेश देते हैं?`,
        answer: `प्रेम में यह जोड़ी रिश्ते की सच्ची भावना और संवाद की दिशा बताती है, जबकि करियर में यह बताती है कि आपकी वर्तमान मेहनत आगे किस नतीजे तक पहुंचेगी।`,
      },
    ],
    hinglish: () => [
      {
        question: `Tarot reading mein ${a} aur ${b} ek saath aane ka kya matlab hai?`,
        answer: `${a} aur ${b} ka combination current situation aur uske aage ke outcome ko jodkar dikhata hai. Yeh batata hai ki aapko kis direction mein action ya patience rakhna chahiye.`,
      },
      {
        question: `Yes or No mein ${a} + ${b} ka kya jawab hota hai?`,
        answer: `Dono cards upright hon toh ${a} + ${b} aksar "${verdict}" ka signal dete hain. Reversed hone par decision lene se pehle practical details verify karein.`,
      },
      {
        question: `Love aur career mein ${a} + ${b} kya batate hain?`,
        answer: `Love life mein yeh relationship ki clarity aur feelings samjhata hai, jabki career mein aapki mehnat ka aage ka result dikhata hai.`,
      },
    ],
    bn: () => [
      {
        question: `ট্যারো রিডিংয়ে ${a} এবং ${b} একসাথে এলে কী বোঝায়?`,
        answer: `${a} ও ${b}-এর যুগল বর্তমান পরিস্থিতির মূল শক্তি এবং তার পরবর্তী ফলাফল একসাথে তুলে ধরে।`,
      },
      {
        question: `হ্যাঁ বা না (Yes/No) প্রশ্নে ${a} + ${b} কী উত্তর দেয়?`,
        answer: `দুটি কার্ডই সোজা থাকলে ${a} ও ${b} সাধারণত "${verdict}" নির্দেশ করে; উল্টো হলে আরও তথ্য যাচাই করে এগোনো উচিত।`,
      },
      {
        question: `প্রেম ও ক্যারিয়ারে ${a} এবং ${b}-এর অর্থ কী?`,
        answer: `সম্পর্কে এটি পারস্পরিক বোঝাপড়া ও দিকনির্দেশ স্পষ্ট করে এবং কর্মক্ষেত্রে কাজের ফল ও সঠিক সময় সম্পর্কে ধারণা দেয়।`,
      },
    ],
    te: () => [
      {
        question: `టారో రీడింగ్‌లో ${a} మరియు ${b} కలిసి వస్తే అర్థం ఏమిటి?`,
        answer: `${a} మరియు ${b} కలయిక ప్రస్తుత పరిస్థితి మరియు దాని తదుపరి ఫలితాన్ని స్పష్టంగా చూపిస్తుంది.`,
      },
      {
        question: `Yes/No రీడింగ్‌లో ${a} + ${b} ఫలితం ఏమిటి?`,
        answer: `రెండు కార్డులు నిలువుగా ఉంటే ${a} + ${b} సాధారణంగా "${verdict}" సూచిస్తుంది.`,
      },
      {
        question: `ప్రేమ మరియు కెరీర్‌లో ${a} మరియు ${b} ఏమి చెబుతాయి?`,
        answer: `ప్రేమలో స్పష్టమైన భావాలను, కెరీర్‌లో మీ ప్రయత్నాల దిశను ఈ జంట చూపిస్తుంది.`,
      },
    ],
    mr: () => [
      {
        question: `टॅरो वाचनात ${a} आणि ${b} एकत्र आल्यास काय अर्थ होतो?`,
        answer: `${a} आणि ${b} ही युती सध्याची परिस्थिती आणि तिचा पुढील परिणाम एकत्रितपणे दाखवते, ज्यामुळे निर्णय घेणे सोपे होते.`,
      },
      {
        question: `होय किंवा नाही (Yes/No) वाचनात ${a} + ${b} काय उत्तर देतात?`,
        answer: `दोन्ही कार्डे सरळ असल्यास ${a} + ${b} बहुधा "${verdict}" दर्शवतात; उलट्या स्थितीत थोडा वेळ थांबून विचार करा.`,
      },
      {
        question: `प्रेम आणि करिअरसाठी ${a} आणि ${b} काय सांगतात?`,
        answer: `नातेसंबंधात ही युती खरी भावना आणि संवादाची दिशा दाखवते, तर करिअरमध्ये पुढील प्रगतीचा अंदाज देते.`,
      },
    ],
    ta: () => [
      {
        question: `டாரோட் வாசிப்பில் ${a} மற்றும் ${b} சேர்ந்து வந்தால் என்ன அர்த்தம்?`,
        answer: `${a} மற்றும் ${b} இணைந்து தற்போதைய சூழலையும் அதன் அடுத்த கட்ட விளைவையும் தெளிவாகக் காட்டுகின்றன.`,
      },
      {
        question: `Yes/No வாசிப்பில் ${a} + ${b} என்ன பதில் தருகிறது?`,
        answer: `இரு அட்டைகளும் நேராக இருந்தால் ${a} + ${b} பொதுவாக "${verdict}" என்பதைக் குறிக்கிறது.`,
      },
      {
        question: `காதல் மற்றும் தொழிலில் ${a} + ${b} தரும் வழிகாட்டுதல் என்ன?`,
        answer: `உறவில் புரிதலையும் தொழிலில் அடுத்த சரியான படியையும் இந்த இணைப்பு காட்டுகிறது.`,
      },
    ],
    gu: () => [
      {
        question: `ટેરો રીડિંગમાં ${a} અને ${b} સાથે આવે ત્યારે શું અર્થ થાય?`,
        answer: `${a} અને ${b} ની જોડી વર્તમાન પરિસ્થિતિ અને તેના આવનારા પરિણામને સ્પષ્ટ રીતે જોડીને બતાવે છે.`,
      },
      {
        question: `હા કે ના (Yes/No) માં ${a} + ${b} શું સંકેત આપે છે?`,
        answer: `જો બંને કાર્ડ સીધા હોય તો ${a} + ${b} સામાન્ય રીતે "${verdict}" સૂચવે છે.`,
      },
      {
        question: `પ્રેમ અને કારકિર્દીમાં ${a} અને ${b} શું દર્શાવે છે?`,
        answer: `સંબંધોમાં સ્પષ્ટતા અને કારકિર્દીમાં તમારા પ્રયાસોની દિશા આ જોડી બતાવે છે.`,
      },
    ],
    kn: () => [
      {
        question: `ಟ್ಯಾರೋ ಓದುವಿಕೆಯಲ್ಲಿ ${a} ಮತ್ತು ${b} ಒಟ್ಟಿಗೆ ಬಂದರೆ ಅರ್ಥವೇನು?`,
        answer: `${a} ಮತ್ತು ${b} ಜೋಡಿಯು ಪ್ರಸ್ತುತ ಪರಿಸ್ಥಿತಿ ಮತ್ತು ಮುಂದಿನ ಫಲಿತಾಂಶವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸುತ್ತದೆ.`,
      },
      {
        question: `Yes/No ಪ್ರಶ್ನೆಯಲ್ಲಿ ${a} + ${b} ಏನು ಹೇಳುತ್ತದೆ?`,
        answer: `ಎರಡೂ ಕಾರ್ಡ್‌ಗಳು ನೇರವಾಗಿದ್ದರೆ ${a} + ${b} ಸಾಮಾನ್ಯವಾಗಿ "${verdict}" ಸೂಚಿಸುತ್ತದೆ.`,
      },
      {
        question: `ಪ್ರೀತಿ ಮತ್ತು ವೃತ್ತಿಯಲ್ಲಿ ${a} ಮತ್ತು ${b} ಏನು ತಿಳಿಸುತ್ತವೆ?`,
        answer: `ಸಂಬಂಧದಲ್ಲಿ ಸ್ಪಷ್ಟ ಸಂವಾದ ಮತ್ತು ವೃತ್ತಿಯಲ್ಲಿ ಮುಂದಿನ ದಿಕ್ಕನ್ನು ಈ ಜೋಡಿ ತೋರಿಸುತ್ತದೆ.`,
      },
    ],
    ml: () => [
      {
        question: `ടാരോ റീഡിംഗിൽ ${a} ഉം ${b} ഉം ഒരുമിച്ച് വന്നാൽ എന്താണ് അർത്ഥം?`,
        answer: `${a} ഉം ${b} ഉം ചേർന്നുള്ള സംയോജനം ഇപ്പോഴത്തെ സാഹചര്യത്തെയും വരാനിരിക്കുന്ന ഫലത്തെയും വ്യക്തമായി കാണിക്കുന്നു.`,
      },
      {
        question: `Yes/No ചോദ്യത്തിൽ ${a} + ${b} എന്ത് ഉത്തരം നൽകുന്നു?`,
        answer: `രണ്ട് കാർഡുകളും നേരെയാണെങ്കിൽ ${a} + ${b} പൊതുവെ "${verdict}" സൂചിപ്പിക്കുന്നു.`,
      },
      {
        question: `പ്രണയത്തിലും തൊഴിലിലും ${a} + ${b} എന്ത് സന്ദേശം നൽകുന്നു?`,
        answer: `ബന്ധങ്ങളിൽ വ്യക്തതയും തൊഴിലിൽ അടുത്ത ശരിയായ നീക്കവും ഈ സംയോജനം സൂചിപ്പിക്കുന്നു.`,
      },
    ],
    pa: () => [
      {
        question: `ਟੈਰੋ ਰੀਡਿੰਗ ਵਿੱਚ ${a} ਅਤੇ ${b} ਇਕੱਠੇ ਆਉਣ ਦਾ ਕੀ ਅਰਥ ਹੈ?`,
        answer: `${a} ਅਤੇ ${b} ਦਾ ਮੇਲ ਮੌਜੂਦਾ ਹਾਲਾਤ ਅਤੇ ਆਉਣ ਵਾਲੇ ਨਤੀਜੇ ਨੂੰ ਸਪਸ਼ਟ ਰੂਪ ਵਿੱਚ ਜੋੜ ਕੇ ਦਿਖਾਉਂਦਾ ਹੈ।`,
      },
      {
        question: `ਹਾਂ ਜਾਂ ਨਾਂਹ (Yes/No) ਵਿੱਚ ${a} + ${b} ਕੀ ਜਵਾਬ ਦਿੰਦਾ ਹੈ?`,
        answer: `ਜੇ ਦੋਵੇਂ ਕਾਰਡ ਸਿੱਧੇ ਹੋਣ ਤਾਂ ${a} + ${b} ਆਮ ਤੌਰ 'ਤੇ "${verdict}" ਦਾ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ।`,
      },
      {
        question: `ਪਿਆਰ ਅਤੇ ਕਰੀਅਰ ਵਿੱਚ ${a} ਅਤੇ ${b} ਕੀ ਦੱਸਦੇ ਹਨ?`,
        answer: `ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਇਹ ਸਾਫ਼ ਸਮਝ ਅਤੇ ਕਰੀਅਰ ਵਿੱਚ ਤੁਹਾਡੀ ਮਿਹਨਤ ਦੇ ਅਗਲੇ ਨਤੀਜੇ ਨੂੰ ਦਿਖਾਉਂਦਾ ਹੈ।`,
      },
    ],
    or: () => [
      {
        question: `ଟ୍ୟାରୋ ରିଡିଂରେ ${a} ଏବଂ ${b} ଏକାଠି ଆସିଲେ କ'ଣ ଅର୍ଥ ହୁଏ?`,
        answer: `${a} ଓ ${b} ର ସଂଯୋଗ ବର୍ତ୍ତମାନର ପରିସ୍ଥିତି ଏବଂ ଆଗାମୀ ଫଳାଫଳକୁ ସ୍ପଷ୍ଟ ଭାବେ ଦେଖାଏ।`,
      },
      {
        question: `ହଁ କିମ୍ବା ନା (Yes/No) ରେ ${a} + ${b} କ'ଣ ସୂଚାଏ?`,
        answer: `ଉଭୟ କାର୍ଡ ସିଧା ଥିଲେ ${a} + ${b} ସାଧାରଣତଃ "${verdict}" ସୂଚାଏ।`,
      },
      {
        question: `ପ୍ରେମ ଓ କ୍ୟାରିଅରରେ ${a} ଏବଂ ${b} କ'ଣ ବୁଝାଏ?`,
        answer: `ସମ୍ପର୍କରେ ସ୍ପଷ୍ଟତା ଏବଂ କ୍ୟାରିଅରରେ ପରବର୍ତ୍ତୀ ସଠିକ୍ ପଦକ୍ଷେପ ବିଷୟରେ ମାର୍ଗଦର୍ଶନ ଦିଏ।`,
      },
    ],
    as: () => [
      {
        question: `টেৰো ৰিডিঙত ${a} আৰু ${b} একেলগে আহিলে কি বুজায়?`,
        answer: `${a} আৰু ${b}-ৰ সংযোগে বৰ্তমান পৰিস্থিতি আৰু ইয়াৰ পৰৱৰ্তী ফলাফল একেলগে স্পষ্টকৈ দেখুৱায়।`,
      },
      {
        question: `হয় বা নহয় (Yes/No) ত ${a} + ${b} কি উত্তৰ দিয়ে?`,
        answer: `দুয়োখন কাৰ্ড পোনে পোনে থাকিলে ${a} + ${b} সাধাৰণতে "${verdict}" বুজায়।`,
      },
      {
        question: `প্ৰেম আৰু কেৰিয়াৰত ${a} আৰু ${b} কি ইংগিত দিয়ে?`,
        answer: `সম্পৰ্কত বুজাবুজি আৰু কেৰিয়াৰত সঠিক পৰৱৰ্তী পদক্ষেপৰ দিশ দেখুৱায়।`,
      },
    ],
  };

  return builders[lang]();
}

export function getLocalizedMulankFaqs(page: MulankPage, lang: LocaleCode): LocalizedFaqItem[] {
  if (lang === "en") return page.faqs;
  const n = page.number;
  const dates = page.dates.join(", ");
  const planet = getLocalizedPlanet(page.planet, lang);
  const luckyNums = page.luckyNumbers.join(", ");
  const tarot = getLocalizedCardNameBySlug(page.tarotSlug, page.tarotCard, lang);

  const builders: Record<NonEnLocale, () => LocalizedFaqItem[]> = {
    hi: () => [
      {
        question: `मूलांक ${n} किस जन्म तारीख वालों का होता है और इसका स्वामी ग्रह कौन है?`,
        answer: `किसी भी महीने की ${dates} तारीख को जन्म लेने वालों का मूलांक ${n} होता है। इसके स्वामी ग्रह ${planet} हैं।`,
      },
      {
        question: `मूलांक ${n} वालों के लिए शुभ अंक और अनुकूल जोड़ी कौन सी है?`,
        answer: `मूलांक ${n} के लिए ${luckyNums} शुभ व मित्र अंक माने जाते हैं, जो करियर और रिश्तों में अच्छा संतुलन देते हैं।`,
      },
      {
        question: `मूलांक ${n} का कौन सा टैरो कार्ड और मुख्य उपाय है?`,
        answer: `टैरो में मूलांक ${n} की ऊर्जा ${tarot} से जुड़ती है। स्वामी ग्रह ${planet} से जुड़े नियमित अनुशासन व सकारात्मक उपाय लाभकारी होते हैं।`,
      },
    ],
    hinglish: () => [
      {
        question: `Mulank ${n} kin birth dates walon ka hota hai aur ruler planet kaun hai?`,
        answer: `Kisi bhi mahine ki ${dates} tarikh ko janme logon ka Mulank ${n} hota hai. Iske ruling planet ${planet} hain.`,
      },
      {
        question: `Mulank ${n} ke liye lucky numbers aur best compatibility kya hai?`,
        answer: `Mulank ${n} ke liye ${luckyNums} sabse friendly aur lucky numbers maane jaate hain, jo love aur career mein balance laate hain.`,
      },
      {
        question: `Mulank ${n} ka Tarot card connection aur upay kya hai?`,
        answer: `Tarot mein Mulank ${n} ${tarot} card se judta hai, aur ${planet} ki energy balance karne wale simple upay helpful hote hain.`,
      },
    ],
    bn: () => [
      {
        question: `কোন জন্ম তারিখের মানুষের মূলাঙ্ক ${n} হয় এবং অধিপতি গ্রহ কে?`,
        answer: `যেকোনো মাসের ${dates} তারিখে জন্মগ্রহণকারীদের মূলাঙ্ক ${n}। এর অধিপতি গ্রহ ${planet}।`,
      },
      {
        question: `মূলাঙ্ক ${n}-এর জন্য শুভ সংখ্যা ও অনুকূল জুটি কী?`,
        answer: `মূলাঙ্ক ${n}-এর জন্য ${luckyNums} সংখ্যাগুলি শুভ ও বন্ধুত্বপূর্ণ বলে ধরা হয়।`,
      },
      {
        question: `মূলাঙ্ক ${n}-এর সাথে কোন ট্যারো কার্ড ও প্রতিকার যুক্ত?`,
        answer: `ট্যারোতে মূলাঙ্ক ${n} ${tarot} কার্ডের সাথে সম্পর্কিত, এবং ${planet}-এর অনুকূল নিয়ম পালন উপকারী।`,
      },
    ],
    te: () => [
      {
        question: `ఏ తేదీల్లో పుట్టిన వారికి మూలాంకం ${n} ఉంటుంది మరియు అధిపతి గ్రహం ఏది?`,
        answer: `ఏ నెలలోనైనా ${dates} తేదీల్లో జన్మించిన వారి మూలాంకం ${n}. దీని అధిపతి గ్రహం ${planet}.`,
      },
      {
        question: `మూలాంకం ${n} వారికి శుభ సంఖ్యలు మరియు అనుకూలత ఏవి?`,
        answer: `మూలాంకం ${n} వారికి ${luckyNums} శుభ మరియు మిత్ర సంఖ్యలుగా పరిగణించబడతాయి.`,
      },
      {
        question: `మూలాంకం ${n} కు సంబంధించిన టారో కార్డ్ మరియు పరిహారాలు ఏవి?`,
        answer: `టారోలో మూలాంకం ${n} ${tarot} కార్డ్‌తో ముడిపడి ఉంటుంది.`,
      },
    ],
    mr: () => [
      {
        question: `कोणत्या जन्मतारखेच्या लोकांचा मूलांक ${n} असतो आणि स्वामी ग्रह कोणता?`,
        answer: `कोणत्याही महिन्याच्या ${dates} तारखेला जन्मलेल्या व्यक्तींचा मूलांक ${n} असतो. या अंकाचा स्वामी ग्रह ${planet} आहे.`,
      },
      {
        question: `मूलांक ${n} साठी शुभ अंक आणि सुसंगत जोडी कोणती?`,
        answer: `मूलांक ${n} साठी ${luckyNums} हे मित्र व शुभ अंक मानले जातात, जे प्रेम आणि करिअरमध्ये उत्तम साथ देतात.`,
      },
      {
        question: `मूलांक ${n} शी जोडलेले टॅरो कार्ड आणि उपाय कोणते?`,
        answer: `टॅरोमध्ये मूलांक ${n} हा ${tarot} कार्डशी संबंधित आहे आणि ${planet} ची ऊर्जा संतुलित करणारे सोपे वैदिक उपाय फायदेशीर ठरतात.`,
      },
    ],
    ta: () => [
      {
        question: `எந்த தேதிகளில் பிறந்தவர்களுக்கு மூல எண் ${n} மற்றும் ஆட்சி கிரகம் எது?`,
        answer: `எந்த மாதத்திலும் ${dates} ஆகிய தேதிகளில் பிறந்தவர்களின் மூல எண் ${n} ஆகும். இதன் அதிபதி கிரகம் ${planet}.`,
      },
      {
        question: `மூல எண் ${n} க்கு அதிர்ஷ்ட எண்கள் மற்றும் பொருத்தமான எண்கள் எவை?`,
        answer: `மூல எண் ${n} க்கு ${luckyNums} ஆகியவை நட்பு மற்றும் அதிர்ஷ்ட எண்களாகக் கருதப்படுகின்றன.`,
      },
      {
        question: `மூல எண் ${n} உடன் தொடர்புடைய டாரோட் அட்டை எது?`,
        answer: `டாரோட்டில் மூல எண் ${n} ${tarot} அட்டையுடன் இணைகிறது.`,
      },
    ],
    gu: () => [
      {
        question: `કઈ જન્મતારીખ વાળા લોકોનો મૂળાંક ${n} હોય છે અને સ્વામી ગ્રહ કોણ છે?`,
        answer: `કોઈપણ મહિનાની ${dates} તારીખે જન્મેલા લોકોનો મૂળાંક ${n} હોય છે. તેનો સ્વામી ગ્રહ ${planet} છે.`,
      },
      {
        question: `મૂળાંક ${n} માટે શુભ અંક અને સુસંગત જોડી કઈ છે?`,
        answer: `મૂળાંક ${n} માટે ${luckyNums} શુભ અને મિત્ર અંક ગણાય છે.`,
      },
      {
        question: `મૂળાંક ${n} સાથે કયું ટેરો કાર્ડ અને ઉપાય જોડાયેલા છે?`,
        answer: `ટેરોમાં મૂળાંક ${n} ${tarot} કાર્ડ સાથે જોડાય છે અને ${planet} ને સંતુલિત કરતા ઉપાય લાભદાયી રહે છે.`,
      },
    ],
    kn: () => [
      {
        question: `ಯಾವ ಜನ್ಮ ದಿನಾಂಕದವರಿಗೆ ಮೂಲಾಂಕ ${n} ಬರುತ್ತದೆ ಮತ್ತು ಅಧಿಪತಿ ಗ್ರಹ ಯಾವುದು?`,
        answer: `ಯಾವುದೇ ತಿಂಗಳ ${dates} ರಂದು ಜನಿಸಿದವರ ಮೂಲಾಂಕ ${n} ಆಗಿರುತ್ತದೆ. ಇದರ ಅಧಿಪತಿ ಗ್ರಹ ${planet}.`,
      },
      {
        question: `ಮೂಲಾಂಕ ${n} ರವರಿಗೆ ಶುಭ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಹೊಂದಾಣಿಕೆ ಯಾವುದು?`,
        answer: `ಮೂಲಾಂಕ ${n} ಗೆ ${luckyNums} ಮಿತ್ರ ಮತ್ತು ಶುಭ ಸಂಖ್ಯೆಗಳಾಗಿವೆ.`,
      },
      {
        question: `ಮೂಲಾಂಕ ${n} ಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಟ್ಯಾರೋ ಕಾರ್ಡ್ ಯಾವುದು?`,
        answer: `ಟ್ಯಾರೋದಲ್ಲಿ ಮೂಲಾಂಕ ${n} ${tarot} ಕಾರ್ಡ್‌ನೊಂದಿಗೆ ಸಂಪರ್ಕ ಹೊಂದಿದೆ.`,
      },
    ],
    ml: () => [
      {
        question: `ഏത് തീയതികളിൽ ജനിച്ചവർക്കാണ് മൂലാംഗം ${n}, അധിപൻ ഏത് ഗ്രഹമാണ്?`,
        answer: `ഏത് മാസത്തിലും ${dates} തീയതികളിൽ ജനിച്ചവരുടെ മൂലാംഗം ${n} ആണ്. ഇതിന്റെ അധിപൻ ${planet} ആണ്.`,
      },
      {
        question: `മൂലാംഗം ${n} ഉള്ളവർക്ക് ശുഭ സംഖ്യകളും പൊരുത്തവും ഏതാണ്?`,
        answer: `മൂലാംഗം ${n}-ന് ${luckyNums} ശുഭവും അനുയോജ്യവുമായ സംഖ്യകളാണ്.`,
      },
      {
        question: `മൂലാംഗം ${n}-മായി ബന്ധപ്പെട്ട ടാരോ കാർഡ് ഏതാണ്?`,
        answer: `ടാരോയിൽ മൂലാംഗം ${n} ${tarot} കാർഡുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു.`,
      },
    ],
    pa: () => [
      {
        question: `ਕਿਹੜੀਆਂ ਜਨਮ ਤਰੀਕਾਂ ਦਾ ਮੂਲਾਂਕ ${n} ਹੁੰਦਾ ਹੈ ਅਤੇ ਮਾਲਕ ਗ੍ਰਹਿ ਕੌਣ ਹੈ?`,
        answer: `ਕਿਸੇ ਵੀ ਮਹੀਨੇ ਦੀ ${dates} ਤਰੀਕ ਨੂੰ ਜਨਮੇ ਲੋਕਾਂ ਦਾ ਮੂਲਾਂਕ ${n} ਹੁੰਦਾ ਹੈ। ਇਸਦਾ ਮਾਲਕ ਗ੍ਰਹਿ ${planet} ਹੈ।`,
      },
      {
        question: `ਮੂਲਾਂਕ ${n} ਲਈ ਸ਼ੁਭ ਅੰਕ ਅਤੇ ਅਨੁਕੂਲ ਜੋੜ ਕਿਹੜਾ ਹੈ?`,
        answer: `ਮੂਲਾਂਕ ${n} ਲਈ ${luckyNums} ਸ਼ੁਭ ਅਤੇ ਮਿੱਤਰ ਅੰਕ ਮੰਨੇ ਜਾਂਦੇ ਹਨ।`,
      },
      {
        question: `ਮੂਲਾਂਕ ${n} ਨਾਲ ਕਿਹੜਾ ਟੈਰੋ ਕਾਰਡ ਜੁੜਿਆ ਹੈ?`,
        answer: `ਟੈਰੋ ਵਿੱਚ ਮੂਲਾਂਕ ${n} ${tarot} ਕਾਰਡ ਨਾਲ ਜੁੜਦਾ ਹੈ।`,
      },
    ],
    or: () => [
      {
        question: `କେଉଁ ଜନ୍ମ ତାରିଖର ଲୋକଙ୍କର ମୂଳାଙ୍କ ${n} ଏବଂ ସ୍ୱାମୀ ଗ୍ରହ କିଏ?`,
        answer: `ଯେକୌଣସି ମାସର ${dates} ତାରିଖରେ ଜନ୍ମିତ ଲୋକଙ୍କର ମୂଳାଙ୍କ ${n}। ଏହାର ସ୍ୱାମୀ ଗ୍ରହ ${planet}।`,
      },
      {
        question: `ମୂଳାଙ୍କ ${n} ପାଇଁ ଶୁଭ ସଂଖ୍ୟା ଏବଂ ସୁସଙ୍ଗତ ଯୋଡ଼ି କ'ଣ?`,
        answer: `ମୂଳାଙ୍କ ${n} ପାଇଁ ${luckyNums} ଶୁଭ ଓ ମିତ୍ର ସଂଖ୍ୟା ଭାବେ ବିବେଚିତ ହୁଏ।`,
      },
      {
        question: `ମୂଳାଙ୍କ ${n} ସହିତ କେଉଁ ଟ୍ୟାରୋ କାର୍ଡ ଜଡ଼ିତ?`,
        answer: `ଟ୍ୟାରୋରେ ମୂଳାଙ୍କ ${n} ${tarot} କାର୍ଡ ସହିତ ସମ୍ପର୍କିତ।`,
      },
    ],
    as: () => [
      {
        question: `কোন জন্ম তাৰিখৰ লোকসকলৰ মূলাংক ${n} হয় আৰু অধিপতি গ্ৰহ কোন?`,
        answer: `যিকোনো মাহৰ ${dates} তাৰিখে জন্ম হোৱা লোকসকলৰ মূলাংক ${n}। ইয়াৰ অধিপতি গ্ৰহ ${planet}।`,
      },
      {
        question: `মূলাংক ${n}-ৰ বাবে শুভ সংখ্যা আৰু অনুকূল যোৰ কি?`,
        answer: `মূলাংক ${n}-ৰ বাবে ${luckyNums} শুভ আৰু বন্ধুত্বপূৰ্ণ সংখ্যা বুলি গণ্য কৰা হয়।`,
      },
      {
        question: `মূলাংক ${n}-ৰ সৈতে কোনটো টেৰো কাৰ্ড জড়িত?`,
        answer: `টেৰোত মূলাংক ${n} ${tarot} কাৰ্ডৰ সৈতে সংযুক্ত।`,
      },
    ],
  };

  return builders[lang]();
}

export function getLocalizedNumerologyFaqs(page: NumerologyPage, lang: LocaleCode): LocalizedFaqItem[] {
  if (lang === "en") return page.faqs;
  const n = page.number;
  const planet = getLocalizedPlanet(page.planet, lang);
  const luckyNums = page.luckyNumbers.join(", ");
  const tarot = getLocalizedCardNameBySlug(page.tarotSlug, page.tarotCard, lang);

  const builders: Record<NonEnLocale, () => LocalizedFaqItem[]> = {
    hi: () => [
      {
        question: `${page.isMaster ? `मास्टर नंबर ${n}` : `भाग्यांक / लाइफ पाथ ${n}`} का मुख्य अर्थ और ग्रह क्या है?`,
        answer: `${page.isMaster ? `मास्टर नंबर ${n}` : `लाइफ पाथ ${n}`} पूरे जन्म दिनांक के योग से निकलता है और इसका संबंध ${planet} से है। यह जीवन के दीर्घकालिक उद्देश्य और प्रमुख कर्म-दिशा को दर्शाता है।`,
      },
      {
        question: `लाइफ पाथ ${n} का कौन से टैरो कार्ड से संबंध है?`,
        answer: `टैरो डेक में संख्या ${n} की ऊर्जा ${tarot} से मेल खाती है, जो इसके मूल स्वभाव और सबक को स्पष्ट करती है।`,
      },
      {
        question: `लाइफ पाथ ${n} के लिए शुभ अंक और अनुकूल करियर क्या हैं?`,
        answer: `संख्या ${n} के साथ ${luckyNums} का तालमेल शुभ रहता है। अपनी प्राकृतिक क्षमता के अनुसार नेतृत्व, ज्ञान या रचनात्मक क्षेत्रों में यह स्थिर सफलता देता है।`,
      },
    ],
    hinglish: () => [
      {
        question: `${page.isMaster ? `Master Number ${n}` : `Life Path ${n}`} ka matlab aur ruling planet kya hai?`,
        answer: `${page.isMaster ? `Master Number ${n}` : `Life Path ${n}`} poori DOB ke sum se nikalta hai aur ${planet} se juda hai. Yeh aapke long-term purpose aur direction ko dikhata hai.`,
      },
      {
        question: `Life Path ${n} ka kis Tarot card se connection hai?`,
        answer: `Tarot mein number ${n} ki energy ${tarot} card se match karti hai.`,
      },
      {
        question: `Life Path ${n} ke liye lucky numbers aur compatibility kya hai?`,
        answer: `Number ${n} ke saath ${luckyNums} lucky aur compatible maane jaate hain.`,
      },
    ],
    bn: () => [
      {
        question: `${page.isMaster ? `মাস্টার নম্বর ${n}` : `লাইফ পাথ ${n}`}-এর অর্থ এবং গ্রহ কী?`,
        answer: `সম্পূর্ণ জন্মতারিখ যোগ করে প্রাপ্ত সংখ্যা ${n} ${planet}-এর সাথে যুক্ত এবং জীবনের মূল উদ্দেশ্য নির্দেশ করে।`,
      },
      {
        question: `সংখ্যা ${n}-এর সাথে কোন ট্যারো কার্ড সম্পর্কিত?`,
        answer: `ট্যারোতে সংখ্যা ${n}-এর শক্তি ${tarot} কার্ডের সাথে মিলে যায়।`,
      },
      {
        question: `সংখ্যা ${n}-এর জন্য শুভ ও বন্ধুত্বপূর্ণ সংখ্যা কী কী?`,
        answer: `সংখ্যা ${n}-এর জন্য ${luckyNums} শুভ এবং অনুকূল সংখ্যা হিসেবে বিবেচিত হয়।`,
      },
    ],
    te: () => [
      {
        question: `${page.isMaster ? `మాస్టర్ నంబర్ ${n}` : `లైఫ్ పాత్ ${n}`} అర్థం మరియు గ్రహం ఏమిటి?`,
        answer: `పూర్తి పుట్టిన తేదీ మొత్తంతో వచ్చే సంఖ్య ${n} ${planet} ప్రభావంతో అనుసంధానమై ఉంటుంది మరియు జీవిత లక్ష్యాన్ని సూచిస్తుంది.`,
      },
      {
        question: `లైఫ్ పాత్ ${n} కు ఏ టారో కార్డ్‌తో సంబంధం ఉంది?`,
        answer: `టారోలో సంఖ్య ${n} శక్తి ${tarot} కార్డ్‌తో సరిపోలుతుంది.`,
      },
      {
        question: `సంఖ్య ${n} కు శుభ సంఖ్యలు ఏవి?`,
        answer: `సంఖ్య ${n} కు ${luckyNums} అనుకూల మరియు శుభ సంఖ్యలుగా పరిగణిస్తారు.`,
      },
    ],
    mr: () => [
      {
        question: `${page.isMaster ? `मास्टर नंबर ${n}` : `लाइफ पाथ / भाग्यांक ${n}`} चा अर्थ आणि ग्रह कोणता?`,
        answer: `संपूर्ण जन्मतारखेच्या बेरजेतून येणारा अंक ${n} हा ${planet} शी संबंधित असून जीवनाची दीर्घकालीन दिशा दाखवतो.`,
      },
      {
        question: `अंक ${n} चा कोणत्या टॅरो कार्डशी संबंध आहे?`,
        answer: `टॅरोमध्ये अंक ${n} ची ऊर्जा ${tarot} कार्डशी जुळते.`,
      },
      {
        question: `अंक ${n} साठी शुभ व मित्र अंक कोणते आहेत?`,
        answer: `अंक ${n} साठी ${luckyNums} हे शुभ आणि सुसंगत अंक मानले जातात.`,
      },
    ],
    ta: () => [
      {
        question: `${page.isMaster ? `மாஸ்டர் எண் ${n}` : `வாழ்க்கைப் பாதை ${n}`} பொருள் மற்றும் கிரகம் எது?`,
        answer: `முழு பிறந்த தேதியின் கூட்டுத்தொகையான எண் ${n} ${planet} உடன் தொடர்புடையது மற்றும் வாழ்க்கை நோக்கத்தைக் காட்டுகிறது.`,
      },
      {
        question: `எண் ${n} உடன் தொடர்புடைய டாரோட் அட்டை எது?`,
        answer: `டாரோட்டில் எண் ${n} ${tarot} அட்டையுடன் இணைகிறது.`,
      },
      {
        question: `எண் ${n} க்கு அதிர்ஷ்டமான எண்கள் எவை?`,
        answer: `எண் ${n} க்கு ${luckyNums} ஆகியவை நட்பு மற்றும் அதிர்ஷ்ட எண்களாகும்.`,
      },
    ],
    gu: () => [
      {
        question: `${page.isMaster ? `માસ્ટર નંબર ${n}` : `લાઇફ પાથ ${n}`} નો અર્થ અને ગ્રહ શું છે?`,
        answer: `સંપૂર્ણ જન્મતારીખના સરવાળાથી આવતો અંક ${n} ${planet} સાથે જોડાયેલો છે અને જીવનના મુખ્ય ઉદ્દેશ્યને દર્શાવે છે.`,
      },
      {
        question: `અંક ${n} કયા ટેરો કાર્ડ સાથે સંબંધિત છે?`,
        answer: `ટેરોમાં અંક ${n} ની ઊર્જા ${tarot} કાર્ડ સાથે મેળ ખાય છે.`,
      },
      {
        question: `અંક ${n} માટે શુભ અંકો કયા છે?`,
        answer: `અંક ${n} માટે ${luckyNums} શુભ અને સુસંગત અંકો ગણાય છે.`,
      },
    ],
    kn: () => [
      {
        question: `${page.isMaster ? `ಮಾಸ್ಟರ್ ಸಂಖ್ಯೆ ${n}` : `ಲೈಫ್ ಪಾತ್ ${n}`} ಅರ್ಥ ಮತ್ತು ಗ್ರಹ ಯಾವುದು?`,
        answer: `ಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದ ಮೊತ್ತದಿಂದ ಬರುವ ಸಂಖ್ಯೆ ${n} ${planet} ಜೊತೆ ಸಂಬಂಧ ಹೊಂದಿದ್ದು ಜೀವನದ ದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತದೆ.`,
      },
      {
        question: `ಸಂಖ್ಯೆ ${n} ಯಾವ ಟ್ಯಾರೋ ಕಾರ್ಡ್‌ಗೆ ಸಂಬಂಧಿಸಿದೆ?`,
        answer: `ಟ್ಯಾರೋದಲ್ಲಿ ಸಂಖ್ಯೆ ${n} ಶಕ್ತಿಯು ${tarot} ಕಾರ್ಡ್‌ಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.`,
      },
      {
        question: `ಸಂಖ್ಯೆ ${n} ಕ್ಕೆ ಶುಭ ಸಂಖ್ಯೆಗಳು ಯಾವುವು?`,
        answer: `ಸಂಖ್ಯೆ ${n} ಗೆ ${luckyNums} ಶುಭ ಮತ್ತು ಮಿತ್ರ ಸಂಖ್ಯೆಗಳಾಗಿವೆ.`,
      },
    ],
    ml: () => [
      {
        question: `${page.isMaster ? `മാസ്റ്റർ നമ്പർ ${n}` : `ലൈഫ് പാത്ത് ${n}`} അർത്ഥവും ഗ്രഹവും എന്താണ്?`,
        answer: `പൂർണ്ണ ജനനത്തീയതിയുടെ ആകെത്തുകയായ സംഖ്യ ${n} ${planet} ഉം ആയി ബന്ധപ്പെട്ടിരിക്കുന്നു.`,
      },
      {
        question: `സംഖ്യ ${n} ഏത് ടാരോ കാർഡുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?`,
        answer: `ടാരോയിൽ സംഖ്യ ${n} ${tarot} കാർഡുമായി യോജിക്കുന്നു.`,
      },
      {
        question: `സംഖ്യ ${n}-ന് ശുഭ സംഖ്യകൾ ഏതെല്ലാമാണ്?`,
        answer: `സംഖ്യ ${n}-ന് ${luckyNums} ശുഭവും അനുയോജ്യവുമായ സംഖ്യകളാണ്.`,
      },
    ],
    pa: () => [
      {
        question: `${page.isMaster ? `ਮਾਸਟਰ ਨੰਬਰ ${n}` : `ਲਾਈਫ ਪਾਥ ${n}`} ਦਾ ਅਰਥ ਅਤੇ ਗ੍ਰਹਿ ਕੀ ਹੈ?`,
        answer: `ਪੂਰੀ ਜਨਮ ਤਰੀਕ ਦੇ ਜੋੜ ਤੋਂ ਬਣਿਆ ਅੰਕ ${n} ${planet} ਨਾਲ ਜੁੜਿਆ ਹੁੰਦਾ ਹੈ ਅਤੇ ਜੀਵਨ ਦੀ ਦਿਸ਼ਾ ਦੱਸਦਾ ਹੈ।`,
      },
      {
        question: `ਅੰਕ ${n} ਕਿਸ ਟੈਰੋ ਕਾਰਡ ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ?`,
        answer: `ਟੈਰੋ ਵਿੱਚ ਅੰਕ ${n} ਦੀ ਊਰਜਾ ${tarot} ਕਾਰਡ ਨਾਲ ਮਿਲਦੀ ਹੈ।`,
      },
      {
        question: `ਅੰਕ ${n} ਲਈ ਸ਼ੁਭ ਅੰਕ ਕਿਹੜੇ ਹਨ?`,
        answer: `ਅੰਕ ${n} ਲਈ ${luckyNums} ਸ਼ੁਭ ਅਤੇ ਮਿੱਤਰ ਅੰਕ ਮੰਨੇ ਜਾਂਦੇ ਹਨ।`,
      },
    ],
    or: () => [
      {
        question: `${page.isMaster ? `ମାଷ୍ଟର ନମ୍ବର ${n}` : `ଲାଇଫ୍ ପାଥ୍ ${n}`} ର ଅର୍ଥ ଓ ଗ୍ରହ କ'ଣ?`,
        answer: `ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖର ଯୋଗଫଳରୁ ମିଳୁଥିବା ସଂଖ୍ୟା ${n} ${planet} ସହିତ ଜଡ଼ିତ ଏବଂ ଜୀବନର ଦିଗ ସୂଚାଏ।`,
      },
      {
        question: `ସଂଖ୍ୟା ${n} କେଉଁ ଟ୍ୟାରୋ କାର୍ଡ ସହିତ ସମ୍ପର୍କିତ?`,
        answer: `ଟ୍ୟାରୋରେ ସଂଖ୍ୟା ${n} ର ଶକ୍ତି ${tarot} କାର୍ଡ ସହିତ ମିଶିଥାଏ।`,
      },
      {
        question: `ସଂଖ୍ୟା ${n} ପାଇଁ ଶୁଭ ସଂଖ୍ୟା କ'ଣ?`,
        answer: `ସଂଖ୍ୟା ${n} ପାଇଁ ${luckyNums} ଶୁଭ ଏବଂ ଅନୁକୂଳ ସଂଖ୍ୟା ଅଟେ।`,
      },
    ],
    as: () => [
      {
        question: `${page.isMaster ? `মাষ্টাৰ নম্বৰ ${n}` : `লাইফ পাথ ${n}`}-ৰ অৰ্থ আৰু গ্ৰহ কি?`,
        answer: `সম্পূৰ্ণ জন্ম তাৰিখৰ যোগফলৰ পৰা পোৱা সংখ্যা ${n} ${planet}-ৰ সৈতে জড়িত আৰু জীৱনৰ দিশ সূচায়।`,
      },
      {
        question: `সংখ্যা ${n} কোনটো টেৰো কাৰ্ডৰ সৈতে জড়িত?`,
        answer: `টেৰোত সংখ্যা ${n}-ৰ শক্তি ${tarot} কাৰ্ডৰ সৈতে মিল খায়।`,
      },
      {
        question: `সংখ্যা ${n}-ৰ বাবে শুভ সংখ্যা কি কি?`,
        answer: `সংখ্যা ${n}-ৰ বাবে ${luckyNums} শুভ আৰু অনুকূল সংখ্যা হিচাপে ধৰা হয়।`,
      },
    ],
  };

  return builders[lang]();
}

const YES_NO_FAQS_MAP: Record<NonEnLocale, LocalizedFaqItem[]> = {
  hi: [
    {
      question: "क्या फ्री हां या ना (Yes/No) टैरो रीडिंग सटीक होती है?",
      answer: "हां या ना टैरो तुरंत स्पष्टता पाने का एक चिंतनशील माध्यम है। जब आप स्पष्ट और सीधा प्रश्न पूछते हैं, तो कार्ड का सीधा या उल्टा रूप परिस्थितियों के अनुकूल या प्रतिकूल झुकाव को दर्शाता है।",
    },
    {
      question: "सीधे और उल्टे कार्ड में हां या ना कैसे तय होता है?",
      answer: "द सन, द वर्ल्ड या ऐस ऑफ कप्स जैसे सीधे कार्ड सामान्यतः सकारात्मक 'हां' का संकेत देते हैं, जबकि उल्टे कार्ड या कुछ चेतावनी वाले कार्ड 'ना' या रुककर विचार करने का संकेत देते हैं।",
    },
    {
      question: "क्या मैं एक ही सवाल दोबारा पूछ सकता हूं?",
      answer: "एक ही प्रश्न को बार-बार दोहराने से भ्रम बढ़ सकता है। बेहतर है कि पहले कार्ड के संकेत पर विचार करें और परिस्थिति बदलने पर नया सवाल पूछें।",
    },
    {
      question: "1-कार्ड बनाम 3-कार्ड हां या ना रीडिंग में क्या अंतर है?",
      answer: "1-कार्ड रीडिंग तुरंत सीधा उत्तर देती है, जबकि 3-कार्ड मोड वर्तमान स्थिति, छिपी बाधा और संभावित परिणाम को मिलाकर संतुलित 'हां, ना या शायद' निष्कर्ष देता है।",
    },
  ],
  hinglish: [
    {
      question: "Kya free Yes or No tarot reading accurate hoti hai?",
      answer: "Yes or No tarot ek reflective guidance tool hai. Jab aap clear aur specific sawal poochte hain, toh drawn card ka upright ya reversed hona situation ka positive ya cautious lean dikhata hai.",
    },
    {
      question: "Yes/No tarot mein upright aur reversed card ka kya role hota hai?",
      answer: "The Sun, The World ya Ace of Cups jaise upright cards aam taur par 'Yes' dikhate hain, jabki reversed cards delay, caution ya 'No' ki taraf ishara karte hain.",
    },
    {
      question: "Kya ek hi sawal baar-baar poochna sahi hai?",
      answer: "Ek hi sawal turant baar-baar draw karne se confusion badhta hai. Pehle nikle card ki advice samjhein aur situation badalne par hi naya draw karein.",
    },
    {
      question: "1-card aur 3-card Yes/No spread mein kya farq hai?",
      answer: "1-card spread instant quick answer deta hai, jabki 3-card spread situation, challenge aur outcome ko milakar clear verdict batata hai.",
    },
  ],
  bn: [
    {
      question: "ফ্রি হ্যাঁ বা না (Yes/No) ট্যারো রিডিং কীভাবে কাজ করে?",
      answer: "আপনি একটি নির্দিষ্ট প্রশ্ন ভেবে কার্ড তুললে কার্ডের অর্থ এবং সোজা বা উল্টো অবস্থান 'হ্যাঁ', 'না' বা 'হয়তো' দিকনির্দেশ দেয়।",
    },
    {
      question: "সোজা ও উল্টো কার্ড হ্যাঁ বা না উত্তরে কী প্রভাব ফেলে?",
      answer: "দ্য সান বা দ্য ওয়ার্ল্ডের মতো সোজা কার্ড সাধারণত 'হ্যাঁ' বোঝায়, আর উল্টো বা সতর্কতামূলক কার্ড অপেক্ষা বা 'না' নির্দেশ করে।",
    },
    {
      question: "একই প্রশ্ন কি বারবার করা উচিত?",
      answer: "একই প্রশ্ন পরপর একাধিকবার জিজ্ঞাসা না করে প্রথম রিডিংয়ের বার্তাটি ভালোভাবে বোঝা বেশি কার্যকর।",
    },
  ],
  te: [
    {
      question: "ఉచిత అవును లేదా కాదు (Yes/No) టారో రీడింగ్ ఎలా పనిచేస్తుంది?",
      answer: "మీరు స్పష్టమైన ప్రశ్న అడిగినప్పుడు తీసిన కార్డ్ నిలువు లేదా తలకిందుల స్థితిని బట్టి 'అవును', 'కాదు' లేదా 'బహుశా' సమాధానం లభిస్తుంది.",
    },
    {
      question: "నిలువు మరియు తలకిందుల కార్డులు సమాధానాన్ని ఎలా మారుస్తాయి?",
      answer: "ది సన్ వంటి నిలువు కార్డులు 'అవును' సూచిస్తే, తలకిందుల కార్డులు జాగ్రత్త లేదా 'కాదు' అని సూచిస్తాయి.",
    },
    {
      question: "ఒకే ప్రశ్నను మళ్లీ మళ్లీ అడగవచ్చా?",
      answer: "ఒకే ప్రశ్నను వెంటవెంటనే అడగకుండా మొదటి కార్డ్ సూచనను పరిశీలించడం మంచిది.",
    },
  ],
  mr: [
    {
      question: "मोफत होय किंवा नाही (Yes/No) टॅरो वाचन कसे कार्य करते?",
      answer: "स्पष्ट प्रश्न विचारून कार्ड काढल्यास कार्डचा सरळ किंवा उलटा कल आणि त्याचा अर्थ 'होय', 'नाही' किंवा 'कदाचित' असे त्वरित उत्तर देतो.",
    },
    {
      question: "सरळ आणि उलट्या कार्डचा होय/नाही उत्तरावर काय परिणाम होतो?",
      answer: "द सन किंवा द वर्ल्ड सारखी सरळ कार्डे मुख्यतः 'होय' दर्शवतात, तर उलटी किंवा सावधगिरीची कार्डे 'नाही' किंवा थांबण्याचा सल्ला देतात.",
    },
    {
      question: "तोच प्रश्न पुन्हा पुन्हा विचारू शकतो का?",
      answer: "तोच प्रश्न लगेच पुन्हा न विचारता पहिल्या कार्डमधील संकेतांचा विचार करणे अधिक योग्य ठरते.",
    },
    {
      question: "१-कार्ड आणि ३-कार्ड होय/नाही वाचनात काय फरक आहे?",
      answer: "१-कार्ड वाचन झटपट उत्तर देते, तर ३-कार्ड पर्याय परिस्थिती, आव्हान आणि परिणाम एकत्र पाहून अचूक निष्कर्ष देतो.",
    },
  ],
  ta: [
    {
      question: "இலவச ஆம் அல்லது இல்லை (Yes/No) டாரோட் வாசிப்பு எவ்வாறு செயல்படுகிறது?",
      answer: "தெளிவான கேள்வியுடன் ஒரு அட்டையை எடுக்கும்போது அதன் நேர் அல்லது தலைகீழ் நிலை 'ஆம்', 'இல்லை' அல்லது 'இருக்கலாம்' என்ற பதிலைக் காட்டுகிறது.",
    },
    {
      question: "நேர் மற்றும் தலைகீழ் அட்டைகள் பதிலை எவ்வாறு பாதிக்கின்றன?",
      answer: "தி சன் போன்ற நேர் அட்டைகள் 'ஆம்' எனவும், தலைகீழ் அட்டைகள் எச்சரிக்கை அல்லது 'இல்லை' எனவும் வழிகாட்டுகின்றன.",
    },
    {
      question: "ஒரே கேள்வியை மீண்டும் மீண்டும் கேட்கலாமா?",
      answer: "ஒரே கேள்வியை உடனுக்குடன் பலமுறை கேட்பதை விட முதல் அட்டையின் கருத்தைச் சிந்திப்பது சிறந்தது.",
    },
  ],
  gu: [
    {
      question: "મફત હા કે ના (Yes/No) ટેરો રીડિંગ કેવી રીતે કામ કરે છે?",
      answer: "સ્પષ્ટ પ્રશ્ન પૂછીને કાર્ડ ખેંચવાથી તેની સીધી કે ઊંધી સ્થિતિ 'હા', 'ના' કે 'કદાચ' નો સંકેત આપે છે.",
    },
    {
      question: "સીધા અને ઊંધા કાર્ડ હા/ના ઉત્તર પર શું અસર કરે છે?",
      answer: "ધ સન જેવા સીધા કાર્ડ સામાન્ય રીતે 'હા' સૂચવે છે, જ્યારે ઊંધા કાર્ડ સાવચેતી કે 'ના' નો સંકેત આપે છે.",
    },
    {
      question: "શું એક જ પ્રશ્ન વારંવાર પૂછી શકાય?",
      answer: "એક જ પ્રશ્ન તરત જ ફરી પૂછવાને બદલે પ્રથમ કાર્ડના માર્ગદર્શન પર વિચાર કરવો વધુ સારું રહે છે.",
    },
  ],
  kn: [
    {
      question: "ಉಚಿತ ಹೌದು ಅಥವಾ ಇಲ್ಲ (Yes/No) ಟ್ಯಾರೋ ಓದುವಿಕೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?",
      answer: "ಸ್ಪಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ ಕಾರ್ಡ್ ಎಳೆದಾಗ ಅದರ ನೇರ ಅಥವಾ ತಲೆಕೆಳಗಾದ ಸ್ಥಿತಿಯು 'ಹೌದು', 'ಇಲ್ಲ' ಅಥವಾ 'ಬಹುಶಃ' ಉತ್ತರವನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    },
    {
      question: "ನೇರ ಮತ್ತು ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್‌ಗಳು ಉತ್ತರವನ್ನು ಹೇಗೆ ಬದಲಾಯಿಸುತ್ತವೆ?",
      answer: "ದಿ ಸನ್ ನಂತಹ ನೇರ ಕಾರ್ಡ್‌ಗಳು 'ಹೌದು' ಸೂಚಿಸಿದರೆ, ತಲೆಕೆಳಗಾದ ಕಾರ್ಡ್‌ಗಳು ಎಚ್ಚರಿಕೆ ಅಥವಾ 'ಇಲ್ಲ' ಸೂಚಿಸುತ್ತವೆ.",
    },
    {
      question: "ಒಂದೇ ಪ್ರಶ್ನೆಯನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಕೇಳಬಹುದೇ?",
      answer: "ಒಂದೇ ಪ್ರಶ್ನೆಯನ್ನು ತಕ್ಷಣವೇ ಪುನರಾವರ್ತಿಸುವುದಕ್ಕಿಂತ ಮೊದಲ ಕಾರ್ಡ್‌ನ ಸಲಹೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಉತ್ತಮ.",
    },
  ],
  ml: () => [],
  pa: [
    {
      question: "ਮੁਫ਼ਤ ਹਾਂ ਜਾਂ ਨਾਂਹ (Yes/No) ਟੈਰੋ ਰੀਡਿੰਗ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ?",
      answer: "ਸਾਫ਼ ਸਵਾਲ ਪੁੱਛ ਕੇ ਕਾਰਡ ਕੱਢਣ 'ਤੇ ਕਾਰਡ ਦੀ ਸਿੱਧੀ ਜਾਂ ਉਲਟੀ ਸਥਿਤੀ 'ਹਾਂ', 'ਨਾਂਹ' ਜਾਂ 'ਸ਼ਾਇਦ' ਦਾ ਤੁਰੰਤ ਸੰਕੇਤ ਦਿੰਦੀ ਹੈ।",
    },
    {
      question: "ਸਿੱਧੇ ਅਤੇ ਉਲਟੇ ਕਾਰਡ ਜਵਾਬ ਨੂੰ ਕਿਵੇਂ ਪ੍ਰਭਾਵਿਤ ਕਰਦੇ ਹਨ?",
      answer: "ਦ ਸਨ ਵਰਗੇ ਸਿੱਧੇ ਕਾਰਡ 'ਹਾਂ' ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ, ਜਦਕਿ ਉਲਟੇ ਕਾਰਡ ਸਾਵਧਾਨੀ ਜਾਂ 'ਨਾਂਹ' ਦਰਸਾਉਂਦੇ ਹਨ।",
    },
    {
      question: "ਕੀ ਇੱਕੋ ਸਵਾਲ ਵਾਰ-ਵਾਰ ਪੁੱਛਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
      answer: "ਇੱਕੋ ਸਵਾਲ ਤੁਰੰਤ ਦੁਹਰਾਉਣ ਨਾਲੋਂ ਪਹਿਲਾਂ ਮਿਲੇ ਕਾਰਡ ਦੇ ਸੰਦੇਸ਼ 'ਤੇ ਧਿਆਨ ਦੇਣਾ ਬਿਹਤਰ ਹੁੰਦਾ ਹੈ।",
    },
  ],
  or: [
    {
      question: "ମାଗଣା ହଁ କିମ୍ବା ନା (Yes/No) ଟ୍ୟାରୋ ରିଡିଂ କିପରି କାମ କରେ?",
      answer: "ସ୍ପଷ୍ଟ ପ୍ରଶ୍ନ ପଚାରି କାର୍ଡ ବାହାର କଲେ ଏହାର ସିଧା ବା ଓଲଟା ସ୍ଥିତି 'ହଁ', 'ନା' କିମ୍ବା 'ହୁଏତ' ସୂଚାଏ।",
    },
    {
      question: "ସିଧା ଓ ଓଲଟା କାର୍ଡ ଉତ୍ତର ଉପରେ କି ପ୍ରଭାବ ପକାଏ?",
      answer: "ଦ ସନ୍ ପରି ସିଧା କାର୍ଡ 'ହଁ' ସୂଚାଏ ଏବଂ ଓଲଟା କାର୍ଡ ସତର୍କତା କିମ୍ବା 'ନା' ଦର୍ଶାଏ।",
    },
    {
      question: "ଗୋଟିଏ ପ୍ରଶ୍ନ ବାରମ୍ବାର ପଚାରିବା ଠିକ୍ କି?",
      answer: "ଏକ ପ୍ରଶ୍ନକୁ ତୁରନ୍ତ ପୁନରାବୃତ୍ତି ନ କରି ପ୍ରଥମ କାର୍ଡର ସଙ୍କେତ ବୁଝିବା ଉଚିତ।",
    },
  ],
  as: [
    {
      question: "বিনামূলীয়া হয় বা নহয় (Yes/No) টেৰো ৰিডিং কেনেকৈ কাম কৰে?",
      answer: "স্পষ্ট প্ৰশ্ন সুধি কাৰ্ড টানিলে ইয়াৰ পোনে পোনে বা ওলোটা স্থিতিয়ে 'হয়', 'নহয়' বা 'হয়তো' উত্তৰ দিয়ে।",
    },
    {
      question: "পোনে পোনে আৰু ওলোটা কাৰ্ডে উত্তৰত কি প্ৰভাৱ পেলায়?",
      answer: "দ্য ছান-ৰ দৰে পোনে পোনে কাৰ্ডে 'হয়' ইংগিত দিয়ে, আনহাতে ওলোটা কাৰ্ডে সাৱধানতা বা 'নহয়' বুজায়।",
    },
    {
      question: "একেটা প্ৰশ্ন বাৰে বাৰে সুধিব পাৰিনে?",
      answer: "একেটা প্ৰশ্ন লগে লগে পুনৰাবৃত্তি নকৰি প্ৰথম কাৰ্ডৰ পৰামৰ্শ বুজি লোৱাটো উত্তম।",
    },
  ],
} as unknown as Record<NonEnLocale, LocalizedFaqItem[]>;

// Fix ml entry cleanly
YES_NO_FAQS_MAP.ml = [
  {
    question: "സൗജന്യ അതെ അല്ലെങ്കിൽ ഇല്ല (Yes/No) ടാരോ റീഡിംഗ് എങ്ങനെ പ്രവർത്തിക്കുന്നു?",
    answer: "വ്യക്തമായ ഒരു ചോദ്യം ചോദിച്ചു കാർഡ് എടുക്കുമ്പോൾ അതിന്റെ നേരെയുള്ളതോ തലതിരിഞ്ഞതോ ആയ നില 'അതെ', 'ഇല്ല' അല്ലെങ്കിൽ 'ഒരുപക്ഷേ' എന്ന ഉത്തരം നൽകുന്നു.",
  },
  {
    question: "നേരെയും തലതിരിഞ്ഞതുമായ കാർഡുകൾ ഉത്തരത്തെ എങ്ങനെ ബാധിക്കുന്നു?",
    answer: "ദ സൺ പോലുള്ള നേരെയുള്ള കാർഡുകൾ പൊതുവെ 'അതെ' സൂചിപ്പിക്കുമ്പോൾ തലതിരിഞ്ഞ കാർഡുകൾ ജാഗ്രതയോ 'ഇല്ല' എന്നോ സൂചിപ്പിക്കുന്നു.",
  },
  {
    question: "ഒരേ ചോദ്യം വീണ്ടും വീണ്ടും ചോദിക്കാമോ?",
    answer: "ഒരേ ചോദ്യം ഉടൻ ആവർത്തിക്കാതെ ആദ്യ കാർഡ് നൽകുന്ന സൂചന മനസ്സിലാക്കുന്നതാണ് ഉചിതം.",
  },
];

export function getLocalizedYesNoFaqs(
  lang: LocaleCode,
  fallbackFaqs: LocalizedFaqItem[] = [],
): LocalizedFaqItem[] {
  if (lang === "en") return fallbackFaqs;
  return YES_NO_FAQS_MAP[lang] ?? fallbackFaqs;
}

const BHAGYANK_HUB_FAQS_MAP: Record<NonEnLocale, LocalizedFaqItem[]> = {
  hi: [
    {
      question: "अंक ज्योतिष में भाग्यांक (Bhagyank) क्या होता है?",
      answer: "भाग्यांक आपके पूरे जन्म दिनांक (दिन + महीना + वर्ष) के सभी अंकों को जोड़कर एकल अंक 1–9 (या मास्टर नंबर 11, 22, 33) तक घटाने से प्राप्त होता है। यह आपके जीवन पथ, करियर और दीर्घकालिक उद्देश्य को दर्शाता है।",
    },
    {
      question: "मूलांक और भाग्यांक में क्या अंतर है?",
      answer: "मूलांक केवल आपकी जन्म तिथि (1–31) से निकलता है और आपके दैनिक स्वभाव को दिखाता है, जबकि भाग्यांक पूरी जन्म तिथि (दिन+माह+वर्ष) से निकलता है और जीवन की बड़ी दिशा व भाग्य पथ बताता है।",
    },
    {
      question: "क्या भाग्यांक में मास्टर नंबर 11, 22 और 33 शामिल होते हैं?",
      answer: "हां। यदि कुल जोड़ 11, 22 या 33 आए तो पारंपरिक पद्धति में इसे मास्टर नंबर के रूप में पढ़ा जाता है, जो उच्च क्षमता और बड़ी जिम्मेदारी दर्शाते हैं।",
    },
  ],
  hinglish: [
    {
      question: "Numerology mein Bhagyank (Destiny Number) kya hota hai?",
      answer: "Bhagyank aapki poori DOB (Day + Month + Year) ke sabhi digits ko add karke 1–9 (ya Master Number 11, 22, 33) mein nikala jata hai. Yeh aapke life path aur career direction ko dikhata hai.",
    },
    {
      question: "Mulank aur Bhagyank mein kya difference hota hai?",
      answer: "Mulank sirf birth day (1–31) se banta hai aur aapka core nature dikhata hai, jabki Bhagyank poori DOB se nikalta hai aur aapki life ki long-term destiny batata hai.",
    },
    {
      question: "Kya Bhagyank mein 11, 22, 33 Master Numbers hote hain?",
      answer: "Haan, agar total DOB sum 11, 22 ya 33 aaye toh use Master Number mana jata hai, jo extra spiritual ya leadership potential dikhata hai.",
    },
  ],
  bn: [
    {
      question: "সংখ্যাতত্ত্বে ভাগ্যাঙ্ক (Bhagyank) কী?",
      answer: "সম্পূর্ণ জন্মতারিখ (দিন + মাস + বছর) যোগ করে ১ থেকে ৯ (বা মাস্টার নম্বর ১১, ২২, ৩৩)-এ নামিয়ে ভাগ্যাঙ্ক পাওয়া যায়। এটি আপনার জীবনের দীর্ঘমেয়াদি পথ ও কর্মদিশা নির্দেশ করে।",
    },
    {
      question: "মূলাঙ্ক ও ভাগ্যাঙ্কের মধ্যে পার্থক্য কী?",
      answer: "মূলাঙ্ক কেবল জন্মের দিন থেকে আসে এবং দৈনন্দিন স্বভাব দেখায়, আর ভাগ্যাঙ্ক সম্পূর্ণ জন্মতারিখ থেকে আসে এবং জীবনের মূল লক্ষ্য দেখায়।",
    },
  ],
  te: [
    {
      question: "సంఖ్యాశాస్త్రంలో భాగ్యాంకం (Bhagyank) అంటే ఏమిటి?",
      answer: "పూర్తి పుట్టిన తేదీ (రోజు + నెల + సంవత్సరం) లోని అంకెలను కూడగా వచ్చే 1–9 లేదా 11, 22, 33 సంఖ్యను భాగ్యాంకం అంటారు. ఇది జీవిత దిశను సూచిస్తుంది.",
    },
    {
      question: "మూలాంకం మరియు భాగ్యాంకం మధ్య తేడా ఏమిటి?",
      answer: "మూలాంకం పుట్టిన రోజు నుండి వస్తుంది, భాగ్యాంకం పూర్తి పుట్టిన తేదీ నుండి వస్తుంది.",
    },
  ],
  mr: [
    {
      question: "अंकशास्त्रात भाग्यांक (Bhagyank) म्हणजे काय?",
      answer: "तुमच्या संपूर्ण जन्मतारखेची (दिवस + महिना + वर्ष) बेरीज करून १ ते ९ (किंवा मास्टर नंबर ११, २२, ३३) पर्यंत येणारा अंक म्हणजे भाग्यांक. हा जीवनाचा दीर्घकालीन मार्ग दर्शवतो.",
    },
    {
      question: "मूलांक आणि भाग्यांक यामध्ये काय फरक आहे?",
      answer: "मूलांक केवळ जन्म दिवसावरून काढला जातो आणि दैनंदिन स्वभाव दर्शवतो, तर भाग्यांक संपूर्ण जन्मतारखेवरून काढला जातो आणि जीवनाची मोठी दिशा सांगतो.",
    },
  ],
  ta: [
    {
      question: "எண் கணிதத்தில் பாக்யாங்க் (விதி எண்) என்றால் என்ன?",
      answer: "முழு பிறந்த தேதியின் (நாள் + மாதம் + ஆண்டு) இலக்கங்களைக் கூட்டி 1–9 அல்லது 11, 22, 33 எனக் கணக்கிடப்படுவது விதி எண் ஆகும்.",
    },
    {
      question: "மூல எண்ணுக்கும் விதி எண்ணுக்கும் என்ன வேறுபாடு?",
      answer: "மூல எண் பிறந்த நாளில் இருந்தும், விதி எண் முழு பிறந்த தேதியில் இருந்தும் கணக்கிடப்படுகிறது.",
    },
  ],
  gu: [
    {
      question: "અંકશાસ્ત્રમાં ભાગ્યાંક (Bhagyank) શું છે?",
      answer: "સંપૂર્ણ જન્મતારીખ (દિવસ + મહિનો + વર્ષ) નો સરવાળો કરીને ૧ થી ૯ (અથવા ૧૧, ૨૨, ૩૩) માં મળતો અંક ભાગ્યાંક કહેવાય છે.",
    },
    {
      question: "મૂળાંક અને ભાગ્યાંક વચ્ચે શું તફાવત છે?",
      answer: "મૂળાંક ફક્ત જન્મ દિવસ પરથી અને ભાગ્યાંક સંપૂર્ણ જન્મતારીખ પરથી નીકળે છે.",
    },
  ],
  kn: [
    {
      question: "ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ಭಾಗ್ಯಾಂಕ (Bhagyank) ಎಂದರೇನು?",
      answer: "ಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದ (ದಿನ + ತಿಂಗಳು + ವರ್ಷ) ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿದಾಗ ಬರುವ 1–9 ಅಥವಾ 11, 22, 33 ಸಂಖ್ಯೆಯೇ ಭಾಗ್ಯಾಂಕ.",
    },
    {
      question: "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕದ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?",
      answer: "ಮೂಲಾಂಕವು ಜನ್ಮ ದಿನದಿಂದ ಬರುತ್ತದೆ, ಭಾಗ್ಯಾಂಕವು ಸಂಪೂರ್ಣ ಜನ್ಮ ದಿನಾಂಕದಿಂದ ಬರುತ್ತದೆ.",
    },
  ],
  ml: [
    {
      question: "സംഖ്യാശാസ്ത്രത്തിൽ ഭാഗ്യാങ്കം (Bhagyank) എന്താണ്?",
      answer: "പൂർണ്ണ ജനനത്തീയതിയിലെ (ദിവസം + മാസം + വർഷം) അക്കങ്ങൾ കൂട്ടുമ്പോൾ ലഭിക്കുന്ന 1–9 അല്ലെങ്കിൽ 11, 22, 33 ആണ് ഭാഗ്യാങ്കം.",
    },
    {
      question: "മൂലാംഗവും ഭാഗ്യാങ്കവും തമ്മിലുള്ള വ്യത്യാസം എന്താണ്?",
      answer: "മൂലാംഗം ജനന തീയതിയിൽ നിന്നും ഭാഗ്യാങ്കം പൂർണ്ണ ജനനത്തീയതിയിൽ നിന്നുമാണ് കണക്കാക്കുന്നത്.",
    },
  ],
  pa: [
    {
      question: "ਅੰਕ ਵਿਗਿਆਨ ਵਿੱਚ ਭਾਗਾਂਕ (Bhagyank) ਕੀ ਹੁੰਦਾ ਹੈ?",
      answer: "ਪੂਰੀ ਜਨਮ ਤਰੀਕ (ਦਿਨ + ਮਹੀਨਾ + ਸਾਲ) ਦੇ ਅੰਕਾਂ ਨੂੰ ਜੋੜ ਕੇ 1–9 ਜਾਂ 11, 22, 33 ਵਿੱਚ ਨਿਕਲਣ ਵਾਲਾ ਅੰਕ ਭਾਗਾਂਕ ਹੁੰਦਾ ਹੈ।",
    },
    {
      question: "ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਵਿੱਚ ਕੀ ਅੰਤਰ ਹੈ?",
      answer: "ਮੂਲਾਂਕ ਸਿਰਫ਼ ਜਨਮ ਦਿਨ ਤੋਂ ਨਿਕਲਦਾ ਹੈ, ਜਦਕਿ ਭਾਗਾਂਕ ਪੂਰੀ ਜਨਮ ਤਰੀਕ ਤੋਂ ਨਿਕਲਦਾ ਹੈ।",
    },
  ],
  or: [
    {
      question: "ଅଙ୍କଶାସ୍ତ୍ରରେ ଭାଗ୍ୟାଙ୍କ (Bhagyank) କ'ଣ?",
      answer: "ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖ (ଦିନ + ମାସ + ବର୍ଷ) ର ଅଙ୍କଗୁଡ଼ିକୁ ଯୋଗ କରି ୧–୯ ବା ୧୧, ୨୨, ୩୩ ରେ ମିଳୁଥିବା ଅଙ୍କ ହେଉଛି ଭାଗ୍ୟାଙ୍କ।",
    },
    {
      question: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ମଧ୍ୟରେ ପାର୍ଥକ୍ୟ କ'ଣ?",
      answer: "ମୂଳାଙ୍କ କେବଳ ଜନ୍ମ ଦିନରୁ ଏବଂ ଭାଗ୍ୟାଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖରୁ ବାହାରେ।",
    },
  ],
  as: [
    {
      question: "সংখ্যাশাস্ত্ৰত ভাগ্যাংক (Bhagyank) কি?",
      answer: "সম্পূৰ্ণ জন্ম তাৰিখ (দিন + মাহ + বছৰ) যোগ কৰি ১–৯ বা ১১, ২২, ৩৩-লৈ পোৱা সংখ্যাটোৱেই ভাগ্যাংক।",
    },
    {
      question: "মূলাংক আৰু ভাগ্যাংকৰ মাজত পাৰ্থক্য কি?",
      answer: "মূলাংক কেৱল জন্ম দিনৰ পৰা ওলায়, আনহাতে ভাগ্যাংক সম্পূৰ্ণ জন্ম তাৰিখৰ পৰা ওলায়।",
    },
  ],
};

const NAMANK_HUB_FAQS_MAP: Record<NonEnLocale, LocalizedFaqItem[]> = {
  hi: [
    {
      question: "अंक ज्योतिष में नामांक (Name Number) क्या होता है?",
      answer: "नामांक आपके पूरे नाम के प्रत्येक अक्षर को कैल्डियन (Chaldean) अंक ज्योतिष मान देकर और उन्हें जोड़कर 1 से 9 के बीच निकाला जाता है। यह आपके नाम की ऊर्जा और सामाजिक पहचान को दर्शाता है।",
    },
    {
      question: "कैल्डियन और पाइथागोरियन नामांक प्रणाली में क्या अंतर है?",
      answer: "वैदिक ज्योतिष में कैल्डियन (1–8 आधारित) प्रणाली अधिक प्रचलित है क्योंकि यह ध्वनि और स्पंदन पर आधारित है, जबकि पाइथागोरियन प्रणाली A–Z को क्रम से 1–9 मान देती है।",
    },
    {
      question: "क्या नाम की वर्तनी बदलने से नामांक बदला जा सकता है?",
      answer: "हां, कई लोग अपने मूलांक और भाग्यांक के साथ बेहतर तालमेल बैठाने के लिए नाम की स्पेलिंग में हल्का बदलाव करते हैं, हालांकि जन्म तिथि के मूलांक-भाग्यांक हमेशा स्थिर रहते हैं।",
    },
  ],
  hinglish: [
    {
      question: "Numerology mein Namank (Name Number) kya hota hai?",
      answer: "Namank aapke poore naam ke har letter ko Chaldean numerology value dekar 1 se 9 mein calculate kiya jata hai. Yeh aapki public image aur name vibration dikhata hai.",
    },
    {
      question: "Chaldean aur Pythagorean system mein kya farq hai?",
      answer: "Vedic numerology mein Chaldean system (1–8 sound vibration par based) zyada accurate mana jata hai, jabki Pythagorean A–Z sequence use karta hai.",
    },
    {
      question: "Kya spelling change karke Namank badla ja sakta hai?",
      answer: "Haan, aap apna Namank adjust karne ke liye spelling balance kar sakte hain, jabki DOB se nikalne wale Mulank aur Bhagyank fixed rehte hain.",
    },
  ],
  bn: [
    {
      question: "সংখ্যাতত্ত্বে নামাঙ্ক (Name Number) কী?",
      answer: "ক্যালডিয়ান সংখ্যাতত্ত্ব অনুযায়ী আপনার নামের প্রতিটি অক্ষরের মান যোগ করে ১ থেকে ৯-এর মধ্যে নামাঙ্ক বের করা হয়।",
    },
    {
      question: "নামাঙ্ক কি বানান পরিবর্তনের মাধ্যমে বদলানো যায়?",
      answer: "হ্যাঁ, মূলাঙ্ক ও ভাগ্যাঙ্কের সাথে সামঞ্জস্য রাখতে নামের বানানে পরিবর্তন এনে নামাঙ্ক সামঞ্জস্যপূর্ণ করা যায়।",
    },
  ],
  te: [
    {
      question: "సంఖ్యాశాస్త్రంలో నామాంకం (Name Number) అంటే ఏమిటి?",
      answer: "కాల్డియన్ పద్ధతిలో మీ పేరులోని అక్షరాల విలువలను కూడగా 1 నుండి 9 మధ్య వచ్చే సంఖ్యను నామాంకం అంటారు.",
    },
    {
      question: "పేరు స్పెల్లింగ్ మార్చడం ద్వారా నామాంకం మారుతుందా?",
      answer: "అవును, పేరు స్పెల్లింగ్ మార్పు ద్వారా నామాంకాన్ని మూలాంకం మరియు భాగ్యాంకానికి అనుకూలంగా మార్చుకోవచ్చు.",
    },
  ],
  mr: [
    {
      question: "अंकशास्त्रात नामांक (Name Number) म्हणजे काय?",
      answer: "कॅल्डियन पद्धतीनुसार तुमच्या नावातील प्रत्येक अक्षराला अंक देऊन त्याच्या बेरजेतून १ ते ९ मधील नामांक काढला जातो.",
    },
    {
      question: "नावाचे स्पेलिंग बदलून नामांक बदलता येतो का?",
      answer: "होय, मूलांक आणि भाग्यांकाशी सुसंगतता आणण्यासाठी अनेक जण नावाच्या स्पेलिंगमध्ये बदल करून नामांक संतुलित करतात.",
    },
  ],
  ta: [
    {
      question: "எண் கணிதத்தில் நாமாங்க் (பெயர் எண்) என்றால் என்ன?",
      answer: "சால்டியன் எண் கணிதப்படி உங்கள் பெயரில் உள்ள எழுத்துகளின் மதிப்பைக் கூட்டி 1 முதல் 9க்குள் கணக்கிடப்படும் எண் நாமாங்க் ஆகும்.",
    },
    {
      question: "பெயர் எழுத்துகளை மாற்றி பெயர் எண்ணை மாற்ற முடியுமா?",
      answer: "ஆம், மூல எண் மற்றும் விதி எண்ணுடன் பொருந்தும் வகையில் பெயர் எழுத்துகளை மாற்றி நாமாங்க்கைச் சரிசெய்யலாம்.",
    },
  ],
  gu: [
    {
      question: "અંકશાસ્ત્રમાં નામાંક (Name Number) શું છે?",
      answer: "કાલ્ડિયન પદ્ધતિ મુજબ તમારા નામના અક્ષરોના મૂલ્યોનો સરવાળો કરીને ૧ થી ૯ વચ્ચે મળતો અંક નામાંક કહેવાય છે.",
    },
    {
      question: "શું નામની સ્પેલિંગ બદલીને નામાંક બદલી શકાય છે?",
      answer: "હા, મૂળાંક અને ભાગ્યાંક સાથે સુસંગતતા લાવવા માટે નામની સ્પેલિંગમાં ફેરફાર કરીને નામાંક બદલી શકાય છે.",
    },
  ],
  kn: [
    {
      question: "ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ನಾಮಾಂಕ (Name Number) ಎಂದರೇನು?",
      answer: "ಕ್ಯಾಲ್ಡಿಯನ್ ಪದ್ಧತಿಯ ಪ್ರಕಾರ ನಿಮ್ಮ ಹೆಸರಿನ ಅಕ್ಷರಗಳ ಮೌಲ್ಯಗಳನ್ನು ಕೂಡಿಸಿದಾಗ ಬರುವ 1 ರಿಂದ 9 ರ ನಡುವಿನ ಸಂಖ್ಯೆಯೇ ನಾಮಾಂಕ.",
    },
    {
      question: "ಹೆಸರಿನ ಸ್ಪೆಲ್ಲಿಂಗ್ ಬದಲಾಯಿಸಿ ನಾಮಾಂಕವನ್ನು ಬದಲಾಯಿಸಬಹುದೇ?",
      answer: "ಹೌದು, ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕದೊಂದಿಗೆ ಹೊಂದಾಣಿಕೆ ಮಾಡಿಕೊಳ್ಳಲು ಹೆಸರಿನ ಅಕ್ಷರಗಳನ್ನು ಬದಲಾಯಿಸಬಹುದು.",
    },
  ],
  ml: [
    {
      question: "സംഖ്യാശാസ്ത്രത്തിൽ നാമാങ്കം (Name Number) എന്താണ്?",
      answer: "കാൽഡിയൻ രീതി അനുസരിച്ച് നിങ്ങളുടെ പേരിലെ അക്ഷരങ്ങളുടെ മൂല്യം കൂട്ടി 1 മുതൽ 9 വരെയുള്ള സംഖ്യയാക്കി കണക്കാക്കുന്നതാണ് നാമാങ്കം.",
    },
    {
      question: "പേരിന്റെ അക്ഷരവിന്യാസം മാറ്റി നാമാങ്കം മാറ്റാനാകുമോ?",
      answer: "അതെ, മൂലാംഗവുമായും ഭാഗ്യാങ്കവുമായും പൊരുത്തപ്പെടാൻ പേരിന്റെ സ്പെല്ലിംഗിൽ മാറ്റം വരുത്താം.",
    },
  ],
  pa: [
    {
      question: "ਅੰਕ ਵਿਗਿਆਨ ਵਿੱਚ ਨਾਮਾਂਕ (Name Number) ਕੀ ਹੁੰਦਾ ਹੈ?",
      answer: "ਕੈਲਡੀਅਨ ਪ੍ਰਣਾਲੀ ਅਨੁਸਾਰ ਤੁਹਾਡੇ ਨਾਮ ਦੇ ਅੱਖਰਾਂ ਦੇ ਮੁੱਲ ਜੋੜ ਕੇ 1 ਤੋਂ 9 ਦੇ ਵਿਚਕਾਰ ਕੱਢੇ ਜਾਣ ਵਾਲੇ ਅੰਕ ਨੂੰ ਨਾਮਾਂਕ ਕਹਿੰਦੇ ਹਨ।",
    },
    {
      question: "ਕੀ ਨਾਮ ਦੀ ਸਪੈਲਿੰਗ ਬਦਲ ਕੇ ਨਾਮਾਂਕ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
      answer: "ਹਾਂ, ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਨਾਲ ਤਾਲਮੇਲ ਬਿਠਾਉਣ ਲਈ ਨਾਮ ਦੀ ਸਪੈਲਿੰਗ ਵਿੱਚ ਬਦਲਾਅ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
    },
  ],
  or: [
    {
      question: "ଅଙ୍କଶାସ୍ତ୍ରରେ ନାମାଙ୍କ (Name Number) କ'ଣ?",
      answer: "କାଲଡିଆନ୍ ପଦ୍ଧତି ଅନୁଯାୟୀ ଆପଣଙ୍କ ନାମର ଅକ୍ଷରଗୁଡ଼ିକର ମୂଲ୍ୟ ଯୋଗ କରି ୧ ରୁ ୯ ମଧ୍ୟରେ ବାହାର କରାଯାଉଥିବା ସଂଖ୍ୟା ହେଉଛି ନାମାଙ୍କ।",
    },
    {
      question: "ନାମର ବନାନ ବଦଳାଇ ନାମାଙ୍କ ବଦଳାଇ ହେବ କି?",
      answer: "ହଁ, ମୂଳାଙ୍କ ଏବଂ ଭାଗ୍ୟାଙ୍କ ସହିତ ସଙ୍ଗତି ରଖିବା ପାଇଁ ନାମର ବନାନ ପରିବର୍ତ୍ତନ କରାଯାଇପାରେ।",
    },
  ],
  as: [
    {
      question: "সংখ্যাশাস্ত্ৰত নামাংক (Name Number) কি?",
      answer: "কেলডিয়ান পদ্ধতি অনুসৰি আপোনাৰ নামৰ আখৰবোৰৰ মান যোগ কৰি ১ৰ পৰা ৯-ৰ ভিতৰত উলিওৱা সংখ্যাটোৱেই নামাংক।",
    },
    {
      question: "নামৰ বানান সলনি কৰি নামাংক সলনি কৰিব পাৰিনে?",
      answer: "হয়, মূলাংক আৰু ভাগ্যাংকৰ সৈতে সংগতি ৰাখিবলৈ নামৰ বানানত সালসলনি কৰিব পাৰি।",
    },
  ],
};

export function getLocalizedBhagyankHubFaqs(
  lang: LocaleCode,
  fallbackFaqs: LocalizedFaqItem[] = [],
): LocalizedFaqItem[] {
  if (lang === "en") return fallbackFaqs;
  return BHAGYANK_HUB_FAQS_MAP[lang] ?? fallbackFaqs;
}

export function getLocalizedNamankHubFaqs(
  lang: LocaleCode,
  fallbackFaqs: LocalizedFaqItem[] = [],
): LocalizedFaqItem[] {
  if (lang === "en") return fallbackFaqs;
  return NAMANK_HUB_FAQS_MAP[lang] ?? fallbackFaqs;
}
