/* Remise à zéro de la partie (bouton « ↺ Remise à 0 » sous la bibliothèque).
   Pour tester une partie avec n'importe qui, puis revenir à l'état de départ.
   - Remis à zéro : tables et scènes posées, carton titre, fiches des PJ (PV, niveau, médailles,
     caractéristiques, maison, équipement, poches, nom et tête choisis), PV des PNJ (remis au max),
     sac magique, bureau d'évaluation (expertises en cours, médailles achetées, fée), cahiers des joueurs (manuels partagés, examens en cours, résultats d'examens, comportement), ce qui a été révélé (trombinoscope, codex, potions, stickers,
     plan), cases cochées et parties jouées de la Séance, événements cochés, horloge (lundi 07:45),
     propositions des téléphones. Les téléphones connectés redemandent leur personnage.
   - Gardé : scènes prêtes, textes de la Séance modifiés et séances ajoutées, intrigue et notes du
     Carnet, PNJ, bibliothèque (« + Images »), catalogue d'objets, sorts / recettes / stickers /
     personnes modifiés ou ajoutés par le MJ, emploi du temps et réglages de l'horloge, langue.
   - Option (cochée d'office) : télécharger une sauvegarde juste avant. C'est le seul moyen de
     revenir en arrière : la remise à zéro efface aussi l'historique ⌘Z.
   Ce qui n'est pas nommé ci-dessous est gardé tel quel : un nouveau module qui range de la
   progression de jeu dans H.state doit être ajouté à fresh(). */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer || !H.resetTo) return;
const $ = (s, el = document) => el.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));

// Noms de départ des PJ (fiches créées à la première ouverture, voir notebook.js).
const PJ_NAMES = { bjorn: 'Bjorn', 'björn': 'Bjorn', delia: 'Delia', laura: 'Laura' };
const nameKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();

