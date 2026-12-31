// 17 Dec 2026 (Bug Slayer 6, SF-A3): used if names.json has no Tamil LUNAR_MONTH (the engine adds it from 17 Dec 2026)
// 17 Dec 2026: Hindi names of the Tamil solar months (names.json has Tamil and English only)
const TAMIL_HI = ["चित्तिरै", "वैकासी", "आनि", "आडि", "आवणि", "पुरट्टासि", "ऐप्पसि", "कार्तिगै", "मार्गळि", "तै", "मासि", "पंगुनि"];
const LUNAR_TA = ["சைத்ரம்","வைசாகம்","ஜ்யேஷ்டம்","ஆஷாடம்","ஶ்ராவணம்","பாத்ரபதம்","ஆஸ்வயுஜம்","கார்த்திகம்","மார்கசீர்ஷம்","புஷ்யம்","மாகம்","பால்குனம்"];
/* Panchangika · Find your star birthday (27 Nov 2026).
   Birth date + time -> birth nakshatra (Moon's sidereal position, Lahiri, from /data/star/sky.json)
   -> the next star birthdays: the day in your birth month (lunar or Tamil solar) on which that
   nakshatra is running at sunrise in the town where you live now.
   Sunrise/sunset: same method as assets/city.js (Sun's upper limb with refraction). */
