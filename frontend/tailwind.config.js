const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    screens: { xs: "420px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: { bg: c("bg"), acento: c("acento"), acento2: c("acento2"), oro: c("oro"), papel: c("papel"), tinta: c("tinta"), texto: c("texto"), firma: c("firma"), glow1: c("glow1"), glow2: c("glow2") },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      keyframes: {
        entrada: { from: { opacity: 0, transform: "translateY(24px)", letterSpacing: ".04em" } },
        flota: { to: { transform: "translate(6vw,5vh) scale(1.15)" } },
        marquee: { to: { transform: "translateX(-33.333%)" } },
        caer: { to: { transform: "translateY(115vh) rotate(360deg)", opacity: 0.6 } },
        brilla: { to: { transform: "translateY(20px) scale(0)", opacity: 0 } },
        aparece: { from: { opacity: 0 } },
      },
      animation: {
        entrada: "entrada 1.1s cubic-bezier(.2,.7,.2,1) both",
        flota: "flota 18s ease-in-out infinite alternate",
        marquee: "marquee 30s linear infinite",
        caer: "caer linear forwards",
        brilla: "brilla .8s forwards",
        aparece: "aparece .25s both",
      },
    },
  },
  plugins: [],
};
