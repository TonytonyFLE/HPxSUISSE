/* Langues de la table : français (texte d'origine), anglais, allemand.

   Le code et le HTML restent écrits en français. Ce fichier traduit à l'affichage :
   chaque texte visible (et les title, placeholder, alt, aria-label) est cherché dans
   les dictionaires app/i18n/<langue>*.js, dont les clés sont le texte français exact.

   - Une clé peut contenir {0}, {1}… pour les parties qui changent :
       "{0} téléphones connectés." → "{0} phones connected."
   - Les textes tapés par le MJ ou les joueurs (champs, zones de texte, contenteditable)
     ne sont jamais traduits, ni ce qui est dans un élément translate="no".
   - Un texte sans traduction reste en français : rien ne casse s'il en manque.
   - Chaque appareil garde sa langue (localStorage « hsm-lang ») : le MJ et chaque
     téléphone choisissent la leur, pour une table où on ne parle pas tous la même langue.
   - Dans le code : HSM_i18n.t('Texte français', a, b) pour un texte qui ne passe pas par
     le DOM (canvas, téléchargements…). alert / confirm / prompt sont traduits tout seuls.
   - tools/i18n_check.py liste les textes qui n'ont pas encore de traduction. */
(() => {
'use strict';
const KEY = 'hsm-lang';
const LANGS = [
  { id: 'fr', label: 'Français', short: 'FR', html: 'fr' },
  { id: 'en', label: 'English', short: 'EN', html: 'en' },
  { id: 'de', label: 'Deutsch', short: 'DE', html: 'de' },
];
const dicts = {};     // langue -> Map(texte français -> traduction)
const patterns = {};  // langue -> [{ re, to }] pour les clés à trous {0}
const rev = {};       // langue -> Map(traduction -> texte français), pour revenir en arrière

function pick() {
  let l = null;
  try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem(KEY); } catch (e) {}
  if (!l) l = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  return LANGS.some(x => x.id === l) ? l : 'fr';
}
let lang = pick();

const norm = s => s.replace(/\s+/g, ' ').trim();
const escRe = s => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&');

function add(l, table) {
  if (!table || typeof table !== 'object') return;
  const d = dicts[l] || (dicts[l] = new Map());
  const p = patterns[l] || (patterns[l] = []);
  const r = rev[l] || (rev[l] = new Map());
  for (const [fr, to] of Object.entries(table)) {
    if (typeof to !== 'string' || !to) continue;
    const k = norm(fr);
    if (/\{\d+\}/.test(k)) {
      const re = new RegExp('^' + k.split(/(\{\d+\})/).map(x => /^\{\d+\}$/.test(x) ? '([\\s\\S]*?)' : escRe(x)).join('') + '$');
      const order = (k.match(/\{\d+\}/g) || []).map(x => +x.slice(1, -1));
      p.push({ re, order, to, lit: k.replace(/\{\d+\}/g, '').length });
      p.sort((a, b) => b.lit - a.lit); // la clé la plus précise d'abord
    } else { d.set(k, to); r.set(norm(to), k); }
  }
  cache.clear();
  if (started) refresh();
}
const cache = new Map(); // langue + texte -> résultat (les clés à trous coûtent un peu)

function fill(to, order, groups) {
  const vals = [];
  order.forEach((n, i) => { vals[n] = groups[i]; });
  return to.replace(/\{(\d+)\}/g, (m, n) => vals[+n] != null ? keepSpaces(vals[+n], translate(vals[+n]).trim()) : m);
}
/* Texte français -> texte dans la langue choisie (ou null s'il n'y a rien). */
function lookup(fr, l = lang) {
  if (l === 'fr' || !fr) return null;
  const d = dicts[l]; if (!d) return null;
  const k = norm(fr);
  if (!k) return null;
  const hit = d.get(k);
  if (hit != null) return hit;
  const ck = l + '\u0001' + k;
  if (cache.has(ck)) return cache.get(ck);
  let res = null;
  if (!rev[l] || !rev[l].has(k)) { // déjà traduit : on n'y touche pas
    for (const p of patterns[l] || []) {
      const m = p.re.exec(k);
      if (m) { res = fill(p.to, p.order, m.slice(1)); break; }
    }
    if (res == null) res = composite(k, l);
  }
  if (cache.size > 5000) cache.clear();
  cache.set(ck, res);
  return res;
}
/* Noms de la bibliothèque : « Centaure 2 », « Ent corrompu (de dos) », « Gloria (calme) 3 ».
   Le nom de base et la précision entre parenthèses se traduisent chacun de leur côté ;
   un numéro final reste tel quel. Il suffit donc de traduire « Centaure » et « de dos ». */
function composite(k, l) {
  let m = /^((?:\p{Extended_Pictographic}|[\u2190-\u2BFF])[\uFE0F\u200D\p{Extended_Pictographic}]*\s+)(.+)$/u.exec(k); // « 🧀 Fromage d'alpage »
  if (m) { const b = lookup(m[2], l); return b == null ? null : m[1] + b; }
  m = /^(.+?) ×(\d+)$/.exec(k); // « Fromage d'alpage ×2 »
  if (m) { const b = lookup(m[1], l); return b == null ? null : b + ' ×' + m[2]; }
  m = /^(.+?)(\s*\(?\d+\)?)$/.exec(k);
  if (m) { const b = lookup(m[1], l); return b == null ? null : b + m[2]; }
  m = /^(.+?) \(([^()]+)\)$/.exec(k);
  if (m) {
    const b = lookup(m[1], l), q = lookup(m[2], l);
    if (b == null && q == null) return null;
    return (b == null ? m[1] : b) + ' (' + (q == null ? m[2] : q) + ')';
  }
  return null;
}
function translate(fr) { const t = lookup(fr); return t == null ? fr : t; }
/* t('Texte {0}', x) : traduit puis remplit les trous. */
function t(fr, ...args) {
  const s = translate(fr);
  return args.length ? s.replace(/\{(\d+)\}/g, (m, n) => args[+n] != null ? args[+n] : m) : s;
}

/* ---------- Traduction du DOM ---------- */
const ATTRS = ['title', 'placeholder', 'alt', 'aria-label'];
const textOrig = new WeakMap();   // nœud texte -> { fr, shown }
const attrOrig = new WeakMap();   // élément -> { attr: { fr, shown } }
let started = false, busy = false;

/* Texte à laisser tel quel : saisie de l'utilisateur, code, translate="no".
   Pour un champ (textarea), son contenu est intouchable mais son placeholder se traduit : text = true. */
function skipped(el, text) {
  for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
    const tag = e.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE') return true;
    if (tag === 'TEXTAREA' && (text || e !== el)) return true;
    if (e.isContentEditable) return true;
    if (e.getAttribute('translate') === 'no') return true;
  }
  return false;
}
function keepSpaces(orig, to) {
  const a = orig.match(/^\s*/)[0], b = orig.match(/\s*$/)[0];
  return a + to + b;
}
function doText(node) {
  const v = node.nodeValue;
  if (!v || !/[^\s\d\W]/.test(v)) return;
  let rec = textOrig.get(node);
  if (!rec || v !== rec.shown) { rec = { fr: v, shown: v }; textOrig.set(node, rec); } // nouveau texte écrit par l'appli
  const to = lookup(rec.fr);
  const want = to == null ? rec.fr : keepSpaces(rec.fr, to);
  if (want !== v) { rec.shown = want; node.nodeValue = want; }
}
function doAttrs(el) {
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue;
    const v = el.getAttribute(a);
    let all = attrOrig.get(el); if (!all) { all = {}; attrOrig.set(el, all); }
    let rec = all[a];
    if (!rec || v !== rec.shown) rec = all[a] = { fr: v, shown: v };
    const to = lookup(rec.fr);
    const want = to == null ? rec.fr : to;
    if (want !== v) { rec.shown = want; el.setAttribute(a, want); }
  }
}
function walk(root) {
  if (!root) return;
  if (root.nodeType === 3) { if (!skipped(root.parentElement, true)) doText(root); return; }
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1 && skipped(root)) return;
  if (root.nodeType === 1) doAttrs(root);
  const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (n.nodeType === 1) {
        const tag = n.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || n.getAttribute('translate') === 'no' || n.isContentEditable) return NodeFilter.FILTER_REJECT;
      } else if (n.parentElement && n.parentElement.tagName === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = it.nextNode(); n; n = it.nextNode()) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
}
function refresh() {
  if (!document.body) return;
  busy = true;
  try {
    walk(document.body);
    document.documentElement.lang = (LANGS.find(x => x.id === lang) || LANGS[0]).html;
    if (!doc.title) doc.title = document.title;
    document.title = translate(doc.title);
    document.querySelectorAll('.hsm-lang-pick').forEach(s => { if (s.value !== lang) s.value = lang; });
  } finally { busy = false; }
}
const doc = { title: '' };
const obs = new MutationObserver(list => {
  if (busy) return;
  busy = true;
  try {
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') { if (!skipped(m.target.parentElement, true)) doText(m.target); }
      else if (m.type === 'attributes' && !skipped(m.target)) doAttrs(m.target);
    }
  } finally { busy = false; }
});
function start() {
  if (started) return;
  started = true;
  refresh();
  obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}

