/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101D32",
        midnight: "#172941",
        ivory: "#F8F6F0",
        gold: "#B89B62",
        "gold-muted": "#9E8450",
        charcoal: "#292D33",
        "soft-grey": "#E9E8E4"
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", '"Times New Roman"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "sans-serif"]
      }
    }
  },
  plugins: []
};
