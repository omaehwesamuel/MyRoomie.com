/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Classic emerald + brass palette (formerly purple theme).
        // Key names kept stable so existing className strings across the app don't break.
        primary: '#0E3B2E',
        'primary-dark': '#092A21',
        gold: '#B8912F',
        'gold-light': '#E8C767',
        tint: '#F5EFDD',
        background: '#FAF7F0',
        text: '#241F17',
        'text-secondary': '#8A8070',
        border: '#EAE3D3',
        success: '#2F7D5B',
        warning: '#C08A2E'
      },
      boxShadow: {
        soft: '0 1px 2px rgba(36,31,23,0.06), 0 10px 20px rgba(36,31,23,0.07), 0 24px 48px rgba(14,59,46,0.10)',
        glass: '0 12px 30px rgba(14,59,46,0.12)',
        lift: '0 2px 4px rgba(36,31,23,0.08), 0 18px 30px rgba(36,31,23,0.10), 0 34px 64px rgba(14,59,46,0.18)',
        emboss: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 22px rgba(184,145,47,0.35)',
        'emboss-dark': 'inset 0 1px 0 rgba(255,255,255,0.08), 0 16px 32px rgba(9,42,33,0.4)'
      },
      borderRadius: {
        card: '20px',
        button: '15px',
        dashboard: '24px'
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        serif: ['Fraunces', 'serif']
      }
    }
  },
  plugins: []
};
