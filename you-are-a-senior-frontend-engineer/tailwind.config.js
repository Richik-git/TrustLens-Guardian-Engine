/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#080b18', panel: '#101426', electric: '#7c7cff' },
      boxShadow: { glow: '0 0 60px rgba(112, 95, 255, .20)' },
      animation: { 'spin-slow': 'spin 14s linear infinite' }
    }
  },
  plugins: []
}
