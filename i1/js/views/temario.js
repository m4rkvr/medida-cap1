/* ============================================================
   views/temario.js — los 14 items, ordenados por lo que valen

   Dos pantallas:
     #/i1        el temario entero, en tres tramos, ordenado por rendimiento
     #/i1/ej/:i  un item, con su ficha de apuesta encima del contenido

   ── Por qué esta vista no es la de la app grande ─────────────────────
   `../js/views/i1.js` pinta el mismo temario en el orden del
   libro y enlaza a tres pantallas que aquí ya no existen (cierto o falso,
   chuleta, repaso por cajas). Reusarla dejaría enlaces muertos, y sobre
   todo pintaría el orden equivocado: en esta app el temario está ordenado
   por `content/prediccion.js`, no por número.

   El CONTENIDO sigue sin duplicarse: los textos salen de `RUTA`, en
   `../content/i1.js`, y los enunciados de `ejercicio(n)`. Lo
   único que se escribe aquí es la disposición.

   Honestidad, que es el punto delicado de toda la pantalla: la vista
   enseña SIEMPRE las dos columnas que forman la estimación —lo que cayó
   y lo que se apuesta— y dice el tamaño de la muestra en voz alta. Un
   número solo, sin su procedencia, se leería como un dato del curso, y no
   lo es.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../../../js/math.js';
import { RUTA, TEMARIO, FUERA } from '../../../content/i1.js';
import { ejercicio, DIFICULTAD } from '../../../content/ejercicios.js';
import { noEncontrado } from '../../../js/views/comun.js';
import * as audio from '../../../js/audio.js';
import {
  FICHAS, TRAMOS, TITULAR, EVIDENCIA, ficha, tramoDe,
  N_PRUEBAS, W_FRECUENCIA, PUNTOS_I1, TOTAL_MINUTOS
} from '../../content/prediccion.js';
import { PLANTILLAS } from '../../content/plantillas.js';

/* ------------------------------------------------------------ piezas */

