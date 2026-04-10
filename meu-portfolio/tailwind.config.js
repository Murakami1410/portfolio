export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { gold:'#c2b180', dark:'#2c2c2c', cream:'#e3e1db', forest:'#3d5a47' },
      fontFamily: {
        cursive: ['"Pinyon Script"', 'cursive'],
        serif:['"DM Serif Display"','Georgia','serif'],
        mono:['"DM Mono"','monospace'],
        display:['Bebas Neue','sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
