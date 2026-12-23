export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      ink: '#000000',
      white: '#FFFFFF',
      crimson: '#BF1B2C',
      mute: '#5A5A5A',
      light: '#F3F3F3',
    },
    fontFamily: {
      display: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      sans: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
    },
  } },
  plugins: [],
}
