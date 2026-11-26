import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E0F7F6',
          100: '#B2EBF0',
          200: '#80DEEA',
          300: '#4DD0E1',
          400: '#26C6DA',
          500: '#00BCD4',
          600: '#00ACC1',
          700: '#0097A7',
          800: '#00838F',
          900: '#00695C',
        },
        brand: {
          100: '#2D8C85', // #10847E approx
          200: '#0E7673', // Primary brand color
          300: '#0D6663',
          800: '#083D3B',
          900: '#062D2C',
        },
      },
    },
  },
  plugins: [],
}

export default config
