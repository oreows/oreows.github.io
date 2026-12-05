import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0D',
        slatecard: '#151518',
        hairline: '#26262B',
        gold: '#CFB991',
        ink: '#F4F4F5',
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': '#F4F4F5',
            '--tw-prose-headings': '#F4F4F5',
            '--tw-prose-lead': '#A1A1AA',
            '--tw-prose-links': '#CFB991',
            '--tw-prose-bold': '#F4F4F5',
            '--tw-prose-counters': '#CFB991',
            '--tw-prose-bullets': '#CFB991',
            '--tw-prose-hr': '#26262B',
            '--tw-prose-quotes': '#F4F4F5',
            '--tw-prose-quote-borders': '#CFB991',
            '--tw-prose-captions': '#A1A1AA',
            '--tw-prose-code': '#CFB991',
            '--tw-prose-pre-code': '#F4F4F5',
            '--tw-prose-pre-bg': '#151518',
            '--tw-prose-th-borders': '#26262B',
            '--tw-prose-td-borders': '#26262B',
            maxWidth: 'none',
            a: {
              color: '#CFB991',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              textDecorationColor: 'rgba(207, 185, 145, 0.45)',
              transition: 'text-decoration-color 150ms ease, opacity 150ms ease',
              '&:hover': {
                textDecorationColor: '#CFB991',
              },
            },
            'h2, h3, h4': {
              fontFamily: '"Space Grotesk", system-ui, sans-serif',
              letterSpacing: '-0.025em',
            },
            code: {
              fontFamily: '"JetBrains Mono", monospace',
              backgroundColor: '#151518',
              border: '1px solid #26262B',
              borderRadius: '0.25rem',
              padding: '0.15rem 0.35rem',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              border: '1px solid #26262B',
              borderRadius: '0.75rem',
              backgroundColor: '#151518',
            },
            'pre code': {
              backgroundColor: 'transparent',
              border: 'none',
              padding: '0',
            },
            blockquote: {
              borderLeftColor: '#CFB991',
              backgroundColor: 'rgba(21, 21, 24, 0.6)',
              padding: '0.75rem 1.25rem',
              borderRadius: '0 0.5rem 0.5rem 0',
              fontStyle: 'normal',
            },
            table: {
              fontSize: '0.925rem',
            },
            th: {
              color: '#CFB991',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};
