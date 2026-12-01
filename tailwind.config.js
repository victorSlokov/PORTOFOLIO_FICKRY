/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./anchor/**/*.html",
    "./**/*.js",
    "!./node_modules/**",
    "!./dist/**",
  ],
  theme: {
    extend: {
      fontFamily: {
        vam: ['"DancingVampyrish"', 'sans-serif'],
        broken: ['"BROKEN15"', 'sans-serif'],
        clash: ['"clash"', 'sans-serif'],
        bd_hiragana_kuro: ['"hiragana"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};