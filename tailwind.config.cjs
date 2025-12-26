/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#f8fafc",
        surface: "#ffffff",
        primary: "#020617",
        muted: "#475569",
        border: "#e2e8f0",
        accent: {
          DEFAULT: "#2563eb",
          hover: "#1d4ed8",
          light: "#60a5fa",
        },
        hero: {
          bg: "#020617",
          muted: "#cbd5f5",
        },
      },

      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
