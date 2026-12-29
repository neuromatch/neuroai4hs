// Teacher slide deck for the {anywidget} directive: a click-through version of a session for a 45-minute lesson.
// Slides build one point at a time, a bottom banner holds the controls, a timing guide shows where the lesson
// should be, and speaker notes open with N. Slides with "layout": "widget" show an existing session widget inside
// the slide; Next, Back and the arrow keys also step through that widget's own steps. Design lives here; every word comes from the page (the JSON in the directive's body).
// Any field left out falls back to the default below. Text in {curly brackets} is filled in by the widget.
// The deck draws into its own shadow root in the page (not an iframe), so that full screen can use the deck's own
// box and the embedded widgets can draw their iframes inside it.

const DEFAULTS = {
  "deck_title": "Slides",
  "next_label": "Next",
  "back_label": "Back",
  "slide_label": "Slide {n} of {total}",
  "notes_label": "Notes",
  "fullscreen_label": "Full screen",
  "exit_fullscreen_label": "Exit full screen",
  "start_label": "Start clock",
  "pause_label": "Pause clock",
  "reset_clock_label": "Reset clock",
  "target_label": "Aim to be here by about {target}.",
  "elapsed_label": "Time so far: {elapsed}",
  "behind_label": "Running behind.",
  "ahead_label": "Ahead of time.",
  "discuss_heading": "Discuss",
  "open_activity_label": "Open this activity on the session page",
  "sections": [],
  "slides": [],
  "art_labels": {
    "input": "input",
    "model": "model",
    "output": "output",
    "tempo": "tempo",
    "mood": "mood",
    "senses": "senses",
    "actions": "actions",
    "brain": "brain",
    "ai": "AI"
  }
};

// The session's main page, relative to this page: the fallback for a widget that cannot be shown in a slide.
const MAIN_PAGE = "student-version";
const LOGO = "data:image/png;base64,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";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fill = (tpl, vals) => String(tpl || "").replace(/\{(\w+)\}/g, (m, k) => (k in vals ? vals[k] : m));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const minutesOf = t => { const m = String(t || "").match(/^(\d+):(\d{1,2})$/); return m ? Number(m[1]) * 60 + Number(m[2]) : 0; };
const clockText = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };

// Wrap each highlight phrase (first match, any case) in a highlighter span.
function highlight(text, phrases) {
  let out = esc(text);
  for (const p of phrases || []) {
    if (!p) continue;
    const re = new RegExp(reEsc(esc(p)), "i");
    out = out.replace(re, m => `<span class="hl">${m}</span>`);
  }
  return out;
}
// Notes: paragraphs on blank lines, line breaks on single newlines, **bold** only.
function notesHTML(text) {
  return String(text || "").split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
}

// MyST publishes a file under a new name (the name cut to 20 characters plus a hash), and only when the page links
// to it or shows it. teacher_slides.md lists the widgets and images in a hidden block so they are published; look
// for that copy first, otherwise use the path next to this file (as in local testing).
function resolveAsset(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:|\/)/.test(path)) return path;
  const file = path.split("/").pop(), dot = file.lastIndexOf(".");
  const stem = dot > 0 ? file.slice(0, dot) : file, ext = dot > 0 ? file.slice(dot + 1) : "";
  const published = new RegExp(`/${reEsc(stem.slice(0, 20))}-[0-9a-f]{8,}\\.${reEsc(ext)}$`);
  for (const a of document.querySelectorAll("a[href], img[src]")) {
    const u = a.getAttribute("href") || a.getAttribute("src") || "";
    if (published.test(u)) return a.href || a.src;
  }
  return new URL(path, import.meta.url).href;
}

