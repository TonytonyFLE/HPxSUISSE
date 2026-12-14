/* École : manuels de cours, examens interactifs, résultats d'examens, comportement, et répartition au Cor des Hörnli.
   - 📘 Manuels (fenêtre 📓 Cahiers) : l'école prête ses manuels. Le MJ écrit les chapitres de chaque cours et les
     partage un par un : un chapitre partagé apparaît dans la section du cours, dans le cahier de chaque joueur
     (lecture seule). On alimente ainsi le cahier au fil de l'année.
   - 📝 Examens : QCM et associations, écrits dans un petit format texte (voir SYNTAX). Le MJ lance un examen,
     chaque téléphone le reçoit, le joueur rend sa copie, la table corrige toute seule et range la note
     (échelle suisse 1 à 6, 4 = suffisant) dans les Résultats d'examens du joueur.
     Le QCM de répartition est un examen spécial : chaque réponse penche pour une maison. Le MJ voit le décompte,
     puis fait souffler le Cor : un éclat de la couleur de la maison sur la scène et les téléphones, et la maison
     est écrite dans la fiche du PJ.
   - 🎓 Bulletin : par joueur, les Résultats d'examens (notes automatiques ou ajoutées à la main) et le
     Comportement, qui recense chaque point gagné ou perdu avec sa raison (et le total par maison).
   Tout est rangé dans state.ecole : enregistré avec la partie, hors de ⌘Z (une annulation n'efface jamais une
   note ni une copie). Les manuels et examens de départ sont ci-dessous ; ce que le MJ modifie est gardé à la
   remise à zéro, le reste (partages, copies, notes, points) est remis à zéro. */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const safeSrc = s => (typeof s === 'string' && (/^(data:image\/|blob:)/.test(s) || /^assets\/[\w\-./%]+$/.test(s))) ? s : '';

const COURSES = [
  ['sortileges', 'Sortilèges', '✨'], ['metamorphose', 'Métamorphose', '🦋'], ['potions', 'Potions', '⚗️'],
  ['defense', 'Défense contre les forces du mal', '🛡️'], ['histoire', 'Histoire de la magie', '📜'], ['droit', 'Droit magique', '⚖️'],
  ['soins', 'Soins aux créatures magiques', '🐾'], ['cuisine', 'Cuisine magique', '🍲'], ['botanique', 'Botanique (la Serre)', '🌿'],
  ['astronomie', 'Astronomie', '🔭'], ['vol', 'Vol sur balai', '🧹'],
].map(([id, n, ic]) => ({ id, n, ic }));
const courseOf = id => COURSES.find(c => c.id === id) || { id: '', n: 'Autre', ic: '📝' };
/* Les quatre maisons, avec la couleur de l'écho du Cor (Séance, Chapitre 2, scène 4). */
const HOUSES = [
  { id: 'Barryland', color: '#c8342f', glow: '#ff6a55', echo: 'un aboiement grave et joyeux', traits: 'loyale, chaleureuse, protectrice' },
  { id: 'Schmitelingrrr', color: '#2f8a4e', glow: '#7be08f', echo: 'un bruissement d’ailes', traits: 'artistique, rêveuse, végétale' },
  { id: 'Pescolupi', color: '#1d2a6b', glow: '#6f86ff', echo: 'un hurlement lointain', traits: 'courageuse, stratégique, nocturne' },
  { id: 'Zurichatt', color: '#d9a514', glow: '#ffe066', echo: 'un sifflement bref', traits: 'vive d’esprit, collective, vigilante' },
];
const houseOf = s => HOUSES.find(h => h.id.toLowerCase() === String(s || '').trim().toLowerCase()) || null;

/* Notes à la suisse : 1 à 6, au demi-point, 4 = suffisant. */
const grade = (score, max) => max > 0 ? Math.round((1 + 5 * Math.max(0, Math.min(score, max)) / max) * 2) / 2 : 1;
const gtxt = n => String(+n || 0).replace('.', ',');
const gword = n => n >= 5.5 ? 'Excellent' : n >= 5 ? 'Très bien' : n >= 4.5 ? 'Bien' : n >= 4 ? 'Suffisant' : n >= 3 ? 'Insuffisant' : 'Très insuffisant';
const gcls = n => n >= 5 ? 'top' : n >= 4 ? 'ok' : 'ko';
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

/* ---------- Format des examens ----------
   ? Question à choix        (suivie de ses réponses : « + » bonne, « - » mauvaise ; plusieurs « + » possibles)
   & Consigne d'association  (suivie de paires « gauche = droite »)
   Dans un QCM de répartition, chaque réponse porte sa maison : « - [Barryland] Je reste avec mes amis ». */
const SYNTAX = '? Question  puis  + bonne réponse / - mauvaise réponse   ·   & Consigne  puis  gauche = droite   ·   Répartition : - [Maison] réponse';
function parse(src, kind) {
  const qs = [];
  let cur = null;
  for (const raw of String(src || '').split('\n')) {
    const l = raw.trim(); if (!l) continue;
    if (l.startsWith('?')) { cur = { type: kind === 'repartition' ? 'house' : 'qcm', q: l.slice(1).trim(), opts: [] }; qs.push(cur); continue; }
    if (l.startsWith('&')) { cur = { type: 'assoc', q: l.slice(1).trim(), pairs: [] }; qs.push(cur); continue; }
    if (!cur) continue;
    if (cur.type === 'assoc') { const i = l.indexOf('='); if (i > 0) { const a = l.slice(0, i).trim(), b = l.slice(i + 1).trim(); if (a && b) cur.pairs.push([a, b]); } continue; }
    const m = /^([+\-*])\s*(.*)$/.exec(l); if (!m) continue;
    if (cur.type === 'house') { const h = /^\[([^\]]+)\]\s*(.*)$/.exec(m[2]); const ho = h && houseOf(h[1]); if (ho && h[2]) cur.opts.push({ t: h[2], h: ho.id }); }
    else if (m[2]) cur.opts.push({ t: m[2], ok: m[1] === '+' });
  }
  for (const q of qs) q.bad = q.type === 'assoc' ? (q.pairs.length < 2 ? 'au moins 2 paires « gauche = droite »' : '')
    : q.opts.length < 2 ? 'au moins 2 réponses' : q.type === 'qcm' && !q.opts.some(o => o.ok) ? 'aucune bonne réponse (ligne « + »)' : '';
  return qs;
}
const points = q => q.type === 'assoc' ? q.pairs.length : q.type === 'qcm' ? 1 : 0;
// Ordre mélangé mais stable (même ordre sur chaque téléphone et après une reconnexion).
function shuffle(arr, seed) {
  let h = 2166136261; for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
}
// Ce que reçoit un téléphone : jamais les bonnes réponses ni les maisons.
function publicQs(t) {
  return parse(t.src, t.kind).filter(q => !q.bad).map((q, i) => q.type === 'assoc'
    ? { type: 'assoc', q: q.q, left: q.pairs.map(p => p[0]), right: shuffle(q.pairs.map(p => p[1]), t.id + i) }
    : { type: 'qcm', q: q.q, opts: q.type === 'house' ? shuffle(q.opts.map(o => o.t), t.id + i) : q.opts.map(o => o.t), multi: q.type === 'qcm' && q.opts.filter(o => o.ok).length > 1 });
}
/* Correction (côté MJ). answers[i] : QCM → liste d'indices ; association → pour chaque élément de gauche, l'indice choisi à droite. */
function correct(t, answers) {
  const qs = parse(t.src, t.kind).filter(q => !q.bad), pub = publicQs(t);
  let score = 0, max = 0; const marks = [], tally = {};
  qs.forEach((q, i) => {
    const a = Array.isArray(answers[i]) ? answers[i] : [];
    if (q.type === 'house') {
      const txt = pub[i].opts[a[0]]; const o = q.opts.find(x => x.t === txt);
      if (o) tally[o.h] = (tally[o.h] || 0) + 1; marks.push(null); return;
    }
    if (q.type === 'qcm') {
      const ok = q.opts.map((o, k) => o.ok ? k : -1).filter(k => k >= 0);
      const good = a.length === ok.length && ok.every(k => a.includes(k));
      max += 1; if (good) score += 1; marks.push(good ? 1 : 0); return;
    }
    let n = 0; q.pairs.forEach((p, k) => { if (pub[i].right[a[k]] === p[1]) n++; });
    max += q.pairs.length; score += n; marks.push(n / q.pairs.length);
  });
  return { score, max, note: grade(score, max), marks, tally };
}

