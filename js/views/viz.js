/* ============================================================
   views/viz.js — la galería visual

   Las visualizaciones viven empotradas en la teoría, donde tienen que estar:
   cada una al lado del enunciado que explica. Pero repasar solo los dibujos,
   seguidos y sin la prosa por en medio, es otra forma de estudiar — y para eso
   no valía tener que recorrer las cinco secciones buscándolos.

   Aquí se montan todos desde el registro, en un bucle. Eso tiene un efecto
   lateral que vale más que la página: `vistaSeccion` los monta con
   `querySelectorAll('.pg-viz')`, y el DOM de mentira de las pruebas devuelve
   lista vacía, así que por ese camino no se ejecutaba ninguno. Por este sí.
   ============================================================ */

import { VIZ, montarViz } from '../viz/index.js';
import { SECCIONES, REFS, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import { tipografiar, mdInline } from '../math.js';

export function vistaGaleria(host) {
  // Agrupadas por sección, en el orden del capítulo
  const porSeccion = SECCIONES
    .map(s => ({ sec: s, lista: VIZ.filter(v => v.sec === s.id) }))
    .filter(g => g.lista.length);

  const indice = porSeccion.map(({ sec, lista }) => `
    <a class="gal-chip" href="#/viz" data-ir="gal-${sec.id}" style="--c:${sec.color}">
      <span>${sec.ico}</span> §${sec.num} · ${sec.titulo}
      <b>${lista.length}</b>
    </a>`).join('');

  const bloques = porSeccion.map(({ sec, lista }) => `
    <section class="gal-sec" id="gal-${sec.id}" style="--c:${sec.color}">
      <h2 class="gal-sec-tit">
        <span class="gal-sec-ico">${sec.ico}</span>
        §${sec.num} · ${sec.titulo}
      </h2>
      ${lista.map(v => tarjeta(v, sec)).join('')}
    </section>`).join('');

  host.innerHTML = `
  <div class="pagina galeria">
    <header class="pg-hero">
      <div class="pg-hero-ico">📐</div>
      <div>
        <div class="pg-kicker">Capítulo 1 · ${VIZ.length} visualizaciones</div>
        <h1 class="pg-titulo">Galería visual</h1>
        <p class="pg-resumen">Cada una es una <b>escena narrada</b>: avanza con ◀ ▶ y lee la frase de abajo, o dale a reproducir y déjala correr. El último paso suelta el deslizador para que trastees. Todas están también empotradas en su sitio de la teoría.</p>
      </div>
    </header>

    <nav class="gal-indice">${indice}</nav>

    ${bloques}

    <div class="pg-fin">
      <div class="pg-nav">
        <a class="btn ghost" href="#/mapa">🗺️ Mapa del capítulo</a>
        <a class="btn gold big" href="#/ruleta">🎲 A la ruleta</a>
        <a class="btn ghost" href="#/s/${SECCIONES[0].id}">§1 ${SECCIONES[0].titulo} →</a>
      </div>
    </div>
  </div>`;

  // Montar cada visualización en su hueco
  host.querySelectorAll('[data-viz]').forEach(fig => {
    montarViz(fig.dataset.viz, fig.querySelector('.viz-host'));
  });

  // El índice de arriba desplaza en vez de navegar: la galería es una sola página
  host.querySelectorAll('[data-ir]').forEach(a => {
    a.addEventListener('click', ev => {
      ev.preventDefault();
      const el = host.querySelector('#' + a.dataset.ir);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  tipografiar([host]);
}

function tarjeta(v, sec) {
  const hay = v.ref && REFS.has(v.ref);
  return `
  <article class="gal-item">
    <header class="gal-cab">
      ${hay
        ? `<a class="chip-ref" href="#/ref/${v.ref}" title="${etiquetaRef(v.ref)}"
             style="border-color:${sec.color};color:${sec.color}">${etiquetaCorta(v.ref)}</a>`
        : `<span class="chip-ref" style="border-color:${sec.color};color:${sec.color}">§${sec.num}</span>`}
      <h3 class="gal-tit">${mdInline(v.titulo)}</h3>
      <a class="btn ghost" href="#/s/${v.sec}">Ver en la teoría →</a>
    </header>
    <p class="gal-que">${mdInline(v.que)}</p>
    <figure class="pg-viz gal-viz" data-viz="${v.id}">
      <div class="viz-host"></div>
    </figure>
  </article>`;
}
