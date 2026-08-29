/* ============================================================
   app.js — arranque, HUD, barra lateral y tabla de rutas

   Es el `main.js` de la app de al lado, recortado a la Interrogación 1.
   La diferencia entera está en dos sitios:

     · la TABLA DE RUTAS, que registra un subconjunto, y
     · la BARRA LATERAL, que solo ofrece lo que entra en la prueba.

   ── Qué quedó fuera, y por qué ────────────────────────────────────────
   Esta app llegó a tener cierto o falso, repaso por cajas, chuleta,
   errores, triaje y ruleta. Ya no. La razón no es de código sino de
   calendario: quedan días, no semanas, y seis maneras distintas de
   repasar lo mismo no son seis herramientas, son seis formas de no
   decidir. Lo que sobrevive es lo que responde una pregunta que no se
   puede responder de otro modo:

     · el TEMARIO, porque está ordenado por lo que cae y eso no lo dice
       ningún PDF del curso;
     · las PRUEBAS PASADAS, porque son la única evidencia real que hay;
     · las PLANTILLAS, porque son el puente entre las dos;
     · el PLAN, porque convierte lo anterior en qué hacer esta tarde.

   Las pantallas retiradas siguen existiendo enteras en la app grande, y
   sus rutas aquí no se borran: REDIRIGEN, con un aviso. Un enlace viejo
   pegado en un chat tiene que llevar a alguna parte y decir qué pasó, no
   dejar una pantalla en blanco.

   El truco que hace barato el recorte está en `router.js`: una ruta que
   no empareja cae en LA PRIMERA REGISTRADA. Como la primera es `/`, la
   portada, cualquier enlace a una pantalla que aquí no existe vuelve a
   casa en vez de romperse. Por eso el orden de registro importa.
   ============================================================ */

import { AJUSTES, on } from '../../js/estado.js';
import * as router from '../../js/router.js';
import * as audio from '../../js/audio.js';
import { toast, onda } from '../../js/fx.js';
import { REFS } from '../../content/index.js';
import { examenVigente } from '../../content/examen.js';
import { RUTA } from '../../content/i1.js';
import { PRUEBAS } from '../../content/pruebas.js';
import { aplicarTema } from '../../js/temas.js';

/* Las vistas heredadas que siguen en pie: la teoría a la que enlaza el
   contenido, y los ejercicios completos detrás de cada item. */
import { vistaSeccion } from '../../js/views/page.js';
import { vistaEjercicios, vistaEjercicio } from '../../js/views/exercises.js';

/* Las de esta app. */
import { vistaPortada } from './views/portada.js';
import { vistaPlan } from './views/plan.js';
import { vistaTemario, vistaItem } from './views/temario.js';
import { vistaPlantillas, vistaPlantilla } from './views/plantillas.js';
import { vistaPruebasI1, vistaPruebaI1 } from './views/pruebas.js';

import { PLANTILLAS } from '../content/plantillas.js';
import { TITULAR } from '../content/prediccion.js';

const vista = () => document.getElementById('view');

/* ------------------------------------------------------------ HUD

   Donde la app grande enseña cuántas cartas hay en el bombo, esta enseña
   lo único que importa esta semana: lo que falta. Se repinta cada minuto
   porque solo muestra días y horas — los segundos corriendo en la barra
   de arriba serían ruido en todas las pantallas.                        */

function pintarCuenta() {
  const val = document.querySelector('[data-cuenta]');
  const etq = document.querySelector('[data-cuenta-etq]');
  if (!val) return;
  const ex = examenVigente();
  if (!ex) { document.getElementById('hudCuenta').hidden = true; return; }

  if (ex.falta.fase === 'durante') {
    val.textContent = '¡ahora!';
    etq.textContent = 'suerte';
    return;
  }
  const f = ex.falta;
  val.textContent = f.dias > 0 ? `${f.dias} d ${f.horas} h` : `${f.horas} h ${f.minutos} m`;
  etq.textContent = 'para la I1';
}

function pintarMute() {
  const b = document.getElementById('muteBtn');
  b.textContent = AJUSTES.sonido ? '🔊' : '🔇';
  b.title = AJUSTES.sonido ? 'Silenciar (s)' : 'Activar sonido (s)';
}

/* ------------------------------------------------------------ barra lateral

   Aquí está la mitad del sentido de esta app: lo que NO sale. Cinco
   destinos y ninguno repetido.                                          */

