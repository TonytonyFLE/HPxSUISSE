/* Plan de l'école à révéler.
   Le MJ ouvre le plan complet (bouton 🗺 Plan ou touche P) et clique sur les salles
   pour les révéler aux joueurs ; un couloir se révèle avec ses deux salles (sauf les
   passages secrets) et le MJ peut aussi cliquer un couloir pour le montrer ou le cacher.
   Les joueurs ne voient que ce qui est révélé :
   - sur leur téléphone, avec le bouton 🗺 Plan, qui n'apparaît qu'à la première salle révélée ;
   - sur la scène, quand le MJ affiche le plan en grand (pour le partage d'écran).
   Tout est rangé dans state.plan : sauvegardé avec la partie, annulable (⌘Z). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Le plan ---------- */
const FLOORS = [
  { id: 'e2', label: 'Étage 2', rows: 2, color: '#dfe5f2' },
  { id: 'e1', label: 'Étage 1 · Salles communes', rows: 2, color: '#efdfe6' },
  { id: 'rdc', label: 'Rez-de-chaussée', rows: 2, color: '#f4e9c9' },
  { id: 'ss', label: 'Sous-sols · « Les Fondations »', rows: 5, color: '#e6d6bb' },
];
// f : étage, r : rangée dans l'étage, c : colonne. Repris du plan de l'école (v9).
const ROOMS = [
  // Étage 2
  { id: 'biblio', n: 'Bibliothèque', f: 'e2', r: 0, c: 0 },
  { id: 'defense', n: 'Défense c. forces du mal', f: 'e2', r: 0, c: 1 },
  { id: 'trophees', n: 'Salle des trophées', s: 'GP de balais', f: 'e2', r: 0, c: 2 },
  { id: 'directrice', n: 'Bureau de la directrice', f: 'e2', r: 0, c: 3 },
  { id: 'astro', n: "Tour d'astronomie", s: "en haut de l'escalier", f: 'e2', r: 0, c: 5 },
  { id: 'cinema', n: 'Cinéma du GP', f: 'e2', r: 0, c: 6.5 },
  { id: 'hub-bleu', n: 'Hub bleu', f: 'e2', r: 1, c: 1.5 },
  { id: 'palier2', n: "Palier de l'étage 2", f: 'e2', r: 1, c: 5 },
  { id: 'wc-hantees', n: 'Toilettes hantées', f: 'e2', r: 1, c: 6.5 },
  // Étage 1
  { id: 'st-bernard', n: 'St-Bernard', s: 'salle commune', f: 'e1', r: 0, c: 0 },
  { id: 'suricate', n: 'Suricate', s: 'salle commune', f: 'e1', r: 0, c: 1 },
  { id: 'loup', n: 'Loup', s: 'salle commune', f: 'e1', r: 0, c: 2 },
  { id: 'papillon', n: 'Papillon', s: 'salle commune', f: 'e1', r: 0, c: 3 },
  { id: 'hub-communes', n: 'Hub des salles communes', f: 'e1', r: 1, c: 1.5 },
  { id: 'palier1', n: "Palier de l'étage 1", f: 'e1', r: 1, c: 5 },
  // Rez-de-chaussée
  { id: 'cuisine', n: 'Cuisine magique', f: 'rdc', r: 0, c: 1 },
  { id: 'soins', n: 'Soins aux créatures', f: 'rdc', r: 0, c: 2 },
  { id: 'infirmerie', n: 'Infirmerie', f: 'rdc', r: 0, c: 3 },
  { id: 'grande-salle', n: 'Grande Salle', f: 'rdc', r: 0, c: 4 },
  { id: 'wc-hall', n: 'Toilettes du hall', f: 'rdc', r: 0, c: 6 },
  { id: 'sortileges', n: 'Sortilèges', f: 'rdc', r: 0, c: 7 },
  { id: 'metamorphose', n: 'Métamorphose', f: 'rdc', r: 0, c: 8 },
  { id: 'histoire', n: 'Histoire de la magie', f: 'rdc', r: 0, c: 9 },
  { id: 'droit', n: 'Droit magique', f: 'rdc', r: 0, c: 10 },
  { id: 'cour', n: 'Cour · vol · lac', f: 'rdc', r: 1, c: 0 },
  { id: 'serre', n: 'Serre', s: 'porte à la feuille', f: 'rdc', r: 1, c: 1 },
  { id: 'hub-jaune', n: 'Hub jaune', f: 'rdc', r: 1, c: 2 },
  { id: 'hall', n: 'Hall de la coupole', s: 'grand escalier', f: 'rdc', r: 1, c: 5 },
  { id: 'hub-vert', n: 'Hub vert', f: 'rdc', r: 1, c: 8.5 },
  // Sous-sols
  { id: 'passage', n: 'Passage secret', s: 'depuis la bibliothèque', f: 'ss', r: 0, c: 1 },
  { id: 'palier-caves', n: 'Palier des caves', s: "bas de l'escalier", f: 'ss', r: 0, c: 5 },
  { id: 'caves', n: "Caves d'affinage", f: 'ss', r: 0, c: 6.5 },
  { id: 'fin-gauche', n: 'Fin de couloir (gauche)', f: 'ss', r: 1, c: 1 },
  { id: 'potions', n: 'Salle de potions', f: 'ss', r: 1, c: 3 },
  { id: 'fondations', n: 'Hall des Fondations', f: 'ss', r: 1, c: 5 },
  { id: 'armes', n: "Salle d'armes", f: 'ss', r: 1, c: 6.5 },
  { id: 'epreuves', n: 'Salle des épreuves', f: 'ss', r: 2, c: 3 },
  { id: 'couloir3', n: 'Couloir à trois portes', f: 'ss', r: 2, c: 5 },
  { id: 'cachot', n: 'Cachot', s: 'cul-de-sac', f: 'ss', r: 2, c: 6.5 },
  { id: 'chapelle', n: 'Chapelle des flux', s: 'salle des vitraux', f: 'ss', r: 3, c: 1 },
  { id: 'couloir-vertical', n: 'Couloir vertical', f: 'ss', r: 3, c: 3 },
  { id: 'carrefour', n: 'Carrefour souterrain', f: 'ss', r: 3, c: 5 },
  { id: 'fin-droite', n: 'Fin de couloir (droite)', f: 'ss', r: 3, c: 6.5 },
  { id: 'embarcadere', n: 'Embarcadère souterrain', f: 'ss', r: 3, c: 8 },
  { id: 'lac', n: 'Lac', f: 'ss', r: 3, c: 9.5 },
  { id: 'porte-fond', n: 'Couloir, porte au fond', f: 'ss', r: 4, c: 5 },
  { id: 'sept-flux', n: 'Porte des sept flux', f: 'ss', r: 4, c: 6.5 },
  { id: 'cor', n: 'Salle du Cor', s: 'le secret du Cor', f: 'ss', r: 4, c: 8 },
  // Sorties vers l'extérieur
  { id: 'fromager', n: 'Village', s: 'chez le fromager magique', f: 'ss', r: 0, c: 8 },
  { id: 'foret', n: 'Forêt', s: "par la salle d'armes", f: 'ss', r: 1, c: 8 },
  { id: 'montagnes', n: 'Montagnes', s: 'en traversant le lac', f: 'ss', r: 4, c: 9.5 },
];
// Liaisons : d porte/couloir, e grand escalier, s passage secret.
const LINKS = [
  ['hub-bleu', 'biblio'], ['hub-bleu', 'defense'], ['hub-bleu', 'trophees'], ['hub-bleu', 'directrice'], ['hub-bleu', 'palier2'],
  ['palier2', 'cinema'], ['palier2', 'wc-hantees'], ['palier2', 'astro', 'e'],
  ['hub-communes', 'st-bernard'], ['hub-communes', 'suricate'], ['hub-communes', 'loup'], ['hub-communes', 'papillon'], ['hub-communes', 'palier1'],
  ['palier2', 'palier1', 'e'], ['palier1', 'hall', 'e'],
  ['hub-jaune', 'cuisine'], ['hub-jaune', 'soins'], ['hub-jaune', 'infirmerie'], ['hub-jaune', 'serre'], ['serre', 'cour'], ['hub-jaune', 'hall'],
  ['hall', 'grande-salle'], ['hall', 'wc-hall'], ['hall', 'hub-vert'],
  ['hub-vert', 'sortileges'], ['hub-vert', 'metamorphose'], ['hub-vert', 'histoire'], ['hub-vert', 'droit'],
  ['hall', 'palier-caves', 'e'], ['palier-caves', 'caves'], ['palier-caves', 'fondations'],
  ['fondations', 'potions'], ['fondations', 'armes'], ['fondations', 'couloir3'],
  ['couloir3', 'epreuves'], ['couloir3', 'cachot'], ['couloir3', 'carrefour'],
  ['carrefour', 'couloir-vertical'], ['couloir-vertical', 'chapelle'], ['carrefour', 'fin-droite'], ['fin-droite', 'embarcadere'], ['embarcadere', 'lac'], ['lac', 'montagnes'],
  ['caves', 'fromager'], ['armes', 'foret'],
  ['carrefour', 'porte-fond'], ['porte-fond', 'sept-flux'], ['sept-flux', 'cor'],
  ['biblio', 'passage', 's'], ['passage', 'fin-gauche', 's'], ['fin-gauche', 'epreuves', 's'],
];

