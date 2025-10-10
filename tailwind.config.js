// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#3b82f6', // Or whatever color code you want
        }
      }
    },
  },
  plugins: [],
}
