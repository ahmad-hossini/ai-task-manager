/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gallery: {
          base: '#0B0D10',
          surface: '#14181F',
          elevated: '#1D232C',
          border: '#2C3542',
          gold: '#C5A880',
          goldHover: '#D8BC95',
          muted: '#8E9AAB',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
