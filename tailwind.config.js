/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: '#16181d',
        muted: '#5b616b',
        line: '#e4e6ea',
        surface: '#f6f7f8',
        accent: { DEFAULT: '#0f766e', dark: '#115e59' },
      },
    },
  },
  plugins: [],
}
