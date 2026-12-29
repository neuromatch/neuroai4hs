// Key word cards for the {anywidget} directive: a grid of index cards pinned to notebook paper.
// Click a card to open it large, with its drawing, meaning, an everyday example and where it appears in the session.
// Design and drawings live here; every word comes from the page (the JSON in the directive's body).
// Any field left out falls back to the default below. Text in {curly brackets} is filled in by the widget.
// Unlike the slide widgets, this one is not a fixed 16:9 slide: the grid reflows to fewer columns on narrow screens.
// It draws into its own shadow root, so its styles stay separate from the page.

const DEFAULTS = {
  "heading": "Key words",
  "instructions": "Click a card to open it. Use the arrows to move between cards.",
  "open_label": "Open",
  "close_label": "Back to all cards",
  "next_label": "Next word",
  "back_label": "Previous word",
  "meaning_heading": "What it means",
  "example_heading": "An everyday example",
  "session_heading": "Where you'll see it",
  "progress_label": "{n} of {total}",
  "cards": [],
  "art_labels": {
    "name": "Jennifer",
    "hippocampus": "hippocampus"
  }
};

const LOGO = "data:image/png;base64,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";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fill = (tpl, vals) => String(tpl || "").replace(/\{(\w+)\}/g, (m, k) => (k in vals ? vals[k] : m));

