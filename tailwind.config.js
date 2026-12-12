/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'Bricolage Grotesque', 'system-ui', 'sans-serif'],
        editorial: ['Bricolage Grotesque', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        midnight: '#080910',
        obsidian: '#0D0F1A',
        navy: '#121526',
        violet: {
          electric: '#8B5CF6',
          lavender: '#C4B5FD',
        },
        icy: '#7DD3FC',
        cyanAccent: '#22D3EE',
      },
    },
  },
  plugins: [],
};
