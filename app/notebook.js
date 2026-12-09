/* Carnet du MJ : notes, histoire, événements, fiches personnages.
   Tout est rangé dans state.notebook : sauvegardé avec la partie, annulable (⌘Z),
   jamais envoyé aux téléphones. */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const STATS = [['int', 'INT'], ['cha', 'CHA'], ['agi', 'AGI'], ['vol', 'VOL']];

const STORY = `LE MONDE
- La magie suisse coule en 7 flux. Helvetia en est la gardienne.
- Le Cor des Alpes sonne depuis le Cervin tous les 777 ans.
- Le Conseil Fédéral Magique compte 7 sièges cantonaux.

L'ÉCOLE : Hörnli School Magical
- Maisons : Schmitelingrrr, Pescolupi, Zurichatt, Barryland.
- Énigme de l'histoire de la magie : Lait → Fromage → Temps → Argent → Vin → Roc → Air.

L'INTRIGUE (ce que les joueurs ignorent)
- …

CE QUE LES JOUEURS SAVENT DÉJÀ
- …

FILS EN SUSPENS
- …`;

function nb() {
  const st = H.state;
  if (!st.notebook) st.notebook = { open: false, tab: 'notes', notes: '', story: STORY, events: [], sheets: [
    { id: uid(), name: 'Bjorn', kind: 'PJ', house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' },
    { id: uid(), name: 'Delia', kind: 'PJ', house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' },
    { id: uid(), name: 'Laura', kind: 'PJ', house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' },
  ] };
  return st.notebook;
}

const panel = $('#notebook'), body = $('#nb-body'), btn = $('#btn-notebook');

function render() {
  const n = nb();
  panel.hidden = !n.open;
  btn.classList.toggle('on', n.open);
  document.querySelectorAll('#notebook .nb-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === n.tab));
  const sc = document.activeElement && panel.contains(document.activeElement) ? null : body.scrollTop;
  if (n.tab === 'notes') body.innerHTML = `<p class="nb-help">Notes libres de la séance. Tout s'enregistre tout seul.</p>
    <textarea class="nb-big" data-f="notes" placeholder="Ex. : Laura a promis de rendre le livre à la bibliothécaire…">${esc(n.notes)}</textarea>`;
  else if (n.tab === 'story') body.innerHTML = `<p class="nb-help">Histoire, secrets et intrigue. Visible par toi seul.</p>
    <textarea class="nb-big" data-f="story">${esc(n.story)}</textarea>`;
  else if (n.tab === 'events') body.innerHTML = renderEvents(n);
  else body.innerHTML = renderSheets(n);
  if (sc != null) body.scrollTop = sc;
}

function renderEvents(n) {
  const cur = H.state.current;
  const items = n.events.map((e, i) => `<div class="nb-card ev${e.done ? ' done' : ''}" data-ev="${esc(e.id)}">
      <div class="ev-head">
        <input type="checkbox" data-a="ev-done" ${e.done ? 'checked' : ''} title="Fait">
        <input class="ev-title" data-ef="title" value="${esc(e.title)}" placeholder="Titre de l'événement">
        <button data-a="ev-up" title="Monter" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button data-a="ev-del" title="Supprimer">✕</button>
      </div>
      <textarea data-ef="text" rows="2" placeholder="Ce qui se passe, ce que disent les PNJ…">${esc(e.text)}</textarea>
      <div class="ev-foot">${e.scene ? `<button data-a="ev-go" class="ev-scene" title="Afficher cette scène">▶ ${esc(H.sceneLabel(e.scene) || 'Scène')}</button><button data-a="ev-unlink" title="Retirer le lien">✕</button>` :
        `<button data-a="ev-link" ${cur ? '' : 'disabled'}>Lier à la scène affichée</button>`}</div>
    </div>`).join('');
  const done = n.events.filter(e => e.done).length;
  return `<p class="nb-help">Les événements du chapitre, dans l'ordre. Coche-les au fur et à mesure (${done}/${n.events.length}). Un événement lié à une scène l'affiche en un clic.</p>
    ${items || '<p class="nb-empty">Aucun événement pour l\'instant.</p>'}
    <button class="primary nb-add" data-a="ev-add">+ Ajouter un événement</button>`;
}

function renderSheets(n) {
  const cards = n.sheets.map(c => {
    const src = c.portrait && H.hasSprite(c.portrait) ? H.spriteSrc(c.portrait) : '';
    return `<div class="nb-card sheet" data-sh="${esc(c.id)}">
      <div class="sh-top">
        <div class="sh-portrait" title="Glisse ici un personnage depuis la bibliothèque">${src ? `<img src="${esc(src)}" alt="">` : '<span>Glisse un<br>portrait ici</span>'}</div>
        <div class="sh-id">
          <input class="sh-name" data-sf="name" value="${esc(c.name)}" placeholder="Nom">
          <div class="sh-row">
            <select data-sf="kind">${['PJ', 'PNJ', 'Créature'].map(k => `<option${c.kind === k ? ' selected' : ''}>${k}</option>`).join('')}</select>
            <input data-sf="house" value="${esc(c.house)}" placeholder="Maison">
          </div>
          <input data-sf="player" value="${esc(c.player)}" placeholder="${c.kind === 'PJ' ? 'Joué par…' : 'Rôle / lieu'}">
        </div>
      </div>
      <div class="sh-stats">${STATS.map(([k, l]) => `<label>${l}<span class="stepper"><button data-a="st-" data-k="${k}">−</button><b>${c[k] >= 0 ? '+' : ''}${c[k]}</b><button data-a="st+" data-k="${k}">+</button></span><button class="roll" data-a="roll" data-k="${k}" title="Lancer d20 + ${l}">🎲</button></label>`).join('')}
        <label>PV<span class="stepper"><button data-a="hp-">−</button><b>${c.hp}/${c.hpMax}</b><button data-a="hp+">+</button></span><button class="roll" data-a="hpmax" title="PV max +1">max+</button></label>
      </div>
      <div class="sh-roll" hidden></div>
      <textarea data-sf="spells" rows="2" placeholder="Sorts (4 maximum, débloqués par niveau)">${esc(c.spells)}</textarea>
      <input data-sf="fetish" value="${esc(c.fetish)}" placeholder="Objet fétiche (1 fois par scène)">
      <textarea data-sf="notes" rows="2" placeholder="Notes, secrets, liens…">${esc(c.notes)}</textarea>
      <div class="sh-foot"><button data-a="sh-place" ${c.portrait ? '' : 'disabled title="Ajoute d\'abord un portrait"'}>Poser sur la scène</button><button data-a="sh-del" class="danger">Supprimer</button></div>
    </div>`;
  }).join('');
  return `<p class="nb-rule"><b>Règle</b> : d20 + stat. Facile 10 · Moyen 13 · Difficile 16. Stats de +0 à +3. 10 PV, dégâts d4 à d6.</p>
    ${cards || '<p class="nb-empty">Aucune fiche.</p>'}
    <div class="nb-add-row"><button class="primary" data-a="sh-add" data-kind="PJ">+ Fiche PJ</button><button data-a="sh-add" data-kind="PNJ">+ Fiche PNJ</button></div>`;
}

/* Saisie de texte : on met à jour l'état sans tout redessiner. */
body.addEventListener('input', e => {
  const n = nb(), t = e.target;
  if (t.dataset.f) n[t.dataset.f] = t.value;
  else if (t.dataset.ef) { const ev = n.events.find(x => x.id === t.closest('[data-ev]').dataset.ev); if (ev) ev[t.dataset.ef] = t.value; }
  else if (t.dataset.sf) {
    const c = n.sheets.find(x => x.id === t.closest('[data-sh]').dataset.sh); if (!c) return;
    c[t.dataset.sf] = t.value;
    if (t.dataset.sf === 'kind') { H.save(); render(); return; }
  } else return;
  H.save();
});
body.addEventListener('change', e => {
  if (e.target.dataset.a !== 'ev-done') return;
  const ev = nb().events.find(x => x.id === e.target.closest('[data-ev]').dataset.ev);
  if (ev) { ev.done = e.target.checked; H.save(); render(); }
});

body.addEventListener('click', e => {
  const b = e.target.closest('button[data-a]'); if (!b) return;
  const n = nb(), a = b.dataset.a;
  const evEl = b.closest('[data-ev]'), shEl = b.closest('[data-sh]');
  const ev = evEl && n.events.find(x => x.id === evEl.dataset.ev);
  const c = shEl && n.sheets.find(x => x.id === shEl.dataset.sh);
  switch (a) {
    case 'ev-add': n.events.push({ id: uid(), title: '', text: '', done: false, scene: null }); break;
    case 'ev-del': if (!confirm('Supprimer cet événement ?')) return; n.events = n.events.filter(x => x !== ev); break;
    case 'ev-up': { const i = n.events.indexOf(ev); if (i > 0) { n.events.splice(i, 1); n.events.splice(i - 1, 0, ev); } break; }
    case 'ev-link': if (ev && H.state.current) ev.scene = H.state.current; break;
    case 'ev-unlink': if (ev) ev.scene = null; break;
    case 'ev-go': if (ev && ev.scene) { H.setScene(ev.scene); render(); } return;
    case 'sh-add': n.sheets.push({ id: uid(), name: '', kind: b.dataset.kind, house: '', player: '', portrait: '', int: 0, cha: 0, agi: 0, vol: 0, hp: 10, hpMax: 10, spells: '', fetish: '', notes: '' }); break;
    case 'sh-del': if (!confirm(`Supprimer la fiche ${c.name || ''} ?`)) return; n.sheets = n.sheets.filter(x => x !== c); break;
    case 'st-': c[b.dataset.k] = Math.max(-1, c[b.dataset.k] - 1); break;
    case 'st+': c[b.dataset.k] = Math.min(5, c[b.dataset.k] + 1); break;
    case 'hp-': c.hp = Math.max(0, c.hp - 1); break;
    case 'hp+': c.hp = Math.min(c.hpMax, c.hp + 1); break;
    case 'hpmax': c.hpMax += 1; break;
    case 'roll': {
      const a32 = new Uint32Array(1); crypto.getRandomValues(a32);
      const d = 1 + (a32[0] % 20), mod = c[b.dataset.k], tot = d + mod;
      const lvl = d === 20 ? 'réussite critique !' : d === 1 ? 'échec critique…' : tot >= 16 ? 'réussit même le difficile (16)' : tot >= 13 ? 'réussit le moyen (13)' : tot >= 10 ? 'réussit le facile (10)' : 'échoue';
      const out = shEl.querySelector('.sh-roll'); out.hidden = false;
      out.textContent = `${c.name || 'Personnage'} · ${b.dataset.k.toUpperCase()} : d20 = ${d} ${mod >= 0 ? '+' : '−'} ${Math.abs(mod)} = ${tot} → ${lvl}`;
      return;
    }
    case 'sh-place': {
      if (!c.portrait) return;
      const t = H.addToken(c.portrait, 50, 85); if (!t) return;
      t.name = c.name || t.name; t.showLabel = true; t.hp = c.hp; t.hpMax = c.hpMax;
      H.save(); H.renderTokens(); return;
    }
    default: return;
  }
  H.save(); render();
});

/* Glisser un personnage de la bibliothèque sur une fiche = portrait. */
body.addEventListener('dragover', e => { const sh = e.target.closest('[data-sh]'); if (sh && [...e.dataTransfer.types].includes('text/hsm-sprite')) { e.preventDefault(); sh.classList.add('drop'); } });
body.addEventListener('dragleave', e => { const sh = e.target.closest('[data-sh]'); if (sh) sh.classList.remove('drop'); });
body.addEventListener('drop', e => {
  const sh = e.target.closest('[data-sh]'); if (!sh) return;
  e.preventDefault(); e.stopPropagation(); sh.classList.remove('drop');
  const ref = e.dataTransfer.getData('text/hsm-sprite'); const c = nb().sheets.find(x => x.id === sh.dataset.sh);
  if (c && ref) { c.portrait = ref; H.save(); render(); }
});

document.querySelectorAll('#notebook .nb-tab').forEach(b => b.onclick = () => { nb().tab = b.dataset.tab; H.save(); render(); });
btn.onclick = () => { const n = nb(); n.open = !n.open; H.save(); render(); };
$('#nb-close').onclick = () => { nb().open = false; H.save(); render(); };
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select')) return;
  if ((e.key === 'n' || e.key === 'N') && !e.metaKey && !e.ctrlKey) { btn.click(); }
});

window.HSM_nb = { render };
render();
})();
