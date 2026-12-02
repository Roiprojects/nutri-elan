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
        oat: {
          50: '#FDFBF8',
          100: '#FAF7F2',
          200: '#F2ECE1',
          300: '#E5DCCB',
          400: '#D3C5AE',
        },
        forest: {
          50: '#EEF5F0',
          100: '#D6E7DC',
          600: '#275942',
          700: '#1D4735',
          800: '#163829',
          900: '#112B20',
          950: '#0B1D15',
        },
        terracotta: {
          50: '#FDF3EE',
          100: '#FAE3D7',
          400: '#DF7A4E',
          500: '#C2592B',
          600: '#A6471E',
          700: '#843615',
        },
        harvest: {
          100: '#FBF2DC',
          300: '#E8C57B',
          400: '#D49A3A',
          500: '#B87E22',
          600: '#946214',
        },
        espresso: {
          900: '#1E1916',
          950: '#14110F',
        },
        // Remapped semantic tokens so all subpages inherit the redesigned palette seamlessly
        brand: {
          ivory: '#FAF7F2',
          ivoryLight: '#FDFBF8',
          ivoryCard: '#F2ECE1',
          plum: '#143326',
          plumDark: '#0B1D15',
          burgundy: '#C2592B',
          body: '#231F1D',
          divider: 'rgba(20, 51, 38, 0.14)',
        },
        aubergine: {
          950: '#143326',
          900: '#1A3F2F',
          800: '#2E493C',
          700: '#495E53',
          600: '#6B7A72',
        },
        ivory: {
          50: '#FAF7F2',
          100: '#F5F0E7',
          200: '#EDE5D7',
          300: '#DFD4C2',
          400: '#CBBCA5',
        },
        champagne: {
          100: '#FBF2DC',
          200: '#F3E0B5',
          300: '#E8C57B',
          400: '#D49A3A',
          500: '#C2592B',
          600: '#A6471E',
        },
        elan: {
          blue: '#1B4D89',
          green: '#236B48',
          amber: '#D49A3A',
          orange: '#C2592B',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 32s linear infinite',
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
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
