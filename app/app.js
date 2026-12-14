/* Hörnli School Magical — table de jeu du MJ.
   Fonctionne en ouvrant index.html directement (aucun serveur nécessaire). */
(() => {
'use strict';

const A = window.HSM_ASSETS || { maps: [], sprites: [], views: [] };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const STORE_KEY = 'hsm-table-v1';

/* ---------- Catalogue ---------- */
const scenesById = new Map();
A.maps.forEach(m => scenesById.set(m.id, m));
A.views.forEach(v => scenesById.set(v.id, { ...v, group: 'Documents' }));
/* Garde-robe des PJ (assets/wardrobe.js) : un jeton par PJ, par par-dessus et par pose.
   Les socles vont dans la bibliothèque, les variantes restent cachées et sont choisies toutes seules. */
const W = window.HSM_WARDROBE || null;
if (W) A.sprites.unshift(...W.sheets);
const spritesById = new Map();
A.sprites.forEach(sh => sh.items.forEach(it => spritesById.set(it.id, { ...it, group: sh.group, sheet: sh.name })));

const FILTERS = {
  normal:   { label: 'Normale', map: 'none', tint: 'transparent', blend: 'normal' },
  nuit:     { label: 'Nuit', map: 'brightness(.55) saturate(.75)', tint: 'rgba(25,35,110,.38)', blend: 'multiply' },
  sombre:   { label: 'Obscurité (torches)', map: 'brightness(.3) saturate(.6)', tint: 'radial-gradient(circle at 50% 60%, rgba(255,170,60,.25), rgba(0,0,0,.55) 70%)', blend: 'normal' },
  crepuscule: { label: 'Crépuscule', map: 'saturate(1.1)', tint: 'rgba(255,120,40,.28)', blend: 'soft-light' },
  hiver:    { label: 'Hiver', map: 'saturate(.6) brightness(1.08)', tint: 'rgba(170,205,255,.25)', blend: 'screen' },
  souvenir: { label: 'Souvenir (sépia)', map: 'sepia(.85) contrast(.95)', tint: 'radial-gradient(circle, transparent 55%, rgba(60,35,10,.6))', blend: 'normal' },
  reve:     { label: 'Rêve / vision', map: 'saturate(1.5) hue-rotate(-25deg) blur(.6px)', tint: 'radial-gradient(circle, rgba(255,180,255,.15), rgba(120,60,200,.45))', blend: 'screen' },
  danger:   { label: 'Danger', map: 'saturate(1.2) contrast(1.1)', tint: 'rgba(200,0,0,.28)', blend: 'multiply' },
  poison:   { label: 'Brume toxique', map: 'saturate(.8)', tint: 'rgba(80,200,60,.25)', blend: 'multiply' },
  flash:    { label: 'Éblouissement', map: 'brightness(1.9) contrast(.8)', tint: 'rgba(255,255,255,.35)', blend: 'normal' },
  noirblanc:{ label: 'Noir et blanc', map: 'grayscale(1)', tint: 'transparent', blend: 'normal' },
};

const STATES = [
  { id: 'blind', label: 'Aveuglé', icon: '🌫️' },
  { id: 'stuck', label: 'Collé (Terre Ferme)', icon: '🟫' },
  { id: 'wobble', label: 'Déséquilibré', icon: '💧' },
  { id: 'frozen', label: 'Gelé', icon: '❄️' },
  { id: 'burn', label: 'Brûlé', icon: '🔥' },
  { id: 'poison', label: 'Empoisonné', icon: '☠️' },
  { id: 'sleep', label: 'Endormi', icon: '💤' },
  { id: 'laugh', label: 'Hilare', icon: '😂' },
  { id: 'down', label: 'À terre', icon: '⤵️' },
  { id: 'invisible', label: 'Invisible', icon: '👻' },
  { id: 'glow', label: 'Brillant / béni', icon: '✨' },
];

/* ---------- État ---------- */
const VIEWER = new URLSearchParams(location.search).get('table');
const live = () => window.HSM_live;
const moods = () => window.HSM_moods;
/* ---------- Pas de vraies marques dans le jeu ----------
   Les noms de marques réelles sont remplacés par leur version du jeu, dans la bibliothèque
   (manifest) comme dans les parties sauvegardées : fiches, sorts, notes, noms des jetons… */
const BRANDS = [
  [/\bSwatch/gi, 'Swotch'], [/\bUBS\b/g, 'UMS'], [/\bubs\b/g, 'UMS'], [/\bBCM\b/g, 'BCG'],
  [/\bPost ?Finance\b/gi, 'PostFinancium'], [/\bOrell F[üu]ssli\b/gi, 'Orell Füsslium'],
  [/\bTupperwares? magiques?\b/gi, 'Tuppermagie'], [/\bTupperwares?\b/gi, 'Tuppermagie'], [/\bTuppermagie magique\b/g, 'Tuppermagie'], [/\bRivella\b/gi, 'Rivellum'], [/\bRicola\b/gi, 'Ricolum'],
  [/\bAromat\b/gi, 'Aromagik'], [/\bCFF\b/g, 'CFZ'], [/\bSBB\b/g, 'CFZ'],
  [/\b(balai )?Mini Cooper\b/gi, 'Minibrum'], [/\bbalai Mini\b/gi, 'Minibrum'],
  [/\b(balai )?Ferrari\b/gi, 'Scopa Ferraria'], [/\b(balai )?Tesla\b/gi, 'CyberBroom Teslum'],
  [/\bPorsche\b/gi, 'Porschum'], [/\bJaguar\b/gi, 'Jaguarus'], [/\bHerbie\b/gi, 'Coccinelle'],
  [/\bRolex/gi, 'Rolax'], [/\bK[äa]rcher/gi, 'Kärchum'],
  // noms tirés de Harry Potter, eux aussi remplacés ; la BCG est la Banque Cantonale Gobeline
  [/\bBanque Cantonale de Gringotts?\b/gi, 'Banque Cantonale Gobeline'], [/\bGringotts?\b/gi, 'BCG'],
  [/\bDiagon ?alley\b/gi, 'Schräggässli'], [/\bChemin de Traverse\b/gi, 'Schräggässli'],
  [/\bOvomaltine\b/gi, 'Ovomagic'], [/\bRagusa\b/gi, 'Raguzette'], [/\bEmmi\b/g, 'Emmagie'], [/\bCremo\b/g, 'Crémorium'],
  // fromages : aucun vrai fromage, des variétés inventées
  [/\bGruy[eè]re\b/gi, 'Grimoyère'], [/\bEmmentale?r?\b/gi, 'Enchantal'], [/\bAppenzeller\b/gi, 'Appenzauber'],
  [/\bT[eê]te de Moine\b/gi, 'Tête de Mage'], [/\bVacherin (du )?Mont[- ]d'Or\b/gi, 'Vacherin du Mont-Sortilège'], [/\bSbrinz\b/gi, 'Brinzelor'],
  [/\bPrimark\b/gi, 'la grande friperie'], [/\bH ?& ?M\b/g, 'la boutique de mode'],
];
function debrand(t) {
  if (typeof t !== 'string' || /^(?:[smvc]-|assets\/|data:|blob:)/.test(t)) return t;
  for (const [re, by] of BRANDS) t = t.replace(re, by);
  return t;
}
function debrandDeep(o, depth = 0) {
  if (!o || typeof o !== 'object' || depth > 12) return;
  for (const k of Object.keys(o)) {
    if (k === 'custom' && depth === 0) { for (const c of o.custom || []) if (c && typeof c.name === 'string') c.name = debrand(c.name); continue; }
    const v = o[k];
    if (typeof v === 'string') { if (!/^(id|src|thumb|ref|sprite|portrait|watch|outfit|layer|wand|img|current|scene)$/.test(k)) o[k] = debrand(v); }
    else if (v && typeof v === 'object') debrandDeep(v, depth + 1);
  }
}
function withTables(st) {
  debrandDeep(st);
  // 3 tables : chacune a son décor affiché et ses scènes préparées. state.current/state.scenes = table en cours d'édition.
  if (!Array.isArray(st.tables) || st.tables.length !== 3) {
    st.tables = [{ current: st.current || null, scenes: st.scenes || {} }, { current: null, scenes: {} }, { current: null, scenes: {} }];
    st.edit = 0; st.live = 0;
  }
  st.edit = [0, 1, 2].includes(st.edit) ? st.edit : 0; st.live = [0, 1, 2].includes(st.live) ? st.live : 0;
  st.current = st.tables[st.edit].current; st.scenes = st.tables[st.edit].scenes;
  return st;
}
function syncTable() { if (state.tables) { state.tables[state.edit].current = state.current; state.tables[state.edit].scenes = state.scenes; } }
let state = loadState();
function loadState() {
  if (VIEWER) return { current: null, scenes: {}, custom: [] };
  let st = null;
  try { const s = JSON.parse(localStorage.getItem(STORE_KEY)); if (s && s.scenes) st = s; } catch (e) {}
  return withTables(st || { current: null, scenes: {}, custom: [] });
}
let saveTimer = null;
const undoStack = [], redoStack = [];
function histJSON() { const { edit: _e, live: _l, current: _c, scenes: _s, cahiers: _k, ecole: _ec, ...rest } = state; return JSON.stringify(rest); }
syncTable();
let committed = histJSON(), lastPush = 0;
function save() {
  if (VIEWER) return;
  syncTable();
  const now = histJSON();
  if (committed === null) committed = now;
  if (now !== committed) {
    if (Date.now() - lastPush > 600) { undoStack.push(committed); if (undoStack.length > 80) undoStack.shift(); }
    redoStack.length = 0; committed = now; lastPush = Date.now(); updateUndoBtns();
  }
  if (live()) live().changed();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { console.warn('Sauvegarde locale impossible', e); }
  }, 250);
}
function scene() {
  if (!state.current) return null;
  if (!state.scenes[state.current]) state.scenes[state.current] = { filter: 'normal', weather: '', tokens: [] };
  return state.scenes[state.current];
}
function restore(json) {
  const r = JSON.parse(json); r.edit = state.edit; r.live = state.live;
  r.cahiers = state.cahiers; // les cahiers des joueurs ne sont pas annulables (⌘Z n'efface jamais leurs notes)
  r.ecole = state.ecole; // ni les copies, notes et points de comportement (app/ecole.js)
  state = withTables(r); committed = json; lastPush = 0;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  if (selected && !tokenById(selected)) selected = null;
  hideCtx(); renderScene(); renderLibrary(); updateUndoBtns(); renderTables();
  if (window.HSM_nb) window.HSM_nb.render();
  if (window.HSM_plan) window.HSM_plan.render();
  if (window.HSM_cahier) window.HSM_cahier.render();
  if (window.HSM_clock) window.HSM_clock.render();
  if (live()) live().changed();
}
function undo() { if (!undoStack.length) return; redoStack.push(committed); restore(undoStack.pop()); }
function redo() { if (!redoStack.length) return; undoStack.push(committed); restore(redoStack.pop()); }
function updateUndoBtns() { const u = document.getElementById('btn-undo'), r = document.getElementById('btn-redo'); if (u) u.disabled = !undoStack.length; if (r) r.disabled = !redoStack.length; }
const uid = () => Math.random().toString(36).slice(2, 10);

/* ---------- Images perso (IndexedDB) ---------- */
const customUrls = new Map();
let dbp = null;
function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open('hsm-images', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('img');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  return dbp;
}
async function idbPut(id, blob) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('img', 'readwrite'); t.objectStore('img').put(blob, id); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
async function idbGet(id) { const d = await db(); return new Promise((res, rej) => { const r = d.transaction('img').objectStore('img').get(id); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function loadCustom() {
  for (const c of state.custom) {
    try { const b = await idbGet(c.id); if (b) customUrls.set(c.id, URL.createObjectURL(b)); } catch (e) {}
  }
}
async function addCustomFiles(files) {
  const added = [];
  for (const f of files) {
    if (!f.type.startsWith('image/')) continue;
    const id = 'c-' + uid();
    await idbPut(id, f);
    customUrls.set(id, URL.createObjectURL(f));
    const dims = await imgSize(customUrls.get(id));
    const item = { id, name: f.name.replace(/\.[^.]+$/, ''), w: dims.w, h: dims.h };
    state.custom.push(item); added.push(item);
  }
  save(); renderLibrary();
  return added;
}
function imgSize(src) { return new Promise(r => { const i = new Image(); i.onload = () => r({ w: i.naturalWidth, h: i.naturalHeight }); i.onerror = () => r({ w: 1, h: 1 }); i.src = src; }); }
const PACK = window.HSM_PACK || {};
const u = path => PACK[path] || path;
function srcOf(ref) {
  if (ref.startsWith('c-')) return customUrls.get(ref) || '';
  const s = spritesById.get(ref); return s ? u(s.src) : '';
}

/* ---------- Bibliothèque ---------- */
let tab = 'maps';
const lib = $('#library');
const search = $('#search');
$$('.tab').forEach(b => b.onclick = () => { $$('.tab').forEach(x => x.classList.toggle('active', x === b)); tab = b.dataset.tab; renderLibrary(); });
search.oninput = () => renderLibrary();

function groupBy(arr, key) { const m = new Map(); arr.forEach(x => { const k = x[key]; if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); return m; }
function match(name) { const q = search.value.trim().toLowerCase(); return !q || name.toLowerCase().includes(q); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function renderLibrary() {
  const q = search.value.trim();
  let html = '';
  if (tab === 'maps' || tab === 'views') {
    const list = (tab === 'maps' ? A.maps : A.views.map(v => ({ ...v, group: 'Documents et vues' }))).filter(m => match(m.name + ' ' + m.group));
    for (const [g, items] of groupBy(list, 'group')) {
      html += `<details class="group" open><summary>${esc(g)} (${items.length})</summary><div class="grid-maps">` +
        items.map(m => `<div class="map-card${m.id === state.current ? ' active' : ''}" draggable="true" data-scene="${m.id}" title="${esc(m.name)}"><img loading="lazy" src="${u(m.thumb)}" alt=""><span>${esc(m.name)}</span></div>`).join('') +
        `</div></details>`;
    }
  } else {
    if (state.custom.length) {
      const items = state.custom.filter(c => match(c.name));
      if (items.length) html += `<details class="group" open><summary>Mes images (${items.length})</summary><div class="grid-sprites">` +
        items.map(c => spriteCard(c.id, c.name, customUrls.get(c.id) || '')).join('') + `</div></details>`;
    }
    const ORDER = ['Personnages joueurs', 'Élèves et rivaux', "Staff de l'école", 'PNJ divers', 'Créatures de la forêt', 'Animagus et animaux', 'Objets magiques', 'Tuppermagie', 'Équipement', 'Blasons des cours', 'Stickers', 'Tenues', 'Décor'];
    const rank = g => { const i = ORDER.indexOf(g); return i < 0 ? 99 : i; };
    const groups = [...groupBy(A.sprites, 'group')].sort((a, b) => rank(a[0]) - rank(b[0]));
    for (const [g, sheets] of groups) {
      const shown = sheets.filter(sh => !sh.hidden).map(sh => ({ ...sh, items: sh.items.filter(it => match(it.name + ' ' + g)) })).filter(sh => sh.items.length);
      if (!shown.length) continue;
      const open = q || g === 'Personnages joueurs' ? ' open' : '';
      html += `<details class="group"${open}><summary>${esc(g)} (${shown.reduce((n, s) => n + s.items.length, 0)})</summary>` +
        shown.map(sh => `<div class="sheet"><div class="sheet-name">${esc(sh.name.replace(/^0+\s*/, ''))}</div><div class="grid-sprites">` +
          sh.items.map(it => spriteCard(it.id, it.name, u(it.src))).join('') + `</div></div>`).join('') + `</details>`;
    }
  }
  lib.innerHTML = html || '<p style="color:var(--muted);font-size:13px">Rien ne correspond.</p>';
}
function spriteCard(id, name, src) {
  return `<div class="sprite-card" draggable="true" data-sprite="${id}" title="${esc(name)} — glisser sur la scène ou cliquer"><img loading="lazy" src="${src}" alt=""></div>`;
}
lib.addEventListener('click', e => {
  const sc = e.target.closest('[data-scene]'); if (sc) { setScene(sc.dataset.scene); return; }
  const sp = e.target.closest('[data-sprite]'); if (sp) { const n = (scene() ? scene().tokens.length : 0) % 7; addToken(sp.dataset.sprite, 20 + n * 10, 85); };
});
lib.addEventListener('dragstart', e => {
  const sc = e.target.closest('[data-scene]');
  if (sc) { e.dataTransfer.setData('text/hsm-image', sc.dataset.scene); e.dataTransfer.effectAllowed = 'copy'; return; }
  const sp = e.target.closest('[data-sprite]'); if (!sp) return;
  e.dataTransfer.setData('text/hsm-sprite', sp.dataset.sprite); e.dataTransfer.effectAllowed = 'copy';
});

/* ---------- Scène ---------- */
const stage = $('#stage'), mapImg = $('#map'), tint = $('#map-tint'), tokensEl = $('#tokens');
const filterSel = $('#scene-filter'), weatherSel = $('#scene-weather');
filterSel.innerHTML = Object.entries(FILTERS).map(([k, f]) => `<option value="${k}">${f.label}</option>`).join('');

function setScene(id) {
  state.current = id; save(); renderTables();
  renderScene(); renderLibrary(); liveCue();
}
function renderScene() {
  const s = scene(); const meta = state.current && scenesById.get(state.current);
  stage.classList.toggle('has-map', !!meta);
  if (meta) { mapImg.src = meta.src; $('#scene-name').textContent = `${meta.group} · ${meta.name}`; }
  else { mapImg.removeAttribute('src'); $('#scene-name').textContent = 'Aucune scène'; }
  applyFilter(); setWeather(s ? s.weather : '');
  filterSel.value = s ? s.filter : 'normal'; weatherSel.value = s ? s.weather : '';
  renderTokens();
}
function applyFilter() {
  const s = scene(); const f = FILTERS[(s && s.filter) || 'normal'] || FILTERS.normal;
  mapImg.style.filter = f.map; tokensEl.style.filter = f.map === 'none' ? 'none' : f.map.replace(/blur\([^)]*\)/, '');
  tint.style.background = f.tint; tint.style.mixBlendMode = f.blend;
}
filterSel.onchange = () => { const s = scene(); if (!s) return; s.filter = filterSel.value; applyFilter(); save(); };
weatherSel.onchange = () => { const s = scene(); if (!s) return; s.weather = weatherSel.value; setWeather(s.weather); save(); };

/* ---------- Jetons ---------- */
let selected = null;
function defaultHeight(ref) {
  const s = spritesById.get(ref);
  if (s && s.pj) return 24 * (W.pjs[s.pj].scale || 1);
  if (s && /forêt|Créatures/.test(s.group) && /dragon|ent|gardien/i.test(s.name)) return 45;
  if (s && /Objets|Tuppermagie|Stickers|Blasons|Tenues|Équipement/.test(s.group)) return 12;
  return 24;
}
function addToken(ref, x, y) {
  const s = scene(); if (!s) { flashHint('Choisis d\'abord une scène.'); return; }
  const meta = spritesById.get(ref) || state.custom.find(c => c.id === ref);
  const t = { id: uid(), ref, name: meta && meta.pj ? W.pjs[meta.pj].name : meta ? meta.name.replace(/ \d+$/, '').replace(/^0+\s*/, '') : 'Élément', x, y, h: defaultHeight(ref), flip: false,
              states: [], showLabel: false, hp: 10, hpMax: 10, showHp: false, hidden: false, z: 0 };
  s.tokens.push(t); save(); renderTokens(); select(t.id);
  return t;
}
function tokenById(id) { const s = scene(); return s && s.tokens.find(t => t.id === id); }
function renderTokens() {
  const s = scene(); tokensEl.innerHTML = '';
  if (window.HSM_sounds && window.HSM_sounds.sync) window.HSM_sounds.sync(); // déclencheurs sonores de la scène (MJ seul)
  if (moods()) moods().closePalette();
  if (!s) return;
  for (const t of s.tokens) tokensEl.appendChild(tokenEl(t));
  if (moods()) moods().render(s.tokens);
}
function tokenEl(t) {
  const el = document.createElement('div');
  el.className = 'token'; el.dataset.id = t.id;
  el.innerHTML = `<img alt="" src="${srcOf(t.ref)}">`;
  updateTokenEl(el, t);
  return el;
}
/* ---------- Garde-robe des PJ ----------
   Un jeton de PJ (s-pj-<pj>-<par-dessus>-<pose>) suit la fiche du Carnet : par-dessus équipé,
   finition de la robe et effet de la baguette (calculés côté MJ par notebook.js, puis rangés dans t.fx
   pour que les téléphones les affichent aussi). */
const wardMeta = t => { const m = spritesById.get(t.ref); return m && m.pj ? m : null; };
/* PV : la fiche du Carnet est la seule source de vérité. Un jeton est lié à une fiche
   par t.sheetId (posé depuis la fiche), par son corps de PJ (garde-robe) ou par le nom d'une fiche PJ.
   Le jeton recopie alors les PV de la fiche, et un changement sur le jeton est écrit dans la fiche. */
const normName = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
function sheetOf(t) {
  const n = state.notebook; if (VIEWER || !n || !Array.isArray(n.sheets)) return null;
  if (t.sheetId) { const c = n.sheets.find(x => x.id === t.sheetId); if (c) return c; }
  const m = wardMeta(t), nbApi = window.HSM_nb;
  if (m && nbApi && nbApi.pjKey) { const c = n.sheets.find(x => nbApi.pjKey(x) === m.pj); if (c) return c; }
  const k = normName(t.name); if (!k) return null;
  const pjs = n.sheets.filter(x => x.kind === 'PJ' && normName(x.name) === k);
  return pjs.length === 1 ? pjs[0] : null;
}
function syncHp(t) {
  const c = sheetOf(t); if (!c) return null;
  const hp = Math.max(0, +c.hp || 0), max = Math.max(1, +c.hpMax || 1);
  t.hp = hp; t.hpMax = max;
  return c;
}
function dressToken(t) {
  const m = wardMeta(t); if (!m || VIEWER) return false;
  const d = window.HSM_nb && window.HSM_nb.dress ? window.HSM_nb.dress(m.pj) : null;
  const layer = d && W.pjs[m.pj].layers.includes(d.layer) ? d.layer : (d ? 'socle' : m.layer);
  const P = W.pjs[m.pj].poses || W.poses;
  const pose = P.includes(t.pose) ? t.pose : m.pose;
  const heads = (W.pjs[m.pj].heads || []).map(h => h.id);
  const head = d ? (heads.includes(d.head) ? d.head : '') : (m.head || '');
  const ref = `s-pj-${m.pj}-${layer}-${pose}` + (head ? `-h-${head}` : '');
  const fx = d ? { robe: d.robe || '', wand: d.wand || 'blanc', rar: d.rar || '' } : (t.fx || (W.pjs[m.pj].wand ? { robe: '', wand: W.pjs[m.pj].wand, rar: '' } : null));
  let changed = (spritesById.has(ref) && ref !== t.ref) || JSON.stringify(fx) !== JSON.stringify(t.fx || null);
  if (d && d.name && t.name !== d.name) { t.name = d.name; changed = true; }
  if (spritesById.has(ref)) t.ref = ref;
  t.pose = pose; t.fx = fx;
  return changed;
}
const HALO = { peu: '#5fd36c', rare: '#5aa0ff', legend: '#ffc93a', maudit: '#ff4a3a' };
const AURA = [[8, 30], [88, 22], [14, 62], [92, 55], [30, 12], [72, 8], [4, 88], [96, 84], [50, 2], [2, 45], [97, 40], [22, 6], [80, 4], [10, 75], [90, 70], [30, 96], [70, 96]];
function wardrobeFx(t, el) {
  $$('.wr-fx', el).forEach(n => n.remove());
  el.style.removeProperty('--halo'); el.classList.remove('wr-halo');
  const m = wardMeta(t); if (!m || t.noFx) return;
  const f = W.fx[t.ref] || W.fx[t.ref.replace(/-h-[a-z0-9]+$/, '')] || {}, fx = t.fx || {};
  const box = document.createElement('div'); box.className = `wr-fx wand-${fx.wand || 'blanc'}`;
  let h = '';
  if (fx.robe && f.robe) {
    const edge = /lisere|surpique/.test(fx.robe);
    const mk = edge ? f.edge : f.robe;
    h += `<div class="wr-robe look-${fx.robe}" style="-webkit-mask-image:url('${mk}');mask-image:url('${mk}')"></div>`;
  }
  if (f.tip && (m.pose === 'sort' || m.pose === 'combat')) h += `<div class="wr-tip" style="left:${f.tip[0] * 100}%;top:${f.tip[1] * 100}%"><i></i><b></b><b></b><b></b></div>`;
  if (m.pose === 'combat') h += `<div class="wr-aura">${AURA.map(([x, y], i) => `<b style="left:${x}%;top:${y}%;animation-delay:${((i * 0.53) % 2.2).toFixed(2)}s"></b>`).join('')}</div>`;
  box.innerHTML = h; el.insertBefore(box, el.querySelector('img').nextSibling);
  if (HALO[fx.rar]) { el.style.setProperty('--halo', HALO[fx.rar]); el.classList.add('wr-halo'); }
}
function updateTokenEl(el, t) {
  dressToken(t); syncHp(t);
  const im = el.querySelector('img'), src = srcOf(t.ref); if (im && im.getAttribute('src') !== src) im.setAttribute('src', src);
  const meta = spritesById.get(t.ref) || state.custom.find(c => c.id === t.ref) || { w: 1, h: 1 };
  const ratio = (meta.w || 1) / (meta.h || 1);
  el.style.left = t.x + '%'; el.style.top = t.y + '%';
  el.style.height = 'auto';
  el.style.width = `calc(${t.h}cqh * ${ratio})`;
  el.style.zIndex = Math.round(t.y * 10) + (t.z || 0) * 1000;
  el.className = 'token' + (t.flip ? ' flip' : '') + (t.hidden ? ' hidden-token' : '') + (selected === t.id ? ' selected' : '') +
    t.states.map(s => ' st-' + s).join('') + (wardMeta(t) ? ' wr-pj' : '');
  $$('.label,.hp,.badges', el).forEach(n => n.remove());
  if (t.showHp) { const hp = document.createElement('div'); hp.className = 'hp'; hp.innerHTML = `<i style="width:${Math.max(0, Math.min(100, 100 * t.hp / (t.hpMax || 1)))}%"></i>`; el.appendChild(hp); }
  if (t.states.length) { const b = document.createElement('div'); b.className = 'badges'; b.textContent = t.states.map(id => (STATES.find(s => s.id === id) || {}).icon || '').join(''); el.appendChild(b); }
  $$('.handle,.tokbar', el).forEach(n => n.remove());
  if (selected === t.id && !VIEWER) {
    const hd = document.createElement('div'); hd.className = 'handle'; hd.title = 'Glisser pour agrandir ou rétrécir'; el.appendChild(hd);
    const bar = document.createElement('div'); bar.className = 'tokbar';
    bar.innerHTML = '<button data-b="small" title="Plus petit">−</button><button data-b="big" title="Plus grand">+</button><button data-b="flip" title="Miroir">⇋</button>' + (moods() ? '<button data-b="mood" title="Bulle d\'humeur">💬</button>' : '') + '<button data-b="menu" title="États et options">⋯</button><button data-b="del" title="Supprimer" class="danger">🗑</button>';
    el.appendChild(bar);
  }
  wardrobeFx(t, el);
  if (t.showLabel || t.showHp) { const l = document.createElement('div'); l.className = 'label'; l.textContent = (t.showLabel ? t.name : '') + (t.showHp ? `${t.showLabel ? ' · ' : ''}${t.hp}/${t.hpMax} PV` : ''); el.appendChild(l); }
  if (moods() && el.parentNode) moods().sync(t);
}
function refresh(t) { const el = tokensEl.querySelector(`[data-id="${t.id}"]`); if (el) updateTokenEl(el, t); save(); }
function select(id) {
  const prev = selected; selected = id;
  for (const tid of new Set([prev, id])) { if (!tid) continue; const t = tokenById(tid); const el = t && tokensEl.querySelector(`[data-id="${tid}"]`); if (el) updateTokenEl(el, t); }
}

/* Déplacement */
let drag = null;
tokensEl.addEventListener('pointerdown', e => {
  const el = e.target.closest('.token'); if (!el || e.button !== 0) return;
  const bb = e.target.closest('.tokbar button');
  if (bb) {
    e.stopPropagation(); e.preventDefault();
    const t = tokenById(el.dataset.id); const s = scene(); if (!t) return;
    const a = bb.dataset.b;
    if (a === 'small') { t.h = clamp(t.h / 1.15, 3, 250); refresh(t); }
    else if (a === 'big') { t.h = clamp(t.h * 1.15, 3, 250); refresh(t); }
    else if (a === 'flip') { t.flip = !t.flip; refresh(t); }
    else if (a === 'mood' && moods()) { hideCtx(); moods().palette(t, bb.getBoundingClientRect(), ch => { if (ch) save(); }); }
    else if (a === 'menu') { const r = bb.getBoundingClientRect(); openCtx(t, r.left, r.bottom + 6); }
    else if (a === 'del') { s.tokens = s.tokens.filter(x => x.id !== t.id); selected = null; hideCtx(); save(); renderTokens(); }
    return;
  }
  if (e.target.closest('.tokbar')) return;
  if (e.target.classList.contains('handle')) {
    e.stopPropagation(); e.preventDefault();
    const t = tokenById(el.dataset.id); if (!t) return;
    const r = stage.getBoundingClientRect();
    const ax = r.left + t.x / 100 * r.width, ay = r.top + t.y / 100 * r.height;
    resize = { t, el, ax, ay, d0: Math.hypot(e.clientX - ax, e.clientY - ay) || 1, h0: t.h };
    el.setPointerCapture(e.pointerId); return;
  }
  hideCtx();
  const t = tokenById(el.dataset.id); if (!t) return;
  select(t.id);
  const r = stage.getBoundingClientRect();
  drag = { t, el, dx: e.clientX - (r.left + t.x / 100 * r.width), dy: e.clientY - (r.top + t.y / 100 * r.height), r };
  el.setPointerCapture(e.pointerId); el.classList.add('dragging');
});
let resize = null;
tokensEl.addEventListener('pointermove', e => {
  if (resize) {
    const { t, el } = resize;
    t.h = clamp(resize.h0 * Math.hypot(e.clientX - resize.ax, e.clientY - resize.ay) / resize.d0, 3, 250);
    updateTokenEl(el, t); if (live()) live().changed(); return;
  }
  if (!drag) return;
  const { t, el, r } = drag;
  t.x = clamp((e.clientX - drag.dx - r.left) / r.width * 100, 0, 100);
  t.y = clamp((e.clientY - drag.dy - r.top) / r.height * 100, 2, 110);
  el.style.left = t.x + '%'; el.style.top = t.y + '%'; el.style.zIndex = Math.round(t.y * 10) + (t.z || 0) * 1000;
  if (moods()) moods().place(t);
  if (live()) live().changed();
});
const endDrag = () => { if (resize) { resize = null; save(); return; } if (!drag) return; drag.el.classList.remove('dragging'); drag = null; save(); };
tokensEl.addEventListener('pointerup', endDrag); tokensEl.addEventListener('pointercancel', endDrag);
stage.addEventListener('pointerdown', e => { if (!e.target.closest('.token')) { select(null); hideCtx(); } });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* Taille à la molette */
tokensEl.addEventListener('wheel', e => {
  const el = e.target.closest('.token'); if (!el) return;
  e.preventDefault();
  const t = tokenById(el.dataset.id); if (!t) return;
  t.h = clamp(t.h * Math.exp(-clamp(e.deltaY, -50, 50) * (e.ctrlKey ? 0.012 : 0.004)), 3, 250); refresh(t);
}, { passive: false });

/* Dépôt sur la scène (bibliothèque ou fichiers de l'ordinateur) */
stage.addEventListener('dragover', e => { e.preventDefault(); stage.classList.add('drop-over'); });
stage.addEventListener('dragleave', () => stage.classList.remove('drop-over'));
stage.addEventListener('drop', async e => {
  e.preventDefault(); stage.classList.remove('drop-over');
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
  const snd = e.dataTransfer.getData('text/hsm-sound');
  if (snd && window.HSM_sounds) { window.HSM_sounds.drop(snd, x, y); return; }
  const ref = e.dataTransfer.getData('text/hsm-sprite');
  if (ref) { addToken(ref, x, y + 10); return; }
  const prep = [...e.dataTransfer.files].filter(f => /\.(hsmscene|json)$/i.test(f.name));
  if (prep.length && window.HSM_prep) { window.HSM_prep.importFiles(prep); return; }
  const files = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/'));
  if (files.length) {
    const added = await addCustomFiles(files);
    added.forEach((c, i) => addToken(c.id, x + i * 4, y + 10));
  }
});
$('#file-add').onchange = async e => { await addCustomFiles([...e.target.files]); e.target.value = ''; tab = 'sprites'; $$('.tab').forEach(x => x.classList.toggle('active', x.dataset.tab === 'sprites')); renderLibrary(); };

/* ---------- Menu contextuel ---------- */
const ctx = $('#ctx');
function hideCtx() { ctx.hidden = true; }
tokensEl.addEventListener('contextmenu', e => {
  const el = e.target.closest('.token'); if (!el) return;
  e.preventDefault();
  const t = tokenById(el.dataset.id); select(t.id); openCtx(t, e.clientX, e.clientY);
});
stage.addEventListener('contextmenu', e => { if (!e.target.closest('.token')) e.preventDefault(); });
function openCtx(t, x, y) {
  ctx.innerHTML = `
    <h4>Nom affiché</h4><div class="row"><input data-k="name" value="${esc(t.name)}"></div>
    <div class="row"><button data-a="label" class="${t.showLabel ? 'on' : ''}">Afficher le nom</button><button data-a="hidden" class="${t.hidden ? 'on' : ''}">Caché aux joueurs</button></div>
    ${wardMeta(t) ? `<hr><h4>Pose</h4><div class="row">${(W.pjs[wardMeta(t).pj].poses || W.poses).map(p => `<button data-pose="${p}" class="${wardMeta(t).pose === p ? 'on' : ''}">${{ face: '🧍 De face', dos: '🔙 De dos', sort: '🪄 Sort', combat: '⚔️ Combat' }[p]}</button>`).join('')}</div>
      <div class="row"><button data-a="all-combat">⚔️ Tout le monde en combat</button><button data-a="all-calm">🕊 Tout le monde au repos</button><button data-a="fx" class="${t.noFx ? '' : 'on'}">✨ Effets de tenue</button></div>` : ''}
    <hr><h4>États</h4><div class="row">${STATES.map(s => `<button data-st="${s.id}" class="${t.states.includes(s.id) ? 'on' : ''}" title="${s.label}">${s.icon} ${s.label}</button>`).join('')}</div>
    ${moods() ? moods().menu(t) : ''}
    <hr><h4>Points de vie</h4><div class="row"><button data-a="hp">${t.showHp ? 'Masquer' : 'Afficher'} les PV</button><button data-a="hp-">−1</button><button data-a="hp+">+1</button><button data-a="max-">max −</button><button data-a="max+">max +</button><span style="align-self:center;padding:0 4px">${t.hp}/${t.hpMax}</span></div>
    <hr><div class="row"><button data-a="small">Plus petit</button><button data-a="big">Plus grand</button><button data-a="flip">Miroir</button><button data-a="front">Devant</button><button data-a="back">Derrière</button></div>
    ${!wardMeta(t) && window.HSM_inv ? `<div class="row"><button data-a="pickup" title="Retire l'objet de la scène et le range dans le Sac magique (Carnet → Inventaire)">🎒 Ranger dans le sac</button></div>` : ''}
    <div class="row"><button data-a="dup">Dupliquer</button><button data-a="clear">Retirer les états</button><button data-a="del" style="border-color:var(--accent2)">Supprimer</button></div>`;
  ctx.hidden = false;
  const w = ctx.offsetWidth, h = ctx.offsetHeight;
  ctx.style.left = Math.min(x, innerWidth - w - 8) + 'px'; ctx.style.top = Math.min(y, innerHeight - h - 8) + 'px';
  ctx.dataset.id = t.id;
}
ctx.addEventListener('input', e => { const t = tokenById(ctx.dataset.id); if (t && e.target.dataset.k === 'name') { t.name = e.target.value; refresh(t); } });
ctx.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const t = tokenById(ctx.dataset.id); if (!t) return;
  const s = scene();
  if (b.dataset.mdur !== undefined && moods()) { moods().setDur(b.dataset.mdur); openCtx(t, parseInt(ctx.style.left), parseInt(ctx.style.top)); return; }
  if (b.dataset.mood !== undefined && moods()) { if (moods().pick(t, b.dataset.mood)) save(); openCtx(t, parseInt(ctx.style.left), parseInt(ctx.style.top)); return; }
  if (b.dataset.pose) { t.pose = b.dataset.pose; }
  if (b.dataset.a === 'all-combat' || b.dataset.a === 'all-calm') {
    for (const x of s.tokens) if (wardMeta(x)) { x.pose = b.dataset.a === 'all-combat' ? 'combat' : 'face'; dressToken(x); }
    save(); renderTokens(); select(t.id); openCtx(t, parseInt(ctx.style.left), parseInt(ctx.style.top)); return;
  }
  if (b.dataset.a === 'fx') t.noFx = !t.noFx;
  if (b.dataset.st) { const i = t.states.indexOf(b.dataset.st); i < 0 ? t.states.push(b.dataset.st) : t.states.splice(i, 1); }
  const sh = /^(hp[-+]|max[-+])$/.test(b.dataset.a || '') ? syncHp(t) : null;
  switch (b.dataset.a) {
    case 'label': t.showLabel = !t.showLabel; break;
    case 'hidden': t.hidden = !t.hidden; break;
    case 'hp': t.showHp = !t.showHp; break;
    case 'hp-': t.hp = Math.max(0, t.hp - 1); t.showHp = true; break;
    case 'hp+': t.hp = Math.min(t.hpMax, t.hp + 1); t.showHp = true; break;
    case 'max-': t.hpMax = Math.max(1, t.hpMax - 1); t.hp = Math.min(t.hp, t.hpMax); break;
    case 'max+': t.hpMax += 1; break;
    case 'small': t.h = clamp(t.h / 1.15, 3, 250); break;
    case 'big': t.h = clamp(t.h * 1.15, 3, 250); break;
    case 'flip': t.flip = !t.flip; break;
    case 'front': t.z = (t.z || 0) + 1; break;
    case 'back': t.z = (t.z || 0) - 1; break;
    case 'clear': t.states = []; break;
    case 'dup': { const c = { ...JSON.parse(JSON.stringify(t)), id: uid(), x: Math.min(100, t.x + 4) }; s.tokens.push(c); save(); renderTokens(); hideCtx(); return; }
    case 'del': s.tokens = s.tokens.filter(x => x.id !== t.id); save(); renderTokens(); hideCtx(); return;
    case 'pickup': if (window.HSM_inv && window.HSM_inv.pickup(t)) s.tokens = s.tokens.filter(x => x.id !== t.id); save(); renderTokens(); hideCtx(); if (window.HSM_nb) window.HSM_nb.render(); return;
  }
  if (sh) { // PV d'un personnage qui a une fiche : on écrit dans la fiche, et tous ses jetons suivent
    sh.hp = t.hp; sh.hpMax = t.hpMax;
    save(); renderTokens(); select(t.id);
    if (window.HSM_nb) window.HSM_nb.render();
    openCtx(t, parseInt(ctx.style.left), parseInt(ctx.style.top)); return;
  }
  refresh(t); openCtx(t, parseInt(ctx.style.left), parseInt(ctx.style.top));
});
document.addEventListener('pointerdown', e => { if (!ctx.hidden && !ctx.contains(e.target) && !e.target.closest('.token')) hideCtx(); });

/* ---------- Clavier ---------- */
document.addEventListener('keydown', e => {
  if (VIEWER) return;
  if (e.target.matches('input, textarea, select')) return;
  if ((e.metaKey || e.ctrlKey) && (e.key === 'z' || e.key === 'Z')) { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || e.key === 'Y')) { e.preventDefault(); redo(); return; }
  const t = selected && tokenById(selected);
  if (e.key === 'f' || e.key === 'F') { togglePlayers(); }
  else if (e.key === 'Escape') { if (document.body.classList.contains('players')) togglePlayers(false); hideCtx(); }
  else if (t && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); const s = scene(); s.tokens = s.tokens.filter(x => x.id !== t.id); selected = null; save(); renderTokens(); }
  else if (t && (e.key === '+' || e.key === '=')) { t.h = clamp(t.h * 1.1, 3, 250); refresh(t); }
  else if (t && (e.key === '-' || e.key === '_')) { t.h = clamp(t.h / 1.1, 3, 250); refresh(t); }
  else if (t && (e.key === 'h' || e.key === 'H')) { t.flip = !t.flip; refresh(t); }
});

/* ---------- Trois tables ---------- */
const TABLE_NAMES = ['Table 1', 'Table 2', 'Table 3'];
function switchTable(i) {
  if (VIEWER || i === state.edit) return;
  syncTable(); state.edit = i; state.current = state.tables[i].current; state.scenes = state.tables[i].scenes;
  selected = null; hideCtx(); save(); renderScene(); renderLibrary(); renderTables();
}
function goLive() {
  if (state.live === state.edit) return;
  state.live = state.edit; save(); renderTables();
  if (live()) live().changed();
  liveCue();
}
/* Scène préparée (app/prepared.js) : carton titre et heure à appliquer quand elle passe en direct, une seule fois. */
function liveCue() {
  if (VIEWER || !state.tables) return;
  const tb = state.tables[state.live]; const s = tb.current && tb.scenes[tb.current];
  if (!s || !s.cue) return;
  const c = s.cue; delete s.cue;
  if (c.title && c.title.t) { $('#tc-title').textContent = $('#td-title').value = String(c.title.t); $('#tc-sub').textContent = $('#td-sub').value = String(c.title.s || ''); $('#title-card').hidden = false; }
  if (c.clock && window.HSM_clock && window.HSM_clock.setTo) window.HSM_clock.setTo(c.clock.day, c.clock.min);
  save(); if (live()) live().changed();
}
function renderTables() {
  const bar = $('#tables'); if (!bar || !state.tables) return;
  bar.innerHTML = state.tables.map((tb, i) => {
    const m = tb.current && scenesById.get(tb.current);
    return `<button class="tbl${i === state.edit ? ' active' : ''}${i === state.live ? ' live' : ''}" data-tbl="${i}" title="${i === state.live ? 'Table montrée aux joueurs' : 'Table de préparation'}">` +
      `<span class="tbl-dot"></span><b>${TABLE_NAMES[i]}</b><small>${i === state.live ? 'En direct · ' : 'Préparation · '}${esc(m ? m.name : 'vide')}</small></button>`;
  }).join('') + `<button id="btn-golive" class="primary"${state.live === state.edit ? ' disabled' : ''}>📡 Montrer aux joueurs</button>`;
  document.body.classList.toggle('editing-prep', state.live !== state.edit);
}
$('#tables').addEventListener('click', e => {
  if (e.target.closest('#btn-golive')) { goLive(); return; }
  const b = e.target.closest('[data-tbl]'); if (b) switchTable(+b.dataset.tbl);
});

/* ---------- Mode joueurs ---------- */
function togglePlayers(force) {
  const on = force === undefined ? !document.body.classList.contains('players') : force;
  if (on && state.tables && state.edit !== state.live) switchTable(state.live);
  document.body.classList.toggle('players', on);
  hideCtx();
  if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
$('#btn-undo').onclick = undo; $('#btn-redo').onclick = redo; updateUndoBtns();
$('#btn-players').onclick = () => togglePlayers(true);
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.classList.remove('players'); });

