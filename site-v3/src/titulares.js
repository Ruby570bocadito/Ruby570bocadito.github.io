// Los titulares se tallan: cada renglón llega partido en caras, con cortes en zigzag como los de la piedra, y las caras encajan
// de izquierda a derecha. El texto de verdad está debajo todo el rato, transparente: nada cambia de sitio y se puede leer con un
// lector de pantalla. Las copias se van al acabar.
import { calm, clamp, rng } from './movimiento.js';

const ZIGZAG = 0.3;        // cuánto se inclina cada corte
const PISA = 0.012;        // cada cara pisa un pelo a la de al lado: al encajar no se ve la junta
const TINTES = ['var(--tinte-a)', 'var(--tinte-b)'];
const ENCAJA = 'cubic-bezier(.16, .92, .24, 1)';

/** @param ancho el de cada cara, en em */
export function talla(titular, ancho = 1.3) {
  if (calm() || !titular.animate || titular.hasAttribute('data-tallando')) return;
  const marco = titular.querySelector('.renglones') || titular, em = parseFloat(getComputedStyle(marco).fontSize), m = marco.getBoundingClientRect();
  const azar = rng(Math.round(m.width * 7) + marco.textContent.length), tinta = getComputedStyle(titular).color;
  const caras = [];
  let vez = 0;
  [...marco.children].forEach((renglon, l) => {
    const b = renglon.getBoundingClientRect(), n = clamp(Math.round(b.width / em / ancho), 2, 9), alto = b.height / em;
    // los cortes: rectas que van de arriba abajo, inclinadas a un lado y a otro
    const cortes = Array.from({ length: n + 1 }, (_, i) => {
      const x = (b.width / em) * (i / n) + (i && i < n ? (azar() - 0.5) * 0.3 * ancho : 0), z = (i % 2 ? 1 : -1) * Math.min(ZIGZAG, ancho * 0.34) * (0.7 + azar() * 0.6);
      return i === 0 ? [-0.3, -0.3] : i === n ? [b.width / em + 0.3, b.width / em + 0.3] : [x + z, x - z];
    });
    for (let i = 0; i < n; i++) {
      const [a, z] = [cortes[i], cortes[i + 1]], c = document.createElement('span');
      c.className = 'cara'; c.setAttribute('aria-hidden', 'true'); c.textContent = renglon.textContent;
      c.style.cssText = `left:${b.left - m.left}px;top:${b.top - m.top}px;clip-path:polygon(${a[0] - PISA}em -.3em,${z[0] + PISA}em -.3em,${z[1] + PISA}em ${alto + 0.32}em,${a[1] - PISA}em ${alto + 0.32}em);transform-origin:${(a[0] + a[1] + z[0] + z[1]) / 4}em ${alto / 2}em`;
      const lado = (i + l) % 2 ? 1 : -1, t = l * 90 + i * 46 + azar() * 40;
      caras.push(c);
      marco.append(c);
      c.animate([
        { transform: `translate(${(0.25 + azar() * 0.35).toFixed(3)}em, ${(lado * (0.55 + azar() * 0.5)).toFixed(3)}em) rotate(${(lado * (9 + azar() * 13)).toFixed(1)}deg) scale(.55)`, opacity: 0 },
        { opacity: 1, offset: 0.16 },
        { transform: 'none', opacity: 1 },
      ], { duration: 940, delay: t, easing: ENCAJA, fill: 'both' });
      // llega encendida y se enfría al encajar
      c.animate([{ color: TINTES[(i + l) % 2] }, { color: TINTES[(i + l) % 2], offset: 0.38 }, { color: tinta }], { duration: 940, delay: t, fill: 'both' });
      vez = Math.max(vez, t + 940);
    }
  });
  titular.setAttribute('data-tallando', '');
  Promise.all(caras.flatMap((c) => c.getAnimations().map((a) => a.finished))).catch(() => {}).then(() => { titular.removeAttribute('data-tallando'); for (const c of caras) c.remove(); });
}
