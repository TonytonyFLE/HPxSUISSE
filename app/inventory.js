/* Inventaire des PJ : 3 poches par élève (les poches de la robe de sorcier) et le Sac magique de Delia.
   - Poches : ce que le PJ a sur lui, utilisable tout de suite. Une poche = un objet, ou une petite pile
     d'objets identiques (3 au plus). La robe « Poche secrète » ajoute une 4e poche, invisible à la fouille.
   - Sac magique : 20 emplacements (réglable ; une pile d'objets identiques = 1 emplacement), le groupe y range ses trouvailles. Par défaut seule sa
     porteuse (Delia) y fouille : en combat, sortir un objet lui coûte son action.
   Rangé dans state.notebook (sac : notebook.bag, poches : fiche.pockets) : sauvegardé avec la partie,
   annulable (⌘Z), envoyé aux téléphones via HSM_nb.publicSheets (poches du joueur + contenu du sac).
   Un objet du catalogue d'équipement (app/equipment.js) peut être rangé, puis équipé depuis le sac. */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const EQ = () => window.HSM_EQUIP;
const NB = () => window.HSM_nb;

const POCKETS = 3, POCKET_STACK = 3;
const KINDS = {
  potion: { ic: '🧪', n: 'Potion' }, ingr: { ic: '🌿', n: 'Ingrédient' }, food: { ic: '🍫', n: 'Nourriture' }, acc: { ic: '💍', n: 'Accessoire' },
  watch: { ic: '⌚', n: 'Montre' }, doc: { ic: '📜', n: 'Document' }, key: { ic: '🗝️', n: 'Clé' },
  tresor: { ic: '💎', n: 'Objet précieux' }, money: { ic: '🪙', n: 'Argent' }, equip: { ic: '🎽', n: 'Équipement' }, obj: { ic: '📦', n: 'Objet' },
};
const EQ_SLOTS = [['watch', '⌚', 'Montre'], ['outfit', '🧥', 'Robe'], ['layer', '🧣', 'Par-dessus'], ['wand', '🪄', 'Baguette']];
/* Objets prêts à ajouter (modifiables ensuite). */
const PRESETS = [
  { name: 'Bouillon d’edelweiss', kind: 'food', desc: 'Rend 1d4 + 1 PV.' },
  { name: 'Rivellum rouge', kind: 'potion', desc: 'Pétillant : agit en premier au prochain tour, et ne peut pas être Déséquilibré pendant la scène.' },
  { name: 'Tisane de gentiane', kind: 'food', desc: 'Retire Empoisonné.' },
  { name: 'Chocolat suisse', kind: 'food', desc: 'Rend 1 PV et chasse la peur.' },
  { name: 'Objet précieux', kind: 'tresor', val: 30, desc: 'À envoyer à l\'expertise gobeline (🏦).' },
];
/* Bourse : les Batzen de chaque PJ (fiche.gold), un compteur à part des poches. */
function purse(c, v) {
  if (!c) return 0;
  if (v != null) c.gold = Math.max(0, Math.min(99999, Math.round(+v || 0)));
  return Math.max(0, +c.gold || 0);
}
const RULE = `<b>🪙 Bourse</b> : les Batzen de chaque PJ, à part des poches. Les balises 🪙 de l'onglet Séance la remplissent (banques, virements) et la vident (achats).
  <b>👝 Poches</b> : ${POCKETS} par élève (les poches de la robe), une pile de ${POCKET_STACK} objets identiques au plus. Utiliser un objet de sa poche = son action.
  <b>💊 Soins enchaînés</b> : un objet qui rend des PV soigne à 100 %, puis 50 %, puis 25 %, puis plus du tout s'il est pris dans la même heure de jeu (menu « Soigner… »).
  <b>🎒 Sac magique</b> : 20 emplacements (une pile d'objets identiques = 1 emplacement). Le groupe y range tout ce qu'il trouve. Seul celui ou celle qui le porte y fouille : en combat, sortir un objet lui prend son action (elle peut le tendre à un allié à côté). Hors combat, c'est libre.`;

