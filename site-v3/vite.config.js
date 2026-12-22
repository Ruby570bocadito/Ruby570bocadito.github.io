import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const ruta = (f) => fileURLToPath(new URL(f, import.meta.url));

// Escribe la página entera dentro del HTML, en cada idioma. Al construir queda como dos ficheros estáticos.
const pagina = {
  name: 'pagina',
  transformIndexHtml: {
    order: 'pre',
    async handler(html, { path, server }) {
      if (!html.includes('<!--cuerpo-->')) return html;
      const { pagina } = server ? await server.ssrLoadModule('/src/pagina.js') : await import('./src/pagina.js');
      const { cabeza, cuerpo } = pagina(/(^|\/)en\//.test(path) ? 'en' : 'es');
      return html.replace('<!--cabeza-->', () => cabeza).replace('<!--cuerpo-->', () => cuerpo);
    },
  },
  handleHotUpdate({ file, server }) {
    if (/(pagina|textos)\.js$|(reglas|ataques)\.json$/.test(file)) { server.ws.send({ type: 'full-reload' }); return []; }
  },
};

export default defineConfig({
  base: './', // rutas relativas: vale en la raíz o en cualquier carpeta
  plugins: [pagina],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rollupOptions: { input: { es: ruta('./index.html'), en: ruta('./en/index.html') } },
  },
});