/* ---------- Contenu de départ ---------- */
/* Manuels : chapitres de cours prêtés par l'école. no = numéro du chapitre dans le manuel du cours. */
const MANUELS = [
  ['sortileges', 1, 'Tenir sa baguette', 'Une baguette se tient comme une plume, pas comme un bâton : le pouce sur le côté, l’index posé le long du bois.\n\nUn sort, c’est trois choses à la fois : le **geste**, la **formule** et la **volonté**. Si l’une manque, rien ne se passe. Si la volonté est trop forte, ça part de travers.\n\nPremières formules : **Lioht !** (lumière) et **Lyfta !** (lévitation). On les prononce à l’alémanique, sans avoir peur de rouler les sons.'],
  ['sortileges', 2, 'Ouvrir sans clé', '**Sloz !** ouvre une serrure simple, un tiroir ou un cadenas. Il ne vient pas à bout d’une porte scellée : un sceau, c’est du droit, pas un verrou.\n\nRègle de l’école : on ne déverrouille que ce qui nous appartient, ou ce qu’un professeur nous demande d’ouvrir.'],
  ['metamorphose', 1, 'Ce qui change, ce qui reste', 'Métamorphoser, c’est convaincre un objet qu’il a toujours été autre chose. Plus les deux formes se ressemblent (taille, poids, matière), plus c’est facile.\n\nUn objet métamorphosé reprend sa forme à la fin de la scène. On ne métamorphose jamais un camarade sans son accord : c’est puni par le règlement.'],
  ['potions', 1, 'Le chaudron et ses humeurs', 'Un chaudron a toujours trop chaud ou pas assez. On remue dans le sens des aiguilles d’une montre pour lier, dans l’autre sens pour séparer.\n\nAvant de brasser : lire toute la recette, préparer tous les ingrédients, nettoyer sa table. Une potion ratée ne se jette pas dans l’évier, elle se rend au professeur.'],
  ['defense', 1, 'Se protéger d’abord', 'La première règle de la défense : ne pas être là où le sort arrive. La deuxième : avoir un bouclier prêt.\n\n**Edelschild !** fait naître un bouclier d’edelweiss argentés : le prochain sort qui vous vise ce tour est affaibli. **Funko !** est une petite étincelle offensive, à n’utiliser qu’en dernier recours.'],
  ['histoire', 1, 'Le Cor et les sept flux', 'Il y a 777 ans, le Cor des Alpes a sonné depuis le Cervin. Son souffle a posé un Sceau qui tient en équilibre les **sept flux** de la magie suisse.\n\nÀ réciter : « Lait, Fromage, Temps, Argent, Vin, Roc, Air : sept flux, et un seul souffle pour les tenir. »\n\nOn dit que le Sceau s’use, et qu’il faudra un jour faire sonner le Cor à nouveau. Les historiens ne sont pas d’accord sur la date.'],
  ['histoire', 2, 'La fondation de l’école', 'La Hörnli School Magical a été fondée au bord du lac pour que les jeunes sorciers des quatre coins du pays apprennent ensemble, quelle que soit leur langue.\n\nLes quatre maisons portent le nom de leurs fondateurs. La répartition se fait au **Cor des Hörnli**, un petit cor des alpes : l’élève souffle, et l’écho revient de l’une des quatre portes du Grand Hall.'],
  ['droit', 1, 'Le secret magique', 'Tout sorcier suisse est tenu au secret magique, comme un banquier au secret bancaire. On ne fait pas de magie devant des non-sorciers, sauf danger de mort.\n\nUn **sceau** est un contrat posé sur une chose : une porte, un coffre, une lettre. Le briser sans droit est une faute grave.'],
  ['soins', 1, 'Approcher une créature', 'On ne regarde jamais une créature magique droit dans les yeux la première fois. On s’accroupit, on attend, on la laisse venir.\n\nUne marmotte qui siffle prévient toute la colonie. Une chèvre qui baisse les cornes ne joue pas.'],
  ['cuisine', 1, 'La cuisine qui soigne le moral', 'La cuisine magique ne guérit pas les blessures : elle redonne du courage, réchauffe et rassemble. Un bon plat partagé vaut mieux qu’un sortilège.\n\n**Glüeh !** réchauffe un plat, ou un camarade transi de froid. On goûte toujours avant de servir.'],
  ['botanique', 1, 'Les plantes de la Serre', 'Dans la Serre, on porte des gants, toujours. Certaines plantes mordent, d’autres chantent, une seule ment (on vous dira laquelle au deuxième trimestre).\n\nOn arrose le matin, on parle aux plantes le soir. Une plante qui fane a souvent juste besoin qu’on lui fiche la paix.'],
  ['astronomie', 1, 'Lire le ciel des Alpes', 'Les étoiles se lisent mieux en altitude, loin des lumières de la ville. L’étoile polaire montre le nord ; la Grande Ourse tourne autour d’elle.\n\nLes cours d’astronomie ont lieu la nuit, à la tour. Un élève surpris sur le toit en dehors du cours perd des points pour sa maison.'],
  ['vol', 1, 'Monter sur un balai', 'On se tient à côté du balai, main tendue, et on dit « Bäse, chumm ! » d’une voix ferme. Un balai sent la peur.\n\nOn décolle en poussant fort du pied, on se penche pour tourner, et on ne lâche jamais les deux mains en même temps. Le casque est obligatoire.'],
].map(([course, no, title, text]) => ({ id: 'm-' + course + '-' + no, course, no, title, text, imgs: [] }));

