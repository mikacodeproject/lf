/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1F7A3A',
        primaryDark: '#15582B',
        darkBg: '#0b0f0b'
      },
      boxShadow: {
        soft: '0 10px 25px rgba(0,0,0,0.25)'
      },
      borderRadius: {
        '2xl': '1.25rem'
      },
      fontFamily: {
        naskh: ['"Noto Naskh Arabic"', 'Scheherazade', 'serif']
      }
    },
  },
  plugins: [],
}