// ---------- drawings: one per "art" value, all on a 240 x 180 canvas ----------
const INK = "#0b1020", PEN = "#2f5fb3", HAND = `font-family="Segoe Print, Bradley Hand, Chalkboard SE, Comic Sans MS, sans-serif"`;
const arrowHead = (x, y, dir = 0, c = INK) => `<path d="M0 -7 L12 0 L0 7 Z" fill="${c}" transform="translate(${x} ${y}) rotate(${dir})"/>`;
const HEAD = (x, y, s = 1, fill = "#fff") => `<path transform="translate(${x} ${y}) scale(${s})" d="M34 150 C30 132 22 122 22 104 C10 96 12 80 20 72 C24 40 50 20 82 20 C116 20 140 46 138 78 L150 100 C152 104 150 106 146 106 L138 106 C140 116 138 126 130 130 C122 134 110 132 104 134 L102 150 Z" fill="${fill}" stroke="${INK}" stroke-width="${3.5 / s}" stroke-linejoin="round"/>`;
// a small invented logo: a ring with a star, in the course colors (not a real brand)
const LOGO_MARK = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fc83b3" stroke="${INK}" stroke-width="3"/><circle r="${r * 0.62}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
  <path transform="scale(${r / 30})" d="M0 -14 L4 -4 L14 -4 L6 2 L9 12 L0 6 L-9 12 L-6 2 L-14 -4 L-4 -4 Z" fill="#ffd23f" stroke="${INK}" stroke-width="2"/></g>`;
const GRID = (lit) => {
  let g = "";
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const v = lit(r, c);
    g += `<circle cx="${42 + c * 26}" cy="${38 + r * 26}" r="9" fill="${v ? `rgba(255,210,63,${v})` : "#fff"}" stroke="${v ? INK : "#aab2c0"}" stroke-width="${v ? 2.5 : 2}"/>`;
  }
  return g;
};
const ART = {
  representation: () => `
    ${HEAD(4, 14, 1)}
    <circle cx="80" cy="74" r="26" fill="rgba(255,210,63,.45)"/>
    ${LOGO_MARK(80, 74, 15)}
    <path d="M110 74 C140 60 160 60 172 70" fill="none" stroke="${PEN}" stroke-width="3" stroke-dasharray="6 6"/>${arrowHead(172, 72, 30, PEN)}
    ${LOGO_MARK(200, 92, 28)}`,
  completion: () => `
    <path d="M120 28 A62 62 0 0 0 120 152 Z" fill="#7fc3e1" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M120 28 A62 62 0 0 1 120 152" fill="none" stroke="${PEN}" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>`,
  aphantasia: () => `
    ${HEAD(0, 34, 0.9)}
    <g fill="#fff" stroke="${INK}" stroke-width="3"><circle cx="134" cy="66" r="5"/><circle cx="146" cy="54" r="7"/></g>
    <ellipse cx="166" cy="40" rx="30" ry="22" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="7 6"/>
    <g fill="#fff" stroke="${INK}" stroke-width="3"><circle cx="150" cy="104" r="5"/><circle cx="164" cy="112" r="7"/></g>
    <ellipse cx="200" cy="128" rx="34" ry="28" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <path d="M200 112 C186 104 176 116 180 130 C184 146 196 150 200 144 C204 150 216 146 220 130 C224 116 214 104 200 112 Z" fill="#d62828" stroke="${INK}" stroke-width="2.5"/>
    <path d="M200 112 C200 106 202 102 206 100" fill="none" stroke="${INK}" stroke-width="2.5"/>`,
  concept: L => `
    <g transform="translate(14 14)"><rect width="56" height="44" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <rect x="6" y="6" width="44" height="32" fill="#cfe0f2"/><circle cx="28" cy="18" r="7" fill="#f1c27d" stroke="${INK}" stroke-width="2"/><path d="M16 38 Q28 22 40 38 Z" fill="#7fc3e1" stroke="${INK}" stroke-width="2"/></g>
    <g transform="translate(14 72)"><rect width="56" height="40" rx="3" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <circle cx="26" cy="20" r="11" fill="none" stroke="#5b6478" stroke-width="2"/><path d="M21 18 h1 M30 18 h1 M21 25 q5 4 10 0" stroke="#5b6478" stroke-width="2" fill="none"/>
      <path d="M44 10 L58 -4 L63 1 L49 15 Z" fill="#ffd23f" stroke="${INK}" stroke-width="2"/></g>
    <g transform="translate(14 126)"><rect width="66" height="36" rx="6" fill="#fff6cf" stroke="${INK}" stroke-width="3"/>
      <text x="33" y="24" ${HAND} font-size="15" fill="${PEN}" text-anchor="middle">${esc(L.name)}</text></g>
    <g stroke="${INK}" stroke-width="3" fill="none"><path d="M74 36 C110 40 130 70 150 84"/><path d="M76 92 H148"/><path d="M84 144 C114 136 130 112 150 100"/></g>
    ${arrowHead(150, 84, 35)}${arrowHead(150, 92, 0)}${arrowHead(150, 100, -35)}
    <g transform="translate(186 92)"><path d="M0 -26 L6 -42 M20 -16 L34 -24 M22 12 L38 18 M4 26 L8 42 M-22 14 L-30 22" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle r="24" fill="#fc83b3" stroke="${INK}" stroke-width="3.5"/><circle r="8" fill="${INK}"/></g>`,
  hippocampus: L => `
    <path d="M40 120 C14 110 12 70 36 56 C40 28 76 16 104 26 C126 10 172 14 186 40 C214 46 228 78 214 102 C222 128 196 148 170 140 C156 156 120 158 104 146 C86 156 52 148 40 120 Z" fill="#fde3ee" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M70 60 C90 50 110 64 128 56 M150 50 C170 58 186 54 196 72 M58 96 C78 88 92 104 112 98" fill="none" stroke="#e6a6c2" stroke-width="3" stroke-linecap="round"/>
    <circle cx="140" cy="104" r="26" fill="rgba(255,210,63,.45)"/>
    <path d="M118 96 C124 86 140 84 150 92 C160 100 158 116 146 118 C136 120 134 110 140 106" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M118 96 C124 86 140 84 150 92 C160 100 158 116 146 118 C136 120 134 110 140 106" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>
    <path d="M168 132 L190 160" stroke="${PEN}" stroke-width="2.5"/>
    <text x="236" y="174" ${HAND} font-size="15" fill="${PEN}" text-anchor="end">${esc(L.hippocampus)}</text>`,
  sparse: () => GRID((r, c) => (r === 2 && (c === 4 || c === 5)) || (r === 1 && c === 4) ? 1 : 0),
  dense: () => GRID((r, c) => [0.25, 0.9, 0.5, 0.15, 0.7, 1, 0.35][(r * 3 + c * 5) % 7]),
  hopfield: () => {
    const on = new Set(["0,1", "0,3", "2,0", "2,4", "3,1", "3,2", "3,3"]);
    let g = "";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) g += `<rect x="${64 + c * 24}" y="${30 + r * 24}" width="22" height="22" rx="3" fill="${on.has(r + "," + c) ? INK : "#fff"}" stroke="${INK}" stroke-width="2.5"/>`;
    const ctr = (r, c) => [75 + c * 24, 41 + r * 24];
    const links = [[[0, 1], [3, 2]], [[0, 3], [3, 3]], [[2, 0], [3, 1]], [[2, 4], [0, 3]], [[0, 1], [2, 0]]];
    const ls = links.map(([a, b]) => { const [x1, y1] = ctr(...a), [x2, y2] = ctr(...b); const mx = (x1 + x2) / 2 + 30, my = (y1 + y2) / 2 - 18; return `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${PEN}" stroke-width="3" opacity=".85"/>`; }).join("");
    return g + ls + links.flat().map(([r, c]) => { const [x, y] = ctr(r, c); return `<circle cx="${x}" cy="${y}" r="4" fill="#ffd23f" stroke="${INK}" stroke-width="1.5"/>`; }).join("");
  },
  feature_ai: () => {
    const col = (x, n) => Array.from({ length: n }, (_, i) => [x, 34 + i * (112 / (n - 1))]);
    const A = col(30, 4), B = col(96, 5), C = col(162, 5), D = col(218, 3);
    let g = "";
    for (const [p, q] of [[A, B], [B, C], [C, D]]) for (const [x1, y1] of p) for (const [x2, y2] of q) g += `<path d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c3c9d4" stroke-width="1.6"/>`;
    const path = [A[1], B[3], C[1], D[1]];
    let h = "";
    for (let i = 0; i < 3; i++) { const [x1, y1] = path[i], [x2, y2] = path[i + 1]; h += `<path d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#f28c28" stroke-width="5" stroke-linecap="round"/>`; }
    const nodes = [...A, ...B, ...C, ...D].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${path.some(([px, py]) => px === x && py === y) ? "#ffd23f" : "#fff"}" stroke="${INK}" stroke-width="2.5"/>`).join("");
    return g + h + nodes;
  },
  bias: () => `
    <path d="M6 54 C40 54 50 150 92 150 C132 150 134 74 158 74 C180 74 186 106 204 106 C222 106 226 66 236 62 L236 176 L6 176 Z" fill="#a9dbb4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="124" cy="104" r="12" fill="#fc83b3" stroke="${INK}" stroke-width="3"/>
    <path d="M118 128 C112 138 104 144 96 146" fill="none" stroke="${PEN}" stroke-width="3" stroke-dasharray="5 5"/>${arrowHead(96, 146, 160, PEN)}
    <path d="M140 92 l8 -4 M142 102 l9 -2" stroke="${PEN}" stroke-width="2.5" stroke-linecap="round"/>`,
};
function drawing(art, labels) {
  const f = ART[art];
  return `<svg viewBox="0 0 240 180" aria-hidden="true" focusable="false">${f ? f(labels) : ""}</svg>`;
}

