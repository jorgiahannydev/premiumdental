/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          DEFAULT: '#5B2D8E',
          light: '#7B4DB3',
          dark: '#3D1A6E',
        },
        teal: {
          DEFAULT: '#4BAF9A',
          light: '#6DC9B5',
          dark: '#2E8A77',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E8BF45',
          dark: '#A07D10',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
    },
  },
  plugins: [],
}
