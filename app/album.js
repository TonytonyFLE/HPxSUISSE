/* Album de stickers : l'album du groupe (surtout celui de Laura, la collectionneuse), dans le cahier magique.
   - Le MJ ouvre l'onglet 🃏 Stickers de la fenêtre 📓 Cahiers : il montre l'album à tout le groupe ou à un
     seul joueur, colle un sticker quand il est trouvé, modifie une case (nom, rareté, effet, image) ou en ajoute.
   - Le joueur voit des cases numérotées : vides tant que le sticker n'est pas trouvé, puis le sticker collé
     avec un « nouveau ! » la première fois. Un clic sur un sticker montre son effet.
   Liste de départ : STICKERS ci-dessous (les images de la bibliothèque, groupe Stickers).
   Ce que le MJ change est dans state.album (enregistré avec la partie). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeSrc = s => typeof s === 'string' && /^(data:image\/|assets\/|https?:|blob:)/.test(s);
const uid = () => Math.random().toString(36).slice(2, 10);
/* Raretés (règle validée par Tony) : les stickers ne soignent jamais (c'est le rôle des Tuppermagies de Björn),
   ils donnent un bonus à un allié ou un malus à un ennemi.
   - Commun : +1 ou −1 pendant 1 tour.  - Rare (holo ou maudit) : avantage ou désavantage pendant toute la scène.
   - Légendaire : un effet unique, une seule fois.
   Un seul sticker actif par personnage (le nouveau remplace l'ancien) ; il se décolle quand son effet est fini, sans réutilisation.
   Maudit : sur 1 à 3 au d20 de pose, l'effet se retourne (il frappe la lanceuse ou profite à l'ennemi). */
const RARITY = { commun: { n: 'Commun', ic: '⚪' }, holo: { n: 'Rare', ic: '🌈' }, maudit: { n: 'Rare maudit', ic: '💀' }, legendaire: { n: 'Légendaire', ic: '🌟' } };
const RULE = 'Un seul sticker actif par personnage : le nouveau remplace l’ancien. Il se décolle quand son effet est fini (pas de réutilisation). Commun : ±1 pendant 1 tour. Rare : avantage ou désavantage toute la scène. Légendaire : un effet unique. Maudit : sur 1 à 3 au d20 de pose, l’effet se retourne.';
const M = ' Maudit : sur 1 à 3, il se retourne contre la lanceuse.';

