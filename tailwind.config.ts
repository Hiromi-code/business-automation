import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0f1117',
          accent: '#e87c3a',
          'accent-hover': '#d06a28',
          surface: '#1a1d27',
          border: '#2a2d3a',
          muted: '#6b7280',
          text: '#e2e8f0',
        },
      },
      fontFamily: {
        sans: ['var(--font-noto)', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#e2e8f0',
            a: { color: '#e87c3a' },
            h1: { color: '#ffffff' },
            h2: { color: '#ffffff' },
            h3: { color: '#ffffff' },
            h4: { color: '#ffffff' },
            strong: { color: '#ffffff' },
            code: { color: '#e87c3a' },
            blockquote: { color: '#9ca3af', borderLeftColor: '#e87c3a' },
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
