import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/SHAKTHI_TRADERS/',
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
});