/* Géométrie (unités SVG) */
const COLW = 150, BW = 138, BH = 50, ROWH = 76, HEAD = 34, PADX = 30, GAP = 8;
const WIDTH = PADX * 2 + 10 * COLW + BW;
const floorTop = {}; let y0 = 0;
for (const f of FLOORS) { floorTop[f.id] = y0; f.top = y0; f.h = HEAD + f.rows * ROWH + 6; y0 += f.h + GAP; }
const HEIGHT = y0 - GAP;
const byId = new Map();
for (const r of ROOMS) {
  r.x = PADX + r.c * COLW; r.y = floorTop[r.f] + HEAD + r.r * ROWH + (ROWH - BH) / 2 - 4;
  r.cx = r.x + BW / 2; r.cy = r.y + BH / 2; byId.set(r.id, r);
}

function linkPath(a, b, kind) {
  if (kind === 's' && a.id === 'biblio') { // le passage secret longe le bord gauche du plan
    const x = 10; return `M${a.x} ${a.cy} H${x} V${b.cy} H${b.x}`;
  }
  return `M${a.cx} ${a.cy} L${b.cx} ${b.cy}`;
}

/* Dessine le plan. gm = true : tout est visible, les salles cachées sont estompées. */
const lkey = (a, b) => a + '|' + b;
function svg(revealed, links, { gm = false, fresh = new Set(), here = null } = {}) {
  const show = r => gm || revealed.has(r.id);
  const rooms = ROOMS.filter(show);
  let vb;
  if (gm || !rooms.length) vb = [0, 0, WIDTH, HEIGHT];
  else {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for (const r of rooms) { x1 = Math.min(x1, r.x); y1 = Math.min(y1, r.y); x2 = Math.max(x2, r.x + BW); y2 = Math.max(y2, r.y + BH); }
    x1 -= 40; x2 += 40; y1 -= 50; y2 += 30;
    // Cadre minimum (une seule salle ne doit pas remplir l'écran), en 16:9 environ.
    let w = Math.max(x2 - x1, 720), h = Math.max(y2 - y1, 380);
    if (w / h < 16 / 9) w = Math.min(Math.max(w, h * 16 / 9), WIDTH); else h = Math.min(Math.max(h, w * 9 / 16), HEIGHT);
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    const x = Math.min(Math.max(cx - w / 2, 0), WIDTH - w), y = Math.min(Math.max(cy - h / 2, 0), HEIGHT - h);
    vb = [Math.round(x), Math.round(y), Math.round(w), Math.round(h)];
  }
  const floors = FLOORS.filter(f => gm || rooms.some(r => r.f === f.id));
  const out = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid meet" class="plan-svg${gm ? ' gm' : ''}">`];
  for (const f of floors) {
    const lx = Math.max(6, vb[0] + 6);
    out.push(`<rect class="pl-floor" x="0" y="${f.top}" width="${WIDTH}" height="${f.h}" fill="${f.color}"/>`);
    out.push(`<text class="pl-flabel" x="${lx + 10}" y="${f.top + 24}">${esc(f.label)}</text>`);
  }
  for (const [a, b, k] of LINKS) {
    const A = byId.get(a), B = byId.get(b);
    const vis = revealed.has(a) && revealed.has(b) && links.has(lkey(a, b));
    if (!gm && !vis) continue;
    const d = linkPath(A, B, k);
    out.push(`<path class="pl-link pl-${k || 'd'}${vis ? '' : ' off'}" d="${d}"/>`);
    if (gm) out.push(`<path class="pl-hit" data-link="${lkey(a, b)}" d="${d}"><title>${esc(A.n)} ↔ ${esc(B.n)} : clic pour montrer ou cacher ce passage</title></path>`);
  }
  for (const r of rooms) {
    const on = revealed.has(r.id);
    out.push(`<g class="pl-room${on ? ' on' : ' off'}${fresh.has(r.id) ? ' fresh' : ''}${here === r.id ? ' here' : ''}" data-room="${r.id}"><title>${esc(r.n)}</title>` +
      `<rect x="${r.x}" y="${r.y}" width="${BW}" height="${BH}" rx="4"/>` +
      `<text x="${r.cx}" y="${r.y + (r.s ? 22 : 30)}" class="pl-n">${esc(r.n)}</text>` +
      (r.s ? `<text x="${r.cx}" y="${r.y + 38}" class="pl-sub">${esc(r.s)}</text>` : '') + `</g>`);
  }
  // Pion du groupe : « vous êtes ici », dessiné par-dessus les salles.
  const h = here && byId.get(here);
  if (h && (gm || revealed.has(h.id))) out.push(`<g class="pl-here"><rect x="${h.cx - 52}" y="${h.y - 15}" width="104" height="19" rx="9"/><text x="${h.cx}" y="${h.y - 1}">🚶 vous êtes ici</text></g>`);
  out.push('</svg>');
  return out.join('');
}

