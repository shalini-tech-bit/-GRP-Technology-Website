/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        grp: {
          black: '#0B0F17',
          charcoal: '#151B26',
          darkCard: '#1E2534',
          steel: '#2A3241',
          border: '#3A4559',
          red: '#DC2626',
          redHover: '#EF4444',
          redDark: '#991B1B',
          bronze: '#D97706',
          silver: '#E5E7EB',
          textMuted: '#9CA3AF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-red': '0 0 25px rgba(220, 38, 38, 0.35)',
        'glow-steel': '0 0 25px rgba(42, 50, 65, 0.5)',
        'industrial': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
}
