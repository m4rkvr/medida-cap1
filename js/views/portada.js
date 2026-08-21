/* ============================================================
   views/portada.js — la puerta de entrada

   Antes esto era «Mi progreso» y estaba lleno de números de una sola
   persona. Ahora es lo primero que ve cualquiera que abra el enlace:
   qué es esto, qué hay dentro y por dónde empezar.
   ============================================================ */

import { mdInline, tipografiar } from '../math.js';
import { SECCIONES } from '../../content/index.js';
import { EJERCICIOS, PROBLEMAS } from '../../content/ejercicios.js';
import { MATERIALES, TOTALES, BARAJA } from '../bombo.js';
import { PRUEBAS } from '../../content/pruebas.js';
import { examenVigente, faltaPara } from '../../content/examen.js';
import { codificar } from '../bombo.js';
import { RUTA, VF } from '../../content/i1.js';

/* ------------------------------------------------------------ cuenta atrás */

/** Los cuatro cuadrantes del reloj. Se repintan solos cada segundo. */
function relojHTML(f) {
  const casilla = (n, etq) => `
    <div class="cd-casilla">
      <b data-cd="${etq}">${String(n).padStart(2, '0')}</b>
      <span>${etq}</span>
    </div>`;
  return casilla(f.dias, 'días') + casilla(f.horas, 'horas') +
         casilla(f.minutos, 'min') + casilla(f.segundos, 'seg');
}

/**
 * Pinta la tira de la prueba que viene, si hay alguna.
 *
 * El reloj se actualiza en su sitio —solo los cuatro números— en vez de
 * volver a pintar el bloque entero: así no parpadea, y el enlace de al lado
 * se puede pulsar sin que se lo lleve por delante un repintado a mitad de
 * clic. El intervalo se apaga solo cuando la tira sale del DOM.
 */
function pintarExamen(host) {
  const caja = host.querySelector('[data-examen]');
  if (!caja) return;

  const ex = examenVigente();
  if (!ex) { caja.remove(); return; }


  if (ex.falta.fase === 'durante') {
    caja.className = 'cd-tira durante';
    caja.innerHTML = `
      <div class="cd-ico">✍️</div>
      <div class="cd-txt">
        <b>${ex.nombre} en curso</b>
        <span>Suerte. Nos vemos al otro lado.</span>
      </div>`;
    return;
  }

  caja.className = 'cd-tira';
  caja.innerHTML = `
    <div class="cd-ico">⏳</div>
    <div class="cd-txt">
      <b>${ex.nombre}</b>
      <span>${ex.etiqueta} · ${ex.zona}</span>
    </div>
    <div class="cd-reloj" data-reloj>${relojHTML(ex.falta)}</div>
    <a class="btn gold" href="#/i1">🎯 Ir al temario</a>`;

  const reloj = caja.querySelector('[data-reloj]');
  const tic = setInterval(() => {
    // La tira se va con la vista: sin esto el intervalo seguiría vivo
    // escribiendo en nodos que ya no están en ninguna página.
    if (!document.body.contains(caja)) { clearInterval(tic); return; }

    const f = faltaPara(ex.cuando);
    if (!f || f.fase !== 'antes') { clearInterval(tic); pintarExamen(host); return; }

    for (const [clave, valor] of [['días', f.dias], ['horas', f.horas],
                                  ['min', f.minutos], ['seg', f.segundos]]) {
      const el = reloj.querySelector(`[data-cd="${clave}"]`);
      const txt = String(valor).padStart(2, '0');
      if (el && el.textContent !== txt) el.textContent = txt;
    }
  }, 1000);
}