/* ---------- Affichage côté joueurs (scène + téléphone) ---------- */
const stage = $('#stage');
const onStage = document.createElement('div');
onStage.id = 'plan-stage'; onStage.hidden = true;
stage.appendChild(onStage);
let seen = null; // salles déjà vues, pour faire briller les nouvelles
function freshSet(revealed) {
  const fresh = new Set();
  if (seen) for (const id of revealed) if (!seen.has(id)) fresh.add(id);
  seen = new Set(revealed);
  return fresh;
}
function drawPlayers(pub) {
  const revealed = new Set(pub && Array.isArray(pub.rooms) ? pub.rooms.filter(id => byId.has(id)) : []);
  const links = new Set(pub && Array.isArray(pub.links) ? pub.links.filter(k => typeof k === 'string') : []);
  const fresh = freshSet(revealed);
  const here = pub && typeof pub.here === 'string' && revealed.has(pub.here) ? pub.here : null;
  const body = revealed.size ? svg(revealed, links, { fresh, here }) : '';
  onStage.hidden = !(revealed.size && pub.stage);
  if (!onStage.hidden) onStage.innerHTML = `<div class="plan-paper"><div class="plan-title">Plan de la Hörnli School Magical</div>${body}</div>`;
  return { revealed, fresh, body };
}

