// La web publicada: la versión Ruby del laboratorio, sola, como página principal.
// La construye scripts/publish.mjs; no se usa directamente.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = p => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: here('./lab'),
  base: './',
  publicDir: here('./public'),
  plugins: [react()],
  build: {
    outDir: here('./.ruby'),
    emptyOutDir: true,
    assetsDir: 'static',
    rollupOptions: { input: { ruby: here('./lab/ruby.html') } }
  }
});
