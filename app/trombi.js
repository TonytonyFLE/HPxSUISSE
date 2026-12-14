/* Trombinoscope : les têtes et les noms des élèves (trio rival compris), des profs et du staff.
   Il s'affiche dans le cahier magique (section « Références »), une fois le cahier donné.
   - Le MJ ouvre l'onglet 👥 Trombinoscope de la fenêtre 📓 Cahiers : il montre ou cache le
     trombinoscope aux joueurs, révèle chaque personne au moment de la rencontre, modifie
     nom, maison, année, rôle, description et image, et ajoute de nouveaux profs ou élèves.
   - Le joueur voit les personnes révélées (les autres restent des « ? ») et peut écrire
     ses propres notes sur chacune (rangées dans son cahier).
   Liste de départ : les élèves de la garde-robe (assets/wardrobe.js) et le staff ci-dessous.
   Tout ce que le MJ change est dans state.trombi (enregistré avec la partie).
   Pour ajouter un prof plus tard : bouton « + Prof » dans l'onglet, ou une ligne dans STAFF. */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeSrc = s => (typeof s === 'string' && (/^(data:image\/|blob:)/.test(s) || /^assets\/[\w\-./]+$/.test(s))) ? s : '';
const uid = () => Math.random().toString(36).slice(2, 10);

const HOUSES = ['Schmitelingrrr', 'Zurichatt', 'Pescolupi', 'Barryland'];
const KINDS = { eleve: 'Élèves', prof: 'Profs et staff', fantome: 'Fantômes' };

/* Staff de départ (une image par personne, prise dans la bibliothèque). */
const STAFF = [
  { id: 'directrice', name: 'Professeure Hortense Grison', role: 'Directrice de l’école', img: 's-hortense-grison-01' },
  { id: 'prof-sortileges', name: 'Professeure Elsbeth Ammann', role: 'Sortilèges', img: 's-elsbeth-ammann-01' },
  { id: 'prof-defense', name: 'Professeur Gian-Reto Tscharner', role: 'Défense contre les forces du mal', img: 's-gian-reto-tscharner-01' },
  { id: 'prof-histoire', name: 'Professeur Albert Meylan', role: 'Histoire de la magie', img: 's-albert-meylan-01' },
  { id: 'prof-potions', name: 'Professeure Hélène Dufaux', role: 'Potions', img: 's-helene-dufaux-01' },
  { id: 'prof-metamorphose', name: 'Professeur Konstantin Weibel', role: 'Métamorphose', img: 's-konstantin-weibel-01' },
  { id: 'prof-soins', name: 'Professeur Ruedi Gisler', role: 'Soins aux créatures magiques', img: 's-ruedi-gisler-01' },
  { id: 'prof-botanique', name: 'Professeure Annemarie Bärtschi', role: 'Botanique', img: 's-annemarie-bartschi-01' },
  { id: 'prof-droit', name: 'Maître Frédéric Ducommun', role: 'Droit magique', img: 's-frederic-ducommun-01' },
  { id: 'prof-astronomie', name: 'Professeure Selma Ochsner', role: 'Astronomie', img: 's-selma-ochsner-01' },
  { id: 'prof-vol', name: 'Coach Nadia Imboden', role: 'Vol sur balai', img: 's-nadia-imboden-01' },
  { id: 'cuisinier', name: 'Chef Ottavio Lurati', role: 'Cuisine magique', img: 's-ottavio-lurati-01' },
  { id: 'infirmiere', name: 'Schwester Margrit Hauser', role: 'Infirmerie', img: 's-margrit-hauser-01' },
  { id: 'bibliothecaire', name: 'Monsieur Pius Zgraggen', role: 'Bibliothèque', img: 's-pius-zgraggen-01' },
  { id: 'concierge', name: 'Herr Beat Furrer', role: 'Concierge et intendance', img: 's-beat-furrer-01' },
];
/* Fantômes informateurs des paliers (deux par palier), planche « Fantômes des paliers ». */
const GHOSTS = [
  { id: 'ulrich', name: 'Ulrich von Tobel', role: 'Palier de l’étage 1', desc: 'Mercenaire bernois mort en 1515. Vantard : il triple tous les chiffres. Se fait appeler « Capitaine ».', img: 's-fantomes-des-paliers-01' },
  { id: 'adelheid', name: 'Frau Adelheid Wyss', role: 'Palier de l’étage 1', desc: 'Intendante de l’école en 1890. Commère scandalisée de tout : un ragot contre un ragot.', img: 's-fantomes-des-paliers-02' },
  { id: 'fridolin', name: 'Fridolin Blatter', role: 'Palier de l’étage 2', desc: 'Moniteur de ski mort en 1924. Hyperactif, toujours essoufflé, il parle trop vite.', img: 's-fantomes-des-paliers-03' },
  { id: 'ailis', name: 'Dame Ailis Mac Ruairí', role: 'Palier de l’étage 2', desc: 'Harpiste écossaise de passage en 1760. Tragique : elle pleure et répond en vers.', img: 's-fantomes-des-paliers-04' },
  { id: 'gottlieb', name: 'Gottlieb Zurbriggen', role: 'Palier des caves', desc: 'Affineur de fromage mort en 1953. Paranoïaque : il chuchote des complots.', img: 's-fantomes-des-paliers-05' },
  { id: 'seppi', name: 'Seppi', role: 'Palier des caves', desc: 'Petit ramoneur mort en 1871, à 10 ans. Farceur : il ment une fois sur deux.', img: 's-fantomes-des-paliers-06' },
];
/* Noms des figurants (dans l'ordre des planches, de gauche à droite). Modifiables par le MJ. */
const FIG_NAMES = {
  fig1a: 'Lena Baumann', fig1b: 'Nico Steiner', fig1c: 'Mia Keller', fig1d: 'Elias Brunner',
  fig2a: 'Gian Casutt', fig2b: 'Zoé Perret', fig2c: 'Noa Kälin', fig2d: 'Lara Widmer',
  fig3a: 'Inès Chappuis', fig3b: 'Simon Roth', fig3c: 'Amina Diallo', fig3d: 'Lukas Frei',
  fig4a: 'Selina Huber', fig4b: 'Dario Bianchi', fig4c: 'Yasmin Haddad', fig4d: 'Leon Schmid',
  fig5a: 'Morwen Sutter', fig5b: 'Reto Caduff', fig5c: 'Jade Monnier', fig5d: 'Marco Pedrazzini',
  fig6a: 'Tim Zbinden', fig6b: 'Nora Aebi', fig6c: 'Valentin Rey', fig6d: 'Céline Bovet',
  fig7a: 'Robin Kunz', fig7b: 'Sara Gerber', fig7c: 'Yanis Mercier', fig7d: 'Lea Imhof',
};

