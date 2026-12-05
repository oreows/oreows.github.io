import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://oreows.github.io',
  // If deploying to a project sub-repository (e.g. https://oreows.github.io/portfolio),
  // uncomment the line below and replace with your repository name:
  // base: '/repo-name',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
});
