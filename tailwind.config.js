/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.tsx', './App.tsx', './components/**/*.{ts,tsx}', './routes/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        brand: '#267C3C',
        'brand-dark': '#1A5629',
        'brand-soft': '#D8E9DF',
        accent: '#B45309',
        'accent-hover': '#92400E',
        surface: '#ECE7DF',
        ink: '#14251A',
        line: '#E5E1DA',
        body: '#4B5563',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};