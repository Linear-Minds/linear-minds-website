import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: '#ffffff', subtle: '#fafafa', muted: '#f4f4f5' },
        fg: { DEFAULT: '#0a0a0a', soft: '#3f3f46', muted: '#5f6368' },
        line: { DEFAULT: '#e8e8e8', strong: '#d4d4d8' },
        brand: { DEFAULT: '#1a6bf5', hover: '#0f5be0', soft: '#eef4ff', ink: '#0b3d91' },
        danger: '#c42b1c',
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        hand: ['var(--font-hand)', 'cursive'],
      },
      maxWidth: { page: '75rem' },
      boxShadow: {
        card: '0 1px 2px rgba(10,10,10,0.04), 0 4px 16px -4px rgba(10,10,10,0.06)',
        lift: '0 2px 4px rgba(10,10,10,0.04), 0 16px 40px -12px rgba(10,10,10,0.14)',
      },
      keyframes: {
        progress: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        rise: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        rise: 'rise 700ms cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
}

export default config
