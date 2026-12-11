/* Économie de la table (voir aussi la page « 💰 Économie » de l'onglet Séance).
   - Bureau d'évaluation gobelin, au fond du Sac magique : on y envoie un objet précieux. La fée Morwen
     le porte à Maître Zwick (gobelin estimateur), un d20 fixe son état, donc sa valeur, et l'argent est
     viré 6 h plus tard selon l'horloge du jeu (app/clock.js compte le temps écoulé).
   - Médailles de Delia : très rares en jeu, mais achetables au bureau : 15 Batzen la première, ~20 % de plus
     à chaque achat.
   - Morwen libérée : plus de commission, −20 % sur les médailles.
   - Inflation : 3e année, prix ×1,25 ; 4e année, prix ×1,6. Les expertises suivent moins vite (×1,1, ×1,2).
     Les balises 🪙 d'achat (montant négatif) de l'onglet Séance sont multipliées toutes seules.
   - Soins : un objet qui rend des PV soigne moins s'il est enchaîné (dans la même heure de jeu) :
     100 %, puis 50 %, 25 %, puis plus rien.
   Rangé dans state.notebook.eco : sauvegardé avec la partie, annulable (⌘Z). */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer) return;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const d20 = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return 1 + (a[0] % 20); };
const roll = (n, f) => { let t = 0; const a = new Uint32Array(n); crypto.getRandomValues(a); for (const x of a) t += 1 + (x % f); return t; };
const CK = () => window.HSM_clock;
const INV = () => window.HSM_inv;

/* ---------- Réglages ---------- */
const DELAY = 360; // 6 h de jeu entre l'envoi et le virement
const MEDAL_BASE = 15, MEDAL_STEP = 1.2, MEDAL_MAX = 3;
const INFL = { 1: { p: 1, e: 1 }, 2: { p: 1, e: 1 }, 3: { p: 1.25, e: 1.1 }, 4: { p: 1.6, e: 1.2 } };
/* Valeur de base d'un objet, avant l'état (le MJ peut taper une autre valeur). */
const TIERS = [['Babiole', 10], ['Objet de valeur', 30], ['Objet précieux', 60], ['Trésor', 150]];
/* État de l'objet selon le d20 (+2 si Delia l'a audité avant l'envoi). */
const ETATS = [
  { max: 1, n: 'Contrefaçon', m: 0.1 }, { max: 5, n: 'Très abîmé', m: 0.4 }, { max: 10, n: 'Usé', m: 0.7 },
  { max: 15, n: 'Bon état', m: 1 }, { max: 19, n: 'Excellent état', m: 1.3 }, { max: 99, n: 'Pièce de collection', m: 2 },
];
const etat = (nat, tot) => nat === 1 ? ETATS[0] : ETATS.find(e => tot <= e.max) || ETATS[ETATS.length - 1];
/* Soins enchaînés : efficacité selon le nombre de soins déjà reçus dans l'heure de jeu. */
const HEAL_WINDOW = 60, HEAL_MULT = [1, 0.5, 0.25, 0];

