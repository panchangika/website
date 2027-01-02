(function(){
  const $=i=>document.getElementById(i), lang="kn", DATA=window.PKN.data, TOWN=window.PKN.town, X={"vaara":["ಭಾನುವಾರ","ಸೋಮವಾರ","ಮಂಗಳವಾರ","ಬುಧವಾರ","ಗುರುವಾರ","ಶುಕ್ರವಾರ","ಶನಿವಾರ"],"greg":["ಜನವರಿ","ಫೆಬ್ರವರಿ","ಮಾರ್ಚ್","ಏಪ್ರಿಲ್","ಮೇ","ಜೂನ್","ಜುಲೈ","ಆಗಸ್ಟ್","ಸೆಪ್ಟೆಂಬರ್","ಅಕ್ಟೋಬರ್","ನವೆಂಬರ್","ಡಿಸೆಂಬರ್"],"nak":["ಅಶ್ವಿನಿ","ಭರಣಿ","ಕೃತ್ತಿಕಾ","ರೋಹಿಣಿ","ಮೃಗಶಿರ","ಆರಿದ್ರಾ","ಪುನರ್ವಸು","ಪುಷ್ಯ","ಆಶ್ಲೇಷ","ಮಖಾ","ಪೂರ್ವ ಫಲ್ಗುಣಿ","ಉತ್ತರ ಫಲ್ಗುಣಿ","ಹಸ್ತ","ಚಿತ್ರಾ","ಸ್ವಾತಿ","ವಿಶಾಖಾ","ಅನುರಾಧಾ","ಜ್ಯೇಷ್ಠಾ","ಮೂಲಾ","ಪೂರ್ವಾಷಾಢ","ಉತ್ತರಾಷಾಢ","ಶ್ರವಣ","ಧನಿಷ್ಠಾ","ಶತಭಿಷಾ","ಪೂರ್ವಭಾದ್ರ","ಉತ್ತರಾಭಾದ್ರ","ರೇವತಿ"],"yoga":["ವಿಷ್ಕಂಭ","ಪ್ರೀತಿ","ಆಯುಷ್ಮಾನ್","ಸೌಭಾಗ್ಯ","ಶೋಭನ","ಅತಿಗಂಡ","ಸುಕರ್ಮ","ಧೃತಿ","ಶೂಲ","ಗಂಡ","ವೃದ್ಧಿ","ಧ್ರುವ","ವ್ಯಾಘಾತ","ಹರ್ಷಣ","ವಜ್ರ","ಸಿದ್ಧಿ","ವ್ಯತೀಪಾತ","ವರಿಯಾನ್","ಪರಿಘ","ಶಿವ","ಸಿದ್ಧ","ಸಾಧ್ಯ","ಶುಭ","ಶುಕ್ಲ","ಬ್ರಹ್ಮ","ಐಂದ್ರ","ವೈಧೃತಿ"],"masa":["ಚೈತ್ರ","ವೈಶಾಖ","ಜ್ಯೇಷ್ಠ","ಆಷಾಢ","ಶ್ರಾವಣ","ಭಾದ್ರಪದ","ಆಶ್ವಯುಜ","ಕಾರ್ತಿಕ","ಮಾರ್ಗಶಿರ","ಪುಷ್ಯ","ಮಾಘ","ಫಾಲ್ಗುಣ"],"tithi":["ಪಾಡ್ಯ","ಬಿದಿಗೆ","ತದಿಗೆ","ಚೌತಿ","ಪಂಚಮಿ","ಷಷ್ಠಿ","ಸಪ್ತಮಿ","ಅಷ್ಟಮಿ","ನವಮಿ","ದಶಮಿ","ಏಕಾದಶಿ","ದ್ವಾದಶಿ","ತ್ರಯೋದಶಿ","ಚತುರ್ದಶಿ"],"kar":["ಬವ","ಬಾಲವ","ಕೌಲವ","ತೈತಿಲ","ಗರಜ","ವಣಿಜ","ವಿಷ್ಟಿ","ಶಕುನಿ","ಚತುಷ್ಪಾದ","ನಾಗವಾನ್","ಕಿಂಸ್ತುಘ್ನ"],"paksha":["ಶುಕ್ಲ ಪಕ್ಷ","ಕೃಷ್ಣ ಪಕ್ಷ"],"purnima":"ಹುಣ್ಣಿಮೆ","amavasya":"ಅಮಾವಾಸ್ಯೆ","today":"ಇಂದಿನ ಪಂಚಾಂಗ","panchanga":"ಪಂಚಾಂಗ","tomorrow":"ನಾಳೆ","L":{"tithi":"ತಿಥಿ","nakshatra":"ನಕ್ಷತ್ರ","yoga":"ಯೋಗ","karana":"ಕರಣ","rahu":"ರಾಹು ಕಾಲ","yama":"ಯಮಗಂಡ","gulika":"ಗುಳಿಕ ಕಾಲ","abhijit":"ಅಭಿಜಿತ್ ಮುಹೂರ್ತ","amrita":"ಅಮೃತ ಕಾಲ","durmuhurtham":"ದುರ್ಮುಹೂರ್ತ","varjyam":"ವರ್ಜ್ಯ","sunrise":"ಸೂರ್ಯೋದಯ","sunset":"ಸೂರ್ಯಾಸ್ತ","good":"ಶುಭ ಸಮಯ","avoid":"ಅಶುಭ ಸಮಯಗಳು","until":"ವರೆಗೆ","then":"","join":"panchangika.in/kn","samvatsara":"","masa":"ಮಾಸ"}};
  const N={VAARA:{kn:X.vaara},GREG_MONTH:{kn:X.greg},NAKSHATRA:{kn:X.nak},RASI:{kn:["ಮೇಷ","ವೃಷಭ","ಮಿಥುನ","ಕರ್ಕಾಟಕ","ಸಿಂಹ","ಕನ್ಯಾ","ತುಲಾ","ವೃಶ್ಚಿಕ","ಧನು","ಮಕರ","ಕುಂಭ","ಮೀನ"]},LABEL:{kn:X.L}};
  const UI={kn:{skyLine:(s,m)=>(off?"ನಾಳೆಯ":"ಇಂದಿನ")+" ಆಕಾಶ: ಸೂರ್ಯ "+s+" ರಾಶಿಯಲ್ಲಿ, ಚಂದ್ರ "+m+" ರಾಶಿಯಲ್ಲಿ",nowAt:m=>"ಈಗ "+m}};
  const TM=" ("+X.tomorrow+")";
  function fmt(m){const nx=m>=1440,q=((m%1440)+1440)%1440,h=Math.floor(q/60);return((h%12)||12)+":"+String(q%60).padStart(2,"0")+"\u00a0"+(h<12?"AM":"PM")+(nx?TM:"");}
  const span=w=>(w[0]>=1440&&w[1]>=1440?fmt(w[0]-1440):fmt(w[0]))+" – "+fmt(w[1]);
  const tithiName=i=>i===14?X.purnima:i===29?X.amavasya:X.tithi[i%15];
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


  const ist=()=>{const d=new Date(Date.now()+19800000);return{iso:d.toISOString().slice(0,10),min:d.getUTCHours()*60+d.getUTCMinutes()}};
  const FIX=window.PKN.fix;let town=FIX||"bengaluru",off=0,cur=null;
  if(!FIX){try{const s=localStorage.getItem("pk-kn-town");if(TOWN[s])town=s}catch(e){}
  const q=new URLSearchParams(location.search).get("t");if(q&&TOWN[q])town=q;}
  function kpStatus(D,W,now,off){
    const box=$("kp-now");if(!box)return;box.hidden=!!off;if(off)return;
    const el=$("status"),nx=$("status-next"),inW=a=>a.find(o=>now>=o.w[0]&&now<o.w[1]);
    const bad=inW(W.avoid),good=inW(W.good),nxt=W.avoid.filter(o=>o.w[0]>now&&o.w[0]<D.ss)[0];
    let h;el.className="status";
    if(now<D.sr)h="ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲು · ಸೂರ್ಯೋದಯ "+fmt(D.sr);
    else if(bad)h="<b>"+bad.k+"</b> "+fmt(bad.w[1])+" ವರೆಗೆ";
    else if(good){el.classList.add("good");h="ಶುಭ ಸಮಯ: <b>"+good.k+"</b> "+fmt(good.w[1])+" ವರೆಗೆ";}
    else if(now>D.ss)h="ಸೂರ್ಯಾಸ್ತದ ನಂತರ";
    else h="ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ಅಶುಭ ಸಮಯವಿಲ್ಲ";
    el.innerHTML="ಈಗ "+fmt(now)+" · "+h;
    nx.textContent=(nxt&&now<D.ss)?"ಮುಂದೆ: "+nxt.k+" "+span(nxt.w)+", ಹೊಸ ಕೆಲಸ ಆರಂಭಿಸಬೇಡಿ":"";
  }
  function kpPill(){
    const p=document.querySelector("#chart .dc-now i");if(!p)return;const r=p.getBoundingClientRect();
    document.querySelectorAll("#chart .dc-hours span").forEach(s=>{const b=s.getBoundingClientRect();
      if(b.left<r.right+3&&b.right>r.left-3&&b.top<r.bottom+2&&b.bottom>r.top-2)s.style.visibility="hidden";});
  }
  function draw(){
    const t=ist(),iso=new Date(Date.parse(t.iso+"T00:00:00Z")+off*864e5).toISOString().slice(0,10),D=DATA[town].find(x=>x.d===iso);
    document.body.classList.toggle("nodata",!D); if(!D)return;
    const now=off?-1:t.min,d=new Date(iso+"T00:00:00Z"),L=X.L;
    const bad=[[D.rahu,"rahu"],[D.yama,"yama"],[D.gul,"gulika"]].concat(D.dur.map(w=>[w,"durmuhurtham"]),D.varj.map(w=>[w,"varjyam"])).sort((a,b)=>a[0][0]-b[0][0]);
    const good=(D.abh?[[D.abh,"abhijit"]]:[]).concat(D.amr.map(w=>[w,"amrita"])).sort((a,b)=>a[0][0]-b[0][0]);
    const o=x=>({id:x[1],k:L[x[1]],w:x[0]}),W={good:good.map(o),avoid:bad.map(o)};
    $("h-town").textContent=TOWN[town];$("town").value=town;$("h-what").textContent=off?X.panchanga:X.today;
    $("date").innerHTML='<span class="wd">'+X.vaara[D.w]+'</span> <span class="dn">'+d.getUTCDate()+'</span> <span class="mo">'+X.greg[d.getUTCMonth()]+" "+d.getUTCFullYear()+"</span>";
    $("sub").textContent=X.masa[D.lm]+" "+L.masa+" · "+X.paksha[Math.floor(D.t[0][0]/15)]+" · ಶ್ರೀ "+D.yr+" ನಾಮ ಸಂವತ್ಸರ";
    const row=(l,it,f)=>"<div><dt>"+l+"</dt><dd><b>"+f(it[0][0])+"</b> <span>"+fmt(it[0][1])+" "+L.until+"</span>"+(it[1]?'<span class="nx">→ '+f(it[1][0])+"</span>":"")+"</dd></div>";
    $("limbs").innerHTML=row(L.tithi,D.t,tithiName)+row(L.nakshatra,D.n,i=>X.nak[i])+row(L.yoga,D.y,i=>X.yoga[i])+row(L.karana,D.k,i=>X.kar[i])+"<div><dt>ಚಂದ್ರಾಷ್ಟಮ</dt><dd><b>"+N.RASI.kn[D.ch]+"</b> <span>"+(off?"ನಾಳೆ ":"ಇಂದು ")+N.RASI.kn[D.ch]+" ರಾಶಿಯವರಿಗೆ</span></dd></div>";
    $("best").innerHTML="<small>"+L.good+"</small>"+W.good.map(g=>"<b>"+g.k+"</b><span>"+span(g.w)+"</span>").join("");
    $("l-avoid").innerHTML=W.avoid.map(g=>'<li data-id="'+g.id+'"><span>'+g.k+"</span><span>"+span(g.w)+"</span></li>").join("");
    skyV2(D,now);$("sky").setAttribute("aria-label",X.panchanga);chartV2(D,W,now);cur=[D,W,now];kpPill();kpStatus(D,W,now,off);
    document.querySelectorAll("#days button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===off)));
  }
  $("town").addEventListener("change",e=>{if(FIX){location.href="/kn/"+e.target.value+"/";return}town=e.target.value;try{localStorage.setItem("pk-kn-town",town)}catch(_){ }draw()});
  document.querySelectorAll("#days button").forEach((b,i)=>b.addEventListener("click",()=>{off=i;draw()}));
  addEventListener("resize",()=>{if(cur){chartV2(...cur);kpPill()}});
  document.querySelectorAll("[data-d]").forEach(x=>{const t=ist().iso;x.hidden=x.dataset.d<t;x.classList.toggle("now",x.dataset.d===t)});
  draw();setInterval(draw,60000);addEventListener("pageshow",()=>{$("town").value=town});
})();