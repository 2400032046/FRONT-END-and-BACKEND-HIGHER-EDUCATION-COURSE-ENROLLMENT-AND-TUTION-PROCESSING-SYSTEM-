import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxies /api requests to Spring Cloud API Gateway (http://localhost:8080)
// so React avoids CORS issues during local development.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/course-service': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
