/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d8ebff',
          500: '#2583ff',
          600: '#1e6ed6',
          700: '#1858ab',
        },
        ink: {
          50: '#f4f7fb',
          100: '#e7edf5',
          600: '#4f6280',
          700: '#364861',
          900: '#152033',
        },
        success: {
          100: '#dff8e9',
          700: '#1f7a48',
        },
        danger: {
          100: '#ffe6e6',
          700: '#b42929',
        },
      },
    },
  },
  plugins: [],
}