function freshPj(c) {
  const key = nameKey(c.body || '') || nameKey(c.name);
  const name = PJ_NAMES[key] || (H.wardrobe && H.wardrobe.pjs[key] && H.wardrobe.pjs[key].name) || c.name || '';
  // Le reste (rôle, compétences, objet fétiche, emplacements de sorts…) est rempli par la fiche elle-même.
  const out = { id: c.id, name, kind: 'PJ', house: '', player: c.player || '', portrait: c.portrait || '',
    int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' };
  if (c.body) out.body = c.body;
  if (!PJ_NAMES[key]) { if (c.role != null) out.role = c.role; if (c.color != null) out.color = c.color; } // PJ ajouté par le MJ
  return out;
}

// Catalogues modifiables par le MJ : on garde ses modifications, on oublie ce qui a été révélé.
function keepEdits(t, keys) {
  if (!t || typeof t !== 'object') return undefined;
  const out = {};
  for (const k of keys) if (t[k] != null) out[k] = t[k];
  return out;
}

function fresh(old) {
  const st = clone(old);
  // Tables : plus aucun décor ni personnage posé.
  st.tables = null; st.current = null; st.scenes = {}; st.edit = 0; st.live = 0;
  // Carnet : fiches, sac, événements, Séance.
  const n = st.notebook;
  if (n && typeof n === 'object') {
    if (Array.isArray(n.sheets)) n.sheets = n.sheets.filter(Boolean).map(c => {
      if (c.kind === 'PJ') return freshPj(c);
      if (Number.isFinite(+c.hpMax)) c.hp = +c.hpMax; // PNJ : gardés, PV remis au max
      return c;
    });
    if (n.bag && typeof n.bag === 'object') n.bag = { cap: n.bag.cap, access: n.bag.access, items: [] };
    delete n.pantry; // compartiment à ingrédients de la Tuppermagie
    if (n.eco && typeof n.eco === 'object') n.eco = { commission: n.eco.commission }; // expertises, médailles achetées, fée
    if (Array.isArray(n.events)) n.events.forEach(e => { if (e) e.done = false; });
    if (n.session && typeof n.session === 'object') { n.session.checks = {}; n.session.played = {}; }
  }
  // Révélations.
  st.trombi = keepEdits(st.trombi, ['edits', 'removed', 'added']);
  st.codex = keepEdits(st.codex, ['edits', 'removed', 'added']);
  st.potions = keepEdits(st.potions, ['edits', 'removed', 'added']);
  st.cuisine = keepEdits(st.cuisine, ['edits', 'removed', 'added']);
  st.album = keepEdits(st.album, ['edits', 'removed', 'added', 'order']);
  delete st.plan;
  // École : on garde les manuels et examens modifiés, on oublie les partages, copies, notes, points et la répartition.
  if (st.ecole && typeof st.ecole === 'object') st.ecole = keepEdits({ man: st.ecole.man, tests: st.ecole.tests }, ['man', 'tests']);
  // Cahiers des joueurs et propositions des téléphones.
  delete st.cahiers;
  st.players = { open: false, pending: {} };
  // Horloge : retour au lundi 07:45 (emploi du temps et réglages gardés).
  if (st.clock && typeof st.clock === 'object') { delete st.clock.day; delete st.clock.min; delete st.clock.elapsed; delete st.clock.last; }
  for (const k of Object.keys(st)) if (st[k] === undefined) delete st[k];
  return st;
}

/* ---------- Bouton et confirmation ---------- */
const btn = document.createElement('button');
btn.id = 'btn-reset'; btn.textContent = '↺ Remise à 0';
btn.title = 'Remettre la partie à l’état de départ (après une partie de test)';
const foot = $('.side-foot'); if (foot) foot.appendChild(btn);

const dlg = document.createElement('dialog'); dlg.id = 'reset-dialog';
dlg.innerHTML = `<form method="dialog">
  <h3>Êtes-vous sûr de vouloir remettre à 0 ?</h3>
  <p class="live-help">La partie revient à son état de départ, comme avant la première séance.</p>
  <div class="rs-cols">
    <div><b>Remis à zéro</b><ul>
      <li>PV, niveaux, médailles et fiches des PJ (nom, tête, maison, équipement)</li>
      <li>Poches et sac magique</li>
      <li>Cahiers des joueurs, trombinoscope, codex, potions, stickers et plan révélés</li>
      <li>Manuels partagés, examens, résultats d’examens et comportement</li>
      <li>Cases cochées de la Séance et des événements</li>
      <li>Horloge (lundi 07:45), scènes posées sur les tables</li>
      <li>Téléphones : chaque joueur rechoisit son personnage</li>
    </ul></div>
    <div><b>Gardé</b><ul>
      <li>Scènes prêtes</li>
      <li>Textes de la Séance modifiés, intrigue et notes du Carnet, PNJ</li>
      <li>Bibliothèque, images ajoutées, catalogue d’objets</li>
      <li>Sorts, recettes, stickers et personnes modifiés ou ajoutés</li>
      <li>Chapitres de manuels et examens écrits ou modifiés</li>
      <li>Emploi du temps, langue</li>
    </ul></div>
  </div>
  <label class="rs-backup"><input type="checkbox" id="rs-backup" checked> Télécharger une sauvegarde avant (pour pouvoir revenir en arrière)</label>
  <p class="live-help">⌘Z ne pourra pas annuler la remise à zéro.</p>
  <menu><button value="cancel">Annuler</button><button value="reset" class="danger-btn">↺ Remettre à 0</button></menu>
</form>`;
document.body.appendChild(dlg);

btn.onclick = () => { $('#rs-backup', dlg).checked = true; dlg.returnValue = ''; dlg.showModal(); };
dlg.addEventListener('close', async () => {
  if (dlg.returnValue !== 'reset') return;
  if ($('#rs-backup', dlg).checked) {
    try { await H.downloadSave('avant-remise-a-zero'); }
    catch (e) { if (!confirm('La sauvegarde n’a pas pu être téléchargée. Remettre à 0 quand même ?')) return; }
  }
  H.resetTo(fresh(H.state));
});

window.HSM_reset = { fresh };
})();
