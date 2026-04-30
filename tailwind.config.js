/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app.js"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fffceb",
          100: "#fff4c6",
          200: "#ffe98a",
          300: "#ffdb4f",
          400: "#facc15",
          500: "#eab308",
          600: "#ca8a04",
        },
        ink: "#080808",
        shell: "#101010",
        edge: "#232323",
      },
      boxShadow: {
        panel: "0 24px 80px rgba(0,0,0,0.35)",
        glow: "0 0 0 1px rgba(250,204,21,0.14), 0 16px 48px rgba(0,0,0,0.28)",
      },
    },
  },
  plugins: [],
};
