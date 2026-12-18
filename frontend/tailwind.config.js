export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      ink: '#100D0D',
      burgundy: '#401417',
      gold: '#C6A477',
      ivory: '#F5F1EB',
      paper: '#B8B1AD',
      crimson: '#E50914',
      stone: '#EDE9E3',
      line: '#D6CFC7',
      mute: '#554E4B',
    },
    fontFamily: { display: ['"Space Grotesk"', '"Cairo"', 'system-ui', 'sans-serif'], sans: ['Inter', '"Cairo"', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
}
