/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dde8ff',
          200: '#bcd1ff',
          300: '#8eb0ff',
          400: '#5986ff',
          500: '#3563ff',
          600: '#1f46f0',
          700: '#1a37d1',
          800: '#1b31a8',
          900: '#1c2e85',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)',
      },
    },
  },
  plugins: [],
};
