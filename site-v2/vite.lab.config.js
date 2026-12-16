// Laboratorio de portfolios: varias versiones de la web con el mismo contenido (src/content.js y src/library.js).
// No forma parte de la web publicada: se construye aparte, en ../../_lab, para verlas y elegir.
//   npx vite build --config vite.lab.config.js      (o npx vite --config vite.lab.config.js para desarrollo)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = p => fileURLToPath(new URL(p, import.meta.url));
const PAGES = ['index', 'ruby', 'ruby-v1', 'phosphor', 'blueteam', 'signal'];

export default defineConfig({
  root: here('./lab'),
  base: './',
  publicDir: here('./public'),
  plugins: [react()],
  server: { port: 5190, fs: { allow: [here('.')] } },
  build: {
    outDir: here('../../_lab'),
    emptyOutDir: true,
    assetsDir: 'static',
    rollupOptions: { input: Object.fromEntries(PAGES.map(p => [p, here(`./lab/${p}.html`)])) }
  }
});
