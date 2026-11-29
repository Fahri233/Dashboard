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
        matcha: {
          50: '#F3F7EC',
          200: '#D4E3BC',
          400: '#A3C07A',
          500: '#8AAE5F',
          700: '#5B7A3E',
          900: '#2B3A22',
        },
        pinkAccent: {
          200: '#FBD0DE',
          400: '#F5A3BE',
          500: '#EC7FA3',
          700: '#C2527B',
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
          primaryHover: 'var(--color-primary-hover)',
          primaryText: 'var(--color-primary-text)',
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
