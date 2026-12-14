/* Registre des potions et Livre de cuisine : les livres de recettes du cahier magique.
   Un même moteur sert deux registres :
   - 🧪 Potions (state.potions) : les potions et les Rivellum. Elles donnent une capacité ou un état
     lancé, jamais de soin. Brassage d20 + INT.
   - 🍲 Cuisine (state.cuisine) : les plats de Björn. Ils rendent des PV et retirent des états.
     Cuisson d20 + INT (+ d6 pour Björn), en portions. Les PV rendus suivent la règle « Repu »
     (soins rapprochés moins efficaces, menu 💊 Soigner de l'Inventaire) : l'effet s'écrit « Rend … PV ».
   - Le MJ ouvre l'onglet du registre dans la fenêtre 📓 Cahiers : il montre ou cache le registre aux
     joueurs, révèle chaque recette quand elle est apprise (ou trouvée), modifie ou ajoute des recettes,
     et peut ranger un ingrédient, une fiole ou des portions dans le 🎒 Sac magique.
   - Les ingrédients sont rangés dans le compartiment à ingrédients de la Tuppermagie de Björn
     (state.notebook.pantry), hors du sac : 18 ingrédients en tout, plus le vin du Valais d'Ida.
     Le panier de la semaine (cours de Cuisine) y verse 3 ingrédients de base.
   - Le joueur voit les recettes révélées (les autres restent « ??? »). Pour chaque ingrédient, une case :
     cochée d'office s'il l'a (poches, sac du groupe ou compartiment à ingrédients, même nom), sinon il la
     coche lui-même. Quand tout est coché : « Prête ».
   Ce que le MJ change est dans state.potions / state.cuisine ; les cases cochées par chaque joueur
   sont dans son cahier (state.cahiers.books[pj].ptick pour les potions, .ctick pour la cuisine). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const DIFFS = { 10: 'Facile 10', 13: 'Moyen 13', 16: 'Difficile 16' };
const MAX_ING = 8;

/* ---------- Les ingrédients (compartiment de la Tuppermagie) ----------
   [emoji, nom exact, famille, où le trouver, prix en Batzen] */
const FAMS = { base: 'Base', cueillette: 'Cueillette', creature: 'Créature', rare: 'Rare', histoire: 'Quête' };
const INGREDIENTS = [
  ['🥛', 'Lait d’alpage', 'base', 'Cuisines de l’école, épicerie du village', 2],
  ['🧀', 'Fromage d’alpage', 'base', 'Cuisines, épicerie et fromagerie du village, caves d’affinage', 3],
  ['🥔', 'Pommes de terre', 'base', 'Cuisines, épicerie du village', 2],
  ['🌾', 'Farine', 'base', 'Cuisines, boulangerie Kessler', 2],
  ['🍯', 'Miel de montagne', 'base', 'Épicerie du village, ruches du potager', 3],
  ['💧', 'Eau de source glaciaire', 'base', 'Fontaines de l’école (gratuite)', 0],
  ['🍫', 'Chocolat', 'base', 'Kiosque, chariot du train', 3],
  ['🌿', 'Herbes des alpages', 'cueillette', 'Potager de Botanique, prés, forêt', 4],
  ['🌼', 'Edelweiss', 'cueillette', 'Rochers au-dessus de l’école', 4],
  ['🫐', 'Baies sauvages', 'cueillette', 'Lisière de la forêt', 3],
  ['🌲', 'Résine d’arole', 'cueillette', 'Forêt ; l’Ent soigné', 4],
  ['🪶', 'Plume', 'creature', 'Canards du lac, chocards, troc au village suspendu', 6],
  ['🐾', 'Touffe de poils', 'creature', 'Marmottes, loutres (une bête apaisée se laisse brosser)', 6],
  ['🔥', 'Braise de foehn', 'creature', 'Four de la salle de Cuisine ; esprits de la forêt, dragon forestier', 8],
  ['🍄', 'Champignon fantôme', 'creature', 'Là où passent les fantômes (toilettes hantées, sous-sols)', 8],
  ['🌫️', 'Brouillard du Léman', 'rare', 'Rives du lac la nuit, apothicaire', 20],
  ['⭐', 'Poussière d’étoile', 'rare', 'Centaures (contre un service), observatoire', 25],
  ['💎', 'Cristal de roche', 'rare', 'Gobelins tribaux, ruines de la forêt', 15],
  ['🍷', 'Vin du Valais', 'histoire', 'Vignes du Valais, près de chez Björn (introuvable après le vol du Vin)', 0],
].map(([ic, n, fam, where, price]) => ({ ic, n, fam, where, price }));
const BASKET = 3; // ingrédients de base offerts chaque semaine par le cours de Cuisine

