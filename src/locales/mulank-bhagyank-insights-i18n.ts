import type { LocaleCode } from "./types";

export interface TopPairHighlight {
  mulank: number;
  bhagyank: number;
  reason: Record<LocaleCode, string>;
}

export const TOP_MULANK_BHAGYANK_PAIRS: TopPairHighlight[] = [
  {
    mulank: 1,
    bhagyank: 3,
    reason: {
      en: "Sun initiative meets Jupiter wisdom—ideal for leadership, education, law, and advisory roles.",
      hi: "सूर्य के नेतृत्व और गुरु के ज्ञान का शुभ योग—शिक्षा, प्रशासन और सलाहकार क्षेत्रों में श्रेष्ठ।",
      hinglish: "Surya ki leadership aur Guru ki wisdom ka strong yog—teaching, management aur advisory mein best.",
      bn: "সূর্যের নেতৃত্ব ও বৃহস্পতির প্রজ্ঞার শুভ যোগ—শিক্ষা, প্রশাসন ও পরামর্শক পেশায় উৎকৃষ্ট।",
      te: "సూర్య నాయకత్వం మరియు గురు జ్ఞానం కలిసే శుభ యోగం—విద్య, పరిపాలన, సలహా రంగాలకు శ్రేష్ఠం.",
      mr: "सूर्याचे नेतृत्व आणि गुरूच्या ज्ञानाचा शुभ योग—शिक्षण, प्रशासन आणि सल्लागार क्षेत्रात उत्तम.",
      ta: "சூரிய தலைமை மற்றும் குரு அறிவு இணையும் சுப யோகம்—கல்வி, நிர்வாகம், ஆலோசனைத் துறைகளுக்குச் சிறந்தது.",
      gu: "સૂર્યનું નેતૃત્વ અને ગુરુનું જ્ઞાન મળે—શિક્ષણ, વહીવટ અને સલાહકાર ક્ષેત્રમાં શ્રેષ્ઠ.",
      kn: "ಸೂರ್ಯನ ನಾಯಕತ್ವ ಮತ್ತು ಗುರುವಿನ ಜ್ಞಾನದ ಶುಭ ಯೋಗ—ಶಿಕ್ಷಣ, ಆಡಳಿತ, ಸಲಹಾ ಕ್ಷೇತ್ರಗಳಿಗೆ ಉತ್ತಮ.",
      ml: "സൂര്യന്റെ നേതൃത്വവും ഗുരുവിന്റെ ജ്ഞാനവും ചേരുന്ന ശുഭയോഗം—വിദ്യാഭ്യാസം, ഭരണം, ഉപദേശക മേഖലകൾക്ക് ഉത്തമം.",
      pa: "ਸੂਰਜ ਦੀ ਅਗਵਾਈ ਤੇ ਗੁਰੂ ਦੇ ਗਿਆਨ ਦਾ ਸ਼ੁਭ ਯੋਗ—ਸਿੱਖਿਆ, ਪ੍ਰਸ਼ਾਸਨ ਤੇ ਸਲਾਹਕਾਰ ਖੇਤਰਾਂ ਲਈ ਉੱਤਮ।",
      or: "ସୂର୍ଯ୍ୟଙ୍କ ନେତୃତ୍ୱ ଓ ଗୁରୁଙ୍କ ଜ୍ଞାନର ଶୁଭ ଯୋଗ—ଶିକ୍ଷା, ପ୍ରଶାସନ ଓ ପରାମର୍ଶ କ୍ଷେത്രରେ ଶ୍ରେଷ୍ଠ।",
      as: "সূৰ্যৰ নেতৃত্ব আৰু গুৰুৰ জ্ঞানৰ শুভ যোগ—শিক্ষা, প্ৰশাসন আৰু পৰামৰ্শ ক্ষেত্ৰত উৎকৃষ্ট।",
    },
  },
  {
    mulank: 1,
    bhagyank: 9,
    reason: {
      en: "Sun and Mars unite courage with decisive action—strong for founders, medicine, and public service.",
      hi: "सूर्य और मंगल का तेज़ व साहस—उद्यम, चिकित्सा, रक्षा और बड़े लक्ष्य साधने में समर्थ।",
      hinglish: "Surya aur Mangal ki energy courage aur fast action deti hai—founders, medical aur defense ke liye strong.",
      bn: "সূর্য ও মঙ্গলের তেজ ও সাহস—উদ্যোগ, চিকিৎসা ও জনসেবায় শক্তিশালী সাফল্য আনে।",
      te: "సూర్య కుజ బలం ధైర్యం, వేగవంతమైన కార్యాచరణ ఇస్తుంది—నాయకత్వ, వైద్య రంగాలకు అనుకూలం.",
      mr: "सूर्य व मंगळाचा तेजस्वी संयोग—उद्योग, वैद्यकीय आणि नेतृत्व क्षेत्रात दमदार प्रगती.",
      ta: "சூரியனும் செவ்வாயும் சேரும் துணிவு—தொழில்முனைவு, மருத்துவம், பொதுச்சேவையில் வலிமை தரும்.",
      gu: "સૂર્ય અને મંગળનો તેજસ્વી યોગ—ઉદ્યોગ, મેડિકલ અને જાહેર સેવામાં મજબૂત સફળता.",
      kn: "ಸೂರ್ಯ-ಮಂಗಳ ಶಕ್ತಿ ಧೈರ್ಯ ಮತ್ತು ದೃಢ ನಿರ್ಧಾರ ನೀಡುತ್ತದೆ—ಉದ್ಯಮ, ವೈದ್ಯಕೀಯ ಕ್ಷೇತ್ರಕ್ಕೆ ಪೂರಕ.",
      ml: "സൂര്യനും ചൊവ്വയും ചേരുന്ന ധൈര്യവും കർമ്മശക്തിയും—സംരംഭങ്ങൾക്കും വൈദ്യശാസ്ത്രത്തിനും അനുകൂലം.",
      pa: "ਸੂਰਜ ਤੇ ਮੰਗਲ ਦਾ ਤੇਜ਼ ਅਤੇ ਹਿੰਮਤ—ਕਾਰੋਬਾਰ, ਮੈਡੀਕਲ ਤੇ ਪ੍ਰਸ਼ਾਸਨਿਕ ਖੇਤਰਾਂ ਵਿੱਚ ਕਾਮਯਾਬੀ।",
      or: "ସୂର୍ଯ୍ୟ ଓ ମଙ୍ଗଳଙ୍କ ତେଜ ଓ ସାହସ—ଉଦ୍ୟୋଗ, ଚିକିତ୍ସା ଓ ଲୋକସେବାରେ ଶକ୍ତିଶାଳୀ।",
      as: "সূৰ্য আৰু মঙ্গলৰ তেজ আৰু সাহস—উদ্যোগ, চিকিৎসা আৰু জনসেৱাত শক্তিশালী সফলতা।",
    },
  },
  {
    mulank: 3,
    bhagyank: 6,
    reason: {
      en: "Jupiter wisdom paired with Venus grace—thrives in creative leadership, finance, media, and hospitality.",
      hi: "गुरु की सूझबूझ और शुक्र की रचनात्मकता—कला, मीडिया, वित्त और आतिथ्य व्यवसाय में अत्यंत सफल।",
      hinglish: "Guru ki samajh aur Shukra ki creativity—media, design, finance aur brand building mein super hit.",
      bn: "বৃহস্পতির প্রজ্ঞা ও শুক্রের সৌন্দর্যবোধ—সৃজনশীল নেতৃত্ব, মিডিয়া ও অর্থনীতিতে সমৃদ্ধি আনে।",
      te: "గురు జ్ఞానం, శుక్ర కళాత్మకత కలిసి మీడియా, ఫైనాన్స్, క్రియేటివ్ రంగాల్లో గొప్ప అభివృద్ధినిస్తాయి.",
      mr: "गुरूची समजूत आणि शुक्राची सर्जनशीलता—कला, मीडिया, फायनान्स आणि डिझाइनमध्ये उत्तम यश.",
      ta: "குரு அறிவும் சுக்கிர கலையும் இணைந்து ஊடகம், நிதி, படைப்புத் துறைகளில் வளம் சேர்க்கும்.",
      gu: "ગુરુનું ડહાપણ અને શુક્રની કલા—મીડિયા, ફાઇનાન્સ અને ક્રિએટિવ ક્ષેત્રમાં અપાર સફળતા.",
      kn: "ಗುರು ಜ್ಞಾನ ಮತ್ತು ಶುಕ್ರ ಕಲಾತ್ಮಕತೆ ಸೇರಿ ಮೀಡಿಯಾ, ಹಣಕಾಸು, ಸೃಜನಶೀಲ ಕ್ಷೇತ್ರದಲ್ಲಿ ಪ್ರಗತಿ.",
      ml: "ഗുരുവിന്റെ ജ്ഞാനവും ശുക്രന്റെ സൗന്ദര്യബോധവും—മീഡിയ, ഫിനാൻസ്, ക്രിയേറ്റീവ് മേഖലകളിൽ മികച്ച വിജയം.",
      pa: "ਗੁਰੂ ਦੀ ਸੂਝ ਤੇ ਸ਼ੁੱਕਰ ਦੀ ਰਚਨਾਤਮਕਤਾ—ਮੀਡੀਆ, ਫਾਈਨਾਂਸ ਤੇ ਕਲਾ ਖੇਤਰ ਵਿੱਚ ਤਰੱਕੀ।",
      or: "ଗୁରୁଙ୍କ ଜ୍ଞାନ ଓ ଶୁକ୍ରଙ୍କ ସୌନ୍ଦର୍ଯ୍ୟବୋଧ—କଳା, ମିଡ଼ିଆ ଓ ଅର୍ଥନୀତିରେ ସଫଳତା।",
      as: "গুৰুৰ প্ৰজ্ঞা আৰু শুক্ৰৰ সৌন্দৰ্যবোধ—কলা, মিডিয়া আৰু বিত্তীয় ক্ষেত্ৰত সমৃদ্ধি আনে।",
    },
  },
  {
    mulank: 5,
    bhagyank: 6,
    reason: {
      en: "Mercury agility meets Venus charm—one of the strongest commercial, media, and relationship pairs.",
      hi: "बुध की व्यापारिक बुद्धि और शुक्र का आकर्षण—व्यापार, संचार और संबंधों में सबसे संतुलित जोड़ी।",
      hinglish: "Budha ki smart communication aur Shukra ka charm—business, marketing aur relationships ke liye top pair.",
      bn: "বুধের বাণিজ্যিক বুদ্ধি ও শুক্রের মাধুর্য—ব্যবসা, যোগাযোগ ও সম্পর্কের ক্ষেত্রে অন্যতম সেরা জুটি।",
      te: "బుధ వ్యాపార చాతుర్యం, శుక్ర ఆకర్షణ కలిసి వాణిజ్య, మీడియా, సంబంధాల్లో అద్భుతంగా పనిచేస్తాయి.",
      mr: "बुधाची व्यापारिक बुद्धी आणि शुक्राचे आकर्षण—व्यवसाय, मार्केटिंग आणि नात्यांत सर्वोत्तम संतुलन.",
      ta: "புதன் புத்திசாலித்தனமும் சுக்கிர அழகும் சேர்ந்து வணிகம், தொடர்பு, உறவுகளில் வெற்றி தரும்.",
      gu: "બુધની વ્યાપારિક બુદ્ધિ અને શુક્રનું આકર્ષણ—બિઝનેસ, મીડિયા અને સંબંધોમાં ઉત્તਮ સંયોજન.",
      kn: "ಬುಧನ ವ್ಯಾಪಾರ ಬುದ್ಧಿ ಮತ್ತು ಶುಕ್ರನ ಆಕರ್ಷಣೆ ವಾಣಿಜ್ಯ, ಮಾಧ್ಯಮ, ಸಂಬಂಧಗಳಿಗೆ ಶ್ರೇಷ್ಠ.",
      ml: "ബുധന്റെ ബുദ്ധിശക്തിയും ശുക്രന്റെ ആകർഷണവും—വ്യാപാരം, മീഡിയ, ബന്ധങ്ങൾ എന്നിവയിൽ മികച്ച പൊരുത്തം.",
      pa: "ਬੁੱਧ ਦੀ ਵਪਾਰਕ ਸੂਝ ਤੇ ਸ਼ੁੱਕਰ ਦੀ ਖਿੱਚ—ਵਪਾਰ, ਮੀਡੀਆ ਤੇ ਰਿਸ਼ਤਿਆਂ ਲਈ ਬਿਹਤਰੀਨ ਜੋੜੀ।",
      or: "ବୁଧଙ୍କ ବାଣିଜ୍ୟିକ ବୁଦ୍ଧି ଓ ଶୁକ୍ରଙ୍କ ଆକର୍ଷଣ—ବ୍ୟବସାୟ ଓ ସମ୍ପର୍କରେ ସର୍ବୋତ୍ତମ।",
      as: "বুধৰ ব্যৱসায়িক বুদ্ধি আৰু শুক্ৰৰ মাধুৰ্য—ব্যৱসায়, যোগাযোগ আৰু সম্পৰ্কত অন্যতম শ্ৰেষ্ঠ যুটি।",
    },
  },
  {
    mulank: 1,
    bhagyank: 5,
    reason: {
      en: "Sun authority backed by Mercury adaptability—excels in entrepreneurship, product strategy, and growth.",
      hi: "सूर्य की इच्छाशक्ति और बुध की तेज़ बुद्धि—उद्यमिता, व्यापार विस्तार और रणनीति में उत्तम।",
      hinglish: "Surya ki authority aur Budha ki adaptability—entrepreneurship, tech aur business growth ke liye best.",
      bn: "সূর্যের দৃঢ়তা ও বুধের কৌশলী বুদ্ধি—উদ্যোগ, প্রযুক্তি ও ব্যবসায়িক প্রসারের জন্য চমৎকার।",
      te: "సూర్య నాయకత్వం, బుధ చాతుర్యం కలిసి వ్యాపార విస్తరణ మరియు వ్యూహరచనలో రాణిస్తాయి.",
      mr: "सूर्याचा आत्मविश्वास आणि बुधाची चपळता—उद्योजकता, तंत्रज्ञान आणि व्यवसाय वाढीसाठी उत्तम.",
      ta: "சூரிய உறுதியும் புதன் வளைந்துகொடுக்கும் தன்மையும் தொழில் வளர்ச்சிக்குப் பெரிதும் உதவும்.",
      gu: "સૂર્યની નિર્ણયશક્તિ અને બુધની ચપળતા—ઉદ્યોગસાહસિકતા અને વ્યૂહરચનામાં ઉત્તਮ.",
      kn: "ಸೂರ್ಯನ ದೃಢತೆ ಮತ್ತು ಬುಧನ ಚುರುಕುತನ ಉದ್ಯಮ ಹಾಗೂ ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆಗೆ ಶ್ರೇಷ್ಠ.",
      ml: "സൂര്യന്റെ ആത്മവിശ്വാസവും ബുധന്റെ കാര്യക്ഷമതയും—സംരംഭകത്വത്തിനും വളർച്ചയ്ക്കും മികച്ചത്.",
      pa: "ਸੂਰਜ ਦੀ ਲੀਡਰਸ਼ਿਪ ਤੇ ਬੁੱਧ ਦੀ ਚੁਸਤੀ—ਕਾਰੋਬਾਰ ਤੇ ਤਕਨੀਕੀ ਤਰੱਕੀ ਲਈ ਵਧੀਆ।",
      or: "ସୂର୍ଯ୍ୟଙ୍କ ଦୃଢ଼ତା ଓ ବୁଧଙ୍କ ଚତୁରତା—ବ୍ୟବସାୟ ବିସ୍ତାର ଓ ରଣନୀତିରେ ଉତ୍ତମ।",
      as: "সূৰ্যৰ দৃঢ়তা আৰু বুধৰ কৌশলী বুদ্ধি—উদ্যোগ আৰু ব্যৱসায়িক প্ৰসাৰৰ বাবে উৎকৃষ্ট।",
    },
  },
  {
    mulank: 2,
    bhagyank: 7,
    reason: {
      en: "Moon empathy and Ketu intuition—deeply gifted in research, psychology, writing, and spiritual arts.",
      hi: "चंद्र की संवेदनशीलता और केतु की अंतर्दृष्टि—शोध, मनोविज्ञान, लेखन और आध्यात्मिक समझ में अद्वितीय।",
      hinglish: "Chandra ki empathy aur Ketu ki intuition—research, psychology, writing aur spiritual depth mein rare talent.",
      bn: "চন্দ্রের সংবেদনশীলতা ও কেতুর অন্তর্দৃষ্টি—গবেষণা, মনোবিজ্ঞান ও সৃজনশীল লেখায় অসাধারণ।",
      te: "చంద్ర సున్నితత్వం, కేతు అంతర్దృష్టి కలిసి పరిశోధన, మనస్తత్వ శాస్త్రం, రచనల్లో రాణిస్తాయి.",
      mr: "चंद्राची संवेदनशीलता आणि केतूची अंतर्दृष्टी—संशोधन, मानसशास्त्र आणि लेखनात विशेष यश.",
      ta: "சந்திர உணர்வும் கேது உள்ளுணர்வும் இணைந்து ஆய்வு, உளவியல், எழுத்தில் ஆழம் தரும்.",
      gu: "ચંદ્રની સંવેદનશીলતા અને કેતુની અંતર્દૃષ્ટિ—સંશોધન, મનોવિજ્ઞાન અને લેખનમાં ઉત્તਮ.",
      kn: "ಚಂದ್ರನ ಸಂವೇದನೆ ಮತ್ತು ಕೇತುವಿನ ಒಳನೋಟ ಸಂಶೋಧನೆ, ಮನೋವಿಜ್ಞಾನ, ಬರವಣಿಗೆಯಲ್ಲಿ ವಿಶೇಷ ಯಶಸ್ಸು.",
      ml: "ചന്ദ്രന്റെ സഹാനുഭൂതിയും കേതുവിന്റെ ഉൾക്കാഴ്ചയും—ഗവേഷണം, മനഃശാസ്ത്രം, എഴുത്ത് എന്നിവയിൽ മികവ്.",
      pa: "ਚੰਦਰ ਦੀ ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਤੇ ਕੇਤੂ ਦੀ ਅੰਤਰਦ੍ਰਿਸ਼ਟੀ—ਖੋਜ, ਮਨੋਵਿਗਿਆਨ ਤੇ ਲੇਖਣ ਲਈ ਵਿਲੱਖਣ।",
      or: "ଚନ୍ଦ୍ରଙ୍କ ସମ୍ବେଦନଶୀଳତା ଓ କେତୁଙ୍କ ଅନ୍ତର୍ଦୃଷ୍ଟି—ଗବେଷଣା ଓ ଲେଖନୀରେ ଅସାଧାରଣ।",
      as: "চন্দ্ৰৰ সংবেদনশীলতা আৰু কেতুৰ অন্তৰ্দৃষ্টি—গৱেষণা, মনোবিজ্ঞান আৰু লিখনিত অনন্য।",
    },
  },
  {
    mulank: 4,
    bhagyank: 8,
    reason: {
      en: "Rahu systems thinking paired with Saturn endurance—builds lasting technical, legal, or financial empires.",
      hi: "राहु की प्रणालीगत सोच और शनि का धैर्य—तकनीक, कानून, उद्योग और बड़े संगठनों में स्थायी सफलता।",
      hinglish: "Rahu ki analytical thinking aur Shani ki discipline—engineering, finance aur long-term scale banata hai.",
      bn: "রাহুর বিশ্লেষণী শক্তি ও শনির ধৈর্য—প্রযুক্তি, আইন ও বৃহৎ কাঠামো গঠনে দীর্ঘস্থায়ী সাফল্য আনে।",
      te: "రాహు విశ్లేషణ, శని క్రమశిక్షణ కలిసి టెక్నాలజీ, చట్టం, ఫైనాన్స్ రంగాల్లో స్థిరమైన విజయం ఇస్తాయి.",
      mr: "राहूची तांत्रिक दृष्टी आणि शनीची शिस्त—अभियांत्रिकी, कायदा आणि दीर्घकालीन उद्योगात मजबूत यश.",
      ta: "ராகு பகுப்பாய்வும் சனி ஒழுங்கும் சேர்ந்து தொழில்நுட்பம், சட்டம், நிதியில் நீடித்த வெற்றி தரும்.",
      gu: "રાહુની તર્કશક્તિ અને શનિની શિસ્ત—ટેકનોલોજી, કાયદો અને લાંબા ગાળાના ઉદ્યોગમાં સ્થાયી સફળતા.",
      kn: "ರಾಹು ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಶನಿ ಶಿಸ್ತು ತಂತ್ರಜ್ಞಾನ, ಕಾನೂನು, ಹಣಕಾಸಿನಲ್ಲಿ ಸ್ಥಿರ ಸಾಧನೆ ನೀಡುತ್ತದೆ.",
      ml: "രാഹുവിന്റെ വിശകലന ബുദ്ധിയും ശനിയുടെ അച്ചടക്കവും—ടെക്നോളജി, നിയമം, ധനകാര്യം എന്നിവയിൽ സ്ഥിരത.",
      pa: "ਰਾਹੂ ਦੀ ਤਕਨੀਕੀ ਸੋਚ ਤੇ ਸ਼ਨੀ ਦਾ ਸਬਰ—ਇੰਜੀਨੀਅਰਿੰਗ, ਕਾਨੂੰਨ ਤੇ ਵਿੱਤ ਵਿੱਚ ਟਿਕਾਊ ਸਫਲਤਾ।",
      or: "ରାହୁଙ୍କ ବିଶ୍ଳେଷଣ ଶକ୍ତି ଓ ଶନିଙ୍କ ଧୈର୍ଯ୍ୟ—ପ୍ରଯୁକ୍ତି ଓ ଅର୍ଥନୀତିରେ ଦୀର୍ଘସ୍ଥାୟୀ ସଫଳତା।",
      as: "ৰাহুৰ বিশ্লেষণী চিন্তা আৰু শনিৰ ধৈৰ্য—প্ৰযুক্তি, আইন আৰু বিত্তত স্থায়ী সফলতা আনে।",
    },
  },
  {
    mulank: 4,
    bhagyank: 5,
    reason: {
      en: "Rahu innovation grounded by Mercury practicality—fast execution in digital product and analytics.",
      hi: "राहु के नए विचार और बुध की व्यावहारिक समझ—डिजिटल तकनीक, डेटा और आधुनिक व्यापार में तेज़ प्रगति।",
      hinglish: "Rahu ka innovation aur Budha ki practicality—tech, analytics aur modern digital business mein fast growth.",
      bn: "রাহুর উদ্ভাবন ও বুধের ব্যবহারিক দক্ষতা—ডিজিটাল প্রযুক্তি ও ডেটা বিশ্লেষণে দ্রুত উন্নতি।",
      te: "రాహు ఆవిష్కరణ, బుధ ఆచరణాత్మకత కలిసి డిజిటల్, డేటా, టెక్ రంగాల్లో వేగవంతమైన ప్రగతి ఇస్తాయి.",
      mr: "राहूचे नावीन्य आणि बुधाची व्यावहारिकता—डिजिटल उत्पादन आणि विश्लेषणात वेगवान प्रगती.",
      ta: "ராகு புதுமையும் புதன் நடைமுறை அறிவும் டிஜிட்டல் மற்றும் தரவுத் துறைகளில் விரைவான வளர்ச்சி தரும்.",
      gu: "રાહુની નવીનતા અને બુધની વ્યવહારુ બુદ્ધિ—ડિજિટલ પ્રોડક્ટ અને એનાલિટિક્સમાં ઝડપી પ્રગતિ.",
      kn: "ರಾಹು ನಾವೀನ್ಯತೆ ಮತ್ತು ಬುಧನ ಪ್ರಾಯೋಗಿಕತೆ ಡಿಜಿಟಲ್ ಹಾಗೂ ಡೇಟಾ ಕ್ಷೇತ್ರದಲ್ಲಿ ವೇಗದ ಪ್ರಗತಿ ನೀಡುತ್ತದೆ.",
      ml: "രാഹുവിന്റെ പുതുമയും ബുധന്റെ പ്രായോഗികതയും—ഡിജിറ്റൽ ഉൽപ്പന്നങ്ങളിലും അനലിറ്റിക്സിലും വേഗത്തിലുള്ള വളർച്ച.",
      pa: "ਰਾਹੂ ਦੀ ਨਵੀਂ ਸੋਚ ਤੇ ਬੁੱਧ ਦੀ ਵਿਹਾਰਕਤਾ—ਡਿਜੀਟਲ ਟੈਕ ਤੇ ਡਾਟਾ ਖੇਤਰ ਵਿੱਚ ਤੇਜ਼ ਤਰੱਕੀ।",
      or: "ରାହୁଙ୍କ ନୂତନତ୍ୱ ଓ ବୁଧଙ୍କ ବ୍ୟବହାରିକ ଜ୍ଞାନ—ଡିଜିଟାଲ୍ ଓ ପ୍ରଯୁକ୍ତି କ୍ଷେത്രରେ ଦ୍ରୁତ ଉନ୍ନତି।",
      as: "ৰাহুৰ নতুন উদ্ভাৱন আৰু বুধৰ ব্যৱহাৰিক বুদ্ধি—ডিজিটেল প্ৰযুক্তিত দ্ৰুত অগ্ৰগতি।",
    },
  },
];