/* Examens de départ. kind : 'exam' (noté) ou 'repartition' (une maison par réponse). */
const TESTS = [
  { id: 't-repartition', kind: 'repartition', course: '', title: 'Le Cor des Hörnli t’écoute', intro: 'Avant de souffler, le Cor écoute qui tu es. Réponds sans réfléchir trop longtemps : il n’y a pas de mauvaise réponse.',
    src: `? Un ami a des ennuis à cause de toi. Que fais-tu ?
- [Barryland] Je vais le voir tout de suite et je reste avec lui
- [Pescolupi] Je trouve un plan pour réparer ça, même si c'est risqué
- [Zurichatt] J'en parle au groupe : à plusieurs, on trouve mieux
- [Schmitelingrrr] Je lui écris une lettre, ou je lui fabrique quelque chose

? Un samedi libre à l'école, tu vas…
- [Schmitelingrrr] à la Serre, dessiner les plantes
- [Pescolupi] explorer les couloirs interdits, de nuit si possible
- [Barryland] dans la salle commune, avec tout le monde autour d'une fondue
- [Zurichatt] à la bibliothèque, enquêter sur un mystère de l'école

? Ton plus grand défaut, d'après tes proches ?
- [Zurichatt] Je me mêle de tout
- [Barryland] Je fais trop confiance
- [Schmitelingrrr] Je suis toujours dans la lune
- [Pescolupi] Je fonce sans demander la permission

? Au bord d'un lac de montagne, à la tombée de la nuit…
- [Pescolupi] j'écoute les bruits de la forêt, sans peur
- [Schmitelingrrr] je regarde les couleurs du ciel changer
- [Zurichatt] je fais le guet pendant que les autres dorment
- [Barryland] j'allume un feu pour que tout le monde ait chaud

? Quel animal aimerais-tu avoir avec toi ?
- [Barryland] Un saint-bernard
- [Schmitelingrrr] Un papillon apollon
- [Pescolupi] Un loup des Grisons
- [Zurichatt] Une marmotte qui siffle quand il y a un danger

? Pendant un duel, ton camarade est à terre. Tu…
- [Barryland] te mets devant lui pour le protéger
- [Pescolupi] attaques pour finir le duel au plus vite
- [Zurichatt] appelles les autres et vous vous organisez
- [Schmitelingrrr] trouves une idée à laquelle personne n'avait pensé` },
  { id: 't-sortileges-1', kind: 'exam', course: 'sortileges', title: 'Interrogation : formules de 1re année', intro: 'Associe chaque formule à son sort, puis réponds aux questions.',
    src: `& Associe chaque formule à son sort
Lioht ! = Lumière
Lyfta ! = Lévitation
Sloz ! = Déverrouillage
Funko ! = Étincelle
Edelschild ! = Bouclier d'edelweiss

? Quelles sont les trois choses qui font un sort ?
+ Le geste, la formule et la volonté
- La baguette, le chaudron et la formule
- Le geste, la force et la chance

? Sloz ! peut-il ouvrir une porte scellée ?
- Oui, si on le lance assez fort
+ Non : un sceau, c'est du droit, pas un verrou
- Oui, mais seulement la nuit` },
  { id: 't-histoire-1', kind: 'exam', course: 'histoire', title: 'Contrôle : le Cor et les sept flux', intro: 'Contrôle écrit du professeur d’histoire. Pas de cahier ouvert !',
    src: `? Il y a combien d'années le Cor des Alpes a-t-il sonné ?
- 77 ans
+ 777 ans
- 1291 ans

? Depuis quel sommet ?
- Le Säntis
- La Jungfrau
+ Le Cervin

? Combien de flux le Sceau tient-il en équilibre ?
- Quatre, un par maison
+ Sept
- Douze

& Complète la récitation : « Lait, Fromage, Temps… »
Premier flux = Lait
Quatrième flux = Argent
Cinquième flux = Vin
Dernier flux = Air

? Comment se fait la répartition à l'école ?
+ On souffle dans le Cor des Hörnli et l'écho revient d'une porte
- Un chapeau parle
- La directrice tire au sort` },
  { id: 't-vol-1', kind: 'exam', course: 'vol', title: 'Examen théorique de vol', intro: 'Avant le premier vol, chaque élève passe ce petit examen.',
    src: `? Que dit-on pour appeler son balai ?
+ Bäse, chumm !
- Lyfta !
- Hopp Schwiiz !

? Qu'est-ce qui est obligatoire sur un balai ?
- Les gants
+ Le casque
- L'écharpe de sa maison

? Que faut-il ne jamais faire en vol ? (plusieurs réponses)
+ Lâcher les deux mains en même temps
+ Monter sans casque
- Se pencher pour tourner` },
];

/* ---------- Dessin commun (téléphone et aperçu du MJ) ---------- */
// Petit format de texte des manuels : paragraphes séparés par une ligne vide, **gras**.
// Chaque paragraphe passe par la traduction de l'appareil (app/i18n.js) avant la mise en forme : la clé garde ses **.
const trP = p => (window.HSM_i18n ? window.HSM_i18n.tr(p) : p);
const rich = s => String(s == null ? '' : s).split(/\n\s*\n/).map(p => `<p>${esc(trP(p.trim())).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>')}</p>`).join('');
function tocLines(m, nav) {
  if (!m.results && !m.conduct) return '';
  const on = s => nav.view === 'sec' && nav.sec === s ? ' on' : '';
  return '<div class="ck-toc-h">Scolarité</div>' +
    (m.results ? `<button class="ck-toc-line${on('resultats')}" data-go="sec" data-sec="resultats"><span>🎓</span><b>Résultats d’examens</b>${m.results.length ? `<small>${m.results.length}</small>` : ''}</button>` : '') +
    (m.conduct ? `<button class="ck-toc-line${on('comportement')}" data-go="sec" data-sec="comportement"><span>⭐</span><b>Comportement</b><small>${signed(m.conduct.total)} pts</small></button>` : '');
}
const manCount = (m, sec) => m.manuels && m.manuels[sec] ? m.manuels[sec].length : 0;
function manStrip(m, sec, nav) {
  const list = m.manuels && m.manuels[sec]; if (!list || !list.length) return '';
  return `<div class="ec-strip"><span>📘 Manuel de l’école</span>${list.map(c => `<button data-man="${esc(c.id)}" class="${nav.man === c.id ? 'on' : ''}">Ch. ${+c.no || '?'} · ${esc(c.title)}</button>`).join('')}${nav.man ? '<button data-man="" class="ec-mine">🖋️ Mes notes</button>' : ''}</div>`;
}
function drawChapter(c, { gm = false } = {}) {
  const co = courseOf(c.course);
  return `<article class="ec-chap">
    <header><small>${co.ic} ${esc(co.n)} · Chapitre ${+c.no || '?'}${gm ? '' : ' · prêté par l’école'}</small><h3>${esc(c.title || 'Sans titre')}</h3></header>
    ${c.imgs && c.imgs.length ? `<div class="ck-imgs">${c.imgs.map(src => safeSrc(src) ? `<figure><img src="${esc(src)}" alt="" data-zoom></figure>` : '').join('')}</div>` : ''}
    <div class="ec-chap-text">${rich(c.text) || '<p class="tb-hint">Chapitre vide.</p>'}</div>
  </article>`;
}
function drawResults(list, { gm = false } = {}) {
  if (!list.length) return '<p class="tb-empty ec-empty">Aucun résultat pour l’instant. Les notes des examens arrivent ici toutes seules.</p>';
  const avg = list.reduce((s, r) => s + (+r.note || 0), 0) / list.length;
  return `<div class="ec-sheet">
    <div class="ec-avg"><span>Moyenne</span><b class="ec-g ec-${gcls(avg)}">${gtxt(Math.round(avg * 10) / 10)}</b><small>sur 6 · 4 = suffisant</small></div>
    <table class="ec-table"><tbody>${list.slice().reverse().map(r => { const co = courseOf(r.course); return `<tr>
      <td class="ec-ic">${co.ic}</td>
      <td><b>${esc(r.title)}</b><small>${esc(co.n)}${r.when ? ' · ' + esc(r.when) : ''}${r.max ? ` · ${gtxt(r.score)}/${r.max} pts` : ''}${r.comment ? ' · ' + esc(r.comment) : ''}</small></td>
      <td class="ec-g ec-${gcls(r.note)}" title="${esc(gword(r.note))}">${gtxt(r.note)}</td>
      ${gm ? `<td><button class="ec-x" data-ec="res-del" data-id="${esc(r.id)}" title="Retirer cette note">✕</button></td>` : ''}
    </tr>`; }).join('')}</tbody></table>
  </div>`;
}
function drawConduct(c, { gm = false } = {}) {
  const h = houseOf(c.house);
  return `<div class="ec-sheet">
    <div class="ec-avg"><span>Total</span><b class="ec-pts ${c.total < 0 ? 'neg' : 'pos'}">${signed(c.total)}</b><small>points${h ? ` · pour ${esc(h.id)} : <span class="ec-house" style="--h:${h.color}">${signed(c.houseTotal)}</span>` : ''}</small></div>
    ${c.list.length ? `<table class="ec-table"><tbody>${c.list.slice().reverse().map(e => `<tr>
      <td class="ec-pts ${e.pts < 0 ? 'neg' : 'pos'}">${signed(e.pts)}</td>
      <td><b>${esc(e.reason || '—')}</b>${e.when ? `<small>${esc(e.when)}${e.by ? ' · ' + esc(e.by) : ''}</small>` : ''}</td>
      ${gm ? `<td><button class="ec-x" data-ec="cd-del" data-id="${esc(e.id)}" title="Retirer cette ligne">✕</button></td>` : ''}
    </tr>`).join('')}</tbody></table>` : '<p class="tb-empty ec-empty">Aucun point gagné ni perdu pour l’instant.</p>'}
  </div>`;
}
/* Sections du cahier : renvoie le HTML de la section, ou null si ce n'en est pas une de l'école. */
function drawSec(m, nav, gm) {
  if (nav.sec === 'resultats' && m.results) return drawResults(m.results);
  if (nav.sec === 'comportement' && m.conduct) return drawConduct(m.conduct);
  return null;
}
const SEC_TITLES = { resultats: '🎓 Résultats d’examens', comportement: '⭐ Comportement' };

