/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#030014", 
        secondary: "#b4b0cd", 
        tertiary: "#0f0c29", 
        accentPurple: "#8b5cf6", 
        accentBlue: "#3b82f6", 
        darkCard: "rgba(10, 6, 30, 0.4)", 
      },
      boxShadow: {
        glow: "0 0 20px rgba(139, 92, 246, 0.15)",
        card: "0px 20px 50px rgba(0, 0, 0, 0.3)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Outfit", "sans-serif"],
      }
    },
  },
  plugins: [],
}