/* ---------- Recettes de départ ----------
   ingr : « emoji Nom ×quantité », une par ligne (même format que dans l'éditeur). */
const POTIONS = [
  ['rivellum-rouge', '🔴', 'Rivellum rouge', 'Pétillant : agit en premier au prochain tour, et ne peut pas être Déséquilibré pendant la scène.', 10, '10 minutes',
    '🥛 Lait d’alpage\n🌿 Herbes des alpages\n💧 Eau de source glaciaire\n🫐 Baies sauvages',
    'Faire cailler le lait et garder le petit-lait. Infuser les herbes dans l’eau froide, mélanger, ajouter les baies écrasées. Secouer : ça pétille.'],
  ['rivellum-bleu', '🔵', 'Rivellum bleu', 'Léger : tombe sans dégâts, marche sur la neige et la glace sans glisser, pendant la scène.', 10, '10 minutes',
    '🥛 Lait d’alpage\n🌿 Herbes des alpages\n💧 Eau de source glaciaire\n🪶 Plume',
    'Comme le rouge, sans les baies. Tremper la plume trois secondes, pas une de plus.'],
  ['rivellum-jaune', '🟡', 'Rivellum jaune', 'Œil de lynx : voit dans le noir pendant la scène.', 13, '10 minutes',
    '🥛 Lait d’alpage\n🌿 Herbes des alpages\n💧 Eau de source glaciaire\n🍯 Miel de montagne',
    'Petit-lait, herbes, eau. Fondre le miel à part et le verser en filet, en regardant la flamme.'],
  ['rivellum-vert', '🟢', 'Rivellum vert', 'Sang-froid : insensible à la peur et à l’état Hilare pendant la scène.', 13, '10 minutes',
    '🥛 Lait d’alpage\n🌿 Herbes des alpages ×2\n💧 Eau de source glaciaire',
    'Double dose d’herbes, longue infusion. Ne pas sourire en le servant.'],
  ['vigueur', '🐐', 'Élan du chamois', 'Déplacement doublé et sauts de 3 mètres pendant la scène.', 10, '5 minutes',
    '🌿 Herbes des alpages\n🍫 Chocolat\n🔥 Braise de foehn',
    'Fondre le chocolat sur la braise, jeter les herbes au dernier moment. Boire chaud.'],
  ['glu', '🟫', 'Glu de marmotte', 'Posée sur une porte, un objet ou un passage : le premier qui y passe est Collé pendant 2 tours.', 10, '10 minutes',
    '🌲 Résine d’arole\n🐾 Touffe de poils\n💧 Eau de source glaciaire',
    'Chauffer la résine jusqu’à ce qu’elle file. Ajouter les poils un par un, puis l’eau d’un coup.'],
  ['fumee', '💨', 'Fumée de cheminée', 'Lancée : un nuage de 3 mètres, tous Aveuglés pendant 1 tour.', 10, '10 minutes',
    '🔥 Braise de foehn\n🌲 Résine d’arole',
    'Poser la résine sur la braise dans une fiole fermée. Ne jamais l’ouvrir à l’intérieur.'],
  ['rire', '😂', 'Fiole de fou rire', 'Lancée sur une cible : état Hilare pendant 1 tour (2 tours sur un 20).', 13, '10 minutes',
    '🌿 Herbes des alpages\n💧 Eau de source glaciaire\n🪶 Plume',
    'Infuser les herbes sans remuer. Chatouiller la surface avec la plume jusqu’à ce que ça glousse.'],
  ['sommeil', '🌙', 'Tisane de sommeil', 'Servie ou lancée : la cible s’endort (état Endormi) si elle rate un jet de VOL 13.', 13, '30 minutes',
    '🌿 Herbes des alpages\n🍯 Miel de montagne\n🍄 Champignon fantôme',
    'Infuser les herbes à couvert, sans regarder. Râper le champignon, sucrer au miel. Ne pas goûter.'],
  ['voix', '🗣️', 'Philtre de voix', 'Prend la voix d’une personne qu’on a entendue, pendant 10 minutes.', 13, '20 minutes',
    '🌿 Herbes des alpages\n🍯 Miel de montagne\n🪶 Plume',
    'Une infusion d’herbes de montagne et de miel, comme un bonbon pour la gorge. Murmurer le nom de la personne en remuant avec la plume.'],
  ['fera', '🐟', 'Souffle de féra', 'Respirer sous l’eau et nager vite pendant 1 heure.', 13, '30 minutes',
    '💧 Eau de source glaciaire\n🐾 Touffe de poils\n🌫️ Brouillard du Léman',
    'Ouvrir le brouillard au-dessus de l’eau froide. Tremper les poils (de loutre, de préférence) et boire d’un trait.'],
  ['brume', '🌫️', 'Brume d’invisibilité', 'Invisible jusqu’à la fin du prochain tour, ou jusqu’à ce qu’on attaque.', 16, '1 heure',
    '🌫️ Brouillard du Léman\n🪶 Plume\n🍄 Champignon fantôme',
    'Ouvrir la fiole de brouillard au-dessus du chaudron froid. Hacher le champignon les yeux fermés. Tremper la plume, et ne plus y toucher pendant une heure.'],
  ['eclat', '✨', 'Potion d’éclat', 'État Brillant : lumière du jour sur 10 mètres pendant la scène ; les créatures d’ombre doivent réussir VOL 16 pour y entrer.', 16, '1 heure',
    '⭐ Poussière d’étoile\n🌼 Edelweiss\n💎 Cristal de roche',
    'Brasser à la lumière de la lune. Poser le cristal au fond, saupoudrer l’étoile, finir par l’edelweiss.'],
];
const DISHES = [
  ['lackerli', '🍪', 'Läckerli de Bâle', 'Rend 1d4 PV. En-cas : ne compte pas dans Repu, se garde sans Tuppermagie.', 10, '10 minutes', '3',
    '🌾 Farine\n🍯 Miel de montagne',
    'Pétrir la farine et le miel chaud, étaler, cuire, couper en losanges encore tièdes.'],
  ['bouillon-edelweiss', '🌼', 'Bouillon d’edelweiss', 'Rend 1d4 + 1 PV.', 10, '15 minutes', '2',
    '🌼 Edelweiss\n💧 Eau de source glaciaire\n🍯 Miel de montagne',
    'Faire tiédir l’eau sans la laisser bouillir. Ajouter le miel, tourner trois fois. Effeuiller l’edelweiss au-dessus de la casserole.'],
  ['chocolat-foehn', '☕', 'Chocolat chaud du foehn', 'Retire Endormi et Gelé, et chasse la peur.', 10, '5 minutes', '2',
    '🍫 Chocolat\n🥛 Lait d’alpage\n🔥 Braise de foehn',
    'Faire fondre le chocolat dans le lait sur la braise. Souffler trois fois sur la tasse avant de servir.'],
  ['bouillon-chaleur', '🧀', 'Bouillon de chaleur', 'Retire Gelé et protège du froid pendant toute la scène.', 10, '15 minutes', '3',
    '🧀 Fromage d’alpage\n💧 Eau de source glaciaire\n🔥 Braise de foehn',
    'Faire frémir l’eau sur la braise, ajouter le fromage, remuer en huit jusqu’à ce que le bouillon fasse des fils.'],
  ['tilleul', '🍵', 'Tisane de tilleul', 'Retire Hilare et Déséquilibré.', 10, '10 minutes', '2',
    '🌿 Herbes des alpages\n🍯 Miel de montagne\n💧 Eau de source glaciaire',
    'Infuser les fleurs de tilleul et la mélisse, sucrer, boire assis.'],
  ['rosti', '🥔', 'Rösti doré', 'Rend 2d4 PV.', 13, '20 minutes', '2',
    '🥔 Pommes de terre ×2\n🥛 Lait d’alpage',
    'Râper les pommes de terre, beurrer la poêle (la crème du lait), presser, retourner d’un coup sec.'],
  ['gentiane', '💚', 'Tisane de gentiane', 'Retire Empoisonné.', 13, '20 minutes', '2',
    '🌿 Herbes des alpages ×2\n🥛 Lait d’alpage',
    'Râper la racine de gentiane dans le lait de chèvre froid, chauffer doucement, filtrer deux fois.'],
  ['creme-myrtilles', '🫐', 'Crème double aux myrtilles', 'Retire Brûlé et Aveuglé.', 13, '10 minutes', '2',
    '🥛 Lait d’alpage\n🫐 Baies sauvages\n🍯 Miel de montagne',
    'Battre la crème bien froide, ajouter les baies et le miel. Servir tout de suite.'],
  ['magronen', '🧆', 'Älplermagronen', 'Rend 1d6 + 2 PV, mais rend Repu tout de suite (plat lourd).', 13, '30 minutes', '3',
    '🌾 Farine\n🥔 Pommes de terre\n🧀 Fromage d’alpage\n🥛 Lait d’alpage',
    'Pâtes maison et pommes de terre dans la même eau, puis le fromage et la crème. Compote de pommes à côté, toujours.'],
  ['fondue', '🫕', 'Fondue moitié-moitié', 'Repas à table : rend 1d6 + 2 PV et retire tous les états à chaque convive.', 16, '45 minutes', 'Toute la table',
    '🧀 Fromage d’alpage ×2\n🌾 Farine\n🌿 Herbes des alpages',
    'La recette du Concours de fin de 1re année. Frotter le caquelon, fondre les deux fromages en huit, le pain coupé de la veille. Qui perd son pain chante.'],
  ['raclette', '🍽️', 'Raclette d’alpage', 'Repas du soir à table : rend tous les PV. Une fois par jour.', 16, '1 heure', 'Toute la table',
    '🧀 Fromage d’alpage ×2\n🥔 Pommes de terre ×2',
    'Les pommes de terre en robe des champs, la meule près du feu, on racle quand ça chante.'],
  ['assiette-ida', '🍷', 'Assiette valaisanne d’Ida', 'Rend 2d6 PV et retire tous les états.', 16, '30 minutes', '1',
    '🍷 Vin du Valais\n🧀 Fromage d’alpage\n🌾 Farine',
    'Une page du carnet d’Ida, en sténo de cuisinier valaisan. Le vin vient de ses vignes : il n’y en aura plus après le vol du Vin.'],
];

