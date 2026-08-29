/* ============================================================
   views/portada.js — «hoy»

   La portada de esta app no es un índice: es una respuesta. Abres y te
   dice **qué toca hoy**, calculado de la fecha del examen, porque a cinco
   días de una prueba la pregunta no es "¿qué hay?" sino "¿por dónde
   empiezo ahora mismo?".

   No hay progreso guardado (la invariante de la familia), así que el día
   no se marca como hecho: se deduce del calendario. Eso tiene una ventaja
   que compensa lo que pierde — nunca miente. Una app con casillas te
   enseña las que marcaste ayer; esta te enseña la fecha.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../../../js/math.js';
import { examenVigente } from '../../../content/examen.js';
import { RUTA } from '../../../content/i1.js';
import { PRUEBAS } from '../../../content/pruebas.js';
import {
  PLAN, diaDeHoy, indiceDeHoy, minutosDe, minutosDeItem, fichasDe, TOTAL_DIAS
} from '../../content/plan.js';
import { TITULAR, TRAMOS, PUNTOS_I1, tramoDe } from '../../content/prediccion.js';
import { PLANTILLAS } from '../../content/plantillas.js';
import { reloj } from './temario.js';

export function vistaPortada(host) {
  const ex = examenVigente();
  const d = diaDeHoy();
  const idx = indiceDeHoy();

  /* ---------------- la cabecera de la cuenta atrás ---------------- */

  const cuenta = !ex
    ? `<div class="po-cuenta pasada">
         <b>La Interrogación 1 ya pasó.</b>
         <span>Esta app se queda como está hasta que haya fecha nueva.</span>
       </div>`
    : ex.falta.fase === 'durante'
    ? `<div class="po-cuenta ahora"><b>Está pasando ahora.</b><span>Suerte.</span></div>`
    : `<div class="po-cuenta">
         <div class="po-cuenta-cifra">${ex.falta.dias}<em>d</em> ${ex.falta.horas}<em>h</em></div>
         <div class="po-cuenta-txt">
           <b>${ex.nombre}</b>
           <span>${ex.etiqueta} · ${ex.zona}</span>
         </div>
       </div>`;

  /* ---------------- el día de hoy ---------------- */

  let hoy;
  if (idx < 0) {
    hoy = `<section class="po-hoy po-hoy-vacio">
      <h2>El plan todavía no ha empezado</h2>
      <p class="muted">Arranca el ${PLAN[0].etq}. Mientras tanto, lo más útil que puedes
        hacer es mirar el temario ordenado por lo que cae.</p>
      <a class="btn gold big" href="#/i1">Ver el temario ordenado →</a>
    </section>`;
  } else if (idx >= PLAN.length) {
    hoy = `<section class="po-hoy po-hoy-vacio">
      <h2>Se acabó el plan</h2>
      <p class="muted">Ya no hay nada que preparar. Lo que hay aquí sigue en pie por si
        sirve para la I2.</p>
      <a class="btn ghost" href="#/i1">Ver el temario</a>
    </section>`;
  } else {
    const fichas = fichasDe(d);
    const min = minutosDe(d);
    const pts = fichas.reduce((a, f) => a + f.peso, 0);

    const itemsHTML = fichas.map(f => {
      const t = TRAMOS[tramoDe(f.i)];
      return `<a class="po-item" href="#/i1/ej/${f.i}" style="--tc:${t.color}">
        <span class="po-item-puesto">${f.puesto}</span>
        <span class="po-item-cuerpo">
          <b>${mdInline(f.etiqueta)}</b>
          <em>item ${f.i} · ${(100 * f.p).toFixed(0)} % probable · ${f.peso.toFixed(1)} pts</em>
        </span>
        <span class="po-item-min">${reloj(minutosDeItem(d, f.i))}</span>
      </a>`;
    }).join('');

    const bloquesHTML = (d.bloques || []).map(b => `
      <a class="po-bloque" href="${b.enlace}">
        <span class="po-bloque-ico">${b.ico}</span>
        <span class="po-bloque-que">${mdInline(b.que)}</span>
        <span class="po-bloque-min">${reloj(b.min)}</span>
      </a>`).join('');

    hoy = `<section class="po-hoy">
      <header class="po-hoy-cab">
        <div class="po-hoy-dia">Día ${d.dia} de ${TOTAL_DIAS} · ${esc(d.etq)}</div>
        <h2>${esc(d.meta)}</h2>
        <div class="po-hoy-cifras">
          <span>⏱️ ${reloj(min)}</span>
          ${fichas.length ? `<span>🎯 ${fichas.length} items · ${pts.toFixed(0)} de los ${PUNTOS_I1} pts</span>` : ''}
          ${d.modo === 'lectura' ? '<span class="po-modo">📖 modo lectura</span>' : ''}
        </div>
      </header>

      <div class="po-hoy-porque">${md(d.porQue)}</div>

      ${itemsHTML ? `<div class="po-items">${itemsHTML}</div>` : ''}
      ${bloquesHTML ? `<div class="po-bloques">${bloquesHTML}</div>` : ''}

      <div class="po-hoy-pie">
        <a class="btn ghost" href="#/i1/plan">Ver la semana entera →</a>
      </div>
    </section>`;
  }

  /* ---------------- el resto ---------------- */

  host.innerHTML = `
  <div class="pagina po">

    <header class="po-hero">
      <div class="po-hero-ico">🎯</div>
      <div>
        <div class="pg-kicker">MAT2534 / 253I · Nikola Kamburov</div>
        <h1 class="pg-titulo">Interrogación 1</h1>
        <p class="pg-resumen">Solo lo que entra, y en el orden en el que conviene
          estudiarlo. El capítulo entero está en
          <a href="../">la otra app</a>.</p>
      </div>
      ${cuenta}
    </header>

    ${hoy}

    <a class="po-titular" href="#/i1">
      <div class="po-titular-cifra">${TITULAR.puntos.toFixed(0)}<em>/${PUNTOS_I1}</em></div>
      <div class="po-titular-txt">
        <b>${TITULAR.cuantos} de los ${RUTA.length} items te compran
          ${TITULAR.puntos.toFixed(0)} de los ${PUNTOS_I1} puntos en ${reloj(TITULAR.minutos)}.</b>
        Salen de repartir los puntos de las dos interrogaciones pasadas entre los items
        que hacen falta para resolverlas, y de dividir por lo que cuesta estudiarlos.
        <span class="po-titular-ir">Ver el temario ordenado →</span>
      </div>
    </a>

    <div class="po-accesos">
      <a class="po-acceso" href="#/i1">
        <span class="po-acceso-ico">📚</span>
        <b>El temario</b>
        <em>${RUTA.length} items ordenados por rendimiento</em>
      </a>
      <a class="po-acceso" href="#/i1/pruebas">
        <span class="po-acceso-ico">📝</span>
        <b>Pruebas pasadas</b>
        <em>${PRUEBAS.length} interrogaciones con la solución del profesor</em>
      </a>
      <a class="po-acceso" href="#/i1/plantillas">
        <span class="po-acceso-ico">🧩</span>
        <b>Plantillas repetibles</b>
        <em>${PLANTILLAS.length} moldes que se repiten en las dos pruebas</em>
      </a>
      <a class="po-acceso" href="#/i1/plan">
        <span class="po-acceso-ico">🗓️</span>
        <b>El plan</b>
        <em>${TOTAL_DIAS} días, calculados de la fecha</em>
      </a>
    </div>

    <p class="po-aviso muted">${md(`El orden del temario es **una apuesta**, no un dato del
      curso: sale de dos interrogaciones pasadas y de un criterio que está escrito y se
      puede discutir. La ficha de cada item enseña las dos mitades por separado.
      [Cómo se calcula →](#/i1)`)}</p>
  </div>`;

  tipografiar([host]);
}
