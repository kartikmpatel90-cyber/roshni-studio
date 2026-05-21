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
        roseGold: {
          50: '#FAF0F1',
          100: '#F5E1E3',
          200: '#EEC2C7',
          300: '#E29AA3',
          400: '#D46F7C',
          500: '#B76E79', // Core Rose Gold
          600: '#AA4D5C',
          700: '#8F3D4A',
          800: '#773440',
          900: '#632F38',
        },
        blush: {
          50: '#FFF5F6',
          100: '#FFEEF0',
          200: '#FFD1DC', // Core Blush
          300: '#FFA3B8',
          400: '#F87093',
          500: '#EB4272',
        },
        maroon: {
          50: '#F9F1F2',
          100: '#F3E4E6',
          200: '#E6CCD0',
          300: '#CF9EA5',
          400: '#B46C76',
          500: '#4A0E17', // Velvet Deep Maroon
          600: '#3D0A11',
          700: '#31080E',
          800: '#24050A',
          900: '#190306',
          950: '#0D0204', // Glowing Velvet Night
        },
        cream: {
          50: '#FDFBF8',
          100: '#FDF6EC', // core cream / champagne
          200: '#F7E8D0',
          300: '#F0D4AC',
          400: '#E8BF85',
        },
        gold: {
          400: '#F3E5AB',
          500: '#D4AF37', // metallic gold
          600: '#B89228',
          700: '#91711A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'float-fast': 'float 3.5s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(3deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        }
      },
      boxShadow: {
        'glow-rose': '0 0 15px rgba(183, 110, 121, 0.4)',
        'glow-gold': '0 0 15px rgba(212, 175, 55, 0.3)',
      }
    },
  },
  plugins: [],
}