/* Téléphone : bouton 🗺 Plan */
if (H.viewer) {
  const btn = document.createElement('button');
  btn.id = 'my-plan-btn'; btn.textContent = '🗺 Plan'; btn.hidden = true;
  const ov = document.createElement('div');
  ov.id = 'my-plan'; ov.hidden = true;
  document.body.append(btn, ov);
  let last = null, body = '';
  btn.onclick = e => { e.stopPropagation(); btn.classList.remove('new'); ov.hidden = false; render(); };
  ov.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-close]')) { ov.hidden = true; } });
  function render() {
    if (ov.hidden) return;
    ov.innerHTML = `<div class="plan-paper"><div class="plan-title">Plan de la Hörnli School Magical</div>${body}</div><button class="plan-close" data-close>Retour à la scène</button>`;
  }
  window.HSM_plan = {
    update(pub) {
      const d = drawPlayers(pub);
      body = d.body;
      btn.hidden = !d.revealed.size;
      if (btn.hidden) ov.hidden = true;
      if (last && d.fresh.size && ov.hidden) btn.classList.add('new');
      last = pub; render();
    },
  };
  return;
}

/* ---------- Côté MJ ---------- */
function plan() {
  const st = H.state;
  if (!st.plan || typeof st.plan !== 'object') st.plan = { stage: false, rooms: [], links: [] };
  if (!Array.isArray(st.plan.rooms)) st.plan.rooms = [];
  if (!Array.isArray(st.plan.links)) st.plan.links = [];
  if (typeof st.plan.here !== 'string' || !byId.has(st.plan.here)) st.plan.here = null;
  return st.plan;
}
// Rien n'est envoyé aux joueurs tant qu'aucune salle n'est révélée.
function pub() { const p = plan(); return p.rooms.length ? { stage: !!p.stage, rooms: p.rooms.slice(), links: p.links.slice(), here: p.here && p.rooms.includes(p.here) ? p.here : null } : null; }