/* ---------- Carton titre ---------- */
const dlg = $('#title-dialog');
$('#btn-title').onclick = () => dlg.showModal();
dlg.addEventListener('close', () => {
  const card = $('#title-card');
  if (dlg.returnValue === 'show') { $('#tc-title').textContent = $('#td-title').value || 'Chapitre'; $('#tc-sub').textContent = $('#td-sub').value; card.hidden = false; }
  else if (dlg.returnValue === 'hide') card.hidden = true;
  if (live()) live().changed();
});
$('#title-card').onclick = () => { if (VIEWER) return; $('#title-card').hidden = true; if (live()) live().changed(); };

/* ---------- Dés ---------- */
let diceTimer = null;
$$('[data-die]').forEach(b => b.onclick = () => {
  const n = +b.dataset.die; const a = new Uint32Array(1); crypto.getRandomValues(a);
  const v = 1 + (a[0] % n); const box = $('#dice-result');
  box.hidden = true; box.classList.remove('coin-mode'); void box.offsetWidth;
  box.innerHTML = `${v}<small>d${n}${n === 20 && v === 20 ? ' · réussite critique !' : n === 20 && v === 1 ? ' · échec critique…' : ''}</small>`;
  box.hidden = false; clearTimeout(diceTimer); diceTimer = setTimeout(() => box.hidden = true, 5000);
  if (live()) live().dice(n, v);
});
function showDice(n, v) {
  const box = $('#dice-result'); box.hidden = true; box.classList.remove('coin-mode'); void box.offsetWidth;
  box.innerHTML = `${+v}<small>d${+n}${n === 20 && v === 20 ? ' · réussite critique !' : n === 20 && v === 1 ? ' · échec critique…' : ''}</small>`;
  box.hidden = false; clearTimeout(diceTimer); diceTimer = setTimeout(() => box.hidden = true, 5000);
}
$('#dice-result').onclick = () => $('#dice-result').hidden = true;
/* Pièce des médailles (Delia, voir notebook.js) : pile = relance. Montrée comme un dé, sur la scène et les téléphones. */
function showCoin(pile, name) {
  const box = $('#dice-result'); box.hidden = true; void box.offsetWidth;
  const who = String(name || '').slice(0, 40).replace(/[&<>"']/g, '');
  box.classList.toggle('coin-mode', !!window.HSM_coins); // au centre de la scène, le temps du lancer
  const C = window.HSM_coins; // médaille en 3D qui tourne (app/coins.js), sinon l'ancienne pièce 🪙
  box.innerHTML = `${C ? C.flip(pile) : `<span class="coin ${pile ? 'pile' : 'face'}">🪙</span>`}<span class="md-verdict">${pile ? 'PILE' : 'FACE'}<small>${who ? who + ' · ' : ''}${pile ? 'relance !' : 'pas de relance'}</small></span>`;
  box.hidden = false; clearTimeout(diceTimer); diceTimer = setTimeout(() => box.hidden = true, 7500);
}

/* ---------- Vider / sauvegarder / charger ---------- */
$('#btn-clear').onclick = () => {
  // Retire les personnages puis le décor (écran noir). ⌘Z pour revenir en arrière.
  const s = scene(); if (s) s.tokens = [];
  state.current = null; selected = null; hideCtx(); $('#title-card').hidden = true;
  save(); renderScene(); renderLibrary(); renderTables();
};
// Télécharge la partie (fichier .json) ; prefix sert à la sauvegarde faite avant une remise à zéro.
async function downloadSave(prefix = 'partie-hsm') {
  syncTable();
  const custom = [];
  for (const c of state.custom) { const b = await idbGet(c.id).catch(() => null); if (b) custom.push({ ...c, data: await blobToDataUrl(b) }); }
  const blob = new Blob([JSON.stringify({ version: 1, state, custom })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `${prefix}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
$('#btn-save').onclick = () => downloadSave();
$('#file-load').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    for (const c of data.custom || []) { const b = await (await fetch(c.data)).blob(); await idbPut(c.id, b); customUrls.set(c.id, URL.createObjectURL(b)); }
    state = withTables(data.state); save(); renderLibrary(); renderScene(); renderTables(); if (window.HSM_nb) window.HSM_nb.render(); if (window.HSM_plan) window.HSM_plan.render(); if (window.HSM_cahier) window.HSM_cahier.render(); if (window.HSM_clock) window.HSM_clock.render();
  } catch (err) { alert('Fichier de sauvegarde illisible.'); }
  e.target.value = '';
};
// Images perso en data URL pour les téléphones (calculées une fois, puis renvoyées).
const dataUrls = new Map();
function customData(ref) {
  if (dataUrls.has(ref)) return dataUrls.get(ref);
  dataUrls.set(ref, '');
  idbGet(ref).then(b => b ? blobToDataUrl(b) : '').then(d => { if (d) { dataUrls.set(ref, d); if (live()) live().changed(); } }).catch(() => {});
  return '';
}
function blobToDataUrl(b) { return new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); }); }
function flashHint(msg) { const h = $('#empty-hint'); const old = h.textContent; h.textContent = msg; stage.classList.remove('has-map'); setTimeout(() => { h.textContent = old; renderScene(); }, 1500); }

/* ---------- Météo ---------- */
const cv = $('#weather'), cx = cv.getContext('2d');
let particles = [], weather = '', raf = null;
function setWeather(w) {
  weather = w || ''; particles = [];
  if (!weather) { cancelAnimationFrame(raf); raf = null; cx.clearRect(0, 0, cv.width, cv.height); return; }
  if (!raf) raf = requestAnimationFrame(tick);
}
function spawn(W, H, fresh) {
  const p = { x: Math.random() * W, y: fresh ? Math.random() * H : -10, r: 1, vx: 0, vy: 1, a: Math.random() * 6.28 };
  if (weather === 'snow') { p.r = 1 + Math.random() * 2.5; p.vy = .4 + Math.random() * .9; p.vx = Math.random() - .5; }
  if (weather === 'rain') { p.r = 1; p.vy = 7 + Math.random() * 5; p.vx = -1.5; }
  if (weather === 'sparkles') { p.r = 1 + Math.random() * 2; p.vy = -.2 - Math.random() * .4; p.vx = Math.random() - .5; if (!fresh) p.y = H + 10; }
  if (weather === 'leaves') { p.r = 3 + Math.random() * 3; p.vy = .6 + Math.random() * .8; p.vx = .4 + Math.random(); p.c = ['#c9622b', '#e0a43a', '#9b3a1e'][Math.floor(Math.random() * 3)]; }
  return p;
}
function tick() {
  raf = requestAnimationFrame(tick);
  const W = cv.width = cv.clientWidth, H = cv.height = cv.clientHeight;
  const target = { snow: 160, rain: 220, sparkles: 70, leaves: 40 }[weather] || 0;
  while (particles.length < target) particles.push(spawn(W, H, particles.length < target / 2));
  cx.clearRect(0, 0, W, H);
  for (const p of particles) {
    p.a += .03; p.x += p.vx + (weather === 'snow' || weather === 'leaves' ? Math.sin(p.a) * .4 : 0); p.y += p.vy;
    if (p.y > H + 12 || p.y < -14 || p.x < -14 || p.x > W + 14) Object.assign(p, spawn(W, H, false));
    if (weather === 'rain') { cx.strokeStyle = 'rgba(180,200,255,.45)'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x + p.vx * 2, p.y + 12); cx.stroke(); }
    else if (weather === 'leaves') { cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); }
    else if (weather === 'sparkles') { cx.fillStyle = `rgba(255,${200 + Math.sin(p.a) * 50 | 0},120,${.5 + Math.sin(p.a * 3) * .4})`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.28); cx.fill(); }
    else { cx.fillStyle = 'rgba(255,255,255,.85)'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.28); cx.fill(); }
  }
}

/* ---------- Démarrage ---------- */
(async () => {
  await loadCustom().catch(() => {});
  if (state.current && !scenesById.has(state.current)) state.current = null;
  renderLibrary(); renderScene(); renderTables();
})();

/* ---------- Partage en direct (voir live.js) ---------- */
window.HSM = {
  debrand,
  viewer: VIEWER,
  get state() { return state; },
  save, setScene, renderTokens,
  addToken: (ref, x, y) => addToken(ref, x, y),
  sceneLabel: id => { const m = scenesById.get(id); return m ? `${m.group} · ${m.name}` : ''; },
  spriteSrc: ref => srcOf(ref),
  wardrobe: W,
  // Après un changement d'équipement dans le Carnet : les jetons des PJ changent de tenue.
  refreshWardrobe() { const s = scene(); if (!s) return; let ch = false; for (const t of s.tokens) if (wardMeta(t) && dressToken(t)) ch = true; if (ch) { renderTokens(); save(); } },
  hasSprite: ref => spritesById.has(ref) || state.custom.some(c => c.id === ref),
  // Image d'un personnage, d'un objet, d'un décor ou d'un document (pour l'écran du MJ).
  imageSrc: ref => { const m = scenesById.get(ref); return m ? u(m.src) : srcOf(ref); },
  // Même chose pour les téléphones : les images perso partent en data URL.
  publicSrc: ref => { const m = scenesById.get(ref); return m ? u(m.src) : ref.startsWith('c-') ? customData(ref) : srcOf(ref); },
  addImages: files => addCustomFiles(files),
  snapshot(pj) {
    syncTable();
    const tb = state.tables ? state.tables[state.live] : { current: state.current, scenes: state.scenes };
    const s = tb.current ? (tb.scenes[tb.current] || { filter: 'normal', weather: '', tokens: [] }) : null; const card = $('#title-card');
    let tokens = s ? s.tokens.filter(t => !t.hidden).map(t => { syncHp(t); return t.ref.startsWith('c-') ? { ...t, src: srcOf(t.ref) } : t; }) : [];
    if (moods()) tokens = moods().pub(tokens);
    const { cue: _cue, prep: _prep, sounds: _sounds, ...pub } = s || {}; // les déclencheurs sonores ne partent jamais vers les téléphones
    return { current: tb.current, scene: s ? { ...pub, tokens } : null,
      title: card.hidden ? null : { t: $('#tc-title').textContent, s: $('#tc-sub').textContent },
      sheets: window.HSM_nb ? window.HSM_nb.publicSheets() : [],
      plan: window.HSM_plan ? window.HSM_plan.public() : null,
      clock: window.HSM_clock ? window.HSM_clock.public() : null,
      players: window.HSM_players ? window.HSM_players.public() : null,
      cahier: window.HSM_cahier && pj ? window.HSM_cahier.public(pj) : null,
      ecole: window.HSM_ecole && window.HSM_ecole.public ? window.HSM_ecole.public(pj) : null };
  },
  apply(snap) {
    if (!snap || typeof snap !== 'object') return;
    state.current = snap.current && scenesById.has(snap.current) ? snap.current : null;
    state.scenes = {};
    if (state.current && snap.scene) state.scenes[state.current] = { filter: String(snap.scene.filter || 'normal'), weather: String(snap.scene.weather || ''), tokens: Array.isArray(snap.scene.tokens) ? snap.scene.tokens : [] };
    for (const t of (state.scenes[state.current] || { tokens: [] }).tokens) if (t.src && /^data:image\//.test(t.src)) customUrls.set(t.ref, t.src);
    renderScene();
    const card = $('#title-card');
    if (window.HSM_sheetView) window.HSM_sheetView.update(Array.isArray(snap.sheets) ? snap.sheets : []);
    if (window.HSM_plan) window.HSM_plan.update(snap.plan && typeof snap.plan === 'object' ? snap.plan : null);
    if (window.HSM_clock) window.HSM_clock.update(snap.clock && typeof snap.clock === 'object' ? snap.clock : null, snap.plan && typeof snap.plan === 'object' ? snap.plan : null, Array.isArray(snap.sheets) ? snap.sheets : []);
    if (window.HSM_cahier) window.HSM_cahier.update(snap.cahier && typeof snap.cahier === 'object' ? snap.cahier : null, Array.isArray(snap.sheets) ? snap.sheets : []);
    if (window.HSM_players) window.HSM_players.update(snap.players);
    if (window.HSM_ecole && window.HSM_ecole.update) window.HSM_ecole.update(snap.ecole && typeof snap.ecole === 'object' ? snap.ecole : null, Array.isArray(snap.sheets) ? snap.sheets : []);
    if (snap.title) { $('#tc-title').textContent = String(snap.title.t || ''); $('#tc-sub').textContent = String(snap.title.s || ''); card.hidden = false; } else card.hidden = true;
  },
  dice: (n, v) => showDice(+n, +v),
  coin(pile, name) { showCoin(!!pile, name); if (!VIEWER && live() && live().coin) live().coin(!!pile, String(name || '')); },
  /* Remise à zéro (app/reset.js) */
  downloadSave,
  // Remplace toute la partie par st (déjà préparé), sans historique : ⌘Z ne revient pas avant.
  resetTo(st) {
    if (VIEWER) return;
    state = withTables(st); selected = null; hideCtx();
    $('#title-card').hidden = true; $('#dice-result').hidden = true;
    undoStack.length = 0; redoStack.length = 0; committed = histJSON(); lastPush = 0; updateUndoBtns();
    clearTimeout(saveTimer);
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { console.warn('Sauvegarde locale impossible', e); }
    renderScene(); renderLibrary(); renderTables();
    for (const k of ['HSM_nb', 'HSM_plan', 'HSM_cahier', 'HSM_clock', 'HSM_players']) if (window[k] && window[k].render) window[k].render();
    if (live()) { if (live().reset) live().reset(); live().changed(); }
  },
  /* Scènes préparées (app/prepared.js) */
  uid,
  tableNames: TABLE_NAMES,
  sceneMeta: id => { const m = scenesById.get(id); return m ? { id: m.id, name: m.name, group: m.group, thumb: u(m.thumb || m.src), src: u(m.src) } : null; },
  sceneByName: name => { const n = String(name || '').trim().toLowerCase(); for (const m of scenesById.values()) if (m.name.toLowerCase() === n) return m.id; return null; },
  spriteRatio: ref => { const m = spritesById.get(ref) || state.custom.find(c => c.id === ref) || { w: 1, h: 1 }; return (m.w || 1) / (m.h || 1); },
  editedScene: () => { syncTable(); return state.current ? { decor: state.current, scene: scene() } : null; },
  titleCard: () => ({ t: $('#td-title').value || $('#tc-title').textContent, s: $('#td-sub').value || $('#tc-sub').textContent }),
  filters: Object.fromEntries(Object.entries(FILTERS).map(([k, f]) => [k, f.label])),
  // Pose une scène (décor + personnages + ambiance) sur une table, puis l'affiche pour le MJ.
  putScene(i, decor, sc) {
    if (VIEWER || !state.tables || ![0, 1, 2].includes(i) || !scenesById.has(decor)) return false;
    syncTable();
    state.tables[i].scenes[decor] = sc; state.tables[i].current = decor;
    if (i === state.edit) { state.current = decor; state.scenes = state.tables[i].scenes; selected = null; hideCtx(); save(); renderScene(); renderLibrary(); renderTables(); }
    else switchTable(i);
    liveCue();
    return true;
  },
  async customImage(id) {
    const c = state.custom.find(x => x.id === id); if (!c) return null;
    const b = await idbGet(id).catch(() => null); if (!b) return null;
    return { name: c.name, w: c.w, h: c.h, data: await blobToDataUrl(b) };
  },
  // Image perso venue d'un fichier de scène : ajoutée à « Mes images » si elle n'y est pas.
  async addCustomData(id, img) {
    if (!/^c-[\w-]{1,40}$/.test(id) || state.custom.some(c => c.id === id)) return state.custom.some(c => c.id === id);
    if (!img || typeof img.data !== 'string' || !/^data:image\//.test(img.data)) return false;
    try {
      const b = await (await fetch(img.data)).blob(); await idbPut(id, b); customUrls.set(id, URL.createObjectURL(b));
      state.custom.push({ id, name: String(img.name || 'Image').slice(0, 80), w: +img.w || 1, h: +img.h || 1 }); renderLibrary();
      return true;
    } catch (e) { return false; }
  },
};
if (VIEWER) document.body.classList.add('players', 'viewer');
})();
