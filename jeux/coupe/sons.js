// SONS : les bruitages sont fabriqués par le code, sans fichier. Sons.joue(nom, variante)
// MUSIQUE : trois morceaux libres, dans son/ (auteurs et licences dans MORCEAUX). Sons.ambiance('chateau' | 'cours' | 'silence' | '')
const Sons = (() => {
  let ac, m, muet = false; try { muet = localStorage.getItem('coupe_muet') === '1'; } catch {}
  const init = () => { if (ac) return; ac = new (window.AudioContext || webkitAudioContext)(); const k = ac.createDynamicsCompressor(); m = ac.createGain(); m.gain.value = .7; m.connect(k); k.connect(ac.destination); };
  const T = (f, t, d, o = {}) => { const s = ac.createOscillator(), g = ac.createGain(); s.type = o.w || 'triangle'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .16, t + (o.a || .006)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g).connect(m); s.start(t); s.stop(t + d + .02); };
  const B = (t, d, f, v = .3, to = f, q0 = 1.2) => { const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.Q.value = q0; q.frequency.setValueAtTime(f, t); q.frequency.linearRampToValueAtTime(to, t + d); g.gain.value = v; s.connect(q).connect(g).connect(m); s.start(t); };
  const suite = (t, l, p = .08, d = .35, o) => l.forEach((f, i) => T(f, t + i * p, d, o)), S = { w: 'sine', v: .13 };
  const cloche = (t, f) => [1, 2.76, 5.4].forEach((k, i) => T(f * k, t, 1.8 / (i + 1), { w: 'sine', v: .2 / (i + 1.2) }));
  const L = {
    clic: t => T(880, t, .05, { v: .07 }),
    entre: t => suite(t, [523, 784], .08, .3, S),
    tour: (t, p = 0) => suite(t, [[392, 494], [440, 554], [494, 622], [523, 659]][p % 4], .09, .3),
    des: t => { for (let i = 0; i < 8; i++) T(500 + Math.random() * 500, t + i * .08, .05, { to: 280, v: .1 }); },
    pas: (t, n = 0) => { T(330 + (n % 7) * 34, t, .09, { v: .12 }); B(t, .04, 1800, .08); },
    or: t => suite(t, [1319, 1760], .06, .25, S),
    perte: t => suite(t, [440, 330, 262], .08, .2),
    objet: t => suite(t, [659, 880, 1109], .07, .4, S),
    surprise: t => suite(t, [392, 494, 587, 740], .07, .35),
    vent: t => { B(t, 1.2, 500, .8, 1300, .8); B(t + .3, 1, 900, .4, 400, .9); },
    fantome: t => { T(420, t, 1.1, { to: 760, w: 'sine', v: .14, a: .2 }); T(425, t + .1, 1.1, { to: 380, w: 'sine', v: .1, a: .3 }); },
    etoile: t => suite(t, [784, 988, 1175, 1568, 1976], .09, .7, { w: 'sine', v: .15 }),
    cloche: t => { [0, .45, .9].forEach((d, i) => cloche(t + d, i % 2 ? 587 : 698)); },
    cours: t => suite(t, [523, 659, 784, 1047], .09, .5),
    leve: (t, c = 1) => { B(t, .4, 1500, .2, 4200); T(262 * 2 ** (c / 25), t + .1, .8, { w: 'sine', v: .14 }); },
    faute: t => { B(t, .5, 900, .35, 250); suite(t + .1, [370, 311, 233], .15, .45); },
    silence: t => { T(392, t, 1.4, { w: 'sine', v: .16 }); T(784, t + .02, 1.1, { w: 'sine', v: .07 }); },
    main: t => T(330, t, .22, { w: 'sine', v: .1, to: 440 }),
    pouls: t => { T(70, t, .16, { to: 45, w: 'sine', v: .3 }); T(62, t + .2, .14, { to: 40, w: 'sine', v: .18 }); },
    note: (t, n = 0) => { const f = [392, 440, 523, 587, 659, 784, 880][n % 7]; T(f, t, .55, { w: 'sine', v: .18 }); T(f * 2, t, .3, { w: 'sine', v: .06 }); },
    essai: t => T(660, t, .15, S),
    trouve: t => suite(t, [784, 988, 1319], .07, .5, S),
    bulle: (t, n = 1) => { T(260 + n * 45, t, .16, { to: 520 + n * 60, w: 'sine', v: .16 }); T(400 + n * 45, t + .08, .12, { to: 800, w: 'sine', v: .08 }); },
    boum: t => { B(t, .8, 220, 1.4, 60, .6); T(120, t, .6, { to: 40, w: 'sawtooth', v: .2 }); },
    stop: t => T(494, t, .25, S),
    carte: t => { B(t, .18, 2600, .3, 1200); T(587, t + .1, .3, S); },
    juste: t => suite(t, [784, 1047], .09, .4, S),
    manche: t => suite(t, [523, 659, 784, 1047], .09, .5),
    bilan: t => suite(t, [523, 523, 659, 784], .12, .4),
    tic: t => T(1000, t, .04, { to: 600, v: .07, w: 'sine' }),
    final: t => suite(t, [523, 659, 784, 1047, 784, 1047, 1319, 1568], .14, .7)
  };
  const MORCEAUX = [
    { f: 'sanctuaire', nom: 'Silvan Sanctuary', de: 'Mattias Westlund', licence: 'GPL 2 ou suivante', page: 'https://www.wesnoth.org' },
    { f: 'magie', nom: 'Magical Theme', de: 'Brandon Morris et remaxim, pour le jeu Flare', licence: 'CC BY-SA 3.0', page: 'https://flarerpg.org' },
    { f: 'menestrels', nom: 'Traveling Minstrels', de: 'Mattias Westlund', licence: 'GPL 2 ou suivante', page: 'https://www.wesnoth.org' }
  ];
  let battement = 0, au, vol, humeur = '', n = 0, coupee = false, geste = false; try { coupee = localStorage.getItem('coupe_musique') === '0'; n = +localStorage.getItem('coupe_morceau') % 3 || 0; } catch {}
  const FORCE = { chateau: .34, cours: .16, silence: 0, '': 0 };
  // Le volume passe par Web Audio : iOS ignore celui de la balise audio
  function regle() {
    if (!geste) return; const f = coupee || muet ? 0 : FORCE[humeur]; if (!au && !f) return; init();
    if (!au) { au = new Audio(); au.preload = 'auto'; au.src = `son/${MORCEAUX[n].f}.mp3`; vol = ac.createGain(); vol.gain.value = 0; ac.createMediaElementSource(au).connect(vol).connect(ac.destination); au.onended = () => suivant(); }
    ac.resume(); if (f && au.paused) au.play().catch(() => {}); const t = ac.currentTime; vol.gain.cancelScheduledValues(t); vol.gain.setValueAtTime(vol.gain.value, t); vol.gain.linearRampToValueAtTime(f, t + (f ? 1.8 : .7)); clearTimeout(regle.t); if (!f) regle.t = setTimeout(() => { if (coupee || muet || !FORCE[humeur]) au.pause(); }, 900);
  }
  function suivant() { n = (n + 1) % MORCEAUX.length; try { localStorage.setItem('coupe_morceau', n); } catch {} if (au) { au.src = `son/${MORCEAUX[n].f}.mp3`; regle(); } return MORCEAUX[n]; }
  ['pointerup', 'keydown'].forEach(k => addEventListener(k, () => { if (!geste) { geste = true; regle(); } }));
  addEventListener('visibilitychange', () => { if (au) document.hidden ? au.pause() : regle(); });
  return {
    // Battement régulier des plumes : 850 ms, le rythme que suit l'ordinateur
    pouls(on) { if (!on) { clearInterval(battement); battement = 0; } else if (!battement) battement = setInterval(() => this.joue('pouls'), 850); },
    MORCEAUX, suivant, ambiance(h) { if (h !== humeur) { humeur = h; regle(); } }, get musique() { return !coupee; }, set musique(x) { coupee = !x; try { localStorage.setItem('coupe_musique', x ? '1' : '0'); } catch {} regle(); }, get morceau() { return MORCEAUX[n]; },
    joue(n, v) { if (muet || !L[n]) return; try { init(); ac.resume(); L[n](ac.currentTime + .01, v); } catch {} },
    get muet() { return muet; }, set muet(x) { muet = x; try { localStorage.setItem('coupe_muet', x ? '1' : '0'); } catch {} regle(); }
  };
})();