/* Cases de départ, dans l'ordre de l'album. */
const STICKERS = [
  ['sticker-communs-01', 'commun', 'Tête de mort', 'Sur un ennemi : −1 à tous ses jets pendant 1 tour (nausée).'],
  ['sticker-communs-02', 'commun', 'Éclair de givre', 'Sur un ennemi : −1 AGI pendant 1 tour (doigts gelés).'],
  ['sticker-communs-03', 'commun', 'Flamme', 'Sur un allié : +1 à son prochain jet d’attaque ou de sort (1 tour).'],
  ['sticker-communs-04', 'commun', 'Lune dormeuse', 'Sur un ennemi : −1 VOL pendant 1 tour (il bâille).'],
  ['sticker-communs-05', 'commun', 'Smiley', 'Sur un allié : +1 CHA pendant 1 tour.'],
  ['sticker-communs-06', 'commun', 'Verre renversé', 'Sur un ennemi : −1 AGI pendant 1 tour (il glisse).'],
  ['sticker-communs-07', 'commun', 'Spirale', 'Sur un ennemi : −1 INT pendant 1 tour (tournis).'],
  ['sticker-communs-08', 'commun', 'Cœur scintillant', 'Sur un allié : +1 VOL pendant 1 tour (courage, pas de soin).'],
  ['sticker-communs-09', 'commun', 'Araignée', 'Sur un ennemi : −1 à ses déplacements et à l’AGI pendant 1 tour (toile).'],
  ['stickers-holo-01', 'holo', 'Tête de mort holo', 'Sur un ennemi : désavantage à ses jets de VOL pendant toute la scène.'],
  ['stickers-holo-02', 'holo', 'Éclair holo', 'Sur un allié : avantage à ses jets d’AGI pendant toute la scène.'],
  ['stickers-maudits-01', 'maudit', 'Crâne maudit', 'Sur un ennemi : désavantage à ses attaques pendant toute la scène.' + M],
  ['stickers-maudits-02', 'legendaire', 'Foudre rouge', 'Sur un allié : sa prochaine attaque touche d’office et fait le maximum de dégâts.' + M],
  ['stickers-maudits-03', 'maudit', 'Flocon noir', 'Sur un ennemi : désavantage en AGI pendant toute la scène.' + M],
  ['stickers-maudits-04', 'maudit', 'Feu follet', 'Sur un allié : avantage à ses sorts d’attaque pendant toute la scène.' + M],
  ['stickers-maudits-05', 'maudit', 'Brasier vert', 'Sur un ennemi : désavantage en INT pendant toute la scène.' + M],
  ['stickers-maudits-06', 'legendaire', 'Lune noire', 'Sur un ennemi : il passe son prochain tour, sans rien faire.' + M],
  ['stickers-maudits-07', 'maudit', 'Sourire fêlé', 'Sur un ennemi : désavantage en CHA pendant toute la scène (il ne peut plus garder son sérieux).' + M],
  ['stickers-maudits-08', 'legendaire', 'Pentacle', 'Sur un allié : il ignore complètement la prochaine attaque ou le prochain sort qui le vise.' + M],
  ['stickers-maudits-09', 'legendaire', 'Vortex', 'Sur un allié : il échange sa place avec n’importe quel personnage visible et ne peut pas être visé avant son prochain tour.' + M],
  ['stickers-maudits-10', 'maudit', 'Spirale maudite', 'Sur un ennemi : désavantage en VOL pendant toute la scène.' + M],
  ['stickers-maudits-11', 'maudit', 'Œil fermé', 'Sur un ennemi : désavantage à tout ce qui demande de voir (viser, repérer) pendant toute la scène.' + M],
  ['stickers-maudits-12', 'legendaire', 'Bouclier brisé', 'Brise une protection d’un coup (bouclier, sort de défense, porte scellée).' + M.replace('contre la lanceuse', 'contre le groupe : c’est sa protection qui casse')],
].map(([img, rarity, name, effect]) => ({ id: 'k-' + img.replace(/^stickers?-/, ''), img: 's-' + img, rarity, name, effect }));

/* ---------- Dessin (commun) ----------
   a : { total, found, slots: [{ id, no, found, name, rarity, effect, src, at, isNew }] }
   nav : { sticker: id | null } */
