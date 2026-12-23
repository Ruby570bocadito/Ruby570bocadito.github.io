// La plantilla: una sola página que se escribe entera en HTML, una vez en español (/) y otra en inglés (/en/).
// Se ejecuta al construir (vite.config.js), no en el navegador: sin JavaScript también se lee todo.
import {
  ENLACES, SITIO, CABEZA, MENU, UI, PORTADA, TALLADO, ETIQUETA, PIEDRA, RECORRIDO, PASOS, GRAVEDAD, REGLAS, ATAQUES, HERRAMIENTAS, LABORATORIO,
  HACKATONES, CAMINO, FORMACION, SOBRE, CONTACTO, RESUMEN, COMPARTE,
} from './textos.js';
import reglas from './datos/reglas.json' with { type: 'json' };
import ataques from './datos/ataques.json' with { type: 'json' };
import medidas from './datos/medidas.json' with { type: 'json' };
import { caras } from './gema/talla.js';

/** El sitio que queda libre al final del camino: el hueco de una piedra igual, en los tonos del papel. */
function molde() {
  const [g, c, l] = [1.05, -0.74, 0.14], D = 1.06 / Math.tan(0.21), L = [-0.5, -0.62, 0.6]; // la luz, al revés: se lee hundido
  const gira = ([x, y, z]) => {
    [x, y] = [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)];
    [y, z] = [y * Math.cos(c) - z * Math.sin(c), y * Math.sin(c) + z * Math.cos(c)];
    return [x * Math.cos(l) - y * Math.sin(l), x * Math.sin(l) + y * Math.cos(l), z];
  };
  const tono = (a, b, k) => '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join('');
  return `<svg viewBox="-1.03 -1.03 2.06 2.06" aria-hidden="true">${caras().map((q) => {
    const n = gira(q.n), p = gira(q.c);
    if (n[0] * -p[0] + n[1] * -p[1] + n[2] * (D - p[2]) <= 0) return ''; // las de detrás no se ven
    const puntos = q.poly.map((v) => { const [x, y, z] = gira(v), k = D / (D - z); return `${(x * k).toFixed(3)},${(-y * k).toFixed(3)}`; });
    const luz = Math.min(1, Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) * 0.5 + 0.42));
    const f = tono([176, 184, 198], [226, 230, 236], luz);
    return `<path fill="${f}" stroke="${f}" stroke-width=".004" d="M${puntos.join('L')}Z"/>`;
  }).join('')}</svg>`;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FUERA = 'target="_blank" rel="noopener"';