const CFG = {
  potions: {
    key: 'potions', glob: 'HSM_potions', tickKey: 'ptick', ic: '🧪', book: 'Registre', fresh: 'Nouvelle potion',
    roll: '🎲 Brassage : d20 + INT', diffLabel: 'Seuil du brassage (INT)', ready: '✅ Prête à brasser', readyBig: '✅ Tout est là : prête à brasser !',
    noneReady: 'Aucune potion prête : il manque des ingrédients.', product: 'une fiole de', productHint: 'La fiole est la potion une fois brassée (après un jet réussi).',
    rules: 'Brassage : d20 + INT après le temps indiqué. Seuil + 5 : 2 fioles. Raté : les ingrédients sont perdus ; sur un 1, la fiole explose et le brasseur subit l’effet. Une seule potion active par personne : la nouvelle remplace l’ancienne. Les potions ne soignent pas.',
    list: POTIONS.map(([id, ic, name, effect, diff, time, ingr, steps]) => ({ id: 'r-' + id, ic, name, effect, diff, time, ingr: parseIngr(ingr), steps })),
  },
  cuisine: {
    key: 'cuisine', glob: 'HSM_cuisine', tickKey: 'ctick', ic: '🍲', book: 'Recettes', fresh: 'Nouveau plat', portions: true, pantry: true,
    roll: '🎲 Cuisine : d20 + INT (+ d6 pour Björn)', diffLabel: 'Seuil de cuisson (INT)', ready: '✅ Prêt à cuisiner', readyBig: '✅ Tout est là : prêt à cuisiner !',
    noneReady: 'Aucun plat prêt : il manque des ingrédients.', product: 'les portions de', productHint: 'Les portions sont le plat une fois cuisiné (après un jet réussi). Rangées dans la Tuppermagie, elles se gardent ; sinon elles se gâtent à minuit.',
    rules: 'Cuisine : d20 + INT, + d6 pour Björn (Alchimie CulinR). Seuil + 5 : une portion de plus. Raté : mangeable, mais sans effet. Repu : dans l’heure de jeu, le 2e soin rend 50 %, le 3e 25 %, le 4e rien ; retirer un état n’est jamais réduit, et un repas à table (30 minutes) ne compte pas. Si le d6 de Björn fait 6, effet fun (1d6) : yodel, fumée aux couleurs de sa maison, cheveux frisés, odeur de chalet, réponses en rimes, lueur dans le noir.',
    list: DISHES.map(([id, ic, name, effect, diff, time, portions, ingr, steps]) => ({ id: 'd-' + id, ic, name, effect, diff, time, portions, ingr: parseIngr(ingr), steps })),
  },
};

