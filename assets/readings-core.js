/* Panchangika · Your readings: the calculations (16 Dec 2026).

   Everything here runs in the visitor's own browser, so their birth details never leave
   their phone. Numbers only; the words are in readings-text.js and the page in readings.js.

   Sky positions come from /data/sky/<year>.json (make_readings_data.py in the engine): the
   Sun and Moon, sidereal (Lahiri), worked out exactly as the kundali does (Skyfield + NASA
   JPL DE421), read back with 4-point Lagrange interpolation, and the three numbers the Lagna
   needs (sidereal time, obliquity, ayanamsa). Rasi changes of the slower grahas come from
   /data/readings/transits.json. Sunrise and sunset use the same method as assets/city.js.

   Rules used (the founder's settings for the kundali, 16 Dec 2026):
     Vimshottari year = 365.25 days; the vara runs from sunrise to sunrise.
     Chandra bala (Moon's rasi counted from the birth Moon): good in 1, 3, 6, 7, 10, 11
       (Phaladeepika ch. 26, gochara of the Moon); the 8th is Chandrashtamam.
     Tara bala (today's nakshatra counted from the birth nakshatra, in nines): Sampat,
       Kshema, Sadhana, Mitra, Parama Mitra are good; Vipat, Pratyak, Naidhana call for care;
       Janma is mixed (Muhurta Chintamani; Muhurta texts generally).
     Jupiter good in 2, 5, 7, 9, 11 and Saturn in 3, 6, 11 from the birth Moon; Sun in
       3, 6, 10, 11 (Phaladeepika ch. 26).
*/
(function (root) {
  "use strict";
  const UNIT = 1e-5, NAK = 360 / 27, PADA = NAK / 4, D2R = Math.PI / 180;
  const DASHA_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"];
  const DASHA_YEARS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  const YEAR_DAYS = 365.25;
  const RASI_LORD = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  const VARA_LORD = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"];
  const CHANDRA_GOOD = new Set([1, 3, 6, 7, 10, 11]);
  const TARA_GOOD = new Set([1, 3, 5, 7, 8]), TARA_CARE = new Set([2, 4, 6]);   // 0 Janma ... 8 Parama Mitra
  const GURU_GOOD = new Set([2, 5, 7, 9, 11]), SHANI_GOOD = new Set([3, 6, 11]), SUN_GOOD = new Set([3, 6, 10, 11]);
  const RAHU = [8, 2, 7, 5, 6, 4, 3], YAMA = [5, 4, 3, 2, 1, 7, 6], GULIKA = [7, 6, 5, 4, 3, 2, 1];   // as city.js
  const FIRST_YEAR = 1930, LAST_YEAR = 2050;

  // ------------------------------------------------------------ tables
  const years = {};
  let base = "";
  let fetchJSON = url => fetch(url).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });
  function decode(sr) {
    const v = new Float64Array(sr.v.length); let a = 0;
    for (let i = 0; i < sr.v.length; i++) { a += sr.v[i]; v[i] = a * UNIT; }
    return { t0: sr.t0, s: sr.s, v };
  }
  const yearOf = jd => new Date((jd - 2440587.5) * 864e5).getUTCFullYear();
  async function loadYear(y) {
    if (y < FIRST_YEAR || y > LAST_YEAR) throw new RangeError("year");
    if (!years[y]) years[y] = fetchJSON(`${base}/data/sky/${y}.json`).then(t => {
      const o = {}; ["moon", "sun", "gast", "eps", "ayn"].forEach(k => { o[k] = decode(t[k]); }); return o;
    });
    years[y] = await years[y];
    return years[y];
  }
  async function load(jdA, jdB) {
    const a = Math.max(FIRST_YEAR, yearOf(jdA)), b = Math.min(LAST_YEAR, yearOf(jdB === undefined ? jdA : jdB)), out = [];
    for (let y = a; y <= b; y++) out.push(loadYear(y));
    await Promise.all(out);
  }
  function tab(jd) {
    const t = years[Math.min(LAST_YEAR, Math.max(FIRST_YEAR, yearOf(jd)))];   // the first and last tables carry a few days' margin
    if (!t || t.then) throw new Error("sky table not loaded for " + yearOf(jd));
    return t;
  }
  function lag4(sr, jd) {
    const x = (jd - sr.t0) / sr.s, i = Math.floor(x) - 1, u = x - (i + 1), v = sr.v;
    return (-u * (u - 1) * (u - 2) / 6 * v[i] + (u + 1) * (u - 1) * (u - 2) / 2 * v[i + 1]
      - (u + 1) * u * (u - 2) / 2 * v[i + 2] + (u + 1) * u * (u - 1) / 6 * v[i + 3]);
  }
  const mod = (x, n) => ((x % n) + n) % n;
  const moonLon = jd => mod(lag4(tab(jd).moon, jd), 360);
  const sunLon = jd => mod(lag4(tab(jd).sun, jd), 360);

  function lagnaLon(jd, lat, lon) {
    const t = tab(jd), g = t.gast, x = (jd - g.t0) / g.s, i = Math.floor(x), f = x - i;
    const gast = g.v[i] + f * (360 + g.v[i + 1] - g.v[i]);   // daily values unwrapped: add the turns
    const eps = (t.eps.v[i] + f * (t.eps.v[i + 1] - t.eps.v[i])) * D2R;
    const ayn = t.ayn.v[i] + f * (t.ayn.v[i + 1] - t.ayn.v[i]);
    const ramc = mod(gast + lon, 360) * D2R, phi = lat * D2R;
    const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / D2R;
    return mod(asc - ayn, 360);
  }

  // ------------------------------------------------------------ time zones (the browser's own time-zone data)
  const fmtCache = {};
  function offsetMin(zone, ms) {
    const f = fmtCache[zone] || (fmtCache[zone] = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23",
      year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }));
    const p = {}; f.formatToParts(new Date(ms)).forEach(x => { p[x.type] = +x.value; });
    return (Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 60000;
  }
  // local wall-clock time in a zone -> JD (UT)
  function localToJD(y, m, d, hh, mi, zone) {
    const ms = Date.UTC(y, m - 1, d, hh, mi);
    let o = offsetMin(zone, ms), u = ms - o * 6e4;
    o = offsetMin(zone, u); u = ms - o * 6e4;
    return u / 864e5 + 2440587.5;
  }
  // JD -> local date and time in a zone
  function local(jd, zone) {
    const ms = Math.round((jd - 2440587.5) * 1440) * 6e4, t = new Date(ms + offsetMin(zone, ms) * 6e4);   // nearest minute, as the home page and rasi pages show (Bug Slayer, 22 Dec)
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), hh: t.getUTCHours(), mi: t.getUTCMinutes(),
             w: t.getUTCDay(), mins: t.getUTCHours() * 60 + t.getUTCMinutes() };
  }
  const isoOf = (y, m, d) => { const t = new Date(Date.UTC(y, m - 1, d)); return t.toISOString().slice(0, 10); };
  const addDays = (iso, n) => { const t = new Date(iso + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
  const parts = iso => iso.split("-").map(Number);

  // ------------------------------------------------------------ sunrise (as assets/city.js)
  function sunRaDec(jd) {
    const T = (jd - 2451545) / 36525;
    const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * D2R;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) + (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    const om = (125.04 - 1934.136 * T) * D2R;
    const lam = (L0 + C - 0.00569 - 0.00478 * Math.sin(om)) * D2R;
    const eps = (23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(om)) * D2R;
    const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / D2R;
    const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
    const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - T * T * T / 38710000;
    return { ra, dec, gmst };
  }
  const norm180 = x => ((x % 360) + 540) % 360 - 180;
  function sunEvent(guess, lat, lon, rise) {
    let t = guess; const phi = lat * D2R, h0 = -0.8333 * D2R;
    for (let k = 0; k < 6; k++) {
      const s = sunRaDec(t);
      const cosH0 = (Math.sin(h0) - Math.sin(phi) * Math.sin(s.dec)) / (Math.cos(phi) * Math.cos(s.dec));
      const H0 = Math.acos(Math.max(-1, Math.min(1, cosH0))) / D2R;
      const H = norm180(s.gmst + lon - s.ra);
      t += norm180((rise ? -H0 : H0) - H) / 360.9856;
    }
    return t;
  }
  // the day (sunrise to next sunrise) of a local date at a place
  function sunDay(iso, place) {
    const [y, m, d] = parts(iso);
    const noon = Date.UTC(y, m - 1, d, 12) / 864e5 + 2440587.5 - place.lon / 360;
    const sr = sunEvent(noon - 0.25, place.lat, place.lon, true);
    const ss = sunEvent(noon + 0.25, place.lat, place.lon, false);
    const nsr = sunEvent(noon + 0.75, place.lat, place.lon, true);
    const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    return { iso, w, sr, ss, nsr };
  }
  function kalams(D) {
    const p8 = (D.ss - D.sr) / 8, mu = (D.ss - D.sr) / 15, part = k => [D.sr + (k - 1) * p8, D.sr + k * p8];
    return { rahu: part(RAHU[D.w]), yama: part(YAMA[D.w]), gulika: part(GULIKA[D.w]),
             abhijit: D.w === 3 ? null : [D.sr + 7 * mu, D.sr + 8 * mu] };
  }

  // ------------------------------------------------------------ panchangam numbers at a moment
  function at(jd) {
    const mo = moonLon(jd), su = sunLon(jd), diff = mod(mo - su, 360), k = Math.floor(diff / 6);
    return { moon: mo, sun: su, rasi: Math.floor(mo / 30), nak: Math.floor(mo / NAK), pada: Math.floor((mo % NAK) / PADA) + 1,
             tithi: Math.floor(diff / 12), yoga: Math.floor(mod(su + mo, 360) / NAK),
             karana: k === 0 ? 10 : k >= 57 ? 7 + (k - 57) : (k - 1) % 7, sunRasi: Math.floor(su / 30) };
  }
  // first moment after jd (within `within` days) when floor(f / size) changes; null if none
  function nextChange(f, jd, size, within) {
    const k0 = Math.floor(f(jd) / size); let a = jd, step = 1 / 24;
    for (let t = jd + step; t <= jd + within + 1e-9; t += step) {
      if (Math.floor(f(t) / size) !== k0) {
        let lo = a, hi = t;
        for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (Math.floor(f(mid) / size) === k0) lo = mid; else hi = mid; }
        return hi;
      }
      a = t;
    }
    return null;
  }
  const tithiAngle = jd => mod(moonLon(jd) - sunLon(jd), 360);

  // ------------------------------------------------------------ one good time that is really clear (24 Dec 2026)
  // Never inside Rahu Kalam, Yamagandam, Gulika, Durmuhurtham or Varjyam. Same tables as the engine (panchang/tables.py).
  const DURMU = [[14], [9, 12], [4, "N7"], [8], [6, 12], [4, 9], [1, 2]], VARJ = [[50], [24], [30], [40], [14], [21], [30], [20], [32], [30], [20], [18], [21], [20], [14], [14], [10], [14], [20, 56], [24], [20], [10], [10], [18], [16], [24], [30]],
        GOWRI = [[0, 1, 2, 3, 4, 5, 6, 7], [1, 7, 2, 3, 4, 5, 6, 0], [2, 3, 4, 5, 6, 0, 7, 1], [3, 4, 5, 6, 7, 0, 1, 2], [4, 5, 6, 0, 1, 7, 2, 3], [5, 6, 0, 7, 1, 2, 3, 4], [6, 0, 7, 1, 2, 3, 4, 5]], GOWRI_GOOD = new Set([0, 1, 3, 4, 5]), CLEAR_MIN = 30 / 1440;
  function avoidTimes(D) {
    const mu = (D.ss - D.sr) / 15, nmu = (D.nsr - D.ss) / 15, k = kalams(D);
    const out = [["rahu", ...k.rahu], ["yama", ...k.yama], ["gulika", ...k.gulika]];
    DURMU[D.w].forEach(q => out.push(typeof q === "string" ? ["durmuhurtham", D.ss + (+q.slice(1) - 1) * nmu, D.ss + +q.slice(1) * nmu]
                                                            : ["durmuhurtham", D.sr + (q - 1) * mu, D.sr + q * mu]));
    // the star running two days before sunrise, then every star till the next sunrise
    let e = nextChange(moonLon, D.sr - 1.4, NAK, 1.3);
    while (e && e < D.nsr) {
      const n = Math.floor(moonLon(e + 1e-4) / NAK), z = nextChange(moonLon, e + 1e-4, NAK, 1.4); if (!z) break;
      VARJ[n].forEach(g => { const a = e + g / 60 * (z - e), b = a + 4 / 60 * (z - e); if (b > D.sr && a < D.nsr) out.push(["varjyam", a, b]); });
      e = z;
    }
    return out;
  }
  function clearTime(D) {
    const bad = avoidTimes(D), abh = kalams(D).abhijit, p8 = (D.ss - D.sr) / 8;
    const cut = (a, b) => bad.reduce((L, [, x, y]) => L.flatMap(([s, t]) => (y <= s || x >= t ? [[s, t]] : [[s, x], [y, t]].filter(q => q[1] - q[0] > 1 / 1440))), [[a, b]]);
    if (abh && cut(...abh).length === 1 && cut(...abh)[0][1] - cut(...abh)[0][0] > abh[1] - abh[0] - 1 / 1440) return { from: abh[0], to: abh[1], kind: "abhijit" };
    const span_ = [];
    GOWRI[D.w].forEach((g, i) => { if (!GOWRI_GOOD.has(g)) return; const a = D.sr + i * p8, l = span_[span_.length - 1];
      if (l && Math.abs(l[1] - a) < 1e-6) l[1] = a + p8; else span_.push([a, a + p8]); });
    const best = L => L.sort((x, y) => (y[1] - y[0]) - (x[1] - x[0]) || x[0] - y[0])[0];
    // people read this in the morning: first look from two hours after sunrise, then the whole day
    const late = D.sr + 2 / 24, all = span_.flatMap(q => cut(...q));
    const L = all.map(q => [Math.max(q[0], late), q[1]]).filter(q => q[1] - q[0] >= CLEAR_MIN).sort((x, y) => x[0] - y[0]);
    let b = L.find(q => q[1] - q[0] >= 45 / 1440) || best(L) || best(all), kind = "gowri";   // the first stretch of 45 minutes or more
    if (!b || b[1] - b[0] < CLEAR_MIN) { b = best(cut(D.sr, D.ss)); kind = "clear"; }
    return { from: b[0], to: b[1], kind };
  }

  // ------------------------------------------------------------ the birth chart
  // b = {y, m, d, hh, mi, timeKnown, zone, lat, lon}
  async function natal(b) {
    if (b.y < FIRST_YEAR || b.y > LAST_YEAR - 1) throw new RangeError("year");
    const jd = localToJD(b.y, b.m, b.d, b.timeKnown ? b.hh : 12, b.timeKnown ? b.mi : 0, b.zone);
    await load(jd - 2, jd + 2);
    const p = at(jd), iso = isoOf(b.y, b.m, b.d);
    const D = sunDay(iso, b);
    let vara = D.w, beforeSunrise = false;
    if (b.timeKnown && jd < D.sr) { vara = (vara + 6) % 7; beforeSunrise = true; }
    const out = { jd, iso, ...p, vara, beforeSunrise, timeKnown: !!b.timeKnown,
                  lagna: b.timeKnown ? Math.floor(lagnaLon(jd, b.lat, b.lon) / 30) : null,
                  lagnaLon: b.timeKnown ? lagnaLon(jd, b.lat, b.lon) : null };
    // time not known: does the nakshatra or the rasi change during that day?
    if (!b.timeKnown) {
      const d0 = localToJD(b.y, b.m, b.d, 0, 0, b.zone), d1 = localToJD(b.y, b.m, b.d, 23, 59, b.zone);
      const a = at(d0), z = at(d1);
      out.dayStart = a; out.dayEnd = z;
      if (a.nak !== z.nak) out.nakChange = { at: nextChange(moonLon, d0, NAK, 1.1), from: a.nak, to: z.nak };
      if (a.rasi !== z.rasi) out.rasiChange = { at: nextChange(moonLon, d0, 30, 1.1), from: a.rasi, to: z.rasi };
    }
    out.dasha = vimshottari(p.moon, jd);
    return out;
  }
  // when the visitor picks the other star on a day of change (time not known)
  function withMoon(nat, moonAt) { const n = { ...nat, ...at(moonAt) }; n.dasha = vimshottari(n.moon, nat.jd); return n; }

  function vimshottari(moon, jd) {
    const nak = Math.floor(moon / NAK), lord = DASHA_ORDER[nak % 9], done = (moon % NAK) / NAK;
    let start = jd - DASHA_YEARS[lord] * done * YEAR_DAYS;
    const out = [];
    let i = DASHA_ORDER.indexOf(lord);
    for (let n = 0; n < 9; n++) {
      const maha = DASHA_ORDER[(i + n) % 9], end = start + DASHA_YEARS[maha] * YEAR_DAYS, antar = [];
      let a0 = start, j = DASHA_ORDER.indexOf(maha);
      for (let k = 0; k < 9; k++) {
        const an = DASHA_ORDER[(j + k) % 9], a1 = a0 + DASHA_YEARS[maha] * DASHA_YEARS[an] / 120 * YEAR_DAYS;
        antar.push({ lord: an, from: a0, to: a1 }); a0 = a1;
      }
      out.push({ lord: maha, from: start, to: end, antar });
      start = end;
    }
    return { lordAtBirth: lord, balanceYears: DASHA_YEARS[lord] * (1 - done), periods: out };
  }
  function dashaAt(d, jd) {
    for (const p of d.periods) if (jd >= p.from && jd < p.to) {
      const a = p.antar.find(x => jd >= x.from && jd < x.to);
      return { maha: p.lord, mahaFrom: p.from, mahaTo: p.to, antar: a.lord, antarFrom: a.from, antarTo: a.to };
    }
    return null;
  }

  // ------------------------------------------------------------ one day for this person
  const house = (r, from) => mod(r - from, 12) + 1;
  const taraOf = (nak, birthNak) => mod(nak - birthNak, 27) % 9;
  // ------------------------------------------------------------ life areas
  // Each area starts from the day's tone, then the Moon's house from the birth Moon lifts (+1)
  // or softens (-1) it, following the traditional results of the Moon's transit (gochara).
  const AREAS = ["home", "career", "money", "health", "love"];
  const TONE_BASE = { good: 1, steady: 0, mixed: 0, gentle: -1 };
  const MOON_FX = {
    1: { home: 1, health: 1 }, 2: { home: 1, money: -1 }, 3: { career: 1, money: 1 }, 4: { health: -1 },
    5: { career: -1 }, 6: { health: 1, career: 1 }, 7: { love: 1, home: 1 }, 8: { health: -1, money: -1, love: -1 },
    9: {}, 10: { career: 1 }, 11: { money: 1, home: 1, love: 1 }, 12: { money: -1, health: -1 } };
  const levelOf = s => (s >= 1 ? "good" : s <= -1 ? "gentle" : "steady");
  const periodLevel = avg => (avg >= 0.35 ? "good" : avg <= -0.35 ? "gentle" : "steady");
  function areaScores(house, tone) {
    const fx = MOON_FX[house] || {}, o = {};
    AREAS.forEach(a => { o[a] = TONE_BASE[tone] + (fx[a] || 0); });
    return o;
  }
  // a period (list of days): level of the whole and of each area, best and gentle days per area
  function period(list) {
    const avg = f => list.reduce((t, d) => t + f(d), 0) / list.length;
    const out = { level: periodLevel(avg(d => TONE_BASE[d.tone])), areas: {} };
    AREAS.forEach(a => {
      out.areas[a] = { level: periodLevel(avg(d => d.areas[a])),
        best: list.filter(d => d.areas[a] >= 1).sort((x, y) => y.areas[a] - x.areas[a]).slice(0, 6).sort((x, y) => (x.iso < y.iso ? -1 : 1)),
        gentle: list.filter(d => d.areas[a] <= -1).slice(0, 8) };
    });
    return out;
  }
  // slow grahas: which areas get a longer-term line (keys into the text's areaBig)
  function areaBig(sl, withSun) {
    const o = {}, J = sl.Jupiter && sl.Jupiter.house, S = sl.Saturn && sl.Saturn.house, R = sl.Rahu && sl.Rahu.house;
    const add = (a, k) => { (o[a] = o[a] || []).push(k); };
    if (sl.Saturn && sl.Saturn.good) add("career", "good"); else if (S === 4 || S === 8 || sl.sadeSati) add("career", "steady");
    if (withSun && sl.Sun.good) add("career", "sun");
    if (J === 2 || J === 11) add("money", "good"); else if (J === 12 || S === 2) add("money", "care");
    if (J === 2 || J === 5 || J === 9) add("home", "good");
    if (J === 7) add("love", "good"); else if (S === 7 || R === 7) add("love", "care");
    if (S === 6) add("health", "good"); else if (sl.sadeSati || S === 8 || R === 1 || R === 8) add("health", "care");
    return o;
  }

  // place = {lat, lon, zone}; needs the tables for iso loaded (loadDays)
  function day(nat, iso, place) {
    const D = sunDay(iso, place), p = at(D.sr);
    const h = house(p.rasi, nat.rasi), tara = taraOf(p.nak, nat.nak);
    const ch = CHANDRA_GOOD.has(h) ? 1 : 0, tb = TARA_GOOD.has(tara) ? 1 : TARA_CARE.has(tara) ? -1 : 0;
    let tone = h === 8 ? "gentle" : ch + tb >= 2 ? "good" : ch + tb === 1 ? "steady" : ch + tb === 0 ? "mixed" : "gentle";
    // the Moon may move into the next rasi before the next sunrise
    const rc = nextChange(moonLon, D.sr, 30, D.nsr - D.sr);
    const nc = nextChange(moonLon, D.sr, NAK, D.nsr - D.sr);
    const tc = nextChange(tithiAngle, D.sr, 12, D.nsr - D.sr);
    return { ...D, ...p, house: h, tara, chandraGood: !!ch, taraScore: tb, tone,
             starDay: p.nak === nat.nak, chandrashtamam: h === 8,
             rasiChange: rc ? { at: rc, rasi: mod(p.rasi + 1, 12), house: house(p.rasi + 1, nat.rasi) } : null,
             nakChange: nc ? { at: nc, nak: mod(p.nak + 1, 27) } : null,
             tithiChange: tc ? { at: tc, tithi: mod(p.tithi + 1, 30) } : null,
             kalam: kalams(D), varaLord: VARA_LORD[D.w], areas: areaScores(h, tone), areaFx: MOON_FX[h] || {} };
  }
  async function loadDays(isoA, isoB) {
    const [a, b] = [isoA, isoB || isoA].map(s => { const [y, m, d] = parts(s); return Date.UTC(y, m - 1, d) / 864e5 + 2440587.5; });
    await load(a - 2, b + 2);
  }
  function days(nat, iso, n, place) { const out = []; for (let i = 0; i < n; i++) out.push(day(nat, addDays(iso, i), place)); return out; }

  // ------------------------------------------------------------ slow grahas (transits.json)
  let TRANSITS = null;
  async function loadTransits() {
    if (!TRANSITS) TRANSITS = await fetchJSON(`${base}/data/readings/transits.json`);
    return TRANSITS;
  }
  // rasi of a graha at jd (from its last change); null if before the table
  function grahaRasi(g, jd) {
    let r = null;
    for (const [gg, t, rr] of TRANSITS) { if (gg !== g) continue; if (t > jd) break; r = rr; }
    return r;
  }
  function changesBetween(jdA, jdB, list) {
    return TRANSITS.filter(([g, t]) => t > jdA && t <= jdB && (!list || list.includes(g))).map(([g, t, r]) => ({ g, at: t, rasi: r }));
  }
  function slow(nat, jd) {
    const out = {};
    ["Jupiter", "Saturn", "Rahu"].forEach(g => {
      const r = grahaRasi(g, jd); if (r === null) return;
      const h = house(r, nat.rasi);
      out[g] = { rasi: r, house: h, good: g === "Jupiter" ? GURU_GOOD.has(h) : g === "Saturn" ? SHANI_GOOD.has(h) : null };
    });
    if (out.Saturn) out.sadeSati = [12, 1, 2].includes(out.Saturn.house) ? out.Saturn.house : 0;
    if (out.Rahu) out.Ketu = { rasi: mod(out.Rahu.rasi + 6, 12), house: house(out.Rahu.rasi + 6, nat.rasi) };
    const su = Math.floor(sunLon(jd) / 30), sh = house(su, nat.rasi);
    out.Sun = { rasi: su, house: sh, good: SUN_GOOD.has(sh) };
    return out;
  }
  // next sankranti (Sun enters a new rasi) within `within` days
  const nextSankranti = (jd, within) => { const t = nextChange(sunLon, jd, 30, within); return t ? { at: t, rasi: Math.floor(sunLon(t + 1e-4) / 30) } : null; };
  // Moon's spans in a given rasi (e.g. Chandrashtamam) starting within the window
  function moonSpans(rasi, jdA, days_) {
    const out = []; let t = jdA, cur = Math.floor(moonLon(t) / 30);
    if (cur === rasi) { const e = nextChange(moonLon, t, 30, 3); out.push({ from: null, to: e }); t = e + 1e-4; }
    while (t < jdA + days_) {
      const s = nextChange(moonLon, t, 30, 3); if (!s) break;
      if (Math.floor(moonLon(s + 1e-4) / 30) === rasi) { const e = nextChange(moonLon, s + 1e-4, 30, 3); if (s < jdA + days_) out.push({ from: s, to: e }); t = e + 1e-4; }
      else t = s + 1e-4;
    }
    return out;
  }

  const API = { setBase: b => { base = b; }, setFetch: f => { fetchJSON = f; }, load, loadDays, loadTransits,
    localToJD, local, isoOf, addDays, sunDay, kalams, avoidTimes, clearTime, at, natal, withMoon, vimshottari, dashaAt, day, days, slow,
    changesBetween, grahaRasi, nextSankranti, AREAS, levelOf, period, areaBig, moonSpans, moonLon, sunLon, lagnaLon, house, taraOf,
    RASI_LORD, VARA_LORD, DASHA_ORDER, FIRST_YEAR, LAST_YEAR, NAK };
  root.ReadingsCore = API;
  if (typeof module !== "undefined") module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
