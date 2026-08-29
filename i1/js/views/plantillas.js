/* ============================================================
   views/plantillas.js — los moldes que se repiten

   Dos pantallas: la lista y una plantilla.

   La lista enseña SOLO el campo `cuando` de cada una. Es deliberado: lo
   que hay que entrenar cinco días antes de la prueba no es escribir el
   argumento —eso ya está en los ejercicios— sino **reconocer cuál toca**
   al leer el enunciado. Doce frases se repasan en cinco minutos; doce
   demostraciones, no.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../../../js/math.js';
import { ESTILO } from '../../../content/pruebas.js';
import { noEncontrado } from '../../../js/views/comun.js';
import { PLANTILLAS, plantilla } from '../../content/plantillas.js';

const ESTILO_POR_ID = new Map(ESTILO.map(e => [e.id, e]));

/* ------------------------------------------------------------ lista */

export function vistaPlantillas(host) {
  const filas = PLANTILLAS.map(p => `
    <a class="pt-fila" href="#/i1/plantillas/${p.id}">
      <span class="pt-ico">${p.ico}</span>
      <span class="pt-cuerpo">
        <b>${mdInline(p.nombre)}</b>
        <span class="pt-cuando">${mdInline(p.cuando)}</span>
      </span>
      <span class="pt-cuenta">${p.instancias.length} usos</span>
    </a>`).join('');

  host.innerHTML = `
  <div class="pagina pt">
    <a class="volver" href="#/">← Hoy</a>

    <header class="pg-hero">
      <div class="pg-hero-ico">🧩</div>
      <div>
        <div class="pg-kicker">Los moldes, no los trucos</div>
        <h1 class="pg-titulo">${PLANTILLAS.length} plantillas repetibles</h1>
        <p class="pg-resumen">Argumentos que ya sabes escribir y que solo hay que
          rellenar. Cada uno con dónde se ha visto —en los ejercicios del temario y en
          las soluciones que escribió el profesor— y con la trampa que tiene.</p>
      </div>
    </header>

    <p class="pt-instruccion">${md(`**Cómo se repasan.** Lee de un tirón solo la frase
      gris de cada una: es el *cuándo*. Lo que hay que tener automatizado no es escribir
      el argumento, es **reconocer cuál toca** en cuanto leas el enunciado. Los pasos son
      para después.`)}</p>

    <div class="pt-lista">${filas}</div>

    <section class="estilo-caja">
      <h2 class="pg-h2">✍️ Cómo escribe el profesor</h2>
      <p class="muted">Ocho patrones de redacción que se repiten en las dos pruebas. No
        salen del PDF: salen de compararlas. Escribir en su forma es la mitad de la nota.</p>
      <div class="estilo-lista">
        ${ESTILO.map(e => `
          <details class="estilo-item">
            <summary>${mdInline(e.titulo)}</summary>
            <div class="estilo-cuerpo">
              ${md(e.txt)}
              <div class="estilo-donde">
                <span class="muted">Se ve en</span>
                ${e.donde.map(d => `<code>${d}</code>`).join(' ')}
              </div>
            </div>
          </details>`).join('')}
      </div>
    </section>
  </div>`;

  tipografiar([host]);
}

/* ------------------------------------------------------------ detalle */

export function vistaPlantilla(host, id) {
  const p = plantilla(id);
  if (!p) {
    return noEncontrado(host, {
      que: 'Esa plantilla no existe',
      sub: `Hay ${PLANTILLAS.length} plantillas.`,
      volver: '#/i1/plantillas', volverTxt: '← Ver las plantillas'
    });
  }

  const k = PLANTILLAS.indexOf(p);
  const prev = PLANTILLAS[k - 1], sig = PLANTILLAS[k + 1];

  const estilos = (p.estilo || []).map(x => ESTILO_POR_ID.get(x)).filter(Boolean);

  host.innerHTML = `
  <div class="pagina estrecha pt-una">
    <a class="volver" href="#/i1/plantillas">← Las plantillas</a>

    <header class="pt-hero">
      <div class="pt-hero-ico">${p.ico}</div>
      <h1>${mdInline(p.nombre)}</h1>
    </header>

    <section class="pt-cuando-caja">
      <div class="pt-cuando-etq">Cuándo se usa</div>
      ${md(p.cuando)}
    </section>

    <section class="pt-pasos">
      <h3>El molde</h3>
      <ol class="demo-pasos">${p.pasos.map(x => `<li>${md(x)}</li>`).join('')}</ol>
    </section>

    <aside class="pg-callout tono-trampa">
      <div class="cal-ico">⚠️</div>
      <div class="cal-cuerpo">
        <div class="cal-tit">La trampa</div>
        ${md(p.trampa)}
      </div>
    </aside>

    <section class="pt-instancias">
      <h3>Dónde se ha visto</h3>
      <div class="pt-instancias-lista">
        ${p.instancias.map(x => `
          <a class="pt-instancia" href="${x.ruta}">
            <span class="pt-instancia-que">${mdInline(x.que)}</span>
            <span class="pt-instancia-ir">→</span>
          </a>`).join('')}
      </div>
    </section>

    ${estilos.length ? `<section class="pt-estilo">
      <h3>Cómo lo escribe él</h3>
      ${estilos.map(e => `
        <div class="pt-estilo-item">
          <b>${mdInline(e.titulo)}</b>
          ${md(e.txt)}
        </div>`).join('')}
    </section>` : ''}

    <nav class="i1-nav">
      ${prev ? `<a class="btn ghost" href="#/i1/plantillas/${prev.id}">← ${esc(
        prev.nombre.replace(/[$\\]/g, '').slice(0, 34))}</a>` : '<span></span>'}
      ${sig ? `<a class="btn gold" href="#/i1/plantillas/${sig.id}">${esc(
        sig.nombre.replace(/[$\\]/g, '').slice(0, 34))} →</a>` : '<span></span>'}
    </nav>
  </div>`;

  tipografiar([host]);
}
