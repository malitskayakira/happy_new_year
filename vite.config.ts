import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.NODE_ENV === 'development' ? '/' : '/happy_new_year/',
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        greeting: resolve(__dirname, 'greeting.html'),
        success: resolve(__dirname, 'success.html'),
        wishes: resolve(__dirname, 'wishes.html'),
        magic: resolve(__dirname, 'magic.html'),
      },
    },
  },
});