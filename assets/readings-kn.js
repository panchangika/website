/* Panchangika · Your readings: the page (16 Dec 2026).
   Uses ReadingsCore (the calculations) and ReadingsText (the words).
   Name, date, time and place of birth stay in this browser; only the sky table for the birth year is fetched. They are kept on the phone (localStorage) only when the
   visitor ticks "Remember my details", and "Remove my details" deletes them.
   The week and the month open freely. When the site turns ads on (data-ads="on" on #rd-app),
   they open after a short ad instead; that ad is still a stand-in. */
(function () {
  "use strict";
  const C = window.ReadingsCore, TT = window.ReadingsText;
  const app = document.getElementById("rd-app");
  if (!app) return;
  // if a script did not load, say so on the page instead of leaving a button that does nothing
  const outEl = document.getElementById("rd-out");
  const problem = msg => { if (outEl) outEl.innerHTML = `<p class="rd-warn">Sorry, the reading could not load. Please reload the page and try again.</p><p class="rd-small">(${String(msg).replace(/[&<>]/g, "")})</p>`; };
  if (!C || !TT) { problem("script files missing"); return; }
  window.addEventListener("error", e => problem(e.message || "error"));
  window.addEventListener("unhandledrejection", e => problem((e.reason && e.reason.message) || "error"));
  const lang = app.dataset.lang || "en", T = TT[lang], ord = n => TT.ord(n, lang);
  // where the data files are ("" on the website) and where site links point ("" on the website)
  const BASE = app.dataset.base || "", SITE = app.dataset.site || "";
  // ads are off at launch: the week and the month open straight away
  const ADS = app.dataset.ads === "on";
  // daily part only (22 Dec 2026): data-periods="today" hides the week and month until the paid launch
  const DAILY_ONLY = app.dataset.periods === "today";
  C.setBase(BASE);
  const KEY = "pk-readings-v1", UNLOCK = "pk-readings-open-v1", AD_SECONDS = 5;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Telugu and Tamil put the short form of a rasi name before the word "rasi": మకర రాశి, மகர ராசி (not మకరం / மகரம்)
  // (Bug Slayer, 22 Dec 2026)
  const RADJ = { te: ["మేష", "వృషభ", "మిథున", "కర్కాటక", "సింహ", "కన్య", "తుల", "వృశ్చిక", "ధనుస్సు", "మకర", "కుంభ", "మీన"],
                 ta: ["மேஷ", "ரிஷப", "மிதுன", "கடக", "சிம்ம", "கன்னி", "துலா", "விருச்சிக", "தனுசு", "மகர", "கும்ப", "மீன"] };
  const WORD = { te: " రాశి", ta: " ராசி" };
  const shortRasi = s => {
    if (!RADJ[lang]) return s;
    let names; try { names = N && N.RASI && N.RASI[lang]; } catch (e) { return s; }
    if (!names) return s;
    names.forEach((full, i) => { if (full !== RADJ[lang][i]) s = s.split(full + WORD[lang]).join(RADJ[lang][i] + WORD[lang]); });
    return s;
  };
  const fill = (s, o) => shortRasi(s.replace(/\{(\w+)\}/g, (_, k) => (o[k] === undefined ? "" : o[k])));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: fine */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* nothing kept */ } }
  };

  // births and times abroad: a short list of cities with Indian families (time zones from the browser)
  const WORLD = [
    ["London, UK", 51.5072, -0.1276, "Europe/London"], ["Dublin, Ireland", 53.3498, -6.2603, "Europe/Dublin"],
    ["Paris, France", 48.8566, 2.3522, "Europe/Paris"], ["Frankfurt, Germany", 50.1109, 8.6821, "Europe/Berlin"],
    ["New York, USA", 40.7128, -74.006, "America/New_York"], ["New Jersey (Edison), USA", 40.5187, -74.4121, "America/New_York"],
    ["Atlanta, USA", 33.749, -84.388, "America/New_York"], ["Chicago, USA", 41.8781, -87.6298, "America/Chicago"],
    ["Dallas, USA", 32.7767, -96.797, "America/Chicago"], ["Houston, USA", 29.7604, -95.3698, "America/Chicago"],
    ["Seattle, USA", 47.6062, -122.3321, "America/Los_Angeles"], ["San Jose (Bay Area), USA", 37.3382, -121.8863, "America/Los_Angeles"],
    ["Los Angeles, USA", 34.0522, -118.2437, "America/Los_Angeles"], ["Toronto, Canada", 43.6532, -79.3832, "America/Toronto"],
    ["Vancouver, Canada", 49.2827, -123.1207, "America/Vancouver"], ["Dubai, UAE", 25.2048, 55.2708, "Asia/Dubai"],
    ["Abu Dhabi, UAE", 24.4539, 54.3773, "Asia/Dubai"], ["Muscat, Oman", 23.588, 58.3829, "Asia/Muscat"],
    ["Doha, Qatar", 25.2854, 51.531, "Asia/Qatar"], ["Kuwait City, Kuwait", 29.3759, 47.9774, "Asia/Kuwait"],
    ["Riyadh, Saudi Arabia", 24.7136, 46.6753, "Asia/Riyadh"], ["Jeddah, Saudi Arabia", 21.4858, 39.1925, "Asia/Riyadh"],
    ["Singapore", 1.3521, 103.8198, "Asia/Singapore"], ["Kuala Lumpur, Malaysia", 3.139, 101.6869, "Asia/Kuala_Lumpur"],
    ["Colombo, Sri Lanka", 6.9271, 79.8612, "Asia/Colombo"], ["Kathmandu, Nepal", 27.7172, 85.324, "Asia/Kathmandu"],
    ["Dhaka, Bangladesh", 23.8103, 90.4125, "Asia/Dhaka"], ["Tokyo, Japan", 35.6762, 139.6503, "Asia/Tokyo"],
    ["Sydney, Australia", -33.8688, 151.2093, "Australia/Sydney"], ["Melbourne, Australia", -37.8136, 144.9631, "Australia/Melbourne"],
    ["Auckland, New Zealand", -36.8485, 174.7633, "Pacific/Auckland"], ["Johannesburg, South Africa", -26.2041, 28.0473, "Africa/Johannesburg"],
    ["Durban, South Africa", -29.8587, 31.0218, "Africa/Johannesburg"], ["Nairobi, Kenya", -1.2921, 36.8219, "Africa/Nairobi"],
    ["Port Louis, Mauritius", -20.1609, 57.5012, "Indian/Mauritius"], ["Suva, Fiji", -18.1248, 178.4501, "Pacific/Fiji"],
    ["Port of Spain, Trinidad", 10.6603, -61.5086, "America/Port_of_Spain"], ["Georgetown, Guyana", 6.8013, -58.1551, "America/Guyana"]
  ];
  const DEFAULT_TOWN = { en: "hyderabad", te: "hyderabad", ta: "chennai", hi: "delhi", kn: "bengaluru" }[lang];
  const LANG_COL = { en: 1, te: 2, ta: 3, hi: 4, kn: 1 }[lang];

  // words added on 1 Jan 2027 (Today / Tomorrow, My family, muhurtham link, share message)
  const X = {
    en: { removeOne: "Remove {n}", removeAll: "Remove everyone", removedOne: "{n} was removed. Others still saved on this phone: {c}.", removedAll: "All saved details were removed from this phone.", tomorrow: "Tomorrow", saveAs: "Save as (for example Me, Spouse, Mom)", me: "Me", person: "Person", add: "+ Add", family: "My family", full: "5 people are already saved. Remove one to add another.",
      muh: "Buying a car, plot, or shifting house? See muhurtham dates", swap: [["Today's", "Tomorrow's"], ["today's", "tomorrow's"], ["Today", "Tomorrow"], ["today", "tomorrow"]] },
    te: { removeOne: "{n} వివరాలు తీసివేయండి", removeAll: "అందరినీ తీసివేయండి", removedOne: "{n} వివరాలు తీసివేశాం. ఈ ఫోన్‌లో ఇంకా సేవ్ ఉన్నవారు: {c}.", removedAll: "సేవ్ చేసిన వివరాలన్నీ ఈ ఫోన్ నుండి తీసివేశాం.", tomorrow: "రేపు", saveAs: "ఏ పేరుతో సేవ్ చేయాలి (ఉదా: నేను, అమ్మ)", me: "నేను", person: "వ్యక్తి", add: "+ చేర్చండి", family: "నా కుటుంబం", full: "ఇప్పటికే 5 మంది సేవ్ అయ్యారు. మరొకరిని చేర్చాలంటే ఒకరిని తీసివేయండి.",
      muh: "కారు, స్థలం కొంటున్నారా, ఇల్లు మారుతున్నారా? ముహూర్తాలు చూడండి", swap: [["ఈ రోజు", "రేపు"], ["ఈరోజు", "రేపు"], ["నేటి", "రేపటి"]] },
    ta: { removeOne: "{n} விவரங்களை நீக்கு", removeAll: "அனைவரையும் நீக்கு", removedOne: "{n} விவரங்கள் நீக்கப்பட்டன. இந்த போனில் இன்னும் சேமிப்பில் உள்ளவர்கள்: {c}.", removedAll: "சேமித்த எல்லா விவரங்களும் இந்த போனிலிருந்து நீக்கப்பட்டன.", tomorrow: "நாளை", saveAs: "எந்தப் பெயரில் சேமிக்க (எ.கா: நான், அம்மா)", me: "நான்", person: "நபர்", add: "+ சேர்", family: "என் குடும்பம்", full: "ஏற்கனவே 5 பேர் சேமிக்கப்பட்டுள்ளனர். இன்னொருவரைச் சேர்க்க ஒருவரை நீக்குங்கள்.",
      muh: "கார், மனை வாங்குகிறீர்களா, வீடு மாறுகிறீர்களா? முகூர்த்த நாட்களைப் பாருங்கள்", swap: [["இன்றைய", "நாளைய"], ["இன்றைக்கு", "நாளைக்கு"], ["இன்று", "நாளை"]] },
    hi: { removeOne: "{n} का विवरण हटाएँ", removeAll: "सभी को हटाएँ", removedOne: "{n} का विवरण हटा दिया गया। इस फ़ोन पर अभी भी सेव लोग: {c}।", removedAll: "सेव किया गया सारा विवरण इस फ़ोन से हटा दिया गया।", tomorrow: "कल", saveAs: "किस नाम से सेव करें (जैसे मैं, माँ)", me: "मैं", person: "व्यक्ति", add: "+ जोड़ें", family: "मेरा परिवार", full: "5 लोग पहले से सेव हैं। नया जोड़ने के लिए किसी एक को हटाएँ।",
      muh: "गाड़ी या ज़मीन खरीद रहे हैं, या घर बदल रहे हैं? मुहूर्त देखें", swap: [["आज के", "कल के"], ["आज का", "कल का"], ["आज", "कल"]] },
    kn: { removeOne: "{n} ವಿವರ ತೆಗೆದುಹಾಕಿ", removeAll: "ಎಲ್ಲರನ್ನೂ ತೆಗೆದುಹಾಕಿ", removedOne: "{n} ವಿವರ ತೆಗೆಯಲಾಗಿದೆ. ಈ ಫೋನ್‌ನಲ್ಲಿ ಇನ್ನೂ ಉಳಿದಿರುವವರು: {c}.", removedAll: "ಉಳಿಸಿದ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಈ ಫೋನ್‌ನಿಂದ ತೆಗೆಯಲಾಗಿದೆ.", tomorrow: "ನಾಳೆ", saveAs: "ಯಾವ ಹೆಸರಿನಲ್ಲಿ ಉಳಿಸಬೇಕು (ಉದಾ: ನಾನು, ಅಮ್ಮ)", me: "ನಾನು", person: "ವ್ಯಕ್ತಿ", add: "+ ಸೇರಿಸಿ", family: "ನನ್ನ ಕುಟುಂಬ", full: "ಈಗಾಗಲೇ 5 ಜನರನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಇನ್ನೊಬ್ಬರನ್ನು ಸೇರಿಸಲು ಒಬ್ಬರನ್ನು ತೆಗೆದುಹಾಕಿ.",
      muh: "ಕಾರು ಅಥವಾ ನಿವೇಶ ಕೊಳ್ಳುತ್ತಿದ್ದೀರಾ, ಮನೆ ಬದಲಿಸುತ್ತಿದ್ದೀರಾ? ಮುಹೂರ್ತಗಳನ್ನು ನೋಡಿ", swap: [["ಇಂದಿನ", "ನಾಳೆಯ"], ["ಇಂದಿಗೆ", "ನಾಳೆಗೆ"], ["ಇಂದು", "ನಾಳೆ"]] }
  }[lang];
  // favourable colour of the lagna lord and rasi lord: the table of the Janma Jathakam report (1 Jan 2027)
  const FAV = {"en": {"label": "Favourable colour", "note": "custom", "c": {"Sun": "red and saffron", "Moon": "white", "Mars": "red", "Mercury": "green", "Jupiter": "yellow", "Venus": "white and light shades", "Saturn": "dark blue"}}, "te": {"label": "అనుకూల రంగు", "note": "సంప్రదాయం", "c": {"Sun": "ఎరుపు, కాషాయం", "Moon": "తెలుపు", "Mars": "ఎరుపు", "Mercury": "ఆకుపచ్చ", "Jupiter": "పసుపు", "Venus": "తెలుపు, లేత రంగులు", "Saturn": "ముదురు నీలం"}}, "ta": {"label": "அனுகூல நிறம்", "note": "மரபுப்படி", "c": {"Sun": "சிவப்பு, காவி", "Moon": "வெள்ளை", "Mars": "சிவப்பு", "Mercury": "பச்சை", "Jupiter": "மஞ்சள்", "Venus": "வெள்ளை, இளம் நிறங்கள்", "Saturn": "கருநீலம்"}}, "hi": {"label": "अनुकूल रंग", "note": "परंपरा के अनुसार", "c": {"Sun": "लाल, केसरिया", "Moon": "सफ़ेद", "Mars": "लाल", "Mercury": "हरा", "Jupiter": "पीला", "Venus": "सफ़ेद, हल्के रंग", "Saturn": "गहरा नीला"}}, "kn": {"label": "ಅನುಕೂಲದ ಬಣ್ಣ", "note": "ಸಂಪ್ರದಾಯ", "c": {"Sun": "ಕೆಂಪು ಮತ್ತು ಕೇಸರಿ", "Moon": "ಬಿಳಿ", "Mars": "ಕೆಂಪು", "Mercury": "ಹಸಿರು", "Jupiter": "ಹಳದಿ", "Venus": "ಬಿಳಿ ಮತ್ತು ತಿಳಿ ಬಣ್ಣಗಳು", "Saturn": "ಕಡು ನೀಲಿ"}}}[lang];
  // up to 5 people, kept only in this browser; CUR = the saved person on screen (null = a new one)
  const FAM = "pk-readings-family-v1", MAX_PEOPLE = 5;
  let CUR = null;
  const family = () => {
    const f = store.get(FAM); if (Array.isArray(f)) return f.filter(p => p && p.s);
    const one = store.get(KEY); return one && one.v === 1 ? [{ label: one.name || X.me, s: one }] : [];
  };
  function saveFamily(f) {
    if (!f.length) { store.del(FAM); store.del(KEY); CUR = null; return; }
    store.set(FAM, f); store.set(KEY, f[CUR !== null && f[CUR] ? CUR : 0].s);
  }
  // keeps (or, with the tick removed, forgets) the person on screen; others are never overwritten
  function keep(s) {
    const f = family();
    if (!$("rd-remember").checked) { if (CUR !== null && f[CUR]) { f.splice(CUR, 1); CUR = null; saveFamily(f); } drawFamily(); return; }
    const old = CUR !== null ? f[CUR] : null;
    if (!old && f.length >= MAX_PEOPLE) { drawFamily(X.full); return; }
    const typed = $("rd-saveas") ? $("rd-saveas").value.trim().slice(0, 20) : "";
    const label = typed || (old && old.label) || s.name || (f.length ? `${X.person} ${f.length + 1}` : X.me);
    if (old) f[CUR] = { label, s }; else { f.push({ label, s }); CUR = f.length - 1; }
    saveFamily(f); drawFamily();
  }
  function drawFamily(msg) {
    const box = $("rd-family"); if (!box) return;
    const f = family();
    box.hidden = !f.length;
    box.innerHTML = f.map((p, i) => `<button type="button" data-person="${i}" aria-pressed="${i === CUR}">${esc(p.label)}</button>`).join("")
      + (f.length < MAX_PEOPLE ? `<button type="button" data-person="new">${esc(X.add)}</button>` : "")
      + (msg ? `<p class="rd-warn">${esc(msg)}</p>` : "");
    box.querySelectorAll("[data-person]").forEach(b => b.addEventListener("click", () => openPerson(b.dataset.person)));
  }
  function blankForm() {
    $("rd-form").reset(); $("rd-time").disabled = false; QR = QN = null; setMode("quick"); tab = 0;
    document.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", "false"));
    $("rd-stars").innerHTML = ""; $("rd-starlbl").hidden = true;
    const def = placeByName[DEFAULT_TOWN]; if (def) { $("rd-born").value = def.label; $("rd-now").value = def.label; }
    ["rd-born", "rd-now"].forEach(id => fieldNote(id, ""));
  }
  function openPerson(which) {
    const p = which === "new" ? null : family()[+which];
    blankForm(); tab = 0; shareWith(null);
    if (!p || !placeByName[p.s.now] || (p.s.mode !== "quick" && !placeByName[p.s.born])) {
      CUR = null; S = null; $("rd-remember").checked = true; $("rd-form").hidden = false; $("rd-out").innerHTML = ""; drawFamily(); return;
    }
    CUR = +which; fillForm(p.s); $("rd-saveas").value = p.label; drawFamily(); saveFamily(family()); show(p.s);
  }
  // "Send to family": today's (or tomorrow's) good time, Rahu Kalam and town only; no name, birth detail or reading
  let SHARE_LINK = null, SHARE_WAS = "";
  function shareWith(text) {
    if (!SHARE_LINK) { SHARE_LINK = document.querySelector('a[href^="https://wa.me/?text="]'); if (SHARE_LINK) SHARE_WAS = SHARE_LINK.getAttribute("href"); }
    if (!SHARE_LINK) return;
    SHARE_LINK.setAttribute("href", text ? "https://wa.me/?text=" + encodeURIComponent(text) : SHARE_WAS);
  }

  let N, WORDS, PLACES = [], placeByName = {};

  // ------------------------------------------------------------------ names and formats
  const tithiName = i => (i === 14 ? N.PURNIMA[lang] : i === 29 ? N.AMAVASYA[lang] : N.TITHI[lang][i % 15]);
  const pakshaName = i => N.PAKSHA[lang][i < 15 ? 0 : 1];
  const graha = g => (WORDS.GRAHA[lang] || WORDS.GRAHA.en)[g] || g;
  // Telugu planet names standing alone take the full form (చంద్రుడు, not the compound form చంద్ర), Bug Slayer 22 Dec
  const TE_FULL = { Sun: "సూర్యుడు", Moon: "చంద్రుడు", Mars: "కుజుడు", Mercury: "బుధుడు", Jupiter: "గురువు", Venus: "శుక్రుడు", Saturn: "శని", Rahu: "రాహువు", Ketu: "కేతువు", Lagna: "లగ్నం" };
  const grahaN = g => (lang === "te" && TE_FULL[g]) ? TE_FULL[g] : graha(g);
  function fmtTime(jd, zone) {
    const l = C.local(jd, zone), h12 = ((l.hh + 11) % 12) + 1, mm = String(l.mi).padStart(2, "0");
    if (lang === "en" || lang === "kn") return `${h12}:${mm} ${l.hh < 12 ? "AM" : "PM"}`;
    const parts = N.DAYPART[lang]; let p = parts[0][1];
    for (const [h, label] of parts) if (l.hh >= h) p = label;
    return `${p} ${h12}:${mm}`;
  }
  const THIS_YEAR = new Date().getFullYear();
  // the year is shown when it is not this year (always for the date of birth)
  function fmtDate(iso, long, year) {
    const [y, m, d] = iso.split("-").map(Number), w = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const mon = N.GREG_MONTH[lang][m - 1], wd = N.VAARA[lang][w], yy = year || y !== THIS_YEAR ? " " + y : "";
    if (lang === "en") return long ? `${wd} ${d} ${mon}${yy}` : `${wd.slice(0, 3)} ${d} ${mon.slice(0, 3)}${yy}`;
    return long ? `${d} ${mon}${yy}, ${wd}` : `${d} ${mon}${yy} (${wd})`;
  }
  const isoOfJD = (jd, zone) => { const l = C.local(jd, zone); return C.isoOf(l.y, l.m, l.d); };
  const fmtDateJD = (jd, zone, long) => fmtDate(isoOfJD(jd, zone), long);
  const fmtWhen = (jd, zone) => `${fmtDateJD(jd, zone)} ${fmtTime(jd, zone)}`;
  // a time later in the same panchangam day; after midnight it carries its date
  const timeIn = (jd, iso, zone) => (isoOfJD(jd, zone) === iso ? fmtTime(jd, zone) : `${fmtTime(jd, zone)} (${fmtDate(isoOfJD(jd, zone))})`);
  const span = (a, b, zone) => `${fmtTime(a, zone)} – ${fmtTime(b, zone)}`;

  // ------------------------------------------------------------------ places
  function buildPlaces(cities) {
    PLACES = cities.map(c => ({ key: c[0], label: window.PKKT && window.PKKT[c[0]] ? window.PKKT[c[0]] + " / " + c[1] : c[LANG_COL] || c[1], en: c[1], lat: c[5], lon: c[6], zone: "Asia/Kolkata", india: true }))
      .concat(WORLD.map(w => ({ key: "w:" + w[0], label: w[0], en: w[0], lat: w[1], lon: w[2], zone: w[3], india: false })));
    PLACES.forEach(p => { placeByName[p.label.toLowerCase()] = p; placeByName[p.en.toLowerCase()] = p; placeByName[p.key] = p; });
    // old and short names people often type
    const ALIAS = { vizag: "visakhapatnam", bangalore: "bengaluru", bombay: "mumbai", madras: "chennai", calcutta: "kolkata",
      trivandrum: "thiruvananthapuram", gurgaon: "gurugram", pondicherry: "puducherry", mysore: "mysuru", baroda: "vadodara",
      benares: "varanasi", banaras: "varanasi", kashi: "varanasi", poona: "pune", cochin: "kochi", mangalore: "mangaluru",
      allahabad: "prayagraj", rajahmundry: "rajamahendravaram", tirupathi: "tirupati", belgaum: "belagavi", hubli: "hubballi",
      calicut: "kozhikode", trichy: "tiruchirappalli", tiruchirapalli: "tiruchirappalli", tanjore: "thanjavur", kanchi: "kanchipuram",
      cuddapah: "kadapa", hydrabad: "hyderabad", hyderbad: "hyderabad" };
    Object.keys(ALIAS).forEach(a => { if (!placeByName[a] && placeByName[ALIAS[a]]) placeByName[a] = placeByName[ALIAS[a]]; });
    // the same name in another English spelling (ananthapur, ananthapuram = Anantapur); only when one town fits
    PLACES.forEach(p => { const k = squash(p.en); if (k.length < 4) return;
      looseByName[k] = (looseByName[k] === undefined || looseByName[k] === p) ? p : null; });
    $("rd-places").innerHTML = PLACES.map(p => `<option value="${esc(p.label)}">`).join("");
  }
  const norm = v => String(v || "").trim().toLowerCase().replace(/[.,].*$/, "").trim();
  const squash = v => String(v || "").toLowerCase().normalize("NFD").replace(/[^a-z]/g, "").replace(/ee/g, "i").replace(/oo/g, "u")
    .replace(/w/g, "v").replace(/h/g, "").replace(/(.)\1+/g, "$1").replace(/[au]?m$/, "");
  const looseByName = {};
  // an exact name, or the one town whose name starts with what was typed (3 letters or more)
  function findPlace(v) {
    const k = norm(v); if (!k) return null;
    if (placeByName[k]) return placeByName[k];
    const sk = squash(k); if (sk.length >= 4 && looseByName[sk]) return looseByName[sk];
    if (k.length < 3) return null;
    const hits = PLACES.filter(p => p.en.toLowerCase().startsWith(k) || p.label.toLowerCase().startsWith(k));
    return hits.length === 1 ? hits[0] : null;
  }
  // a few towns that look like what was typed
  function lookAlikes(v) {
    const k = norm(v); if (k.length < 3) return [];
    const k3 = k.slice(0, 3), seen = new Set();
    return PLACES.filter(p => { const a = p.en.toLowerCase(), b = p.label.toLowerCase();
      return a.includes(k) || b.includes(k) || a.startsWith(k3) || b.startsWith(k3); })
      .filter(p => !seen.has(p.key) && seen.add(p.key)).slice(0, 4);
  }
  // a message right under a town field, with the look-alike towns as buttons
  function fieldNote(id, html) {
    const inp = $(id); if (!inp) return;
    let n = $(id + "-note");
    if (!n && html && inp.parentNode && inp.parentNode.insertAdjacentHTML) {
      inp.parentNode.insertAdjacentHTML("afterend", `<p class="rd-fieldnote" id="${id}-note" role="alert"></p>`); n = $(id + "-note");
    }
    if (inp.classList) inp.classList.toggle("rd-bad", !!html);
    if (n) { n.innerHTML = html || ""; n.hidden = !html;
      if (n.querySelectorAll) n.querySelectorAll("[data-town]").forEach(b => b.addEventListener("click", () => { inp.value = b.dataset.town; fieldNote(id, ""); })); }
  }
  function townProblem(id) {
    const v = $(id).value, k = norm(v);
    if (!k) return T.noTown;
    const alike = lookAlikes(v);
    return `${esc(fill(T.noTownX, { t: v.trim() }))}${alike.length ? ` ${esc(T.didYouMean)} ${alike.map(p => `<button type="button" class="rd-link" data-town="${esc(p.label)}">${esc(p.label)}</button>`).join(" ")}` : ""}`;
  }

  // ------------------------------------------------------------------ the form
  // quick mode (22 Dec 2026): the visitor picks their rasi and birth star instead of giving birth details
  let MODE = "quick", QR = null, QN = null;
  function readQuick() {
    const now = findPlace($("rd-now").value);
    fieldNote("rd-now", now ? "" : townProblem("rd-now"));
    if (QR === null || QN === null) return { err: T.needPick };
    if (!now) return { err: T.noTown, html: townProblem("rd-now") };
    return { v: 1, mode: "quick", rasi: QR, nak: QN, now: now.key, born: now.key, name: "" };
  }
  function readForm() {
    if (MODE === "quick") return readQuick();
    const date = $("rd-date").value, unk = $("rd-unknown").checked, time = $("rd-time").value || "12:00";
    if (!date) return { err: T.noDate };
    const [y, m, d] = date.split("-").map(Number);
    if (y < C.FIRST_YEAR || y > C.LAST_YEAR - 1) return { err: T.range };
    const born = findPlace($("rd-born").value), now = findPlace($("rd-now").value);
    fieldNote("rd-born", born ? "" : townProblem("rd-born"));
    fieldNote("rd-now", now ? "" : townProblem("rd-now"));
    if (!born || !now) return { err: T.noTown, html: townProblem(born ? "rd-now" : "rd-born") };
    const [hh, mi] = time.split(":").map(Number);
    return { v: 1, name: $("rd-name").value.trim().slice(0, 40), y, m, d, hh, mi, timeKnown: !unk, born: born.key, now: now.key, pick: null };
  }
  function fillForm(s) {
    if (s.mode === "quick") { setMode("quick"); pickRasi(s.rasi); pickStar(s.nak); const n = placeByName[s.now]; if (n) $("rd-now").value = n.label; $("rd-remember").checked = CUR !== null; saveAsBox(); return; }
    setMode("birth");
    $("rd-name").value = s.name || "";
    $("rd-date").value = C.isoOf(s.y, s.m, s.d);
    $("rd-time").value = `${String(s.hh).padStart(2, "0")}:${String(s.mi).padStart(2, "0")}`;
    $("rd-unknown").checked = !s.timeKnown; $("rd-time").disabled = !s.timeKnown;
    const b = placeByName[s.born], n = placeByName[s.now];
    if (b) $("rd-born").value = b.label;
    if (n) $("rd-now").value = n.label;
    $("rd-remember").checked = CUR !== null; saveAsBox();
  }
  function saveAsBox() { const w = $("rd-saveaswrap"); if (w) w.hidden = !$("rd-remember").checked; }

  // ------------------------------------------------------------------ the reading
  let S = null, NAT = null, BORN = null, NOW = null, tab = 0, READY = false;
  async function show(s) {
    S = s; BORN = placeByName[s.born]; NOW = placeByName[s.now];
    const out = $("rd-out");
    out.innerHTML = `<p class="rd-note">${esc(T.loading)}</p>`;
    try {
      if (s.mode === "quick") NAT = { quick: true, rasi: s.rasi, nak: s.nak, pada: null };
      else NAT = await C.natal({ y: s.y, m: s.m, d: s.d, hh: s.hh, mi: s.mi, timeKnown: s.timeKnown, zone: BORN.zone, lat: BORN.lat, lon: BORN.lon });
      if (!NAT.quick && !s.timeKnown && NAT.nakChange && s.pick) NAT = C.withMoon(NAT, s.pick === "b" ? NAT.nakChange.at + 1e-3 : NAT.nakChange.at - 1e-3);
      await C.loadTransits();
      const today = isoOfJD(Date.now() / 864e5 + 2440587.5, NOW.zone);
      await C.loadDays(C.addDays(today, -1), C.addDays(today, 62));
      $("rd-form").hidden = true;
      render(today);
    } catch (e) {
      out.innerHTML = `<p class="rd-warn">${esc(e instanceof RangeError ? T.range : T.failed)}</p><p class="rd-small">(${esc(e && e.message || "")})</p>`;
    }
  }

  function render(today) {
    const out = $("rd-out"), z = NOW.zone, D = C.day(NAT, today, NOW);
    let h = `<div class="rd-head"><div>`;
    if (S.name) h += `<p class="rd-hello">${esc(fill(T.hello, { name: S.name }))}</p>`;
    h += `<p class="rd-born">${esc(NAT.quick ? fill(T.quickInfo, { rasi: N.RASI[lang][NAT.rasi], nak: N.NAKSHATRA[lang][NAT.nak] })
                                           : fill(T.born, { date: fmtDate(C.isoOf(S.y, S.m, S.d), true, true), place: BORN.label }))}</p>`;
    if (!NAT.quick) {   // birth details: say the rasi, star and dasha up top, as the quick pick does (Bug Slayer, 22 Dec)
      const dn = C.dashaAt(NAT.dasha, D.sr);
      h += `<p class="rd-born rd-info">${esc(fill(T.birthInfo, { rasi: N.RASI[lang][NAT.rasi], nak: N.NAKSHATRA[lang][NAT.nak], pada: NAT.pada, maha: dn ? graha(dn.maha) : "" }))}</p>`;
    }
    const nowJD = Date.now() / 864e5 + 2440587.5, ch = C.moonSpans((NAT.rasi + 7) % 12, nowJD, 40).find(x => x.to > nowJD);
    // quick scan (1 Jan 2027): favourable colour (same rule as the Janma Jathakam) and the next Chandrashtamam
    const lords = [NAT.quick || NAT.lagna === null || NAT.lagna === undefined ? null : C.RASI_LORD[NAT.lagna], C.RASI_LORD[NAT.rasi]];
    const colours = [...new Set(lords.filter(Boolean))].map(g => FAV.c[g]).join("; ");
    h += `<p class="rd-next"><b>${esc(FAV.label)}:</b> ${esc(colours)} (${esc(FAV.note)})${ch ? `<br><b>${esc(T.nextChandra)}:</b> ${ch.from ? esc(fmtWhen(ch.from, z)) + " –" : esc(T.to)} ${esc(fmtWhen(ch.to, z))}` : ""}</p>`;
    h += `</div>
      <div class="rd-acts"><button type="button" class="rd-link" id="rd-change">${esc(T.change)}</button></div></div>`;
    if (!NAT.quick && !S.timeKnown) {
      h += `<p class="rd-note">${esc(T.timeUnknown)}</p>`;
      if (NAT.nakChange) {
        const a = N.NAKSHATRA[lang][NAT.nakChange.from], b = N.NAKSHATRA[lang][NAT.nakChange.to];
        const onB = S.pick ? S.pick === "b" : NAT.nak === NAT.nakChange.to;   // no pick yet: the star at noon
        h += `<p class="rd-note">${esc(fill(T.pick, { a, b, time: fmtTime(NAT.nakChange.at, BORN.zone) }))}<br>
          <button type="button" class="rd-pick${onB ? "" : " on"}" data-pick="a">${esc(a)}</button>
          <button type="button" class="rd-pick${onB ? " on" : ""}" data-pick="b">${esc(b)}</button></p>`;
      }
    }
    const shown = DAILY_ONLY && tab === 1 ? C.addDays(today, 1) : today;
    if (DAILY_ONLY) {   // Today | Tomorrow (1 Jan 2027); week and month stay for the paid launch
      h += `<div class="rd-tabs" role="tablist">${[T.tabs[0], X.tomorrow].map((t, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${i === tab}">${esc(t)}</button>`).join("")}</div>`;
      let day = todayHTML(shown, tab === 1 ? C.day(NAT, shown, NOW) : D, today);
      if (tab === 1) X.swap.forEach(([from, to]) => { day = day.split(from).join(to); });
      h += `<div id="rd-panel" role="tabpanel">${day}</div>`;
    } else {
      h += `<div class="rd-tabs" role="tablist">${T.tabs.map((t, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${i === tab}">${esc(t)}</button>`).join("")}</div>`;
      h += `<div id="rd-panel" role="tabpanel">${tab === 0 ? todayHTML(today, D, today) : gate(tab === 1 ? "week" : "month", today)}</div>`;
    }
    h += paidHTML();
    out.innerHTML = h;
    wire(today);
    const SD = shown === today ? D : C.day(NAT, shown, NOW), G = C.clearTime ? C.clearTime(SD) : null;
    shareWith([`${NOW.label} · ${fmtDate(shown, true)}`,
      G ? `${G.kind === "abhijit" ? (N.LABEL[lang].abhijit || { ta: "அபிஜித் முகூர்த்தம்" }[lang] || "Abhijit Muhurtham") : T.good}: ${span(G.from, G.to, z)}` : "",
      `${N.LABEL[lang].rahu}: ${span(SD.kalam.rahu[0], SD.kalam.rahu[1], z)}`,
      `https://panchangika.in${lang === "en" ? "" : "/" + lang}/readings/`].filter(Boolean).join("\n"));
  }

  // one life area as a section that opens and closes (summary = the overview line)
  function areaBox(a, lvl, lead, body) {
    return `<details class="rd-area rd-${lvl}"><summary><span class="rd-atop"><span class="rd-aname">${esc(T.areas[a])}</span>
      <span class="rd-badge rd-b-${lvl}">${esc(T.levels[lvl])}</span></span><span class="rd-alead">${esc(lead)}</span></summary>
      <div class="rd-abody">${body}</div></details>`;
  }
  const more = (title, body) => `<details class="rd-area rd-more"><summary><span class="rd-aname">${esc(title)}</span></summary><div class="rd-abody">${body}</div></details>`;
  const tipHTML = a => `<p class="rd-tip"><b>${esc(T.tipLabel)}:</b> ${esc(T.tip[a])}</p>`;
  const bigLines = (a, big) => (big[a] || []).map(k => `<p>${esc(T.areaBig[a][k])}</p>`).join("");
  const dayList = arr => (arr.length ? arr.map(d => esc(fmtDate(d.iso))).join(" · ") : esc(T.noneHere));

  function todayHTML(today, D, realToday) {
    const z = NOW.zone, n = Math.floor(Date.parse(today + "T00:00:00Z") / 864e5);
    // overview
    let h = `<section class="rd-day rd-${D.tone}"><p class="rd-date">${esc(fill(T.forDay, { date: fmtDate(today, true) }))}</p>
      <h2>${esc(T.tones[D.tone])}</h2><p>${esc(T.toneLine[D.tone])}</p></section>`;
    // times
    const K = D.kalam;
    h += `<h3>${esc(fill(T.times, { town: NOW.label }))}</h3><ul class="rd-times">`;
    // one good time that is clear of Rahu Kalam, Yamagandam, Gulika, Durmuhurtham and Varjyam (24 Dec 2026)
    const G = C.clearTime ? C.clearTime(D) : null;   // null only if the phone still keeps the older readings-core.js
    if (G) h += `<li class="rd-good"><span>${esc(G.kind === "abhijit" ? (N.LABEL[lang].abhijit || { ta: "அபிஜித் முகூர்த்தம்" }[lang] || "Abhijit Muhurtham") : T.good)}</span><b>${esc(span(G.from, G.to, z))}</b><small>${esc({
      en: "Clear of Rahu Kalam and other times to avoid", te: "రాహుకాలం, యమగండం, వర్జ్యం లేని సమయం",
      ta: "ராகு காலம், எமகண்டம் இல்லாத நேரம்", kn: "ರಾಹು ಕಾಲ, ಯಮಗಂಡ, ವರ್ಜ್ಯ ಇಲ್ಲದ ಸಮಯ", hi: "राहु काल, यमगंड और वर्ज्य से मुक्त समय" }[lang])}</small></li>`;
    [["rahu", K.rahu], ["yama", K.yama]].forEach(([k, v]) => {
      h += `<li class="rd-keep"><span>${esc(N.LABEL[lang][k])}</span><b>${esc(span(v[0], v[1], z))}</b><small>${esc(T.keep)}</small></li>`;
    });
    h += `</ul>`;
    // life areas: overview line in each heading, more inside
    const ahead = C.days(NAT, C.addDays(today, 1), 14, NOW), big = C.areaBig(C.slow(NAT, D.sr), false);
    h += `<h3>${esc(T.areasTitle)}</h3><p class="rd-small">${esc(T.tapMore)}</p>`;
    C.AREAS.forEach(a => {
      const lvl = C.levelOf(D.areas[a]), L = T.areaLine[a][lvl], fx = D.areaFx[a] || 0;
      let body = `<p>${esc(L[(n + 1) % 2])}</p>`;
      if (fx > 0) body += `<p>${esc(T.moonHelps)}</p>`;
      if (fx < 0) body += `<p>${esc(T.moonCare)}</p>`;
      body += bigLines(a, big);
      if (lvl !== "good") { const g = ahead.find(d => d.areas[a] >= 1); if (g) body += `<p><b>${esc(fill(T.nextGood, { date: fmtDate(g.iso) }))}</b></p>`; }
      h += areaBox(a, lvl, L[n % 2], body + tipHTML(a));
    });
    // one link, in sight under the areas and their "next good day" lines
    h += `<p><a class="rd-go2" href="${esc(SITE + (lang === "en" ? "" : "/" + lang) + "/muhurtham/")}">${esc(X.muh)} →</a></p>`;
    // why
    const why = [`${T.house(D.house)}: ${T.houseLine[D.house]}`,
      fill(T.tara, { today: N.NAKSHATRA[lang][D.nak], birth: N.NAKSHATRA[lang][NAT.nak], tara: T.taraName[D.tara], meaning: T.taraMeaning[D.tara] })];
    if (D.starDay) why.push(fill(T.starDay, { nak: N.NAKSHATRA[lang][NAT.nak] }));
    if (D.rasiChange) {
      let s = fill(T.moonMoves, { time: timeIn(D.rasiChange.at, today, z), rasi: N.RASI[lang][D.rasiChange.rasi], h: ord(D.rasiChange.house) });
      if (D.rasiChange.house === 8) s += " " + T.chandraStarts;
      else if (D.house === 8) s += " " + T.chandraEnds;
      why.push(s);
    }
    h += `<div class="rd-gap"></div>` + more(T.whyMore, `<ul class="rd-why">${why.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`);
    // prayer for the running dasha
    if (NAT.quick) {   // no dasha without birth details: a prayer for the lord of the rasi
      const lord = C.RASI_LORD[NAT.rasi], r = (WORDS.REMEDY[lang] || WORDS.REMEDY.en)[lord];
      if (r) h += `<h3>${esc(T.prayer)}</h3><p>${esc(fill(T.prayerRasi, { lord: grahaN(lord), remedy: r[1] }))}
        <a href="${esc(SITE + (WORDS.STOTRAM_PREFIX[lang] || "") + "/stotrams/" + r[0] + "/")}">${esc(T.readIt)} →</a></p>`;
    }
    const da = NAT.quick ? null : C.dashaAt(NAT.dasha, D.sr);
    if (da) {
      const r = (WORDS.REMEDY[lang] || WORDS.REMEDY.en)[da.maha];
      if (r) h += `<h3>${esc(T.prayer)}</h3><p>${esc(fill(T.prayerLine, { maha: graha(da.maha), remedy: r[1] }))}
        <a href="${esc(SITE + (WORDS.STOTRAM_PREFIX[lang] || "") + "/stotrams/" + r[0] + "/")}">${esc(T.readIt)} →</a></p>`;
    }
    // one piece of the chart a day
    h += `<h3>${esc(T.chart)}</h3><p class="rd-fact">${esc(chartFact(today))}</p>`;
    // coming up
    h += `<h3>${esc(T.comingUp)}</h3><ul class="rd-list">${comingUp(realToday, D).join("")}</ul>
      <p><a href="${SITE}${lang === "en" ? "" : "/" + lang}/festivals/">${esc(T.festivals)} →</a></p>`;
    return h;
  }

  function chartFact(today) {
    if (NAT.quick) return fill(T.quickFact, { rasi: N.RASI[lang][NAT.rasi], nak: N.NAKSHATRA[lang][NAT.nak],
      lord: grahaN(C.RASI_LORD[NAT.rasi]), slord: grahaN(C.DASHA_ORDER[NAT.nak % 9]) }) + " " + T.quickNote;
    const keys = ["rasi", "star", "lagna", "tithi", "vara", "yoga", "karana", "dasha"].filter(k => k !== "lagna" || NAT.lagna !== null);
    const n = Math.floor(Date.parse(today + "T00:00:00Z") / 864e5), k = keys[n % keys.length], F = T.facts;
    const o = { rasi: N.RASI[lang][NAT.rasi], nak: N.NAKSHATRA[lang][NAT.nak], pada: NAT.pada,
      lagna: NAT.lagna !== null ? N.RASI[lang][NAT.lagna] : "", tithi: tithiName(NAT.tithi), paksha: pakshaName(NAT.tithi),
      vara: N.VAARA[lang][NAT.vara], yoga: N.YOGA[lang][NAT.yoga], karana: N.KARANA[lang][NAT.karana] };
    if (k === "rasi") o.lord = grahaN(C.RASI_LORD[NAT.rasi]);
    if (k === "lagna") o.lord = grahaN(C.RASI_LORD[NAT.lagna]);
    if (k === "star") o.lord = grahaN(C.DASHA_ORDER[NAT.nak % 9]);
    if (k === "vara") o.lord = grahaN(C.VARA_LORD[NAT.vara]);
    if (k === "dasha") { o.lord = graha(NAT.dasha.lordAtBirth); o.bal = NAT.dasha.balanceYears.toFixed(1); }
    return fill(F[k], o);
  }

  function comingUp(today, D) {
    const z = NOW.zone, now = Date.now() / 864e5 + 2440587.5, rows = [];
    for (let i = 1; i <= 60; i++) {
      const iso = C.addDays(today, i), d = C.day(NAT, iso, NOW);
      if (d.starDay) { rows.push([d.sr, `<li><span>${esc(T.nextStar)}</span>${esc(fmtDate(iso))}</li>`]); break; }
    }
    const ch = C.moonSpans((NAT.rasi + 7) % 12, now, 40).find(s => s.to > now);
    if (ch) rows.push([ch.from || now, `<li><span>${esc(T.nextChandra)}</span>${esc(ch.from ? fmtWhen(ch.from, z) : "")} ${esc(T.to)} ${esc(fmtWhen(ch.to, z))}</li>`]);
    C.changesBetween(now, now + 60, ["Mars", "Jupiter", "Saturn", "Rahu"]).forEach(c => {
      const back = c.g !== "Rahu" && C.grahaRasi(c.g, c.at - 1e-4) === (c.rasi + 1) % 12;   // a step back = vakri (retrograde)
      rows.push([c.at, `<li><span>${esc(fmtDateJD(c.at, z))}</span>${esc(fill(back ? T.grahaBack : T.grahaMove, { g: grahaN(c.g), rasi: N.RASI[lang][c.rasi], h: ord(C.house(c.rasi, NAT.rasi)) }))}</li>`]);
    });
    const sk = C.nextSankranti(now, 32);
    if (sk) rows.push([sk.at, `<li><span>${esc(fmtDateJD(sk.at, z))}</span>${esc(fill(T.sankranti, { rasi: N.RASI[lang][sk.rasi] }))}</li>`]);
    rows.sort((a, b) => a[0] - b[0]);
    return rows.length ? rows.map(r => r[1]) : [`<li>${esc(T.noneSoon)}</li>`];
  }

  // ------------------------------------------------------------------ week and month, behind the ad
  const opened = (which, today) => { const u = store.get(UNLOCK) || {}; return u[which] === today; };
  function gate(which, today) {
    if (!ADS || opened(which, today)) return which === "week" ? weekHTML(today) : monthHTML(today);
    return `<section class="rd-lock"><h2>${esc(T.lockTitle[which])}</h2><p>${esc(T.lockText[which])}</p>
      <button type="button" class="rd-btn" id="rd-ad" data-which="${which}">▶ ${esc(T.lockBtn)}</button>
      <p class="rd-ad" id="rd-adbox" hidden></p><p class="rd-small">${esc(T.subNote)}</p></section>`;
  }
  // a list of dates written out: "Thu 17 Dec, Fri 18 Dec and Sat 19 Dec"
  function joinDates(list, max) {
    const x = list.slice(0, max || 4).map(d => fmtDate(d.iso || d));
    return x.length < 2 ? (x[0] || "") : x.slice(0, -1).join(", ") + T.andW + x[x.length - 1];
  }
  // fixed periods: the week runs Monday to Sunday, the month follows the calendar (1st to last day)
  function weekStart(iso) { const w = new Date(iso + "T00:00:00Z").getUTCDay(); return C.addDays(iso, -((w + 6) % 7)); }
  function monthDays(iso) { const [y, m] = iso.split("-").map(Number); return { from: C.isoOf(y, m, 1), n: new Date(Date.UTC(y, m, 0)).getUTCDate(), y, m }; }
  const jdOfIso = (iso, z) => { const [y, m, d] = iso.split("-").map(Number); return C.localToJD(y, m, d, 0, 0, z); };
  const pastCls = (d, today) => (d.iso < today ? " rd-past" : "");
  const pastTag = past => (past ? `<span class="rd-pasttag">${esc(T.pastTag)}</span>` : "");
  // Chandrashtamam spans from now to the end of the period
  function chandraSpans(now, end) {
    return C.moonSpans((NAT.rasi + 7) % 12, now, Math.max(1, Math.ceil(end - now))).filter(s => (s.from || now) < end && s.to > now);
  }
  const avgOf = (days, a) => days.reduce((t, d) => t + d.areas[a], 0) / days.length;
  // overview of a week or month (a few plain sentences), then one section per life area
  function periodHTML(which, days, sl, today) {
    const z = NOW.zone, now = Date.now() / 864e5 + 2440587.5, end = jdOfIso(C.addDays(days[days.length - 1].iso, 1), z);
    // the whole week or month sets its tone; the dates we point to are the ones still ahead
    const rest = days.filter(d => d.iso >= today), Pr = C.period(rest.length ? rest : days);
    const P = C.period(days), per = T.period[which], cnt = { good: 0, steady: 0, gentle: 0 }, chunks = [];
    const big = C.areaBig(sl, which === "month");
    // the month's weeks, Monday to Sunday, with a short first or last bit joined to its neighbour
    days.forEach(d => { if (!chunks.length || new Date(d.iso + "T00:00:00Z").getUTCDay() === 1) chunks.push([]); chunks[chunks.length - 1].push(d); });
    if (chunks.length > 1 && chunks[0].length < 3) chunks[1].unshift(...chunks.shift());
    if (chunks.length > 1 && chunks[chunks.length - 1].length < 3) chunks[chunks.length - 2].push(...chunks.pop());
    days.forEach(d => { cnt[d.tone === "good" ? "good" : d.tone === "gentle" ? "gentle" : "steady"]++; });
    // the overview story
    const ov = [fill(T.periodLine[P.level], { period: per })];
    const byAvg = C.AREAS.map(a => [a, avgOf(days, a)]).sort((x, y) => y[1] - x[1]);
    if (byAvg[0][1] - byAvg[byAvg.length - 1][1] > 0.2)
      ov.push(fill(T.ovFocus, { period: per, best: T.areas[byAvg[0][0]], weak: T.areas[byAvg[byAvg.length - 1][0]] }));
    let run = [], cur = [];
    rest.forEach(d => { if (d.tone === "good") { cur.push(d); if (cur.length > run.length) run = cur.slice(); } else cur = []; });
    if (run.length >= 2) ov.push(fill(T.ovRun, { from: fmtDate(run[0].iso), to: fmtDate(run[run.length - 1].iso) }));
    else {
      const sum = d => C.AREAS.reduce((t, a) => t + d.areas[a], 0);
      const top = rest.filter(d => d.tone !== "gentle").sort((x, y) => sum(y) - sum(x))[0];
      if (top) ov.push(fill(T.ovDay, { period: per, d: fmtDate(top.iso) }));
    }
    chandraSpans(now, end).forEach(s => {
      ov.push(s.from ? fill(T.ovChandra, { from: fmtWhen(s.from, z), to: fmtWhen(s.to, z) }) : fill(T.ovChandraNow, { to: fmtWhen(s.to, z) }));
    });
    const star = rest.find(d => d.starDay);
    if (star) ov.push(fill(T.ovStar, { d: fmtDate(star.iso) }));
    const sky = [];
    if (sl.Jupiter) sky.push(fill(T.ovJup, { h: ord(sl.Jupiter.house), topic: T.topic[sl.Jupiter.house], x: T.jx[sl.Jupiter.good ? "good" : "other"] }));
    if (sl.Saturn) sky.push(fill(T.ovSat, { h: ord(sl.Saturn.house), topic: T.topic[sl.Saturn.house], x: T.sx[sl.Saturn.good ? "good" : "other"] }));
    if (which === "month") sky.push(fill(T.ovSun, { h: ord(sl.Sun.house), topic: T.topic[sl.Sun.house] }));
    if (which === "month" && sl.sadeSati) sky.push(fill(T.sade, { p: { 12: 1, 1: 2, 2: 3 }[sl.sadeSati] }));
    let h = `<section class="rd-day rd-${P.level}"><p class="rd-date">${esc(which === "week" ? fill(T.weekTitle, { from: fmtDate(days[0].iso), to: fmtDate(days[days.length - 1].iso) })
        : fill(T.monthTitle, { m: N.GREG_MONTH[lang][monthDays(days[0].iso).m - 1] + " " + monthDays(days[0].iso).y }))}</p>
      <h2>${esc(T.periodTone[which][P.level])}</h2><p>${esc(ov.join(" "))}</p>
      ${sky.length ? `<p>${esc(sky.join(" "))}</p>` : ""}
      <p class="rd-small">${esc(fill(T.countLine, { n: days.length, good: cnt.good, steady: cnt.steady, gentle: cnt.gentle }))}</p></section>`;
    h += `<h3>${esc(fill(T.areasPeriod, { period: per }))}</h3><p class="rd-small">${esc(T.tapMore)}</p>`;
    // each life area: what it means, why, the best and slower days, then how it moves through the period
    C.AREAS.forEach(a => {
      const A = { level: P.areas[a].level, best: Pr.areas[a].best, gentle: Pr.areas[a].gentle };
      let body = `<p>${esc(fill(T.advice[a][A.level], { period: per }))}</p>` + bigLines(a, big);
      body += `<p>${esc(A.best.length ? fill(T.bestFor, { act: T.act[a], dates: joinDates(A.best, which === "month" ? 6 : 4) }) : fill(T.noBest, { period: per }))}</p>`;
      if (A.gentle.length) body += `<p>${esc(fill(T.slowOn, { dates: joinDates(A.gentle, which === "month" ? 6 : 4), care: T.care[a] }))}</p>`;
      if (A.best.length && A.gentle.length) body += `<p>${esc(fill(T.mixed, { period: per }))}</p>`;
      if (which === "week") {
        body += `<h4>${esc(T.dayByDay)}</h4><ul class="rd-mini">${days.map(d => { const l = C.levelOf(d.areas[a]);
          return `<li class="${pastCls(d, today).trim()}"><span>${esc(fmtDate(d.iso))}${pastTag(d.iso < today)}</span><span class="rd-badge rd-b-${l}">${esc(T.levels[l])}</span></li>`; }).join("")}</ul>`;
      } else {
        body += `<h4>${esc(T.weekByWeek)}</h4><ul class="rd-week rd-wk">${chunks.map(c => {
          const l = C.period(c).areas[a].level, top = c.slice().sort((x, y) => y.areas[a] - x.areas[a])[0];
          const extra = top && top.areas[a] >= 1 ? " " + fill(T.bestIn, { d: fmtDate(top.iso) }) : "";
          return `<li class="rd-${l}${c[c.length - 1].iso < today ? " rd-past" : ""}"><div><b>${esc(fmtDate(c[0].iso))} – ${esc(fmtDate(c[c.length - 1].iso))}${pastTag(c[c.length - 1].iso < today)}</b>
            <span class="rd-badge rd-b-${l}">${esc(T.levels[l])}</span></div><p>${esc(T.weekRow[l] + extra)}</p></li>`; }).join("")}</ul>`;
      }
      h += areaBox(a, A.level, fill(T.areaLead[a][A.level], { period: per }), body + tipHTML(a));
    });
    return h + `<div class="rd-gap"></div>`;
  }
  function dayNotes(d) {
    const z = NOW.zone, n = [];
    if (d.chandrashtamam) n.push(N.LABEL[lang].chandrashtamam);
    if (d.starDay) n.push(fill(T.starDay, { nak: N.NAKSHATRA[lang][NAT.nak] }).split(/[.।]/)[0]);
    if (d.rasiChange && d.rasiChange.house === 8) n.push(`${N.LABEL[lang].chandrashtamam} ${timeIn(d.rasiChange.at, d.iso, z)}`);
    return n;
  }
  function weekHTML(today) {
    const z = NOW.zone, days = C.days(NAT, weekStart(today), 7, NOW), now = Date.now() / 864e5 + 2440587.5;
    let h = periodHTML("week", days, C.slow(NAT, now), today);
    let rows = `<ul class="rd-week">`;
    days.forEach(d => {
      const notes = dayNotes(d), good = C.AREAS.filter(a => d.areas[a] >= 1).map(a => T.areas[a]);
      const care = C.AREAS.filter(a => d.areas[a] <= -1).map(a => T.areas[a]);
      rows += `<li class="rd-${d.tone}${pastCls(d, today)}"><div><b>${esc(fmtDate(d.iso))}${pastTag(d.iso < today)}</b><span class="rd-badge">${esc(T.tones[d.tone])}</span></div>
        <p>${esc(`${T.house(d.house)}: ${T.houseLine[d.house]}`)}</p>
        ${good.length ? `<p>${esc(fill(T.goodFor, { list: good.join(", ") }))}</p>` : ""}
        ${care.length ? `<p>${esc(fill(T.avoidFor, { list: care.join(", ") }))}</p>` : ""}
        ${notes.length ? `<p class="rd-small">${esc(notes.join(" · "))}</p>` : ""}
        <p class="rd-small">${esc(N.LABEL[lang].rahu)}: ${esc(span(d.kalam.rahu[0], d.kalam.rahu[1], z))}</p></li>`;
    });
    return h + more(T.dayByDay, rows + `</ul>`);
  }
  function monthHTML(today) {
    const z = NOW.zone, M = monthDays(today), days = C.days(NAT, M.from, M.n, NOW), now = Date.now() / 864e5 + 2440587.5;
    const end = jdOfIso(C.addDays(M.from, M.n), z), rest = days.filter(d => d.iso >= today);
    const sl = C.slow(NAT, now), R = N.RASI[lang];
    let h = periodHTML("month", days, sl, today);
    // dates to note, each with a line on what it means
    const ev = [], sum = d => C.AREAS.reduce((t, a) => t + d.areas[a], 0), row = (at, when, text) => ev.push([at, `<li><span>${esc(when)}</span>${esc(text)}</li>`]);
    rest.filter(d => d.tone === "good").sort((x, y) => sum(y) - sum(x)).slice(0, 4).forEach(d => row(d.sr, fmtDate(d.iso), T.dnGood));
    rest.filter(d => d.tone === "gentle" && !d.chandrashtamam).slice(0, 4).forEach(d => row(d.sr, fmtDate(d.iso), T.dnGentle));
    chandraSpans(now, end).forEach(s => row(s.from || now, s.from ? fmtWhen(s.from, z) : fmtDate(today), fill(T.dnChandra, { to: fmtWhen(s.to, z) })));
    rest.filter(d => d.starDay).forEach(d => row(d.sr, fmtDate(d.iso), T.dnStar));
    C.changesBetween(now, end, ["Mars", "Jupiter", "Saturn", "Rahu"]).forEach(c => {
      const hh = C.house(c.rasi, NAT.rasi);
      row(c.at, fmtDateJD(c.at, z), fill(T.dnMove, { g: graha(c.g), rasi: R[c.rasi], h: ord(hh), topic: T.topic[hh] }));
    });
    const sk = C.nextSankranti(now, Math.max(1, Math.ceil(end - now)));
    if (sk && sk.at < end) { const hh = C.house(sk.rasi, NAT.rasi); row(sk.at, fmtDateJD(sk.at, z), fill(T.dnSun, { rasi: R[sk.rasi], h: ord(hh), topic: T.topic[hh] })); }
    ev.sort((x, y) => x[0] - y[0]);
    h += more(T.dates, ev.length ? `<ul class="rd-list">${ev.map(e => e[1]).join("")}</ul>` : `<p class="rd-small">${esc(T.none)}</p>`);
    // the bigger picture
    const bigP = [];
    bigP.push(fill(T.sun, { rasi: R[sl.Sun.rasi], h: ord(sl.Sun.house), x: sl.Sun.good ? T.sunGood : T.sunOther }));
    if (sl.Jupiter) bigP.push(fill(T.jup, { rasi: R[sl.Jupiter.rasi], h: ord(sl.Jupiter.house), x: sl.Jupiter.good ? T.jupGood : T.jupOther }));
    if (sl.Saturn) bigP.push(fill(T.sat, { rasi: R[sl.Saturn.rasi], h: ord(sl.Saturn.house), x: sl.Saturn.good ? T.satGood : T.satOther }));
    if (sl.Rahu) bigP.push(fill(T.rahu, { rasi: R[sl.Rahu.rasi], rasi2: R[sl.Ketu.rasi] }));
    const da = NAT.quick ? null : C.dashaAt(NAT.dasha, now);
    if (da) bigP.push(fill(T.dasha, { maha: graha(da.maha), antar: graha(da.antar), date: fmtDateJD(da.antarTo, z) }));
    h += more(T.big, `<ul class="rd-why">${bigP.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`);
    return h;
  }

  // the remove buttons say exactly what they remove: one person (when more are saved) or everything
  function forgetHTML() {
    const f = family(), btn = (id, t) => `<button type="button" class="rd-link" id="${id}">${esc(t)}</button>`;
    if (f.length < 2) return btn("rd-forget-all", T.forget);
    return (CUR !== null && f[CUR] ? btn("rd-forget", X.removeOne.replace("{n}", () => f[CUR].label)) + " · " : "") + btn("rd-forget-all", X.removeAll);
  }
  const paidHTML = () => (DAILY_ONLY ? "" : `<section class="rd-paid"><h3>${esc(T.paidTitle)}</h3><p>${esc(T.paidText)}</p></section>`) + `
    <p class="rd-small">${forgetHTML()}</p>`;
  function forget(everyone) {
    let f = family(), name = "";
    if (!everyone && CUR !== null && f[CUR]) name = f.splice(CUR, 1)[0].label; else f = [];
    CUR = null; saveFamily(f); store.del(UNLOCK); S = null; tab = 0; blankForm(); shareWith(null); drawFamily(); saveAsBox();
    $("rd-form").hidden = false;
    $("rd-out").innerHTML = `<p class="rd-note">${esc(f.length ? X.removedOne.replace("{n}", () => name).replace("{c}", f.length) : X.removedAll)}</p>`;
  }

  function wire(today) {
    document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { tab = +b.dataset.tab; render(today); }));
    document.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => {
      S.pick = b.dataset.pick; const f = family(); if (CUR !== null && f[CUR]) { f[CUR].s = S; saveFamily(f); } show(S);
    }));
    $("rd-change").addEventListener("click", () => { fillForm(S); if (CUR !== null && family()[CUR]) $("rd-saveas").value = family()[CUR].label; shareWith(null); $("rd-form").hidden = false; $("rd-out").innerHTML = ""; $("rd-date").focus(); });
    ["rd-forget", "rd-forget-all"].forEach(id => { const el = $(id); if (el) el.addEventListener("click", () => forget(id === "rd-forget-all")); });
    const ad = $("rd-ad");
    if (ad) ad.addEventListener("click", () => {
      // SAMPLE ONLY: here the live page would show a rewarded ad (for example Google AdSense
      // Offerwall) and open the reading when the ad network says it was watched.
      ad.disabled = true; const box = $("rd-adbox"); box.hidden = false; let n = AD_SECONDS;
      const tick = () => {
        box.textContent = fill(T.adPlaying, { n });
        if (n-- <= 0) { const u = store.get(UNLOCK) || {}; u[ad.dataset.which] = today; store.set(UNLOCK, u); render(today); return; }
        setTimeout(tick, 1000);
      };
      tick();
    });
  }

  // ------------------------------------------------------------------ start
  // the two ways in: pick rasi and star, or give birth details
  function setMode(m) {
    MODE = m;
    document.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.mode === m)));
    $("rd-quick").hidden = m !== "quick"; $("rd-birthbox").hidden = m !== "birth";
  }
  function pickRasi(r) {
    QR = r; QN = null;
    document.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.r === r)));
    const stars = [];   // the stars (with padas) that fall in this rasi: 9 padas of 3°20'
    for (let q = r * 9; q < r * 9 + 9; q++) { const k = Math.floor(q / 4), last = stars[stars.length - 1]; if (last && last.k === k) last.p.push(q % 4 + 1); else stars.push({ k, p: [q % 4 + 1] }); }
    $("rd-stars").innerHTML = stars.map(x => `<button type="button" class="rd-chip" data-k="${x.k}" aria-pressed="false"><b>${esc(N.NAKSHATRA[lang][x.k])}</b>
      <small>${esc(x.p.length === 4 ? T.allPadas : fill(T.padasOf, { p: x.p.join(", ") }))}</small></button>`).join("");
    $("rd-starlbl").hidden = false;
    document.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => pickStar(+b.dataset.k)));
  }
  function pickStar(k) {
    QN = k;
    document.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.k === k)));
  }
  function buildQuick() {
    $("rd-rasis").innerHTML = N.RASI[lang].map((n, r) => `<button type="button" class="rd-chip" data-r="${r}" aria-pressed="false"><b>${esc(n)}</b>`
      + (lang === "en" ? "" : `<small>${esc(N.RASI.en[r])}</small>`) + `</button>`).join("");
    document.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => pickRasi(+b.dataset.r)));
    document.querySelectorAll("[data-mode]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
    setMode("quick");
  }

  function start() {
    buildQuick();
    // family pills above the form, and "Save as" under the remember tick
    $("rd-form").insertAdjacentHTML("beforebegin", `<div class="rd-family" id="rd-family" role="group" aria-label="${esc(X.family)}" hidden></div>`);
    $("rd-remember").parentNode.insertAdjacentHTML("afterend", `<label id="rd-saveaswrap" hidden>${esc(X.saveAs)}<input type="text" id="rd-saveas" list="rd-whos" maxlength="20" autocomplete="off"></label><datalist id="rd-whos"></datalist>`);
    $("rd-remember").addEventListener("change", saveAsBox);
    $("rd-unknown").addEventListener("change", e => { $("rd-time").disabled = e.target.checked; });
    // The button is a plain button with its own click, so it also works where a page may not
    // submit forms (for example inside an embedded preview). Enter in a field does the same.
    const go = e => {
      if (e) e.preventDefault();
      if (!READY) { $("rd-out").innerHTML = `<p class="rd-note">${esc(T.loading)}</p>`; return; }
      const r = readForm();
      if (r.err) { $("rd-out").innerHTML = `<p class="rd-warn">${r.html || esc(r.err)}</p>`; return; }
      keep(r);
      tab = 0; show(r);
    };
    $("rd-go").addEventListener("click", go);
    // say straight away when a typed town is not in the list
    ["rd-born", "rd-now"].forEach(id => $(id).addEventListener("change", () => { const v = $(id).value; fieldNote(id, !norm(v) || findPlace(v) ? "" : townProblem(id)); }));
    $("rd-form").addEventListener("submit", go);
    $("rd-form").addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.tagName === "INPUT" && e.target.type !== "checkbox") go(e); });
    const def = placeByName[DEFAULT_TOWN];
    if (def) { $("rd-born").value = def.label; $("rd-now").value = def.label; }
    READY = true; $("rd-go").disabled = false;
    // links from the rasi and nakshatra pages: /readings/?r=5&k=12 opens with that rasi (and star) already picked
    try {
      const q = new URLSearchParams(location.search), r = q.get("r"), k = q.get("k");
      let R0 = r !== null && /^\d+$/.test(r) && +r < 12 ? +r : null, K0 = k !== null && /^\d+$/.test(k) && +k < 27 ? +k : null;
      if (R0 === null && K0 !== null && Math.floor(K0 * 4 / 9) === Math.floor((K0 * 4 + 3) / 9)) R0 = Math.floor(K0 * 4 / 9);   // star in one rasi only
      if (R0 !== null) { setMode("quick"); pickRasi(R0); if (K0 !== null && Math.floor(K0 * 4 / 9) <= R0 && R0 <= Math.floor((K0 * 4 + 3) / 9)) pickStar(K0); }
      if (R0 !== null || K0 !== null) { drawFamily(); return; }   // let the visitor confirm the town and tap the button
    } catch (e) { /* old browser: ignore */ }
    const f = family(), last = JSON.stringify(store.get(KEY));
    let i = f.findIndex(p => JSON.stringify(p.s) === last); if (i < 0) i = 0;
    const saved = f[i] && f[i].s;
    if (saved && saved.v === 1 && placeByName[saved.now] && (saved.mode === "quick" || placeByName[saved.born])) { CUR = i; show(saved); }
    drawFamily();
  }
  const get = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  Promise.all([get(BASE + "/data/names.json"), get(BASE + "/data/readings/cities.json"), get(BASE + "/data/readings/words.json")])
    .then(([n, cities, words]) => { N = n; WORDS = words; Object.entries({"PURNIMA": "ಹುಣ್ಣಿಮೆ", "AMAVASYA": "ಅಮಾವಾಸ್ಯೆ", "TITHI": ["ಪಾಡ್ಯ", "ಬಿದಿಗೆ", "ತದಿಗೆ", "ಚೌತಿ", "ಪಂಚಮಿ", "ಷಷ್ಠಿ", "ಸಪ್ತಮಿ", "ಅಷ್ಟಮಿ", "ನವಮಿ", "ದಶಮಿ", "ಏಕಾದಶಿ", "ದ್ವಾದಶಿ", "ತ್ರಯೋದಶಿ", "ಚತುರ್ದಶಿ"], "PAKSHA": ["ಶುಕ್ಲ ಪಕ್ಷ", "ಕೃಷ್ಣ ಪಕ್ಷ"], "RASI": ["ಮೇಷ", "ವೃಷಭ", "ಮಿಥುನ", "ಕರ್ಕಾಟಕ", "ಸಿಂಹ", "ಕನ್ಯಾ", "ತುಲಾ", "ವೃಶ್ಚಿಕ", "ಧನು", "ಮಕರ", "ಕುಂಭ", "ಮೀನ"], "NAKSHATRA": ["ಅಶ್ವಿನಿ", "ಭರಣಿ", "ಕೃತ್ತಿಕಾ", "ರೋಹಿಣಿ", "ಮೃಗಶಿರ", "ಆರಿದ್ರಾ", "ಪುನರ್ವಸು", "ಪುಷ್ಯ", "ಆಶ್ಲೇಷ", "ಮಖಾ", "ಪೂರ್ವ ಫಲ್ಗುಣಿ", "ಉತ್ತರ ಫಲ್ಗುಣಿ", "ಹಸ್ತ", "ಚಿತ್ರಾ", "ಸ್ವಾತಿ", "ವಿಶಾಖಾ", "ಅನುರಾಧಾ", "ಜ್ಯೇಷ್ಠಾ", "ಮೂಲಾ", "ಪೂರ್ವಾಷಾಢ", "ಉತ್ತರಾಷಾಢ", "ಶ್ರವಣ", "ಧನಿಷ್ಠಾ", "ಶತಭಿಷಾ", "ಪೂರ್ವಭಾದ್ರ", "ಉತ್ತರಾಭಾದ್ರ", "ರೇವತಿ"], "VAARA": ["ಭಾನುವಾರ", "ಸೋಮವಾರ", "ಮಂಗಳವಾರ", "ಬುಧವಾರ", "ಗುರುವಾರ", "ಶುಕ್ರವಾರ", "ಶನಿವಾರ"], "YOGA": ["ವಿಷ್ಕಂಭ", "ಪ್ರೀತಿ", "ಆಯುಷ್ಮಾನ್", "ಸೌಭಾಗ್ಯ", "ಶೋಭನ", "ಅತಿಗಂಡ", "ಸುಕರ್ಮ", "ಧೃತಿ", "ಶೂಲ", "ಗಂಡ", "ವೃದ್ಧಿ", "ಧ್ರುವ", "ವ್ಯಾಘಾತ", "ಹರ್ಷಣ", "ವಜ್ರ", "ಸಿದ್ಧಿ", "ವ್ಯತೀಪಾತ", "ವರಿಯಾನ್", "ಪರಿಘ", "ಶಿವ", "ಸಿದ್ಧ", "ಸಾಧ್ಯ", "ಶುಭ", "ಶುಕ್ಲ", "ಬ್ರಹ್ಮ", "ಐಂದ್ರ", "ವೈಧೃತಿ"], "KARANA": ["ಬವ", "ಬಾಲವ", "ಕೌಲವ", "ತೈತಿಲ", "ಗರಜ", "ವಣಿಜ", "ವಿಷ್ಟಿ", "ಶಕುನಿ", "ಚತುಷ್ಪಾದ", "ನಾಗವಾನ್", "ಕಿಂಸ್ತುಘ್ನ"], "GREG_MONTH": ["ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"], "LABEL": {"tithi": "ತಿಥಿ", "nakshatra": "ನಕ್ಷತ್ರ", "yoga": "ಯೋಗ", "karana": "ಕರಣ", "rahu": "ರಾಹು ಕಾಲ", "yama": "ಯಮಗಂಡ", "gulika": "ಗುಳಿಕ ಕಾಲ", "abhijit": "ಅಭಿಜಿತ್ ಮುಹೂರ್ತ", "amrita": "ಅಮೃತ ಕಾಲ", "durmuhurtham": "ದುರ್ಮುಹೂರ್ತ", "varjyam": "ವರ್ಜ್ಯ", "sunrise": "ಸೂರ್ಯೋದಯ", "sunset": "ಸೂರ್ಯಾಸ್ತ", "good": "ಶುಭ ಸಮಯ", "avoid": "ಅಶುಭ ಸಮಯಗಳು", "until": "ವರೆಗೆ", "then": "", "join": "panchangika.in/kn", "samvatsara": "", "masa": "ಮಾಸ", "chandrashtamam": "ಚಂದ್ರಾಷ್ಟಮ"}}).forEach(([k, v]) => { N[k] = Object.assign({}, N[k], { kn: v }); }); WORDS.GRAHA.kn = {"Sun": "ಸೂರ್ಯ", "Moon": "ಚಂದ್ರ", "Mars": "ಮಂಗಳ", "Mercury": "ಬುಧ", "Jupiter": "ಗುರು", "Venus": "ಶುಕ್ರ", "Saturn": "ಶನಿ", "Rahu": "ರಾಹು", "Ketu": "ಕೇತು", "Lagna": "ಲಗ್ನ"}; WORDS.REMEDY.kn = {"Sun": ["aditya-hrudayam", "ಆದಿತ್ಯ ಹೃದಯಂ, ಬೆಳಿಗ್ಗೆ ಸೂರ್ಯನಿಗೆ ಅರ್ಘ್ಯ"], "Moon": ["lingashtakam", "ಲಿಂಗಾಷ್ಟಕಂ, ಸೋಮವಾರ ಶಿವನ ಪೂಜೆ"], "Mars": ["hanuman-chalisa", "ಹನುಮಾನ್ ಚಾಲೀಸಾ, ಮಂಗಳವಾರ ಸುಬ್ರಹ್ಮಣ್ಯ ಪೂಜೆ"], "Mercury": ["achyutashtakam", "ಅಚ್ಯುತಾಷ್ಟಕಂ, ಬುಧವಾರ ವಿಷ್ಣು ಪೂಜೆ"], "Jupiter": ["dakshinamurthy-stotram", "ಗುರುವಾರ ದಕ್ಷಿಣಾಮೂರ್ತಿ ಸ್ತೋತ್ರ"], "Venus": ["mahalakshmi-ashtakam", "ಶುಕ್ರವಾರ ಮಹಾಲಕ್ಷ್ಮಿ ಅಷ್ಟಕಂ"], "Saturn": ["hanuman-chalisa", "ಹನುಮಾನ್ ಚಾಲೀಸಾ, ಶನಿವಾರ ಎಳ್ಳೆಣ್ಣೆ ದೀಪ"], "Rahu": ["ya-devi-sarvabhuteshu", "ಯಾ ದೇವೀ ಸರ್ವಭೂತೇಷು, ದುರ್ಗಾ ದೇವಿಯ ಪೂಜೆ"], "Ketu": ["ganesha-pancharatnam", "ಗಣೇಶ ಪಂಚರತ್ನಂ, ಗಣೇಶನ ಪೂಜೆ"], "sadesati": ["hanuman-chalisa", "ಹನುಮಾನ್ ಚಾಲೀಸಾ, ಶನಿವಾರ ಎಳ್ಳೆಣ್ಣೆ ದೀಪ"], "kuja": ["hanuman-chalisa", "ಹನುಮಾನ್ ಚಾಲೀಸಾ, ಮಂಗಳವಾರ ಸುಬ್ರಹ್ಮಣ್ಯ ಪೂಜೆ"], "navagraha": ["navagraha-stotram", "ನವಗ್ರಹ ಸ್ತೋತ್ರ"]}; WORDS.STOTRAM_PREFIX.kn = "/kn"; const KT = {"bengaluru": "ಬೆಂಗಳೂರು", "mysuru": "ಮೈಸೂರು", "hubballi": "ಹುಬ್ಬಳ್ಳಿ", "mangaluru": "ಮಂಗಳೂರು", "belagavi": "ಬೆಳಗಾವಿ", "kalaburagi": "ಕಲಬುರಗಿ", "davangere": "ದಾವಣಗೆರೆ", "ballari": "ಬಳ್ಳಾರಿ", "vijayapura": "ವಿಜಯಪುರ", "shivamogga": "ಶಿವಮೊಗ್ಗ", "tumakuru": "ತುಮಕೂರು", "raichur": "ರಾಯಚೂರು", "bidar": "ಬೀದರ್", "udupi": "ಉಡುಪಿ", "hassan": "ಹಾಸನ", "chikkamagaluru": "ಚಿಕ್ಕಮಗಳೂರು"}; window.PKKT = {"vijayawada":"ವಿಜಯವಾಡ","visakhapatnam":"ವಿಶಾಖಪಟ್ಟಣ","guntur":"ಗುಂಟೂರು","nellore":"ನೆಲ್ಲೂರು","kurnool":"ಕರ್ನೂಲು","kakinada":"ಕಾಕಿನಾಡ","rajamahendravaram":"ರಾಜಮಹೇಂದ್ರವರಂ","kadapa":"ಕಡಪ","tirupati":"ತಿರುಪತಿ","anantapur":"ಅನಂತಪುರ","vizianagaram":"ವಿಜಯನಗರಂ","eluru":"ಏಲೂರು","nandyal":"ನಂದ್ಯಾಲ","ongole":"ಒಂಗೋಲು","machilipatnam":"ಮಚಲಿಪಟ್ಟಣ","adoni":"ಆದವಾನಿ","madanapalle":"ಮದನಪಲ್ಲಿ","proddatur":"ಪ್ರೊದ್ದುಟೂರು","tenali":"ತೆನಾಲಿ","chittoor":"ಚಿತ್ತೂರು","hindupur":"ಹಿಂದೂಪುರ","bhimavaram":"ಭೀಮವರಂ","srikakulam":"ಶ್ರೀಕಾಕುಳಂ","guntakal":"ಗುಂತಕಲ್","dharmavaram":"ಧರ್ಮವರಂ","gudivada":"ಗುಡಿವಾಡ","narasaraopet":"ನರಸರಾವುಪೇಟೆ","tadepalligudem":"ತಾಡೇಪಲ್ಲಿಗೂಡೆಂ","tadpatri":"ತಾಡಿಪತ್ರಿ","mangalagiri":"ಮಂಗಳಗಿರಿ","amaravati":"ಅಮರಾವತಿ","chilakalurupet":"ಚಿಲಕಲೂರಿಪೇಟೆ","emmiganur":"ಎಮ್ಮಿಗನೂರು","chirala":"ಚೀರಾಲ","rayachoti":"ರಾಯಚೋಟಿ","kavali":"ಕಾವಲಿ","kadiri":"ಕದಿರಿ","anakapalle":"ಅನಕಾಪಲ್ಲಿ","palakollu":"ಪಾಲಕೊಲ್ಲು","srikalahasti":"ಶ್ರೀಕಾಳಹಸ್ತಿ","tanuku":"ತಣುಕು","gudur":"ಗೂಡೂರು","markapur":"ಮಾರ್ಕಾಪುರಂ","bapatla":"ಬಾಪಟ್ಲ","badvel":"ಬದ್ವೇಲು","attili":"ಅತ್ತಿಲಿ","palasa":"ಪಲಾಸ","pulivendla":"ಪುಲಿವೆಂದುಲ","piduguralla":"ಪಿಡುಗುರಾಳ್ಳ","vinukonda":"ವಿನುಕೊಂಡ","nagari":"ನಗರಿ","rayadurg":"ರಾಯದುರ್ಗ","ponnur":"ಪೊನ್ನೂರು","narasapur":"ನರಸಾಪುರಂ","dhone":"ಡೋನ್","nuzvid":"ನೂಜಿವೀಡು","macherla":"ಮಾಚರ್ಲ","kandukur":"ಕಂದುಕೂರು","samalkot":"ಸಾಮರ್ಲಕೋಟ","bobbili":"ಬೊಬ್ಬಿಲಿ","sattenapalle":"ಸತ್ತೆನಪಲ್ಲಿ","mandapeta":"ಮಂಡಪೇಟೆ","yanam":"ಯಾನಾಂ","bhimunipatnam":"ಭೀಮುನಿಪಟ್ಟಣಂ","pithapuram":"ಪಿಠಾಪುರಂ","punganuru":"ಪುಂಗನೂರು","puttur":"ಪುತ್ತೂರು","rajampet":"ರಾಜಂಪೇಟೆ","palmaner":"ಪಲಮನೇರು","parvatipuram":"ಪಾರ್ವತೀಪುರಂ","jaggaiahpet":"ಜಗ್ಗಯ್ಯಪೇಟೆ","tuni":"ತುನಿ","amalapuram":"ಅಮಲಾಪುರಂ","venkatagiri":"ವೆಂಕಟಗಿರಿ","repalle":"ರೇಪಲ್ಲೆ","salur":"ಸಾಲೂರು","gooty":"ಗುತ್ತಿ","jammalamadugu":"ಜಮ್ಮಲಮಡುಗು","naidupeta":"ನಾಯುಡುಪೇಟೆ","nandikotkur":"ನಂದಿಕೊಟ್ಕೂರು","nidadavole":"ನಿಡದವೋಲು","polavaram":"ಪೋಲವರಂ","ramachandrapuram":"ರಾಮಚಂದ್ರಪುರಂ","rajam":"ರಾಜಾಂ","pileru":"ಪೀಲೇರು","akividu":"ಆಕಿವೀಡು","amudalavalasa":"ಆಮುದಾಲವಲಸ","betamcherla":"ಬೇತಂಚೆರ್ಲ","kondapalle":"ಕೊಂಡಪಲ್ಲಿ","nandigama":"ನಂದಿಗಾಮ","sullurpeta":"ಸುಳ್ಳೂರುಪೇಟೆ","kanigiri":"ಕನಿಗಿರಿ","vuyyuru":"ಉಯ್ಯೂರು","ichchapuram":"ಇಚ್ಛಾಪುರಂ","uravakonda":"ಉರವಕೊಂಡ","giddalur":"ಗಿದ್ದಲೂರು","atmakur":"ಆತ್ಮಕೂರು","narsipatnam":"ನರ್ಸೀಪಟ್ಟಣಂ","darsi":"ದರ್ಶಿ","erraguntla":"ಎರ್ರಗುಂಟ್ಲ","podili":"ಪೊದಿಲಿ","guwahati":"ಗುವಾಹಟಿ","chandigarh":"ಚಂಡೀಗಢ","delhi":"ದೆಹಲಿ","ahmedabad":"ಅಹಮದಾಬಾದ್","surat":"ಸೂರತ್","vadodara":"ವಡೋದರಾ","rajkot":"ರಾಜ್‌ಕೋಟ್","bhavnagar":"ಭಾವ್‌ನಗರ","jamnagar":"ಜಾಮ್‌ನಗರ","bilimora":"ಬಿಲಿಮೋರಾ","junagadh":"ಜುನಾಗಢ","gandhinagar":"ಗಾಂಧಿನಗರ","faridabad":"ಫರೀದಾಬಾದ್","gurugram":"ಗುರುಗ್ರಾಮ","rohtak":"ರೋಹ್‌ತಕ್","hisar":"ಹಿಸಾರ್","karnal":"ಕರ್ನಾಲ್","panipat":"ಪಾನಿಪತ್","sonipat":"ಸೋನಿಪತ್","srinagar":"ಶ್ರೀನಗರ","jammu":"ಜಮ್ಮೂ","kochi":"ಕೊಚ್ಚಿ","thiruvananthapuram":"ತಿರುವನಂತಪುರ","kozhikode":"ಕೋಯಿಕ್ಕೋಡ್ (ಕಲ್ಲಿಕೋಟೆ)","kollam":"ಕೊಲ್ಲಂ","thrissur":"ತ್ರಿಶೂರ್","alappuzha":"ಆಲಪ್ಪುಳ","palakkad":"ಪಾಲಕ್ಕಾಡ್","kanhangad":"ಕಾನ್ಹಂಗಾಡ್","ponnani":"ಪೊನ್ನಾನಿ","malappuram":"ಮಲಪ್ಪುರಂ","thalassery":"ತಲಶ್ಶೇರಿ","neyyattinkara":"ನೆಯ್ಯಾಟ್ಟಿಂಕರ","mumbai":"ಮುಂಬೈ","pune":"ಪುಣೆ","navi-mumbai":"ನವಿ ಮುಂಬೈ","nagpur":"ನಾಗಪುರ","thane":"ಠಾಣೆ","pimpri-chinchwad":"ಪಿಂಪ್ರಿ-ಚಿಂಚ್‌ವಾಡ್","nashik":"ನಾಸಿಕ್","kalyan":"ಕಲ್ಯಾಣ್","virar":"ವಿರಾರ್","aurangabad":"ಛತ್ರಪತಿ ಸಂಭಾಜಿನಗರ (ಔರಂಗಾಬಾದ್)","solapur":"ಸೊಲ್ಲಾಪುರ","bhayandar":"ಭಾಯಂದರ್","amravati":"ಅಮರಾವತಿ (ಮಹಾರಾಷ್ಟ್ರ)","sangli":"ಸಾಂಗ್ಲಿ","nanded":"ನಾಂದೇಡ್","kolhapur":"ಕೊಲ್ಹಾಪುರ","malegaon":"ಮಾಲೇಗಾವ್","jalgaon":"ಜಲ್‌ಗಾವ್","akola":"ಅಕೋಲಾ","latur":"ಲಾತೂರ್","dhule":"ಧೂಲೇ","ahilyanagar":"ಅಹಿಲ್ಯಾನಗರ","chandrapur":"ಚಂದ್ರಪುರ","parbhani":"ಪರ್ಭಣಿ","ichalkaranji":"ಇಚಲ್‌ಕರಂಜಿ","jalna":"ಜಾಲ್ನಾ","imphal":"ಇಂಫಾಲ್","bengaluru":"ಬೆಂಗಳೂರು","hubballi":"ಹುಬ್ಬಳ್ಳಿ","mysuru":"ಮೈಸೂರು","kalaburagi":"ಕಲಬುರಗಿ","mangaluru":"ಮಂಗಳೂರು","belagavi":"ಬೆಳಗಾವಿ","davangere":"ದಾವಣಗೆರೆ","ballari":"ಬಳ್ಳಾರಿ","vijayapura":"ವಿಜಯಪುರ","shivamogga":"ಶಿವಮೊಗ್ಗ","tumakuru":"ತುಮಕೂರು","raichur":"ರಾಯಚೂರು","bidar":"ಬೀದರ್","hosapete":"ಹೊಸಪೇಟೆ","gadag":"ಗದಗ","udupi":"ಉಡುಪಿ","bhadravati":"ಭದ್ರಾವತಿ","kolar-gold-fields":"ಕೆಜಿಎಫ್","hassan":"ಹಾಸನ","chitradurga":"ಚಿತ್ರದುರ್ಗ","kolar":"ಕೋಲಾರ","mandya":"ಮಂಡ್ಯ","chikkamagaluru":"ಚಿಕ್ಕಮಗಳೂರು","gangavathi":"ಗಂಗಾವತಿ","bagalkot":"ಬಾಗಲಕೋಟೆ","ranebennur":"ರಾಣೆಬೆನ್ನೂರು","ramanagara":"ರಾಮನಗರ","doddaballapura":"ದೊಡ್ಡಬಳ್ಳಾಪುರ","harihar":"ಹರಿಹರ","nabarangpur":"ನಬರಂಗ್‌ಪುರ","bhubaneswar":"ಭುವನೇಶ್ವರ","cuttack":"ಕಟಕ್","brahmapur":"ಬ್ರಹ್ಮಪುರ (ಬೆರ್ಹಾಂಪುರ)","rourkela":"ರೂರ್ಕೆಲಾ","puducherry":"ಪುದುಚೇರಿ","karaikal":"ಕಾರೈಕ್ಕಾಲ್","ludhiana":"ಲೂಧಿಯಾನಾ","amritsar":"ಅಮೃತ್‌ಸರ್","jalandhar":"ಜಲಂಧರ್","patiala":"ಪಾಟಿಯಾಲಾ","bathinda":"ಭಟಿಂಡಾ","jaipur":"ಜೈಪುರ","jodhpur":"ಜೋಧ್‌ಪುರ","kota":"ಕೋಟಾ","bikaner":"ಬಿಕಾನೇರ್","ajmer":"ಅಜ್ಮೀರ್","udaipur":"ಉದಯ್‌ಪುರ","bhilwara":"ಭೀಲ್ವಾರಾ","alwar":"ಅಲ್ವಾರ್","bharatpur":"ಭರತ್‌ಪುರ","chennai":"ಚೆನ್ನೈ","coimbatore":"ಕೊಯಮತ್ತೂರು","kallakurichi":"ಕಳ್ಳಕುರಿಚ್ಚಿ","madurai":"ಮಧುರೈ","tirunelveli":"ತಿರುನೆಲ್ವೇಲಿ","theni":"ತೇನಿ","tiruchirappalli":"ತಿರುಚಿರಾಪಳ್ಳಿ","tiruppur":"ತಿರುಪ್ಪೂರ್","salem":"ಸೇಲಂ","erode":"ಈರೋಡ್","vellore":"ವೆಲ್ಲೂರು","thoothukudi":"ತೂತುಕುಡಿ","dindigul":"ದಿಂಡಿಗಲ್","thanjavur":"ತಂಜಾವೂರು","ranipet":"ರಾಣಿಪೇಟೆ","sivakasi":"ಶಿವಕಾಶಿ","karur":"ಕರೂರ್","ooty":"ಊಟಿ","hosur":"ಹೊಸೂರು","nagercoil":"ನಾಗರ್‌ಕೋಯಿಲ್","kanchipuram":"ಕಾಂಚಿಪುರಂ","karaikudi":"ಕಾರೈಕುಡಿ","neyveli":"ನೆಯ್‌ವೇಲಿ","cuddalore":"ಕಡಲೂರು","kumbakonam":"ಕುಂಭಕೋಣಂ","tiruvannamalai":"ತಿರುವಣ್ಣಾಮಲೈ","rajapalayam":"ರಾಜಪಾಳಯಂ","pudukkottai":"ಪುದುಕ್ಕೋಟ್ಟೈ","ambur":"ಆಂಬೂರ್","nagapattinam":"ನಾಗಪಟ್ಟಿನಂ","villupuram":"ವಿಲ್ಲುಪುರಂ","paramagudi":"ಪರಮಕ್ಕುಡಿ","tiruchengode":"ತಿರುಚೆಂಗೋಡು","vaniyambadi":"ವಾಣಿಯಂಬಾಡಿ","kovilpatti":"ಕೋವಿಲ್‌ಪಟ್ಟಿ","gudiyatham":"ಗುಡಿಯಾತ್ತಂ","kadayanallur":"ಕಡಯನಲ್ಲೂರ್","valparai":"ವಾಲ್ಪಾರೈ","pollachi":"ಪೊಲ್ಲಾಚ್ಚಿ","aruppukkottai":"ಅರುಪ್ಪುಕ್ಕೋಟ್ಟೈ","mayiladuthurai":"ಮಯಿಲಾಡುತುರೈ","maraimalainagar":"ಮರೈಮಲೈನಗರ್","arakkonam":"ಅರಕ್ಕೋಣಂ","bodinayakanur":"ಬೋಡಿನಾಯಕನೂರ್","srivilliputhur":"ಶ್ರೀವಿಲ್ಲಿಪುತ್ತೂರು","virudhachalam":"ವೃದ್ಧಾಚಲಂ","virudunagar":"ವಿರುದುನಗರ್","pattukkottai":"ಪಟ್ಟುಕ್ಕೋಟ್ಟೈ","tindivanam":"ತಿಂಡಿವನಂ","dharapuram":"ಧಾರಾಪುರಂ","krishnagiri":"ಕೃಷ್ಣಗಿರಿ","tenkasi":"ತೆನ್‌ಕಾಶಿ","palani":"ಪಳನಿ","mettupalayam":"ಮೇಟ್ಟುಪಾಳಯಂ","dharmapuri":"ಧರ್ಮಪುರಿ","cumbum":"ಕಂಬಂ","mannargudi":"ಮನ್ನಾರ್‌ಗುಡಿ","puliyankudi":"ಪುಳಿಯಂಕುಡಿ","chengalpattu":"ಚೆಂಗಲ್ಪಟ್ಟು","ramanathapuram":"ರಾಮನಾಥಪುರಂ","tirupattur":"ತಿರುಪ್ಪತ್ತೂರ್","arni":"ಆರಣಿ","chidambaram":"ಚಿದಂಬರಂ","attur":"ಆತ್ತೂರ್","udumalaipettai":"ಉಡುಮಲೈಪೇಟ್ಟೈ","panruti":"ಪಣ್ರುಟ್ಟಿ","gobichettipalayam":"ಗೋಬಿಚೆಟ್ಟಿಪಾಳಯಂ","thiruvarur":"ತಿರುವಾರೂರ್","sankarankovil":"ಶಂಕರನ್‌ಕೋವಿಲ್","mettur":"ಮೇಟ್ಟೂರ್","tiruvallur":"ತಿರುವಳ್ಳೂರ್","namakkal":"ನಾಮಕ್ಕಲ್","edappadi":"ಎಡಪ್ಪಾಡಿ","devakottai":"ದೇವಕೋಟ್ಟೈ","pernambut":"ಪೇರ್ನಾಂಬಟ್","tirumangalam":"ತಿರುಮಂಗಳಂ","rasipuram":"ರಾಸಿಪುರಂ","perambalur":"ಪೆರಂಬಲೂರ್","gudalur":"ಗೂಡಲೂರ್","vikramasingapuram":"ವಿಕ್ರಮಸಿಂಗಪುರಂ","nellikkuppam":"ನೆಲ್ಲಿಕುಪ್ಪಂ","coonoor":"ಕೂನೂರ್","rameswaram":"ರಾಮೇಶ್ವರಂ","thiruthani":"ತಿರುತ್ತಣಿ","periyakulam":"ಪೆರಿಯಕುಳಂ","sivaganga":"ಶಿವಗಂಗ","chinnamanur":"ಚಿನ್ನಮನೂರ್","palladam":"ಪಲ್ಲಡಂ","jolarpettai":"ಜೋಲಾರ್‌ಪೇಟ್ಟೈ","aranthangi":"ಅರಂತಾಂಗಿ","kayalpatnam":"ಕಾಯಲ್‌ಪಟ್ಟಿನಂ","manapparai":"ಮನಪ್ಪಾರೈ","melur":"ಮೇಲೂರ್","kurinjipadi":"ಕುರಿಂಜಿಪ್ಪಾಡಿ","kollemcode":"ಕೊಲ್ಲಂಕೋಡು","kilakarai":"ಕೀಳಕ್ಕರೈ","sathyamangalam":"ಸತ್ಯಮಂಗಳಂ","cheyyar":"ಚೆಯ್ಯಾರ್","kodaikanal":"ಕೊಡೈಕೆನಾಲ್","surandai":"ಸುರಂಡೈ","usilampatti":"ಉಸಿಲಂಪಟ್ಟಿ","sirkazhi":"ಸೀರ್ಕಾಳಿ","vedaranyam":"ವೇದಾರಣ್ಯಂ","jayankondam":"ಜಯಂಕೊಂಡಂ","thuraiyur":"ತುರೈಯೂರ್","manamadurai":"ಮಾನಾಮದುರೈ","tiruchendur":"ತಿರುಚೆಂದೂರ್","kangayam":"ಕಾಂಗೇಯಂ","sattur":"ಸಾತ್ತೂರ್","vandavasi":"ವಂದವಾಸಿ","adirampattinam":"ಅದಿರಾಂಪಟ್ಟಿನಂ","ponneri":"ಪೊನ್ನೇರಿ","pamban":"ಪಾಂಬನ್","kalakkad":"ಕಲಕ್ಕಾಡ್","sholinghur":"ಷೋಳಿಂಗೂರ್","madurantakam":"ಮದುರಾಂತಕಂ","tirukkoyilur":"ತಿರುಕ್ಕೋಯಿಲೂರ್","musiri":"ಮುಸಿರಿ","oddanchathiram":"ಒಟ್ಟನ್‌ಚತ್ರಂ","agartala":"ಅಗರ್ತಲಾ","kolkata":"ಕೋಲ್ಕತ್ತಾ","durgapur":"ದುರ್ಗಾಪುರ","siliguri":"ಸಿಲಿಗುರಿ","asansol":"ಅಸನ್‌ಸೋಲ್","bardhaman":"ಬರ್ಧಮಾನ್","aizawl":"ಐಜಾಲ್","patna":"ಪಾಟ್ನಾ","gaya":"ಗಯಾ","bhagalpur":"ಭಾಗಲ್‌ಪುರ","muzaffarpur":"ಮುಜಫರ್‌ಪುರ","bihar-sharif":"ಬಿಹಾರ್ ಷರೀಫ್","darbhanga":"ದರ್ಭಂಗಾ","purnia":"ಪೂರ್ಣಿಯಾ","arrah":"ಆರಾ","begusarai":"ಬೆಗುಸರಾಯ್","indore":"ಇಂಡೋರ್","bhopal":"ಭೋಪಾಲ್","jabalpur":"ಜಬಲ್‌ಪುರ","gwalior":"ಗ್ವಾಲಿಯರ್","ujjain":"ಉಜ್ಜಯಿನಿ","dewas":"ದೇವಾಸ್","satna":"ಸತ್ನಾ","sagar":"ಸಾಗರ್","ratlam":"ರತ್ಲಾಂ","kanpur":"ಕಾನ್ಪುರ","lucknow":"ಲಕ್ನೋ","agra":"ಆಗ್ರಾ","meerut":"ಮೀರಟ್","ghaziabad":"ಘಜಿಯಾಬಾದ್","varanasi":"ವಾರಣಾಸಿ","prayagraj":"ಪ್ರಯಾಗ್‌ರಾಜ್","aligarh":"ಅಲೀಗಢ","bareilly":"ಬರೇಲಿ","moradabad":"ಮೊರಾದಾಬಾದ್","gorakhpur":"ಗೋರಖ್‌ಪುರ","saharanpur":"ಸಹಾರನ್‌ಪುರ","jhansi":"ಝಾನ್ಸಿ","muzaffarnagar":"ಮುಜಫರ್‌ನಗರ","mathura":"ಮಥುರಾ","shahjahanpur":"ಷಾಜಹಾನ್‌ಪುರ","firozabad":"ಫಿರೋಜಾಬಾದ್","rampur":"ರಾಂಪುರ","noida":"ನೋಯಿಡಾ","etawah":"ಇಟಾವಾ","raipur":"ರಾಯ್‌ಪುರ","bhilai":"ಭಿಲಾಯ್","korba":"ಕೋರ್ಬಾ","bilaspur":"ಬಿಲಾಸ್‌ಪುರ","durg":"ದುರ್ಗ್","jamshedpur":"ಜಂಷೆಡ್‌ಪುರ","dhanbad":"ಧನ್‌ಬಾದ್","ranchi":"ರಾಂಚಿ","bokaro":"ಬೊಕಾರೋ","dehradun":"ಡೆಹ್ರಾಡೂನ್","hyderabad":"ಹೈದರಾಬಾದ್","warangal":"ವರಂಗಲ್","ramagundam":"ರಾಮಗುಂಡಂ","nizamabad":"ನಿಜಾಮಾಬಾದ್","mulugu":"ಮುಲುಗು","karimnagar":"ಕರೀಂನಗರ್","secunderabad":"ಸಿಕಂದರಾಬಾದ್","khammam":"ಖಮ್ಮಂ","mahabubnagar":"ಮಹಬೂಬ್‌ನಗರ್","nalgonda":"ನಲ್ಗೊಂಡ","adilabad":"ಆದಿಲಾಬಾದ್","suryapet":"ಸೂರ್ಯಾಪೇಟೆ","miryalaguda":"ಮಿರ್ಯಾಲಗೂಡ","jagtial":"ಜಗಿತ್ಯಾಲ","mancherial":"ಮಂಚಿರ್ಯಾಲ","nirmal":"ನಿರ್ಮಲ್","sirsilla":"ಸಿರಿಸಿಲ್ಲ","kamareddy":"ಕಾಮಾರೆಡ್ಡಿ","palwancha":"ಪಾಲ್ವಂಚ","bodhan":"ಬೋಧನ್","sangareddy":"ಸಂಗಾರೆಡ್ಡಿ","zaheerabad":"ಜಹೀರಾಬಾದ್","siddipet":"ಸಿದ್ದಿಪೇಟೆ","bellampalli":"ಬೆಲ್ಲಂಪಲ್ಲಿ","koratla":"ಕೋರುಟ್ಲ","mandamarri":"ಮಂದಮರ್ರಿ","tandur":"ತಾಂಡೂರು","kodad":"ಕೋದಾಡ","gadwal":"ಗದ್ವಾಲ","wanaparthy":"ವನಪರ್ತಿ","kagaznagar":"ಕಾಗಜ್‌ನಗರ್","bhongir":"ಭುವನಗಿರಿ","vikarabad":"ವಿಕಾರಾಬಾದ್","jangaon":"ಜನಗಾಮ","metpalle":"ಮೆಟ್‌ಪಲ್ಲಿ","bhadrachalam":"ಭದ್ರಾಚಲಂ","bhainsa":"ಭೈಂಸಾ","sadasivpet":"ಸದಾಶಿವಪೇಟೆ","medak":"ಮೆದಕ್","yellandu":"ಇಲ್ಲಂದು","mahabubabad":"ಮಹಬೂಬಾಬಾದ್","bhupalpally":"ಭೂಪಾಲಪಲ್ಲಿ","narayanpet":"ನಾರಾಯಣಪೇಟೆ","peddapalli":"ಪೆದ್ದಪಲ್ಲಿ","sathupalli":"ಸತ್ತುಪಲ್ಲಿ","medchal":"ಮೇಡ್ಚಲ್","vemulawada":"ವೇಮುಲವಾಡ","jadcherla":"ಜಡ್ಚರ್ಲ","shamshabad":"ಶಂಷಾಬಾದ್","manuguru":"ಮಣುಗೂರು","narsampet":"ನರ್ಸಂಪೇಟೆ"}; buildPlaces(cities); cities.forEach(c => { const k = window.PKKT[c[0]]; if (k) placeByName[k] = placeByName[c[0]]; }); start(); })
    .catch(e => { $("rd-out").innerHTML = `<p class="rd-warn">${esc(T.failed)}</p><p class="rd-small">(${esc(e && e.message || "")})</p>`; });
})();
