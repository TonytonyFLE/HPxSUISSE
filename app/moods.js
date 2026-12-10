/* Bulles d'humeur : une petite bulle en pixel art au-dessus d'un jeton (joie, peur, cœur, « ! », « ? »…).
   Le MJ la pose par le clic droit du jeton (section « Bulle d'humeur ») ou le bouton 💬 sous le jeton.
   - Temporaire (3, 6 ou 15 s) : gardée en mémoire seulement, jamais dans la sauvegarde ni dans ⌘Z.
   - Fixe : rangée sur le jeton (t.mood), enregistrée et annulable comme le reste.
   Une bulle temporaire passe devant une bulle fixe le temps de son affichage.
   Les téléphones reçoivent la bulle avec la scène (t.mood, ou t.moodTmp pour une bulle temporaire).
   Les dessins sont des grilles de pixels tracées dans un canvas : aucune image à charger. */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;

/* ---------- Dessins (bulle 16×16, icône 12×9 au centre) ---------- */
const PAL = {
  k: '#1d1626', f: '#fff8ea', s: '#e4d5ba',
  r: '#e23b3f', R: '#9e1f2c', o: '#ff9a3c', w: '#ffffff',
  b: '#4a9be8', B: '#2560b0', c: '#bfe0ff', C: '#86b6e6',
  y: '#ffd23f', Y: '#d8961c', g: '#9b98a6', G: '#5f5b6c',
  p: '#9a5ce0', P: '#5d2f9e', K: '#2a1f2e',
};
const FACE = ['...######...', '..########..', '.##########.', '.##########.', '.##########.', '.##########.', '.##########.', '..########..', '...######...'];
const face = (fill, shade, marks) => FACE.map((row, i) => row.split('').map((ch, j) => {
  const m = marks[i] && marks[i][j]; if (m && m !== '.') return m;
  if (ch !== '#') return '.';
  return (FACE[i][j + 1] !== '#' || (i >= 6 && FACE[i + 1] && FACE[i + 1][j] !== '#')) ? shade : fill;
}).join(''));
const MOODS = [
  { id: 'joie', label: 'Joie', px: face('y', 'Y', ['', '', '...K....K...', '..K.K..K.K..', '', '..K......K..', '...KKKKKK...']) },
  { id: 'triste', label: 'Tristesse', px: face('y', 'Y', ['', '', '..KK....KK..', '', '..b.........', '..b.KKKK....', '...K....K...']) },
  { id: 'peur', label: 'Peur', px: face('c', 'C', ['', '....B..B....', '...K....K...', '...K....K...', '', '...K.K.K....', '....K.K.K...']) },
  { id: 'colere', label: 'Colère', px: ['..rr....rr..', '..rR....Rr..', 'rrrR....RrrR', 'RRR......RRR', '............', 'rrr......rrr', 'rrrR....RrrR', '..rR....Rr..', '..RR....RR..'] },
  { id: 'surprise', label: 'Surprise', px: ['.....rR.....', '.....rR.....', '.....rR.....', '.....rR.....', '.....rR.....', '............', '.....rR.....', '.....RR.....', '............'] },
  { id: 'question', label: 'Question', px: ['....bbbb....', '...bB..bB...', '.......bB...', '......bB....', '.....bB.....', '.....bB.....', '............', '.....bB.....', '.....BB.....'] },
  { id: 'coeur', label: 'Cœur', px: ['............', '..rrr..rrr..', '.rwwrrrrrrR.', '.rwrrrrrrrR.', '.rrrrrrrrrR.', '..rrrrrrrR..', '...rrrrrR...', '....rrrR....', '.....rR.....'] },
  { id: 'sueur', label: 'Gêne / sueur', px: ['.....b......', '.....bb.....', '....bbbb....', '...bbbbbb...', '..bwbbbbbB..', '..bwbbbbbB..', '..bbbbbbbB..', '...bbbbbB...', '....BBBB....'] },
  { id: 'zzz', label: 'Sommeil', px: ['ppppp.......', '...pP.......', '..pP........', '.pP.........', 'ppppp.pppp..', '.......pP...', '......pP....', '.....pppp...', '............'] },
  { id: 'idee', label: 'Idée', px: ['....yyyy....', '...ywyyyY...', '..yywyyyyY..', '..yyyyyyyY..', '...yyyyyY...', '....yyyY....', '....gggg....', '....GGGG....', '.....gg.....'] },
  { id: 'musique', label: 'Chantonne', px: ['.....pppppp.', '.....pPPPPp.', '.....p....p.', '.....p....p.', '.....p....p.', '...ppp..ppp.', '..pppp.pppp.', '..ppp..ppp..', '............'] },
  { id: 'etoiles', label: 'Émerveillé', px: ['.Y......o...', 'YyY....oyo..', '.Y......o...', '.....Y......', '...YYyYY....', '.....Y......', '.........Y..', '........YyY.', '.........Y..'] },
  { id: 'silence', label: '…', px: ['............', '............', '............', '.KK..KK..KK.', '.KK..KK..KK.', '............', '............', '............', '............'] },
];
const BY = new Map(MOODS.map(m => [m.id, m]));
function bubbleGrid(icon) {
  const g = Array.from({ length: 16 }, () => Array(16).fill('.'));
  for (let y = 0; y <= 12; y++) for (let x = 0; x < 16; x++) {
    const corner = (y === 0 || y === 12) ? (x < 2 || x > 13) : (y === 1 || y === 11) ? (x < 1 || x > 14) : false;
    if (corner) continue;
    const edge = y === 0 || y === 12 || x === 0 || x === 15 || ((y === 1 || y === 11) && (x === 1 || x === 14));
    g[y][x] = edge ? 'k' : y === 11 || x === 14 ? 's' : 'f';
  }
  // queue de la bulle, vers la tête du personnage (en bas à gauche)
  g[12][3] = g[12][4] = g[12][5] = 'f';
  g[13][2] = 'k'; g[13][3] = g[13][4] = 'f'; g[13][5] = 'k';
  g[14][2] = 'k'; g[14][3] = 'f'; g[14][4] = 'k';
  g[15][2] = g[15][3] = 'k';
  icon.forEach((row, i) => row.split('').forEach((ch, j) => { if (ch !== '.' && PAL[ch]) g[2 + i][2 + j] = ch; }));
  return g;
}
const urls = new Map();
function src(id) {
  if (urls.has(id)) return urls.get(id);
  const m = BY.get(id); if (!m) return '';
  const S = 4, cv = document.createElement('canvas'); cv.width = cv.height = 16 * S;
  const cx = cv.getContext('2d');
  bubbleGrid(m.px).forEach((row, y) => row.forEach((ch, x) => { if (ch !== '.') { cx.fillStyle = PAL[ch]; cx.fillRect(x * S, y * S, S, S); } }));
  const u = cv.toDataURL('image/png'); urls.set(id, u); return u;
}

