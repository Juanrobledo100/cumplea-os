# 💖 Web de cumpleaños (React + Vite + Tailwind CSS)

## Usar
    npm install
    npm run dev       # desarrollo
    npm run build     # producción (carpeta dist/)

## Personalizar
- **Fotos**: reemplaza `src/assets/foto1.jpg`, `foto2.jpg`, `foto3.jpg` (mismo nombre).
  Si son png/webp, cambia la extensión en `src/config.js`.
- **Textos, nombre, fecha, carta, razones y línea de tiempo**: `src/config.js`
- **Música**: ya incluye una melodía de caja de música (Cumpleaños feliz + arpegio romántico) generada en el navegador. Botón ♪ arriba a la derecha; también suena al abrir la carta.
  Para usar tu propia canción: ponla en `public/musica.mp3` y en `src/config.js` cambia `MUSICA_ARCHIVO = "/musica.mp3"`.
- **Colores / temas**: variables al inicio de `src/index.css` (y `tailwind.config.js`) (Noche, Atardecer, Primavera).

## Publicar gratis
Sube la carpeta a Netlify, Vercel o GitHub Pages (build: `npm run build`, salida: `dist`).

## Canción de YouTube
`src/config.js` → `YOUTUBE_ID` (la parte del enlace después de `v=`). Se muestra un mini reproductor abajo a la izquierda (minimizable).
Si el video no permite incrustarse o no carga, se usa la melodía integrada automáticamente. Para quitarlo: `YOUTUBE_ID = ""`.
