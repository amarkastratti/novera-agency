/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#0a0a0f',
        charcoal: '#141419',
        slate: '#1e1e26',
        graphite: '#2a2a35',
        steel: '#3d3d4a',
        gold: '#c9a962',
        'gold-light': '#e0c98a',
        coral: '#e07a5f',
        'coral-light': '#f4a261',
        cream: '#faf8f5',
        ivory: '#f5f2ed',
        sand: '#e8e4dc',
        'warm-gray': '#9a9590',
      },
    },
  },
  plugins: [],
};
