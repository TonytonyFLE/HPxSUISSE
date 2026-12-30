// RÉSEAU : l'appareil hôte calcule, les autres envoient seulement leurs actions (PeerJS / WebRTC).
// Chaque appareil reçoit Moteur.vue(S, siège) : les mains des autres ne quittent jamais l'hôte.
// Bloqué dans une page Claude (ok = false). Fonctionne sur GitHub Pages.
const Reseau = (() => {
  const PREFIXE = 'hornli-plumes-';
  const lire = t => { try { return JSON.parse(String(t).slice(0, 4e5), (k, v) => typeof v === 'string' ? v.replace(/[<>&"`]/g, '').slice(0, 300) : v); } catch { return null; } };
  const code = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  let id; try { id = sessionStorage.getItem('plumes_id') || localStorage.getItem('plumes_id') || code(12); localStorage.setItem('plumes_id', id); } catch { id = code(12); }
  const R = { role: null, code: '', id, ok: !window.claude && !!window.Peer, recu() {}, salon() {}, etat() {} };
  let pair, ligne = new Map(), haut, min;
  R.lien = () => location.origin + location.pathname + '?join=' + R.code;
  R.enLigne = c => !!ligne.get(c)?.open;
  R.heberger = c => new Promise((ok, non) => {
    R.role = 'hote'; R.code = c || code(5);
    const p = pair = new Peer(PREFIXE + R.code.toLowerCase(), window.JEU_PEER || {});
    const t = setTimeout(() => non(new Error('delai')), 15000);
    p.on('open', () => { clearTimeout(t); ok(R.code); });
    p.on('error', e => { clearTimeout(t); non(e); });
    p.on('disconnected', () => setTimeout(() => { try { if (p === pair) p.reconnect(); } catch {} }, 1500));
    p.on('connection', l => {
      let qui = '';
      l.on('data', t => {
        const m = lire(t); if (!m) return;
        if (m.t === 'bonjour' && /^[A-Z0-9]{12}$/.test(m.id)) { qui = m.id; ligne.set(qui, l); R.salon(qui, { nom: String(m.nom || '').trim().slice(0, 14), perso: String(m.perso || '') }); }
        else if (qui) R.recu(qui, m);
      });
      l.on('close', () => { if (ligne.get(qui) === l) { ligne.delete(qui); R.salon(qui, null); } });
    });
  });
  R.a = (c, m) => { const l = ligne.get(c); if (l?.open) l.send(JSON.stringify(m)); };
  // Reconnexion automatique : écran verrouillé, Wi-Fi perdu…
  R.rejoindre = (c, moi) => {
    R.role = 'invite'; R.code = c.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const va = () => {
      clearTimeout(min); try { pair?.destroy(); } catch {}
      const p = pair = new Peer(window.JEU_PEER || {}), encore = () => { if (p !== pair) return; pair = null; R.etat('perdu'); min = setTimeout(va, 2500); };
      p.on('open', () => {
        const l = haut = p.connect(PREFIXE + R.code.toLowerCase(), { reliable: true });
        l.on('open', () => { R.etat('ouvert'); l.send(JSON.stringify({ t: 'bonjour', id, ...moi })); });
        l.on('data', t => { const m = lire(t); if (m) R.recu('hote', m); });
        l.on('close', encore);
      });
      p.on('error', encore);
    };
    va();
  };
  R.envoie = m => { if (haut?.open) haut.send(JSON.stringify(m)); };
  R.quitter = () => { const p = pair; pair = null; clearTimeout(min); try { p?.destroy(); } catch {} ligne.clear(); haut = null; R.role = null; };
  return R;
})();
