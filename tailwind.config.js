 /** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B0B0B",
        accent: "#8B0000",
        textPrimary: "#FFFFFF",
      },
    },
  },
  plugins: [],
}