// admin.html as its own build, so the game's bundle stays as it is. It runs after the game build and adds
// admin.html and assets/admin-*.{js,css} to the same dist/. The game does not link to it.
import { defineConfig } from 'vite';
import game from './vite.config.js';

export default defineConfig({
  ...game,
  publicDir: false, // already copied by the game build
  build: {
    ...game.build,
    emptyOutDir: false,
    rollupOptions: {
      input: { admin: 'admin.html' },
      output: { entryFileNames: 'assets/admin-[hash].js', chunkFileNames: 'assets/admin-[hash].js', assetFileNames: 'assets/admin-[hash][extname]' },
    },
  },
});