/* Boîtes du navigateur : le texte part en français, on le traduit au passage. */
for (const fn of ['alert', 'confirm', 'prompt']) {
  const orig = window[fn];
  if (typeof orig !== 'function') continue;
  window[fn] = function (msg, ...rest) { return orig.call(window, msg == null ? msg : translate(String(msg)), ...rest); };
}

/* ---------- Choix de la langue ---------- */
function setLang(l) {
  if (!LANGS.some(x => x.id === l) || l === lang) return;
  lang = l;
  try { localStorage.setItem(KEY, l); } catch (e) {}
  refresh();
  document.dispatchEvent(new CustomEvent('hsm-lang', { detail: { lang } }));
}
/* Un menu déroulant prêt à poser (MJ : barre latérale ; téléphone : coin de l'écran). */
function picker(cls = '') {
  const s = document.createElement('select');
  s.className = 'hsm-lang-pick ' + cls;
  s.setAttribute('translate', 'no');
  s.title = 'Langue · Language · Sprache';
  s.setAttribute('aria-label', s.title);
  for (const x of LANGS) { const o = document.createElement('option'); o.value = x.id; o.textContent = '🌐 ' + x.short; o.title = x.label; s.appendChild(o); }
  s.value = lang;
  s.addEventListener('change', () => setLang(s.value));
  s.addEventListener('click', e => e.stopPropagation());
  return s;
}
function mountPickers() {
  const foot = document.querySelector('#sidebar .brand');
  if (foot && !foot.querySelector('.hsm-lang-pick')) foot.appendChild(picker('lp-gm'));
  // Téléphone (et mode joueurs) : petit sélecteur dans un coin, indépendant du MJ.
  if (new URLSearchParams(location.search).get('table') && !document.querySelector('.lp-phone')) document.body.appendChild(picker('lp-phone'));
}

window.HSM_i18n = {
  LANGS, add, t, tr: translate, lookup,
  get lang() { return lang; },
  set: setLang, picker, refresh,
};

// Chargé en bas de <body>, avant app.js : on observe dès maintenant, l'interface naît déjà traduite.
const go = () => { mountPickers(); start(); };
if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
