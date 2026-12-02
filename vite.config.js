import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Small images (under 4 KB) are inlined into the JS to save an extra request.
    assetsInlineLimit: 4096,
    // Split React and the router into their own file so they cache separately.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-router')) return 'router';
          if (id.includes('node_modules/react')) return 'react-vendor';
        },
      },
    },
  },
});