export interface InsightsCopy {
  sameTitle: string;
  sameP1: string;
  sameP2: string;
  sameBullets: string[];
  sameGridLabel: string;
  bestTitle: string;
  bestIntro: string;
  chartTitle: string;
  chartIntro: string;
  colMulank: string;
  colPlanet: string;
  colFriendly: string;
  colChallenging: string;
  chartNeutralNote: string;
  namankTitle: string;
  namankBody: string;
  namankBtnDob: string;
  namankBtnName: string;
  matrixBtn: string;
}

const INSIGHTS_COPY: Record<LocaleCode, InsightsCopy> = {
  en: {
    sameTitle: "What Happens When Mulank and Bhagyank Are the Same?",
    sameP1:
      "When your Mulank (birth day) and Bhagyank (full birth-date total) reduce to the same digit—such as Mulank 1 & Bhagyank 1, 5 & 5, or 7 & 7—both your instinctive nature and your long-term destiny are ruled by the exact same planet.",
    sameP2:
      "In Vedic numerology (Ank Shastra), this creates pure planetary amplification: you experience less inner tug-of-war between daily habits and life direction, and career clarity often arrives earlier. The main watch-out is over-amplifying that planet's blind spot under stress (for example, stubbornness in 1–1 or restlessness in 5–5), so deliberately balancing with friendly habits keeps growth steady.",
    sameBullets: [
      "Strong inner alignment: people experience you as consistent—what you say day to day matches your long-term path.",
      "Double planetary gifts: leadership, creativity, or analytical focus compounds rapidly when channeled into one craft.",
      "Blind-spot check: because there is no second planet to counterbalance stress, conscious routines and partner complementarity help most.",
    ],
    sameGridLabel: "Explore all 9 same-number Mulank & Bhagyank combinations (1×1 to 9×9):",
    bestTitle: "Best Mulank and Bhagyank Combinations",
    bestIntro:
      "While every pair can succeed with self-awareness, combinations ruled by natural planetary friends (Naisargika Maitri) create smoother momentum between daily instinct and destiny:",
    chartTitle: "Mulank & Bhagyank Friendly Numbers Chart (1–9)",
    chartIntro:
      "Use this quick reference chart to see each Mulank's friendly numbers (natural support) and challenging/growth numbers (disciplined effort). Click any number pair to read its full career, love, and remedy profile.",
    colMulank: "Mulank",
    colPlanet: "Ruling Planet",
    colFriendly: "Friendly Numbers",
    colChallenging: "Growth / Challenging",
    chartNeutralNote:
      "Numbers not listed under Friendly or Challenging act as neutral pairings—steady, balanced, and shaped mainly by your personal effort and Namank (name number).",
    namankTitle: "How Mulank, Bhagyank, and Namank Work Together",
    namankBody:
      "Mulank shows how you act naturally, Bhagyank shows where life pushes you long-term, and Namank (Chaldean name number) acts as the fine-tuning bridge between the two—especially helpful if your Mulank and Bhagyank are contrasting planets.",
    namankBtnDob: "Open Mulank & Bhagyank Calculator →",
    namankBtnName: "Check Your Namank Calculator →",
    matrixBtn: "Open Full 81-Pair Matrix →",
  },
  hi: {
    sameTitle: "जब मूलांक और भाग्यांक एक ही हों (Same Mulank & Bhagyank) तो क्या होता है?",
    sameP1:
      "जब आपका मूलांक (जन्म तारीख का अंक) और भाग्यांक (पूरी जन्मतिथि का कुल योग) एक ही संख्या पर आते हैं—जैसे 1-1, 3-3, 5-5 या 7-7—तो आपके स्वभाव और भाग्य दोनों का स्वामी एक ही ग्रह बन जाता है।",
    sameP2:
      "वैदिक अंक शास्त्र में इसे 'शुद्ध ग्रह-प्रबलता' माना जाता है। ऐसे व्यक्तियों के मन और जीवन लक्ष्य के बीच विरोधाभास कम होता है, जिससे करियर व दिशा की स्पष्टता जल्दी मिलती है। बस ध्यान यह रखना होता है कि तनाव में उस ग्रह की कमजोरी भी दोगुनी न हो जाए—जैसे 1-1 में ज़िद या 5-5 में चंचलता।",
    sameBullets: [
      "गहरा आंतरिक तालमेल: आपका रोज़ का व्यवहार और दीर्घकालिक जीवन उद्देश्य एक ही दिशा में काम करते हैं।",
      "दोगुनी ग्रह शक्ति: किसी एक क्षेत्र में गहरी विशेषज्ञता और तेज़ पहचान बनाने की क्षमता बढ़ जाती है।",
      "संतुलन का उपाय: क्योंकि कोई दूसरा ग्रह संतुलन के लिए नहीं होता, इसलिए मित्र अंकों की आदतें और नियमित दिनचर्या अपनाना बेहद लाभकारी रहता है।",
    ],
    sameGridLabel: "सभी 9 समान मूलांक-भाग्यांक संयोजन (1×1 से 9×9) विस्तार से पढ़ें:",
    bestTitle: "सर्वश्रेष्ठ मूलांक और भाग्यांक संयोजन (Best Combinations)",
    bestIntro:
      "सजग प्रयास से हर संयोजन सफल हो सकता है, लेकिन जब मूलांक और भाग्यांक के स्वामी ग्रह आपस में नैसर्गिक मित्र होते हैं, तब काम, रिश्तों और अवसरों में सहज गति मिलती है:",
    chartTitle: "मूलांक और भाग्यांक मित्र-शत्रु अंक चार्ट (Friendly Numbers Chart)",
    chartIntro:
      "नीचे दी गई तालिका में प्रत्येक मूलांक (1 से 9) के मित्र अंक और संघर्ष/सीख देने वाले अंक देखें। किसी भी जोड़ी पर क्लिक करके उसका करियर, प्रेम और उपाय विश्लेषण पढ़ें।",
    colMulank: "मूलांक",
    colPlanet: "स्वामी ग्रह",
    colFriendly: "मित्र अंक (Friendly)",
    colChallenging: "परिश्रम / चुनौती अंक",
    chartNeutralNote:
      "जो अंक ऊपर दोनों कॉलम में नहीं हैं, वे 'सम' (Neutral) माने जाते हैं—इनका फल आपके कर्म और नामांक (Name Number) के सहयोग पर निर्भर करता है।",
    namankTitle: "मूलांक, भाग्यांक और नामांक (Namank) एक साथ कैसे देखें?",
    namankBody:
      "मूलांक आपकी सहज प्रकृति है, भाग्यांक आपका जीवन-पथ है, और नामांक (नाम के अक्षरों का अंक) इन दोनों के बीच संतुलन बनाने वाला सेतु है—विशेषकर तब जब मूलांक और भाग्यांक परस्पर विरोधी ग्रहों के हों।",
    namankBtnDob: "मूलांक व भाग्यांक कैलकुलेटर खोलें →",
    namankBtnName: "अपना नामांक (Namank) जांचें →",
    matrixBtn: "सभी 81 जोड़ियों का मैट्रिक्स देखें →",
  },
  hinglish: {
    sameTitle: "Mulank aur Bhagyank Same Ho To Kya Hota Hai?",
    sameP1:
      "Jab aapka Mulank (birth day) aur Bhagyank (poori birth date ka total) same number par aate hain—jaise 1-1, 3-3, 5-5, ya 7-7—toh aapki nature aur destiny dono ko ek hi planet rule karta hai.",
    sameP2:
      "Vedic Ank Shastra mein ise pure planetary amplification kaha jaata hai. Aise logon mein inner confusion kam hota hai aur career clarity jaldi aati hai. Bas ek dhyan rakhna hota hai: stress mein us planet ka negative trait bhi double ho sakta hai (jaise 1-1 mein ego ya 5-5 mein restlessness), isliye friendly habits aur discipline zaroori hai.",
    sameBullets: [
      "Strong alignment: aapka daily behavior aur long-term life direction ek hi track par chalte hain.",
      "Double strength: ek specific skill ya career field mein fast mastery aur recognition milne ke chances badhte hain.",
      "Balance tip: kyunki second planet counterbalance ke liye nahi hota, grounded routine aur friendly-number support bahut kaam aata hai.",
    ],
    sameGridLabel: "Saare 9 same Mulank-Bhagyank combinations (1×1 se 9×9) detail mein dekhein:",
    bestTitle: "Best Mulank aur Bhagyank Combinations",
    bestIntro:
      "Har combination apni mehnat se successful ho sakta hai, lekin jab Mulank aur Bhagyank ke ruling planets natural friends hote hain toh career aur relationships mein smooth momentum milta hai:",
    chartTitle: "Mulank aur Bhagyank Friendly Number Chart (1–9)",
    chartIntro:
      "Is quick chart mein har Mulank (1–9) ke friendly numbers aur growth/challenging numbers dekhein. Kisi bhi pair par click karke uski poori report padhein.",
    colMulank: "Mulank",
    colPlanet: "Planet",
    colFriendly: "Friendly Numbers",
    colChallenging: "Growth / Challenging",
    chartNeutralNote:
      "Jo numbers dono columns mein nahi hain woh Neutral hote hain—inka result aapki consistency aur Namank (Name Number) par depend karta hai.",
    namankTitle: "Mulank, Bhagyank aur Namank Ko Saath Kaise Samjhein?",
    namankBody:
      "Mulank aapka natural style batata hai, Bhagyank aapki life journey ki direction dikhata hai, aur Namank (Name Number) dono ke beech tuning ka kaam karta hai—khaaskar tab jab Mulank aur Bhagyank contrasting hon.",
    namankBtnDob: "Mulank & Bhagyank Calculator Kholein →",
    namankBtnName: "Namank Calculator Check Karein →",
    matrixBtn: "Poora 81-Pair Matrix Dekhein →",
  },
  bn: {
    sameTitle: "মূলাঙ্ক ও ভাগ্যাঙ্ক এক হলে কী হয়?",
    sameP1:
      "যখন আপনার মূলাঙ্ক ও ভাগ্যাঙ্ক একই সংখ্যা হয় (যেমন ১-১, ৫-৫ বা ৭-৭), তখন স্বভাব ও ভাগ্য উভয়ই একই গ্রহের দ্বারা পরিচালিত হয়।",
    sameP2:
      "বৈদিক সংখ্যাতত্ত্বে একে বিশুদ্ধ গ্রহ-শক্তি বলা হয়। এতে জীবনের লক্ষ্য স্পষ্ট থাকে, তবে মানসিক চাপে একই গ্রহের দুর্বলতাও দ্বিগুণ হতে পারে—তাই সুশৃঙ্খল অভ্যাস ও ভারসাম্য জরুরি।",
    sameBullets: [
      "স্বভাব ও ভাগ্যের পূর্ণ সামঞ্জস্য তৈরি হয় এবং লক্ষ্য দ্রুত স্পষ্ট হয়।",
      "একই গ্রহের দ্বিগুণ গুণাবলী নির্দিষ্ট দক্ষতায় দ্রুত সাফল্য এনে দেয়।",
      "চাপের সময় একমুখী ঝোঁক সামলাতে বন্ধু-সংখ্যার অভ্যাস ও স্থির রুটিন সাহায্য করে।",
    ],
    sameGridLabel: "১×১ থেকে ৯×৯ পর্যন্ত সবগুলো অভিন্ন মূলাঙ্ক-ভাগ্যাঙ্ক জুটি দেখুন:",
    bestTitle: "সেরা মূলাঙ্ক ও ভাগ্যাঙ্ক জুটি",
    bestIntro:
      "প্রাকৃতিক বন্ধু গ্রহের অধীন মূলাঙ্ক ও ভাগ্যাঙ্ক জুটিগুলো কর্মজীবন ও সম্পর্কে সহজ ছন্দ তৈরি করে:",
    chartTitle: "মূলাঙ্ক ও ভাগ্যাঙ্ক বন্ধু সংখ্যার চার্ট (১–৯)",
    chartIntro:
      "প্রতিটি মূলাঙ্কের বন্ধু সংখ্যা এবং চ্যালেঞ্জিং সংখ্যা এক নজরে দেখুন; বিস্তারিত পড়তে যেকোনো জুটিতে ক্লিক করুন।",
    colMulank: "মূলাঙ্ক",
    colPlanet: "গ্রহ",
    colFriendly: "বন্ধু সংখ্যা",
    colChallenging: "চ্যালেঞ্জিং সংখ্যা",
    chartNeutralNote:
      "অন্যান্য সংখ্যাগুলো নিরপেক্ষ—এগুলোর ফল আপনার কর্ম ও নামাঙ্কের (Namank) ওপর নির্ভর করে।",
    namankTitle: "মূলাঙ্ক, ভাগ্যাঙ্ক ও নামাঙ্ক একসাথে কীভাবে কাজ করে",
    namankBody:
      "মূলাঙ্ক আপনার সহজাত স্বভাব, ভাগ্যাঙ্ক আপনার জীবনপথ এবং নামাঙ্ক এই দুয়ের মধ্যে সেতুবন্ধন তৈরি করে।",
    namankBtnDob: "মূলাঙ্ক ও ভাগ্যাঙ্ক ক্যালকুলেটর →",
    namankBtnName: "নামাঙ্ক ক্যালকুলেটর দেখুন →",
    matrixBtn: "সব ৮১টি জুটির ম্যাট্রিক্স দেখুন →",
  },
  te: {
    sameTitle: "మూలాంకం మరియు భాగ్యాంకం ఒకే సంఖ్య అయితే ఏమి జరుగుతుంది?",
    sameP1:
      "మీ మూలాంకం మరియు భాగ్యాంకం ఒకే సంఖ్యగా వచ్చినప్పుడు (ఉదాహరణకు 1-1, 5-5, 7-7), మీ స్వభావం మరియు విధి రెండింటినీ ఒకే గ్రహం నడిపిస్తుంది.",
    sameP2:
      "దీనివల్ల మనస్సులో గందరగోళం తక్కువగా ఉండి లక్ష్య స్పష్టత త్వరగా వస్తుంది. అయితే ఒత్తిడిలో ఆ గ్రహ బలహీనత కూడా పెరగకుండా క్రమశిక్షణతో సమతుల్యం పాటించాలి.",
    sameBullets: [
      "రోజువారీ ప్రవర్తన మరియు దీర్ఘకాలిక లక్ష్యం ఒకే దిశలో బలంగా పనిచేస్తాయి.",
      "ఒకే గ్రహ శక్తి రెట్టింపు కావడం వల్ల నైపుణ్యం వేగంగా అభివృద్ధి చెందుతుంది.",
      "మిత్ర సంఖ్యల అలవాట్లు మరియు సమతుల్య దినచర్య ఒత్తిడిని తగ్గిస్తాయి.",
    ],
    sameGridLabel: "1×1 నుండి 9×9 వరకు ఉన్న అన్ని ఒకే సంఖ్యల జంటలను చూడండి:",
    bestTitle: "ఉత్తమ మూలాంకం మరియు భాగ్యాంకం కలయికలు",
    bestIntro:
      "సహజ మిత్ర గ్రహాల కలయికలు కెరీర్ మరియు సంబంధాలలో సహజమైన పురోగతిని ఇస్తాయి:",
    chartTitle: "మూలాంకం & భాగ్యాంకం మిత్ర సంఖ్యల చార్ట్ (1–9)",
    chartIntro:
      "ప్రతి మూలాంకానికి ఉన్న మిత్ర సంఖ్యలు మరియు సవాలు సంఖ్యలను ఇక్కడ చూడండి; పూర్తి వివరాలు చదవడానికి ఏ జంటపైనైనా క్లిక్ చేయండి.",
    colMulank: "మూలాంకం",
    colPlanet: "గ్రహం",
    colFriendly: "మిత్ర సంఖ్యలు",
    colChallenging: "సవాలు / ఎదుగుదల",
    chartNeutralNote:
      "ఈ రెండింటిలో లేని సంఖ్యలు తటస్థంగా ఉంటాయి—అవి మీ శ్రమ మరియు నామాంకం (Namank) సహాయంపై ఆధారపడతాయి.",
    namankTitle: "మూలాంకం, భాగ్యాంకం మరియు నామాంకం కలిసి ఎలా పనిచేస్తాయి",
    namankBody:
      "మూలాంకం మీ సహజ శైలిని, భాగ్యాంకం మీ జీవిత గమ్యాన్ని సూచిస్తే, నామాంకం ఈ రెండింటి మధ్య సమన్వయాన్ని పెంచుతుంది.",
    namankBtnDob: "మూలాంకం & భాగ్యాంకం కాలిక్యులేటర్ →",
    namankBtnName: "నామాంకం కాలిక్యులేటర్ చూడండి →",
    matrixBtn: "మొత్తం 81 జంటల మ్యాట్రిక్స్ →",
  },
  mr: {
    sameTitle: "मूलांक आणि भाग्यांक एकच असतील तर काय होते?",
    sameP1:
      "जेव्हा तुमचा मूलांक आणि भाग्यांक एकाच अंकावर येतात (उदा. 1-1, 5-5 किंवा 7-7), तेव्हा तुमचा स्वभाव आणि नशीब दोन्ही एकाच ग्रहाच्या अधिपत्याखाली असतात.",
    sameP2:
      "यामुळे अंतर्गत संभ्रम कमी राहतो आणि करिअरची दिशा लवकर स्पष्ट होते. फक्त ताणतणावात त्या ग्रहाचे दोषही दुप्पट होऊ नयेत म्हणून नियमित सवयी आणि समतोल ठेवणे गरजेचे असते.",
    sameBullets: [
      "दैनिक स्वभाव आणि दीर्घकालीन ध्येय एकाच दिशेने काम करतात.",
      "एखाद्या कौशल्यात सखोल प्रावीण्य आणि ओळख लवकर मिळण्याची क्षमता वाढते.",
      "मित्र अंकांच्या सवयी आणि समतोल दिनचर्या ठेवल्यास एकांगीपणा टळतो.",
    ],
    sameGridLabel: "1×1 ते 9×9 मधील सर्व समान मूलांक-भाग्यांक जोड्या पहा:",
    bestTitle: "सर्वोत्तम मूलांक आणि भाग्यांक जोड्या",
    bestIntro:
      "नैसर्गिक मित्र ग्रहांच्या जोड्या काम, नाती आणि प्रगतीमध्ये सहज गती देतात:",
    chartTitle: "मूलांक आणि भाग्यांक मित्र अंक चार्ट (1–9)",
    chartIntro:
      "प्रत्येक मूलांकाचे मित्र अंक आणि आव्हानात्मक अंक येथे पहा; सविस्तर विश्लेषणासाठी कोणत्याही जोडीवर क्लिक करा.",
    colMulank: "मूलांक",
    colPlanet: "ग्रह",
    colFriendly: "मित्र अंक",
    colChallenging: "आव्हानात्मक अंक",
    chartNeutralNote:
      "उर्वरित अंक सम (Neutral) असतात—त्यांचे फळ तुमच्या प्रयत्नांवर आणि नामांकावर अवलंबून असते.",
    namankTitle: "मूलांक, भाग्यांक आणि नामांक एकत्र कसे काम करतात",
    namankBody:
      "मूलांक तुमची मूळ प्रवृत्ती दाखवतो, भाग्यांक जीवनाची दिशा दाखवतो आणि नामांक या दोघांमध्ये समतोल साधणारा दुवा ठरतो.",
    namankBtnDob: "मूलांक व भाग्यांक कॅल्क्युलेटर →",
    namankBtnName: "नामांक कॅल्क्युलेटर पहा →",
    matrixBtn: "सर्व 81 जोड्यांचा मॅट्रिक्स →",
  },
  ta: {
    sameTitle: "மூல எண்ணும் விதி எண்ணும் ஒன்றாக இருந்தால் என்ன நடக்கும்?",
    sameP1:
      "உங்கள் மூல எண்ணும் விதி எண்ணும் ஒரே எண்ணாக அமையும்போது (1-1, 5-5, 7-7 போல), உங்கள் இயல்பும் வாழ்க்கைப் பாதையும் ஒரே கிரகத்தால் வழிநடத்தப்படுகின்றன.",
    sameP2:
      "இதனால் மனக் குழப்பம் குறைந்து இலக்கு தெளிவாகத் தெரியும். ஆனால் மன அழுத்தத்தில் அந்த கிரகத்தின் பலவீனமும் இரட்டிப்பாகாமல் இருக்க ஒழுங்கான பழக்கவழக்கங்கள் அவசியம்.",
    sameBullets: [
      "தினசரி இயல்பும் நீண்டகால வாழ்க்கை நோக்கமும் ஒரே திசையில் செயல்படும்.",
      "ஒரே கிரகத்தின் ஆற்றல் இரட்டிப்பாவதால் ஒரு துறையில் விரைவான தேர்ச்சி கிடைக்கும்.",
      "நட்பு எண்களின் பழக்கங்களும் சமநிலையான தினசரி முறையும் மன அழுத்தத்தைக் குறைக்கும்.",
    ],
    sameGridLabel: "1×1 முதல் 9×9 வரையிலான அனைத்து ஒரே எண் இணைகளையும் பார்க்கவும்:",
    bestTitle: "சிறந்த மூல எண் & விதி எண் இணைகள்",
    bestIntro:
      "இயற்கை நட்பு கிரகங்களின் இணைகள் தொழில் மற்றும் உறவுகளில் சீரான முன்னேற்றத்தைத் தருகின்றன:",
    chartTitle: "மூல எண் & விதி எண் நட்பு எண்கள் அட்டவணை (1–9)",
    chartIntro:
      "ஒவ்வொரு மூல எண்ணிற்கும் உள்ள நட்பு மற்றும் சவால் எண்களைப் பாருங்கள்; முழு விளக்கத்திற்கு எந்த இணையையும் கிளிக் செய்யவும்.",
    colMulank: "மூல எண்",
    colPlanet: "கிரகம்",
    colFriendly: "நட்பு எண்கள்",
    colChallenging: "சவால் / வளர்ச்சி",
    chartNeutralNote:
      "மற்ற எண்கள் நடுநிலையானவை—அவற்றின் பலன் உங்கள் முயற்சியையும் நாம எண்ணையும் (Namank) பொறுத்தது.",
    namankTitle: "மூல எண், விதி எண் மற்றும் நாம எண் எவ்வாறு இணைந்து செயல்படுகின்றன",
    namankBody:
      "மூல எண் இயல்பையும், விதி எண் வாழ்க்கை திசையையும் காட்டும்; நாம எண் (பெயர் எண்) இவை இரண்டிற்கும் இடையே பாலமாகச் செயல்படுகிறது.",
    namankBtnDob: "மூல எண் & விதி எண் கணிப்பான் →",
    namankBtnName: "நாம எண் கணிப்பானைப் பார்க்கவும் →",
    matrixBtn: "முழு 81-இணை அட்டவணை →",
  },
  gu: {
    sameTitle: "મૂળાંક અને ભાગ્યાંક એક જ હોય તો શું થાય?",
    sameP1:
      "જ્યારે તમારો મૂળાંક અને ભાગ્યાંક એક જ અંક પર આવે (જેમ કે 1-1, 5-5 કે 7-7), ત્યારે તમારો સ્વભાવ અને ભાગ્ય બંને એક જ ગ્રહના પ્રભાવમાં હોય છે.",
    sameP2:
      "વૈદિક અંકશાસ્ત્ર મુજબ તેનાથી જીવનમાં સ્પષ્ટતા જલ્દી આવે છે. જોકે તણાવમાં તે જ ગ્રહની નબળાઈ પણ વધી ન જાય તે માટે સંતુલিত દિનચર્યા રાખવી જરૂરી છે.",
    sameBullets: [
      "દૈનિક સ્વભાવ અને જીવનનું લાંબા ગાળાનું લક્ષ્ય એક જ દિશામાં રહે છે.",
      "એક જ ગ્રહની બમણી શક્તિ કોઈ એક ક્ષેત્રમાં ઝડપી નિપુણતા આપે છે.",
      "મિત્ર અંકોની ટેવો અને નિયમિતતા રાખવાથી સંતુલન જળવાય છે.",
    ],
    sameGridLabel: "1×1 થી 9×9 સુધીના બધા સમાન મૂળાંક-ભાગ્યાંક જોડાં જુઓ:",
    bestTitle: "શ્રેષ્ઠ મૂળાંક અને ભાગ્યાંક જોડાં",
    bestIntro:
      "કુદરતી મિત્ર ગ્રહોની જોડી કારકિર્દી અને સંબંધોમાં સરળ પ્રગતિ આપે છે:",
    chartTitle: "મૂળાંક અને ભાગ્યાંક મિત્ર અંક ચાર્ટ (1–9)",
    chartIntro:
      "દરેક મૂળાંકના મિત્ર અંકો અને પડકારરૂપ અંકો અહીં જુઓ; સંપૂર્ણ વિગત માટે કોઈપણ જોડી પર ક્લિક કરો.",
    colMulank: "મૂળાંક",
    colPlanet: "ગ્રહ",
    colFriendly: "મિત્ર અંકો",
    colChallenging: "પડકાર / વિકાસ",
    chartNeutralNote:
      "બાકીના અંકો સમ (Neutral) ગણાય છે—તેમનું ફળ તમારા પ્રયત્નો અને નામાંક પર આધાર રાખે છે.",
    namankTitle: "મૂળાંક, ભાગ્યાંક અને નામાંક સાથે મળીને કેવી રીતે કામ કરે છે",
    namankBody:
      "મૂળાંક તમારો સ્વભાવ બતાવે છે, ભાગ્યાંક જીવનની દિશા બતાવે છે અને નામાંક બંને વચ્ચે સંતુલન બનાવવાનું કામ કરે છે.",
    namankBtnDob: "મૂળાંક અને ભાગ્યાંક કેલ્ક્યુલેટર →",
    namankBtnName: "નામાંક કેલ્ક્યુલેટર તપાસો →",
    matrixBtn: "સંપૂર્ણ 81-જોડી મેટ્રિક્સ →",
  },
  kn: {
    sameTitle: "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಒಂದೇ ಆಗಿದ್ದರೆ ಏನಾಗುತ್ತದೆ?",
    sameP1:
      "ನಿಮ್ಮ ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಒಂದೇ ಸಂಖ್ಯೆಯಾದಾಗ (ಉದಾ. 1-1, 5-5, 7-7), ನಿಮ್ಮ ಸ್ವಭಾವ ಮತ್ತು ಭಾಗ್ಯ ಎರಡನ್ನೂ ಒಂದೇ ಗ್ರಹವು ನಿಯಂತ್ರಿಸುತ್ತದೆ.",
    sameP2:
      "ಇದರಿಂದ ಆಂತರಿಕ ಗೊಂದಲ ಕಡಿಮೆಯಾಗಿ ಗುರಿ ಬೇಗ ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ. ಒತ್ತಡದಲ್ಲಿ ಆ ಗ್ರಹದ ದೌರ್ಬಲ್ಯವೂ ದ್ವಿಗುಣವಾಗದಂತೆ ಸಮತೋಲಿತ ದಿನಚರಿ ಪಾಲಿಸುವುದು ಉತ್ತಮ.",
    sameBullets: [
      "ದೈನಂದಿನ ಸ್ವಭಾವ ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಗುರಿ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಸಾಗುತ್ತವೆ.",
      "ಒಂದೇ ಗ್ರಹದ ದ್ವಿಗುಣ ಬಲವು ಒಂದು ಕ್ಷೇತ್ರದಲ್ಲಿ ವೇಗದ ಪರಿಣತಿ ತರುತ್ತದೆ.",
      "ಮಿತ್ರ ಸಂಖ್ಯೆಗಳ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ನಿಯಮಿತತೆ ಸಮತೋಲನ ಕಾಪಾಡುತ್ತವೆ.",
    ],
    sameGridLabel: "1×1 ರಿಂದ 9×9 ರವರೆಗಿನ ಎಲ್ಲಾ ಒಂದೇ ಸಂಖ್ಯೆಯ ಜೋಡಿಗಳನ್ನು ನೋಡಿ:",
    bestTitle: "ಅತ್ಯುತ್ತಮ ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕ ಜೋಡಿಗಳು",
    bestIntro:
      "ನೈಸರ್ಗಿಕ ಮಿತ್ರ ಗ್ರಹಗಳ ಜೋಡಿಗಳು ವೃತ್ತಿ ಮತ್ತು ಸಂಬಂಧಗಳಲ್ಲಿ ಸುಗಮ ಪ್ರಗತಿ ನೀಡುತ್ತವೆ:",
    chartTitle: "ಮೂಲಾಂಕ & ಭಾಗ್ಯಾಂಕ ಮಿತ್ರ ಸಂಖ್ಯೆಗಳ ಚಾರ್ಟ್ (1–9)",
    chartIntro:
      "ಪ್ರತಿ ಮೂಲಾಂಕದ ಮಿತ್ರ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಸವಾಲಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ; ಪೂರ್ಣ ವಿವರಗಳಿಗೆ ಯಾವುದೇ ಜೋಡಿಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    colMulank: "ಮೂಲಾಂಕ",
    colPlanet: "ಗ್ರಹ",
    colFriendly: "ಮಿತ್ರ ಸಂಖ್ಯೆಗಳು",
    colChallenging: "ಸವಾಲು / ಬೆಳವಣಿಗೆ",
    chartNeutralNote:
      "ಉಳಿದ ಸಂಖ್ಯೆಗಳು ತಟಸ್ಥವಾಗಿರುತ್ತವೆ—ಅವುಗಳ ಫಲ ನಿಮ್ಮ ಪ್ರಯತ್ನ ಮತ್ತು ನಾಮಾಂಕದ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.",
    namankTitle: "ಮೂಲಾಂಕ, ಭಾಗ್ಯಾಂಕ ಮತ್ತು ನಾಮಾಂಕ ಒಟ್ಟಾಗಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ",
    namankBody:
      "ಮೂಲಾಂಕ ನಿಮ್ಮ ಸಹಜ ಸ್ವಭಾವವನ್ನು, ಭಾಗ್ಯಾಂಕ ಜೀವನದ ದಿಕ್ಕನ್ನು ತೋರಿಸಿದರೆ, ನಾಮಾಂಕ ಅವೆರಡರ ನಡುವೆ ಸಮತೋಲನ ತರುತ್ತದೆ.",
    namankBtnDob: "ಮೂಲಾಂಕ & ಭಾಗ್ಯಾಂಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್ →",
    namankBtnName: "ನಾಮಾಂಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ನೋಡಿ →",
    matrixBtn: "ಪೂರ್ಣ 81-ಜೋಡಿ ಮ್ಯಾಟ್ರಿಕ್ಸ್ →",
  },
  ml: {
    sameTitle: "മൂലാംഗവും ഭാഗ്യാങ്കവും ഒന്നായാൽ എന്ത് സംഭവിക്കും?",
    sameP1:
      "നിങ്ങളുടെ മൂലാംഗവും ഭാഗ്യാങ്കവും ഒരേ സംഖ്യയാകുമ്പോൾ (ഉദാ. 1-1, 5-5, 7-7), നിങ്ങളുടെ സ്വഭാവത്തെയും ഭാഗ്യത്തെയും ഒരേ ഗ്രഹമാണ് നയിക്കുന്നത്.",
    sameP2:
      "ഇത് ജീവിതലക്ഷ്യത്തിൽ വേഗത്തിലുള്ള വ്യക്തത നൽകുന്നു. എന്നാൽ സമ്മർദ്ദത്തിൽ ആ ഗ്രഹത്തിന്റെ ദൗർബല്യവും ഇരട്ടിക്കാതിരിക്കാൻ കൃത്യമായ ദിനചര്യയും സമതുലിതാവസ്ഥയും പാലിക്കണം.",
    sameBullets: [
      "ദൈനംദിന സ്വഭാവവും ദീർഘകാല ജീവിത ലക്ഷ്യവും ഒരേ ദിശയിൽ പ്രവർത്തിക്കുന്നു.",
      "ഒരേ ഗ്രഹശക്തി ഇരട്ടിക്കുന്നതിനാൽ ഒരു മേഖലയിൽ വേഗത്തിൽ പ്രാവീണ്യം നേടാനാകും.",
      "മിത്ര സംഖ്യകളുടെ ശീലങ്ങളും സമതുലിതമായ ജീവിതശൈലിയും പിന്തുണ നൽകും.",
    ],
    sameGridLabel: "1×1 മുതൽ 9×9 വരെയുള്ള എല്ലാ സമാന സംഖ്യാ ജോഡികളും കാണുക:",
    bestTitle: "മികച്ച മൂലാംഗം & ഭാഗ്യാങ്കം ജോഡികൾ",
    bestIntro:
      "സ്വാഭാവിക മിത്ര ഗ്രഹങ്ങൾ ചേരുന്ന ജോഡികൾ കരിയറിലും ബന്ധങ്ങളിലും മികച്ച പുരോഗതി നൽകുന്നു:",
    chartTitle: "മൂലാംഗം & ഭാഗ്യാങ്കം മിത്ര സംഖ്യാ ചാർട്ട് (1–9)",
    chartIntro:
      "ഓരോ മൂലാംഗത്തിന്റെയും മിത്ര സംഖ്യകളും വെല്ലുവിളി സംഖ്യകളും ഇവിടെ കാണാം; പൂർണ്ണ വിവരങ്ങൾക്കായി ഏതെങ്കിലും ജോഡിയിൽ ക്ലിക്ക് ചെയ്യുക.",
    colMulank: "മൂലാംഗം",
    colPlanet: "ഗ്രഹം",
    colFriendly: "മിത്ര സംഖ്യകൾ",
    colChallenging: "വെല്ലുവിളി / വളർച്ച",
    chartNeutralNote:
      "മറ്റ് സംഖ്യകൾ നിഷ്പക്ഷമാണ്—അവയുടെ ഫലം നിങ്ങളുടെ പ്രയത്നത്തെയും നാമാങ്കത്തെയും ആശ്രയിച്ചിരിക്കും.",
    namankTitle: "മൂലാംഗവും ഭാഗ്യാങ്കവും നാമാങ്കവും എങ്ങനെ ഒരുമിച്ച് പ്രവർത്തിക്കുന്നു",
    namankBody:
      "മൂലാംഗം നിങ്ങളുടെ സ്വാഭാവിക രീതിയും ഭാഗ്യാങ്കം ജീവിതഗതിയും കാണിക്കുമ്പോൾ, നാമാങ്കം ഇവ രണ്ടിനെയും സമന്വയിപ്പിക്കുന്നു.",
    namankBtnDob: "മൂലാംഗം & ഭാഗ്യാങ്കം കാൽക്കുലേറ്റർ →",
    namankBtnName: "നാമാങ്കം കാൽക്കുലേറ്റർ തുറക്കുക →",
    matrixBtn: "മുഴുവൻ 81-ജോഡി മാട്രിക്സ് →",
  },
  pa: {
    sameTitle: "ਜਦੋਂ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਇੱਕੋ ਹੋਣ ਤਾਂ ਕੀ ਹੁੰਦਾ ਹੈ?",
    sameP1:
      "ਜਦੋਂ ਤੁਹਾਡਾ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਇੱਕੋ ਅੰਕ ਉੱਤੇ ਆਉਂਦੇ ਹਨ (ਜਿਵੇਂ 1-1, 5-5 ਜਾਂ 7-7), ਤਾਂ ਤੁਹਾਡੇ ਸੁਭਾਅ ਅਤੇ ਕਿਸਮਤ ਦੋਵਾਂ ਦਾ ਮਾਲਕ ਇੱਕੋ ਗ੍ਰਹਿ ਹੁੰਦਾ ਹੈ।",
    sameP2:
      "ਇਸ ਨਾਲ ਮਨ ਵਿੱਚ ਦੁਬਿਧਾ ਘੱਟ ਹੁੰਦੀ ਹੈ ਅਤੇ ਜੀਵਨ ਦੀ ਦਿਸ਼ਾ ਜਲਦੀ ਸਪੱਸ਼ਟ ਹੁੰਦੀ ਹੈ। ਬੱਸ ਤਣਾਅ ਵਿੱਚ ਉਸ ਗ੍ਰਹਿ ਦੀ ਕਮਜ਼ੋਰੀ ਨਾ ਵਧੇ, ਇਸ ਲਈ ਸੰਤੁਲਿਤ ਰੁਟੀਨ ਰੱਖਣਾ ਜ਼ਰੂਰੀ ਹੈ।",
    sameBullets: [
      "ਰੋਜ਼ਾਨਾ ਸੁਭਾਅ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਦੇ ਟੀਚੇ ਇੱਕੋ ਦਿਸ਼ਾ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਹਨ।",
      "ਇੱਕੋ ਗ੍ਰਹਿ ਦੀ ਦੁੱਗਣੀ ਤਾਕਤ ਕਿਸੇ ਇੱਕ ਹੁਨਰ ਵਿੱਚ ਤੇਜ਼ੀ ਨਾਲ ਮਾਹਰ ਬਣਾਉਂਦੀ ਹੈ।",
      "ਮਿੱਤਰ ਅੰਕਾਂ ਦੀਆਂ ਆਦਤਾਂ ਅਤੇ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਸੰਤੁਲਨ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।",
    ],
    sameGridLabel: "1×1 ਤੋਂ 9×9 ਤੱਕ ਸਾਰੀਆਂ ਇੱਕੋ ਜਿਹੀਆਂ ਮੂਲਾਂਕ-ਭਾਗਾਂਕ ਜੋੜੀਆਂ ਵੇਖੋ:",
    bestTitle: "ਸਭ ਤੋਂ ਵਧੀਆ ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਜੋੜੀਆਂ",
    bestIntro:
      "ਕੁਦਰਤੀ ਮਿੱਤਰ ਗ੍ਰਹਿਆਂ ਵਾਲੀਆਂ ਜੋੜੀਆਂ ਕਰੀਅਰ ਅਤੇ ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਸੁਖਾਲੀ ਤਰੱਕੀ ਦਿੰਦੀਆਂ ਹਨ:",
    chartTitle: "ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਮਿੱਤਰ ਅੰਕ ਚਾਰਟ (1–9)",
    chartIntro:
      "ਹਰੇਕ ਮੂਲਾਂਕ ਦੇ ਮਿੱਤਰ ਅਤੇ ਚੁਣੌਤੀ ਵਾਲੇ ਅੰਕ ਵੇਖੋ; ਪੂਰੀ ਰਿਪੋਰਟ ਪੜ੍ਹਨ ਲਈ ਕਿਸੇ ਵੀ ਜੋੜੀ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।",
    colMulank: "ਮੂਲਾਂਕ",
    colPlanet: "ਗ੍ਰਹਿ",
    colFriendly: "ਮਿੱਤਰ ਅੰਕ",
    colChallenging: "ਚੁਣੌਤੀ / ਵਿਕਾਸ",
    chartNeutralNote:
      "ਬਾਕੀ ਅੰਕ ਨਿਰਪੱਖ ਹੁੰਦੇ ਹਨ—ਉਨ੍ਹਾਂ ਦਾ ਨਤੀਜਾ ਤੁਹਾਡੀ ਮਿਹਨਤ ਅਤੇ ਨਾਮਾਂਕ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।",
    namankTitle: "ਮੂਲਾਂਕ, ਭਾਗਾਂਕ ਅਤੇ ਨਾਮਾਂਕ ਇਕੱਠੇ ਕਿਵੇਂ ਕੰਮ ਕਰਦੇ ਹਨ",
    namankBody:
      "ਮੂਲਾਂਕ ਤੁਹਾਡੇ ਕੁਦਰਤੀ ਸੁਭਾਅ ਨੂੰ, ਭਾਗਾਂਕ ਜੀਵਨ ਦੀ ਦਿਸ਼ਾ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ ਅਤੇ ਨਾਮਾਂਕ ਦੋਵਾਂ ਵਿੱਚ ਸੰਤੁਲਨ ਬਣਾਉਂਦਾ ਹੈ।",
    namankBtnDob: "ਮੂਲਾਂਕ ਤੇ ਭਾਗਾਂਕ ਕੈਲਕੁਲੇਟਰ →",
    namankBtnName: "ਨਾਮਾਂਕ ਕੈਲਕੁਲੇਟਰ ਵੇਖੋ →",
    matrixBtn: "ਸਾਰੀਆਂ 81 ਜੋੜੀਆਂ ਦਾ ਮੈਟ੍ਰਿਕਸ →",
  },
  or: {
    sameTitle: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ସମାନ ହେଲେ କଣ ହୁଏ?",
    sameP1:
      "ଯେତେବେଳେ ଆପଣଙ୍କ ମୂଳାଙ୍କ ଏବଂ ଭାଗ୍ୟାଙ୍କ ଗୋଟିଏ ସଂଖ୍ୟା ହୁଏ (ଯେପରି 1-1, 5-5 କିମ୍ବା 7-7), ସେତେବେଳେ ସ୍ୱଭାବ ଓ ଭାଗ୍ୟ ଉଭୟ ଗୋଟିଏ ଗ୍ରହ ଦ୍ୱାରା ପରିଚାଳିତ ହୁଅନ୍ତି।",
    sameP2:
      "ଏହା ଦ୍ୱାରା ଲକ୍ଷ୍ୟ ସ୍ପଷ୍ଟ ରହେ ଏବଂ ଦ୍ୱନ୍ଦ୍ୱ କମ୍ ହୁଏ। କେବଳ ଚାପ ସମୟରେ ସେହି ଗ୍ରହର ଦୁର୍ବଳତା ଯେପରି ଦ୍ୱିଗୁଣିତ ନ ହୁଏ, ସେଥିପାଇଁ ସୁସ୍ଥ ଅଭ୍ୟାସ ଜରୁରୀ।",
    sameBullets: [
      "ଦୈନନ୍ଦିନ ଆଚରଣ ଏବଂ ଦୀର୍ଘକାଳୀନ ଲକ୍ଷ୍ୟ ଗୋଟିଏ ଦିଗରେ କାମ କରେ।",
      "ଗୋଟିଏ ଗ୍ରହର ଦ୍ୱିଗୁଣିତ ଶକ୍ତି ନିର୍ଦ୍ଦିଷ୍ଟ କ୍ଷେତ୍ରରେ ଦ୍ରୁତ ଦକ୍ଷତା ଦିଏ।",
      "ମିତ୍ର ସଂଖ୍ୟାର ଅଭ୍ୟାସ ଓ ଶୃଙ୍ଖଳା ସନ୍ତୁଳନ ରକ୍ଷା କରେ।",
    ],
    sameGridLabel: "1×1 ରୁ 9×9 ପର୍ଯ୍ୟନ୍ତ ସମସ୍ତ ସମାନ ମୂଳାଙ୍କ-ଭାଗ୍ୟାଙ୍କ ଯୋଡ଼ି ଦେଖନ୍ତୁ:",
    bestTitle: "ଶ୍ରେଷ୍ଠ ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ଯୋଡ଼ି",
    bestIntro:
      "ପ୍ରାକୃତିକ ମିତ୍ର ଗ୍ରହଙ୍କ ଯୋଡ଼ି କର୍ମଜୀବନ ଓ ସମ୍ପର୍କରେ ସହଜ ଉନ୍ନତି ଆଣେ:",
    chartTitle: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ମିତ୍ର ସଂଖ୍ୟା ଚାର୍ଟ (1–9)",
    chartIntro:
      "ପ୍ରତ୍ୟେକ ମୂଳାଙ୍କର ମିତ୍ର ଓ ଆହ୍ୱାନପୂର୍ଣ୍ଣ ସଂଖ୍ୟା ଦେଖନ୍ତୁ; ସମ୍ପୂର୍ଣ୍ଣ ବିବରଣୀ ପାଇଁ ଯେକୌଣସି ଯୋଡ଼ିରେ କ୍ଲିକ୍ କରନ୍ତୁ।",
    colMulank: "ମୂଳାଙ୍କ",
    colPlanet: "ଗ୍ରହ",
    colFriendly: "ମିତ୍ର ସଂଖ୍ୟା",
    colChallenging: "ଆହ୍ୱାନ / ଉନ୍ନତି",
    chartNeutralNote:
      "ବାକି ସଂଖ୍ୟାଗୁଡ଼ିକ ନିରପେକ୍ଷ—ଏହାର ଫଳ ଆପଣଙ୍କ ପରିଶ୍ରମ ଓ ନାମାଙ୍କ ଉପରେ ନିର୍ଭର କରେ।",
    namankTitle: "ମୂଳାଙ୍କ, ଭାଗ୍ୟାଙ୍କ ଓ ନାମାଙ୍କ ଏକତ୍ର କିପରି କାମ କରନ୍ତି",
    namankBody:
      "ମୂଳାଙ୍କ ଆପଣଙ୍କ ସ୍ୱଭାବ, ଭାଗ୍ୟାଙ୍କ ଜୀବନର ଦିଗ ଏବଂ ନାମାଙ୍କ ଉଭୟଙ୍କ ମଧ୍ୟରେ ସମନ୍ୱୟ ସୃଷ୍ଟି କରେ।",
    namankBtnDob: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ କାଲକୁଲେଟର →",
    namankBtnName: "ନାମାଙ୍କ କାଲକୁଲେଟର ଦେଖନ୍ତୁ →",
    matrixBtn: "ସମସ୍ତ 81 ଯୋଡ଼ିର ମ୍ୟାଟ୍ରିକ୍ସ →",
  },
  as: {
    sameTitle: "মূলাংক আৰু ভাগ্যাংক একে হ'লে কি হয়?",
    sameP1:
      "যেতিয়া আপোনাৰ মূলাংক আৰু ভাগ্যাংক একে সংখ্যা হয় (যেনে ১-১, ৫-৫ বা ৭-৭), তেতিয়া স্বভাৱ আৰু ভাগ্য দুয়োটাই একেটা গ্ৰহৰ অধীনত থাকে।",
    sameP2:
      "বৈদিক সংখ্যাতত্ত্ব অনুসৰি ইয়াৰ ফলত জীৱনৰ লক্ষ্য সোনকালে স্পষ্ট হয়। কিন্তু চাপৰ সময়ত সেই গ্ৰহৰ দুৰ্বলতাও দুগুণ নহ'বলৈ সুশৃংখল অভ্যাস বজাই ৰখা উচিত।",
    sameBullets: [
      "দৈনন্দিন স্বভাৱ আৰু দীৰ্ঘম্যাদী জীৱন লক্ষ্য একে দিশত আগবাঢ়ে।",
      "একেটা গ্ৰহৰ দুগুণ শক্তিয়ে নিৰ্দিষ্ট দক্ষতাত দ্ৰুত উন্নতি আনে।",
      "মিত্ৰ সংখ্যাৰ অভ্যাস আৰু নিয়মীয়া দিনচৰ্যাই ভাৰসাম্য ৰক্ষা কৰে।",
    ],
    sameGridLabel: "১×১ ৰ পৰা ৯×৯ লৈকে সকলো একে সংখ্যাৰ যুটি চাওক:",
    bestTitle: "শ্ৰেষ্ঠ মূলাংক আৰু ভাগ্যাংক যুটি",
    bestIntro:
      "স্বাভাৱিক মিত্ৰ গ্ৰহৰ যুটিসমূহে কৰ্মজীৱন আৰু সম্পৰ্কত সহজ গতি আনে:",
    chartTitle: "মূলাংক আৰু ভাগ্যাংক মিত্ৰ সংখ্যাৰ তালিকা (১–৯)",
    chartIntro:
      "প্ৰতিটো মূলাংকৰ মিত্ৰ আৰু প্ৰত্যাহ্বানমূলক সংখ্যা ইয়াত চাওক; সম্পূৰ্ণ বিৱৰণৰ বাবে যিকোনো যুটিত ক্লিক কৰক।",
    colMulank: "মূলাংক",
    colPlanet: "গ্ৰহ",
    colFriendly: "মিত্ৰ সংখ্যা",
    colChallenging: "প্ৰত্যাহ্বান / উন্নতি",
    chartNeutralNote:
      "বাকী সংখ্যাবোৰ নিৰপেক্ষ—এইবোৰৰ ফল আপোনাৰ কৰ্ম আৰু নামাংকৰ ওপৰত নিৰ্ভৰ কৰে।",
    namankTitle: "মূলাংক, ভাগ্যাংক আৰু নামাংক একেলগে কেনেকৈ কাম কৰে",
    namankBody:
      "মূলাংকই আপোনাৰ স্বভাৱ, ভাগ্যাংকই জীৱনৰ পথ আৰু নামাংকই দুয়োটাৰ মাজত সংযোগ স্থাপন কৰে।",
    namankBtnDob: "মূলাংক আৰু ভাগ্যাংক কেলকুলেটৰ →",
    namankBtnName: "নামাংক কেলকুলেটৰ চাওক →",
    matrixBtn: "সকলো ৮১টা যুটিৰ মেট্ৰিক্স →",
  },
};

