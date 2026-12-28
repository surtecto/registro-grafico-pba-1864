/*! Firma de realización · Juan Patricio Addesso · surtectura´s
 *
 *  Va con una sola línea antes de </body>, en cada página de la web:
 *    <script src="firma.js" defer></script>
 *
 *  Al entrar a la web el rótulo se presenta solo unos segundos; después queda
 *  el sello en una esquina, siempre. Al tocar el sello vuelve el rótulo.
 *
 *  Opcionales en la etiqueta:
 *    data-pos="bl|br|tl|tr"          esquina (por defecto, abajo a la izquierda)
 *    data-dx="12px" data-dy="12px"   separación del borde
 *    data-en="#mapa@bl@46px"         mientras ese elemento se vea (un mapa, por ejemplo), el sello va en su esquina
 *                                    y no en la de la ventana: «elemento@esquina@dy@dx»; con varios separados por coma,
 *                                    vale el primero que se esté viendo
 *    data-movil-pos, data-movil-dx, data-movil-dy, data-movil-en   lo mismo, sólo para pantallas angostas
 *    data-rotulo="Realización"       palabra que encabeza el rótulo
 *    data-href="https://www.surtectura.ar"   adónde lleva el rótulo ("" = sin enlace)
 *    data-inicio="auto|siempre|nunca"        cuándo se presenta solo
 */
