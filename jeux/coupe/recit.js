// RÉCIT : le diaporama du début. Chaque scène place des acteurs dans un décor ; un acteur qui reste d'une scène
// à l'autre glisse vers sa nouvelle place. Toucher : finir la phrase, puis scène suivante.
const Recit = (() => {
  const M = Moteur, MA = M.MAISONS, { esc, sprite } = Avatars, $ = s => document.querySelector(s);
  const NOMS = { gobelins: 'Le gobelin du Comptoir', furrer: 'Herr Furrer, concierge', ...PlateauxUI.NOMS, fridolin: 'Fridolin Blatter, moniteur de ski, mort en 1924', grison: 'Professeure Grison, directrice' };
  const et = '<svg class="et" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.500 3.200 6.900 7.500.9-5.500 5.200 1.400 7.500L12 18.300 5.400 22l1.400-7.500L1.300 9.300l7.500-.9z"/></svg>';
  // La Coupe : pleine, ou vide avec ses logements sombres et sa fêlure
  const coupe = (vide, n = 5) => `<svg class="coupeS" viewBox="0 0 120 150" aria-hidden="true"><g stroke="#24120B" stroke-width="4" stroke-linejoin="round"><path d="M26 28C2 24 2 66 34 72M94 28c24-4 24 38-8 44" fill="none" stroke="#24120B" stroke-width="13"/><path d="M26 28C2 24 2 66 34 72M94 28c24-4 24 38-8 44" fill="none" stroke="#C79E73" stroke-width="6"/><path d="M22 14h76c2 44-8 78-38 82C30 92 20 58 22 14z" fill="#F2C46B"/><path d="M30 18h12c0 34 4 56 14 72-20-8-27-36-26-72z" fill="#fff0b8" stroke="none"/><path d="M52 96h16v18H52z" fill="#C79E73"/><path d="M34 114h52l6 24H28z" fill="#8a5a2c"/><path d="M18 8h84v10H18z" fill="#ffe09a"/></g>${[[46, 36], [74, 36], [60, 52], [48, 68], [72, 68]].map(([x, y], i) => `<path transform="translate(${x - 9} ${y - 9}) scale(.75)" d="m12 1.500 3.200 6.900 7.500.9-5.500 5.200 1.400 7.500L12 18.300 5.400 22l1.400-7.500L1.300 9.300l7.500-.9z" fill="${vide || i >= n ? '#6b4316' : '#fff'}" stroke="#24120B" stroke-width="2"/>`).join('')}${vide ? '<path d="M66 18 58 34l10 10-9 14 7 10" fill="none" stroke="#24120B" stroke-width="3.500"/>' : ''}</svg>`;
  const pluie = n => `<div class="envol">${Array.from({ length: n }, (_, i) => `<i style="--x:${Math.cos(i * 2.4) * (45 + i * 5)};--y:${-25 - (i * 37) % 55};--r:${i * 80}deg;animation-delay:${i * 45}ms">${et}</i>`).join('')}</div>`;
  const P = (n, pose = 0) => `<img src="img/prof-${n}${pose}.webp" alt="">`;
  // Acteur : [clé, image, gauche %, hauteur, options]
  function histoire(j, plateau) {
    if (plateau && plateau !== 'chateau') return PlateauxUI.histoire(plateau, j, et);
    const eleves = (y, h = 50) => j.map((x, i) => ['m' + i, sprite(x.perso, 2), 17 + i * 22, h, { bas: y, c: 'saute', d: i * 160 }]);
    return [
      { d: 'cour', titre: 'La nuit des étoiles', t: 'C’est la dernière nuit de l’année au Hörnli. Demain, le train redescend vers Bâle. Le château dort, ou presque.' },
      { d: 'trophees', qui: 'furrer', a: [['furrer', P('furrer'), 30, 62], ['coupe', coupe(), 62, 34, { c: 'brille' }]], t: '« Quarante-neuf… cinquante. Cinquante coups de chiffon. Elle brille, la Coupe des maisons. Pas vrai, Bäri ? »' },
      { d: 'trophees', qui: 'fridolin', son: 'vent', a: [['furrer', P('furrer', 2), 22, 62], ['fridolin', P('fridolin'), 78, 58, { bas: 30, c: 'fonce' }], ['coupe', coupe(), 56, 34, { c: 'tremble' }]], t: '« Piste ! Chaud devaaant ! Je suis en retard depuis 1924 ! »' },
      { d: 'trophees', qui: 'furrer', son: 'faute', a: [['furrer', P('furrer', 3), 22, 62], ['coupe', coupe(1), 58, 30, { c: 'tombe', bas: 34 }], ['pluie', pluie(12), 58, 30, { bas: 30 }]], t: '« Ma Coupe ! Les étoiles, elles s’envolent ! Et la porte… qui a laissé la porte ouverte ? … C’est moi. »' },
      { d: 'coupole', son: 'surprise', a: [['pluie', pluie(16), 50, 40, { bas: 35 }]], secoue: 1, t: 'Les étoiles filent dans les couloirs. Réveillé en sursaut, le château se met à bouger. Des salles échangent leur place. Des tableaux s’ouvrent.' },
      { d: 'bureau', qui: 'grison', a: [['furrer', P('furrer'), 20, 56, { gris: 1 }], ['grison', P('grison', 3), 50, 60], ['fridolin', P('fridolin'), 80, 44, { bas: 32, c: 'flotte', gris: 1 }]], t: '« Une Coupe sans étoiles ne se remet à personne. Les quatre maisons les retrouveront avant l’aube. Celle qui en rapporte le plus gardera la Coupe. »' },
      { d: 'bureau', qui: 'furrer', son: 'or', a: [['furrer', P('furrer', 2), 34, 62], ['grison', P('grison'), 68, 56, { gris: 1 }]], t: `« Une étoile effrayée, ça s’approche seulement quand on fait tinter ${M.PRIX} Batzen. J’ai compté. »` },
      { d: 'bureau', qui: 'grison', son: 'cloche', a: [['ammann', P('ammann'), 16, 52, { gris: 1 }], ['grison', P('grison', 2), 42, 62], ['dufaux', P('dufaux'), 68, 52, { gris: 1 }], ['meylan', P('meylan'), 88, 52, { gris: 1 }]], t: '« Et quand la cloche sonne, tout le monde en cours. La nuit n’est pas une excuse. »' },
      { d: 'accueil', son: 'manche', a: eleves(27, 44), t: `${MA.map(m => m.nom).join(', ')}. Quatre maisons, un château réveillé, et quelques heures avant l’aube.` },
      ...regles()
    ];
  }
  // Mode d'emploi, raconté par le concierge sur le vrai plateau
  const F = pose => ['furrer', P('furrer', pose), 13, 50];
  const regles = () => [
    { d: 'plateau', qui: 'furrer', mode: 1, titre2: '1. Les couloirs', a: [F(0), ['r1', '<div class="de6 dix">10</div>', 33, 20, { bas: 48, c: 'saute' }], ['r2', `<div class="jetonsR"><b class="c or">+${M.OR}</b><b class="c vent">−${M.VENT}</b><b class="c surprise">?</b><b class="c porte">⌂</b></div>`, 72, 16, { bas: 50, c: 'saute', d: 300 }]], t: '« Chacun lance le dé, de 1 à 10, et choisit son chemin aux croisements. Case dorée, des Batzen. Case rouge, un courant d’air. Le point d’interrogation, personne ne sait. »' },
    { d: 'plateau', qui: 'furrer', mode: 1, titre2: '2. L’étoile', son: 'etoile', a: [F(2), ['r3', `<div class="venteR">${et}<b>= ${M.PRIX} <i class="piece"></i></b></div>`, 60, 26, { bas: 46, c: 'saute' }]], t: `« L’étoile attend sur une case. Passe dessus avec ${M.PRIX} Batzen, elle est à toi. Ensuite, elle file se cacher ailleurs. »` },
    { d: 'plateau', qui: 'gobelins', mode: 1, titre2: '3. Les boutiques', son: 'or', a: [['gobelins', P('gobelins'), 13, 48], ['epicerie', P('epicerie'), 88, 40], ['obj', `<div class="objetsR">${['rivella', 'chamois', 'cor', 'gloria', 'fondue', 'brume'].map(k => `<i class="obj o-${k}"></i>`).join('')}</div>`, 51, 30, { bas: 44, c: 'saute' }]], t: '« L’Épicerie vend de quoi courir. Moi, je vends de quoi empêcher les autres de courir. Une plante vorace, une fondue collante… On passe devant, on paie, on ne dit rien au concierge. »' },
    { d: 'plateau', qui: 'furrer', mode: 1, titre2: '4. La cloche', son: 'cloche', a: [F(3), ['ammann', P('ammann', 2), 42, 44], ['dufaux', P('dufaux', 2), 64, 44], ['meylan', P('meylan', 2), 86, 44]], t: `« Quand tout le monde a joué, ça sonne. Un cours, un mini-jeu, et jusqu’à ${M.GAINS[0]} Batzen. Les profs vous expliquent d’abord. À l’aube, on compte les étoiles. Moi, je compte bien. »` }
  ];
  let actif = false, avance = null, recule = null, saute = null;
  let traduit = null; Langue.change(() => traduit?.());
  async function jouer(scenes) {
    const el = $('#recit'), doux = matchMedia('(prefers-reduced-motion:reduce)').matches; let stop = false; actif = true;
    el.innerHTML = '<div class="fondR"></div><div class="fondR"></div><div class="titreR"></div><div class="acteurs"></div><div class="texteR"><b></b><p aria-live="polite" translate="no"></p><nav class="flechesR"><button type="button" data-f="avant" aria-label="Précédent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><span></span><button type="button" data-f="suite" class="or" aria-label="Suivant"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button></nav></div><div class="pointsR"></div><button class="passeR" type="button">Passer</button>'; el.hidden = false;
    const [f1, f2] = el.querySelectorAll('.fondR'), act = el.querySelector('.acteurs'), nom = el.querySelector('.texteR b'), p = el.querySelector('.texteR p'), titre = el.querySelector('.titreR'); let fa = f1, fb = f2, decor = ''; const la = {};
    el.querySelector('.passeR').onclick = e => { e.stopPropagation(); saute(); }; el.onclick = e => { const f = e.target.closest('[data-f]')?.dataset.f; f === 'avant' ? recule?.() : avance?.(!!f); };
    for (let n = 0; n < scenes.length && !stop;) {
      const s = scenes[n], [bA, bS] = el.querySelectorAll('[data-f]'); bA.disabled = !n; el.querySelector('.flechesR span').textContent = `${n + 1} / ${scenes.length}`; el.querySelector('.pointsR').innerHTML = scenes.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('');
      if (s.d !== decor) { decor = s.d; [fa, fb] = [fb, fa]; fa.style.backgroundImage = `url(img/v-${s.d}.webp)`; fa.className = `fondR la bouge${n % 2} ${['trophees', 'bureau', 'coupole'].includes(s.d) ? 'nuitR' : ''}`; fb.classList.remove('la'); }
      el.classList.toggle('mode', !!s.mode); act.classList.remove('secoue'); fa.classList.toggle('secoue', !!s.secoue);
      titre.innerHTML = s.titre ? `<h1>${esc(s.titre)}</h1>` : s.titre2 ? `<h2>${esc(s.titre2)}</h2>` : '';
      const voulus = Object.fromEntries((s.a || []).map(a => [a[0], a])); Object.keys(la).forEach(k => { if (!voulus[k]) { const x = la[k]; delete la[k]; x.classList.add('part'); setTimeout(() => x.remove(), 450); } });
      (s.a || []).forEach(([k, html, x, h, o = {}]) => { let e = la[k]; const neuf = !e; if (neuf) { e = la[k] = document.createElement('div'); act.append(e); } const c = `acteur ${o.c || (neuf ? 'arrive' : '')} ${o.gris ? 'gris' : ''} ${s.qui === k ? 'parle' : ''}`; if (e.dataset.h !== html) { e.dataset.h = html; e.innerHTML = html; } e.style.cssText = `--h:${h};left:${x}%;bottom:${o.bas ?? 25}%;--d:${o.d || 0}ms`; e.className = c; });
      if (s.son) Sons.joue(s.son); nom.textContent = NOMS[s.qui] || ''; nom.hidden = !s.qui; el.querySelector('.texteR').classList.toggle('narre', !s.qui); el.dispatchEvent(new CustomEvent('scene', { detail: n }));
      n += await new Promise(fin => {
        let T = Langue.tr(s.t), i = doux ? T.length : 0, t = 0; const ecrit = () => { p.innerHTML = `${esc(T.slice(0, i))}<span class="cacheT">${esc(T.slice(i))}</span>`; }; traduit = () => { T = Langue.tr(s.t); pret(); };
        const pret = () => { clearInterval(t); i = T.length; ecrit(); el.classList.add('lu'); }, suite = (d = 1) => { clearInterval(t); el.classList.remove('lu'); avance = recule = traduit = null; fin(d); };
        const debut = performance.now(); avance = loin => { if (performance.now() - debut < (loin === 'loin' ? 1500 : 250)) return; i < T.length ? pret() : suite(); }; recule = () => { if (n && performance.now() - debut > 250) suite(-1); }; saute = () => { stop = true; suite(); };
        ecrit(); if (doux) pret(); else t = setInterval(() => { i += 2; if (i >= T.length) pret(); else ecrit(); }, 45);
      });
    }
    el.classList.add('sort'); await new Promise(r => setTimeout(r, doux ? 0 : 450)); el.hidden = true; el.className = ''; el.innerHTML = ''; actif = false; avance = recule = saute = null;
  }
  // Une phrase par heure de la nuit, pour garder le fil pendant la partie
  const CHRONIQUE = [
    ['furrer0', 'Herr Furrer', '« J’ai recompté les salles. Il y en a une qui me tourne le dos. »'], ['fridolin0', 'Fridolin', '« J’en ai vu une passer ! Une étoile ! Ou alors c’était moi. »'],
    ['grison0', 'La directrice', '« Le silence, dans ce château, est une réponse. Écoutez-la. »'], ['ammann0', 'Professeure Ammann', '« Un geste juste vaut dix gestes forts. Même à cette heure. »'],
    ['furrer2', 'Herr Furrer', '« Bäri a reniflé une étoile. Il a éternué doré. »'], ['meylan0', 'Professeur Meylan', '« La dernière fois que le château a bougé comme ça… j’ai oublié la date. Moi. »'],
    ['dufaux0', 'Professeure Dufaux', '« Si quelqu’un trouve une étoile dans mon chaudron, on ne goûte pas. »'], ['fridolin0', 'Fridolin', '« Je m’excuse déjà depuis trois étages, personne ne va assez vite pour m’entendre. »'],
    ['furrer0', 'Herr Furrer', '« Quatre maisons, seize retards, une nuit. Je note. »'], ['grison3', 'La directrice', '« Personne ne vous demande de courir. On vous demande d’arriver. »'],
    ['ammann2', 'Professeure Ammann', '« Vos plumes sont mieux coiffées que vous. »'], ['meylan2', 'Professeur Meylan', '« Un jour, cette nuit sera une question d’examen. »'], ['dufaux2', 'Professeure Dufaux', '« Il me reste du café. Enfin, c’était du café. »']
  ];
  const heure = (n, T) => { const m = 22 * 60 + Math.round((n - 1) / T * 480 / 10) * 10; return `${Math.floor(m / 60) % 24} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`; };
  return { histoire, regles, jouer, coupe, heure, chronique: n => CHRONIQUE[(n - 2) % CHRONIQUE.length], get actif() { return actif; }, suite: tel => avance?.(tel ? 'loin' : ''), avant: () => recule?.(), passer: () => saute?.() };
})();
