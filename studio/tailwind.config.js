/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yt: {
          black: '#0f0f0f',
          dark: '#212121',
          gray: '#272727',
          light: '#aaaaaa',
          red: '#cc0000',
        }
      }
    },
  },
  plugins: [],
}