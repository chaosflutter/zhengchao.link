const defaultTheme = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './(components|constant|layouts|pages)/**/*.(ts|tsx)',
    './data/(blog|posts|snippets|authors)/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      spacing: {
        '9/16': '56.25%',
      },
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'PingFang SC',
          'Hiragino Sans GB',
          'Noto Sans SC',
          ...defaultTheme.fontFamily.sans,
        ],
        pixel: ['Silkscreen', 'JetBrains Mono', 'monospace'],
        editorial: [
          'Newsreader',
          'Noto Serif SC',
          'Songti SC',
          'Georgia',
          'serif',
        ],
        mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
      },
      colors: {
        bc: {
          night: '#14171E',
          paper: '#F7F5EE',
          'paper-deep': '#EFECE2',
          'ink-light': '#F4F1E8',
          'ink-dark': '#161922',
          body: '#242833',
          muted: '#5E6270',
          gold: '#F2BE42',
          'gold-shade': '#B5811E',
          'gold-light': '#FCE08B',
          brick: '#C44D32',
        },
        primary: colors.amber,
        gray: colors.stone,
        dark: '#14171E',
        code: {
          green: '#9BD68B',
          yellow: '#F2BE42',
          purple: '#D2B3FF',
          red: '#E87A5D',
          blue: '#8ECAE6',
          white: '#F4F1E8',
        },
        spotify: '#1DB954',
        twitter: '#1da1f2',
        facebook: '#1877f2',
      },
      width: {
        4.5: '1.125rem',
        5.5: '1.375rem',
      },
      height: {
        4.5: '1.125rem',
        5.5: '1.375rem',
      },
      cursor: {
        'zoom-in': 'zoom-in',
        'zoom-out': 'zoom-out',
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#242833',
            maxWidth: '68ch',
            lineHeight: '1.9',
            a: {
              color: '#B84026',
              textDecorationColor: 'rgba(196, 77, 50, 0.35)',
              textUnderlineOffset: '3px',
              '&:hover': {
                color: '#161922',
                textDecorationColor: '#161922',
              },
              code: { color: '#B84026' },
            },
            h1: {
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: '#161922',
            },
            h2: {
              fontWeight: '700',
              letterSpacing: '-0.015em',
              color: '#161922',
              marginTop: '2.2em',
              marginBottom: '0.8em',
            },
            h3: {
              fontWeight: '600',
              color: '#161922',
              marginTop: '1.8em',
            },
            'h4,h5,h6': {
              color: '#161922',
              fontWeight: '600',
            },
            code: {
              color: '#161922',
              backgroundColor: '#EAE6D9',
              paddingLeft: '5px',
              paddingRight: '5px',
              paddingTop: '2px',
              paddingBottom: '2px',
              borderRadius: '2px',
              fontWeight: '500',
            },
            'code::before': {
              content: 'none',
            },
            'code::after': {
              content: 'none',
            },
            hr: {
              borderColor: 'rgba(22, 25, 34, 0.16)',
              borderStyle: 'dashed',
            },
            strong: {
              color: '#161922',
              fontWeight: '600',
            },
            blockquote: {
              color: '#343946',
              borderLeftColor: '#F2BE42',
              borderLeftWidth: '3px',
              fontStyle: 'normal',
            },
            'ol li::marker': {
              fontFamily: "'JetBrains Mono', monospace",
              color: '#C44D32',
              fontWeight: '600',
            },
            'ul li::marker': {
              color: '#C44D32',
            },
            thead: {
              borderBottomColor: '#161922',
            },
            'tbody tr': {
              borderBottomColor: 'rgba(22, 25, 34, 0.12)',
            },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
