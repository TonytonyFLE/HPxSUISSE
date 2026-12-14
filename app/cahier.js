/* Cahier magique : un carnet par personnage joueur.
   Couverture (blason de l'école + nom), sommaire, une section par cours, notes libres,
   notes partagées (communes à tout le groupe). Chaque section a autant de pages que voulu.
   - Le joueur ouvre son cahier sur son téléphone (bouton 📓 Cahier) et écrit dedans.
     Ses modifications partent vers le MJ, qui les enregistre et renvoie l'état à tous.
     Chaque téléphone ne reçoit que le cahier de son personnage et les notes partagées.
   - Le MJ voit les cahiers (bouton 📓 Cahiers ou touche C), écrit dedans, y glisse des
     images (bibliothèque ou fichiers de l'ordinateur) et peut verrouiller une page
     (lecture seule pour le joueur).
   Tant que le MJ n'a pas donné le cahier au joueur (dans l'histoire), le téléphone ne
   montre que ses notes personnelles (section « libre »), sans couverture ni notes partagées.
   Tout est rangé dans state.cahiers : enregistré avec la partie, mais pas dans ⌘Z,
   pour qu'une annulation du MJ n'efface jamais les notes des joueurs.

   Pour plus tard (livres de cours) : une page verrouillée remplie d'images est déjà un
   « manuel ». Il suffira d'ajouter, par cours, des pages { lock: true, kind: 'manuel' }. */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const safeSrc = s => (typeof s === 'string' && (/^(data:image\/|blob:)/.test(s) || /^assets\/[\w\-./]+$/.test(s))) ? s : '';

const CREST = 's-blason-hms-01';
const COURSES = [
  { id: 'sortileges', n: 'Sortilèges', ic: '✨' },
  { id: 'metamorphose', n: 'Métamorphose', ic: '🦋' },
  { id: 'potions', n: 'Potions', ic: '⚗️' },
  { id: 'defense', n: 'Défense contre les forces du mal', ic: '🛡️' },
  { id: 'histoire', n: 'Histoire de la magie', ic: '📜' },
  { id: 'droit', n: 'Droit magique', ic: '⚖️' },
  { id: 'soins', n: 'Soins aux créatures magiques', ic: '🐾' },
  { id: 'cuisine', n: 'Cuisine magique', ic: '🍲' },
  { id: 'botanique', n: 'Botanique (la Serre)', ic: '🌿' },
  { id: 'astronomie', n: 'Astronomie', ic: '🔭' },
  { id: 'vol', n: 'Vol sur balai', ic: '🧹' },
];
const EXTRA = [{ id: 'libre', n: 'Notes personnelles', ic: '🖋️' }, { id: 'partage', n: 'Notes partagées', ic: '🤝', sub: 'tout le groupe les voit et peut y écrire' }];
const SECS = [...COURSES, ...EXTRA];
const secById = new Map(SECS.map(s => [s.id, s]));
const MAX_TEXT = 3000, MAX_TITLE = 80, MAX_IMGS = 8;

/* ---------- Dessin du cahier (commun au MJ et au téléphone) ----------
   m : modèle { owner, name, color, portrait, crest, pages, shared }
   nav : { view: 'cover' | 'toc' | 'sec', sec, i, expect }
   Les valeurs des champs ne sont pas dans le HTML : elles sont posées ensuite
   (on peut ainsi redessiner sans perdre ce que la personne est en train d'écrire). */