// ---------- drawings for "points" slides, on a 600 x 600 canvas ----------
const INK = "#0b1020", PEN = "#2f5fb3";
const HAND = `font-family="Segoe Print, Bradley Hand, Chalkboard SE, Comic Sans MS, sans-serif"`;
const head = (x, y, a, c = INK) => `<path d="M0 -14 L24 0 L0 14 Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
const ART = {
  io: L => `
    <path d="M40 300 H170" stroke="${INK}" stroke-width="10"/>${head(170, 300, 0)}
    <rect x="200" y="200" width="200" height="200" rx="26" fill="#ffd23f" stroke="${INK}" stroke-width="9"/>
    <g fill="none" stroke="${INK}" stroke-width="8"><circle cx="260" cy="270" r="20"/><circle cx="340" cy="330" r="20"/><circle cx="260" cy="340" r="14"/><path d="M276 282 L324 318 M274 340 L320 334"/></g>
    <path d="M400 300 H530" stroke="${INK}" stroke-width="10"/>${head(530, 300, 0)}
    <text x="100" y="270" ${HAND} font-size="40" fill="${PEN}" text-anchor="middle">${esc(L.input)}</text>
    <text x="300" y="460" ${HAND} font-size="40" fill="${PEN}" text-anchor="middle">${esc(L.model)}</text>
    <text x="490" y="270" ${HAND} font-size="40" fill="${PEN}" text-anchor="middle">${esc(L.output)}</text>`,
  features: L => [["tempo", 230, 0.72, "#fc83b3"], ["mood", 390, 0.34, "#7fc3e1"]].map(([k, y, v, c]) => `
    <text x="80" y="${y - 40}" ${HAND} font-size="44" fill="${PEN}">${esc(L[k])}</text>
    <rect x="80" y="${y - 16}" width="440" height="32" rx="16" fill="#e3e7ee" stroke="${INK}" stroke-width="7"/>
    <rect x="80" y="${y - 16}" width="${440 * v}" height="32" rx="16" fill="${c}" stroke="${INK}" stroke-width="7"/>
    <circle cx="${80 + 440 * v}" cy="${y}" r="30" fill="#fff" stroke="${INK}" stroke-width="8"/>`).join(""),
  car: () => `
    <g fill="none" stroke="${PEN}" stroke-width="8" stroke-linecap="round"><path d="M455 250 a60 60 0 0 1 0 90"/><path d="M490 220 a100 100 0 0 1 0 150"/><path d="M525 190 a140 140 0 0 1 0 210"/></g>
    <path d="M60 380 V320 Q60 300 84 296 L150 286 L200 230 Q214 214 240 214 H330 Q356 214 372 232 L420 286 Q440 290 440 312 V380 Z" fill="#7fc3e1" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M176 282 L214 240 H266 V282 Z M290 282 V240 H336 Q348 240 356 250 L382 282 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="150" cy="384" r="40" fill="${INK}"/><circle cx="150" cy="384" r="15" fill="#d4d9e2"/>
    <circle cx="350" cy="384" r="40" fill="${INK}"/><circle cx="350" cy="384" r="15" fill="#d4d9e2"/>
    <rect x="252" y="190" width="40" height="24" rx="6" fill="#ffd23f" stroke="${INK}" stroke-width="6"/>`,
  brain: L => `
    <path d="M300 160 C240 130 170 160 168 220 C120 236 112 300 150 330 C140 380 190 420 240 404 C262 440 330 444 350 404 C400 420 456 384 446 332 C484 300 476 236 430 220 C428 160 360 130 300 160 Z" fill="#fc83b3" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M300 168 V400 M220 230 C250 250 250 280 220 300 M380 230 C350 250 350 280 380 300 M240 350 C270 340 290 360 300 350" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M20 290 H110" stroke="${INK}" stroke-width="9"/>${head(110, 290, 0)}
    <path d="M488 290 H560" stroke="${INK}" stroke-width="9"/>${head(560, 290, 0)}
    <text x="66" y="250" ${HAND} font-size="36" fill="${PEN}" text-anchor="middle">${esc(L.senses)}</text>
    <text x="524" y="250" ${HAND} font-size="36" fill="${PEN}" text-anchor="middle">${esc(L.actions)}</text>`,
  compare: L => `
    <path d="M160 200 C120 180 70 200 70 240 C40 252 36 296 62 314 C56 346 90 372 122 362 C136 388 182 390 194 362 C226 372 262 348 254 314 C280 294 274 252 246 240 C244 200 200 180 160 200 Z" fill="#fc83b3" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M160 206 V360" stroke="${INK}" stroke-width="5"/>
    <g transform="translate(440 280)"><rect x="-90" y="-90" width="180" height="180" rx="18" fill="#7fc3e1" stroke="${INK}" stroke-width="8"/>
      <rect x="-46" y="-46" width="92" height="92" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
      <g stroke="${INK}" stroke-width="7" stroke-linecap="round">${[-60, -20, 20, 60].map(v => `<path d="M${v} -90 V-118 M${v} 90 V118 M-90 ${v} H-118 M90 ${v} H118"/>`).join("")}</g></g>
    <text x="160" y="450" ${HAND} font-size="42" fill="${PEN}" text-anchor="middle">${esc(L.brain)}</text>
    <text x="440" y="450" ${HAND} font-size="42" fill="${PEN}" text-anchor="middle">${esc(L.ai)}</text>
    <path d="M276 270 h48 M276 296 h48" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
  pattern: () => {
    const star = (x, y, bend = 0) => `<path transform="translate(${x} ${y})" d="M0 -100 L28 -34 L100 -30 L45 15 L${62 + bend} 90 L0 50 L-62 90 L-45 15 L-100 -30 L-28 -34 Z" fill="#ffd23f" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;
    return `${star(160, 320)}${star(440, 320, 34)}<circle cx="508" cy="414" r="30" fill="none" stroke="${PEN}" stroke-width="7" stroke-dasharray="12 10"/>
      <text x="300" y="190" ${HAND} font-size="110" font-weight="700" fill="${PEN}" text-anchor="middle">?</text>
      <path d="M262 330 h76" stroke="${INK}" stroke-width="7" stroke-dasharray="14 12"/>`;
  },
  scale: () => `
    <path d="M300 120 V470 M210 480 H390" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="300" cy="118" r="18" fill="#ffd23f" stroke="${INK}" stroke-width="7"/>
    <path d="M110 200 L490 176" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M110 200 L60 320 M110 200 L160 320 M490 176 L440 296 M490 176 L540 296" stroke="${INK}" stroke-width="5"/>
    <path d="M44 320 H176 Q170 370 110 370 Q50 370 44 320 Z" fill="#7fc3e1" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M424 296 H556 Q550 346 490 346 Q430 346 424 296 Z" fill="#fc83b3" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`,
  recap: () => [0, 1, 2, 3].map(i => `
    <rect x="80" y="${110 + i * 105}" width="64" height="64" rx="10" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <path d="M94 ${144 + i * 105} L110 ${160 + i * 105} L134 ${124 + i * 105}" fill="none" stroke="${PEN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M180 ${142 + i * 105} H${480 - i * 50}" stroke="#9aa3b5" stroke-width="14" stroke-linecap="round"/>`).join(""),
};
const BUBBLE = `<svg viewBox="0 0 360 300" aria-hidden="true">
  <path d="M40 30 H240 a26 26 0 0 1 26 26 V150 a26 26 0 0 1 -26 26 H110 L70 220 L76 176 H40 a26 26 0 0 1 -26 -26 V56 a26 26 0 0 1 26 -26 Z" fill="#fff" stroke="${INK}" stroke-width="8"/>
  <path d="M150 120 H320 a24 24 0 0 1 24 24 V214 a24 24 0 0 1 -24 24 H300 L306 276 L268 238 H150 a24 24 0 0 1 -24 -24 V144 a24 24 0 0 1 24 -24 Z" fill="#ffd23f" stroke="${INK}" stroke-width="8"/>
  <g fill="${INK}"><circle cx="100" cy="103" r="10"/><circle cx="140" cy="103" r="10"/><circle cx="180" cy="103" r="10"/></g></svg>`;
