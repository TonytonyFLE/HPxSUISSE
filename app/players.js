/* Joueurs : chaque joueur choisit le nom et la tête de son PJ (Laura, Delia, Björn restent les corps).
   Côté MJ : bouton « 🎭 Joueurs » ; on peut tout régler soi-même, ou ouvrir le choix sur les téléphones
   et valider ce que chaque joueur propose. Les têtes viennent de la garde-robe (tools/pj_wardrobe.py,
   fichiers « Laura tête Rose.png »…) ; le nom et la tête sont rangés sur la fiche du Carnet. */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const W = window.HSM_WARDROBE || { pjs: {} };
const MAX_NAME = 24;
const cleanName = v => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, MAX_NAME);
const headsOf = body => [{ id: '', name: 'D’origine' }, ...((W.pjs[body] && W.pjs[body].heads) || [])];
const faceRef = (body, head) => `s-pj-${body}-socle-face` + (head ? `-h-${head}` : '');

/* ==================== Téléphone du joueur ==================== */
if (H.viewer) {
  const KEY = 'hsm-my-pj';
  const btn = document.createElement('button');
  btn.id = 'my-perso-btn'; btn.textContent = '🎭 Mon perso'; btn.hidden = true;
  const ov = document.createElement('div'); ov.id = 'my-perso'; ov.hidden = true;
  document.body.append(btn, ov);
  let data = null, draft = null, sent = false;
  const myPj = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const mine = () => data && data.list.find(p => p.id === myPj());
  function render() {
    btn.hidden = !(data && data.open && data.list.length);
    if (btn.hidden) ov.hidden = true;
    if (ov.hidden || !data) return;
    const me = mine();
    if (!me) {
      ov.innerHTML = `<div class="ms-pick"><h2>Quel personnage joues-tu ?</h2>${data.list.map(p =>
        `<button class="ms-choice ms-or" data-pick="${esc(p.id)}">${p.heads[0] ? `<img src="${esc(p.heads.find(h => h.id === p.head) ? p.heads.find(h => h.id === p.head).src : p.heads[0].src)}" alt="">` : ''}<span>${esc(p.name || 'Sans nom')}</span></button>`).join('')}
        <button class="ms-close" data-close>Fermer</button></div>`;
      return;
    }
    if (!draft) draft = { name: me.pending ? me.pending.name : me.name, head: me.pending ? me.pending.head : me.head };
    const status = me.pending ? '⏳ Envoyé, le MJ doit valider.' : sent && me.name === draft.name && me.head === draft.head ? '✓ Validé par le MJ !' : '';
    ov.innerHTML = `<div class="pl-phone">
      <h2>Mon personnage</h2>
      <label>Mon nom <input data-f="name" maxlength="${MAX_NAME}" value="${esc(draft.name)}" autocomplete="off"></label>
      <p class="pl-sub">Ma tête</p>
      <div class="pl-heads">${me.heads.map(h => `<button data-head="${esc(h.id)}" class="${h.id === draft.head ? 'on' : ''}"><i><img src="${esc(h.src)}" alt=""></i><span>${esc(h.name)}</span></button>`).join('')}</div>
      <button class="primary pl-send" data-send ${cleanName(draft.name) ? '' : 'disabled'}>Envoyer au MJ</button>
      <p class="pl-status">${status}</p>
      <div class="pl-foot"><button data-other>Changer de personnage</button><button data-close>Fermer</button></div>
    </div>`;
  }
  btn.onclick = e => { e.stopPropagation(); ov.hidden = false; draft = null; render(); };
  ov.addEventListener('input', e => { if (e.target.dataset.f === 'name' && draft) { draft.name = e.target.value; const b = $('[data-send]', ov); if (b) b.disabled = !cleanName(draft.name); } });
  ov.addEventListener('click', e => {
    e.stopPropagation();
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.pick) { try { localStorage.setItem(KEY, t.dataset.pick); } catch (x) {} draft = null; if (H.hello) H.hello(); render(); return; }
    if ('close' in t.dataset) { ov.hidden = true; return; }
    if ('other' in t.dataset) { try { localStorage.removeItem(KEY); } catch (x) {} draft = null; render(); return; }
    if ('head' in t.dataset && draft) { draft.head = t.dataset.head; render(); return; }
    if ('send' in t.dataset && draft && mine()) {
      const ok = H.toGM && H.toGM({ type: 'perso', pj: myPj(), name: cleanName(draft.name), head: draft.head });
      sent = !!ok; const st = $('.pl-status', ov); if (st) st.textContent = ok ? '⏳ Envoyé, le MJ doit valider.' : 'Pas de connexion à la table, réessaie.';
    }
  });
  window.HSM_players = {
    update(p) {
      data = p && typeof p === 'object' && Array.isArray(p.list) ? p : null;
      if (data) data.list = data.list.filter(x => x && typeof x.id === 'string' && Array.isArray(x.heads));
      render();
    },
  };
  return;
}

/* ==================== Côté MJ ==================== */
function root() {
  const st = H.state;
  if (!st.players || typeof st.players !== 'object') st.players = { open: false, pending: {} };
  if (!st.players.pending || typeof st.players.pending !== 'object') st.players.pending = {};
  return st.players;
}
const NB = () => window.HSM_nb;
const sheets = () => (NB() && NB().playable ? NB().playable() : []);

const btn = document.createElement('button');
btn.id = 'btn-perso'; btn.title = 'Noms et têtes des joueurs'; btn.textContent = '🎭 Joueurs';
const live = $('#btn-live'); if (live) live.before(btn);
const dlg = document.createElement('dialog'); dlg.id = 'players-dialog';
document.body.appendChild(dlg);

