import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Myrnas/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        admin: 'admin.html',
      },
    },
  },
});
