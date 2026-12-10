/* Registre des potions : le livre de recettes du cahier magique.
   - Le MJ ouvre l'onglet 🧪 Potions de la fenêtre 📓 Cahiers : il montre ou cache le registre aux
     joueurs, révèle chaque recette quand elle est apprise (ou trouvée), modifie ou ajoute des recettes,
     et peut ranger un ingrédient ou une fiole toute prête dans le 🎒 Sac magique.
   - Le joueur voit les recettes révélées (les autres restent « ??? »). Pour chaque ingrédient, une case :
     cochée d'office s'il a l'ingrédient dans ses poches ou dans le sac du groupe (même nom), sinon il la
     coche lui-même. Quand tout est coché : « Prête à brasser ».
   Liste de départ : RECIPES ci-dessous. Ce que le MJ change est dans state.potions ; les cases cochées
   par chaque joueur sont dans son cahier (state.cahiers.books[pj].ptick). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const DIFFS = { 10: 'Facile 10', 13: 'Moyen 13', 16: 'Difficile 16' };
const MAX_ING = 8;

/* Recettes de départ. ingr : « emoji Nom ×quantité », une par ligne (même format que dans l'éditeur). */
const RECIPES = [
  ['soin', '❤️', 'Potion de soin', 'Rend 1d4 + 1 PV.', 10, '10 minutes',
    '🌼 Edelweiss séché\n💧 Eau de source glaciaire\n🍯 Miel de montagne',
    'Faire tiédir l’eau sans la laisser bouillir. Ajouter le miel, tourner trois fois dans le sens des aiguilles d’une montre. Effeuiller l’edelweiss au-dessus du chaudron.'],
  ['antidote', '💚', 'Antidote', 'Guérit le poison (état Empoisonné).', 13, '20 minutes',
    '🌿 Racine de gentiane\n🪵 Charbon de mélèze\n🥛 Lait de chèvre',
    'Râper la gentiane dans le lait froid. Poser le charbon au fond du chaudron et verser par-dessus. Filtrer deux fois.'],
  ['vigueur', '⚡', 'Potion de vigueur', '+2 au prochain jet d’AGI.', 10, '5 minutes',
    '🌾 Brins de génépi\n☕ Grains de café torréfiés\n🍬 Sucre d’orge ×2',
    'Écraser le café et le sucre ensemble. Ajouter le génépi au dernier moment, à feu vif. Boire chaud.'],
  ['reveil', '🔔', 'Philtre de réveil', 'Réveille un allié Endormi ou Gelé, et chasse la peur.', 10, '5 minutes',
    '🍫 Copeaux de chocolat noir\n🔥 Braise de foehn\n💧 Eau de source glaciaire',
    'Faire fondre le chocolat dans l’eau sur la braise. Souffler trois fois sur la fiole avant de la boucher.'],
  ['chaleur', '🧀', 'Bouillon de chaleur', 'Protège du froid et de l’état Gelé pendant toute la scène.', 10, '15 minutes',
    '🧀 Gruyère râpé\n🧅 Oignon rouge\n🔥 Braise de foehn',
    'Faire revenir l’oignon, ajouter le fromage, remuer en huit jusqu’à ce que le bouillon fasse des fils.'],
  ['rire', '😂', 'Fiole de fou rire', 'Lancée sur une cible : état Hilare pendant 1 tour.', 13, '10 minutes',
    '🌸 Pétales de primevère\n🫧 Eau pétillante\n🪶 Plume de grand-duc',
    'Mélanger pétales et eau pétillante sans remuer. Chatouiller la surface avec la plume jusqu’à ce que ça glousse.'],
  ['sommeil', '🌙', 'Tisane de sommeil', 'Servie ou lancée : la cible s’endort (état Endormi) si elle rate un jet de VOL 13.', 13, '30 minutes',
    '🌿 Feuilles de mélisse\n🌙 Rosée de minuit\n🍯 Miel de montagne',
    'Infuser la mélisse dans la rosée, à couvert, sans regarder. Sucrer au miel. Ne pas goûter.'],
  ['glu', '🟫', 'Glu de marmotte', 'Jetée au sol : qui marche dedans est Collé pendant 1 tour.', 10, '10 minutes',
    '🌲 Résine d’arole\n🐾 Poils de marmotte\n💧 Eau de source glaciaire',
    'Chauffer la résine jusqu’à ce qu’elle file. Ajouter les poils un par un, puis l’eau d’un coup.'],
  ['brume', '🌫️', 'Brume d’invisibilité', 'Invisible jusqu’à la fin du prochain tour, ou jusqu’à ce qu’on attaque.', 16, '1 heure',
    '🌫️ Brouillard du Léman (en fiole)\n🪶 Plume de chocard\n🍄 Champignon fantôme',
    'Ouvrir la fiole de brouillard au-dessus du chaudron froid. Hacher le champignon les yeux fermés. Tremper la plume, et ne plus y toucher pendant une heure.'],
  ['eclat', '✨', 'Potion d’éclat', 'État Brillant / béni : +1 à tous les jets pendant la scène.', 16, '1 heure',
    '⭐ Poussière d’étoile filante\n🌼 Edelweiss séché\n💎 Éclat de cristal de roche',
    'Brasser à la lumière de la lune. Poser le cristal au fond, saupoudrer l’étoile, finir par l’edelweiss.'],
].map(([id, ic, name, effect, diff, time, ingr, steps]) => ({ id: 'r-' + id, ic, name, effect, diff, time, ingr: parseIngr(ingr), steps }));

