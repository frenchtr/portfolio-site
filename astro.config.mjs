import { defineConfig } from 'astro/config';

// Keep the existing `.html` URLs so every relative link on GitHub Pages keeps working.
export default defineConfig({
  build: {
    format: 'file',
  },
  // Astro v7 defaults to JSX whitespace compression, which drops spaces around inline
  // elements. Keep HTML-aware whitespace so the rendered output matches the original site.
  compressHTML: true,
});
