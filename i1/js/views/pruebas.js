/* ============================================================
   views/pruebas.js — las dos interrogaciones pasadas

   Es la ÚNICA pantalla de practicar que queda en esta app, así que carga
   con lo que antes estaba repartido: el formato de la prueba, el estilo
   del profesor y —lo nuevo— el puente con el temario.

   El puente es lo que la separa de la vista equivalente de la app grande:
   cada problema enseña **a qué items del temario se le apuntan sus
   puntos**, que es exactamente el reparto con el que `content/prediccion.js`
   ordena el temario. Así la apuesta se puede auditar desde los dos lados:
   desde el item ("¿dónde cayó esto?") y desde el problema ("¿qué hay que
   saber para resolverlo?").

   Lo demás es igual que en la app grande y por el mismo motivo: aquí NO
   hay pista ni escalera. Una prueba se hace como se hace una prueba —con
   el reloj y sin ayudas— y solo después se compara. Por eso el único botón
   antes de la solución es el cronómetro y la solución nace cerrada.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../../../js/math.js';
import {
  PRUEBAS, ESTILO, prueba, totalUnidades, TOTAL_UNIDADES
} from '../../../content/pruebas.js';
import { REFS, etiquetaCorta, etiquetaRef } from '../../../content/index.js';
import { noEncontrado } from '../../../js/views/comun.js';
import * as audio from '../../../js/audio.js';
import { aro } from '../../../js/fx.js';
import { EVIDENCIA, ficha, TRAMOS, tramoDe } from '../../content/prediccion.js';

/* Los items que alimenta un problema, sacados de la tabla de evidencia. La
   clave es el id del problema o la del apartado ('2021-1.1a'), según cómo
   esté repartido: el Cierto o Falso de 2021 reparte por apartado. */
function itemsDe(idProblema) {
  const e = EVIDENCIA.find(x => x.problema === idProblema);
  if (!e) return [];
  return Object.entries(e.reparto)
    .sort((a, b) => b[1] - a[1])
    .map(([i, w]) => ({ ficha: ficha(i), puntos: e.pts * w, parte: w }));
}

function chipsItems(idProblema) {
  const items = itemsDe(idProblema);
  if (!items.length) return '';
  return `<div class="pb-items">
    <span class="muted">Alimenta los items</span>
    ${items.map(({ ficha: f, puntos, parte }) => {
      const t = TRAMOS[tramoDe(f.i)];
      return `<a class="pb-item-chip" href="#/i1/ej/${f.i}" style="--tc:${t.color}"
                 title="${esc(f.etiqueta.replace(/[$\\]/g, ''))} · nº ${f.puesto} del ranking">
        ${t.ico} item ${f.i}
        <em>${puntos.toFixed(parte === 1 ? 0 : 1)} pts</em>
      </a>`;
    }).join('')}
  </div>`;
}

/* ------------------------------------------------------------ lista */

