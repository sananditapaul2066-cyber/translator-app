/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm paper / deep ink base
        paper: {
          DEFAULT: '#F6F7F9',
          dim: '#ECEEF2',
        },
        ink: {
          DEFAULT: '#12161C',
          dim: '#5B6472',
          faint: '#8A93A3',
        },
        night: {
          DEFAULT: '#0D1117',
          raised: '#161B22',
          border: '#232A34',
        },
        // Bridge teal = the two languages meeting in the middle
        bridge: {
          50: '#EAFBFA',
          100: '#CFF5F3',
          300: '#6FDAD3',
          500: '#0EA5A0',
          600: '#0B8783',
          700: '#096A67',
        },
        // Signal amber = sparing highlight (recording, favorites)
        signal: {
          400: '#F7B955',
          500: '#F5A524',
          600: '#D6870F',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 22, 28, 0.04), 0 8px 24px -8px rgba(18, 22, 28, 0.10)',
        'card-dark': '0 1px 2px rgba(0,0,0,0.3), 0 12px 32px -12px rgba(0,0,0,0.6)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(0.4)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        wave1: 'wave 1s ease-in-out infinite',
        wave2: 'wave 1s ease-in-out 0.15s infinite',
        wave3: 'wave 1s ease-in-out 0.3s infinite',
        'fade-up': 'fade-up 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
