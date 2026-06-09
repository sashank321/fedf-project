/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      colors: {
        apple: {
          blue: '#0A84FF',
          green: '#30D158',
          orange: '#FF9F0A',
          red: '#FF453A',
          purple: '#BF5AF2',
          gray: '#8E8E93',
          darkBg: '#000000',
          darkCard: 'rgba(255,255,255,0.04)',
          darkBorder: 'rgba(255,255,255,0.08)',
          secondaryText: '#A1A1AA',
          mutedText: '#71717A',
        }
      },
      borderRadius: {
        '2xl': '16px', // Buttons
        '3xl': '24px', // Cards
      },
      backdropBlur: {
        '2xl': '40px',
      },
      animation: {
        'float': 'float 12s ease-in-out infinite',
        'float-slow': 'float 18s ease-in-out 4s infinite',
        'fade-in': 'fade-in 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
        'slide-up': 'slide-up 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-20px) translateX(15px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'apple-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'apple-modal': '0 24px 64px 0 rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
