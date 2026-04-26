/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        amber: { DEFAULT: '#BA7517', light: '#D4891E', dark: '#9A6010' },
        charcoal: { DEFAULT: '#1C1C1E', light: '#3A3A3C', muted: '#6B6B70' },
        cream: { DEFAULT: '#FAF8F4', warm: '#F5F1EB' },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
