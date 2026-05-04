import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lav: {
          900: '#3D2B6B',
          800: '#4F3A85',
          700: '#6B4FA0',
          600: '#7E63B2',
          500: '#9B7FCC',
          400: '#B09AD9',
          300: '#C4B5E8',
          200: '#D5C9F0',
          100: '#EDE8F7',
          50: '#F5F0FC',
        },
        cream: '#FAF7F2',
        warm: '#F3EEE7',
        stone: '#8B8070',
        botanical: '#7D9B6A',
        gold: '#C9A96E',
        charcoal: '#2D2D2D',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        heading: ['var(--font-heading)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        label: ['var(--font-label)', 'system-ui', 'sans-serif'],
        note: ['var(--font-note)', 'Georgia', 'serif'],
      },
      spacing: {
        section: '80px',
        'section-md': '48px',
        'section-sm': '32px',
        gutter: '80px',
        'gutter-sm': '24px',
      },
      maxWidth: {
        container: '1280px',
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