const ICON = {
  back: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  next: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  notes: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3 H15 L19 7 V21 H6 Z M9 11 H16 M9 15 H16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  expand: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  shrink: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 V9 H4 M20 9 H15 V4 M15 20 V15 H20 M4 15 H9 V20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 9 V13 L15 15 M9 2.5 H15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
};

const STYLE = `
  :host{all:initial; display:block}
  *{box-sizing:border-box}
  .deck{
    --navy:#10172a; --ink:#0b1020; --yellow:#ffd23f; --muted:#5b6478; --pen:#2f5fb3;
    --paper:#fdfcf7; --rule:#cfe0f2; --margin:#f2a7a7; --pink:#fc83b3; --blue:#7fc3e1; --orange:#f28c28;
    --font:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    --hand:"Segoe Print","Bradley Hand","Chalkboard SE","Comic Sans MS",system-ui,sans-serif;
    --ease:cubic-bezier(.65,0,.35,1);
    container-type:inline-size;
    position:relative; margin:8px 0; border-radius:12px; overflow:hidden; background:#e9e6dc;
    font-family:var(--font); color:var(--navy); -webkit-font-smoothing:antialiased;
    box-shadow:0 1px 6px rgba(0,0,0,.18); outline:none;
  }
  .deck:focus-visible{box-shadow:0 0 0 4px var(--pen)}
  button{font:inherit; color:inherit; cursor:pointer}
  button:focus-visible{outline:3px solid var(--pen); outline-offset:2px}
  .sr{position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap}

  /* ---------- the slide ---------- */
  .viewport{position:relative; width:100%; aspect-ratio:16/9; overflow:hidden; background:#d9d6cc; perspective:2400px; cursor:pointer}
  .stage{position:absolute; left:0; top:0; width:1920px; height:1080px; transform-origin:0 0}
  .slide{
    position:absolute; inset:0; overflow:hidden; color:var(--navy);
    background-color:var(--paper);
    background-image:
      linear-gradient(90deg, transparent 219px, var(--margin) 219px, var(--margin) 222px, transparent 222px),
      repeating-linear-gradient(180deg, transparent 0, transparent 47px, var(--rule) 47px, var(--rule) 48px);
    background-position:0 0, 0 24px;
    backface-visibility:hidden;
  }
  .slide.in-next{animation:in-next .42s var(--ease) both}
  .slide.in-back{animation:in-back .42s var(--ease) both}
  .slide.out-next{animation:out-next .42s var(--ease) both}
  .slide.out-back{animation:out-back .42s var(--ease) both}
  @keyframes in-next{from{transform:translateX(38%) rotateY(-10deg); opacity:0}}
  @keyframes in-back{from{transform:translateX(-38%) rotateY(10deg); opacity:0}}
  @keyframes out-next{to{transform:translateX(-30%) rotateY(8deg); opacity:0}}
  @keyframes out-back{to{transform:translateX(30%) rotateY(-8deg); opacity:0}}
  .logo{position:absolute; left:236px; top:34px; width:220px; padding:6px; background:var(--paper); border-radius:10px}
  .logo img{display:block; width:100%; height:auto}
  .pageno{position:absolute; right:64px; bottom:30px; font-family:var(--hand); font-size:34px; font-weight:700; color:#9aa3b5}
  .hl{background-image:linear-gradient(transparent 58%, rgba(255,210,63,.8) 58%, rgba(255,210,63,.8) 92%, transparent 92%);
    background-repeat:no-repeat; background-size:0% 100%; transition:background-size .9s var(--ease) .25s;
    -webkit-box-decoration-break:clone; box-decoration-break:clone; padding:0 .06em; border-radius:6px}
  .slide.lit .hl{background-size:100% 100%}
  h1{margin:0; font-weight:800; letter-spacing:-.01em}

  .l-title h1{position:absolute; left:300px; top:330px; width:1420px; font-size:112px; line-height:1.08}
  .l-title .sub{position:absolute; left:300px; width:1300px; margin:0; font-size:48px; line-height:1.3; font-weight:600; color:var(--muted)}
  .l-title .rule{position:absolute; left:300px; width:260px; height:14px; border-radius:7px; background:var(--yellow); border:3px solid var(--ink)}

  .l-points h1, .l-image h1, .l-discuss h1{position:absolute; left:300px; top:150px; width:1500px; font-size:80px; line-height:1.1}
  .pts{position:absolute; left:300px; top:330px; width:900px; margin:0; padding:0; list-style:none}
  .pts.wide{width:1480px}
  .pt{position:relative; padding-left:64px; margin:0 0 40px; font-size:48px; line-height:1.28; font-weight:600;
    opacity:0; transform:translateY(26px); transition:opacity .45s var(--ease), transform .5s var(--ease)}
  .pt::before{content:""; position:absolute; left:4px; top:.36em; width:28px; height:28px; border-radius:50%; background:var(--yellow); border:4px solid var(--ink)}
  .pt.on{opacity:1; transform:none}
  .slide.instant .pt{transition:none}
  .art{position:absolute; left:1250px; top:300px; width:600px; height:600px}
  .art svg{width:100%; height:100%}

  .l-image figure{position:absolute; left:300px; top:290px; width:1520px; height:700px; margin:0; display:flex; flex-direction:column; align-items:center}
  .l-image img{display:block; flex:1; min-height:0; max-width:100%; object-fit:contain; background:#fff; border:4px solid var(--ink); border-radius:16px; padding:20px}
  .l-image figcaption{margin-top:20px; font-family:var(--hand); font-size:38px; font-weight:700; color:var(--pen); text-align:center}

  .qs{position:absolute; left:300px; top:320px; width:1080px; margin:0; padding:0; list-style:none; counter-reset:q}
  .qs li{counter-increment:q; position:relative; margin:0 0 34px; padding:26px 30px 26px 104px; font-size:46px; line-height:1.3; font-weight:600;
    background:#fff; border:4px solid var(--ink); border-radius:18px; box-shadow:0 6px 0 var(--ink)}
  .qs li::before{content:counter(q); position:absolute; left:26px; top:22px; width:56px; height:56px; border-radius:50%; background:var(--yellow); border:4px solid var(--ink);
    font-size:34px; font-weight:800; text-align:center; line-height:48px}
  .bubble{position:absolute; left:1460px; top:340px; width:380px}

  .fallback h1{position:absolute; left:300px; top:330px; width:1400px; font-size:80px; line-height:1.1}
  .fallback a{position:absolute; left:300px; top:560px; font-size:40px; font-weight:800; color:var(--navy); text-decoration:none;
    padding:18px 40px; border:4px solid var(--ink); border-radius:999px; background:var(--yellow); box-shadow:0 6px 0 var(--ink)}

  /* an existing widget shown inside the slide */
  .embed{position:absolute; display:none}
  .embed.on{display:block}
  .embed.fade{animation:fade .3s var(--ease) both}
  @keyframes fade{from{opacity:0}}
  .embed > div{margin:0 !important; border-radius:0 !important; box-shadow:none !important; width:100% !important; height:100% !important; aspect-ratio:auto !important}
  .loading{position:absolute; left:50%; top:50%; width:60px; height:60px; margin:-30px; border-radius:50%; border:6px solid var(--rule); border-top-color:var(--pen); animation:spin 1s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}

  /* ---------- banner, timing guide and notes ---------- */
  .chrome{background:var(--paper); border-top:3px solid var(--ink)}
  .banner{display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; padding:8px 12px}
  .banner button{display:inline-flex; align-items:center; gap:6px; padding:6px 14px; font-size:15px; font-weight:800; border:2.5px solid var(--ink); border-radius:999px; background:#fff; box-shadow:0 3px 0 var(--ink)}
  .banner button svg{width:18px; height:18px}
  .banner .next{background:var(--yellow)}
  .banner button[aria-pressed="true"]{background:var(--navy); color:#fff}
  .banner button:disabled{opacity:.4; cursor:default}
  .banner .where{flex:1 1 180px; min-width:0; display:flex; flex-wrap:wrap; gap:2px 12px; align-items:baseline}
  .banner .count{font-size:15px; font-weight:800; white-space:nowrap}
  .banner .sect{font-family:var(--hand); font-size:16px; font-weight:700; color:var(--pen); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%}
  .banner .fs{padding:6px 9px}

  .timing{padding:6px 12px 10px; border-top:2px dashed var(--rule)}
  .track{position:relative; margin:22px 0 22px}
  .blocks{display:flex; height:38px; border:2.5px solid var(--ink); border-radius:8px; overflow:hidden; background:#fff}
  .block{flex-grow:var(--m); flex-basis:0; min-width:0; padding:3px 4px; border-right:2px solid var(--ink); font-size:11px; line-height:1.2; font-weight:700; color:var(--muted); overflow:hidden}
  .block span{display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; max-height:2.4em}
  .block:last-child{border-right:0}
  .block.alt{background:#f3f6fb}
  .block.now{color:var(--navy); background:repeating-linear-gradient(135deg, #fff3c4 0 8px, #ffe68a 8px 16px); font-weight:800}
  .marker{position:absolute; top:-20px; bottom:-4px; width:0; border-left:3px solid var(--pen)}
  .marker::before{content:""; position:absolute; left:-10px; top:0; border:8.5px solid transparent; border-top:13px solid var(--pen)}
  .marker.clock{top:-4px; bottom:-20px; border-left:3px dashed var(--ink)}
  .marker.clock::before{top:auto; bottom:0; left:-9px; width:15px; height:15px; border:3px solid var(--ink); border-radius:50%; background:#fff}
  .ticks{position:relative; height:14px; margin-top:4px; font-size:11px; font-weight:700; color:var(--muted)}
  .ticks span{position:absolute; transform:translateX(-50%)}
  .ticks span:first-child{transform:none}
  .ticks span:last-child{transform:translateX(-100%)}
  .trow{display:flex; flex-wrap:wrap; align-items:center; gap:6px 14px; font-size:14px; font-weight:700}
  .trow .target{color:var(--pen)}
  .trow .status{display:inline-flex; align-items:center; gap:6px; padding:2px 10px; border-radius:999px; border:2px solid var(--ink); background:#fff6cf}
  .trow .status svg{width:16px; height:16px}
  .trow .status:empty{display:none}
  .trow .btns{margin-left:auto; display:flex; gap:8px}
  .trow button{padding:4px 12px; font-size:13px; font-weight:800; border:2px solid var(--ink); border-radius:999px; background:#fff; box-shadow:0 2px 0 var(--ink)}

  .notes{padding:12px 18px 14px; border-top:3px solid var(--ink); background:#fff; font-size:16px; line-height:1.5}
  .notes[hidden]{display:none}
  .notes p{margin:0 0 8px}
  .notes p:last-child{margin:0}
  .notes h2{margin:0 0 6px; font-family:var(--hand); font-size:15px; color:var(--pen)}

  @container (max-width:480px){
    .banner button{padding:6px 10px}
    .banner{gap:6px}
    .banner .where{flex-basis:90px}
    .banner .count{font-size:13px}
    .banner .lbl{display:none}
    .block{font-size:9px; padding:1px 2px}
  }

  /* full screen: the slide fills the screen, banner and timing stay at the bottom, notes float over the slide */
  .deck:fullscreen{width:100vw; height:100vh; margin:0; border-radius:0; display:flex; flex-direction:column; background:#1b2030}
  .deck:fullscreen .viewport{flex:1; aspect-ratio:auto; background:#1b2030}
  .deck:fullscreen .notes{position:absolute; left:0; right:0; max-height:42vh; overflow:auto; background:rgba(16,23,42,.86); color:#fff; border-top:3px solid var(--yellow); font-size:20px}
  .deck:fullscreen .notes h2{color:var(--yellow)}

  @media (prefers-reduced-motion:reduce){ *{transition:none !important; animation:none !important} }
`;

