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
  ['cuisine', 'Cuisine magique', '🍲'], ['botanique', 'Botanique', '🌿'], ['astronomie', 'Astronomie', '🔭'], ['vol', 'Vol sur balai', '🧹'],
].map(([id, n, ic]) => ({ id, n, ic }));
const courseOf = id => COURSES.find(c => c.id === id) || { id, n: id || 'Autre', ic: '🪄' };
const STATS = { int: 'INT', cha: 'CHA', agi: 'AGI', vol: 'VOL' };
const DIFFS = { 10: 'Facile 10', 13: 'Moyen 13', 16: 'Difficile 16' };

/* Sorts de départ. lvl : niveau à partir duquel un PJ peut l'apprendre. */
const SPELLS = [
  ['lucerna', 'sortileges', 'Lucerna', 'Lucerna !', 'int', 10, 0, 'La pointe de la baguette éclaire comme une lanterne pendant toute la scène.'],
  ['levitas', 'sortileges', 'Lévitation', 'Levitas !', 'int', 13, 0, 'Soulève un objet (jusqu’à la taille d’un sac) et le déplace lentement pendant la scène.'],
  ['desarmo', 'sortileges', 'Désarmement', 'Desarmo !', 'agi', 13, 2, 'Fait sauter la baguette ou l’objet tenu par la cible, qui atterrit à 3 mètres.'],
  ['terra-firma', 'sortileges', 'Terre Ferme', 'Terra Firma !', 'vol', 13, 2, 'Colle les pieds de la cible au sol pendant 1 tour (état Collé).'],
  ['etincelle', 'defense', 'Étincelle', 'Scintilla !', 'int', 10, 0, 'Petit éclair offensif : 1d6 dégâts.'],
  ['edelweiss', 'defense', 'Bouclier d’Edelweiss', 'Edelweiss Scutum !', 'vol', 13, 0, 'Un bouclier en pétales argentés : le prochain sort qui vous vise ce tour subit −3.'],
  ['glacier', 'defense', 'Souffle du Glacier', 'Glacies !', 'int', 13, 2, 'Gèle la cible pendant 1 tour (état Gelé) et inflige 1d4 dégâts.'],
  ['foehn', 'defense', 'Rafale de Foehn', 'Favonius !', 'agi', 13, 3, 'Un vent chaud repousse la cible de 5 mètres et la déséquilibre (état Déséquilibré).'],
  ['mutatio', 'metamorphose', 'Petite métamorphose', 'Mutatio Minor !', 'int', 13, 0, 'Change un petit objet en un autre de même taille, jusqu’à la fin de la scène.'],
  ['caprinus', 'metamorphose', 'Cornes de chamois', 'Caprinus !', 'cha', 13, 2, 'Fait pousser des cornes de chamois à la cible : −1 à ses jets de CHA pendant la scène.'],
  ['marmotte', 'metamorphose', 'Forme de marmotte', 'Marmota !', 'vol', 16, 4, 'Le lanceur devient une marmotte pendant 1 tour : il passe partout et personne ne le remarque.'],
  ['memoria', 'histoire', 'Écho du passé', 'Memoria Loci !', 'int', 13, 2, 'Fait apparaître un souvenir du lieu (une scène du passé, en sépia) pendant quelques instants.'],
  ['flux', 'histoire', 'Lecture des flux', 'Fluxus Lege !', 'vol', 13, 3, 'Sent lequel des sept flux coule ici, et s’il a été troublé.'],
  ['sceau', 'droit', 'Sceau fédéral', 'Sigillum !', 'int', 13, 2, 'Scelle une porte, un coffre ou une lettre : seul le lanceur peut l’ouvrir avant la fin du jour.'],
  ['serment', 'droit', 'Serment', 'Jura !', 'cha', 16, 4, 'La cible doit répondre sans mentir à une seule question.'],
  ['apaisement', 'soins', 'Apaisement', 'Placida !', 'cha', 13, 0, 'Calme une créature agitée. Sur 16 ou plus, elle s’endort (état Endormi).'],
  ['langue-betes', 'soins', 'Langue des bêtes', 'Bestia Loquere !', 'cha', 13, 2, 'Comprendre un animal et se faire comprendre de lui pendant la scène.'],
  ['rechauffe', 'cuisine', 'Réchauffe', 'Calefacio !', 'int', 10, 0, 'Réchauffe un plat ou un allié transi : il récupère 1d4 PV (une fois par scène et par personne).'],
  ['fondue', 'cuisine', 'Fondue collante', 'Caseus Liquidus !', 'agi', 13, 2, 'Une flaque de fromage fondu au sol : qui marche dedans est Collé pendant 1 tour.'],
  ['croissance', 'botanique', 'Croissance', 'Cresce !', 'vol', 13, 2, 'Fait pousser une plante en quelques secondes ; ses lianes peuvent entraver une cible (état Collé).'],
  ['carte-ciel', 'astronomie', 'Carte du ciel', 'Stellae Monstra !', 'int', 10, 0, 'Montre le nord et l’heure exacte, même sous terre ou par temps couvert.'],
  ['appel-balai', 'vol', 'Appel du balai', 'Accurre Scopa !', 'agi', 10, 0, 'Le balai du lanceur vole jusqu’à sa main s’il est à portée de vue.'],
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
    ${k ? `<small class="cx-roll">${esc(roll(s))}${+s.lvl > 0 ? ` · Lv. ${+s.lvl}` : ''}</small>` : ''}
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
      <p class="tb-meta">${esc(co.n)}${+s.lvl > 0 ? ` · à partir du niveau ${+s.lvl}` : ''}</p>
      <p class="cx-rollbig">🎲 d20 + ${esc(STATS[s.stat] || '?')} · seuil ${esc(String(s.diff))}</p>
      <p class="cx-effect">${esc(s.effect)}</p>
      ${s.mine ? '<p class="cx-minebig">✨ Ce sort est dans ma fiche.</p>' : ''}
    </div>
  </div>`;
}
function drawEdit(s, sheets) {
  const opt = (v, l, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(l)}</option>`;
  const give = sheets.map(sh => `<label>${esc(sh.name || 'Sans nom')} <select data-cx-give="${esc(sh.id)}">${opt('', '— pas dans sa fiche —', sh.has)}${sh.slots.map((sl, i) => opt(String(i), `Emplacement ${i + 1}${+sl.lvl > 0 ? ` (Lv. ${+sl.lvl})` : ''}${sl.name ? ` : ${sl.name}` : ''}`, sh.has)).join('')}</select></label>`).join('');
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
          <label>Niveau <input type="number" min="0" max="10" data-cx-edit="lvl" value="${+s.lvl || 0}"></label>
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
  const f = el.dataset.cxEdit; edit(nav.spell, { [f]: f === 'diff' || f === 'lvl' ? +el.value || 0 : el.value }); H.save();
  return el.tagName === 'SELECT' ? 'redraw' : true;
}

window.HSM_codex = { draw, public: pub, forGM, sheetsFor, isOpen: () => !!st().open, gmClick, gmInput };
})();
