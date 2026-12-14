/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#080808',
          secondaire: '#121212',
        },
        surface: '#1A1A1A',
        or: {
          DEFAULT: '#D4AF37',
          secondaire: '#B89645',
        },
        blanc: '#F5F5F5',
        gris: '#999999',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Georgia"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backgroundImage: {
        'or-degrade': 'linear-gradient(135deg, #D4AF37 0%, #B89645 55%, #8F7327 100%)',
        'or-voile': 'linear-gradient(135deg, rgba(212,175,55,0.14) 0%, rgba(212,175,55,0.02) 70%)',
        'surface-voile': 'linear-gradient(180deg, #1A1A1A 0%, #121212 100%)',
      },
      boxShadow: {
        or: '0 0 0 1px rgba(212,175,55,0.28), 0 12px 32px -18px rgba(212,175,55,0.55)',
        carte: '0 10px 28px -20px rgba(0,0,0,0.9)',
      },
      transitionTimingFunction: {
        doux: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fondu: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulsation: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        fondu: 'fondu 320ms cubic-bezier(0.22, 1, 0.36, 1) both',
        pulsation: 'pulsation 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