export function getMulankBhagyankInsightsCopy(lang: LocaleCode): InsightsCopy {
  return INSIGHTS_COPY[lang] ?? INSIGHTS_COPY.en;
}

export interface CombinedCalcUi {
  nameLabel: string;
  namePlaceholder: string;
  nameHint: string;
  namankLabel: string;
  namankSub: string;
  namankCta: string;
  pairCta: string;
  triadTitle: string;
  triadIntro: string;
  triadMulankBody: string;
  triadBhagyankBody: string;
  triadNamankBody: string;
}

const COMBINED_CALC_UI: Record<LocaleCode, CombinedCalcUi> = {
  en: {
    nameLabel: "Full Name for Namank (optional)",
    namePlaceholder: "e.g. Rahul Verma (A–Z letters)",
    nameHint: "Add your name to calculate Chaldean Namank alongside Mulank & Bhagyank.",
    namankLabel: "Namank",
    namankSub: "Name Number · Chaldean",
    namankCta: "Open Full Namank Guide",
    pairCta: "Read this Mulank × Bhagyank combination",
    triadTitle: "What Are Mulank, Bhagyank, and Namank?",
    triadIntro:
      "Traditional Vedic numerology reads three core numbers together—how you act instinctively (Mulank), where your life path leads (Bhagyank), and how your name supports both (Namank).",
    triadMulankBody:
      "Calculated from your day of birth (1–31) reduced to 1–9. Governs temperament, reflexes, and daily style.",
    triadBhagyankBody:
      "Calculated from your full date of birth (DD+MM+YYYY). Reveals destiny, career arc, and major life lessons.",
    triadNamankBody:
      "Calculated from the Chaldean letter values of your name. Acts as a tunable bridge balancing Mulank and Bhagyank.",
  },
  hi: {
    nameLabel: "पूरा नाम — नामांक के लिए (वैकल्पिक)",
    namePlaceholder: "जैसे: Rahul Verma (अंग्रेज़ी अक्षर)",
    nameHint: "मूलांक और भाग्यांक के साथ अपना कैल्डियन नामांक भी तुरंत जानने के लिए नाम लिखें।",
    namankLabel: "नामांक",
    namankSub: "Name Number · कैल्डियन",
    namankCta: "पूरा नामांक विश्लेषण पढ़ें",
    pairCta: "यह मूलांक × भाग्यांक कॉम्बिनेशन पढ़ें",
    triadTitle: "मूलांक, भाग्यांक और नामांक क्या हैं?",
    triadIntro:
      "भारतीय वैदिक अंक ज्योतिष में जीवन का पूरा चित्र समझने के लिए ये तीनों अंक एक साथ देखे जाते हैं—मूलांक (जन्म दिन), भाग्यांक (पूरी जन्मतिथि) और नामांक (नाम के अक्षर)।",
    triadMulankBody:
      "जन्म की तारीख (1–31) को जोड़कर 1–9 में निकाला जाता है। यह आपका मूल स्वभाव, आदतें और सोच दर्शाता है।",
    triadBhagyankBody:
      "पूरी जन्मतिथि (दिन+माह+वर्ष) से निकलता है। यह आपके जीवन-पथ, करियर और बड़े अवसरों की दिशा बताता है।",
    triadNamankBody:
      "नाम के अंग्रेज़ी अक्षरों के कैल्डियन मान से निकलता है। यह मूलांक और भाग्यांक के बीच संतुलन बनाने का सेतु है।",
  },
  hinglish: {
    nameLabel: "Full Name — Namank ke liye (optional)",
    namePlaceholder: "Jaise: Rahul Verma (A–Z letters)",
    nameHint: "Mulank aur Bhagyank ke saath apna Chaldean Namank check karne ke liye name likhein.",
    namankLabel: "Namank",
    namankSub: "Name Number · Chaldean",
    namankCta: "Poora Namank Guide Padhein",
    pairCta: "Yeh Mulank × Bhagyank combination padhein",
    triadTitle: "Mulank, Bhagyank aur Namank Kya Hote Hain?",
    triadIntro:
      "Vedic numerology mein complete chart samajhne ke liye yeh teenon numbers saath dekhe jaate hain—Mulank (birth day), Bhagyank (poori birth date) aur Namank (name vibration).",
    triadMulankBody:
      "Birth day (1–31) se 1–9 mein nikalta hai. Yeh aapka natural behavior aur daily style batata hai.",
    triadBhagyankBody:
      "Poori birth date (DD+MM+YYYY) ke total se banta hai. Yeh life path aur long-term career direction dikhata hai.",
    triadNamankBody:
      "Name ke letters ke Chaldean value se banta hai. Yeh Mulank aur Bhagyank ke beech balance banane ka kaam karta hai.",
  },
  bn: {
    nameLabel: "পুরো নাম — নামাঙ্কের জন্য (ঐচ্ছিক)",
    namePlaceholder: "যেমন: Rahul Verma (A–Z অক্ষর)",
    nameHint: "মূলাঙ্ক ও ভাগ্যাঙ্কের সাথে নামাঙ্ক হিসাব করতে নাম লিখুন।",
    namankLabel: "নামাঙ্ক",
    namankSub: "নাম সংখ্যা · ক্যালডিয়ান",
    namankCta: "নামাঙ্ক গাইড পড়ুন",
    pairCta: "এই মূলাঙ্ক × ভাগ্যাঙ্ক জুটি পড়ুন",
    triadTitle: "মূলাঙ্ক, ভাগ্যাঙ্ক ও নামাঙ্ক কী?",
    triadIntro:
      "বৈদিক সংখ্যাতত্ত্বে পূর্ণাঙ্গ বিশ্লেষণের জন্য এই তিনটি সংখ্যা একসাথে দেখা হয়—মূলাঙ্ক, ভাগ্যাঙ্ক ও নামাঙ্ক।",
    triadMulankBody:
      "জন্মদিনের তারিখ (১–৩১) থেকে ১–৯ সংখ্যায় নির্ণয় করা হয়; এটি সহজাত স্বভাব প্রকাশ করে।",
    triadBhagyankBody:
      "সম্পূর্ণ জন্মতারিখ যোগ করে বের করা হয়; এটি জীবনপথ ও দীর্ঘমেয়াদী ভাগ্য নির্দেশ করে।",
    triadNamankBody:
      "নামের অক্ষরের ক্যালডিয়ান মান থেকে নির্ণীত হয়; এটি মূলাঙ্ক ও ভাগ্যাঙ্কের মধ্যে সামঞ্জস্য আনে।",
  },
  te: {
    nameLabel: "పూర్తి పేరు — నామాంకం కోసం (ఐచ్ఛికం)",
    namePlaceholder: "ఉదా: Rahul Verma (A–Z అక్షరాలు)",
    nameHint: "మూలాంకం మరియు భాగ్యాంకంతో పాటు నామాంకాన్ని లెక్కించడానికి పేరు నమోదు చేయండి.",
    namankLabel: "నామాంకం",
    namankSub: "పేరు సంఖ్య · కాల్డియన్",
    namankCta: "పూర్తి నామాంక గైడ్ చదవండి",
    pairCta: "ఈ మూలాంకం × భాగ్యాంకం ఫలితం చదవండి",
    triadTitle: "మూలాంకం, భాగ్యాంకం మరియు నామాంకం అంటే ఏమిటి?",
    triadIntro:
      "వైదిక సంఖ్యాశాస్త్రంలో పూర్తి ఫలితం కోసం మూలాంకం, భాగ్యాంకం మరియు నామాంకం అనే మూడు సంఖ్యలను కలిపి చూస్తారు.",
    triadMulankBody:
      "పుట్టిన తేదీ (1–31) నుండి 1–9 కి తగ్గించి లెక్కిస్తారు; ఇది మీ సహజ స్వభావాన్ని చూపుతుంది.",
    triadBhagyankBody:
      "పూర్తి పుట్టిన తేదీ మొత్తం నుండి వస్తుంది; ఇది జీవిత గమ్యాన్ని మరియు కెరీర్ దిశను సూచిస్తుంది.",
    triadNamankBody:
      "పేరు అక్షరాల కాల్డియన్ విలువల నుండి వస్తుంది; ఇది మూలాంకం, భాగ్యాంకం మధ్య సమతుల్యం చేస్తుంది.",
  },
  mr: {
    nameLabel: "पूर्ण नाव — नामांकासाठी (ऐच्छिक)",
    namePlaceholder: "उदा. Rahul Verma (A–Z अक्षरे)",
    nameHint: "मूलांक आणि भाग्यांकासोबत कॅल्डियन नामांक मोजण्यासाठी नाव लिहा.",
    namankLabel: "नामांक",
    namankSub: "नाव अंक · कॅल्डियन",
    namankCta: "संपूर्ण नामांक मार्गदर्शक वाचा",
    pairCta: "ही मूलांक × भाग्यांक जोडी वाचा",
    triadTitle: "मूलांक, भाग्यांक आणि नामांक म्हणजे काय?",
    triadIntro:
      "वैदिक अंकशास्त्रात अचूक मार्गदर्शनासाठी मूलांक (जन्म तारीख), भाग्यांक (संपूर्ण जन्मतारीख) आणि नामांक (नावाचा अंक) हे तिन्ही एकत्र पाहिले जातात.",
    triadMulankBody:
      "जन्माच्या तारखेवरून (1–31) 1–9 मध्ये काढला जातो; हा तुमचा मूळ स्वभाव दाखवतो.",
    triadBhagyankBody:
      "संपूर्ण जन्मतारखेच्या बेरजेतून येतो; हा जीवनाचा मार्ग आणि करिअरची दिशा दर्शवतो.",
    triadNamankBody:
      "नावातील अक्षरांच्या कॅल्डियन मूल्यांवरून निघतो; हा मूलांक आणि भाग्यांक यांच्यात समतोल साधतो.",
  },
  ta: {
    nameLabel: "முழுப் பெயர் — நாம எண்ணிற்கு (விருப்பம்)",
    namePlaceholder: "எ.கா: Rahul Verma (A–Z எழுத்துகள்)",
    nameHint: "மூல எண் மற்றும் விதி எண்ணுடன் நாம எண்ணையும் கணக்கிடப் பெயரை உள்ளிடவும்.",
    namankLabel: "நாம எண்",
    namankSub: "பெயர் எண் · சால்டியன்",
    namankCta: "முழு நாம எண் வழிகாட்டியைப் படிக்கவும்",
    pairCta: "இந்த மூல எண் × விதி எண் இணையைப் படிக்கவும்",
    triadTitle: "மூல எண், விதி எண் மற்றும் நாம எண் என்றால் என்ன?",
    triadIntro:
      "வேத எண் கணிதத்தில் முழுமையான பலனை அறிய மூல எண், விதி எண் மற்றும் நாம எண் ஆகிய மூன்றும் ஒன்றாகப் பார்க்கப்படுகின்றன.",
    triadMulankBody:
      "பிறந்த நாளிலிருந்து (1–31) கணக்கிடப்படுகிறது; இது உங்கள் இயல்பான குணத்தைக் காட்டுகிறது.",
    triadBhagyankBody:
      "முழுப் பிறந்த தேதியின் கூட்டுத்தொகையிலிருந்து வருகிறது; இது வாழ்க்கைப் பாதையைக் காட்டுகிறது.",
    triadNamankBody:
      "பெயர் எழுத்துகளின் சால்டியன் மதிப்பிலிருந்து கணக்கிடப்பட்டு மற்ற இரண்டையும் சமநிலைப்படுத்துகிறது.",
  },
  gu: {
    nameLabel: "પૂરું નામ — નામાંક માટે (વૈકલ્પિક)",
    namePlaceholder: "દા.ત. Rahul Verma (A–Z અક્ષરો)",
    nameHint: "મૂળાંક અને ભાગ્યાંક સાથે નામાંક ગણવા માટે તમારું નામ લખો.",
    namankLabel: "નામાંક",
    namankSub: "નામ અંક · કેલ્ડિયન",
    namankCta: "સંપૂર્ણ નામાંક માર્ગદર્શિકા વાંચો",
    pairCta: "આ મૂળાંક × ભાગ્યાંક જોડી વાંચો",
    triadTitle: "મૂળાંક, ભાગ્યાંક અને નામાંક શું છે?",
    triadIntro:
      "વૈદિક અંકશાસ્ત્રમાં સંપૂર્ણ વિશ્લેષણ માટે મૂળાંક, ભાગ્યાંક અને નામાંક ત્રણેય અંકો સાથે જોવામાં આવે છે.",
    triadMulankBody:
      "જન્મ તારીખ (1–31) પરથી 1–9 માં કાઢવામાં આવે છે; તે તમારો મૂળ સ્વભાવ બતાવે છે.",
    triadBhagyankBody:
      "સંપૂર્ણ જન્મતારીખના સરવાળાથી બને છે; તે જીવનની દિશા અને કારકિર્દી દર્શાવે છે.",
    triadNamankBody:
      "નામના અક્ષરોના કેલ્ડિયન મૂલ્ય પરથી ગણાય છે અને મૂળાંક-ભાગ્યાંક વચ્ચે સંતુલન લાવે છે.",
  },
  kn: {
    nameLabel: "ಪೂರ್ಣ ಹೆಸರು — ನಾಮಾಂಕಕ್ಕಾಗಿ (ಐಚ್ಛಿಕ)",
    namePlaceholder: "ಉದಾ: Rahul Verma (A–Z ಅಕ್ಷರಗಳು)",
    nameHint: "ಮೂಲಾಂಕ ಮತ್ತು ಭಾಗ್ಯಾಂಕದ ಜೊತೆ ನಾಮಾಂಕವನ್ನು ಲೆಕ್ಕಹಾಕಲು ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    namankLabel: "ನಾಮಾಂಕ",
    namankSub: "ಹೆಸರಿನ ಸಂಖ್ಯೆ · ಕ್ಯಾಲ್ಡಿಯನ್",
    namankCta: "ಪೂರ್ಣ ನಾಮಾಂಕ ಮಾರ್ಗದರ್ಶಿ ಓದಿ",
    pairCta: "ಈ ಮೂಲಾಂಕ × ಭಾಗ್ಯಾಂಕ ಜೋಡಿಯನ್ನು ಓದಿ",
    triadTitle: "ಮೂಲಾಂಕ, ಭಾಗ್ಯಾಂಕ ಮತ್ತು ನಾಮಾಂಕ ಎಂದರೇನು?",
    triadIntro:
      "ವೈದಿಕ ಸಂಖ್ಯಾಶಾಸ್ತ್ರದಲ್ಲಿ ಸಂಪೂರ್ಣ ಫಲಿತಾಂಶಕ್ಕಾಗಿ ಮೂಲಾಂಕ, ಭಾಗ್ಯಾಂಕ ಮತ್ತು ನಾಮಾಂಕಗಳನ್ನು ಒಟ್ಟಿಗೆ ನೋಡಲಾಗುತ್ತದೆ.",
    triadMulankBody:
      "ಹುಟ್ಟಿದ ದಿನಾಂಕದಿಂದ (1–31) ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ; ಇದು ನಿಮ್ಮ ಸಹಜ ಸ್ವಭಾವವನ್ನು ತೋರಿಸುತ್ತದೆ.",
    triadBhagyankBody:
      "ಸಂಪೂರ್ಣ ಜನ್ಮದಿನಾಂಕದ ಮೊತ್ತದಿಂದ ಬರುತ್ತದೆ; ಇದು ಜೀವನದ ದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    triadNamankBody:
      "ಹೆಸರಿನ ಅಕ್ಷರಗಳ ಕ್ಯಾಲ್ಡಿಯನ್ ಮೌಲ್ಯದಿಂದ ಲೆಕ್ಕಹಾಕಿ ಮೂಲಾಂಕ-ಭಾಗ್ಯಾಂಕದ ನಡುವೆ ಸಮತೋಲನ ತರುತ್ತದೆ.",
  },
  ml: {
    nameLabel: "പൂർണ്ണമായ പേര് — നാമാങ്കത്തിന് (ഓപ്ഷണൽ)",
    namePlaceholder: "ഉദാ: Rahul Verma (A–Z അക്ഷരങ്ങൾ)",
    nameHint: "മൂലാംഗത്തിനും ഭാഗ്യാങ്കത്തിനും ഒപ്പം നാമാങ്കവും കണക്കാക്കാൻ പേര് നൽകുക.",
    namankLabel: "നാമാങ്കം",
    namankSub: "പേര് സംഖ്യ · കാൽഡിയൻ",
    namankCta: "നാമാങ്കം ഗൈഡ് വായിക്കുക",
    pairCta: "ഈ മൂലാംഗം × ഭാഗ്യാങ്കം ജോഡി വായിക്കുക",
    triadTitle: "മൂലാംഗം, ഭാഗ്യാങ്കം, നാമാങ്കം എന്നിവ എന്താണ്?",
    triadIntro:
      "വേദ സംഖ്യാശാസ്ത്രത്തിൽ പൂർണ്ണമായ ഫലത്തിനായി മൂലാംഗം, ഭാഗ്യാങ്കം, നാമാങ്കം എന്നിവ ഒരുമിച്ച് പരിശോധിക്കുന്നു.",
    triadMulankBody:
      "ജനിച്ച തീയതിയിൽ (1–31) നിന്ന് കണക്കാക്കുന്നു; ഇത് നിങ്ങളുടെ സഹജമായ സ്വഭാവം കാണിക്കുന്നു.",
    triadBhagyankBody:
      "മുഴുവൻ ജനനത്തീയതിയും കൂട്ടി ലഭിക്കുന്നു; ഇത് ജീവിതലക്ഷ്യവും കരിയർ ഗതിയും കാണിക്കുന്നു.",
    triadNamankBody:
      "പേരിലെ അക്ഷരങ്ങളുടെ കാൽഡിയൻ മൂല്യത്തിൽ നിന്ന് കണക്കാക്കി ബാക്കി രണ്ടിനെയും സമന്വയിപ്പിക്കുന്നു.",
  },
  pa: {
    nameLabel: "ਪੂਰਾ ਨਾਮ — ਨਾਮਾਂਕ ਲਈ (ਵਿਕਲਪਿਕ)",
    namePlaceholder: "ਜਿਵੇਂ: Rahul Verma (A–Z ਅੱਖਰ)",
    nameHint: "ਮੂਲਾਂਕ ਅਤੇ ਭਾਗਾਂਕ ਦੇ ਨਾਲ ਨਾਮਾਂਕ ਗਿਣਨ ਲਈ ਆਪਣਾ ਨਾਮ ਲਿਖੋ।",
    namankLabel: "ਨਾਮਾਂਕ",
    namankSub: "ਨਾਮ ਅੰਕ · ਕੈਲਡੀਅਨ",
    namankCta: "ਪੂਰਾ ਨਾਮਾਂਕ ਗਾਈਡ ਪੜ੍ਹੋ",
    pairCta: "ਇਹ ਮੂਲਾਂਕ × ਭਾਗਾਂਕ ਜੋੜੀ ਪੜ੍ਹੋ",
    triadTitle: "ਮੂਲਾਂਕ, ਭਾਗਾਂਕ ਅਤੇ ਨਾਮਾਂਕ ਕੀ ਹਨ?",
    triadIntro:
      "ਵੈਦਿਕ ਅੰਕ ਜੋਤਿਸ਼ ਵਿੱਚ ਪੂਰੀ ਜਾਣਕਾਰੀ ਲਈ ਮੂਲਾਂਕ, ਭਾਗਾਂਕ ਅਤੇ ਨਾਮਾਂਕ ਤਿੰਨਾਂ ਨੂੰ ਇਕੱਠੇ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ।",
    triadMulankBody:
      "ਜਨਮ ਤਰੀਕ (1–31) ਤੋਂ 1–9 ਵਿੱਚ ਕੱਢਿਆ ਜਾਂਦਾ ਹੈ; ਇਹ ਤੁਹਾਡੇ ਕੁਦਰਤੀ ਸੁਭਾਅ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।",
    triadBhagyankBody:
      "ਪੂਰੀ ਜਨਮ ਮਿਤੀ ਦੇ ਜੋੜ ਤੋਂ ਬਣਦਾ ਹੈ; ਇਹ ਜੀਵਨ ਦੀ ਦਿਸ਼ਾ ਅਤੇ ਕਰੀਅਰ ਦੱਸਦਾ ਹੈ।",
    triadNamankBody:
      "ਨਾਮ ਦੇ ਅੱਖਰਾਂ ਦੇ ਕੈਲਡੀਅਨ ਮੁੱਲ ਤੋਂ ਨਿਕਲਦਾ ਹੈ ਅਤੇ ਦੋਵਾਂ ਵਿੱਚ ਸੰਤੁਲਨ ਬਣਾਉਂਦਾ ਹੈ।",
  },
  or: {
    nameLabel: "ସମ୍ପୂର୍ଣ୍ଣ ନାମ — ନାମାଙ୍କ ପାଇଁ (ବୈକଳ୍ପିକ)",
    namePlaceholder: "ଉଦା: Rahul Verma (A–Z ଅକ୍ଷର)",
    nameHint: "ମୂଳାଙ୍କ ଓ ଭାଗ୍ୟାଙ୍କ ସହ ନାମାଙ୍କ ଗଣନା କରିବାକୁ ନାମ ଲେଖନ୍ତୁ।",
    namankLabel: "ନାମାଙ୍କ",
    namankSub: "ନାମ ସଂଖ୍ୟା · କାଲଡିଆନ୍",
    namankCta: "ସମ୍ପୂର୍ଣ୍ଣ ନାମାଙ୍କ ଗାଇଡ୍ ପଢ଼ନ୍ତୁ",
    pairCta: "ଏହି ମୂଳାଙ୍କ × ଭାଗ୍ୟାଙ୍କ ଯୋଡ଼ି ପଢ଼ନ୍ତୁ",
    triadTitle: "ମୂଳାଙ୍କ, ଭାଗ୍ୟାଙ୍କ ଓ ନାମାଙ୍କ କଣ?",
    triadIntro:
      "ବୈଦିକ ସଂଖ୍ୟାଶାସ୍ତ୍ରରେ ସମ୍ପୂର୍ଣ୍ଣ ବିଶ୍ଳେଷଣ ପାଇଁ ମୂଳାଙ୍କ, ଭାଗ୍ୟାଙ୍କ ଓ ନାମାଙ୍କ ତିନୋଟିକୁ ଏକତ୍ର ଦେଖାଯାଏ।",
    triadMulankBody:
      "ଜନ୍ମ ତାରିଖ (1–31) ରୁ 1–9 ମଧ୍ୟରେ ଗଣନା କରାଯାଏ; ଏହା ଆପଣଙ୍କ ସ୍ୱଭାବ ଦର୍ଶାଏ।",
    triadBhagyankBody:
      "ସମ୍ପୂର୍ଣ୍ଣ ଜନ୍ମ ତାରିଖର ଯୋଗଫଳରୁ ମିଳେ; ଏହା ଜୀବନର ଦିଗ ଓ କର୍ମକ୍ଷେତ୍ର ଦର୍ଶାଏ।",
    triadNamankBody:
      "ନାମର ଅକ୍ଷରରୁ କାଲଡିଆନ୍ ପଦ୍ଧତିରେ ମିଳେ ଏବଂ ଅନ୍ୟ ଦୁଇଟି ମଧ୍ୟରେ ସମନ୍ୱୟ ରକ୍ଷା କରେ।",
  },
  as: {
    nameLabel: "সম্পূৰ্ণ নাম — নামাংকৰ বাবে (বৈকল্পিক)",
    namePlaceholder: "যেনে: Rahul Verma (A–Z আখৰ)",
    nameHint: "মূলাংক আৰু ভাগ্যাংকৰ সৈতে নামাংক গণনা কৰিবলৈ নাম লিখক।",
    namankLabel: "নামাংক",
    namankSub: "নাম সংখ্যা · কেলডিয়ান",
    namankCta: "সম্পূৰ্ণ নামাংক গাইড পঢ়ক",
    pairCta: "এই মূলাংক × ভাগ্যাংক যুটি পঢ়ক",
    triadTitle: "মূলাংক, ভাগ্যাংক আৰু নামাংক কি?",
    triadIntro:
      "বৈদিক সংখ্যাতত্ত্বত সম্পূৰ্ণ ফলাফল জানিবলৈ মূলাংক, ভাগ্যাংক আৰু নামাংক এই তিনিওটা একেলগে চোৱা হয়।",
    triadMulankBody:
      "জন্মদিনৰ তাৰিখ (১–৩১) ৰ পৰা ১–৯ লৈ গণনা কৰা হয়; ই আপোনাৰ স্বভাৱ প্ৰকাশ কৰে।",
    triadBhagyankBody:
      "সম্পূৰ্ণ জন্মতাৰিখৰ যোগফলৰ পৰা পোৱা যায়; ই জীৱনৰ পথ আৰু কেৰিয়াৰ নিৰ্দেশ কৰে।",
    triadNamankBody:
      "নামৰ আখৰৰ কেলডিয়ান মানৰ পৰা পোৱা যায় আৰু আন দুটাৰ মাজত ভাৰসাম্য আনে।",
  },
};

export function getCombinedCalcUi(lang: LocaleCode): CombinedCalcUi {
  return COMBINED_CALC_UI[lang] ?? COMBINED_CALC_UI.en;
}

