/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Option B, "Calm green": forest, green and pale sage, with the logo's orange
        // (500) kept for accents only. 600 is buttons, 900 is page banners.
        primary: {
          50: '#f1f6f3',
          100: '#e0ebe5',
          200: '#cfe3d9',
          300: '#a8dcc6',
          400: '#5fa48e',
          500: '#f06000',
          600: '#1f5a4c',
          700: '#184a3e',
          800: '#123a31',
          900: '#1f3d36',
        },
        secondary: {
          50: '#f8faf9',
          100: '#ecf2ef',
          200: '#dfe7e3',
          300: '#cbd5d0',
          400: '#94a09b',
          500: '#66726e',
          600: '#3c4a46',
          700: '#1f3d36',
          800: '#19322c',
          900: '#132621',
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
          50: '#f8faf9',
          100: '#ecf2ef',
          200: '#dfe7e3',
          300: '#cbd5d0',
          400: '#94a09b',
          500: '#66726e',
          600: '#515e5a',
          700: '#3c4a46',
          800: '#243f38',
          900: '#1f3d36',
        }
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
