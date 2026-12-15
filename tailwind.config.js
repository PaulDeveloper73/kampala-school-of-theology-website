/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        kst: {
          ink: '#102f31', deep: '#064b50', teal: '#08777b', gold: '#e7ad24',
          cream: '#f7f4ec', paper: '#fffefa', mist: '#eaf1ed', body: '#5c6e6d'
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif']
      },
      boxShadow: { soft: '0 18px 55px rgba(0,55,59,.10)', card: '0 12px 35px rgba(0,38,40,.09)' }
    }
  },
  plugins: []
};
