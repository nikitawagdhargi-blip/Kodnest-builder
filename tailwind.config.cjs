module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'prp-bg': '#F7F6F3',
        'prp-text': '#111111',
        'prp-accent': '#8B0000',
        'prp-primary': 'hsl(245, 58%, 51%)',
        'prp-success': '#6B8E23',
        'prp-warning': '#C68600'
      },
      spacing: {
        8: '8px',
        16: '16px',
        24: '24px',
        40: '40px',
        64: '64px'
      },
      borderRadius: {
        DEFAULT: '8px'
      }
    }
  },
  plugins: [],
}
