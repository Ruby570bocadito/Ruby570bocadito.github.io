import { rises } from './movimiento.js';
import { talla } from './titulares.js';
import { historia } from './historia.js';
import { cabecera, barra, idioma, copias, pantallas } from './interfaz.js';
import { laminas } from './laminas.js';
import { lectura, etiqueta } from './lectura.js';
import { asalto } from './asalto.js';
import { visor } from './visor.js';
import { recorrido } from './recorrido.js';

cabecera();
barra();
idioma();
copias();
pantallas();
laminas();
visor();
let gema = null;
const leer = lectura();
const dice = etiqueta(leer.reglas);
const ataque = asalto(leer, () => gema?.mide());
const paseo = recorrido(ataque);
rises(document, { alEntrar: (parte) => { if (parte.matches('.titular')) talla(parte); } });

// la primera vez que se entra, el nombre se talla a la vez que la piedra (public/idioma.js pone .estrena antes de pintar nada)
const raiz = document.documentElement;
if (raiz.classList.contains('estrena')) {
  Promise.race([document.fonts.load('760 40px Geologica', 'Rafa Gálvez'), new Promise((r) => setTimeout(r, 600))]).catch(() => {}).then(() => {
    if (scrollY < innerHeight / 2 && performance.now() < 2600) talla(document.querySelector('.nombre'), 0.62);
    raiz.classList.remove('estrena');
  });
}

// la gema, cuando la página ya se puede leer
const arranca = async () => {
  try {
    gema = await historia(document.getElementById('gema'), {
      casillas: leer.casillas,
      alEncender: (r, quien) => dice.cuenta(r, quien),
      alTallar: (n) => dice.talla(n),
    });
  } catch (e) { // pase lo que pase con la piedra, la página se lee entera con su foto
    console.warn('La gema no ha podido empezar:', e.message);
    document.documentElement.classList.add('sin-gema');
  }
  dice.lista(gema);
  paseo.lista();
  if (import.meta.env.DEV || import.meta.env.MODE === 'prueba') Object.assign(window, { gema, talla }); // solo para las pruebas: no va en la versión que se publica
};
if (document.readyState === 'complete') arranca(); else requestAnimationFrame(() => setTimeout(arranca, 0));
