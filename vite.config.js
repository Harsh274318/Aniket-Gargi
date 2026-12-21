import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep the stylesheet exactly as written: the CSS minifier reorders `font` / `font-variant`,
    // which turns the small-caps "Save the Date" text into normal letters.
    cssMinify: false,
  },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5000' },
  },
});
