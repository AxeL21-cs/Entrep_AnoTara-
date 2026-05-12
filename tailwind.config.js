/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ust: {
          gold: '#f7bf16',
          goldDark: '#d89c05',
          black: '#080705',
          cream: '#fff7e8',
          paper: '#fffcf4',
          brown: '#7c5b35',
          muted: '#766b5f',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        phone: '0 40px 120px rgba(8, 7, 5, 0.36), 0 18px 42px rgba(90, 58, 9, 0.18)',
        soft: '0 16px 42px rgba(63, 46, 20, 0.12)',
        lift: '0 12px 30px rgba(8, 7, 5, 0.14)',
      },
    },
  },
  plugins: [],
}
