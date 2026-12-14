/* Partage en direct vers les téléphones (pair à pair, via PeerJS).
   Le MJ ouvre une « table » ; chaque téléphone s'y connecte grâce au QR code
   et reçoit l'état de la scène à chaque changement. Rien n'est stocké en ligne. */
(() => {
'use strict';
const H = window.HSM;
if (!H) return;
const $ = s => document.querySelector(s);
const PREFIX = 'hsm-table-';
const hasPeer = typeof window.Peer === 'function';

/* ---------- Côté joueur (téléphone) ---------- */
if (H.viewer) {
  const status = $('#viewer-status');
  const say = msg => { status.textContent = msg; status.hidden = !msg; };
  if (!hasPeer) { say('Connexion impossible : bibliothèque réseau absente.'); return; }
  const code = String(H.viewer).replace(/[^a-z0-9]/gi, '').slice(0, 16);
  let peer = null, conn = null, retry = null;
  const reconnect = () => { clearTimeout(retry); retry = setTimeout(connect, 3000); };
  function connect() {
    if (!peer || peer.destroyed) {
      peer = new Peer();
      peer.on('open', connect);
      peer.on('error', e => { say(e.type === 'peer-unavailable' ? 'Le MJ n’a pas encore ouvert la table… nouvel essai.' : 'Connexion perdue… nouvel essai.'); reconnect(); });
      peer.on('disconnected', () => { try { peer.reconnect(); } catch (e) { reconnect(); } });
      return;
    }
    if (!peer.id) return;
    say('Connexion à la table…');
    conn = peer.connect(PREFIX + code, { reliable: true });
    conn.on('open', () => { say(''); H.hello(); });
    conn.on('data', msg => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'state') H.apply(msg.data);
      else if (msg.type === 'dice') H.dice(msg.n, msg.v);
      else if (msg.type === 'coin') H.coin(msg.pile, msg.name);
      else if (msg.type === 'sound' && window.HSM_sounds) window.HSM_sounds.fromGM(msg.m); // table des sons, option « Aussi sur les téléphones »
      else if (msg.type === 'horn' && window.HSM_ecole) window.HSM_ecole.horn(msg.house, msg.name); // éclat du Cor des Hörnli
      else if (msg.type === 'reset') { // remise à zéro de la partie : le téléphone redemande son personnage
        try { localStorage.removeItem('hsm-my-pj'); localStorage.removeItem('hsm-album-seen'); localStorage.removeItem('hsm-exam-draft'); } catch (e) {}
        H.hello();
      }
    });
    conn.on('close', () => { if (window.HSM_cahier) window.HSM_cahier.online(false); });
    conn.on('close', () => { say('Connexion perdue… nouvel essai.'); reconnect(); });
    conn.on('error', () => reconnect());
  }
  // Message vers le MJ (cahier magique) ; false si la connexion est coupée.
  H.toGM = msg => { if (!conn || !conn.open) return false; try { conn.send(msg); return true; } catch (e) { return false; } };
  // Dit au MJ quel personnage joue ce téléphone (pour lui envoyer son cahier, et à lui seul).
  H.hello = () => { let pj = null; try { pj = localStorage.getItem('hsm-my-pj'); } catch (e) {} H.toGM({ type: 'hello', pj }); if (window.HSM_cahier) window.HSM_cahier.online(!!(conn && conn.open)); };
  say('Connexion à la table…');
  connect();
  // Plein écran au premier toucher (les navigateurs l'exigent).
  document.addEventListener('click', () => { const d = document.documentElement; if (d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(() => {}); }, { once: true });
  return;
}

/* ---------- Côté MJ ---------- */
const btn = $('#btn-live'), dlg = $('#live-dialog'), statusEl = $('#live-status');
const conns = new Set();
let peer = null, code = null, timer = null;

function publicBase() {
  if (location.protocol === 'http:' || location.protocol === 'https:') return location.origin + location.pathname;
  const m = document.querySelector('meta[name="hsm-public-url"]');
  return m ? m.content : '';
}
function joinUrl() { return publicBase() + '?table=' + code; }
function setStatus() {
  const n = [...conns].filter(c => c.open).length;
  statusEl.textContent = !peer ? 'Connexion…' : !peer.open ? 'Ouverture de la table…' :
    n === 0 ? 'Table ouverte. Aucun téléphone connecté pour l’instant.' : `${n} téléphone${n > 1 ? 's' : ''} connecté${n > 1 ? 's' : ''}.`;
  btn.classList.toggle('on', n > 0);
  btn.textContent = n > 0 ? `📱 Téléphones (${n})` : '📱 Téléphones';
}
function send(msg) { for (const c of conns) if (c.open) { try { c.send(msg); } catch (e) {} } }
// Chaque téléphone reçoit la scène + le cahier de son personnage (jamais celui des autres).
function stateFor(c) { return { type: 'state', data: H.snapshot(c.pj) }; }
function sendState() { for (const c of conns) if (c.open) { try { c.send(stateFor(c)); } catch (e) {} } }

function open() {
  if (peer) return;
  code = (localStorage.getItem('hsm-live-code') || Math.random().toString(36).slice(2, 8)).replace(/[^a-z0-9]/g, '');
  try { localStorage.setItem('hsm-live-code', code); } catch (e) {}
  peer = new Peer(PREFIX + code);
  peer.on('open', setStatus);
  peer.on('connection', c => {
    conns.add(c);
    c.on('open', () => { c.send(stateFor(c)); setStatus(); });
    c.on('data', msg => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'hello') { c.pj = typeof msg.pj === 'string' ? msg.pj.slice(0, 40) : null; try { c.send(stateFor(c)); } catch (e) {} }
      else if (msg.type === 'cahier' && c.pj && window.HSM_cahier) window.HSM_cahier.fromPlayer(c.pj, msg);
      else if (msg.type === 'ecole' && c.pj && window.HSM_ecole) window.HSM_ecole.fromPlayer(c.pj, msg); // copie d'examen
      else if (msg.type === 'coin' && c.pj && window.HSM_nb) window.HSM_nb.coinFor(c.pj); // médaille de Delia, depuis son téléphone
      else if (msg.type === 'perso' && window.HSM_players) window.HSM_players.fromPlayer(msg);
    });
    c.on('close', () => { conns.delete(c); setStatus(); });
    c.on('error', () => { conns.delete(c); setStatus(); });
  });
  peer.on('disconnected', () => { try { peer.reconnect(); } catch (e) {} });
  peer.on('error', e => {
    if (e.type === 'unavailable-id') { // code déjà pris : on en change
      try { localStorage.removeItem('hsm-live-code'); } catch (x) {}
      peer.destroy(); peer = null; open(); renderQr(); return;
    }
    statusEl.textContent = 'Problème réseau (' + e.type + '). Vérifie la connexion internet.';
  });
  setStatus();
}
function renderQr() {
  const url = joinUrl();
  const box = $('#live-qr'); box.textContent = '';
  if (typeof window.qrcode === 'function' && url) {
    const q = qrcode(0, 'M'); q.addData(url); q.make();
    const img = new Image(); img.alt = 'QR code de la table'; img.src = q.createDataURL(8, 2); box.appendChild(img);
  }
  const a = $('#live-link'); a.href = url; a.textContent = url;
}

btn.onclick = () => {
  if (!hasPeer) { statusEl.textContent = 'Bibliothèque réseau absente.'; dlg.showModal(); return; }
  open(); renderQr(); setStatus(); dlg.showModal();
};

window.HSM_live = {
  changed() { if (!conns.size || timer) return; timer = setTimeout(() => { timer = null; sendState(); }, 80); },
  dice(n, v) { send({ type: 'dice', n, v }); },
  coin(pile, name) { send({ type: 'coin', pile, name }); },
  // Table des sons (app/sounds.js), si le MJ a coché « Aussi sur les téléphones ».
  sound(m) { send({ type: 'sound', m }); },
  horn(house, name) { send({ type: 'horn', house, name }); },
  // Remise à zéro : chaque téléphone oublie son personnage (il le rechoisit, la connexion reste ouverte).
  reset() { for (const c of conns) c.pj = null; send({ type: 'reset' }); },
};
})();
