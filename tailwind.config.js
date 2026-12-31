/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // From the logo: charcoal, orange and a warm white.
        // 500 is the logo's exact orange, for accents only: white text on it is hard
        // to read. Buttons use 600. 900 is the charcoal used for page banners.
        primary: {
          50: '#f7f4f1',
          100: '#f4e9e1',
          200: '#f3ddd0',
          300: '#ffb48a',
          400: '#f98b4a',
          500: '#f06000',
          600: '#c24e00',
          700: '#a34200',
          800: '#7f3400',
          900: '#2b2b2b',
        },
        secondary: {
          50: '#faf8f6',
          100: '#f0edea',
          200: '#e5e1dd',
          300: '#d3cec9',
          400: '#9b9691',
          500: '#6b6763',
          600: '#454340',
          700: '#2b2b2b',
          800: '#242424',
          900: '#1c1c1c',
        },
        accent: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        success: {
          50: '#edfcf2',
          100: '#d4f7e0',
          200: '#aaefcc',
          300: '#72e0b1',
          400: '#3fc993',
          500: '#1eac77',
          600: '#138c61',
          700: '#127050',
          800: '#125941',
          900: '#114a38',
        },
        warning: {
          50: '#fff9eb',
          100: '#ffefc6',
          200: '#ffe099',
          300: '#ffca5f',
          400: '#ffb02e',
          500: '#ff9405',
          600: '#e17000',
          700: '#bb4e05',
          800: '#983d0b',
          900: '#7c330d',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        gray: {
          50: '#faf8f6',
          100: '#f0edea',
          200: '#e5e1dd',
          300: '#d3cec9',
          400: '#9b9691',
          500: '#6b6763',
          600: '#57534f',
          700: '#454340',
          800: '#333230',
          900: '#2b2b2b',
        }
      },
      // Orange text sits one step darker than orange buttons, so small links stay
      // readable on the warm white backgrounds.
      textColor: {
        primary: { 600: '#a34200', 700: '#8f3a00' },
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
    // Essential for Blog & Contact Forms to render correctly
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}
