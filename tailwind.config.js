export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        cdm: {
          purple: '#6B4B8C',
          orange: '#FF6B35',
          teal: '#00A8CC',
          green: '#2D7A3E',
          dark: '#1A1A1A',
          text: '#2B2B2B',
          light: '#F5F5F5'
        }
      },
      fontFamily: {
        display: ['Arial', 'sans-serif'],
        body: ['Arial', 'sans-serif']
      }
    }
  },
  plugins: []
}
