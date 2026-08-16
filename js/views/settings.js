/* ============================================================
   views/settings.js — ajustes y "qué es esto"

   Ya no hay nada que exportar ni que reiniciar: esta página no
   guarda progreso de nadie. Lo que queda son cuatro preferencias
   de sonido y tema, que duran lo que dure la visita.
   ============================================================ */

import { AJUSTES, emitir } from '../estado.js';
import { TEMAS, temaActual, ponerTema } from '../temas.js';
import { BARAJA, TOTALES, MATERIALES } from '../bombo.js';
import * as audio from '../audio.js';

export function vistaAjustes(host) {
  host.innerHTML = `
  <div class="pagina estrecha">
    <header class="pg-hero">
      <div class="pg-hero-ico">⚙️</div>
      <div>
        <div class="pg-kicker">Medida · Capítulo 1</div>
        <h1 class="pg-titulo">Ajustes</h1>
      </div>
    </header>

    <section class="ajuste">
      <label class="aj-fila">
        <span>
          <b>Sonido</b>
          <em>Todos los sonidos están sintetizados con Web Audio: no hay archivos que cargar.</em>
        </span>
        <input type="checkbox" data-sonido ${AJUSTES.sonido ? 'checked' : ''}>
      </label>

      <label class="aj-fila">
        <span>
          <b>Sonido de la interfaz</b>
          <em>Las notas de los botones, el roce al pasar por encima, el aire al cambiar de
              página, y las visualizaciones: cada paso de una escena toca un grado de una
              escala pentatónica, así que recorrerla entera suena a melodía y los
              deslizadores suben de nota al afinar la malla. Apágalo si te distrae: los
              sonidos de la ruleta (rodillos, campanas, premios) siguen sonando.</em>
        </span>
        <input type="checkbox" data-sonido-ui ${AJUSTES.sonidoUI !== false ? 'checked' : ''}>
      </label>

      <label class="aj-fila">
        <span>
          <b>Volumen</b>
          <em data-vol-txt>${Math.round(AJUSTES.volumen * 100)}%</em>
        </span>
        <input type="range" min="0" max="100" value="${Math.round(AJUSTES.volumen * 100)}" data-volumen>
      </label>

      <label class="aj-fila">
        <span>
          <b>Tema de mesa</b>
          <em>Cada tema enciende sus propios efectos en pantalla.
              Hay <a href="#/temas">seis para elegir</a>.</em>
        </span>
        <select data-tema>
          ${Object.entries(TEMAS).map(([k, t]) =>
            `<option value="${k}" ${k === temaActual() ? 'selected' : ''}>${t.ico} ${t.nombre}</option>`
          ).join('')}
        </select>
      </label>
    </section>

    <section class="ajuste">
      <h2 class="pg-h2">Esta página no guarda nada</h2>
      <p class="muted">
        No hay cuentas, ni registro, ni contraseñas. No hay racha de días, ni puntos,
        ni progreso de nadie. Nada de lo que hagas aquí se escribe en tu navegador
        ni se envía a ningún servidor: al recargar, todo vuelve a empezar.
      </p>
      <p class="muted">
        La única excepción es <b>a propósito</b>: lo que eliges para la ruleta se guarda
        en la propia dirección de la página (<code>#/ruleta?b=…</code>). Por eso sobrevive
        a una recarga y por eso puedes copiar el enlace y pasárselo a alguien —
        lo abrirá con tu mismo bombo puesto.
      </p>
      <p class="muted">
        Tampoco hay analíticas, ni cookies, ni nada que cargue de fuera: las fórmulas
        las dibuja una copia de MathJax que viaja dentro de la propia página.
      </p>
    </section>

    <section class="ajuste">
      <h2 class="pg-h2">Qué hay dentro</h2>
      <div class="aj-inventario">
        ${Object.keys(MATERIALES).map(k =>
          `<div class="aj-inv-fila">
             <span>${MATERIALES[k].ico} ${MATERIALES[k].nombre}</span>
             <b>${TOTALES[k]}</b>
           </div>`).join('')}
        <div class="aj-inv-fila total">
          <span>Cartas practicables en total</span><b>${BARAJA.length}</b>
        </div>
      </div>
      <p class="muted">
        El texto matemático sigue <i>Real Analysis: Measure Theory, Integration &amp;
        Hilbert Spaces</i> de Elias M. Stein y Rami Shakarchi (Princeton, 2005).
        Las soluciones de las pruebas pasadas son del profesor del curso; aquí solo
        están transcritas a LaTeX y partidas en pasos.
      </p>
    </section>

    <section class="ajuste">
      <h2 class="pg-h2">Atajos de teclado</h2>
      <div class="aj-teclas">
        <div><kbd>e</kbd> ejercicios</div>
        <div><kbd>r</kbd> la ruleta</div>
        <div><kbd>b</kbd> armar el bombo</div>
        <div><kbd>s</kbd> silenciar</div>
        <div><kbd>m</kbd> menú</div>
        <div><kbd>esc</kbd> cerrar el menú</div>
        <div><kbd>espacio</kbd> girar / revelar</div>
        <div><kbd>1</kbd>–<kbd>4</kbd> calificar</div>
      </div>
    </section>
  </div>`;

  host.querySelector('[data-sonido]').addEventListener('change', ev => {
    AJUSTES.sonido = ev.target.checked;
    if (AJUSTES.sonido) { audio.despertar(); audio.moneda(); }
    document.getElementById('muteBtn').textContent = AJUSTES.sonido ? '🔊' : '🔇';
  });

  host.querySelector('[data-sonido-ui]').addEventListener('change', ev => {
    AJUSTES.sonidoUI = ev.target.checked;
    if (ev.target.checked) { audio.despertar(); audio.alternar(true); }
  });

  const vol = host.querySelector('[data-volumen]');
  // Mientras arrastras, cada paso suena a su propio nivel: se oye lo que eliges.
  let ultimoVol = -1;
  vol.addEventListener('input', ev => {
    const v = Number(ev.target.value) / 100;
    audio.ponerVolumen(v);
    host.querySelector('[data-vol-txt]').textContent = Math.round(v * 100) + '%';
    const paso = Math.round(Number(ev.target.value) / 5);
    if (paso !== ultimoVol) { ultimoVol = paso; audio.deslizador(v); }
  });
  vol.addEventListener('change', () => { audio.despertar(); audio.ficha(); });

  host.querySelector('[data-tema]').addEventListener('change', ev => {
    ponerTema(ev.target.value);
    audio.caja();
    emitir('tema', ev.target.value);
  });
}
