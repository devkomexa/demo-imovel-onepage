/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#fdfcf7',
          100: '#fbf8ef',
          200: '#f4ecd7',
          300: '#ebd9b4',
          400: '#dfc18c',
          500: '#d5a867',
          600: '#c58e4e',
          700: '#a3713f',
          800: '#835936',
          900: '#6b492f',
          950: '#3d2818',
        },
      },
      animation: {
        'reveal-up': 'revealUp 1s cubic-bezier(0.77, 0, 0.175, 1) forwards',
      },
      keyframes: {
        revealUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
