/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.tsx', './App.tsx', './components/**/*.{ts,tsx}', './routes/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        brand: '#267C3C',
        'brand-dark': '#1a5629',
        'brand-soft': '#D8E9DF',
        accent: '#B45309',
        'accent-hover': '#92400E',
        surface: '#ECE7DF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
