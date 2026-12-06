import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://oreows.github.io',
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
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
