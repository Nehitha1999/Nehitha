/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05070f',
          900: '#080b16',
          800: '#0d1120',
          700: '#141a2e',
        },
        brand: {
          50: '#ecfbff',
          100: '#d3f4ff',
          200: '#a8e8ff',
          300: '#6dd6ff',
          400: '#2bbcf2',
          500: '#0aa0d6',
          600: '#0a80ac',
          700: '#0c6689',
          800: '#115372',
          900: '#13465f',
        },
        accent: {
          400: '#34e0c8',
          500: '#14c8a8',
          600: '#0aa890',
        },
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(43, 188, 242, 0.45)',
        'glow-lg': '0 0 100px -20px rgba(43, 188, 242, 0.55)',
        card: '0 10px 40px -12px rgba(0,0,0,0.55)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        floatySm: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(6%, -4%) scale(1.08)' },
          '66%': { transform: 'translate(-5%, 5%) scale(0.96)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        spinSlow: {
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        floatySm: 'floatySm 5s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        shimmer: 'shimmer 2.5s infinite',
        spinSlow: 'spinSlow 22s linear infinite',
      },
    },
  },
  plugins: [],
};
