/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C3CF0',
        'primary-dark': '#4D1FD1',
        'purple-light': '#F5F0FF',
        background: '#F8F8FC',
        text: '#1E1E1E',
        'text-secondary': '#707070',
        border: '#E9E9F4',
        success: '#34C759',
        warning: '#FFB020'
      },
      boxShadow: {
        soft: '0 18px 48px rgba(109, 72, 206, 0.12)',
        glass: '0 12px 30px rgba(109, 72, 206, 0.10)'
      },
      borderRadius: {
        card: '20px',
        button: '15px',
        dashboard: '24px'
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
