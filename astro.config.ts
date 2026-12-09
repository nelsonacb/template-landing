import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

// En producción (build) el panel NO se incluye: el sitio sale 100 % estático.
// Solo funciona en tu computadora con `npm run dev`.
const skipKeystatic = process.env.SKIP_KEYSTATIC === 'true';

export default defineConfig({
  build: { inlineStylesheets: 'always' },
  integrations: skipKeystatic ? [] : [react(), keystatic()],
  vite: { plugins: [tailwindcss()] },
  server: {
    open: true,
    port: 3000,
  },
});
