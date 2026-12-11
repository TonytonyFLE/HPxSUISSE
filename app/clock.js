/* Horloge de jeu et emploi du temps.
   - L'heure avance toute seule quand le groupe se déplace sur le plan (5 minutes par salle
     traversée, réglable), et le MJ peut la régler à volonté (bouton 🕰 ou touche T).
   - L'emploi du temps (cours, repas, couvre-feu) est modifiable par le MJ.
   - Les joueurs voient l'heure en haut de la scène (écran partagé et téléphones) ;
     sur le téléphone, un toucher sur l'heure ouvre l'emploi du temps.
   Tout est rangé dans state.clock et state.timetable : sauvegardé avec la partie, annulable (⌘Z). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const DAY_MIN = 24 * 60;
const pad = n => String(n).padStart(2, '0');
const hm = m => { m = ((Math.round(m) % DAY_MIN) + DAY_MIN) % DAY_MIN; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };
const parseHm = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim()); return m ? Math.min(+m[1], 23) * 60 + Math.min(+m[2], 59) : null; };
const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + pad(m % 60) : ''}`;

// Salles du plan où ont lieu les cours (identifiants de plan.js).
const ROOM_NAMES = {
  'grande-salle': 'Grande Salle', sortileges: 'Sortilèges', metamorphose: 'Métamorphose', potions: 'Salle de potions',
  defense: 'Défense c. forces du mal', histoire: 'Histoire de la magie', droit: 'Droit magique', soins: 'Soins aux créatures',
  cuisine: 'Cuisine magique', serre: 'Serre', astro: "Tour d'astronomie", cour: 'Cour · vol · lac', biblio: 'Bibliothèque',
  infirmerie: 'Infirmerie', trophees: 'Salle des trophées', directrice: 'Bureau de la directrice', hall: 'Hall de la coupole',
};
const C = {
  sortileges: ['Sortilèges', 'sortileges'], metamorphose: ['Métamorphose', 'metamorphose'], potions: ['Potions', 'potions'],
  defense: ['Défense contre les forces du mal', 'defense'], histoire: ['Histoire de la magie', 'histoire'], droit: ['Droit magique', 'droit'],
  soins: ['Soins aux créatures magiques', 'soins'], cuisine: ['Cuisine magique', 'cuisine'], botanique: ['Botanique', 'serre'],
  astronomie: ['Astronomie', 'astro'], vol: ['Vol sur balai', 'cour'],
};
// Emploi du temps de départ, une version par année d'études (voir le plan de campagne) :
// 5 matières jouées par année, en gros blocs de 2 h 30 (un le matin, un l'après-midi).
// Une séance de jeu couvre en général un ou deux blocs. En 1re année, chaque matière n'a qu'un bloc par semaine.
C.etude = ['Étude libre', 'biblio'];
C.option = ['Option (au choix de chaque PJ)', ''];
const YEARS = {
  // 1re année : seulement les cours joués dans les chapitres 1 à 7 de l'onglet Séance (lundi, mardi, mercredi matin).
  1: { name: '1re année', week: [['sortileges', 'histoire'], ['defense', 'cuisine'], ['vol', null], [null, null], [null, null]] },
  2: { name: '2e année', week: [['sortileges', 'botanique'], ['potions', 'soins'], ['metamorphose', 'sortileges'], ['botanique', 'potions'], ['soins', 'metamorphose']] },
  3: { name: '3e année', week: [['defense', 'histoire'], ['potions', 'droit'], ['etude', 'defense'], ['histoire', 'potions'], ['droit', 'etude']] },
  4: { name: '4e année', week: [['sortileges', 'metamorphose'], ['defense', 'option'], ['etude', 'sortileges'], ['metamorphose', 'defense'], ['option', 'etude']], nights: [0, 2] },
};
const SLOTS = [[540, 690], [840, 990]]; // 09:00–11:30 et 14:00–16:30
function defaultTimetable(year) {
  const Y = YEARS[year] || YEARS[1];
  const out = [];
  const add = (day, start, end, label, room, kind) => out.push({ id: Math.random().toString(36).slice(2, 9), day, start, end, label, room, kind });
  for (let d = 0; d < 7; d++) {
    add(d, 450, 495, 'Petit-déjeuner', 'grande-salle', 'repas');
    if (d < 5) Y.week[d].forEach((k, i) => { if (k) add(d, SLOTS[i][0], SLOTS[i][1], C[k][0], C[k][1], 'cours'); });
    add(d, 720, 795, 'Déjeuner', 'grande-salle', 'repas');
    add(d, 1140, 1200, 'Dîner', 'grande-salle', 'repas');
  }
  for (const d of Y.nights || []) add(d, 1320, 1410, 'Astronomie', 'astro', 'cours');
  return out;
}

/* ---------- Montres (skins du HUD) ----------
   Les montres sont les objets « Swotch magique » de la bibliothèque. Un joueur qui en a une
   équipée (fiche PJ du Carnet) voit l'heure dans cette montre, avec un affichage digital dessous. */
