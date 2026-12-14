/* Codex des sorts : le grimoire du cahier magique, rangé par cours.
   - Le MJ ouvre l'onglet 📖 Codex de la fenêtre 📓 Cahiers : il montre ou cache le codex aux
     joueurs, révèle chaque sort quand il est appris en cours, modifie ou ajoute des sorts, et
     peut mettre un sort dans un emplacement de sort d'une fiche PJ (ce qui remplit la fiche).
   - Le joueur voit les sorts révélés (les autres restent « ??? » avec seulement leur cours) et
     ceux qui sont dans sa fiche sont marqués ✨.
   Liste de départ : SPELLS ci-dessous (à retoucher librement depuis la table).
   Ce que le MJ change est dans state.codex (enregistré avec la partie). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);

const COURSES = [
  ['sortileges', 'Sortilèges', '✨'], ['metamorphose', 'Métamorphose', '🦋'], ['defense', 'Défense contre les forces du mal', '🛡️'],
  ['histoire', 'Histoire de la magie', '📜'], ['droit', 'Droit magique', '⚖️'], ['soins', 'Soins aux créatures magiques', '🐾'],
  ['cuisine', 'Cuisine magique', '🍲'], ['potions', 'Potions', '⚗️'], ['hors', 'Hors programme', '🌀'], ['botanique', 'Botanique', '🌿'], ['astronomie', 'Astronomie', '🔭'], ['vol', 'Vol sur balai', '🧹'],
].map(([id, n, ic]) => ({ id, n, ic }));
const courseOf = id => COURSES.find(c => c.id === id) || { id, n: id || 'Autre', ic: '🪄' };
const STATS = { int: 'INT', cha: 'CHA', agi: 'AGI', vol: 'VOL' };
const DIFFS = { 10: 'Facile 10', 13: 'Moyen 13', 16: 'Difficile 16' };
const lv = v => String(+v || 0).replace('.', ','); // 1.5 → « 1,5 »

/* Sorts de départ. lvl : niveau à partir duquel un PJ peut l'apprendre (demi-niveaux : 1 à 5,
   un demi-niveau par certification, à Noël et aux Examens). 1re année 1-1,5 · 2e 2-2,5 · 3e 3-3,5 · 4e 4-4,5.
   Formules aux sonorités germaniques, alémaniques ou celtes. */
