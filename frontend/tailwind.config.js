export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: '#1a1a1a', paper: '#f3f3f1', stone: '#e8e8e4', line: '#d9d9d4', mute: '#5c5c58' },
    fontFamily: { display: ['"Space Grotesk"', '"Cairo"', 'system-ui', 'sans-serif'], sans: ['Inter', '"Cairo"', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
}
