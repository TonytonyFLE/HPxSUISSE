/* Catalogue de l'équipement : montres, robes, par-dessus, baguettes.
   Chaque objet est relié à une image de la bibliothèque (id du jeton) et porte sa rareté,
   son bonus, son effet. La description affichée dans la table et sur le téléphone est
   fabriquée ici à partir de ces champs (describe), et le bonus s'ajoute aux jets 🎲 du Carnet.

   Une image pas encore générée (« Tenue pull de ski.png »…) n'apparaît dans la liste de choix
   qu'une fois déposée dans nouveautes/objets/ et ajoutée à la bibliothèque. */
(() => {
'use strict';

const RARITY = {
  commun: { n: 'Commun', c: '#8a8f98' },
  peu: { n: 'Peu commun', c: '#3f9d4a' },
  rare: { n: 'Rare', c: '#2f72d6' },
  legend: { n: 'Légendaire', c: '#d69a12' },
  maudit: { n: 'Maudit', c: '#c8322c' },
};
const STAT = { int: 'INT', cha: 'CHA', agi: 'AGI', vol: 'VOL' };
/* Résistance des montres : pas une immunité. Touché par cet élément, le porteur fait un jet
   d20 + VOL contre un seuil qui baisse avec la rareté ; réussi, dégâts divisés par 2 et effet évité. */
const RESIST_DC = { commun: 16, peu: 16, rare: 13, legend: 10, maudit: 16 };

/* bonus : { s: stat ou 'sort', v: valeur, si: 'condition' (bonus de situation, pas ajouté au 🎲) }
   crit : seuil du coup spécial des montres (d20 naturel ≥ crit) ; resist : résistance ;
   prot : protection des tenues ; coeur : cœur des baguettes ; use : fréquence de l'effet. */
const ITEMS = [
  // ⌚ Montres : coup spécial sur un dé haut + résistance
  { slot: 'watch', id: 's-swatch-magique-06', name: 'Swotch Classique', r: 'commun', crit: 20,
    fx: 'Précision suisse', txt: 'dégâts doublés. Le MJ prévient 15 min avant le couvre-feu.', resist: '' },
  { slot: 'watch', id: 's-swatch-magique-01', name: 'Swotch Fluo', r: 'commun', bonus: { s: 'agi', v: 1 }, crit: 20,
    fx: 'Acide', txt: 'empoisonne, 1 dégât par tour pendant 3 tours.', resist: 'poison' },
  { slot: 'watch', id: 's-swatch-magique-04', name: 'Swotch Rayée', r: 'peu', bonus: { s: 'cha', v: 1 }, crit: 19,
    fx: 'Charme', txt: 'la cible ne peut pas attaquer le porteur au tour suivant.', resist: 'peur' },
  { slot: 'watch', id: 's-swatch-magique-05', name: 'Swotch Hypnose', r: 'peu', bonus: { s: 'vol', v: 1 }, crit: 19,
    fx: 'Vertige', txt: 'la cible est confuse et perd son prochain tour.', resist: 'contrôle mental' },
  { slot: 'watch', id: 's-swatch-magique-08', name: 'Swotch Brasier', r: 'rare', bonus: { s: 'agi', v: 1 }, crit: 18,
    fx: 'Enflammé', txt: 'la cible brûle, 1d4 dégâts de feu au début de ses 2 prochains tours.', resist: 'glace' },
  { slot: 'watch', id: 's-swatch-magique-07', name: 'Swotch Givrée', r: 'rare', bonus: { s: 'vol', v: 1 }, crit: 18,
    fx: 'Gel', txt: 'la cible est gelée et perd son prochain tour.', resist: 'feu' },
  { slot: 'watch', id: 's-swatch-magique-02', name: 'Swotch Holographique', r: 'rare', bonus: { s: 'int', v: 1 }, crit: 18,
    fx: 'Éblouissement', txt: 'la cible est aveuglée, −2 à ses jets pendant 2 tours.', resist: 'ténèbres et illusions' },
  { slot: 'watch', id: 's-swatch-magique-03', name: 'Swotch Cosmique', r: 'legend', bonus: { s: 'int', v: 2 }, crit: 17,
    fx: 'Ralenti', txt: 'la cible n\'a qu\'une action sur ses 2 prochains tours.', resist: 'magie du temps et magie noire',
    extra: { fx: 'Retourneur de temps', use: '1×/séance', txt: 'recule l\'horloge de jeu d\'1 h, le groupe garde ses souvenirs (coûte 2 PV).' } },

  // 🧥 Robes de sorcier : toujours la même robe, seules les finitions changent (plus simple pour les sprites des joueurs)
  { slot: 'outfit', id: 's-tenue-1-01', alias: ['s-tenues-2-01', 's-tenues-de-sorciers-01'], name: 'Robe rapiécée', r: 'commun', prot: 0,
    bonus: { s: 'agi', v: 1, si: 'pour passer inaperçu' }, fx: 'Invisible dans la foule', txt: 'personne ne remarque un élève mal habillé.' },
  { slot: 'outfit', id: 's-tenue-1-02', alias: ['s-tenues-2-02', 's-tenues-de-sorciers-02', 's-tenue-1-04', 's-tenues-2-04', 's-tenues-de-sorciers-04', 's-tenue-1-07', 's-tenues-2-07', 's-tenues-de-sorciers-07'], name: 'Robe d\'élève de Hörnli', r: 'commun', prot: 1,
    fx: 'Réglementaire', txt: 'les profs le laissent circuler dans les couloirs avant le couvre-feu.' },
  { slot: 'outfit', id: 's-tenue-1-03', alias: ['s-tenues-2-03', 's-tenues-de-sorciers-03'], name: 'Robe à liseré tissé', r: 'peu', prot: 1, bonus: { s: 'int', v: 1 },
    fx: 'Poche secrète', txt: 'un petit objet caché dans la doublure échappe à toute fouille.' },
  { slot: 'outfit', id: 's-tenue-1-05', alias: ['s-tenues-2-05', 's-tenues-de-sorciers-05'], name: 'Robe de duel surpiquée', r: 'peu', prot: 1, bonus: { s: 'agi', v: 1 },
    fx: 'Doublure renforcée', use: '1×/scène', txt: 'divise par 2 les dégâts d\'un sort reçu.' },
  { slot: 'outfit', id: 's-tenue-1-06', alias: ['s-tenues-2-06', 's-tenues-de-sorciers-06'], name: 'Robe de soie d\'aurore', r: 'rare', prot: 2, bonus: { s: 'cha', v: 1 },
    fx: 'Reflets', use: '1×/scène', txt: 'un sort qui vise le porteur subit −2.' },
  { slot: 'outfit', id: 's-tenue-1-08', alias: ['s-tenues-2-08', 's-tenues-de-sorciers-08'], name: 'Robe de préfet à liseré d\'argent', r: 'rare', prot: 2, bonus: { s: 'vol', v: 1 },
    fx: 'Autorité', use: '1×/scène', txt: 'un élève PNJ obéit à un ordre simple.' },
  { slot: 'outfit', id: 's-tenue-1-09', alias: ['s-tenues-2-09', 's-tenues-de-sorciers-09'], name: 'Robe étoilée de l\'Observatoire', r: 'legend', prot: 2, bonus: { s: 'vol', v: 2 },
    fx: 'Voile de nuit', use: '1×/séance', txt: 'invisible jusqu\'à la fin du tour suivant.' },

  // 🧣 Par-dessus : se porte sur la robe (pull, tablier, gilet, écharpes)
  { slot: 'layer', id: 's-tenue-pull-de-ski-01', name: 'Pull de ski à edelweiss', r: 'peu', bonus: { s: 'vol', v: 1 },
    fx: 'Douillet', txt: 'ignore le froid et la neige ; 1×/scène, +2 au prochain jet de VOL d\'un allié.' },
  { slot: 'layer', id: 's-tenue-tablier-de-fromager-01', name: 'Tablier de fromager', r: 'peu', bonus: { s: 'int', v: 1 },
    fx: 'Anti-taches', use: '1×/scène', txt: 'annule une potion, un poison ou une éclaboussure reçue.' },
  { slot: 'layer', id: 's-tenue-gilet-de-banquier-01', name: 'Gilet de banquier', r: 'rare', bonus: { s: 'cha', v: 1 },
    fx: 'Secret bancaire', use: '1×/scène', txt: 'réussit d\'office un jet de CHA contre 13 (négocier, mentir, convaincre).' },
  // Écharpes : une par maison, même effet, seules les couleurs changent
  { slot: 'layer', id: 's-echarpe-schmitelingrrr-01', name: 'Écharpe Schmitelingrrr', house: 'Schmitelingrrr', r: 'peu', bonus: { s: 'vol', v: 1, si: 'contre la peur' },
    fx: 'Esprit de maison', use: '1×/scène', txt: '+2 à un jet d\'un allié de la même maison.' },
  { slot: 'layer', id: 's-echarpe-pescolupi-01', name: 'Écharpe Pescolupi', house: 'Pescolupi', r: 'peu', bonus: { s: 'vol', v: 1, si: 'contre la peur' },
    fx: 'Esprit de maison', use: '1×/scène', txt: '+2 à un jet d\'un allié de la même maison.' },
  { slot: 'layer', id: 's-echarpe-zurichatt-01', name: 'Écharpe Zurichatt', house: 'Zurichatt', r: 'peu', bonus: { s: 'vol', v: 1, si: 'contre la peur' },
    fx: 'Esprit de maison', use: '1×/scène', txt: '+2 à un jet d\'un allié de la même maison.' },
  { slot: 'layer', id: 's-echarpe-barryland-01', name: 'Écharpe Barryland', house: 'Barryland', r: 'peu', bonus: { s: 'vol', v: 1, si: 'contre la peur' },
    fx: 'Esprit de maison', use: '1×/scène', txt: '+2 à un jet d\'un allié de la même maison.' },
  { slot: 'layer', id: 's-echarpe-de-laine-des-alpes-01', name: 'Écharpe de laine des Alpes', r: 'commun',
    fx: 'Bien au chaud', txt: 'ignore le froid, le vent et la neige.' },

  // 🪄 Baguettes : un pain (le bois) et une mie (le cœur), bonus aux sorts
  { slot: 'wand', id: 's-baguettes-magiques-07', name: 'Baguette tradition', coeur: 'mie de chêne', r: 'commun',
    fx: 'Fiable', use: '1×/séance', txt: 'un 1 naturel sur un sort se relance.' },
  { slot: 'wand', id: 's-baguettes-fines-01', alias: ['s-baguettes-magiques-01'], name: 'Ficelle', coeur: 'mie de noisetier', r: 'commun',
    bonus: { s: 'sort', v: 1, si: 'en lévitation et désarmement' }, fx: 'Légère', txt: 'se cache dans une manche, impossible à confisquer.' },
  { slot: 'wand', id: 's-baguettes-magiques-11', name: 'Toast', coeur: 'mie de mie', r: 'commun',
    fx: 'Grille-pain', txt: 'réchauffe ou grille ce qu\'elle touche ; sur un 1 naturel, elle saute des mains.' },
  { slot: 'wand', id: 's-baguettes-magiques-05', name: 'Pain de seigle', coeur: 'levain de licorne', r: 'peu', bonus: { s: 'sort', v: 1 },
    fx: 'Flair', txt: 'sent la magie dans la pièce (objets, sorts, potions).' },
  { slot: 'wand', id: 's-baguettes-fines-02', alias: ['s-baguettes-magiques-02'], name: 'Baguette Bise', coeur: 'souffle du Foehn', r: 'peu', bonus: { s: 'sort', v: 1 },
    fx: 'Rafale', use: '1×/scène', txt: 'repousse une cible de 2 cases ou éteint toutes les bougies.' },
  { slot: 'wand', id: 's-baguettes-fines-04', alias: ['s-baguettes-magiques-04'], name: 'Baguette Source', coeur: 'eau du glacier', r: 'peu', bonus: { s: 'sort', v: 1 },
    fx: 'Source', use: '1×/scène', txt: 'soigne 1d4 PV à un allié ou éteint un feu.' },
  { slot: 'wand', id: 's-baguettes-fines-03', alias: ['s-baguettes-magiques-03'], name: 'Baguette Braise', coeur: 'plume de phénix', r: 'rare', bonus: { s: 'sort', v: 1 },
    fx: 'Flambée', txt: 'les sorts d\'attaque font +1d4 dégâts de feu.' },
  { slot: 'wand', id: 's-baguette-tresse-01', name: 'Tresse (Zopf)', coeur: 'beurre de Grimoyère', r: 'rare', bonus: { s: 'sort', v: 1 },
    fx: 'Nœud', use: '1×/scène', txt: 'ligote une cible, jet AGI contre 13 pour se libérer.' },
  { slot: 'wand', id: 's-baguettes-magiques-09', name: 'Bretzel lumineux', coeur: 'sel des Alpes', r: 'rare', bonus: { s: 'sort', v: 1 },
    fx: 'Renvoi', use: '1×/scène', txt: 'renvoie un sort reçu au lanceur, jet VOL contre 16.' },
  { slot: 'wand', id: 's-baguettes-magiques-12', name: 'Baguette dorée d\'Helvetia', coeur: 'éclat des 7 flux', r: 'legend', bonus: { s: 'sort', v: 2 },
    fx: 'Bénédiction d\'Helvetia', use: '1×/séance', txt: 'un sort réussit d\'office au seuil 16.' },
  { slot: 'wand', id: 's-baguettes-magiques-10', name: 'Baguette carbonisée', coeur: 'cendre inconnue', r: 'maudit', bonus: { s: 'sort', v: 2 },
    fx: 'Instable', txt: 'sur un 1 ou 2 naturel, elle explose : 1d4 dégâts au lanceur.' },
];

/* ---------- Effets sur les sprites des PJ (calques, voir app.js « Garde-robe ») ----------
   La robe dessinée reste noire unie : la finition se montre par un calque posé sur la robe.
   La baguette dessinée est la même pour tous : sa lueur et ses étincelles changent de couleur. */
const ROBE_LOOKS = { '': 'Aucun', rapiece: 'Pièces rapiécées', 'lisere-or': 'Liseré doré', surpique: 'Surpiqûres', aurore: 'Reflets d\'aurore', 'lisere-argent': 'Liseré d\'argent', etoile: 'Ciel étoilé' };
const WAND_LOOKS = { blanc: 'Étincelles blanches', nacre: 'Lueur nacrée', vent: 'Volutes de vent', eau: 'Gouttelettes', feuille: 'Feuilles vertes', braise: 'Braises', or: 'Paillettes dorées', sel: 'Cristaux de sel', helvetia: 'Or et croix suisses', fumee: 'Fumée et étincelles violettes' };
const LOOK = {
  's-tenue-1-01': 'rapiece', 's-tenue-1-03': 'lisere-or', 's-tenue-1-05': 'surpique', 's-tenue-1-06': 'aurore', 's-tenue-1-08': 'lisere-argent', 's-tenue-1-09': 'etoile',
  's-baguettes-magiques-07': 'blanc', 's-baguettes-fines-01': 'blanc', 's-baguettes-magiques-11': 'blanc', 's-baguettes-magiques-05': 'nacre',
  's-baguettes-fines-02': 'vent', 's-baguettes-fines-04': 'eau', 's-baguettes-fines-03': 'braise', 's-baguette-tresse-01': 'or',
  's-baguettes-magiques-09': 'sel', 's-baguettes-magiques-12': 'helvetia', 's-baguettes-magiques-10': 'fumee',
};
/* Par-dessus -> variante du sprite des PJ (clé de calque de assets/wardrobe.js) */
function dressOf(it) {
  if (!it) return 'socle';
  if (it.dress) return it.dress;
  const W = window.HSM_WARDROBE;
  if (W) for (const [k, L] of Object.entries(W.layers)) if (L.item && (L.item === it.key || L.item === it.img)) return k;
  return 'socle';
}

/* ---------- Catalogue modifiable depuis le Carnet (onglet « Objets ») ----------
   Les changements du MJ sont rangés dans state.equipCat (sauvegardés avec la partie, annulables) :
   edits[clé] = champs modifiés d'un objet de base ou objet créé, hidden[clé] = objet de base retiré,
   extra = clés des objets créés. Un objet est relié à une image (img) ; une fiche PJ garde l'image équipée. */
const HS = () => window.HSM;
function cat() {
  const H = HS(); if (!H || H.viewer || !H.state) return null;
  const q = H.state.equipCat || (H.state.equipCat = {});
  if (!q.edits || typeof q.edits !== 'object') q.edits = {};
  if (!q.hidden || typeof q.hidden !== 'object') q.hidden = {};
  if (!Array.isArray(q.extra)) q.extra = [];
  return q;
}
function all() {
  const q = cat(), out = [];
  for (const b of ITEMS) {
    if (q && q.hidden[b.id]) continue;
    out.push(Object.assign({}, b, { img: b.id, look: LOOK[b.id] || (b.slot === 'wand' ? 'blanc' : '') }, q && q.edits[b.id] || {}, { key: b.id, base: true }));
  }
  if (q) for (const k of q.extra) if (q.edits[k]) out.push(Object.assign({}, q.edits[k], { key: k, base: false }));
  return out;
}
function get(img) {
  if (!img) return null;
  const L = all();
  return L.find(it => it.img === img) || L.find(it => it.img === it.key && (it.alias || []).includes(img)) || null;
}

const sign = v => (v >= 0 ? '+' : '−') + Math.abs(v);
function bonusText(b) {
  if (!b || !b.s) return '';
  return `${sign(+b.v || 0)} ${b.s === 'sort' ? 'aux sorts' : STAT[b.s]}${b.si ? ' ' + b.si : ''}`;
}
/* Morceaux de la description, pour l'afficher en lignes ou d'un bloc. */
function parts(it) {
  const p = [];
  const stats = [];
  if (it.prot != null && it.prot !== '') stats.push(`Protection ${it.prot}`);
  if (it.bonus && it.bonus.s) stats.push(bonusText(it.bonus));
  if (it.coeur) stats.push(`cœur : ${it.coeur}`);
  if (stats.length) p.push(stats.join(' · '));
  if (it.fx || it.txt) p.push(`${it.fx || 'Effet'}${it.crit ? ` (${+it.crit === 20 ? '20' : it.crit + '+'} au dé)` : it.use ? ` (${it.use})` : ''} : ${it.txt || ''}`);
  if (it.extra) p.push(`${it.extra.fx} (${it.extra.use}) : ${it.extra.txt}`);
  if (it.resist) p.push(`Résistance ${it.resist} : jet d20 + VOL contre ${RESIST_DC[it.r] || 16}, réussi = dégâts ÷ 2 et effet évité`);
  return p;
}
const describe = it => it ? parts(it).join(' · ') : '';

/* ---------- Éditeur ---------- */
const SLOTS = [['watch', '⌚ Montres'], ['outfit', '🧥 Robes'], ['layer', '🧣 Par-dessus'], ['wand', '🪄 Baguettes']];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let openKey = null, pickKey = null, pickQ = '';

function libraryImages() {
  const H = HS(), out = [];
  for (const g of (window.HSM_ASSETS && window.HSM_ASSETS.sprites) || []) if (!g.hidden) for (const it of g.items || []) out.push({ id: it.id, name: it.name, group: g.group || g.name });
  for (const c of (H && H.state && H.state.custom) || []) out.push({ id: c.id, name: c.name || 'Image ajoutée', group: 'Mes images' });
  return out;
}
function opt(v, label, cur) { return `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`; }

function renderEditor() {
  const H = HS(); const L = all(); const q = cat();
  const hiddenN = q ? Object.keys(q.hidden).length : 0;
  const card = it => {
    const has = H.hasSprite(it.img), R = RARITY[it.r] || RARITY.commun, open = openKey === it.key;
    const b = it.bonus || {};
    const edited = it.base && q && q.edits[it.key];
    let h = `<div class="qe-item${open ? ' open' : ''}" data-qi="${esc(it.key)}" style="border-left-color:${R.c}">
      <div class="qe-row">
        <button class="qe-img" data-qa="pick" title="Changer l'image (ou glisse une image de la bibliothèque ici)">${has ? `<img src="${esc(H.spriteSrc(it.img))}" alt="" loading="lazy">` : '<span>image<br>à déposer</span>'}</button>
        <div class="qe-sum"><b>${esc(it.name || 'Sans nom')}</b> <i style="color:${R.c}">${R.n}</i>${edited ? ' <em>modifié</em>' : ''}<small>${parts(it).map(esc).join('<br>')}</small></div>
        <button data-qa="edit" title="Modifier">${open ? 'Fermer' : '✎'}</button>
      </div>`;
    if (pickKey === it.key) {
      const imgs = libraryImages().filter(x => !pickQ || (x.name + ' ' + x.group).toLowerCase().includes(pickQ.toLowerCase())).slice(0, 150);
      h += `<div class="qe-pick"><input data-qp placeholder="Chercher une image (Swotch, tenue, baguette, écharpe…)" value="${esc(pickQ)}">
        <div class="qe-pick-list">${imgs.map(x => `<button data-qa="img" data-img="${esc(x.id)}" title="${esc(x.group + ' · ' + x.name)}" class="${x.id === it.img ? 'on' : ''}"><img src="${esc(H.spriteSrc(x.id))}" alt="" loading="lazy"></button>`).join('') || '<em>Aucune image</em>'}</div></div>`;
    }
    if (open) h += `<div class="qe-form">
        <label>Nom <input data-qf="name" value="${esc(it.name)}"></label>
        <label>Rareté <select data-qf="r">${Object.entries(RARITY).map(([k, v]) => opt(k, v.n, it.r)).join('')}</select></label>
        <label>Bonus <span class="qe-inline"><select data-qf="bs">${opt('', 'aucun', b.s || '')}${Object.entries(STAT).map(([k, v]) => opt(k, v, b.s)).join('')}${opt('sort', 'sorts', b.s)}</select>
          <input type="number" min="-3" max="5" data-qf="bv" value="${esc(b.v == null ? 1 : b.v)}" style="width:56px">
          <input data-qf="bsi" value="${esc(b.si || '')}" placeholder="seulement… (ex. : pour courir)"></span></label>
        ${it.slot === 'outfit' ? `<label>Protection <input type="number" min="0" max="5" data-qf="prot" value="${esc(it.prot == null ? '' : it.prot)}"></label>` : ''}
        ${it.slot === 'outfit' ? `<label>Effet sur le sprite <select data-qf="look">${Object.entries(ROBE_LOOKS).map(([k, v]) => opt(k, v, it.look || '')).join('')}</select></label>` : ''}
        ${it.slot === 'wand' ? `<label>Étincelles <select data-qf="look">${Object.entries(WAND_LOOKS).map(([k, v]) => opt(k, v, it.look || 'blanc')).join('')}</select></label>` : ''}
        ${it.slot === 'layer' && window.HSM_WARDROBE ? `<label>Sprite des PJ <select data-qf="dress">${Object.entries(window.HSM_WARDROBE.layers).map(([k, v]) => opt(k, k === 'socle' ? 'Robe seule (pas de variante)' : v.name, dressOf(it))).join('')}</select></label>` : ''}
        ${it.slot === 'wand' ? `<label>Cœur <input data-qf="coeur" value="${esc(it.coeur || '')}" placeholder="ex. : plume de phénix"></label>` : ''}
        ${it.slot === 'watch' ? `<label>Coup spécial au dé <select data-qf="crit">${opt('', 'aucun', it.crit || '')}${[20, 19, 18, 17, 16].map(v => opt(v, v === 20 ? '20' : v + '+', it.crit)).join('')}</select></label>
        <label>Résistance <input data-qf="resist" value="${esc(it.resist || '')}" placeholder="ex. : glace (vide = aucune)"></label>` : ''}
        <label>Nom de l'effet <input data-qf="fx" value="${esc(it.fx || '')}" placeholder="ex. : Enflammé"></label>
        ${it.slot !== 'watch' || !it.crit ? `<label>Fréquence <select data-qf="use">${opt('', 'à volonté', it.use || '')}${opt('1×/scène', '1 fois par scène', it.use)}${opt('1×/séance', '1 fois par séance', it.use)}</select></label>` : ''}
        <label>Ce que fait l'effet <textarea data-qf="txt" rows="2">${esc(it.txt || '')}</textarea></label>
        <div class="qe-actions">${it.base ? `<button data-qa="reset"${edited ? '' : ' disabled'}>↺ Valeurs d'origine</button>` : ''}<button data-qa="del">🗑 Retirer du catalogue</button></div>
      </div>`;
    return h + '</div>';
  };
  return `<p class="nb-help">Le catalogue de l'équipement. Modifie un objet (✎), change son image (clic sur l'image ou glisse une image de la bibliothèque), ou crée-en un nouveau. La description et les bonus se mettent à jour tout seuls sur les fiches et les téléphones. Tes images ajoutées avec « + Images » sont dans la liste.</p>
    ${SLOTS.map(([k, n]) => `<div class="qe-slot"><div class="qe-head"><strong>${n}</strong><button data-qa="add" data-slot="${k}">✚ Nouvel objet</button></div>
      ${L.filter(it => it.slot === k).map(card).join('') || '<p class="nb-empty">Aucun objet.</p>'}</div>`).join('')}
    ${hiddenN ? `<p class="nb-help">${hiddenN} objet(s) d'origine retiré(s). <button data-qa="unhide">Les remettre</button></p>` : ''}`;
}

function rerender() { if (window.HSM_nb) window.HSM_nb.render(); }
function editOf(key) {
  const q = cat(); const it = all().find(x => x.key === key); if (!q || !it) return null;
  const e = q.edits[key] || (q.edits[key] = {});
  return { q, it, e };
}
function setImg(key, img) {
  const r = editOf(key); if (!r) return;
  const old = r.it.img; r.e.img = img;
  // une image = un objet : les fiches qui portaient l'ancienne image suivent l'objet
  const n = HS().state.notebook;
  if (n && Array.isArray(n.sheets)) for (const c of n.sheets) for (const k of ['watch', 'outfit', 'layer', 'wand']) if (c[k] === old) c[k] = img;
  pickKey = null; HS().save(); rerender(); if (window.HSM_clock) window.HSM_clock.render();
}
function setField(el) {
  const key = el.closest('[data-qi]').dataset.qi, f = el.dataset.qf;
  const r = editOf(key); if (!r) return;
  const { it, e } = r; let v = el.value;
  if (f === 'bs' || f === 'bv' || f === 'bsi') {
    const b = Object.assign({ s: '', v: 1, si: '' }, it.bonus || {});
    if (f === 'bs') b.s = v; else if (f === 'bv') b.v = parseInt(v, 10) || 0; else b.si = v;
    e.bonus = b.s ? b : null;
  } else if (f === 'prot') e.prot = v === '' ? null : Math.max(0, parseInt(v, 10) || 0);
  else if (f === 'crit') e.crit = v ? +v : 0;
  else e[f] = v;
  HS().save();
}

function bind() {
  const body = document.getElementById('nb-body'); if (!body || HS().viewer) return;
  const inEd = el => el && el.closest && el.closest('[data-qi]');
  body.addEventListener('input', e => {
    if (e.target.matches('[data-qp]')) { pickQ = e.target.value; const pos = e.target.selectionStart; rerender(); const n = document.querySelector('#nb-body [data-qp]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
    if (!inEd(e.target) || !e.target.dataset.qf || e.target.tagName === 'SELECT') return;
    setField(e.target);
    const sm = e.target.closest('[data-qi]').querySelector('.qe-sum small'); const it = all().find(x => x.key === e.target.closest('[data-qi]').dataset.qi);
    if (sm && it) sm.innerHTML = parts(it).map(esc).join('<br>');
  });
  body.addEventListener('change', e => {
    // les champs texte sont déjà enregistrés à la frappe : ne pas redessiner ici (le clic en cours serait perdu)
    if (!inEd(e.target) || !e.target.dataset.qf || e.target.tagName !== 'SELECT') return;
    setField(e.target); rerender();
  });
  body.addEventListener('click', e => {
    const b = e.target.closest('button[data-qa]'); if (!b) return;
    const a = b.dataset.qa, row = b.closest('[data-qi]'), key = row && row.dataset.qi, q = cat(); if (!q) return;
    if (a === 'edit') { openKey = openKey === key ? null : key; pickKey = null; rerender(); return; }
    if (a === 'pick') { pickKey = pickKey === key ? null : key; pickQ = ''; rerender(); return; }
    if (a === 'img') { setImg(key, b.dataset.img); return; }
    if (a === 'add') {
      const k = 'q-' + Math.random().toString(36).slice(2, 10);
      q.edits[k] = { slot: b.dataset.slot, name: 'Nouvel objet', r: 'commun', img: '', fx: '', txt: '' }; q.extra.push(k);
      openKey = k; pickKey = k; pickQ = '';
    } else if (a === 'reset') { delete q.edits[key]; }
    else if (a === 'del') {
      const it = all().find(x => x.key === key); if (!it || !confirm(`Retirer « ${it.name} » du catalogue ?`)) return;
      if (it.base) q.hidden[key] = true; else { delete q.edits[key]; q.extra = q.extra.filter(x => x !== key); }
      openKey = null;
    } else if (a === 'unhide') { q.hidden = {}; }
    else return;
    HS().save(); rerender(); if (window.HSM_clock) window.HSM_clock.render();
  });
  body.addEventListener('dragover', e => { const r = inEd(e.target); if (r && [...e.dataTransfer.types].includes('text/hsm-sprite')) { e.preventDefault(); r.classList.add('drop'); } });
  body.addEventListener('dragleave', e => { const r = inEd(e.target); if (r) r.classList.remove('drop'); });
  body.addEventListener('drop', e => {
    const r = inEd(e.target); if (!r) return;
    const ref = e.dataTransfer.getData('text/hsm-sprite'); if (!ref) return;
    e.preventDefault(); e.stopPropagation(); setImg(r.dataset.qi, ref);
  });
}

window.HSM_EQUIP = {
  RARITY, ITEMS, ROBE_LOOKS, WAND_LOOKS,
  get, all, dressOf,
  list: slot => all().filter(it => it.slot === slot),
  parts, describe, renderEditor,
  resistDC: it => (it && it.resist ? RESIST_DC[it.r] || 16 : 0),
  /* Bonus fixe d'une stat donné par l'équipement d'une fiche (les bonus « si … » ne comptent pas). */
  statBonus(sheet, stat) {
    let t = 0;
    for (const k of ['watch', 'outfit', 'layer', 'wand']) { const it = get(sheet[k]); if (it && it.bonus && it.bonus.s === stat && !it.bonus.si) t += +it.bonus.v || 0; }
    return t;
  },
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
})();
