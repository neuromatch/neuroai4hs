// Song recommender activity: four sliders and a ranked top-5 list.
// Design and animation live here; every word comes from the page (the JSON in the directive's body).
// Any field left out falls back to the default below.

const DEFAULTS = {
  "eyebrow": "SESSION 1 · TRY IT",
  "title": "Be the recommendation model",
  "instructions": "Move the four sliders to describe the music you're in the mood for. The model ranks every song by how close it is to your settings.",
  "settings_heading": "Your settings",
  "settings_sub": "What do you feel like listening to?",
  "list_heading": "Recommended for you",
  "list_sub": "Top 5, ranked by match",
  "now_playing": "Now playing:",
  "note": "Song values are rough estimates made for this activity, not Spotify's data.",
  "features": [
    {
      "name": "Tempo",
      "left": "slow",
      "right": "fast",
      "start": 50
    },
    {
      "name": "Mood",
      "left": "sad",
      "right": "happy",
      "start": 50
    },
    {
      "name": "Energy",
      "left": "chill",
      "right": "intense",
      "start": 50
    },
    {
      "name": "Danceability",
      "left": "just listen",
      "right": "can't sit still",
      "start": 50
    }
  ],
  "songs": [
    {
      "title": "Espresso",
      "artist": "Sabrina Carpenter",
      "values": [
        55,
        80,
        70,
        85
      ]
    },
    {
      "title": "Not Like Us",
      "artist": "Kendrick Lamar",
      "values": [
        50,
        45,
        75,
        90
      ]
    },
    {
      "title": "Birds of a Feather",
      "artist": "Billie Eilish",
      "values": [
        50,
        55,
        45,
        70
      ]
    },
    {
      "title": "Die With A Smile",
      "artist": "Lady Gaga & Bruno Mars",
      "values": [
        30,
        45,
        50,
        45
      ]
    },
    {
      "title": "Good Luck, Babe!",
      "artist": "Chappell Roan",
      "values": [
        60,
        50,
        60,
        65
      ]
    },
    {
      "title": "Kill Bill",
      "artist": "SZA",
      "values": [
        40,
        40,
        45,
        65
      ]
    },
    {
      "title": "vampire",
      "artist": "Olivia Rodrigo",
      "values": [
        65,
        20,
        55,
        35
      ]
    },
    {
      "title": "Beautiful Things",
      "artist": "Benson Boone",
      "values": [
        45,
        30,
        60,
        40
      ]
    },
    {
      "title": "A Bar Song (Tipsy)",
      "artist": "Shaboozey",
      "values": [
        45,
        85,
        70,
        75
      ]
    },
    {
      "title": "Munch (Feelin' U)",
      "artist": "Ice Spice",
      "values": [
        65,
        60,
        70,
        85
      ]
    },
    {
      "title": "luther",
      "artist": "Kendrick Lamar & SZA",
      "values": [
        35,
        60,
        40,
        70
      ]
    },
    {
      "title": "DtMF",
      "artist": "Bad Bunny",
      "values": [
        50,
        50,
        60,
        75
      ]
    },
    {
      "title": "Flowers",
      "artist": "Miley Cyrus",
      "values": [
        55,
        70,
        65,
        75
      ]
    },
    {
      "title": "Anxiety",
      "artist": "Doechii",
      "values": [
        50,
        40,
        65,
        80
      ]
    }
  ]
};

const JSON_TOKENS = {"__FEATURES_JSON__": "features", "__SONGS_JSON__": "songs", "__TEXT_JSON__": ["now_playing"]};