function pintarSidebar() {
  const cont = document.getElementById('sidebar');
  const ex = examenVigente();

  const aviso = !ex ? '' : ex.falta.fase === 'durante'
    ? `<a class="side-examen ahora" href="#/"><b>Interrogación 1</b><span>en curso · suerte</span></a>`
    : `<a class="side-examen" href="#/i1/plan">
         <b>${ex.falta.dias > 0 ? `Faltan ${ex.falta.dias} día${ex.falta.dias === 1 ? '' : 's'}`
                                : `Faltan ${ex.falta.horas} h`}</b>
         <span>${ex.etiqueta} · ${ex.zona}</span>
       </a>`;

  cont.innerHTML = `
    ${aviso}

    <div class="side-group">
      <div class="side-label">Esta semana</div>
      <a class="side-link destacado" href="#/" data-ruta="#/">
        <span class="side-ico">🎯</span><span class="side-txt">Hoy</span>
      </a>
      <a class="side-link" href="#/i1/plan" data-ruta="#/i1/plan">
        <span class="side-ico">🗓️</span><span class="side-txt">El plan de siete días</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Lo que entra</div>
      <a class="side-link destacado" href="#/i1" data-ruta="#/i1">
        <span class="side-ico">📚</span><span class="side-txt">El temario, por lo que cae</span>
        <span class="side-badge soft">${RUTA.length}</span>
      </a>
      <a class="side-link" href="#/i1/plantillas" data-ruta="#/i1/plantillas">
        <span class="side-ico">🧩</span><span class="side-txt">Plantillas repetibles</span>
        <span class="side-badge soft">${PLANTILLAS.length}</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Practicar</div>
      <a class="side-link" href="#/i1/pruebas" data-ruta="#/i1/pruebas">
        <span class="side-ico">📝</span><span class="side-txt">Pruebas pasadas</span>
        <span class="side-badge soft">${PRUEBAS.length}</span>
      </a>
    </div>

    <div class="side-foot">
      <div class="side-foot-txt">
        ${TITULAR.cuantos} items compran ${TITULAR.puntos.toFixed(0)} de los 60 puntos.
        <a href="#/i1">Ver cuáles →</a>
      </div>
      <div class="side-foot-txt">
        Solo la I1. El capítulo entero está en
        <a href="../">la otra app</a>.
      </div>
      <div class="side-foot-txt">
        <kbd>h</kbd> hoy · <kbd>e</kbd> temario · <kbd>n</kbd> pruebas · <kbd>m</kbd> menú
      </div>
    </div>`;

  marcarActiva();
}

