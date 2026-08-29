/* ============================================================
   main.js — arranque, HUD, barra lateral y tabla de rutas
   ============================================================ */

import { AJUSTES, on } from './estado.js';
import * as router from './router.js';
import * as audio from './audio.js';
import { toast, pulsar, onda, contarHasta } from './fx.js';
import { SECCIONES, REFS } from '../content/index.js';
import { EJERCICIOS, PROBLEMAS } from '../content/ejercicios.js';
import { PRUEBAS } from '../content/pruebas.js';
import { TOTAL_TRUCOS } from '../content/trucos.js';
import { BARAJA, TOTALES, filtrar, decodificar } from './bombo.js';
import { examenVigente } from '../content/examen.js';
import { RUTA, VF } from '../content/i1.js';
import { aplicarTema } from './temas.js';
import { VIZ } from './viz/index.js';

import { vistaPortada } from './views/portada.js';
import { vistaSeccion } from './views/page.js';
import { vistaEjercicios, vistaEjercicio } from './views/exercises.js';
import { vistaRuleta } from './views/ruleta.js';
import { vistaBombo } from './views/bombo.js';
import { vistaMapa } from './views/map.js';
import { vistaGaleria } from './views/viz.js';
import { vistaTemas } from './views/temas.js';
import { vistaTrucos } from './views/trucos.js';
import { vistaQuiz } from './views/quiz.js';
import { vistaAjustes } from './views/settings.js';
import { vistaPruebas, vistaPrueba } from './views/pruebas.js';
import { vistaI1, vistaI1Item, vistaI1Chuleta } from './views/i1.js';
import { vistaI1VF, vistaI1Leitner } from './views/i1-repaso.js';

const vista = () => document.getElementById('view');

/* ------------------------------------------------------------ HUD

   El HUD ya no lleva ningún número personal: no hay racha, ni dinero,
   ni experiencia, ni rango. Lo único que cuenta es cuántas cartas hay
   ahora mismo en el bombo, que no es un logro de nadie — es lo que el
   visitante acaba de elegir.                                        */

/** Cuántas cartas entran con el bombo que dice la URL en este momento. */
function cartasEnBombo() {
  const { params } = router.parse(location.hash);
  return filtrar(decodificar(params.b || '')).length;
}

let ultimoBombo = null;

function pintarHUD() {
  const el = document.querySelector('[data-bombo]');
  if (!el) return;
  const n = cartasEnBombo();
  if (ultimoBombo === null || ultimoBombo === n) el.textContent = n;
  else {
    contarHasta(el, ultimoBombo, n, { ms: 500 });
    pulsar(document.getElementById('hudBombo'));
  }
  ultimoBombo = n;
}

function pintarMute() {
  const b = document.getElementById('muteBtn');
  b.textContent = AJUSTES.sonido ? '🔊' : '🔇';
  b.title = AJUSTES.sonido ? 'Silenciar (s)' : 'Activar sonido (s)';
}

/* ------------------------------------------------------------ barra lateral */

