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
          dark: "#020617",    // Very dark slate
          primary: "#38bdf8", // Sky blue
          accent: "#818cf8",  // Indigo/Purple
        },
      },
    },
  },
  plugins: [],
}