/* Copie d'examen (téléphone ; le MJ voit la même en aperçu). e : examen public, draft : réponses en cours. */
function drawExam(e, draft, { preview = false } = {}) {
  const co = courseOf(e.course), copy = e.copy, done = !!copy;
  const head = `<header class="ex-head">${e.kind === 'repartition' ? '<span class="ex-horn">🎺</span>' : `<small>${co.ic} ${esc(co.n)}</small>`}<h2>${esc(e.title)}</h2>${e.intro ? `<p>${esc(e.intro)}</p>` : ''}</header>`;
  const qs = e.qs.map((q, i) => {
    const a = (draft && draft[i]) || [], mark = done && copy.marks ? copy.marks[i] : null;
    const badge = mark == null ? '' : `<span class="ex-mark ${mark === 1 ? 'ok' : mark > 0 ? 'mid' : 'ko'}">${mark === 1 ? '✓' : mark > 0 ? Math.round(mark * 100) + ' %' : '✗'}</span>`;
    if (q.type === 'assoc') return `<section class="ex-q"><h4>${badge}${i + 1}. ${esc(q.q)}</h4>
      ${q.left.map((l, k) => `<label class="ex-pair"><span>${esc(l)}</span><select data-ex="${i}" data-k="${k}" ${done ? 'disabled' : ''}><option value="">…</option>${q.right.map((r, j) => `<option value="${j}"${a[k] === j ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select></label>`).join('')}
    </section>`;
    return `<section class="ex-q"><h4>${badge}${i + 1}. ${esc(q.q)}${q.multi ? ' <small>(plusieurs réponses)</small>' : ''}</h4>
      ${q.opts.map((o, j) => `<label class="ex-opt${a.includes(j) ? ' on' : ''}"><input type="${q.multi ? 'checkbox' : 'radio'}" name="ex-${i}" data-ex="${i}" value="${j}" ${a.includes(j) ? 'checked' : ''} ${done ? 'disabled' : ''}><span>${esc(o)}</span></label>`).join('')}
    </section>`;
  }).join('');
  const missing = e.qs.filter((q, i) => { const a = (draft && draft[i]) || []; return q.type === 'assoc' ? a.filter(x => x != null && x !== '').length < q.left.length : !a.length; }).length;
  const foot = done
    ? (e.kind === 'repartition' ? '<div class="ex-done">🎺 Le Cor a écouté. Attends que la directrice t’appelle…</div>'
      : copy.note != null ? `<div class="ex-done">Copie rendue ✓ <b class="ec-g ec-${gcls(copy.note)}">${gtxt(copy.note)}</b><small>${gtxt(copy.score)}/${copy.max} pts</small><small>${esc(gword(copy.note))}</small></div>`
      : '<div class="ex-done">Copie rendue ✓ Le professeur corrige…</div>')
    : `<div class="ex-foot">${missing ? `<small>${missing} question${missing > 1 ? 's' : ''} sans réponse</small>` : '<small>Tout est rempli.</small>'}<button class="primary" data-ex-send ${preview ? 'disabled' : ''}>${e.kind === 'repartition' ? '🎺 Le Cor peut écouter' : '✉️ Rendre ma copie'}</button></div>`;
  return `<div class="ex${e.kind === 'repartition' ? ' ex-rep' : ''}">${head}${qs}${foot}</div>`;
}
function readAnswer(el, draft) {
  const i = +el.dataset.ex; if (!(i >= 0)) return;
  const a = draft[i] = Array.isArray(draft[i]) ? draft[i] : [];
  if (el.tagName === 'SELECT') { a[+el.dataset.k] = el.value === '' ? null : +el.value; return; }
  const v = +el.value;
  if (el.type === 'radio') draft[i] = [v];
  else if (el.checked) { if (!a.includes(v)) a.push(v); } else draft[i] = a.filter(x => x !== v);
}

/* Éclat du Cor : la couleur de la maison jaillit sur la scène (MJ, écran partagé et téléphones). */
let hornTimer = null;
function horn(house, name) {
  const h = houseOf(house), stage = $('#stage'); if (!h || !stage) return;
  let el = $('#horn-flash');
  if (!el) { el = document.createElement('div'); el.id = 'horn-flash'; el.setAttribute('translate', 'no'); stage.appendChild(el); el.onclick = () => { el.hidden = true; }; }
  el.hidden = true; void el.offsetWidth;
  el.style.setProperty('--h', h.color); el.style.setProperty('--g', h.glow);
  el.innerHTML = `<div class="hf-rays"></div><div class="hf-burst"></div><div class="hf-txt"><b>${esc(h.id)}</b>${name ? `<small>${esc(String(name).slice(0, 40))}</small>` : ''}</div>`;
  el.hidden = false; clearTimeout(hornTimer); hornTimer = setTimeout(() => { el.hidden = true; }, 7000);
}

const common = { tocLines, manStrip, manCount, drawChapter, drawSec, SEC_TITLES, horn, houses: HOUSES };

/* ==================== Téléphone ==================== */
if (H.viewer) {
  const KEY = 'hsm-my-pj', DKEY = 'hsm-exam-draft';
  const btn = document.createElement('button');
  btn.id = 'my-exam-btn'; btn.hidden = true;
  const ov = document.createElement('div');
  ov.id = 'my-exam'; ov.hidden = true;
  document.body.append(btn, ov);
  let ex = null, sheets = [], pending = false, draft = {}, draftRun = null;
  const myPj = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  function loadDraft(run) {
    if (draftRun === run) return;
    draftRun = run; draft = {};
    try { const d = JSON.parse(localStorage.getItem(DKEY) || 'null'); if (d && d.run === run && d.a && typeof d.a === 'object') draft = d.a; } catch (e) {}
  }
  const keepDraft = () => { try { localStorage.setItem(DKEY, JSON.stringify({ run: draftRun, a: draft })); } catch (e) {} };
  function render() {
    const pj = myPj(), mine = pj && sheets.some(s => s.id === pj);
    btn.hidden = !(ex || (pending && !mine));
    btn.textContent = ex && ex.kind === 'repartition' ? '🎺 Le Cor' : '📝 Examen';
    btn.classList.toggle('new', !!(ex && !ex.copy) || (pending && !mine));
    if (!ex && !(pending && !mine)) ov.hidden = true;
    if (ov.hidden) return;
    let html;
    if (!mine) html = `<div class="ms-pick"><h2>Qui passe l’examen ?</h2>${sheets.map(s => `<button class="ms-choice ms-${['bleu', 'violet', 'vert', 'or', 'rouge'].includes(s.color) ? s.color : 'or'}" data-pick="${esc(s.id)}">${safeSrc(s.portrait) ? `<img src="${esc(s.portrait)}" alt="">` : ''}<span>${esc(s.name || 'Sans nom')}</span></button>`).join('')}</div>`;
    else if (!ex) html = '<div class="ck-wait">Ouverture de l’examen…</div>';
    else { loadDraft(ex.run); html = drawExam(ex, draft); }
    html += '<button class="ck-close" data-close>✕</button>';
    if (ov._html !== html) { const y = ov._run === (ex && ex.run) ? ov.scrollTop : 0; ov._run = ex && ex.run; ov.innerHTML = html; ov._html = html; ov.scrollTop = y; }
  }
  btn.onclick = e => { e.stopPropagation(); ov.hidden = false; render(); };
  ov.addEventListener('click', e => {
    e.stopPropagation();
    if (e.target.closest('[data-close]')) { ov.hidden = true; return; }
    const pick = e.target.closest('[data-pick]');
    if (pick) { try { localStorage.setItem(KEY, pick.dataset.pick); } catch (x) {} if (H.hello) H.hello(); render(); return; }
    if (e.target.closest('[data-ex-send]') && ex && !ex.copy) {
      const left = ov.querySelector('.ex-foot small'); const miss = left && /sans réponse/.test(left.textContent);
      if (miss && !confirm('Il reste des questions sans réponse. Rendre la copie quand même ?')) return;
      if (H.toGM && H.toGM({ type: 'ecole', op: 'submit', run: ex.run, answers: ex.qs.map((_, i) => draft[i] || []) })) {
        ex.copy = { pending: true }; ov._html = ''; render();
      } else alert('Hors connexion : la copie n’est pas partie. Réessaie dans un instant.');
    }
  });
  ov.addEventListener('change', e => {
    const el = e.target.closest('[data-ex]'); if (!el || !ex || ex.copy) return;
    readAnswer(el, draft); keepDraft(); render();
  });
  window.HSM_ecole = Object.assign({}, common, {
    update(data, list) {
      sheets = (list || []).filter(s => s && typeof s.id === 'string');
      pending = !!(data && data.pending);
      ex = data && data.exam && Array.isArray(data.exam.qs) ? data.exam : null;
      render();
    },
  });
  return;
}

/* ==================== Côté MJ ==================== */
function st() {
  const s = H.state;
  if (!s.ecole || typeof s.ecole !== 'object') s.ecole = {};
  const e = s.ecole;
  for (const k of ['man', 'tests']) { if (!e[k] || typeof e[k] !== 'object') e[k] = {}; for (const j of ['edits', 'removed']) if (!e[k][j] || typeof e[k][j] !== 'object') e[k][j] = {}; if (!Array.isArray(e[k].added)) e[k].added = []; }
  for (const k of ['shared', 'results', 'conduct', 'sorting']) if (!e[k] || typeof e[k] !== 'object') e[k] = {};
  return e;
}
const catalog = (base, c) => [...base.filter(x => !c.removed[x.id]).map(x => ({ ...x, ...(c.edits[x.id] || {}) })), ...c.added.filter(x => !c.removed[x.id])];
const chapters = () => catalog(MANUELS, st().man).sort((a, b) => (COURSES.findIndex(c => c.id === a.course) - COURSES.findIndex(c => c.id === b.course)) || (+a.no || 0) - (+b.no || 0));
const tests = () => catalog(TESTS, st().tests);
function editIn(c, base, id, patch) { const a = c.added.find(x => x.id === id); if (a) Object.assign(a, patch); else if (base.some(x => x.id === id)) c.edits[id] = { ...(c.edits[id] || {}), ...patch }; }
function pjs() { const n = H.state.notebook; return n && Array.isArray(n.sheets) ? n.sheets.filter(c => c && c.kind === 'PJ') : []; }
const sheetOf = pj => pjs().find(c => c.id === pj);
const nameOf = pj => { const s = sheetOf(pj); return s ? s.name || 'Sans nom' : '?'; };
const when = () => window.HSM_clock && window.HSM_clock.label ? window.HSM_clock.label() : '';
const results = pj => { const r = st().results; return Array.isArray(r[pj]) ? r[pj] : (r[pj] = []); };
const conduct = pj => { const r = st().conduct; return Array.isArray(r[pj]) ? r[pj] : (r[pj] = []); };
const total = pj => conduct(pj).reduce((s, e) => s + (+e.pts || 0), 0);
const houseTotal = house => { const h = houseOf(house); return h ? pjs().filter(c => houseOf(c.house) === h).reduce((s, c) => s + total(c.id), 0) : 0; };
const rerender = () => { if (window.HSM_cahier) window.HSM_cahier.render(); };
function changed() { H.save(); rerender(); }

/* Ce qui part dans le cahier d'un joueur (une fois le cahier donné). */
function forCahier(pj, srcOf) {
  const sh = st().shared, man = {};
  for (const c of chapters()) if (sh[c.id]) (man[c.course] = man[c.course] || []).push({ id: c.id, course: c.course, no: c.no, title: c.title, text: c.text, imgs: (c.imgs || []).map(r => srcOf(r) || '') });
  const s = sheetOf(pj);
  return { manuels: man, results: results(pj).map(r => ({ ...r })), conduct: { list: conduct(pj).map(e => ({ ...e })), total: total(pj), house: s ? s.house || '' : '', houseTotal: s ? houseTotal(s.house) : 0 } };
}
/* Ce qui part vers le téléphone de pj, hors cahier : l'examen en cours s'il le concerne. */
function pub(pj) {
  const run = st().run;
  if (!run || !run.open) return null;
  if (!pj) return { pending: true };
  if (!run.to.includes(pj)) return null;
  const t = tests().find(x => x.id === run.test); if (!t) return null;
  const c = run.copies[pj];
  return { exam: { run: run.id, kind: t.kind, title: t.title, course: t.course, intro: t.intro || '', qs: publicQs(t),
    copy: c ? (t.kind === 'repartition' ? { done: true } : run.showNote ? { score: c.score, max: c.max, note: c.note, marks: c.marks } : { done: true }) : null } };
}
/* Copie reçue d'un téléphone : corrigée ici, jamais sur le téléphone. */
function fromPlayer(pj, msg) {
  const e = st(), run = e.run;
  if (!msg || msg.op !== 'submit' || !run || !run.open || msg.run !== run.id || !run.to.includes(pj) || run.copies[pj] || !sheetOf(pj)) return;
  const t = tests().find(x => x.id === run.test); if (!t) return;
  const answers = (Array.isArray(msg.answers) ? msg.answers : []).slice(0, 60).map(a => Array.isArray(a) ? a.slice(0, 30).map(v => v == null ? null : Math.max(0, Math.min(99, Math.floor(+v) || 0))) : []);
  const r = correct(t, answers);
  run.copies[pj] = { at: Date.now(), answers, ...r };
  if (t.kind === 'repartition') e.sorting[pj] = { tally: r.tally, at: Date.now() };
  else results(pj).push({ id: uid(), test: t.id, title: t.title, course: t.course, score: r.score, max: r.max, note: r.note, when: when(), at: Date.now() });
  if (window.HSM_cahier && window.HSM_cahier.touch) window.HSM_cahier.touch(pj);
  changed();
}

/* ---------- Fenêtre 📓 Cahiers : onglets 📘 Manuels, 📝 Examens, 🎓 Bulletin ---------- */
const ui = { course: 'sortileges', chap: null, test: null, who: null, pts: 5, preview: false };

function drawManuels() {
  const all = chapters(), sh = st().shared, list = all.filter(c => c.course === ui.course), cur = all.find(c => c.id === ui.chap);
  const n = all.filter(c => sh[c.id]).length;
  return `<div class="ck-give${n ? ' on' : ''}"><span>${n ? `✅ ${n} chapitre${n > 1 ? 's' : ''} partagé${n > 1 ? 's' : ''} : ils sont dans la section du cours, dans le cahier de chaque joueur (une fois le cahier donné), en lecture seule.` : '📘 Aucun chapitre partagé : l’école prête ses manuels chapitre par chapitre, au fil des cours.'}</span></div>
  <div class="tb-gm ec-gm"><div class="tb">
    <div class="tb-filters">${COURSES.map(c => { const k = all.filter(x => x.course === c.id), s = k.filter(x => sh[x.id]).length; return `<button class="tb-f${ui.course === c.id ? ' on' : ''}" data-ec="course" data-v="${c.id}">${c.ic} ${esc(c.n)} <small>${s}/${k.length}</small></button>`; }).join('')}</div>
    <div class="ec-two">
      <div class="ec-list">
        ${list.map(c => `<div class="ec-row${c.id === ui.chap ? ' on' : ''}${sh[c.id] ? ' shared' : ''}">
          <button class="ec-row-main" data-ec="chap" data-id="${esc(c.id)}"><b>Ch. ${+c.no || '?'} · ${esc(c.title || 'Sans titre')}</b><small>${sh[c.id] ? '📗 partagé' : '🔒 pas encore partagé'}</small></button>
          <button data-ec="share" data-id="${esc(c.id)}" class="${sh[c.id] ? '' : 'primary'}">${sh[c.id] ? 'Reprendre' : 'Partager'}</button>
        </div>`).join('') || '<p class="tb-empty">Aucun chapitre pour ce cours.</p>'}
        <div class="tb-tools"><button data-ec="chap-add">+ Chapitre</button><button data-ec="share-course">Partager tout le cours</button></div>
      </div>
      <div class="ec-edit">${cur ? `<div class="tb-form ec-form">
          <div class="cx-row"><label class="ec-no">N° <input type="number" min="1" max="99" data-ee="no" value="${+cur.no || 1}"></label><label class="ec-grow">Titre du chapitre <input data-ee="title" maxlength="80" value="${esc(cur.title)}" data-keep="title"></label></div>
          <label>Texte (ligne vide = nouveau paragraphe, **gras**) <textarea data-ee="text" rows="9" maxlength="4000" data-keep="text">${esc(cur.text)}</textarea></label>
          <div class="ec-drop" data-ec-drop>${(cur.imgs || []).map((r, k) => `<figure><img src="${esc(H.imageSrc(r) || '')}" alt=""><button class="ck-img-del" data-ec="img-del" data-k="${k}">✕</button></figure>`).join('')}<span>Glisse ici une image de la bibliothèque ou de ton ordinateur (schéma, planche, illustration)</span></div>
          <div class="cx-row"><button data-ec="share" data-id="${esc(cur.id)}" class="${sh[cur.id] ? '' : 'primary'}">${sh[cur.id] ? 'Reprendre ce chapitre' : '📗 Partager avec les élèves'}</button><button class="danger" data-ec="chap-del">Supprimer</button></div>
          <p class="tb-hint">Aperçu de ce que lisent les joueurs :</p>
        </div>${drawChapter({ ...cur, imgs: (cur.imgs || []).map(r => H.imageSrc(r) || '') }, { gm: true })}` : '<p class="tb-empty">Choisis un chapitre à gauche pour le lire, le modifier ou le partager.</p>'}</div>
    </div>
  </div></div>`;
}

function runPanel(t) {
  const e = st(), run = e.run, list = pjs(), live = run && run.open && run.test === t.id;
  if (!live) {
    const prev = run && run.test === t.id ? run : null;
    return `<div class="ec-run">
      <div class="ec-run-h">Lancer ${t.kind === 'repartition' ? 'le QCM' : 'l’examen'} pour</div>
      <div class="ec-who">${list.map(c => `<label><input type="checkbox" data-ec-to value="${esc(c.id)}" ${!ui.to || ui.to.includes(c.id) ? 'checked' : ''}> ${esc(c.name || 'Sans nom')}</label>`).join('')}</div>
      ${t.kind === 'exam' ? `<label class="ec-chk"><input type="checkbox" data-ec="shownote" ${ui.hideNote ? '' : 'checked'}> Montrer la note et la correction dès que la copie est rendue</label>` : ''}
      <button class="primary" data-ec="launch" ${list.length ? '' : 'disabled'}>▶ ${t.kind === 'repartition' ? 'Envoyer le QCM aux téléphones' : 'Lancer l’examen'}</button>
      ${run && run.open && run.test !== t.id ? '<p class="tb-hint">Un autre examen est en cours : le lancer le ramasse.</p>' : ''}
      ${prev ? `<p class="tb-hint">Dernière passation : ${Object.keys(prev.copies).length} copie(s).</p>` : ''}
      ${t.kind === 'repartition' ? sortingPanel() : ''}
    </div>`;
  }
  return `<div class="ec-run on">
    <div class="ec-run-h">⏳ En cours sur les téléphones</div>
    <table class="ec-table">${run.to.map(pj => { const c = run.copies[pj]; return `<tr><td><b>${esc(nameOf(pj))}</b></td><td>${!c ? '<small>✍️ en train de répondre…</small>' : t.kind === 'repartition' ? '<small>✓ a répondu</small>' : `<b class="ec-g ec-${gcls(c.note)}">${gtxt(c.note)}</b> <small>${gtxt(c.score)}/${c.max} pts</small>`}</td></tr>`; }).join('')}</table>
    <button data-ec="stop">⏹ Ramasser les copies</button>
    ${t.kind === 'repartition' ? sortingPanel() : ''}
  </div>`;
}
function sortingPanel() {
  const e = st(), list = pjs();
  return `<div class="ec-sort"><div class="ec-run-h">🎺 Le Cor des Hörnli</div>
    <p class="tb-hint">Le QCM donne une tendance ; le Cor choisit aussi selon ce que le PJ a montré au Chapitre 1 (un PJ qui veut une maison peut le dire : VOL 13). « Souffler » montre l’éclat sur la scène et les téléphones et écrit la maison dans la fiche.</p>
    ${list.map(c => { const s = e.sorting[c.id], tally = s ? s.tally : {}, max = Math.max(1, ...HOUSES.map(h => tally[h.id] || 0)), best = s ? HOUSES.filter(h => (tally[h.id] || 0) === max && max > 0).map(h => h.id) : [];
      return `<div class="ec-sort-pj"><b>${esc(c.name || 'Sans nom')}</b>${c.house ? `<small>maison actuelle : ${esc(c.house)}</small>` : ''}
        <div class="ec-bars">${HOUSES.map(h => `<button class="ec-bar${best.includes(h.id) ? ' best' : ''}" style="--h:${h.color};--g:${h.glow}" data-ec="blow" data-who="${esc(c.id)}" data-h="${h.id}" title="Souffler : ${esc(h.id)} (${esc(h.echo)})"><i style="width:${s ? Math.round(100 * (tally[h.id] || 0) / max) : 0}%"></i><span>${esc(h.id)}</span><small>${s ? (tally[h.id] || 0) : '·'}</small></button>`).join('')}</div>
        ${s ? '' : '<small class="tb-hint">pas encore de réponses</small>'}</div>`; }).join('')}
  </div>`;
}
function drawExams() {
  const all = tests(), t = all.find(x => x.id === ui.test) || all[0], run = st().run;
  if (t) ui.test = t.id;
  const groups = [['Répartition', all.filter(x => x.kind === 'repartition')], ...COURSES.map(c => [c.ic + ' ' + c.n, all.filter(x => x.kind !== 'repartition' && x.course === c.id)]), ['Autres', all.filter(x => x.kind !== 'repartition' && !COURSES.some(c => c.id === x.course))]].filter(g => g[1].length);
  const qs = t ? parse(t.src, t.kind) : [];
  const pts = qs.filter(q => !q.bad).reduce((s, q) => s + points(q), 0);
  const running = run && run.open ? tests().find(x => x.id === run.test) : null;
  return `<div class="ck-give${running ? ' on' : ''}"><span>${running ? `⏳ En cours sur les téléphones : <b>${esc(running.title)}</b> (${Object.keys(run.copies).length}/${run.to.length} copies rendues).` : '📝 Aucun examen en cours. Choisis un examen, puis « Lancer » : chaque joueur le reçoit sur son téléphone et la note arrive toute seule dans le Bulletin.'}</span></div>
  <div class="tb-gm ec-gm"><div class="ec-two">
    <div class="ec-list">
      ${groups.map(([n, l]) => `<div class="tb-gh">${esc(n)}</div>${l.map(x => `<div class="ec-row${t && x.id === t.id ? ' on' : ''}${run && run.open && run.test === x.id ? ' shared' : ''}"><button class="ec-row-main" data-ec="test" data-id="${esc(x.id)}"><b>${x.kind === 'repartition' ? '🎺 ' : ''}${esc(x.title || 'Sans titre')}</b><small>${parse(x.src, x.kind).filter(q => !q.bad).length} questions${run && run.open && run.test === x.id ? ' · en cours' : ''}</small></button></div>`).join('')}`).join('')}
      <div class="tb-tools"><button data-ec="test-add">+ Examen</button><button data-ec="test-add-rep">+ QCM de répartition</button></div>
    </div>
    <div class="ec-edit">${t ? `
      ${run && run.open && run.test === t.id ? runPanel(t) : ''}
      <div class="tb-form ec-form">
        <div class="cx-row"><label class="ec-grow">Titre <input data-et="title" maxlength="80" value="${esc(t.title)}" data-keep="ttitle"></label>
          ${t.kind === 'repartition' ? '' : `<label>Cours <select data-et="course">${COURSES.map(c => `<option value="${c.id}"${c.id === t.course ? ' selected' : ''}>${c.ic} ${esc(c.n)}</option>`).join('')}</select></label>`}</div>
        <label>Consigne (vue par les joueurs) <input data-et="intro" maxlength="200" value="${esc(t.intro || '')}" data-keep="tintro"></label>
        <div class="cx-row ec-tabs2"><button class="${ui.preview ? '' : 'on'}" data-ec="pv" data-v="0">✎ Questions</button><button class="${ui.preview ? 'on' : ''}" data-ec="pv" data-v="1">👁 Aperçu téléphone</button><span class="tb-hint">${qs.filter(q => !q.bad).length} questions${t.kind === 'exam' ? ` · ${pts} pts` : ''}</span></div>
        ${ui.preview ? `<div class="ec-phone">${drawExam({ kind: t.kind, title: t.title, course: t.course, intro: t.intro, qs: publicQs(t), copy: null }, {}, { preview: true })}</div>` : `
        <textarea class="ec-src" data-et="src" rows="14" spellcheck="false" data-keep="tsrc">${esc(t.src)}</textarea>
        <p class="tb-hint ec-syntax">${esc(SYNTAX)}</p>
        <div class="ec-parse">${qs.map((q, i) => `<span class="${q.bad ? 'bad' : ''}" title="${esc(q.bad || '')}">${i + 1}. ${q.type === 'assoc' ? '🔗' : q.type === 'house' ? '🎺' : '☑️'} ${esc(q.q.slice(0, 40) || '(sans question)')}${q.bad ? ' ⚠ ' + esc(q.bad) : ''}</span>`).join('')}</div>`}
        <div class="cx-row"><button class="danger" data-ec="test-del">Supprimer cet examen</button></div>
      </div>
      ${run && run.open && run.test === t.id ? '' : runPanel(t)}` : '<p class="tb-empty">Aucun examen : ajoutes-en un.</p>'}</div>
  </div></div>`;
}

function drawBulletin() {
  const list = pjs();
  if (!list.some(c => c.id === ui.who)) ui.who = list.length ? list[0].id : null;
  if (!ui.who) return '<p class="ck-empty">Crée d’abord des fiches PJ dans le 📖 Carnet (onglet Fiches).</p>';
  const s = sheetOf(ui.who), m = forCahier(ui.who, H.imageSrc);
  const houses = HOUSES.map(h => ({ h, n: houseTotal(h.id), on: list.some(c => houseOf(c.house) === h) })).filter(x => x.on);
  return `<div class="ck-give on"><span>🎓 Résultats d’examens et ⭐ Comportement : chaque joueur voit les siens dans son cahier (section Scolarité). Les notes des examens lancés depuis 📝 Examens arrivent toutes seules.</span>
      ${houses.length ? `<span class="ec-hsum">${houses.map(x => `<b class="ec-house" style="--h:${x.h.color}">${esc(x.h.id)} ${signed(x.n)}</b>`).join('')}</span>` : ''}</div>
  <div class="tb-gm ec-gm"><div class="tb">
    <div class="tb-filters">${list.map(c => { const r = results(c.id), avg = r.length ? r.reduce((a, x) => a + x.note, 0) / r.length : null; return `<button class="tb-f${c.id === ui.who ? ' on' : ''}" data-ec="who" data-v="${esc(c.id)}">${esc(c.name || 'Sans nom')} <small>${avg != null ? '⌀ ' + gtxt(Math.round(avg * 10) / 10) + ' · ' : ''}${signed(total(c.id))} pts</small></button>`; }).join('')}</div>
    <div class="ec-two ec-bul">
      <div><h3 class="ec-h">⭐ Comportement · ${esc(s.name || '')}</h3>
        <div class="tb-form ec-form ec-add">
          <div class="cx-row ec-quick">${[-10, -5, -1, 1, 5, 10].map(v => `<button data-ec="pts" data-v="${v}" class="${ui.pts === v ? 'on' : ''}">${signed(v)}</button>`).join('')}<input type="number" data-eb="pts" value="${ui.pts}" min="-100" max="100" title="Points"></div>
          <label>Raison (vue par le joueur) <input data-eb="reason" maxlength="120" placeholder="Ex. : a aidé Noémie à retrouver son crapaud" data-keep="reason"></label>
          <div class="cx-row"><button class="primary" data-ec="cd-add">Ajouter à ${esc(s.name || 'ce joueur')}</button>${list.length > 1 ? '<button data-ec="cd-add-all">À tout le groupe</button>' : ''}</div>
        </div>
        ${drawConduct(m.conduct, { gm: true })}</div>
      <div><h3 class="ec-h">🎓 Résultats d’examens · ${esc(s.name || '')}</h3>
        <div class="tb-form ec-form ec-add">
          <div class="cx-row"><label class="ec-grow">Épreuve <input data-eb="title" maxlength="80" placeholder="Ex. : oral de botanique" data-keep="rtitle"></label>
            <label>Note <select data-eb="note">${[6, 5.5, 5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1].map(v => `<option value="${v}"${v === 4.5 ? ' selected' : ''}>${gtxt(v)}</option>`).join('')}</select></label></div>
          <div class="cx-row"><label class="ec-grow">Cours <select data-eb="course">${COURSES.map(c => `<option value="${c.id}">${c.ic} ${esc(c.n)}</option>`).join('')}</select></label><button class="primary" data-ec="res-add">Ajouter la note</button></div>
        </div>
        ${drawResults(m.results, { gm: true })}</div>
    </div>
  </div></div>`;
}

/* ---------- Actions du MJ ---------- */
function click(e, redraw) {
  const b = e.target.closest('[data-ec]'); if (!b || b.matches('[data-eb], [data-ec-to]')) return;
  const a = b.dataset.ec, E = st();
  switch (a) {
    // Manuels
    case 'course': ui.course = b.dataset.v; ui.chap = null; break;
    case 'chap': ui.chap = b.dataset.id; break;
    case 'share': { const id = b.dataset.id; if (E.shared[id]) delete E.shared[id]; else { E.shared[id] = Date.now(); touchAll(); } H.save(); break; }
    case 'share-course': { let n = 0; for (const c of chapters()) if (c.course === ui.course && !E.shared[c.id]) { E.shared[c.id] = Date.now(); n++; } if (n) touchAll(); H.save(); break; }
    case 'chap-add': { const no = Math.max(0, ...chapters().filter(c => c.course === ui.course).map(c => +c.no || 0)) + 1; const c = { id: 'm-' + uid(), course: ui.course, no, title: 'Nouveau chapitre', text: '', imgs: [] }; E.man.added.push(c); ui.chap = c.id; H.save(); break; }
    case 'chap-del': if (!ui.chap || !confirm('Supprimer ce chapitre ? Il disparaît aussi des cahiers.')) return; E.man.removed[ui.chap] = true; E.man.added = E.man.added.filter(c => c.id !== ui.chap); delete E.shared[ui.chap]; ui.chap = null; H.save(); break;
    case 'img-del': { const c = chapters().find(x => x.id === ui.chap); if (!c) return; const imgs = (c.imgs || []).slice(); imgs.splice(+b.dataset.k, 1); editIn(E.man, MANUELS, c.id, { imgs }); H.save(); break; }
    // Examens
    case 'test': ui.test = b.dataset.id; ui.preview = false; break;
    case 'pv': ui.preview = b.dataset.v === '1'; break;
    case 'test-add': case 'test-add-rep': {
      const rep = a === 'test-add-rep';
      const t = rep ? { id: 't-' + uid(), kind: 'repartition', course: '', title: 'Nouveau QCM de répartition', intro: '', src: '? Question\n- [Barryland] réponse\n- [Schmitelingrrr] réponse\n- [Pescolupi] réponse\n- [Zurichatt] réponse' }
        : { id: 't-' + uid(), kind: 'exam', course: (tests().find(x => x.id === ui.test) || {}).course || 'sortileges', title: 'Nouvel examen', intro: '', src: '? Question\n+ bonne réponse\n- mauvaise réponse\n\n& Associe\ngauche = droite\ngauche 2 = droite 2' };
      E.tests.added.push(t); ui.test = t.id; ui.preview = false; H.save(); break;
    }
    case 'test-del': if (!ui.test || !confirm('Supprimer cet examen ? Les notes déjà données restent dans le Bulletin.')) return;
      if (E.run && E.run.test === ui.test) E.run = null;
      E.tests.removed[ui.test] = true; E.tests.added = E.tests.added.filter(t => t.id !== ui.test); ui.test = null; H.save(); break;
    case 'shownote': ui.hideNote = !b.checked; return;
    case 'launch': {
      const to = [...document.querySelectorAll('#cahier-dialog [data-ec-to]')].filter(x => x.checked).map(x => x.value);
      if (!to.length) { alert('Coche au moins un joueur.'); return; }
      ui.to = to;
      E.run = { id: uid(), test: ui.test, to, open: true, at: Date.now(), showNote: !ui.hideNote, copies: {} };
      H.save(); break;
    }
    case 'stop': if (E.run) E.run.open = false; H.save(); break;
    case 'blow': {
      const c = sheetOf(b.dataset.who), h = houseOf(b.dataset.h); if (!c || !h) return;
      c.house = h.id; blow(h.id, c.name || ''); if (window.HSM_nb && window.HSM_nb.render) window.HSM_nb.render(); H.save(); break;
    }
    // Bulletin
    case 'who': ui.who = b.dataset.v; break;
    case 'pts': ui.pts = +b.dataset.v; break;
    case 'cd-add': case 'cd-add-all': {
      const box = b.closest('.ec-add'), pts = Math.round(+$('[data-eb="pts"]', box).value || 0), reason = $('[data-eb="reason"]', box).value.trim().slice(0, 120);
      if (!pts) { alert('Indique un nombre de points (positif ou négatif).'); return; }
      if (!reason && !confirm('Pas de raison : ajouter quand même ?')) return;
      for (const pj of a === 'cd-add-all' ? pjs().map(c => c.id) : [ui.who]) { conduct(pj).push({ id: uid(), pts, reason, when: when(), at: Date.now() }); touch(pj); }
      H.save(); break;
    }
    case 'cd-del': { const l = conduct(ui.who), i = l.findIndex(x => x.id === b.dataset.id); if (i >= 0) l.splice(i, 1); H.save(); break; }
    case 'res-add': {
      const box = b.closest('.ec-add'), title = $('[data-eb="title"]', box).value.trim().slice(0, 80);
      if (!title) { alert('Donne un nom à l’épreuve.'); return; }
      results(ui.who).push({ id: uid(), test: '', title, course: $('[data-eb="course"]', box).value, score: 0, max: 0, note: +$('[data-eb="note"]', box).value || 4, when: when(), at: Date.now() });
      touch(ui.who); H.save(); break;
    }
    case 'res-del': { const l = results(ui.who), i = l.findIndex(x => x.id === b.dataset.id); if (i >= 0 && confirm('Retirer cette note ?')) l.splice(i, 1); H.save(); break; }
    default: return;
  }
  redraw();
}
function input(e) {
  const el = e.target; const E = st();
  if (el.dataset.ee && ui.chap) {
    const v = el.dataset.ee === 'no' ? Math.max(1, Math.min(99, Math.round(+el.value || 1))) : el.value;
    editIn(E.man, MANUELS, ui.chap, { [el.dataset.ee]: v }); H.save();
    return e.type === 'change' ? 'redraw' : true;
  }
  if (el.dataset.et && ui.test) {
    editIn(E.tests, TESTS, ui.test, { [el.dataset.et]: el.value }); H.save();
    if (el.dataset.et === 'src') { // contrôle des questions en direct, sans redessiner la zone de saisie
      const t = tests().find(x => x.id === ui.test), box = $('#cahier-dialog .ec-parse');
      if (t && box) box.innerHTML = parse(t.src, t.kind).map((q, i) => `<span class="${q.bad ? 'bad' : ''}">${i + 1}. ${q.type === 'assoc' ? '🔗' : q.type === 'house' ? '🎺' : '☑️'} ${esc(q.q.slice(0, 40) || '(sans question)')}${q.bad ? ' ⚠ ' + esc(q.bad) : ''}</span>`).join('');
      return true;
    }
    return e.type === 'change' ? 'redraw' : true;
  }
  if (el.dataset.eb === 'pts' && e.type === 'change') { ui.pts = Math.round(+el.value || 0); return 'redraw'; }
  return false;
}
function canDrop(e) { return !!e.target.closest('[data-ec-drop]'); }
async function drop(e, redraw) {
  const z = e.target.closest('[data-ec-drop]'); if (!z || !ui.chap) return false;
  e.preventDefault(); e.stopPropagation();
  const c = chapters().find(x => x.id === ui.chap); if (!c) return true;
  let refs = [];
  const ref = e.dataTransfer.getData('text/hsm-sprite') || e.dataTransfer.getData('text/hsm-image');
  if (ref) refs = [ref];
  else { const files = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')); if (files.length) refs = (await H.addImages(files.slice(0, 4))).map(x => x.id); }
  if (refs.length) { editIn(st().man, MANUELS, c.id, { imgs: [...(c.imgs || []), ...refs].slice(0, 6) }); H.save(); redraw(); }
  return true;
}
function touch(pj) { if (window.HSM_cahier && window.HSM_cahier.touch) window.HSM_cahier.touch(pj); }
function touchAll() { for (const c of pjs()) touch(c.id); }
function blow(house, name) { horn(house, name); if (window.HSM_live && window.HSM_live.horn) window.HSM_live.horn(house, name); }

const tab = (id, label, draw) => ({ id, label, draw, click, input, canDrop, drop });
window.HSM_ecole = Object.assign({}, common, {
  tabs: [tab('__manuels', '📘 Manuels', drawManuels), tab('__examens', '📝 Examens', drawExams), tab('__bulletin', '🎓 Bulletin', drawBulletin)],
  forCahier, public: pub, fromPlayer, blow,
  // Pour la Séance ou un événement : points de comportement depuis le code.
  addPoints(pj, pts, reason) { if (!sheetOf(pj)) return; conduct(pj).push({ id: uid(), pts: Math.round(+pts || 0), reason: String(reason || '').slice(0, 120), when: when(), at: Date.now() }); touch(pj); changed(); },
});
})();