/* ---------- Bulles temporaires (MJ) et réglage de la durée ---------- */
const DURS = [{ v: 3, l: '3 s' }, { v: 6, l: '6 s' }, { v: 15, l: '15 s' }, { v: 0, l: '📌 Fixe' }];
const DKEY = 'hsm-mood-dur';
let dur = 6;
try { const d = +localStorage.getItem(DKEY); if (DURS.some(x => x.v === d) && localStorage.getItem(DKEY) !== null) dur = d; } catch (e) {}
const temp = new Map(); // id du jeton → { id, start, until }
const timers = new Map();
const changed = () => { if (window.HSM_live) window.HSM_live.changed(); };

function current(t) {
  if (!t) return null;
  if (H.viewer) {
    const m = t.moodTmp;
    if (m && typeof m === 'object' && BY.has(m.id) && +m.left > 0) return { id: m.id, key: 't' + m.key, left: +m.left };
    return BY.has(t.mood) ? { id: t.mood, key: 'p' } : null;
  }
  const tm = temp.get(t.id);
  if (tm && tm.until > Date.now()) return { id: tm.id, key: 't' + tm.start, left: tm.until - Date.now() };
  return BY.has(t.mood) ? { id: t.mood, key: 'p' } : null;
}

/* ---------- Affichage au-dessus des jetons ---------- */
const layer = () => document.getElementById('tokens');
const seen = new Map(); // id du jeton → clé de la dernière bulle montrée (pour ne pas rejouer l'apparition)
const viewerEnd = new Map(); // clé → heure locale de fin (téléphones)
function sync(t) {
  const box = layer(); if (!box || !t) return;
  if (H.viewer) { clearTimeout(timers.get(t.id)); timers.delete(t.id); }
  let el = box.querySelector(`.mood[data-for="${CSS.escape(t.id)}"]`);
  const m = current(t);
  if (!m || (H.viewer && t.hidden)) { if (el) el.remove(); seen.delete(t.id); return; }
  if (!el) { el = document.createElement('div'); el.className = 'mood'; el.dataset.for = t.id; el.innerHTML = '<img alt="">'; box.appendChild(el); }
  const im = el.firstChild, s = src(m.id);
  if (im.getAttribute('src') !== s) im.setAttribute('src', s);
  el.title = BY.get(m.id).label;
  const fresh = seen.get(t.id) !== m.id + m.key;
  seen.set(t.id, m.id + m.key);
  el.classList.toggle('hidden-mood', !!t.hidden);
  if (fresh) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  place(t, el);
  if (H.viewer && m.left) { // filet de sécurité si le message de fin n'arrive pas
    if (!viewerEnd.has(m.key)) viewerEnd.set(m.key, Date.now() + m.left);
    clearTimeout(timers.get(t.id));
    timers.set(t.id, setTimeout(() => { if (t.moodTmp) delete t.moodTmp; sync(t); }, Math.max(0, viewerEnd.get(m.key) - Date.now()) + 400));
  }
}
function place(t, el) {
  el = el || (layer() && layer().querySelector(`.mood[data-for="${CSS.escape(t.id)}"]`)); if (!el) return;
  const w = Math.max(6.5, Math.min(12, t.h * 0.32));
  const ratio = H.spriteRatio ? H.spriteRatio(t.ref) : 0.5;
  el.style.width = `max(26px, ${w.toFixed(2)}cqh)`;
  el.style.left = `calc(${t.x}% + ${(t.h * ratio * 0.12).toFixed(2)}cqh)`;
  el.style.top = `${t.y - t.h * 0.93}%`;
}
function render(tokens) {
  const box = layer(); if (!box) return;
  const ids = new Set((tokens || []).map(t => t.id));
  box.querySelectorAll('.mood').forEach(el => { if (!ids.has(el.dataset.for)) el.remove(); });
  for (const id of [...seen.keys()]) if (!ids.has(id)) seen.delete(id);
  for (const t of tokens || []) sync(t);
}

