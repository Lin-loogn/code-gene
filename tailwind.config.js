/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 童趣蓝色主题配色（参考HTML设计）
        primary: {
          DEFAULT: '#3A94E0',
          50: '#E6F3FC',
          100: '#CCE7F9',
          200: '#99CEF3',
          300: '#66B6ED',
          400: '#4DA5E6',
          500: '#3A94E0',
          600: '#2E76B3',
          700: '#235986',
          800: '#173B5A',
          900: '#0C1E2D',
        },
        secondary: {
          DEFAULT: '#6DB0E8',
          50: '#EFF7FD',
          100: '#DFEFFB',
          200: '#BFDFF7',
          300: '#9FCFF3',
          400: '#86C2ED',
          500: '#6DB0E8',
          600: '#3D92DB',
          700: '#2872B3',
          800: '#1F5585',
          900: '#153957',
        },
        accent: {
          DEFAULT: '#FF8A65',
          50: '#FFE8DF',
          100: '#FFD4C5',
          200: '#FFC0AB',
          300: '#FFAC91',
          400: '#FF9B7B',
          500: '#FF8A65',
          600: '#FF6939',
          700: '#FF480D',
          800: '#D63800',
          900: '#A32C00',
        },
        light: '#E6F0FA',
        dark: '#1A5A9C',
      },
      fontFamily: {
        kids: ['Comic Sans MS', 'Bubblegum Sans', 'cursive', 'sans-serif'],
        rounded: ['Nunito', 'Comfortaa', 'Quicksand', 'Poppins', 'system-ui', 'sans-serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 6px 20px rgba(0, 0, 0, 0.15)',
        'card-lg': '0 10px 30px rgba(0, 0, 0, 0.15)',
        'soft': '0 2px 8px rgba(58, 148, 224, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'bounce-subtle': 'bounceSubtle 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}

