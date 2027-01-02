(() => {
  "use strict";

  const UI = {
    en: {
      title: "Today's Panchangam: know the good hours before you step out.",
      lead: "A free daily panchangam in Telugu, Tamil and English. Tithi, nakshatra, Rahu kalam and the good times of the day, on your phone every morning.",
      join: "Join our Telegram Channel", watch: "Subscribe on YouTube", follow: "Follow on Instagram", wa: "Follow our WhatsApp Channel",
      full: "Today in full", get: "Get it every morning",
      getLead: "Pick your language. The card comes at the same time every day, free.",
      cityTe: "Times for Hyderabad", cityTa: "Times for Chennai", cityEn: "Times for Hyderabad",
      how: "How the times are worked out",
      how1: "Every time is calculated from the real positions of the sun and moon for the city shown, using the Lahiri ayanamsa that most Indian almanacs follow. Each day's figures are checked against standard printed panchangams.",
      how2: "Rahu kalam, Yamagandam and Gulika come from the length of the day between sunrise and sunset, so they shift a little every day and from city to city. For a wedding, griha pravesham or other important event, confirm the muhurtham with your family priest.",
      privacy: "Privacy", terms: "Terms", meanings: "Panchangam Guide", stotrams: "Stotrams with meaning", stotramsSub: "Read daily prayers with their meaning", stotramsGo: "Open stotrams", lgGood: "Good time", lgRahu: "Rahu Kalam", lgSoft: "Other times to avoid", stotramsNav: "Stotrams",
      fullLead: c => `All times are Indian Standard Time for ${c}.`,
      now: "Now", nowGood: "Good time now", until: "until", next: "Next", from: "from",
      angas: "Today's panchangam", hour: "Your day, hour by hour", dlSub: c => `Sunrise to sunset · ${c}`, timesFor: c => `Times for ${c}`, sunRow: "Sun", tagGood: "good", tagAvoid: "avoid", clearShort: "Clear time", ytTitle: "Watch every day on YouTube", ytLead: "Today's panchangam, festival specials and short explainers · free", dailyOn: "Daily card every morning on", seeAll: "See all times, with meanings", evTitle: "Plan an event", evSub: "Muhurtam for griha pravesham, wedding, vehicle · coming soon", samv: s => `${s} nama samvatsaram`, masa: m => `${m} masa`, clear: "Clear for now.", nextAvoid: "Next to avoid", set: "The sun has set.", tomorrowRise: "Sunrise tomorrow",
      before: "Before sunrise.", city: { hyderabad: "Hyderabad", chennai: "Chennai" },
      changeCity: "Change city",
      myTown: "Your town:", calLink: "Free 2027 calendar (PDF)", sbLink: "★ Find your star birthday",
      noData: "Today's panchangam will be back shortly.", noPeriod: "No special period at this time",
    },
    te: {
      title: "నేటి పంచాంగం: బయటికి వెళ్ళే ముందు శుభ సమయం తెలుసుకోండి.",
      lead: "తెలుగు, తమిళం, ఇంగ్లీష్‌లో ప్రతి రోజు ఉచిత పంచాంగం. తిథి, నక్షత్రం, రాహుకాలం, శుభ సమయాలు ప్రతి ఉదయం మీ ఫోన్‌లో.",
      join: "Telegram ఛానెల్‌లో చేరండి", watch: "YouTube ఛానెల్ సబ్‌స్క్రైబ్ చేయండి", follow: "Instagram లో ఫాలో అవ్వండి", wa: "WhatsApp ఛానెల్ ఫాలో అవ్వండి",
      full: "నేటి పూర్తి పంచాంగం", get: "ప్రతి ఉదయం మీ ఫోన్‌కి",
      getLead: "మీ భాషను ఎంచుకోండి. ప్రతి రోజు అదే సమయానికి, ఉచితంగా.",
      cityTe: "హైదరాబాద్ సమయాలు", cityTa: "చెన్నై సమయాలు", cityEn: "హైదరాబాద్ సమయాలు",
      how: "సమయాలు ఎలా లెక్కిస్తాం",
      how1: "ప్రతి సమయాన్ని ఆ నగరానికి సూర్య చంద్రుల అసలు స్థానాల నుండి, చాలా పంచాంగాలు అనుసరించే లాహిరి అయనాంశతో లెక్కిస్తాం. ప్రతి రోజు వివరాలను ప్రామాణిక పంచాంగాలతో సరిచూస్తాం.",
      how2: "రాహుకాలం, యమగండం, గుళిక కాలం సూర్యోదయం నుండి సూర్యాస్తమయం వరకు ఉన్న పగటి నిడివి మీద ఆధారపడతాయి, అందుకే రోజుకీ నగరానికీ కొద్దిగా మారుతాయి. పెళ్ళి, గృహప్రవేశం వంటి ముఖ్యమైన కార్యాలకు ముహూర్తాన్ని మీ పురోహితుల దగ్గర నిర్ధారించుకోండి.",
      privacy: "గోప్యత", terms: "నిబంధనలు", meanings: "పంచాంగ గైడ్", stotrams: "అర్థంతో స్తోత్రాలు", stotramsSub: "రోజువారీ ప్రార్థనలను వాటి అర్థంతో చదవండి", stotramsGo: "స్తోత్రాలు చూడండి", lgGood: "శుభ సమయం", lgRahu: "రాహుకాలం", lgSoft: "ఇతర అశుభ సమయాలు", stotramsNav: "స్తోత్రాలు",
      fullLead: c => `అన్ని సమయాలు ${c} భారత కాలమానం ప్రకారం.`,
      now: "ఇప్పుడు", nowGood: "ఇప్పుడు శుభ సమయం", until: "వరకు", next: "తదుపరి", from: "నుండి",
      angas: "నేటి పంచాంగం", hour: "మీ రోజు, గంట గంటకు", dlSub: c => `సూర్యోదయం నుండి సూర్యాస్తమయం వరకు · ${c}`, timesFor: c => `${c} సమయాలు`, sunRow: "సూర్యుడు", tagGood: "శుభం", tagAvoid: "అశుభం", clearShort: "వర్జించవలసిన సమయం లేదు", ytTitle: "ప్రతి రోజు YouTube లో చూడండి", ytLead: "నేటి పంచాంగం, పండుగ ప్రత్యేకాలు, చిన్న వివరణ వీడియోలు · ఉచితం", dailyOn: "రోజువారీ కార్డు – ప్రతి ఉదయం:", seeAll: "అన్ని సమయాలు, వాటి అర్థాలతో", evTitle: "శుభ కార్యానికి ముహూర్తం", evSub: "గృహప్రవేశం, వివాహం, వాహనం · త్వరలో", samv: s => `${s} నామ సంవత్సరం`, masa: m => m, clear: "ప్రస్తుతానికి వర్జించవలసిన సమయం లేదు.", nextAvoid: "తదుపరి అశుభ సమయం", set: "సూర్యాస్తమయం అయింది.", tomorrowRise: "రేపు సూర్యోదయం",
      before: "ఇంకా సూర్యోదయం కాలేదు.", city: { hyderabad: "హైదరాబాద్", chennai: "చెన్నై" },
      changeCity: "ఊరు మార్చండి",
      myTown: "మీ ఊరు:", calLink: "ఉచిత 2027 క్యాలెండర్ (PDF)", sbLink: "★ మీ నక్షత్ర పుట్టినరోజు తెలుసుకోండి",
      noData: "నేటి పంచాంగం త్వరలో వస్తుంది.", noPeriod: "ఈ సమయంలో ప్రత్యేక కాలం లేదు",
    },
    ta: {
      title: "இன்றைய பஞ்சாங்கம்: வெளியே கிளம்பும் முன் நல்ல நேரத்தை அறிந்துகொள்ளுங்கள்.",
      lead: "தமிழ், தெலுங்கு, ஆங்கிலத்தில் தினசரி இலவச பஞ்சாங்கம். திதி, நட்சத்திரம், ராகு காலம், கௌரி நல்ல நேரம் ஒவ்வொரு காலையும் உங்கள் போனில்.",
      join: "Telegram சேனலில் சேருங்கள்", watch: "YouTube சேனலை சப்ஸ்கிரைப் செய்யுங்கள்", follow: "Instagram-இல் பின்தொடருங்கள்", wa: "WhatsApp சேனலைப் பின்தொடருங்கள்",
      full: "இன்றைய முழு பஞ்சாங்கம்", get: "ஒவ்வொரு காலையும் உங்கள் போனுக்கு",
      getLead: "உங்கள் மொழியைத் தேர்ந்தெடுங்கள். தினமும் அதே நேரத்தில், இலவசமாக.",
      cityTe: "ஹைதராபாத் நேரப்படி", cityTa: "சென்னை நேரப்படி", cityEn: "ஹைதராபாத் நேரப்படி",
      how: "நேரங்கள் எப்படி கணக்கிடப்படுகின்றன",
      how1: "ஒவ்வொரு நேரமும் அந்த நகரத்திற்கான சூரியன், சந்திரன் உண்மையான நிலைகளிலிருந்து, பெரும்பாலான பஞ்சாங்கங்கள் பின்பற்றும் லாஹிரி அயனாம்சத்துடன் கணக்கிடப்படுகிறது. தினசரி விவரங்கள் நிலையான பஞ்சாங்கங்களுடன் சரிபார்க்கப்படுகின்றன.",
      how2: "ராகு காலம், எமகண்டம், குளிகை ஆகியவை சூரிய உதயம் முதல் அஸ்தமனம் வரையிலான பகல் நேரத்தைப் பொறுத்தவை, எனவே நாளுக்கு நாள், ஊருக்கு ஊர் சற்று மாறும். திருமணம், கிரகப்பிரவேசம் போன்ற முக்கிய நிகழ்வுகளுக்கு முகூர்த்தத்தை உங்கள் குடும்ப புரோகிதரிடம் உறுதி செய்துகொள்ளுங்கள்.",
      privacy: "தனியுரிமை", terms: "விதிமுறைகள்", meanings: "பஞ்சாங்க வழிகாட்டி", stotrams: "பொருளுடன் ஸ்தோத்திரங்கள்", stotramsSub: "தினசரி பிரார்த்தனைகளை அவற்றின் பொருளுடன் படியுங்கள்", stotramsGo: "ஸ்தோத்திரங்களைப் பாருங்கள்", lgGood: "நல்ல நேரம்", lgRahu: "ராகு காலம்", lgSoft: "தவிர்க்க வேண்டிய பிற நேரங்கள்", stotramsNav: "ஸ்தோத்திரங்கள்",
      fullLead: c => `எல்லா நேரங்களும் ${c} இந்திய நேரப்படி.`,
      now: "இப்போது", nowGood: "இப்போது நல்ல நேரம்", until: "வரை", next: "அடுத்து", from: "முதல்",
      angas: "இன்றைய பஞ்சாங்கம்", hour: "உங்கள் நாள், மணி வாரியாக", dlSub: c => `சூரிய உதயம் முதல் அஸ்தமனம் வரை · ${c}`, timesFor: c => `${c} நேரம்`, sunRow: "சூரியன்", tagGood: "நல்லது", tagAvoid: "தவிர்க்கவும்", clearShort: "தவிர்க்க வேண்டிய நேரம் இல்லை", ytTitle: "தினமும் YouTube-இல் பாருங்கள்", ytLead: "இன்றைய பஞ்சாங்கம், பண்டிகை சிறப்புகள், சிறு விளக்க வீடியோக்கள் · இலவசம்", dailyOn: "தினசரி அட்டை – ஒவ்வொரு காலையும்:", seeAll: "அனைத்து நேரங்களும், விளக்கங்களுடன்", evTitle: "சுப காரியத்துக்கு முகூர்த்தம்", evSub: "கிரகப்பிரவேசம், திருமணம், வாகனம் · விரைவில்", samv: s => `${s} வருடம்`, masa: m => m, clear: "இப்போதைக்கு தவிர்க்க வேண்டிய நேரம் இல்லை.", nextAvoid: "அடுத்து தவிர்க்க வேண்டியது", set: "சூரியன் மறைந்துவிட்டது.", tomorrowRise: "நாளை சூரிய உதயம்",
      before: "இன்னும் சூரிய உதயம் ஆகவில்லை.", city: { hyderabad: "ஹைதராபாத்", chennai: "சென்னை" },
      changeCity: "ஊரை மாற்றுங்கள்",
      myTown: "உங்கள் ஊர்:", calLink: "இலவச 2027 காலண்டர் (PDF)", sbLink: "★ உங்க நட்சத்திரப் பிறந்தநாள்",
      noData: "இன்றைய பஞ்சாங்கம் விரைவில் வரும்.", noPeriod: "இந்த நேரத்தில் தனி காலம் இல்லை",
    },
    hi: {
      title: "आज का पंचांग: घर से निकलने से पहले शुभ समय जानें।",
      lead: "हिन्दी, तेलुगु, तमिल और अंग्रेज़ी में प्रतिदिन निःशुल्क पंचांग। तिथि, नक्षत्र, राहु काल और दिन के शुभ समय, हर सुबह आपके फ़ोन पर।",
      join: "Telegram चैनल से जुड़ें", watch: "YouTube चैनल सब्सक्राइब करें", follow: "Instagram पर फ़ॉलो करें", wa: "WhatsApp चैनल फ़ॉलो करें",
      full: "आज का पूरा पंचांग", get: "हर सुबह आपके फ़ोन पर",
      getLead: "अपनी भाषा चुनें। हर दिन उसी समय, निःशुल्क।",
      cityTe: "हैदराबाद के समय", cityTa: "चेन्नई के समय", cityEn: "हैदराबाद के समय",
      how: "समय कैसे निकाले जाते हैं",
      how1: "हर समय दिखाए गए शहर के लिए सूर्य और चंद्रमा की वास्तविक स्थिति से, अधिकतर भारतीय पंचांगों में अपनाए जाने वाले लाहिड़ी अयनांश के साथ निकाला जाता है। हर दिन के आँकड़े मानक छपे पंचांगों से मिलाए जाते हैं।",
      how2: "राहु काल, यमगण्ड और गुलिक काल सूर्योदय से सूर्यास्त तक के दिन की लंबाई पर निर्भर करते हैं, इसलिए ये हर दिन और हर शहर में थोड़े बदलते हैं। विवाह, गृह प्रवेश जैसे महत्वपूर्ण कार्यों के लिए मुहूर्त अपने कुल पुरोहित से अवश्य पक्का करें।",
      privacy: "गोपनीयता", terms: "नियम", meanings: "पंचांग गाइड", stotrams: "अर्थ सहित स्तोत्र", stotramsSub: "दैनिक प्रार्थनाएँ उनके अर्थ के साथ पढ़ें", stotramsGo: "स्तोत्र देखें", lgGood: "शुभ समय", lgRahu: "राहु काल", lgSoft: "अन्य अशुभ समय", stotramsNav: "स्तोत्र",
      fullLead: c => `सभी समय ${c} के लिए भारतीय मानक समय में हैं।`,
      now: "अभी", nowGood: "अभी शुभ समय", until: "तक", next: "अगला", from: "से",
      angas: "आज का पंचांग", hour: "आपका दिन, घंटे-दर-घंटे", dlSub: c => `सूर्योदय से सूर्यास्त तक · ${c}`, timesFor: c => `${c} के समय`, sunRow: "सूर्य", tagGood: "शुभ", tagAvoid: "अशुभ", clearShort: "कोई अशुभ समय नहीं", ytTitle: "हर दिन YouTube पर देखें", ytLead: "आज का पंचांग, त्योहार विशेष और छोटे वीडियो · निःशुल्क", dailyOn: "दैनिक कार्ड – हर सुबह:", seeAll: "सभी समय, उनके अर्थ के साथ", evTitle: "शुभ कार्य के लिए मुहूर्त", evSub: "गृह प्रवेश, विवाह, वाहन · जल्द आ रहा है", samv: s => s, masa: m => `${m} मास`, clear: "अभी कोई अशुभ समय नहीं।", nextAvoid: "अगला अशुभ समय", set: "सूर्यास्त हो चुका है।", tomorrowRise: "कल सूर्योदय",
      before: "अभी सूर्योदय नहीं हुआ।", city: { hyderabad: "हैदराबाद", chennai: "चेन्नई", delhi: "दिल्ली" },
      changeCity: "शहर बदलें",
      myTown: "आपका शहर:", calLink: "निःशुल्क 2027 कैलेंडर (PDF)", sbLink: "★ अपना नक्षत्र जन्मदिन जानें",
      noData: "आज का पंचांग जल्द ही वापस आएगा।", noPeriod: "इस समय कोई विशेष काल नहीं",
    },
  };

  // short meanings shown on hover / tap (Telugu and Tamil to be checked by a native reader)
  const DEF = {
    en: {
      rahu: "About 1½ hours each day (one-eighth of the daytime) linked to Rahu. Traditionally avoided for starting new work, journeys, purchases or ceremonies.",
      yama: "One-eighth of the daytime linked to Yama. Traditionally considered unsuitable for auspicious beginnings, especially setting out on a journey.",
      gulika: "One-eighth of the daytime ruled by Gulika, son of Shani. Whatever is started now is believed to repeat, so families avoid it for funerals or taking loans.",
      durmuhurtham: "An inauspicious muhurtham of about 48 minutes, fixed by the weekday (once or twice a day). Avoided for weddings, griha pravesham and new ventures.",
      varjyam: "A period of about 1½ hours linked to the day's nakshatra, considered harmful. Auspicious work is not started in it.",
      amrita: "A favourable period linked to the day's nakshatra. Considered good for starting important work and ceremonies.",
      abhijit: "About 48 minutes around local midday, considered auspicious for most new beginnings. Traditionally not used on Wednesdays.",
      gowri: "Gowri panchangam divides the day and the night into eight parts each. The good parts (Amirdham, Uthi, Labam, Dhanam, Sugam) suit new work.",
      chandrashtamam: "The roughly 2¼ days when the Moon passes the 8th sign from a person's birth rasi. By tradition, people of the rasi shown take extra care and avoid big decisions.",
    },
    te: {
      rahu: "పగటి సమయంలో ఎనిమిదో వంతు (సుమారు గంటన్నర) రాహువుకు చెందిన కాలం. కొత్త పనులు, ప్రయాణాలు, కొనుగోళ్లు, శుభకార్యాలు ఈ సమయంలో ప్రారంభించరాదని సంప్రదాయం.",
      yama: "పగటి సమయంలో యముడికి చెందిన ఎనిమిదో భాగం. శుభకార్యాలు, ముఖ్యంగా ప్రయాణాలు ప్రారంభించడానికి అనుకూలం కాదని నమ్మకం.",
      gulika: "శని పుత్రుడైన గుళికుడికి చెందిన పగటి ఎనిమిదో భాగం. ఈ సమయంలో మొదలుపెట్టిన పని మళ్లీ మళ్లీ జరుగుతుందని నమ్మకం; అందుకే అంత్యక్రియలు, అప్పులు ఈ సమయంలో చేయరు.",
      durmuhurtham: "వారాన్ని బట్టి వచ్చే సుమారు 48 నిమిషాల అశుభ ముహూర్తం (రోజుకు ఒకటి లేదా రెండు సార్లు). పెళ్లి, గృహప్రవేశం, కొత్త వ్యాపారాలకు దీనిని వదిలేస్తారు.",
      varjyam: "ఆ రోజు నక్షత్రాన్ని బట్టి వచ్చే సుమారు గంటన్నర అశుభ కాలం. శుభకార్యాలు ఈ సమయంలో ప్రారంభించరు.",
      amrita: "ఆ రోజు నక్షత్రాన్ని బట్టి వచ్చే శుభ సమయం. ముఖ్యమైన పనులు, శుభకార్యాలు ప్రారంభించడానికి మంచిదని నమ్మకం.",
      abhijit: "మధ్యాహ్నం చుట్టూ ఉండే సుమారు 48 నిమిషాల శుభ ముహూర్తం. చాలా కొత్త పనులకు అనుకూలం; బుధవారం దీనిని పాటించరు.",
      chandrashtamam: "జన్మ రాశి నుండి ఎనిమిదో రాశిలో చంద్రుడు సంచరించే సుమారు రెండుంబావు రోజులు. ఆ రాశి వారు పెద్ద నిర్ణయాలు వాయిదా వేసి జాగ్రత్తగా ఉండటం సంప్రదాయం.",
    },
    ta: {
      rahu: "பகல் நேரத்தின் எட்டில் ஒரு பங்கு (சுமார் ஒன்றரை மணி நேரம்) ராகுவுக்குரிய காலம். புதிய காரியங்கள், பயணம், பொருள் வாங்குதல், சுப நிகழ்ச்சிகளை இந்த நேரத்தில் தொடங்குவதில்லை என்பது மரபு.",
      yama: "பகல் நேரத்தில் எமனுக்குரிய எட்டில் ஒரு பங்கு. சுப காரியங்களுக்கு, குறிப்பாக பயணம் தொடங்க, ஏற்றதல்ல என்பது நம்பிக்கை.",
      gulika: "சனியின் மகனான குளிகனுக்குரிய பகல் நேரப் பகுதி. இந்த நேரத்தில் தொடங்கும் செயல் மீண்டும் மீண்டும் நடக்கும் என்பது நம்பிக்கை; அதனால் இறுதிச் சடங்கு, கடன் வாங்குதல் போன்றவற்றைத் தவிர்ப்பார்கள்.",
      gowri: "கௌரி பஞ்சாங்கம் பகலையும் இரவையும் தலா எட்டு பகுதிகளாகப் பிரிக்கிறது. அமிர்தம், உத்தி, லாபம், தனம், சுகம் ஆகிய பகுதிகள் நல்ல காரியங்களுக்கு ஏற்றவை.",
      chandrashtamam: "பிறந்த ராசியிலிருந்து எட்டாவது ராசியில் சந்திரன் சஞ்சரிக்கும் சுமார் இரண்டே கால் நாட்கள். குறிப்பிட்ட ராசிக்காரர்கள் முக்கிய முடிவுகளைத் தவிர்த்து கவனமாக இருப்பது நல்லது என்பது நம்பிக்கை.",
    },
    hi: {
      rahu: "दिन के समय का आठवाँ भाग (लगभग डेढ़ घंटा), जो राहु से जुड़ा है। परंपरा से इसमें नया काम, यात्रा, ख़रीदारी या शुभ कार्य शुरू नहीं किए जाते।",
      yama: "दिन के समय का यम से जुड़ा आठवाँ भाग। शुभ कार्यों, विशेषकर यात्रा शुरू करने के लिए उचित नहीं माना जाता।",
      gulika: "शनि के पुत्र गुलिक का दिन का आठवाँ भाग। माना जाता है कि इसमें शुरू किया काम दोहराया जाता है, इसलिए अंत्येष्टि या क़र्ज़ लेने से इसमें बचा जाता है।",
      durmuhurtham: "वार के अनुसार आने वाला लगभग 48 मिनट का अशुभ मुहूर्त (दिन में एक या दो बार)। विवाह, गृह प्रवेश और नए काम में इससे बचा जाता है।",
      varjyam: "दिन के नक्षत्र से निकलने वाला लगभग डेढ़ घंटे का अशुभ समय। इसमें शुभ कार्य शुरू नहीं किए जाते।",
      amrita: "दिन के नक्षत्र से निकलने वाला शुभ समय। महत्वपूर्ण काम और शुभ कार्य शुरू करने के लिए अच्छा माना जाता है।",
      abhijit: "स्थानीय दोपहर के आसपास लगभग 48 मिनट का शुभ मुहूर्त। अधिकतर नए कामों के लिए अच्छा; परंपरा से बुधवार को नहीं लिया जाता।",
      chandrashtamam: "जन्म राशि से आठवीं राशि में चंद्रमा के रहने के लगभग सवा दो दिन। परंपरा से दिखाई गई राशि के लोग बड़े निर्णय टालते हैं और सावधान रहते हैं।",
    },
  };
  const CITY = { te: "hyderabad", en: "hyderabad", ta: "chennai", hi: "delhi" };
  const cityOf = l => document.documentElement.dataset.city || CITY[l];
  // city pages (/city/<slug>/, /te/city/<slug>/, /ta/city/<slug>/) carry their own name and location
  const H = document.documentElement.dataset;
  const isCityPage = !!H.lat;
  const cityName = l => (isCityPage && H.name) ? H.name : UI[l].city[cityOf(l)];
  const LINKS = {
    te: ["https://t.me/panchangika_te", "https://www.youtube.com/@PanchangikaTelugu", null, "/te/stotrams/", "https://whatsapp.com/channel/0029Vb9rGqR8fewtWX36kT3n"],
    ta: ["https://t.me/panchangika_ta", "https://www.youtube.com/@PanchangikaTamil", "https://www.instagram.com/panchangika.tamil/", "/ta/stotrams/", "https://whatsapp.com/channel/0029VbDjBHEBfxo65RFk7V47"],
    en: ["https://t.me/panchangika_en", "https://www.youtube.com/@Panchangika", null,   // English Instagram closed (13 Dec)
         "/stotrams/", "https://whatsapp.com/channel/0029VbED6csKQuJRkevtPc3c"],
    // Hindi channels (27 Nov 2026); no Hindi Instagram yet: the English one
    hi: ["https://t.me/panchangika_hi", "https://www.youtube.com/@PanchangikaHindi", null, "/hi/stotrams/", "https://whatsapp.com/channel/0029VbEJmADA2pLF3rHCHU2o"],
  };

  const $ = id => document.getElementById(id);
  const cache = {};
  let N = null, lang = "en", timer = null, firstDraw = true, seq = 0, current = null;

  const store = {
    get() { try { return localStorage.getItem("pk-lang"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem("pk-lang", v); } catch (e) { /* storage off */ } },
  };

  async function json(path) {
    if (!cache[path]) cache[path] = fetch(path).then(r => { if (!r.ok) throw new Error(path); return r.json(); });
    return cache[path];
  }

  // Current time in India, whatever the visitor's own time zone
  function istNow() {
    const d = new Date(Date.now() + 330 * 60000);
    return { iso: d.toISOString().slice(0, 10), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
  }

  // "until 9:12 AM tomorrow" instead of "(+1)" (founder, 13 Dec: simple words)
  const NEXTDAY = { en: " tomorrow", te: " (రేపు)", ta: " (நாளை)", hi: " (कल)" };
  function fmt(m) {
    const next = m >= 1440;
    const mm = ((m % 1440) + 1440) % 1440;
    const h = Math.floor(mm / 60), mi = String(mm % 60).padStart(2, "0");
    const h12 = (h % 12) || 12;
    let s;
    if (lang === "en") s = `${h12}:${mi}\u00a0${h < 12 ? "AM" : "PM"}`;   // no-break space: a time never splits across lines
    else {
      let part = "";
      for (const [from, label] of N.DAYPART[lang]) if (h >= from) part = label;
      s = `${part}\u00a0${h12}:${mi}`;
    }
    return next ? s + NEXTDAY[lang] : s;
  }
  const span = w => (w[0] >= 1440 && w[1] >= 1440) ? `${fmt(w[0]).replace(NEXTDAY[lang], "")} – ${fmt(w[1])}` : `${fmt(w[0])} – ${fmt(w[1])}`;

  function tithiName(i) {
    if (i === 14) return N.PURNIMA[lang];
    if (i === 29) return N.AMAVASYA[lang];
    return N.TITHI[lang][i % 15];
  }

  function windows(D) {
    const L = N.LABEL[lang];
    const good = [], avoid = [];
    if (lang === "ta") D.gowri.forEach(w => good.push({ id: "gowri", k: L.gowri, w }));
    else {
      if (document.documentElement.dataset.city === "chennai" && !isCityPage) D.gowri.forEach(w => good.push({ id: "gowri", k: L.gowri, w }));
      if (D.abh) good.push({ id: "abhijit", k: L.abhijit, w: D.abh });
      D.amr.forEach(w => good.push({ id: "amrita", k: L.amrita, w }));
    }
    avoid.push({ id: "rahu", k: L.rahu, w: D.rahu, main: true }, { id: "yama", k: L.yama, w: D.yama }, { id: "gulika", k: L.gulika, w: D.gul });
    if (lang !== "ta") {
      // Saturday's two durmuhurthams touch (e.g. 6:24-7:09 and 7:09-7:54): show them as one span
      D.dur.reduce((m, w) => (m.length && w[0] <= m[m.length - 1][1] ? (m[m.length - 1] = [m[m.length - 1][0], Math.max(m[m.length - 1][1], w[1])]) : m.push(w.slice()), m), [])
        .forEach(w => avoid.push({ id: "durmuhurtham", k: L.durmuhurtham, w }));
      D.varj.forEach(w => avoid.push({ id: "varjyam", k: L.varjyam, w }));
    }
    return { good, avoid };
  }

  function status(D, W, now) {
    const t = UI[lang], el = $("status");
    el.className = "status";
    _status(D, W, now);
    const lead = lang === "en" ? `Now ${fmt(now)}` : `${t.now} ${fmt(now)}`;
    el.innerHTML = `${lead} · ` + el.innerHTML.replace(new RegExp("^(Now|" + t.now + "): "), "");
  }
  function _status(D, W, now) {
    const t = UI[lang], el = $("status");
    const inW = list => list.find(o => now >= o.w[0] && now < o.w[1]);
    const bad = inW(W.avoid), good = inW(W.good);
    if (now < D.sr) { el.innerHTML = `${t.before} <b>${N.LABEL[lang].sunrise} ${fmt(D.sr)}</b>`; return; }
    if (bad) { el.innerHTML = `${t.now}: <b>${bad.k}</b> ${lang === "en" ? `${t.until} ${fmt(bad.w[1])}` : `${fmt(bad.w[1])} ${t.until}`}`; return; }
    if (good) { el.classList.add("good"); el.innerHTML = `${lang === "ta" ? t.now : t.nowGood}: <b>${good.k}</b> ${lang === "en" ? `${t.until} ${fmt(good.w[1])}` : `${fmt(good.w[1])} ${t.until}`}`; return; }
    const nxt = W.avoid.filter(o => o.w[0] > now && o.w[0] < D.ss).sort((a, b) => a.w[0] - b.w[0])[0];
    if (now > D.ss) { el.innerHTML = t.set; return; }
    el.innerHTML = nxt ? `${t.clear} ${t.nextAvoid}: <b>${nxt.k}</b> ${lang === "en" ? `${t.from} ${fmt(nxt.w[0])}` : `${fmt(nxt.w[0])} ${t.from}`}` : t.clear;
  }

  function header(D) {
    const t = UI[lang];
    const d = new Date(D.d + "T00:00:00Z");
    const day = d.getUTCDate(), mon = N.GREG_MONTH[lang][d.getUTCMonth()], yr = d.getUTCFullYear();
    const wd = N.VAARA[lang][D.w];
    const paksha = N.PAKSHA[lang][Math.floor(D.t[0][0] / 15)];
    $("date").innerHTML = `<span class="wd">${wd}</span> <span class="dn">${day}</span> <span class="mo">${mon} ${yr}</span>`;
    let l1, sv;
    if (lang === "ta") { l1 = `${N.TAMIL_MONTH.ta[D.tm]} ${D.td} · ${paksha}`; sv = t.samv(N.SAMVATSARA.ta[D.sva]); }
    else if (lang === "hi") {   // North India: purnimanta months (in Krishna paksha one ahead of amanta) and Vikram Samvat
      const krishna = D.t[0][0] >= 15, m = (D.lm + (krishna ? 1 : 0)) % 12;
      const vy = yr - (D.lm >= 6 && d.getUTCMonth() < 4 ? 1 : 0) + 57;
      l1 = `${(D.adh ? N.ADHIKA[lang] : "")}${t.masa(N.LUNAR_MONTH[lang][m])} · ${paksha}`; sv = `${N.LABEL.hi.samvatsara} ${vy}`;
    }
    else { l1 = `${(D.adh ? N.ADHIKA[lang] : "")}${t.masa(N.LUNAR_MONTH[lang][D.lm])} · ${paksha}`; sv = t.samv(N.SAMVATSARA[lang][D.svt]); }
    $("sub").innerHTML = `${l1} · ${sv}`;
    $("cityline").textContent = t.timesFor(cityName(lang));
  }

  function limbs(D) {
    const L = N.LABEL[lang], t = UI[lang];
    const row = (label, items, namer) => {
      if (!items || !items.length) return "";
      const [i, e] = items[0], [j] = items[1] || [];
      const when = lang === "en" ? `${t.until} ${fmt(e)}` : `${fmt(e)} ${L.until}`;
      const then = items[1] ? ` · ${L.then} ${namer(j)}` : "";
      return `<div><dt>${label}</dt><dd><b>${namer(i)}</b> <span>${when}${then}</span></dd></div>`;
    };
    $("limbs").innerHTML = row(L.tithi, D.t, tithiName) + row(L.nakshatra, D.n, i => N.NAKSHATRA[lang][i])
      + (N.YOGA ? row(L.yoga, D.y, i => N.YOGA[lang][i]) : "") + (N.KARANA ? row(L.karana, D.k, i => N.KARANA[lang][i]) : "")
      + ($("sky") ? `<div><dt>${L.chandrashtamam}</dt><dd><b>${N.RASI[lang][D.ch]}</b> <span>${t.chFor(N.RASI[lang][D.ch])}</span></dd></div>`
                  : `<div><dt>${t.sunRow}</dt><dd><span>${L.sunrise} <b>${fmt(D.sr)}</b> · ${L.sunset} <b>${fmt(D.ss)}</b></span></dd></div>`);
  }

  function timeline(D, W, now) {
    const t = UI[lang], L = N.LABEL[lang];
    $("dl-sub").textContent = t.dlSub(cityName(lang));
    const evs = [];
    W.avoid.forEach(o => { if (o.w[1] > D.sr && o.w[0] < D.ss) evs.push({ ...o, bad: true }); });
    W.good.forEach(o => { if (o.w[1] > D.sr && o.w[0] < D.ss) evs.push({ ...o, bad: false }); });
    evs.sort((a, b) => a.w[0] - b.w[0]);
    const tag = o => `<i>· ${o.bad ? t.tagAvoid : t.tagGood}</i>`;
    const item = o => {
      const cls = ["ev", o.bad ? "avoid" : "good"];
      if (o.main) cls.push("main");
      if (now >= o.w[1]) cls.push("past");
      if (now >= o.w[0] && now < o.w[1]) cls.push("cur");
      return `<li class="${cls.join(" ")}"><span class="tm">${span(o.w)}</span><span class="nm">${o.k} ${tag(o)}</span></li>`;
    };
    const inW = list => list.find(o => now >= o.w[0] && now < o.w[1]);
    const bad = inW(W.avoid), good = inW(W.good);
    let nowTxt;
    if (bad) nowTxt = lang === "en" ? `<b>${bad.k}</b> ${t.until} ${fmt(bad.w[1])}` : `<b>${bad.k}</b> ${fmt(bad.w[1])} ${t.until}`;
    else if (good) nowTxt = lang === "en" ? `<b>${good.k}</b> ${t.until} ${fmt(good.w[1])}` : `<b>${good.k}</b> ${fmt(good.w[1])} ${t.until}`;
    else if (now < D.sr) nowTxt = t.before;
    else if (now > D.ss) nowTxt = t.set;
    else nowTxt = t.clearShort;
    const nowCls = bad ? "now bad" : good ? "now good" : "now";
    const nowLi = `<li class="${nowCls}"><span class="tm">${t.now} · ${fmt(now)}</span><span class="nm">${nowTxt}</span></li>`;
    let html = `<li class="ev sun${now >= D.sr ? " past" : ""}"><span class="tm">${fmt(D.sr)}</span><span class="nm">${L.sunrise}</span></li>`;
    let placed = now < D.sr;
    if (placed) html = nowLi + html;
    evs.forEach(o => { if (!placed && o.w[0] > now) { html += nowLi; placed = true; } html += item(o); });
    if (!placed && now <= D.ss) { html += nowLi; placed = true; }
    html += `<li class="ev sun"><span class="tm">${fmt(D.ss)}</span><span class="nm">${L.sunset}</span></li>`;
    if (!placed) html += nowLi;
    $("timeline").innerHTML = html;
  }

  function lists(D, W) {
    const L = N.LABEL[lang], t = UI[lang];
    $("h-good").textContent = L.good;
    $("h-avoid").textContent = (lang === "ta" || lang === "hi") ? L.avoid : (lang === "te" ? "వర్జించవలసిన సమయాలు" : "Times to avoid");
    const li = o => `<li data-id="${o.id || ""}"><span>${o.k}</span><span>${span(o.w)}</span></li>`;
    $("l-good").innerHTML = W.good.map(li).join("") || `<li><span>–</span><span></span></li>`;
    $("l-avoid").innerHTML = W.avoid.slice().sort((a, b) => a.w[0] - b.w[0]).map(li).join("");
    const d = new Date(D.d + "T00:00:00Z"), wd = N.VAARA[lang][D.w], mo = N.GREG_MONTH[lang][d.getUTCMonth()];
    const ds = lang === "en" ? `${wd}, ${d.getUTCDate()} ${mo} ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${mo} ${d.getUTCFullYear()}, ${wd}`;
    const tz = lang === "en" ? `Indian Standard Time, ${cityName(lang)}` : t.fullLead(cityName(lang));
    $("full-lead").innerHTML = `<b>${ds}</b> · ${tz}`;
    const dl = $("day-lead"); if (dl) dl.innerHTML = $("full-lead").innerHTML;
  }

  // remember the visitor's town: a city page (or PIN) visited on this phone is offered on the home page next time
  const TOWN_KEY = "pk-town";
  function saveTown() {
    if (!isCityPage) return;
    const m = location.pathname.match(/\/city\/([a-z0-9-]+)\//);
    if (!m) return;
    const pin = new URLSearchParams(location.search).get("pin") || "";
    try {
      const old = JSON.parse(localStorage.getItem(TOWN_KEY) || "{}");
      const same = old.slug === m[1] && (old.pin || "") === pin;
      const names = same ? (old.names || {}) : {};
      names[pageLang] = H.name || "";
      localStorage.setItem(TOWN_KEY, JSON.stringify({ slug: m[1], pin: /^[1-9][0-9]{5}$/.test(pin) ? pin : "", names }));
    } catch (e) { /* storage off */ }
  }
  function showMyTown() {
    const el = $("mytown");
    if (!el || isCityPage) return;
    let v = null;
    try { v = JSON.parse(localStorage.getItem(TOWN_KEY) || "null"); } catch (e) { v = null; }
    if (!v || !/^[a-z0-9-]+$/.test(v.slug || "")) { el.hidden = true; return; }
    if (v.pin && !(v.names && v.names[lang])) {   // a PIN's own place name is known only in the language it was visited in
      v.names = v.names || {}; v.names[lang] = ({ en: "PIN", te: "పిన్", ta: "பின்கோடு", hi: "पिन" })[lang] + " " + v.pin;
    }
    if (!(v.names && v.names[lang])) {   // name not stored in this language yet: find it on this language's city list, once
      fetch({ en: "", te: "/te", ta: "/ta", hi: "/hi" }[lang] + "/city/").then(r => r.ok ? r.text() : "").then(html => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        const a = doc.querySelector(`a[href$="/city/${v.slug}/"]`);
        const town = a && a.textContent.trim();
        if (!town) return;
        v.names = v.names || {}; v.names[lang] = town + (v.pin ? ` (${v.pin})` : "");
        try { localStorage.setItem(TOWN_KEY, JSON.stringify(v)); } catch (e) { /* storage off */ }
        showMyTown();
      }).catch(() => {});
      el.hidden = true; return;
    }
    const name = v.names[lang];
    const href = { en: "", te: "/te", ta: "/ta", hi: "/hi" }[lang] + `/city/${v.slug}/` + (v.pin ? `?pin=${v.pin}` : "");
    el.textContent = "";
    el.append(UI[lang].myTown + " ");
    const a = document.createElement("a"); a.href = href; a.textContent = name + "\u00A0\u2192"; el.append(a);
    el.hidden = false;
  }

  // ---- New homepage (Dec 2026): hero "Now" box, sky medallion, day chart, best time ----
  Object.assign(UI.en, { chFor: r => `for ${r} rasi today`, heroTitle: c => `Today's panchangam for ${c}`, seeTimes: "See all times today", daySun: "Your day, sunrise to sunset",
    best: "Best time today", nextAvoid2: (k, w) => `Next: ${k} ${w}, avoid starting new work`, nowAt: m => `Now ${m}`, skyLine: (s, m) => `Today's sky: Sun in ${s}, Moon in ${m}`,
    calSub: "Telugu, Tamil, Kannada, Hindi, English · print at home", sbTitle: "Find your star birthday", sbSub: "Your nakshatra birthday in 2027",
    cardTitle: "Get today's card every morning", cardSub: "Free, on the app you already use", nUsa: "USA", nBaby: "Baby names", nDates: "Ekadashi & Eclipses",
    nav: { today: "Today", readings: "Your Day", rasi: "Rasi", city: "Find your city", festivals: "Festivals", calendar: "Calendar 2027", star: "Star birthday", stotrams: "Stotrams", usa: "USA", baby: "Baby names", dates: "Ekadashi & Eclipses", guide: "Panchangam Guide" } });
  Object.assign(UI.te, { chFor: r => `ఈ రోజు ${r} రాశి వారికి`, heroTitle: c => `${c} – నేటి పంచాంగం`, seeTimes: "నేటి అన్ని సమయాలు", daySun: "మీ రోజు, సూర్యోదయం నుండి సూర్యాస్తమయం వరకు",
    best: "నేటి శుభ సమయం", nextAvoid2: (k, w) => `తదుపరి: ${k} ${w}, కొత్త పనులు మొదలుపెట్టకండి`, nowAt: m => `ఇప్పుడు ${m}`, skyLine: (s, m) => `నేటి ఆకాశం: సూర్యుడు ${s} రాశిలో, చంద్రుడు ${m} రాశిలో`,
    calSub: "తెలుగు, తమిళం, కన్నడ, హిందీ, ఇంగ్లీష్ · ఇంట్లో ప్రింట్ చేసుకోండి", sbTitle: "మీ నక్షత్ర పుట్టినరోజు", sbSub: "2027 లో మీ నక్షత్రం వచ్చే రోజు",
    cardTitle: "ప్రతి ఉదయం నేటి కార్డు పొందండి", cardSub: "ఉచితంగా, మీరు వాడే యాప్‌లోనే", nUsa: "USA", nBaby: "పిల్లల పేర్లు", nDates: "ఏకాదశి & గ్రహణాలు",
    nav: { today: "నేడు", readings: "మీ రోజు", rasi: "రాశులు", city: "మీ ఊరు", festivals: "పండుగలు", calendar: "2027 క్యాలెండర్", star: "నక్షత్ర పుట్టినరోజు", stotrams: "స్తోత్రాలు", usa: "USA", baby: "పిల్లల పేర్లు", dates: "ఏకాదశి & గ్రహణాలు", guide: "పంచాంగ గైడ్" } });
  Object.assign(UI.ta, { chFor: r => `இன்று ${r} ராசிக்காரர்களுக்கு`, heroTitle: c => `${c} – இன்றைய பஞ்சாங்கம்`, seeTimes: "இன்றைய எல்லா நேரங்களும்", daySun: "உங்கள் நாள், சூரிய உதயம் முதல் அஸ்தமனம் வரை",
    best: "இன்றைய நல்ல நேரம்", nextAvoid2: (k, w) => `அடுத்து: ${k} ${w}, புதிய வேலை தொடங்க வேண்டாம்`, nowAt: m => `இப்போது ${m}`, skyLine: (s, m) => `இன்றைய வானம்: சூரியன் ${s} ராசியில், சந்திரன் ${m} ராசியில்`,
    calSub: "தமிழ், தெலுங்கு, கன்னடம், இந்தி, ஆங்கிலம் · வீட்டிலேயே பிரிண்ட் செய்யலாம்", sbTitle: "உங்கள் நட்சத்திரப் பிறந்தநாள்", sbSub: "2027-இல் உங்கள் நட்சத்திர நாள்",
    cardTitle: "ஒவ்வொரு காலையும் இன்றைய கார்டு", cardSub: "இலவசம், நீங்கள் பயன்படுத்தும் ஆப்பிலேயே", nUsa: "USA", nBaby: "குழந்தைப் பெயர்கள்", nDates: "ஏகாதசி & கிரகணங்கள்",
    nav: { today: "இன்று", readings: "உங்கள் நாள்", rasi: "ராசிகள்", city: "உங்கள் ஊர்", festivals: "பண்டிகைகள்", calendar: "2027 காலண்டர்", star: "நட்சத்திரப் பிறந்தநாள்", stotrams: "ஸ்தோத்திரங்கள்", usa: "USA", baby: "குழந்தைப் பெயர்கள்", dates: "ஏகாதசி & கிரகணங்கள்", guide: "பஞ்சாங்க வழிகாட்டி" } });
  Object.assign(UI.hi, { chFor: r => `आज ${r} राशि वालों के लिए`, heroTitle: c => `${c} – आज का पंचांग`, seeTimes: "आज के सभी समय", daySun: "आपका दिन, सूर्योदय से सूर्यास्त तक",
    best: "आज का शुभ समय", nextAvoid2: (k, w) => `अगला: ${k} ${w}, नया काम शुरू न करें`, nowAt: m => `अभी ${m}`, skyLine: (s, m) => `आज का आकाश: सूर्य ${s} राशि में, चंद्रमा ${m} राशि में`,
    calSub: "हिंदी, तेलुगु, तमिल, कन्नड़, अंग्रेज़ी · घर पर प्रिंट करें", sbTitle: "अपना नक्षत्र जन्मदिन जानें", sbSub: "2027 में आपके नक्षत्र का दिन",
    cardTitle: "हर सुबह आज का कार्ड पाएं", cardSub: "मुफ़्त, उसी ऐप पर जो आप चलाते हैं", nUsa: "USA", nBaby: "बच्चों के नाम", nDates: "एकादशी और ग्रहण",
    nav: { today: "आज", readings: "आपका दिन", rasi: "राशियाँ", city: "अपना शहर", festivals: "त्योहार", calendar: "कैलेंडर 2027", star: "नक्षत्र जन्मदिन", stotrams: "स्तोत्र", usa: "USA", baby: "बच्चों के नाम", dates: "एकादशी और ग्रहण", guide: "पंचांग गाइड" } });

  // ---- Date picker (founder, 13 Dec): any day the data covers; words for a day that is not today ----
  const DAYW = {
    en: { heroTitle: c => `Panchangam for ${c}`, seeTimes: "See all times for this day", best: "Best time this day", skyLine: (s, m) => `Sky that day: Sun in ${s}, Moon in ${m}`, chFor: r => `for ${r} rasi that day` },
    te: { heroTitle: c => `${c} పంచాంగం`, seeTimes: "ఆ రోజు అన్ని సమయాలు", best: "ఆ రోజు శుభ సమయం", skyLine: (s, m) => `ఆ రోజు ఆకాశం: సూర్యుడు ${s} రాశిలో, చంద్రుడు ${m} రాశిలో`, chFor: r => `ఆ రోజు ${r} రాశి వారికి` },
    ta: { heroTitle: c => `${c} பஞ்சாங்கம்`, seeTimes: "அன்றைய எல்லா நேரங்களும்", best: "அன்றைய நல்ல நேரம்", skyLine: (s, m) => `அன்றைய வானம்: சூரியன் ${s} ராசியில், சந்திரன் ${m} ராசியில்`, chFor: r => `அன்று ${r} ராசிக்காரர்களுக்கு` },
    hi: { heroTitle: c => `${c} का पंचांग`, seeTimes: "उस दिन के सभी समय", best: "उस दिन का शुभ समय", skyLine: (s, m) => `उस दिन का आकाश: सूर्य ${s} राशि में, चंद्रमा ${m} राशि में`, chFor: r => `उस दिन ${r} राशि वालों के लिए` },
  };
  const PICKW = {
    en: { prev: "Previous day", next: "Next day", today: "Today", pick: "Pick a date", back: "Back to today", other: "You are seeing another day" },
    te: { prev: "ముందు రోజు", next: "తర్వాతి రోజు", today: "నేడు", pick: "తేదీ ఎంచుకోండి", back: "నేటికి తిరిగి వెళ్ళండి", other: "మీరు వేరే రోజు చూస్తున్నారు" },
    ta: { prev: "முந்தைய நாள்", next: "அடுத்த நாள்", today: "இன்று", pick: "தேதியைத் தேர்ந்தெடுக்கவும்", back: "இன்றைக்குத் திரும்பு", other: "நீங்கள் வேறு நாளைப் பார்க்கிறீர்கள்" },
    hi: { prev: "पिछला दिन", next: "अगला दिन", today: "आज", pick: "तारीख चुनें", back: "आज पर लौटें", other: "आप कोई और दिन देख रहे हैं" },
  };
  const BASEW = {};
  ["en", "te", "ta", "hi"].forEach(l => { BASEW[l] = {}; Object.keys(DAYW[l]).forEach(k => BASEW[l][k] = UI[l][k]); });
  let pickIso = null, pickRange = null;   // null = today
  {   // a link like /?d=2027-01-03 (from a festival page) opens that day's panchangam
    const q = new URLSearchParams(location.search).get("d");
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) pickIso = q;
  }
  function dayWords(isToday) { Object.assign(UI[lang], isToday ? BASEW[lang] : DAYW[lang]); }
  const addDays = (iso, n) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  function pickerShow(target, today, lo, hi) {
    const box = $("pick"); if (!box) return;
    const w = PICKW[lang], inp = $("pk-date");
    box.hidden = false; pickRange = [lo, hi];
    inp.min = lo; inp.max = hi; inp.value = target;
    $("pk-prev").setAttribute("aria-label", w.prev); $("pk-prev").title = w.prev; $("pk-prev").disabled = target <= lo;
    $("pk-next").setAttribute("aria-label", w.next); $("pk-next").title = w.next; $("pk-next").disabled = target >= hi;
    inp.setAttribute("aria-label", w.pick); inp.title = w.pick;
    const tb = $("pk-today"); tb.textContent = w.today; tb.disabled = target === today; tb.setAttribute("aria-pressed", String(target === today));
    const sh = $("showing"); if (sh) { sh.hidden = target === today; $("pk-other").textContent = w.other; $("pk-back").textContent = w.back; }
    const nb = document.querySelector(".v2-now"); if (nb) nb.hidden = target !== today;
  }
  function pickerSetup() {
    if (!$("pick")) return;
    const go = iso => { if (!iso) return; if (pickRange) iso = iso < pickRange[0] ? pickRange[0] : iso > pickRange[1] ? pickRange[1] : iso; pickIso = iso === istNow().iso ? null : iso; render(); };
    $("pk-prev").onclick = () => go(addDays($("pk-date").value || istNow().iso, -1));
    $("pk-next").onclick = () => go(addDays($("pk-date").value || istNow().iso, 1));
    $("pk-today").onclick = () => go(istNow().iso);
    $("pk-date").onchange = e => go(e.target.value);
    if ($("pk-back")) $("pk-back").onclick = () => { go(istNow().iso); };
  }

  // per-language addresses for the top menu (a section without its own language page uses the English one)
  const NAVP = {
    today: { en: "/", te: "/te/", ta: "/ta/", hi: "/hi/" }, readings: { en: "/readings/", te: "/te/readings/", ta: "/ta/readings/", hi: "/hi/readings/" }, rasi: { en: "/rasi/", te: "/te/rasi/", ta: "/ta/rasi/", hi: "/hi/rasi/" }, city: { en: "/city/", te: "/te/city/", ta: "/ta/city/", hi: "/hi/city/" },
    festivals: { en: "/festivals/", te: "/te/festivals/", ta: "/ta/festivals/", hi: "/hi/festivals/" }, calendar: { en: "/calendar/", te: "/te/calendar/", ta: "/ta/calendar/", hi: "/hi/calendar/" },
    star: { en: "/star-birthday/", te: "/te/star-birthday/", ta: "/ta/star-birthday/", hi: "/hi/star-birthday/" }, stotrams: { en: "/stotrams/", te: "/te/stotrams/", ta: "/ta/stotrams/", hi: "/hi/stotrams/" },
    usa: { en: "/usa/", te: "/te/usa/", ta: "/ta/usa/", hi: "/hi/usa/" }, baby: { en: "/baby-names/", te: "/te/baby-names/", ta: "/ta/baby-names/", hi: "/hi/baby-names/" },
    dates: { en: "/dates/", te: "/te/dates/", ta: "/ta/dates/", hi: "/hi/dates/" }, guide: { en: "/meanings/" },
  };
  // the grouped top menu (22 Dec 2026): labels and links in the page's language (same as site_tabs.py NAV)
  const NAV2 = {"en": {"g_today": "Today", "today": "Today's panchangam", "city": "Find your city", "usa": "USA panchangam", "guide": "Panchangam Guide", "readings": "Your Day", "g_fest": "Festivals", "festivals": "Festivals 2027", "ekadashi": "Ekadashi dates", "eclipses": "Eclipses", "stotrams": "Stotrams", "calendar": "Calendar 2027", "g_rasi": "Rasi & Stars", "rasi": "12 Rasis", "nakshatra": "27 Nakshatras", "star": "Star birthday", "chandra": "Chandrashtamam", "baby": "Baby names"}, "te": {"g_today": "నేడు", "today": "నేటి పంచాంగం", "city": "మీ ఊరు", "usa": "USA పంచాంగం", "guide": "పంచాంగ గైడ్", "readings": "మీ రోజు", "g_fest": "పండుగలు", "festivals": "2027 పండుగలు", "ekadashi": "ఏకాదశి తేదీలు", "eclipses": "గ్రహణాలు", "stotrams": "స్తోత్రాలు", "calendar": "2027 క్యాలెండర్", "g_rasi": "రాశులు & నక్షత్రాలు", "rasi": "12 రాశులు", "nakshatra": "27 నక్షత్రాలు", "star": "నక్షత్ర పుట్టినరోజు", "chandra": "చంద్రాష్టమం", "baby": "పిల్లల పేర్లు"}, "ta": {"g_today": "இன்று", "today": "இன்றைய பஞ்சாங்கம்", "city": "உங்கள் ஊர்", "usa": "USA பஞ்சாங்கம்", "guide": "பஞ்சாங்க வழிகாட்டி", "readings": "உங்கள் நாள்", "g_fest": "பண்டிகைகள்", "festivals": "2027 பண்டிகைகள்", "ekadashi": "ஏகாதசி தேதிகள்", "eclipses": "கிரகணங்கள்", "stotrams": "ஸ்தோத்திரங்கள்", "calendar": "2027 காலண்டர்", "g_rasi": "ராசிகள் & நட்சத்திரங்கள்", "rasi": "12 ராசிகள்", "nakshatra": "27 நட்சத்திரங்கள்", "star": "நட்சத்திரப் பிறந்தநாள்", "chandra": "சந்திராஷ்டமம்", "baby": "குழந்தைப் பெயர்கள்"}, "hi": {"g_today": "आज", "today": "आज का पंचांग", "city": "अपना शहर", "usa": "USA पंचांग", "guide": "पंचांग गाइड", "readings": "आपका दिन", "g_fest": "त्योहार", "festivals": "त्योहार 2027", "ekadashi": "एकादशी तिथियाँ", "eclipses": "ग्रहण", "stotrams": "स्तोत्र", "calendar": "कैलेंडर 2027", "g_rasi": "राशि और नक्षत्र", "rasi": "12 राशियाँ", "nakshatra": "27 नक्षत्र", "star": "नक्षत्र जन्मदिन", "chandra": "चंद्राष्टम", "baby": "बच्चों के नाम"}};
  const NAV2H = {"en": {"today": "/", "city": "/city/", "usa": "/usa/", "guide": "/meanings/", "readings": "/readings/", "festivals": "/festivals/", "ekadashi": "/ekadashi/2027/", "eclipses": "/eclipses/", "stotrams": "/stotrams/", "calendar": "/calendar/", "rasi": "/rasi/", "nakshatra": "/nakshatra/", "star": "/star-birthday/", "chandra": "/chandrashtamam/", "baby": "/baby-names/"}, "te": {"today": "/te/", "city": "/te/city/", "usa": "/te/usa/", "guide": "/meanings/", "readings": "/te/readings/", "festivals": "/te/festivals/", "ekadashi": "/te/ekadashi/2027/", "eclipses": "/te/eclipses/", "stotrams": "/te/stotrams/", "calendar": "/te/calendar/", "rasi": "/te/rasi/", "nakshatra": "/te/nakshatra/", "star": "/te/star-birthday/", "chandra": "/chandrashtamam/", "baby": "/te/baby-names/"}, "ta": {"today": "/ta/", "city": "/ta/city/", "usa": "/ta/usa/", "guide": "/meanings/", "readings": "/ta/readings/", "festivals": "/ta/festivals/", "ekadashi": "/ta/ekadashi/2027/", "eclipses": "/ta/eclipses/", "stotrams": "/ta/stotrams/", "calendar": "/ta/calendar/", "rasi": "/ta/rasi/", "nakshatra": "/ta/nakshatra/", "star": "/ta/star-birthday/", "chandra": "/ta/chandrashtamam/", "baby": "/ta/baby-names/"}, "hi": {"today": "/hi/", "city": "/hi/city/", "usa": "/hi/usa/", "guide": "/meanings/", "readings": "/hi/readings/", "festivals": "/hi/festivals/", "ekadashi": "/hi/ekadashi/2027/", "eclipses": "/hi/eclipses/", "stotrams": "/hi/stotrams/", "calendar": "/hi/calendar/", "rasi": "/hi/rasi/", "nakshatra": "/hi/nakshatra/", "star": "/hi/star-birthday/", "chandra": "/chandrashtamam/", "baby": "/hi/baby-names/"}}, NAV2G = {"g_today": "today", "g_fest": "festivals", "g_rasi": "rasi"};
  function navV2() {
    const L = NAV2[lang] || NAV2.en, H = NAV2H[lang] || NAV2H.en;
    document.querySelectorAll("#v2-nav a[data-n]").forEach(a => { const k = a.dataset.n; if (L[k]) a.textContent = L[k]; if (H[k]) a.href = H[k]; });
    document.querySelectorAll("#v2-nav a[data-g]").forEach(a => { const g = a.dataset.g; if (a.firstChild && L[g]) a.firstChild.nodeValue = L[g]; if (H[NAV2G[g]]) a.href = H[NAV2G[g]]; });
    const h = $("home-link"); if (h) h.href = NAVP.today[lang];
  }

  function heroV2(D, W, now) {
    const t = UI[lang];
    if ($("hero-title")) $("hero-title").textContent = t.heroTitle(cityName(lang));
    const nx = $("status-next"); if (!nx) return;
    const nxt = W.avoid.filter(o => o.w[0] > now).sort((a, b) => a.w[0] - b.w[0])[0];
    nx.textContent = (nxt && now < D.ss) ? t.nextAvoid2(nxt.k, span(nxt.w)) : "";
  }

  const GLYPHS = ["<path d=\"M-7 -2 C-3 -7 5 -6 9 -2 L16 7 C17 10 14 12 11 10 L4 7 C3 11 -1 15 -5 13 C-9 11 -10 4 -7 -2Z\"/>\n<path d=\"M1 -5 C2 -13 -12 -15 -14 -6 C-15 1 -7 3 -5 -2 C-4 -6 -9 -7 -9 -4\"/>\n<circle cx=\"6\" cy=\"1\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M13 9 L15 12\"/>", "<path d=\"M-16 -12 C-14 -4 -9 -4 -7 -6\"/><path d=\"M16 -12 C14 -4 9 -4 7 -6\"/>\n<path d=\"M-7 -6 C-12 -4 -13 2 -10 6 C-8 10 -7 14 -4 16 L4 16 C7 14 8 10 10 6 C13 2 12 -4 7 -6 C4 -8 -4 -8 -7 -6Z\"/>\n<path d=\"M-12 -2 L-17 0\"/><path d=\"M12 -2 L17 0\"/>\n<circle cx=\"-5\" cy=\"1\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"5\" cy=\"1\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M-3 12 C-1 13 1 13 3 12\"/>", "<circle cx=\"-8\" cy=\"-12\" r=\"3.4\"/><path d=\"M-8 -8 L-8 6 M-8 6 L-12 17 M-8 6 L-4 17 M-8 -5 L-2 -1\"/>\n<path d=\"M-13 -9 L-14 6\"/><circle cx=\"-14\" cy=\"-10\" r=\"2.2\"/>\n<circle cx=\"8\" cy=\"-12\" r=\"3.4\"/><path d=\"M8 -8 L4 17 L13 17 L8 -8 M8 -5 L2 -1\"/>\n<path d=\"M14 -16 L12 8\"/><ellipse cx=\"11.6\" cy=\"11\" rx=\"3\" ry=\"4\"/>", "<ellipse cx=\"0\" cy=\"3\" rx=\"10\" ry=\"7\"/>\n<path d=\"M-8 -2 L-12 -9 M-12 -9 C-17 -10 -18 -16 -14 -17 M-12 -9 C-9 -13 -11 -17 -14 -17\"/>\n<path d=\"M8 -2 L12 -9 M12 -9 C17 -10 18 -16 14 -17 M12 -9 C9 -13 11 -17 14 -17\"/>\n<path d=\"M-9 6 L-16 9 M-9 9 L-14 14 M-6 10 L-9 16 M9 6 L16 9 M9 9 L14 14 M6 10 L9 16\"/>\n<circle cx=\"-3\" cy=\"-1\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"3\" cy=\"-1\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>", "<path d=\"M0 -17 L4 -13 L9 -15 L10 -10 L15 -9 L13 -4 L17 0 L13 4 L15 9 L10 10 L9 15 L4 13 L0 17 L-4 13 L-9 15 L-10 10 L-15 9 L-13 4 L-17 0 L-13 -4 L-15 -9 L-10 -10 L-9 -15 L-4 -13Z\"/>\n<path d=\"M-7 -4 C-7 -9 7 -9 7 -4 L7 3 C7 8 3 10 0 10 C-3 10 -7 8 -7 3Z\"/>\n<circle cx=\"-3\" cy=\"-2\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"3\" cy=\"-2\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M-2 3 L0 5 L2 3 M0 5 L0 7\"/>", "<path d=\"M-18 9 C-10 17 10 17 18 9 Z\"/>\n<circle cx=\"0\" cy=\"-12\" r=\"3.4\"/><path d=\"M0 -8 L-6 9 L6 9 Z\"/>\n<path d=\"M-2 -4 L-9 -6\"/><path d=\"M-11 -7 C-12 -10 -10 -13 -10 -13 C-10 -13 -8 -10 -9 -7Z\" fill=\"currentColor\"/>\n<path d=\"M2 -4 L10 -2 M10 -2 L12 -9 M12 -9 L10 -12 M12 -9 L15 -11 M12 -9 L13 -13\"/>", "<path d=\"M0 -15 L0 15 M-6 15 L6 15\"/><circle cx=\"0\" cy=\"-17\" r=\"2\"/>\n<path d=\"M-15 -10 L15 -10\"/>\n<path d=\"M-15 -10 L-19 3 M-15 -10 L-11 3 M-20 3 C-20 8 -10 8 -10 3Z\"/>\n<path d=\"M15 -10 L11 3 M15 -10 L19 3 M10 3 C10 8 20 8 20 3Z\"/>", "<ellipse cx=\"-4\" cy=\"5\" rx=\"7\" ry=\"4.5\"/>\n<path d=\"M3 4 C9 4 12 0 12 -6 C12 -12 7 -14 5 -11 L7 -8 L3 -9\"/>\n<path d=\"M-10 3 L-15 -2 M-15 -2 C-19 -2 -19 -7 -16 -8 M-15 -2 C-13 -5 -14 -8 -16 -8\"/>\n<path d=\"M-10 7 L-15 10 M-6 9 L-9 14 M-2 9 L-2 14 M2 8 L5 13\"/>", "<path d=\"M-6 -18 C10 -10 10 10 -6 18\"/><path d=\"M-6 -18 L-6 18\"/>\n<path d=\"M-16 0 L16 0 M16 0 L11 -4 M16 0 L11 4 M-16 0 L-19 -3 M-16 0 L-19 3\"/>", "<path d=\"M-16 -4 C-18 -12 -10 -16 -6 -10 C-4 -7 -7 -5 -9 -7\"/>\n<path d=\"M-6 -10 C0 -10 6 -6 10 -2 C12 0 14 2 18 0 C16 4 14 6 12 4 C14 8 18 10 16 14 C12 12 9 8 8 6 C4 10 -4 10 -8 6 C-10 4 -13 2 -16 -4Z\"/>\n<path d=\"M-13 1 L-8 3\"/><circle cx=\"-7\" cy=\"-4\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M-2 0 L2 2 M0 4 L4 5\"/>", "<path d=\"M-7 -8 L7 -8 M-5 -8 L-5 -5 C-15 -2 -15 14 -6 16 L6 16 C15 14 15 -2 5 -5 L5 -8\"/>\n<path d=\"M0 -9 C-1 -14 -5 -16 -8 -15 C-6 -12 -3 -10 0 -9 C1 -14 5 -16 8 -15 C6 -12 3 -10 0 -9 C0 -13 0 -16 0 -18\"/>\n<path d=\"M-11 3 L11 3 M-10 8 L10 8\"/>", "<path d=\"M-16 -6 C-10 -13 2 -13 8 -6 L13 -10 L13 -2 L8 -6 C2 1 -10 1 -16 -6Z\"/>\n<circle cx=\"-11\" cy=\"-7\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M16 6 C10 13 -2 13 -8 6 L-13 10 L-13 2 L-8 6 C-2 -1 10 -1 16 6Z\"/>\n<circle cx=\"11\" cy=\"7\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>"];
  // ---- "Today's sky" medallion: same drawing as the 9 Dec design (Main.dc.html), with the real day's sun, moon, rasi and nakshatra ----
  const SUNI = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B85E12" stroke-width="2" aria-hidden="true"><circle cx="12" cy="14" r="4"/><path d="M12 3v3M4.9 7.9l2 2M19.1 7.9l-2 2M3 18h18"/></svg>';
  const SETI = c => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" aria-hidden="true"><circle cx="12" cy="14" r="4"/><path d="M3 18h18M12 6v3"/></svg>`;
  function skyV2(D, now) {
    const svg = $("sky"); if (!svg) return;
    const t = UI[lang], L = N.LABEL[lang];
    const d = new Date(D.d + "T00:00:00Z");
    const sunR = D.tm % 12, moonR = (D.ch + 7) % 12, nak = D.n[0][0], NS = 360 / 27;
    const P = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [210 + r * Math.cos(a), 210 + r * Math.sin(a)]; };
    const f1 = v => v.toFixed(1), xy = (deg, r) => P(deg, r).map(f1).join(" ");
    // sun: its solar month and the day in it; moon: sun + the tithi angle, kept inside today's nakshatra
    const ref = now >= 0 ? now : 720;
    const sunDeg = sunR * 30 + Math.min(29.5, (D.td - 0.5) * 30 / 30.44);
    const ti = D.t[0][0], frac = Math.min(1, Math.max(0, 1 - (D.t[0][1] - ref) / 1420));
    let moonDeg = (sunDeg + (ti + frac) * 12) % 360;
    const lo = nak * NS + 0.6, hi = (nak + 1) * NS - 0.6, inN = v => v >= lo && v <= hi;
    if (!inN(moonDeg)) moonDeg = Math.abs(((moonDeg - lo + 540) % 360) - 180) < Math.abs(((moonDeg - hi + 540) % 360) - 180) ? lo : hi;
    const el = (moonDeg - sunDeg + 360) % 360;
    let s = `<defs><radialGradient id="tsSun" cx="36%" cy="32%" r="75%"><stop offset="0%" stop-color="#FFFBE6"/><stop offset="30%" stop-color="#FFD27A"/><stop offset="75%" stop-color="#E8862A"/><stop offset="100%" stop-color="#B5520E"/></radialGradient>
      <radialGradient id="tsGlow"><stop offset="0%" stop-color="#F2A541" stop-opacity=".7"/><stop offset="100%" stop-color="#F2A541" stop-opacity="0"/></radialGradient>
      <radialGradient id="tsMGlow"><stop offset="0%" stop-color="#FFF7E6" stop-opacity=".45"/><stop offset="100%" stop-color="#FFF7E6" stop-opacity="0"/></radialGradient>
      <radialGradient id="tsMoon" cx="35%" cy="35%" r="75%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="60%" stop-color="#EFE6D4"/><stop offset="100%" stop-color="#B5A78E"/></radialGradient></defs>
      <circle cx="210" cy="210" r="192" fill="none" stroke="#B8862E" stroke-width="1.2" stroke-dasharray="1.5 3.5"/><circle cx="210" cy="210" r="160" fill="none" stroke="#E8B84A" stroke-width="1.4"/>`;
    for (let i = 0; i < 12; i++) s += `<path d="M${xy(i * 30, 160)} L${xy(i * 30, 190)}" stroke="#E8B84A" stroke-width="1" opacity="0.8"/>`;
    for (let i = 0; i < 12; i++) {   // rasi pictures in the outer band (Mesha at the top, going clockwise); the moon's rasi lit
      const [gx, gy] = P(i * 30 + 15, 176), on = i === moonR;
      s += `<g transform="translate(${f1(gx)} ${f1(gy)}) scale(0.62)" fill="none" stroke="${on ? "#FFD27A" : "#E8B84A"}" stroke-width="${on ? 2.6 : 2.1}" stroke-linecap="round" stroke-linejoin="round" color="#E8B84A" opacity="${on ? 1 : 0.8}">${GLYPHS[i]}</g>`;
    }
    [[52, 128, 4, "#FBF5EA", .95], [160, 86, 3, "#F5D27A", .95], [12, 96, 2.4, "#FBF5EA", .85], [326, 84, 4, "#FBF5EA", .9], [140, 112, 2.6, "#FBF5EA", .8], [262, 120, 3, "#F5D27A", .85]].forEach(([a, r, k, c, o]) => {   // a few sparkles
      const [x, y] = P(a, r);
      s += `<path d="M${f1(x)} ${f1(y - k)} Q${f1(x + k * .26)} ${f1(y - k * .26)} ${f1(x + k)} ${f1(y)} Q${f1(x + k * .26)} ${f1(y + k * .26)} ${f1(x)} ${f1(y + k)} Q${f1(x - k * .26)} ${f1(y + k * .26)} ${f1(x - k)} ${f1(y)} Q${f1(x - k * .26)} ${f1(y - k * .26)} ${f1(x)} ${f1(y - k)}Z" fill="${c}" opacity="${o}"/>`;
    });
    // the moon's rasi marked on the ring
    s += `<path d="M${xy(moonR * 30 + 0.6, 163)} A163 163 0 0 1 ${xy(moonR * 30 + 29.4, 163)}" fill="none" stroke="#F2A541" stroke-width="3" stroke-linecap="round" opacity="0.9"/>`;
    for (let k = 0; k < 27; k++) {   // 27 nakshatra dots, today's glowing
      const [x, y] = P(k * NS + NS / 2, 150);
      s += k === nak ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="url(#tsGlow)"/><circle class="tsTw" cx="${f1(x)}" cy="${f1(y)}" r="4" fill="#FFD27A"/>`
        : `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.8" fill="#FBF5EA" opacity="0.75"/>`;
    }
    s += `<circle cx="210" cy="210" r="126" fill="none" stroke="#E8B84A" stroke-width="0.9" stroke-dasharray="2 4" opacity="0.7"/><circle cx="210" cy="210" r="98" fill="none" stroke="#EFE6D4" stroke-width="0.8" stroke-dasharray="1.5 4" opacity="0.45"/>`;
    // saffron wedge for the tithi (sun to moon)
    const big = el > 180 ? 1 : 0;
    s += `<path class="tsWedge" d="M${xy(sunDeg, 98)} L${xy(sunDeg, 126)} A126 126 0 ${big} 1 ${xy(moonDeg, 126)} L${xy(moonDeg, 98)} A98 98 0 ${big} 0 ${xy(sunDeg, 98)}Z" fill="#F2A541" opacity="0.4"/>`;
    const [sx, sy] = P(sunDeg, 126);
    s += `<circle class="tsPulse" cx="${f1(sx)}" cy="${f1(sy)}" r="22" fill="url(#tsGlow)"/>`;
    for (let r = 0; r < 12; r++) { const a = r * Math.PI / 6; s += `<path d="M${f1(sx + 13 * Math.cos(a))} ${f1(sy + 13 * Math.sin(a))} L${f1(sx + (r % 2 ? 15.6 : 18) * Math.cos(a))} ${f1(sy + (r % 2 ? 15.6 : 18) * Math.sin(a))}" stroke="#F2A541" stroke-width="2" stroke-linecap="round"/>`; }
    s += `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="11" fill="url(#tsSun)"/>`;
    // moon with its phase: the dark disc moves away from the sun as the tithi grows
    const [mx, my] = P(moonDeg, 98), ill = (el <= 180 ? el : 360 - el) / 180;
    const ux = (sx - mx) / Math.hypot(sx - mx, sy - my || 1), uy = (sy - my) / Math.hypot(sx - mx, sy - my || 1), off = 3 + 22 * ill;
    s += `<g class="tsMoonIn" style="transform-origin:210px 210px"><circle cx="${f1(mx)}" cy="${f1(my)}" r="20" fill="url(#tsMGlow)"/><clipPath id="tsMc"><circle cx="${f1(mx)}" cy="${f1(my)}" r="11"/></clipPath>
      <circle cx="${f1(mx)}" cy="${f1(my)}" r="11" fill="#2B1A20" stroke="#EFE6D4" stroke-width="0.8" stroke-opacity="0.55"/><g clip-path="url(#tsMc)"><circle cx="${f1(mx)}" cy="${f1(my)}" r="11" fill="url(#tsMoon)"/><circle cx="${f1(mx - ux * off)}" cy="${f1(my - uy * off)}" r="11" fill="#2B1A20"/></g></g>`;
    const wd = N.VAARA[lang][D.w], en = lang === "en";
    s += `<text x="210" y="160" text-anchor="middle" fill="#F2A541" font-family="Inter,'Noto Sans Telugu','Noto Sans Tamil','Noto Sans Devanagari',sans-serif" font-weight="600" font-size="${en ? 13 : 15}" letter-spacing="${en ? 1.8 : 0}" style="text-shadow:0 2px 6px rgba(0,0,0,.35)">${en ? wd.toUpperCase() : wd}</text>
      <text x="210" y="244" text-anchor="middle" fill="#F2A541" font-family="Marcellus,Georgia,serif" font-size="88" style="text-shadow:0 8px 18px rgba(30,5,10,.55),0 0 24px rgba(242,165,65,.25)">${d.getUTCDate()}</text>
      <text x="210" y="272" text-anchor="middle" fill="#EAD9C2" font-family="Inter,'Noto Sans Telugu','Noto Sans Tamil','Noto Sans Devanagari',sans-serif" font-weight="600" font-size="${en ? 12 : 13}">${tithiName(ti)} · ${N.NAKSHATRA[lang][nak]}</text>`;
    svg.innerHTML = s;
    svg.setAttribute("aria-label", t.skyLine(N.RASI[lang][sunR], N.RASI[lang][moonR]));
    $("sky-mon").textContent = `${N.GREG_MONTH[lang][d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    $("sky-line").textContent = t.skyLine(N.RASI[lang][sunR], N.RASI[lang][moonR]);
    $("sky-rise").innerHTML = `${SUNI}${L.sunrise} ${fmt(D.sr)}`; $("sky-set").innerHTML = `${SETI("#6B1E2E")}${L.sunset} ${fmt(D.ss)}`;
  }

  // ---- "Your day" chart: same drawing as the 9 Dec design (laptop board Main, phone board Phone) ----
  const BANDC = ["#FBE6D8", "#FDEFE2", "#FCE9CF", "#FEF2DC", "#FCEBC6", "#FEF3D6", "#FCECC4", "#FEF2D4", "#FBE7CC", "#FDEEDD", "#F9E1D8", "#FBE8E3", "#F9E4DE"];
  const STARS = "radial-gradient(circle at 18% 22%, rgba(255,244,214,.95) 0 1px, transparent 1.8px), radial-gradient(circle at 62% 14%, rgba(255,244,214,.8) 0 0.8px, transparent 1.6px), radial-gradient(circle at 40% 48%, rgba(255,244,214,.9) 0 1.1px, transparent 2px), radial-gradient(circle at 78% 70%, rgba(255,244,214,.75) 0 0.8px, transparent 1.6px), radial-gradient(circle at 24% 84%, rgba(255,244,214,.85) 0 1px, transparent 1.8px), radial-gradient(circle at 55% 92%, rgba(255,244,214,.6) 0 0.7px, transparent 1.4px)";
  function chartV2(D, W, now) {
    const box = $("chart"); if (!box) return;
    const L = N.LABEL[lang], t = UI[lang], phone = window.innerWidth <= 640;
    const rise = D.sr, set = D.ss, span_ = set - rise;
    const vs = Math.min(270, rise - 60), ve = Math.max(1170, set + 60), vspan = ve - vs;
    const pc = v => ((Math.min(Math.max(v, vs), ve) - vs) / vspan * 100).toFixed(2) + "%";
    const wd = (a, b) => ((Math.min(b, ve) - Math.max(a, vs)) / vspan * 100).toFixed(2) + "%";
    const hl = h => lang === "en" ? `${((h + 11) % 12) + 1} ${h < 12 ? "AM" : "PM"}` : fmt(h * 60).replace(":00", "");
    const isNow = now >= 0, sunF = isNow ? Math.min(1, Math.max(0, (now - rise) / span_)) : 0, sunUp = isNow && now > rise && now < set;
    const arc = (a, b) => { let d = ""; for (let i = 0; i <= 60; i++) { const f = a + (b - a) * i / 60; d += (i ? "L" : "M") + (((rise + f * span_) - vs) / vspan * 1000).toFixed(1) + " " + (95 - 85 * 4 * f * (1 - f)).toFixed(1); } return d; };
    let bands = `<span class="dc-band" style="left:0;width:${pc(rise)};background:${STARS}, linear-gradient(90deg, #1E0E1A 0%, #34152A 55%, #6E3442 88%, #B9706A 100%)"></span>`;
    const edges = [rise]; for (let h = 7; h <= 18; h++) if (h * 60 > rise && h * 60 < set) edges.push(h * 60); edges.push(set);
    for (let i = 0; i < edges.length - 1; i++) bands += `<span class="dc-band" style="left:${pc(edges[i])};width:${wd(edges[i], edges[i + 1])};background:${BANDC[i % BANDC.length]}"></span>`;
    bands += `<span class="dc-band" style="left:${pc(set)};width:${wd(set, ve)};background:${STARS}, linear-gradient(90deg, #C07A6C 0%, #74364A 14%, #36162C 48%, #1E0E1A 100%)"></span>`;
    let hours = "";
    const wide = lang === "ta" || lang === "hi";   // long hour words: fewer labels on phones
    for (let h = phone ? (wide ? 8 : 9) : (lang === "en" && window.innerWidth >= 1100 ? 5 : 6); h <= (phone ? 16 : 19); h += phone ? (wide ? 4 : 3) : (lang === "en" && window.innerWidth >= 1100 ? 1 : 2)) { const night = h * 60 < rise || h * 60 > set; hours += `<span class="${night ? "nt" : ""}" style="left:${pc(h * 60)}">${hl(h)}</span>`; }
    const KIND = { avoid: ["#6B1E2E", "#6B1E2E"], good: ["#F2A541", "#9A4A08"], soft: ["#9C4A5A", "#6B1E2E"] };
    const items = [];
    W.avoid.forEach(o => items.push({ ...o, kind: o.id === "durmuhurtham" || o.id === "varjyam" ? "soft" : "avoid" }));
    W.good.forEach(o => items.push({ ...o, kind: "good" }));
    items.sort((a, b) => a.w[0] - b.w[0]);
    const rows = items.filter(o => o.w[1] > vs && o.w[0] < ve).map(o => {
      const s1 = Math.max(o.w[0], vs), e1 = Math.min(o.w[1], ve), late = (s1 - vs) / vspan > 0.66, K = KIND[o.kind];
      const lab = phone ? `<p class="dc-lab ph"><b style="color:${K[1]}">${o.k}</b><span>${span(o.w)}</span></p>`
        : `<p class="dc-lab" style="left:${late ? pc(e1) : pc(s1)};transform:${late ? "translateX(-100%)" : "none"}"><b style="color:${K[1]}">${o.k}</b><span> · ${span(o.w)}</span></p>`;
      return `<div class="dc-row">${lab}<i class="dc-bar" style="left:${pc(s1)};width:${wd(s1, e1)};background:${K[0]}"></i></div>`;
    }).join("");
    const nowIn = isNow && now >= vs && now <= ve;
    box.innerHTML = `<div class="dc-in">
      <div class="dc-sun"><span class="r" style="left:${pc(rise)}">${SUNI.replace('stroke="#B85E12"', 'stroke="currentColor"')}${L.sunrise} ${fmt(rise)}</span><span class="s" style="left:${pc(set)}">${L.sunset} ${fmt(set)}${SETI("currentColor")}</span></div>
      <div class="dc-arc" aria-hidden="true"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="${arc(0, 1)}" fill="none" stroke="#E2CFAF" stroke-width="2" stroke-dasharray="4 6" vector-effect="non-scaling-stroke"/>${sunUp ? `<path d="${arc(0, Math.max(0.001, sunF))}" fill="none" stroke="#F2A541" stroke-width="3" vector-effect="non-scaling-stroke"/>` : ""}</svg>
        ${sunUp ? `<i class="dc-ball sunb" style="left:${(((rise + sunF * span_) - vs) / vspan * 100).toFixed(2)}%;top:${(95 - 85 * 4 * sunF * (1 - sunF)).toFixed(2)}%"></i>` : ""}</div>
      <div class="dc-grid">${bands}<div class="dc-hours">${hours}</div><div class="dc-rows">${rows}
        ${nowIn ? `<span class="dc-now" style="left:${pc(now)}"><i${(now - vs) / vspan > .8 ? ' class="e"' : (now - vs) / vspan < .2 ? ' class="s"' : ""}>${t.nowAt(fmt(now))}</i></span>` : ""}</div></div></div>`;
    // hour labels: keep each one inside the chart and never on top of its neighbour (Bug Slayer 2)
    const hb = box.querySelector(".dc-hours"); if (hb) { const R = hb.getBoundingClientRect(); let last = -1e9;
      hb.querySelectorAll("span").forEach(sp => { let r = sp.getBoundingClientRect();
        if (r.left < R.left) { sp.classList.add("l0"); r = sp.getBoundingClientRect(); }
        if (r.right > R.right) { sp.classList.add("r0"); r = sp.getBoundingClientRect(); }
        if (r.left < last + 4) { sp.style.visibility = "hidden"; return; }
        last = r.right; }); }
    // row labels (laptop/tablet): never past the chart's right or left edge (long Tamil labels at 620-780 px)
    const C = box.getBoundingClientRect();
    // 17 Dec (Bug Slayer 5, SF2): keep each label's own alignment (late labels are right-aligned with translateX(-100%)) and add the edge shift on top of it
    box.querySelectorAll(".dc-lab:not(.ph)").forEach(lb => {
      if (lb.dataset.t0 === undefined) lb.dataset.t0 = lb.style.transform && lb.style.transform !== "none" ? lb.style.transform : "";
      const t0 = lb.dataset.t0; lb.style.transform = t0 || "none"; lb.style.whiteSpace = ""; lb.style.maxWidth = "";
      let r = lb.getBoundingClientRect(); if (!r.width) return;
      if (r.width > C.width - 12) { lb.style.whiteSpace = "normal"; lb.style.maxWidth = (C.width - 12) + "px"; r = lb.getBoundingClientRect(); }
      let dx = 0; if (r.right > C.right - 6) dx = C.right - 6 - r.right; if (r.left + dx < C.left + 6) dx = C.left + 6 - r.left;
      if (dx) lb.style.transform = `${t0} translateX(${dx}px)`.trim(); });
  }

  function bestV2(D, W) {   // 9 Dec: one saffron card with every good time of the day
    const el = $("best"); if (!el) return;
    const t = UI[lang], g = W.good.slice().sort((a, b) => a.w[0] - b.w[0]);
    el.innerHTML = `<small>${t.best}</small>` + (g.length ? g.map(o => `<b>${o.k}</b><span>${span(o.w)}</span>`).join("")
      : `<p>${({ en: "No Amrit Kalam or Abhijit Muhurtham on this day.", te: "ఈ రోజు అమృత కాలం, అభిజిత్ ముహూర్తం లేవు.", ta: "இன்று நல்ல நேரம் இல்லை.", hi: "इस दिन अमृत काल या अभिजित मुहूर्त नहीं है।" })[lang]}</p>`);
  }
  window.addEventListener("resize", () => { if (current && $("chart")) chartV2(current.D, current.W, current.min); });

  async function render() {
    const t = UI[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(el => { const v = t[el.dataset.t]; if (typeof v === "string") el.textContent = v; });
    document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === lang)));
    $("cta-tg").href = LINKS[lang][0]; $("cta-yt").href = LINKS[lang][1];
    if ($("cta-ig")) { $("cta-ig").style.display = LINKS[lang][2] ? "" : "none"; if (LINKS[lang][2]) $("cta-ig").href = LINKS[lang][2]; }
    if ($("cta-wa")) $("cta-wa").href = LINKS[lang][4];
    if ($("cta-st")) $("cta-st").href = LINKS[lang][3];
    if ($("nav-st")) $("nav-st").href = LINKS[lang][3];
    if ($("city-change")) $("city-change").href = { en: "/city/", te: "/te/city/", ta: "/ta/city/", hi: "/hi/city/" }[lang];
    if ($("cal-link")) $("cal-link").href = { en: "/calendar/", te: "/te/calendar/", ta: "/ta/calendar/", hi: "/hi/calendar/" }[lang];
    if ($("sb-link")) { $("sb-link").href = { en: "/star-birthday/", te: "/te/star-birthday/", ta: "/ta/star-birthday/", hi: "/hi/star-birthday/" }[lang] || "/star-birthday/"; $("sb-link").hidden = false; }
    if ($("v2-nav")) navV2();
    showMyTown();
    const mine = ++seq;
    try {
      N = N || await json("/data/names.json");
      const { iso, min: nowMin } = istNow();
      const target = pickIso || iso, isToday = target === iso, min = isToday ? nowMin : -1;   // another day: no "now" anywhere
      let days, lo, hi;
      if (isCityPage) {   // worked out here from the city's own sunrise and sunset (assets/city.js)
        const G = await json("/data/global.json");
        days = [window.PanchangCity.build(target, +H.lat, +H.lon, G)].filter(Boolean);
        lo = G.from > iso ? iso : G.from; hi = G.to;
      } else { days = await json(`/data/${cityOf(lang)}.json`); lo = days[0].d; hi = days[days.length - 1].d; }
      if (mine !== seq) return; // a newer render (language switch) has started
      if (target < lo || target > hi) { pickIso = null; return render(); }   // a ?d= day we have no data for: show today
      dayWords(isToday);
      document.querySelectorAll("[data-t=seeTimes]").forEach(el => el.textContent = UI[lang].seeTimes);
      pickerShow(target, iso, lo, hi);
      const D = days.find(x => x.d === target);
      if (!D) { $("status").textContent = t.noData; if ($("timeline")) $("timeline").innerHTML = `<li class="now"><span class="nm">${t.noData}</span></li>`; return; }
      const W = windows(D);
      current = { D, W, min };
      header(D); status(D, W, min); limbs(D); if ($("timeline")) timeline(D, W, min); lists(D, W);
      heroV2(D, W, min); skyV2(D, min); chartV2(D, W, min); bestV2(D, W);
    } catch (e) {
      $("status").textContent = t.noData; if ($("timeline")) $("timeline").innerHTML = `<li class="now"><span class="nm">${t.noData}</span></li>`;
    }
  }

  // each language has its own address: / (English), /te/, /ta/
  const PATH = isCityPage ? { en: `/city/${H.slug}/`, te: `/te/city/${H.slug}/`, ta: `/ta/city/${H.slug}/`, hi: `/hi/city/${H.slug}/` }
                          : { en: "/", te: "/te/", ta: "/ta/", hi: "/hi/" };
  const pageLang = document.documentElement.dataset.lang || "en";
  function pick() {
    const saved = store.get();
    // on the English home page only, send people who chose Telugu or Tamil before to their page
    if (location.pathname === "/" && saved && saved !== "en" && PATH[saved]) { location.replace(PATH[saved]); return saved; }
    return UI[pageLang] ? pageLang : "en";
  }

  document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => {
    const l = b.dataset.l; store.set(l);
    if (l !== pageLang) location.href = PATH[l] + (isCityPage ? location.search : ""); 
  }));


  // ---------- meaning popover for each period name ----------
  function setupMeanings() {
    const tip = $("deftip");
    let openBtn = null, wasOpen = false;
    function place(btn) {
      const id = btn.dataset.id, text = DEF[lang][id];
      if (!text) return;
      tip.innerHTML = `<b>${btn.textContent}</b>${text}`;
      tip.hidden = false;
      const r = btn.getBoundingClientRect(), w = tip.offsetWidth;
      let left = r.left + window.scrollX;
      left = Math.max(12, Math.min(left, window.scrollX + document.documentElement.clientWidth - w - 12));
      tip.style.left = left + "px";
      tip.style.top = (r.bottom + window.scrollY + 8) + "px";
      openBtn = btn;
    }
    function hide() { tip.hidden = true; openBtn = null; }
    const lists = [$("l-good"), $("l-avoid")];
    lists.forEach(ul => {
      ul.addEventListener("mouseover", e => { const b = e.target.closest(".term"); if (b && matchMedia("(hover: hover)").matches) place(b); });
      ul.addEventListener("mouseout", e => { const b = e.target.closest(".term"); if (b && matchMedia("(hover: hover)").matches && !b.contains(e.relatedTarget)) hide(); });
      ul.addEventListener("focusin", e => { const b = e.target.closest(".term"); if (b) place(b); });
      ul.addEventListener("focusout", hide);
      ul.addEventListener("pointerdown", e => { const b = e.target.closest(".term"); wasOpen = !!b && openBtn === b; });
      ul.addEventListener("click", e => { const b = e.target.closest(".term"); if (!b) return; e.stopPropagation(); if (wasOpen && !matchMedia("(hover: hover)").matches) hide(); else { place(b); tip.scrollIntoView({ block: "nearest", behavior: "smooth" }); } wasOpen = false; });
    });
    document.addEventListener("click", e => { if (!e.target.closest(".term")) hide(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
    window.addEventListener("resize", hide);
  }

  // ---------- hover / tap on the arc: show the time and what period it falls in ----------
  // enlarge a sample card in place instead of leaving the page
  const viewer = $("viewer"), vimg = $("viewer-img");
  if (viewer) {
  let lastFocus = null;
  function closeViewer() { viewer.hidden = true; vimg.removeAttribute("src"); if (lastFocus) lastFocus.focus(); }
  document.querySelectorAll("a.shot").forEach(a => a.addEventListener("click", e => {
    e.preventDefault(); lastFocus = a;
    vimg.src = a.getAttribute("href"); vimg.alt = a.querySelector("img").alt;
    viewer.hidden = false; $("viewer-close").focus();
  }));
  viewer.addEventListener("click", e => { if (e.target !== vimg) closeViewer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !viewer.hidden) closeViewer(); });
  }

  setupMeanings();
  lang = pick();
  // PIN code: /city/<nearest city>/?pin=500032 works out the times for that PIN's own location (data/pin/NN.json)
  async function pinSetup() {
    const pin = new URLSearchParams(location.search).get("pin") || "";
    if (!isCityPage || !/^[1-9][0-9]{5}$/.test(pin)) return;
    try {
      const d = await json(`/data/pin/${pin.slice(0, 2)}.json`), e = d && d[pin];
      if (!e) return;
      // te/ta/hi: post office names exist only in English, so the nearby town's own-language name goes with them
      const office0 = e[2].split(", ")[0], old = H.name, oldSt = H.state || "";
      // te/ta: name the nearby listed town (in that language) only when the PIN really is near it (<= 25 km);
      // otherwise, and always in English, name the PIN's district
      const near = (() => { const R = 6371, r = Math.PI / 180, la1 = +H.lat * r, la2 = e[0] * r, dl = (e[1] - +H.lon) * r;
        return 2 * R * Math.asin(Math.sqrt(Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dl / 2) ** 2)); })();
      const area = pageLang !== "en" && near <= 25 && !e[5] ? old : e[3];
      const pw = { en: "PIN", te: "పిన్", ta: "பின்கோடு", hi: "पिन" }[pageLang] || "PIN";
      let office = !area || area === office0 || office0.includes(area) ? office0 : `${office0}, ${area}`;
      let nm = `${office}\u00A0· ${pw} ${pin}`;
      if (pageLang !== "en") {   // post office names exist only in English: name the PIN and, when it is close, the town in this language
        office = near <= 25 && old ? `${old}\u00A0· ${pw} ${pin}` : `${pw} ${pin}`; nm = office;
      }
      let st = "";
      try { const S = await json("/data/pin/states.json"); st = (S[e[6]] || [])[{ en: 0, te: 1, ta: 2, hi: 3 }[pageLang]] || ""; } catch (err) { }
      H.lat = e[0]; H.lon = e[1]; H.name = nm;
      document.querySelectorAll("h1, main .lead").forEach(el => {
        let t = el.textContent;
        if (old) {   // the first mention names the place fully, later ones just the post office
          const parts = t.split(old);
          t = parts.map((p, i) => i === 0 ? p : (el.tagName === "H1" ? nm : (i === 1 || pageLang !== "en" ? office : office0)) + p).join("");
        }
        if (oldSt) t = t.split(`(${oldSt})`).join(st ? `(${st})` : "").split(`, ${oldSt}`).join(st ? `, ${st}` : "");
        el.textContent = t;
      });
      document.title = document.title.split(old).join(nm);
    } catch (err) { /* keep the city's own times */ }
  }
  pickerSetup();
  pinSetup().then(() => { saveTown(); render(); });
  clearInterval(timer);
  timer = setInterval(render, 60000);
})();
