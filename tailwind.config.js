/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /* Paleta da loja. Os valores vêm das variáveis CSS definidas em src/index.css (.app-root),
         por isso existe UM só sítio para mudar as cores. Antes estas classes eram escritas à mão no CSS,
         o que fazia variantes como hover:bg-cream-soft e hover:text-ink não funcionarem. */
      colors: {
        cream: { DEFAULT: 'var(--bg)', soft: 'var(--bg-soft)' },
        ink: { DEFAULT: 'var(--ink)', soft: 'var(--ink-soft)' },
        primary: { DEFAULT: 'var(--primary)', dark: 'var(--primary-dark)', soft: 'var(--primary-soft)' },
        accent: { DEFAULT: 'var(--accent)', soft: 'var(--accent-soft)' },
        line: 'var(--line)',
      },
    },
  },
  plugins: [],
}
