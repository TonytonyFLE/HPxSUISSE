/* Carnet du MJ : notes, histoire, événements, fiches personnages.
   Tout est rangé dans state.notebook : sauvegardé avec la partie, annulable (⌘Z),
   jamais envoyé aux téléphones. */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const STATS = [['int', 'INT'], ['cha', 'CHA'], ['agi', 'AGI'], ['vol', 'VOL']];
/* Médailles du financier (Delia) : très rares (un exploit, un boss), ou achetées au Bureau d'évaluation (app/economy.js), 3 au plus. Après un jet raté, elle en dépense une
   et lance la pièce : pile = elle relance. Le résultat s'affiche en grand sur la scène et sur les téléphones.
   Secret du MJ : c'est une bénédiction gobeline (Banque Cantonale Gobeline), qu'elle ignore au début. */
const MEDAL_MAX = 3;
const MEDAL_RULE = 'Médailles (3 max) : très rares, gagnées sur un exploit ou achetées au Bureau d\'évaluation (15 Batzen, puis ~20 % de plus à chaque achat). Après un jet raté, dépense une médaille et lance la pièce : pile = tu relances.';
const OLD_FIN = { skills: 'Audit Magique (INT+CHA) : identifier la valeur ou le risque.\nNégociation Helvétique (CHA) : réduire un prix, influencer un PNJ.\nOptimisation Fiscale (INT) : détourner ou économiser une ressource.',
  itemDesc: 'Récupéré au coffre UMS. Starter : Livre de comptes magiques.' };
const OLD_MEDAL_RULE = 'Médailles (3 max) : 1 gagnée par affrontement. Après un jet raté, dépense une médaille et lance la pièce : pile = tu relances.';
const hasMedals = c => c && c.kind === 'PJ' && c.role === 'financier';
/* Spécialités (document « Projet Dnd ») */
const ROLES = {
  financier: { label: 'Financier 💰', skills: 'Audit Magique (INT+CHA) : identifier la valeur ou le risque.\nNégociation Helvétique (CHA) : réduire un prix, influencer un PNJ.\nOptimisation Fiscale (INT) : détourner ou économiser une ressource.\n' + MEDAL_RULE,
    item: 'Sac magique', itemDesc: 'Récupéré au coffre UMS. Starter : Médaillier (son ancien livre de comptes magiques, où elle range ses médailles).' },
  cuisinier: { label: 'Cuisinier magique 🍝', skills: 'Maître Tuppermagie (INT) : conserver un objet ou une potion.\nAlchimie CulinR (INT + d6) : créer une potion ou un plat à effet fun.\nGoût Infini (INT) : identifier ingrédients et potions.',
    item: 'Tuppermagie', itemDesc: 'Peut contenir une ressource ou une potion et la conserver pour toujours. Parfois, le contenu prend un goût de plastique.' },
  stickers: { label: 'Collectionneur de stickers 🃏', skills: 'Application précise (AGI) : coller un effet d\'état sur un ennemi ou un objet.\nŒil du Collectionneur (INT) : repérer les stickers rares.\nCatalogue mental (INT) : connaître les effets déjà vus.',
    item: 'Classeur à stickers', itemDesc: 'Organise et protège les stickers magiques. Un sticker rangé dure 1 tour de plus.' },
};
const COLORS = { bleu: 'Bleu', violet: 'Violet', vert: 'Vert', or: 'Or', rouge: 'Rouge' };
const PJ_DEFAULTS = {
  laura: { role: 'stickers', color: 'bleu' },
  delia: { role: 'financier', color: 'violet' },
  bjorn: { role: 'cuisinier', color: 'vert' },
  'björn': { role: 'cuisinier', color: 'vert' },
};
/* Progression : un demi-niveau par certification (Noël et Examens), du niveau 1 (rentrée de 1re année)
   au niveau 5 (Maturité). Les étoiles (2 à 4 par chapitre) donnent +1 chacune au jet de certification, 3 au plus.
   Emplacements = sorts préparés : 4 jusqu'au niveau 2,5, un 5e à partir du niveau 3. */
