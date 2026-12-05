import { defineConfig, passthroughImageService } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://mfranck340.github.io',
  output: 'static',
  integrations: [tailwind()],
  image: { service: passthroughImageService() },
  vite: {
    optimizeDeps: { exclude: ['three'] },
  },
});