function pintarSidebar() {
  const cont = document.getElementById('sidebar');
  const totalEj = EJERCICIOS.length + PROBLEMAS.length;

  const secLinks = SECCIONES.map(s => `
    <a class="side-link" href="#/s/${s.id}" data-ruta="#/s/${s.id}">
      <span class="side-ico">${s.ico}</span>
      <span class="side-txt">§${s.num} · ${s.titulo}</span>
    </a>`).join('');

  // Una entrada por prueba: salen solas al añadir un PDF nuevo a content/pruebas.js
  const pruebaLinks = PRUEBAS.map(pr => `
    <a class="side-link" href="#/prueba/${pr.id}" data-ruta="#/prueba/${pr.id}">
      <span class="side-ico">📝</span>
      <span class="side-txt">${pr.titulo} · ${pr.anio}</span>
    </a>`).join('');

  /* La cuenta atrás, en corto. Aquí solo días y horas: los segundos
     corriendo en la barra lateral serían ruido en todas las páginas. */
  const ex = examenVigente();
  const avisoExamen = !ex ? '' : ex.falta.fase === 'durante'
    ? `<a class="side-examen ahora" href="#/"><b>${ex.nombre}</b><span>en curso · suerte</span></a>`
    : `<a class="side-examen" href="#/">
         <b>${ex.falta.dias > 0 ? `Faltan ${ex.falta.dias} día${ex.falta.dias === 1 ? '' : 's'}`
                                : `Faltan ${ex.falta.horas} h`}</b>
         <span>${ex.nombre} · ${ex.etiqueta}</span>
       </a>`;

  cont.innerHTML = `
    ${avisoExamen}

    <div class="side-group">
      <div class="side-label">Interrogación 1</div>
      <a class="side-link destacado" href="#/i1" data-ruta="#/i1">
        <span class="side-ico">🎯</span>
        <span class="side-txt">El temario de la I1</span>
        <span class="side-badge soft">${RUTA.length}</span>
      </a>
      <a class="side-link" href="#/i1/vf" data-ruta="#/i1/vf">
        <span class="side-ico">⚖️</span>
        <span class="side-txt">Cierto o falso</span>
        <span class="side-badge soft">${VF.length}</span>
      </a>
      <a class="side-link" href="#/i1/repaso" data-ruta="#/i1/repaso">
        <span class="side-ico">🗂️</span>
        <span class="side-txt">Repaso por cajas</span>
      </a>
      <a class="side-link" href="#/i1/chuleta" data-ruta="#/i1/chuleta">
        <span class="side-ico">📋</span>
        <span class="side-txt">Chuleta y errores</span>
      </a>
      <a class="side-link i1-corta-link" href="i1/">
        <span class="side-ico">🎯</span><span class="side-txt">Solo la I1 · por lo que cae</span>
        <span class="side-badge soft">app</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Practicar</div>
      <a class="side-link destacado" href="#/ruleta" data-ruta="#/ruleta">
        <span class="side-ico">🎰</span><span class="side-txt">La ruleta</span>
      </a>
      <a class="side-link" href="#/bombo" data-ruta="#/bombo">
        <span class="side-ico">🎛️</span><span class="side-txt">Armar el bombo</span>
        <span class="side-badge soft">${BARAJA.length}</span>
      </a>
      <a class="side-link" href="#/quiz" data-ruta="#/quiz">
        <span class="side-ico">⚡</span><span class="side-txt">Ronda relámpago</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Capítulo 1 · Teoría</div>
      ${secLinks}
      <a class="side-link" href="#/mapa" data-ruta="#/mapa">
        <span class="side-ico">🗺️</span><span class="side-txt">Mapa del capítulo</span>
      </a>
      <a class="side-link" href="#/viz" data-ruta="#/viz">
        <span class="side-ico">📐</span><span class="side-txt">Galería visual</span>
        <span class="side-badge soft">${VIZ.length}</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Material</div>
      <a class="side-link" href="#/ejercicios" data-ruta="#/ejercicios">
        <span class="side-ico">✍️</span><span class="side-txt">Ejercicios y problemas</span>
        <span class="side-badge soft">${totalEj}</span>
      </a>
      <a class="side-link" href="#/trucos" data-ruta="#/trucos">
        <span class="side-ico">🧰</span><span class="side-txt">Trucos y herramientas</span>
        <span class="side-badge soft">${TOTAL_TRUCOS}</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Pruebas pasadas <span class="side-cuenta">${TOTALES.pru}</span></div>
      ${pruebaLinks}
      <a class="side-link" href="#/pruebas" data-ruta="#/pruebas">
        <span class="side-ico">🔍</span><span class="side-txt">Cómo resuelve el profesor</span>
      </a>
    </div>

    <div class="side-foot">
      <a class="side-link mini" href="#/temas" data-ruta="#/temas">
        <span class="side-ico">🎨</span><span class="side-txt">Temas de mesa</span>
      </a>
      <a class="side-link mini" href="#/ajustes" data-ruta="#/ajustes">
        <span class="side-ico">⚙️</span><span class="side-txt">Ajustes · qué es esto</span>
      </a>
      <div class="side-foot-txt">
        <kbd>i</kbd> I1 · <kbd>r</kbd> ruleta · <kbd>m</kbd> menú · <kbd>?</kbd> ayuda
      </div>
    </div>`;

  marcarActiva();
}

