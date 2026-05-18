/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {colors: {
    primary: "#D6FF00",
    background: "#0A0A0A",
    card: "#111111",
    border: "#1F1F1F",
    textSecondary: "#9CA3AF",
  },},
  },
  plugins: [],
  extend: {
  colors: {
    primary: "#D6FF00",
  },
}
}