/* Déplacement du groupe : plus court chemin par les portes et escaliers (et les passages
   secrets déjà révélés). Chaque salle traversée compte pour un déplacement. */
function route(from, to, known) {
  if (!from || from === to) return [to];
  const prev = new Map([[from, null]]), q = [from];
  while (q.length) {
    const cur = q.shift();
    if (cur === to) break;
    for (const [a, b, k] of LINKS) {
      if (k === 's' && !known.has(lkey(a, b))) continue;
      const nx = a === cur ? b : b === cur ? a : null;
      if (nx && !prev.has(nx)) { prev.set(nx, cur); q.push(nx); }
    }
  }
  if (!prev.has(to)) return [from, to];
  const path = []; for (let x = to; x; x = prev.get(x)) path.unshift(x);
  return path;
}
function revealRoom(p, id) {
  if (!p.rooms.includes(id)) p.rooms = [...p.rooms, id];
  // Les portes vers les salles déjà connues se révèlent avec elle (pas les passages secrets).
  for (const [a, b, k] of LINKS) if (k !== 's' && (a === id || b === id) && p.rooms.includes(a === id ? b : a) && !p.links.includes(lkey(a, b))) p.links.push(lkey(a, b));
}
let moveMode = false, lastMove = '';

const tbBtn = document.createElement('button');
tbBtn.id = 'btn-plan'; tbBtn.textContent = '🗺 Plan'; tbBtn.title = 'Plan de l’école : révéler les salles aux joueurs (P)';
const nbBtn = $('#btn-notebook');
nbBtn.parentNode.insertBefore(tbBtn, nbBtn);

const dlg = document.createElement('dialog');
dlg.id = 'plan-dialog';
document.body.appendChild(dlg);

