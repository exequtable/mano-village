/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Dry Season Dust scale
        dust: {
          50: "#F7F3ED",
          100: "#EFE9E1",
          200: "#E4DBCF",
          300: "#D4C7B6",
          400: "#B8A48E",
          500: "#9A8470",
          600: "#7A6656",
          700: "#6B4E3D",
          800: "#4A372C",
          900: "#2A211C",
          950: "#1F1A16",
        },
        clay: {
          DEFAULT: "#C47B5A",
          dark: "#A66348",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        manovillage: {
          primary: "#6B4E3D",
          "primary-content": "#F7F3ED",
          secondary: "#4A372C",
          accent: "#C47B5A",
          "accent-content": "#1F1A16",
          neutral: "#1F1A16",
          "neutral-content": "#EFE9E1",
          "base-100": "#EFE9E1",
          "base-200": "#E4DBCF",
          "base-300": "#D4C7B6",
          info: "#3abff8",
          success: "#36d399",
          warning: "#fbbd23",
          error: "#f87272",
        },
      },
    ],
  },
};
