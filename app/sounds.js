/* Table des sons (soundboard) du MJ.
   - Bouton 🔊 Sons dans la barre (ou touche B) : un panneau flottant, rangé par catégories
     (cor et répartition, portes, sorts, école, potions, créatures, tension, ambiances, mes sons).
     ▶ joue un son, un 2e clic l'arrête. ★ le met dans les favoris, en haut du panneau.
   - Les fichiers audio restent sur les sites qui les hébergent (liens directs) : rien n'alourdit
     le dépôt. Chaque son garde sa source, son auteur et sa licence (ⓘ, et « Sources et licences »).
     Uniquement des sons libres : CC0, domaine public, CC BY / CC BY-SA (crédits dans le panneau).
   - « ✚ Ajouter un son » : un lien vers un fichier .mp3 / .ogg / .wav d'un autre site.
   - Déclencheurs sur la scène : glisse un son du panneau sur la scène (ou 📍). Une pastille 🔊
     apparaît, visible par le MJ seul : jamais en mode joueurs, jamais sur les téléphones.
     Clic : jouer / arrêter. Glisser : déplacer. Clic droit : nom, boucle, volume, retirer.
     Les pastilles appartiennent à la scène (comme les personnages) : enregistrées, annulables (⌘Z),
     gardées dans les scènes prêtes (🎬).
   - Le son sort de l'ordinateur du MJ (qui le partage avec l'écran, en visio). Option
     « 📱 Aussi sur les téléphones » : les téléphones connectés jouent le même son.
   - Balise de la Séance : [[son:texte|nom du son]] joue le son d'un clic.
   Rangement : state.sounds = { custom: [...], fav: [...] } (sauvegardé, annulable) ;
   volume général, option téléphones et catégories ouvertes : propres à l'appareil (localStorage). */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const tr = (s, ...a) => (window.HSM_i18n && window.HSM_i18n.t ? window.HSM_i18n.t(s, ...a) : s.replace(/\{(\d)\}/g, (_, i) => a[i]));
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/* ---------- Côté téléphone : jouer ce que le MJ envoie ---------- */
if (H.viewer) {
  const pool = new Map(); // clé → <audio>
  let unlocked = false, waiting = [];
  const btn = document.createElement('button');
  btn.id = 'snd-unlock'; btn.hidden = true; btn.textContent = '🔊 Activer le son';
  document.body.appendChild(btn);
  // Les navigateurs des téléphones n'acceptent le son qu'après un toucher : on « réveille » l'audio au premier.
  const unlock = () => {
    if (unlocked) return; unlocked = true; btn.hidden = true;
    const a = new Audio(SILENT); a.play().catch(() => {});
    const w = waiting; waiting = []; w.forEach(play);
  };
  document.addEventListener('pointerdown', unlock, { once: true, capture: true });
  btn.addEventListener('click', unlock);
  function play(m) {
    stop(m.key);
    const a = new Audio(); a.src = m.url; a.loop = !!m.loop; a.volume = Math.max(0, Math.min(1, +m.vol || 0));
    pool.set(m.key, a);
    a.onended = () => { if (pool.get(m.key) === a) pool.delete(m.key); };
    a.play().catch(e => { if (e && e.name === 'NotAllowedError') { unlocked = false; waiting.push(m); btn.hidden = false; } });
  }
  function stop(key) { const a = pool.get(key); if (a) { a.pause(); a.removeAttribute('src'); pool.delete(key); } waiting = waiting.filter(m => m.key !== key); }
  window.HSM_sounds = {
    fromGM(m) {
      if (!m || typeof m !== 'object') return;
      if (m.act === 'play' && typeof m.url === 'string' && /^https:\/\//.test(m.url) && typeof m.key === 'string') play(m);
      else if (m.act === 'stop' && typeof m.key === 'string') stop(m.key);
      else if (m.act === 'stopall') { [...pool.keys()].forEach(stop); waiting = []; }
      else if (m.act === 'vol' && typeof m.key === 'string') { const a = pool.get(m.key); if (a) a.volume = Math.max(0, Math.min(1, +m.vol || 0)); }
    },
  };
  return;
}

/* ---------- Catalogue ---------- */
const CATS = [
  { id: 'cor', n: 'Cor & répartition', ic: '🎺' },
  { id: 'portes', n: 'Portes & serrures', ic: '🚪' },
  { id: 'sorts', n: 'Sorts', ic: '✨' },
  { id: 'ecole', n: 'École & vie quotidienne', ic: '🏰' },
  { id: 'potions', n: 'Potions & cuisine', ic: '🧪' },
  { id: 'creatures', n: 'Créatures', ic: '🐾' },
  { id: 'tension', n: 'Tension & fracas', ic: '⚡' },
  { id: 'ambiances', n: 'Ambiances (en boucle)', ic: '🌲' },
  { id: 'perso', n: 'Mes sons', ic: '📎' },
];
const CAT = new Map(CATS.map(c => [c.id, c]));
// Google : bibliothèque de sons d'Actions on Google, CC BY 4.0, fichiers .ogg servis par Google.
const GOOGLE_PAGE = { doors: 'doors', science_fiction: 'science-fiction', cartoon: 'cartoon', horror: 'horror', ambiences: 'ambiences', animals: 'animals',
  crowds: 'crowds', weather: 'weather', water: 'water', alarms: 'alarms', impacts: 'impacts', foley: 'foley', household: 'household' };
const G = path => ({ u: `https://actions.google.com/sounds/v1/${path}.ogg`, page: `https://developers.google.com/assistant/tools/sound-library/${GOOGLE_PAGE[path.split('/')[0]]}`,
  by: 'Google (Actions on Google Sound Library)', lic: 'CC BY 4.0', src: 'google' });
// Wikimedia Commons : on lit la version MP3 que Commons fabrique (lue par tous les navigateurs, Safari compris).
const C = (path, lic, by) => {
  const file = path.split('/').pop();
  const u = /\.mp3$/i.test(file) ? `https://upload.wikimedia.org/wikipedia/commons/${path}` : `https://upload.wikimedia.org/wikipedia/commons/transcoded/${path}/${file}.mp3`;
  return { u, page: `https://commons.wikimedia.org/wiki/File:${file}`, by, lic, src: 'commons' };
};
// OpenGameArt : sons de jeu, tous en CC0 ici.
const O = (file, page, by) => ({ u: `https://opengameart.org/sites/default/files/${file}`, page: `https://opengameart.org/content/${page}`, by, lic: 'CC0', src: 'oga' });
const S = (id, c, n, from, extra) => ({ id, c, n, ...from, ...(extra || {}) });
const LOOP = { loop: true };
const SOUNDS = [
  // Cor & répartition
  S('cor-hornli', 'cor', 'Cor des Hörnli (cor des Alpes)', C('2/2a/Alphorn-Fa.ogg', 'Libre de droits (Copyrighted free use)', 'Uncopy')),
  S('cor-appel', 'cor', 'Appel du cor, solennel', C("c/cd/Siegfried%27s_Horn_Call.wav", 'Domaine public', 'Wagner, enregistrement libre')),
  S('cor-chasse', 'cor', 'Cor de chasse', C('d/df/Hunting_horn_tone.ogg', 'CC0', 'Alon-De-Lon')),
  S('eclat-maison', 'cor', 'Éclat de maison (harpe)', C('1/1e/AsGliss.ogg', 'Domaine public', 'Daniel Musiklexikon')),
  S('eclat-maison-2', 'cor', 'Éclat de maison, variante', C('7/7f/Gliss.ogg', 'Domaine public', 'Daniel Musiklexikon')),
  S('gong', 'cor', 'Gong de la révélation', C('4/42/Gong_or_bell_vibrant_%28short%29.ogg', 'CC0', 'PDSounds')),
  S('echo-barryland', 'cor', 'Écho Barryland : aboiement', C('a/a2/Barking_of_a_dog.ogg', 'CC BY-SA 3.0', 'Amada44')),
  S('echo-schmitelingrrr', 'cor', 'Écho Schmitelingrrr : battement d’ailes', O('dragonflap.mp3', 'dragon-flap-0', 'VishwaJai')),
  S('echo-pescolupi', 'cor', 'Écho Pescolupi : hurlement lointain', C('8/87/Wolf_howls.ogg', 'Domaine public', 'Wikimedia Commons')),
  S('echo-zurichatt', 'cor', 'Écho Zurichatt : sifflement de marmotte', C('e/e4/Alpine_marmot_call.wav', 'CC BY-SA 4.0', 'TanguyLoïs')),
  S('roulement', 'cor', 'Roulement de tambour', G('cartoon/drum_roll')),
  S('applaudissements', 'cor', 'Applaudissements', C('5/5b/Applause_i.ogg', 'Domaine public', 'thore')),
  S('bravos', 'cor', 'Bravos et applaudissements', C('1/1b/Clapping_hurray_%28cropped%29.oga', 'Domaine public', 'Starlite')),
  S('acclamations', 'cor', 'La salle acclame', G('crowds/battle_crowd_celebration')),
  // Portes & serrures
  S('porte-grince', 'portes', 'Porte qui grince (longue)', G('doors/creaking_wooden_door')),
  S('porte-ouvre', 'portes', 'Porte en bois qui s’ouvre', G('doors/wood_door_open')),
  S('porte-lourde', 'portes', 'Lourde porte qui se ferme', G('doors/heavy_door_close')),
  S('poignee', 'portes', 'Poignée qui grince', C('7/74/Door_handle_creaking.ogg', 'Domaine public', 'stephan')),
  S('frapper', 'portes', 'On frappe à la porte', G('doors/knock_on_wooden_door')),
  S('cle', 'portes', 'Ouvrir avec une clé', G('doors/opening_door_with_key')),
  S('verrou', 'portes', 'Verrou', G('doors/deadbolt_lock')),
  S('porte-fermee', 'portes', 'Porte fermée à clé (poignée secouée)', G('doors/locked_doorknob_jiggle')),
  S('trappe', 'portes', 'Trappe du grenier', G('doors/spring_attic_door')),
  // Sorts
  ...[['magical_1_0.ogg', 1], ['magical_2.ogg', 2], ['magical_3.ogg', 3], ['magical_4.ogg', 4], ['magical_5.ogg', 5], ['magical_6_0.ogg', 6], ['magical_7_0.ogg', 7]]
    .map(([f, i]) => S('sort-' + i, 'sorts', 'Sortilège court n° ' + i, O(f, 'magic-spell-sfx', 'JaggedStone'))),
  S('paillettes', 'sorts', 'Paillettes magiques', C('3/3c/Easy_sparkle_%28Gravity_Sound%29.wav', 'CC BY 4.0', 'Gravity Sound')),
  S('sort-scintillant', 'sorts', 'Sort scintillant', O('fantasy_magic_button_1.mp3', 'fantasy-magic-spell', 'Almitory')),
  S('sort-glace', 'sorts', 'Sort de glace', O('freeze.wav', 'freeze-spell-0', 'artisticdude')),
  S('teleportation', 'sorts', 'Téléportation', O('teleport.wav', 'teleport-spell', 'Ogrebane')),
  S('sort-terre', 'sorts', 'Sort de terre', O('Earth%20Element%20Magic%20Spell_3.ogg', 'earth-element-magic-spell', 'qubodup')),
  S('souffle-fantome', 'sorts', 'Souffle de fantôme', O('ghostbreath.flac', 'ghost-breath', 'qubodup')),
  S('flammes', 'sorts', 'Flammes', O('fire_sound_effect_0.mp3', 'synthesized-fire-sound-effect', 'Spring Spring')),
  S('rayon', 'sorts', 'Rayon (long)', G('science_fiction/alien_beam')),
  S('tourbillon', 'sorts', 'Tourbillon', G('science_fiction/sci_fi_vortex')),
  S('carillon', 'sorts', 'Carillon', G('cartoon/wind_chimes')),
  S('pop', 'sorts', 'Pop (apparition)', G('cartoon/pop')),
  S('ding', 'sorts', 'Ding', G('cartoon/tympani_bing')),
  S('swoosh', 'sorts', 'Swoosh', G('horror/swoosh')),
  S('rate-boing', 'sorts', 'Sort raté (boing)', G('cartoon/cartoon_boing')),
  S('rate-pschitt', 'sorts', 'Sort raté (pschitt)', G('cartoon/deflate')),
  // École & vie quotidienne
  S('cloche-ecole', 'ecole', 'Cloche de l’école', C('1/13/Old_school_bell_4.ogg', 'Domaine public', 'ezwa')),
  S('cloche-repas', 'ecole', 'Cloche du repas', G('alarms/dinner_bell_triangle')),
  S('grande-cloche', 'ecole', 'Grande cloche', G('alarms/medium_bell_ringing_near')),
  S('reveil', 'ecole', 'Réveil mécanique', G('alarms/mechanical_clock_ring')),
  S('tic-tac', 'ecole', 'Tic-tac d’horloge', G('household/clock_ticking'), LOOP),
  S('plume', 'ecole', 'Plume qui écrit', G('foley/quill_pen_writing')),
  S('pas-parquet', 'ecole', 'Pas sur le parquet', G('foley/footsteps_solid_wood')),
  S('couverts', 'ecole', 'Couverts et assiettes', G('household/silverware_on_plate')),
  S('refectoire', 'ecole', 'Brouhaha du réfectoire', G('crowds/crowd_talking'), LOOP),
  S('murmures', 'ecole', 'Murmures', G('crowds/voices_murmur'), LOOP),
  S('cantique', 'ecole', 'Cantique suisse (instrumental)', C('e/ee/Swiss_Psalm_%28official_instrumental%29.ogg', 'Domaine public', 'Orchestre de la Suisse Romande')),
  // Potions & cuisine
  S('chaudron', 'potions', 'Chaudron qui bouillonne', G('water/large_bubbles_surfacing'), LOOP),
  S('bouillon', 'potions', 'Petit bouillonnement', G('water/fountain_water_bubbling'), LOOP),
  S('bouilloire', 'potions', 'Bouilloire', G('household/kettle_boil')),
  S('fiole', 'potions', 'Fiole brisée', G('impacts/wine_glass_shatter')),
  S('verre', 'potions', 'Verre qui vole en éclats', G('impacts/glass_shatters_into_debris')),
  // Créatures
  S('hulotte', 'creatures', 'Chouette hulotte', C('f/f9/Strix_aluco_-_Tawny_Owl_XC457399.mp3', 'CC BY-SA 4.0', 'Hannu Varkki')),
  S('hibou', 'creatures', 'Hibou', G('animals/owl_hooting')),
  S('corbeau', 'creatures', 'Corbeau', G('animals/crow_call')),
  S('chat', 'creatures', 'Chat qui ronronne', G('animals/cat_purr')),
  S('souris', 'creatures', 'Souris', G('animals/mouse_squeaking')),
  S('serpent', 'creatures', 'Serpent', G('animals/animal_hiss_and_rattle')),
  S('chien-grogne', 'creatures', 'Chien qui grogne', G('animals/dog_growling')),
  S('monstre', 'creatures', 'Monstre qui gronde', G('horror/monster_alien_growl_tense')),
  S('creature', 'creatures', 'Créature qui feule', G('horror/female_monster_growls')),
  // Tension & fracas
  S('tonnerre', 'tension', 'Coup de tonnerre', G('weather/thunder_crack')),
  S('orage', 'tension', 'Tonnerre qui roule', G('weather/rolling_thunder')),
  S('suspense', 'tension', 'Montée de suspense', G('science_fiction/suspense_builder')),
  S('sinistre', 'tension', 'Résonance sinistre', G('science_fiction/forboding_resonance'), LOOP),
  S('eboulement', 'tension', 'Éboulement', G('impacts/rubble_crash')),
  S('pierre', 'tension', 'Chute de pierre', G('impacts/stone_drop')),
  S('fracas', 'tension', 'Fracas', G('impacts/crash')),
  S('chaines', 'tension', 'Chaînes', G('foley/chain_on_metal_post')),
  S('chute', 'tension', 'Chute (sifflet)', G('cartoon/falling_whistle')),
  // Ambiances
  S('feu', 'ambiances', 'Feu de cheminée', G('ambiences/fire'), LOOP),
  S('nuit', 'ambiances', 'Nuit dehors', G('ambiences/outside_night'), LOOP),
  S('foret', 'ambiances', 'Forêt au printemps', G('ambiences/spring_day_forest'), LOOP),
  S('pluie', 'ambiances', 'Pluie sur le toit', G('weather/rain_on_roof'), LOOP),
  S('vent-craque', 'ambiances', 'Vent et craquements', G('weather/wind_quiet_creaks'), LOOP),
  S('vent-fort', 'ambiances', 'Vent fort', G('weather/strong_wind'), LOOP),
  S('vent-hante', 'ambiances', 'Vent hanté', G('horror/hallow_wind'), LOOP),
  S('ruisseau', 'ambiances', 'Ruisseau', G('water/small_stream_flowing'), LOOP),
  S('alpage', 'ambiances', 'Vaches à l’alpage', C('2/25/457569_florianreichelt_peaceful-sound-of-a-herd-of-cows-in-the-swiss-alps.wav', 'CC0', 'florianreichelt'), LOOP),
  S('sonnailles', 'ambiances', 'Sonnailles', C('a/ab/Cowbell.ogg', 'Domaine public', 'Freddythehat'), LOOP),
];
const SOURCES = [
  { id: 'google', n: 'Bibliothèque de sons Google (Actions on Google)', page: 'https://developers.google.com/assistant/tools/sound-library', lic: 'CC BY 4.0 : crédit « Google »' },
  { id: 'commons', n: 'Wikimedia Commons', page: 'https://commons.wikimedia.org/wiki/Category:Sound_effects', lic: 'domaine public, CC0, CC BY, CC BY-SA : auteur indiqué sur chaque son' },
  { id: 'oga', n: 'OpenGameArt', page: 'https://opengameart.org/', lic: 'CC0 (aucun crédit obligatoire, auteurs cités quand même)' },
];

/* ---------- État ---------- */
function st() {
  const s = H.state;
  if (!s.sounds || typeof s.sounds !== 'object') s.sounds = {};
  if (!Array.isArray(s.sounds.custom)) s.sounds.custom = [];
  if (!Array.isArray(s.sounds.fav)) s.sounds.fav = [];
  return s.sounds;
}
const all = () => SOUNDS.concat(st().custom);
const byId = id => all().find(x => x.id === id) || null;
function find(ref) {
  const k = norm(ref); if (!k) return null;
  const list = all();
  const hit = list.find(x => x.id === ref) || list.find(x => norm(x.n) === k) || list.find(x => norm(x.n).startsWith(k)) || list.find(x => norm(x.n).includes(k));
  return hit ? hit.id : null;
}
const PKEY = 'hsm-sounds-prefs';
let prefs = { vol: 0.8, phones: false, open: { cor: true }, x: null, y: null };
try { const p = JSON.parse(localStorage.getItem(PKEY)); if (p && typeof p === 'object') prefs = { ...prefs, ...p }; } catch (e) {}
const savePrefs = () => { try { localStorage.setItem(PKEY, JSON.stringify(prefs)); } catch (e) {} };

/* ---------- Lecture ---------- */
const playing = new Map(); // clé (« b:id » panneau, « p:id » pastille) → { a, id, vol }
const broken = new Set();
let toastTimer = null;
function toast(msg) {
  let el = $('#snd-toast');
  if (!el) { el = document.createElement('div'); el.id = 'snd-toast'; document.body.appendChild(el); }
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}
const toPhones = m => { if (prefs.phones && window.HSM_live && window.HSM_live.sound) window.HSM_live.sound(m); };
function play(id, key, opts = {}) {
  const s = byId(id); if (!s) { toast(tr('Son introuvable.')); return; }
  key = key || 'b:' + id;
  stop(key, true);
  const vol = Math.max(0, Math.min(1, opts.vol == null ? 1 : +opts.vol));
  const loop = opts.loop == null ? !!s.loop : !!opts.loop;
  const a = new Audio(); a.preload = 'auto'; a.src = s.u; a.loop = loop; a.volume = vol * prefs.vol;
  const p = { a, id, vol };
  playing.set(key, p);
  a.onended = () => { if (playing.get(key) === p) { playing.delete(key); paint(); } };
  a.onerror = () => {
    if (playing.get(key) !== p) return;
    playing.delete(key); broken.add(id); paint();
    toast(tr('« {0} » ne se charge pas (lien mort ou hors ligne).', s.n));
  };
  a.ontimeupdate = () => progress(key, a);
  a.play().catch(e => { if (e && e.name === 'NotAllowedError') toast(tr('Clique d’abord sur la page pour autoriser le son.')); });
  broken.delete(id);
  toPhones({ act: 'play', key, url: s.u, vol: vol * prefs.vol, loop });
  paint();
}
function stop(key, quiet) {
  const p = playing.get(key); if (!p) return;
  playing.delete(key);
  const a = p.a, v0 = a.volume, t0 = performance.now();
  // Petit fondu pour ne pas couper net.
  const step = () => { const k = Math.min(1, (performance.now() - t0) / 250); a.volume = v0 * (1 - k); if (k < 1) requestAnimationFrame(step); else { a.pause(); a.removeAttribute('src'); } };
  step();
  toPhones({ act: 'stop', key });
  if (!quiet) paint();
}
function toggle(id, key, opts) { key = key || 'b:' + id; if (playing.has(key)) stop(key); else play(id, key, opts); }
function stopAll() { [...playing.keys()].forEach(k => stop(k, true)); toPhones({ act: 'stopall' }); paint(); }
function setMaster(v) {
  prefs.vol = Math.max(0, Math.min(1, +v)); savePrefs();
  for (const [key, p] of playing) { p.a.volume = p.vol * prefs.vol; toPhones({ act: 'vol', key, vol: p.vol * prefs.vol }); }
}
const isPlaying = id => [...playing.values()].some(p => p.id === id);
function progress(key, a) {
  if (!a.duration || !isFinite(a.duration)) return;
  const f = (a.currentTime / a.duration * 100).toFixed(1) + '%';
  const id = key.slice(2);
  if (key.startsWith('b:')) panel.querySelectorAll(`.snd-row[data-snd="${CSS.escape(id)}"]`).forEach(r => r.style.setProperty('--p', f));
  else { const el = layer.querySelector(`.snd-pin[data-id="${CSS.escape(id)}"]`); if (el) el.style.setProperty('--p', f); }
}

/* ---------- Panneau ---------- */
const tbBtn = document.createElement('button');
tbBtn.id = 'btn-sounds'; tbBtn.textContent = '🔊 Sons'; tbBtn.title = 'Table des sons : bruitages et ambiances, à glisser sur la scène (B)';
const nbBtn = $('#btn-notebook'); nbBtn.parentNode.insertBefore(tbBtn, nbBtn);
const panel = document.createElement('div');
panel.id = 'snd-panel'; panel.hidden = true;
document.body.appendChild(panel);
let query = '', adding = null, editing = null, credits = false;

function row(s) {
  const on = isPlaying(s.id), fav = st().fav.includes(s.id), mine = s.c === 'perso';
  const tip = `${s.n}\n${tr('Source')} : ${s.by || '?'} · ${s.lic || tr('licence non précisée')}\n${tr('Clic : jouer / arrêter · Glisser sur la scène : poser un déclencheur')}`;
  return `<div class="snd-row${on ? ' on' : ''}${broken.has(s.id) ? ' broken' : ''}" draggable="true" data-snd="${esc(s.id)}" title="${esc(tip)}">
    <button class="snd-play" data-a="play">${on ? '⏹' : '▶'}</button>
    <span class="snd-n">${esc(s.n)}${s.loop ? ' <i title="' + esc(tr('En boucle')) + '">🔁</i>' : ''}${broken.has(s.id) ? ' <i>⚠</i>' : ''}</span>
    <button class="snd-mini${fav ? ' fav' : ''}" data-a="fav" title="${esc(tr('Favori'))}">${fav ? '★' : '☆'}</button>
    <button class="snd-mini" data-a="pin" title="${esc(tr('Poser un déclencheur au milieu de la scène'))}">📍</button>
    ${s.page ? `<a class="snd-mini" href="${esc(s.page)}" target="_blank" rel="noopener" title="${esc(tr('Source et licence'))} : ${esc(s.by || '')} · ${esc(s.lic || '')}">ⓘ</a>` : ''}
    ${mine ? `<button class="snd-mini" data-a="edit" title="${esc(tr('Modifier'))}">✎</button>` : ''}
  </div>`;
}
function formHtml(f) {
  return `<div class="snd-form">
    <b>${editing ? tr('Modifier le son') : tr('Ajouter un son')}</b>
    <label>${tr('Nom')}<input data-f="n" value="${esc(f.n)}" placeholder="${esc(tr('Porte du donjon'))}"></label>
    <label>${tr('Lien direct vers le fichier audio')}<input data-f="u" value="${esc(f.u)}" placeholder="https://…/son.mp3"></label>
    <label>${tr('Page de la source (facultatif)')}<input data-f="page" value="${esc(f.page)}" placeholder="https://…"></label>
    <div class="snd-2"><label>${tr('Auteur')}<input data-f="by" value="${esc(f.by)}"></label><label>${tr('Licence')}<input data-f="lic" value="${esc(f.lic)}" placeholder="CC0, CC BY 4.0…"></label></div>
    <label class="snd-check"><input type="checkbox" data-f="loop"${f.loop ? ' checked' : ''}> ${tr('En boucle (ambiance)')}</label>
    <p class="snd-help">${tr('Le fichier reste sur l’autre site : colle le lien qui finit par .mp3, .ogg ou .wav (clic droit sur le lecteur → « Copier l’adresse du son »). Choisis des sons libres de droits (CC0, CC BY…).')}</p>
    <div class="snd-btns"><button data-a="test">▶ ${tr('Tester')}</button>${editing ? `<button data-a="del" class="danger">🗑 ${tr('Retirer')}</button>` : ''}<span></span><button data-a="cancel">${tr('Annuler')}</button><button data-a="saveform" class="primary">${editing ? tr('Enregistrer') : tr('Ajouter')}</button></div>
  </div>`;
}
function render() {
  tbBtn.classList.toggle('on', playing.size > 0);
  if (panel.hidden) return;
  const q = norm(query);
  const list = all().filter(s => !q || norm(s.n).includes(q) || norm(CAT.get(s.c) ? CAT.get(s.c).n : '').includes(q));
  const favs = st().fav.map(byId).filter(Boolean).filter(s => list.includes(s));
  const sections = CATS.map(c => {
    const items = list.filter(s => s.c === c.id);
    if (!items.length && (c.id !== 'perso' || q)) return '';
    const open = q || prefs.open[c.id];
    return `<details class="snd-cat" data-cat="${c.id}"${open ? ' open' : ''}><summary>${c.ic} ${esc(tr(c.n))} <small>${items.length}</small></summary>
      ${items.map(row).join('') || `<p class="snd-help">${tr('Aucun son à toi pour l’instant : « ✚ Ajouter un son ».')}</p>`}</details>`;
  }).join('');
  panel.innerHTML = `<div class="snd-head" title="${esc(tr('Glisser pour déplacer le panneau'))}">
      <strong>🔊 ${tr('Table des sons')}</strong>
      <label class="snd-vol" title="${esc(tr('Volume général'))}">🔈<input type="range" min="0" max="1" step="0.05" value="${prefs.vol}" data-a="vol"></label>
      <button data-a="stopall"${playing.size ? '' : ' disabled'} title="${esc(tr('Arrêter tous les sons'))}">⏹ ${tr('Tout arrêter')}</button>
      <button data-a="close" title="${esc(tr('Fermer (B)'))}">✕</button>
    </div>
    <div class="snd-tools">
      <input type="search" data-a="search" placeholder="${esc(tr('Chercher un son…'))}" value="${esc(query)}">
      <label class="snd-check" title="${esc(tr('Les téléphones connectés jouent aussi les sons (utile si le son de la visio ne passe pas)'))}"><input type="checkbox" data-a="phones"${prefs.phones ? ' checked' : ''}> 📱 ${tr('Aussi sur les téléphones')}</label>
    </div>
    <p class="snd-help">${tr('Glisse un son sur la scène pour y poser un déclencheur 🔊, visible par toi seul. Clic dessus : jouer ; clic droit : options.')}</p>
    <div class="snd-list">
      ${favs.length ? `<details class="snd-cat" open><summary>★ ${tr('Favoris')} <small>${favs.length}</small></summary>${favs.map(row).join('')}</details>` : ''}
      ${sections || `<p class="snd-help">${tr('Aucun son ne correspond.')}</p>`}
    </div>
    ${adding ? formHtml(adding) : `<div class="snd-foot"><button data-a="add">✚ ${tr('Ajouter un son')}</button><button data-a="credits" class="${credits ? 'on' : ''}">ⓘ ${tr('Sources et licences')}</button></div>`}
    ${credits && !adding ? `<div class="snd-credits">${SOURCES.map(x => `<p><a href="${esc(x.page)}" target="_blank" rel="noopener">${esc(x.n)}</a> : ${esc(tr(x.lic))}</p>`).join('')}
      <p>${tr('Auteurs')} : ${[...new Set(SOUNDS.filter(s => s.src !== 'google').map(s => `${s.by} (${s.lic})`))].map(esc).join(' · ')}.</p></div>` : ''}`;
  place();
}
// Rafraîchit seulement l'état des lignes (sans reconstruire le panneau ni perdre la saisie).
function paint() {
  tbBtn.classList.toggle('on', playing.size > 0);
  if (!panel.hidden) {
    panel.querySelectorAll('.snd-row').forEach(r => {
      const id = r.dataset.snd, on = isPlaying(id);
      r.classList.toggle('on', on); r.classList.toggle('broken', broken.has(id));
      if (!on) r.style.removeProperty('--p');
      const b = r.querySelector('.snd-play'); if (b) b.textContent = on ? '⏹' : '▶';
    });
    const sa = panel.querySelector('[data-a="stopall"]'); if (sa) sa.disabled = !playing.size;
  }
  layer.querySelectorAll('.snd-pin').forEach(el => { const on = playing.has('p:' + el.dataset.id); el.classList.toggle('on', on); if (!on) el.style.removeProperty('--p'); });
}
function place() {
  if (prefs.x == null) { panel.style.left = ''; panel.style.top = ''; return; }
  const w = panel.offsetWidth, h = panel.offsetHeight;
  panel.style.left = Math.max(0, Math.min(innerWidth - w, prefs.x)) + 'px';
  panel.style.top = Math.max(0, Math.min(innerHeight - Math.min(h, 80), prefs.y)) + 'px';
  panel.style.right = 'auto'; panel.style.bottom = 'auto';
}
function open(on) {
  panel.hidden = on === undefined ? !panel.hidden : !on;
  render();
  if (panel.hidden) hideMenu();
}
tbBtn.onclick = () => open();

panel.addEventListener('toggle', e => {
  const d = e.target.closest && e.target.closest('details[data-cat]'); if (!d || query) return;
  prefs.open[d.dataset.cat] = d.open; savePrefs();
}, true);
panel.addEventListener('input', e => {
  const a = e.target.dataset.a;
  if (a === 'vol') setMaster(e.target.value);
  else if (a === 'search') { query = e.target.value; const pos = e.target.selectionStart; render(); const s = panel.querySelector('[data-a="search"]'); s.focus(); s.setSelectionRange(pos, pos); }
  else if (e.target.dataset.f && adding) adding[e.target.dataset.f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
});
panel.addEventListener('change', e => { if (e.target.dataset.a === 'phones') { prefs.phones = e.target.checked; savePrefs(); if (!prefs.phones && window.HSM_live && window.HSM_live.sound) window.HSM_live.sound({ act: 'stopall' }); } });
panel.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.tagName === 'INPUT') return;
  const r = b.closest('.snd-row'), id = r && r.dataset.snd;
  switch (b.dataset.a) {
    case 'play': toggle(id); return;
    case 'fav': { const f = st().fav; const i = f.indexOf(id); i < 0 ? f.push(id) : f.splice(i, 1); H.save(); render(); return; }
    case 'pin': { const n = (pins() || []).length; addPin(id, 30 + (n % 5) * 10, 35 + (Math.floor(n / 5) % 4) * 12); return; }
    case 'edit': { const s = byId(id); editing = id; adding = { n: s.n, u: s.u, page: s.page || '', by: s.by || '', lic: s.lic || '', loop: !!s.loop }; render(); return; }
    case 'stopall': stopAll(); return;
    case 'close': open(false); return;
    case 'add': editing = null; adding = { n: '', u: '', page: '', by: '', lic: '', loop: false }; render(); panel.querySelector('[data-f="n"]').focus(); return;
    case 'credits': credits = !credits; render(); return;
    case 'cancel': stop('b:__test', true); adding = null; editing = null; render(); return;
    case 'test': {
      if (!/^https:\/\/\S+$/.test(adding.u.trim())) { toast(tr('Colle d’abord un lien qui commence par https://')); return; }
      if (playing.has('b:__test')) { stop('b:__test'); return; }
      const a = new Audio(adding.u.trim()); a.volume = prefs.vol;
      const p = { a, id: '__test', vol: 1 }; playing.set('b:__test', p);
      a.onended = () => playing.delete('b:__test');
      a.onerror = () => { playing.delete('b:__test'); toast(tr('Ce lien ne se lit pas : il faut le lien direct du fichier audio.')); };
      a.play().catch(() => {});
      return;
    }
    case 'del': {
      const c = st().custom; const i = c.findIndex(x => x.id === editing); if (i >= 0) c.splice(i, 1);
      st().fav = st().fav.filter(x => x !== editing);
      adding = null; editing = null; H.save(); render(); renderPins(); toast(tr('Son retiré (⌘Z pour annuler).')); return;
    }
    case 'saveform': {
      const f = adding, u = f.u.trim();
      if (!/^https:\/\/\S+$/.test(u)) { toast(tr('Le lien doit commencer par https://')); return; }
      const item = { id: editing || 'u-' + H.uid(), c: 'perso', n: f.n.trim().slice(0, 80) || tr('Mon son'), u: u.slice(0, 600),
        page: /^https:\/\//.test(f.page.trim()) ? f.page.trim().slice(0, 600) : '', by: f.by.trim().slice(0, 80), lic: f.lic.trim().slice(0, 60), loop: !!f.loop };
      const c = st().custom, i = c.findIndex(x => x.id === item.id);
      if (i >= 0) c[i] = item; else c.push(item);
      prefs.open.perso = true; savePrefs();
      stop('b:__test', true); adding = null; editing = null; H.save(); render(); renderPins(); return;
    }
  }
});
// Glisser un son du panneau vers la scène.
panel.addEventListener('dragstart', e => {
  const r = e.target.closest('.snd-row'); if (!r) return;
  e.dataTransfer.setData('text/hsm-sound', r.dataset.snd); e.dataTransfer.effectAllowed = 'copy';
});
// Déplacer le panneau par son en-tête.
let mv = null;
panel.addEventListener('pointerdown', e => {
  const h = e.target.closest('.snd-head'); if (!h || e.target.closest('button, input, label')) return;
  const r = panel.getBoundingClientRect(); mv = { dx: e.clientX - r.left, dy: e.clientY - r.top }; h.setPointerCapture(e.pointerId);
});
panel.addEventListener('pointermove', e => { if (!mv) return; prefs.x = e.clientX - mv.dx; prefs.y = e.clientY - mv.dy; place(); });
panel.addEventListener('pointerup', () => { if (mv) { mv = null; savePrefs(); } });
addEventListener('resize', () => { if (!panel.hidden) place(); });

