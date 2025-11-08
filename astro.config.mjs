import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://your-domain.com',
  integrations: [],
  vite: {
    resolve: {
      alias: {
        '@': '/src'
      }
    }
  }
});