function pagesIn(m, sec) { return sec === 'partage' ? m.shared : m.pages.filter(p => p.sec === sec); }
function drawBook(m, nav, { gm = false, offline = false, simple = false } = {}) {
  const color = ['bleu', 'violet', 'vert', 'or', 'rouge'].includes(m.color) ? m.color : 'or';
  const toc = `<nav class="ck-toc">
      <button class="ck-toc-cover${nav.view === 'cover' ? ' on' : ''}" data-go="cover">📕 Couverture</button>
      <div class="ck-toc-h">Cours</div>
      ${COURSES.map(c => tocLine(m, c, nav)).join('')}
      <div class="ck-toc-h">Notes</div>
      ${EXTRA.map(c => tocLine(m, c, nav)).join('')}
      ${window.HSM_ecole ? window.HSM_ecole.tocLines(m, nav) : ''}
      ${m.trombi || m.codex || m.potions || m.cuisine || m.album ? '<div class="ck-toc-h">Références</div>' : ''}
      ${m.codex ? `<button class="ck-toc-line${nav.view === 'sec' && nav.sec === 'codex' ? ' on' : ''}" data-go="sec" data-sec="codex"><span>📖</span><b>Codex des sorts</b><small>${m.codex.spells.filter(s => s.known).length}</small></button>` : ''}
      ${m.potions ? `<button class="ck-toc-line${nav.view === 'sec' && nav.sec === 'registre' ? ' on' : ''}" data-go="sec" data-sec="registre"><span>🧪</span><b>Registre des potions</b><small>${m.potions.recipes.filter(r => r.known).length}</small></button>` : ''}
      ${m.cuisine ? `<button class="ck-toc-line${nav.view === 'sec' && nav.sec === 'recettes' ? ' on' : ''}" data-go="sec" data-sec="recettes"><span>🍲</span><b>Livre de cuisine</b><small>${m.cuisine.recipes.filter(r => r.known).length}</small></button>` : ''}
      ${m.album ? `<button class="ck-toc-line${nav.view === 'sec' && nav.sec === 'album' ? ' on' : ''}" data-go="sec" data-sec="album"><span>🃏</span><b>Album de stickers</b><small>${m.album.slots.filter(s => s.found).length}/${m.album.slots.length}</small></button>` : ''}
      ${m.trombi ? `<button class="ck-toc-line${nav.view === 'sec' && nav.sec === 'trombi' ? ' on' : ''}" data-go="sec" data-sec="trombi"><span>👥</span><b>Trombinoscope</b><small>${m.trombi.people.filter(p => p.known).length}</small></button>` : ''}
    </nav>`;
  let main;
  if (nav.view === 'cover' || (nav.view === 'toc' && gm)) {
    main = `<div class="ck-cover ck-c-${color}">
      ${safeSrc(m.crest) ? `<img class="ck-crest" src="${esc(m.crest)}" alt="Blason de l'école">` : ''}
      <div class="ck-cover-title">Cahier magique</div>
      <div class="ck-school">Hörnli School Magical</div>
      <label class="ck-label"><span>Ce cahier appartient à</span><input data-f="name" maxlength="40" placeholder="${esc(m.owner || 'Ton nom')}" ${offline ? 'readonly' : ''}></label>
      ${gm ? '' : '<button class="ck-open" data-go="toc">Ouvrir le cahier →</button>'}
    </div>`;
  } else if (nav.view === 'toc') {
    main = '';
  } else if (window.HSM_ecole && window.HSM_ecole.SEC_TITLES[nav.sec] && window.HSM_ecole.drawSec(m, nav) != null) {
    main = `<div class="ck-sec-head">${gm ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}<span class="ck-sec-title">${window.HSM_ecole.SEC_TITLES[nav.sec]}</span>${gm ? '<small>ce que voit ce joueur (à modifier dans 🎓 Bulletin)</small>' : ''}</div>` + window.HSM_ecole.drawSec(m, nav);
  } else if (nav.sec === 'codex' && m.codex && window.HSM_codex) {
    if (!nav.cf) nav.cf = 'all';
    main = `<div class="ck-sec-head">${gm ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}<span class="ck-sec-title">📖 Codex des sorts</span>${gm ? '<small>ce que voit ce joueur (✨ = dans sa fiche)</small>' : ''}</div>` + window.HSM_codex.draw(m.codex, nav, { gm: false });
  } else if (nav.sec === 'registre' && m.potions && window.HSM_potions) {
    main = `<div class="ck-sec-head">${gm ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}<span class="ck-sec-title">🧪 Registre des potions</span>${gm ? '<small>ce que voit ce joueur, et ses ingrédients</small>' : ''}</div>` + window.HSM_potions.draw(m.potions, nav, {});
  } else if (nav.sec === 'recettes' && m.cuisine && window.HSM_cuisine) {
    main = `<div class="ck-sec-head">${gm ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}<span class="ck-sec-title">🍲 Livre de cuisine</span>${gm ? '<small>ce que voit ce joueur, et ses ingrédients</small>' : ''}</div>` + window.HSM_cuisine.draw(m.cuisine, nav, {});
  } else if (nav.sec === 'album' && m.album && window.HSM_album) {
    main = `<div class="ck-sec-head">${gm ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}<span class="ck-sec-title">🃏 Album de stickers</span>${gm ? '<small>ce que voit ce joueur</small>' : ''}</div>` + window.HSM_album.draw(m.album, nav, {});
  } else if (nav.sec === 'trombi' && m.trombi && window.HSM_trombi) {
    main = `<div class="ck-sec-head">${gm ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}<span class="ck-sec-title">👥 Trombinoscope</span>${gm ? '<small>ce que voit ce joueur, et ses notes</small>' : ''}</div>` + window.HSM_trombi.draw(m.trombi, nav, { gm });
  } else {
    const s = secById.get(nav.sec) || SECS[0];
    const list = pagesIn(m, s.id);
    // Manuel prêté par l'école : les chapitres partagés par le MJ, au-dessus des pages du joueur.
    const E = window.HSM_ecole, strip = E && !simple ? E.manStrip(m, s.id, nav) : '';
    const chap = strip && nav.man ? (m.manuels[s.id] || []).find(c => c.id === nav.man) : null;
    if (nav.man && !chap) nav.man = null;
    if (nav.expect && list.length >= nav.expect) { nav.i = list.length - 1; nav.expect = 0; }
    nav.i = Math.max(0, Math.min(nav.i || 0, list.length - 1));
    const p = list[nav.i];
    const ro = !p || offline || (p.lock && !gm);
    main = `<div class="ck-sec-head">
        ${gm || simple ? '' : '<button data-go="toc" class="ck-back">‹ Sommaire</button>'}
        <span class="ck-sec-title">${simple ? '📝' : s.ic} ${esc(s.n)}</span>
        ${s.sub ? `<small>${esc(s.sub)}</small>` : ''}
      </div>
      ${strip}
      ${chap ? `<div class="ck-page ec-chap-page">${E.drawChapter(chap)}</div>` : p ? `<div class="ck-page${p.lock ? ' locked' : ''}" data-pg="${esc(p.id)}">
        <div class="ck-page-top">
          <input class="ck-title" data-f="title" maxlength="${MAX_TITLE}" placeholder="Titre de la page" ${ro ? 'readonly' : ''}>
          <span class="ck-num">p. ${nav.i + 1} / ${list.length}</span>
        </div>
        ${p.imgs.length ? `<div class="ck-imgs">${p.imgs.map((src, k) => `<figure>${safeSrc(src) ? `<img src="${esc(src)}" alt="" data-zoom>` : '<span class="ck-loading">…</span>'}${gm ? `<button class="ck-img-del" data-a="img-del" data-k="${k}" title="Retirer l'image">✕</button>` : ''}</figure>`).join('')}</div>` : ''}
        <textarea class="ck-text" data-f="text" maxlength="${MAX_TEXT}" placeholder="${ro ? '' : 'Écris ici…'}" ${ro ? 'readonly' : ''}></textarea>
        <div class="ck-page-foot">
          ${p.lock ? `<span>🔒 ${gm ? 'Verrouillée : le joueur peut lire mais pas écrire' : 'Page du MJ'}</span>` : ''}
          ${p.by ? `<span class="ck-by">Écrit par ${esc(p.by)}</span>` : ''}
          <span class="ck-full" hidden>Page presque pleine : ajoute une page ✚</span>
        </div>
        ${gm ? '<div class="ck-drop-hint">Dépose ici une image de la bibliothèque ou de ton ordinateur</div>' : ''}
      </div>` : ''}
      ${chap ? '' : `<div class="ck-pager">
        <button data-a="prev" ${nav.i > 0 ? '' : 'disabled'}>‹</button>
        <span class="ck-dots">${list.map((_, k) => `<i class="${k === nav.i ? 'on' : ''}" data-a="page" data-k="${k}"></i>`).join('')}</span>
        <button data-a="next" ${nav.i < list.length - 1 ? '' : 'disabled'}>›</button>
        <button data-a="add" ${offline ? 'disabled' : ''}>✚ Page</button>
        ${p && (gm || !p.lock) ? `<button data-a="del" class="ck-del" ${offline ? 'disabled' : ''} title="Supprimer cette page">🗑</button>` : ''}
        ${gm && p ? `<label class="btn-like" title="Ajouter une image de ton ordinateur">🖼 Image<input type="file" accept="image/*" multiple hidden data-a="img-file"></label>
          <button data-a="lock" class="${p.lock ? 'on' : ''}" title="Lecture seule pour le joueur">${p.lock ? '🔒 Verrouillée' : '🔓 Verrouiller'}</button>` : ''}
      </div>`}`;
  }
  return `<div class="ck-book${gm ? ' gm' : ''}${simple ? ' simple' : ''} v-${nav.view}">${offline ? '<div class="ck-offline">Hors connexion : reconnexion à la table… (tes notes ne peuvent pas être enregistrées pour l’instant)</div>' : ''}${toc}<main class="ck-main">${main}</main></div>`;
}
function tocLine(m, c, nav) {
  const n = pagesIn(m, c.id).filter(p => p.text || p.title || p.imgs.length).length;
  const k = window.HSM_ecole ? window.HSM_ecole.manCount(m, c.id) : 0;
  return `<button class="ck-toc-line${nav.view === 'sec' && nav.sec === c.id ? ' on' : ''}" data-go="sec" data-sec="${c.id}"><span>${c.ic}</span><b>${esc(c.n)}</b>${k ? `<small title="Chapitres du manuel">📘 ${k}</small>` : ''}${n ? `<small>${n} p.</small>` : ''}</button>`;
}

