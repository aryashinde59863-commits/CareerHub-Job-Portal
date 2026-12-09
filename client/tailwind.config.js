/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          600: '#1d4ed8',
          700: '#1e40af',
          900: '#0f172a',
        },
      },
    },
  },
  plugins: [],
};