export function pagina(lengua) {
  const L = lengua === 'en' ? 1 : 0;
  const t = (x) => esc(Array.isArray(x) ? x[L] : x);
  /** Un texto con lo importante entre **asteriscos**: sale en negrita, para quien lee en diagonal. */
  const rico = (x) => t(x).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const r = L ? '../' : ''; // raíz de los ficheros públicos vista desde esta página
  const otra = L ? '../' : 'en/';
  const correo = `mailto:${ENLACES.correo}?subject=${encodeURIComponent(UI.asunto[L])}`;
  const cv = (clase) => `<a class="${clase}" href="${r}cv.pdf" download="${ENLACES.cv}"><span class="baja">${t(UI.cv).replace(' CV', '')} </span>CV</a>`;
  const comillas = (s) => `${ETIQUETA.abre[L]}${s}${ETIQUETA.cierra[L]}`;
  /** Una imagen que se abre en grande sin salir de la página (visor.js); sin JavaScript, en otra pestaña. */
  const amplia = (grupo, fichero, w, a, alt, clase = '') => `<a${clase ? ` class="${clase}"` : ''} href="${r}${fichero}" ${FUERA} data-visor="${grupo}"><img src="${r}${fichero}" width="${w}" height="${a}" alt="${t(alt)}" loading="lazy" decoding="async"></a>`;

  /** Un titular tallado al ancho justo de su sitio (.titular en estilo.css; las medidas de su tinta, con tools/medidas.mjs).
   *  `dos`: también en pantallas grandes va en dos líneas. `junto`: en grande, del mismo cuerpo que estos otros. */
  const titular = (texto, { id = '', nivel = 'h2', dos = false, junto = [texto] } = {}) => {
    const s = texto[L], m = medidas[s], palabras = s.split(' ');
    if (!m) throw new Error(`Falta medir el titular «${s}»: node tools/medidas.mjs`);
    const lineas = m.parte ? [palabras.slice(0, m.parte).join(' '), palabras.slice(m.parte).join(' ')] : [s];
    return `<${nivel} class="titular${dos ? ' titular-dos' : ''}"${id ? ` id="${id}"` : ''} style="--una:${Math.max(...junto.map((x) => medidas[x[L]].una))};--dos:${m.dos || m.una}" data-rise><span class="renglones">${lineas.map((l, i) => `<span class="renglon" style="--izq:${m.izq[i]}">${esc(l)}</span>`).join(' ')}</span></${nivel}>`;
  };

  /* ---------------------------------------------------------------- cabecera ---------------------------------------------- */
  const enlacesMenu = MENU.map(([id, n], i) => `<li style="--k:${i}"><a href="#${id}">${t(n)}</a></li>`).join('');
  const cabecera = `
<a class="salto" href="#contenido">${t(UI.saltar)}</a>
<header class="cabecera" id="cabecera">
  <a class="marca" href="#inicio">Rafa Gálvez</a>
  <nav class="menu" id="menu" aria-label="${L ? 'Sections' : 'Secciones'}"><ul>${enlacesMenu}</ul></nav>
  <div class="cabecera-fin">
    <a class="idioma" href="${otra}" hreflang="${L ? 'es' : 'en'}" lang="${L ? 'es' : 'en'}" data-idioma="${L ? 'es' : 'en'}"><span class="largo">${t(UI.idioma)}</span><abbr class="corto" title="${t(UI.idioma)}">${L ? 'ES' : 'EN'}</abbr></a>
    ${cv('boton boton-cv')}
    <button class="boton-menu" type="button" aria-expanded="false" aria-controls="menu" data-abre="${t(UI.menu)}" data-cierra="${t(UI.cerrar)}">${t(UI.menu)}</button>
  </div>
</header>`;

  /* ----------------------------------------------------------------- portada ---------------------------------------------- */
  const portada = `
<section class="portada" id="inicio">
  <h1 class="nombre"><span>${PORTADA.nombre[0]}</span> <span>${PORTADA.nombre[1]}</span></h1>
  <div class="portada-texto">
    <p class="frase" data-entra style="--i:1">${t(PORTADA.frase)}</p>
    <p class="acciones" data-entra style="--i:2">
      <a class="boton" href="${correo}">${t(UI.escribeme)}</a>
      <button class="boton boton-3" type="button" data-recorrido>${t(RECORRIDO.boton)}</button>
    </p>
    <p class="portada-mas" data-entra style="--i:3">${t(PORTADA.texto)}</p>
    <p class="portada-redes" data-entra style="--i:3"><a class="enlace" href="${ENLACES.linkedin}" ${FUERA}>LinkedIn</a> <a class="enlace" href="${ENLACES.github}" ${FUERA}>GitHub</a></p>
  </div>
  <div class="hueco hueco-portada" data-hueco="portada" data-tocar></div>
  <button class="etiqueta" type="button" id="etiqueta" data-cara="${t(TALLADO.cara)}" data-van="${t(TALLADO.van)}" data-son="${t(TALLADO.son)}" hidden>
    <span class="etiqueta-si"></span> <span class="etiqueta-regla"></span>
    <span class="oculto">${t(UI.otraCara)}</span>
  </button>
  <ul class="hechos" data-entra style="--i:4">${PORTADA.hechos.map(([a, b]) => `<li><strong>${t(a)}</strong> ${t(b)}</li>`).join('')}</ul>
</section>`;

  const piedra = `
<section class="piedra" id="piedra" aria-labelledby="t-piedra">
  <div class="fija">
    <div class="hueco hueco-piedra" data-hueco="piedra"></div>
    ${titular(PIEDRA.titulo, { id: 't-piedra', dos: true })}
    <div class="piedra-texto">
      <p class="frase">${t(PIEDRA.frase)}</p>
      <p>${t(PIEDRA.texto)}</p>
      <p>${t(PIEDRA.firma)}</p>
    </div>
  </div>
</section>`;

  /* ------------------------------------------------------------------ reglas ---------------------------------------------- */
  const ordenadas = PASOS.flatMap(([id]) => reglas.map((x, i) => ({ ...x, i })).filter((x) => x.p === id));
  const tecnica = (x) => x.t[0] || '';
  const columnas = PASOS.map(([id, nombre, oficial]) => {
    const suyas = ordenadas.filter((x) => x.p === id);
    const casillas = suyas.map((x) => `<button type="button" class="casilla" tabindex="-1" data-n="${x.i + 1}" aria-label="${t(x.n)}"></button>`).join('');
    return `<li class="paso" data-paso="${id}"><span class="pila" role="group" aria-label="${t(nombre)}, ${t(oficial)}">${casillas}</span><span class="paso-pie"><span class="paso-nombre">${t(nombre)}</span> <span class="paso-n">${suyas.length}</span></span></li>`;
  }).join('');
  const filas = ordenadas.map((x) => {
    const [, nombre, oficial, tactica] = PASOS.find((p) => p[0] === x.p);
    return `<tr data-s="${x.s}"><td data-oficial="${t(oficial)}">${t(nombre)}</td><td>${t(x.f)}</td><td>${t(x.n)}</td><td>${t(GRAVEDAD[x.s])}</td><td>${esc(tecnica(x))}</td><td>${tactica}</td></tr>`;
  }).join('');
  const cuantas = Object.keys(GRAVEDAD).map((s) => [s, reglas.filter((x) => x.s === s).length]);
  const gravedades = cuantas.map(([s, n]) => `<li data-s="${s}"><span class="paso-nombre">${t(GRAVEDAD[s]).replace(/^./, (c) => c.toUpperCase())}</span> <span class="paso-n">${n}</span></li>`).join('');

  // los 13 ataques: la tabla los cuenta enteros y de ella sale lo que se ve al elegir uno (asalto.js)
  const A = ATAQUES;
  const fichasAtaque = ataques.map((a) => `<button type="button" class="ficha" data-ataque="${a.id}">${t(a.n)}</button>`).join('');
  const filasAtaque = ataques.map((a) => `<tr data-ataque="${a.id}" data-visto="${t(A.visto[L][a.pasos.length])}"><th scope="row">${t(a.n)}</th><td><ol>${a.pasos.map((p) => `<li data-r="${p.r}"><span>${t(p.f)}</span> <code>${esc(p.o)}</code></li>`).join('')}</ol></td><td><ol>${a.pasos.map((p) => { const x = reglas[p.r - 1]; return `<li>${comillas(t(x.n))}, ${t(REGLAS.gravedad)} ${t(GRAVEDAD[x.s])}</li>`; }).join('')}</ol></td><td><strong>${t(a.c)}</strong>, <span>${t(REGLAS.gravedad)} ${t(GRAVEDAD[a.s])}</span>. <span>${t(a.q)}</span></td></tr>`).join('');
  const seccionReglas = `
<section class="reglas" aria-labelledby="t-reglas">
  <span class="ancla" id="reglas"></span>
  <div class="fija">
    <div class="reglas-cabeza">
      <div class="reglas-texto">
        ${titular(REGLAS.titulo, { id: 't-reglas', dos: true })}
        <p>${rico(REGLAS.texto)}</p>
        <p>${rico(REGLAS.cubre)}</p>
        <div class="orden" id="orden" role="group" aria-label="${t(REGLAS.ordenar)}">${REGLAS.orden.map(([id, n], i) => `<button type="button" data-orden="${id}" aria-pressed="${!i}">${t(n)}</button>`).join('')}</div>
        <p class="orden-texto">${t(REGLAS.porGravedad).replace(/\{(\w+)\}/g, (_, s) => cuantas.find(([q]) => q === s)[1])}</p>
      </div>
      <div class="hueco hueco-reglas" data-hueco="reglas"></div>
      <div class="reglas-lado">
      <div class="lectura" id="lectura" data-salta="${t(REGLAS.saltaSi)}" data-regla="${t(REGLAS.regla)}" data-gravedad="${t(REGLAS.gravedad)}" data-tecnica="${t(REGLAS.tecnica)}" data-mitre="${t(REGLAS.mitre)}" data-sin="${t(REGLAS.sinTecnica)}" data-abre="${ETIQUETA.abre[L]}" data-cierra="${ETIQUETA.cierra[L]}">
        <p class="lectura-frase"></p>
        <p class="lectura-regla"></p>
        <p class="lectura-mitre"></p>
      </div>
      <div class="retos" id="retos">
        ${titular(A.titulo, { nivel: 'h3' })}
        <p>${rico(A.texto)}</p>
        <div class="fichas">${fichasAtaque}</div>
      </div>
      <div class="asalto" id="asalto" role="group" tabindex="-1" data-salta="${t(A.salta)}" data-aviso="${t(A.aviso)}" data-nota="${t(A.nota)}" data-otra="${t(A.otra)}" data-volver="${t(A.volver)}" hidden></div>
      </div>
    </div>
    <div class="grafico" id="grafico">
      <ol class="pasos" id="pasos" aria-label="${t(REGLAS.grafico)}">${columnas}</ol>
      <ol class="gravedades" id="gravedades" aria-hidden="true">${gravedades}</ol>
      <div class="uniones" id="uniones" aria-hidden="true"></div>
    </div>
  </div>
  <div class="reglas-ataque"></div>
</section>
<div class="reglas-pie">
    <details class="todas">
      <summary><span>${t(REGLAS.tabla)}</span></summary>
      <div class="tabla-caja" tabindex="0" role="region" aria-label="${t(REGLAS.grafico)}">
        <table id="tabla-reglas"><thead><tr>${REGLAS.cabeza[L].map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table>
      </div>
    </details>
    <details class="todas">
      <summary><span>${t(A.tabla)}</span></summary>
      <p class="tabla-nota">${t(A.nota)}</p>
      <div class="tabla-caja" tabindex="0" role="region" aria-label="${t(A.titulo)}">
        <table id="tabla-ataques"><thead><tr>${A.cabeza[L].map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${filasAtaque}</tbody></table>
      </div>
    </details>
    <p class="falta">${t(REGLAS.falta)}</p>
    <a class="enlace" href="${ENLACES.repo}bluetardigrade/tree/main/rules" ${FUERA}>${t(REGLAS.enlace)}</a>
</div>`;

  /* ------------------------------------------------------------- herramientas ---------------------------------------------- */
  const h = HERRAMIENTAS;
  // cada herramienta tiene su vídeo y dos capturas; interfaz.js los pone en la ventana grande o, en el móvil, dentro de su artículo
  const pantallas = h.lista.map((x, i) => `<div class="pantalla" data-de="${x.id}" data-pantalla="${x.id}"${i ? '' : ' data-activa'}><video width="${x.w}" height="${x.h}" muted loop playsinline preload="none" poster="${r}media/${x.id}.webp" src="${r}media/${x.id}.mp4" aria-label="${t(x.alt)}"></video></div>${x.fotos.map(([f, w, a, , alt]) => `<a class="pantalla" data-de="${x.id}" data-pantalla="${f}" href="${r}pantallas/${f}.webp" ${FUERA} data-visor="${x.id}"><img src="${r}pantallas/${f}.webp" width="${w}" height="${a}" alt="${t(alt)}" loading="lazy" decoding="async"></a>`).join('')}`).join('');
  const vistas = h.lista.map((x, i) => `<div class="vistas" role="group" aria-label="${t(h.pantallas)} ${esc(x.nombre)}" data-de="${x.id}"${i ? ' hidden' : ''}>${[[x.id, h.enMarcha], ...x.fotos.map(([f, , , n]) => [f, n])].map(([id, n], k) => `<button type="button" data-ver="${id}" aria-pressed="${!k}">${t(n)}</button>`).join('')}</div>`).join('');
  const articulos = h.lista.map((x) => `
      <article class="herramienta" data-herramienta="${x.id}">
        ${titular(x.verbo, { nivel: 'h3', junto: h.lista.map((y) => y.verbo) })}
        <div class="herramienta-foto"><noscript><img src="${r}media/${x.id}.webp" width="${x.w}" height="${x.h}" alt="${t(x.alt)}" loading="lazy">${x.fotos.map(([f, w, a, , alt]) => `<img src="${r}pantallas/${f}.webp" width="${w}" height="${a}" alt="${t(alt)}" loading="lazy">`).join('')}</noscript><button class="amplia" type="button" aria-label="${t(UI.ampliar)}: ${esc(x.nombre)}"></button></div>
        <p class="frase">${t(x.llano)}</p>
        <p>${rico(x.tecnico)}</p>
        <details class="tecnica">
          <summary><span>${t(h.ficha)}</span></summary>
          <dl>${x.ficha.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>
        </details>
        <p><a class="enlace" href="${ENLACES.repo}${x.repo}" ${FUERA}>${t(h.codigo)} ${esc(x.nombre)}</a></p>
      </article>`).join('');
  const seccionHerramientas = `
<section class="herramientas" id="herramientas" aria-labelledby="t-herramientas">
  <div class="dentro">
    <div class="entrada">
      ${titular(h.titulo, { id: 't-herramientas' })}
      <p data-rise style="--i:1">${t(h.texto)}</p>
    </div>
    <div class="banco">
      <div class="banco-textos">${articulos}
      </div>
      <figure class="banco-ventana">
        <div class="ventana">${pantallas}</div>
        <div class="mandos">${vistas}</div>
        <figcaption><span>${t(h.pie)}</span> <button class="pausa" type="button" data-pausar="${t(UI.pausar)}" data-reanudar="${t(UI.reanudar)}">${t(UI.pausar)}</button></figcaption>
      </figure>
    </div>
  </div>
</section>`;

  /* -------------------------------------------------------------- laboratorio ---------------------------------------------- */
  // la piedra hace de prisma: entra luz blanca (actividad) y salen unos pocos rubíes (alarmas). Los haces los dibuja historia.js.
  const b = LABORATORIO;
  const nodos = (lista, lado) => `<ul>${lista.map(([n, q]) => `<li data-${lado}><strong>${t(n)}</strong> <span>${t(q)}</span></li>`).join('')}</ul>`;
  const seccionLaboratorio = `
<div class="suelo suelo-lab"><section class="laboratorio" id="laboratorio" aria-labelledby="t-laboratorio">
  <div class="dentro">
    <div class="entrada">
      ${titular(b.titulo, { id: 't-laboratorio' })}
      <p data-rise style="--i:1">${t(b.texto)}</p>
    </div>
    <div class="lab-mapa">
      <div class="lab-lado lab-entra"><h3>${t(b.entra)}</h3>${nodos(b.fuentes, 'fuente')}</div>
      <div class="lab-centro">
        <div class="hueco hueco-lab" data-hueco="laboratorio"></div>
        <p class="lab-motor"><strong>${t(b.motor[0])}</strong> <span>${t(b.motor[1])}</span></p>
      </div>
      <div class="lab-lado lab-sale"><h3>${t(b.sale)}</h3>${nodos(b.salidas, 'salida')}</div>
      <p class="lab-leyenda">${t(b.leyenda)}</p>
    </div>
    <div class="lab-pie">
      <div class="lab-pruebas"><h3 data-rise>${t(b.pruebasTitulo)}</h3><ul>${b.pruebas.map((p, i) => `<li data-rise style="--i:${i}">${t(p)}</li>`).join('')}</ul></div>
      <div class="lab-uso"><h3 data-rise>${t(b.usoTitulo)}</h3><dl>${b.uso.map(([n, q], i) => `<div data-rise style="--i:${i}"><dt>${t(n)}</dt><dd>${t(q)}</dd></div>`).join('')}</dl></div>
    </div>
    <p class="lab-estudio frase" data-rise>${t(b.estudio)}</p>
  </div>
</section></div>`;

  /* --------------------------------------------------------------- hackatones ---------------------------------------------- */
  const k = HACKATONES;
  const enlaces = (l) => l.map(([n, url]) => `<a class="enlace" href="${url}" ${FUERA}>${t(n)}</a>`).join(' ');
  const laminas = k.lista.map((x, i) => `<button class="lamina" type="button" role="tab" id="lam-${x.id}" aria-controls="hack-${x.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-foco="${x.foco}" style="--n:${i};--fx:${x.foco[0] * 100}%;--fy:${x.foco[1] * 100}%;--z:${x.foco[2]}"><span class="lamina-foto"><img src="${r}img/ft-${x.id}.webp" width="1280" height="720" alt="" loading="lazy" decoding="async"></span><span class="lamina-nombre"><span>${esc(x.nombre)}</span>${x.corto ? `<span class="lamina-premio">${t(x.corto)}${x.cortoMas ? `<span class="lamina-resto">${t(x.cortoMas)}</span>` : ''}</span>` : ''}</span></button>`).join('');
  const fichas = k.lista.map((x, i) => `
      <article class="hack" id="hack-${x.id}" role="tabpanel" aria-labelledby="lam-${x.id}" style="--n:${i}"${i ? '' : ' data-activa'}>
        <img class="hack-foto" src="${r}img/ft-${x.id}.webp" width="1280" height="720" alt="${t(x.alt)}" loading="lazy" decoding="async">
        <div class="hack-quien">
          <h3>${esc(x.nombre)}</h3>
          ${x.premio ? `<p class="hack-premio">${t(x.premio)}</p>` : ''}
          <p class="hack-evento">${t(x.evento)}</p>
          <p class="hack-con">${t(k.hecho)} ${t(x.con)}.</p>
        </div>
        <div class="hack-que">
          <p>${t(x.texto)}</p>
          <p>${rico(x.dato)}</p>
          <p class="hack-enlaces">${enlaces(x.enlaces)}</p>
        </div>
        ${x.diplomas ? `<div class="hack-diplomas">${x.diplomas.map(([f, w, a, alt]) => amplia('diplomas', `certs/${f}.webp`, w, a, alt)).join('')}</div>` : ''}
      </article>`).join('');
  const seccionHackatones = `
<section class="hackatones" id="hackatones" aria-labelledby="t-hackatones">
  <div class="dentro">
    <div class="entrada">
      ${titular(k.titulo, { id: 't-hackatones' })}
      <p data-rise style="--i:1">${t(k.texto)}</p>
    </div>
    <div class="mazo">
      <div class="laminas" id="laminas" role="tablist" aria-label="${t(MENU.find(([id]) => id === 'hackatones')[1])}">${laminas}</div>
      <div class="hacks" id="hacks">${fichas}
      </div>
    </div>
    <p class="septimo">${t(k.septimo)}</p>
  </div>
</section>`;

  /* ---------------------------------------------------------------- formación ---------------------------------------------- */
  const f = FORMACION;
  const s = SOBRE;
  const seccionSobre = `
<section class="sobre" id="sobre" aria-labelledby="t-sobre">
  <div class="dentro">
    <div class="sobre-foto" data-rise><div class="sobre-marco"><img src="${r}img/avatar-sign.webp" width="800" height="1200" alt="${t(s.alt)}" loading="lazy" decoding="async"></div></div>
    <div class="sobre-texto">
      ${titular(s.titulo, { id: 't-sobre', dos: true })}
      <p class="frase" data-rise style="--i:1">${t(s.texto2)}</p>
      <p data-rise style="--i:2">${t(s.texto)}</p>
      <p data-rise style="--i:3">${t(s.texto4)}</p>
      <p data-rise style="--i:4">${rico(s.texto3)}</p>
      <details class="rojo" data-rise style="--i:5">
        <summary><span>${t(s.rojo)}</span></summary>
        <p>${t(s.rojoTexto)}</p>
        <ul>${s.rojos.map(([n, repo, q, con, luz]) => `<li><a class="enlace" href="${ENLACES.repo}${repo}" ${FUERA}>${esc(n)}</a> <span>${t(q)}. ${t(con)}${luz ? `, ${luz} ${t(s.estrellas)}` : ''}.</span></li>`).join('')}</ul>
      </details>
    </div>
  </div>
</section>`;

  /* ------------------------------------------------------------------ mi camino ---------------------------------------------- */
  const c = CAMINO;
  const seccionCamino = `
<section class="camino" id="camino" aria-labelledby="t-camino">
  <div class="dentro">
    <div class="camino-cabeza">
      ${titular(c.titulo, { id: 't-camino', dos: true })}
      <p class="frase" data-rise style="--i:1">${t(c.texto)}</p>
    </div>
    <ol class="hitos">${c.hitos.map(([etapa, cuando, que, detalle], i) => `<li class="hito" style="--n:${i}"><div class="hueco hueco-hito" data-hito="${etapa}">${etapa === 'hueco' ? molde() : ''}</div><div class="hito-texto"><h3>${t(que)}</h3><p><strong>${t(cuando)}.</strong> ${t(detalle)}</p>${etapa === 'hueco' ? `<p><a class="enlace" href="#contacto">${t(c.enlace)}</a></p>` : ''}</div></li>`).join('')}</ol>
  </div>
</section>`;

  const seccionFormacion = `
<section class="formacion" id="formacion" aria-labelledby="t-formacion">
  <div class="dentro">
    ${titular(f.titulo, { id: 't-formacion' })}
    <dl class="estudios">${f.estudios.map(([a, b], i) => `<div data-rise style="--i:${i}"><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>
    <div class="titulos"><ul class="certificados">${f.certificados.map(([id, w, a, n, q, alt], i) => `<li data-rise style="--i:${i}">${amplia('certificados', `certs/${id}.webp`, w, a, alt)}<h3>${t(n)}</h3><p>${t(q)}</p></li>`).join('')}</ul></div>
    <div class="otros">
      <div class="otros-texto"><h3 data-rise>${t(f.otrosTitulo)}</h3><p data-rise style="--i:1">${t(f.mas)}</p></div>
      <ul>${f.otros.map(([id, w, a, n, de], i) => `<li data-rise style="--i:${i % 6}">${amplia('certificados', `certs/${id}.webp`, w, a, [`${f.diploma[0]}: ${Array.isArray(n) ? n[0] : n}, ${de}`, `${f.diploma[1]}: ${Array.isArray(n) ? n[1] : n}, ${de}`])}<p><strong>${t(n)}</strong> ${esc(de)}</p></li>`).join('')}</ul>
    </div>
    <div class="saber">
      ${titular(f.saberTitulo, { id: 't-saber' })}
      <dl>${f.saber.map(([a, b], i) => `<div data-rise style="--i:${i}"><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>
      <h3 class="capacidades-titulo" data-rise>${t(f.listaTitulo)}</h3>
      <div class="capacidades">${f.lista.map(([n, por, l], i) => `<div data-rise style="--i:${i}"><h4>${t(n)}</h4><p>${t(por)}</p><ul>${l.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
  </div>
</section>`;

  /* ----------------------------------------------------------------- contacto ---------------------------------------------- */
  const contacto = `
<div class="suelo"><section class="contacto" id="contacto" aria-labelledby="t-contacto">
  <div class="hueco hueco-contacto" data-hueco="contacto"></div>
  <div class="contacto-texto">
    ${titular(CONTACTO.titulo, { id: 't-contacto' })}
    <p class="frase">${t(CONTACTO.texto)}</p>
    <p class="correo" style="--una:${medidas[ENLACES.correo].una}"><a href="${correo}">${ENLACES.correo}</a></p>
    <p class="acciones">
      <button class="boton" type="button" data-copia="correo" data-hecho="${t(UI.copiado)}">${t(UI.copiar)}</button>
      ${cv('boton boton-2')}
      <button class="boton boton-2" type="button" data-copia="resumen" data-hecho="${t(UI.resumenCopiado)}">${t(UI.copiarResumen)}</button>
    </p>
    <p class="redes">
      <a class="enlace" href="${ENLACES.linkedin}" ${FUERA}>LinkedIn</a>
      <a class="enlace" href="${ENLACES.github}" ${FUERA}>GitHub</a>
      <a class="enlace" href="${ENLACES.youtube}" ${FUERA}>${t(CONTACTO.youtube)}</a>
    </p>
  </div>
  <footer class="pie"><p>© 2026 Rafael Gálvez Silipo, Málaga</p><p><a href="${SITIO}ruby/" ${FUERA}>${t(CONTACTO.antes)}</a></p><p><a href="#inicio">${t(CONTACTO.arriba)}</a></p><p class="pie-piedra">${t(CONTACTO.pie)}</p></footer>
  <template id="resumen">${esc(RESUMEN[L])}</template>
  <p class="oculto" role="status" id="aviso"></p>
</section></div>`;

  /* ---------------------------------------------------- lo que flota: el recorrido y el visor -------------------------------- */
  const flota = `
<div class="recorrido" id="recorrido" role="region" aria-label="${t(RECORRIDO.nombre)}" hidden>
  <p class="recorrido-texto" aria-live="polite"></p>
  <button class="recorrido-para" type="button">${t(RECORRIDO.parar)}</button>
  <div class="recorrido-barra"><span></span></div>
  <template>${RECORRIDO.paradas.map(([id, s, q]) => `<p data-en="${id}" data-s="${s}">${t(q)}</p>`).join('')}</template>
</div>
<dialog class="visor" id="visor" aria-label="${t(UI.ampliar)}">
  <div class="visor-marco"><img alt=""></div>
  <p class="visor-pie"></p>
  <div class="visor-mandos"><button type="button" data-paso="-1">${t(UI.anterior)}</button><button type="button" data-paso="1">${t(UI.siguiente)}</button><button type="button" data-acerca="${t(UI.acercar)}" data-aleja="${t(UI.alejar)}">${t(UI.acercar)}</button><button type="button" data-cierra autofocus>${t(UI.cerrar)}</button></div>
</dialog>
<script>document.documentElement.vuelve?.()</script><span id="fin" hidden></span>`;

  const persona = {
    '@context': 'https://schema.org', '@type': 'Person', name: 'Rafael Gálvez Silipo', alternateName: ['Rafa Gálvez', 'Ruby570bocadito'],
    description: CABEZA.resumen[L], address: { '@type': 'PostalAddress', addressLocality: 'Málaga', addressCountry: 'ES' },
    sameAs: [ENLACES.linkedin, ENLACES.github, ENLACES.youtube],
  };
  return {
    cabeza: `<title>${t(CABEZA.titulo)}</title>
    <meta name="description" content="${t(CABEZA.resumen)}">
    <link rel="canonical" href="${SITIO}${L ? 'en/' : ''}">
    <link rel="alternate" hreflang="es" href="${SITIO}">
    <link rel="alternate" hreflang="en" href="${SITIO}en/">
    <link rel="alternate" hreflang="x-default" href="${SITIO}">
    <meta property="og:type" content="profile">
    <meta property="og:url" content="${SITIO}${L ? 'en/' : ''}">
    <meta property="og:locale" content="${L ? 'en_GB' : 'es_ES'}">
    <meta property="og:title" content="${t(CABEZA.titulo)}">
    <meta property="og:description" content="${t(CABEZA.resumen)}">
    <meta property="og:image" content="${SITIO}img/portada${L ? '-en' : ''}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${t(COMPARTE)}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="apple-touch-icon" href="${r}img/icono-180.png">
    <script type="application/ld+json">${JSON.stringify(persona).replace(/</g, '\\u003c')}</script>`,
    cuerpo: `<canvas class="gema" id="gema" aria-hidden="true"></canvas>
${cabecera}
<main id="contenido">
${portada}
${piedra}
${seccionReglas}
${seccionHerramientas}
${seccionLaboratorio}
${seccionHackatones}
${seccionSobre}
${seccionCamino}
${seccionFormacion}
${contacto}
</main>${flota}`,
  };
}
