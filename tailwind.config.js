/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#020617",     // Very dark slate (unchanged)
          primary: "#10b981",  // Emerald green (main theme)
          accent: "#34d399",   // Light emerald accent (instead of purple)
        },
      },
    },
  },
  plugins: [],
}