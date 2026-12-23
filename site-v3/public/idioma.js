// Recuerda el idioma elegido y entiende ?lang=en. Va aparte y antes de pintar para que no se vea el cambio.
(function () {
  // con la clase «js» la piedra se dibuja en vivo; sin ella (o si el programa no llega a cargar) se ve en foto
  var raiz = document.documentElement;
  raiz.classList.add('js');
  addEventListener('error', function (e) { if (e.target && e.target.tagName === 'SCRIPT') raiz.classList.remove('js'); }, true);
  // la piedra llega en bruto y se talla delante de quien entra; llega ya tallada a quien lo ha visto en esta visita o prefiere no ver movimiento
  try {
    var viaje = performance.getEntriesByType('navigation')[0];
    var vista = sessionStorage.getItem('tallada') === '1' && !(viaje && viaje.type === 'reload');
  } catch (e) { /* sin almacenamiento: se talla otra vez */ }
  if (vista || matchMedia('(prefers-reduced-motion: reduce)').matches) raiz.classList.add('tallada');
  else { // su foto, cuanto antes: se ve mientras la tarjeta gráfica prepara la de verdad. Y el nombre se talla a la vez (main.js)
    raiz.classList.add('estrena');
    var foto = document.createElement('link');
    foto.rel = 'preload'; foto.as = 'image'; foto.href = document.currentScript.src.replace('idioma.js', 'img/gema-llega.webp');
    document.head.appendChild(foto);
  }
  try {
    var es = document.documentElement.lang === 'es';
    var pide = new URLSearchParams(location.search).get('lang');
    var gusta = pide || (es ? localStorage.getItem('idioma') : null);
    if (pide === 'en' || pide === 'es') localStorage.setItem('idioma', pide);
    if (es && gusta === 'en') location.replace('en/' + location.hash);
    if (!es && pide === 'es') location.replace('../' + location.hash);
    // viene del otro idioma: se sigue leyendo por el mismo sitio, sin que se vea antes la portada
    var sitio = JSON.parse(sessionStorage.getItem('sitio') || 'null');
    if (sitio) {
      sessionStorage.removeItem('sitio');
      var entera = document.createElement('link');
      entera.rel = 'expect'; entera.href = '#fin'; entera.setAttribute('blocking', 'render');
      document.head.appendChild(entera);
      // se llama al final de la página, antes de pintarla, y otra vez cuando el programa ha colocado sus piezas
      raiz.vuelve = function () {
        var b = document.querySelectorAll('main section')[sitio[0]].getBoundingClientRect();
        scrollTo({ top: b.top + scrollY + b.height * sitio[1] - innerHeight * 0.4, behavior: 'instant' });
      };
      document.addEventListener('DOMContentLoaded', raiz.vuelve);
    }
  } catch (e) { /* sin almacenamiento: se queda en el idioma de la dirección */ }
})();
