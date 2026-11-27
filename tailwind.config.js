/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        register: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          400: '#38BDF8',
          500: '#00A3E0', // Biru Muda terang khas logo REGISTER
          600: '#0088CC',
          700: '#006699',
          800: '#004466',
        },
      }
    },
  },
  plugins: [],
}