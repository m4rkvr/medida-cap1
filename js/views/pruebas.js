/* ============================================================
   views/pruebas.js — pruebas pasadas del profesor

   Dos vistas: la lista de interrogaciones y el detalle de una.

   La diferencia con los ejercicios del libro es deliberada: aquí
   NO hay escalera ni pista. Una prueba se hace como se hace una
   prueba — con el reloj, sin ayudas — y solo después se compara
   con la solución oficial. Por eso el único botón antes de la
   solución es el cronómetro, y la solución nace cerrada.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../math.js';
import { PRUEBAS, ESTILO, prueba, unidadesDe, totalUnidades, TOTAL_UNIDADES } from '../../content/pruebas.js';
import { REFS, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import { codificar } from '../bombo.js';
import * as audio from '../audio.js';
import { toast, aro } from '../fx.js';
import { noEncontrado } from './comun.js';

/** La ruleta con el bombo puesto solo en las pruebas pasadas. */
const RUTA_RULETA = '#/ruleta?b=' + encodeURIComponent(codificar({
  m: ['pru'], s: null, d: null, t: null, e: null
}));

/* ------------------------------------------------------------ lista */

export function vistaPruebas(host) {
  const filas = PRUEBAS.map(pr => {
    const tot = totalUnidades(pr);
    const pts = pr.problemas.reduce((a, p) => a + p.pts, 0);
    return `<a class="prueba-fila" href="#/prueba/${pr.id}">
      <span class="prueba-anio">${pr.anio}</span>
      <span class="prueba-cuerpo">
        <span class="prueba-titulo">${pr.titulo} · ${pr.periodo}</span>
        <span class="prueba-meta">${pr.problemas.length} problemas · ${tot} apartados · ${pts} pts${
          pr.horario ? ` · ${pr.horario}` : ''}</span>
      </span>
      <span class="prueba-cuenta">→</span>
    </a>`;
  }).join('');

  host.innerHTML = `
  <div class="pagina">
    <header class="pg-hero">
      <div class="pg-hero-ico">📝</div>
      <div>
        <div class="pg-kicker">MAT2535 / 253I · Nikola Kamburov</div>
        <h1 class="pg-titulo">Pruebas pasadas</h1>
        <p class="pg-resumen">Las interrogaciones del curso, con las soluciones oficiales del profesor. Se hacen como se hace una prueba: con el reloj corriendo y sin destapar nada.</p>
      </div>
    </header>

    <div class="ej-resumen">
      <p class="muted"><b>${TOTAL_UNIDADES} apartados</b> en total. Cada uno trae la solución
        del profesor, partida en pasos. También puedes pedir que te los pregunte la ruleta:
        <a href="${RUTA_RULETA}">echar las pruebas al bombo →</a></p>
    </div>

    <div class="prueba-lista">${filas}</div>

    <section class="estilo-caja">
      <h2 class="pg-h2">🔍 Cómo resuelve el profesor</h2>
      <p class="muted">Patrones que se repiten en las dos pruebas. No son del PDF: salen de leerlas y compararlas. Escribir en su forma es la mitad de la nota.</p>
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

export function vistaPrueba(host, id) {
  const pr = prueba(id);
  if (!pr) {
    return noEncontrado(host, {
      que: 'Esa prueba no existe',
      sub: `Hay ${PRUEBAS.length} interrogaciones transcritas.`,
      volver: '#/pruebas', volverTxt: '← Ver las pruebas pasadas'
    });
  }

  const tot = totalUnidades(pr);
  const pts = pr.problemas.reduce((a, p) => a + p.pts, 0);

  /* Una unidad = un problema sin incisos, o un inciso. */
  const unidadHTML = (u, conCabecera) => {
    const sols = u.soluciones || [];
    return `<div class="pb-unidad" data-unidad="${u.id}">
      ${conCabecera ? `<div class="pb-inciso-cab">
        <span class="pb-letra">${u.letra})</span>
        <span class="pb-pts">${u.pts} pts</span>
      </div>` : ''}
      <div class="pb-enunciado">${md(u.enunciado)}</div>

      <div class="pb-acciones">
        <button class="btn ghost" data-ver-sol="${u.id}">
          🗝️ Ver la solución del profesor
        </button>
      </div>

      <div class="pb-sol" data-sol="${u.id}" hidden>
        ${sols.map(sol => `
          <div class="pb-sol-bloque">
            <div class="pb-sol-etq">
              ${sol.etq}${sol.veredicto ? ` <span class="pb-veredicto ${sol.veredicto.toLowerCase()}">${sol.veredicto}</span>` : ''}
            </div>
            <ol class="demo-pasos">${sol.pasos.map(x => `<li>${md(x)}</li>`).join('')}</ol>
            ${sol.nota ? `<aside class="pg-callout tono-ojo pb-nota">
              <div class="cal-ico">🔍</div>
              <div class="cal-cuerpo">
                <div class="cal-tit">Nota de la app, no del profesor</div>
                ${md(sol.nota)}
              </div>
            </aside>` : ''}
          </div>`).join('')}
      </div>
    </div>`;
  };

  const problemas = pr.problemas.map(p => {
    const refs = (p.usa || []).filter(x => REFS.has(x));
    const partes = p.partes && p.partes.length;
    return `<article class="pb-problema" id="${p.id}">
      <header class="pb-cab">
        <div>
          <div class="pb-n">Problema ${p.n} <span class="pb-pts-grande">${p.pts} pts</span></div>
          <h2>${mdInline(p.titulo)}</h2>
        </div>
      </header>

      ${refs.length ? `<div class="ej-refs">
        <span class="muted">Se apoya en</span>
        ${refs.map(x => `<a class="chip-ref" href="#/ref/${x}" title="${esc(etiquetaRef(x))}">${etiquetaCorta(x)}</a>`).join('')}
      </div>` : ''}

      ${partes ? `<div class="pb-preambulo">${md(p.enunciado)}</div>` : ''}
      ${partes
        ? p.partes.map(u => unidadHTML(u, true)).join('')
        : unidadHTML(p, false)}
    </article>`;
  }).join('');

  host.innerHTML = `
  <div class="pagina estrecha prueba">
    <a class="volver" href="#/pruebas">← Pruebas pasadas</a>

    <header class="pb-hero">
      <div class="pb-hero-etq">${pr.titulo} · ${pr.periodo}</div>
      <h1>${pr.fecha}${pr.horario ? ` · ${pr.horario}` : ''}</h1>
      <div class="pb-hero-meta">
        <span>Profesor: <b>${pr.profesor}</b></span>
        <span>Ayudante: ${pr.ayudante}</span>
        <span>${pr.problemas.length} problemas · ${tot} apartados · ${pts} pts</span>
      </div>
    </header>

    <div class="pb-crono" data-crono>
      <div class="crono-cara">
        <span class="crono-tiempo" data-tiempo>00:00</span>
        <span class="crono-etq">tiempo en esta prueba</span>
      </div>
      <button class="btn gold" data-crono-btn>⏱️ Empezar</button>
    </div>

    <div class="pb-problemas">${problemas}</div>

    <div class="ej-acciones">
      <a class="btn gold big" href="${RUTA_RULETA}">
        🎲 Que la ruleta me pregunte las pruebas pasadas
      </a>
    </div>
  </div>`;

  /* ---------------- cronómetro ---------------- */

  /* El reloj vive y muere con esta pantalla: no se guarda en ninguna parte,
     igual que el resto de la app. Sirve para hacer la prueba con la presión
     que toca, que es la mitad del ejercicio. */

  let desde = 0, tic = null;
  const tiempoEl = host.querySelector('[data-tiempo]');
  const cronoBtn = host.querySelector('[data-crono-btn]');

  const pinta = () => {
    const s = Math.floor((Date.now() - desde) / 1000);
    tiempoEl.textContent =
      String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };

  cronoBtn.addEventListener('click', () => {
    audio.click();
    if (tic) {
      clearInterval(tic); tic = null;
      cronoBtn.textContent = '⏱️ Seguir';
      host.querySelector('[data-crono]').classList.remove('corriendo');
    } else {
      desde = Date.now() - (tiempoEl.textContent.split(':').reduce((m, x) => m * 60 + +x, 0) * 1000);
      tic = setInterval(pinta, 1000);
      cronoBtn.textContent = '⏸️ Pausar';
      host.querySelector('[data-crono]').classList.add('corriendo');
      pinta();
    }
  });

  // El reloj no puede sobrevivir a la vista
  const obs = new MutationObserver(() => {
    if (!document.body.contains(tiempoEl)) { clearInterval(tic); obs.disconnect(); }
  });
  obs.observe(document.getElementById('view'), { childList: true });

  /* ---------------- soluciones ---------------- */

  host.querySelectorAll('[data-ver-sol]').forEach(btn => {
    btn.addEventListener('click', () => {
      const caja = host.querySelector(`[data-sol="${btn.dataset.verSol}"]`);
      const abierta = !caja.hidden;
      caja.hidden = abierta;
      btn.textContent = abierta
        ? '🗝️ Ver la solución del profesor'
        : '🙈 Ocultar la solución';
      audio.voltear();
      if (!abierta) {
        caja.classList.add('aparece');
        aro(btn, 'var(--gold)');
        tipografiar([caja]);
      }
    });
  });

  toast('Dale al cronómetro antes de leer nada: la prueba se hace con el reloj',
        { icono: '⏱️', ms: 3400 });

  tipografiar([host]);
}