export function vistaPruebasI1(host) {
  const filas = PRUEBAS.map(pr => {
    const pts = pr.problemas.reduce((a, p) => a + p.pts, 0);
    return `<a class="prueba-fila" href="#/i1/prueba/${pr.id}">
      <span class="prueba-anio">${pr.anio}</span>
      <span class="prueba-cuerpo">
        <span class="prueba-titulo">${pr.titulo} · ${pr.periodo}</span>
        <span class="prueba-meta">${pr.problemas.length} problemas · ${totalUnidades(pr)} apartados
          · ${pts} pts${pr.horario ? ` · ${pr.horario}` : ''}</span>
      </span>
      <span class="prueba-cuenta">→</span>
    </a>`;
  }).join('');

  /* El formato, sacado de las dos pruebas y no de un anuncio del curso: es
     lo que de verdad se sabe sobre cómo será la de este año. */
  const formato = PRUEBAS.map(pr => {
    const ps = pr.problemas.map(p => p.pts).join(' + ');
    return `<li>${md(`**${pr.anio}** — ${pr.problemas.length} problemas de ${ps} puntos${
      pr.horario ? `, en ${pr.horario.replace('–', ' a ')}` : ''}${
      pr.problemas[0].titulo.toLowerCase().includes('cierto')
        ? '. Abre con un **Cierto o Falso** de tres apartados'
        : ''}.`)}</li>`;
  }).join('');

  host.innerHTML = `
  <div class="pagina">
    <a class="volver" href="#/">← Hoy</a>

    <header class="pg-hero">
      <div class="pg-hero-ico">📝</div>
      <div>
        <div class="pg-kicker">MAT2535 / 253I · Nikola Kamburov</div>
        <h1 class="pg-titulo">Pruebas pasadas</h1>
        <p class="pg-resumen">Las ${PRUEBAS.length} interrogaciones del curso, con las
          soluciones oficiales del profesor. ${TOTAL_UNIDADES} apartados en total, cada uno
          partido en pasos. Se hacen con el reloj corriendo y sin destapar nada.</p>
      </div>
    </header>

    <div class="prueba-lista">${filas}</div>

    <section class="pb-formato">
      <h2 class="pg-h2">📐 Qué forma tiene la prueba</h2>
      <ul class="pb-formato-lista">${formato}</ul>
      ${md(`Dos pruebas no hacen un patrón, pero sí marcan un rango: **60 puntos**, entre
        tres y cuatro problemas, y en 2021 la cuarta parte de la nota fue un *Cierto o
        Falso*. En su pauta el profesor puntúa explícitamente que digas **qué hipótesis
        falta** cuando algo es falso — no basta con el contraejemplo.`)}
    </section>

    <section class="pb-mapa">
      <h2 class="pg-h2">🔗 Qué alimentó cada problema</h2>
      <p class="muted">El reparto con el que se ordena el temario, visto desde el otro
        lado: qué items del temario hacen falta para resolver cada problema pasado.
        <a href="#/i1">El ranking sale de aquí →</a></p>
      <div class="pb-mapa-lista">
        ${EVIDENCIA.map(e => `
          <a class="pb-mapa-fila" href="#/i1/prueba/${e.prueba}">
            <span class="pb-mapa-anio">${e.prueba.includes('2020') ? '2020' : '2021'}</span>
            <span class="pb-mapa-p">P${e.n}${/[a-c]$/.test(e.problema) ? e.problema.slice(-1) : ''}</span>
            <span class="pb-mapa-tit">${mdInline(e.titulo)}</span>
            <span class="pb-mapa-pts">${e.pts} pts</span>
            <span class="pb-mapa-items">${Object.keys(e.reparto)
              .map(i => `<span class="pb-mapa-chip">${i}</span>`).join('')}</span>
          </a>`).join('')}
      </div>
    </section>

    <section class="estilo-caja">
      <h2 class="pg-h2">✍️ Cómo resuelve el profesor</h2>
      <p class="muted">Patrones que se repiten en las dos. No son del PDF: salen de leerlas
        y compararlas. Escribir en su forma es la mitad de la nota.</p>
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

export function vistaPruebaI1(host, id) {
  const pr = prueba(id);
  if (!pr) {
    return noEncontrado(host, {
      que: 'Esa prueba no existe',
      sub: `Hay ${PRUEBAS.length} interrogaciones transcritas.`,
      volver: '#/i1/pruebas', volverTxt: '← Ver las pruebas pasadas'
    });
  }

  const tot = totalUnidades(pr);
  const pts = pr.problemas.reduce((a, p) => a + p.pts, 0);

  /* Una unidad = un problema sin incisos, o un inciso. */
  const unidadHTML = (u, conCabecera) => `
    <div class="pb-unidad" data-unidad="${u.id}">
      ${conCabecera ? `<div class="pb-inciso-cab">
        <span class="pb-letra">${u.letra})</span>
        <span class="pb-pts">${u.pts} pts</span>
      </div>` : ''}
      <div class="pb-enunciado">${md(u.enunciado)}</div>
      ${conCabecera ? chipsItems(u.id) : ''}

      <div class="pb-acciones">
        <button class="btn ghost" data-ver-sol="${u.id}">🗝️ Ver la solución del profesor</button>
      </div>

      <div class="pb-sol" data-sol="${u.id}" hidden>
        ${(u.soluciones || []).map(sol => `
          <div class="pb-sol-bloque">
            <div class="pb-sol-etq">
              ${sol.etq}${sol.veredicto
                ? ` <span class="pb-veredicto ${sol.veredicto.toLowerCase()}">${sol.veredicto}</span>`
                : ''}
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
        ${refs.map(x => `<a class="chip-ref" href="#/ref/${x}"
            title="${esc(etiquetaRef(x))}">${etiquetaCorta(x)}</a>`).join('')}
      </div>` : ''}

      ${chipsItems(p.id)}

      ${partes ? `<div class="pb-preambulo">${md(p.enunciado)}</div>` : ''}
      ${partes ? p.partes.map(u => unidadHTML(u, true)).join('') : unidadHTML(p, false)}
    </article>`;
  }).join('');

  host.innerHTML = `
  <div class="pagina estrecha prueba">
    <a class="volver" href="#/i1/pruebas">← Pruebas pasadas</a>

    <header class="pb-hero">
      <div class="pb-hero-etq">${pr.titulo} · ${pr.periodo}</div>
      <h1>${pr.fecha}${pr.horario ? ` · ${pr.horario}` : ''}</h1>
      <div class="pb-hero-meta">
        <span>Profesor: <b>${pr.profesor}</b></span>
        ${pr.ayudante ? `<span>Ayudante: ${pr.ayudante}</span>` : ''}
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
      <a class="btn gold big" href="#/i1">Ver qué items alimenta esta prueba →</a>
    </div>
  </div>`;

  /* ---------------- cronómetro ----------------

     El reloj vive y muere con esta pantalla: no se guarda en ninguna parte,
     igual que el resto de la app. Sirve para hacer la prueba con la presión
     que toca, que es la mitad del ejercicio.                                */

  let desde = 0, tic = null;
  const tiempoEl = host.querySelector('[data-tiempo]');
  const cronoBtn = host.querySelector('[data-crono-btn]');
  const cronoCaja = host.querySelector('[data-crono]');

  const pinta = () => {
    const s = Math.floor((Date.now() - desde) / 1000);
    tiempoEl.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' +
                           String(s % 60).padStart(2, '0');
  };

  cronoBtn.addEventListener('click', () => {
    audio.click();
    if (tic) {
      clearInterval(tic); tic = null;
      cronoBtn.textContent = '⏱️ Seguir';
      cronoCaja.classList.remove('corriendo');
    } else {
      desde = Date.now() -
        (tiempoEl.textContent.split(':').reduce((m, x) => m * 60 + +x, 0) * 1000);
      tic = setInterval(pinta, 1000);
      cronoBtn.textContent = '⏸️ Pausar';
      cronoCaja.classList.add('corriendo');
      pinta();
    }
  });

  // El reloj no puede sobrevivir a la vista.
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

  tipografiar([host]);
}