const SLOT_LVLS = [1, 1, 1, 1, 3];
const LV_MAX = 5;
const lvTxt = v => String(+v || 0).replace('.', ',');
function fillSheet(c) {
  const d = PJ_DEFAULTS[(c.name || '').trim().toLowerCase()] || {};
  if (c.body == null && c.kind === 'PJ' && WR && WR.pjs[nameKey(c)] && !WR.pjs[nameKey(c)].group) c.body = nameKey(c);
  if (c.level == null) c.level = 1;
  if (c.role == null) c.role = d.role || '';
  if (c.color == null) c.color = d.color || 'or';
  if (!Array.isArray(c.slots)) c.slots = [];
  if (c.slots.length !== SLOT_LVLS.length) { // anciennes fiches (4 emplacements par niveaux entiers) : on garde les sorts, on recale les niveaux
    c.slots = SLOT_LVLS.map((l, i) => { const o = c.slots[i] || {}; return { name: o.name || '', desc: o.desc || '', codex: o.codex || null, lvl: l, open: false }; });
  }
  if (c.kind === 'PJ' && c.stars == null) c.stars = 0;
  const R = ROLES[c.role];
  if (c.skills == null) c.skills = R ? R.skills : '';
  if (c.item == null) c.item = R ? R.item : '';
  if (c.itemDesc == null) c.itemDesc = R ? R.itemDesc : '';
  if (c.inventory == null) c.inventory = 'Baguette de pain';
  if (c.role === 'financier') { // anciennes fiches : le livre de comptes devient le médaillier
    if (c.skills === OLD_FIN.skills) c.skills = ROLES.financier.skills;
    if (c.itemDesc === OLD_FIN.itemDesc) c.itemDesc = ROLES.financier.itemDesc;
    if (typeof c.skills === 'string' && c.skills.includes(OLD_MEDAL_RULE)) c.skills = c.skills.replace(OLD_MEDAL_RULE, MEDAL_RULE);
  }
  if (hasMedals(c) && c.medals == null) c.medals = 0;
  return c;
}
/* Équipement : chaque emplacement prend un objet du catalogue (app/equipment.js) : montre, robe, par-dessus, baguette.
   Le champ texte sert de surnom facultatif ; vide, c'est le nom du catalogue qui s'affiche.
   La montre sert aussi de skin à l'horloge sur le téléphone du joueur (voir clock.js). */
const EQUIP = [
  { k: 'watch', ic: '⌚', n: 'Montre', ph: 'Choisis une montre' },
  { k: 'outfit', ic: '🧥', n: 'Robe', ph: 'Choisis une robe' },
  { k: 'layer', ic: '🧣', n: 'Par-dessus', ph: 'Pull, tablier… (facultatif)' },
  { k: 'wand', ic: '🪄', n: 'Baguette', ph: 'Choisis une baguette' },
];
/* Objets proposés pour un emplacement : ceux du catalogue (app/equipment.js) dont l'image est dans la bibliothèque. */
const EQ = window.HSM_EQUIP;
function equipItems(slot) {
  return EQ ? EQ.list(slot.k).filter(it => it.img && H.hasSprite(it.img)) : [];
}
/* Objet du catalogue équipé dans un emplacement (null pour un objet libre glissé depuis la bibliothèque). */
const eqItem = (c, k) => (EQ && c[k] ? EQ.get(c[k]) : null);
const eqName = (c, k) => String(c[k + 'Name'] || '') || (eqItem(c, k) ? eqItem(c, k).name : '');
/* Garde-robe : la fiche d'un PJ qui a des sprites (Laura, Delia, Björn) choisit la variante de son jeton
   selon le par-dessus équipé, et donne la finition de la robe et l'effet de la baguette. */
