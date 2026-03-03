/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f3f2ee",
        clay: "#a65d47",
        earth: {
          50: "#f7f7f2",
          100: "#ebece0",
          200: "#d3d6bc",
          300: "#b5ba8f",
          400: "#969d66",
          500: "#7a824b",
          600: "#5f663a",
          700: "#484d2d",
          800: "#323521",
          900: "#1f2115",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