export function vistaPortada(host) {
  const totalEj = EJERCICIOS.length + PROBLEMAS.length;
  const teoremas = SECCIONES.reduce(
    (a, s) => a + s.bloques.filter(b => b.t === 'thm').length, 0);

  const filaSeccion = s => `
    <a class="prog-fila" href="#/s/${s.id}" style="--sc:${s.color}">
      <span class="prog-ico">${s.ico}</span>
      <span class="prog-cuerpo">
        <span class="prog-titulo">§${s.num} · ${s.titulo}</span>
        <span class="prog-sub">${mdInline(s.resumen)}</span>
      </span>
      <span class="prog-marca">→</span>
    </a>`;

  host.innerHTML = `
  <div class="pagina portada">

    <div data-examen></div>

    <header class="pt-hero">
      <div class="pt-hero-ico">📐</div>
      <div class="pt-hero-txt">
        <div class="pg-kicker">Stein &amp; Shakarchi · <em>Real Analysis</em></div>
        <h1 class="pt-titulo">Capítulo 1 · La medida de Lebesgue</h1>
        <p class="pt-resumen">
          El capítulo entero en español: la teoría explicada, los ${totalEj} ejercicios y
          problemas con solución, un recetario de trucos y las pruebas pasadas del curso.
          Todo montado como una mesa de casino, porque estudiar así engancha más.
        </p>
        <div class="pt-cta">
          <a class="btn gold big" href="#/ruleta">🎲 Ponte a practicar</a>
          <a class="btn big" href="#/s/${SECCIONES[0].id}">📖 Empezar por §1</a>
        </div>
        <p class="pt-aviso">
          Sin cuentas, sin registro y sin guardar nada. Esta página no recuerda quién
          eres ni qué hiciste: entras, juegas y ya está.
        </p>
      </div>
    </header>

    <section class="pt-tarjetas">

      <a class="pt-tarjeta destacada" href="#/i1">
        <div class="pt-tarjeta-ico">🎯</div>
        <h2>El temario de la I1</h2>
        <p>Lo que de verdad entra en la Interrogación 1: los ${RUTA.length} ejercicios de
           práctica del temario oficial con lo que espera el corrector, ${VF.length} fichas de
           <b>Cierto o falso</b> con sus contraejemplos, la chuleta de memoria y un repaso
           por cajas que <b>termina</b>.</p>
        <span class="pt-mas">Abrir el temario →</span>
      </a>

      <a class="pt-tarjeta destacada" href="#/bombo">
        <div class="pt-tarjeta-ico">🎰</div>
        <h2>La ruleta</h2>
        <p>La máquina saca una carta al azar y te la pregunta. Lo que entra en el bombo
           <b>lo eliges tú</b>: qué material, qué secciones, qué dificultad y qué
           ejercicios en concreto.</p>
        <div class="pt-materiales">
          ${Object.keys(MATERIALES).map(k =>
            `<span class="rl-chip">${MATERIALES[k].ico} <b>${TOTALES[k]}</b> ${MATERIALES[k].nombre.toLowerCase()}</span>`
          ).join('')}
        </div>
        <span class="pt-mas">Armar el bombo →</span>
      </a>

      <a class="pt-tarjeta" href="#/ejercicios">
        <div class="pt-tarjeta-ico">✍️</div>
        <h2>Ejercicios y problemas</h2>
        <p>Los ${EJERCICIOS.length} ejercicios de §6 y los ${PROBLEMAS.length} problemas
           de §7. Cada uno con su escalera de mini-ejercicios, la pista del libro y una
           solución detallada paso a paso.</p>
        <span class="pt-mas">Ver la lista →</span>
      </a>

      <a class="pt-tarjeta" href="#/trucos">
        <div class="pt-tarjeta-ico">🧰</div>
        <h2>Trucos y herramientas</h2>
        <p>${TOTALES.tru} movimientos que se repiten una y otra vez en los ejercicios.
           Delante, cuándo se usa cada uno; detrás, el procedimiento y la trampa clásica.</p>
        <span class="pt-mas">Abrir el recetario →</span>
      </a>

      <a class="pt-tarjeta" href="#/pruebas">
        <div class="pt-tarjeta-ico">📝</div>
        <h2>Pruebas pasadas</h2>
        <p>${PRUEBAS.length} interrogaciones anteriores con la solución oficial del
           profesor, partida en pasos para poder leerla por trozos.</p>
        <span class="pt-mas">Ver las pruebas →</span>
      </a>

      <a class="pt-tarjeta" href="#/mapa">
        <div class="pt-tarjeta-ico">🗺️</div>
        <h2>Mapa del capítulo</h2>
        <p>Quién se apoya en quién: el grafo de dependencias entre los ${teoremas}
           resultados del capítulo, dibujado.</p>
        <span class="pt-mas">Ver el mapa →</span>
      </a>

      <a class="pt-tarjeta" href="#/quiz">
        <div class="pt-tarjeta-ico">⚡</div>
        <h2>Ronda relámpago</h2>
        <p>Noventa segundos contrarreloj de verdadero/falso y opción múltiple sobre todo
           el capítulo. Cada acierto suma tiempo.</p>
        <span class="pt-mas">Jugar una ronda →</span>
      </a>

    </section>

    <section class="pt-teoria">
      <h2 class="pg-h2">La teoría, sección a sección</h2>
      <div class="prog-lista">${SECCIONES.map(filaSeccion).join('')}</div>
    </section>

    <footer class="pt-pie">
      <p class="muted">
        <b>${BARAJA.length} cartas</b> de material practicable en total.
        El texto matemático sigue <i>Real Analysis: Measure Theory, Integration &amp;
        Hilbert Spaces</i> de Elias M. Stein y Rami Shakarchi (Princeton, 2005);
        las soluciones de las pruebas pasadas son del profesor del curso.
      </p>
      <p class="muted">
        Esta página es un montón de archivos estáticos: no hay servidor, no hay base de
        datos y no se envía nada a ninguna parte. <a href="#/ajustes">Ajustes y detalles →</a>
      </p>
    </footer>

  </div>`;

  pintarExamen(host);
  tipografiar([host]);
}