/** Minutos como "1 h 15" o "45 min". */
export function reloj(min) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} h ${m}` : `${h} h`;
}

/** Una barra de 0 a 1. Se lee de un vistazo; el número exacto va al lado. */
function barra(p, color) {
  return `<span class="pd-barra" title="${(100 * p).toFixed(0)}%">
    <span class="pd-barra-relleno" style="width:${(100 * p).toFixed(1)}%;background:${color}"></span>
  </span>`;
}

/** El chip del tramo al que pertenece un item. */
function chipTramo(i) {
  const t = TRAMOS[tramoDe(i)];
  return `<span class="pd-chip-tramo" style="--tc:${t.color}">${t.ico} ${t.etq}</span>`;
}

/* ------------------------------------------------------------ #/i1 */

export function vistaTemario(host) {
  const fila = (f) => {
    const d = DIFICULTAD[f.dif];
    const t = TRAMOS[tramoDe(f.i)];
    return `<a class="pd-fila" href="#/i1/ej/${f.i}" style="--tc:${t.color}"
               data-puesto="${f.puesto}" data-item="${f.i}"
               data-p="${f.p}" data-rend="${f.rendimiento}">
      <span class="pd-puesto">${f.puesto}</span>
      <span class="pd-cuerpo">
        <span class="pd-etq">${mdInline(f.etiqueta)}</span>
        <span class="pd-meta">
          <span class="pd-item-n">item ${f.i}</span>
          <span class="pd-bloque">bloque (${f.bloque})</span>
          ${f.ejs.map(n => `<span class="i1-ej-chip">E${n}</span>`).join('')}
          <span class="pd-dif" style="color:${d.color}" title="${esc(d.txt)}">${d.estrellas}</span>
        </span>
      </span>
      <span class="pd-nums">
        <span class="pd-num pd-num-p">
          ${barra(f.p, t.color)}
          <b>${(100 * f.p).toFixed(0)}%</b>
          <em>probable</em>
        </span>
        <span class="pd-num">
          <b>${reloj(f.coste)}</b>
          <em>de estudio</em>
        </span>
        <span class="pd-num pd-num-peso">
          <b>${f.peso.toFixed(1)}</b>
          <em>pts de ${PUNTOS_I1}</em>
        </span>
        <span class="pd-num pd-num-rend">
          <b>${f.rendimiento.toFixed(1)}</b>
          <em>pts/hora</em>
        </span>
      </span>
    </a>`;
  };

  const tramo = (t, k) => {
    const min = t.fichas.reduce((a, f) => a + f.coste, 0);
    const pts = t.fichas.reduce((a, f) => a + f.peso, 0);
    return `<section class="pd-tramo" style="--tc:${t.color}">
      <header class="pd-tramo-cab">
        <span class="pd-tramo-ico">${t.ico}</span>
        <div>
          <h2>${t.etq}</h2>
          <div class="pd-tramo-cifras">
            ${t.fichas.length} items · ${reloj(min)} · ${pts.toFixed(0)} de los ${PUNTOS_I1} puntos
          </div>
        </div>
      </header>
      <div class="pd-tramo-txt">${md(t.txt)}</div>
      <div class="pd-lista">${t.fichas.map(fila).join('')}</div>
    </section>`;
  };

  /* La tabla de evidencia. Es lo que hace auditable todo lo demás: los 7
     problemas reales y a qué items se les han apuntado sus puntos. */
  const evidencia = EVIDENCIA.map(e => `
    <tr>
      <td><a href="#/i1/prueba/${e.prueba}">${e.prueba.includes('2020') ? '2020' : '2021'}</a></td>
      <td class="pd-ev-pr">P${e.n}${e.problema.match(/[a-c]$/) ? e.problema.slice(-1) : ''}</td>
      <td class="pd-ev-pts">${e.pts}</td>
      <td class="pd-ev-tit">${mdInline(e.titulo)}
        <div class="pd-ev-porque">${md(e.porQue)}</div>
      </td>
      <td class="pd-ev-items">${Object.entries(e.reparto)
        .sort((a, b) => b[1] - a[1])
        .map(([i, w]) => `<a class="pd-ev-chip" href="#/i1/ej/${i}"
             title="${esc(ficha(i).etiqueta.replace(/[$\\]/g, ''))}">
             ${i}<em>${(e.pts * w).toFixed(w === 1 ? 0 : 1)}</em></a>`).join('')}</td>
    </tr>`).join('');

  host.innerHTML = `
  <div class="pagina i1 pd">

    <header class="pg-hero i1-hero">
      <div class="pg-hero-ico">🎯</div>
      <div>
        <div class="pg-kicker">MAT2534 / 253I · Nikola Kamburov</div>
        <h1 class="pg-titulo">El temario, por orden de lo que cae</h1>
        <p class="pg-resumen">Los ${RUTA.length} items del temario oficial, ordenados por
          <b>puntos esperados por hora de estudio</b>. Ni por número, ni por el orden del
          libro: por lo que compra cada hora que le dediques.</p>
      </div>
    </header>

    <div class="pd-titular">
      <div class="pd-titular-cifra">${TITULAR.puntos.toFixed(0)}<em>/${PUNTOS_I1}</em></div>
      <div class="pd-titular-txt">
        <b>${TITULAR.cuantos} items te compran ${TITULAR.puntos.toFixed(0)} de los ${PUNTOS_I1} puntos
          en ${reloj(TITULAR.minutos)}.</b>
        Son el ${TITULAR.porcentajePuntos.toFixed(0)}&nbsp;% del valor esperado de la prueba
        por el ${TITULAR.porcentajeTiempo.toFixed(0)}&nbsp;% del tiempo que costaría estudiarlo todo
        (${reloj(TOTAL_MINUTOS)}). Son los items
        ${TITULAR.items.map(i => `<a href="#/i1/ej/${i}">${i}</a>`).join(', ')}.
      </div>
    </div>

    <details class="pd-metodo">
      <summary>Cómo sale este orden — y por qué no te lo creas del todo</summary>
      <div class="pd-metodo-cuerpo">
        ${md(`La muestra son **${N_PRUEBAS} interrogaciones**. Con dos pruebas no se puede
          calcular una probabilidad; se puede hacer una apuesta razonada y enseñar las
          cartas. Eso es lo que hay aquí, y por eso cada item lleva sus dos mitades
          separadas en su ficha.`)}
        <ol class="pd-metodo-pasos">
          <li>${md(`**Lo que cayó.** Los ${EVIDENCIA.length} problemas de las dos I1 pasadas,
            con sus puntos repartidos entre los items que hacen falta para resolverlos
            (la tabla de abajo). De ahí sale una frecuencia suavizada: un item que no
            ha caído nunca **no** baja a cero, porque con dos pruebas nadie puede
            afirmar que algo es imposible.`)}</li>
          <li>${md(`**Lo que se apuesta.** Un prior por item: cuánta maquinaria del
            capítulo hay que atravesar para llegar a él. Es criterio, no dato, y cada
            uno lleva su motivo escrito en su ficha.`)}</li>
          <li>${md(`La estimación mezcla las dos, con un ${(100 * W_FRECUENCIA).toFixed(0)} % de
            peso para lo que cayó.`)}</li>
          <li>${md(`**Lo que cuesta.** Minutos calculados del contenido real: los escalones
            del esqueleto, los miniejercicios y la dificultad de cada ejercicio. No es
            una estimación a ojo.`)}</li>
          <li>${md(`**El orden final** es \`puntos esperados ÷ horas\`. Por eso *Medibilidad
            de productos*, que cayó de 18 puntos, no es el primero: cuesta hora y media.`)}</li>
        </ol>
        ${md(`Los puntos de cada item suman ${PUNTOS_I1} entre los catorce, pero los items
          **se solapan** —un problema de prueba toca varios a la vez—, así que ese reparto
          distribuye lo compartido. La lectura correcta de "${FICHAS[0].peso.toFixed(1)} puntos" no es
          *"si estudio esto gano ${FICHAS[0].peso.toFixed(1)} puntos"*, sino *"esto es lo que me juego aquí"*.`)}
      </div>
    </details>

    <div class="pd-orden">
      <span class="filtro-etq">Ordenar por</span>
      <button class="filtro activo" data-orden="rend">rendimiento</button>
      <button class="filtro" data-orden="p">probabilidad</button>
      <button class="filtro" data-orden="item">número de item</button>
    </div>

    <div class="pd-tramos">${TRAMOS.map(tramo).join('')}</div>

    <section class="pd-evidencia">
      <h2 class="pg-h2">📋 De dónde sale cada número</h2>
      <p class="muted">Los ${EVIDENCIA.length} problemas de las dos interrogaciones pasadas, con
        sus puntos reales y a qué items se los apunta este modelo. Suman
        ${EVIDENCIA.reduce((a, e) => a + e.pts, 0)} puntos: los ${PUNTOS_I1} de cada prueba.
        Si un reparto te parece mal, es aquí donde se discute.</p>
      <div class="pg-tabla-wrap">
        <table class="pg-tabla pd-tabla">
          <thead><tr>
            <th>Año</th><th>Prob.</th><th>Pts</th><th>Qué pedía</th><th>Items</th>
          </tr></thead>
          <tbody>${evidencia}</tbody>
        </table>
      </div>
    </section>

    <section class="i1-fuera">
      ${md(FUERA.texto)}
    </section>

    <div class="ej-acciones">
      <a class="btn gold big" href="#/i1/ej/${FICHAS[0].i}">Empezar por el número 1 →</a>
      <a class="btn ghost" href="#/i1/plantillas">🧩 Las ${PLANTILLAS.length} plantillas</a>
      <a class="btn ghost" href="#/i1/pruebas">📝 Las pruebas pasadas</a>
    </div>
  </div>`;

  /* ---------------- reordenar ----------------

     Reordenar mueve los nodos que ya existen en vez de repintar: así no se
     pierde el foco ni hay que volver a llamar a MathJax sobre las etiquetas,
     que es lo caro de esta pantalla. Al ordenar por algo que no son los
     tramos, los tramos se aplanan en una lista sola — mezclarlos sería
     enseñar dos ordenaciones a la vez.                                     */

  const tramos = host.querySelector('.pd-tramos');
  const listas = [...host.querySelectorAll('.pd-lista')];
  const filas = [...host.querySelectorAll('.pd-fila')];
  const unica = document.createElement('div');
  unica.className = 'pd-lista pd-lista-plana';
  unica.hidden = true;
  tramos.after(unica);

  const CLAVES = {
    rend: (a, b) => +a.dataset.puesto - +b.dataset.puesto,
    p:    (a, b) => +b.dataset.p - +a.dataset.p,
    item: (a, b) => +a.dataset.item - +b.dataset.item
  };

  host.querySelectorAll('[data-orden]').forEach(btn => {
    btn.addEventListener('click', () => {
      host.querySelectorAll('[data-orden]').forEach(b => b.classList.toggle('activo', b === btn));
      const clave = btn.dataset.orden;
      audio.tick();

      if (clave === 'rend') {
        // Vuelven cada una a su tramo, en el orden del ranking.
        filas.sort(CLAVES.rend).forEach(f => {
          listas[tramoDe(+f.dataset.item)].appendChild(f);
        });
        unica.hidden = true;
        tramos.hidden = false;
        return;
      }
      filas.sort(CLAVES[clave]).forEach(f => unica.appendChild(f));
      tramos.hidden = true;
      unica.hidden = false;
    });
  });

  tipografiar([host]);
}

/* ------------------------------------------------------------ #/i1/ej/:i */

export function vistaItem(host, i) {
  const f = ficha(i);
  const x = RUTA.find(v => v.i === Number(i));
  if (!f || !x) {
    return noEncontrado(host, {
      que: 'Ese item del temario no existe',
      sub: `El temario de la I1 tiene ${RUTA.length} items, del 1 al ${RUTA.length}.`,
      volver: '#/i1', volverTxt: '← Ver el temario'
    });
  }

  const t = TRAMOS[tramoDe(f.i)];
  const bloque = TEMARIO.find(b => b.n === f.bloque);

  /* Anterior y siguiente van por RANKING, no por número: el orden en el que
     se recorre esta app es el del ranking, y saltar del puesto 3 al item 5
     sería contradecir la pantalla anterior. */
  const prev = FICHAS[f.puesto - 2] || null;
  const sig  = FICHAS[f.puesto] || null;

  const lista = (titulo, ico, arr, clase) => !arr || !arr.length ? '' : `
    <section class="${clase}">
      <h3>${ico} ${titulo}</h3>
      <ul>${arr.map(p => `<li>${md(p)}</li>`).join('')}</ul>
    </section>`;

  const ejsHTML = x.ejs.map(n => {
    const e = ejercicio(n);
    if (!e) return '';
    const d = DIFICULTAD[e.dif];
    return `<a class="pd-ej" href="#/ej/${n}">
      <span class="pd-ej-n">E${n}</span>
      <span class="pd-ej-cuerpo">
        <b>${mdInline(e.titulo)}</b>
        <em>${(e.esqueleto || []).length} escalones · <span style="color:${d.color}">${d.estrellas}</span></em>
      </span>
      <span class="pd-ej-ir">resolverlo →</span>
    </a>`;
  }).join('');

  const evid = f.evidencia.length ? `
    <div class="pd-ficha-ev">
      <div class="pd-ficha-ev-etq">Ha caído en</div>
      ${f.evidencia.map(e => `
        <a class="pd-ev-linea" href="#/i1/prueba/${e.prueba}">
          <b>${e.prueba.includes('2020') ? '2020' : '2021'} · Problema ${e.n}</b>
          <span>${mdInline(e.titulo)}</span>
          <em>${e.puntos.toFixed(e.parte === 1 ? 0 : 1)} pts atribuidos${
            e.parte < 1 ? ` (${(100 * e.parte).toFixed(0)} % del problema)` : ''}</em>
        </a>`).join('')}
    </div>`
    : `<div class="pd-ficha-ev pd-ficha-ev-vacio">
        <div class="pd-ficha-ev-etq">Ha caído en</div>
        <p>En ninguna de las ${N_PRUEBAS} interrogaciones transcritas. Eso baja su
           estimación, pero no a cero: con dos pruebas de muestra, "no ha salido"
           no significa "no sale".</p>
      </div>`;

  host.innerHTML = `
  <div class="pagina i1 pd-item">
    <a class="volver" href="#/i1">← El temario</a>

    <header class="i1-item-cab pd-item-cab" style="--tc:${t.color}">
      <div class="i1-item-kicker">
        Item ${f.i} del temario · bloque (${f.bloque})${bloque ? ` · ${esc(bloque.libro)}` : ''}
      </div>
      <h1>${mdInline(f.etiqueta)}</h1>
      <div class="i1-item-fuente-grande">${esc(f.fuente)}</div>
      <div class="pd-item-chips">
        ${chipTramo(f.i)}
        <span class="pd-chip-puesto">nº ${f.puesto} de ${FICHAS.length} por rendimiento</span>
      </div>
    </header>

    <section class="pd-ficha">
      <div class="pd-ficha-nums">
        <div class="pd-ficha-num">
          <b>${(100 * f.p).toFixed(0)}%</b><em>probable</em>
          ${barra(f.p, t.color)}
        </div>
        <div class="pd-ficha-num">
          <b>${reloj(f.coste)}</b><em>de estudio</em>
        </div>
        <div class="pd-ficha-num">
          <b>${f.peso.toFixed(1)}</b><em>puntos de ${PUNTOS_I1}</em>
        </div>
        <div class="pd-ficha-num pd-ficha-rend">
          <b>${f.rendimiento.toFixed(1)}</b><em>puntos por hora</em>
        </div>
      </div>

      <div class="pd-ficha-desglose">
        <div class="pd-mitad">
          <div class="pd-mitad-etq">Lo que cayó
            <span>${f.veces} de ${N_PRUEBAS} pruebas · ${f.puntosPasados.toFixed(1)} pts</span></div>
          ${barra(f.frecuencia, t.color)}
          <b>${(100 * f.frecuencia).toFixed(0)}%</b>
        </div>
        <div class="pd-mitad">
          <div class="pd-mitad-etq">Lo que se apuesta
            <span>criterio, no dato</span></div>
          ${barra(f.prior, '#8a8f98')}
          <b>${(100 * f.prior).toFixed(0)}%</b>
        </div>
      </div>

      <div class="pd-ficha-porque">${md(f.porQueApuesta)}</div>

      ${evid}

      <div class="pd-ficha-coste">
        ${md(`**El coste sale de aquí:** ${f.escalones} escalones de demostración,
          ${f.minis} miniejercicios y dificultad ${f.dif} de 4. Si sale, vale unos
          **${f.siCae} puntos** — el tamaño que tuvo cuando cayó, o el de los problemas
          comparables.`)}
      </div>
    </section>

    <section class="i1-porque">
      <div class="i1-porque-etq">Por qué entra</div>
      ${md(x.porQueEntra)}
    </section>

    <section class="i1-ocurre">
      <h3>💡 Cómo se te ocurre</h3>
      ${md(x.comoSeTeOcurre)}
    </section>

    ${lista('Qué mira el corrector', '🔍', x.queMiraElCorrector, 'i1-corrector')}
    ${lista('Errores que restan puntos', '⚠️', x.errores, 'i1-errores')}
    ${lista('Variantes que podrían salir', '🔀', x.variantes, 'i1-variantes')}

    <section class="pd-ejs">
      <h3>📝 El ejercicio${x.ejs.length > 1 ? 's' : ''} de este item</h3>
      ${ejsHTML}
    </section>

    <nav class="i1-nav pd-nav">
      ${prev ? `<a class="btn ghost" href="#/i1/ej/${prev.i}">← nº ${prev.puesto} · ${esc(
        prev.etiqueta.replace(/[$\\]/g, '').slice(0, 34))}</a>` : '<span></span>'}
      ${sig ? `<a class="btn gold" href="#/i1/ej/${sig.i}">nº ${sig.puesto} · ${esc(
        sig.etiqueta.replace(/[$\\]/g, '').slice(0, 34))} →</a>` : '<span></span>'}
    </nav>
  </div>`;

  tipografiar([host]);
}
