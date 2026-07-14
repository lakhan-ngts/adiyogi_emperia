import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The built SPA is served by the NestJS web-server app (see apps/web-server).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    open: false,
  },
});
