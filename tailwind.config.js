/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--primary-50)', 100: 'var(--primary-100)', 300: 'var(--primary-300)',
          500: 'var(--primary-500)', 600: 'var(--primary-600)', 700: 'var(--primary-700)',
        },
        navy: { 900: 'var(--navy-900)' },
        ink: { 600: 'var(--ink-600)' },
        surface: 'var(--surface)',
        sidebar: 'var(--sidebar)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        danger: 'var(--danger)',
      },
      fontFamily: { sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'] },
      borderRadius: { card: '1rem' },
      boxShadow: { card: '0 1px 2px rgb(11 31 75 / 0.06), 0 4px 16px rgb(29 78 216 / 0.06)' },
    },
  },
  plugins: [],
};