function marcarActiva() {
  const actual = location.hash.split('?')[0] || '#/';
  document.querySelectorAll('.side-link').forEach(a => {
    const ruta = a.dataset.ruta;
    const activa = ruta === actual ||
      (ruta === '#/i1' && actual.startsWith('#/i1/ej/')) ||
      (ruta === '#/i1/pruebas' && actual.startsWith('#/i1/prueba/')) ||
      (ruta === '#/i1/plantillas' && actual.startsWith('#/i1/plantillas/'));
    a.classList.toggle('activa', activa);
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
    pintarCuenta();
  };
}

/**
 * Una ruta que ya no existe aquí. Avisa y devuelve a donde tenga sentido,
 * en vez de dejar caer al usuario en la portada sin explicación.
 */
function retirada(destino, mensaje, icono = '✂️') {
  return () => {
    toast(mensaje, { icono, ms: 4200 });
    router.navegar(destino, true);
  };
}

/* `/` VA LA PRIMERA: es la red del router (ver la cabecera del archivo). */
router.ruta('/',                  montar(vistaPortada));
router.ruta('/i1/plan',           montar(vistaPlan));
router.ruta('/i1/plantillas',     montar(vistaPlantillas));
router.ruta('/i1/plantillas/:id', montar((v, a) => vistaPlantilla(v, a.id)));
router.ruta('/i1/pruebas',        montar(vistaPruebasI1));
router.ruta('/i1/prueba/:id',     montar((v, a) => vistaPruebaI1(v, a.id)));

/* El temario, con su hash de siempre para no romper enlaces viejos. */
router.ruta('/i1',                montar(vistaTemario));
router.ruta('/i1/ej/:i',          montar((v, a) => vistaItem(v, a.i)));

/* De soporte: no salen en el menú, se llega desde el contenido. */
router.ruta('/ejercicios',        montar(vistaEjercicios));
router.ruta('/ej/:n',             montar((v, a) => vistaEjercicio(v, a.n, false)));
router.ruta('/pr/:n',             montar((v, a) => vistaEjercicio(v, a.n, true)));

/* §5 no entra: se dice en voz alta en vez de dejar leerla por inercia. */
router.ruta('/s/:id', (a) => {
  if (a.id === 's5') {
    toast('§5 (Brunn–Minkowski) no entra en la I1', { icono: '⚠️', ms: 3600 });
    return router.navegar('/', true);
  }
  montar((v, args) => vistaSeccion(v, args.id, args._params.ancla))(a);
});

router.ruta('/ref/:id', (a) => {
  const e = REFS.get(a.id);
  if (!e) return router.navegar('/', true);
  router.navegar(`/s/${e.seccion.id}?ancla=${encodeURIComponent(a.id)}`, true);
});

/* Alias: el contenido heredado enlaza a los hashes de la app grande. */
router.ruta('/pruebas',    () => router.navegar('/i1/pruebas', true));
router.ruta('/prueba/:id', (a) => router.navegar(`/i1/prueba/${a.id}`, true));

/* Las pantallas retiradas. Siguen enteras en la app de al lado. */
const EN_LA_OTRA = 'Eso vive ahora solo en la app grande';
router.ruta('/i1/vf',      retirada('/i1/pruebas',
  `El cierto o falso se retiró de esta app. ${EN_LA_OTRA}; aquí el formato se entrena con el Problema 1 de 2021.`));
router.ruta('/i1/chuleta', retirada('/i1/plantillas',
  `La chuleta se retiró: lo que había que saber de memoria está repartido en las ${PLANTILLAS.length} plantillas.`));
router.ruta('/i1/repaso',  retirada('/i1',
  `El repaso por cajas se retiró. ${EN_LA_OTRA}.`));
router.ruta('/i1/triaje',  retirada('/i1',
  'El triaje se retiró: el temario ya viene ordenado por lo que cae.'));
router.ruta('/ruleta',     retirada('/i1', `La ruleta se retiró de esta app. ${EN_LA_OTRA}.`, '🎰'));
router.ruta('/bombo',      retirada('/i1', `El bombo se retiró de esta app. ${EN_LA_OTRA}.`, '🎰'));
router.ruta('/trucos',     retirada('/i1', `Los trucos se retiraron. ${EN_LA_OTRA}.`, '🎩'));

/* ------------------------------------------------------------ capa de interacción

   Igual que en la app grande: en vez de enganchar sonido botón a botón, se
   escucha en `document`. La onda en `pointerdown` (esperar al `click` se
   siente roto) y el sonido en la burbuja del `click`, que llega DESPUÉS del
   manejador de la vista — así, si la vista ya sonó, no se dobla.          */

const PULSABLE = 'button, .btn, .filtro, .side-link, .pd-fila, .po-item, .po-bloque, ' +
                 '.po-acceso, .pl-item, .pl-bloque, .pt-fila, .pt-instancia, ' +
                 '.prueba-fila, .pb-mapa-fila, .pd-ej, .pb-item-chip';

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
    if (audio.desdeUltimo() < 90) return;

    if (el.classList.contains('filtro') || el.classList.contains('side-link') ||
        el.classList.contains('pb-item-chip')) audio.tick();
    else if (esGrande(el)) audio.botonGrande();
    else audio.click();
  });

  document.addEventListener('pointerover', (ev) => {
    if (ev.pointerType === 'touch') return;
    const el = ev.target.closest('.btn, .filtro, .side-link, .pd-fila, .po-acceso');
    if (el && !el.disabled) audio.roce();
  });

  router.onCambio(() => { marcarActiva(); audio.navegar(); });
}

/* ------------------------------------------------------------ atajos */

function atajos(ev) {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const t = ev.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' ||
            t.tagName === 'SELECT' || t.isContentEditable)) return;

  switch (ev.key) {
    case 'h': router.navegar('/'); break;
    case 'p': router.navegar('/i1/plan'); break;
    case 'e': router.navegar('/i1'); break;
    case 'l': router.navegar('/i1/plantillas'); break;
    case 'n': router.navegar('/i1/pruebas'); break;
    case '1': router.navegar(`/i1/ej/${TITULAR.items[0]}`); break;
    case 's': audio.alternarSilencio(); pintarMute(); audio.click(); break;
    case 'm': document.body.classList.toggle('nav-open'); break;
    case '?': mostrarAyuda(); break;
    case 'Escape': document.body.classList.remove('nav-open'); break;
  }
}

function mostrarAyuda() {
  toast('h hoy · p plan · e temario · l plantillas · n pruebas · ' +
        '1 el item nº 1 del ranking · s sonido · m menú',
        { icono: '⌨️', ms: 6000 });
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

  const despertar = () => { audio.despertar(); window.removeEventListener('pointerdown', despertar); };
  window.addEventListener('pointerdown', despertar, { once: true });
  window.addEventListener('keydown', despertar, { once: true });

  window.addEventListener('keydown', atajos);
  capaInteraccion();
  router.iniciar();
  pintarCuenta();

  /* La cuenta del HUD solo enseña días y horas, así que con repintarla cada
     minuto sobra; la barra lateral, cada hora. Sin esto, una pestaña abierta
     toda la noche se queda con el número de ayer. */
  if (examenVigente()) {
    setInterval(pintarCuenta, 60 * 1000);
    setInterval(pintarSidebar, 3600 * 1000);
  }

  setTimeout(() => document.getElementById('boot').classList.add('gone'), 260);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
else arrancar();

/* Igual que `main.js`, este archivo no exporta nada: es el punto de entrada y
   si una vista importara de aquí se crearía un ciclo. */
