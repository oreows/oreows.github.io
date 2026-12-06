import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        asphalt: '#0A0A0B',
        carbon: '#131316',
        hairline: '#242429',
        paper: '#F2F1EC',
        paperline: '#D6D4CC',
        gold: '#CFB991',
        ink: '#F5F4F0',
        muted: '#9D9DA6',
      },
      fontFamily: {
        display: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': '#E4E3DD',
            '--tw-prose-headings': '#F5F4F0',
            '--tw-prose-lead': '#9D9DA6',
            '--tw-prose-links': '#CFB991',
            '--tw-prose-bold': '#F5F4F0',
            '--tw-prose-counters': '#CFB991',
            '--tw-prose-bullets': '#CFB991',
            '--tw-prose-hr': '#242429',
            '--tw-prose-quotes': '#F5F4F0',
            '--tw-prose-quote-borders': '#242429',
            '--tw-prose-captions': '#9D9DA6',
            '--tw-prose-code': '#CFB991',
            '--tw-prose-pre-code': '#F5F4F0',
            '--tw-prose-pre-bg': '#131316',
            '--tw-prose-th-borders': '#242429',
            '--tw-prose-td-borders': '#242429',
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
              fontFamily: '"Space Mono", ui-monospace, SFMono-Regular, monospace',
              letterSpacing: '-0.025em',
              textTransform: 'uppercase',
            },
            code: {
              fontFamily: '"IBM Plex Mono", monospace',
              backgroundColor: '#131316',
              border: '1px solid #242429',
              borderRadius: '2px',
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
              border: '1px solid #242429',
              borderRadius: '2px',
              backgroundColor: '#131316',
            },
            'pre code': {
              backgroundColor: 'transparent',
              border: 'none',
              padding: '0',
            },
            blockquote: {
              border: '1px solid #242429',
              backgroundColor: '#131316',
              padding: '1rem 1.25rem',
              borderRadius: '2px',
              fontStyle: 'normal',
            },
            table: {
              fontSize: '0.925rem',
              fontVariantNumeric: 'tabular-nums',
            },
            th: {
              color: '#CFB991',
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};