/* ---------- Déclencheurs sur la scène (MJ seul) ---------- */
const stage = $('#stage');
const layer = document.createElement('div');
layer.id = 'snd-layer';
stage.appendChild(layer);
const cur = () => { const c = H.editedScene(); return c ? c.scene : null; };
const pins = () => { const s = cur(); if (!s) return null; if (!Array.isArray(s.sounds)) s.sounds = []; return s.sounds; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function addPin(id, x, y) {
  const list = pins();
  if (!list) { toast(tr('Choisis d’abord une scène.')); return; }
  if (!byId(id)) return;
  list.push({ id: H.uid(), snd: id, x: clamp(+x, 2, 98), y: clamp(+y, 4, 96), vol: 1 });
  H.save(); renderPins();
}
function renderPins() {
  const s = cur(), list = s && Array.isArray(s.sounds) ? s.sounds : [];
  // Les sons des pastilles d'une autre scène s'arrêtent quand on change de scène.
  for (const key of [...playing.keys()]) if (key.startsWith('p:') && !list.some(p => 'p:' + p.id === key)) stop(key, true);
  layer.innerHTML = list.map(p => {
    const s2 = byId(p.snd), c = s2 && CAT.get(s2.c), loop = p.loop == null ? !!(s2 && s2.loop) : p.loop;
    const name = p.label || (s2 ? s2.n : tr('Son introuvable'));
    return `<div class="snd-pin${s2 ? '' : ' broken'}${playing.has('p:' + p.id) ? ' on' : ''}" data-id="${esc(p.id)}" style="left:${p.x}%;top:${p.y}%"
      title="${esc(name)}${loop ? ' 🔁' : ''}\n${esc(tr('Clic : jouer / arrêter · Glisser : déplacer · Clic droit : options'))}\n${esc(tr('Invisible pour les joueurs'))}">
      <span class="snd-ic">${c ? c.ic : '🔇'}</span><span class="snd-lb">${esc(name)}</span>${loop ? '<span class="snd-lp">🔁</span>' : ''}</div>`;
  }).join('');
}
let pd = null;
layer.addEventListener('pointerdown', e => {
  const el = e.target.closest('.snd-pin'); if (!el || e.button !== 0) return;
  e.stopPropagation(); e.preventDefault(); hideMenu();
  const p = (pins() || []).find(x => x.id === el.dataset.id); if (!p) return;
  pd = { p, el, x0: e.clientX, y0: e.clientY, moved: false, r: stage.getBoundingClientRect() };
  el.setPointerCapture(e.pointerId);
});
layer.addEventListener('pointermove', e => {
  if (!pd) return;
  if (!pd.moved && Math.hypot(e.clientX - pd.x0, e.clientY - pd.y0) < 4) return;
  pd.moved = true; pd.el.classList.add('dragging');
  pd.p.x = clamp((e.clientX - pd.r.left) / pd.r.width * 100, 2, 98);
  pd.p.y = clamp((e.clientY - pd.r.top) / pd.r.height * 100, 4, 96);
  pd.el.style.left = pd.p.x + '%'; pd.el.style.top = pd.p.y + '%';
});
const endPin = () => {
  if (!pd) return;
  const { p, el, moved } = pd; pd = null; el.classList.remove('dragging');
  if (moved) H.save(); else toggle(p.snd, 'p:' + p.id, { vol: p.vol, loop: p.loop });
};
layer.addEventListener('pointerup', endPin); layer.addEventListener('pointercancel', endPin);
layer.addEventListener('contextmenu', e => {
  const el = e.target.closest('.snd-pin'); if (!el) return;
  e.preventDefault(); e.stopPropagation(); openMenu(el.dataset.id, e.clientX, e.clientY);
});

// Menu clic droit d'une pastille
const menu = document.createElement('div');
menu.className = 'ctx snd-menu'; menu.hidden = true; document.body.appendChild(menu);
function hideMenu() { menu.hidden = true; }
function openMenu(pid, x, y) {
  const p = (pins() || []).find(q => q.id === pid); if (!p) return;
  const s = byId(p.snd), loop = p.loop == null ? !!(s && s.loop) : p.loop;
  const opts = all().map(o => `<option value="${esc(o.id)}"${o.id === p.snd ? ' selected' : ''}>${esc((CAT.get(o.c) || {}).ic || '')} ${esc(o.n)}</option>`).join('');
  menu.innerHTML = `<h4>🔊 ${tr('Déclencheur sonore')} <small>${tr('(invisible pour les joueurs)')}</small></h4>
    <div class="row"><select data-k="snd">${opts}</select></div>
    <h4>${tr('Nom affiché (pour toi)')}</h4><div class="row"><input data-k="label" value="${esc(p.label || '')}" placeholder="${esc(s ? s.n : '')}"></div>
    <div class="row"><button data-m="play">${playing.has('p:' + p.id) ? '⏹ ' + tr('Arrêter') : '▶ ' + tr('Jouer')}</button><button data-m="loop" class="${loop ? 'on' : ''}">🔁 ${tr('En boucle')}</button></div>
    <h4>${tr('Volume')} <small>${Math.round((p.vol == null ? 1 : p.vol) * 100)} %</small></h4>
    <div class="row"><input type="range" min="0" max="1" step="0.05" data-k="vol" value="${p.vol == null ? 1 : p.vol}" style="width:100%"></div>
    <div class="row"><button data-m="dup">${tr('Dupliquer')}</button><button data-m="del" style="border-color:var(--accent2)">${tr('Retirer')}</button></div>`;
  menu.dataset.id = pid; menu.hidden = false;
  const w = menu.offsetWidth, h = menu.offsetHeight;
  menu.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + 'px'; menu.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + 'px';
}
const menuPin = () => (pins() || []).find(q => q.id === menu.dataset.id);
menu.addEventListener('pointerdown', e => e.stopPropagation());
menu.addEventListener('input', e => {
  const p = menuPin(); if (!p) return; const k = e.target.dataset.k;
  if (k === 'label') { p.label = e.target.value.slice(0, 60); if (!p.label) delete p.label; H.save(); const el = layer.querySelector(`.snd-pin[data-id="${CSS.escape(p.id)}"] .snd-lb`); if (el) el.textContent = p.label || (byId(p.snd) || {}).n || ''; }
  else if (k === 'vol') {
    p.vol = +e.target.value; H.save();
    const pl = playing.get('p:' + p.id); if (pl) { pl.vol = p.vol; pl.a.volume = p.vol * prefs.vol; toPhones({ act: 'vol', key: 'p:' + p.id, vol: p.vol * prefs.vol }); }
    const sm = e.target.closest('.row').previousElementSibling.querySelector('small'); if (sm) sm.textContent = Math.round(p.vol * 100) + ' %';
  }
});
menu.addEventListener('change', e => { const p = menuPin(); if (p && e.target.dataset.k === 'snd') { stop('p:' + p.id, true); p.snd = e.target.value; delete p.loop; H.save(); renderPins(); openMenu(p.id, parseInt(menu.style.left), parseInt(menu.style.top)); } });
menu.addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return; const p = menuPin(); if (!p) return;
  const list = pins(), s = byId(p.snd);
  switch (b.dataset.m) {
    case 'play': toggle(p.snd, 'p:' + p.id, { vol: p.vol, loop: p.loop }); break;
    case 'loop': { const was = p.loop == null ? !!(s && s.loop) : p.loop; p.loop = !was; const pl = playing.get('p:' + p.id); if (pl) pl.a.loop = p.loop; H.save(); renderPins(); break; }
    case 'dup': list.push({ ...JSON.parse(JSON.stringify(p)), id: H.uid(), x: clamp(p.x + 4, 2, 98) }); H.save(); renderPins(); hideMenu(); return;
    case 'del': stop('p:' + p.id, true); list.splice(list.indexOf(p), 1); H.save(); renderPins(); hideMenu(); toast(tr('Déclencheur retiré (⌘Z pour annuler).')); return;
  }
  openMenu(p.id, parseInt(menu.style.left), parseInt(menu.style.top));
});
document.addEventListener('pointerdown', e => { if (!menu.hidden && !menu.contains(e.target)) hideMenu(); });