/* ---------- Données ---------- */
function nb() { return H.state.notebook || null; }
function pjs() { const n = nb(); return n ? n.sheets.filter(c => c && c.kind === 'PJ') : []; }
function bag() {
  const n = nb(); if (!n) return null;
  const b = n.bag && typeof n.bag === 'object' ? n.bag : (n.bag = {});
  if (!Array.isArray(b.items)) b.items = [];
  if (b.cap == null) b.cap = 20;
  if (!b.cap20) { if (!(+b.cap > 0)) b.cap = 20; b.cap20 = 1; } // anciennes parties : le sac sans fond passe à 20 emplacements
  if (!b.access) b.access = 'holder'; // holder : seule la porteuse ; all : tout le groupe
  if (b.holder == null || !pjs().some(c => c.id === b.holder)) {
    const pk = NB() && NB().pjKey;
    const d = pjs().find(c => pk && pk(c) === 'delia') || pjs().find(c => c.role === 'financier');
    b.holder = d ? d.id : '';
  }
  return b;
}
const holder = () => { const b = bag(); return b && pjs().find(c => c.id === b.holder) || null; };
/* Robe à poche secrète : une 4e poche (champ « pockets » de l'objet, ou effet « Poche secrète »). */
function extraPockets(c) {
  const it = EQ() && c.outfit ? EQ().get(c.outfit) : null;
  if (!it) return 0;
  if (it.pockets != null) return Math.max(0, Math.min(3, +it.pockets || 0));
  return /poche secr[eè]te/i.test(it.fx || '') ? 1 : 0;
}
function pockets(c) {
  if (!Array.isArray(c.pockets)) c.pockets = [];
  const n = POCKETS + extraPockets(c);
  while (c.pockets.length < n) c.pockets.push(null);
  // Plus de poche secrète (robe changée) : ce qui y était tombe dans le sac, s'il y a de la place, sinon reste.
  while (c.pockets.length > n) { const x = c.pockets[c.pockets.length - 1]; if (x && !toBag(x)) break; c.pockets.pop(); }
  return c.pockets;
}
const secretIdx = c => (extraPockets(c) ? POCKETS : -1);

/* Nom d'une image de la bibliothèque (pour un objet glissé ou ramassé). */
let names = null;
function spriteName(ref) {
  if (!names) { names = new Map(); for (const g of (window.HSM_ASSETS && window.HSM_ASSETS.sprites) || []) for (const it of g.items || []) names.set(it.id, it.name); }
  const cu = (H.state.custom || []).find(c => c.id === ref);
  return (cu && cu.name) || names.get(ref) || 'Objet';
}
function guessKind(name, ref) {
  if (EQ() && EQ().get(ref)) return EQ().get(ref).slot === 'watch' ? 'watch' : 'equip';
  const s = (name || '').toLowerCase();
  if (/potion|fiole|élixir|elixir|rivellum|antidote/.test(s)) return 'potion';
  if (/choc|ricol|bonbon|tupper|fondue|raclette|rösti|soupe|tarte|cordon|currywurst|papet|carbo|arrab|pain|fromage/.test(s)) return 'food';
  if (/swotch|montre/.test(s)) return 'watch';
  if (/carte|lettre|parchemin|livre|document|plan/.test(s)) return 'doc';
  if (/clé|cle |clef/.test(s)) return 'key';
  if (/pièce|piece|franc|batzen|or$/.test(s)) return 'money';
  if (/tr[ée]sor|relique|calice|joyau|gemme|bijou|lingot|vieille pi[èe]ce|pi[èe]ce ancienne/.test(s)) return 'tresor';
  if (/bague|collier|broche|pendentif|bracelet|sticker|pierre/.test(s)) return 'acc';
  return 'obj';
}
function fromSprite(ref, name) {
  const it = EQ() && EQ().get(ref);
  const nm = (it && it.name) || String(name || '').trim() || spriteName(ref).replace(/\s+\d+$/, '');
  return { id: uid(), name: nm, img: ref, kind: guessKind(nm, ref), qty: 1, desc: it ? EQ().describe(it) : '' };
}
const same = (a, b) => a && b && a.name === b.name && (a.img || '') === (b.img || '') && a.kind === b.kind && (a.desc || '') === (b.desc || '');

/* Range un objet dans le sac (fusionne avec une pile identique). false si le sac est plein. */
function toBag(item) {
  const b = bag(); if (!b) return false;
  const m = b.items.find(x => same(x, item));
  if (m) { m.qty = (+m.qty || 1) + (+item.qty || 1); return true; }
  if (b.cap > 0 && b.items.length >= b.cap) return false;
  b.items.push(item); return true;
}

