export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      ink: '#080808',
      paper: '#cdcbca',
      crimson: '#d41514',
      stone: '#bfbdba',
      line: '#a8a5a3',
      mute: '#3f3e3d',
    },
    fontFamily: { display: ['"Space Grotesk"', '"Cairo"', 'system-ui', 'sans-serif'], sans: ['Inter', '"Cairo"', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
}
