/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bricolage Grotesque', 'Archivo', 'system-ui', 'sans-serif'],
        serif: ['Bricolage Grotesque', 'Archivo', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'JetBrains Mono', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        paper: '#F4F1EA',
        ink: '#111827',
        oxblood: '#7A1F2B',
        signal: '#F2E205',
      },
    },
  },
  plugins: [],
};