/* ---------- Emplacements : « bag » ou « p:idFiche:numéro » ---------- */
function locate(loc) {
  if (loc === 'bag') return { kind: 'bag' };
  const m = /^p:([^:]+):(\d+)$/.exec(loc || ''); if (!m) return null;
  const c = pjs().find(x => x.id === m[1]); if (!c) return null;
  const i = +m[2]; if (i < 0 || i >= pockets(c).length) return null;
  return { kind: 'pocket', c, i };
}
function itemAt(loc, id) {
  const L = locate(loc); if (!L) return null;
  if (L.kind === 'bag') return bag().items.find(x => x.id === id) || null;
  const x = L.c.pockets[L.i]; return x && (!id || x.id === id) ? x : null;
}
function take(loc, id, n) { // retire n exemplaires (tout si n absent) et les rend comme nouvel objet
  const L = locate(loc), x = itemAt(loc, id); if (!L || !x) return null;
  const q = +x.qty || 1, k = n == null ? q : Math.min(q, n);
  if (k < q) { x.qty = q - k; return Object.assign({}, x, { id: uid(), qty: k }); }
  if (L.kind === 'bag') bag().items = bag().items.filter(y => y !== x); else L.c.pockets[L.i] = null;
  return x;
}
function put(loc, x) { // remet un objet là d'où il vient (annulation d'un déplacement)
  const L = locate(loc); if (!L) return toBag(x);
  if (L.kind === 'bag') return toBag(x);
  const cur = L.c.pockets[L.i];
  if (!cur) { L.c.pockets[L.i] = x; return true; }
  if (same(cur, x)) { cur.qty = (+cur.qty || 1) + (+x.qty || 1); return true; }
  return toBag(x);
}
let flash = '';
function say(m) { flash = m; }
const pjName = c => (c && String(c.name || '').trim()) || 'ce PJ';

/* Déplace l'objet id de « from » vers « to ». Vers une poche occupée par autre chose : échange. */
function move(from, id, to) {
  if (from === to) return false;
  const src = itemAt(from, id); if (!src) return false;
  const T = locate(to); if (!T) return false;
  if (T.kind === 'bag') {
    const x = take(from, id);
    if (!toBag(x)) { put(from, x); say('Le sac est plein.'); return false; }
    return true;
  }
  const cur = T.c.pockets[T.i];
  if (cur && same(cur, src)) { // même objet : compléter la pile
    const room = POCKET_STACK - (+cur.qty || 1); if (room <= 0) { say('Cette poche est pleine (' + POCKET_STACK + ' au plus).'); return false; }
    const x = take(from, id, room); cur.qty = (+cur.qty || 1) + (+x.qty || 1); return true;
  }
  const x = take(from, id, POCKET_STACK);
  if (cur) { // échange : l'ancien contenu va là d'où vient l'objet
    T.c.pockets[T.i] = null;
    if (!put(from, cur)) { T.c.pockets[T.i] = cur; put(from, x); say('Pas de place pour échanger.'); return false; }
  }
  T.c.pockets[T.i] = x;
  if ((+src.qty || 1) > POCKET_STACK && itemAt(from, id)) say(`Une poche tient ${POCKET_STACK} objets identiques : le reste est resté en place.`);
  return true;
}
/* Vers les poches d'un PJ : la première poche libre (ou la pile identique). */
function toPockets(from, id, c) {
  const P = pockets(c), src = itemAt(from, id); if (!src) return false;
  let i = P.findIndex(x => x && same(x, src) && (+x.qty || 1) < POCKET_STACK);
  if (i < 0) i = P.findIndex((x, k) => !x && k !== secretIdx(c));
  if (i < 0) i = P.findIndex(x => !x);
  if (i < 0) { say(`Les poches de ${pjName(c)} sont pleines.`); return false; }
  return move(from, id, `p:${c.id}:${i}`);
}
/* Équiper un objet du catalogue rangé : l'ancien équipement prend sa place. */
function equip(from, id, c) {
  const src = itemAt(from, id), it = src && EQ() && EQ().get(src.img); if (!it || !c) return false;
  const x = take(from, id, 1), old = c[it.slot];
  c[it.slot] = x.img; c[it.slot + 'Name'] = '';
  if (old) put(from, fromSprite(old, c[it.slot + 'Name']));
  say(`${x.name} équipé·e par ${pjName(c)}.`);
  afterEquip(); return true;
}
function unequip(c, slot) {
  if (!c[slot]) return false;
  const x = fromSprite(c[slot], c[slot + 'Name']);
  if (!toBag(x)) { say('Le sac est plein.'); return false; }
  c[slot] = ''; c[slot + 'Name'] = '';
  afterEquip(); return true;
}
function afterEquip() { if (H.refreshWardrobe) H.refreshWardrobe(); if (window.HSM_clock) window.HSM_clock.render(); }

