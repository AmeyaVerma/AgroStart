import { fileURLToPath } from 'node:url'
import animate from 'tailwindcss-animate'

// Tailwind theme for the AgroStart site: colours, fonts and animations.
const here = fileURLToPath(new URL('.', import.meta.url)).replace(/\\/g, '/')
const hsl = (n) => `hsl(var(--${n}))`
const pair = (n) => ({ DEFAULT: hsl(n), foreground: hsl(`${n}-foreground`) })

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [`${here}index.html`, `${here}src/**/*.{js,jsx}`],
  theme: {
    extend: {
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 2px)', sm: 'calc(var(--radius) - 4px)' },
      colors: {
        background: hsl('background'), foreground: hsl('foreground'),
        card: pair('card'), popover: pair('popover'), primary: pair('primary'), secondary: pair('secondary'),
        muted: pair('muted'), accent: pair('accent'), destructive: pair('destructive'),
        border: hsl('border'), input: hsl('input'), ring: hsl('ring'),
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
      },
      animation: { 'accordion-down': 'accordion-down 0.2s ease-out', 'accordion-up': 'accordion-up 0.2s ease-out' },
    },
  },
  plugins: [animate],
}
