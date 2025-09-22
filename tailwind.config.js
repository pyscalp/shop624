/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F59E0B', // amber-500
          light: '#FCD34D', // amber-300
          dark: '#D97706', // amber-600
        },
        secondary: {
          DEFAULT: '#FB7185', // rose-400
          light: '#FDA4AF', // rose-300
          dark: '#E11D48', // rose-600
        },
        accent: {
          DEFAULT: '#A78BFA', // purple-400
          light: '#C4B5FD', // purple-300
          dark: '#7C3AED', // purple-600
        },
        text: {
          DEFAULT: '#292524', // stone-800
          light: '#78716C', // stone-500
        },
        background: {
          DEFAULT: '#FAFAF9', // stone-50
          dark: '#1C1917', // stone-900
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Default sans-serif
        display: ['Pacifico', 'cursive'], // Example for a playful display font (if loaded via Google Fonts in index.html)
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      }
    },
  },
  plugins: [],
}