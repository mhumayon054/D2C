/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif']
      },
      colors: {
        talha: {
          blue: '#2f63f4',
          blueDark: '#1f45d8',
          ink: '#070b16',
          muted: '#5d6474',
          border: '#e8edf6',
          panel: '#f7f9ff'
        }
      },
      boxShadow: {
        soft: '0 18px 55px rgba(15, 23, 42, 0.10)',
        blue: '0 20px 45px rgba(47, 99, 244, 0.22)'
      }
    }
  },
  plugins: []
};
