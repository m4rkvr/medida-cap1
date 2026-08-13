/* ============================================================
   main.js — arranque, HUD, barra lateral y tabla de rutas
   ============================================================ */

import { S, on, iniciarDia, rangoDe, guardar, MONEDA } from './store.js';
import * as router from './router.js';
import * as audio from './audio.js';
import { toast, pulsar, confeti, contarHasta, onda, anuncio } from './fx.js';
import { SECCIONES, REFS } from '../content/index.js';
import { EJERCICIOS, PROBLEMAS } from '../content/ejercicios.js';
import { revisar as revisarLogros } from './logros.js';

import { vistaInicio } from './views/dashboard.js';
import { vistaSeccion } from './views/page.js';
import { vistaRepaso } from './views/review.js';
import { vistaEjercicios, vistaEjercicio } from './views/exercises.js';
import { vistaGambler, mazoDe } from './views/gambler.js';
import { vistaMapa } from './views/map.js';
import { vistaStats } from './views/stats.js';
import { vistaTienda } from './views/shop.js';
import { aplicarTema } from './temas.js';
import { vistaNota } from './views/nota.js';
import { vistaTrucos } from './views/trucos.js';
import { TOTAL_TRUCOS } from '../content/trucos.js';
import { notaActual, fmt as fmtNota } from './nota.js';
import { vistaQuiz } from './views/quiz.js';
import { vistaAjustes } from './views/settings.js';
import { vistaPruebas, vistaPrueba } from './views/pruebas.js';
import { PRUEBAS, TOTAL_UNIDADES, unidadesDe, totalUnidades } from '../content/pruebas.js';

const vista = () => document.getElementById('view');

/** Unidades trabajadas de una prueba concreta (problemas o incisos). */
function hechasDePrueba(pr) {
  return pr.problemas.reduce(
    (a, p) => a + unidadesDe(p).filter(u => S.pruebas[u.id]).length, 0);
}

/** Total de unidades trabajadas en todas las pruebas. */
function pruebasHechas() {
  return PRUEBAS.reduce((a, pr) => a + hechasDePrueba(pr), 0);
}

/** Trucos con intervalo maduro (21 días o más). */
function trucosDominados() {
  let n = 0;
  for (const k of Object.keys(S.srs)) {
    if (k.startsWith('truco:') && S.srs[k].int >= 21) n++;
  }
  return n;
}

/** Último saldo pintado, para animar la subida del contador. */
let ultimoSaldo = null;

/* ------------------------------------------------------------ HUD */

function pintarHUD() {
  const r = rangoDe(S.xp);
  const q = s => document.querySelector(s);
  const cel = q('[data-chips]');
  const antes = ultimoSaldo;
  ultimoSaldo = S.fichas;
  if (antes === null || Math.abs(S.fichas - antes) < 1) cel.textContent = MONEDA.fmt(S.fichas);
  else {
    contarHasta(cel, antes, S.fichas, { ms: 800, fmt: n => MONEDA.fmt(n) });
    // El dinero que sube solo vale más si además se OYE subir
    if (S.fichas > antes) audio.contando(12, 800);
  }
  q('[data-streak]').textContent = S.racha.dias;
  q('[data-rank]').textContent = r.nombre;
  q('[data-level]').textContent = r.nivel;
  q('[data-xpfill]').style.width = r.pct + '%';
  document.getElementById('hudStreak').classList.toggle('hot', S.racha.dias >= 3);
  document.getElementById('hudLevel').title =
    r.siguiente ? `${S.xp} XP · faltan ${r.faltan} para ${r.siguiente.nombre}` : `${S.xp} XP · rango máximo`;
}

function pintarMute() {
  const b = document.getElementById('muteBtn');
  b.textContent = S.ajustes.sonido ? '🔊' : '🔇';
  b.title = S.ajustes.sonido ? 'Silenciar (s)' : 'Activar sonido (s)';
}

/* ------------------------------------------------------------ barra lateral */

function anilloSVG(pct) {
  const c = 2 * Math.PI * 7;
  const lleno = Math.max(0, Math.min(1, pct)) * c;
  return `<svg class="ring${pct >= 0.999 ? ' done' : ''}" viewBox="0 0 18 18">
    <circle class="bg" cx="9" cy="9" r="7"></circle>
    <circle class="fg" cx="9" cy="9" r="7" stroke-dasharray="${lleno.toFixed(1)} ${c.toFixed(1)}"></circle>
  </svg>`;
}

