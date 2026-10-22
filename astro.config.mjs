import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.chasefiore.com',
  output: 'static',
  // Astro 7 changed the default to 'jsx' (JSX whitespace rules), which drops
  // the whitespace between inline elements. Keep the Astro 6 behaviour.
  compressHTML: true,
  vite: {
    build: { chunkSizeWarningLimit: 1000 },
  },
});