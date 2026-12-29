/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#10243A',
          50: '#E8EEF5',
          100: '#C9D6E8',
          800: '#10243A',
          900: '#0B1A2B',
        },
        teal: {
          DEFAULT: '#0F9D8A',
          50: '#E6F7F4',
          100: '#BFEDE7',
          400: '#2EBCA7',
          500: '#0F9D8A',
          600: '#0B7F6F',
          700: '#08685B',
        },
        soft: '#F5F7FA',
        muted: '#667085',
        ink: '#17212B',
        amber: '#D99024',
        danger: '#C53B3B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(16,36,58,0.06), 0 4px 16px rgba(16,36,58,0.04)',
        'card-hover': '0 4px 12px rgba(16,36,58,0.10), 0 8px 24px rgba(16,36,58,0.06)',
      },
      borderRadius: {
        '2xl': '16px',
      }
    },
  },
  plugins: [],
}