document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') { hideMenu(); return; }
  if ((e.key === 'b' || e.key === 'B') && !document.body.classList.contains('players')) open();
});

/* ---------- Scènes prêtes (app/prepared.js) ---------- */
// Nettoie une liste de pastilles venue d'un fichier (sons inconnus retirés).
function cleanPins(arr) {
  if (!Array.isArray(arr)) return [];
  const num = (v, d) => Number.isFinite(+v) ? +v : d;
  return arr.slice(0, 60).filter(p => p && typeof p === 'object' && typeof p.snd === 'string' && byId(p.snd)).map(p => {
    const o = { id: H.uid(), snd: p.snd, x: clamp(num(p.x, 50), 2, 98), y: clamp(num(p.y, 50), 4, 96), vol: clamp(num(p.vol, 1), 0, 1) };
    if (typeof p.loop === 'boolean') o.loop = p.loop;
    if (typeof p.label === 'string' && p.label.trim()) o.label = p.label.slice(0, 60);
    return o;
  });
}
const copyPins = arr => (Array.isArray(arr) ? arr : []).map(p => ({ ...JSON.parse(JSON.stringify(p)), id: H.uid() }));
// Sons à moi utilisés par des pastilles : partent avec le fichier .hsmscene.
const defsFor = arr => { const ids = new Set((arr || []).map(p => p.snd)); return st().custom.filter(c => ids.has(c.id)); };
function importDefs(defs) {
  if (!Array.isArray(defs)) return;
  for (const d of defs.slice(0, 100)) {
    if (!d || typeof d.id !== 'string' || !/^u-[\w-]{1,40}$/.test(d.id) || typeof d.u !== 'string' || !/^https:\/\/\S+$/.test(d.u)) continue;
    if (byId(d.id)) continue;
    st().custom.push({ id: d.id, c: 'perso', n: String(d.n || 'Son').slice(0, 80), u: d.u.slice(0, 600), page: /^https:\/\//.test(d.page || '') ? String(d.page).slice(0, 600) : '',
      by: String(d.by || '').slice(0, 80), lic: String(d.lic || '').slice(0, 60), loop: !!d.loop });
  }
}

window.HSM_sounds = {
  list: () => all().map(s => ({ id: s.id, name: s.n, cat: s.c })),
  find, play: id => play(id), toggle: id => toggle(id), stopAll, isPlaying,
  name: id => { const s = byId(id); return s ? s.n : ''; },
  drop: (id, x, y) => addPin(id, x, y),
  renderPins, render, open,
  // Après un changement de scène, de table, ⌘Z… (appelé par app.js)
  sync() { renderPins(); if (!panel.hidden && !adding && !panel.contains(document.activeElement)) render(); },
  cleanPins, copyPins, defsFor, importDefs,
};
renderPins();
})();