/* ---------- Choix d'une bulle (MJ) ---------- */
// Pose (ou retire) une bulle sur le jeton. Renvoie true si le jeton lui-même a changé (bulle fixe).
function pick(t, id) {
  if (H.viewer || !t) return false;
  clearTimeout(timers.get(t.id));
  if (!id || !BY.has(id)) { const had = temp.delete(t.id) || 'mood' in t; delete t.mood; sync(t); changed(); return had; }
  if (!dur) {
    temp.delete(t.id);
    if (t.mood === id) delete t.mood; else t.mood = id;
    sync(t); changed(); return true;
  }
  const tm = temp.get(t.id);
  if (tm && tm.id === id && tm.until > Date.now()) { temp.delete(t.id); sync(t); changed(); return false; }
  const start = Date.now();
  temp.set(t.id, { id, start, until: start + dur * 1000 });
  timers.set(t.id, setTimeout(() => { temp.delete(t.id); sync(t); changed(); }, dur * 1000 + 30));
  sync(t); changed(); return false;
}
function setDur(v) { v = +v; if (!DURS.some(x => x.v === v)) return; dur = v; try { localStorage.setItem(DKEY, String(v)); } catch (e) {} }
function isOn(t, id) { const m = current(t); return !!m && m.id === id; }

function buttons(t) {
  return `<div class="row mood-grid">${MOODS.map(m => `<button data-mood="${m.id}" class="${isOn(t, m.id) ? 'on' : ''}" title="${m.label}"><img src="${src(m.id)}" alt="${m.label}"></button>`).join('')}</div>
    <div class="row mood-durs"><span>Durée</span>${DURS.map(d => `<button data-mdur="${d.v}" class="${d.v === dur ? 'on' : ''}">${d.l}</button>`).join('')}${current(t) || t.mood ? '<button data-mood="" title="Retirer la bulle">✕ Retirer</button>' : ''}</div>`;
}
// Section du menu clic droit
const menu = t => `<hr><h4>Bulle d'humeur</h4>${buttons(t)}`;

// Petite palette ouverte par le bouton 💬 sous le jeton
let pal = null;
function closePalette() { if (pal) { pal.remove(); pal = null; } }
function palette(t, rect, after) {
  closePalette();
  pal = document.createElement('div'); pal.className = 'ctx mood-pal'; pal.dataset.id = t.id;
  const draw = () => { pal.innerHTML = buttons(t); };
  draw(); document.body.appendChild(pal);
  const w = pal.offsetWidth, h = pal.offsetHeight;
  pal.style.left = Math.max(8, Math.min(rect.left, innerWidth - w - 8)) + 'px';
  pal.style.top = Math.max(8, Math.min(rect.bottom + 6, innerHeight - h - 8)) + 'px';
  pal.addEventListener('pointerdown', e => e.stopPropagation());
  pal.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mdur !== undefined) { setDur(b.dataset.mdur); draw(); return; }
    if (b.dataset.mood !== undefined) { const ch = pick(t, b.dataset.mood); if (after) after(ch); if (b.dataset.mood && dur) closePalette(); else draw(); }
  });
}
document.addEventListener('pointerdown', e => { if (pal && !pal.contains(e.target)) closePalette(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePalette(); });

// Pour les téléphones : on joint la bulle temporaire en cours (sans toucher aux jetons du MJ).
function pub(tokens) {
  return tokens.map(t => {
    const tm = temp.get(t.id), now = Date.now();
    return tm && tm.until > now ? { ...t, moodTmp: { id: tm.id, key: tm.start, left: tm.until - now } } : t;
  });
}

window.HSM_moods = { list: MOODS.map(m => ({ id: m.id, label: m.label })), src, sync, place, render, pick, setDur, menu, palette, closePalette, pub };
// Les jetons peuvent déjà être affichés quand ce fichier arrive.
if (H.renderTokens) H.renderTokens();
})();
