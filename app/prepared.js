/* Scènes préparées : le MJ compose une scène à l'avance (décor, personnages et positions, ambiance,
   météo, carton titre et heure à afficher au lancement), la range dans sa liste, la télécharge en fichier
   « .hsmscene » et la recharge plus tard (ou sur un autre ordinateur) pour la poser sur une table.
   - La liste est rangée dans state.prepared : sauvegardée avec la partie, annulable (⌘Z).
   - Les positions sont en % de la scène (toujours en 16:9) : elles se retrouvent quelle que soit la taille de l'écran.
   - Les images ajoutées avec « + Images » partent dans le fichier (data URL) et reviennent à l'import.
   Format du fichier : voir FORMAT ci-dessous et le README (« Scènes préparées »). */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FORMAT = 'hsm-scene', VERSION = 1, EXT = '.hsmscene';
const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const pad = n => String(n).padStart(2, '0');
const hm = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const num = (v, d, a, b) => Number.isFinite(+v) && v !== null && v !== '' ? Math.min(b, Math.max(a, +v)) : d;
const txt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').slice(0, n);

function list() { const st = H.state; if (!Array.isArray(st.prepared)) st.prepared = []; return st.prepared; }

/* ---------- Nettoyage (tout ce qui vient d'un fichier passe par là) ---------- */
function cleanToken(t, okRef) {
  if (!t || typeof t !== 'object' || typeof t.ref !== 'string' || !okRef(t.ref)) return null;
  const o = { id: H.uid(), ref: t.ref, name: txt(t.name || 'Élément', 60), x: num(t.x, 50, 0, 100), y: num(t.y, 85, 2, 110), h: num(t.h, 24, 3, 250),
    flip: !!t.flip, states: Array.isArray(t.states) ? t.states.filter(s => typeof s === 'string' && /^[\w-]{1,24}$/.test(s)).slice(0, 12) : [],
    showLabel: !!t.showLabel, hp: num(t.hp, 10, -999, 9999), hpMax: num(t.hpMax, 10, 1, 9999), showHp: !!t.showHp, hidden: !!t.hidden, z: num(t.z, 0, -50, 50) };
  if (typeof t.pose === 'string' && /^[\w-]{1,24}$/.test(t.pose)) o.pose = t.pose;
  if (t.noFx) o.noFx = true;
  if (typeof t.mood === 'string' && /^[a-z]{1,16}$/.test(t.mood)) o.mood = t.mood;
  if (t.fx && typeof t.fx === 'object') o.fx = { robe: txt(t.fx.robe, 30), wand: txt(t.fx.wand, 30), rar: txt(t.fx.rar, 12) };
  return o;
}
function cleanPrep(p, okRef) {
  if (!p || typeof p !== 'object') return null;
  const d = p.decor && typeof p.decor === 'object' ? p.decor : { id: p.decor };
  const decor = H.sceneMeta(d.id) ? d.id : H.sceneByName(d.name);
  if (!decor) return null;
  const tokens = (Array.isArray(p.tokens) ? p.tokens : []).slice(0, 200).map(t => cleanToken(t, okRef)).filter(Boolean);
  const title = p.title && typeof p.title === 'object' && txt(p.title.t, 120).trim() ? { t: txt(p.title.t, 120), s: txt(p.title.s, 160) } : null;
  const clock = p.clock && typeof p.clock === 'object' && Number.isFinite(+p.clock.day) && Number.isFinite(+p.clock.min)
    ? { day: num(p.clock.day, 0, 0, 6) | 0, min: num(p.clock.min, 0, 0, 1439) | 0 } : null;
  return { id: H.uid(), name: txt(p.name, 80).trim() || H.sceneMeta(decor).name, note: txt(p.note, 2000), decor,
    filter: typeof p.filter === 'string' && H.filters[p.filter] ? p.filter : 'normal',
    weather: ['', 'snow', 'rain', 'sparkles', 'leaves'].includes(p.weather) ? p.weather : '',
    tokens, sounds: SND() ? SND().cleanPins(p.sounds) : [], title, clock, at: txt(p.at, 30) || new Date().toISOString(), lost: Array.isArray(p.tokens) ? p.tokens.length - tokens.length : 0 };
}
const copyTokens = tokens => tokens.map(t => ({ ...JSON.parse(JSON.stringify(t)), id: H.uid() }));
// Déclencheurs sonores (app/sounds.js) : gardés avec la scène, jamais montrés aux joueurs.
const SND = () => window.HSM_sounds;
const copyPins = arr => SND() ? SND().copyPins(arr) : [];