function changed() { H.save(); if (NB()) NB().render(); else H.refreshWardrobe(); render(); }
function apply(c, name, head) {
  const n = cleanName(name); if (n) c.name = n;
  c.head = headsOf(NB().pjKey(c)).some(h => h.id === head) ? head : '';
}

function render() {
  const r = root();
  const n = Object.keys(r.pending).filter(id => sheets().some(c => c.id === id)).length;
  btn.textContent = n ? `🎭 Joueurs (${n})` : '🎭 Joueurs';
  btn.classList.toggle('new', n > 0);
  if (!dlg.open) return;
  const list = sheets();
  dlg.innerHTML = `<h3>Joueurs</h3>
    <p class="live-help">Chaque joueur garde un corps (Laura, Delia ou Björn) et ses tenues, mais choisit son nom et sa tête.</p>
    <label class="pl-open"><input type="checkbox" data-open ${r.open ? 'checked' : ''}> Ouvrir le choix sur les téléphones (bouton « 🎭 Mon perso »)</label>
    <div class="pl-civil-all"><span>Tenue de tout le monde :</span><button data-all="civil">👕 Habits civils</button><button data-all="robe">🧙 Robes de sorcier</button></div>
    ${list.length ? '' : '<p class="live-help">Aucune fiche de PJ avec des sprites dans le Carnet.</p>'}
    ${list.map(c => {
      const body = NB().pjKey(c), head = NB().headOf(c), p = r.pending[c.id];
      const ph = p ? headsOf(body).find(h => h.id === p.head) : null;
      return `<div class="pl-row" data-id="${esc(c.id)}">
        <img class="pl-face" src="${esc(H.spriteSrc(faceRef(body, head)))}" alt="">
        <div class="pl-main">
          <div class="pl-line"><input data-f="name" maxlength="${MAX_NAME}" value="${esc(c.name)}"><button data-civil class="pl-civil ${c.civil ? 'on' : ''}" title="Habits civils : avant l'achat des robes">${c.civil ? '👕 Civil' : '🧙 Robe'}</button><span class="pl-body">corps de ${esc(W.pjs[body].name)}</span></div>
          ${c.civil && !(W.pjs[body].layers || []).includes('civil') ? '<p class="pl-hint">Les sprites en habits civils ne sont pas encore là : le jeton garde la robe en attendant.</p>' : ''}
          <div class="pl-heads">${headsOf(body).map(h => `<button data-head="${esc(h.id)}" class="${h.id === head ? 'on' : ''}" title="${esc(h.name)}"><i><img src="${esc(H.spriteSrc(faceRef(body, h.id)))}" alt=""></i><span>${esc(h.name)}</span></button>`).join('')}</div>
          ${headsOf(body).length < 2 ? '<p class="pl-hint">Pas encore d’autre tête : voir le plan des sprites (« Laura tête Rose.png »…).</p>' : ''}
          ${p ? `<div class="pl-req">📱 Proposé : <b>${esc(p.name)}</b>&nbsp;· tête ${esc(ph ? ph.name : 'd’origine')}
            <button data-ok class="primary">✓ Valider</button><button data-no>✕ Refuser</button></div>` : ''}
        </div></div>`;
    }).join('')}
    <form method="dialog"><menu><button value="close" class="primary">Fermer</button></menu></form>`;
}
btn.onclick = () => { dlg.showModal(); render(); };
dlg.addEventListener('change', e => {
  if ('open' in e.target.dataset) { root().open = e.target.checked; H.save(); return; }
  const row = e.target.closest('[data-id]'); if (!row || e.target.dataset.f !== 'name') return;
  const c = sheets().find(x => x.id === row.dataset.id); if (!c) return;
  const n = cleanName(e.target.value); if (!n) { e.target.value = c.name; return; }
  c.name = n; changed();
});
dlg.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && b.dataset.all) { for (const c of sheets()) c.civil = b.dataset.all === 'civil'; changed(); return; }
  const row = b && b.closest('[data-id]'); if (!row) return;
  const c = sheets().find(x => x.id === row.dataset.id); if (!c) return;
  const r = root();
  if ('civil' in b.dataset) { c.civil = !c.civil; changed(); }
  else if ('head' in b.dataset) { apply(c, c.name, b.dataset.head); changed(); }
  else if ('ok' in b.dataset && r.pending[c.id]) { apply(c, r.pending[c.id].name, r.pending[c.id].head); delete r.pending[c.id]; changed(); }
  else if ('no' in b.dataset) { delete r.pending[c.id]; H.save(); render(); }
});

window.HSM_players = {
  // Proposition d'un téléphone : rangée en attente, le MJ valide.
  fromPlayer(msg) {
    if (!root().open || !msg || typeof msg.pj !== 'string') return;
    const c = sheets().find(x => x.id === msg.pj); if (!c) return;
    const name = cleanName(msg.name); if (!name) return;
    const head = headsOf(NB().pjKey(c)).some(h => h.id === msg.head) ? msg.head : '';
    root().pending[c.id] = { name, head, at: Date.now() };
    H.save(); render();
  },
  public() {
    const r = root(); if (!r.open) return { open: false, list: [] };
    return { open: true, list: sheets().map(c => { const body = NB().pjKey(c); return {
      id: c.id, name: c.name, head: NB().headOf(c), pending: r.pending[c.id] ? { name: r.pending[c.id].name, head: r.pending[c.id].head } : null,
      heads: headsOf(body).map(h => ({ id: h.id, name: h.name, src: H.spriteSrc(faceRef(body, h.id)) })) }; }) };
  },
  render,
};
render();
})();