function parseIngr(txt) {
  return String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, MAX_ING).map(l => {
    let q = 1; const m = l.match(/\s*[×x]\s*(\d+)\s*$/i); if (m) { q = Math.max(1, Math.min(9, +m[1])); l = l.slice(0, m.index).trim(); }
    const e = l.match(/^(\p{Extended_Pictographic}[️‍\p{Extended_Pictographic}]*)\s*/u);
    return { ic: e ? e[1] : '🌿', n: (e ? l.slice(e[0].length) : l).slice(0, 50) || 'Ingrédient', q };
  });
}
const ingrText = l => (l || []).map(i => `${i.ic} ${i.n}${i.q > 1 ? ' ×' + i.q : ''}`).join('\n');
const portionsOf = r => { const n = parseInt(r.portions, 10); return n > 0 ? Math.min(9, n) : 1; };

/* ---------- Compartiment à ingrédients (dessin commun) ----------
   pan : [{ ic, n, fam, q }] (seulement ce qui est en stock côté téléphone) */
function drawPantry(pan, editor) {
  const list = editor ? pan : pan.filter(i => i.q > 0);
  const byFam = Object.keys(FAMS).map(f => [f, list.filter(i => i.fam === f)]).filter(([, l]) => l.length);
  const line = i => `<span class="pan-i${i.q > 0 ? ' on' : ''}" title="${esc(i.where || '')}">${esc(i.ic)} ${esc(i.n)} <b>${i.q}</b>${editor ? `<button data-pan="-" data-k="${esc(i.n)}" title="Retirer 1">−</button><button data-pan="+" data-k="${esc(i.n)}" title="Ajouter 1">+</button>` : ''}</span>`;
  return `<details class="pan"${editor ? ' open' : ''}><summary>🥡 Compartiment à ingrédients de la Tuppermagie <small>${list.reduce((a, i) => a + i.q, 0)}</small></summary>
    ${editor ? `<div class="tb-tools"><button data-pan="basket" class="primary">🧺 Panier de la semaine (+${BASKET} de base)</button><span class="tb-hint">Les ingrédients sont hors du sac. Survole un ingrédient pour voir où le trouver.</span></div>` : ''}
    ${byFam.map(([f, l]) => `<div class="pan-fam"><small>${esc(FAMS[f])}</small>${l.map(line).join('')}</div>`).join('') || '<p class="tb-empty">Le compartiment est vide.</p>'}
  </details>`;
}

