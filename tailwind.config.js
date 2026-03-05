/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        court: {
          dark: '#0d0618',
          darker: '#08030f',
          purple: '#7C3AED',
          'purple-light': '#8B5CF6',
          green: '#16A34A',
          'green-dark': '#15803D',
        },
      },
      fontFamily: {
        condensed: ["'Barlow Condensed'", "'Arial Narrow'", 'sans-serif'],
        sans: ["'Inter'", 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
