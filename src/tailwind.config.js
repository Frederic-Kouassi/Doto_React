/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",           // pour Vite
    "./src/**/*.{js,ts,jsx,tsx}" // tous tes fichiers React
  ],
  theme: {
    extend: {},

  },
  plugins: [require("daisyui")],  // active DaisyUI
}
