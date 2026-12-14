/* Onglet « Séance » du Carnet : la campagne, les années et les chapitres, écrits comme un texte
   où certains mots sont des balises colorées reliées à la table.
   - Syntaxe d'une balise : [[type:texte affiché|référence]] (la référence est facultative : sans elle,
     c'est le texte qui sert de référence).
     lieu      un décor de la bibliothèque (nom ou id)              → la scène change
     pnj       un personnage (nom, id, ou corps « mara », « PJ »)    → il apparaît sur la scène
     objet     un objet (nom ou id, ou rien pour un objet sans image) → on choisit : les poches d'un PJ ou le Sac magique
     ambiance  nuit, crépuscule, hiver, souvenir…                    → l'ambiance s'applique
     meteo     neige, pluie, paillettes, feuilles, aucune            → la météo s'applique
     heure     « samedi 09:00 », « 17h12 »                           → l'horloge du jeu se règle
     scene     le nom d'une scène prête (🎬 Scènes prêtes)            → elle est posée sur la table
     titre     le titre du carton ; la référence est le sous-titre   → le carton s'affiche
     jet       « CHA 13 », « AGI 10 », « VOL »                       → un d20 pour chaque PJ, avec sa stat
     son       un son de la table des sons (nom ou id)                → le son joue (2e clic : il s'arrête)
     or        « +20 chacun », « -10 », « +10 Delia »                → la bourse des PJ (sans nom : on choisit qui paie)
               achats (montant négatif) × inflation en 3e/4e année, sauf « -40 contrebande » ou « sans inflation »
   - Le reste du texte n'est que de la description. Mise en forme légère : « # » titre, « ## » partie
     (une partie « Scène… », ou qui a une ligne « Décor : », a son bouton ▶ Poser la scène), « ### » sous-titre, « > » texte à lire,
     « ! » note pour le MJ seul, « - » liste, « - [ ] » événement à cocher, « **gras** », « *italique* ».
   - Les textes de départ sont dans app/session-data.js. Ce que le MJ modifie, ses nouvelles séances,
     les cases cochées et les parties jouées sont rangés dans state.notebook.session : sauvegardés avec
     la partie, annulables (⌘Z), jamais envoyés aux téléphones. */