/* Pose les valeurs des champs sans écraser ce qu'on est en train de taper. */
const dirty = new Map(); // clé champ → instant de la dernière frappe locale
function fill(root, m, fresh = false) {
  const pgEl = $('[data-pg]', root);
  const page = pgEl ? [...m.pages, ...m.shared].find(p => p.id === pgEl.dataset.pg) : null;
  for (const el of root.querySelectorAll('[data-f]')) {
    const f = el.dataset.f;
    const key = f === 'tnote' ? 'tb-' + el.dataset.person + ':tnote' : (f === 'name' ? '' : page ? page.id : '') + ':' + f;
    const v = f === 'tnote' ? ((m.trombi && m.trombi.notes[el.dataset.person]) || '') : f === 'name' ? (m.name || '') : page ? (page[f] || '') : '';
    if (!fresh && (document.activeElement === el || Date.now() - (dirty.get(key) || 0) < 2500)) continue;
    if (el.value !== v) el.value = v;
  }
  full(root);
}
function full(root) { const t = $('.ck-text', root), w = $('.ck-full', root); if (t && w) w.hidden = t.readOnly || t.value.length < MAX_TEXT - 250; }

/* Redessine en gardant le focus et la position du curseur. */
function paint(root, html, m) {
  if (root._html !== html) {
    const a = document.activeElement, keep = a && root.contains(a) && a.dataset.f ? { f: a.dataset.f, s: a.selectionStart, e: a.selectionEnd, top: a.scrollTop } : null;
    root.innerHTML = html; root._html = html;
    fill(root, m, true);
    if (keep) { const el = $(`[data-f="${keep.f}"]`, root); if (el && !el.readOnly) { el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch (e) {} el.scrollTop = keep.top; } }
  } else fill(root, m);
}

/* Clics communs (navigation). Renvoie true si traité. */
function navClick(e, nav, m) {
  const g = e.target.closest('[data-go]');
  if (g) { nav.view = g.dataset.go; if (g.dataset.sec) { nav.sec = g.dataset.sec; nav.i = 0; nav.person = null; nav.spell = null; nav.recipe = null; nav.sticker = null; nav.man = null; } return true; }
  const mn = e.target.closest('[data-man]'); if (mn) { nav.man = mn.dataset.man || null; return true; }
  const cf = e.target.closest('[data-cf]'); if (cf) { nav.cf = cf.dataset.cf; nav.spell = null; return true; }
  const sp = e.target.closest('[data-spell]'); if (sp) { nav.spell = sp.dataset.spell; return true; }
  if (e.target.closest('[data-cx="back"]')) { nav.spell = null; return true; }
  const pf = e.target.closest('[data-pf]'); if (pf) { nav.pf = pf.dataset.pf; nav.recipe = null; return true; }
  const rc = e.target.closest('[data-recipe]'); if (rc) { nav.recipe = rc.dataset.recipe; return true; }
  if (e.target.closest('[data-pt="back"]')) { nav.recipe = null; return true; }
  const sk = e.target.closest('[data-sticker]'); if (sk) { nav.sticker = sk.dataset.sticker; return true; }
  if (e.target.closest('[data-al="back"]')) { nav.sticker = null; return true; }
  const tf = e.target.closest('[data-tf]'); if (tf) { nav.tf = tf.dataset.tf; nav.person = null; return true; }
  const pe = e.target.closest('[data-person]'); if (pe && !pe.matches('textarea')) { nav.person = pe.dataset.person; return true; }
  if (e.target.closest('[data-tb="back"]')) { nav.person = null; return true; }
  const a = e.target.closest('[data-a]'); if (!a) return false;
  const list = nav.view === 'sec' ? pagesIn(m, nav.sec) : [];
  if (a.dataset.a === 'prev') { nav.i = Math.max(0, nav.i - 1); return true; }
  if (a.dataset.a === 'next') { nav.i = Math.min(list.length - 1, nav.i + 1); return true; }
  if (a.dataset.a === 'page') { nav.i = +a.dataset.k || 0; return true; }
  return false;
}
function zoom(src) {
  const z = document.createElement('div'); z.className = 'ck-zoom';
  z.innerHTML = `<img src="${esc(src)}" alt="">`;
  z.onclick = e => { e.stopPropagation(); z.remove(); };
  document.body.appendChild(z);
}

