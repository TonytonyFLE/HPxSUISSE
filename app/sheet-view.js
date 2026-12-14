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
    : `<div class="ms-slot"><span class="ms-ic">🔒</span><b>${sl && +sl.lvl > 0 ? 'Lv. ' + String(+sl.lvl).replace('.', ',') : '???'}</b></div>`).join('');
  const col = v => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) ? v : '';
  const equip = Array.isArray(c.equip) && c.equip.some(q => q && (safeSrc(q.src) || q.name)) ? `<div class="ms-equip">${c.equip.filter(q => q && typeof q === 'object' && !(q.k === 'layer' && !safeSrc(q.src) && !q.name)).slice(0, 6).map(q =>
    `<div class="ms-eq${safeSrc(q.src) ? '' : ' empty'}"${col(q.col) ? ` style="border-color:${col(q.col)}"` : ''}>${safeSrc(q.src) ? `<img src="${esc(safeSrc(q.src))}" alt="">` : `<span class="ms-eq-ic">${esc(q.ic)}</span>`}
      <div class="ms-eq-txt"><b>${esc(q.n)}${q.rar ? ` · <i${col(q.col) ? ` style="color:${col(q.col)}"` : ''}>${esc(q.rar)}</i>` : ''}</b>${q.name ? `<strong>${esc(q.name)}</strong>` : ''}${Array.isArray(q.desc) ? q.desc.slice(0, 6).map(l => `<small>${esc(l)}</small>`).join('') : ''}</div></div>`).join('')}</div>` : '';
  const lines = t => esc(t).split('\n').filter(Boolean).map(l => `<li>${l}</li>`).join('');
  /* Poches (3, + la poche secrète d'une robe) et Sac magique du groupe (voir app/inventory.js). */
  const invItem = x => `${safeSrc(x.src) ? `<img src="${esc(safeSrc(x.src))}" alt="">` : `<span class="ms-inv-ic">${esc(x.ic)}</span>`}${+x.qty > 1 ? `<i class="ms-inv-qty">×${+x.qty}</i>` : ''}`;
  const pockets = Array.isArray(c.pockets) && c.pockets.length ? `<div class="ms-pockets"><h4>👝 Mes poches</h4><div class="ms-pk-row">${c.pockets.slice(0, 6).map(p => {
    const x = p && p.item && typeof p.item === 'object' ? p.item : null;
    return `<div class="ms-pk${x ? '' : ' empty'}${p && p.secret ? ' secret' : ''}"${x && col(x.col) ? ` style="border-color:${col(x.col)}"` : ''}>${x ? invItem(x) : `<span class="ms-inv-ic">${p && p.secret ? '🤫' : '👝'}</span>`}
      <small>${x ? esc(x.name) : p && p.secret ? 'Poche secrète' : 'vide'}</small>${x && x.desc ? `<em>${esc(x.desc)}</em>` : ''}</div>`; }).join('')}</div></div>` : '';
  const bg = c.bag && typeof c.bag === 'object' && Array.isArray(c.bag.items) ? c.bag : null;
  const mineBag = bg && bg.holder === c.id;
  const bagHtml = bg && (bg.holder || bg.items.length) ? `<h4>🎒 Sac magique${bg.holderName ? ' de ' + esc(bg.holderName) : ''}${+bg.cap > 0 ? ` <small>(${bg.items.length}/${+bg.cap})</small>` : ''}</h4>
      <p class="ms-rule">${bg.access === 'all' ? 'Tout le groupe peut y prendre un objet.' : mineBag ? 'C\'est toi qui le portes : personne d\'autre n\'y fouille. En combat, sortir un objet prend ton action.' : `Seul·e ${esc(bg.holderName || 'son porteur')} y fouille : demande ! En combat, sortir un objet lui prend son action.`}</p>
      ${bg.items.length ? `<div class="ms-bag">${bg.items.slice(0, 200).filter(x => x && typeof x === 'object').map(x => `<div class="ms-bag-it"${col(x.col) ? ` style="border-color:${col(x.col)}"` : ''}><div class="ms-bag-img">${invItem(x)}</div><div><b>${esc(x.name)}</b>${x.desc ? `<small>${esc(x.desc)}</small>` : ''}</div></div>`).join('')}</div>` : '<p>Vide pour l\'instant.</p>'}
      ${Array.isArray(bg.pending) && bg.pending.length ? `<h4>🏦 En expertise chez les gobelins</h4><ul>${bg.pending.slice(0, 20).filter(p => p && typeof p === 'object').map(p => `<li><b>${esc(p.name)}</b> · ${esc(p.etat)} · ${+p.value || 0} Batzen <small>(virement ${esc(p.when)})</small></li>`).join('')}</ul>` : ''}` : '';
  /* Médailles (Delia) : 1 par affrontement, 3 au plus ; après un jet raté, en dépenser une pour lancer la pièce. */
  const CO = window.HSM_coins;
  /* Bourse : les Batzen empilés par valeur (50, 10, 5, 2, 1). */
  const purseHtml = CO ? `<div class="ms-purse"><h4>🪙 Ma bourse <small>${Math.max(0, Math.floor(+c.gold || 0))} Batzen</small></h4>${CO.stack(c.gold, 'bz-big')}</div>` : '';
  const mMax = Math.max(1, Math.min(5, +c.medalMax || 3)), mN = Math.max(0, Math.min(mMax, +c.medals || 0));
  const medals = c.medals != null ? `<div class="ms-medals"><h4>🏅 Mon médaillier <small>${mN}/${mMax}</small></h4>
      ${CO ? `<div class="md-row">${CO.medal(mN > 0, true)}${CO.medalStack(mN, mMax)}</div>` : `<div class="ms-md-pips">${Array.from({ length: mMax }, (_, i) => `<i class="${i < mN ? 'on' : ''}">🏅</i>`).join('')}</div>`}
      <p class="ms-rule">Les médailles sont rares : un exploit en rapporte parfois une, sinon le Bureau d'évaluation en vend (de plus en plus cher). Après un jet raté, dépense-en une et lance la pièce : pile = tu relances.</p>
      <button class="ms-coin" data-coin ${mN > 0 ? '' : 'disabled'}>🪙 Dépenser une médaille et lancer la pièce</button></div>` : '';
  ov.innerHTML = `<div class="ms-card ms-${COLORS.includes(c.color) ? c.color : 'or'}">
    <div class="ms-top">
      <div class="ms-head"><span class="ms-name">${esc(c.name)}</span><span class="ms-bar"><i style="width:${pct}%"></i></span></div>
      <div class="ms-body">
        ${safeSrc(c.portrait) ? `<img class="ms-portrait" src="${esc(safeSrc(c.portrait))}" alt="">` : '<div class="ms-portrait"></div>'}
        <div class="ms-info"><span class="ms-hp">${+c.hp || 0}/${+c.hpMax || 0}</span>${c.role ? `<span class="ms-role">${esc(c.role)}</span>` : ''}${c.house ? `<span class="ms-house">${esc(c.house)}</span>` : ''}<span class="ms-lv">Lv. ${String(+c.level || 1).replace('.', ',')}${+c.stars ? ` · ⭐ ${+c.stars}` : ''}</span><span class="ms-gold" title="Bourse">🪙 ${+c.gold || 0} Batzen</span></div>
      </div>
    </div>
    ${equip}
    ${purseHtml}
    ${pockets}
    ${slots}
    ${medals}
    <div class="ms-item"><b>${esc(c.item || 'Magical item')}</b>${c.itemDesc ? `<small>${esc(c.itemDesc)}</small>` : ''}</div>
    <div class="ms-more">
      <div class="ms-stats"><span>INT <b>${stat(c.int)}</b></span><span>CHA <b>${stat(c.cha)}</b></span><span>AGI <b>${stat(c.agi)}</b></span><span>VOL <b>${stat(c.vol)}</b></span></div>
      <p class="ms-rule">Jet = d20 + stat · Facile 10 · Moyen 13 · Difficile 16</p>
      ${c.skills ? `<h4>Compétences</h4><ul>${lines(c.skills)}</ul>` : ''}
      ${c.fetish ? `<h4>Objet fétiche</h4><p>${esc(c.fetish)} <small>(1 fois par scène)</small></p>` : ''}
      ${bagHtml}
      ${c.inventory ? `<h4>Bourse et divers</h4><ul>${lines(c.inventory)}</ul>` : ''}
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
  const cb = e.target.closest('[data-coin]');
  if (cb && !cb.disabled) { if (H.toGM && H.toGM({ type: 'coin' })) { open = false; render(); } return; } // le résultat s'affiche sur la scène
  if (e.target.closest('[data-close]')) { open = false; render(); }
});
window.HSM_sheetView = { update(list) { sheets = list.filter(s => s && typeof s === 'object' && typeof s.id === 'string'); render(); } };
})();
