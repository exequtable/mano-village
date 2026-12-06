/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#faf6f1',
          100: '#f0e6d8',
          200: '#e0c9b0',
          300: '#c9a47e',
          400: '#b08a5e',
          500: '#96734a',
          600: '#7a5c3c',
          700: '#634a33',
          800: '#523e2d',
          900: '#453427',
          950: '#2c2118',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        manovillage: {
          primary: '#8B6914',
          'primary-content': '#faf6f1',
          secondary: '#5c4033',
          accent: '#c9a47e',
          neutral: '#3d3229',
          'neutral-content': '#f0e6d8',
          'base-100': '#faf6f1',
          'base-200': '#f3ebe0',
          'base-300': '#e8d9c5',
          info: '#3abff8',
          success: '#36d399',
          warning: '#fbbd23',
          error: '#f87272',
        },
      },
    ],
  },
};