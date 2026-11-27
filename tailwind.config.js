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
        vr: {
          navy: "#061D43",
          royal: "#0D3970",
          accent: "#F9CB05",
          silver: "#C0C5CC",
          light: "#F5F7FA",
          dark: "#04122B",
        },
      },
    },
  },
  plugins: [],
};