/* Ramasser un jeton de la scène : il part dans le sac (clic droit sur le jeton). */
function pickup(t) {
  if (!t || !nb()) return false;
  const x = fromSprite(t.ref, t.name && t.name !== 'Élément' ? t.name : ''); // le nom affiché sur la scène, sinon celui de l'image
  if (!toBag(x)) { say('Le sac est plein.'); return false; }
  say(`${x.name} rangé·e dans le sac.`);
  return true;
}

/* Une trouvaille (balise objet de l'onglet Séance) : dans les poches d'un PJ, ou dans le sac si elles sont pleines. */
function pickupTo(t, c) {
  if (!c) return pickup(t);
  const x = fromSprite(t.ref, t.name);
  if (!toBag(x)) { say('Le sac est plein.'); return false; }
  const m = bag().items.find(y => same(y, x));
  if (m && toPockets('bag', m.id, c)) { say(`${x.name} dans les poches de ${pjName(c)}.`); return 'poches'; }
  say(`Les poches de ${pjName(c)} sont pleines : ${x.name} est dans le sac.`); return 'sac';
}

/* ---------- Rendu (onglet « Inventaire » du Carnet) ---------- */
let editId = null, addOpen = false, addImg = '', pickQ = '';
const kindOf = x => KINDS[x.kind] || KINDS.obj;
function imgHtml(x) {
  return x.img && H.hasSprite(x.img) ? `<img src="${esc(H.spriteSrc(x.img))}" alt="" loading="lazy">` : `<span>${kindOf(x).ic}</span>`;
}
function rarCol(x) { const it = EQ() && x.img ? EQ().get(x.img) : null; return it ? (EQ().RARITY[it.r] || EQ().RARITY.commun).c : ''; }
function moveOptions(loc, x) {
  const o = ['<option value="">Déplacer…</option>'];
  if (loc !== 'bag') o.push(`<option value="bag">🎒 Dans le sac</option>`);
  for (const c of pjs()) {
    const P = pockets(c), free = P.filter(y => !y).length;
    o.push(`<option value="pk:${esc(c.id)}">👝 Poches de ${esc(pjName(c))} (${P.length - free}/${P.length})</option>`);
  }
  if (EQ() && x.img && EQ().get(x.img)) for (const c of pjs()) o.push(`<option value="eq:${esc(c.id)}">🎽 Équiper sur ${esc(pjName(c))}</option>`);
  if (x.img && H.hasSprite(x.img)) o.push('<option value="scene">📍 Poser sur la scène</option>');
  if (window.HSM_eco) o.push(`<option value="eco">🏦 Envoyer à l'expertise gobeline</option>`);
  o.push('<option value="drop">🗑 Jeter / donner</option>');
  return o.join('');
}
function card(loc, x) {
  const col = rarCol(x), open = editId === x.id;
  return `<div class="iv-item${open ? ' open' : ''}" draggable="true" data-iv-loc="${esc(loc)}" data-iv-id="${esc(x.id)}"${col ? ` style="border-left-color:${col}"` : ''} title="${esc((x.desc || '') + '\nGlisse-moi vers une poche ou le sac')}">
    <div class="iv-row"><div class="iv-img">${imgHtml(x)}${(+x.qty || 1) > 1 ? `<i class="iv-qty">×${+x.qty}</i>` : ''}</div>
      <div class="iv-txt"><b>${esc(x.name || 'Objet')}</b><small>${kindOf(x).ic} ${kindOf(x).n}${x.desc ? ' · ' + esc(x.desc) : ''}</small></div></div>
    <div class="iv-acts"><button data-iv-a="use" title="Utiliser (retire 1)">Utiliser</button><button data-iv-a="q-" title="−1">−</button><button data-iv-a="q+" title="+1">+</button>
      ${window.HSM_eco && window.HSM_eco.healOf(x) ? `<select data-iv-heal title="Soigner un PJ (efficacité réduite si les soins s'enchaînent dans l'heure)"><option value="">💊 Soigner…</option>${pjs().map(c => `<option value="${esc(c.id)}">${esc(pjName(c))} ${+c.hp || 0}/${+c.hpMax || 0}</option>`).join('')}</select>` : ''}
      <select data-iv-move>${moveOptions(loc, x)}</select><button data-iv-a="edit" title="Modifier">${open ? 'OK' : '✎'}</button></div>
    ${open ? `<div class="iv-form"><input data-iv-f="name" value="${esc(x.name)}" placeholder="Nom">
      <select data-iv-f="kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}"${x.kind === k ? ' selected' : ''}>${v.ic} ${v.n}</option>`).join('')}</select>
      <textarea data-iv-f="desc" rows="2" placeholder="Effet, d'où il vient… (vu par les joueurs)">${esc(x.desc)}</textarea>
      <label class="nb-help">Valeur de base pour l'expertise <input data-iv-f="val" type="number" min="0" max="9999" value="${+x.val || ''}" placeholder="—" style="width:64px"> Batzen</label>
      <small class="nb-help">Glisse une image de la bibliothèque sur l'objet pour changer son image.</small></div>` : ''}
  </div>`;
}
function pocketHtml(c, i) {
  const x = c.pockets[i], loc = `p:${c.id}:${i}`, sec = i === secretIdx(c);
  return `<div class="iv-pocket${sec ? ' secret' : ''}" data-iv-drop="${esc(loc)}" title="${sec ? 'Poche secrète (doublure de la robe) : échappe à toute fouille' : 'Poche ' + (i + 1)}">
    ${x ? card(loc, x) : `<span class="iv-empty">${sec ? '🤫 Poche secrète' : '👝 Poche ' + (i + 1)}</span>`}</div>`;
}
function libraryImages() {
  const out = [];
  for (const g of (window.HSM_ASSETS && window.HSM_ASSETS.sprites) || []) if (!g.hidden) for (const it of g.items || []) out.push({ id: it.id, name: it.name, group: g.group || g.name });
  for (const c of H.state.custom || []) out.push({ id: c.id, name: c.name || 'Image ajoutée', group: 'Mes images' });
  return out;
}
function render() {
  const b = bag(); if (!b) return '';
  const P = pjs(), hd = holder();
  const msg = flash; flash = '';
  const imgs = addOpen ? libraryImages().filter(x => /objet|tupper|sticker|équipement|tenue/i.test(x.group) || (pickQ && 1))
    .filter(x => !pickQ || (x.name + ' ' + x.group).toLowerCase().includes(pickQ.toLowerCase())).slice(0, 120) : [];
  return `<p class="nb-help iv-rule">${RULE}</p>
    ${msg ? `<p class="iv-flash">${esc(msg)}</p>` : ''}
    <div class="nb-card iv-bag" data-iv-drop="bag">
      <div class="iv-head"><strong>🎒 Sac magique${hd ? ' de ' + esc(pjName(hd)) : ''}</strong><span class="iv-count">${b.items.length}${b.cap > 0 ? '/' + b.cap : ''} objet${b.items.length > 1 ? 's' : ''}</span></div>
      <div class="iv-set">
        <label>Porté par <select data-iv-bag="holder"><option value="">personne</option>${P.map(c => `<option value="${esc(c.id)}"${b.holder === c.id ? ' selected' : ''}>${esc(pjName(c))}</option>`).join('')}</select></label>
        <label>Accès <select data-iv-bag="access"><option value="holder"${b.access === 'holder' ? ' selected' : ''}>le porteur seul</option><option value="all"${b.access === 'all' ? ' selected' : ''}>tout le groupe</option></select></label>
        <label title="Nombre d'emplacements (une pile d'objets identiques = 1). 0 = sans fond">Capacité <input type="number" min="0" max="99" data-iv-bag="cap" value="${+b.cap || 0}" style="width:52px"></label>
      </div>
      <div class="iv-list">${b.items.map(x => card('bag', x)).join('') || '<p class="nb-empty">Le sac est vide. Glisse ici un objet de la bibliothèque, ou ramasse un objet sur la scène (clic droit → 🎒).</p>'}</div>
    </div>
    ${window.HSM_eco ? window.HSM_eco.render() : ''}
    <div class="nb-card iv-add">
      <button data-iv-a="add-toggle" class="${addOpen ? '' : 'primary'}">${addOpen ? 'Fermer' : '✚ Ajouter un objet'}</button>
      ${addOpen ? `<div class="iv-presets">${PRESETS.map((p, i) => `<button data-iv-a="preset" data-i="${i}" title="${esc(p.desc)}">${KINDS[p.kind].ic} ${esc(p.name)}</button>`).join('')}</div>
      <div class="iv-newrow"><div class="iv-img iv-newimg" data-iv-drop="new" title="Glisse une image ici, ou choisis-en une plus bas">${addImg && H.hasSprite(addImg) ? `<img src="${esc(H.spriteSrc(addImg))}" alt="">` : '<span>image ?</span>'}</div>
        <div class="iv-newf"><input id="iv-new-name" placeholder="Nom (ex. : Montre à gousset du concierge)">
          <div class="iv-set"><select id="iv-new-kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}">${v.ic} ${v.n}</option>`).join('')}</select>
          <label>Qté <input id="iv-new-qty" type="number" min="1" max="999" value="1" style="width:52px"></label>
          <select id="iv-new-to"><option value="bag">→ 🎒 sac</option>${P.map(c => `<option value="pk:${esc(c.id)}">→ 👝 ${esc(pjName(c))}</option>`).join('')}</select></div>
          <textarea id="iv-new-desc" rows="2" placeholder="Effet (vu par les joueurs)"></textarea>
          <button class="primary" data-iv-a="create">Ajouter</button></div></div>
      <input data-iv-q placeholder="Chercher une image (Rivellum, chocolat, Swotch, carte…)" value="${esc(pickQ)}">
      <div class="eq-pick iv-pick">${imgs.map(x => `<button data-iv-img="${esc(x.id)}" class="${x.id === addImg ? 'on' : ''}" title="${esc(x.group + ' · ' + x.name)}"><img src="${esc(H.spriteSrc(x.id))}" alt="" loading="lazy"></button>`).join('') || '<em>Aucune image</em>'}</div>` : ''}
    </div>
    ${P.map(c => { const PK = pockets(c); return `<div class="nb-card iv-pj" data-iv-pj="${esc(c.id)}">
      <div class="iv-head"><strong>${esc(pjName(c))}</strong><span class="iv-count">${PK.filter(Boolean).length}/${PK.length} poches${b.holder === c.id ? ' · porte le sac 🎒' : ''}</span></div>
      <div class="iv-purse" title="Bourse : Batzen de ${esc(pjName(c))}">🪙 <button data-iv-a="g-" data-n="10">−10</button><button data-iv-a="g-" data-n="1">−1</button>
        <input type="number" min="0" max="99999" data-iv-gold value="${purse(c)}"> Batzen<button data-iv-a="g+" data-n="1">+1</button><button data-iv-a="g+" data-n="10">+10</button>${window.HSM_coins ? window.HSM_coins.stack(purse(c)) : ''}</div>
      <div class="iv-pockets">${PK.map((_, i) => pocketHtml(c, i)).join('')}</div>
      <div class="iv-eq">${EQ_SLOTS.map(([k, ic, n]) => { const it = c[k] && EQ() ? EQ().get(c[k]) : null; return c[k] ? `<span class="iv-eqs" title="${esc(n + ' : ' + ((it && it.name) || c[k + 'Name'] || ''))}">${H.hasSprite(c[k]) ? `<img src="${esc(H.spriteSrc(c[k]))}" alt="">` : ic}<button data-iv-a="unequip" data-k="${k}" title="Retirer et ranger dans le sac">→🎒</button></span>` : ''; }).join('')}
        <small class="nb-help">Équipé (→🎒 le range dans le sac)</small></div>
    </div>`; }).join('') || '<p class="nb-empty">Aucune fiche PJ.</p>'}`;
}

