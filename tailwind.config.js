/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        firebase: {
          orange: '#FF6D00',
          yellow: '#FFA000',
          amber: '#FFCA28',
          dark: '#1a1a2e',
          darker: '#16213e',
          panel: '#0f3460',
          surface: '#1e2a3a',
          card: '#243447',
        }
      },
      fontFamily: {
        sans: ['Google Sans', 'Roboto', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