function renderGM() {
  const p = plan();
  tbBtn.classList.toggle('on', p.rooms.length > 0);
  drawPlayers(pub());
  if (!dlg.open) return;
  const n = p.rooms.length;
  const ck = window.HSM_clock;
  dlg.innerHTML = `<div class="pd-head">
      <strong>🗺 Plan de l’école</strong>
      ${ck ? `<span class="pd-clock" title="Horloge de jeu (T)">🕰 ${esc(ck.label())}</span>` : ''}
      <button data-act="move" class="${moveMode ? 'on' : ''}" title="Clic sur une salle : le groupe y va, l'horloge avance pour chaque salle traversée">🚶 Déplacer le groupe</button>
      <button data-act="stage" class="${p.stage ? 'on' : ''}"${n ? '' : ' disabled'} title="Pour le partage d'écran : le plan des joueurs s'affiche par-dessus la scène">${p.stage ? 'Retirer de la scène' : 'Afficher en grand sur la scène'}</button>
      <span class="pd-count">${n} salle${n > 1 ? 's' : ''} révélée${n > 1 ? 's' : ''} sur ${ROOMS.length}</span>
      <button data-act="reset"${n ? '' : ' disabled'}>Tout cacher</button>
      <button data-act="close" class="primary">Fermer</button>
    </div>
    ${moveMode ? `<p class="pd-help pd-move">🚶 <b>Mode déplacement</b> : clique sur la salle où va le groupe. Le chemin le plus court se révèle et l’horloge avance pour chaque salle traversée. ${lastMove ? '<b>' + esc(lastMove) + '</b>' : ''}</p>` : `<p class="pd-help">Clique sur une salle pour la révéler ou la cacher, et sur un trait pour montrer ou cacher un passage. Les joueurs ne voient que ce qui est en couleur. Le bouton 🗺 Plan apparaît sur leur téléphone dès la première salle révélée. Les passages secrets (pointillés verts) restent cachés tant que tu ne cliques pas dessus. 🚶 Déplacer le groupe : pour suivre les joueurs et faire avancer l’horloge.</p>`}
    <div class="pd-map">${svg(new Set(p.rooms), new Set(p.links), { gm: true, here: p.here })}</div>`;
}
function changed() { H.save(); renderGM(); }

dlg.addEventListener('click', e => {
  const p = plan();
  const g = e.target.closest('[data-room]');
  if (g) {
    const id = g.dataset.room;
    if (moveMode) {
      if (p.here === id) return;
      const path = route(p.here, id, new Set(p.links));
      for (const r of path) revealRoom(p, r);
      for (let i = 1; i < path.length; i++) { const k = LINKS.find(([a, b]) => (a === path[i - 1] && b === path[i]) || (b === path[i - 1] && a === path[i])); if (k && !p.links.includes(lkey(k[0], k[1]))) p.links.push(lkey(k[0], k[1])); }
      const steps = p.here ? path.length - 1 : 0;
      p.here = id;
      const ck = window.HSM_clock, mins = ck ? ck.move(steps) : 0;
      lastMove = `${byId.get(id).n} : ${steps} salle${steps > 1 ? 's' : ''}${mins ? `, +${mins} min → ${ck.label()}` : ''}.`;
      if (ck) ck.render();
      changed(); return;
    }
    if (p.rooms.includes(id)) { p.rooms = p.rooms.filter(x => x !== id); if (p.here === id) p.here = null; }
    else revealRoom(p, id);
    changed(); return;
  }
  const l = e.target.closest('[data-link]');
  if (l) {
    const k = l.dataset.link, [a, b] = k.split('|');
    if (p.links.includes(k)) p.links = p.links.filter(x => x !== k);
    else { p.links = [...p.links, k]; for (const id of [a, b]) if (!p.rooms.includes(id)) p.rooms.push(id); }
    changed(); return;
  }
  const b = e.target.closest('button[data-act]'); if (!b) return;
  if (b.dataset.act === 'stage') { p.stage = !p.stage; changed(); }
  else if (b.dataset.act === 'move') { moveMode = !moveMode; lastMove = ''; renderGM(); }
  else if (b.dataset.act === 'reset') { if (confirm('Cacher toutes les salles du plan ? (⌘Z pour annuler)')) { p.rooms = []; p.links = []; p.stage = false; p.here = null; changed(); } }
  else if (b.dataset.act === 'close') dlg.close();
});
// Clic sur le plan affiché sur la scène : le retirer (comme le carton titre).
onStage.addEventListener('click', () => { const p = plan(); p.stage = false; changed(); });

tbBtn.onclick = () => { if (dlg.open) dlg.close(); else { dlg.showModal(); renderGM(); } };
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.key === 'p' || e.key === 'P') && !document.body.classList.contains('players')) tbBtn.click();
});

window.HSM_plan = { public: pub, render: renderGM };
renderGM();
})();