const SPELLS = [
  // 1re année
  ['lucerna', 'sortileges', 'Lumière', 'Lioht !', 'int', 10, 1, 'La pointe de la baguette éclaire comme une lanterne pendant toute la scène.'],
  ['levitas', 'sortileges', 'Lévitation', 'Lyfta !', 'int', 13, 1, 'Soulève un objet (jusqu’à la taille d’un sac) et le déplace lentement pendant la scène.'],
  ['sloz', 'sortileges', 'Déverrouillage', 'Sloz !', 'int', 13, 1.5, 'Ouvre une serrure simple, un tiroir ou un cadenas. Pas une porte scellée.'],
  ['etincelle', 'defense', 'Étincelle', 'Funko !', 'int', 10, 1, 'Petit éclair offensif : 1d6 dégâts (2d6 à partir du niveau 3).'],
  ['edelweiss', 'defense', 'Bouclier d’edelweiss', 'Edelschild !', 'vol', 13, 1, 'Un bouclier en pétales argentés : le prochain sort qui vous vise ce tour subit −3.'],
  ['memoria', 'histoire', 'Écho du passé', 'Cuimhne !', 'int', 13, 1.5, 'Fait apparaître un souvenir du lieu (une scène du passé, en sépia) pendant quelques instants.'],
  ['rechauffe', 'cuisine', 'Réchauffe', 'Glüeh !', 'int', 10, 1, 'Retire l’état Gelé d’un allié. Sur un plat de Björn : le plat rend 1 PV de plus.'],
  ['appel-balai', 'vol', 'Appel du balai', 'Bäse, chumm !', 'agi', 10, 1, 'Le balai du lanceur vole jusqu’à sa main s’il est à portée de vue.'],
  // 2e année
  ['desarmo', 'sortileges', 'Désarmement', 'Fortwerf !', 'agi', 13, 2, 'Fait sauter la baguette ou l’objet tenu par la cible, qui atterrit à 3 mètres.'],
  ['terra-firma', 'sortileges', 'Terre Ferme', 'Erdfast !', 'vol', 13, 2, 'Colle les pieds de la cible au sol pendant 1 tour (état Collé).'],
  ['snel', 'potions', 'Accélération', 'Snel !', 'int', 13, 2.5, 'Divise par deux le temps d’un brassage ou d’une cuisson.'],
  ['apaisement', 'soins', 'Apaisement', 'Suan !', 'cha', 13, 2, 'Calme une créature agitée. Sur 16 ou plus, elle s’endort (état Endormi).'],
  ['langue-betes', 'soins', 'Langue des bêtes', 'Dýramál !', 'cha', 13, 2.5, 'Comprendre un animal et se faire comprendre de lui pendant la scène.'],
  ['croissance', 'botanique', 'Croissance', 'Wahs !', 'vol', 13, 2.5, 'Une plante pousse en quelques secondes : une échelle, un pont de lianes, ou une haie qui bloque un couloir pendant 1 tour.'],
  ['mutatio', 'metamorphose', 'Petite métamorphose', 'Wandal !', 'int', 13, 2, 'Change un petit objet en un autre de même taille, jusqu’à la fin de la scène.'],
  ['caprinus', 'metamorphose', 'Cornes de chamois', 'Gamshorn !', 'cha', 13, 2.5, 'Fait pousser des cornes de chamois à la cible pendant la scène : elle rate tout jet pour mentir ou passer inaperçue.'],
  ['vogelruef', 'soins', 'Appel des nicheurs', 'Vogelruef !', 'cha', 13, 2, 'Appris des Veilleurs du village suspendu. Un oiseau de la forêt se pose sur l’épaule du lanceur : il le guide vers un lieu de la forêt qu’il nomme, ou le prévient d’un danger proche pendant la scène.'],
  ['federchleid', 'metamorphose', 'Plumage', 'Federchleid !', 'agi', 16, 2.5, 'Appris du mage du vent des Veilleurs. Des plumes couvrent les bras du lanceur pendant 1 tour : il plane depuis une hauteur sans dégâts, ou franchit d’un bond un vide de 5 mètres. Une plume reste accrochée à sa peau jusqu’au lendemain.'],
  // 3e année
  ['glacier', 'defense', 'Souffle du glacier', 'Gefrir !', 'int', 13, 3, 'Gèle la cible pendant 1 tour (état Gelé) et inflige 1d6 dégâts. Gelé 2 tours à partir du niveau 4.'],
  ['tilg', 'defense', 'Dissipation', 'Tilg !', 'vol', 13, 3.5, 'Met fin à un sort en cours : bouclier, lévitation, sceau, métamorphose.'],
  ['foehn', 'defense', 'Rafale de foehn', 'Föhnwint !', 'agi', 13, 3, 'Un vent chaud repousse la cible de 5 mètres et la déséquilibre (état Déséquilibré).'],
  ['flux', 'histoire', 'Lecture des flux', 'Sruth !', 'vol', 13, 3, 'Sent lequel des sept flux coule ici, et s’il a été troublé.'],
  ['twifalt', 'potions', 'Double dose', 'Twifalt !', 'int', 16, 3.5, 'Un brassage réussi donne une fiole de plus.'],
  ['sceau', 'droit', 'Sceau fédéral', 'Insigel !', 'int', 13, 3, 'Scelle une porte, un coffre ou une lettre : seul le lanceur peut l’ouvrir avant la fin du jour.'],
  ['serment', 'droit', 'Serment', 'Fír !', 'cha', 16, 3.5, 'La cible doit répondre sans mentir à une seule question. Elle sait qu’on l’a forcée.'],
  ['fondue', 'cuisine', 'Fondue collante', 'Chäsfluss !', 'agi', 13, 3.5, 'Une flaque de fromage fondu de 3 mètres : tous ceux qui y marchent sont Collés pendant 1 tour.'],
  ['nibul', 'hors', 'Brouillard du Léman', 'Nibul !', 'vol', 16, 3.5, 'Une nappe de brouillard de 5 mètres : tous sont Aveuglés pendant 1 tour. Idéal pour fuir.'],
  // 4e année
  ['lauina', 'sortileges', 'Avalanche', 'Lauina !', 'int', 16, 4.5, 'Une vague de neige : 2d6 dégâts et À terre pour tous ceux de la zone.'],
  ['steibock', 'defense', 'Gardien des Alpes', 'Steibock, wach !', 'vol', 16, 4.5, 'Un bouquetin d’argent protège le groupe pendant 1 tour : dégâts divisés par 2, et les créatures d’ombre reculent.'],
  ['marmotte', 'metamorphose', 'Forme de marmotte', 'Mungg !', 'vol', 16, 4, 'Le lanceur devient une marmotte pendant 10 minutes : il passe partout et personne ne le remarque.'],
  ['carte-ciel', 'astronomie', 'Carte du ciel', 'Sternwîs !', 'int', 10, 4, 'Montre le nord et l’heure exacte, même sous terre ou par temps couvert.'],
  ['leitstern', 'astronomie', 'Étoile du berger', 'Leitstern !', 'int', 16, 4.5, 'Une étoile guide le lanceur vers un lieu ou une personne qu’il nomme, pendant une heure.'],
].map(([id, course, name, formula, stat, diff, lvl, effect]) => ({ id: 'c-' + id, course, name, formula, stat, diff, lvl, effect }));