(() => {
'use strict';
const H = window.HSM;
if (!H || H.viewer) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const A = window.HSM_ASSETS || { maps: [], views: [], sprites: [] };
const W = H.wardrobe;
const DATA = window.HSM_SESSION_DATA || [];
const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

/* ---------- Types de balises ---------- */
const TYPES = {
  lieu: { ic: '🏞', n: 'Décor', help: 'change le décor de la table' },
  pnj: { ic: '🧑', n: 'Personnage', help: 'pose le personnage sur la scène' },
  objet: { ic: '🎁', n: 'Objet', help: 'donne l’objet à un PJ (poches) ou le range dans le Sac magique (⇧ clic : le pose sur la scène)' },
  ambiance: { ic: '🌗', n: 'Ambiance', help: 'applique l’ambiance' },
  meteo: { ic: '🌨', n: 'Météo', help: 'applique la météo' },
  heure: { ic: '🕰', n: 'Heure', help: 'règle l’horloge du jeu' },
  scene: { ic: '🎬', n: 'Scène prête', help: 'pose la scène prête sur la table' },
  titre: { ic: '🎞', n: 'Carton', help: 'affiche le carton titre' },
  jet: { ic: '🎲', n: 'Jet', help: 'lance un d20 pour chaque PJ, avec sa stat' },
  or: { ic: '🪙', n: 'Argent', help: 'ajoute ou retire des Batzen (bourse de chaque PJ, onglet Inventaire)' },
  son: { ic: '🔊', n: 'Son', help: 'joue le son (🔊 table des sons) ; 2e clic : l’arrête' },
};
const ALIAS = { decor: 'lieu', 'décor': 'lieu', personnage: 'pnj', pj: 'pnj', 'météo': 'meteo', 'scène': 'scene', carton: 'titre', 'dé': 'jet', de: 'jet', argent: 'or', bourse: 'or', prix: 'or', bruitage: 'son', sound: 'son', sons: 'son' };
const typeOf = t => { const k = norm(t); return TYPES[k] ? k : ALIAS[k] || ALIAS[t] || null; };
const WEATHER = { neige: 'snow', snow: 'snow', pluie: 'rain', rain: 'rain', paillettes: 'sparkles', 'paillettes magiques': 'sparkles', sparkles: 'sparkles', feuilles: 'leaves', "feuilles d'automne": 'leaves', leaves: 'leaves', aucune: '', rien: '', 'beau temps': '' };
const AMB_ALIAS = { jour: 'normal', normale: 'normal', aube: 'crepuscule', soir: 'crepuscule', crepuscule: 'crepuscule', obscurite: 'sombre', torches: 'sombre', 'noir et blanc': 'noirblanc', vision: 'reve', reve: 'reve', brume: 'poison' };

/* ---------- État ---------- */
function ss() {
  const n = H.state.notebook; if (!n) return null;
  const s = n.session && typeof n.session === 'object' ? n.session : (n.session = {});
  if (!s.edits || typeof s.edits !== 'object') s.edits = {};
  if (!Array.isArray(s.extra)) s.extra = [];
  if (!s.checks || typeof s.checks !== 'object') s.checks = {};
  if (!s.played || typeof s.played !== 'object') s.played = {};
  if (!s.doc || !docById(s.doc, s)) s.doc = (DATA.find(d => d.kind === 'chapitre') || DATA[0] || {}).id || '';
  return s;
}
function allDocs(s) { return [...DATA.map(d => ({ ...d, base: true, text: s.edits[d.id] != null ? s.edits[d.id] : d.text })), ...s.extra]; }
function docById(id, s) { return allDocs(s || H.state.notebook.session).find(d => d.id === id) || null; }
const titleOf = d => { const m = /^#\s+(.+)$/m.exec(d.text || ''); return m ? m[1].replace(/\[\[[^:\]]+:([^\]|]*)(\|[^\]]*)?\]\]/g, '$1').trim() : d.title || 'Sans titre'; };
const hash = s => { let h = 5381; for (const ch of String(s)) h = ((h << 5) + h + ch.codePointAt(0)) >>> 0; return h.toString(36); };

/* ---------- Résolution des références ---------- */
let mapIndex = null, spriteIndex = null;
function maps() {
  if (!mapIndex) { mapIndex = new Map(); for (const m of [...(A.maps || []), ...(A.views || [])]) { if (!mapIndex.has(norm(m.name))) mapIndex.set(norm(m.name), m.id); } }
  return mapIndex;
}
function resolveMap(ref) {
  if (!ref) return null;
  if (H.sceneMeta(ref)) return ref;
  return maps().get(norm(ref)) || null;
}
function sprites() {
  if (spriteIndex) return spriteIndex;
  spriteIndex = { name: new Map(), sheet: new Map(), group: new Map() };
  for (const sh of A.sprites || []) for (const it of sh.items || []) {
    const k = norm(it.name); if (!spriteIndex.name.has(k)) spriteIndex.name.set(k, it.id);
    const sk = norm(sh.name); if (!spriteIndex.sheet.has(sk)) spriteIndex.sheet.set(sk, it.id);
    if (!spriteIndex.group.has(it.id)) spriteIndex.group.set(it.id, sh.group);
  }
  return spriteIndex;
}
const pjRef = k => `s-pj-${k}-socle-face`;
function resolveSprite(ref) {
  if (!ref) return null;
  if (H.hasSprite(ref)) return ref;
  const k = norm(ref);
  if (W && W.pjs) {
    if (W.pjs[k] && H.hasSprite(pjRef(k))) return pjRef(k);
    for (const [key, p] of Object.entries(W.pjs)) if (norm(p.name) === k && H.hasSprite(pjRef(key))) return pjRef(key);
  }
  const cu = (H.state.custom || []).find(c => norm(c.name) === k); if (cu) return cu.id;
  const S = sprites();
  return S.name.get(k) || S.sheet.get(k) || null;
}
const isObjectGroup = g => /Objets|Tuppermagie|Équipement|Stickers|Blasons|Tenues|Décor/.test(g || '');
/* Les PJ jouables (corps de la garde-robe), pour la référence « PJ ». */
function pjList() {
  const nb = window.HSM_nb; const sheets = nb && nb.playable ? nb.playable() : [];
  if (sheets.length) return sheets.map(c => ({ ref: pjRef(nb.pjKey(c)), name: c.name || '', sheet: c })).filter(p => H.hasSprite(p.ref));
  return ['laura', 'delia', 'bjorn'].filter(k => H.hasSprite(pjRef(k))).map(k => ({ ref: pjRef(k), name: W.pjs[k].name }));
}
function resolveFilter(ref) {
  const k = norm(ref); if (H.filters[k]) return k;
  for (const [key, label] of Object.entries(H.filters)) if (norm(label) === k || norm(label).startsWith(k)) return key;
  return AMB_ALIAS[k] && H.filters[AMB_ALIAS[k]] ? AMB_ALIAS[k] : null;
}
function resolveWeather(ref) { const k = norm(ref); return k in WEATHER ? WEATHER[k] : null; }
function parseHour(ref) {
  const k = norm(ref);
  const m = /(\d{1,2})\s*(?:h|:)\s*(\d{2})?/.exec(k); if (!m) return null;
  const min = (+m[1]) * 60 + (+m[2] || 0); if (min >= 1440) return null;
  const d = DAYS.findIndex(x => k.includes(x) || k.includes(x.slice(0, 3) + ' '));
  return { day: d, min };
}
/* Balise or : « +20 chacun », « -10 », « +10 Delia ». Sans nom : le MJ choisit qui paie. */
function parseGold(ref) {
  const m = /^\s*([+\-−]?)\s*(\d{1,4})\s*(?:batzen\b|or\b)?\s*(.*)$/i.exec(String(ref || '')); if (!m) return null;
  const amt = (m[1] === '-' || m[1] === '−' ? -1 : 1) * +m[2];
  let who = norm(m[3]); const raw = /\b(contrebande|sans inflation)\b/.test(who); // prix déjà fixé : pas d'inflation
  if (raw) who = who.replace(/\b(contrebande|sans inflation)\b/g, '').trim();
  return { amt, raw, who: !who ? '' : /^(chacun|chacune|tous|toutes|les pj|pj)$/.test(who) ? 'all' : who };
}
function resolvePrepared(ref) { const k = norm(ref); return (H.state.prepared || []).find(p => norm(p.name) === k) || null; }
function parseRoll(ref) {
  const m = /\b(INT|CHA|AGI|VOL)\b\s*(\d{1,2})?/i.exec(ref || ''); if (!m) { const n = /(\d{1,2})/.exec(ref || ''); return { stat: '', dc: n ? +n[1] : 0 }; }
  return { stat: m[1].toLowerCase(), dc: m[2] ? +m[2] : 0 };
}
/* Une balise est « trouvée » si elle pointe vers quelque chose qui existe sur la table. */
function resolve(tag) {
  const r = tag.ref || tag.text;
  switch (tag.type) {
    case 'lieu': return resolveMap(r);
    case 'pnj': return norm(r) === 'pj' || norm(r) === 'les pj' ? 'PJ' : resolveSprite(r);
    case 'objet': return resolveSprite(r) || '';
    case 'ambiance': return resolveFilter(r);
    case 'meteo': { const w = resolveWeather(r); return w == null ? null : w || 'none'; }
    case 'heure': return parseHour(r) ? r : null;
    case 'scene': return resolvePrepared(r) ? r : null;
    case 'titre': return tag.text;
    case 'jet': return r;
    case 'or': return parseGold(r) ? r : null;
    case 'son': return window.HSM_sounds ? window.HSM_sounds.find(r) : null;
    default: return null;
  }
}

/* ---------- Analyse du texte ---------- */
const TAG_RE = /\[\[([^\]:|]{1,20}):([^\]|]*)(?:\|([^\]]*))?\]\]/g;
function tagsIn(text) {
  const out = []; let m; TAG_RE.lastIndex = 0;
  while ((m = TAG_RE.exec(text))) { const type = typeOf(m[1]); if (type) out.push({ type, text: m[2].trim(), ref: (m[3] || '').trim(), hasRef: m[3] != null }); }
  return out;
}
let TAGS = []; // balises de l'affichage en cours (index = data-tag)
function inline(s) {
  let html = '', last = 0, m; TAG_RE.lastIndex = 0;
  const fmt = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<i>$2</i>');
  while ((m = TAG_RE.exec(s))) {
    const type = typeOf(m[1]);
    html += fmt(s.slice(last, m.index)); last = m.index + m[0].length;
    if (!type) { html += fmt(m[0]); continue; }
    const tag = { type, text: m[2].trim(), ref: (m[3] || '').trim(), hasRef: m[3] != null };
    const res = resolve(tag); const i = TAGS.push(tag) - 1;
    const missing = res == null || (tag.type === 'objet' && res === '' && tag.hasRef && tag.ref);
    const T = TYPES[type];
    const tip = `${T.ic} ${T.n} : ${tag.ref || tag.text}\n${missing ? (type === 'lieu' ? 'Décor introuvable dans la bibliothèque (à générer ou à renommer)' : type === 'scene' ? 'Scène prête introuvable : importe-la dans 🎬 Scènes prêtes' : 'Introuvable dans la bibliothèque') : 'Clic : ' + T.help}`;
    html += `<button class="ss-tag t-${type}${missing ? ' missing' : ''}" data-tag="${i}" title="${esc(tip)}">${esc(tag.text || tag.ref)}</button>`;
  }
  return html + fmt(s.slice(last));
}
/* Coupe le texte en parties « ## ». La partie 0 est ce qui précède le premier « ## ». */
function sections(text) {
  const parts = [{ title: '', lines: [] }];
  for (const line of String(text || '').split('\n')) {
    const m = /^##\s+(.+)$/.exec(line);
    if (m && !/^###/.test(line)) parts.push({ title: m[1], lines: [] }); else parts[parts.length - 1].lines.push(line);
  }
  return parts;
}
function renderLines(lines, d, s) {
  let html = '', list = null, quote = [];
  const flushList = () => { if (list) { html += `</ul>`; list = null; } };
  const flushQuote = () => { if (quote.length) { html += `<blockquote class="ss-read"><span class="ss-read-l">À lire</span>${quote.map(q => `<p>${inline(q)}</p>`).join('')}</blockquote>`; quote = []; } };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (/^>\s?/.test(line)) { flushList(); quote.push(line.replace(/^>\s?/, '')); continue; }
    flushQuote();
    let m;
    if ((m = /^(\s*)-\s+\[( |x|X)\]\s+(.+)$/.exec(line))) { // événement à cocher
      if (!list) { html += '<ul class="ss-list">'; list = true; }
      const key = d.id + '|' + hash(m[3]); const on = key in s.checks ? !!s.checks[key] : m[2] !== ' ';
      html += `<li class="ss-check${m[1].length ? ' sub' : ''}${on ? ' on' : ''}"><label><input type="checkbox" data-sx="check" data-key="${esc(key)}"${on ? ' checked' : ''}><span>${inline(m[3])}</span></label></li>`;
      continue;
    }
    if ((m = /^(\s*)[-•]\s+(.+)$/.exec(line))) {
      if (!list) { html += '<ul class="ss-list">'; list = true; }
      html += `<li${m[1].length ? ' class="sub"' : ''}>${inline(m[2])}</li>`; continue;
    }
    flushList();
    if (!line.trim()) continue;
    if ((m = /^#\s+(.+)$/.exec(line))) html += `<h2 class="ss-doc-title">${inline(m[1])}</h2>`;
    else if ((m = /^###\s+(.+)$/.exec(line))) html += `<h4 class="ss-h3">${inline(m[1])}</h4>`;
    else if ((m = /^!\s?(.+)$/.exec(line))) html += `<p class="ss-secret"><span>Pour toi seul</span>${inline(m[1])}</p>`;
    else if (/^-{3,}$/.test(line)) html += '<hr>';
    else html += `<p>${inline(line)}</p>`;
  }
  flushQuote(); flushList();
  return html;
}

/* ---------- Rendu ---------- */
let editing = false, folded = new Set(), toastMsg = '', toastTimer = null, legendOpen = false;
function navSelect(s) {
  const docs = allDocs(s);
  const groups = [['Campagne', docs.filter(d => d.kind === 'campagne')]];
  for (const y of [1, 2, 3, 4]) groups.push([`${y === 1 ? '1re' : y + 'e'} année`, docs.filter(d => d.kind !== 'campagne' && d.kind !== 'evenements' && (+d.year || 1) === y).sort((a, b) => (a.kind === 'annee' ? -1 : 0) - (b.kind === 'annee' ? -1 : 0) || (+a.num || 99) - (+b.num || 99))]);
  groups.push(['Événements secondaires', docs.filter(d => d.kind === 'evenements')]);
  return `<select data-sx="doc" title="Choisir la page">${groups.filter(g => g[1].length).map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(d => `<option value="${esc(d.id)}"${d.id === s.doc ? ' selected' : ''}>${d.kind === 'campagne' ? '🗺' : d.kind === 'annee' ? '📅' : d.kind === 'evenements' ? '🎲' : '🎬'} ${esc(titleOf(d))}</option>`).join('')}</optgroup>`).join('')}</select>`;
}
function legend() {
  return `<div class="ss-legend">${Object.entries(TYPES).map(([k, T]) => `<span class="ss-tag t-${k}" title="${esc(T.help)}">${T.ic} ${esc(T.n)}</span>`).join('')}
    <p class="nb-help">Clique sur un mot coloré pour l’appliquer à la table que tu prépares. Pointillés : introuvable dans la bibliothèque (décor à générer, scène prête à importer…). Le reste du texte n’est que de la description.</p></div>`;
}
function render() {
  const s = ss(); if (!s) return '';
  const d = docById(s.doc, s); TAGS = [];
  const panel = $('#notebook'); if (panel) panel.classList.toggle('ss-wide', !!s.wide);
  const head = `<div class="ss-bar">${navSelect(s)}
      <button data-sx="edit" class="${editing ? 'on' : ''}" title="Modifier le texte et les balises">${editing ? '✓ Fini' : '✎ Modifier'}</button>
      <button data-sx="wide" class="${s.wide ? 'on' : ''}" title="Élargir le carnet">⤢</button>
      <button data-sx="legend" class="${legendOpen ? 'on' : ''}" title="Les couleurs des balises">?</button>
    </div>${legendOpen ? legend() : ''}${toastMsg ? `<div class="ss-toast">${esc(toastMsg)}</div>` : '<div class="ss-toast" hidden></div>'}<div class="ss-gold-slot">${askHtml()}</div>`;
  if (!d) return head + '<p class="nb-empty">Aucune page.</p>';
  if (editing) return head + renderEditor(d, s);
  const parts = sections(d.text);
  let html = `<div class="ss-doc">${renderLines(parts[0].lines, d, s)}`;
  parts.slice(1).forEach((p, k) => {
    const i = k + 1, key = d.id + ':' + i, tags = tagsIn(p.lines.join('\n'));
    const canPlace = (/^sc[eè]ne/i.test(p.title.trim()) || p.lines.some(l => /^\s*(\*\*)?d[ée]cor/i.test(l))) && !p.lines.some(l => /^\s*-\s+\[( |x|X)\]/.test(l)) && tags.some(t => (t.type === 'lieu' && resolve(t)) || (t.type === 'scene' && resolve(t)));
    const played = !!s.played[key], fold = folded.has(key);
    html += `<section class="ss-sec${played ? ' played' : ''}${fold ? ' folded' : ''}" data-sec="${i}">
      <div class="ss-sec-h"><button data-sx="fold" class="ss-fold" title="Replier">${fold ? '▸' : '▾'}</button><h3>${inline(p.title)}</h3>
        ${canPlace ? `<button data-sx="place" class="primary ss-place" title="Décor, ambiance, météo, heure et personnages de cette partie, d’un coup (sur la table que tu prépares)">▶ Poser la scène</button>` : ''}
        ${canPlace || /^sc[eè]ne/i.test(norm(p.title)) ? `<label class="ss-played" title="Partie jouée"><input type="checkbox" data-sx="played"${played ? ' checked' : ''}>jouée</label>` : ''}
      </div>
      ${fold ? '' : `<div class="ss-sec-b">${renderLines(p.lines, d, s)}</div>`}
    </section>`;
  });
  html += '</div>';
  return head + html + `<div class="ss-foot"><button data-sx="new" title="Nouvelle séance à partir du modèle">✚ Nouvelle séance</button></div>`;
}
function renderEditor(d, s) {
  return `<p class="nb-help">Écris librement. Une balise s’écrit <code>[[type:texte|référence]]</code>. Glisse un décor ou un personnage de la bibliothèque dans le texte pour créer sa balise. Tout s’enregistre tout seul.</p>
    <div class="ss-ins">${Object.entries(TYPES).map(([k, T]) => `<button data-sx="ins" data-type="${k}" class="ss-tag t-${k}" title="Insérer une balise ${esc(T.n)}">${T.ic} ${esc(T.n)}</button>`).join('')}</div>
    <div class="ss-ins">${['## ', '### ', '> ', '! ', '- ', '- [ ] '].map(x => `<button data-sx="insl" data-l="${esc(x)}" title="${esc({ '## ': 'Partie (scène)', '### ': 'Sous-titre', '> ': 'Texte à lire', '! ': 'Note pour toi seul', '- ': 'Liste', '- [ ] ': 'Événement à cocher' }[x])}"><code>${esc(x.trim())}</code></button>`).join('')}</div>
    <textarea class="ss-src" data-sx="src" spellcheck="false">${esc(d.text)}</textarea>
    <div class="ss-foot">${d.base ? `<button data-sx="reset"${s.edits[d.id] == null ? ' disabled' : ''} title="Revenir au texte de départ">↺ Texte d’origine</button>` : `<button data-sx="del" class="danger">🗑 Supprimer cette séance</button>`}</div>`;
}
function rerender() { if (window.HSM_nb) window.HSM_nb.render(); }
function toast(msg) {
  toastMsg = msg; clearTimeout(toastTimer);
  const el = $('#nb-body .ss-toast'); if (el) { el.textContent = msg; el.hidden = false; }
  toastTimer = setTimeout(() => { toastMsg = ''; const e2 = $('#nb-body .ss-toast'); if (e2) e2.hidden = true; }, 4500);
}

/* ---------- Actions des balises ---------- */
const tableLabel = () => `${H.tableNames[H.state.edit] || 'la table'}${H.state.edit === H.state.live ? ' (en direct)' : ' (en préparation)'}`;
function current() { return H.editedScene(); }
function freeX(tokens) {
  for (const x of [50, 35, 65, 20, 80, 42, 58, 27, 73, 12, 88]) if (!tokens.some(t => Math.abs(t.x - x) < 7)) return x;
  return 15 + Math.random() * 70;
}
function addPerson(ref, name, x, sheet) {
  const t = H.addToken(ref, x, 86); if (!t) return null;
  if (name) t.name = name;
  if (sheet) { t.sheetId = sheet.id; t.hp = sheet.hp; t.hpMax = sheet.hpMax; t.showLabel = true; }
  return t;
}
const onStage = (tokens, ref) => { const pj = /^s-pj-([^-]+)-/.exec(ref); return tokens.some(t => t.ref === ref || (pj && t.ref.startsWith(`s-pj-${pj[1]}-`))); };
function doPnj(tag) {
  const cur = current(); if (!cur) { toast('Choisis d’abord un décor.'); return; }
  const res = resolve(tag); if (!res) { toast(`« ${tag.ref || tag.text} » est introuvable dans la bibliothèque.`); return; }
  const list = res === 'PJ' ? pjList() : [{ ref: res, name: tag.text }];
  let n = 0;
  for (const p of list) {
    if (onStage(cur.scene.tokens, p.ref)) continue;
    if (addPerson(p.ref, res === 'PJ' ? p.name : p.name, freeX(cur.scene.tokens), p.sheet)) n++;
  }
  H.save(); H.renderTokens();
  toast(n ? `${res === 'PJ' ? 'Les PJ' : tag.text} sur la scène.` : 'Déjà sur la scène.');
}
function doObjet(tag, shift) {
  const ref = resolve(tag) || '';
  if (shift) {
    const cur = current(); if (!cur) { toast('Choisis d’abord un décor.'); return; }
    if (!ref) { toast('Cet objet n’a pas d’image : il ne peut aller que dans le sac.'); return; }
    const t = H.addToken(ref, freeX(cur.scene.tokens), 80); if (t) t.name = tag.text; H.save(); H.renderTokens();
    toast(`${tag.text} posé sur la scène.`); return;
  }
  if (!window.HSM_inv) return;
  ask = { kind: 'objet', ref, label: tag.text }; rerenderAsk();
}
function giveObjet(a, who) {
  const c = who === 'bag' ? null : (H.state.notebook.sheets || []).find(x => x.id === who);
  const r = c ? window.HSM_inv.pickupTo({ ref: a.ref, name: a.label }, c) : window.HSM_inv.pickup({ ref: a.ref, name: a.label });
  if (!r) { toast('Le sac est plein.'); return; }
  H.save();
  toast(r === 'poches' ? `👝 ${a.label} dans les poches de ${c.name || 'ce PJ'}.` : c ? `Poches de ${c.name || 'ce PJ'} pleines : 🎒 ${a.label} rangé dans le Sac magique.` : `🎒 ${a.label} rangé dans le Sac magique.`);
}
function setFilter(key, label) {
  const cur = current(); if (!cur) { toast('Choisis d’abord un décor.'); return false; }
  cur.scene.filter = key; H.save(); H.setScene(cur.decor); if (label) toast(`Ambiance : ${H.filters[key]}.`); return true;
}
function setWeather(w, label) {
  const cur = current(); if (!cur) { toast('Choisis d’abord un décor.'); return false; }
  cur.scene.weather = w; H.save(); H.setScene(cur.decor); if (label) toast(`Météo : ${label}.`); return true;
}
function setHour(ref, quiet) {
  const h = parseHour(ref); if (!h || !window.HSM_clock || !window.HSM_clock.setTo) return;
  const day = h.day >= 0 ? h.day : window.HSM_clock.now().day;
  window.HSM_clock.setTo(day, h.min); H.save();
  if (!quiet) toast(`🕰 ${window.HSM_clock.label()}.`);
}
function showTitle(t, sub) {
  const tc = $('#tc-title'), ts = $('#tc-sub'), card = $('#title-card'); if (!tc || !card) return;
  tc.textContent = t; ts.textContent = sub || ''; const a = $('#td-title'), b = $('#td-sub'); if (a) a.value = t; if (b) b.value = sub || '';
  card.hidden = false; H.save();
}
function placePrepared(p) {
  const copy = p.tokens.map(t => ({ ...JSON.parse(JSON.stringify(t)), id: H.uid() }));
  const ok = H.putScene(H.state.edit, p.decor, { filter: p.filter, weather: p.weather, tokens: copy, prep: { id: p.id, name: p.name, note: p.note },
    ...(p.title || p.clock ? { cue: { title: p.title, clock: p.clock } } : {}) });
  toast(ok ? `🎬 « ${p.name} » posée sur ${tableLabel()}. ⌘Z pour annuler.` : 'Décor de la scène prête introuvable.');
}
function doJet(tag) {
  const { stat, dc } = parseRoll(tag.ref || tag.text);
  const a = new Uint32Array(1); crypto.getRandomValues(a); const d = 1 + (a[0] % 20);
  const EQ = window.HSM_EQUIP;
  const sheets = (H.state.notebook.sheets || []).filter(c => c.kind === 'PJ');
  const per = stat ? sheets.map(c => { const mod = (+c[stat] || 0) + (EQ && EQ.statBonus ? EQ.statBonus(c, stat) : 0), tot = d + mod;
    return `${c.name || 'PJ'} ${tot}${dc ? (d === 20 || (d !== 1 && tot >= dc) ? ' ✓' : ' ✗') : ''}`; }).join(' · ') : '';
  toast(`🎲 d20 = ${d}${d === 20 ? ' (critique !)' : d === 1 ? ' (échec critique)' : ''}${stat ? ` + ${stat.toUpperCase()}` : ''}${dc ? ` contre ${dc}` : ''}${per ? ' → ' + per : ''}`);
}
let ask = null; // balise or sans nom, ou objet trouvé : le choix « pour qui » s'affiche en haut de la page
function goldTargets(who) {
  const sheets = (H.state.notebook.sheets || []).filter(c => c.kind === 'PJ');
  if (who === 'all') return sheets;
  const nb = window.HSM_nb;
  return sheets.filter(c => norm(c.name) === who || (nb && nb.pjKey && norm(nb.pjKey(c)) === who) || c.id === who);
}
function applyGold(amt, label, list) {
  const inv = window.HSM_inv; if (!inv || !inv.purse) return;
  const done = [], short = [];
  for (const c of list) {
    const have = inv.purse(c);
    if (amt < 0 && have + amt < 0) { short.push(`${c.name || 'PJ'} n’a que ${have} Batzen (il manque ${-amt - have})`); continue; }
    inv.purse(c, have + amt); done.push(`${c.name || 'PJ'} ${have + amt}`);
  }
  if (done.length) H.save();
  toast(`🪙 ${label} : ${amt > 0 ? '+' : '−'}${Math.abs(amt)} Batzen${done.length ? ' → ' + done.join(' · ') : ''}${short.length ? '. Pas assez : ' + short.join(' ; ') + '. Marchandage, occasion ou emprunt ?' : ''}`);
}
function doGold(tag) {
  const g = parseGold(tag.ref || tag.text); if (!g) { toast('Montant illisible (ex. « -10 », « +20 chacun », « +10 Delia »).'); return; }
  // Inflation (app/economy.js) : en 3e et 4e année, les achats coûtent plus cher que le prix écrit.
  const k = window.HSM_eco && g.amt < 0 && !g.raw ? window.HSM_eco.priceMult() : 1;
  let label = tag.text;
  if (k !== 1) { g.amt = Math.round(g.amt * k); label += ` (inflation ×${String(k).replace('.', ',')})`; }
  if (g.who) { const list = goldTargets(g.who); if (!list.length) { toast(`Aucun PJ ne s’appelle « ${g.who} ».`); return; } applyGold(g.amt, label, list); return; }
  ask = { kind: 'gold', amt: g.amt, label }; rerenderAsk();
}
function askHtml() {
  if (!ask) return '';
  const sheets = (H.state.notebook.sheets || []).filter(c => c.kind === 'PJ');
  const P = window.HSM_inv && window.HSM_inv.purse;
  if (ask.kind === 'objet') return `<div class="ss-gold">🎁 <b>${esc(ask.label)}</b> : qui le prend ?
    ${sheets.map(c => `<button data-sx="ask" data-who="${esc(c.id)}">👝 ${esc(c.name || 'PJ')}</button>`).join('')}
    <button data-sx="ask" data-who="bag">🎒 Le sac</button><button data-sx="ask" data-who="">Annuler</button></div>`;
  return `<div class="ss-gold">🪙 <b>${esc(ask.label)}</b> (${ask.amt > 0 ? '+' : '−'}${Math.abs(ask.amt)} Batzen) : pour qui ?
    ${sheets.map(c => `<button data-sx="ask" data-who="${esc(c.id)}">${esc(c.name || 'PJ')} <small>${P ? P(c) : 0}</small></button>`).join('')}
    <button data-sx="ask" data-who="all">Chacun</button><button data-sx="ask" data-who="">Annuler</button></div>`;
}
function rerenderAsk() { const el = $('#nb-body .ss-gold-slot'); if (el) el.innerHTML = askHtml(); }
function runTag(tag, shift) {
  const res = resolve(tag);
  switch (tag.type) {
    case 'lieu': if (!res) { toast(`Le décor « ${tag.ref || tag.text} » n’est pas encore dans la bibliothèque.`); return; }
      H.setScene(res); toast(`🏞 ${(H.sceneMeta(res) || {}).name || tag.text} sur ${tableLabel()}.`); return;
    case 'pnj': doPnj(tag); return;
    case 'objet': doObjet(tag, shift); return;
    case 'ambiance': if (res) setFilter(res, true); else toast('Ambiance inconnue.'); return;
    case 'meteo': if (res != null) setWeather(res === 'none' ? '' : res, tag.text); else toast('Météo inconnue (neige, pluie, paillettes, feuilles, aucune).'); return;
    case 'heure': if (res) setHour(res); else toast('Heure illisible (ex. « samedi 09:00 »).'); return;
    case 'scene': { const p = resolvePrepared(tag.ref || tag.text); if (p) placePrepared(p); else toast('Scène prête introuvable : importe-la dans 🎬 Scènes prêtes.'); return; }
    case 'titre': showTitle(tag.text, tag.ref); toast('🎞 Carton affiché (clic sur le carton pour le retirer).'); return;
    case 'jet': doJet(tag); return;
    case 'or': doGold(tag); return;
    case 'son': if (res) { window.HSM_sounds.toggle(res); toast(`${window.HSM_sounds.isPlaying(res) ? '🔊' : '⏹'} ${window.HSM_sounds.name(res)}`); } else toast('Son introuvable dans la table des sons (🔊 Sons).'); return;
  }
}
/* ▶ Poser la scène : la première scène prête trouvée, sinon le premier décor, avec l'ambiance, la météo,
   l'heure, le carton et tous les personnages de la partie. Les objets restent à cliquer quand on les trouve. */
function placeSection(text) {
  const tags = tagsIn(text);
  const prep = tags.find(t => t.type === 'scene' && resolve(t));
  if (prep) { placePrepared(resolvePrepared(prep.ref || prep.text)); return; }
  const decorTag = tags.find(t => t.type === 'lieu' && resolve(t)); if (!decorTag) { toast('Aucun décor trouvé dans cette partie.'); return; }
  const decor = resolve(decorTag);
  const amb = tags.find(t => t.type === 'ambiance' && resolve(t)), met = tags.find(t => t.type === 'meteo' && resolve(t) != null);
  const w = met ? resolve(met) : '';
  if (!H.putScene(H.state.edit, decor, { filter: amb ? resolve(amb) : 'normal', weather: w === 'none' ? '' : w || '', tokens: [] })) { toast('Décor introuvable.'); return; }
  const people = [];
  for (const t of tags.filter(x => x.type === 'pnj')) {
    const r = resolve(t); if (!r) continue;
    for (const p of r === 'PJ' ? pjList() : [{ ref: r, name: t.text }]) if (!people.some(q => q.ref === p.ref)) people.push(p);
  }
  const n = people.length;
  people.forEach((p, i) => addPerson(p.ref, p.name, n === 1 ? 50 : 12 + i * (76 / (n - 1)), p.sheet));
  const hr = tags.find(t => t.type === 'heure' && resolve(t)); if (hr) setHour(hr.ref || hr.text, true);
  const ti = tags.find(t => t.type === 'titre'); if (ti) showTitle(ti.text, ti.ref);
  H.save(); H.renderTokens();
  const missing = tags.filter(t => (t.type === 'pnj' || t.type === 'lieu') && !resolve(t)).length;
  toast(`▶ ${(H.sceneMeta(decor) || {}).name} posée sur ${tableLabel()} avec ${n} personnage${n > 1 ? 's' : ''}${missing ? ` (${missing} introuvable${missing > 1 ? 's' : ''})` : ''}. Place-les à ton goût ; ⌘Z pour annuler.`);
}

/* ---------- Événements ---------- */
const body = $('#nb-body');
function insertAt(ta, text) {
  const a = ta.selectionStart, b = ta.selectionEnd;
  ta.value = ta.value.slice(0, a) + text + ta.value.slice(b); ta.focus();
  ta.selectionStart = ta.selectionEnd = a + text.length;
  ta.dispatchEvent(new Event('input', { bubbles: true }));
}
function saveText(value) {
  const s = ss(), d = docById(s.doc, s); if (!d) return;
  if (d.base) { const base = DATA.find(x => x.id === d.id); if (base && base.text === value) delete s.edits[d.id]; else s.edits[d.id] = value; }
  else { const x = s.extra.find(e => e.id === d.id); if (x) x.text = value; }
  H.save();
  const r = body.querySelector('button[data-sx=reset]'); if (r) r.disabled = s.edits[d.id] == null;
}
body.addEventListener('click', e => {
  const tg = e.target.closest('button[data-tag]');
  if (tg && body.querySelector('.ss-doc, .ss-legend') && !editing) { const tag = TAGS[+tg.dataset.tag]; if (tag) runTag(tag, e.shiftKey); return; }
  const b = e.target.closest('button[data-sx]'); if (!b) return;
  const s = ss(); if (!s) return;
  const d = docById(s.doc, s), sec = b.closest('[data-sec]');
  switch (b.dataset.sx) {
    case 'edit': editing = !editing; break;
    case 'wide': s.wide = !s.wide; H.save(); break;
    case 'ask': { const a = ask; ask = null; rerenderAsk(); const who = b.dataset.who; if (!a || !who) return;
      if (a.kind === 'objet') giveObjet(a, who); else applyGold(a.amt, a.label, goldTargets(who)); return; }
    case 'legend': legendOpen = !legendOpen; break;
    case 'fold': { const k = d.id + ':' + sec.dataset.sec; if (folded.has(k)) folded.delete(k); else folded.add(k); break; }
    case 'place': { const p = sections(d.text)[+sec.dataset.sec]; if (p) placeSection(p.lines.join('\n')); return; }
    case 'ins': { const ta = body.querySelector('.ss-src'); if (ta) insertAt(ta, b.dataset.type === 'titre' ? '[[titre:Titre|Sous-titre]]' : b.dataset.type === 'jet' ? '[[jet:CHA 13]]' : b.dataset.type === 'or' ? '[[or:achat, 10 Batzen|-10]]' : `[[${b.dataset.type}:${ta.value.slice(ta.selectionStart, ta.selectionEnd) || 'texte'}|]]`); return; }
    case 'insl': { const ta = body.querySelector('.ss-src'); if (ta) { const a = ta.selectionStart; const sol = ta.value.lastIndexOf('\n', a - 1) + 1; ta.selectionStart = ta.selectionEnd = sol; insertAt(ta, b.dataset.l); } return; }
    case 'reset': if (!confirm('Revenir au texte de départ ? Tes modifications de cette page seront perdues (⌘Z pour annuler).')) return; delete s.edits[d.id]; H.save(); break;
    case 'del': if (!confirm(`Supprimer « ${titleOf(d)} » ?`)) return; s.extra = s.extra.filter(x => x.id !== d.id); s.doc = ''; editing = false; H.save(); break;
    case 'new': {
      const year = +d.year || 1, num = Math.max(0, ...allDocs(s).filter(x => x.kind === 'chapitre' && (+x.year || 1) === year).map(x => +x.num || 0)) + 1;
      const tpl = (window.HSM_SESSION_TEMPLATE || '# Chapitre {n} — Titre\n').replace(/\{n\}/g, num);
      const x = { id: 'u-' + H.uid(), kind: 'chapitre', year, num, text: tpl }; s.extra.push(x); s.doc = x.id; editing = true; H.save(); break;
    }
    default: return;
  }
  rerender();
});
body.addEventListener('change', e => {
  const t = e.target; if (!t.dataset || !t.dataset.sx) return;
  const s = ss(); if (!s) return;
  if (t.dataset.sx === 'doc') { s.doc = t.value; editing = false; H.save(); rerender(); body.scrollTop = 0; return; }
  if (t.dataset.sx === 'check') { s.checks[t.dataset.key] = t.checked; H.save(); t.closest('li').classList.toggle('on', t.checked); return; }
  if (t.dataset.sx === 'played') { const sec = t.closest('[data-sec]'); s.played[s.doc + ':' + sec.dataset.sec] = t.checked; H.save(); sec.classList.toggle('played', t.checked); }
});
let typing = null;
body.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.sx === 'src') { clearTimeout(typing); const v = e.target.value; typing = setTimeout(() => saveText(v), 250); } });
/* Glisser un décor ou un personnage de la bibliothèque dans le texte : sa balise s'écrit toute seule. */
body.addEventListener('dragover', e => {
  if (!e.target.closest || !e.target.closest('.ss-src')) return;
  const ty = [...e.dataTransfer.types]; if (ty.includes('text/hsm-sprite') || ty.includes('text/hsm-image')) e.preventDefault();
});
body.addEventListener('drop', e => {
  const ta = e.target.closest && e.target.closest('.ss-src'); if (!ta) return;
  e.preventDefault(); e.stopPropagation();
  const img = e.dataTransfer.getData('text/hsm-image'), sp = e.dataTransfer.getData('text/hsm-sprite');
  if (img) { const m = H.sceneMeta(img); if (m) insertAt(ta, `[[lieu:${m.name}|${m.name}]]`); return; }
  if (!sp) return;
  const pj = /^s-pj-([^-]+)-/.exec(sp);
  let name = pj && W && W.pjs[pj[1]] ? W.pjs[pj[1]].name : '';
  if (!name) { for (const sh of A.sprites) { const it = sh.items.find(x => x.id === sp); if (it) { name = it.name.replace(/\s+\d+$/, ''); break; } } }
  if (!name) { const cu = (H.state.custom || []).find(c => c.id === sp); name = cu ? cu.name : 'Élément'; }
  insertAt(ta, `[[${!pj && isObjectGroup(sprites().group.get(sp)) ? 'objet' : 'pnj'}:${name}|${pj ? pj[1] : sp}]]`);
});

window.HSM_session = { render, tagsIn, resolve };
if (H.state.notebook && H.state.notebook.tab === 'session') rerender();
})();
