import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        wishes: resolve(__dirname, 'wishes.html'),
        magic: resolve(__dirname, 'magic.html'),
      },
    },
  },
});