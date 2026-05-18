/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
        brand: {
          DEFAULT: '#7C3AED',
          light: '#A78BFA',
          dark: '#5B21B6',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1C1C1E',
          secondary: '#F5F5F5',
          'secondary-dark': '#2C2C2E',
        },
        text: {
          primary: '#1C1C1E',
          secondary: '#6B7280',
          'primary-dark': '#FFFFFF',
          'secondary-dark': '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'System'],
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
      },
    },
  },
  plugins: [],
};
