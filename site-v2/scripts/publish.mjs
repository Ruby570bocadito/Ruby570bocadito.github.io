// Publica el portfolio en la raíz del repo (GitHub Pages, rama main):
//   - la versión Ruby como página principal (index.html + static/ + public/)
//   - el portfolio anterior, sin borrar, en /antiguo/
// node scripts/publish.mjs            -> escribe en la raíz del repo
// node scripts/publish.mjs --out dir  -> escribe en otra carpeta, para previsualizar
import { execSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outArg = process.argv.indexOf('--out');
const out = outArg > -1 ? resolve(process.argv[outArg + 1]) : resolve(site, '..');
const run = (cmd, env = {}) => execSync(cmd, { cwd: site, stdio: 'inherit', env: { ...process.env, ...env } });
const PROTECTED = new Set(['.git', '.gitignore', '.nojekyll', 'README.md', 'robots.txt', 'cv.pdf', 'site', 'site-v2', 'assets', 'projects', 'antiguo']);

// 1. El portfolio anterior, en /antiguo/.
rmSync(resolve(out, 'antiguo'), { recursive: true, force: true });
run(`node scripts/build.mjs --out "${resolve(out, 'antiguo')}"`, { PORTFOLIO_BASE: '/antiguo/' });

// 2. Ruby como página principal.
run('npx vite build --config vite.ruby.config.js');
const built = resolve(site, '.ruby');
renameSync(resolve(built, 'ruby.html'), resolve(built, 'index.html'));
const entries = readdirSync(built);
const clash = entries.filter(e => PROTECTED.has(e));
if (clash.length) throw new Error(`El build pisaría ${clash.join(', ')}`);
for (const e of entries) {
  rmSync(resolve(out, e), { recursive: true, force: true });
  cpSync(resolve(built, e), resolve(out, e), { recursive: true });
}
rmSync(built, { recursive: true, force: true });
if (!existsSync(resolve(out, 'cv.pdf'))) cpSync(resolve(site, '..', 'cv.pdf'), resolve(out, 'cv.pdf'));
console.log(`✓ Ruby en ${out} y el portfolio anterior en ${resolve(out, 'antiguo')}`);