const WR = H.wardrobe;
const nameKey = c => String(c.name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
/* Corps du PJ (laura, delia, bjorn) : retenu sur la fiche, pour que le joueur puisse changer de nom. */
const pjKey = c => { if (!WR || !c || c.kind !== 'PJ') return null; if (c.body && WR.pjs[c.body]) return c.body; const n = nameKey(c); return WR.pjs[n] ? n : null; };
const headOf = c => { const k = pjKey(c); return k && c.head && (WR.pjs[k].heads || []).some(h => h.id === c.head) ? c.head : ''; };
function dressOfSheet(c) {
  const lay = EQ && c.layer ? EQ.get(c.layer) : null, out = EQ && c.outfit ? EQ.get(c.outfit) : null, w = EQ && c.wand ? EQ.get(c.wand) : null;
  // Habits civils (début de l'histoire, avant l'achat des robes) : pas de par-dessus ni d'effet de robe.
  if (c.civil) return { layer: 'civil', robe: '', rar: '', wand: w ? w.look || 'blanc' : 'blanc', head: headOf(c), name: String(c.name || '').trim() };
  return { layer: c.layer ? (lay ? EQ.dressOf(lay) : 'socle') : 'socle', robe: out ? out.look || '' : '', rar: out ? out.r : '', wand: w ? w.look || 'blanc' : 'blanc',
    head: headOf(c), name: String(c.name || '').trim() };
}
function dress(pj) {
  const n = H.state.notebook; if (!n) return null;
  const c = n.sheets.find(x => pjKey(x) === pj); return c ? dressOfSheet(c) : null;
}
/* Portrait : pour un PJ qui a des sprites, la pose de face avec son par-dessus ; sinon l'image glissée sur la fiche. */
function portraitOf(c) {
  const k = pjKey(c);
  if (k) {
    const h = headOf(c) ? '-h-' + headOf(c) : '';
    for (const id of [`s-pj-${k}-${dressOfSheet(c).layer}-face${h}`, `s-pj-${k}-socle-face${h}`, `s-pj-${k}-socle-face`]) if (H.hasSprite(id)) return id;
  }
  return c.portrait && H.hasSprite(c.portrait) ? c.portrait : '';
}
let eqOpen = null; // « idFiche:emplacement » dont la liste de choix est ouverte
const slotOpen = (c, sl) => sl.open || (sl.lvl > 0 && c.level >= sl.lvl);
function publicSheets() {
  const n = H.state.notebook; if (!n) return [];
  return n.sheets.filter(c => c.kind === 'PJ').map(c => { fillSheet(c); return {
    id: c.id, name: c.name, house: c.house, level: c.level, stars: +c.stars || 0, color: c.color, hp: c.hp, hpMax: c.hpMax,
    role: ROLES[c.role] ? ROLES[c.role].label : '', skills: c.skills, item: c.item, itemDesc: c.itemDesc, inventory: c.inventory, gold: Math.max(0, +c.gold || 0),
    int: c.int, cha: c.cha, agi: c.agi, vol: c.vol, fetish: c.fetish,
    medals: hasMedals(c) ? Math.max(0, Math.min(MEDAL_MAX, +c.medals || 0)) : null, medalMax: MEDAL_MAX,
    watch: c.watch && H.hasSprite(c.watch) ? H.publicSrc(c.watch) : '',
    equip: EQUIP.map(q => { const it = eqItem(c, q.k); return { k: q.k, ic: q.ic, n: q.n, src: c[q.k] && H.hasSprite(c[q.k]) ? H.publicSrc(c[q.k]) : '', name: eqName(c, q.k),
      rar: it ? (EQ.RARITY[it.r] || EQ.RARITY.commun).n : '', col: it ? (EQ.RARITY[it.r] || EQ.RARITY.commun).c : '', desc: it ? EQ.parts(it) : [] }; }),
    portrait: portraitOf(c) ? H.spriteSrc(portraitOf(c)) : '',
    pockets: window.HSM_inv ? window.HSM_inv.publicPockets(c) : [], bag: window.HSM_inv ? window.HSM_inv.publicBag() : null,
    slots: c.slots.map(sl => slotOpen(c, sl) ? { open: true, name: sl.name || 'Sort', desc: sl.desc } : { open: false, lvl: sl.lvl }),
  }; });
}

/* Secret à révéler plus tard : l'origine des médailles de Delia. Ajouté une fois à l'onglet Histoire des parties existantes. */
const GOBLIN_SECRET = `- SECRET · Les médailles de Delia : sa chance (médaille dépensée, pièce lancée, pile = relance) vient d'une bénédiction gobeline de la Banque Cantonale Gobeline. Delia l'ignore au début et croit à un don ou à de la chance. À révéler plus tard (un gobelin de la banque la reconnaît, une médaille porte un poinçon gobelin…). Pourquoi la banque l'a bénie, et ce qu'elle attend en retour : à décider.`;
const STORY = `LE MONDE
- La magie suisse coule en 7 flux. Helvetia en est la gardienne.
- Le Cor des Alpes sonne depuis le Cervin tous les 777 ans.
- Le Conseil Fédéral Magique compte 7 sièges cantonaux.

L'ÉCOLE : Hörnli School Magical
- Maisons : Schmitelingrrr, Pescolupi, Zurichatt, Barryland.
- Énigme de l'histoire de la magie : Lait → Fromage → Temps → Argent → Vin → Roc → Air.

L'INTRIGUE (ce que les joueurs ignorent)
- …
${GOBLIN_SECRET}

CE QUE LES JOUEURS SAVENT DÉJÀ
- …

FILS EN SUSPENS
- …`;

function nb() {
  const st = H.state;
  if (!st.notebook) st.notebook = { open: false, tab: 'notes', notes: '', story: STORY, events: [], sheets: [
    { id: uid(), name: 'Bjorn', kind: 'PJ', house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' },
    { id: uid(), name: 'Delia', kind: 'PJ', house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' },
    { id: uid(), name: 'Laura', kind: 'PJ', house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' },
  ] };
  st.notebook.sheets.forEach(fillSheet);
  const n = st.notebook;
  if (!n.goblinSecret) { // parties existantes : le secret des médailles rejoint l'intrigue
    n.goblinSecret = true;
    if (!/bénédiction gobeline/i.test(n.story || '')) {
      const head = "L'INTRIGUE (ce que les joueurs ignorent)", i = (n.story || '').indexOf(head);
      n.story = i < 0 ? (n.story ? n.story + '\n\n' : '') + head + '\n' + GOBLIN_SECRET
        : n.story.slice(0, i + head.length) + '\n' + GOBLIN_SECRET + n.story.slice(i + head.length);
    }
  }
  return n;
}

const panel = $('#notebook'), body = $('#nb-body'), btn = $('#btn-notebook');

function render() {
  const n = nb();
  panel.hidden = !n.open;
  btn.classList.toggle('on', n.open);
  document.querySelectorAll('#notebook .nb-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === n.tab));
  const sc = document.activeElement && panel.contains(document.activeElement) ? null : body.scrollTop;
  panel.classList.toggle('ss-wide', n.tab === 'session' && !!(n.session && n.session.wide));
  if (n.tab === 'session') body.innerHTML = window.HSM_session ? window.HSM_session.render() : '';
  else if (n.tab === 'notes') body.innerHTML = `<p class="nb-help">Notes libres de la séance. Tout s'enregistre tout seul.</p>
    <textarea class="nb-big" data-f="notes" placeholder="Ex. : Laura a promis de rendre le livre à la bibliothécaire…">${esc(n.notes)}</textarea>`;
  else if (n.tab === 'story') body.innerHTML = `<p class="nb-help">Histoire, secrets et intrigue. Visible par toi seul.</p>
    <textarea class="nb-big" data-f="story">${esc(n.story)}</textarea>`;
  else if (n.tab === 'events') body.innerHTML = renderEvents(n);
  else if (n.tab === 'items') body.innerHTML = EQ ? EQ.renderEditor() : '';
  else if (n.tab === 'inv') body.innerHTML = window.HSM_inv ? window.HSM_inv.render() : '';
  else body.innerHTML = renderSheets(n);
  if (sc != null) body.scrollTop = sc;
  if (H.refreshWardrobe) H.refreshWardrobe();
}

function renderEvents(n) {
  const cur = H.state.current;
  const items = n.events.map((e, i) => `<div class="nb-card ev${e.done ? ' done' : ''}" data-ev="${esc(e.id)}">
      <div class="ev-head">
        <input type="checkbox" data-a="ev-done" ${e.done ? 'checked' : ''} title="Fait">
        <input class="ev-title" data-ef="title" value="${esc(e.title)}" placeholder="Titre de l'événement">
        <button data-a="ev-up" title="Monter" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button data-a="ev-del" title="Supprimer">✕</button>
      </div>
      <textarea data-ef="text" rows="2" placeholder="Ce qui se passe, ce que disent les PNJ…">${esc(e.text)}</textarea>
      <div class="ev-foot">${e.scene ? `<button data-a="ev-go" class="ev-scene" title="Afficher cette scène">▶ ${esc(H.sceneLabel(e.scene) || 'Scène')}</button><button data-a="ev-unlink" title="Retirer le lien">✕</button>` :
        `<button data-a="ev-link" ${cur ? '' : 'disabled'}>Lier à la scène affichée</button>`}</div>
    </div>`).join('');
  const done = n.events.filter(e => e.done).length;
  return `<p class="nb-help">Les événements du chapitre, dans l'ordre. Coche-les au fur et à mesure (${done}/${n.events.length}). Un événement lié à une scène l'affiche en un clic.</p>
    ${items || '<p class="nb-empty">Aucun événement pour l\'instant.</p>'}
    <button class="primary nb-add" data-a="ev-add">+ Ajouter un événement</button>`;
}

function renderSheets(n) {
  const cards = n.sheets.map(c => {
    const src = portraitOf(c) ? H.spriteSrc(portraitOf(c)) : '';
    return `<div class="nb-card sheet" data-sh="${esc(c.id)}">
      <div class="sh-top">
        <div class="sh-portrait" title="Glisse ici un personnage depuis la bibliothèque">${src ? `<img src="${esc(src)}" alt="">` : '<span>Glisse un<br>portrait ici</span>'}</div>
        <div class="sh-id">
          <input class="sh-name" data-sf="name" value="${esc(c.name)}" placeholder="Nom">
          <div class="sh-row">
            <select data-sf="kind">${['PJ', 'PNJ', 'Créature'].map(k => `<option${c.kind === k ? ' selected' : ''}>${k}</option>`).join('')}</select>
            <input data-sf="house" value="${esc(c.house)}" placeholder="Maison">
          </div>
          <input data-sf="player" value="${esc(c.player)}" placeholder="${c.kind === 'PJ' ? 'Joué par…' : 'Rôle / lieu'}">
        </div>
      </div>
      <div class="sh-stats">${STATS.map(([k, l]) => `<label>${l}<span class="stepper"><button data-a="st-" data-k="${k}">−</button><b>${c[k] >= 0 ? '+' : ''}${c[k]}</b><button data-a="st+" data-k="${k}">+</button></span><button class="roll" data-a="roll" data-k="${k}" title="Lancer d20 + ${l}">🎲</button></label>`).join('')}
        <label>PV<span class="stepper"><button data-a="hp-">−</button><b>${c.hp}/${c.hpMax}</b><button data-a="hp+">+</button></span><button class="roll" data-a="hpmax" title="PV max +1">max+</button></label>
      </div>
      <div class="sh-roll" hidden></div>
      ${hasMedals(c) ? `<div class="sh-medals" title="Médailles rares (exploit, boss) ou achetées au Bureau d'évaluation (onglet Inventaire), ${MEDAL_MAX} au plus. Après un jet raté : dépense une médaille, pile = relance.">
        <span class="sh-sub">🏅 Médailles</span>
        <span class="md-pips">${window.HSM_coins ? window.HSM_coins.medalStack(c.medals, MEDAL_MAX) : Array.from({ length: MEDAL_MAX }, (_, i) => `<i class="${i < c.medals ? 'on' : ''}">🏅</i>`).join('')}</span>
        <span class="stepper"><button data-a="md-" title="Retirer une médaille">−</button><b>${c.medals}/${MEDAL_MAX}</b><button data-a="md+" title="Exploit : +1 médaille">+</button></span>
        <button class="roll md-coin" data-a="coin" ${c.medals > 0 ? '' : 'disabled'} title="Après un jet raté : dépense une médaille et lance la pièce (vu par les joueurs)">🪙 Lancer la pièce</button>
      </div>` : ''}
      ${c.kind === 'PJ' ? `<div class="sh-row sh-lv">
        <label title="Un demi-niveau par certification (Noël et Examens), du niveau 1 au niveau ${LV_MAX}">Niveau<span class="stepper"><button data-a="lv-">−</button><b>${lvTxt(c.level)}</b><button data-a="lv+">+</button></span></label>
        <select data-sf="role"><option value="">Spécialité…</option>${Object.entries(ROLES).map(([k, r]) => `<option value="${k}"${c.role === k ? ' selected' : ''}>${r.label}</option>`).join('')}</select>
        <select data-sf="color" title="Couleur de la carte">${Object.entries(COLORS).map(([k, l]) => `<option value="${k}"${c.color === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
      </div>
      ${c.kind === 'PJ' ? `<div class="sh-row sh-lv"><label title="Étoiles gagnées en jeu (objectif, quête, belle idée) : +1 chacune au jet de certification, 3 au plus">⭐ Étoiles<span class="stepper"><button data-a="star-">−</button><b>${+c.stars || 0}</b><button data-a="star+">+</button></span></label>
        <input data-sf="certs" value="${esc(c.certs || '')}" placeholder="Certifications obtenues (ex. Sortilèges, Noël 1re)">
      </div>` : ''}
      <div class="sh-slots"><div class="sh-sub">Sorts préparés (4 emplacements, un 5e au niveau 3 ; vide = ???)</div>${c.slots.map((sl, i) => `<div class="slot${slotOpen(c, sl) ? ' open' : ''}" data-slot="${i}">
        <span class="slot-ic">${slotOpen(c, sl) ? '✨' : '🔒'}</span>
        <input data-slf="name" value="${esc(sl.name)}" placeholder="Nom du sort">
        <input data-slf="lvl" type="number" min="0" max="${LV_MAX}" step="0.5" value="${sl.lvl || ''}" placeholder="???" title="Niveau de déblocage (vide = ???)">
        <label title="Débloquer maintenant"><input type="checkbox" data-a="slot-open" ${sl.open ? 'checked' : ''}>ouvert</label>
        <input class="slot-desc" data-slf="desc" value="${esc(sl.desc)}" placeholder="Effet du sort (vu par le joueur une fois débloqué)">
      </div>`).join('')}</div>
      <div class="sh-sub">Objet magique</div>
      <input data-sf="item" value="${esc(c.item)}" placeholder="Objet magique">
      <textarea data-sf="itemDesc" rows="2" placeholder="Ce que fait l'objet">${esc(c.itemDesc)}</textarea>
      <div class="sh-sub">Équipement (visible par le joueur ; la montre affiche l'heure sur son téléphone)</div>
      <div class="sh-equip">${EQUIP.map(q => {
        const cur = c[q.k] && H.hasSprite(c[q.k]) ? H.spriteSrc(c[q.k]) : '';
        const open = eqOpen === c.id + ':' + q.k, it = eqItem(c, q.k), rar = it ? EQ.RARITY[it.r] || EQ.RARITY.commun : null;
        return `<div class="eq-slot${open ? ' open' : ''}" data-eq-k="${q.k}" title="Clique pour choisir, ou glisse un objet de la bibliothèque ici"${rar ? ` style="border-left:4px solid ${rar.c}"` : ''}>
          <button data-eq-open="${q.k}" class="eq-cur">${cur ? `<img src="${esc(cur)}" alt="">` : `<span>${q.ic}</span>`}</button>
          <div class="eq-txt"><b>${q.ic} ${q.n}${rar ? ` · <i style="color:${rar.c}">${rar.n}</i>` : ''}</b><input data-sf="${q.k}Name" value="${esc(c[q.k + 'Name'] || '')}" placeholder="${esc(it ? it.name : q.ph)}">${it ? `<small class="eq-desc">${EQ.parts(it).map(esc).join('<br>')}</small>` : ''}${it && it.resist ? `<button class="roll eq-res" data-a="resist" title="Jet de résistance : d20 + VOL contre ${EQ.resistDC(it)}">🛡 Résister (${esc(it.resist)})</button>` : ''}</div>
        </div>` + (open ? `<div class="eq-pick">${equipItems(q).map(x => `<button data-eq-set="${esc(x.img)}" class="${it && it.key === x.key ? 'on' : ''}" title="${esc(x.name + ' · ' + (EQ.RARITY[x.r] || EQ.RARITY.commun).n + '\n' + EQ.describe(x))}" style="border-color:${(EQ.RARITY[x.r] || EQ.RARITY.commun).c}"><img src="${esc(H.spriteSrc(x.img))}" alt="" loading="lazy"></button>`).join('')}<button data-eq-set="" class="eq-none${c[q.k] ? '' : ' on'}">Aucune</button></div>` : '');
      }).join('')}</div>
      <div class="sh-sub">Compétences de spécialité</div>
      <textarea data-sf="skills" rows="3">${esc(c.skills)}</textarea>
      <div class="sh-sub">Bourse et divers (texte libre, visible par le joueur ; poches et sac : onglet Inventaire)</div>
      <textarea data-sf="inventory" rows="2">${esc(c.inventory)}</textarea>` : `<textarea data-sf="spells" rows="2" placeholder="Sorts, attaques">${esc(c.spells)}</textarea>`}
      <input data-sf="fetish" value="${esc(c.fetish)}" placeholder="Objet fétiche (1 fois par scène)">
      <textarea data-sf="notes" rows="2" placeholder="Notes MJ, secrets (jamais montrés au joueur)">${esc(c.notes)}</textarea>
      <div class="sh-foot"><button data-a="sh-place" ${portraitOf(c) ? '' : 'disabled title="Ajoute d\'abord un portrait"'}>Poser sur la scène</button><button data-a="sh-del" class="danger">Supprimer</button></div>
    </div>`;
  }).join('');
  return `<p class="nb-rule"><b>Règle</b> : d20 + stat. Facile 10 · Moyen 13 · Difficile 16. Stats de +0 à +3. 10 PV, dégâts d4 à d6.</p>
    ${cards || '<p class="nb-empty">Aucune fiche.</p>'}
    <div class="nb-add-row"><button class="primary" data-a="sh-add" data-kind="PJ">+ Fiche PJ</button><button data-a="sh-add" data-kind="PNJ">+ Fiche PNJ</button></div>`;
}

/* Saisie de texte : on met à jour l'état sans tout redessiner. */
body.addEventListener('input', e => {
  const n = nb(), t = e.target;
  if (t.dataset.f) n[t.dataset.f] = t.value;
  else if (t.dataset.ef) { const ev = n.events.find(x => x.id === t.closest('[data-ev]').dataset.ev); if (ev) ev[t.dataset.ef] = t.value; }
  else if (t.dataset.slf) {
    const c = n.sheets.find(x => x.id === t.closest('[data-sh]').dataset.sh); if (!c) return;
    const sl = c.slots[+t.closest('[data-slot]').dataset.slot];
    sl[t.dataset.slf] = t.dataset.slf === 'lvl' ? Math.max(0, Math.round((parseFloat(t.value) || 0) * 2) / 2) : t.value;
  }
  else if (t.dataset.sf) {
    const c = n.sheets.find(x => x.id === t.closest('[data-sh]').dataset.sh); if (!c) return;
    c[t.dataset.sf] = t.value;
    if (t.dataset.sf === 'role') { const R = ROLES[c.role]; if (R) { if (!c.skills || Object.values(ROLES).some(r => r.skills === c.skills)) c.skills = R.skills; if (!c.item || Object.values(ROLES).some(r => r.item === c.item)) { c.item = R.item; c.itemDesc = R.itemDesc; } } H.save(); render(); return; }
    if (t.dataset.sf === 'kind') { fillSheet(c); H.save(); render(); return; }
  } else return;
  H.save();
});
body.addEventListener('change', e => {
  if (e.target.dataset.a === 'slot-open') {
    const c = nb().sheets.find(x => x.id === e.target.closest('[data-sh]').dataset.sh);
    if (c) { c.slots[+e.target.closest('[data-slot]').dataset.slot].open = e.target.checked; H.save(); render(); }
    return;
  }
  if (e.target.dataset.slf === 'lvl') { render(); return; }
  if (e.target.dataset.a !== 'ev-done') return;
  const ev = nb().events.find(x => x.id === e.target.closest('[data-ev]').dataset.ev);
  if (ev) { ev.done = e.target.checked; H.save(); render(); }
});

body.addEventListener('click', e => {
  const eo = e.target.closest('button[data-eq-open]');
  if (eo) { const k = eo.closest('[data-sh]').dataset.sh + ':' + eo.dataset.eqOpen; eqOpen = eqOpen === k ? null : k; render(); return; }
  const es = e.target.closest('button[data-eq-set]');
  if (es && eqOpen) { // équiper un objet ; la montre devient aussi le skin de l'horloge de ce joueur
    const [id, k] = eqOpen.split(':'); const c = nb().sheets.find(x => x.id === id); if (!c) return;
    c[k] = es.dataset.eqSet; c[k + 'Name'] = ''; eqOpen = null; H.save(); render(); if (window.HSM_clock) window.HSM_clock.render(); return;
  }
  const b = e.target.closest('button[data-a]'); if (!b) return;
  const n = nb(), a = b.dataset.a;
  const evEl = b.closest('[data-ev]'), shEl = b.closest('[data-sh]');
  const ev = evEl && n.events.find(x => x.id === evEl.dataset.ev);
  const c = shEl && n.sheets.find(x => x.id === shEl.dataset.sh);
  switch (a) {
    case 'ev-add': n.events.push({ id: uid(), title: '', text: '', done: false, scene: null }); break;
    case 'ev-del': if (!confirm('Supprimer cet événement ?')) return; n.events = n.events.filter(x => x !== ev); break;
    case 'ev-up': { const i = n.events.indexOf(ev); if (i > 0) { n.events.splice(i, 1); n.events.splice(i - 1, 0, ev); } break; }
    case 'ev-link': if (ev && H.state.current) ev.scene = H.state.current; break;
    case 'ev-unlink': if (ev) ev.scene = null; break;
    case 'ev-go': if (ev && ev.scene) { H.setScene(ev.scene); render(); } return;
    case 'sh-add': n.sheets.push(fillSheet({ id: uid(), name: '', kind: b.dataset.kind, house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' })); break;
    case 'sh-del': if (!confirm(`Supprimer la fiche ${c.name || ''} ?`)) return; n.sheets = n.sheets.filter(x => x !== c); break;
    case 'st-': c[b.dataset.k] = Math.max(-1, c[b.dataset.k] - 1); break;
    case 'st+': c[b.dataset.k] = Math.min(5, c[b.dataset.k] + 1); break;
    case 'hp-': c.hp = Math.max(0, c.hp - 1); break;
    case 'hp+': c.hp = Math.min(c.hpMax, c.hp + 1); break;
    case 'hpmax': c.hpMax += 1; break;
    case 'md-': c.medals = Math.max(0, (+c.medals || 0) - 1); break;
    case 'md+': c.medals = Math.min(MEDAL_MAX, (+c.medals || 0) + 1); break;
    case 'coin': { const r = flipCoin(c); if (!r) return; render(); const o2 = body.querySelector(`[data-sh="${c.id}"] .sh-roll`); if (o2) { o2.hidden = false; o2.textContent = r; } return; }
    case 'lv-': c.level = Math.max(1, (+c.level || 1) - 0.5); break;
    case 'lv+': c.level = Math.min(LV_MAX, (+c.level || 1) + 0.5); break;
    case 'star-': c.stars = Math.max(0, (+c.stars || 0) - 1); break;
    case 'star+': c.stars = Math.min(99, (+c.stars || 0) + 1); break;
    case 'roll': {
      const a32 = new Uint32Array(1); crypto.getRandomValues(a32);
      const eqB = EQ ? EQ.statBonus(c, b.dataset.k) : 0; // bonus fixe de l'équipement
      const d = 1 + (a32[0] % 20), mod = c[b.dataset.k] + eqB, tot = d + mod;
      const lvl = d === 20 ? 'réussite critique !' : d === 1 ? 'échec critique…' : tot >= 16 ? 'réussit même le difficile (16)' : tot >= 13 ? 'réussit le moyen (13)' : tot >= 10 ? 'réussit le facile (10)' : 'échoue';
      const w = eqItem(c, 'watch'); // coup spécial de la montre sur un dé haut
      const crit = w && w.crit && d >= w.crit ? ` · ⌚ ${w.fx} : ${w.txt}` : '';
      const out = shEl.querySelector('.sh-roll'); out.hidden = false;
      out.textContent = `${c.name || 'Personnage'} · ${b.dataset.k.toUpperCase()} : d20 = ${d} ${mod >= 0 ? '+' : '−'} ${Math.abs(mod)}${eqB ? ` (dont ${eqB >= 0 ? '+' : '−'}${Math.abs(eqB)} d'équipement)` : ''} = ${tot} → ${lvl}${crit}`;
      return;
    }
    case 'resist': { // jet de résistance de la montre : d20 + VOL (+ bonus d'équipement) contre le seuil de sa rareté
      const w = eqItem(c, 'watch'); if (!w || !w.resist) return;
      const a32 = new Uint32Array(1); crypto.getRandomValues(a32);
      const dc = EQ.resistDC(w), mod = (+c.vol || 0) + EQ.statBonus(c, 'vol'), d = 1 + (a32[0] % 20), tot = d + mod;
      const ok = d === 20 || (d !== 1 && tot >= dc);
      const out = shEl.querySelector('.sh-roll'); out.hidden = false;
      out.textContent = `${c.name || 'Personnage'} · 🛡 Résistance ${w.resist} : d20 = ${d} ${mod >= 0 ? '+' : '−'} ${Math.abs(mod)} = ${tot} contre ${dc} → ${ok ? 'résiste : dégâts divisés par 2, effet évité' : 'ne résiste pas : dégâts et effet complets'}`;
      return;
    }
    case 'sh-place': {
      const pr = portraitOf(c); if (!pr) return;
      const t = H.addToken(pr, 50, 85); if (!t) return;
      t.name = c.name || t.name; t.showLabel = true; t.sheetId = c.id; t.hp = c.hp; t.hpMax = c.hpMax;
      H.save(); H.renderTokens(); return;
    }
    default: return;
  }
  H.save(); render();
  if (/^hp/.test(a)) H.renderTokens(); // les jetons de ce personnage sur la scène suivent la fiche
});

/* Pièce du financier : dépense une médaille, pile = relance. Montrée en grand sur la scène et aux téléphones.
   Appelée depuis la fiche du Carnet ou depuis le téléphone du joueur (voir live.js). */
function flipCoin(c) {
  if (!hasMedals(c) || !(+c.medals > 0)) return null;
  const a32 = new Uint32Array(1); crypto.getRandomValues(a32);
  const pile = (a32[0] & 1) === 0;
  c.medals = (+c.medals || 0) - 1;
  H.save();
  if (H.coin) H.coin(pile, c.name || '');
  return `${c.name || 'Personnage'} · 🪙 médaille dépensée (${c.medals}/${MEDAL_MAX} restantes) → ${pile ? 'PILE : relance !' : 'FACE : pas de relance'}`;
}
function coinFor(id) {
  const c = H.state.notebook && H.state.notebook.sheets.find(x => x.id === id);
  if (!c || !flipCoin(c)) return false;
  render(); return true;
}

/* Glisser un personnage de la bibliothèque sur une fiche = portrait. */
body.addEventListener('dragover', e => { const sh = e.target.closest('[data-sh]'); if (sh && [...e.dataTransfer.types].includes('text/hsm-sprite')) { e.preventDefault(); sh.classList.add('drop'); } });
body.addEventListener('dragleave', e => { const sh = e.target.closest('[data-sh]'); if (sh) sh.classList.remove('drop'); });
body.addEventListener('drop', e => {
  const sh = e.target.closest('[data-sh]'); if (!sh) return;
  e.preventDefault(); e.stopPropagation(); sh.classList.remove('drop');
  const ref = e.dataTransfer.getData('text/hsm-sprite'); const c = nb().sheets.find(x => x.id === sh.dataset.sh);
  const slot = e.target.closest('[data-eq-k]');
  if (c && ref && slot) { c[slot.dataset.eqK] = ref; c[slot.dataset.eqK + 'Name'] = ''; H.save(); render(); if (window.HSM_clock) window.HSM_clock.render(); return; }
  if (c && ref) { c.portrait = ref; H.save(); render(); }
});

document.querySelectorAll('#notebook .nb-tab').forEach(b => b.onclick = () => { nb().tab = b.dataset.tab; H.save(); render(); });
btn.onclick = () => { const n = nb(); n.open = !n.open; H.save(); render(); };
$('#nb-close').onclick = () => { nb().open = false; H.save(); render(); };
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select')) return;
  if ((e.key === 'n' || e.key === 'N') && !e.metaKey && !e.ctrlKey) { btn.click(); }
});

/* Fiches des PJ jouables (avec un corps de la garde-robe), pour l'écran « Joueurs ». */
function playable() { const n = H.state.notebook; return n ? n.sheets.filter(c => c.kind === 'PJ').map(fillSheet).filter(c => pjKey(c)) : []; }
window.HSM_nb = { render, publicSheets, dress, portraitOf, playable, pjKey, headOf, coinFor };
render();
})();