function slot(s, gm) {
  const r = s.found || gm ? s.rarity : '';
  const img = (s.found || gm) && safeSrc(s.src) ? `<img src="${esc(s.src)}" alt="">` : '';
  return `<button class="al-slot${s.found ? ' found' : ' empty'}${r ? ' al-' + r : ''}${s.isNew ? ' new' : ''}" data-sticker="${esc(s.id)}" title="${s.found || gm ? esc(s.name) : 'n° ' + s.no}">
    <span class="al-no">${s.no}</span>${img}${s.isNew ? '<span class="al-new">nouveau !</span>' : ''}
  </button>`;
}
function draw(a, nav, { gm = false, editor = false } = {}) {
  const list = a.slots || [];
  const s = nav.sticker ? list.find(x => x.id === nav.sticker) : null;
  if (s && (s.found || gm)) return editor ? drawEdit(s) : drawSticker(s);
  const pages = [];
  for (let i = 0; i < list.length; i += 12) pages.push(list.slice(i, i + 12));
  return `<div class="tb al">
    <div class="al-top"><span class="al-count">${list.filter(x => x.found).length} / ${list.length}</span>
      ${[['commun', ['commun']], ['holo', ['holo', 'maudit']], ['legendaire', ['legendaire']]].map(([r, ks]) => `<small class="al-leg al-leg-${r}" title="${esc(RARITY[r].n)}">${RARITY[r].ic} ${list.filter(x => x.found && ks.includes(x.rarity)).length}${gm ? '/' + list.filter(x => ks.includes(x.rarity)).length : ''}</small>`).join('')}</div>
    ${editor ? `<div class="tb-tools">
        <button data-al="add">+ Case</button>
        <span class="tb-hint">Clic sur une case : coller le sticker (trouvé), le modifier, changer son image…</span>
      </div>` : ''}
    <div class="al-book">${pages.map(p => `<div class="al-page">${p.map(x => slot(x, gm)).join('')}</div>`).join('') || '<p class="tb-empty">L’album est vide.</p>'}</div>
  </div>`;
}
function drawSticker(s) {
  const r = RARITY[s.rarity] || RARITY.commun;
  return `<div class="tb tb-one">
    <button class="tb-back" data-al="back">‹ Album</button>
    <div class="cx-page al-page1">
      <div class="al-bigwrap al-${esc(s.rarity)}">${safeSrc(s.src) ? `<img src="${esc(s.src)}" alt="">` : ''}</div>
      <h3>n° ${s.no} · ${esc(s.name)}</h3>
      <p class="tb-meta">${r.ic} ${r.n}</p>
      <p class="cx-effect">${esc(s.effect)}</p>
      <p class="tb-hint">${esc(RULE)}</p>
    </div>
  </div>`;
}
function drawEdit(s) {
  const opt = (v, l, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(l)}</option>`;
  return `<div class="tb tb-one">
    <button class="tb-back" data-al="back">‹ Album</button>
    <div class="tb-sheet">
      <div class="tb-big tb-drop al-bigwrap al-${esc(s.rarity)}" data-al-drop>${safeSrc(s.src) ? `<img src="${esc(s.src)}" alt="">` : '<i>?</i>'}<span>Glisse une image ici</span></div>
      <div class="tb-info tb-form">
        <label class="tb-known"><input type="checkbox" data-al="found" ${s.found ? 'checked' : ''}> Trouvé : collé dans l’album</label>
        <p class="tb-hint">Case n° ${s.no}. Les joueurs le voient avec « nouveau ! » la première fois.</p>
        <label>Nom <input data-al-edit="name" value="${esc(s.name)}" maxlength="50"></label>
        <label>Rareté <select data-al-edit="rarity">${Object.entries(RARITY).map(([k, r]) => opt(k, `${r.ic} ${r.n}`, s.rarity)).join('')}</select></label>
        <label>Effet quand on le colle (vu par les joueurs) <textarea data-al-edit="effect" rows="3" maxlength="300">${esc(s.effect)}</textarea></label>
        <div class="cx-row"><button data-al="up">◀ Avancer</button><button data-al="down">Reculer ▶</button></div>
        <button class="danger" data-al="remove">Retirer de l’album</button>
      </div>
    </div>
  </div>`;
}

/* ==================== Téléphone : dessin + « nouveau ! » ==================== */
if (H.viewer) {
  const KEY = 'hsm-album-seen';
  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const shown = new Map(); // sticker montré « nouveau ! » : le badge reste quelques secondes
  window.HSM_album = {
    draw(a, nav, o) {
      const sn = seen(), now = Date.now(); let dirty = false;
      for (const s of a.slots || []) {
        if (s.found && sn[s.id] !== s.at) { sn[s.id] = s.at; shown.set(s.id, now); dirty = true; }
        s.isNew = s.found && now - (shown.get(s.id) || 0) < 8000;
      }
      if (dirty) try { localStorage.setItem(KEY, JSON.stringify(sn)); } catch (e) {}
      return draw(a, nav, o);
    },
    fresh(a) { const sn = seen(); return (a && a.slots || []).some(s => s.found && sn[s.id] !== s.at); },
  };
  return;
}

/* ==================== Côté MJ ==================== */
function st() {
  const s = H.state;
  if (!s.album || typeof s.album !== 'object') s.album = {};
  const t = s.album;
  for (const k of ['found', 'edits', 'removed']) if (!t[k] || typeof t[k] !== 'object') t[k] = {};
  if (!Array.isArray(t.added)) t.added = [];
  if (!Array.isArray(t.order)) t.order = [];
  if (typeof t.who !== 'string') t.who = 'all';
  return t;
}
function stickers() {
  const t = st();
  const base = STICKERS.filter(s => !t.removed[s.id]).map(s => ({ ...s, ...(t.edits[s.id] || {}) }));
  const all = [...base, ...t.added.filter(s => !t.removed[s.id])];
  const pos = id => { const i = t.order.indexOf(id); return i < 0 ? 1e6 + all.findIndex(s => s.id === id) : i; };
  return all.sort((a, b) => pos(a.id) - pos(b.id)).map((s, i) => ({ ...s, no: i + 1, found: !!t.found[s.id], at: t.found[s.id] || 0 }));
}
const visibleTo = pj => { const t = st(); return t.open && (t.who === 'all' || t.who === pj); };
// Ce qui part vers un téléphone : rien sur les cases vides ; null si l'album n'est pas pour ce joueur.
function pub(pj, srcOf) {
  if (!visibleTo(pj)) return null;
  return { slots: stickers().map(s => s.found
    ? { id: s.id, no: s.no, found: true, name: s.name, rarity: s.rarity, effect: s.effect, src: s.img ? srcOf(s.img) : '', at: s.at }
    : { id: s.id, no: s.no, found: false }) };
}
function forGM() { return { slots: stickers().map(s => ({ ...s, src: s.img ? H.imageSrc(s.img) : '' })) }; }
function edit(id, patch) {
  const t = st(), a = t.added.find(s => s.id === id);
  if (a) Object.assign(a, patch); else t.edits[id] = { ...(t.edits[id] || {}), ...patch };
}
function move(id, d) {
  const t = st(); t.order = stickers().map(s => s.id);
  const i = t.order.indexOf(id), j = i + d; if (i < 0 || j < 0 || j >= t.order.length) return;
  [t.order[i], t.order[j]] = [t.order[j], t.order[i]];
}

function gmClick(e, nav, redraw) {
  const t = st();
  const c = e.target.closest('[data-sticker]'); if (c) { nav.sticker = c.dataset.sticker; redraw(); return true; }
  const b = e.target.closest('[data-al]'); if (!b) return false;
  const act = b.dataset.al;
  if (act === 'back') nav.sticker = null;
  else if (act === 'found') { if (b.checked) t.found[nav.sticker] = Date.now(); else delete t.found[nav.sticker]; H.save(); }
  else if (act === 'add') { const s = { id: 'a-' + uid(), img: '', rarity: 'commun', name: 'Nouveau sticker', effect: '' }; t.added.push(s); nav.sticker = s.id; H.save(); }
  else if (act === 'up' || act === 'down') { move(nav.sticker, act === 'up' ? -1 : 1); H.save(); }
  else if (act === 'remove') {
    if (!confirm('Retirer cette case de l’album ?')) return true;
    const id = nav.sticker; t.removed[id] = true; delete t.found[id]; t.added = t.added.filter(s => s.id !== id); nav.sticker = null; H.save();
  } else if (act === 'open') { t.open = !t.open; H.save(); }
  else return act === 'who';
  redraw(); return true;
}
function gmInput(e, nav) {
  const w = e.target.closest('[data-al="who"]'); if (w) { if (e.type === 'change') { st().who = w.value; H.save(); return 'redraw'; } return true; }
  const el = e.target.closest('[data-al-edit]'); if (!el || !nav.sticker) return false;
  edit(nav.sticker, { [el.dataset.alEdit]: el.value }); H.save();
  return el.tagName === 'SELECT' ? 'redraw' : true;
}
function canDrop(e) { return !!e.target.closest('[data-al-drop]'); }
async function gmDrop(e, nav, redraw) {
  if (!e.target.closest('[data-al-drop]') || !nav.sticker) return false;
  e.preventDefault(); e.stopPropagation();
  let ref = e.dataTransfer.getData('text/hsm-sprite') || e.dataTransfer.getData('text/hsm-image');
  if (!ref) { const files = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')); if (files.length) { const added = await H.addImages(files.slice(0, 1)); ref = added[0] && added[0].id; } }
  if (ref) { edit(nav.sticker, { img: ref }); H.save(); redraw(); }
  return true;
}

window.HSM_album = { draw, public: pub, forGM, isOpen: () => !!st().open, who: () => st().who, gmClick, gmInput, canDrop, gmDrop };
})();
