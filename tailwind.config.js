/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './App.tsx',
    './index.tsx',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'p-primary': '#1F2A37',
        'p-background': '#F4EFEA',
        'p-surface': '#FCFAF8',
        'p-accent': '#C7A75D',
        'p-success': '#4A6C5C',
        'p-warning': '#BE5A5A',
        'p-text': '#4B5563',
        'p-stone': '#E7E5E4',
        'p-ink': '#111827',
        'p-champagne-soft': '#F6EFE0',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
        '3xl': '28px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(31, 42, 55, 0.04)',
        soft: '0 4px 20px -2px rgba(31, 42, 55, 0.06)',
        card: '0 1px 3px rgba(31, 42, 55, 0.04), 0 8px 24px -4px rgba(31, 42, 55, 0.06)',
        elevated: '0 20px 50px -12px rgba(31, 42, 55, 0.16), 0 4px 16px -4px rgba(31, 42, 55, 0.08)',
        glow: '0 0 20px rgba(199, 167, 93, 0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.28s ease-out both',
        fadeIn: 'fade-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
