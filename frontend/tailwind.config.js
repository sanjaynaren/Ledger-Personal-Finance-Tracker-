/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ledger: {
          50: "#f4f6f4",
          100: "#e4e9e3",
          200: "#c8d3c5",
          300: "#a1b39c",
          400: "#748c6d",
          500: "#4f6b4a",
          600: "#3a5238",
          700: "#2f4130",
          800: "#1f2b20",
          900: "#141d17",
          950: "#0b120c",
        },
        brass: {
          400: "#d4af6a",
          500: "#c19a4e",
          600: "#a67c3d",
        },
        ink: "#1a1f1c",
        paper: "#faf8f3",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
