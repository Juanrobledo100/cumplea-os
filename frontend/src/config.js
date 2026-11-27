// ✏️ TODO lo personal se edita aquí
import foto1 from "./assets/foto1.jpg";
import foto2 from "./assets/foto2.jpg";
import foto3 from "./assets/foto3.jpg";

export const NOMBRE = "Mi amor";
export const DESDE = "2023-02-14"; // AAAA-MM-DD
export const FIRMA = "Tu novio";

export const FOTOS = [
  { src: foto1, nota: "Mi favorita", rot: -6 },
  { src: foto2, nota: "Nuestro día", rot: 3 },
  { src: foto3, nota: "Siempre contigo", rot: -2 },
];

export const CARTA = [
  "Hoy el mundo celebra que naciste, y yo celebro que te encontré.",
  "Gracias por tu risa, por tu paciencia y por hacer especial hasta lo más simple.",
  "Contigo aprendí que casa también puede ser una persona.",
  "Que este año te devuelva todo lo bonito que tú das. Te amo.",
];

export const MOTIVOS = [
  { frente: "Tu risa", detras: "Hace que cualquier mal día valga la pena." },
  { frente: "Tu forma de abrazar", detras: "Es el mejor lugar del mundo." },
  { frente: "Tu paciencia", detras: "Conmigo la necesitas más de lo que admites 😅" },
  { frente: "Tus ideas", detras: "Siempre me hacen querer ser mejor." },
  { frente: "Tu mirada", detras: "Dice todo sin decir nada." },
  { frente: "Tú", detras: "Simplemente por ser tú." },
];

export const LINEA = [
  { fecha: "El comienzo", texto: "El día que todo cambió y no lo sabíamos." },
  { fecha: "Nuestra primera salida", texto: "Nervios, risas y ganas de que no terminara." },
  { fecha: "Hoy", texto: "Más enamorado que nunca, celebrándote." },
];

export const FRASES = ["Feliz cumpleaños", "Te amo", "Eres mi lugar favorito", "Brindo por ti", "Gracias por existir"];

export const TEMAS = [
  { id: "noche", nombre: "Noche", icono: "🌙" },
  { id: "atardecer", nombre: "Atardecer", icono: "🌅" },
  { id: "primavera", nombre: "Primavera", icono: "🌸" },
];

// 🎵 Déjalo vacío para usar la melodía integrada, o pon tu canción: "/musica.mp3" (archivo en public/)
export const MUSICA_ARCHIVO = "";

// ▶️ Canción de YouTube (ID del video: lo que va después de "v=" en el enlace). Déjalo vacío para no usarla.
export const YOUTUBE_ID = "kEa0v2zLAKI";
