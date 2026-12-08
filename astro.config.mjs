import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cristian-encarnacion.github.io',
  base: process.env.BASE_PATH ?? '/portfolio/',
  output: 'static',
  integrations: [react()],
  build: {
    format: 'directory',
  },
});