/* ==================== Téléphone du joueur ==================== */
if (H.viewer) {
  const KEY = 'hsm-my-pj';
  const btn = document.createElement('button');
  btn.id = 'my-cahier-btn'; btn.textContent = '📝 Notes'; btn.hidden = true;
  const ov = document.createElement('div');
  ov.id = 'my-cahier'; ov.hidden = true;
  document.body.append(btn, ov);
  let m = null, sheets = [], online = false;
  const nav = { view: 'cover', sec: 'sortileges', i: 0, expect: 0 };
  const myPj = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const seenKey = () => 'hsm-cahier-seen-' + myPj();

  function render() {
    btn.hidden = !sheets.length;
    btn.textContent = m && m.given ? '📓 Cahier' : '📝 Notes';
    if (m && !ov.hidden) { try { localStorage.setItem(seenKey(), String(m.rev || 0)); } catch (e) {} btn.classList.remove('new'); }
    else if (m) { let seen = 0; try { seen = +localStorage.getItem(seenKey()) || 0; } catch (e) {} btn.classList.toggle('new', (m.rev || 0) > seen || !!(m.album && window.HSM_album && window.HSM_album.fresh(m.album))); }
    if (ov.hidden) return;
    const pj = myPj();
    if (!pj || !sheets.some(s => s.id === pj)) {
      ov._html = '';
      ov.innerHTML = `<div class="ms-pick"><h2>À qui est ce cahier ?</h2>${sheets.map(s =>
        `<button class="ms-choice ms-${['bleu', 'violet', 'vert', 'or', 'rouge'].includes(s.color) ? s.color : 'or'}" data-pick="${esc(s.id)}">${safeSrc(s.portrait) ? `<img src="${esc(s.portrait)}" alt="">` : ''}<span>${esc(s.name || 'Sans nom')}</span></button>`).join('')}
        <button class="ms-close" data-close>Fermer</button></div>`;
      return;
    }
    if (!m || m.pj !== pj) { ov._html = ''; ov.innerHTML = `<div class="ck-wait">Ouverture du cahier…<button data-close>Fermer</button></div>`; return; }
    if (!m.given) { nav.view = 'sec'; nav.sec = 'libre'; }
    paint(ov, drawBook(m, nav, { offline: !online, simple: !m.given }) + '<button class="ck-close" data-close>✕</button>', m);
  }
  function send(msg) { msg.type = 'cahier'; const ok = H.toGM && H.toGM(msg); if (!ok) { online = false; render(); } return ok; }

  btn.onclick = e => { e.stopPropagation(); ov.hidden = false; render(); };
  ov.addEventListener('click', e => {
    e.stopPropagation();
    const pick = e.target.closest('[data-pick]');
    if (pick) { try { localStorage.setItem(KEY, pick.dataset.pick); } catch (x) {} m = null; if (H.hello) H.hello(); render(); return; }
    if (e.target.closest('[data-close]')) { ov.hidden = true; return; }
    const z = e.target.closest('[data-zoom]'); if (z) { zoom(z.src); return; }
    if (!m) return;
    const tk = e.target.closest('[data-ptick]');
    if (tk) { // ingrédient coché : tout de suite ici, puis chez le MJ
      const cu = nav.sec === 'recettes', reg = cu ? m.cuisine : m.potions;
      const rid = tk.closest('[data-recipe-page]').dataset.recipePage, r = reg && reg.recipes.find(x => x.id === rid), k = +tk.dataset.ptick;
      if (r && r.ingr[k] && r.ingr[k].have !== 'inv') { r.ingr[k].have = tk.checked ? 'tick' : ''; r.ready = r.ingr.every(i => i.have); send({ op: cu ? 'ctick' : 'ptick', recipe: rid, k, v: tk.checked }); render(); }
      return;
    }
    if (navClick(e, nav, m)) { render(); return; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    const pg = $('[data-pg]', ov), list = pagesIn(m, nav.sec);
    if (a.dataset.a === 'add') { if (send({ op: 'add', sec: nav.sec })) { nav.expect = list.length + 1; } }
    else if (a.dataset.a === 'del' && pg) {
      if (confirm('Supprimer cette page ? Son contenu sera perdu.')) send({ op: 'del', pg: pg.dataset.pg });
    }
  });
  // Frappe : mise à jour locale tout de suite, envoi au MJ un instant après.
  const timers = new Map();
  ov.addEventListener('input', e => {
    const el = e.target.closest('[data-f]'); if (!el || !m) return;
    if (el.dataset.f === 'tnote' && m.trombi) { // notes du joueur sur une personne du trombinoscope
      const who = el.dataset.person, k = 'tb-' + who + ':tnote';
      dirty.set(k, Date.now()); m.trombi.notes[who] = el.value;
      clearTimeout(timers.get(k)); timers.set(k, setTimeout(() => send({ op: 'tnote', person: who, v: el.value }), 350));
      return;
    }
    const f = el.dataset.f, pgEl = el.closest('[data-pg]');
    const page = pgEl ? [...m.pages, ...m.shared].find(p => p.id === pgEl.dataset.pg) : null;
    const key = (f === 'name' ? '' : page ? page.id : '') + ':' + f;
    dirty.set(key, Date.now());
    if (f === 'name') m.name = el.value; else if (page) page[f] = el.value;
    full(ov);
    clearTimeout(timers.get(key));
    timers.set(key, setTimeout(() => send(f === 'name' ? { op: 'name', v: el.value } : { op: 'edit', pg: page.id, f, v: el.value }), 350));
  });

  window.HSM_cahier = {
    update(data, list) {
      sheets = (list || []).filter(s => s && typeof s.id === 'string');
      online = true;
      if (data && data.pj === myPj() && Array.isArray(data.pages) && Array.isArray(data.shared)) {
        // Garde le texte en cours de frappe (pas encore revenu du MJ).
        const local = m && m.pj === data.pj ? new Map([...m.pages, ...m.shared].map(p => [p.id, p])) : new Map();
        for (const p of [...data.pages, ...data.shared]) {
          const l = local.get(p.id); if (!l) continue;
          for (const f of ['title', 'text']) if (Date.now() - (dirty.get(p.id + ':' + f) || 0) < 2500) p[f] = l[f];
        }
        if (m && Date.now() - (dirty.get(':name') || 0) < 2500) data.name = m.name;
        if (data.trombi && m && m.trombi) for (const [k, t] of dirty) {
          const id = k.startsWith('tb-') && k.endsWith(':tnote') ? k.slice(3, -6) : null;
          if (id && Date.now() - t < 2500) data.trombi.notes[id] = m.trombi.notes[id] || '';
        }
        m = data;
      } else if (!data) m = null;
      render();
    },
    online(v) { online = v; render(); },
  };
  return;
}

/* ==================== Côté MJ ==================== */
function root() {
  const st = H.state;
  if (!st.cahiers || typeof st.cahiers !== 'object') st.cahiers = {};
  const r = st.cahiers;
  if (!r.books || typeof r.books !== 'object') r.books = {};
  if (!r.shared || !Array.isArray(r.shared.pages)) r.shared = { pages: [] };
  if (!r.shared.pages.length) r.shared.pages.push(newPage('partage'));
  return r;
}
function newPage(sec) { return { id: uid(), sec, title: '', text: '', imgs: [], lock: false, by: '' }; }
function pjs() { const n = H.state.notebook; return n && Array.isArray(n.sheets) ? n.sheets.filter(c => c && c.kind === 'PJ') : []; }
function book(pj) {
  const r = root();
  let b = r.books[pj];
  if (!b || !Array.isArray(b.pages)) b = r.books[pj] = { name: '', pages: [], rev: 0 };
  for (const s of SECS) if (s.id !== 'partage' && !b.pages.some(p => p.sec === s.id)) b.pages.push(newPage(s.id));
  return b;
}
function model(pj, srcOf) {
  const sheet = pjs().find(c => c.id === pj); if (!sheet) return null;
  const b = book(pj), r = root();
  const pub = p => ({ id: p.id, sec: p.sec, title: p.title || '', text: p.text || '', lock: !!p.lock, by: p.by || '', imgs: (p.imgs || []).map(ref => srcOf(ref) || '') });
  const given = !!b.given, forPhone = srcOf !== H.imageSrc;
  // Avant le cahier magique, le téléphone ne reçoit que les notes personnelles.
  const pages = given || !forPhone ? b.pages : b.pages.filter(p => p.sec === 'libre');
  return { pj, owner: sheet.name || '', name: b.name || '', color: sheet.color || 'or', rev: b.rev || 0, given,
    portrait: (() => { const r = window.HSM_nb && window.HSM_nb.portraitOf ? window.HSM_nb.portraitOf(sheet) : sheet.portrait; return r && H.hasSprite(r) ? srcOf(r) : ''; })(),
    crest: srcOf(CREST), pages: pages.map(pub), shared: given || !forPhone ? r.shared.pages.map(pub) : [],
    trombi: !window.HSM_trombi || !given ? null : forPhone ? window.HSM_trombi.public(srcOf, b.tnotes) : window.HSM_trombi.forGM(b.tnotes),
    // Le MJ voit ici ce que voit le joueur (sorts révélés + ceux de sa fiche), le codex complet est dans l'onglet 📖 Codex.
    codex: !window.HSM_codex || !given ? null : window.HSM_codex.public(pj),
    potions: !window.HSM_potions || !given ? null : window.HSM_potions.public(pj, b.ptick),
    cuisine: !window.HSM_cuisine || !given ? null : window.HSM_cuisine.public(pj, b.ctick),
    album: !window.HSM_album || !given ? null : window.HSM_album.public(pj, srcOf),
    // Manuels partagés, résultats d'examens et comportement (app/ecole.js).
    ...(window.HSM_ecole && given ? window.HSM_ecole.forCahier(pj, srcOf) : {}) };
}
function findPage(pj, id) {
  const b = book(pj), r = root();
  return b.pages.find(p => p.id === id) || r.shared.pages.find(p => p.id === id) || null;
}
function containerOf(pj, sec) { return sec === 'partage' ? root().shared.pages : book(pj).pages; }
function addPage(pj, sec) { const p = newPage(sec); containerOf(pj, sec).push(p); return p; }
function delPage(pj, id) {
  const p = findPage(pj, id); if (!p) return;
  const arr = containerOf(pj, p.sec); arr.splice(arr.indexOf(p), 1);
  if (p.sec !== 'partage') book(pj); else root(); // recrée une page vide si la section est vide
}
const nameOf = pj => { const s = pjs().find(c => c.id === pj); return s ? s.name || '' : ''; };

/* Modifications envoyées par un téléphone. */
function fromPlayer(pj, msg) {
  if (!pjs().some(c => c.id === pj)) return;
  // Sans cahier magique, le joueur n'a accès qu'à ses notes personnelles.
  if (!book(pj).given) {
    if (msg.op === 'name' || (msg.op === 'add' && msg.sec !== 'libre')) return;
    if (msg.op !== 'add') { const p = findPage(pj, String(msg.pg || '')); if (!p || p.sec !== 'libre') return; }
  }
  if (msg.op === 'ptick' || msg.op === 'ctick') {
    const R = msg.op === 'ctick' ? window.HSM_cuisine : window.HSM_potions;
    if (!R || !R.tick(book(pj), String(msg.recipe || ''), +msg.k, !!msg.v)) return;
    H.save(); render(); return;
  }
  if (msg.op === 'tnote') {
    if (!window.HSM_trombi || !window.HSM_trombi.isOpen()) return;
    const who = String(msg.person || ''); if (!window.HSM_trombi.exists(who)) return;
    const b = book(pj); if (!b.tnotes || typeof b.tnotes !== 'object') b.tnotes = {};
    b.tnotes[who] = String(msg.v || '').slice(0, 1500);
    H.save(); render(); return;
  }
  if (msg.op === 'name') { book(pj).name = String(msg.v || '').slice(0, 40); }
  else if (msg.op === 'add') { if (!secById.has(msg.sec)) return; addPage(pj, msg.sec); }
  else if (msg.op === 'edit' || msg.op === 'del') {
    const p = findPage(pj, String(msg.pg || '')); if (!p || p.lock) return;
    if (msg.op === 'del') delPage(pj, p.id);
    else if (msg.f === 'title' || msg.f === 'text') { p[msg.f] = String(msg.v || '').slice(0, msg.f === 'title' ? MAX_TITLE : MAX_TEXT); p.by = nameOf(pj); }
  } else return;
  H.save(); render();
}

/* Fenêtre du MJ : non modale, pour pouvoir glisser des images depuis la bibliothèque. */
const tbBtn = document.createElement('button');
tbBtn.id = 'btn-cahier'; tbBtn.textContent = '📓 Cahiers'; tbBtn.title = 'Cahiers magiques des joueurs (C)';
const nbBtn = $('#btn-notebook');
nbBtn.parentNode.insertBefore(tbBtn, nbBtn);
const dlg = document.createElement('dialog');
dlg.id = 'cahier-dialog';
document.body.appendChild(dlg);
const TB = '__trombi'; // onglet du trombinoscope dans la fenêtre du MJ
const CX = '__codex'; // onglet du codex des sorts
const PT = '__potions'; // onglet du registre des potions
const CU = '__cuisine'; // onglet du livre de cuisine
const AL = '__album'; // onglet de l'album de stickers
const REF = [TB, CX, PT, CU, AL];
// Onglets de l'école (app/ecole.js) : 📘 Manuels, 📝 Examens, 🎓 Bulletin.
const extTab = id => window.HSM_ecole && window.HSM_ecole.tabs ? window.HSM_ecole.tabs.find(t => t.id === id) : null;
const ui = { pj: null, navs: {}, tbnav: { tf: 'eleve', person: null }, cxnav: { cf: 'all', spell: null }, ptnav: { pf: 'all', recipe: null }, cunav: { pf: 'all', recipe: null }, alnav: { sticker: null } };
const navOf = pj => ui.navs[pj] || (ui.navs[pj] = { view: 'cover', sec: 'sortileges', i: 0, expect: 0 });

function render() {
  if (!dlg.open) return;
  const list = pjs();
  if (!REF.includes(ui.pj) && !extTab(ui.pj) && !list.some(c => c.id === ui.pj)) ui.pj = list.length ? list[0].id : null;
  const tabs = list.map(c => `<button class="ck-tab${c.id === ui.pj ? ' on' : ''}" data-pj="${esc(c.id)}">${esc(c.name || 'Sans nom')}</button>`).join('') +
    (window.HSM_codex ? `<button class="ck-tab tb-tab${ui.pj === CX ? ' on' : ''}" data-pj="${CX}">📖 Codex</button>` : '') +
    (window.HSM_potions ? `<button class="ck-tab tb-tab${ui.pj === PT ? ' on' : ''}" data-pj="${PT}">🧪 Potions</button>` : '') +
    (window.HSM_cuisine ? `<button class="ck-tab tb-tab${ui.pj === CU ? ' on' : ''}" data-pj="${CU}">🍲 Cuisine</button>` : '') +
    (window.HSM_album ? `<button class="ck-tab tb-tab${ui.pj === AL ? ' on' : ''}" data-pj="${AL}">🃏 Stickers</button>` : '') +
    (window.HSM_trombi ? `<button class="ck-tab tb-tab${ui.pj === TB ? ' on' : ''}" data-pj="${TB}">👥 Trombinoscope</button>` : '') +
    (window.HSM_ecole ? window.HSM_ecole.tabs.map(t => `<button class="ck-tab tb-tab${ui.pj === t.id ? ' on' : ''}" data-pj="${t.id}">${t.label}</button>`).join('') : '');
  const head = `<div class="ck-head"><strong>📓 Cahiers magiques</strong><span class="ck-tabs">${tabs}</span><button data-close class="primary">Fermer</button></div>`;
  const ext = extTab(ui.pj);
  if (ext) { // garde le focus et le curseur des champs marqués data-keep
    const a = document.activeElement, keep = a && dlg.contains(a) && a.dataset.keep ? { k: a.dataset.keep, s: a.selectionStart, e: a.selectionEnd, top: a.scrollTop } : null;
    const html = head + ext.draw();
    if (dlg._html !== html) { const sc = [...dlg.querySelectorAll('.ec-list, .ec-edit, .tb-gm')].map(x => x.scrollTop); dlg.innerHTML = html; dlg._html = html; [...dlg.querySelectorAll('.ec-list, .ec-edit, .tb-gm')].forEach((x, i) => { x.scrollTop = sc[i] || 0; }); }
    if (keep) { const el = dlg.querySelector(`[data-keep="${keep.k}"]`); if (el) { el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch (x) {} el.scrollTop = keep.top; } }
    return;
  }
  if (ui.pj === TB) {
    const T = window.HSM_trombi, open = T.isOpen();
    const bar = `<div class="ck-give${open ? ' on' : ''}">
        <span>${open ? '✅ Les joueurs voient le trombinoscope dans leur cahier (s’ils ont reçu le cahier), avec seulement les personnes révélées.' : '👥 Le trombinoscope est caché aux joueurs.'}</span>
        <button data-tb="open" class="${open ? '' : 'primary'}">${open ? 'Le cacher aux joueurs' : 'Le montrer aux joueurs'}</button>
      </div>`;
    paint(dlg, head + bar + `<div class="tb-gm">${T.draw(T.forGM(), ui.tbnav, { gm: true, editor: true })}</div>`, { pages: [], shared: [], name: '' });
    return;
  }
  if (ui.pj === CX) {
    const C = window.HSM_codex, open = C.isOpen();
    const bar = `<div class="ck-give${open ? ' on' : ''}">
        <span>${open ? '✅ Les joueurs voient le codex dans leur cahier (s’ils ont reçu le cahier) : les sorts révélés, et ceux de leur fiche.' : '📖 Le codex des sorts est caché aux joueurs.'}</span>
        <button data-cx="open" class="${open ? '' : 'primary'}">${open ? 'Le cacher aux joueurs' : 'Le montrer aux joueurs'}</button>
      </div>`;
    paint(dlg, head + bar + `<div class="tb-gm">${C.draw(C.forGM(), ui.cxnav, { gm: true, editor: true, sheets: ui.cxnav.spell ? C.sheetsFor(ui.cxnav.spell) : [] })}</div>`, { pages: [], shared: [], name: '' });
    return;
  }
  if (ui.pj === PT) {
    const P = window.HSM_potions, open = P.isOpen();
    const bar = `<div class="ck-give${open ? ' on' : ''}">
        <span>${open ? '✅ Les joueurs voient le registre dans leur cahier (s’ils ont reçu le cahier), avec seulement les recettes révélées.' : '🧪 Le registre des potions est caché aux joueurs.'}</span>
        <button data-pt="open" class="${open ? '' : 'primary'}">${open ? 'Le cacher aux joueurs' : 'Le montrer aux joueurs'}</button>
      </div>`;
    paint(dlg, head + bar + `<div class="tb-gm">${P.draw(P.forGM(), ui.ptnav, { gm: true, editor: true })}</div>`, { pages: [], shared: [], name: '' });
    return;
  }
  if (ui.pj === CU) {
    const P = window.HSM_cuisine, open = P.isOpen();
    const bar = `<div class="ck-give${open ? ' on' : ''}">
        <span>${open ? '✅ Les joueurs voient le livre de cuisine dans leur cahier (s’ils ont reçu le cahier), avec seulement les recettes révélées et les ingrédients de la Tuppermagie.' : '🍲 Le livre de cuisine est caché aux joueurs.'}</span>
        <button data-pt="open" class="${open ? '' : 'primary'}">${open ? 'Le cacher aux joueurs' : 'Le montrer aux joueurs'}</button>
      </div>`;
    paint(dlg, head + bar + `<div class="tb-gm">${P.draw(P.forGM(), ui.cunav, { gm: true, editor: true })}</div>`, { pages: [], shared: [], name: '' });
    return;
  }
  if (ui.pj === AL) {
    const A = window.HSM_album, open = A.isOpen(), who = A.who();
    const sel = `<select data-al="who" title="Qui voit l'album">${[['all', 'tout le groupe'], ...list.map(c => [c.id, (c.name || 'Sans nom') + ' seulement'])].map(([v, l]) => `<option value="${esc(v)}"${v === who ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    const bar = `<div class="ck-give${open ? ' on' : ''}">
        <span>${open ? '✅ L’album est dans le cahier de' : '🃏 L’album est caché aux joueurs. Il ira dans le cahier de'} ${sel}${open ? ' (une fois le cahier donné). Les cases vides ne montrent que leur numéro.' : '.'}</span>
        <button data-al="open" class="${open ? '' : 'primary'}">${open ? 'Le cacher' : 'Le montrer'}</button>
      </div>`;
    paint(dlg, head + bar + `<div class="tb-gm">${A.draw(A.forGM(), ui.alnav, { gm: true, editor: true })}</div>`, { pages: [], shared: [], name: '' });
    return;
  }
  if (!ui.pj) { dlg._html = ''; dlg.innerHTML = head + '<p class="ck-empty">Crée d’abord des fiches PJ dans le 📖 Carnet (onglet Fiches) : chaque PJ a son cahier.</p>'; return; }
  const m = model(ui.pj, H.imageSrc), who = esc(list.find(c => c.id === ui.pj).name || 'ce joueur');
  const allGiven = list.every(c => book(c.id).given);
  const give = `<div class="ck-give${m.given ? ' on' : ''}">
      ${m.given ? `<span>✅ ${who} a reçu son cahier magique.</span><button data-a="give" data-v="0" title="Le joueur ne verra plus que ses notes personnelles (rien n'est effacé)">Reprendre le cahier</button>`
        : `<span>📝 ${who} n'a pas encore le cahier magique : sur son téléphone, seulement les <b>notes personnelles</b>.</span><button class="primary" data-a="give" data-v="1">🎁 Donner le cahier magique</button>`}
      ${allGiven ? '' : '<button data-a="give-all">🎁 Le donner aux trois</button>'}
    </div>`;
  paint(dlg, head + give + drawBook(m, navOf(ui.pj), { gm: true }), m);
}
function changed(touchRev = true) { if (touchRev && ui.pj) { const b = book(ui.pj); b.rev = (b.rev || 0) + 1; } H.save(); render(); }
function curPage() { const el = $('[data-pg]', dlg); return el && ui.pj ? findPage(ui.pj, el.dataset.pg) : null; }

dlg.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) { dlg.close(); return; }
  const t = e.target.closest('[data-pj]'); if (t) { ui.pj = t.dataset.pj; render(); return; }
  const z = e.target.closest('[data-zoom]'); if (z) { zoom(z.src); return; }
  const ext = extTab(ui.pj); if (ext) { ext.click(e, render); return; }
  if (ui.pj === TB) { window.HSM_trombi.gmClick(e, ui.tbnav, render); return; }
  if (ui.pj === CX) { window.HSM_codex.gmClick(e, ui.cxnav, render); return; }
  if (ui.pj === PT) { window.HSM_potions.gmClick(e, ui.ptnav, render); return; }
  if (ui.pj === CU) { window.HSM_cuisine.gmClick(e, ui.cunav, render); return; }
  if (ui.pj === AL) { window.HSM_album.gmClick(e, ui.alnav, render); return; }
  if (!ui.pj) return;
  const tk = e.target.closest('[data-ptick]');
  const R = navOf(ui.pj).sec === 'recettes' ? window.HSM_cuisine : window.HSM_potions;
  if (tk && R) { if (R.tick(book(ui.pj), tk.closest('[data-recipe-page]').dataset.recipePage, +tk.dataset.ptick, tk.checked)) { H.save(); render(); } return; }
  const nav = navOf(ui.pj), m = model(ui.pj, H.imageSrc);
  if (navClick(e, nav, m)) { render(); return; }
  const a = e.target.closest('[data-a]'); if (!a) return;
  const p = curPage();
  switch (a.dataset.a) {
    case 'add': addPage(ui.pj, nav.sec); nav.i = pagesIn(model(ui.pj, H.imageSrc), nav.sec).length - 1; changed(); break;
    case 'del': if (p && confirm('Supprimer cette page ? Son contenu sera perdu.')) { delPage(ui.pj, p.id); changed(); } break;
    case 'lock': if (p) { p.lock = !p.lock; changed(); } break;
    case 'give': book(ui.pj).given = a.dataset.v === '1'; changed(); break;
    case 'give-all': for (const c of pjs()) { const b = book(c.id); if (!b.given) { b.given = true; b.rev = (b.rev || 0) + 1; } } H.save(); render(); break;
    case 'img-del': if (p) { p.imgs.splice(+a.dataset.k, 1); changed(); } break;
  }
});
dlg.addEventListener('change', async e => {
  { const ext = extTab(ui.pj); if (ext) { if (ext.input(e) === 'redraw') render(); return; } }
  if (ui.pj === CX) { if (window.HSM_codex.gmInput(e, ui.cxnav) === 'redraw') render(); return; }
  if (ui.pj === PT) { if (window.HSM_potions.gmInput(e, ui.ptnav) === 'redraw') render(); return; }
  if (ui.pj === CU) { if (window.HSM_cuisine.gmInput(e, ui.cunav) === 'redraw') render(); return; }
  if (ui.pj === AL) { if (window.HSM_album.gmInput(e, ui.alnav) === 'redraw') render(); return; }
  if (e.target.dataset.a !== 'img-file') return;
  const p = curPage(); const files = [...e.target.files]; e.target.value = '';
  if (p && files.length) await addImages(p, files);
});
const typing = new Map();
dlg.addEventListener('input', e => {
  { const ext = extTab(ui.pj); if (ext) { ext.input(e); return; } }
  if (ui.pj === TB) { if (window.HSM_trombi.gmInput(e, ui.tbnav) === 'redraw') render(); return; }
  if (ui.pj === CX) { if (window.HSM_codex.gmInput(e, ui.cxnav) === 'redraw') render(); return; }
  if (ui.pj === PT) { if (window.HSM_potions.gmInput(e, ui.ptnav) === 'redraw') render(); return; }
  if (ui.pj === CU) { if (window.HSM_cuisine.gmInput(e, ui.cunav) === 'redraw') render(); return; }
  if (ui.pj === AL) { if (window.HSM_album.gmInput(e, ui.alnav) === 'redraw') render(); return; }
  const el = e.target.closest('[data-f]'); if (!el || !ui.pj) return;
  const f = el.dataset.f;
  if (f === 'name') book(ui.pj).name = el.value.slice(0, 40);
  else { const p = curPage(); if (!p) return; p[f] = el.value; p.by = 'le MJ'; }
  full(dlg);
  // Le MJ écrit : on enregistre, et on signale la nouveauté au joueur une fois la frappe finie.
  H.save();
  clearTimeout(typing.get(ui.pj)); const pj = ui.pj;
  typing.set(pj, setTimeout(() => { const b = book(pj); b.rev = (b.rev || 0) + 1; H.save(); }, 1500));
});

/* Images : glisser depuis la bibliothèque (personnages, objets, décors, documents) ou depuis l'ordinateur. */
async function addImages(p, files) {
  const added = await H.addImages(files.filter(f => f.type.startsWith('image/')));
  for (const c of added) if (p.imgs.length < MAX_IMGS) p.imgs.push(c.id);
  changed();
}
const dropTypes = e => [...e.dataTransfer.types];
dlg.addEventListener('dragover', e => {
  { const ext = extTab(ui.pj); if (ext) { if (ext.canDrop(e)) e.preventDefault(); return; } }
  if (ui.pj === TB) { if (window.HSM_trombi.canDrop(e)) e.preventDefault(); return; }
  if (ui.pj === AL) { if (window.HSM_album.canDrop(e)) e.preventDefault(); return; }
  if (ui.pj === CX || ui.pj === PT) return;
  const pg = e.target.closest('[data-pg]'); if (!pg) return;
  const t = dropTypes(e);
  if (t.includes('text/hsm-sprite') || t.includes('text/hsm-image') || t.includes('Files')) { e.preventDefault(); pg.classList.add('drop'); }
});
dlg.addEventListener('dragleave', e => { const pg = e.target.closest('[data-pg]'); if (pg && !pg.contains(e.relatedTarget)) pg.classList.remove('drop'); });
dlg.addEventListener('drop', async e => {
  { const ext = extTab(ui.pj); if (ext) { await ext.drop(e, render); return; } }
  if (ui.pj === TB) { await window.HSM_trombi.gmDrop(e, ui.tbnav, render); return; }
  if (ui.pj === AL) { await window.HSM_album.gmDrop(e, ui.alnav, render); return; }
  if (ui.pj === CX || ui.pj === PT) return;
  const pg = e.target.closest('[data-pg]'); if (!pg) return;
  e.preventDefault(); e.stopPropagation(); pg.classList.remove('drop');
  const p = curPage(); if (!p) return;
  if (p.imgs.length >= MAX_IMGS) { alert(`${MAX_IMGS} images au plus par page : ajoute une page.`); return; }
  const ref = e.dataTransfer.getData('text/hsm-sprite') || e.dataTransfer.getData('text/hsm-image');
  if (ref) { p.imgs.push(ref); changed(); return; }
  const files = [...e.dataTransfer.files];
  if (files.length) await addImages(p, files);
});

// La fenêtre laisse visibles la bibliothèque (à gauche) et la barre d'outils (en haut).
const place = () => { const tb = $('#toolbar'); dlg.style.top = (tb ? Math.round(tb.getBoundingClientRect().bottom) + 6 : 10) + 'px'; };
addEventListener('resize', () => { if (dlg.open) place(); });
tbBtn.onclick = () => { if (dlg.open) dlg.close(); else { place(); dlg.show(); render(); } };
dlg.addEventListener('close', () => tbBtn.classList.remove('on'));
dlg.addEventListener('toggle', () => tbBtn.classList.toggle('on', dlg.open));
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if ((e.key === 'c' || e.key === 'C') && !document.body.classList.contains('players')) tbBtn.click();
});

window.HSM_cahier = {
  render,
  fromPlayer,
  public: pj => model(pj, H.publicSrc),
  // Quelque chose de nouveau pour ce joueur (manuel partagé, note, points) : son bouton 📓 clignote.
  touch(pj) { const b = book(pj); b.rev = (b.rev || 0) + 1; },
};
})();