function marcarActiva() {
  const actual = location.hash.split('?')[0] || '#/';
  document.querySelectorAll('.side-link').forEach(a => {
    // Los detalles de ejercicio (#/ej/7) mantienen encendida la entrada de la lista
    const ruta = a.dataset.ruta;
    const activo = ruta === actual ||
      (ruta === '#/ejercicios' && (actual.startsWith('#/ej/') || actual.startsWith('#/pr/'))) ||
      (ruta === '#/i1' && actual.startsWith('#/i1/ej/'));
    a.classList.toggle('active', activo);
  });
}

/* ------------------------------------------------------------ rutas */

function montar(fn) {
  return (args) => {
    const v = vista();
    v.scrollTop = 0;
    v.innerHTML = '';
    document.body.classList.remove('nav-open');
    try {
      fn(v, args || {});
    } catch (e) {
      console.error(e);
      v.innerHTML = `<div class="pagina"><h1>Algo se rompió</h1>
        <p class="muted">${e.message}</p>
        <pre style="white-space:pre-wrap;font-size:12px;color:var(--text-3)">${e.stack || ''}</pre></div>`;
    }
    marcarActiva();
    pintarHUD();
  };
}

router.ruta('/',             montar(vistaPortada));
router.ruta('/s/:id',        montar((v, a) => vistaSeccion(v, a.id, a._params.ancla)));
router.ruta('/ejercicios',   montar(vistaEjercicios));
router.ruta('/i1',           montar(vistaI1));
router.ruta('/i1/ej/:i',     montar((v, a) => vistaI1Item(v, a.i)));
router.ruta('/i1/vf',        montar(vistaI1VF));
router.ruta('/i1/chuleta',   montar(vistaI1Chuleta));
router.ruta('/i1/repaso',    montar(vistaI1Leitner));
router.ruta('/ruleta',       montar((v, a) => vistaRuleta(v, a._params.b || '')));
router.ruta('/bombo',        montar((v, a) => vistaBombo(v, a._params.b || '')));
router.ruta('/quiz',         montar(vistaQuiz));
router.ruta('/trucos',       montar(vistaTrucos));
router.ruta('/pruebas',      montar(vistaPruebas));
router.ruta('/prueba/:id',   montar((v, a) => vistaPrueba(v, a.id)));
router.ruta('/ej/:n',        montar((v, a) => vistaEjercicio(v, a.n, false)));
router.ruta('/pr/:n',        montar((v, a) => vistaEjercicio(v, a.n, true)));
router.ruta('/mapa',         montar(vistaMapa));
router.ruta('/viz',          montar(vistaGaleria));
router.ruta('/temas',        montar(vistaTemas));
router.ruta('/ajustes',      montar(vistaAjustes));

// Referencia interna [[id]] → redirige a la sección con el ancla en la query.
// Un segundo '#' rompería el router, así que va como parámetro.
router.ruta('/ref/:id', (a) => {
  const e = REFS.get(a.id);
  if (!e) return router.navegar('/', true);
  router.navegar(`/s/${e.seccion.id}?ancla=${encodeURIComponent(a.id)}`, true);
});

// Las rutas de la versión con progreso, redirigidas para no romper enlaces viejos.
router.ruta('/gambler', () => router.navegar('/ruleta', true));
router.ruta('/repaso',  () => router.navegar('/ruleta?b=m%3Atar', true));
router.ruta('/tienda',  () => router.navegar('/temas', true));


/* ============================================================
   Capa global de interacción

   En vez de enganchar sonido botón a botón (cientos de botones), se
   escucha en `document` y se decide por el elemento que recibió el
   gesto. Dos eventos distintos a propósito:

     · pointerdown → la onda. Tiene que salir en el instante del dedo;
       esperar al `click` se siente roto.
     · click (fase de burbuja) → el sonido. Burbujea DESPUÉS del
       manejador de la vista, así que si la vista ya sonó (`audio.click()`,
       `audio.caja()`…) lo detectamos y no doblamos.
   ============================================================ */

const PULSABLE = 'button, .btn, .filtro, .side-link, .grado, .bo-chip, .bo-num, ' +
                 '.bo-mini, .truco-donde, .tab, .opcion';