const STYLE = `
  :host{all:initial; display:block}
  *{box-sizing:border-box}
  .wrap{
    --navy:#10172a; --ink:#0b1020; --yellow:#ffd23f; --muted:#5b6478; --pen:#2f5fb3;
    --paper:#fdfcf7; --rule:#cfe0f2; --margin:#f2a7a7;
    --font:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    --hand:"Segoe Print","Bradley Hand","Chalkboard SE","Comic Sans MS",system-ui,sans-serif;
    --ease:cubic-bezier(.65,0,.35,1);
    container-type:inline-size;
    position:relative; margin:8px 0; padding:22px 22px 26px 64px; border-radius:12px; overflow:hidden;
    font-family:var(--font); color:var(--navy); -webkit-font-smoothing:antialiased;
    background-color:var(--paper);
    background-image:
      linear-gradient(90deg, transparent 44px, var(--margin) 44px, var(--margin) 46px, transparent 46px),
      repeating-linear-gradient(180deg, transparent 0, transparent 29px, var(--rule) 29px, var(--rule) 30px);
    box-shadow:0 1px 6px rgba(0,0,0,.18);
  }
  .logo{display:block; width:120px; height:auto; margin:0 0 10px}
  h2{margin:0; font-size:28px; line-height:1.15; font-weight:800}
  .inst{margin:6px 0 18px; font-size:15px; font-weight:600; color:var(--muted)}
  button{font:inherit; color:inherit; cursor:pointer}
  button:focus-visible{outline:4px solid var(--pen); outline-offset:3px}

  /* grid of pinned index cards: 5 across at full width, fewer when narrow */
  .grid{list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(5, 1fr); gap:22px 12px}
  @container (max-width:580px){ .grid{grid-template-columns:repeat(3, 1fr)} }
  @container (max-width:380px){ .grid{grid-template-columns:repeat(2, 1fr)} }
  .grid li{display:flex}
  .card{
    position:relative; width:100%; height:100%; padding:16px 8px 10px; border:2px solid var(--ink); border-radius:6px;
    background:#fff; box-shadow:0 3px 0 var(--ink); text-align:center;
    background-image:linear-gradient(180deg, transparent 30px, #f6b3b3 30px, #f6b3b3 32px, transparent 32px);
    transform:rotate(var(--tilt)); transition:transform .25s var(--ease), box-shadow .25s var(--ease);
  }
  .card:hover, .card:focus-visible{transform:rotate(0deg) translateY(-4px); box-shadow:0 7px 0 var(--ink)}
  .card svg{display:block; width:100%; height:auto; margin-top:6px}
  .card .term{display:block; margin-top:4px; font-size:13.5px; font-weight:800; line-height:1.2; min-height:2.4em}
  .pin{position:absolute; top:-9px; left:50%; width:18px; height:18px; margin-left:-9px; border-radius:50%; border:2px solid var(--ink); background:var(--pin, #fc83b3)}
  .tick{position:absolute; top:6px; right:6px; width:24px; height:24px; border-radius:50%; background:var(--yellow); border:2px solid var(--ink); display:none}
  .tick svg{width:100%; height:100%; margin:0}
  .card.seen .tick{display:block}

  /* one card open */
  .detail{position:relative; border:2.5px solid var(--ink); border-radius:8px; background:#fff; box-shadow:0 5px 0 var(--ink); padding:22px 24px 18px; display:grid; grid-template-columns:minmax(0, 5fr) minmax(0, 6fr); gap:10px 26px; align-items:start}
  @container (max-width:560px){ .detail{grid-template-columns:1fr} }
  .detail.enter{animation:lift .42s var(--ease) both}
  .detail.swap .art, .detail.swap .text{animation:swap .3s var(--ease) both}
  @keyframes lift{from{opacity:0; transform:perspective(900px) rotateX(18deg) translateY(30px) scale(.94)}}
  @keyframes swap{from{opacity:0; transform:translateX(var(--from, 24px))}}
  .detail .art svg{display:block; width:100%; height:auto}
  .detail h3{margin:0 0 6px; font-size:30px; line-height:1.15; font-weight:800}
  .detail h3 .hl{background-image:linear-gradient(transparent 58%, rgba(255,210,63,.75) 58%, rgba(255,210,63,.75) 92%, transparent 92%); padding:0 .08em}
  .detail h4{margin:14px 0 2px; font-family:var(--hand); font-size:17px; font-weight:700; color:var(--pen)}
  .detail p{margin:0; font-size:17px; line-height:1.45}
  .detail h3:focus{outline:none}
  .bar{grid-column:1 / -1; display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:14px; padding-top:14px; border-top:2px dashed var(--rule)}
  .bar button{font-size:15px; font-weight:800; padding:7px 16px; border:2.5px solid var(--ink); border-radius:999px; background:var(--paper); box-shadow:0 3px 0 var(--ink)}
  .bar .next{background:var(--yellow)}
  .bar .prog{margin-left:auto; font-family:var(--hand); font-size:17px; font-weight:700; color:var(--pen)}
  .sr{position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap}
  @media (prefers-reduced-motion:reduce){ *{transition:none !important; animation:none !important} }
`;

