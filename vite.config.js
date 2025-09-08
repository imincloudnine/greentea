import { defineConfig } from 'vite';

export default defineConfig({
  root: './', // Project root is the current directory
  publicDir: 'public', // Directory for public assets (not processed by Vite)
  build: {
    outDir: 'dist', // Output directory for build
  },
  server: {
    open: true, // Open browser on server start
  },
});