const TEMPLATE = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>__PAGE_TITLE__</title>\n<style>\n  :root{\n    --navy:#10172a; --ink:#0b1020; --yellow:#ffd23f; --muted:#5b6478; --pen:#2f5fb3; --green:#1ed760;\n    --paper:#fdfcf7; --rule:#cfe0f2; --margin:#f2a7a7;\n    --font:system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;\n    --hand:\"Segoe Print\",\"Bradley Hand\",\"Chalkboard SE\",\"Comic Sans MS\",system-ui,sans-serif;\n    --ease:cubic-bezier(.65,0,.35,1);\n  }\n  *{box-sizing:border-box}\n  html,body{margin:0; height:100%; overflow:hidden; background:#d9d6cc}\n  body{font-family:var(--font); -webkit-font-smoothing:antialiased}\n  #stage{\n    position:absolute; left:0; top:0; width:1920px; height:1080px; transform-origin:0 0; overflow:hidden; color:var(--navy);\n    background-color:var(--paper);\n    background-image:\n      linear-gradient(90deg, transparent 219px, var(--margin) 219px, var(--margin) 222px, transparent 222px),\n      repeating-linear-gradient(180deg, transparent 0, transparent 47px, var(--rule) 47px, var(--rule) 48px);\n    background-position:0 0, 0 24px;\n  }\n  .hole{position:absolute; left:70px; width:46px; height:46px; border-radius:50%; background:#d9d6cc; box-shadow:inset 0 3px 6px rgba(0,0,0,.25)}\n  #logo{position:absolute; left:236px; top:34px; width:240px; padding:6px; background:var(--paper); border-radius:10px}\n  #logo img{display:block; width:100%; height:auto}\n\n  #head{position:absolute; left:300px; top:142px; right:80px}\n  #head .eyebrow{display:inline-block; font-size:22px; font-weight:800; letter-spacing:.1em; background:var(--yellow); border-radius:999px; padding:6px 20px}\n  #head h1{margin:12px 0 4px; font-size:50px; line-height:1.1; font-weight:800; letter-spacing:-.01em}\n  #head p{margin:0; font-size:24px; color:var(--muted)}\n\n  .card{position:absolute; top:330px; height:680px; background:#fff; border:4px solid var(--ink); border-radius:22px; box-shadow:0 6px 0 var(--ink); padding:26px 30px}\n  .card h2{margin:0 0 6px; font-size:28px; font-weight:800}\n  .card .sub{margin:0 0 18px; font-size:19px; color:var(--muted); line-height:1.3}\n\n  /* ---------- left: the four settings ---------- */\n  #settings{left:300px; width:760px}\n  .ctl{margin:0 0 26px}\n  .ctl .name{display:flex; justify-content:space-between; align-items:baseline; font-size:24px; font-weight:800}\n  .ctl .name b{font-size:24px; color:var(--pen); font-variant-numeric:tabular-nums}\n  .ctl .ends{display:flex; justify-content:space-between; font-size:17px; font-weight:600; color:var(--muted); margin-top:2px}\n  input[type=range]{-webkit-appearance:none; appearance:none; display:block; width:100%; height:44px; margin:4px 0 0; background:transparent; cursor:pointer}\n  input[type=range]:focus{outline:none}\n  input[type=range]::-webkit-slider-runnable-track{height:18px; border-radius:9px; border:3px solid var(--ink);\n    background:linear-gradient(90deg, var(--yellow) 0 var(--p,50%), #ece9e0 var(--p,50%) 100%)}\n  input[type=range]::-moz-range-track{height:12px; border-radius:9px; border:3px solid var(--ink);\n    background:linear-gradient(90deg, var(--yellow) 0 var(--p,50%), #ece9e0 var(--p,50%) 100%)}\n  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none; width:40px; height:40px; margin-top:-14px; border-radius:50%;\n    background:#fff; border:4px solid var(--ink); box-shadow:0 3px 0 var(--ink)}\n  input[type=range]::-moz-range-thumb{width:32px; height:32px; border-radius:50%; background:#fff; border:4px solid var(--ink); box-shadow:0 3px 0 var(--ink)}\n  input[type=range]:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 6px rgba(47,95,179,.35)}\n\n\n  /* ---------- right: the recommendation list ---------- */\n  #phone{position:absolute; left:1160px; top:300px; width:620px; height:740px; background:#121212; color:#fff;\n         border:5px solid var(--ink); border-radius:40px; box-shadow:0 8px 0 var(--ink); padding:34px 22px 22px; overflow:hidden}\n  #phone h2{margin:0 0 4px; font-size:28px; font-weight:800}\n  #phone .sub{margin:0 0 18px; font-size:17px; color:#b3b3b3}\n  #list{position:relative; height:520px}\n  .song-row{position:absolute; left:0; right:0; height:92px; display:flex; align-items:center; gap:12px; padding:0 12px;\n            border-radius:14px; transition:top .45s var(--ease), opacity .3s, background .3s}\n  .song-row.hidden{opacity:0; pointer-events:none}\n  .song-row.first{background:#1f3a2a}\n  .rank{width:26px; font-size:22px; font-weight:800; color:#b3b3b3; text-align:center; font-variant-numeric:tabular-nums}\n  .tile{flex:none; width:60px; height:60px; border-radius:8px; display:grid; place-items:center; font-weight:900; font-size:22px; color:#0b1020}\n  .meta{flex:1; min-width:0}\n  .meta .t{font-size:20px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}\n  .meta .a{font-size:16px; color:#b3b3b3; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}\n  .song-row.first .meta .t{color:var(--green)}\n  .match{font-size:18px; font-weight:800; color:#b3b3b3; font-variant-numeric:tabular-nums}\n  .eq{display:none; gap:3px; align-items:flex-end; height:22px; margin-right:2px}\n  .song-row.first .eq{display:flex}\n  .eq i{display:block; width:4px; background:var(--green); animation:eq .9s ease-in-out infinite alternate}\n  .eq i:nth-child(2){animation-delay:.2s} .eq i:nth-child(3){animation-delay:.4s}\n  @keyframes eq{from{height:4px} to{height:22px}}\n  #playing{position:absolute; left:22px; right:22px; bottom:20px; font-size:15px; color:#b3b3b3; text-align:center}\n  #note{position:absolute; left:300px; width:760px; top:1026px; font-size:16px; color:var(--muted); text-align:center; font-family:var(--hand)}\n\n  @media (prefers-reduced-motion:reduce){ *, *::before, *::after{animation:none !important; transition-duration:.01s !important} }\n</style>\n</head>\n<body>\n<div id=\"stage\" role=\"region\" aria-label=\"__PAGE_TITLE__\">\n  <div class=\"hole\" style=\"top:190px\"></div>\n  <div class=\"hole\" style=\"top:517px\"></div>\n  <div class=\"hole\" style=\"top:844px\"></div>\n  <div id=\"logo\"><img alt=\"Neuromatch\" src=\"data:image/png;base64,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\"></div>\n\n  <div id=\"head\">\n    <span class=\"eyebrow\">__EYEBROW__</span>\n    <h1>__TITLE__</h1>\n    <p>__INSTRUCTIONS__</p>\n  </div>\n\n  <div class=\"card\" id=\"settings\">\n    <h2>__SETTINGS_HEADING__</h2>\n    <p class=\"sub\">__SETTINGS_SUB__</p>\n    <div id=\"controls\"></div>\n  </div>\n\n\n  <div id=\"phone\">\n    <h2>__LIST_HEADING__</h2>\n    <p class=\"sub\">__LIST_SUB__</p>\n    <div id=\"list\"></div>\n    <div id=\"playing\"></div>\n  </div>\n  <div id=\"note\">__NOTE__</div>\n</div>\n\n<script>\n\"use strict\";\n/* Filled in from the page: features (name, left/right labels, start value) and songs (title, artist, values 0-100). */\nconst FEATURES = __FEATURES_JSON__;\nconst SONGS = __SONGS_JSON__;\nconst TEXT = __TEXT_JSON__;\nconst TILE_COLOURS = [\"#ffd23f\", \"#fc83b3\", \"#7fc3e1\", \"#f28c28\", \"#8fd18f\", \"#c9a7f0\", \"#f7a1a1\", \"#9fe0d0\"];\n\nconst esc = s => String(s).replace(/[&<>\"]/g, c => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\" }[c]));\nconst initials = t => String(t).replace(/[^A-Za-z0-9 ]/g, \"\").split(/\\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join(\"\");\nconst tile = (s, i) => `<div class=\"tile\" style=\"background:${TILE_COLOURS[i % TILE_COLOURS.length]}\">${esc(initials(s.title))}</div>`;\n\nconst values = FEATURES.map(f => Number(f.start ?? 50));\n\n// ---- the four sliders\nconst controls = document.getElementById(\"controls\");\nconst outs = FEATURES.map((f, k) => {\n  const d = document.createElement(\"div\");\n  d.className = \"ctl\";\n  d.innerHTML = `<div class=\"name\">${esc(f.name)}<b>${values[k]}</b></div>\n    <input type=\"range\" min=\"0\" max=\"100\" step=\"1\" value=\"${values[k]}\" aria-label=\"${esc(f.name)}\">\n    <div class=\"ends\"><span>${esc(f.left)}</span><span>${esc(f.right)}</span></div>`;\n  controls.appendChild(d);\n  const input = d.querySelector(\"input\"), out = d.querySelector(\"b\");\n  input.style.setProperty(\"--p\", values[k] + \"%\");\n  input.addEventListener(\"input\", () => {\n    values[k] = Number(input.value);\n    out.textContent = values[k];\n    input.style.setProperty(\"--p\", values[k] + \"%\");\n    update();\n  });\n  return out;\n});\n\n// ---- the recommendation list: one row per song, moved into place by rank\nconst list = document.getElementById(\"list\");\nconst songRows = SONGS.map((s, i) => {\n  const d = document.createElement(\"div\");\n  d.className = \"song-row hidden\";\n  d.innerHTML = `<div class=\"rank\"></div>${tile(s, i)}<div class=\"meta\"><div class=\"t\">${esc(s.title)}</div><div class=\"a\">${esc(s.artist)}</div></div>\n    <div class=\"eq\"><i></i><i></i><i></i></div><div class=\"match\"></div>`;\n  list.appendChild(d);\n  return d;\n});\n\n// match = 100 minus the average distance between your settings and the song's values\nconst matchOf = s => 100 - FEATURES.reduce((sum, _, k) => sum + Math.abs(values[k] - Number(s.values[k] ?? 50)), 0) / FEATURES.length;\n\nfunction update() {\n  const ranked = SONGS.map((s, i) => ({ s, i, m: matchOf(s) })).sort((a, b) => b.m - a.m);\n  ranked.forEach((r, pos) => {\n    const d = songRows[r.i];\n    d.style.top = (pos < 5 ? pos * 102 : 5 * 102) + \"px\";\n    d.classList.toggle(\"hidden\", pos >= 5);\n    d.classList.toggle(\"first\", pos === 0);\n    d.querySelector(\".rank\").textContent = pos + 1;\n    d.querySelector(\".match\").textContent = Math.round(r.m) + \"%\";\n  });\n  const top = ranked[0];\n  document.getElementById(\"playing\").textContent = `${TEXT.now_playing} ${top.s.title} \u00b7 ${top.s.artist}`;\n}\nupdate();\n\nfunction fit() {\n  const st = document.getElementById(\"stage\");\n  const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);\n  st.style.transform = `translate(${(window.innerWidth - 1920 * s) / 2}px, ${(window.innerHeight - 1080 * s) / 2}px) scale(${s})`;\n}\nwindow.addEventListener(\"resize\", fit);\nfit();\n</script>\n</body>\n</html>\n";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// JSON placed inside the slide's <script>, made safe for that position.
const jsonForScript = v => JSON.stringify(v).replace(/</g, "\\u003c");

function render({ model, el }) {
  const get = k => {
    let v;
    try { v = model.get(k); } catch (e) { /* no JSON body */ }
    return v === undefined || v === null ? DEFAULTS[k] : v;
  };
  let html = TEMPLATE;
  for (const [token, key] of Object.entries(JSON_TOKENS)) {
    const value = Array.isArray(key) ? Object.fromEntries(key.map(k => [k, get(k)])) : get(key);
    html = html.split(token).join(jsonForScript(value));
  }
  html = html.split("__PAGE_TITLE__").join(esc(get("title")));
  for (const [k, v] of Object.entries(DEFAULTS)) {
    if (typeof v === "string") html = html.split(`__${k.toUpperCase()}__`).join(esc(get(k)));
  }
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.18);margin:8px 0";
  const frame = document.createElement("iframe");
  frame.title = String(get("title"));
  frame.srcdoc = html;
  frame.setAttribute("allow", "fullscreen");
  frame.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0";
  wrap.appendChild(frame);
  el.appendChild(wrap);
  return () => wrap.remove();
}

export default { render };
