/* ============================================================
   views/i1.js — la sección de la Interrogación 1

   Tres pantallas de lectura:
     #/i1           el centro: cuenta atrás, temario, los 14 ejercicios
     #/i1/ej/:i     un ejercicio del temario con su capa de examen
     #/i1/chuleta   lo que hay que saber de memoria + errores típicos

   Las dos de practicar (cierto o falso y el repaso por cajas) viven en
   `views/i1-repaso.js`.

   Ningún enunciado se escribe aquí: `RUTA` apunta a `content/ejercicios.js`
   por número y esta vista los va a buscar con `ejercicio(n)`. Así no hay dos
   copias del mismo texto.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../math.js';
import { TEMARIO, FUERA, RUTA, itemRuta, CHULETA, ERRORES, VF, EJS_DEL_TEMARIO }
  from '../../content/i1.js';
import { ejercicio, DIFICULTAD } from '../../content/ejercicios.js';
import { minisDe } from '../../content/miniejercicios.js';
import { REFS, etiquetaCorta, etiquetaRef, seccion } from '../../content/index.js';
import { examenVigente, faltaPara } from '../../content/examen.js';
import { codificar } from '../bombo.js';
import * as audio from '../audio.js';
import { noEncontrado } from './comun.js';

/* ------------------------------------------------------------ piezas comunes */

/** La dificultad de un item = la del ejercicio más duro que lo compone. */
function difDeItem(x) {
  return Math.max(...x.ejs.map(n => (ejercicio(n) || { dif: 1 }).dif));
}

/** El bombo de la I1: todo el material de §1 a §4, que es lo que entra. */
export function rutaRuletaI1() {
  return '#/ruleta?b=' + encodeURIComponent(codificar({
    m: null, s: ['s1', 's2', 's3', 's4'], d: null, t: null, e: null
  }));
}

/** La ruleta con el bombo puesto en los ejercicios de un item concreto. */
function rutaRuletaItem(x) {
  return '#/ruleta?b=' + encodeURIComponent(codificar({
    m: ['esc', 'enu'], s: null, d: null, t: null, e: x.ejs.map(String)
  }));
}