function defaults() {
  const out = [];
  const W = H.wardrobe || { pjs: {} };
  for (const [k, p] of Object.entries(W.pjs || {})) {
    if (p.group !== 'Élèves et rivaux') continue;
    const img = `s-pj-${k}-socle-face`;
    let year = '', desc = '', name = p.name;
    const m = /^Élève (\d+(?:re|e)) · [^·]+ · (.+)$/.exec(p.name || '');
    if (m) { year = m[1] + ' année'; desc = m[2].charAt(0).toUpperCase() + m[2].slice(1); name = FIG_NAMES[k] || ''; }
    out.push({ id: 'w-' + k, kind: 'eleve', name, house: p.house || '', year, role: '', desc, img });
  }
  // Samuel Kägi, l'accompagnant de la rentrée : élève de 4e année au début de la campagne.
  // Tant qu'il n'est pas dans la garde-robe, il prend sa planche de la bibliothèque (Élèves et rivaux).
  if (!(W.pjs || {}).samuel) out.push({ id: 'x-samuel', kind: 'eleve', name: 'Samuel Kägi', house: '', year: '4e année', role: '', desc: 'Accompagnant de la rentrée, préfet', img: 's-samuel-kagi-01' });
  for (const s of STAFF) out.push({ id: 's-' + s.id, kind: 'prof', name: s.name, house: '', year: '', role: s.role, desc: '', img: s.img });
  for (const g of GHOSTS) out.push({ id: 'g-' + g.id, kind: 'fantome', name: g.name, house: '', year: '', role: g.role, desc: g.desc, img: g.img });
  return out;
}

/* ---------- Dessin (commun) ----------
   t : { people: [{ id, kind, name, house, year, role, desc, src, known }], notes: { id: texte } }
   nav : { tf: 'eleve' | 'prof', person: id | null } */
