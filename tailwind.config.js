/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        handwriting: ['Caveat', 'cursive'],
        serifAuthor: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        forest: '#14261F',
        forestArch: '#22332C',
        offwhite: '#F0F1EF',
        ink: '#16181A',
        crimson: '#A8264A',
        mutedInk: '#4D5255',
      },
    },
  },
  plugins: [],
};