function esGrande(el) {
  return el.classList.contains('big') || el.classList.contains('gold') ||
         el.classList.contains('mint');
}

function capaInteraccion() {
  document.addEventListener('pointerdown', (ev) => {
    const el = ev.target.closest(PULSABLE);
    if (!el || el.disabled) return;
    onda(el, ev);
  });

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest(PULSABLE);
    if (!el) return;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') {
      audio.bloqueado();
      return;
    }
    // La vista ya ha sonado en su propio manejador: no lo pisamos.
    if (audio.desdeUltimo() < 90) return;

    if (el.classList.contains('filtro') || el.classList.contains('side-link') ||
        el.classList.contains('bo-chip') || el.classList.contains('bo-num') ||
        el.classList.contains('bo-mini') || el.classList.contains('truco-donde')) audio.tick();
    else if (esGrande(el)) audio.botonGrande();
    else audio.click();
  });

  // El roce: la máquina responde antes de que decidas. Va casi inaudible.
  document.addEventListener('pointerover', (ev) => {
    if (ev.pointerType === 'touch') return;
    const el = ev.target.closest('.btn, .filtro, .grado, .side-link, .bo-num');
    if (el && !el.disabled) audio.roce();
  });

  // Cada cambio de página, un barrido corto por debajo de todo lo demás.
  router.onCambio(() => { marcarActiva(); audio.navegar(); });
}

/* ------------------------------------------------------------ atajos */

function atajos(ev) {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const t = ev.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' ||
            t.tagName === 'SELECT' || t.isContentEditable)) return;

  // Las teclas de la ruleta las gestiona views/ruleta.js
  if (document.querySelector('.ruleta') &&
      [' ', 'Enter', '1', '2', '3', '4', 'g'].includes(ev.key)) return;

  switch (ev.key) {
    case 'e': router.navegar('/ejercicios'); break;
    case 'i': router.navegar('/i1'); break;
    case 'r': router.navegar('/ruleta'); break;
    case 'b': router.navegar('/bombo'); break;
    case 's': audio.alternarSilencio(); pintarMute(); audio.click(); break;
    case 'm': document.body.classList.toggle('nav-open'); break;
    case '?': mostrarAyuda(); break;
    case 'Escape': document.body.classList.remove('nav-open'); break;
  }
}

function mostrarAyuda() {
  toast('i temario I1 · r ruleta · b bombo · e ejercicios · s sonido · m menú · esc cierra el menú',
        { icono: '⌨️', ms: 5200 });
}

/* ------------------------------------------------------------ arranque */

function arrancar() {
  aplicarTema();
  pintarMute();
  pintarSidebar();

  on('tema', aplicarTema);

  document.getElementById('muteBtn').addEventListener('click', () => {
    audio.despertar();
    const encendido = audio.alternarSilencio();
    pintarMute();
    if (encendido) audio.alternar(true);
  });

  document.getElementById('navToggle').addEventListener('click', () => {
    const abre = !document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open');
    audio.desplegar(abre);
  });
  document.getElementById('scrim').addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    audio.desplegar(false);
  });

  // Primer gesto: desbloquea el audio
  const despertar = () => { audio.despertar(); window.removeEventListener('pointerdown', despertar); };
  window.addEventListener('pointerdown', despertar, { once: true });
  window.addEventListener('keydown', despertar, { once: true });

  window.addEventListener('keydown', atajos);
  capaInteraccion();               // registra su propio router.onCambio
  router.iniciar();
  pintarHUD();

  /* La barra lateral se pinta una vez, así que su "faltan N días" se
     quedaría congelado en una pestaña abierta toda la noche. Repintarla
     cada hora basta: ahí solo se enseñan días y horas. */
  if (examenVigente()) setInterval(pintarSidebar, 3600 * 1000);

  setTimeout(() => document.getElementById('boot').classList.add('gone'), 260);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
else arrancar();

/* main.js es el punto de entrada y no exporta nada a propósito: si una vista
   importara de aquí se crearía un ciclo. El HUD se repinta solo en cada
   cambio de ruta, que es justo cuando puede cambiar el bombo. */
