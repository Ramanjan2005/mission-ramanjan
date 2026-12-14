/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        spaceblack: '#080304',
        crimson: {
          dark: '#240609',
          blood: '#570B12',
          petrova: '#941522',
          astrophage: '#D62935',
          infrared: '#FF5148',
          warm: '#FF8B70',
        },
      },
    },
  },
  plugins: [],
};
