// SONS : tout est fabriqué par le code, sans fichier. Sons.joue(nom, variante)
const Sons = (() => {
  let ac, m, muet = false; try { muet = localStorage.getItem('plumes_muet') === '1'; } catch {}
  const init = () => { if (ac) return; ac = new (window.AudioContext || webkitAudioContext)(); const k = ac.createDynamicsCompressor(); m = ac.createGain(); m.gain.value = .7; m.connect(k); k.connect(ac.destination); };
  const T = (f, t, d, o = {}) => { const s = ac.createOscillator(), g = ac.createGain(); s.type = o.w || 'triangle'; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .16, t + (o.a || .006)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g).connect(m); s.start(t); s.stop(t + d + .02); };
  const B = (t, d, f, v = .3, to = f, q0 = 1.2) => { const n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.Q.value = q0; q.frequency.setValueAtTime(f, t); q.frequency.linearRampToValueAtTime(to, t + d); g.gain.value = v; s.connect(q).connect(g).connect(m); s.start(t); };
  const suite = (t, l, p = .08, d = .35, o) => l.forEach((f, i) => T(f, t + i * p, d, o));
  const L = {
    clic: t => T(880, t, .05, { v: .07 }),
    tic: (t, i = 0) => { T(i % 2 ? 1250 : 1000, t, .035, { to: 600, v: .05, w: 'sine' }); B(t, .025, 2400, .1); },
    // La note monte avec le poids de la plume
    leve: (t, c = 1) => { B(t, .45, 1500, .22, 4200); const f = 262 * 2 ** (c / 50 * 2); T(f, t + .12, .9, { w: 'sine', v: .14 }); T(f * 2, t + .16, .7, { w: 'sine', v: .05 }); },
    juste: t => suite(t + .1, [1568, 2093], .07, .4, { w: 'sine', v: .08 }),
    faute: t => { B(t, .5, 900, .35, 250); suite(t + .1, [370, 311, 233], .15, .45); },
    bougie: t => { B(t, .3, 3000, .3, 700); },
    pret: t => T(523, t, .2, { w: 'sine', v: .12 }),
    go: t => { T(392, t, 1.4, { w: 'sine', v: .16 }); T(784, t + .02, 1.1, { w: 'sine', v: .07 }); },
    silence: t => { T(196, t, 2.2, { w: 'sine', v: .22 }); T(294, t + .05, 2, { w: 'sine', v: .12 }); T(588, t + .1, 1.6, { w: 'sine', v: .05 }); },
    vent: t => { B(t, 1.6, 500, .9, 1300, .8); B(t + .3, 1.3, 900, .5, 400, .9); },
    des: t => { for (let i = 0; i < 7; i++) T(500 + Math.random() * 500, t + i * .08, .05, { to: 280, v: .1 }); },
    talent: t => suite(t, [784, 988, 1319], .07, .5, { w: 'sine', v: .12 }),
    manche: t => suite(t, [523, 659, 784, 1047], .09, .5),
    compte: (t, i = 1) => T(988 * 2 ** (i / 12), t, .6, { w: 'sine', v: .12 }),
    manque: t => { T(330, t, 1.2, { to: 294, w: 'sine', v: .18 }); T(311, t + .02, 1.2, { to: 277, w: 'sine', v: .12 }); },
    final: t => suite(t, [523, 659, 784, 1047, 784, 1047, 1319, 1568], .14, .7),
    perdu: t => suite(t, [392, 349, 311, 262], .22, .7)
  };
  return {
    joue(n, v) { if (muet || !L[n]) return; try { init(); ac.resume(); L[n](ac.currentTime + .01, v); } catch {} },
    get muet() { return muet; }, set muet(x) { muet = x; try { localStorage.setItem('plumes_muet', x ? '1' : '0'); } catch {} }
  };
})();