/* ---------- Dessin (commun) ----------
   c : { spells: [{ id, course, name, formula, stat, diff, lvl, effect, known, mine }] }
   nav : { cf: id du cours | 'all', spell: id | null } */
function roll(s) { return `${STATS[s.stat] || '?'} · ${DIFFS[s.diff] || s.diff}`; }
function card(s, gm) {
  const k = s.known || gm, co = courseOf(s.course);
  return `<button class="cx-card${s.known ? '' : ' unknown'}${s.mine ? ' mine' : ''}" data-spell="${esc(s.id)}">
    <span class="cx-ic">${co.ic}</span>
    <span class="cx-txt"><b>${k ? esc(s.name) : '???'}</b>${k ? `<i>${esc(s.formula)}</i>` : `<small>${esc(co.n)}</small>`}</span>
    ${k ? `<small class="cx-roll">${esc(roll(s))}${+s.lvl > 0 ? ` · Lv. ${lv(s.lvl)}` : ''}</small>` : ''}
    ${s.mine ? '<span class="cx-mine" title="Dans ma fiche">✨</span>' : ''}
  </button>`;
}
function draw(c, nav, { gm = false, editor = false, sheets = [] } = {}) {
  const spells = c.spells || [];
  const p = nav.spell ? spells.find(x => x.id === nav.spell) : null;
  if (p && (p.known || gm)) return editor ? drawEdit(p, sheets) : drawSpell(p);
  const used = COURSES.filter(co => spells.some(s => s.course === co.id));
  if (nav.cf !== 'all' && !used.some(co => co.id === nav.cf)) nav.cf = 'all';
  const count = l => gm ? `${l.filter(s => s.known).length}/${l.length}` : `${l.filter(s => s.known).length}`;
  const filters = `<button class="tb-f${nav.cf === 'all' ? ' on' : ''}" data-cf="all">Tous <small>${count(spells)}</small></button>` +
    used.map(co => `<button class="tb-f${nav.cf === co.id ? ' on' : ''}" data-cf="${co.id}" title="${esc(co.n)}">${co.ic} <small>${count(spells.filter(s => s.course === co.id))}</small></button>`).join('');
  const groups = (nav.cf === 'all' ? used : used.filter(co => co.id === nav.cf)).map(co => [co, spells.filter(s => s.course === co.id)]);
  const body = groups.map(([co, l]) => `<div class="tbk-group"><div class="tb-gh">${co.ic} ${esc(co.n)}</div><div class="cx-grid">${l.map(s => card(s, gm)).join('')}</div></div>`).join('');
  return `<div class="tb cx">
    <div class="tb-filters">${filters}</div>
    ${editor ? `<div class="tb-tools">
        <button data-cx="add">+ Sort</button>
        <button data-cx="reveal-all">Tout révéler</button>
        <button data-cx="hide-all">Tout cacher</button>
        <span class="tb-hint">Clic sur un sort : le révéler, le modifier, le mettre dans la fiche d’un PJ…</span>
      </div>` : ''}
    <div class="tb-body">${body || '<p class="tb-empty">Aucun sort pour l’instant.</p>'}</div>
  </div>`;
}
function drawSpell(s) {
  const co = courseOf(s.course);
  return `<div class="tb tb-one">
    <button class="tb-back" data-cx="back">‹ Codex</button>
    <div class="cx-page">
      <div class="cx-head"><span class="cx-big">${co.ic}</span><div><h3>${esc(s.name)}</h3><p class="cx-formula">${esc(s.formula)}</p></div></div>
      <p class="tb-meta">${esc(co.n)}${+s.lvl > 0 ? ` · à partir du niveau ${lv(s.lvl)}` : ''}</p>
      <p class="cx-rollbig">🎲 d20 + ${esc(STATS[s.stat] || '?')} · seuil ${esc(String(s.diff))}</p>
      <p class="cx-effect">${esc(s.effect)}</p>
      ${s.mine ? '<p class="cx-minebig">✨ Ce sort est dans ma fiche.</p>' : ''}
    </div>
  </div>`;
}
function drawEdit(s, sheets) {
  const opt = (v, l, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(l)}</option>`;
  const give = sheets.map(sh => `<label>${esc(sh.name || 'Sans nom')} <select data-cx-give="${esc(sh.id)}">${opt('', '— pas dans sa fiche —', sh.has)}${sh.slots.map((sl, i) => opt(String(i), `Emplacement ${i + 1}${+sl.lvl > 0 ? ` (Lv. ${lv(sl.lvl)})` : ''}${sl.name ? ` : ${sl.name}` : ''}`, sh.has)).join('')}</select></label>`).join('');
  return `<div class="tb tb-one">
    <button class="tb-back" data-cx="back">‹ Codex</button>
    <div class="tb-sheet cx-edit">
      <div class="tb-info tb-form">
        <label class="tb-known"><input type="checkbox" data-cx="known" ${s.known ? 'checked' : ''}> Révélé aux joueurs</label>
        <label>Nom <input data-cx-edit="name" value="${esc(s.name)}" maxlength="60"></label>
        <label>Formule <input data-cx-edit="formula" value="${esc(s.formula)}" maxlength="60"></label>
        <label>Cours <select data-cx-edit="course">${COURSES.map(co => opt(co.id, co.n, s.course)).join('')}</select></label>
        <div class="cx-row">
          <label>Stat du jet <select data-cx-edit="stat">${Object.entries(STATS).map(([k, l]) => opt(k, l, s.stat)).join('')}</select></label>
          <label>Seuil <select data-cx-edit="diff">${Object.entries(DIFFS).map(([k, l]) => opt(k, l, s.diff)).join('')}</select></label>
          <label>Niveau <input type="number" min="0" max="10" step="0.5" data-cx-edit="lvl" value="${+s.lvl || 0}"></label>
        </div>
        <label>Effet (vu par les joueurs) <textarea data-cx-edit="effect" rows="3" maxlength="400">${esc(s.effect)}</textarea></label>
        <button class="danger" data-cx="remove">Retirer du codex</button>
      </div>
      <div class="tb-info tb-form">
        <b>Dans la fiche d’un PJ</b>
        <p class="tb-hint">Choisis l’emplacement de sort : la fiche prend le nom et l’effet du sort. Il apparaît au joueur quand l’emplacement est débloqué (niveau atteint ou case « ouvert » du Carnet).</p>
        ${give || '<p class="tb-hint">Pas encore de fiche PJ dans le 📖 Carnet.</p>'}
      </div>
    </div>
  </div>`;
}

/* ==================== Téléphone : seulement le dessin ==================== */
if (H.viewer) { window.HSM_codex = { draw }; return; }

/* ==================== Côté MJ ==================== */
function st() {
  const s = H.state;
  if (!s.codex || typeof s.codex !== 'object') s.codex = {};
  const t = s.codex;
  for (const k of ['known', 'edits', 'removed']) if (!t[k] || typeof t[k] !== 'object') t[k] = {};
  if (!Array.isArray(t.added)) t.added = [];
  return t;
}
function spells() {
  const t = st();
  const base = SPELLS.filter(p => !t.removed[p.id]).map(p => ({ ...p, ...(t.edits[p.id] || {}) }));
  return [...base, ...t.added.filter(p => !t.removed[p.id])].map(p => ({ ...p, known: !!t.known[p.id] }));
}
function pjSheets() { const n = H.state.notebook; return n && Array.isArray(n.sheets) ? n.sheets.filter(c => c && c.kind === 'PJ' && Array.isArray(c.slots)) : []; }
const slotText = s => `${s.formula ? s.formula + ' ' : ''}${s.effect} (🎲 ${STATS[s.stat] || '?'} ${s.diff})`;
function mineFor(pj) {
  const sh = pjSheets().find(c => c.id === pj); if (!sh) return new Set();
  return new Set(sh.slots.filter(sl => sl && sl.codex && (sl.open || (+sl.lvl > 0 && (+sh.level || 1) >= +sl.lvl))).map(sl => sl.codex));
}
// Ce qui part vers un téléphone (rien sur les sorts pas encore révélés) ; null si le codex est caché.
function pub(pj) {
  const t = st(); if (!t.open) return null;
  const mine = mineFor(pj);
  return { spells: spells().map(s => s.known || mine.has(s.id)
    ? { id: s.id, course: s.course, name: s.name, formula: s.formula, stat: s.stat, diff: s.diff, lvl: s.lvl, effect: s.effect, known: true, mine: mine.has(s.id) }
    : { id: s.id, course: s.course, known: false }) };
}
function forGM(pj) { const mine = pj ? mineFor(pj) : new Set(); return { spells: spells().map(s => ({ ...s, mine: mine.has(s.id) })) }; }
function edit(id, patch) {
  const t = st(), a = t.added.find(p => p.id === id);
  if (a) Object.assign(a, patch); else t.edits[id] = { ...(t.edits[id] || {}), ...patch };
  // un sort déjà dans des fiches : la fiche suit
  const s = spells().find(x => x.id === id);
  if (s) for (const sh of pjSheets()) for (const sl of sh.slots) if (sl && sl.codex === id) { sl.name = s.name; sl.desc = slotText(s); }
}
function sheetsFor(id) { return pjSheets().map(sh => ({ id: sh.id, name: sh.name, slots: sh.slots, has: String(sh.slots.findIndex(sl => sl && sl.codex === id)).replace('-1', '') })); }
function give(spellId, pj, idx) {
  const sh = pjSheets().find(c => c.id === pj); if (!sh) return;
  for (const sl of sh.slots) if (sl && sl.codex === spellId) { sl.codex = null; sl.name = ''; sl.desc = ''; }
  const s = spells().find(x => x.id === spellId), sl = sh.slots[+idx];
  if (s && sl && idx !== '') { sl.codex = s.id; sl.name = s.name; sl.desc = slotText(s); }
  if (window.HSM_nb) window.HSM_nb.render();
}

function gmClick(e, nav, redraw) {
  const t = st();
  const f = e.target.closest('[data-cf]'); if (f) { nav.cf = f.dataset.cf; nav.spell = null; redraw(); return true; }
  const c = e.target.closest('[data-spell]'); if (c) { nav.spell = c.dataset.spell; redraw(); return true; }
  const b = e.target.closest('[data-cx]'); if (!b) return false;
  const act = b.dataset.cx, shown = () => spells().filter(s => nav.cf === 'all' || s.course === nav.cf);
  if (act === 'back') nav.spell = null;
  else if (act === 'known') { if (b.checked) t.known[nav.spell] = true; else delete t.known[nav.spell]; H.save(); }
  else if (act === 'add') { const s = { id: 'a-' + uid(), course: nav.cf !== 'all' ? nav.cf : 'sortileges', name: 'Nouveau sort', formula: '', stat: 'int', diff: 13, lvl: 0, effect: '' }; t.added.push(s); nav.spell = s.id; H.save(); }
  else if (act === 'reveal-all') { for (const s of shown()) t.known[s.id] = true; H.save(); }
  else if (act === 'hide-all') { if (!confirm('Cacher ces sorts aux joueurs ?')) return true; for (const s of shown()) delete t.known[s.id]; H.save(); }
  else if (act === 'remove') {
    if (!confirm('Retirer ce sort du codex ?')) return true;
    const id = nav.spell; for (const sh of pjSheets()) if (sh.slots.some(sl => sl && sl.codex === id)) give(id, sh.id, '');
    t.removed[id] = true; delete t.known[id]; t.added = t.added.filter(p => p.id !== id); nav.spell = null; H.save();
  } else if (act === 'open') { t.open = !t.open; H.save(); }
  else return false;
  redraw(); return true;
}
function gmInput(e, nav) {
  const g = e.target.closest('[data-cx-give]');
  if (g && nav.spell) { if (e.type === 'change') { give(nav.spell, g.dataset.cxGive, g.value); H.save(); return 'redraw'; } return true; }
  const el = e.target.closest('[data-cx-edit]'); if (!el || !nav.spell) return false;
  const f = el.dataset.cxEdit; edit(nav.spell, { [f]: f === 'diff' ? +el.value || 0 : f === 'lvl' ? Math.round((+el.value || 0) * 2) / 2 : el.value }); H.save();
  return el.tagName === 'SELECT' ? 'redraw' : true;
}

window.HSM_codex = { draw, public: pub, forGM, sheetsFor, isOpen: () => !!st().open, gmClick, gmInput };
})();