function parseIngr(txt) {
  return String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, MAX_ING).map(l => {
    let q = 1; const m = l.match(/\s*[×x]\s*(\d+)\s*$/i); if (m) { q = Math.max(1, Math.min(9, +m[1])); l = l.slice(0, m.index).trim(); }
    const e = l.match(/^(\p{Extended_Pictographic}[️‍\p{Extended_Pictographic}]*)\s*/u);
    return { ic: e ? e[1] : '🌿', n: (e ? l.slice(e[0].length) : l).slice(0, 50) || 'Ingrédient', q };
  });
}
const ingrText = l => (l || []).map(i => `${i.ic} ${i.n}${i.q > 1 ? ' ×' + i.q : ''}`).join('\n');

/* ---------- Dessin (commun) ----------
   p : { recipes: [{ id, ic, name, effect, diff, time, steps, ingr: [{ ic, n, q, have: 'inv'|'tick'|'' }], ready, known }] }
   nav : { pf: 'all' | 'ready', recipe: id | null } */
function haveCount(r) { return (r.ingr || []).filter(i => i.have).length; }
function card(r, gm) {
  const k = r.known || gm, n = (r.ingr || []).length;
  return `<button class="cx-card pt-card${r.known ? '' : ' unknown'}${r.ready ? ' ready' : ''}" data-recipe="${esc(r.id)}">
    <span class="cx-ic">${k ? esc(r.ic || '🧪') : '🧪'}</span>
    <span class="cx-txt"><b>${k ? esc(r.name) : '???'}</b>${k ? `<small>${esc(r.effect)}</small>` : '<small>Recette inconnue</small>'}</span>
    ${k ? `<small class="cx-roll">${r.ready ? '✅ Prête à brasser' : `🧺 ${haveCount(r)}/${n} ingrédient${n > 1 ? 's' : ''}`} · ${esc(DIFFS[r.diff] || r.diff)}</small>` : ''}
  </button>`;
}
function draw(p, nav, { gm = false, editor = false, who = '' } = {}) {
  const list = p.recipes || [];
  const r = nav.recipe ? list.find(x => x.id === nav.recipe) : null;
  if (r && (r.known || gm)) return editor ? drawEdit(r) : drawRecipe(r, gm);
  if (!nav.pf) nav.pf = 'all';
  const known = list.filter(x => x.known), ready = list.filter(x => x.ready && (x.known || gm));
  const shown = nav.pf === 'ready' ? ready : list;
  const count = l => gm && editor ? `${l.filter(x => x.known).length}/${l.length}` : `${l.length}`;
  return `<div class="tb cx pt">
    <div class="tb-filters">
      <button class="tb-f${nav.pf === 'all' ? ' on' : ''}" data-pf="all">Toutes <small>${editor ? count(list) : known.length}</small></button>
      ${editor ? '' : `<button class="tb-f${nav.pf === 'ready' ? ' on' : ''}" data-pf="ready">✅ Prêtes <small>${ready.length}</small></button>`}
    </div>
    ${editor ? `<div class="tb-tools">
        <button data-pt="add">+ Recette</button>
        <button data-pt="reveal-all">Tout révéler</button>
        <button data-pt="hide-all">Tout cacher</button>
        <span class="tb-hint">Clic sur une recette : la révéler, la modifier, ranger ses ingrédients dans le sac…</span>
      </div>` : ''}
    <div class="tb-body"><div class="cx-grid">${shown.map(x => card(x, gm)).join('')}</div>
      ${shown.length ? '' : `<p class="tb-empty">${nav.pf === 'ready' ? 'Aucune potion prête : il manque des ingrédients.' : 'Aucune recette pour l’instant.'}</p>`}</div>
  </div>`;
}
function drawRecipe(r, gm) {
  const ing = (r.ingr || []).map((i, k) => `<li class="pt-ing${i.have ? ' ok' : ''}">
      <label><input type="checkbox" data-ptick="${k}" ${i.have ? 'checked' : ''} ${i.have === 'inv' ? 'disabled' : ''}>
      <span class="pt-ic">${esc(i.ic)}</span> ${esc(i.n)}${i.q > 1 ? ` <b>×${i.q}</b>` : ''}</label>
      ${i.have === 'inv' ? '<small>🎒 déjà dans le sac ou les poches</small>' : ''}</li>`).join('');
  return `<div class="tb tb-one">
    <button class="tb-back" data-pt="back">‹ Registre</button>
    <div class="cx-page pt-page" data-recipe-page="${esc(r.id)}">
      <div class="cx-head"><span class="cx-big">${esc(r.ic || '🧪')}</span><div><h3>${esc(r.name)}</h3><p class="cx-formula">${esc(r.effect)}</p></div></div>
      <p class="cx-rollbig">🎲 Brassage : d20 + INT · seuil ${esc(String(r.diff))}${r.time ? ` <span class="tb-meta">· ⏳ ${esc(r.time)}</span>` : ''}</p>
      <div class="pt-sub">Ingrédients ${gm ? '' : '<small>(coche ceux que tu as)</small>'}</div>
      <ul class="pt-ings">${ing}</ul>
      ${r.ready ? '<p class="pt-ready">✅ Tout est là : prête à brasser !</p>' : ''}
      ${r.steps ? `<div class="pt-sub">Préparation</div><p class="cx-effect pt-steps">${esc(r.steps)}</p>` : ''}
    </div>
  </div>`;
}
function drawEdit(r) {
  const opt = (v, l, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(l)}</option>`;
  return `<div class="tb tb-one">
    <button class="tb-back" data-pt="back">‹ Registre</button>
    <div class="tb-sheet cx-edit">
      <div class="tb-info tb-form">
        <label class="tb-known"><input type="checkbox" data-pt="known" ${r.known ? 'checked' : ''}> Révélée aux joueurs</label>
        <div class="cx-row">
          <label style="flex:0 0 70px">Icône <input data-pt-edit="ic" value="${esc(r.ic)}" maxlength="8"></label>
          <label>Nom <input data-pt-edit="name" value="${esc(r.name)}" maxlength="60"></label>
        </div>
        <label>Effet <input data-pt-edit="effect" value="${esc(r.effect)}" maxlength="200"></label>
        <div class="cx-row">
          <label>Seuil du brassage (INT) <select data-pt-edit="diff">${Object.entries(DIFFS).map(([k, l]) => opt(k, l, r.diff)).join('')}</select></label>
          <label>Temps <input data-pt-edit="time" value="${esc(r.time)}" maxlength="40"></label>
        </div>
        <label>Ingrédients (un par ligne : emoji, nom, ×quantité) <textarea data-pt-edit="ingr" rows="4">${esc(ingrText(r.ingr))}</textarea></label>
        <label>Préparation <textarea data-pt-edit="steps" rows="3" maxlength="600">${esc(r.steps)}</textarea></label>
        <button class="danger" data-pt="remove">Retirer du registre</button>
      </div>
      <div class="tb-info tb-form">
        <b>🎒 Sac magique</b>
        <p class="tb-hint">Range un ingrédient trouvé dans le sac du groupe : les joueurs le voient coché d’office dans la recette.</p>
        ${(r.ingr || []).map((i, k) => `<button class="pt-bag" data-pt="bag-ing" data-k="${k}">+ ${esc(i.ic)} ${esc(i.n)}</button>`).join('')}
        <button class="pt-bag primary" data-pt="bag-potion">+ ${esc(r.ic || '🧪')} une fiole de ${esc(r.name)}</button>
        <p class="tb-hint">La fiole est la potion une fois brassée (après un jet réussi).</p>
      </div>
    </div>
  </div>`;
}

/* ==================== Téléphone : seulement le dessin ==================== */
if (H.viewer) { window.HSM_potions = { draw }; return; }

/* ==================== Côté MJ ==================== */
function st() {
  const s = H.state;
  if (!s.potions || typeof s.potions !== 'object') s.potions = {};
  const t = s.potions;
  for (const k of ['known', 'edits', 'removed']) if (!t[k] || typeof t[k] !== 'object') t[k] = {};
  if (!Array.isArray(t.added)) t.added = [];
  return t;
}
function recipes() {
  const t = st();
  const base = RECIPES.filter(r => !t.removed[r.id]).map(r => ({ ...r, ...(t.edits[r.id] || {}) }));
  return [...base, ...t.added.filter(r => !t.removed[r.id])].map(r => ({ ...r, known: !!t.known[r.id] }));
}
const exists = id => recipes().some(r => r.id === id);
/* Ce que le PJ a sur lui ou dans le sac du groupe : nom normalisé → quantité. */
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function stock(pj) {
  const n = H.state.notebook, out = [];
  const sh = n && Array.isArray(n.sheets) ? n.sheets.find(c => c && c.id === pj) : null;
  const add = x => { if (x && x.name) out.push([norm(x.name), +x.qty || 1]); };
  if (sh && Array.isArray(sh.pockets)) sh.pockets.forEach(add);
  if (n && n.bag && Array.isArray(n.bag.items)) n.bag.items.forEach(add);
  return out;
}
function owned(stk, ing) {
  const k = norm(ing.n); if (!k) return false;
  const q = stk.filter(([n]) => n === k || (n.length >= 4 && k.includes(n)) || (k.length >= 4 && n.includes(k))).reduce((a, [, v]) => a + v, 0);
  return q >= (ing.q || 1);
}
// Une recette vue par un joueur : ingrédients qu'il a (inventaire) ou qu'il a cochés.
function withHave(r, stk, ticks) {
  const t = ticks && Array.isArray(ticks[r.id]) ? ticks[r.id] : [];
  const ingr = (r.ingr || []).map((i, k) => ({ ...i, have: owned(stk, i) ? 'inv' : t[k] ? 'tick' : '' }));
  return { ...r, ingr, ready: ingr.length > 0 && ingr.every(i => i.have) };
}
// Ce qui part vers un téléphone (rien sur les recettes pas encore révélées) ; null si le registre est caché.
function pub(pj, ticks) {
  const t = st(); if (!t.open) return null;
  const stk = stock(pj);
  return { recipes: recipes().map(r => r.known ? withHave(r, stk, ticks) : { id: r.id, known: false }) };
}
function forGM() { return { recipes: recipes().map(r => ({ ...r, ingr: r.ingr.map(i => ({ ...i, have: '' })) })) }; }
function edit(id, patch) {
  const t = st(), a = t.added.find(r => r.id === id);
  if (a) Object.assign(a, patch); else t.edits[id] = { ...(t.edits[id] || {}), ...patch };
}
/* Range un objet dans le sac du groupe (même pile si le même objet y est déjà). */
function toBag(item) {
  const n = H.state.notebook; if (!n) { alert('Crée d’abord les fiches PJ dans le 📖 Carnet.'); return false; }
  if (!n.bag || typeof n.bag !== 'object') n.bag = {};
  if (!Array.isArray(n.bag.items)) n.bag.items = [];
  const m = n.bag.items.find(x => x.name === item.name && x.kind === item.kind && (x.desc || '') === (item.desc || '') && !x.img);
  if (m) m.qty = (+m.qty || 1) + (item.qty || 1);
  else if (n.bag.cap > 0 && n.bag.items.length >= n.bag.cap) { alert('Le sac magique est plein.'); return false; }
  else n.bag.items.push({ id: uid(), img: '', qty: 1, ...item });
  if (window.HSM_inv) window.HSM_inv.render();
  if (window.HSM_nb) window.HSM_nb.render();
  return true;
}

function gmClick(e, nav, redraw) {
  const t = st();
  const f = e.target.closest('[data-pf]'); if (f) { nav.pf = f.dataset.pf; nav.recipe = null; redraw(); return true; }
  const c = e.target.closest('[data-recipe]'); if (c) { nav.recipe = c.dataset.recipe; redraw(); return true; }
  const b = e.target.closest('[data-pt]'); if (!b) return false;
  const act = b.dataset.pt, r = nav.recipe ? recipes().find(x => x.id === nav.recipe) : null;
  if (act === 'back') nav.recipe = null;
  else if (act === 'known') { if (b.checked) t.known[nav.recipe] = true; else delete t.known[nav.recipe]; H.save(); }
  else if (act === 'add') { const x = { id: 'a-' + uid(), ic: '🧪', name: 'Nouvelle potion', effect: '', diff: 13, time: '', ingr: [], steps: '' }; t.added.push(x); nav.recipe = x.id; H.save(); }
  else if (act === 'reveal-all') { for (const x of recipes()) t.known[x.id] = true; H.save(); }
  else if (act === 'hide-all') { if (!confirm('Cacher toutes les recettes aux joueurs ?')) return true; t.known = {}; H.save(); }
  else if (act === 'remove') {
    if (!confirm('Retirer cette recette du registre ?')) return true;
    const id = nav.recipe; t.removed[id] = true; delete t.known[id]; t.added = t.added.filter(x => x.id !== id); nav.recipe = null; H.save();
  } else if (act === 'open') { t.open = !t.open; H.save(); }
  else if (act === 'bag-ing' && r) { const i = r.ingr[+b.dataset.k]; if (i && toBag({ name: i.n, kind: 'ingr', desc: 'Ingrédient de potion' })) { H.save(); flash(b); } return true; }
  else if (act === 'bag-potion' && r) { if (toBag({ name: r.name, kind: 'potion', desc: r.effect })) { H.save(); flash(b); } return true; }
  else return false;
  redraw(); return true;
}
function flash(b) { b.classList.add('done'); const txt = b.textContent; b.textContent = '✓ Rangé dans le sac'; setTimeout(() => { b.textContent = txt; b.classList.remove('done'); }, 1100); }
function gmInput(e, nav) {
  const el = e.target.closest('[data-pt-edit]'); if (!el || !nav.recipe) return false;
  const f = el.dataset.ptEdit;
  const v = f === 'diff' ? +el.value || 13 : f === 'ingr' ? parseIngr(el.value) : el.value;
  edit(nav.recipe, { [f]: v }); H.save();
  return el.tagName === 'SELECT' ? 'redraw' : true;
}
/* Case d'un ingrédient cochée ou décochée (par le joueur, ou par le MJ dans l'onglet du joueur). */
function tick(book, recipe, k, v) {
  const r = recipes().find(x => x.id === recipe);
  if (!r || !r.known || !st().open || !(k >= 0 && k < r.ingr.length)) return false;
  if (!book.ptick || typeof book.ptick !== 'object') book.ptick = {};
  const a = Array.isArray(book.ptick[recipe]) ? book.ptick[recipe] : (book.ptick[recipe] = []);
  a[k] = !!v; return true;
}

window.HSM_potions = { draw, public: pub, forGM, isOpen: () => !!st().open, exists, gmClick, gmInput, tick, parseIngr };
})();