/** Chips a los teoremas que un texto menciona con [[id]]. */
function chipsDeRefs(texto) {
  const ids = [...new Set((String(texto).match(/\[\[([a-z0-9.\-]+)/gi) || [])
    .map(x => x.replace('[[', '')))].filter(id => REFS.has(id));
  if (!ids.length) return '';
  return `<div class="i1-refs"><span class="muted">Se apoya en</span>${ids.map(id =>
    `<a class="chip-ref" href="#/ref/${id}" title="${esc(etiquetaRef(id))}">${etiquetaCorta(id)}</a>`
  ).join('')}</div>`;
}

/* ------------------------------------------------------------ #/i1 */

export function vistaI1(host) {
  const ex = examenVigente();

  const filaItem = (x) => {
    const d = DIFICULTAD[difDeItem(x)];
    const ejs = x.ejs.map(n => {
      const e = ejercicio(n);
      return `<span class="i1-ej-chip" title="${esc(e ? e.titulo : '')}">E${n}</span>`;
    }).join('');
    return `<a class="i1-item" href="#/i1/ej/${x.i}">
      <span class="i1-item-n">${x.i}</span>
      <span class="i1-item-cuerpo">
        <span class="i1-item-etq">${mdInline(x.etiqueta)}</span>
        <span class="i1-item-fuente">${esc(x.fuente)}</span>
      </span>
      <span class="i1-item-ejs">${ejs}</span>
      <span class="i1-item-dif" style="color:${d.color}" title="${d.txt}">${d.estrellas}</span>
    </a>`;
  };

  const bloque = (t) => `
    <section class="i1-bloque" style="--bc:${t.color}">
      <header class="i1-bloque-cab">
        <span class="i1-bloque-ico">${t.ico}</span>
        <div>
          <div class="i1-bloque-n">Bloque (${t.n}) · ${esc(t.libro)}</div>
          <h3>${mdInline(t.titulo)}</h3>
        </div>
        <span class="i1-bloque-cuenta">${t.items.length} ej.</span>
      </header>
      <div class="i1-bloque-resumen">${md(t.resumen)}</div>
      <ul class="i1-puntos">${t.puntos.map(p => `<li>${md(p)}</li>`).join('')}</ul>
      <div class="i1-bloque-pie">
        <div class="i1-bloque-refs">
          ${t.refs.filter(id => REFS.has(id)).map(id =>
            `<a class="chip-ref" href="#/ref/${id}" title="${esc(etiquetaRef(id))}">${etiquetaCorta(id)}</a>`
          ).join('')}
        </div>
        <div class="i1-bloque-links">
          ${t.secciones.map(s => {
            const sec = seccion(s);
            return sec ? `<a class="btn ghost peq" href="#/s/${s}">📖 §${sec.num} ${esc(sec.titulo)}</a>` : '';
          }).join('')}
        </div>
      </div>
    </section>`;

  host.innerHTML = `
  <div class="pagina i1">

    <header class="pg-hero i1-hero">
      <div class="pg-hero-ico">🎯</div>
      <div>
        <div class="pg-kicker">MAT2534 / 253I · Nikola Kamburov</div>
        <h1 class="pg-titulo">Interrogación 1</h1>
        <p class="pg-resumen">Todo lo que dice el temario oficial, en un sitio: los tres bloques de materia, los ${RUTA.length} ejercicios de práctica resueltos con lo que espera el corrector, ${VF.length} fichas de Cierto o Falso con sus contraejemplos, y la chuleta de lo que hay que saber de memoria.</p>
      </div>
    </header>

    <div data-examen></div>

    <!-- El puente a la app corta. Va ARRIBA del todo y no al pie porque a
         pocos días de la prueba es la respuesta más útil de esta pantalla:
         aquí está todo lo que entra, allí está en qué orden atacarlo. -->
    <a class="i1-app-corta" href="i1/">
      <span class="i1-app-corta-ico">🎯</span>
      <span class="i1-app-corta-txt">
        <b>¿Poco tiempo? Hay una app solo para la I1</b>
        <span>El mismo temario, pero ordenado por lo que de verdad cae en la
          prueba, con lo que cuesta estudiar cada item y un plan por días.</span>
      </span>
      <span class="i1-app-corta-ir">Abrirla →</span>
    </a>

    <nav class="i1-accesos">
      <a class="i1-acceso destacado" href="#/i1/repaso">
        <span class="i1-acceso-ico">🗂️</span>
        <span class="i1-acceso-txt">
          <b>Repaso por cajas</b>
          <span>Una sesión que termina: pasas el mazo entero hasta dominarlo</span>
        </span>
      </a>
      <a class="i1-acceso" href="#/i1/vf">
        <span class="i1-acceso-ico">⚖️</span>
        <span class="i1-acceso-txt">
          <b>Cierto o falso</b>
          <span>${VF.length} fichas con el formato de la pregunta 1</span>
        </span>
      </a>
      <a class="i1-acceso" href="#/i1/chuleta">
        <span class="i1-acceso-ico">📋</span>
        <span class="i1-acceso-txt">
          <b>Chuleta y errores típicos</b>
          <span>${CHULETA.length} bloques de memoria · ${ERRORES.length} fallos que restan</span>
        </span>
      </a>
      <a class="i1-acceso" href="${rutaRuletaI1()}">
        <span class="i1-acceso-ico">🎰</span>
        <span class="i1-acceso-txt">
          <b>La ruleta, solo con lo que entra</b>
          <span>Todo el material de §1 a §4, al azar</span>
        </span>
      </a>
    </nav>

    <section class="i1-temario">
      <h2 class="pg-h2">El temario, bloque a bloque</h2>
      ${TEMARIO.map(bloque).join('')}

      <aside class="pg-callout tono-trampa i1-fuera">
        <div class="cal-ico">⚠️</div>
        <div class="cal-cuerpo">
          <div class="cal-tit">Lo que no entra</div>
          ${md(FUERA.texto)}
        </div>
      </aside>
    </section>

    <section class="i1-ruta-caja">
      <h2 class="pg-h2">Los ${RUTA.length} ejercicios de práctica</h2>
      <p class="muted">Los del PDF, en su orden. Nueve vienen de Stein–Shakarchi y ya estaban resueltos en esta app; los otros ${RUTA.length - 9} son de Tao y del profesor y se escribieron para esto. Cada uno lleva encima lo que no está en el libro: cómo se te ocurre, qué mira el corrector, qué errores restan y qué variantes podrían preguntar.</p>
      <div class="i1-ruta">${RUTA.map(filaItem).join('')}</div>
      <div class="i1-ruta-pie">
        <a class="btn gold big" href="#/i1/ej/1">Empezar por el primero →</a>
        <a class="btn ghost" href="#/ejercicios">Ver los ${EJS_DEL_TEMARIO.length} ejercicios en la lista completa</a>
      </div>
    </section>

  </div>`;

  pintarCuentaAtras(host, ex);
  tipografiar([host]);
}

/**
 * La tira de la cuenta atrás.
 *
 * Es la misma de la portada, y por el mismo motivo se repinta solo los cuatro
 * números en su sitio en vez de rehacer el bloque: así no parpadea y el enlace
 * de al lado se puede pulsar sin que un repintado se lo lleve por delante. El
 * intervalo se apaga solo cuando la tira sale del DOM.
 */
function pintarCuentaAtras(host, ex) {
  const caja = host.querySelector('[data-examen]');
  if (!caja) return;
  if (!ex) { caja.remove(); return; }

  const casilla = (n, etq) => `
    <div class="cd-casilla"><b data-cd="${etq}">${String(n).padStart(2, '0')}</b><span>${etq}</span></div>`;
  const reloj = f => casilla(f.dias, 'días') + casilla(f.horas, 'horas') +
                     casilla(f.minutos, 'min') + casilla(f.segundos, 'seg');

  if (ex.falta.fase === 'durante') {
    caja.className = 'cd-tira durante';
    caja.innerHTML = `<div class="cd-ico">✍️</div>
      <div class="cd-txt"><b>${ex.nombre} en curso</b><span>Suerte. Nos vemos al otro lado.</span></div>`;
    return;
  }

  caja.className = 'cd-tira';
  caja.innerHTML = `
    <div class="cd-ico">⏳</div>
    <div class="cd-txt"><b>${ex.nombre}</b><span>${ex.etiqueta} · ${ex.zona}</span></div>
    <div class="cd-reloj" data-reloj>${reloj(ex.falta)}</div>
    <a class="btn gold" href="#/i1/repaso">🗂️ Repasar ahora</a>`;

  const cajaReloj = caja.querySelector('[data-reloj]');
  const tic = setInterval(() => {
    if (!document.body.contains(caja)) { clearInterval(tic); return; }
    const f = faltaPara(ex.cuando);
    if (!f || f.fase !== 'antes') { clearInterval(tic); return; }
    for (const [clave, valor] of [['días', f.dias], ['horas', f.horas],
                                  ['min', f.minutos], ['seg', f.segundos]]) {
      const el = cajaReloj.querySelector(`[data-cd="${clave}"]`);
      const txt = String(valor).padStart(2, '0');
      if (el && el.textContent !== txt) el.textContent = txt;
    }
  }, 1000);
}

/* ------------------------------------------------------------ #/i1/ej/:i */

export function vistaI1Item(host, i) {
  const x = itemRuta(i);
  if (!x) {
    return noEncontrado(host, {
      que: `No hay ejercicio ${i} en el temario`,
      sub: `El temario de la I1 tiene ${RUTA.length} ejercicios de práctica, del 1 al ${RUTA.length}.`,
      volver: '#/i1', volverTxt: '← Volver al temario'
    });
  }

  const idx = RUTA.findIndex(y => y.i === x.i);
  const prev = RUTA[idx - 1];
  const sig = RUTA[idx + 1];
  const d = DIFICULTAD[difDeItem(x)];
  const bloque = TEMARIO.find(t => t.n === x.bloque);

  const lista = (etq, ico, items, clase) => `
    <section class="i1-capa ${clase}">
      <h3 class="i1-capa-etq"><span>${ico}</span> ${etq}</h3>
      <ul class="i1-capa-lista">${items.map(p => `<li>${md(p)}</li>`).join('')}</ul>
    </section>`;

  /* Los enunciados NO se copian aquí: se leen de content/ejercicios.js. */
  const enunciado = (n) => {
    const e = ejercicio(n);
    if (!e) return '';
    const de = DIFICULTAD[e.dif];
    const minis = minisDe(String(n));
    return `<article class="i1-enunciado" style="--sec-color:${de.color}">
      <header class="i1-enun-cab">
        <span class="i1-enun-n">Ejercicio ${n}</span>
        <h4>${mdInline(e.titulo)}</h4>
        <span class="i1-enun-dif" style="color:${de.color}" title="${de.txt}">${de.estrellas}</span>
      </header>
      <div class="i1-enun-cuerpo">${md(e.enunciado)}</div>
      <div class="i1-enun-acciones">
        <a class="btn gold" href="#/ej/${n}">🗝️ Solución detallada (${(e.esqueleto || []).length} pasos)</a>
        ${minis.length ? `<a class="btn ghost" href="#/ej/${n}">🪜 ${minis.length} escalones</a>` : ''}
      </div>
    </article>`;
  };

  const todoElTexto = x.porQueEntra + x.comoSeTeOcurre +
    x.queMiraElCorrector.join(' ') + x.errores.join(' ') + x.variantes.join(' ');

  host.innerHTML = `
  <div class="pagina estrecha i1-item-pag" style="--sec-color:${d.color};--bc:${bloque ? bloque.color : d.color}">
    <a class="volver" href="#/i1">← Temario de la I1</a>

    <header class="i1-item-cab">
      <div class="i1-item-kicker">
        Ejercicio ${x.i} del temario · Bloque (${x.bloque})${bloque ? ' · ' + esc(bloque.libro) : ''}
      </div>
      <h1>${mdInline(x.etiqueta)}</h1>
      <div class="i1-item-meta">
        <span class="i1-item-fuente-grande">${esc(x.fuente)}</span>
        <span class="i1-item-dif" style="color:${d.color}">${d.estrellas} ${d.txt}</span>
      </div>
    </header>

    <div class="i1-porque">
      <span class="i1-porque-etq">Por qué entra</span>
      ${md(x.porQueEntra)}
    </div>

    ${x.ejs.map(enunciado).join('')}

    <section class="i1-capa i1-ocurre">
      <h3 class="i1-capa-etq"><span>💡</span> Cómo se te ocurre</h3>
      <div class="i1-capa-txt">${md(x.comoSeTeOcurre)}</div>
    </section>

    ${lista('Qué mira el corrector', '🔎', x.queMiraElCorrector, 'i1-corrector')}
    ${lista('Errores que restan puntos', '⚠️', x.errores, 'i1-errores')}
    ${lista('Variantes que podrían preguntar', '🔁', x.variantes, 'i1-variantes')}

    ${chipsDeRefs(todoElTexto)}

    <div class="i1-item-acciones">
      <a class="btn gold big" href="${rutaRuletaItem(x)}">
        🎲 Practicar este ejercicio en la ruleta
        <span class="btn-sub">sus escalones y el enunciado</span>
      </a>
    </div>

    <nav class="i1-nav">
      ${prev ? `<a class="btn ghost" href="#/i1/ej/${prev.i}">← ${prev.i}</a>` : '<span></span>'}
      <span class="muted">${idx + 1} de ${RUTA.length}</span>
      ${sig ? `<a class="btn ghost" href="#/i1/ej/${sig.i}">${sig.i} →</a>` : '<span></span>'}
    </nav>
  </div>`;

  tipografiar([host]);
}

/* ------------------------------------------------------------ #/i1/chuleta */

const GRAVEDAD = {
  3: { txt: 'Te tumba el problema', color: '#ff4d6d' },
  2: { txt: 'Puntos fuera', color: '#ff9a3c' },
  1: { txt: 'Medio punto', color: '#f2c14e' }
};

export function vistaI1Chuleta(host) {
  const tabla = t => `
    <div class="ch-tabla-wrap">
      <table class="ch-tabla">
        <thead><tr>${t.cols.map(c => `<th>${mdInline(c)}</th>`).join('')}</tr></thead>
        <tbody>${t.filas.map(f =>
          `<tr>${f.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;

  const bloqueCh = c => `
    <section class="ch-bloque" id="${c.id}">
      <h3 class="ch-titulo"><span class="ch-bloque-n">(${c.bloque})</span> ${mdInline(c.titulo)}</h3>
      ${c.md ? `<div class="ch-txt">${md(c.md)}</div>` : ''}
      ${c.tabla ? tabla(c.tabla) : ''}
    </section>`;

  const fichaError = e => {
    const g = GRAVEDAD[e.gravedad] || GRAVEDAD[1];
    return `<article class="er-ficha" style="--eg:${g.color}">
      <header class="er-cab">
        <span class="er-grav">${g.txt}</span>
        <div class="er-que">${md(e.que)}</div>
      </header>
      <div class="er-cuerpo">
        <div class="er-linea"><span class="er-etq">Por qué</span>${md(e.porQue)}</div>
        <div class="er-linea"><span class="er-etq">Cómo se evita</span>${md(e.comoSeArregla)}</div>
        <div class="er-donde"><span class="muted">Aparece en</span>${
          e.donde.map(w => `<span class="er-donde-chip">${esc(w)}</span>`).join('')}</div>
      </div>
    </article>`;
  };

  const porGravedad = ERRORES.slice().sort((a, b) => b.gravedad - a.gravedad);

  host.innerHTML = `
  <div class="pagina i1-chuleta">
    <a class="volver" href="#/i1">← Temario de la I1</a>

    <header class="pg-hero">
      <div class="pg-hero-ico">📋</div>
      <div>
        <div class="pg-kicker">Interrogación 1 · lo que se lee el último día</div>
        <h1 class="pg-titulo">Chuleta y errores típicos</h1>
        <p class="pg-resumen">Arriba, lo que hay que saber de memoria al entrar: las equivalencias, las hipótesis exactas y los contraejemplos de bolsillo. Abajo, los ${ERRORES.length} fallos que restan puntos, sacados de cómo corrige el profesor en las pruebas pasadas.</p>
      </div>
    </header>

    <nav class="ch-indice">
      <span class="toc-label">En esta página</span>
      <div class="toc-chips">
        ${CHULETA.map(c => `<a class="chip-ref" href="#/i1/chuleta" data-ir="${c.id}">${mdInline(c.titulo)}</a>`).join('')}
        <a class="chip-ref" href="#/i1/chuleta" data-ir="errores">⚠️ Errores típicos</a>
      </div>
    </nav>

    <div class="ch-cuerpo">${CHULETA.map(bloqueCh).join('')}</div>

    <section class="er-seccion" id="errores">
      <h2 class="pg-h2">⚠️ Los ${ERRORES.length} errores que cuestan puntos</h2>
      <p class="muted">Ordenados por lo que duelen. Los de arriba no son despistes: son malentendidos que invalidan la demostración entera.</p>
      <div class="er-lista">${porGravedad.map(fichaError).join('')}</div>
    </section>

    <div class="i1-item-acciones">
      <a class="btn gold big" href="#/i1/vf">⚖️ Practicar los Cierto o Falso</a>
      <a class="btn ghost" href="#/i1">← Volver al temario</a>
    </div>
  </div>`;

  host.querySelectorAll('[data-ir]').forEach(a => {
    a.addEventListener('click', ev => {
      ev.preventDefault();
      audio.click();
      const el = host.querySelector('#' + CSS.escape(a.dataset.ir));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  tipografiar([host]);
}