function watches() {
  const groups = (window.HSM_ASSETS && window.HSM_ASSETS.sprites) || [];
  const out = [];
  for (const g of groups) for (const it of g.items || []) if (/swatch|swotch|montre/i.test(it.id + ' ' + it.name)) out.push({ id: it.id, name: it.name });
  return out;
}
const safeSrc = s => (typeof s === 'string' && (/^data:image\//.test(s) || /^assets\/[\w\-./]+$/.test(s))) ? s : '';
const DAY3 = ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'];

/* ---------- État ---------- */
function clock() {
  const st = H.state;
  if (!st.clock || typeof st.clock !== 'object') st.clock = {};
  const c = st.clock;
  if (!Number.isFinite(c.day)) c.day = 0;
  if (!Number.isFinite(c.min)) c.min = 465; // lundi 07:45
  if (!Number.isFinite(c.step)) c.step = 5;
  if (!Number.isFinite(c.curfew)) c.curfew = 1290; // 21:30
  if (typeof c.show !== 'boolean') c.show = true;
  if (typeof c.watch !== 'string') c.watch = ''; // '' : montre du premier PJ équipé, 'none' : sans montre, sinon un objet
  if (!YEARS[c.year]) c.year = 1;
  if (!Array.isArray(st.timetable)) st.timetable = defaultTimetable(c.year);
  if (!Number.isFinite(c.elapsed)) c.elapsed = 0; // minutes de jeu écoulées depuis le début (virements gobelins, soins)
  if (!Number.isFinite(c.last)) c.last = c.day * DAY_MIN + c.min;
  return c;
}
/* Temps de jeu écoulé : l'horloge ne garde que le jour de la semaine, alors on compte à part les minutes
   qui passent. Un saut en avant de moins de 3 jours et demi avance le compteur ; un réglage en arrière
   (correction du MJ) le recule d'autant. Les virements dus (app/economy.js) tombent à ce moment-là. */
function tick() {
  const c = clock(), W = 7 * DAY_MIN, now = c.day * DAY_MIN + c.min;
  let d = ((now - c.last) % W + W) % W; if (d > W / 2) d -= W;
  c.last = now; if (!d) return;
  c.elapsed = Math.max(0, c.elapsed + d);
  if (d > 0 && window.HSM_eco && window.HSM_eco.onTime) window.HSM_eco.onTime();
}
// Avance l'horloge (minutes, négatif pour reculer) en changeant de jour si besoin.
function advance(mins) {
  const c = clock();
  let t = c.day * DAY_MIN + c.min + Math.round(mins);
  const week = 7 * DAY_MIN; t = ((t % week) + week) % week;
  c.day = Math.floor(t / DAY_MIN); c.min = t % DAY_MIN;
}

/* Ce qui se passe maintenant et ensuite, à partir d'un état public { day, min, curfew, timetable }. */
function situation(p) {
  const today = p.timetable.filter(e => e.day === p.day).sort((a, b) => a.start - b.start);
  const now = today.find(e => e.start <= p.min && p.min < e.end) || null;
  const next = today.find(e => e.start > p.min) || null;
  const curfew = Number.isFinite(p.curfew) && (p.min >= p.curfew || p.min < 360);
  return { today, now, next, curfew };
}
function pillHtml(p, watch) {
  const s = situation(p);
  const src = safeSrc(watch);
  if (src) {
    let info = '';
    if (s.now) info = `<span class="ck-now">${esc(s.now.label)}</span>`;
    else if (s.next && s.next.start - p.min <= 60) info = `<span class="ck-next${s.next.start - p.min <= 10 ? ' soon' : ''}">${esc(s.next.label)} · ${dur(s.next.start - p.min)}</span>`;
    else if (s.curfew) info = '<span class="ck-curfew">Couvre-feu</span>';
    return `<img class="ck-watch" src="${esc(src)}" alt=""><span class="ck-lcd"><small>${DAY3[p.day]}</small>${hm(p.min)}</span>${info}`;
  }
  let info = '';
  if (s.now) info = `<span class="ck-now">${esc(s.now.label)} · en cours</span>`;
  else if (s.next && s.next.start - p.min <= 60) info = `<span class="ck-next${s.next.start - p.min <= 10 ? ' soon' : ''}">${esc(s.next.label)} dans ${dur(s.next.start - p.min)}</span>`;
  else if (s.curfew) info = '<span class="ck-curfew">Couvre-feu</span>';
  return `<span class="ck-time">🕰 ${DAYS[p.day]} ${hm(p.min)}</span>${info}`;
}
function scheduleHtml(p, { here } = {}) {
  const s = situation(p);
  const roomName = id => ROOM_NAMES[id] || '';
  const row = e => {
    const cls = e === s.now ? ' now' : e === s.next ? ' next' : e.day === p.day && e.end <= p.min ? ' past' : '';
    const tag = e === s.now ? '<b>en cours</b>' : e === s.next ? `<b>dans ${dur(e.start - p.min)}</b>` : '';
    return `<li class="tt-row tt-${esc(e.kind || 'cours')}${cls}"><span class="tt-h">${hm(e.start)}–${hm(e.end)}</span><span class="tt-l">${esc(e.label)}${roomName(e.room) ? `<small>${esc(roomName(e.room))}${here && e.room === here ? ' · vous y êtes' : ''}</small>` : ''}</span>${tag}</li>`;
  };
  const days = [0, 1, 2, 3, 4, 5, 6].map(k => (p.day + k) % 7);
  return `<div class="tt-now">🕰 <b>${DAYS[p.day]} ${hm(p.min)}</b>${s.curfew ? ' · <span class="ck-curfew">couvre-feu</span>' : ''}</div>` +
    (Number.isFinite(p.curfew) ? `<p class="tt-note">Couvre-feu à ${hm(p.curfew)} : plus personne dans les couloirs. Compte 5 minutes pour passer d'une salle à la suivante.</p>` : '') +
    days.map((d, i) => {
      const list = p.timetable.filter(e => e.day === d).sort((a, b) => a.start - b.start);
      return `<details class="tt-day"${i === 0 ? ' open' : ''}><summary>${DAYS[d]}${i === 0 ? ' · aujourd’hui' : i === 1 ? ' · demain' : ''}</summary><ul>${list.map(row).join('') || '<li class="tt-row past">Rien de prévu</li>'}</ul></details>`;
    }).join('');
}

/* ---------- Affichage sur la scène (vu par les joueurs) ---------- */
const pill = document.createElement('button');
pill.id = 'clock-stage'; pill.hidden = true; pill.type = 'button';
$('#stage').appendChild(pill);
function drawStage(p, watch) {
  pill.hidden = !p;
  if (p) { pill.innerHTML = pillHtml(p, watch); pill.classList.toggle('curfew', situation(p).curfew); pill.classList.toggle('skin', !!safeSrc(watch)); }
}

/* ---------- Téléphone ---------- */
if (H.viewer) {
  const ov = document.createElement('div');
  ov.id = 'my-schedule'; ov.hidden = true;
  document.body.appendChild(ov);
  let last = null, here = null;
  const render = () => {
    if (ov.hidden || !last) return;
    ov.innerHTML = `<div class="tt-sheet"><h2>Emploi du temps</h2>${scheduleHtml(last, { here })}</div><button class="plan-close" data-close>Retour à la scène</button>`;
  };
  pill.addEventListener('click', e => { e.stopPropagation(); ov.hidden = false; render(); });
  ov.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-close]')) ov.hidden = true; });
  window.HSM_clock = {
    update(p, plan, sheets) {
      here = plan && typeof plan.here === 'string' ? plan.here : null;
      let me = null; try { me = localStorage.getItem('hsm-my-pj'); } catch (e) {}
      const mine = Array.isArray(sheets) ? sheets.find(x => x && x.id === me) : null;
      const watch = mine && safeSrc(mine.watch) ? mine.watch : p && safeSrc(p.watch) ? p.watch : '';
      const ok = p && Number.isFinite(p.day) && Number.isFinite(p.min) && Array.isArray(p.timetable);
      last = ok ? {
        day: Math.min(Math.max(Math.floor(p.day), 0), 6), min: ((Math.floor(p.min) % DAY_MIN) + DAY_MIN) % DAY_MIN,
        curfew: Number.isFinite(p.curfew) ? p.curfew : null,
        timetable: p.timetable.filter(e => e && Number.isFinite(e.day) && Number.isFinite(e.start) && Number.isFinite(e.end))
          .map(e => ({ day: e.day, start: e.start, end: e.end, label: String(e.label || '').slice(0, 60), room: typeof e.room === 'string' ? e.room : '', kind: e.kind === 'repas' ? 'repas' : 'cours' })),
      } : null;
      drawStage(last, watch);
      if (!last) ov.hidden = true;
      render();
    },
  };
  return;
}

/* ---------- Côté MJ ---------- */
// Montre affichée sur la scène : celle choisie par le MJ, sinon celle du premier PJ équipé.
function tableWatch() {
  const c = clock();
  if (c.watch === 'none') return null;
  if (c.watch && H.hasSprite(c.watch)) return c.watch;
  const n = H.state.notebook;
  const pj = n && Array.isArray(n.sheets) ? n.sheets.find(x => x.kind === 'PJ' && x.watch && H.hasSprite(x.watch)) : null;
  return pj ? pj.watch : null;
}
function pub() {
  const c = clock();
  if (!c.show) return null;
  const w = tableWatch();
  return { day: c.day, min: c.min, curfew: c.curfew, watch: w ? H.publicSrc(w) : '', timetable: H.state.timetable.map(({ day, start, end, label, room, kind }) => ({ day, start, end, label, room, kind })) };
}

const group = document.createElement('div');
group.className = 'tb-group'; group.id = 'clock-tb';
group.innerHTML = `<button id="btn-clock" title="Horloge et emploi du temps (T)"></button><button id="btn-clock-step" title="Un déplacement hors du plan : avancer l'horloge"></button>`;
const tb = $('#toolbar');
tb.insertBefore(group, tb.lastElementChild);
const tbBtn = $('#btn-clock'), stepBtn = $('#btn-clock-step');

const dlg = document.createElement('dialog');
dlg.id = 'clock-dialog';
document.body.appendChild(dlg);

const dayOpts = sel => DAYS.map((d, i) => `<option value="${i}"${i === sel ? ' selected' : ''}>${d}</option>`).join('');
const roomOpts = sel => `<option value="">—</option>` + Object.entries(ROOM_NAMES).map(([id, n]) => `<option value="${id}"${id === sel ? ' selected' : ''}>${esc(n)}</option>`).join('');

function renderGM() {
  const c = clock();
  const p = { day: c.day, min: c.min, curfew: c.curfew, timetable: H.state.timetable };
  const s = situation(p);
  tbBtn.textContent = `🕰 ${DAYS[c.day].slice(0, 3)}. ${hm(c.min)}`;
  tbBtn.classList.toggle('curfew', s.curfew);
  stepBtn.textContent = `+${c.step} min`;
  const w = tableWatch();
  drawStage(c.show ? p : null, w ? H.spriteSrc(w) : '');
  if (!dlg.open) return;
  const ws = watches();
  const focus = document.activeElement && dlg.contains(document.activeElement) ? document.activeElement.dataset.f : null;
  const tt = H.state.timetable.slice().sort((a, b) => a.day - b.day || a.start - b.start);
  dlg.innerHTML = `<div class="cd-head"><strong>🕰 Horloge de jeu</strong><button data-act="close" class="primary">Fermer</button></div>
    <div class="cd-clock">
      <div class="cd-big${s.curfew ? ' curfew' : ''}">${DAYS[c.day]} ${hm(c.min)}</div>
      <div class="cd-sit">${s.now ? `En cours : <b>${esc(s.now.label)}</b> jusqu’à ${hm(s.now.end)}` : s.next ? `Prochain : <b>${esc(s.next.label)}</b> à ${hm(s.next.start)} (dans ${dur(s.next.start - c.min)})` : 'Plus rien aujourd’hui'}${s.curfew ? ' · <span class="ck-curfew">couvre-feu</span>' : ''}</div>
      <div class="cd-adj">${[-60, -15, -5].map(m => `<button data-add="${m}">${m < -59 ? '−1 h' : '−' + -m}</button>`).join('')}${[5, 15, 60].map(m => `<button data-add="${m}">${m > 59 ? '+1 h' : '+' + m}</button>`).join('')}
        <button data-act="morning" title="Passer au jour suivant, 07:45">☀ Lendemain matin</button></div>
      <div class="cd-set">
        <label>Jour <select data-f="day">${dayOpts(c.day)}</select></label>
        <label>Heure <input type="time" data-f="min" value="${hm(c.min)}"></label>
        <label>Minutes par déplacement <input type="number" min="0" max="60" data-f="step" value="${c.step}"></label>
        <label>Couvre-feu <input type="time" data-f="curfew" value="${hm(c.curfew)}"></label>
        <label class="cd-check"><input type="checkbox" data-f="show"${c.show ? ' checked' : ''}> Heure visible par les joueurs</label>
      </div>
      <div class="cd-watches"><span>⌚ Montre sur la scène :</span>
        <button data-watch="" class="${c.watch === '' ? 'on' : ''}" title="La montre équipée par le premier personnage joueur">Celle des joueurs</button>
        <button data-watch="none" class="${c.watch === 'none' ? 'on' : ''}">Sans montre</button>
        ${ws.map(x => `<button data-watch="${esc(x.id)}" class="cd-w${c.watch === x.id ? ' on' : ''}" title="${esc(x.name)}"><img src="${esc(H.spriteSrc(x.id))}" alt=""></button>`).join('')}
      </div>
      <p class="pd-help">Chaque joueur voit sur son téléphone la montre équipée par son personnage (fiche PJ du 📖 Carnet, « ⌚ Montre équipée »).</p>
      <p class="pd-help">L'horloge avance de ${c.step} min par salle traversée quand tu déplaces le groupe sur le 🗺 Plan (mode « 🚶 Déplacer le groupe »). Le bouton +${c.step} min de la barre sert pour un déplacement hors du plan. ⌘Z annule.</p>
    </div>
    <div class="cd-tt-head"><strong>Emploi du temps</strong><button data-act="add">✚ Ligne</button><button data-act="reset-tt">Emploi du temps de départ</button>
      <span class="cd-years">Année :${Object.entries(YEARS).map(([k, y]) => `<button data-year="${k}" class="${+k === c.year ? 'on' : ''}" title="Charger l’emploi du temps de la ${esc(y.name)}">${esc(y.name.replace(' année', ''))}</button>`).join('')}</span></div>
    <div class="cd-tt"><table><thead><tr><th>Jour</th><th>Début</th><th>Fin</th><th>Cours ou moment</th><th>Salle</th><th>Repas</th><th></th></tr></thead><tbody>
    ${tt.map(e => `<tr data-id="${esc(e.id)}"${s.now === e ? ' class="now"' : ''}>
      <td><select data-e="day">${dayOpts(e.day)}</select></td>
      <td><input type="time" data-e="start" value="${hm(e.start)}"></td>
      <td><input type="time" data-e="end" value="${hm(e.end)}"></td>
      <td><input data-e="label" value="${esc(e.label)}"></td>
      <td><select data-e="room">${roomOpts(e.room)}</select></td>
      <td><input type="checkbox" data-e="kind"${e.kind === 'repas' ? ' checked' : ''}></td>
      <td><button data-del title="Supprimer cette ligne">🗑</button></td></tr>`).join('')}
    </tbody></table></div>`;
  if (focus) { const el = dlg.querySelector(`[data-f="${focus}"]`); if (el) el.focus(); }
}
function changed() { tick(); H.save(); renderGM(); }

dlg.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) { advance(+a.dataset.add); changed(); return; }
  const w = e.target.closest('[data-watch]');
  if (w) { clock().watch = w.dataset.watch; changed(); return; }
  const del = e.target.closest('[data-del]');
  if (del) { const id = del.closest('tr').dataset.id; H.state.timetable = H.state.timetable.filter(x => x.id !== id); changed(); return; }
  const y = e.target.closest('[data-year]');
  if (y) { const n = +y.dataset.year; if (YEARS[n] && confirm(`Passer à l’emploi du temps de la ${YEARS[n].name} ? Les lignes ajoutées à la main seront remplacées. (⌘Z pour annuler)`)) { clock().year = n; H.state.timetable = defaultTimetable(n); changed(); } return; }
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const c = clock();
  if (b.dataset.act === 'close') dlg.close();
  else if (b.dataset.act === 'morning') { c.day = (c.day + 1) % 7; c.min = 465; changed(); }
  else if (b.dataset.act === 'add') { const s = situation({ ...c, timetable: H.state.timetable }); H.state.timetable.push({ id: Math.random().toString(36).slice(2, 9), day: c.day, start: s.now ? s.now.end : c.min, end: (s.now ? s.now.end : c.min) + 60, label: 'Nouveau cours', room: '', kind: 'cours' }); changed(); }
  else if (b.dataset.act === 'reset-tt') { if (confirm('Remettre l’emploi du temps de départ ? (⌘Z pour annuler)')) { H.state.timetable = defaultTimetable(c.year); changed(); } }
});
dlg.addEventListener('change', e => {
  const c = clock(), el = e.target;
  if (el.dataset.f) {
    const f = el.dataset.f;
    if (f === 'day') c.day = +el.value;
    else if (f === 'min') { const m = parseHm(el.value); if (m === null) return; c.min = m; }
    else if (f === 'curfew') { const m = parseHm(el.value); if (m === null) return; c.curfew = m; }
    else if (f === 'step') c.step = Math.min(Math.max(Math.round(+el.value) || 0, 0), 60);
    else if (f === 'show') c.show = el.checked;
    changed(); return;
  }
  const tr = el.closest('tr[data-id]'); if (!tr || !el.dataset.e) return;
  const ev = H.state.timetable.find(x => x.id === tr.dataset.id); if (!ev) return;
  const k = el.dataset.e;
  if (k === 'day') ev.day = +el.value;
  else if (k === 'start' || k === 'end') { const m = parseHm(el.value); if (m === null) return; ev[k] = m; if (ev.end <= ev.start) ev.end = Math.min(ev.start + 60, DAY_MIN - 1); }
  else if (k === 'label') ev.label = el.value.slice(0, 60);
  else if (k === 'room') ev.room = el.value;
  else if (k === 'kind') ev.kind = el.checked ? 'repas' : 'cours';
  changed();
});

