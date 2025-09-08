/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Enable manual dark mode via a parent class
  content: ["./src/**/*.{html,js}", "./index.html"],
  theme: {
    extend: {
      width: {
        '2/7': '28.5714286%',
        '3/7': '42.8571429%',
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
        helvetica: ["Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
}