/* ---------- Un registre ---------- */
function make(cfg) {
  /* Dessin (commun)
     p : { recipes: [{ id, ic, name, effect, diff, time, portions, steps, ingr: [{ ic, n, q, have: 'inv'|'tick'|'' }], ready, known }], pantry? }
     nav : { pf: 'all' | 'ready', recipe: id | null } */
  function haveCount(r) { return (r.ingr || []).filter(i => i.have).length; }
  function card(r, gm) {
    const k = r.known || gm, n = (r.ingr || []).length;
    return `<button class="cx-card pt-card${r.known ? '' : ' unknown'}${r.ready ? ' ready' : ''}" data-recipe="${esc(r.id)}">
      <span class="cx-ic">${k ? esc(r.ic || cfg.ic) : cfg.ic}</span>
      <span class="cx-txt"><b>${k ? esc(r.name) : '???'}</b>${k ? `<small>${esc(r.effect)}</small>` : '<small>Recette inconnue</small>'}</span>
      ${k ? `<small class="cx-roll">${r.ready ? cfg.ready : `🧺 ${haveCount(r)}/${n} ingrédient${n > 1 ? 's' : ''}`} · ${esc(DIFFS[r.diff] || r.diff)}${cfg.portions && r.portions ? ` · 🍽️ ${esc(r.portions)}` : ''}</small>` : ''}
    </button>`;
  }
  function draw(p, nav, { gm = false, editor = false } = {}) {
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
          <span class="tb-hint">Clic sur une recette : la révéler, la modifier, ranger ses ingrédients…</span>
        </div>` : ''}
      <p class="tb-hint pt-rules">${esc(cfg.rules)}</p>
      ${Array.isArray(p.pantry) ? drawPantry(p.pantry, editor) : ''}
      <div class="tb-body"><div class="cx-grid">${shown.map(x => card(x, gm)).join('')}</div>
        ${shown.length ? '' : `<p class="tb-empty">${nav.pf === 'ready' ? cfg.noneReady : 'Aucune recette pour l’instant.'}</p>`}</div>
    </div>`;
  }
  function drawRecipe(r, gm) {
    const ing = (r.ingr || []).map((i, k) => `<li class="pt-ing${i.have ? ' ok' : ''}">
        <label><input type="checkbox" data-ptick="${k}" ${i.have ? 'checked' : ''} ${i.have === 'inv' ? 'disabled' : ''}>
        <span class="pt-ic">${esc(i.ic)}</span> ${esc(i.n)}${i.q > 1 ? ` <b>×${i.q}</b>` : ''}</label>
        ${i.have === 'inv' ? '<small>🎒 déjà dans le sac, les poches ou la Tuppermagie</small>' : ''}</li>`).join('');
    return `<div class="tb tb-one">
      <button class="tb-back" data-pt="back">‹ ${cfg.book}</button>
      <div class="cx-page pt-page" data-recipe-page="${esc(r.id)}">
        <div class="cx-head"><span class="cx-big">${esc(r.ic || cfg.ic)}</span><div><h3>${esc(r.name)}</h3><p class="cx-formula">${esc(r.effect)}</p></div></div>
        <p class="cx-rollbig">${cfg.roll} · seuil ${esc(String(r.diff))}${r.time ? ` <span class="tb-meta">· ⏳ ${esc(r.time)}</span>` : ''}${cfg.portions && r.portions ? ` <span class="tb-meta">· 🍽️ ${esc(r.portions)}</span>` : ''}</p>
        <div class="pt-sub">Ingrédients ${gm ? '' : '<small>(coche ceux que tu as)</small>'}</div>
        <ul class="pt-ings">${ing}</ul>
        ${r.ready ? `<p class="pt-ready">${cfg.readyBig}</p>` : ''}
        ${r.steps ? `<div class="pt-sub">Préparation</div><p class="cx-effect pt-steps">${esc(r.steps)}</p>` : ''}
      </div>
    </div>`;
  }
  function drawEdit(r) {
    const opt = (v, l, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(l)}</option>`;
    return `<div class="tb tb-one">
      <button class="tb-back" data-pt="back">‹ ${cfg.book}</button>
      <div class="tb-sheet cx-edit">
        <div class="tb-info tb-form">
          <label class="tb-known"><input type="checkbox" data-pt="known" ${r.known ? 'checked' : ''}> Révélée aux joueurs</label>
          <div class="cx-row">
            <label style="flex:0 0 70px">Icône <input data-pt-edit="ic" value="${esc(r.ic)}" maxlength="8"></label>
            <label>Nom <input data-pt-edit="name" value="${esc(r.name)}" maxlength="60"></label>
          </div>
          <label>Effet <input data-pt-edit="effect" value="${esc(r.effect)}" maxlength="200"></label>
          <div class="cx-row">
            <label>${cfg.diffLabel} <select data-pt-edit="diff">${Object.entries(DIFFS).map(([k, l]) => opt(k, l, r.diff)).join('')}</select></label>
            <label>Temps <input data-pt-edit="time" value="${esc(r.time)}" maxlength="40"></label>
            ${cfg.portions ? `<label>Portions <input data-pt-edit="portions" value="${esc(r.portions || '')}" maxlength="20"></label>` : ''}
          </div>
          <label>Ingrédients (un par ligne : emoji, nom, ×quantité) <textarea data-pt-edit="ingr" rows="4">${esc(ingrText(r.ingr))}</textarea></label>
          <label>Préparation <textarea data-pt-edit="steps" rows="3" maxlength="600">${esc(r.steps)}</textarea></label>
          <button class="danger" data-pt="remove">Retirer du registre</button>
        </div>
        <div class="tb-info tb-form">
          <b>🥡 Ingrédients et 🎒 Sac magique</b>
          <p class="tb-hint">Range un ingrédient trouvé dans le compartiment à ingrédients de la Tuppermagie (hors du sac) : les joueurs le voient coché d’office dans la recette.</p>
          ${(r.ingr || []).map((i, k) => `<button class="pt-bag" data-pt="pan-ing" data-k="${k}">+ ${esc(i.ic)} ${esc(i.n)}</button>`).join('')}
          <button class="pt-bag primary" data-pt="bag-potion">+ ${esc(r.ic || cfg.ic)} ${cfg.product} ${esc(r.name)}${cfg.portions ? ` (${portionsOf(r)})` : ''}</button>
          <p class="tb-hint">${cfg.productHint}</p>
        </div>
      </div>
    </div>`;
  }

  /* Téléphone : seulement le dessin */
  if (H.viewer) return { draw };

  /* Côté MJ */
  function st() {
    const s = H.state;
    if (!s[cfg.key] || typeof s[cfg.key] !== 'object') s[cfg.key] = {};
    const t = s[cfg.key];
    for (const k of ['known', 'edits', 'removed']) if (!t[k] || typeof t[k] !== 'object') t[k] = {};
    if (!Array.isArray(t.added)) t.added = [];
    return t;
  }
  function recipes() {
    const t = st();
    const base = cfg.list.filter(r => !t.removed[r.id]).map(r => ({ ...r, ...(t.edits[r.id] || {}) }));
    return [...base, ...t.added.filter(r => !t.removed[r.id])].map(r => ({ ...r, known: !!t.known[r.id] }));
  }
  const exists = id => recipes().some(r => r.id === id);
  function withHave(r, stk, ticks) {
    const t = ticks && Array.isArray(ticks[r.id]) ? ticks[r.id] : [];
    const ingr = (r.ingr || []).map((i, k) => ({ ...i, have: owned(stk, i) ? 'inv' : t[k] ? 'tick' : '' }));
    return { ...r, ingr, ready: ingr.length > 0 && ingr.every(i => i.have) };
  }
  // Ce qui part vers un téléphone (rien sur les recettes pas encore révélées) ; null si le registre est caché.
  function pub(pj, ticks) {
    const t = st(); if (!t.open) return null;
    const stk = stock(pj);
    const out = { recipes: recipes().map(r => r.known ? withHave(r, stk, ticks) : { id: r.id, known: false }) };
    if (cfg.pantry) out.pantry = pantryList().filter(i => i.q > 0);
    return out;
  }
  function forGM() {
    const out = { recipes: recipes().map(r => ({ ...r, ingr: r.ingr.map(i => ({ ...i, have: '' })) })) };
    if (cfg.pantry) out.pantry = pantryList();
    return out;
  }
  function edit(id, patch) {
    const t = st(), a = t.added.find(r => r.id === id);
    if (a) Object.assign(a, patch); else t.edits[id] = { ...(t.edits[id] || {}), ...patch };
  }
  function gmClick(e, nav, redraw) {
    const t = st();
    const pb = e.target.closest('[data-pan]');
    if (pb) {
      const v = pb.dataset.pan;
      if (v === 'basket') { const got = basket(); if (got) { H.save(); flashTxt(pb, '✓ ' + got); } return true; }
      if (pantryAdd(pb.dataset.k, v === '+' ? 1 : -1)) { H.save(); redraw(); }
      return true;
    }
    const f = e.target.closest('[data-pf]'); if (f) { nav.pf = f.dataset.pf; nav.recipe = null; redraw(); return true; }
    const c = e.target.closest('[data-recipe]'); if (c) { nav.recipe = c.dataset.recipe; redraw(); return true; }
    const b = e.target.closest('[data-pt]'); if (!b) return false;
    const act = b.dataset.pt, r = nav.recipe ? recipes().find(x => x.id === nav.recipe) : null;
    if (act === 'back') nav.recipe = null;
    else if (act === 'known') { if (b.checked) t.known[nav.recipe] = true; else delete t.known[nav.recipe]; H.save(); }
    else if (act === 'add') { const x = { id: 'a-' + uid(), ic: cfg.ic, name: cfg.fresh, effect: '', diff: 13, time: '', ingr: [], steps: '' }; if (cfg.portions) x.portions = '2'; t.added.push(x); nav.recipe = x.id; H.save(); }
    else if (act === 'reveal-all') { for (const x of recipes()) t.known[x.id] = true; H.save(); }
    else if (act === 'hide-all') { if (!confirm('Cacher toutes les recettes aux joueurs ?')) return true; t.known = {}; H.save(); }
    else if (act === 'remove') {
      if (!confirm('Retirer cette recette du registre ?')) return true;
      const id = nav.recipe; t.removed[id] = true; delete t.known[id]; t.added = t.added.filter(x => x.id !== id); nav.recipe = null; H.save();
    } else if (act === 'open') { t.open = !t.open; H.save(); }
    else if (act === 'pan-ing' && r) { const i = r.ingr[+b.dataset.k]; if (i && pantryAdd(i.n, 1, i.ic)) { H.save(); flashTxt(b, '✓ Rangé dans la Tuppermagie'); } return true; }
    else if (act === 'bag-potion' && r) {
      const item = cfg.portions ? { name: r.name, kind: 'food', desc: r.effect, qty: portionsOf(r) } : { name: r.name, kind: 'potion', desc: r.effect };
      if (toBag(item)) { H.save(); flashTxt(b, '✓ Rangé dans le sac'); }
      return true;
    }
    else return false;
    redraw(); return true;
  }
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
    if (!book[cfg.tickKey] || typeof book[cfg.tickKey] !== 'object') book[cfg.tickKey] = {};
    const a = Array.isArray(book[cfg.tickKey][recipe]) ? book[cfg.tickKey][recipe] : (book[cfg.tickKey][recipe] = []);
    a[k] = !!v; return true;
  }
  return { draw, public: pub, forGM, isOpen: () => !!st().open, exists, gmClick, gmInput, tick, parseIngr, tickKey: cfg.tickKey };
}

/* ---------- Commun côté MJ : stock, compartiment, sac ---------- */
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
function pantry() {
  const n = H.state.notebook; if (!n) return null;
  if (!n.pantry || typeof n.pantry !== 'object') n.pantry = {};
  if (!n.pantry.items || typeof n.pantry.items !== 'object') n.pantry.items = {};
  return n.pantry;
}
function pantryList() {
  const p = pantry(), items = p ? p.items : {};
  const known = INGREDIENTS.map(i => ({ ...i, q: Math.max(0, +items[i.n] || 0) }));
  const extra = Object.keys(items).filter(k => !INGREDIENTS.some(i => i.n === k) && +items[k] > 0).map(k => ({ ic: '🌿', n: k, fam: 'histoire', where: '', q: +items[k] }));
  return [...known, ...extra];
}
function pantryAdd(name, d) {
  const p = pantry(); if (!p) { alert('Crée d’abord les fiches PJ dans le 📖 Carnet.'); return false; }
  const ref = INGREDIENTS.find(i => norm(i.n) === norm(name));
  const k = ref ? ref.n : String(name || '').slice(0, 50); if (!k) return false;
  const q = Math.max(0, Math.min(999, (+p.items[k] || 0) + d));
  if (q) p.items[k] = q; else delete p.items[k];
  return true;
}
/* Panier de la semaine : 3 ingrédients de base, au hasard parmi ceux qui manquent le plus. */
function basket() {
  const p = pantry(); if (!p) { alert('Crée d’abord les fiches PJ dans le 📖 Carnet.'); return ''; }
  const base = INGREDIENTS.filter(i => i.fam === 'base');
  const got = [];
  for (let k = 0; k < BASKET; k++) {
    const min = Math.min(...base.map(i => +p.items[i.n] || 0));
    const low = base.filter(i => (+p.items[i.n] || 0) === min);
    const i = low[Math.floor(Math.random() * low.length)];
    p.items[i.n] = (+p.items[i.n] || 0) + 1; got.push(i.ic);
  }
  return got.join(' ');
}
/* Ce que le PJ a sur lui, dans le sac du groupe ou dans le compartiment : nom normalisé → quantité. */
function stock(pj) {
  const n = H.state.notebook, out = [];
  const sh = n && Array.isArray(n.sheets) ? n.sheets.find(c => c && c.id === pj) : null;
  const add = x => { if (x && x.name) out.push([norm(x.name), +x.qty || 1]); };
  if (sh && Array.isArray(sh.pockets)) sh.pockets.forEach(add);
  if (n && n.bag && Array.isArray(n.bag.items)) n.bag.items.forEach(add);
  if (n && n.pantry && n.pantry.items) for (const [k, q] of Object.entries(n.pantry.items)) if (+q > 0) out.push([norm(k), +q]);
  return out;
}
function owned(stk, ing) {
  const k = norm(ing.n); if (!k) return false;
  const q = stk.filter(([n]) => n === k || (n.length >= 4 && k.includes(n)) || (k.length >= 4 && n.includes(k))).reduce((a, [, v]) => a + v, 0);
  return q >= (ing.q || 1);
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
function flashTxt(b, msg) { b.classList.add('done'); const txt = b.textContent; b.textContent = msg; setTimeout(() => { b.textContent = txt; b.classList.remove('done'); }, 1100); }

window.HSM_potions = make(CFG.potions);
window.HSM_cuisine = make(CFG.cuisine);
if (!H.viewer) window.HSM_pantry = { list: pantryList, add: pantryAdd, basket, INGREDIENTS };
})();
