/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        palette: {
          primary: '#337357',
          secondary: '#6D9F71',
          accent: '#E27396',
          softAccent: '#EA9AB2',
          panelHighlight: '#FFDBE5',
          darkBase: '#1B2A22',
        },
        theme: {
          base: 'var(--color-base)',
          surface: 'var(--color-surface)',
          surface2: 'var(--color-surface-2)',
          border: 'var(--color-border)',
          borderSubtle: 'var(--color-border-subtle)',
          text: 'var(--color-text)',
          textMuted: 'var(--color-text-muted)',
          textSubtle: 'var(--color-text-subtle)',
          primary: 'var(--color-primary)',
          secondary: 'var(--color-secondary)',
          accent: 'var(--color-accent)',
          softAccent: 'var(--color-soft-accent)',
          focusRing: 'var(--color-focus-ring)',
        },
        semantic: {
          riskHigh: '#E5484D',
          riskMedium: '#F5A524',
          riskLow: '#3FB68B',
          statusPending: '#E5484D',
          statusProcess: '#6C8CF5',
          statusDone: '#3FB68B',
        },
      },
      borderRadius: {
        'lg': '8px',
        'xl': '12px',
        '2xl': '12px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
