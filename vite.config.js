import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Ensure `index.html` in the root is used
  root: '.', 
  build: {
    outDir: 'dist' // Specify output directory for build
  }
});