/* ---------- Données ---------- */
function eco() {
  const n = H.state.notebook; if (!n) return null;
  const e = n.eco && typeof n.eco === 'object' ? n.eco : (n.eco = {});
  if (!Array.isArray(e.pending)) e.pending = [];
  if (!Array.isArray(e.log)) e.log = [];
  if (!Number.isFinite(e.medalsBought)) e.medalsBought = 0;
  if (typeof e.fairyFree !== 'boolean') e.fairyFree = false;
  if (!Number.isFinite(e.commission)) e.commission = 10;
  return e;
}
const pjs = () => { const n = H.state.notebook; return n ? n.sheets.filter(c => c && c.kind === 'PJ') : []; };
const pjName = c => (c && String(c.name || '').trim()) || 'PJ';
const year = () => (CK() && CK().year ? +CK().year() : 1) || 1;
const infl = () => INFL[year()] || INFL[4];
const now = () => (CK() && CK().elapsed ? CK().elapsed() : 0);
const fmt = x => String(Math.round(x * 100) / 100).replace('.', ',');
const commission = () => (eco().fairyFree ? 0 : eco().commission);
function medalPrice(k) {
  const e = eco(), n = k == null ? e.medalsBought : k;
  return Math.round(MEDAL_BASE * Math.pow(MEDAL_STEP, n) * infl().p * (e.fairyFree ? 0.8 : 1));
}
const financier = () => pjs().find(c => c.role === 'financier') || null;
const dur = m => { m = Math.max(0, Math.round(m)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`; };

/* ---------- Message flottant (virements, visibles même Carnet fermé) ---------- */
let toastEl = null, toastT = null;
function toast(msg) {
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'eco-toast'; toastEl.onclick = () => toastEl.hidden = true; document.body.appendChild(toastEl); }
  toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => toastEl.hidden = true, 9000);
}
let flash = '';
function log(msg) { const e = eco(); e.log.unshift({ t: now(), msg }); e.log.length = Math.min(e.log.length, 12); flash = msg; }

/* ---------- Expertise ---------- */
/* Un objet sorti de l'inventaire (menu « Déplacer… » → 🏦) : il attend sa valeur de base et son jet. */
function send(item) {
  const e = eco(); if (!e || !item) return false;
  if (e.draft) restore(e.draft.item);
  const base = +item.val > 0 ? +item.val : 30;
  e.draft = { item, base, audit: false, to: '' };
  return true;
}
function restore(item) { // annulation : l'objet revient dans le sac
  const inv = INV(); const b = H.state.notebook.bag;
  if (b && Array.isArray(b.items)) b.items.push(item);
  else if (inv) inv.pickup({ ref: item.img || '', name: item.name });
}
function appraise() {
  const e = eco(), dr = e.draft; if (!dr) return;
  const nat = d20(), tot = nat + (dr.audit ? 2 : 0), et = etat(nat, tot);
  const value = Math.max(1, Math.round(dr.base * et.m * infl().e * (1 - commission() / 100)));
  if (H.dice) H.dice(20, nat);
  e.pending.push({ id: uid(), name: dr.item.name || 'Objet', img: dr.item.img || '', base: dr.base, nat, tot, etat: et.n, value, to: dr.to, due: now() + DELAY });
  e.draft = null;
  log(`🏦 ${dr.item.name} expertisé : d20 = ${nat}${dr.audit ? ' + 2 (audit de Delia)' : ''} → ${et.n}, ${value} Batzen (commission ${commission()} %). Virement ${CK() ? CK().labelIn(DELAY) : 'dans 6 h'}.`);
}
function payout(p) {
  const inv = INV(), list = p.to ? pjs().filter(c => c.id === p.to) : pjs();
  if (!inv || !list.length) return '';
  const each = Math.floor(p.value / list.length); let rest = p.value - each * list.length;
  for (const c of list) { inv.purse(c, inv.purse(c) + each + (rest > 0 ? 1 : 0)); if (rest > 0) rest--; }
  return list.length === 1 ? pjName(list[0]) : list.map(pjName).join(', ');
}
/* Appelé par l'horloge quand le temps avance : les virements dus tombent. */
function onTime() {
  const e = eco(); if (!e || !e.pending.length) return;
  const t = now(), due = e.pending.filter(p => p.due <= t); if (!due.length) return;
  e.pending = e.pending.filter(p => p.due > t);
  const out = due.map(p => `${p.value} Batzen pour ${p.name} → ${payout(p)}`);
  const msg = `📬 Virement de la Banque Cantonale Gobeline : ${out.join(' · ')}`;
  log(msg); toast(msg);
  if (window.HSM_nb) window.HSM_nb.render();
}
function payNow(id) { const e = eco(), p = e.pending.find(x => x.id === id); if (!p) return; p.due = now(); onTime(); }

/* ---------- Médailles ---------- */
function buyMedal() {
  const e = eco(), c = financier(), inv = INV(); if (!c || !inv) return;
  if ((+c.medals || 0) >= MEDAL_MAX) { flash = `Le médaillier de ${pjName(c)} est plein (${MEDAL_MAX}).`; return; }
  const price = medalPrice(), have = inv.purse(c);
  if (have < price) { flash = `${pjName(c)} n'a que ${have} Batzen : la médaille coûte ${price} Batzen.`; return; }
  inv.purse(c, have - price); c.medals = (+c.medals || 0) + 1; e.medalsBought++;
  log(`🏅 ${pjName(c)} achète une médaille : −${price} Batzen. La prochaine coûtera ${medalPrice()} Batzen.`);
}

/* ---------- Soins ---------- */
/* « Rend 1d4 + 1 PV », « Rend 3 PV »… : null si l'objet ne soigne pas. */
function healOf(x) {
  const m = /\brend\w*\s+(\d+)\s*(?:d\s*(\d+))?\s*(?:\+\s*(\d+))?\s*PV/i.exec(String((x && x.desc) || ''));
  return m ? { n: +m[1], f: m[2] ? +m[2] : 0, plus: m[3] ? +m[3] : 0 } : null;
}
function heal(c, x) {
  const h = healOf(x); if (!c || !h) return '';
  const t = now(); c.heals = (Array.isArray(c.heals) ? c.heals : []).filter(k => k > t - HEAL_WINDOW && k <= t);
  const k = c.heals.length, mult = HEAL_MULT[Math.min(k, HEAL_MULT.length - 1)];
  const raw = (h.f ? roll(h.n, h.f) : h.n) + h.plus, got = Math.floor(raw * mult);
  c.heals.push(t);
  const before = +c.hp || 0; c.hp = Math.min(+c.hpMax || before, before + got);
  return `${x.name} → ${pjName(c)} : ${raw} PV${mult < 1 ? ` × ${Math.round(mult * 100)} % (${k + 1}e soin dans l'heure) = ${got}` : ''}. PV ${c.hp}/${c.hpMax}.`
    + (mult === 0 ? ' Le corps sature : plus d\'effet avant une heure de jeu.' : '');
}

/* ---------- Rendu (dans l'onglet Inventaire, sous le sac) ---------- */
function render() {
  const e = eco(); if (!e) return '';
  const msg = flash; flash = '';
  const I = infl(), y = year(), c = financier(), dr = e.draft, t = now();
  const mP = medalPrice(), full = c && (+c.medals || 0) >= MEDAL_MAX;
  return `<div class="nb-card eco-bureau">
    <div class="iv-head"><strong>🏦 Bureau d'évaluation gobelin <small>(au fond du sac)</small></strong><span class="iv-count">${y >= 3 ? `📈 ${y}e année : prix ×${fmt(I.p)}, expertises ×${fmt(I.e)}` : 'pas d\'inflation'}</span></div>
    <p class="nb-help">Un objet précieux part par le sac (menu « Déplacer… » → 🏦). ${e.fairyFree ? 'Morwen, libre, le porte à Maître Zwick sans commission' : 'La fée Morwen le porte à Maître Zwick, qui prend 10 % de commission'}. Un d20 fixe son état ; l'argent est viré 6 h plus tard (horloge du jeu).</p>
    ${msg ? `<p class="iv-flash">${esc(msg)}</p>` : ''}
    ${dr ? `<div class="eco-draft"><b>📦 ${esc(dr.item.name)}</b>
      <div class="iv-set">${TIERS.map(([n, v]) => `<button data-eco="tier" data-v="${v}" class="${dr.base === v ? 'on' : ''}">${n} ${Math.round(v * I.e)}</button>`).join('')}
        <label>Valeur <input type="number" min="1" max="9999" data-eco-f="base" value="${dr.base}" style="width:64px"> Batzen</label></div>
      <div class="iv-set"><label><input type="checkbox" data-eco-f="audit"${dr.audit ? ' checked' : ''}> Audit magique de Delia (+2 au d20)</label>
        <label>Virement à <select data-eco-f="to"><option value="">partager entre les PJ</option>${pjs().map(p => `<option value="${esc(p.id)}"${dr.to === p.id ? ' selected' : ''}>${esc(pjName(p))}</option>`).join('')}</select></label></div>
      <div class="iv-set"><button class="primary" data-eco="appraise">🎲 Expertiser</button><button data-eco="cancel">Annuler (retour au sac)</button></div>
      <small class="nb-help">d20 : 1 contrefaçon ×0,1 · 2-5 très abîmé ×0,4 · 6-10 usé ×0,7 · 11-15 bon ×1 · 16-19 excellent ×1,3 · 20 collection ×2</small></div>` : ''}
    ${e.pending.length ? `<div class="eco-list"><div class="sh-sub">En expertise</div>${e.pending.map(p => `<div class="eco-row"><span>📦 <b>${esc(p.name)}</b> · ${esc(p.etat)} · <b>${p.value} Batzen</b> → ${esc(p.to ? pjName(pjs().find(x => x.id === p.to)) : 'partagé')}<small> · virement ${CK() ? esc(CK().labelIn(p.due - t)) : ''} (dans ${dur(p.due - t)})</small></span>
      <span><button data-eco="paynow" data-id="${esc(p.id)}" title="Verser tout de suite">⏩</button><button data-eco="drop" data-id="${esc(p.id)}" title="Annuler l'expertise (l'objet est perdu)">✕</button></span></div>`).join('')}</div>` : ''}
    <div class="iv-set eco-medal">🏅 ${c ? `Médaille pour ${esc(pjName(c))} (${+c.medals || 0}/${MEDAL_MAX}) : <b>${mP} Batzen</b> <small>(puis ${medalPrice(e.medalsBought + 1)}, ${medalPrice(e.medalsBought + 2)}…)</small> <button data-eco="medal"${full ? ' disabled title="Médaillier plein"' : ''}>Acheter</button>` : 'Pas de financier dans le groupe.'}</div>
    <div class="iv-set"><label title="Libérer la fée : plus de commission sur les expertises, −20 % sur les médailles"><input type="checkbox" data-eco-f="fairy"${e.fairyFree ? ' checked' : ''}> 🧚 Morwen est libérée (rabais)</label>
      ${e.medalsBought ? `<small>${e.medalsBought} médaille${e.medalsBought > 1 ? 's' : ''} achetée${e.medalsBought > 1 ? 's' : ''}</small> <button data-eco="medal-" title="Corriger le compteur d'achats">−</button>` : ''}</div>
    ${e.log.length ? `<details class="eco-log"><summary>Historique</summary>${e.log.map(l => `<div>${esc(l.msg)}</div>`).join('')}</details>` : ''}
  </div>`;
}

/* ---------- Événements ---------- */
const body = document.getElementById('nb-body');
const rerender = () => { H.save(); if (window.HSM_nb) window.HSM_nb.render(); };
if (body) {
  body.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-eco]'); if (!b) return;
    const e = eco(); if (!e) return;
    switch (b.dataset.eco) {
      case 'tier': if (e.draft) e.draft.base = +b.dataset.v; break;
      case 'appraise': appraise(); break;
      case 'cancel': if (e.draft) { restore(e.draft.item); e.draft = null; } break;
      case 'paynow': payNow(b.dataset.id); break;
      case 'drop': if (!confirm('Annuler cette expertise ? L\'objet ne revient pas.')) return; e.pending = e.pending.filter(p => p.id !== b.dataset.id); break;
      case 'medal': buyMedal(); break;
      case 'medal-': e.medalsBought = Math.max(0, e.medalsBought - 1); break;
      default: return;
    }
    rerender();
  });
  body.addEventListener('change', ev => {
    const t = ev.target, k = t.dataset && t.dataset.ecoF; if (!k) return;
    const e = eco(); if (!e) return;
    if (k === 'fairy') e.fairyFree = t.checked;
    else if (e.draft) {
      if (k === 'base') e.draft.base = Math.max(1, Math.min(9999, parseInt(t.value, 10) || 1));
      else if (k === 'audit') e.draft.audit = t.checked;
      else if (k === 'to') e.draft.to = t.value;
    }
    rerender();
  });
}

/* Pour les téléphones : ce qui est en expertise (sans le détail du jet). */
function publicPending() {
  const e = eco(); if (!e) return [];
  const t = now();
  return e.pending.map(p => ({ name: p.name, etat: p.etat, value: p.value, when: CK() ? CK().labelIn(p.due - t) : '' }));
}

window.HSM_eco = { render, send, onTime, heal, healOf, publicPending, priceMult: () => infl().p, year, medalPrice, flash: () => flash };
})();
