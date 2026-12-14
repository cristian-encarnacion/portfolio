import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cristian-encarnacion.github.io',
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  integrations: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
  build: {
    format: 'directory',
  },
});
