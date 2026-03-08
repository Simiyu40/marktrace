import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B2A4A',
          50: '#E8EBF0',
          100: '#D1D7E1',
          200: '#A3AFBF',
          300: '#75879D',
          400: '#475F7B',
          500: '#1B2A4A',
          600: '#16223C',
          700: '#11192E',
          800: '#0C1020',
          900: '#060812',
        },
        maroon: {
          DEFAULT: '#8B1A1A',
          50: '#F5E6E6',
          100: '#EBCDCD',
          200: '#D79B9B',
          300: '#C36969',
          400: '#AF3737',
          500: '#8B1A1A',
          600: '#6E1515',
          700: '#511010',
          800: '#340B0B',
          900: '#170505',
        },
        gold: {
          DEFAULT: '#C9A84C',
          50: '#FBF8EC',
          100: '#F7F1D9',
          200: '#EFE3B3',
          300: '#E7D58D',
          400: '#DFC767',
          500: '#C9A84C',
          600: '#A0872C',
          700: '#776621',
          800: '#4E4416',
          900: '#25220B',
        },
        cream: {
          DEFAULT: '#FFF8F0',
          50: '#FFFFFF',
          100: '#FFFDFB',
          200: '#FFFBF6',
          300: '#FFF8F0',
          400: '#FFF5EA',
          500: '#FFF2E4',
          600: '#FFEFD9',
          700: '#FFE5C4',
          800: '#FFDCAF',
          900: '#FFD29A',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
