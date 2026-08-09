/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: '#1E1B2E',
        canvas: '#FAFAFC',
        surface: '#FFFFFF',
        line: '#E9E7F3',
        muted: '#8B87A3',
        indigo: {
          50: '#EEF0FF',
          100: '#E0E3FF',
          200: '#C7CBFC',
          400: '#7C82F0',
          500: '#6366F1',
          600: '#4F52D8',
          700: '#4042B0',
        },
        violet: {
          50: '#F5F1FF',
          100: '#EBE3FE',
          400: '#B29DF7',
          500: '#A78BFA',
          600: '#8B6EE8',
        },
        teal: {
          50: '#EDFBF8',
          100: '#D2F5EE',
          500: '#14B8A6',
          600: '#0F9C8C',
        },
        amber: {
          50: '#FFF8ED',
          400: '#F5A94E',
          500: '#F0932B',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(30, 27, 46, 0.04), 0 4px 16px rgba(30, 27, 46, 0.06)',
        lift: '0 8px 24px rgba(99, 102, 241, 0.14)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
