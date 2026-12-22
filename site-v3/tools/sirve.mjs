// Sirve dist/ (o la carpeta de RAIZ) en el puerto dado mientras dura una orden: node tools/sirve.mjs 4191 -- node tools/prueba.mjs http://localhost:4191/
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { extname, join, normalize } from 'node:path';
const [puerto, , ...orden] = process.argv.slice(2), RAIZ = process.env.RAIZ || 'dist';
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.woff2': 'font/woff2' };
const s = createServer(async (q, r) => {
  let f = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (/[\\/]$/.test(f)) f += 'index.html';
  try { const d = await readFile(join(RAIZ, f)); r.writeHead(200, { 'content-type': tipos[extname(f)] || 'application/octet-stream', 'accept-ranges': 'none' }); r.end(d); } catch { r.writeHead(404); r.end(); if (!/favicon/.test(f)) console.log('404', f); }
}).listen(+puerto, () => spawn(orden[0], orden.slice(1), { stdio: 'inherit', shell: false }).on('exit', (c) => { s.close(); process.exit(c); }));