/* ---------- Événements (dans le corps du Carnet) ---------- */
const body = document.getElementById('nb-body');
const rerender = () => { H.save(); if (NB()) NB().render(); };
const cardEl = el => el.closest('[data-iv-id]');
function newFromForm() {
  const v = id => document.getElementById(id);
  const name = v('iv-new-name').value.trim() || (addImg ? spriteName(addImg).replace(/\s+\d+$/, '') : '');
  if (!name) { say('Donne un nom à l\'objet.'); return; }
  const it = addImg && EQ() ? EQ().get(addImg) : null; // objet du catalogue d'équipement : son nom et son effet par défaut
  const typed = v('iv-new-name').value.trim(), dflt = addImg ? spriteName(addImg).replace(/\s+\d+$/, '') : '';
  const x = { id: uid(), name: it && (!typed || typed === dflt) ? it.name : name, img: addImg || '', kind: it ? (it.slot === 'watch' ? 'watch' : 'equip') : v('iv-new-kind').value,
    qty: Math.max(1, parseInt(v('iv-new-qty').value, 10) || 1), desc: v('iv-new-desc').value.trim() || (it ? EQ().describe(it) : '') };
  addTo(x, v('iv-new-to').value);
}
function addTo(x, to) {
  if (!toBag(x)) { say('Le sac est plein.'); return false; }
  if (to && to.startsWith('pk:')) { const c = pjs().find(y => y.id === to.slice(3)); const m = bag().items.find(y => same(y, x)); if (c && m) toPockets('bag', m.id, c); }
  say(`${x.name} ajouté·e.`);
  return true;
}
if (body) {
  body.addEventListener('click', e => {
    const ib = e.target.closest('[data-iv-img]');
    if (ib) { addImg = addImg === ib.dataset.ivImg ? '' : ib.dataset.ivImg; const nm = document.getElementById('iv-new-name'); const keep = nm && nm.value; NB().render(); const nm2 = document.getElementById('iv-new-name'); if (nm2) { nm2.value = keep || (addImg ? spriteName(addImg).replace(/\s+\d+$/, '') : ''); const k = document.getElementById('iv-new-kind'); if (k && addImg) k.value = guessKind(nm2.value, addImg); } return; }
    const b = e.target.closest('button[data-iv-a]'); if (!b) return;
    const a = b.dataset.ivA, ce = cardEl(b);
    const loc = ce && ce.dataset.ivLoc, id = ce && ce.dataset.ivId, x = ce && itemAt(loc, id);
    switch (a) {
      case 'use': if (x) { const n = take(loc, id, 1); say(`${pjName(locate(loc).c || holder())} utilise ${n.name}.`); } break;
      case 'q-': if (x) take(loc, id, 1); break;
      case 'q+': if (x) { if (loc !== 'bag' && (+x.qty || 1) >= POCKET_STACK) { say(`Une poche tient ${POCKET_STACK} objets identiques au plus.`); break; } x.qty = (+x.qty || 1) + 1; } break;
      case 'edit': editId = editId === id ? null : id; NB().render(); return;
      case 'add-toggle': addOpen = !addOpen; NB().render(); return;
      case 'preset': { const p = PRESETS[+b.dataset.i]; if (p) addTo({ id: uid(), name: p.name, img: '', kind: p.kind, qty: p.qty || 1, desc: p.desc, ...(p.val ? { val: p.val } : {}) }, 'bag'); break; }
      case 'create': newFromForm(); addImg = ''; break;
      case 'g-': case 'g+': { const c = pjs().find(y => y.id === b.closest('[data-iv-pj]').dataset.ivPj); if (c) purse(c, purse(c) + (a === 'g+' ? 1 : -1) * (+b.dataset.n || 1)); break; }
      case 'unequip': { const c = pjs().find(y => y.id === b.closest('[data-iv-pj]').dataset.ivPj); if (c) unequip(c, b.dataset.k); break; }
      default: return;
    }
    rerender();
  });
  body.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-iv-move]')) {
      const ce = cardEl(t), v = t.value; if (!ce || !v) return;
      const loc = ce.dataset.ivLoc, id = ce.dataset.ivId, x = itemAt(loc, id); if (!x) return;
      if (v === 'bag') move(loc, id, 'bag');
      else if (v.startsWith('pk:')) { const c = pjs().find(y => y.id === v.slice(3)); if (c) toPockets(loc, id, c); }
      else if (v.startsWith('eq:')) equip(loc, id, pjs().find(y => y.id === v.slice(3)));
      else if (v === 'scene') { const n = take(loc, id, 1); const tk = H.addToken(n.img, 50, 85); if (tk) { tk.name = n.name; tk.showLabel = true; H.renderTokens(); } }
      else if (v === 'eco' && window.HSM_eco) { const n = take(loc, id, 1); if (n) { window.HSM_eco.send(n); say(`${n.name} part au bureau d'évaluation : choisis sa valeur et lance l'expertise.`); } }
      else if (v === 'drop') { if (!confirm(`Retirer ${x.name}${(+x.qty || 1) > 1 ? ' (×' + x.qty + ')' : ''} de l'inventaire ?`)) { t.value = ''; return; } take(loc, id); }
      rerender(); return;
    }
    if (t.matches('[data-iv-heal]')) {
      const ce = cardEl(t), c = pjs().find(y => y.id === t.value); if (!ce || !c || !window.HSM_eco) return;
      const loc = ce.dataset.ivLoc, id = ce.dataset.ivId, x = itemAt(loc, id); if (!x) return;
      const msg = window.HSM_eco.heal(c, x); take(loc, id, 1); say(msg); rerender(); H.renderTokens(); return;
    }
    if (t.matches('[data-iv-gold]')) { const c = pjs().find(y => y.id === t.closest('[data-iv-pj]').dataset.ivPj); if (c) purse(c, t.value); rerender(); return; }
    if (t.dataset.ivBag) {
      const b = bag(), k = t.dataset.ivBag;
      b[k] = k === 'cap' ? Math.max(0, Math.min(99, parseInt(t.value, 10) || 0)) : t.value;
      rerender(); return;
    }
  });
  body.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('[data-iv-q]')) { pickQ = t.value; const pos = t.selectionStart; NB().render(); const q = body.querySelector('[data-iv-q]'); if (q) { q.focus(); q.setSelectionRange(pos, pos); } return; }
    if (!t.dataset.ivF || t.dataset.ivF === 'kind') return;
    const ce = cardEl(t), x = ce && itemAt(ce.dataset.ivLoc, ce.dataset.ivId); if (!x) return;
    x[t.dataset.ivF] = t.value; H.save();
  });
  body.addEventListener('change', e => { const t = e.target; if (t.dataset.ivF === 'kind') { const ce = cardEl(t), x = ce && itemAt(ce.dataset.ivLoc, ce.dataset.ivId); if (x) { x.kind = t.value; rerender(); } } });

  /* Glisser-déposer : entre poches et sac, ou depuis la bibliothèque. */
  let dragging = null;
  body.addEventListener('dragstart', e => {
    const ce = e.target.closest && e.target.closest('[data-iv-id]'); if (!ce) return;
    if (e.target.closest('input, textarea, select')) { e.preventDefault(); return; }
    dragging = { loc: ce.dataset.ivLoc, id: ce.dataset.ivId };
    e.dataTransfer.setData('text/hsm-inv', JSON.stringify(dragging)); e.dataTransfer.effectAllowed = 'move';
  });
  body.addEventListener('dragend', () => { dragging = null; body.querySelectorAll('.iv-over').forEach(el => el.classList.remove('iv-over')); });
  const okType = e => { const ty = [...e.dataTransfer.types]; return ty.includes('text/hsm-inv') || ty.includes('text/hsm-sprite'); };
  body.addEventListener('dragover', e => {
    const z = e.target.closest('[data-iv-drop], [data-iv-id]'); if (!z || !okType(e)) return;
    e.preventDefault(); const d = e.target.closest('[data-iv-drop]'); if (d) d.classList.add('iv-over');
  });
  body.addEventListener('dragleave', e => { const d = e.target.closest('[data-iv-drop]'); if (d) d.classList.remove('iv-over'); });
  body.addEventListener('drop', e => {
    const d = e.target.closest('[data-iv-drop]'), onItem = e.target.closest('[data-iv-id]');
    if (!d && !onItem) return;
    e.preventDefault(); e.stopPropagation();
    body.querySelectorAll('.iv-over').forEach(el => el.classList.remove('iv-over'));
    const ref = e.dataTransfer.getData('text/hsm-sprite'), inv = e.dataTransfer.getData('text/hsm-inv');
    if (ref) {
      if (d && d.dataset.ivDrop === 'new') { addImg = ref; addOpen = true; NB().render(); const nm = document.getElementById('iv-new-name'); if (nm) { nm.value = spriteName(ref).replace(/\s+\d+$/, ''); const k = document.getElementById('iv-new-kind'); if (k) k.value = guessKind(nm.value, ref); } return; }
      // Image glissée sur un objet existant (formulaire ouvert) : change son image.
      if (onItem && onItem.classList.contains('open')) { const x = itemAt(onItem.dataset.ivLoc, onItem.dataset.ivId); if (x) { x.img = ref; rerender(); } return; }
      const x = fromSprite(ref);
      if (!toBag(x)) { say('Le sac est plein.'); rerender(); return; }
      const dst = d ? d.dataset.ivDrop : 'bag';
      if (dst !== 'bag') { const m = bag().items.find(y => same(y, x)); if (m) move('bag', m.id, dst); }
      say(`${x.name} ajouté·e.`); rerender(); return;
    }
    if (inv) {
      let s = null; try { s = JSON.parse(inv); } catch (x) {}
      if (!s) return;
      const dst = d ? d.dataset.ivDrop : onItem.dataset.ivLoc;
      if (dst && dst !== 'new') move(s.loc, s.id, dst);
      rerender();
    }
  });
}

/* ---------- Pour les téléphones ---------- */
function pub(x) {
  const it = EQ() && x.img ? EQ().get(x.img) : null;
  return { name: x.name || 'Objet', ic: kindOf(x).ic, kind: kindOf(x).n, qty: +x.qty || 1, desc: x.desc || '',
    src: x.img && H.hasSprite(x.img) ? H.publicSrc(x.img) : '', col: it ? (EQ().RARITY[it.r] || EQ().RARITY.commun).c : '' };
}
function publicPockets(c) { return pockets(c).map((x, i) => ({ secret: i === secretIdx(c), item: x ? pub(x) : null })); }
function publicBag() {
  const b = bag(); if (!b) return null;
  const hd = holder();
  return { holder: hd ? hd.id : '', holderName: hd ? pjName(hd) : '', access: b.access, cap: +b.cap || 0, items: b.items.map(pub),
    pending: window.HSM_eco ? window.HSM_eco.publicPending() : [] };
}

window.HSM_inv = { render, pickup, pickupTo, purse, publicPockets, publicBag, flash: () => flash };
})();
