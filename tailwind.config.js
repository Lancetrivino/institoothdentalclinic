/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Clinic palette (matches the Figma "Institooth / Color" variables)
        navy: '#0B3A45', // deep teal: buttons, dark sections, headings
        brand: '#1A7A88', // teal: accents, links, italic words
        sky: '#9FD8DC', // light aqua: soft highlights
        ice: '#E8F4F5', // pale aqua: section backgrounds
        cream: '#F5F9F9', // off-white page background
        line: '#D3E5E7', // borders and dividers
        ink: '#10262C', // body text
        muted: '#4F6B72', // secondary text
        sparkle: '#5FC4CC', // small accent icons
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1248px',
      },
      // Motion: slow, soft ease-out ("luxury" feel). Respects reduced motion in index.css.
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'none' },
        },
        settle: {
          from: { opacity: '0', transform: 'scale(1.04)' },
          to: { opacity: '1', transform: 'none' },
        },
        breathe: {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.07)' },
        },
        drop: {
          from: { opacity: '0', transform: 'translateY(-6px)' },
          to: { opacity: '1', transform: 'none' },
        },
        // Service page intro
        unmask: {
          from: { transform: 'translateY(110%)' },
          to: { transform: 'none' },
        },
        line: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        unveil: {
          from: { clipPath: 'inset(100% 0 0 0 round 32px)', transform: 'scale(1.08)' },
          to: { clipPath: 'inset(0 0 0 0 round 32px)', transform: 'none' },
        },
        slide: {
          from: { opacity: '0', transform: 'translateY(-12px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        rise: 'rise 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        settle: 'settle 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        breathe: 'breathe 8s ease-in-out infinite alternate',
        drop: 'drop 0.28s cubic-bezier(0.22, 1, 0.36, 1) both',
        unmask: 'unmask 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        line: 'line 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        unveil: 'unveil 1.6s cubic-bezier(0.65, 0, 0.35, 1) both',
        slide: 'slide 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
