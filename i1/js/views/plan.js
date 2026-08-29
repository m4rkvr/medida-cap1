/* ============================================================
   views/plan.js — la semana entera, de un vistazo

   La portada enseña hoy; esta pantalla enseña el arco. Sirve para dos
   cosas concretas: ver si vas tarde, y ver qué se queda fuera si un día
   se cae.

   Los minutos de cada día NO están escritos en `content/plan.js`: se
   suman del coste de los items que el día coloca, y el coste sale del
   contenido real. Así, si un ejercicio crece o el ranking cambia, la
   semana se recalcula sola.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../../../js/math.js';
import { examenVigente } from '../../../content/examen.js';
import {
  PLAN, indiceDeHoy, minutosDe, minutosDeItem, fichasDe,
  MINUTOS_TOTALES, TOTAL_DIAS
} from '../../content/plan.js';
import { TRAMOS, tramoDe, PUNTOS_I1 } from '../../content/prediccion.js';
import { reloj } from './temario.js';

export function vistaPlan(host) {
  const idx = indiceDeHoy();
  const ex = examenVigente();

  const dia = (d, k) => {
    const estado = k < idx ? 'pasado' : k === idx ? 'hoy' : 'futuro';
    const fichas = fichasDe(d);
    const min = minutosDe(d);
    const pts = fichas.reduce((a, f) => a + f.peso, 0);

    const items = fichas.map(f => {
      const t = TRAMOS[tramoDe(f.i)];
      return `<a class="pl-item" href="#/i1/ej/${f.i}" style="--tc:${t.color}">
        <span class="pl-item-puesto">${f.puesto}</span>
        <span class="pl-item-etq">${mdInline(f.etiqueta)}</span>
        <span class="pl-item-min">${reloj(minutosDeItem(d, f.i))}</span>
      </a>`;
    }).join('');

    const bloques = (d.bloques || []).map(b => `
      <a class="pl-bloque" href="${b.enlace}">
        <span class="pl-bloque-ico">${b.ico}</span>
        <span class="pl-bloque-que">${mdInline(b.que)}</span>
        <span class="pl-bloque-min">${reloj(b.min)}</span>
      </a>`).join('');

    return `<section class="pl-dia ${estado}">
      <header class="pl-dia-cab">
        <div class="pl-dia-n">
          <span class="pl-dia-num">${d.dia}</span>
          <span class="pl-dia-etq">${esc(d.etq)}</span>
        </div>
        <div class="pl-dia-tit">
          <h2>${esc(d.meta)}</h2>
          <div class="pl-dia-cifras">
            <span>⏱️ ${reloj(min)}</span>
            ${fichas.length ? `<span>🎯 ${pts.toFixed(0)} de ${PUNTOS_I1} pts</span>` : ''}
            ${d.modo === 'lectura' ? '<span class="pl-modo">📖 lectura</span>' : ''}
            ${estado === 'hoy' ? '<span class="pl-hoy-chip">hoy</span>' : ''}
          </div>
        </div>
      </header>

      <div class="pl-porque">${md(d.porQue)}</div>

      ${items ? `<div class="pl-items">${items}</div>` : ''}
      ${bloques ? `<div class="pl-bloques">${bloques}</div>` : ''}
    </section>`;
  };

  const restantes = PLAN.slice(Math.max(0, idx)).reduce((a, d) => a + minutosDe(d), 0);

  host.innerHTML = `
  <div class="pagina pl">
    <a class="volver" href="#/">← Hoy</a>

    <header class="pg-hero">
      <div class="pg-hero-ico">🗓️</div>
      <div>
        <div class="pg-kicker">${ex ? `${ex.etiqueta} · ${ex.zona}` : 'sin fecha'}</div>
        <h1 class="pg-titulo">${TOTAL_DIAS} días</h1>
        <p class="pg-resumen">${reloj(MINUTOS_TOTALES)} en total,
          ${idx >= 0 && idx < PLAN.length ? `<b>${reloj(restantes)} de hoy en adelante</b>` : 'repartidos'}.
          El plan no reparte la materia por bloques del libro: la reparte por el
          <a href="#/i1">orden de lo que cae</a>, que a cinco días de la prueba es
          el único orden que paga.</p>
      </div>
    </header>

    <div class="pl-dias">${PLAN.map(dia).join('')}</div>

    <aside class="pg-callout tono-idea">
      <div class="cal-ico">💡</div>
      <div class="cal-cuerpo">
        <div class="cal-tit">Si un día se cae</div>
        ${md(`No lo recuperes: **sáltalo hacia adelante**. Los días están ordenados por
          rendimiento decreciente, así que perder el martes cuesta mucho menos que perder
          el sábado. Lo que nunca conviene es arrastrar el atraso hasta el miércoles, que
          es el día de la prueba a papel.`)}
      </div>
    </aside>
  </div>`;

  tipografiar([host]);
}
