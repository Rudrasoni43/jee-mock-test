/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0B0B0E',
          50: '#252530',
          100: '#1c1c24',
          200: '#16161d',
          300: '#121217',
          base: '#0B0B0E',
          card: 'rgba(18, 18, 23, 0.75)',
        },
        champagne: {
          light: '#F5E6A3',
          DEFAULT: '#D4AF37',
          dark: '#B38F24',
          subtle: 'rgba(212, 175, 55, 0.12)',
        },
        editorial: {
          white: '#F5F5F7',
          muted: '#9E9EA8',
          border: 'rgba(255, 255, 255, 0.08)',
          cardBg: 'rgba(255, 255, 255, 0.03)',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 35px -5px rgba(212, 175, 55, 0.25)',
        'glow-sm': '0 0 15px -3px rgba(212, 175, 55, 0.2)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