function render({ model, el }) {
  const get = k => {
    let v;
    try { v = model.get(k); } catch (e) { /* no JSON body */ }
    return v === undefined || v === null ? DEFAULTS[k] : v;
  };
  const T = k => String(get(k) ?? "");
  const sections = (Array.isArray(get("sections")) ? get("sections") : []).filter(s => s && s.id);
  const slides = (Array.isArray(get("slides")) ? get("slides") : []).filter(Boolean);
  const labels = Object.assign({}, DEFAULTS.art_labels, get("art_labels") || {});
  const total = slides.length;
  const lessonMin = Math.max(1, sections.reduce((t, s) => t + (Number(s.minutes) || 0), 0));
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sectionOf = s => sections.find(x => x.id === s.section) || { name: "" };

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${STYLE}</style>
    <div class="deck" tabindex="0" role="region" aria-label="${esc(T("deck_title"))}">
      <div class="viewport"><div class="stage"></div><div class="embed"></div></div>
      <div class="chrome">
        <div class="banner">
          <button type="button" class="back">${ICON.back}<span class="lbl">${esc(T("back_label"))}</span></button>
          <button type="button" class="next"><span class="lbl">${esc(T("next_label"))}</span>${ICON.next}</button>
          <div class="where"><span class="count"></span><span class="sect"></span></div>
          <button type="button" class="notes-btn" aria-pressed="false">${ICON.notes}<span class="lbl">${esc(T("notes_label"))}</span></button>
          <button type="button" class="fs" aria-label="${esc(T("fullscreen_label"))}" title="${esc(T("fullscreen_label"))}">${ICON.expand}</button>
        </div>
        <div class="timing">
          <div class="track">
            <div class="blocks">${sections.map((s, k) => `<div class="block${k % 2 ? " alt" : ""}" data-id="${esc(s.id)}" style="--m:${Number(s.minutes) || 0}" title="${esc(s.name)}"><span>${esc(s.name)}</span></div>`).join("")}</div>
            <div class="marker target-marker" aria-hidden="true"></div>
            <div class="marker clock" aria-hidden="true" hidden></div>
          </div>
          <div class="ticks" aria-hidden="true">${[0, 15, 30, lessonMin].map(m => `<span style="left:${(m / lessonMin) * 100}%">${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}</span>`).join("")}</div>
          <div class="trow">
            <span class="target"></span><span class="elapsed"></span><span class="status" role="status"></span>
            <span class="btns"><button type="button" class="start">${esc(T("start_label"))}</button><button type="button" class="reset">${esc(T("reset_clock_label"))}</button></span>
          </div>
        </div>
      </div>
      <div class="notes" hidden><h2>${esc(T("notes_label"))}</h2><div class="notes-body"></div></div>
      <p class="sr live" aria-live="polite"></p>
    </div>`;
  el.appendChild(host);
  const $ = s => root.querySelector(s);
  const deck = $(".deck"), viewport = $(".viewport"), stage = $(".stage"), embed = $(".embed"), notes = $(".notes");

  // ----- fit the 1920 x 1080 stage (and the embedded widget's box) into the viewport -----
  let box = { x: 0, y: 0, s: 1 };
  function fit() {
    const w = viewport.clientWidth, h = viewport.clientHeight;
    if (!w || !h) return;
    const s = Math.min(w / 1920, h / 1080);
    box = { x: (w - 1920 * s) / 2, y: (h - 1080 * s) / 2, s };
    stage.style.transform = `translate(${box.x}px, ${box.y}px) scale(${s})`;
    Object.assign(embed.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${1920 * s}px`, height: `${1080 * s}px` });
    if (isFull()) notes.style.bottom = `${$(".chrome").offsetHeight}px`; else notes.style.bottom = "";
  }
  new ResizeObserver(fit).observe(viewport);

  // ----- one slide -----
  const maxStep = s => (s.layout === "points" && Array.isArray(s.points) ? Math.min(4, s.points.length) : 0);
  function slideHTML(s, n) {
    const hl = s.highlight || [];
    const logo = `<div class="logo"><img alt="" src="${LOGO}"></div>`;
    const page = `<div class="pageno" aria-hidden="true">${n}</div>`;
    let body = "";
    if (s.layout === "title") {
      const lines = Math.ceil(String(s.heading || "").length / 22);
      const subTop = 330 + Math.min(3, lines) * 122 + 40;
      body = `<div class="l-title"><h1>${highlight(s.heading || "", hl)}</h1>
        <div class="rule" style="top:${subTop - 34}px"></div>
        ${s.subheading ? `<p class="sub" style="top:${subTop}px">${esc(s.subheading)}</p>` : ""}</div>`;
    } else if (s.layout === "points") {
      const pts = (s.points || []).slice(0, 4);
      const art = ART[s.art];
      body = `<div class="l-points"><h1>${highlight(s.heading || "", hl)}</h1>
        <ul class="pts${art ? "" : " wide"}">${pts.map(p => `<li class="pt">${highlight(p, hl)}</li>`).join("")}</ul>
        ${art ? `<div class="art"><svg viewBox="0 0 600 600" aria-hidden="true">${art(labels)}</svg></div>` : ""}</div>`;
    } else if (s.layout === "image") {
      body = `<div class="l-image"><h1>${highlight(s.heading || "", hl)}</h1>
        <figure><img src="${esc(resolveAsset(s.image))}" alt="${esc(s.alt || "")}">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure></div>`;
    } else if (s.layout === "discuss") {
      body = `<div class="l-discuss"><h1>${highlight(T("discuss_heading"), [T("discuss_heading")])}</h1>
        <ol class="qs">${(s.questions || []).slice(0, 3).map(q => `<li>${esc(q)}</li>`).join("")}</ol>
        <div class="bubble">${BUBBLE}</div></div>`;
    } else if (s.layout === "widget") {
      return `<div class="loading" aria-hidden="true"></div>${page}`;
    }
    return logo + body + page;
  }
  const headingOf = s => s.layout === "discuss" ? T("discuss_heading")
    : s.layout === "widget" ? String((s.data && (s.data.title || s.data.question || s.data.session_title || s.data.heading || s.data.eyebrow)) || "")
    : String(s.heading || "");

  // ----- embedded widgets -----
  // A slide widget marks its steps with dots (#dots, the current one has class "now") and moves between them with
  // the arrow keys. The deck reads those dots so that Next and Back go through every step before changing slide.
  let cleanup = null, token = 0, embedReady = true;
  // A new iframe first holds an empty placeholder page; wait for the widget's own page (srcdoc) to be parsed.
  // Images may still be loading, which is fine.
  function embedDoc() {
    const f = embed.querySelector("iframe");
    try {
      const d = f && f.contentDocument;
      return d && d.URL.startsWith("about:srcdoc") && d.readyState !== "loading" ? d : null;   // a widget may add #step to its URL
    } catch (e) { return null; }
  }
  function embedSteps() {
    const d = embedDoc();
    if (!d) return null;
    const dots = [...d.querySelectorAll("#dots button")];
    if (dots.length < 2) return null;
    return { d, dots, now: Math.max(0, dots.findIndex(b => b.classList.contains("now"))), last: dots.length - 1 };
  }
  const embedKey = (d, key) => d.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
  // Once the widget's page has loaded: optionally jump to its last step (when coming back), and let the arrow keys
  // pressed inside the widget carry on to the next or previous slide at either end of its steps.
  function whenEmbedLoaded(atEnd) {
    const f = embed.querySelector("iframe");
    if (!f) { embedReady = true; return; }
    const my = token;
    const ready = () => {
      if (my !== token) return;
      const d = embedDoc();
      if (!d) { setTimeout(ready, 50); return; }
      if (atEnd) { const st = embedSteps(); if (st && st.now < st.last) st.dots[st.last].click(); }
      d.addEventListener("keydown", e => {
        if (e.altKey || e.ctrlKey || e.metaKey || !e.isTrusted) return;
        const st = embedSteps(), k = e.key;
        if ((k === "ArrowRight" || k === "PageDown") && (!st || st.now >= st.last)) { e.preventDefault(); e.stopImmediatePropagation(); next(); updateChrome(); deck.focus({ preventScroll: true }); }
        else if ((k === "ArrowLeft" || k === "PageUp") && (!st || st.now <= 0)) { e.preventDefault(); e.stopImmediatePropagation(); back(); deck.focus({ preventScroll: true }); }
        else if (k === "n" || k === "N") { e.preventDefault(); toggleNotes(); }
        else if (k === "f" || k === "F") { e.preventDefault(); toggleFull(); }
      }, true);
      // keep Back and Next up to date when the widget is clicked or stepped from inside
      for (const ev of ["click", "keyup"]) d.addEventListener(ev, () => setTimeout(updateChrome, 0));
      embedReady = true;
      updateChrome();
    };
    ready();
  }
  function clearEmbed() {
    token++;
    if (typeof cleanup === "function") { try { cleanup(); } catch (e) { /* widget already gone */ } }
    cleanup = null;
    embed.innerHTML = ""; embed.className = "embed";
  }
  async function showWidget(s, layer, atEnd) {
    const my = ++token;
    try {
      const mod = await import(resolveAsset(s.widget));
      if (my !== token) return;
      const data = s.data && typeof s.data === "object" ? s.data : {};
      const out = mod.default.render({ model: { get: k => data[k], set() {}, on() {}, off() {}, save_changes() {} }, el: embed });
      cleanup = typeof out === "function" ? out : null;
      embed.className = REDUCED ? "embed on" : "embed on fade";
      const sp = layer.querySelector(".loading"); if (sp) sp.remove();
      whenEmbedLoaded(atEnd);
    } catch (e) {
      if (my !== token) return;
      embedReady = true;
      // Fallback: the widget's heading and a link to the activity on the main page.
      const sp = layer.querySelector(".loading"); if (sp) sp.remove();
      const div = document.createElement("div");
      div.className = "fallback";
      div.innerHTML = `<div class="logo"><img alt="" src="${LOGO}"></div><h1>${esc(headingOf(s))}</h1>
        <a href="${esc(new URL(MAIN_PAGE, location.href).href)}" target="_blank" rel="noopener">${esc(T("open_activity_label"))}</a>`;
      layer.appendChild(div);
    }
  }

  // ----- navigation -----
  let cur = -1, step = 0;
  function reveal(layer, upto, animate) {
    layer.classList.toggle("instant", !animate);
    layer.querySelectorAll(".pt").forEach((li, k) => li.classList.toggle("on", k < upto));
  }
  function go(n, toStep, dir) {
    if (!total) return;
    n = Math.max(0, Math.min(total - 1, n));
    const s = slides[n];
    const full = maxStep(s);
    const nextStep = REDUCED ? full : Math.max(0, Math.min(full, toStep === "full" ? full : toStep));
    if (n === cur) { step = nextStep; reveal(stage.querySelector(".slide:last-child"), step, true); return; }
    clearEmbed();
    stage.querySelectorAll(".slide.out-next, .slide.out-back").forEach(x => x.remove());
    const old = stage.querySelector(".slide");
    const layer = document.createElement("div");
    layer.className = "slide";
    layer.innerHTML = slideHTML(s, n + 1);
    stage.appendChild(layer);
    reveal(layer, nextStep, false);
    const animate = !REDUCED && old && dir;
    if (old) {
      if (animate) {
        old.classList.add(dir > 0 ? "out-next" : "out-back");
        layer.classList.add(dir > 0 ? "in-next" : "in-back");
        setTimeout(() => old.remove(), 440);
      } else old.remove();
    }
    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add("lit")));
    cur = n; step = nextStep;
    embedReady = s.layout !== "widget";
    if (s.layout === "widget") setTimeout(() => { if (cur === n) showWidget(s, layer, toStep === "full"); }, animate ? 420 : 0);
    updateChrome();
    announce(`${fill(T("slide_label"), { n: n + 1, total })}: ${headingOf(s)}`);
  }
  function next() {
    const s = slides[cur];
    if (s && s.layout === "widget") {
      if (!embedReady) return;                 // still loading: never skip a widget's steps
      const st = embedSteps();
      if (st && st.now < st.last) { embedKey(st.d, "ArrowRight"); updateChrome(); return; }
    }
    if (s && step < maxStep(s)) {
      step++;
      reveal(stage.querySelector(".slide:last-child"), step, true);
      announce(String(s.points[step - 1]));
    } else if (cur < total - 1) go(cur + 1, 0, 1);
  }
  function back() {
    const s = slides[cur];
    if (s && s.layout === "widget") {
      if (!embedReady) return;
      const st = embedSteps();
      if (st && st.now > 0) { embedKey(st.d, "ArrowLeft"); updateChrome(); return; }
    }
    if (cur > 0) go(cur - 1, "full", -1);
  }
  function announce(t) { $(".live").textContent = t; }

  // ----- banner, timing guide and notes -----
  function updateChrome() {
    const s = slides[cur] || {};
    $(".count").textContent = fill(T("slide_label"), { n: cur + 1, total });
    $(".sect").textContent = sectionOf(s).name || "";
    const st = s.layout === "widget" ? embedSteps() : null;
    $(".back").disabled = cur <= 0 && !(st && st.now > 0);
    $(".next").disabled = cur >= total - 1 && step >= maxStep(s) && !(st && st.now < st.last);
    root.querySelectorAll(".block").forEach(b => b.classList.toggle("now", b.dataset.id === s.section));
    const tm = minutesOf(s.target);
    $(".target-marker").style.left = `${Math.min(100, (tm / lessonMin) * 100)}%`;
    $(".target").textContent = s.target ? fill(T("target_label"), { target: s.target }) : "";
    $(".notes-body").innerHTML = notesHTML(s.notes);
    updateClock();
  }

  let running = false, startedAt = 0, banked = 0, ticker = null;
  const elapsed = () => banked + (running ? Date.now() - startedAt : 0);
  function updateClock() {
    const ms = elapsed(), started = running || ms > 0;
    const cm = $(".marker.clock");
    cm.hidden = !started;
    cm.style.left = `${Math.min(100, (ms / 60000 / lessonMin) * 100)}%`;
    $(".elapsed").textContent = started ? fill(T("elapsed_label"), { elapsed: clockText(ms) }) : "";
    const s = slides[cur] || {};
    const diff = ms / 60000 - minutesOf(s.target);
    const st = $(".status");
    if (!started || !s.target || Math.abs(diff) <= 3) st.innerHTML = "";
    else st.innerHTML = `${ICON.clock}<span>${esc(diff > 0 ? T("behind_label") : T("ahead_label"))}</span>`;
    $(".start").textContent = running ? T("pause_label") : T("start_label");
  }
  $(".start").addEventListener("click", () => {
    if (running) { banked += Date.now() - startedAt; running = false; clearInterval(ticker); }
    else { startedAt = Date.now(); running = true; ticker = setInterval(updateClock, 1000); }
    updateClock();
  });
  $(".reset").addEventListener("click", () => { running = false; banked = 0; clearInterval(ticker); updateClock(); });

  function toggleNotes(force) {
    const show = force === undefined ? notes.hidden : force;
    notes.hidden = !show;
    $(".notes-btn").setAttribute("aria-pressed", String(show));
    fit();
  }

  // ----- full screen (on the deck's own box, so no iframe permission is needed) -----
  const isFull = () => root.fullscreenElement === deck || document.fullscreenElement === deck;
  function toggleFull() {
    try {
      if (isFull()) { const p = document.exitFullscreen && document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); }
      else if (deck.requestFullscreen) { const p = deck.requestFullscreen(); if (p && p.catch) p.catch(() => {}); }
    } catch (e) { /* the browser said no: keep working in the page */ }
  }
  const onFull = () => {
    const full = isFull();
    $(".fs").innerHTML = full ? ICON.shrink : ICON.expand;
    $(".fs").setAttribute("aria-label", full ? T("exit_fullscreen_label") : T("fullscreen_label"));
    $(".fs").title = full ? T("exit_fullscreen_label") : T("fullscreen_label");
    requestAnimationFrame(fit);
  };
  document.addEventListener("fullscreenchange", onFull);

  // ----- input -----
  $(".back").addEventListener("click", () => { back(); updateChrome(); });
  $(".next").addEventListener("click", () => { next(); updateChrome(); });
  $(".notes-btn").addEventListener("click", () => toggleNotes());
  $(".fs").addEventListener("click", toggleFull);
  viewport.addEventListener("click", e => {
    if (e.target.closest(".embed") || e.target.closest("a")) return;
    next(); updateChrome(); deck.focus({ preventScroll: true });
  });
  deck.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const onButton = e.target.closest && e.target.closest("button, a");
    const k = e.key;
    if (k === "ArrowRight" || k === "PageDown" || (k === " " && !onButton)) { e.preventDefault(); next(); updateChrome(); }
    else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); back(); }
    else if (k === "Home") { e.preventDefault(); go(0, 0, -1); }
    else if (k === "End") { e.preventDefault(); go(total - 1, "full", 1); }
    else if (k === "f" || k === "F") { e.preventDefault(); toggleFull(); }
    else if (k === "n" || k === "N") { e.preventDefault(); toggleNotes(); }
  });

  go(0, 0, 0);
  fit();
  return () => { clearEmbed(); clearInterval(ticker); document.removeEventListener("fullscreenchange", onFull); host.remove(); };
}

export default { render };