(function () {
  'use strict';
  if (window.__firmaSurtectura) return;
  window.__firmaSurtectura = true;

  var S = document.currentScript, D = (S && S.dataset) || {};
  function lugar() { // dónde va el sello según el ancho de la pantalla
    var m = window.innerWidth <= 700;
    var p = (m && D.movilPos) || D.pos || 'bl';
    return {
      pos: /^(bl|br|tl|tr)$/.test(p) ? p : 'bl',
      dx: (m && D.movilDx) || D.dx || '12px',
      dy: (m && D.movilDy) || D.dy || '12px',
      en: m && D.movilEn !== undefined ? D.movilEn : D.en
    };
  }
  var rotulo = D.rotulo || 'Realización';
  var href = D.href === undefined ? 'https://www.surtectura.ar' : D.href;
  var inicio = D.inicio || 'auto';
  var ANCHO = 322; // ancho del rótulo abierto, en px

  // La web es la carpeta donde vive este archivo: sirve para saber cuál es su portada
  // y si quien llega viene de afuera o ya estaba adentro.
  var base = '/';
  try { base = new URL('.', S.src).pathname; } catch (e) { base = '/' + (location.pathname.split('/')[1] || '') + '/'; }

  var IMG = {
    c: 'data:image/png;base64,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',
    n: 'data:image/png;base64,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',
    s: 'data:image/png;base64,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'
  };

  var CURVA = 'cubic-bezier(.2,.8,.2,1)';
  var CSS = [
    ':host{all:initial}',
    '.f{display:flex;align-items:center;box-sizing:border-box;height:50px;max-width:50px;padding:5px;',
    'border-radius:25px;background:#fff;overflow:hidden;',
    'box-shadow:0 0 0 1px rgba(22,32,48,.12),0 3px 12px rgba(22,32,48,.20);',
    'font:600 9px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;',
    'transition:max-width .55s ' + CURVA + ',height .55s ' + CURVA + ',border-radius .55s ' + CURVA + ',',
    'box-shadow .35s,padding .55s ' + CURVA + '}',
    '.f.r{flex-direction:row-reverse}',
    '.f.a{height:76px;max-width:' + ANCHO + 'px;padding:10px;border-radius:16px;',
    'box-shadow:0 0 0 1.5px #d9700a,0 10px 30px rgba(22,32,48,.24)}',
    '.b{flex:none;width:40px;height:40px;padding:0;margin:0;border:0;border-radius:50%;background:none;',
    'cursor:pointer;-webkit-tap-highlight-color:transparent;',
    'transition:width .55s ' + CURVA + ',height .55s ' + CURVA + '}',
    '.b:focus-visible{outline:2px solid #1b7fdc;outline-offset:2px}',
    '.f.a .b{width:56px;height:56px}',
    '.b img{display:block;width:100%;height:100%}',
    '.t{display:flex;align-items:center;gap:12px;padding:0 6px 0 12px;white-space:nowrap;text-decoration:none;',
    'opacity:0;visibility:hidden;transition:opacity .2s,visibility 0s .2s}',
    '.f.r .t{padding:0 12px 0 6px}',
    '.f.a .t{opacity:1;visibility:visible;transition:opacity .3s .2s,visibility 0s}',
    '.n{display:flex;flex-direction:column;gap:5px}',
    '.k{color:#6b7078;letter-spacing:.17em;text-transform:uppercase}',
    '.n img{display:block;height:40px;width:auto}',
    '.v{flex:none;width:1px;height:40px;background:#e4e0d8}',
    '.s{display:block;height:17px;width:auto}',
    '@media (prefers-reduced-motion:reduce){.f,.b,.t{transition:none!important}}',
    '@media print{.f{display:none}}'
  ].join('');

  // Si esta página está incrustada dentro de otra web que ya lleva la firma, no se repite.
  function yaFirmadaAfuera(listo) {
    if (window.parent === window) return listo(false);
    var pd;
    try { pd = window.parent.document; pd.readyState; } catch (e) { return listo(false); }
    var mirar = function () {
      listo(!!(pd.getElementById('firma-surtectura') || pd.querySelector('script[src*="firma.js"]')));
    };
    if (pd.readyState === 'loading') pd.addEventListener('DOMContentLoaded', mirar); else mirar();
  }

  function iniciar() {
    var host = document.createElement('div');
    host.id = 'firma-surtectura';
    host.style.cssText = 'position:fixed;z-index:2147483000;left:12px;bottom:12px';

    var raiz = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var quien = 'Juan Patricio Addesso · surtectura´s';
    var etiqueta = href ? 'a' : 'span';
    raiz.innerHTML =
      '<style>' + CSS + '</style>' +
      '<div class="f" role="group" aria-label="' + rotulo + ': ' + quien + '">' +
        '<button class="b" type="button" aria-expanded="false" title="' + rotulo + ': ' + quien + '">' +
          '<img src="' + IMG.c + '" alt="' + rotulo + ': ' + quien + '">' +
        '</button>' +
        '<' + etiqueta + ' class="t"' + (href ? ' href="' + href + '" target="_blank" rel="noopener"' : '') + '>' +
          '<span class="n"><span class="k">' + rotulo + '</span>' +
          '<img src="' + IMG.n + '" alt="Juan Patricio Addesso, surtecto"></span>' +
          '<span class="v"></span>' +
          '<img class="s" src="' + IMG.s + '" alt="surtectura´s">' +
        '</' + etiqueta + '>' +
      '</div>';
    document.body.appendChild(host);

    var f = raiz.querySelector('.f'), b = raiz.querySelector('.b'), reloj = 0, fijado = false;

    var puesto = '';
    function ubicar() {
      var c = lugar(), ox = 0, oy = 0, pos = c.pos, dx = c.dx, dy = c.dy;
      var W = document.documentElement.clientWidth, H = window.innerHeight;
      // «elemento@esquina@dy@dx»: la esquina del primer elemento de la lista que se esté viendo;
      // si no se ve ninguno, la esquina de la ventana.
      var lista = c.en ? c.en.split(',') : [];
      for (var i = 0; i < lista.length; i++) {
        var p = lista[i].split('@'), a = null;
        try { a = document.querySelector(p[0]); } catch (e) {}
        if (!a) continue;
        var r = a.getBoundingClientRect();
        if (r.width >= 150 && r.height >= 150 && r.bottom > 80 && r.top < H - 80 && r.right > 80 && r.left < W - 80) {
          if (/^(bl|br|tl|tr)$/.test(p[1] || '')) pos = p[1];
          if (p[2]) dy = p[2];
          if (p[3]) dx = p[3];
          ox = Math.round(pos.charAt(1) === 'l' ? Math.max(r.left, 0) : Math.max(W - r.right, 0));
          oy = Math.round(pos.charAt(0) === 't' ? Math.max(r.top, 0) : Math.max(H - r.bottom, 0));
          break;
        }
      }
      var v = pos.charAt(0) === 't' ? 'top' : 'bottom';
      var h = pos.charAt(1) === 'r' ? 'right' : 'left';
      var libre = W - 24;
      var css = 'position:fixed;z-index:2147483000;' +
        v + ':calc(' + oy + 'px + ' + dy + ' + env(safe-area-inset-' + v + ',0px));' +
        h + ':calc(' + ox + 'px + ' + dx + ' + env(safe-area-inset-' + h + ',0px));' +
        'transform-origin:' + v + ' ' + h + ';' +
        // en pantallas muy angostas el rótulo se achica, no se corta
        (libre < ANCHO && f.classList.contains('a') ? 'transform:scale(' + (libre / ANCHO).toFixed(3) + ');' : '');
      if (css !== puesto) { puesto = css; host.style.cssText = css; f.classList.toggle('r', h === 'right'); }
    }
    var ajustar = ubicar;
    function abrir(solo) {
      f.classList.add('a'); b.setAttribute('aria-expanded', 'true');
      ubicar();
      clearTimeout(reloj);
      if (solo) reloj = setTimeout(cerrar, 6500);
    }
    function cerrar() {
      clearTimeout(reloj); fijado = false;
      f.classList.remove('a'); b.setAttribute('aria-expanded', 'false');
      ubicar();
    }

    // Tocar el sello abre el rótulo y lo deja abierto; tocarlo otra vez lo cierra.
    // Si ya estaba abierto solo (al pasar el mouse o en la presentación inicial), el primer toque lo deja fijo.
    b.addEventListener('click', function () {
      if (!f.classList.contains('a')) { abrir(false); fijado = true; }
      else if (!fijado) { clearTimeout(reloj); fijado = true; }
      else cerrar();
    });
    document.addEventListener('pointerdown', function (e) { if (!host.contains(e.target)) cerrar(); }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
    window.addEventListener('resize', ubicar);
    ubicar();
    if (D.en || D.movilEn) { // el elemento puede moverse o aparecer después: se lo sigue
      window.addEventListener('scroll', ubicar, { passive: true, capture: true });
      setInterval(ubicar, 500);
    }
    if (window.matchMedia && window.matchMedia('(hover:hover)').matches) {
      host.addEventListener('mouseenter', function () { if (!fijado) abrir(false); });
      host.addEventListener('mouseleave', function () { if (!fijado) { clearTimeout(reloj); reloj = setTimeout(cerrar, 500); } });
    }

    // El rótulo se presenta solo una vez por visita a cada web: en su portada,
    // o en la página por la que se entra cuando se llega desde afuera.
    var camino = location.pathname;
    var resto = camino.indexOf(base) === 0 ? camino.slice(base.length) : null;
    var esPortada = resto === '' || (resto !== null && /^index\.html?$/.test(resto));
    var desdeAfuera = true;
    try {
      if (document.referrer) {
        var r = new URL(document.referrer);
        desdeAfuera = r.origin !== location.origin || r.pathname.indexOf(base) !== 0;
      }
    } catch (e) {}
    var clave = 'firma-surtectura:' + base, visto = false;
    try { visto = sessionStorage.getItem(clave) === '1'; } catch (e) {}
    if (inicio === 'siempre' || (inicio !== 'nunca' && !visto && (esPortada || desdeAfuera))) {
      try { sessionStorage.setItem(clave, '1'); } catch (e) {}
      setTimeout(function () {
        var y0 = window.scrollY;
        abrir(true);
        window.addEventListener('scroll', function alMover() {
          if (Math.abs(window.scrollY - y0) > 140) { cerrar(); window.removeEventListener('scroll', alMover); }
        }, { passive: true });
      }, 600);
    }
  }

  function arrancar() { yaFirmadaAfuera(function (ya) { if (!ya) iniciar(); }); }
  if (document.body) arrancar();
  else document.addEventListener('DOMContentLoaded', arrancar);
})();
