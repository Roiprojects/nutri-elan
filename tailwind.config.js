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
        brand: {
          ivory: '#F7EEDF',
          ivoryLight: '#FBF6EE',
          ivoryCard: '#F0E5D3',
          plum: '#35101D',
          plumDark: '#220811',
          burgundy: '#780D26',
          body: '#301C21',
          divider: 'rgba(53, 16, 29, 0.22)',
        },
        aubergine: {
          950: '#140c11',
          900: '#1e111a',
          800: '#2a1824',
          700: '#382030',
          600: '#4c2e42',
        },
        cocoa: {
          900: '#261816',
          800: '#382321',
          700: '#4d322f',
          600: '#684541',
        },
        ivory: {
          50: '#fdfbf7',
          100: '#faf6ee',
          200: '#f7eedf',
          300: '#ebdcc5',
          400: '#dfcba8',
        },
        champagne: {
          100: '#f7f1e1',
          200: '#eedfbe',
          300: '#e3cc98',
          400: '#d7b872',
          500: '#c59f4e',
          600: '#a88236',
        },
        elan: {
          blue: '#1b4d89',
          green: '#2d6a4f',
          amber: '#d97706',
          orange: '#d9531e',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
