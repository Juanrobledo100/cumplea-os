// 🎵 Melodía generada en el navegador (Web Audio) — no necesita archivos.
// Suena como caja de música: primero "Cumpleaños feliz" (dominio público) y luego un arpegio romántico.
// Si prefieres tu propia canción, pon su ruta en config.js → MUSICA_ARCHIVO (ej: "/musica.mp3").

const BPM = 104;
const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, C3: 130.81, F3: 174.61, G3: 196, A3: 220, B3: 246.94 };

// [nota, duración en tiempos]
const CUMPLE = [
  ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 1],
  ["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3],
];
// Arpegio: acordes C – Am – F – G (dos vueltas), 8 notas por compás de 4 tiempos
const ACORDES = [["C4", "E4", "G4", "C5"], ["A3", "C4", "E4", "A4"], ["F3", "A3", "C4", "F4"], ["G3", "B3", "D4", "G4"]];
const BAJOS = ["C3", "A3", "F3", "G3"];

function construir() {
  const ev = []; // { t, d, f, v }
  let t = 0;
  for (const [n, d] of CUMPLE) { ev.push({ t, d: d + 1.2, f: N[n], v: 0.22 }); t += d; }
  t = Math.ceil(t / 3) * 3 + 1;
  for (let vuelta = 0; vuelta < 2; vuelta++) {
    ACORDES.forEach((ac, i) => {
      ev.push({ t, d: 4, f: N[BAJOS[i]], v: 0.16 });
      const patron = [0, 1, 2, 3, 2, 1, 2, 3];
      patron.forEach((p, k) => ev.push({ t: t + k * 0.5, d: 1.4, f: N[ac[p]], v: 0.11 }));
      t += 4;
    });
  }
  return { ev, largo: t + 2 };
}

let ctx = null, timer = null, el = null;

// ---------- YouTube (IFrame API) ----------
let yt = null, ytListo = false;
export function prepararYT(id, onError) {
  const crear = () => {
    if (yt) return;
    yt = new window.YT.Player("yt-player", {
      videoId: id, width: "100%", height: "100%",
      playerVars: { playsinline: 1, controls: 1, rel: 0, modestbranding: 1, loop: 1, playlist: id },
      events: { onReady: () => { ytListo = true; }, onError: () => { ytListo = false; onError?.(); } },
    });
  };
  if (window.YT?.Player) return crear();
  const previo = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => { previo?.(); crear(); };
  if (!document.getElementById("yt-api")) {
    const sc = document.createElement("script");
    sc.id = "yt-api"; sc.src = "https://www.youtube.com/iframe_api"; sc.onerror = () => onError?.();
    document.head.appendChild(sc);
  }
}

function nota(ctx, salida, f, inicio, dur, vol) {
  // caja de música: fundamental + armónico agudo con caída rápida
  [[1, vol], [2, vol * 0.35], [4, vol * 0.1]].forEach(([mult, v]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = f * mult;
    g.gain.setValueAtTime(0.0001, inicio);
    g.gain.exponentialRampToValueAtTime(v, inicio + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, inicio + dur);
    o.connect(g).connect(salida);
    o.start(inicio); o.stop(inicio + dur + 0.05);
  });
}

export function musicaActiva() { return !!ctx || (el && !el.paused); }

export async function iniciarMusica({ archivo = "", youtube = false } = {}) {
  // Si el reproductor de YouTube ya está listo se llama de inmediato (necesario para móviles)
  if (youtube && yt && ytListo) { yt.playVideo(); return; }
  if (archivo) {
    el = el || new Audio(archivo);
    el.loop = true;
    await el.play();
    return;
  }
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  await ctx.resume();
  const master = ctx.createGain(); master.gain.value = 0.9;
  // eco suave tipo sala
  const delay = ctx.createDelay(); delay.delayTime.value = 0.28;
  const fb = ctx.createGain(); fb.gain.value = 0.32;
  const wet = ctx.createGain(); wet.gain.value = 0.35;
  master.connect(ctx.destination);
  master.connect(delay); delay.connect(fb).connect(delay); delay.connect(wet).connect(ctx.destination);

  const { ev, largo } = construir();
  const beat = 60 / BPM;
  const ciclo = (inicio) => {
    if (!ctx) return;
    ev.forEach((e) => nota(ctx, master, e.f, inicio + e.t * beat, e.d * beat, e.v));
    const siguiente = inicio + largo * beat;
    timer = setTimeout(() => ciclo(siguiente), Math.max(0, (siguiente - ctx.currentTime - 0.5) * 1000));
  };
  ciclo(ctx.currentTime + 0.1);
}

export function detenerMusica() {
  clearTimeout(timer); timer = null;
  if (el) el.pause();
  if (yt && ytListo) yt.pauseVideo();
  if (ctx) { const c = ctx; ctx = null; c.close(); }
}
