/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0455A4',
          100: '#F7F8FC',
        },
        secondary:{
          DEFAULT: '#A7AAB3',
          100: '#DADBE0',
          200:'232B41'
        },


      },
    },
  },
  plugins: [],
}

