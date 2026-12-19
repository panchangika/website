/* Panchangika festival pages: show the sunrise-based times for the visitor's own town.
   The page is made for one city (Hyderabad, Chennai or Delhi). If the visitor saved a town on this phone
   (localStorage "pk-town", saved by the city pages), this script reads that town's latitude/longitude from its
   city page and works out again the times that depend on sunrise and sunset, with the same rules as the engine
   (festival_detail.py). Tithi times are the same everywhere, so they stay as they are. */
(function () {
  "use strict";
  const box = document.getElementById("fd-keys");
  if (!box || !window.PanchangCity) return;
  const lang = box.dataset.lang || "en";
  let town = null;
  try { town = JSON.parse(localStorage.getItem("pk-town") || "null"); } catch (e) { town = null; }
  if (!town || !/^[a-z0-9-]+$/.test(town.slug || "")) return;
  const pre = { en: "", te: "/te", ta: "/ta", hi: "/hi" }[lang];
  const PART = {
    te: [[0, "రా."], [4, "ఉ."], [12, "మ."], [16, "సా."], [19, "రా."]],
    ta: [[0, "இரவு"], [4, "காலை"], [12, "மதியம்"], [16, "மாலை"], [19, "இரவு"]],
    hi: [[0, "रात"], [4, "सुबह"], [12, "दोपहर"], [16, "शाम"], [19, "रात"]],
  };
  const BASE_JD = 2461041.5 - 330 / 1440;          // 2026-01-01 00:00 IST, as city.js
  const ev = window.PanchangCity.sunEvent;

  function clock(jd) {
    const ms = Math.round((jd - 2440587.5) * 864e5 / 6e4) * 6e4 + 330 * 6e4;   // IST, to the minute
    const d = new Date(ms), h = d.getUTCHours(), m = d.getUTCMinutes();
    const hm = (h % 12 || 12) + ":" + String(m).padStart(2, "0");
    if (lang === "en") return hm + "\u00a0" + (h < 12 ? "AM" : "PM");
    const p = PART[lang].filter(x => h >= x[0]).pop()[1];
    return p + "\u00a0" + hm;
  }
  const span = (a, b) => clock(a) + " – " + clock(b);

  function sunDay(iso, lat, lon) {
    const b = (Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - Date.UTC(2026, 0, 1)) / 6e4;
    const mid = BASE_JD + b / 1440;
    const sr = ev(mid + 0.25 - lon / 360 + 82.5 / 360, lat, lon, true);
    const ss = ev(sr + 0.47, lat, lon, false);
    const pss = ev(sr - 0.53, lat, lon, false);      // the sunset before this sunrise
    const nsr = ev(sr + 1, lat, lon, true);           // the next sunrise
    return { sr, ss, pss, nsr };
  }

  // Moonrise and Vrishabha lagna times for each town (worked out by the engine, fest_sky.py): minutes after 00:00 IST
  let SKY = null;
  const toJd = (iso, min) => BASE_JD + ((Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - Date.UTC(2026, 0, 1)) / 6e4 + min) / 1440;
  const SKY_K = ["vrish", "lpuja", "mrise", "mupa", "msnan"];

  function times(li, lat, lon) {
    const k = li.dataset.k, s = sunDay(li.dataset.d, lat, lon), day = s.ss - s.sr, part = day / 5;
    if (k === "sunrise") return clock(s.sr);
    if (k === "sunset") return clock(s.ss);
    const night = s.nsr - s.ss;
    if (k === "nishita") return span(s.ss + 7 * night / 15, s.ss + 8 * night / 15);
    if (k === "prahar") { const p = +li.dataset.p; return span(s.ss + p * night / 4, s.ss + (p + 1) * night / 4); }
    if (k === "sparana") { const e = +li.dataset.e; return e > s.nsr ? span(s.nsr, e) : null; }
    if (k === "holika") {
      const pe = s.ss + night / 5, b = +li.dataset.b, e = +li.dataset.e || Infinity;
      const st = b > s.ss && b < pe ? b : s.ss;
      return span(st, Math.min(pe, e));
    }
    if (k === "nombu") { const m = +li.dataset.m; return m >= s.sr && m < s.ss ? span(s.sr, m) : null; }
    if (k === "snan") return span(s.sr - (s.sr - s.pss) * 4 / 30, s.sr);
    if (k === "madhyahna") { const e = +li.dataset.e || Infinity; return span(s.sr + 2 * part, Math.min(s.sr + 3 * part, e)); }
    if (k === "rakhi") {
      const pe = s.ss + night / 5, b = +li.dataset.b, e = +li.dataset.e || Infinity;
      return span(Math.max(s.sr, b), Math.min(pe, e));
    }
    if (k === "muh") {
      const a = s.sr + (+li.dataset.a) * day / 15, st = li.dataset.s ? Math.max(a, +li.dataset.s) : a;   // data-s: not before the tithi starts
      return span(st, s.sr + (+li.dataset.b) * day / 15);
    }
    if (k === "prad") return span(s.ss, s.ss + night / 5);
    if (k === "kpuja") return span(s.ss, s.ss + night / 10);
    if (k === "vrish" || k === "lpuja") {
      const w = SKY && SKY.vrish[li.dataset.d] && SKY.vrish[li.dataset.d][town.slug];
      if (!w) return undefined;
      const va = toJd(li.dataset.d, w[0]), vb = toJd(li.dataset.d, w[1]);
      if (k === "vrish") return span(va, vb);
      // Lakshmi / Dhanteras pooja: pradosh, Vrishabha and the tithi together; if that is under 24 minutes, pradosh in the tithi
      const pe = s.ss + night / 5, tb = +li.dataset.b || 0, te = +li.dataset.e || Infinity;
      const a = Math.max(s.ss, va, tb), b = Math.min(pe, vb, te);
      return b - a >= 24 / 1440 ? span(a, b) : span(Math.max(s.ss, tb), Math.min(pe, te));
    }
    if (k === "mrise" || k === "mupa" || k === "msnan") {
      const m = SKY && SKY.moon[li.dataset.mk] && SKY.moon[li.dataset.mk][town.slug];
      if (m === undefined || m === null) return undefined;
      const mr = toJd(li.dataset.d, m);
      return k === "mrise" ? clock(mr) : k === "mupa" ? span(s.sr, mr) : span(mr, s.sr);
    }
    if (k === "mmoment") return clock(s.sr + 2.5 * part);
    if (k === "sayana") return span(s.sr + 4 * part, s.ss);
    if (k === "pooja") { const e = +li.dataset.e || Infinity; return span(s.sr, Math.min(s.sr + day / 2, e)); }
    if (k === "punya" || k === "maha") {
      const m = +li.dataset.m;
      if (m >= s.sr && m < s.ss) return k === "punya" ? span(m, Math.min(m + 16 / 24, s.ss)) : span(m, Math.min(m + day / 6, s.ss));
      return k === "punya" ? span(s.sr, s.sr + day / 2) : span(s.sr, s.sr + day / 6);
    }
    if (k === "parana") {
      const w1 = +li.dataset.w1, w2 = +li.dataset.w2;
      if (!w2 || w2 <= s.sr) return span(s.sr, s.sr + part);
      const hv = w1 + (w2 - w1) / 4, st = Math.max(s.sr, hv);
      if (st < s.sr + part) return span(st, Math.min(s.sr + part, w2));
      const st2 = Math.max(hv, s.sr + 3 * part);
      return span(st2, Math.max(st2, s.sr + 4 * part));
    }
    return null;
  }

  const lis = Array.from(box.querySelectorAll("li[data-k]"));
  const needSky = lis.some(li => SKY_K.includes(li.dataset.k));
  const sky = needSky ? fetch("/assets/fest-sky.json").then(r => r.ok ? r.json() : null).catch(() => null) : Promise.resolve(null);
  Promise.all([fetch(pre + "/city/" + town.slug + "/").then(r => r.ok ? r.text() : ""), sky]).then(([html, j]) => {
    SKY = j;
    const m = html.match(/data-lat="([-0-9.]+)" data-lon="([-0-9.]+)" data-name="([^"]*)"/);
    if (!m) return;
    const lat = +m[1], lon = +m[2];
    const name = (town.names && town.names[lang]) || m[3];
    const out = lis.map(li => times(li, lat, lon));
    if (out.some(t => t === undefined)) return;     // a moonrise or lagna time is missing for this town: keep the city's times
    let done = 0;
    lis.forEach((li, n) => {
      const t = out[n], tv = li.querySelector(".tv");
      if (t && tv) { tv.textContent = t; done++; }
    });
    if (!done) return;
    const tn = document.getElementById("fd-town"), h = document.getElementById("fd-city"), n = document.getElementById("fd-note");
    if (h && tn) h.textContent = tn.dataset.h.replace("{c}", name);
    if (tn) { tn.textContent = tn.dataset.t.replace("{c}", name); tn.hidden = false; }
    if (n) n.hidden = true;
  }).catch(() => {});
})();
