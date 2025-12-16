/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#240a5e", // Deep purple from screenshots
        secondary: "#5c3b99", // Lighter accent
      },
    },
  },
  plugins: [],
}