const TICK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5 L10.5 17 L18 8" fill="none" stroke="#0b1020" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const PINS = ["#fc83b3", "#7fc3e1", "#ffd23f", "#f28c28", "#a9dbb4"];
const TILTS = [-2.2, 1.6, -0.8, 2.4, -1.8, 1.1, -2.6, 0.9, 2, -1.3];

function render({ model, el }) {
  const get = k => {
    let v;
    try { v = model.get(k); } catch (e) { /* no JSON body */ }
    return v === undefined || v === null ? DEFAULTS[k] : v;
  };
  const cards = (Array.isArray(get("cards")) ? get("cards") : []).filter(c => c && c.term);
  const labels = Object.assign({}, DEFAULTS.art_labels, get("art_labels") || {});
  const seen = new Set();
  let open = -1;

  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>${STYLE}</style>
    <div class="wrap">
      <img class="logo" alt="Neuromatch" src="${LOGO}">
      <h2>${esc(get("heading"))}</h2>
      <p class="inst">${esc(get("instructions"))}</p>
      <div class="view"></div>
      <p class="sr" aria-live="polite"></p>
    </div>`;
  el.appendChild(host);
  const view = root.querySelector(".view"), live = root.querySelector("[aria-live]");

  function showGrid(focusIndex) {
    open = -1;
    view.innerHTML = `<ul class="grid" role="list">${cards.map((c, i) => `
      <li><button type="button" class="card${seen.has(i) ? " seen" : ""}" data-i="${i}" style="--tilt:${TILTS[i % TILTS.length]}deg; --pin:${PINS[i % PINS.length]}" aria-label="${esc(c.term)}" title="${esc(get("open_label"))}: ${esc(c.term)}">
        <span class="pin" aria-hidden="true"></span><span class="tick" aria-hidden="true">${TICK}</span>
        ${drawing(c.art, labels)}<span class="term" aria-hidden="true">${esc(c.term)}</span>
      </button></li>`).join("")}</ul>`;
    view.querySelectorAll(".card").forEach(b => b.addEventListener("click", () => showCard(Number(b.dataset.i), "enter")));
    if (focusIndex >= 0) { const b = view.querySelector(`.card[data-i="${focusIndex}"]`); if (b) b.focus(); }
  }

  function showCard(i, how, dir = 1) {
    if (!cards.length) return;
    open = (i + cards.length) % cards.length;
    seen.add(open);
    const c = cards[open];
    view.innerHTML = `<div class="detail ${how}" role="group" aria-label="${esc(c.term)}" style="--from:${dir * 24}px">
      <div class="art">${drawing(c.art, labels)}</div>
      <div class="text">
        <h3 tabindex="-1"><span class="hl">${esc(c.term)}</span></h3>
        <h4>${esc(get("meaning_heading"))}</h4><p>${esc(c.meaning || "")}</p>
        <h4>${esc(get("example_heading"))}</h4><p>${esc(c.example || "")}</p>
        <h4>${esc(get("session_heading"))}</h4><p>${esc(c.session || "")}</p>
      </div>
      <div class="bar">
        <button type="button" class="back">← ${esc(get("back_label"))}</button>
        <button type="button" class="next">${esc(get("next_label"))} →</button>
        <button type="button" class="close">${esc(get("close_label"))}</button>
        <span class="prog">${esc(fill(get("progress_label"), { n: open + 1, total: cards.length }))}</span>
      </div>
    </div>`;
    const d = view.querySelector(".detail");
    d.querySelector(".back").addEventListener("click", () => showCard(open - 1, "swap", -1));
    d.querySelector(".next").addEventListener("click", () => showCard(open + 1, "swap", 1));
    d.querySelector(".close").addEventListener("click", () => showGrid(open));
    live.textContent = `${c.term}. ${c.meaning || ""}`;
    if (how === "enter") d.querySelector("h3").focus();
    else d.querySelector(how === "swap" && dir < 0 ? ".back" : ".next").focus();
  }

  root.querySelector(".wrap").addEventListener("keydown", e => {
    if (open < 0) return;
    if (e.key === "ArrowRight") { e.preventDefault(); showCard(open + 1, "swap", 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); showCard(open - 1, "swap", -1); }
    else if (e.key === "Escape") { e.preventDefault(); showGrid(open); }
  });

  showGrid(-1);
  return () => host.remove();
}

export default { render };
