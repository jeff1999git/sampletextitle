import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDF9EC',
          100: '#FBF2C9',
          200: '#F7E490',
          300: '#F0CC4E',
          400: '#E8B92A',
          500: '#D4AF37',
          600: '#C9A84C',
          700: '#B8960C',
          800: '#8B6914',
          900: '#6B4F10',
        },
        maroon: {
          50: '#FDF2F2',
          100: '#FCE0E0',
          200: '#F9BFBF',
          300: '#F38E8E',
          400: '#E85353',
          500: '#8B1A1A',
          600: '#6B1A1A',
          700: '#4A0A0A',
          800: '#3A0808',
          900: '#2A0505',
        },
        cream: {
          50: '#FEFCF8',
          100: '#FDF8F0',
          200: '#F9EDD8',
          300: '#F5E0BB',
          400: '#EDD09A',
          500: '#E4BD78',
          600: '#D4A96A',
          700: '#C9B896',
        },
        luxury: {
          dark: '#0A0A0A',
          darker: '#050505',
          card: '#111111',
          surface: '#161616',
          border: '#1E1E1E',
          text: '#E8E0D0',
          muted: '#6B6459',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        shimmer: 'shimmer 2.5s infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 2s',
        'scroll-left': 'scrollLeft 40s linear infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-15px) rotate(1deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        scrollLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 175, 55, 0)' },
          '50%': { boxShadow: '0 0 20px 4px rgba(212, 175, 55, 0.3)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
