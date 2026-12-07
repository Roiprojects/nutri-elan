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
        // Exact sampled palette from nutrielan.com, refined for luxury clarity
        cobalt: {
          50: '#F2F8FD',
          100: '#E3F1FC',
          200: '#C5E1F8',
          400: '#3D78C9',
          600: '#1452A3',
          700: '#0C458F',
          800: '#083269',
          900: '#0A2652',
          950: '#061836',
        },
        skyice: {
          50: '#F6FAFD',
          100: '#EEF6FC',
          200: '#DEEEFB',
          300: '#C4E1F7',
        },
        mint: {
          50: '#F1FAF7',
          100: '#E1F4ED',
          200: '#C3E6DA',
          300: '#A3D1C2',
          400: '#7FBBA7',
          600: '#2E7D61',
        },
        butter: {
          50: '#FFFBF2',
          100: '#FEF4DF',
          200: '#FDE7BA',
          300: '#F9D68A',
        },
        ink: {
          950: '#0B1A30',
          900: '#0F223D',
          700: '#2D415B',
          500: '#4A5B72',
          400: '#6D7D92',
        },
        // Remapped semantic tokens so all 22 subpages inherit the exact nutrielan.com identity
        oat: {
          50: '#FFFFFF',
          100: '#F7FAFD',
          200: '#EEF5FC',
          300: '#DAE8F6',
          400: '#BFD7EF',
        },
        forest: {
          50: '#EEF6FC',
          100: '#DEEEFB',
          600: '#1958B0',
          700: '#1452A3',
          800: '#0C458F',
          900: '#0A2B5C',
          950: '#071E42',
        },
        terracotta: {
          50: '#FFF8EB',
          100: '#FEF0D1',
          400: '#E59A2E',
          500: '#0C458F',
          600: '#083269',
          700: '#06244D',
        },
        harvest: {
          100: '#FEF4DF',
          300: '#F7D081',
          400: '#E59A2E',
          500: '#C87F19',
          600: '#9F610D',
        },
        espresso: {
          900: '#0D2954',
          950: '#071B3A',
        },
        brand: {
          ivory: '#FFFFFF',
          ivoryLight: '#F6FAFD',
          ivoryCard: '#EEF6FC',
          plum: '#0C458F',
          plumDark: '#071E42',
          burgundy: '#1452A3',
          body: '#0F223D',
          divider: 'rgba(12, 69, 143, 0.14)',
        },
        aubergine: {
          950: '#0C458F',
          900: '#0F223D',
          800: '#2D415B',
          700: '#4A5B72',
          600: '#6D7D92',
        },
        ivory: {
          50: '#FFFFFF',
          100: '#F5F9FD',
          200: '#E8F2FA',
          300: '#D4E5F5',
          400: '#B8D4EE',
        },
        champagne: {
          100: '#FEF4DF',
          200: '#FDE7BA',
          300: '#F7D081',
          400: '#E59A2E',
          500: '#0C458F',
          600: '#083269',
        },
        elan: {
          blue: '#0C458F',
          green: '#2E9E52',
          amber: '#E59A2E',
          orange: '#D97724',
        },
      },
      fontFamily: {
        serif: ['Poppins', 'DM Sans', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['DM Sans', 'Poppins', 'system-ui', 'sans-serif'],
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
