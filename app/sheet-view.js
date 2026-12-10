/* Fiche personnage sur le téléphone du joueur (vue joueur seulement).
   Les fiches arrivent avec l'état de la table ; chaque joueur choisit la sienne une fois. */
(() => {
'use strict';
const H = window.HSM;
if (!H || !H.viewer) return;
const KEY = 'hsm-my-pj';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeSrc = s => (typeof s === 'string' && (/^data:image\//.test(s) || /^assets\/[\w\-./]+$/.test(s))) ? s : '';
const COLORS = ['bleu', 'violet', 'vert', 'or', 'rouge'];
let sheets = [], open = false;

const btn = document.createElement('button');
btn.id = 'my-sheet-btn'; btn.textContent = '📜 Ma fiche'; btn.hidden = true;
const ov = document.createElement('div');
ov.id = 'my-sheet'; ov.hidden = true;
document.body.append(btn, ov);

function mine() {
  let id = null; try { id = localStorage.getItem(KEY); } catch (e) {}
  return sheets.find(s => s.id === id) || null;
}
function render() {
  btn.hidden = !sheets.length;
  ov.hidden = !open;
  if (!open) return;
  const c = mine();
  if (!c) {
    ov.innerHTML = `<div class="ms-pick"><h2>Quel est ton personnage ?</h2>${sheets.map(s =>
      `<button class="ms-choice ms-${COLORS.includes(s.color) ? s.color : 'or'}" data-pick="${esc(s.id)}">${safeSrc(s.portrait) ? `<img src="${esc(safeSrc(s.portrait))}" alt="">` : ''}<span>${esc(s.name || 'Sans nom')}</span></button>`).join('')}
      <button class="ms-close" data-close>Fermer</button></div>`;
    return;
  }
  const pct = Math.max(0, Math.min(100, 100 * (+c.hp || 0) / (+c.hpMax || 1)));
  const stat = v => `${(+v || 0) >= 0 ? '+' : '−'}${Math.abs(+v || 0)}`;
  const slots = (Array.isArray(c.slots) ? c.slots : []).map(sl => sl && sl.open
    ? `<div class="ms-slot open"><span class="ms-ic">✨</span><div><b>${esc(sl.name)}</b>${sl.desc ? `<small>${esc(sl.desc)}</small>` : ''}</div></div>`
    : `<div class="ms-slot"><span class="ms-ic">🔒</span><b>${sl && +sl.lvl > 0 ? 'Lv. ' + (+sl.lvl) : '???'}</b></div>`).join('');
  const col = v => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) ? v : '';
  const equip = Array.isArray(c.equip) && c.equip.some(q => q && (safeSrc(q.src) || q.name)) ? `<div class="ms-equip">${c.equip.filter(q => q && typeof q === 'object' && !(q.k === 'layer' && !safeSrc(q.src) && !q.name)).slice(0, 6).map(q =>
    `<div class="ms-eq${safeSrc(q.src) ? '' : ' empty'}"${col(q.col) ? ` style="border-color:${col(q.col)}"` : ''}>${safeSrc(q.src) ? `<img src="${esc(safeSrc(q.src))}" alt="">` : `<span class="ms-eq-ic">${esc(q.ic)}</span>`}
      <div class="ms-eq-txt"><b>${esc(q.n)}${q.rar ? ` · <i${col(q.col) ? ` style="color:${col(q.col)}"` : ''}>${esc(q.rar)}</i>` : ''}</b>${q.name ? `<strong>${esc(q.name)}</strong>` : ''}${Array.isArray(q.desc) ? q.desc.slice(0, 6).map(l => `<small>${esc(l)}</small>`).join('') : ''}</div></div>`).join('')}</div>` : '';
  const lines = t => esc(t).split('\n').filter(Boolean).map(l => `<li>${l}</li>`).join('');
  ov.innerHTML = `<div class="ms-card ms-${COLORS.includes(c.color) ? c.color : 'or'}">
    <div class="ms-top">
      <div class="ms-head"><span class="ms-name">${esc(c.name)}</span><span class="ms-bar"><i style="width:${pct}%"></i></span></div>
      <div class="ms-body">
        ${safeSrc(c.portrait) ? `<img class="ms-portrait" src="${esc(safeSrc(c.portrait))}" alt="">` : '<div class="ms-portrait"></div>'}
        <div class="ms-info"><span class="ms-hp">${+c.hp || 0}/${+c.hpMax || 0}</span>${c.role ? `<span class="ms-role">${esc(c.role)}</span>` : ''}${c.house ? `<span class="ms-house">${esc(c.house)}</span>` : ''}<span class="ms-lv">Lv. ${+c.level || 1}</span></div>
      </div>
    </div>
    ${equip}
    ${slots}
    <div class="ms-item"><b>${esc(c.item || 'Magical item')}</b>${c.itemDesc ? `<small>${esc(c.itemDesc)}</small>` : ''}</div>
    <div class="ms-more">
      <div class="ms-stats"><span>INT <b>${stat(c.int)}</b></span><span>CHA <b>${stat(c.cha)}</b></span><span>AGI <b>${stat(c.agi)}</b></span><span>VOL <b>${stat(c.vol)}</b></span></div>
      <p class="ms-rule">Jet = d20 + stat · Facile 10 · Moyen 13 · Difficile 16</p>
      ${c.skills ? `<h4>Compétences</h4><ul>${lines(c.skills)}</ul>` : ''}
      ${c.fetish ? `<h4>Objet fétiche</h4><p>${esc(c.fetish)} <small>(1 fois par scène)</small></p>` : ''}
      ${c.inventory ? `<h4>Inventaire</h4><ul>${lines(c.inventory)}</ul>` : ''}
    </div>
    <div class="ms-actions"><button data-change>Changer de personnage</button><button class="ms-close" data-close>Retour à la scène</button></div>
  </div>`;
}
btn.onclick = e => { e.stopPropagation(); open = true; render(); };
ov.addEventListener('click', e => {
  e.stopPropagation();
  const p = e.target.closest('[data-pick]');
  if (p) { try { localStorage.setItem(KEY, p.dataset.pick); } catch (x) {} if (H.hello) H.hello(); render(); return; }
  if (e.target.closest('[data-change]')) { try { localStorage.removeItem(KEY); } catch (x) {} if (H.hello) H.hello(); render(); return; }
  if (e.target.closest('[data-close]')) { open = false; render(); }
});
window.HSM_sheetView = { update(list) { sheets = list.filter(s => s && typeof s === 'object' && typeof s.id === 'string'); render(); } };
})();
