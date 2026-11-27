import { useEffect, useMemo, useState } from "react";
import { NOMBRE, DESDE, FIRMA, FOTOS, CARTA, MOTIVOS, LINEA, FRASES, TEMAS, MUSICA_ARCHIVO, YOUTUBE_ID } from "./config.js";
import { iniciarMusica, detenerMusica, prepararYT } from "./musica.js";

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("visto")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useTiempo(desde) {
  const [ahora, setAhora] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((ahora - new Date(desde).getTime()) / 1000));
  return { días: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), min: Math.floor((s % 3600) / 60), seg: s % 60 };
}

function Lluvia({ ronda }) {
  const items = useMemo(
    () => Array.from({ length: 36 }, (_, i) => ({
      id: i, left: Math.random() * 100, delay: Math.random() * 1.4,
      size: 14 + Math.random() * 28, dur: 3 + Math.random() * 3, char: ["♥", "❀", "✦", "💖"][i % 4],
    })),
    [ronda]
  );
  if (!ronda) return null;
  return (
    <div key={ronda} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {items.map((c) => (
        <span key={c.id} className={`absolute -top-[10%] animate-caer ${c.id % 3 === 0 ? "text-oro" : "text-acento"}`}
          style={{ left: `${c.left}%`, fontSize: c.size, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s` }}>
          {c.char}
        </span>
      ))}
    </div>
  );
}

const POS = [
  "top-[2%] left-[3%] z-[1]",
  "top-[18%] right-[1%] z-[2]",
  "bottom-0 left-[20%] z-[3]",
];

export default function App() {
  const [tema, setTema] = useState("noche");
  const [carta, setCarta] = useState(false);
  const [ronda, setRonda] = useState(0);
  const [foto, setFoto] = useState(null);
  const [musica, setMusica] = useState(false);
  const [giradas, setGiradas] = useState({});
  const [ytOk, setYtOk] = useState(!!YOUTUBE_ID);
  const [mini, setMini] = useState(false);
  const tiempo = useTiempo(DESDE);
  useReveal();

  useEffect(() => { document.documentElement.dataset.tema = tema; }, [tema]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setFoto(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { document.body.style.overflow = foto ? "hidden" : ""; }, [foto]);

  // destellos con el cursor (solo dispositivos con mouse)
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const move = (e) => {
      const s = document.createElement("i");
      s.className = "destello";
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 800);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const toggleMusica = async () => {
    if (musica) { detenerMusica(); setMusica(false); return; }
    try { await iniciarMusica({ archivo: MUSICA_ARCHIVO, youtube: ytOk && !!YOUTUBE_ID }); setMusica(true); }
    catch { alert("No se pudo reproducir la música 🎶"); }
  };
  const abrirCarta = () => {
    setCarta((v) => !v);
    if (!carta) { setRonda((n) => n + 1); if (!musica) toggleMusica(); }
  };
  useEffect(() => { if (YOUTUBE_ID) prepararYT(YOUTUBE_ID, () => setYtOk(false)); return () => detenerMusica(); }, []);
  const delay = (s) => ({ transitionDelay: `${s}s` });

  return (
    <>
      {/* Fondo animado */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-bg transition-colors duration-700">
        <i className="absolute -right-[10%] -top-[15%] h-[60vmax] w-[60vmax] animate-flota rounded-full bg-glow1/40 blur-[80px]" />
        <i className="absolute -bottom-[15%] -left-[10%] h-[55vmax] w-[55vmax] animate-flota rounded-full bg-glow2/30 blur-[80px] [animation-delay:-6s]" />
        <i className="absolute left-[35%] top-[40%] h-[35vmax] w-[35vmax] animate-flota rounded-full bg-glow1/30 blur-[80px] [animation-delay:-12s]" />
      </div>
      <Lluvia ronda={ronda} />

      {/* Reproductor de YouTube (minimizable) */}
      {YOUTUBE_ID && ytOk && (
        <div className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 z-30 w-[190px] overflow-hidden rounded-xl bg-black shadow-2xl shadow-black/50 transition-transform duration-500 sm:w-[250px] ${mini ? "-translate-x-[calc(100%-2.75rem)]" : ""}`}>
          <div className="aspect-video w-full"><div id="yt-player" /></div>
          <button onClick={() => setMini((v) => !v)} aria-label={mini ? "Mostrar reproductor" : "Minimizar reproductor"}
            className="absolute right-1 top-1 h-8 w-8 rounded-full bg-black/60 text-white backdrop-blur">{mini ? "▶" : "–"}</button>
        </div>
      )}

      {/* Barra superior */}
      <nav className="pt-safe fixed right-3 top-3 z-30 flex gap-2 sm:right-5 sm:top-5">
        <div className="flex gap-1 rounded-full bg-black/20 p-1 backdrop-blur-md" role="group" aria-label="Tema">
          {TEMAS.map((t) => (
            <button key={t.id} onClick={() => setTema(t.id)} title={t.nombre} aria-label={`Tema ${t.nombre}`}
              className={`h-10 w-10 rounded-full text-lg transition hover:scale-110 ${tema === t.id ? "bg-acento text-tinta" : ""}`}>
              {t.icono}
            </button>
          ))}
        </div>
        <button onClick={toggleMusica} aria-label="Música"
          className={`h-12 w-12 rounded-full text-lg backdrop-blur-md transition hover:scale-110 ${musica ? "bg-acento text-tinta" : "bg-black/20"}`}>
          {musica ? "⏸" : "♪"}
        </button>
      </nav>

      {/* Hero */}
      <header className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-5 pb-10 pt-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-10">
        <div className="text-center lg:text-left">
          <p className="mb-3 text-base text-oro sm:text-lg">Hoy es tu día ✨</p>
          <h1 className="animate-entrada font-display text-[clamp(2.8rem,12vw,6.6rem)] font-normal leading-[0.98] tracking-tight">
            Feliz<br />cumpleaños,<br />
            <em className="font-bold text-acento">{NOMBRE}</em>
          </h1>
          <button className="btn" onClick={abrirCarta}>{carta ? "Cerrar la carta" : "Abrir mi carta para ti"}</button>
        </div>

        <div className="relative mx-auto h-[400px] w-full max-w-md xs:h-[440px] sm:h-[520px] sm:max-w-lg lg:h-[560px] lg:max-w-none">
          {FOTOS.map((f, i) => (
            <button key={i} onClick={() => setFoto(f)} aria-label={`Ver foto: ${f.nota}`}
              style={{ "--rot": `${f.rot}deg` }}
              className={`absolute w-[44%] max-w-[250px] cursor-zoom-in rounded bg-papel p-2 pb-1 text-center font-display italic text-tinta shadow-2xl shadow-black/40 transition duration-300 [transform:rotate(var(--rot))] hover:z-10 hover:[transform:rotate(0)_scale(1.07)] sm:p-3 sm:pb-2 sm:text-lg ${POS[i % 3]}`}>
              <img src={f.src} alt={f.nota} className="aspect-[4/5] w-full rounded-sm object-cover" />
              <span className="block py-2 text-sm sm:text-base">{f.nota}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Cinta */}
      <div aria-hidden="true" className="my-10 -rotate-1 scale-105 overflow-hidden bg-acento text-tinta sm:my-16">
        <div className="flex w-max animate-marquee">
          {[...FRASES, ...FRASES, ...FRASES].map((f, i) => (
            <span key={i} className="whitespace-nowrap px-5 py-2 font-display text-lg italic sm:px-7 sm:py-3 sm:text-2xl">{f} ♥</span>
          ))}
        </div>
      </div>

      {/* Carta */}
      <section className={`grid px-4 transition-[grid-template-rows] duration-700 sm:px-8 ${carta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div aria-hidden={!carta}
          className={`mx-auto w-full max-w-2xl overflow-hidden font-display text-lg leading-relaxed sm:text-2xl ${carta ? "mb-12 mt-4 rounded-md bg-papel p-6 text-tinta shadow-2xl shadow-black/40 sm:p-10" : ""}`}>
          {CARTA.map((l, i) => (
            <p key={i} style={delay(carta ? 0.35 + i * 0.35 : 0)}
              className={`mb-4 transition duration-700 ${carta ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>{l}</p>
          ))}
          <p style={delay(carta ? 0.35 + CARTA.length * 0.35 : 0)}
            className={`text-right italic text-firma transition duration-700 ${carta ? "opacity-100" : "opacity-0"}`}>— {FIRMA}</p>
        </div>
      </section>

      {/* Galería */}
      <section className="mx-auto max-w-5xl px-5 pt-16 text-center sm:px-8 sm:pt-24">
        <h2 className="titulo reveal">Nuestros momentos</h2>
        <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {FOTOS.map((f, i) => (
            <figure key={i} onClick={() => setFoto(f)} style={delay(i * 0.12)}
              className={`reveal group relative cursor-zoom-in overflow-hidden rounded-2xl shadow-xl shadow-black/30 ${i === 2 ? "xs:col-span-2 lg:col-span-1" : ""}`}>
              <img src={f.src} alt={f.nota} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-110" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-10 text-left font-display italic text-white">{f.nota}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Razones */}
      <section className="mx-auto max-w-5xl px-5 pt-16 text-center sm:px-8 sm:pt-24">
        <h2 className="titulo reveal">Por qué te quiero</h2>
        <p className="reveal -mt-4 mb-6 text-sm text-oro">Toca cada tarjeta</p>
        <div className="perspective grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3">
          {MOTIVOS.map((m, i) => (
            <div key={i} className="reveal" style={delay(i * 0.08)}>
              <button onClick={() => setGiradas((g) => ({ ...g, [i]: !g[i] }))}
                aria-label={`${m.frente}: toca para ver`}
                className={`preserve-3d relative block h-36 w-full transition duration-700 sm:h-40 ${giradas[i] ? "rotate-y-180" : ""}`}>
                <span className="backface-hidden absolute inset-0 grid place-items-center rounded-2xl bg-gradient-to-br from-acento2 to-acento p-4 font-display text-xl font-bold italic text-tinta sm:text-2xl">{m.frente}</span>
                <span className="backface-hidden rotate-y-180 absolute inset-0 grid place-items-center rounded-2xl bg-papel p-4 font-display text-base text-tinta shadow-lg sm:text-lg">{m.detras}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Historia */}
      <section className="mx-auto max-w-5xl px-5 pt-16 text-center sm:px-8 sm:pt-24">
        <h2 className="titulo reveal">Nuestra historia</h2>
        <ol className="mx-auto max-w-lg border-l-2 border-acento pl-7 text-left sm:pl-9">
          {LINEA.map((l, i) => (
            <li key={i} className="reveal relative pb-9">
              <span className="absolute -left-[2.35rem] -top-0.5 bg-bg px-0.5 text-acento sm:-left-[2.85rem]">♥</span>
              <b className="font-display text-xl font-medium text-acento2">{l.fecha}</b>
              <p className="opacity-90">{l.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contador */}
      <section className="mx-auto max-w-5xl px-5 pb-6 pt-16 text-center sm:px-8 sm:pt-24">
        <h2 className="titulo reveal">Cada segundo contigo cuenta</h2>
        <div className="reveal grid grid-cols-2 gap-6 xs:grid-cols-4 sm:gap-10">
          {Object.entries(tiempo).map(([k, v]) => (
            <div key={k}>
              <strong className="block font-display text-5xl font-normal tabular-nums leading-none text-acento sm:text-6xl lg:text-7xl">{String(v).padStart(2, "0")}</strong>
              <span className="text-sm text-oro">{k}</span>
            </div>
          ))}
        </div>
        <button className="btn" onClick={() => setRonda((n) => n + 1)}>Lanzar corazones 💖</button>
      </section>

      <footer className="px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-16 text-center text-sm opacity-60">Hecho con ♥ para ti</footer>

      {/* Visor */}
      {foto && (
        <div onClick={() => setFoto(null)} role="dialog" aria-modal="true"
          className="fixed inset-0 z-50 grid animate-aparece place-items-center bg-[#14061a]/80 p-4 backdrop-blur-md sm:p-8">
          <figure onClick={(e) => e.stopPropagation()} className="max-w-[min(92vw,640px)] rounded bg-papel p-3 pb-2 text-center font-display italic text-tinta">
            <img src={foto.src} alt={foto.nota} className="mx-auto block max-h-[72dvh] max-w-full object-contain" />
            <figcaption className="pt-2">{foto.nota}</figcaption>
          </figure>
          <button onClick={() => setFoto(null)} aria-label="Cerrar"
            className="pt-safe absolute right-4 top-4 h-11 w-11 rounded-full bg-papel text-tinta">✕</button>
        </div>
      )}
    </>
  );
}