/* ---------- Préparer depuis la scène en cours ---------- */
function fromStage(form) {
  const cur = H.editedScene(); if (!cur) return null;
  const s = cur.scene, meta = H.sceneMeta(cur.decor);
  return { id: H.uid(), name: txt(form.name, 80).trim() || meta.name, note: txt(form.note, 2000), decor: cur.decor,
    filter: s.filter || 'normal', weather: s.weather || '', tokens: copyTokens(s.tokens), sounds: copyPins(s.sounds),
    title: form.title && form.title.t.trim() ? form.title : null, clock: form.clock, at: new Date().toISOString() };
}

/* ---------- Fichier .hsmscene ---------- */
async function fileFor(items) {
  const images = {};
  for (const p of items) for (const t of p.tokens) if (t.ref.startsWith('c-') && !images[t.ref]) { const im = await H.customImage(t.ref); if (im) images[t.ref] = im; }
  const r = $('#stage').getBoundingClientRect();
  return {
    format: FORMAT, version: VERSION, app: 'Hörnli School Magical · table de jeu',
    exportedAt: new Date().toISOString(),
    // Indicatif : la scène est toujours en 16:9 et les positions sont relatives, la résolution d'origine ne sert qu'à titre d'information.
    screen: { width: window.innerWidth, height: window.innerHeight, stage: { width: Math.round(r.width), height: Math.round(r.height) }, ratio: '16:9',
      units: 'x et y en % de la largeur et de la hauteur de la scène (pied du personnage) ; h = hauteur du personnage en % de la hauteur de la scène' },
    scenes: items.map(p => {
      const meta = H.sceneMeta(p.decor) || { id: p.decor, name: '', group: '' };
      return { name: p.name, note: p.note, decor: { id: meta.id, name: meta.name, group: meta.group },
        filter: p.filter, filterLabel: H.filters[p.filter] || '', weather: p.weather,
        title: p.title, clock: p.clock ? { ...p.clock, label: `${DAYS[p.clock.day]} ${hm(p.clock.min)}` } : null,
        tokens: p.tokens.map(({ id, ...t }) => t), sounds: (p.sounds || []).map(({ id, ...x }) => x), at: p.at };
    }),
    images,
    // Sons ajoutés par le MJ (liens) utilisés par les déclencheurs de ces scènes.
    soundDefs: SND() ? SND().defsFor(items.flatMap(p => p.sounds || [])) : [],
  };
}
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'scene';
async function download(items, name) {
  const blob = new Blob([JSON.stringify(await fileFor(items), null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name + EXT; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function importFiles(files) {
  let added = 0, skipped = 0, lost = 0; const errors = [];
  for (const f of files) {
    let data = null;
    try { data = JSON.parse(await f.text()); } catch (e) { errors.push(f.name); continue; }
    if (!data || data.format !== FORMAT || !Array.isArray(data.scenes)) {
      errors.push(f.name + (data && data.state ? ' (c’est une sauvegarde de partie : bouton « Charger »)' : '')); continue;
    }
    const images = data.images && typeof data.images === 'object' ? data.images : {};
    const okIds = new Set();
    for (const id of Object.keys(images).slice(0, 100)) if (await H.addCustomData(id, images[id])) okIds.add(id);
    const okRef = ref => okIds.has(ref) || H.hasSprite(ref);
    if (SND()) SND().importDefs(data.soundDefs);
    for (const raw of data.scenes.slice(0, 100)) {
      const p = cleanPrep(raw, okRef); if (!p) { skipped++; continue; }
      lost += p.lost; delete p.lost; list().push(p); added++;
    }
  }
  H.save();
  const msg = [added ? `${added} scène${added > 1 ? 's' : ''} ajoutée${added > 1 ? 's' : ''}.` : 'Aucune scène ajoutée.',
    skipped ? `${skipped} ignorée${skipped > 1 ? 's' : ''} (décor introuvable).` : '',
    lost ? `${lost} personnage${lost > 1 ? 's' : ''} introuvable${lost > 1 ? 's' : ''} retiré${lost > 1 ? 's' : ''}.` : '',
    errors.length ? `Fichier illisible : ${errors.join(', ')}.` : ''].filter(Boolean).join(' ');
  open(); flash(msg);
}

/* ---------- Poser sur une table ---------- */
function place(p, i) {
  const ok = H.putScene(i, p.decor, { filter: p.filter, weather: p.weather, tokens: copyTokens(p.tokens), sounds: copyPins(p.sounds),
    prep: { id: p.id, name: p.name, note: p.note }, ...(p.title || p.clock ? { cue: { title: p.title, clock: p.clock } } : {}) });
  if (!ok) { flash('Décor introuvable.'); return; }
  flash(`« ${p.name} » posée sur ${H.tableNames[i]}${i === H.state.live ? ' (en direct)' : ''}. ⌘Z pour annuler.`);
}

/* ---------- Interface ---------- */
const btn = document.createElement('button');
btn.id = 'btn-prep'; btn.title = 'Préparer des scènes à l’avance, les télécharger et les recharger (S)'; btn.textContent = '🎬 Scènes prêtes';
const nbBtn = $('#btn-notebook'); if (nbBtn) nbBtn.before(btn);
const dlg = document.createElement('dialog'); dlg.id = 'prep-dialog';
document.body.appendChild(dlg);
const picker = document.createElement('input'); picker.type = 'file'; picker.accept = EXT + ',.json,application/json'; picker.multiple = true; picker.hidden = true;
document.body.appendChild(picker);
picker.onchange = () => { const f = [...picker.files]; picker.value = ''; if (f.length) importFiles(f); };

let form = null, editing = null, note = '';
function newForm() {
  const c = window.HSM_clock && window.HSM_clock.now ? window.HSM_clock.now() : { day: 0, min: 465 };
  return { name: '', note: '', useTitle: false, title: { t: '', s: '' }, useClock: false, clock: c };
}
function flash(m) { note = m; render(); }
function preview(p) {
  const meta = H.sceneMeta(p.decor);
  return `<div class="pp-stage" style="background-image:url('${esc(meta ? meta.thumb : '')}')">${p.tokens.map(t =>
    `<img src="${esc(H.spriteSrc(t.ref))}" alt="" class="${t.hidden ? 'pp-hid' : ''}${t.flip ? ' pp-flip' : ''}" style="left:${t.x}%;top:${t.y}%;height:${t.h}%;z-index:${Math.round(t.y * 10) + (t.z || 0) * 1000}">`).join('')}</div>`;
}
function cueLine(p) {
  const b = [];
  if (p.title) b.push(`🎞 ${esc(p.title.t)}`);
  if (p.clock) b.push(`🕰 ${DAYS[p.clock.day]} ${hm(p.clock.min)}`);
  if (p.filter !== 'normal') b.push(`🌗 ${esc(H.filters[p.filter] || p.filter)}`);
  if (p.weather) b.push({ snow: '❄️ Neige', rain: '🌧 Pluie', sparkles: '✨ Paillettes', leaves: '🍂 Feuilles' }[p.weather]);
  return b.join(' · ');
}
function render() {
  if (!dlg.open) return;
  if (!form) form = newForm();
  const cur = H.editedScene(), items = list(), live = H.state.live;
  const meta = cur && H.sceneMeta(cur.decor);
  const n = cur ? cur.scene.tokens.length : 0;
  dlg.innerHTML = `<div class="pp-head"><h3>🎬 Scènes préparées</h3><button data-close title="Fermer">✕</button></div>
    <p class="live-help">Compose une scène sur une table de préparation (décor, personnages, ambiance, météo), range-la ici, puis télécharge-la en fichier <b>${EXT}</b>. Le jour de la partie : <b>Importer</b>, puis pose-la sur une table en un clic. Les positions sont gardées en proportion de la scène : elles se retrouvent sur n'importe quel écran.</p>
    <section class="pp-new">
      <h4>${editing ? '✎ Mettre à jour' : '＋ Préparer'} depuis la scène en cours ${meta ? `<small>· ${esc(H.tableNames[H.state.edit])} · ${esc(meta.name)} · ${n} personnage${n > 1 ? 's' : ''}</small>` : ''}</h4>
      ${cur ? `<div class="pp-grid">
        <label>Nom <input data-f="name" maxlength="80" placeholder="${esc(meta.name)}" value="${esc(form.name)}"></label>
        <label>Note pour toi (jamais montrée aux joueurs) <textarea data-f="note" rows="2" maxlength="2000" placeholder="Ce qui doit se passer, qui parle, indices…">${esc(form.note)}</textarea></label>
        <div class="pp-cue"><label class="pp-chk"><input type="checkbox" data-f="useTitle" ${form.useTitle ? 'checked' : ''}> Carton titre au lancement</label>
          ${form.useTitle ? `<input data-f="title.t" maxlength="120" placeholder="Titre" value="${esc(form.title.t)}"><input data-f="title.s" maxlength="160" placeholder="Sous-titre" value="${esc(form.title.s)}">` : ''}</div>
        <div class="pp-cue"><label class="pp-chk"><input type="checkbox" data-f="useClock" ${form.useClock ? 'checked' : ''}> Régler l'horloge au lancement</label>
          ${form.useClock ? `<select data-f="clock.day">${DAYS.map((d, i) => `<option value="${i}"${i === form.clock.day ? ' selected' : ''}>${d}</option>`).join('')}</select><input type="time" data-f="clock.min" value="${hm(form.clock.min)}">` : ''}</div>
      </div>
      <menu>${editing ? '<button data-cancel>Annuler</button>' : ''}<button data-add class="primary">${editing ? '✓ Mettre à jour la scène' : '＋ Ajouter à mes scènes'}</button></menu>`
      : '<p class="live-help">Choisis d\'abord un décor (onglet Scènes) et place tes personnages.</p>'}
    </section>
    ${note ? `<p class="pp-note">${esc(note)}</p>` : ''}
    <section class="pp-list">${items.length ? items.map(p => {
      const m = H.sceneMeta(p.decor);
      return `<article class="pp-item${editing === p.id ? ' editing' : ''}" data-id="${esc(p.id)}">
        ${preview(p)}
        <div class="pp-main">
          <div class="pp-name"><b>${esc(p.name)}</b> <small>${esc(m ? m.name : '?')} · ${p.tokens.length} perso${p.tokens.length > 1 ? 's' : ''}</small></div>
          ${cueLine(p) ? `<div class="pp-cues">${cueLine(p)}</div>` : ''}
          ${p.note ? `<div class="pp-text">${esc(p.note)}</div>` : ''}
          <div class="pp-actions">
            <span>Poser sur</span>${H.tableNames.map((t, i) => `<button data-place="${i}" class="${i === live ? 'pp-live' : ''}" title="${i === live ? 'Table en direct : les joueurs la voient tout de suite' : 'Table de préparation'}">${i === live ? '🔴 ' : ''}${esc(t)}</button>`).join('')}
            <span class="pp-sep"></span>
            <button data-dl title="Télécharger cette scène (${EXT})">⬇</button>
            <button data-edit title="Remplacer par la scène en cours">✎</button>
            <button data-up title="Monter">▲</button><button data-down title="Descendre">▼</button>
            <button data-del title="Retirer de la liste" class="danger">🗑</button>
          </div>
        </div></article>`;
    }).join('') : '<p class="live-help">Aucune scène préparée pour l\'instant.</p>'}</section>
    <menu class="pp-foot"><button data-import>⬆ Importer un fichier ${EXT}</button><button data-dlall ${items.length ? '' : 'disabled'}>⬇ Tout télécharger (${items.length})</button><button data-close class="primary">Fermer</button></menu>`;
}
function open() { if (!dlg.open) dlg.showModal(); render(); }
btn.onclick = () => { if (dlg.open) dlg.close(); else { note = ''; open(); } };
dlg.addEventListener('input', e => {
  const f = e.target.dataset.f; if (!f || !form) return;
  if (f === 'name' || f === 'note') form[f] = e.target.value;
  else if (f === 'title.t' || f === 'title.s') form.title[f.slice(6)] = e.target.value;
});
dlg.addEventListener('change', e => {
  const f = e.target.dataset.f; if (!f || !form) return;
  if (f === 'useTitle') { form.useTitle = e.target.checked; if (form.useTitle && !form.title.t) form.title = H.titleCard(); render(); }
  else if (f === 'useClock') { form.useClock = e.target.checked; render(); }
  else if (f === 'clock.day') form.clock.day = +e.target.value;
  else if (f === 'clock.min') { const m = /^(\d{1,2}):(\d{2})/.exec(e.target.value); if (m) form.clock.min = Math.min(23, +m[1]) * 60 + Math.min(59, +m[2]); }
});
dlg.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('close' in b.dataset) { dlg.close(); return; }
  if ('import' in b.dataset) { picker.click(); return; }
  if ('dlall' in b.dataset) { download(list(), `scenes-preparees-${new Date().toISOString().slice(0, 10)}`); return; }
  if ('cancel' in b.dataset) { editing = null; form = newForm(); render(); return; }
  if ('add' in b.dataset) {
    const p = fromStage({ name: form.name, note: form.note, title: form.useTitle ? { t: txt(form.title.t, 120), s: txt(form.title.s, 160) } : null, clock: form.useClock ? { ...form.clock } : null });
    if (!p) return;
    const L = list(), i = editing ? L.findIndex(x => x.id === editing) : -1;
    if (i >= 0) { p.id = editing; L[i] = p; note = `« ${p.name} » mise à jour.`; } else { L.push(p); note = `« ${p.name} » ajoutée. ⬇ pour la télécharger.`; }
    editing = null; form = newForm(); H.save(); render(); return;
  }
  const row = b.closest('[data-id]'); if (!row) return;
  const L = list(), i = L.findIndex(x => x.id === row.dataset.id), p = L[i]; if (!p) return;
  if ('place' in b.dataset) { place(p, +b.dataset.place); return; }
  if ('dl' in b.dataset) { download([p], `scene-${slug(p.name)}`); return; }
  if ('edit' in b.dataset) { editing = p.id; form = { name: p.name, note: p.note, useTitle: !!p.title, title: p.title ? { ...p.title } : { t: '', s: '' }, useClock: !!p.clock, clock: p.clock ? { ...p.clock } : newForm().clock }; note = 'Ferme cette fenêtre, arrange la scène sur la table, puis rouvre « Scènes prêtes » et « Mettre à jour ».'; render(); return; }
  if ('up' in b.dataset && i > 0) { L.splice(i - 1, 0, L.splice(i, 1)[0]); H.save(); render(); return; }
  if ('down' in b.dataset && i < L.length - 1) { L.splice(i + 1, 0, L.splice(i, 1)[0]); H.save(); render(); return; }
  if ('del' in b.dataset) { L.splice(i, 1); if (editing === p.id) { editing = null; form = newForm(); } note = `« ${p.name} » retirée (⌘Z pour la récupérer).`; H.save(); render(); }
});
// Déposer un fichier .hsmscene sur la fenêtre ouverte.
dlg.addEventListener('dragover', e => e.preventDefault());
dlg.addEventListener('drop', e => { e.preventDefault(); const f = [...e.dataTransfer.files].filter(x => /\.(hsmscene|json)$/i.test(x.name)); if (f.length) importFiles(f); });
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.key === 's' || e.key === 'S') && !document.body.classList.contains('players') && !document.querySelector('dialog[open]:not(#prep-dialog)')) btn.click();
});

window.HSM_prep = { importFiles, render, list };
})();