tbBtn.onclick = () => { if (dlg.open) dlg.close(); else { dlg.showModal(); renderGM(); } };
stepBtn.onclick = () => { advance(clock().step); changed(); };
pill.addEventListener('click', () => { if (!document.body.classList.contains('players')) tbBtn.click(); });
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.key === 't' || e.key === 'T') && !document.body.classList.contains('players')) tbBtn.click();
});

window.HSM_clock = {
  public: pub,
  render: renderGM,
  // Appelé par le plan quand le groupe se déplace : n salles traversées.
  move(n) { const c = clock(); const m = Math.max(0, n) * c.step; if (m) { advance(m); tick(); } return m; },
  // Minutes de jeu écoulées depuis le début de la partie, et l'heure qu'il sera dans « mins » minutes.
  elapsed: () => clock().elapsed,
  labelIn(mins) { const c = clock(), t = c.day * DAY_MIN + c.min + Math.max(0, Math.round(+mins || 0)), w = ((t % (7 * DAY_MIN)) + 7 * DAY_MIN) % (7 * DAY_MIN); return `${DAYS[Math.floor(w / DAY_MIN)].toLowerCase()} ${hm(w % DAY_MIN)}`; },
  year: () => clock().year,
  label: () => { const c = clock(); return `${DAYS[c.day]} ${hm(c.min)}`; },
  watches,
  // Scènes préparées (app/prepared.js) : lire et régler l'heure d'un coup.
  now: () => { const c = clock(); return { day: c.day, min: c.min }; },
  setTo(day, min) {
    if (!Number.isFinite(+day) || !Number.isFinite(+min)) return;
    const c = clock(); c.day = Math.min(6, Math.max(0, Math.floor(+day))); c.min = ((Math.floor(+min) % DAY_MIN) + DAY_MIN) % DAY_MIN; changed();
  },
};
renderGM();
})();