(function () {
  "use strict";
  const app = document.getElementById("sb-app");
  if (!app) return;
  const lang = app.dataset.lang || "en";
  const D2R = Math.PI / 180, IST = 5.5 / 24;
  const $ = id => document.getElementById(id);

  const T = {
    en: { starOf: (n, r) => `Star ${n} of 27 · ${r} rasi`, starOfS: n => `STAR ${n} OF 27`, cal: "Add to my calendar", datesFor: t => `Dates for sunrise in ${t}`, icsT: s => `${s} star birthday`, go: "Find my star birthday", star: "Your birth star", month: "Your birth month", next: "Your next star birthdays",
      row: "The star is running at sunrise on two days in a row. Families follow different rules, so ask your elders which day you keep.",
      twice: "The star comes twice this month. Families follow different rules, so ask your elders which one you keep.",
      none: "This month the star is not running at any sunrise. The day shown is the one with the star for most of the daytime. Ask your elders which day your family keeps.",
      change: (a, b, t) => `That day the Moon moved from ${a} into ${b} at ${t}. Pick the one that fits your birth time:`,
      pickTime: "Please enter your date of birth.", adh: "You were born in an adhika (extra) month. Star birthdays are kept in the regular month of the same name.",
      lunar: "lunar month (amanta)", purni: "lunar month (purnimanta)", solar: "Tamil solar month", share: "Share on WhatsApp", shareText: "I just found my star birthday on Panchangika:", noTown: "Choose a town from the list.",
      left: n => n === 0 ? "today!" : n === 1 ? "tomorrow" : `in ${n} days`, range: "Dates from 1930 to 2049 only." },
    te: { starOf: (n, r) => `27లో ${n}వ నక్షత్రం · ${r} రాశి`, starOfS: n => `27లో ${n}వ నక్షత్రం`, cal: "నా క్యాలెండర్‌లో చేర్చు", datesFor: t => `${t} సూర్యోదయం ప్రకారం తేదీలు`, icsT: s => `${s} నక్షత్ర పుట్టినరోజు`, go: "నా నక్షత్ర పుట్టినరోజు చూపించు", star: "మీ జన్మ నక్షత్రం", month: "మీరు పుట్టిన మాసం", next: "మీ తర్వాతి నక్షత్ర పుట్టినరోజులు",
      row: "వరుసగా రెండు రోజులు సూర్యోదయానికి ఈ నక్షత్రం ఉంది. కుటుంబాల్లో పద్ధతులు వేరు, మీ ఇంట్లో ఏ రోజు చేసుకుంటారో పెద్దలను అడగండి.",
      twice: "ఈ మాసంలో నక్షత్రం రెండుసార్లు వస్తుంది. కుటుంబాల్లో పద్ధతులు వేరు, మీ ఇంట్లో ఏది పాటిస్తారో పెద్దలను అడగండి.",
      none: "ఈ మాసంలో ఏ సూర్యోదయానికీ ఈ నక్షత్రం లేదు. పగటిలో ఎక్కువ సేపు ఈ నక్షత్రం ఉన్న రోజు చూపించాం; మీ ఇంట్లో ఏ రోజు చేసుకుంటారో పెద్దలను అడగండి.",
      change: (a, b, t) => `ఆ రోజు ${t}కి చంద్రుడు ${a} నుండి ${b}లోకి మారాడు. మీ పుట్టిన సమయానికి సరిపోయేది ఎంచుకోండి:`,
      pickTime: "దయచేసి పుట్టిన తేదీ ఇవ్వండి.", adh: "మీరు అధిక మాసంలో పుట్టారు; నక్షత్ర పుట్టినరోజు అదే పేరుగల నిజ మాసంలో చేసుకుంటారు.",
      lunar: "చాంద్రమాన మాసం", purni: "పూర్ణిమాంత మాసం", solar: "తమిళ సౌర మాసం", share: "WhatsAppలో పంపండి", shareText: "పంచాంగికలో నా నక్షత్ర పుట్టినరోజు తెలుసుకున్నాను:", noTown: "జాబితా నుండి ఊరు ఎంచుకోండి.",
      left: n => n === 0 ? "ఈరోజే!" : n === 1 ? "రేపు" : `${n} రోజుల్లో`, range: "1930 నుండి 2049 వరకు తేదీలు మాత్రమే." },
    ta: { starOf: (n, r) => `27-இல் ${n}-வது நட்சத்திரம் · ${r} ராசி`, starOfS: n => `27-இல் ${n}-வது நட்சத்திரம்`, cal: "என் நாட்காட்டியில் சேர்", datesFor: t => `${t} சூரிய உதயப்படி தேதிகள்`, icsT: s => `${s} நட்சத்திரப் பிறந்தநாள்`, go: "என் நட்சத்திரப் பிறந்தநாளைக் காட்டு", star: "உங்க ஜென்ம நட்சத்திரம்", month: "நீங்க பிறந்த மாதம்", next: "உங்க அடுத்த நட்சத்திரப் பிறந்தநாட்கள்",
      row: "தொடர்ந்து இரண்டு நாள் சூரிய உதயத்தில் இந்த நட்சத்திரம் இருக்கிறது. குடும்பங்களில் வழக்கம் மாறுபடும்; உங்க வீட்டில் எந்த நாள் என்று பெரியவர்களிடம் கேளுங்க.",
      twice: "இந்த மாதம் நட்சத்திரம் இரண்டு முறை வருகிறது. குடும்பங்களில் வழக்கம் மாறுபடும்; உங்க வீட்டில் எதைக் கொண்டாடுவார்கள் என்று பெரியவர்களிடம் கேளுங்க.",
      none: "இந்த மாதம் எந்தச் சூரிய உதயத்திலும் இந்த நட்சத்திரம் இல்லை. பகலில் அதிக நேரம் நட்சத்திரம் இருக்கும் நாளைக் காட்டியிருக்கிறோம்; உங்க வீட்டு வழக்கத்தைப் பெரியவர்களிடம் கேளுங்க.",
      change: (a, b, t) => `அன்று ${t}க்கு சந்திரன் ${a}-இலிருந்து ${b}-க்கு மாறியது. உங்க பிறந்த நேரத்துக்குப் பொருந்துவதைத் தேர்ந்தெடுங்க:`,
      pickTime: "பிறந்த தேதியைக் கொடுங்க.", adh: "நீங்க அதிக மாதத்தில் பிறந்தீர்கள்; நட்சத்திரப் பிறந்தநாள் அதே பெயருடைய நிஜ மாதத்தில் கொண்டாடப்படும்.",
      lunar: "சாந்திரமான மாதம்", purni: "பௌர்ணமாந்த மாதம்", solar: "தமிழ் மாதம்", share: "WhatsApp-இல் அனுப்புங்க", shareText: "பஞ்சாங்கிகாவில் என் நட்சத்திரப் பிறந்தநாளைக் கண்டுபிடித்தேன்:", noTown: "பட்டியலிலிருந்து ஊரைத் தேர்ந்தெடுங்க.",
      left: n => n === 0 ? "இன்றே!" : n === 1 ? "நாளை" : `இன்னும் ${n} நாளில்`, range: "1930 முதல் 2049 வரையிலான தேதிகள் மட்டும்." },
    hi: { starOf: (n, r) => `27 में से ${n}वाँ नक्षत्र · ${r} राशि`, starOfS: n => `27 में से ${n}वाँ नक्षत्र`, cal: "मेरे कैलेंडर में जोड़ें", datesFor: t => `${t} के सूर्योदय के अनुसार तारीखें`, icsT: s => `${s} नक्षत्र जन्मदिन`, go: "मेरा नक्षत्र जन्मदिन दिखाएँ", star: "आपका जन्म नक्षत्र", month: "आपका जन्म मास", next: "आपके अगले नक्षत्र जन्मदिन",
      row: "लगातार दो दिन सूर्योदय के समय यही नक्षत्र है। परिवारों की रीति अलग होती है, इसलिए अपने बड़ों से पूछें कि आपके घर में कौन-सा दिन मनाया जाता है।",
      twice: "इस मास में यह नक्षत्र दो बार आता है। परिवारों की रीति अलग होती है, इसलिए अपने बड़ों से पूछें कि आपके घर में कौन-सा दिन मनाया जाता है।",
      none: "इस मास में किसी भी सूर्योदय के समय यह नक्षत्र नहीं है। दिन में जिस दिन यह नक्षत्र सबसे ज़्यादा समय रहता है, वह दिन दिखाया है। अपने बड़ों से पूछें कि आपके घर में कौन-सा दिन मनाया जाता है।",
      change: (a, b, t) => `उस दिन ${t} पर चंद्रमा ${a} से ${b} में गया। अपने जन्म के समय के अनुसार चुनें:`,
      pickTime: "कृपया अपनी जन्म की तारीख डालें।", adh: "आपका जन्म अधिक (मल) मास में हुआ। नक्षत्र जन्मदिन उसी नाम के निज मास में मनाया जाता है।",
      lunar: "अमांत चंद्र मास", purni: "पूर्णिमांत चंद्र मास", solar: "तमिल सौर मास", share: "WhatsApp पर भेजें", shareText: "मैंने पंचांगिका पर अपना नक्षत्र जन्मदिन जाना:", noTown: "सूची में से शहर चुनें।",
      left: n => n === 0 ? "आज ही!" : n === 1 ? "कल" : `${n} दिन में`, range: "केवल 1930 से 2049 तक की तारीखें।" },
    kn: { starOf: (n, r) => `27ರಲ್ಲಿ ${n}ನೇ ನಕ್ಷತ್ರ · ${r} ರಾಶಿ`, starOfS: n => `27ರಲ್ಲಿ ${n}ನೇ ನಕ್ಷತ್ರ`, cal: "ನನ್ನ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ", datesFor: t => `${t} ಸೂರ್ಯೋದಯದ ಪ್ರಕಾರ ದಿನಾಂಕಗಳು`, icsT: s => `${s} ನಕ್ಷತ್ರ ಹುಟ್ಟುಹಬ್ಬ`, go: "ನನ್ನ ನಕ್ಷತ್ರ ಹುಟ್ಟುಹಬ್ಬ ತೋರಿಸಿ", star: "ನಿಮ್ಮ ಜನ್ಮ ನಕ್ಷತ್ರ", month: "ನೀವು ಹುಟ್ಟಿದ ಮಾಸ", next: "ನಿಮ್ಮ ಮುಂದಿನ ನಕ್ಷತ್ರ ಹುಟ್ಟುಹಬ್ಬಗಳು",
      row: "ಸತತ ಎರಡು ದಿನ ಸೂರ್ಯೋದಯದ ಸಮಯದಲ್ಲಿ ಈ ನಕ್ಷತ್ರ ಇದೆ. ಕುಟುಂಬಗಳಲ್ಲಿ ಪದ್ಧತಿ ಬೇರೆಯಾಗಿರುತ್ತದೆ; ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಯಾವ ದಿನ ಆಚರಿಸುತ್ತಾರೆ ಎಂದು ಹಿರಿಯರನ್ನು ಕೇಳಿ.",
      twice: "ಈ ಮಾಸದಲ್ಲಿ ನಕ್ಷತ್ರ ಎರಡು ಬಾರಿ ಬರುತ್ತದೆ. ಕುಟುಂಬಗಳಲ್ಲಿ ಪದ್ಧತಿ ಬೇರೆಯಾಗಿರುತ್ತದೆ; ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಯಾವುದನ್ನು ಆಚರಿಸುತ್ತಾರೆ ಎಂದು ಹಿರಿಯರನ್ನು ಕೇಳಿ.",
      none: "ಈ ಮಾಸದಲ್ಲಿ ಯಾವ ಸೂರ್ಯೋದಯದ ಸಮಯದಲ್ಲೂ ಈ ನಕ್ಷತ್ರ ಇಲ್ಲ. ಹಗಲಿನಲ್ಲಿ ಹೆಚ್ಚು ಹೊತ್ತು ಈ ನಕ್ಷತ್ರ ಇರುವ ದಿನವನ್ನು ತೋರಿಸಿದ್ದೇವೆ; ನಿಮ್ಮ ಮನೆಯ ಪದ್ಧತಿಯನ್ನು ಹಿರಿಯರಲ್ಲಿ ಕೇಳಿ.",
      change: (a, b, t) => `ಆ ದಿನ ${t} ಸಮಯಕ್ಕೆ ಚಂದ್ರ ${a} ನಕ್ಷತ್ರದಿಂದ ${b} ನಕ್ಷತ್ರಕ್ಕೆ ಹೋದ. ನಿಮ್ಮ ಹುಟ್ಟಿದ ಸಮಯಕ್ಕೆ ಹೊಂದುವುದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ:`,
      pickTime: "ದಯವಿಟ್ಟು ಹುಟ್ಟಿದ ದಿನಾಂಕ ನೀಡಿ.", adh: "ನೀವು ಅಧಿಕ ಮಾಸದಲ್ಲಿ ಹುಟ್ಟಿದ್ದೀರಿ; ನಕ್ಷತ್ರ ಹುಟ್ಟುಹಬ್ಬವನ್ನು ಅದೇ ಹೆಸರಿನ ನಿಜ ಮಾಸದಲ್ಲಿ ಆಚರಿಸುತ್ತಾರೆ.",
      lunar: "ಚಾಂದ್ರಮಾನ ಮಾಸ", purni: "ಪೂರ್ಣಿಮಾಂತ ಮಾಸ", solar: "ತಮಿಳು ಸೌರ ಮಾಸ", share: "WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ", shareText: "Panchangika ದಲ್ಲಿ ನನ್ನ ನಕ್ಷತ್ರ ಹುಟ್ಟುಹಬ್ಬ ತಿಳಿದುಕೊಂಡೆ:", noTown: "ಪಟ್ಟಿಯಿಂದ ಊರು ಆಯ್ಕೆ ಮಾಡಿ.",
      left: n => n === 0 ? "ಇಂದೇ!" : n === 1 ? "ನಾಳೆ" : `${n} ದಿನಗಳಲ್ಲಿ`, range: "1930 ರಿಂದ 2049 ರವರೆಗಿನ ದಿನಾಂಕಗಳು ಮಾತ್ರ." },
  }[lang];
  // the month count: "lunar" = amanta (new moon to new moon), "purni" = purnimanta (full moon to full moon), "solar" = Tamil solar month.
  // true / false (the old way of calling) still mean solar / lunar.
  const modeOf = m => m === true ? "solar" : m === false ? "lunar" : (m || "lunar");
  const TM = () => N.TAMIL_MONTH[lang] || (lang === "hi" ? TAMIL_HI : N.TAMIL_MONTH.en);
  const LM = () => N.LUNAR_MONTH[lang] || LUNAR_TA;

  // ---------------------------------------------------------------- data
  let SKY, N, CITIES;
  const unpack = d => { let m = 0; return d.map(x => (m += x)); };
  function bsearch(a, x) { let lo = 0, hi = a.length - 1, r = -1; while (lo <= hi) { const mid = (lo + hi) >> 1; if (a[mid] <= x) { r = mid; lo = mid + 1; } else hi = mid - 1; } return r; }
  const toMin = jd => (jd - SKY.jd0) * 1440;
  const nakAt = jd => { const i = bsearch(SKY.nakT, toMin(jd)); return ((SKY.nak.k0 + i) % 27 + 27) % 27; };   // i=-1: the one before
  const signAt = jd => { const i = bsearch(SKY.sunT, toMin(jd)); return ((SKY.sun.k0 + i) % 12 + 12) % 12; };
  const monthIdx = jd => bsearch(SKY.nmT, toMin(jd));
  // purnimanta month at a moment: in the bright half it is the amanta month; in the dark half (after the full moon)
  // it is the next month, except in an adhika month, which keeps its name for both halves
  function purniMonth(jd) {
    const i = monthIdx(jd), m = SKY.nm.m[i], a = !!SKY.nm.a[i];
    if (toMin(jd) < SKY.fmT[i] || a) return { mon: m, adh: a };
    return { mon: (m + 1) % 12, adh: false };
  }
  const jdOfMin = m => SKY.jd0 + m / 1440;

  // ---------------------------------------------------------------- sunrise (as city.js)
  function sun(jd) {
    const T_ = (jd - 2451545) / 36525;
    const L0 = 280.46646 + 36000.76983 * T_ + 0.0003032 * T_ * T_;
    const M = (357.52911 + 35999.05029 * T_ - 0.0001537 * T_ * T_) * D2R;
    const C = (1.914602 - 0.004817 * T_ - 0.000014 * T_ * T_) * Math.sin(M) + (0.019993 - 0.000101 * T_) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    const om = (125.04 - 1934.136 * T_) * D2R;
    const lam = (L0 + C - 0.00569 - 0.00478 * Math.sin(om)) * D2R;
    const eps = (23 + (26 + (21.448 - T_ * (46.815 + T_ * (0.00059 - T_ * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(om)) * D2R;
    const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / D2R;
    const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
    const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T_ * T_ - T_ * T_ * T_ / 38710000;
    return { ra, dec, gmst };
  }
  const norm180 = x => ((x % 360) + 540) % 360 - 180;
  function event(guess, lat, lon, rise) {
    let t = guess; const phi = lat * D2R, h0 = -0.8333 * D2R;
    for (let k = 0; k < 6; k++) {
      const s = sun(t);
      const cosH0 = (Math.sin(h0) - Math.sin(phi) * Math.sin(s.dec)) / (Math.cos(phi) * Math.cos(s.dec));
      const H0 = Math.acos(Math.max(-1, Math.min(1, cosH0))) / D2R;
      const H = norm180(s.gmst + lon - s.ra);
      t += norm180((rise ? -H0 : H0) - H) / 360.9856;
    }
    return t;
  }
  // a calendar day (y, m0, d) in India: JD of local midnight (IST), sunrise, sunset
  const jdMidIST = (y, m0, d) => Date.UTC(y, m0, d) / 864e5 + 2440587.5 - IST;
  function dayInfo(y, m0, d, c) {
    const mid = jdMidIST(y, m0, d);
    const sr = event(mid + 0.25 - c.lon / 360 + 82.5 / 360, c.lat, c.lon, true);
    const ss = event(sr + 0.47, c.lat, c.lon, false);
    return { y, m0, d, sr, ss };
  }
  const istHM = jd => { const ms = (jd + IST - 2440587.5) * 864e5, t = new Date(ms); return t.getUTCHours() * 60 + t.getUTCMinutes(); };
  const fmtHM = mins => { const h = Math.floor(mins / 60), m = mins % 60, h12 = ((h + 11) % 12) + 1; return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  const dateOf = jd => { const t = new Date((jd + IST - 2440587.5) * 864e5); return [t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()]; };
  const fmtDate = (y, m0, d) => {
    const w = N.VAARA[lang][new Date(Date.UTC(y, m0, d)).getUTCDay()], mo = N.GREG_MONTH[lang][m0];
    return lang === "en" ? `${w}, ${d} ${mo} ${y}` : `${d} ${mo} ${y}, ${w}`;
  };

  // ---------------------------------------------------------------- the star birthdays
  // days whose sunrise (lunar) / sunset (Tamil solar, sankranti-before-sunset rule) falls in [a, b)
  function daysIn(a, b, c, solar) {
    const out = []; let [y, m0, d] = dateOf(a - 1);
    for (let k = 0; k < 36; k++) {
      const D = dayInfo(y, m0, d + k, c), key = solar ? D.ss : D.sr;
      if (key >= a && key < b) { const [yy, mm, dd] = dateOf(jdMidIST(y, m0, d + k) + 0.5); out.push({ ...D, y: yy, m0: mm, d: dd }); }
      if (key >= b) break;
    }
    return out;
  }
  // how much of the daytime (sunrise..sunset) the star is running
  function dayShare(D, star) {
    let s = 0; const n = 48;
    for (let i = 0; i < n; i++) if (nakAt(D.sr + (D.ss - D.sr) * (i + 0.5) / n) === star) s++;
    return s / n;
  }
  function starDays(days, star) {
    const hit = days.filter(D => nakAt(D.sr) === star);
    if (hit.length) {
      const gaps = hit.slice(1).map((D, i) => Math.round(D.sr - hit[i].sr));
      return { days: hit, row: gaps.some(g => g === 1), twice: gaps.some(g => g > 1) };
    }
    let best = null, bs = 0;
    days.forEach(D => { const s = dayShare(D, star); if (s > bs) { bs = s; best = D; } });
    return { days: best ? [best] : [], none: true };
  }
  function nextBirthdays(star, solar, mon, c, nowJD, count) {
    const res = [], mode = modeOf(solar);
    if (mode === "purni") {
      // the regular (nija) purnimanta month = dark half of the amanta month before + bright half of the amanta month itself;
      // when an adhika month falls between the two halves, both halves still make one month
      let grp = null;
      const done = () => { if (grp) { const r = starDays(grp.days, star); if (r.days.length && r.days[r.days.length - 1].sr >= nowJD - 1) res.push(r); } grp = null; };
      const i0 = Math.max(0, monthIdx(nowJD) - 2);
      for (let i = i0; i < SKY.nmT.length - 1 && res.length < count; i++) {
        const m = SKY.nm.m[i], a = !!SKY.nm.a[i];
        const halves = [[SKY.nmT[i], SKY.fmT[i], m, a], [SKY.fmT[i], SKY.nmT[i + 1], a ? m : (m + 1) % 12, a]];
        for (const [x, y, mm, aa] of halves) {
          if (mm !== mon || aa) continue;
          if (grp && x - grp.end > 40 * 1440) done();
          if (!grp) grp = { days: [], end: y };
          grp.days.push(...daysIn(jdOfMin(x), jdOfMin(y), c, false)); grp.end = y;
        }
        if (grp && SKY.nmT[i + 1] - grp.end > 40 * 1440) done();
      }
      if (res.length < count) done();
      return res;
    }
    if (mode === "solar") {
      const i0 = Math.max(0, bsearch(SKY.sunT, toMin(nowJD)) - 1);
      for (let i = i0; i < SKY.sunT.length - 1 && res.length < count; i++) {
        if ((SKY.sun.k0 + i) % 12 !== mon) continue;
        const r = starDays(daysIn(jdOfMin(SKY.sunT[i]), jdOfMin(SKY.sunT[i + 1]), c, true), star);
        if (r.days.length && r.days[r.days.length - 1].sr >= nowJD - 1) res.push(r);
      }
    } else {
      const i0 = Math.max(0, monthIdx(nowJD) - 1);
      for (let i = i0; i < SKY.nmT.length - 1 && res.length < count; i++) {
        if (SKY.nm.m[i] !== mon || SKY.nm.a[i]) continue;   // the regular (nija) month only
        const r = starDays(daysIn(jdOfMin(SKY.nmT[i]), jdOfMin(SKY.nmT[i + 1]), c, false), star);
        if (r.days.length && r.days[r.days.length - 1].sr >= nowJD - 1) res.push(r);
      }
    }
    return res;
  }

  // ---------------------------------------------------------------- page
  const out = $("sb-out");
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  function town() {
    const v = $("sb-town").value.trim().toLowerCase();
    return CITIES.find(c => [c.en, c.te, c.ta, c.hi, c.kn, c.slug].some(n => n && n.toLowerCase() === v));
  }
  function birthJD() {
    const dv = $("sb-date").value; if (!dv) return null;
    const tv = $("sb-unknown").checked ? "12:00" : ($("sb-time").value || "12:00");
    const off = +$("sb-tz").value;                // hours east of UTC
    const [y, m, d] = dv.split("-").map(Number), [hh, mm] = tv.split(":").map(Number);
    return Date.UTC(y, m - 1, d, hh, mm) / 864e5 + 2440587.5 - off / 24;
  }
  const GLYPHS = ["<path d=\"M-7 -2 C-3 -7 5 -6 9 -2 L16 7 C17 10 14 12 11 10 L4 7 C3 11 -1 15 -5 13 C-9 11 -10 4 -7 -2Z\"/>\n<path d=\"M1 -5 C2 -13 -12 -15 -14 -6 C-15 1 -7 3 -5 -2 C-4 -6 -9 -7 -9 -4\"/>\n<circle cx=\"6\" cy=\"1\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M13 9 L15 12\"/>", "<path d=\"M-16 -12 C-14 -4 -9 -4 -7 -6\"/><path d=\"M16 -12 C14 -4 9 -4 7 -6\"/>\n<path d=\"M-7 -6 C-12 -4 -13 2 -10 6 C-8 10 -7 14 -4 16 L4 16 C7 14 8 10 10 6 C13 2 12 -4 7 -6 C4 -8 -4 -8 -7 -6Z\"/>\n<path d=\"M-12 -2 L-17 0\"/><path d=\"M12 -2 L17 0\"/>\n<circle cx=\"-5\" cy=\"1\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"5\" cy=\"1\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M-3 12 C-1 13 1 13 3 12\"/>", "<circle cx=\"-8\" cy=\"-12\" r=\"3.4\"/><path d=\"M-8 -8 L-8 6 M-8 6 L-12 17 M-8 6 L-4 17 M-8 -5 L-2 -1\"/>\n<path d=\"M-13 -9 L-14 6\"/><circle cx=\"-14\" cy=\"-10\" r=\"2.2\"/>\n<circle cx=\"8\" cy=\"-12\" r=\"3.4\"/><path d=\"M8 -8 L4 17 L13 17 L8 -8 M8 -5 L2 -1\"/>\n<path d=\"M14 -16 L12 8\"/><ellipse cx=\"11.6\" cy=\"11\" rx=\"3\" ry=\"4\"/>", "<ellipse cx=\"0\" cy=\"3\" rx=\"10\" ry=\"7\"/>\n<path d=\"M-8 -2 L-12 -9 M-12 -9 C-17 -10 -18 -16 -14 -17 M-12 -9 C-9 -13 -11 -17 -14 -17\"/>\n<path d=\"M8 -2 L12 -9 M12 -9 C17 -10 18 -16 14 -17 M12 -9 C9 -13 11 -17 14 -17\"/>\n<path d=\"M-9 6 L-16 9 M-9 9 L-14 14 M-6 10 L-9 16 M9 6 L16 9 M9 9 L14 14 M6 10 L9 16\"/>\n<circle cx=\"-3\" cy=\"-1\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"3\" cy=\"-1\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>", "<path d=\"M0 -17 L4 -13 L9 -15 L10 -10 L15 -9 L13 -4 L17 0 L13 4 L15 9 L10 10 L9 15 L4 13 L0 17 L-4 13 L-9 15 L-10 10 L-15 9 L-13 4 L-17 0 L-13 -4 L-15 -9 L-10 -10 L-9 -15 L-4 -13Z\"/>\n<path d=\"M-7 -4 C-7 -9 7 -9 7 -4 L7 3 C7 8 3 10 0 10 C-3 10 -7 8 -7 3Z\"/>\n<circle cx=\"-3\" cy=\"-2\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"3\" cy=\"-2\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M-2 3 L0 5 L2 3 M0 5 L0 7\"/>", "<path d=\"M-18 9 C-10 17 10 17 18 9 Z\"/>\n<circle cx=\"0\" cy=\"-12\" r=\"3.4\"/><path d=\"M0 -8 L-6 9 L6 9 Z\"/>\n<path d=\"M-2 -4 L-9 -6\"/><path d=\"M-11 -7 C-12 -10 -10 -13 -10 -13 C-10 -13 -8 -10 -9 -7Z\" fill=\"currentColor\"/>\n<path d=\"M2 -4 L10 -2 M10 -2 L12 -9 M12 -9 L10 -12 M12 -9 L15 -11 M12 -9 L13 -13\"/>", "<path d=\"M0 -15 L0 15 M-6 15 L6 15\"/><circle cx=\"0\" cy=\"-17\" r=\"2\"/>\n<path d=\"M-15 -10 L15 -10\"/>\n<path d=\"M-15 -10 L-19 3 M-15 -10 L-11 3 M-20 3 C-20 8 -10 8 -10 3Z\"/>\n<path d=\"M15 -10 L11 3 M15 -10 L19 3 M10 3 C10 8 20 8 20 3Z\"/>", "<ellipse cx=\"-4\" cy=\"5\" rx=\"7\" ry=\"4.5\"/>\n<path d=\"M3 4 C9 4 12 0 12 -6 C12 -12 7 -14 5 -11 L7 -8 L3 -9\"/>\n<path d=\"M-10 3 L-15 -2 M-15 -2 C-19 -2 -19 -7 -16 -8 M-15 -2 C-13 -5 -14 -8 -16 -8\"/>\n<path d=\"M-10 7 L-15 10 M-6 9 L-9 14 M-2 9 L-2 14 M2 8 L5 13\"/>", "<path d=\"M-6 -18 C10 -10 10 10 -6 18\"/><path d=\"M-6 -18 L-6 18\"/>\n<path d=\"M-16 0 L16 0 M16 0 L11 -4 M16 0 L11 4 M-16 0 L-19 -3 M-16 0 L-19 3\"/>", "<path d=\"M-16 -4 C-18 -12 -10 -16 -6 -10 C-4 -7 -7 -5 -9 -7\"/>\n<path d=\"M-6 -10 C0 -10 6 -6 10 -2 C12 0 14 2 18 0 C16 4 14 6 12 4 C14 8 18 10 16 14 C12 12 9 8 8 6 C4 10 -4 10 -8 6 C-10 4 -13 2 -16 -4Z\"/>\n<path d=\"M-13 1 L-8 3\"/><circle cx=\"-7\" cy=\"-4\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M-2 0 L2 2 M0 4 L4 5\"/>", "<path d=\"M-7 -8 L7 -8 M-5 -8 L-5 -5 C-15 -2 -15 14 -6 16 L6 16 C15 14 15 -2 5 -5 L5 -8\"/>\n<path d=\"M0 -9 C-1 -14 -5 -16 -8 -15 C-6 -12 -3 -10 0 -9 C1 -14 5 -16 8 -15 C6 -12 3 -10 0 -9 C0 -13 0 -16 0 -18\"/>\n<path d=\"M-11 3 L11 3 M-10 8 L10 8\"/>", "<path d=\"M-16 -6 C-10 -13 2 -13 8 -6 L13 -10 L13 -2 L8 -6 C2 1 -10 1 -16 -6Z\"/>\n<circle cx=\"-11\" cy=\"-7\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>\n<path d=\"M16 6 C10 13 -2 13 -8 6 L-13 10 L-13 2 L-8 6 C-2 -1 10 -1 16 6Z\"/>\n<circle cx=\"11\" cy=\"7\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>"];
  // "Your next star birthdays" panel, as designed on 9 Dec (also used for the example on the page)
  function panel(o) {
    const { star, mon, adh, c, list, choice, kicker } = o, mode = modeOf(o.solar), solar = mode === "solar";
    const now = Date.now() / 864e5 + 2440587.5, today = Math.floor((now + IST - 2440587.5));
    const mname = solar ? (lang === "te" ? N.TAMIL_MONTH.en : TM())[mon] : (adh ? (N.ADHIKA[lang] || (lang === "ta" ? "அதிக " : "")) : "") + LM()[mon];
    const sname = N.NAKSHATRA[lang][star], rasi = Math.floor((star + 0.5) * 40 / 3 / 30), rname = N.RASI[lang][rasi];
    const tname = lang === "en" ? c.en : (c[lang] || c.en);
    // wheel: 12 rasi pictures, 27 star dots, the birth star lit with the Moon beside it
    const P = (deg, r) => { const a = (deg - 90) * D2R; return [150 + r * Math.cos(a), 150 + r * Math.sin(a)]; }, f = v => v.toFixed(1);
    let w = `<circle cx="150" cy="150" r="146" fill="#6B1E2E"/><circle cx="150" cy="150" r="142" fill="none" stroke="#E8B84A" stroke-width="2"/><circle cx="150" cy="150" r="112" fill="none" stroke="#E8B84A" stroke-width="1.2"/>`;
    for (let i = 0; i < 12; i++) { const [x1, y1] = P(i * 30, 112), [x2, y2] = P(i * 30, 142); w += `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="#E8B84A" stroke-width="0.8" opacity="0.7"/>`; }
    for (let i = 0; i < 12; i++) { const [x, y] = P(i * 30 + 15, 127), on = i === rasi;
      w += `<g transform="translate(${f(x)} ${f(y)}) scale(0.5)" fill="none" stroke="${on ? "#FFD27A" : "#E8B84A"}" stroke-width="${on ? 2.8 : 2.2}" stroke-linecap="round" stroke-linejoin="round" color="#E8B84A" opacity="${on ? 1 : 0.8}">${GLYPHS[i]}</g>`; }
    const [a1x, a1y] = P(rasi * 30 + 0.6, 115), [a2x, a2y] = P(rasi * 30 + 29.4, 115);
    w += `<path d="M${f(a1x)} ${f(a1y)} A115 115 0 0 1 ${f(a2x)} ${f(a2y)}" fill="none" stroke="#F2A541" stroke-width="3" stroke-linecap="round"/>`;
    for (let k = 0; k < 27; k++) { const deg = (k + 0.5) * 40 / 3, [x, y] = P(deg, 100);
      if (k === star) { const [mx, my] = P(deg, 78); w += `<circle cx="${f(x)}" cy="${f(y)}" r="11" fill="#F2A541" opacity="0.25" class="tsPulse"/><circle class="tsTw" cx="${f(x)}" cy="${f(y)}" r="5" fill="#FFD27A"/><circle cx="${f(mx)}" cy="${f(my)}" r="9" fill="#FFFDF5" stroke="#E8B84A" stroke-width="1"/>`; }
      else w += `<circle cx="${f(x)}" cy="${f(y)}" r="2" fill="#FBF5EA" opacity="0.7"/>`; }
    const big = lang === "en";
    w += `<text x="150" y="146" text-anchor="middle" font-family="${big ? "Marcellus, serif" : "'Noto Sans Telugu','Noto Sans Tamil','Noto Sans Devanagari',sans-serif"}" font-size="${big ? 30 : 22}" font-weight="${big ? 400 : 700}" fill="#F2A541">${esc(sname)}</text>`
      + `<text x="150" y="170" text-anchor="middle" font-family="Inter, 'Noto Sans Telugu','Noto Sans Tamil','Noto Sans Devanagari', sans-serif" font-size="12" font-weight="600" fill="#EAD9C2" letter-spacing="${big ? 1.5 : 0}">${esc(T.starOfS(star + 1))}</text>`;
    let h = `<section class="sbr">${kicker ? `<p class="sbr-k">${esc(kicker)}</p>` : ""}${choice || ""}<div class="sbr-g">`
      + `<div class="sbr-w"><svg viewBox="0 0 300 300" role="img" aria-label="${esc(sname)}">${w}</svg></div><div class="sbr-r">`
      + `<div class="sbr-cards"><div><span>${esc(T.star)}</span><b>${esc(sname)}</b><span>${esc(T.starOf(star + 1, rname))}</span></div>`
      + `<div><span>${esc(T.month)}</span><b>${esc(mname)}</b><span>${esc((T[mode] || T.lunar).replace(/^./, ch => ch.toUpperCase()))}</span></div></div>`;
    if (adh && !solar) h += `<p class="sbr-adh">${esc(T.adh)}</p>`;   // an adhika month has no meaning in the Tamil solar count
    h += `<h2>${esc(T.next)}</h2><ol class="sbr-l">`;
    let first = "", n0 = 0, ics = "";
    list.forEach(r => {
      const note = r.none ? T.none : r.twice ? T.twice : r.row ? T.row : "";
      r.days.forEach(D => {
        const n = Math.round(Date.UTC(D.y, D.m0, D.d) / 864e5 - today);
        if (n < 0 || n0 >= 3) return;
        const txt = fmtDate(D.y, D.m0, D.d); if (!first) first = txt;
        const mo = N.GREG_MONTH[lang][D.m0], mon3 = lang === "en" ? mo.slice(0, 3).toUpperCase() : mo;
        h += `<li${n0 === 0 ? ' class="on"' : ""}><span class="t"><b>${D.d}</b><span>${esc(mon3)}</span></span><span class="x"><b>${esc(txt)}</b><span class="n">${esc(T.left(n))}</span>${note ? `<span class="nt">${esc(note)}</span>` : ""}</span></li>`;
        const ymd = `${D.y}${String(D.m0 + 1).padStart(2, "0")}${String(D.d).padStart(2, "0")}`;
        ics += `BEGIN:VEVENT\r\nUID:${ymd}-${star}@panchangika.in\r\nDTSTAMP:${ymd}T000000Z\r\nDTSTART;VALUE=DATE:${ymd}\r\nSUMMARY:${T.icsT(sname)}\r\nEND:VEVENT\r\n`;
        n0++;
      });
    });
    const msg = `${T.shareText} ${sname} – ${first} ${location.href.split("#")[0]}`;
    const cal = "data:text/calendar;charset=utf-8," + encodeURIComponent(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Panchangika//Star birthday//EN\r\n${ics}END:VCALENDAR\r\n`);
    h += `</ol><div class="sbr-act"><a class="wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" rel="noopener" data-goatcounter-click="star-share-${lang}">${esc(T.share)}</a>`
      + `<a class="ca" href="${cal}" download="star-birthday.ics">${esc(T.cal)}</a><span>${esc(T.datesFor(tname))}</span></div></div></div></section>`;
    return h;
  }
  function show(star, mon, solar, adh, choice) {
    const c = town(); if (!c) { out.innerHTML = `<p class="sb-warn">${esc(T.noTown)}</p>`; return; }
    const now = Date.now() / 864e5 + 2440587.5;
    out.innerHTML = panel({ star, mon, solar, adh, c, list: nextBirthdays(star, solar, mon, c, now, 3), choice });
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function example(star, mon, solar, adh, slug, kicker) {
    const c = CITIES.find(x => x.slug === slug); if (!c) return "";
    const now = Date.now() / 864e5 + 2440587.5;
    return panel({ star, mon, solar, adh, c, list: nextBirthdays(star, solar, mon, c, now, 3), kicker });
  }
  function run() {
    const mode = modeOf($("sb-cal").value), solar = mode;
    if (!$("sb-mode-known").checked && $("sb-tz").value === "") { $("sb-tz").focus(); return; }   // unknown place: time zone not chosen yet
    if ($("sb-mode-known").checked) {
      show(+$("sb-kstar").value, +$("sb-kmon").value, solar, false, "");
      return;
    }
    const jd = birthJD(); if (jd == null) { out.innerHTML = `<p class="sb-warn">${esc(T.pickTime)}</p>`; return; }
    if (jd < SKY.jd0 + 1 || jd > SKY.jd0 + SKY.nmT[SKY.nmT.length - 1] / 1440 - 400) { out.innerHTML = `<p class="sb-warn">${esc(T.range)}</p>`; return; }
    const i = monthIdx(jd), pm = mode === "purni" ? purniMonth(jd) : null;
    const mon = mode === "solar" ? signAt(jd) : pm ? pm.mon : SKY.nm.m[i], adh = mode === "solar" ? false : pm ? pm.adh : !!SKY.nm.a[i];
    let star = nakAt(jd), choice = "";
    if ($("sb-unknown").checked) {                 // time not known: does the star change that day?
      const off = +$("sb-tz").value, [y, m, d] = $("sb-date").value.split("-").map(Number);
      const d0 = Date.UTC(y, m - 1, d) / 864e5 + 2440587.5 - off / 24, a = nakAt(d0), b = nakAt(d0 + 0.999);
      if (a !== b) {
        const k = bsearch(SKY.nakT, toMin(d0 + 0.999)), tm = istHM(jdOfMin(SKY.nakT[k]) + (off / 24 - IST));
        const pick = +(app.dataset.pick ?? -1); star = pick >= 0 ? pick : a;
        choice = `<p class="sb-note">${esc(T.change(N.NAKSHATRA[lang][a], N.NAKSHATRA[lang][b], fmtHM(tm)))} `
          + [a, b].map(s => `<button type="button" class="sb-pick${s === star ? " on" : ""}" data-s="${s}">${esc(N.NAKSHATRA[lang][s])}</button>`).join(" ") + `</p>`;
      }
    }
    show(star, mon, solar, adh, choice);
    out.querySelectorAll(".sb-pick").forEach(b => b.onclick = () => { app.dataset.pick = b.dataset.s; run(); });
  }

  // ---------------------------------------------------------------- load
  Promise.all([fetch("/data/star/sky.json").then(r => r.json()), fetch("/data/names.json").then(r => r.json()), fetch("/data/star/cities.json").then(r => r.json())])
    .then(([s, n, c]) => {
      SKY = s; SKY.nakT = unpack(s.nak.d); SKY.sunT = unpack(s.sun.d); SKY.nmT = unpack(s.nm.d); SKY.fmT = s.fm ? unpack(s.fm.d) : null; N = n; Object.entries({"NAKSHATRA":["ಅಶ್ವಿನಿ","ಭರಣಿ","ಕೃತ್ತಿಕಾ","ರೋಹಿಣಿ","ಮೃಗಶಿರ","ಆರಿದ್ರಾ","ಪುನರ್ವಸು","ಪುಷ್ಯ","ಆಶ್ಲೇಷ","ಮಖಾ","ಪೂರ್ವ ಫಲ್ಗುಣಿ","ಉತ್ತರ ಫಲ್ಗುಣಿ","ಹಸ್ತ","ಚಿತ್ರಾ","ಸ್ವಾತಿ","ವಿಶಾಖಾ","ಅನುರಾಧಾ","ಜ್ಯೇಷ್ಠಾ","ಮೂಲಾ","ಪೂರ್ವಾಷಾಢ","ಉತ್ತರಾಷಾಢ","ಶ್ರವಣ","ಧನಿಷ್ಠಾ","ಶತಭಿಷಾ","ಪೂರ್ವಭಾದ್ರ","ಉತ್ತರಾಭಾದ್ರ","ರೇವತಿ"],"RASI":["ಮೇಷ","ವೃಷಭ","ಮಿಥುನ","ಕರ್ಕಾಟಕ","ಸಿಂಹ","ಕನ್ಯಾ","ತುಲಾ","ವೃಶ್ಚಿಕ","ಧನು","ಮಕರ","ಕುಂಭ","ಮೀನ"],"VAARA":["ಭಾನುವಾರ","ಸೋಮವಾರ","ಮಂಗಳವಾರ","ಬುಧವಾರ","ಗುರುವಾರ","ಶುಕ್ರವಾರ","ಶನಿವಾರ"],"GREG_MONTH":["ಜನವರಿ","ಫೆಬ್ರವರಿ","ಮಾರ್ಚ್","ಏಪ್ರಿಲ್","ಮೇ","ಜೂನ್","ಜುಲೈ","ಆಗಸ್ಟ್","ಸೆಪ್ಟೆಂಬರ್","ಅಕ್ಟೋಬರ್","ನವೆಂಬರ್","ಡಿಸೆಂಬರ್"],"LUNAR_MONTH":["ಚೈತ್ರ","ವೈಶಾಖ","ಜ್ಯೇಷ್ಠ","ಆಷಾಢ","ಶ್ರಾವಣ","ಭಾದ್ರಪದ","ಆಶ್ವಯುಜ","ಕಾರ್ತಿಕ","ಮಾರ್ಗಶಿರ","ಪುಷ್ಯ","ಮಾಘ","ಫಾಲ್ಗುಣ"],"ADHIKA":"ಅಧಿಕ ","TAMIL_MONTH":["Chithirai","Vaikasi","Aani","Aadi","Aavani","Purattasi","Aippasi","Karthigai","Margazhi","Thai","Maasi","Panguni"]}).forEach(([k, v]) => { N[k] = Object.assign({}, N[k], { kn: v }); });
      CITIES = c.map(([slug, en, te, ta, lat, lon, hi]) => ({ slug, en, te, ta, lat, lon, hi }));
      if (!SKY.fmT) document.querySelectorAll('input[name=sbx-cal][value=purni]').forEach(r => { r.closest("label").hidden = true; });   // older sky.json: no full moons
      // 12 US cities (same as the USA pages), so US families get dates for their own sunrise
      [["new-york", "New York", "న్యూయార్క్", "நியூயார்க்", 40.7128, -74.006, "न्यूयॉर्क"], ["new-jersey", "New Jersey (Edison)", "న్యూజెర్సీ (ఎడిసన్)", "நியூ ஜெர்சி (எடிசன்)", 40.5187, -74.4121, "न्यू जर्सी (एडिसन)"],
       ["washington-dc", "Washington DC", "వాషింగ్టన్ డీసీ", "வாஷிங்டன் டிசி", 38.9072, -77.0369, "वॉशिंगटन डीसी"], ["atlanta", "Atlanta", "అట్లాంటా", "அட்லாண்டா", 33.749, -84.388, "अटलांटा"],
       ["charlotte", "Charlotte", "షార్లెట్", "சார்லட்", 35.2271, -80.8431, "शार्लट"], ["chicago", "Chicago", "చికాగో", "சிகாகோ", 41.8781, -87.6298, "शिकागो"],
       ["dallas", "Dallas", "డల్లాస్", "டல்லாஸ்", 32.7767, -96.797, "डैलस"], ["houston", "Houston", "హ్యూస్టన్", "ஹூஸ்டன்", 29.7604, -95.3698, "ह्यूस्टन"],
       ["phoenix", "Phoenix", "ఫీనిక్స్", "ஃபீனிக்ஸ்", 33.4484, -112.074, "फ़ीनिक्स"], ["bay-area", "San Francisco Bay Area (San Jose)", "బే ఏరియా (శాన్ హోసే)", "பே ஏரியா (சான் ஹோசே)", 37.3382, -121.8863, "बे एरिया (सैन होज़े)"],
       ["los-angeles", "Los Angeles", "లాస్ ఏంజిలెస్", "லாஸ் ஏஞ்சலஸ்", 34.0522, -118.2437, "लॉस एंजेलिस"], ["seattle", "Seattle", "సియాటిల్", "சியாட்டில்", 47.6062, -122.3321, "सिएटल"]]
        .forEach(([slug, en, te, ta, lat, lon, hi]) => CITIES.push({ slug, en, te, ta, lat, lon, hi, us: true }));
      { const KT = {"vijayawada":"ವಿಜಯವಾಡ","visakhapatnam":"ವಿಶಾಖಪಟ್ಟಣ","guntur":"ಗುಂಟೂರು","nellore":"ನೆಲ್ಲೂರು","kurnool":"ಕರ್ನೂಲು","kakinada":"ಕಾಕಿನಾಡ","rajamahendravaram":"ರಾಜಮಹೇಂದ್ರವರಂ","kadapa":"ಕಡಪ","tirupati":"ತಿರುಪತಿ","anantapur":"ಅನಂತಪುರ","vizianagaram":"ವಿಜಯನಗರಂ","eluru":"ಏಲೂರು","nandyal":"ನಂದ್ಯಾಲ","ongole":"ಒಂಗೋಲು","machilipatnam":"ಮಚಲಿಪಟ್ಟಣ","adoni":"ಆದವಾನಿ","madanapalle":"ಮದನಪಲ್ಲಿ","proddatur":"ಪ್ರೊದ್ದುಟೂರು","tenali":"ತೆನಾಲಿ","chittoor":"ಚಿತ್ತೂರು","hindupur":"ಹಿಂದೂಪುರ","bhimavaram":"ಭೀಮವರಂ","srikakulam":"ಶ್ರೀಕಾಕುಳಂ","guntakal":"ಗುಂತಕಲ್","dharmavaram":"ಧರ್ಮವರಂ","gudivada":"ಗುಡಿವಾಡ","narasaraopet":"ನರಸರಾವುಪೇಟೆ","tadepalligudem":"ತಾಡೇಪಲ್ಲಿಗೂಡೆಂ","tadpatri":"ತಾಡಿಪತ್ರಿ","mangalagiri":"ಮಂಗಳಗಿರಿ","amaravati":"ಅಮರಾವತಿ","chilakalurupet":"ಚಿಲಕಲೂರಿಪೇಟೆ","emmiganur":"ಎಮ್ಮಿಗನೂರು","chirala":"ಚೀರಾಲ","rayachoti":"ರಾಯಚೋಟಿ","kavali":"ಕಾವಲಿ","kadiri":"ಕದಿರಿ","anakapalle":"ಅನಕಾಪಲ್ಲಿ","palakollu":"ಪಾಲಕೊಲ್ಲು","srikalahasti":"ಶ್ರೀಕಾಳಹಸ್ತಿ","tanuku":"ತಣುಕು","gudur":"ಗೂಡೂರು","markapur":"ಮಾರ್ಕಾಪುರಂ","bapatla":"ಬಾಪಟ್ಲ","badvel":"ಬದ್ವೇಲು","attili":"ಅತ್ತಿಲಿ","palasa":"ಪಲಾಸ","pulivendla":"ಪುಲಿವೆಂದುಲ","piduguralla":"ಪಿಡುಗುರಾಳ್ಳ","vinukonda":"ವಿನುಕೊಂಡ","nagari":"ನಗರಿ","rayadurg":"ರಾಯದುರ್ಗ","ponnur":"ಪೊನ್ನೂರು","narasapur":"ನರಸಾಪುರಂ","dhone":"ಡೋನ್","nuzvid":"ನೂಜಿವೀಡು","macherla":"ಮಾಚರ್ಲ","kandukur":"ಕಂದುಕೂರು","samalkot":"ಸಾಮರ್ಲಕೋಟ","bobbili":"ಬೊಬ್ಬಿಲಿ","sattenapalle":"ಸತ್ತೆನಪಲ್ಲಿ","mandapeta":"ಮಂಡಪೇಟೆ","yanam":"ಯಾನಾಂ","bhimunipatnam":"ಭೀಮುನಿಪಟ್ಟಣಂ","pithapuram":"ಪಿಠಾಪುರಂ","punganuru":"ಪುಂಗನೂರು","puttur":"ಪುತ್ತೂರು","rajampet":"ರಾಜಂಪೇಟೆ","palmaner":"ಪಲಮನೇರು","parvatipuram":"ಪಾರ್ವತೀಪುರಂ","jaggaiahpet":"ಜಗ್ಗಯ್ಯಪೇಟೆ","tuni":"ತುನಿ","amalapuram":"ಅಮಲಾಪುರಂ","venkatagiri":"ವೆಂಕಟಗಿರಿ","repalle":"ರೇಪಲ್ಲೆ","salur":"ಸಾಲೂರು","gooty":"ಗುತ್ತಿ","jammalamadugu":"ಜಮ್ಮಲಮಡುಗು","naidupeta":"ನಾಯುಡುಪೇಟೆ","nandikotkur":"ನಂದಿಕೊಟ್ಕೂರು","nidadavole":"ನಿಡದವೋಲು","polavaram":"ಪೋಲವರಂ","ramachandrapuram":"ರಾಮಚಂದ್ರಪುರಂ","rajam":"ರಾಜಾಂ","pileru":"ಪೀಲೇರು","akividu":"ಆಕಿವೀಡು","amudalavalasa":"ಆಮುದಾಲವಲಸ","betamcherla":"ಬೇತಂಚೆರ್ಲ","kondapalle":"ಕೊಂಡಪಲ್ಲಿ","nandigama":"ನಂದಿಗಾಮ","sullurpeta":"ಸುಳ್ಳೂರುಪೇಟೆ","kanigiri":"ಕನಿಗಿರಿ","vuyyuru":"ಉಯ್ಯೂರು","ichchapuram":"ಇಚ್ಛಾಪುರಂ","uravakonda":"ಉರವಕೊಂಡ","giddalur":"ಗಿದ್ದಲೂರು","atmakur":"ಆತ್ಮಕೂರು","narsipatnam":"ನರ್ಸೀಪಟ್ಟಣಂ","darsi":"ದರ್ಶಿ","erraguntla":"ಎರ್ರಗುಂಟ್ಲ","podili":"ಪೊದಿಲಿ","guwahati":"ಗುವಾಹಟಿ","chandigarh":"ಚಂಡೀಗಢ","delhi":"ದೆಹಲಿ","ahmedabad":"ಅಹಮದಾಬಾದ್","surat":"ಸೂರತ್","vadodara":"ವಡೋದರಾ","rajkot":"ರಾಜ್‌ಕೋಟ್","bhavnagar":"ಭಾವ್‌ನಗರ","jamnagar":"ಜಾಮ್‌ನಗರ","bilimora":"ಬಿಲಿಮೋರಾ","junagadh":"ಜುನಾಗಢ","gandhinagar":"ಗಾಂಧಿನಗರ","faridabad":"ಫರೀದಾಬಾದ್","gurugram":"ಗುರುಗ್ರಾಮ","rohtak":"ರೋಹ್‌ತಕ್","hisar":"ಹಿಸಾರ್","karnal":"ಕರ್ನಾಲ್","panipat":"ಪಾನಿಪತ್","sonipat":"ಸೋನಿಪತ್","srinagar":"ಶ್ರೀನಗರ","jammu":"ಜಮ್ಮೂ","kochi":"ಕೊಚ್ಚಿ","thiruvananthapuram":"ತಿರುವನಂತಪುರ","kozhikode":"ಕೋಯಿಕ್ಕೋಡ್ (ಕಲ್ಲಿಕೋಟೆ)","kollam":"ಕೊಲ್ಲಂ","thrissur":"ತ್ರಿಶೂರ್","alappuzha":"ಆಲಪ್ಪುಳ","palakkad":"ಪಾಲಕ್ಕಾಡ್","kanhangad":"ಕಾನ್ಹಂಗಾಡ್","ponnani":"ಪೊನ್ನಾನಿ","malappuram":"ಮಲಪ್ಪುರಂ","thalassery":"ತಲಶ್ಶೇರಿ","neyyattinkara":"ನೆಯ್ಯಾಟ್ಟಿಂಕರ","mumbai":"ಮುಂಬೈ","pune":"ಪುಣೆ","navi-mumbai":"ನವಿ ಮುಂಬೈ","nagpur":"ನಾಗಪುರ","thane":"ಠಾಣೆ","pimpri-chinchwad":"ಪಿಂಪ್ರಿ-ಚಿಂಚ್‌ವಾಡ್","nashik":"ನಾಸಿಕ್","kalyan":"ಕಲ್ಯಾಣ್","virar":"ವಿರಾರ್","aurangabad":"ಛತ್ರಪತಿ ಸಂಭಾಜಿನಗರ (ಔರಂಗಾಬಾದ್)","solapur":"ಸೊಲ್ಲಾಪುರ","bhayandar":"ಭಾಯಂದರ್","amravati":"ಅಮರಾವತಿ (ಮಹಾರಾಷ್ಟ್ರ)","sangli":"ಸಾಂಗ್ಲಿ","nanded":"ನಾಂದೇಡ್","kolhapur":"ಕೊಲ್ಹಾಪುರ","malegaon":"ಮಾಲೇಗಾವ್","jalgaon":"ಜಲ್‌ಗಾವ್","akola":"ಅಕೋಲಾ","latur":"ಲಾತೂರ್","dhule":"ಧೂಲೇ","ahilyanagar":"ಅಹಿಲ್ಯಾನಗರ","chandrapur":"ಚಂದ್ರಪುರ","parbhani":"ಪರ್ಭಣಿ","ichalkaranji":"ಇಚಲ್‌ಕರಂಜಿ","jalna":"ಜಾಲ್ನಾ","imphal":"ಇಂಫಾಲ್","bengaluru":"ಬೆಂಗಳೂರು","hubballi":"ಹುಬ್ಬಳ್ಳಿ","mysuru":"ಮೈಸೂರು","kalaburagi":"ಕಲಬುರಗಿ","mangaluru":"ಮಂಗಳೂರು","belagavi":"ಬೆಳಗಾವಿ","davangere":"ದಾವಣಗೆರೆ","ballari":"ಬಳ್ಳಾರಿ","vijayapura":"ವಿಜಯಪುರ","shivamogga":"ಶಿವಮೊಗ್ಗ","tumakuru":"ತುಮಕೂರು","raichur":"ರಾಯಚೂರು","bidar":"ಬೀದರ್","hosapete":"ಹೊಸಪೇಟೆ","gadag":"ಗದಗ","udupi":"ಉಡುಪಿ","bhadravati":"ಭದ್ರಾವತಿ","kolar-gold-fields":"ಕೆಜಿಎಫ್","hassan":"ಹಾಸನ","chitradurga":"ಚಿತ್ರದುರ್ಗ","kolar":"ಕೋಲಾರ","mandya":"ಮಂಡ್ಯ","chikkamagaluru":"ಚಿಕ್ಕಮಗಳೂರು","gangavathi":"ಗಂಗಾವತಿ","bagalkot":"ಬಾಗಲಕೋಟೆ","ranebennur":"ರಾಣೆಬೆನ್ನೂರು","ramanagara":"ರಾಮನಗರ","doddaballapura":"ದೊಡ್ಡಬಳ್ಳಾಪುರ","harihar":"ಹರಿಹರ","nabarangpur":"ನಬರಂಗ್‌ಪುರ","bhubaneswar":"ಭುವನೇಶ್ವರ","cuttack":"ಕಟಕ್","brahmapur":"ಬ್ರಹ್ಮಪುರ (ಬೆರ್ಹಾಂಪುರ)","rourkela":"ರೂರ್ಕೆಲಾ","puducherry":"ಪುದುಚೇರಿ","karaikal":"ಕಾರೈಕ್ಕಾಲ್","ludhiana":"ಲೂಧಿಯಾನಾ","amritsar":"ಅಮೃತ್‌ಸರ್","jalandhar":"ಜಲಂಧರ್","patiala":"ಪಾಟಿಯಾಲಾ","bathinda":"ಭಟಿಂಡಾ","jaipur":"ಜೈಪುರ","jodhpur":"ಜೋಧ್‌ಪುರ","kota":"ಕೋಟಾ","bikaner":"ಬಿಕಾನೇರ್","ajmer":"ಅಜ್ಮೀರ್","udaipur":"ಉದಯ್‌ಪುರ","bhilwara":"ಭೀಲ್ವಾರಾ","alwar":"ಅಲ್ವಾರ್","bharatpur":"ಭರತ್‌ಪುರ","chennai":"ಚೆನ್ನೈ","coimbatore":"ಕೊಯಮತ್ತೂರು","kallakurichi":"ಕಳ್ಳಕುರಿಚ್ಚಿ","madurai":"ಮಧುರೈ","tirunelveli":"ತಿರುನೆಲ್ವೇಲಿ","theni":"ತೇನಿ","tiruchirappalli":"ತಿರುಚಿರಾಪಳ್ಳಿ","tiruppur":"ತಿರುಪ್ಪೂರ್","salem":"ಸೇಲಂ","erode":"ಈರೋಡ್","vellore":"ವೆಲ್ಲೂರು","thoothukudi":"ತೂತುಕುಡಿ","dindigul":"ದಿಂಡಿಗಲ್","thanjavur":"ತಂಜಾವೂರು","ranipet":"ರಾಣಿಪೇಟೆ","sivakasi":"ಶಿವಕಾಶಿ","karur":"ಕರೂರ್","ooty":"ಊಟಿ","hosur":"ಹೊಸೂರು","nagercoil":"ನಾಗರ್‌ಕೋಯಿಲ್","kanchipuram":"ಕಾಂಚಿಪುರಂ","karaikudi":"ಕಾರೈಕುಡಿ","neyveli":"ನೆಯ್‌ವೇಲಿ","cuddalore":"ಕಡಲೂರು","kumbakonam":"ಕುಂಭಕೋಣಂ","tiruvannamalai":"ತಿರುವಣ್ಣಾಮಲೈ","rajapalayam":"ರಾಜಪಾಳಯಂ","pudukkottai":"ಪುದುಕ್ಕೋಟ್ಟೈ","ambur":"ಆಂಬೂರ್","nagapattinam":"ನಾಗಪಟ್ಟಿನಂ","villupuram":"ವಿಲ್ಲುಪುರಂ","paramagudi":"ಪರಮಕ್ಕುಡಿ","tiruchengode":"ತಿರುಚೆಂಗೋಡು","vaniyambadi":"ವಾಣಿಯಂಬಾಡಿ","kovilpatti":"ಕೋವಿಲ್‌ಪಟ್ಟಿ","gudiyatham":"ಗುಡಿಯಾತ್ತಂ","kadayanallur":"ಕಡಯನಲ್ಲೂರ್","valparai":"ವಾಲ್ಪಾರೈ","pollachi":"ಪೊಲ್ಲಾಚ್ಚಿ","aruppukkottai":"ಅರುಪ್ಪುಕ್ಕೋಟ್ಟೈ","mayiladuthurai":"ಮಯಿಲಾಡುತುರೈ","maraimalainagar":"ಮರೈಮಲೈನಗರ್","arakkonam":"ಅರಕ್ಕೋಣಂ","bodinayakanur":"ಬೋಡಿನಾಯಕನೂರ್","srivilliputhur":"ಶ್ರೀವಿಲ್ಲಿಪುತ್ತೂರು","virudhachalam":"ವೃದ್ಧಾಚಲಂ","virudunagar":"ವಿರುದುನಗರ್","pattukkottai":"ಪಟ್ಟುಕ್ಕೋಟ್ಟೈ","tindivanam":"ತಿಂಡಿವನಂ","dharapuram":"ಧಾರಾಪುರಂ","krishnagiri":"ಕೃಷ್ಣಗಿರಿ","tenkasi":"ತೆನ್‌ಕಾಶಿ","palani":"ಪಳನಿ","mettupalayam":"ಮೇಟ್ಟುಪಾಳಯಂ","dharmapuri":"ಧರ್ಮಪುರಿ","cumbum":"ಕಂಬಂ","mannargudi":"ಮನ್ನಾರ್‌ಗುಡಿ","puliyankudi":"ಪುಳಿಯಂಕುಡಿ","chengalpattu":"ಚೆಂಗಲ್ಪಟ್ಟು","ramanathapuram":"ರಾಮನಾಥಪುರಂ","tirupattur":"ತಿರುಪ್ಪತ್ತೂರ್","arni":"ಆರಣಿ","chidambaram":"ಚಿದಂಬರಂ","attur":"ಆತ್ತೂರ್","udumalaipettai":"ಉಡುಮಲೈಪೇಟ್ಟೈ","panruti":"ಪಣ್ರುಟ್ಟಿ","gobichettipalayam":"ಗೋಬಿಚೆಟ್ಟಿಪಾಳಯಂ","thiruvarur":"ತಿರುವಾರೂರ್","sankarankovil":"ಶಂಕರನ್‌ಕೋವಿಲ್","mettur":"ಮೇಟ್ಟೂರ್","tiruvallur":"ತಿರುವಳ್ಳೂರ್","namakkal":"ನಾಮಕ್ಕಲ್","edappadi":"ಎಡಪ್ಪಾಡಿ","devakottai":"ದೇವಕೋಟ್ಟೈ","pernambut":"ಪೇರ್ನಾಂಬಟ್","tirumangalam":"ತಿರುಮಂಗಳಂ","rasipuram":"ರಾಸಿಪುರಂ","perambalur":"ಪೆರಂಬಲೂರ್","gudalur":"ಗೂಡಲೂರ್","vikramasingapuram":"ವಿಕ್ರಮಸಿಂಗಪುರಂ","nellikkuppam":"ನೆಲ್ಲಿಕುಪ್ಪಂ","coonoor":"ಕೂನೂರ್","rameswaram":"ರಾಮೇಶ್ವರಂ","thiruthani":"ತಿರುತ್ತಣಿ","periyakulam":"ಪೆರಿಯಕುಳಂ","sivaganga":"ಶಿವಗಂಗ","chinnamanur":"ಚಿನ್ನಮನೂರ್","palladam":"ಪಲ್ಲಡಂ","jolarpettai":"ಜೋಲಾರ್‌ಪೇಟ್ಟೈ","aranthangi":"ಅರಂತಾಂಗಿ","kayalpatnam":"ಕಾಯಲ್‌ಪಟ್ಟಿನಂ","manapparai":"ಮನಪ್ಪಾರೈ","melur":"ಮೇಲೂರ್","kurinjipadi":"ಕುರಿಂಜಿಪ್ಪಾಡಿ","kollemcode":"ಕೊಲ್ಲಂಕೋಡು","kilakarai":"ಕೀಳಕ್ಕರೈ","sathyamangalam":"ಸತ್ಯಮಂಗಳಂ","cheyyar":"ಚೆಯ್ಯಾರ್","kodaikanal":"ಕೊಡೈಕೆನಾಲ್","surandai":"ಸುರಂಡೈ","usilampatti":"ಉಸಿಲಂಪಟ್ಟಿ","sirkazhi":"ಸೀರ್ಕಾಳಿ","vedaranyam":"ವೇದಾರಣ್ಯಂ","jayankondam":"ಜಯಂಕೊಂಡಂ","thuraiyur":"ತುರೈಯೂರ್","manamadurai":"ಮಾನಾಮದುರೈ","tiruchendur":"ತಿರುಚೆಂದೂರ್","kangayam":"ಕಾಂಗೇಯಂ","sattur":"ಸಾತ್ತೂರ್","vandavasi":"ವಂದವಾಸಿ","adirampattinam":"ಅದಿರಾಂಪಟ್ಟಿನಂ","ponneri":"ಪೊನ್ನೇರಿ","pamban":"ಪಾಂಬನ್","kalakkad":"ಕಲಕ್ಕಾಡ್","sholinghur":"ಷೋಳಿಂಗೂರ್","madurantakam":"ಮದುರಾಂತಕಂ","tirukkoyilur":"ತಿರುಕ್ಕೋಯಿಲೂರ್","musiri":"ಮುಸಿರಿ","oddanchathiram":"ಒಟ್ಟನ್‌ಚತ್ರಂ","agartala":"ಅಗರ್ತಲಾ","kolkata":"ಕೋಲ್ಕತ್ತಾ","durgapur":"ದುರ್ಗಾಪುರ","siliguri":"ಸಿಲಿಗುರಿ","asansol":"ಅಸನ್‌ಸೋಲ್","bardhaman":"ಬರ್ಧಮಾನ್","aizawl":"ಐಜಾಲ್","patna":"ಪಾಟ್ನಾ","gaya":"ಗಯಾ","bhagalpur":"ಭಾಗಲ್‌ಪುರ","muzaffarpur":"ಮುಜಫರ್‌ಪುರ","bihar-sharif":"ಬಿಹಾರ್ ಷರೀಫ್","darbhanga":"ದರ್ಭಂಗಾ","purnia":"ಪೂರ್ಣಿಯಾ","arrah":"ಆರಾ","begusarai":"ಬೆಗುಸರಾಯ್","indore":"ಇಂಡೋರ್","bhopal":"ಭೋಪಾಲ್","jabalpur":"ಜಬಲ್‌ಪುರ","gwalior":"ಗ್ವಾಲಿಯರ್","ujjain":"ಉಜ್ಜಯಿನಿ","dewas":"ದೇವಾಸ್","satna":"ಸತ್ನಾ","sagar":"ಸಾಗರ್","ratlam":"ರತ್ಲಾಂ","kanpur":"ಕಾನ್ಪುರ","lucknow":"ಲಕ್ನೋ","agra":"ಆಗ್ರಾ","meerut":"ಮೀರಟ್","ghaziabad":"ಘಜಿಯಾಬಾದ್","varanasi":"ವಾರಣಾಸಿ","prayagraj":"ಪ್ರಯಾಗ್‌ರಾಜ್","aligarh":"ಅಲೀಗಢ","bareilly":"ಬರೇಲಿ","moradabad":"ಮೊರಾದಾಬಾದ್","gorakhpur":"ಗೋರಖ್‌ಪುರ","saharanpur":"ಸಹಾರನ್‌ಪುರ","jhansi":"ಝಾನ್ಸಿ","muzaffarnagar":"ಮುಜಫರ್‌ನಗರ","mathura":"ಮಥುರಾ","shahjahanpur":"ಷಾಜಹಾನ್‌ಪುರ","firozabad":"ಫಿರೋಜಾಬಾದ್","rampur":"ರಾಂಪುರ","noida":"ನೋಯಿಡಾ","etawah":"ಇಟಾವಾ","raipur":"ರಾಯ್‌ಪುರ","bhilai":"ಭಿಲಾಯ್","korba":"ಕೋರ್ಬಾ","bilaspur":"ಬಿಲಾಸ್‌ಪುರ","durg":"ದುರ್ಗ್","jamshedpur":"ಜಂಷೆಡ್‌ಪುರ","dhanbad":"ಧನ್‌ಬಾದ್","ranchi":"ರಾಂಚಿ","bokaro":"ಬೊಕಾರೋ","dehradun":"ಡೆಹ್ರಾಡೂನ್","hyderabad":"ಹೈದರಾಬಾದ್","warangal":"ವರಂಗಲ್","ramagundam":"ರಾಮಗುಂಡಂ","nizamabad":"ನಿಜಾಮಾಬಾದ್","mulugu":"ಮುಲುಗು","karimnagar":"ಕರೀಂನಗರ್","secunderabad":"ಸಿಕಂದರಾಬಾದ್","khammam":"ಖಮ್ಮಂ","mahabubnagar":"ಮಹಬೂಬ್‌ನಗರ್","nalgonda":"ನಲ್ಗೊಂಡ","adilabad":"ಆದಿಲಾಬಾದ್","suryapet":"ಸೂರ್ಯಾಪೇಟೆ","miryalaguda":"ಮಿರ್ಯಾಲಗೂಡ","jagtial":"ಜಗಿತ್ಯಾಲ","mancherial":"ಮಂಚಿರ್ಯಾಲ","nirmal":"ನಿರ್ಮಲ್","sirsilla":"ಸಿರಿಸಿಲ್ಲ","kamareddy":"ಕಾಮಾರೆಡ್ಡಿ","palwancha":"ಪಾಲ್ವಂಚ","bodhan":"ಬೋಧನ್","sangareddy":"ಸಂಗಾರೆಡ್ಡಿ","zaheerabad":"ಜಹೀರಾಬಾದ್","siddipet":"ಸಿದ್ದಿಪೇಟೆ","bellampalli":"ಬೆಲ್ಲಂಪಲ್ಲಿ","koratla":"ಕೋರುಟ್ಲ","mandamarri":"ಮಂದಮರ್ರಿ","tandur":"ತಾಂಡೂರು","kodad":"ಕೋದಾಡ","gadwal":"ಗದ್ವಾಲ","wanaparthy":"ವನಪರ್ತಿ","kagaznagar":"ಕಾಗಜ್‌ನಗರ್","bhongir":"ಭುವನಗಿರಿ","vikarabad":"ವಿಕಾರಾಬಾದ್","jangaon":"ಜನಗಾಮ","metpalle":"ಮೆಟ್‌ಪಲ್ಲಿ","bhadrachalam":"ಭದ್ರಾಚಲಂ","bhainsa":"ಭೈಂಸಾ","sadasivpet":"ಸದಾಶಿವಪೇಟೆ","medak":"ಮೆದಕ್","yellandu":"ಇಲ್ಲಂದು","mahabubabad":"ಮಹಬೂಬಾಬಾದ್","bhupalpally":"ಭೂಪಾಲಪಲ್ಲಿ","narayanpet":"ನಾರಾಯಣಪೇಟೆ","peddapalli":"ಪೆದ್ದಪಲ್ಲಿ","sathupalli":"ಸತ್ತುಪಲ್ಲಿ","medchal":"ಮೇಡ್ಚಲ್","vemulawada":"ವೇಮುಲವಾಡ","jadcherla":"ಜಡ್ಚರ್ಲ","shamshabad":"ಶಂಷಾಬಾದ್","manuguru":"ಮಣುಗೂರು","narsampet":"ನರ್ಸಂಪೇಟೆ","new-york":"ನ್ಯೂಯಾರ್ಕ್","new-jersey":"ನ್ಯೂಜೆರ್ಸಿ (ಎಡಿಸನ್)","washington-dc":"ವಾಷಿಂಗ್ಟನ್ ಡಿಸಿ","atlanta":"ಅಟ್ಲಾಂಟಾ","charlotte":"ಷಾರ್ಲೆಟ್","chicago":"ಶಿಕಾಗೊ","dallas":"ಡಲ್ಲಾಸ್","houston":"ಹ್ಯೂಸ್ಟನ್","phoenix":"ಫೀನಿಕ್ಸ್","bay-area":"ಬೇ ಏರಿಯಾ (ಸ್ಯಾನ್ ಹೋಸೆ)","los-angeles":"ಲಾಸ್ ಏಂಜಲೀಸ್","seattle":"ಸಿಯಾಟಲ್"}; CITIES.forEach(c => { c.kn = KT[c.slug]; }); } $("sb-towns").innerHTML = CITIES.map(x => `<option value="${esc(x[lang] || x.en)}">`).join("");
      const ks = $("sb-kstar"); ks.innerHTML = N.NAKSHATRA[lang].map((x, i) => `<option value="${i}">${esc(x)}</option>`).join("");
      const fillMon = () => { const solar = $("sb-cal").value === "solar";
        $("sb-kmon").innerHTML = (solar ? (lang === "te" ? N.TAMIL_MONTH.en : TM()) : LM()).map((x, i) => `<option value="${i}">${esc(x)}</option>`).join(""); };
      fillMon(); $("sb-cal").onchange = () => { fillMon(); if (out.innerHTML) run(); };
      const known = () => { const k = $("sb-mode-known").checked; $("sb-birth").hidden = k; $("sb-known").hidden = !k; };
      $("sb-mode-known").onchange = known; $("sb-mode-birth").onchange = known; known();
      $("sb-unknown").onchange = () => { $("sb-time").disabled = $("sb-unknown").checked; app.dataset.pick = -1; };
      $("sb-date").onchange = () => { app.dataset.pick = -1; };
      $("sb-go").disabled = false;
      $("sb-form").onsubmit = e => { e.preventDefault(); run(); };
      window.__sb = { nakAt, signAt, nextBirthdays, purniMonth, dayInfo, example, CITIES: () => CITIES, SKY: () => SKY };   // for tests
    });
})();