function card(p, gm) {
  const known = p.known || gm;
  return `<button class="tb-card${p.known ? '' : ' unknown'}${p.house ? ' tb-h-' + p.house.toLowerCase() : ''}" data-person="${esc(p.id)}">
    <span class="tb-ph">${known && safeSrc(p.src) ? `<img src="${esc(p.src)}" alt="">` : '<i>?</i>'}</span>
    <b>${known ? esc(p.name || 'Sans nom') : '???'}</b>
    <small>${known ? esc(p.kind !== 'eleve' ? p.role : [p.house, p.year].filter(Boolean).join(' · ')) : ''}</small>
  </button>`;
}
function draw(t, nav, { gm = false, editor = false } = {}) {
  const people = t.people || [];
  if (!KINDS[nav.tf]) nav.tf = 'eleve';
  const p = nav.person ? people.find(x => x.id === nav.person) : null;
  if (p && (p.known || gm)) return editor ? drawEdit(p) : drawPerson(p, t.notes || {}, gm);
  const filters = Object.entries(KINDS).map(([k, label]) => {
    const n = people.filter(x => x.kind === k), seen = n.filter(x => x.known).length;
    return `<button class="tb-f${nav.tf === k ? ' on' : ''}" data-tf="${k}">${label} <small>${gm ? `${seen}/${n.length}` : `${seen}`}</small></button>`;
  }).join('');
  const list = people.filter(x => x.kind === nav.tf);
  let body;
  if (nav.tf === 'eleve') {
    // par maison ; sans maison (trio rival…) : « Autres élèves » ; côté joueur, les inconnus à la fin
    const key = x => (x.known || gm) ? (HOUSES.includes(x.house) ? x.house : 'autres') : '?';
    const groups = [...HOUSES, 'autres', '?'].map(h => [h, list.filter(x => key(x) === h)]).filter(([, l]) => l.length);
    const label = h => h === 'autres' ? 'Autres élèves' : h === '?' ? 'Pas encore rencontrés' : h;
    body = groups.map(([h, l]) => `<div class="tbk-group"><div class="tb-gh">${esc(label(h))}</div><div class="tb-grid">${l.map(x => card(x, gm)).join('')}</div></div>`).join('');
  } else body = `<div class="tb-grid">${list.map(x => card(x, gm)).join('')}</div>`;
  return `<div class="tb">
    <div class="tb-filters">${filters}</div>
    ${editor ? `<div class="tb-tools">
        <button data-tb="add" data-kind="${nav.tf}">+ ${nav.tf === 'prof' ? 'Prof ou staff' : nav.tf === 'fantome' ? 'Fantôme' : 'Élève'}</button>
        <button data-tb="reveal-all" data-kind="${nav.tf}">Tout révéler</button>
        <button data-tb="hide-all" data-kind="${nav.tf}">Tout cacher</button>
        <span class="tb-hint">Clic sur une tête : la révéler, modifier son nom, sa maison, son image…</span>
      </div>` : ''}
    <div class="tb-body">${body || '<p class="tb-empty">Personne pour l’instant.</p>'}</div>
  </div>`;
}
function drawPerson(p, notes, gm) {
  return `<div class="tb tb-one">
    <button class="tb-back" data-tb="back">‹ Trombinoscope</button>
    <div class="tb-sheet">
      <div class="tb-big">${safeSrc(p.src) ? `<img src="${esc(p.src)}" alt="">` : '<i>?</i>'}</div>
      <div class="tb-info">
        <h3>${esc(p.name || 'Sans nom')}</h3>
        <p class="tb-meta">${esc([p.kind !== 'eleve' ? p.role : '', p.house, p.year].filter(Boolean).join(' · '))}</p>
        ${p.desc ? `<p class="tb-desc">${esc(p.desc)}</p>` : ''}
        ${gm ? '' : `<label class="tb-notes">Mes notes<textarea data-f="tnote" data-person="${esc(p.id)}" maxlength="1500" placeholder="Ce que je sais sur cette personne…"></textarea></label>`}
        ${gm && notes[p.id] ? `<div class="tb-notes-ro"><b>Ses notes</b><p>${esc(notes[p.id])}</p></div>` : ''}
      </div>
    </div>
  </div>`;
}
function drawEdit(p) {
  const opt = (v, l, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`;
  return `<div class="tb tb-one">
    <button class="tb-back" data-tb="back">‹ Trombinoscope</button>
    <div class="tb-sheet">
      <div class="tb-big tb-drop" data-tb-drop title="Glisse ici une image de la bibliothèque ou de ton ordinateur">${safeSrc(p.src) ? `<img src="${esc(p.src)}" alt="">` : '<i>?</i>'}<span>Glisse une image ici</span></div>
      <div class="tb-info tb-form">
        <label class="tb-known"><input type="checkbox" data-tb="known" ${p.known ? 'checked' : ''}> Révélé aux joueurs</label>
        <label>Nom <input data-tf-edit="name" value="${esc(p.name)}" maxlength="60"></label>
        <label>Catégorie <select data-tf-edit="kind">${Object.entries(KINDS).map(([k, l]) => opt(k, l, p.kind)).join('')}</select></label>
        <label>Maison <select data-tf-edit="house">${opt('', '—', p.house)}${HOUSES.map(h => opt(h, h, p.house)).join('')}</select></label>
        <label>Année <input data-tf-edit="year" value="${esc(p.year)}" maxlength="30" placeholder="1re année…"></label>
        <label>Rôle / cours <input data-tf-edit="role" value="${esc(p.role)}" maxlength="60" placeholder="Prof de potions…"></label>
        <label>Description (vue par les joueurs) <textarea data-tf-edit="desc" rows="3" maxlength="400">${esc(p.desc)}</textarea></label>
        <button class="danger" data-tb="remove">Retirer du trombinoscope</button>
      </div>
    </div>
  </div>`;
}

/* ==================== Téléphone : seulement le dessin ==================== */
if (H.viewer) { window.HSM_trombi = { draw }; return; }

/* ==================== Côté MJ ==================== */
function st() {
  const s = H.state;
  if (!s.trombi || typeof s.trombi !== 'object') s.trombi = {};
  const t = s.trombi;
  for (const k of ['known', 'edits', 'removed']) if (!t[k] || typeof t[k] !== 'object') t[k] = {};
  if (!Array.isArray(t.added)) t.added = [];
  return t;
}
function people() {
  const t = st();
  const base = defaults().filter(p => !t.removed[p.id]).map(p => ({ ...p, ...(t.edits[p.id] || {}) }));
  return [...base, ...t.added.filter(p => !t.removed[p.id])].map(p => ({ ...p, kind: KINDS[p.kind] ? p.kind : 'eleve', known: !!t.known[p.id] }));
}
// Ce qui part vers un téléphone (rien sur les personnes pas encore révélées) ; null si le trombinoscope est caché.
function pub(srcOf, notes) {
  const t = st(); if (!t.open) return null;
  return { people: people().map(p => p.known ? { id: p.id, kind: p.kind, name: p.name, house: p.house, year: p.year, role: p.role, desc: p.desc, src: p.img ? srcOf(p.img) : '', known: true } : { id: p.id, kind: p.kind, known: false }),
    notes: notes || {} };
}
function forGM(notes) { return { people: people().map(p => ({ ...p, src: p.img ? H.imageSrc(p.img) : '' })), notes: notes || {} }; }
function edit(id, patch) {
  const t = st(), a = t.added.find(p => p.id === id);
  if (a) Object.assign(a, patch); else t.edits[id] = { ...(t.edits[id] || {}), ...patch };
}

/* Événements de l'éditeur (renvoient true si traités ; redraw() redessine). */
function gmClick(e, nav, redraw) {
  const t = st();
  const f = e.target.closest('[data-tf]'); if (f) { nav.tf = f.dataset.tf; nav.person = null; redraw(); return true; }
  const c = e.target.closest('[data-person]'); if (c) { nav.person = c.dataset.person; redraw(); return true; }
  const b = e.target.closest('[data-tb]'); if (!b) return false;
  const act = b.dataset.tb, all = () => people().filter(p => p.kind === b.dataset.kind);
  if (act === 'back') nav.person = null;
  else if (act === 'known') { if (b.checked) t.known[nav.person] = true; else delete t.known[nav.person]; H.save(); }
  else if (act === 'add') { const p = { id: 'a-' + uid(), kind: b.dataset.kind || 'prof', name: '', house: '', year: '', role: '', desc: '', img: '' }; t.added.push(p); nav.person = p.id; H.save(); }
  else if (act === 'reveal-all') { for (const p of all()) t.known[p.id] = true; H.save(); }
  else if (act === 'hide-all') { if (!confirm('Cacher toute cette catégorie aux joueurs ?')) return true; for (const p of all()) delete t.known[p.id]; H.save(); }
  else if (act === 'remove') {
    if (!confirm('Retirer cette personne du trombinoscope ?')) return true;
    const id = nav.person; t.removed[id] = true; delete t.known[id]; t.added = t.added.filter(p => p.id !== id); nav.person = null; H.save();
  } else if (act === 'open') { t.open = !t.open; H.save(); }
  else return false;
  redraw(); return true;
}
function gmInput(e, nav) {
  const el = e.target.closest('[data-tf-edit]'); if (!el || !nav.person) return false;
  edit(nav.person, { [el.dataset.tfEdit]: el.value }); H.save();
  return el.tagName === 'SELECT' ? 'redraw' : true;
}
function canDrop(e) { return !!e.target.closest('[data-tb-drop]'); }
async function gmDrop(e, nav, redraw) {
  if (!e.target.closest('[data-tb-drop]') || !nav.person) return false;
  e.preventDefault(); e.stopPropagation();
  let ref = e.dataTransfer.getData('text/hsm-sprite') || e.dataTransfer.getData('text/hsm-image');
  if (!ref) { const files = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')); if (files.length) { const added = await H.addImages(files.slice(0, 1)); ref = added[0] && added[0].id; } }
  if (ref) { edit(nav.person, { img: ref }); H.save(); redraw(); }
  return true;
}

window.HSM_trombi = { draw, public: pub, forGM, isOpen: () => !!st().open, gmClick, gmInput, gmDrop, canDrop, exists: id => people().some(p => p.id === id) };
})();
