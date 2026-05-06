/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,ts,tsx,jsx}',
    './src/**/*.{js,ts,tsx,jsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
        medium: ['TajawalMedium', 'sans-serif'],
        bold: ['TajawalBold', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