function pintarSidebar() {
  const cont = document.getElementById('sidebar');

  const leidas = SECCIONES.filter(s => S.leidas[s.id]).length;
  const totalEj = EJERCICIOS.length + PROBLEMAS.length;
  const resueltos = Object.values(S.ejercicios).filter(v => v === 'resuelto').length;
  // Escalones que ya han entrado en el bombo del Full Gambler
  const enBombo = mazoDe(S.ajustes.gamblerFiltro || 'completos').length;

  const secLinks = SECCIONES.map(s => {
    const leida = !!S.leidas[s.id];
    return `<a class="side-link" href="#/s/${s.id}" data-ruta="#/s/${s.id}">
      <span class="side-ico">${s.ico}</span>
      <span class="side-txt">§${s.num} · ${s.titulo}</span>
      ${anilloSVG(leida ? 1 : 0)}
    </a>`;
  }).join('');

  // Una entrada por prueba: salen solas al añadir un PDF nuevo a content/pruebas.js
  const pruebaLinks = PRUEBAS.map(pr => {
    const tot = totalUnidades(pr);
    const ok = hechasDePrueba(pr);
    return `<a class="side-link" href="#/prueba/${pr.id}" data-ruta="#/prueba/${pr.id}">
      <span class="side-ico">📝</span>
      <span class="side-txt">${pr.titulo} · ${pr.anio}</span>
      <span class="side-badge ${ok === tot ? '' : 'soft'}">${ok}/${tot}</span>
    </a>`;
  }).join('');

  cont.innerHTML = `
    <div class="side-group">
      <a class="side-link" href="#/" data-ruta="#/">
        <span class="side-ico">📈</span><span class="side-txt">Mi progreso</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Capítulo 1 · Teoría <span class="side-cuenta">${leidas}/${SECCIONES.length}</span></div>
      ${secLinks}
      <a class="side-link" href="#/mapa" data-ruta="#/mapa">
        <span class="side-ico">🗺️</span><span class="side-txt">Mapa del capítulo</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Práctica</div>
      <a class="side-link" href="#/ejercicios" data-ruta="#/ejercicios">
        <span class="side-ico">✍️</span><span class="side-txt">Ejercicios y problemas</span>
        <span class="side-badge soft">${resueltos}/${totalEj}</span>
      </a>
      <a class="side-link" href="#/gambler" data-ruta="#/gambler">
        <span class="side-ico">🎰</span><span class="side-txt">Full Gambler</span>
        <span class="side-badge ${enBombo ? '' : 'zero'}">${enBombo}</span>
      </a>
      <a class="side-link" href="#/nota" data-ruta="#/nota">
        <span class="side-ico">🎯</span><span class="side-txt">Simulador de nota</span>
        <span class="side-badge soft">${fmtNota(notaActual())}</span>
      </a>
      <a class="side-link" href="#/trucos" data-ruta="#/trucos">
        <span class="side-ico">🧰</span><span class="side-txt">Trucos y herramientas</span>
        <span class="side-badge soft">${trucosDominados()}/${TOTAL_TRUCOS}</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Pruebas pasadas <span class="side-cuenta">${pruebasHechas()}/${TOTAL_UNIDADES}</span></div>
      ${pruebaLinks}
      <a class="side-link" href="#/pruebas" data-ruta="#/pruebas">
        <span class="side-ico">🔍</span><span class="side-txt">Cómo resuelve el profesor</span>
      </a>
    </div>

    <div class="side-group">
      <div class="side-label">Cartera</div>
      <a class="side-link" href="#/tienda" data-ruta="#/tienda">
        <span class="side-ico">🛍️</span><span class="side-txt">Tienda de temas</span>
        <span class="side-badge soft">${MONEDA.fmt(S.fichas)}</span>
      </a>
    </div>

    <div class="side-foot">
      <a class="side-link mini" href="#/ajustes" data-ruta="#/ajustes">
        <span class="side-ico">⚙️</span><span class="side-txt">Ajustes · copia de seguridad</span>
      </a>
      <div class="side-foot-txt">
        <kbd>m</kbd> menú · <kbd>?</kbd> ayuda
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
      (ruta === '#/ejercicios' && (actual.startsWith('#/ej/') || actual.startsWith('#/pr/')));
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
  };
}

router.ruta('/',             montar(vistaInicio));
router.ruta('/s/:id',        montar((v, a) => vistaSeccion(v, a.id, a._params.ancla)));
router.ruta('/repaso',       montar((v, a) => vistaRepaso(v, a._params.mazo || 'todos', a._params.modo)));
router.ruta('/quiz',         montar(vistaQuiz));
router.ruta('/ejercicios',   montar(vistaEjercicios));
router.ruta('/gambler',      montar(vistaGambler));
router.ruta('/nota',         montar(vistaNota));
router.ruta('/trucos',       montar(vistaTrucos));
router.ruta('/pruebas',      montar(vistaPruebas));
router.ruta('/prueba/:id',   montar((v, a) => vistaPrueba(v, a.id)));
router.ruta('/ej/:n',        montar((v, a) => vistaEjercicio(v, a.n, false)));
router.ruta('/pr/:n',        montar((v, a) => vistaEjercicio(v, a.n, true)));
router.ruta('/mapa',         montar(vistaMapa));
router.ruta('/stats',        montar(vistaStats));
router.ruta('/tienda',       montar(vistaTienda));
router.ruta('/ajustes',      montar(vistaAjustes));
// Referencia interna [[id]] → redirige a la sección con el ancla en la query.
// Un segundo '#' rompería el router, así que va como parámetro.
router.ruta('/ref/:id', (a) => {
  const e = REFS.get(a.id);
  if (!e) return router.navegar('/', true);
  router.navegar(`/s/${e.seccion.id}?ancla=${encodeURIComponent(a.id)}`, true);
});


/* ============================================================
   Capa global de interacción

   En vez de enganchar sonido botón a botón (46 vistas, cientos de
   botones), se escucha en `document` y se decide por el elemento que
   recibió el gesto. Dos eventos distintos a propósito:

     · pointerdown → la onda. Tiene que salir en el instante del dedo;
       esperar al `click` se siente roto.
     · click (fase de burbuja) → el sonido. Burbujea DESPUÉS del
       manejador de la vista, así que si la vista ya sonó (`audio.click()`,
       `audio.caja()`…) lo detectamos y no doblamos.
   ============================================================ */

const PULSABLE = 'button, .btn, .filtro, .side-link, .grado, .mini-check, .truco-donde, .tab';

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
        el.classList.contains('truco-donde')) audio.tick();
    else if (esGrande(el)) audio.botonGrande();
    else audio.click();
  });

  // El roce: la máquina responde antes de que decidas. Va casi inaudible.
  document.addEventListener('pointerover', (ev) => {
    if (ev.pointerType === 'touch') return;
    const el = ev.target.closest('.btn, .filtro, .grado, .side-link');
    if (el && !el.disabled) audio.roce();
  });

  // Cada cambio de página, un barrido corto por debajo de todo lo demás.
  router.onCambio(() => { marcarActiva(); audio.navegar(); });
}

/* ------------------------------------------------------------ atajos */

function atajos(ev) {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const t = ev.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;

  // Las teclas de la sesión de repaso las gestiona review.js
  if (document.querySelector('.repaso')) return;

  switch (ev.key) {
    case 'e': router.navegar('/ejercicios'); break;
    case 's': audio.alternarSilencio(); pintarMute(); audio.click(); break;
    case 'm': document.body.classList.toggle('nav-open'); break;
    case '?': mostrarAyuda(); break;
    case 'Escape': document.body.classList.remove('nav-open'); break;
  }
}

function mostrarAyuda() {
  toast('e ejercicios · s sonido · m menú · esc cierra el menú', { icono: '⌨️', ms: 5200 });
}

/* ------------------------------------------------------------ arranque */

function arrancar() {
  iniciarDia();
  aplicarTema();
  pintarHUD();
  pintarMute();
  pintarSidebar();

  on('fichas', ({ delta }) => {
    pintarHUD();
    if (delta > 0) pulsar(document.getElementById('hudChips'));
  });
  on('xp', pintarHUD);
  on('racha', () => { pintarHUD(); pintarSidebar(); });
  on('importado', () => { pintarHUD(); pintarSidebar(); router.resolver(); });
  on('progreso', pintarSidebar);

  on('subida-nivel', (r) => {
    audio.subidaNivel();
    setTimeout(() => audio.aplauso(1.5), 380);
    confeti(70, 0.3);
    anuncio(`NIVEL ${r.nivel}`, r.nombre);
    toast(`<b>¡Nivel ${r.nivel}!</b> Ahora eres <b>${r.nombre}</b>`, { icono: r.ico, tono: 'gold', ms: 4200 });
    pintarHUD();
  });

  // La racha es la técnica de aversión a la pérdida: cuando sube, se nota.
  on('racha', (dias) => {
    if (dias > 1) {
      audio.racha(dias);
      if (dias % 5 === 0) {
        anuncio(`${dias} DÍAS SEGUIDOS`, 'no la rompas ahora', { tono: 'mint' });
        confeti(40, 0.28);
      }
    }
  });

  on('congelador-usado', () => {
    toast('Usaste un congelador: tu racha sobrevivió 🧊', { icono: '🧊', ms: 4000 });
  });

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

  revisarLogros();

  setTimeout(() => document.getElementById('boot').classList.add('gone'), 260);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
else arrancar();

/* main.js es el punto de entrada y no exporta nada a propósito: si una vista
   importara de aquí se crearía un ciclo. Para redibujar el HUD o la barra
   lateral, las vistas emiten `progreso` / `fichas` / `xp` desde store.js. */
