import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  root: 'src/frontend',
  base: './',
  build: {
    outDir: '../../dist/frontend',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          mui: ['@mui/material', '@mui/icons-material'],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src/frontend/src'),
      '@components': resolve(__dirname, 'src/frontend/src/components'),
      '@pages': resolve(__dirname, 'src/frontend/src/pages'),
      '@utils': resolve(__dirname, 'src/frontend/src/utils'),
    },
  },
  server: {
    port: 3000,
    strictPort: true,
  },
});