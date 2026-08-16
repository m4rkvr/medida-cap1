/* ============================================================
   viz/lienzo.js — el motor de las visualizaciones

   Una visualización de aquí no es un dibujo con un deslizador: es una
   ESCENA NARRADA. Una lista de pasos, cada uno con una frase que dice qué
   mirar y un estado numérico; el motor interpola entre dos estados
   consecutivos y repinta cada fotograma. Lo que se graba en la cabeza no es
   el dibujo final, es el movimiento de uno a otro.

   Reglas que hay que respetar al escribir una escena
   ---------------------------------------------------
   1. `dibujar` es PURA: recibe el estado ya interpolado y devuelve el
      interior del <svg> como cadena. Nada de guardar nodos entre fotogramas.

   2. `interp` interpola los NÚMEROS que encuentre dentro de objetos y
      arrays anidados. Lo que no es número salta a la mitad de la transición,
      y **dos arrays de distinta longitud saltan enteros**. Por eso una
      escena que quiera animar elementos uno a uno lleva un array de longitud
      FIJA, con un campo que se interpola (`on: 0 → 1`) haciendo de opacidad.
      Es la restricción que decide cómo se modela el estado.

   3. El primer fotograma se pinta de forma síncrona, antes de que `escena`
      retorne, y sin animar. La animación es una mejora encima: el arnés de
      pruebas no tiene `requestAnimationFrame` de verdad y aun así tiene que
      ver una figura entera.

   4. Nada de `performance.now()`: en el DOM de mentira no existe. `Date.now()`
      sobra para transiciones de un segundo.
   ============================================================ */

import { quieto } from '../estado.js';
import { mdInline, tipografiar } from '../math.js';
import * as audio from '../audio.js';

/* ------------------------------------------------------------ la paleta

   Los cinco colores de la app, pero con NOMBRE POR PAPEL en vez de por
   tono. Hasta ahora cada visualización repetía los hexes a mano y el azul
   significaba una cosa en `cubos.js` y otra en `cantor.js`. Si el mismo
   color quiere decir siempre lo mismo, mirar el segundo dibujo cuesta la
   mitad que mirar el primero.                                            */

export const TINTA = {
  conjunto: '#3ee0a5',   // el conjunto del que se habla: E, Ω, A
  cubo:     '#4cc9f0',   // la herramienta: cubos, rectángulos, la rejilla
  foco:     '#f2c14e',   // lo que hay que mirar AHORA
  aprox:    '#8b6cff',   // la aproximación: φ_k, escalonadas, trasladados
  falla:    '#ff4d6d',   // el contraejemplo, lo que sobra, lo que se cae
  tenue:    'var(--text-3)',
  linea:    'var(--line)',
  guia:     'var(--line-soft)'
};

/* ------------------------------------------------------------ interpolación */

/** Easing cúbico: sale despacio, corre por el medio, frena al llegar. */
export function suave(u) {
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

/**
 * Estado intermedio entre `a` y `b`, con `u` de 0 a 1.
 * Números: se mezclan. Todo lo demás: salta en u = 0.5.
 */
export function interp(a, b, u) {
  if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * u;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return u < 0.5 ? a : b;
    return a.map((x, i) => interp(x, b[i], u));
  }

  if (a && b && typeof a === 'object' && typeof b === 'object' &&
      !Array.isArray(a) && !Array.isArray(b)) {
    const salida = {};
    const claves = Object.keys(a).concat(Object.keys(b).filter(k => !(k in a)));
    for (const k of claves) {
      if (k in a && k in b) salida[k] = interp(a[k], b[k], u);
      else salida[k] = (k in b) ? b[k] : a[k];
    }
    return salida;
  }

  return u < 0.5 ? a : b;
}

/* ------------------------------------------------------------ trozos de SVG

   Los tres que toda visualización repite. Devuelven cadena, para poder
   componerlos con plantillas dentro de `dibujar`.                        */

const n2 = v => (Math.round(v * 100) / 100);

export function texto(x, y, s, { color = TINTA.tenue, anclaje = 'start', tam = 0, op = 1, peso = 0 } = {}) {
  if (op <= 0.01) return '';
  return `<text x="${n2(x)}" y="${n2(y)}" class="viz-etq" fill="${color}"` +
    ` text-anchor="${anclaje}"` +
    (tam ? ` font-size="${tam}"` : '') +
    (peso ? ` font-weight="${peso}"` : '') +
    (op < 1 ? ` opacity="${n2(op)}"` : '') + `>${s}</text>`;
}

export function linea(x1, y1, x2, y2, { color = TINTA.linea, ancho = 1, guion = '', op = 1 } = {}) {
  if (op <= 0.01) return '';
  return `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}"` +
    ` stroke="${color}" stroke-width="${n2(ancho)}"` +
    (guion ? ` stroke-dasharray="${guion}"` : '') +
    (op < 1 ? ` opacity="${n2(op)}"` : '') + `/>`;
}

export function caja(x, y, w, h, { relleno = 'none', color = '', ancho = 1, guion = '', op = 1, r = 0 } = {}) {
  if (op <= 0.01 || w <= 0 || h <= 0) return '';
  return `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}"` +
    (r ? ` rx="${n2(r)}"` : '') +
    ` fill="${relleno}"` +
    (color ? ` stroke="${color}" stroke-width="${n2(ancho)}"` : '') +
    (guion ? ` stroke-dasharray="${guion}"` : '') +
    (op < 1 ? ` opacity="${n2(op)}"` : '') + `/>`;
}

/** Un número para leer de un vistazo: pocas cifras y coma decimal. */
export function num(v, dec = 2) {
  if (!isFinite(v)) return '∞';
  return v.toFixed(dec).replace('.', ',');
}

/* ------------------------------------------------------------ contenedores */

export function svgEl(w, h, clase = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.setAttribute('class', 'viz-svg ' + clase);
  s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  return s;
}

/**
 * Deslizador con − y +. Lo usan las cinco visualizaciones antiguas tal cual,
 * y las escenas nuevas como "modo explorar" al terminar el guion.
 *
 * `set(v, avisar)` con `avisar = false` mueve el mando sin disparar el
 * callback: hace falta para que el deslizador siga al guion sin que el guion
 * se dispare a sí mismo.
 *
 * **El sonido lo pone el control, no quien lo usa.** Antes cada visualización
 * llamaba a `audio.click()` en su callback y todas sonaban igual dieras para
 * arriba o para abajo. Ahora la nota sigue al valor: subir el nivel de una
 * malla sube la nota, y se oye hacia dónde va la cosa sin mirar el número.
 */
export function ctrl(host, { min, max, valor, etiqueta, alCambiar, sufijo = '' }) {
  const barra = document.createElement('div');
  barra.className = 'viz-ctrl';
  barra.innerHTML = `
    <button class="viz-btn" data-menos>−</button>
    <div class="viz-ctrl-txt"><b data-val>${valor}</b><span>${etiqueta}</span></div>
    <button class="viz-btn" data-mas>+</button>
    <input type="range" min="${min}" max="${max}" value="${valor}" data-rango>`;
  host.appendChild(barra);

  const rango = barra.querySelector('[data-rango]');
  const val = barra.querySelector('[data-val]');
  let v = valor;

  function set(nuevo, avisar = true) {
    const antes = v;
    v = Math.max(min, Math.min(max, nuevo));
    rango.value = v;
    val.textContent = v + sufijo;
    if (!avisar) return;
    if (v !== antes) audio.deslizador(max > min ? (v - min) / (max - min) : 0.5);
    alCambiar(v);
  }
  barra.querySelector('[data-menos]').addEventListener('click', () => set(v - 1));
  barra.querySelector('[data-mas]').addEventListener('click', () => set(v + 1));
  rango.addEventListener('input', () => set(Number(rango.value)));

  return { set, get: () => v, el: barra };
}

/* ============================================================
   escena — el motor
   ============================================================ */

/**
 * @param {Element} host  dónde se monta
 * @param {Object} guion
 *   ancho, alto      tamaño del lienzo (unidades del viewBox)
 *   pasos            [{ txt, estado, v? }]  — v sincroniza el deslizador
 *   dibujar          (estado) => cadena SVG
 *   datos            (estado) => [{ et, val }]   opcional, se repinta cada fotograma
 *   explorar         { min, max, valor, etiqueta, sufijo, estado(v) }  opcional
 *   ms               duración de cada transición
 * @returns {{ ir: (i:number)=>void, parar: ()=>void, el: Element }}
 */
export function escena(host, guion) {
  const {
    ancho = 620, alto = 340,
    pasos = [], dibujar,
    datos = null, explorar = null,
    ms = 850, espera = 900
  } = guion;

  const marco = document.createElement('div');
  marco.className = 'viz-escena';
  host.appendChild(marco);

  const svg = svgEl(ancho, alto);
  marco.appendChild(svg);

  let panel = null;
  if (datos) {
    panel = document.createElement('div');
    panel.className = 'viz-info';
    marco.appendChild(panel);
  }

  const narra = document.createElement('p');
  narra.className = 'viz-narra';
  marco.appendChild(narra);

  const nav = document.createElement('div');
  nav.className = 'viz-nav';
  nav.innerHTML = `
    <button class="viz-btn" data-atras title="Paso anterior" aria-label="Paso anterior">◀</button>
    <div class="viz-barra">${pasos
      .map((_, i) => `<i class="viz-punto" data-punto="${i}"></i>`).join('')}</div>
    <button class="viz-btn" data-alante title="Paso siguiente" aria-label="Paso siguiente">▶</button>
    <button class="viz-play" data-play>▶ reproducir</button>`;
  marco.appendChild(nav);

  const btPlay = nav.querySelector('[data-play]');
  const puntos = nav.querySelectorAll('[data-punto]');

  /* ---------------------------------------------------- estado del motor */

  let i = 0;                    // paso actual del guion
  let actual = pasos[0].estado; // estado que se está pintando
  let gen = 0;                  // generación: corta animaciones viejas sin cancelAnimationFrame
  let seguido = false;          // ¿está reproduciendo el guion entero?
  let mando = null;

  function vivo() { return marco.isConnected !== false; }

  function pintar(estado) {
    if (estado.camara) {
      svg.setAttribute('viewBox', estado.camara.map(v => n2(v)).join(' '));
    }
    svg.innerHTML = dibujar(estado);
    if (panel) {
      panel.innerHTML = datos(estado)
        .map(d => `<span>${d.et} <b>${d.val}</b></span>`).join('');
    }
  }

  function marcarPuntos() {
    puntos.forEach((p, k) => {
      p.classList.toggle('on', k <= i);
      p.classList.toggle('aqui', k === i);
    });
  }

  function animar(desde, hasta) {
    const mio = ++gen;
    const t0 = Date.now();
    (function fotograma() {
      if (mio !== gen || !vivo()) return;
      const u = Math.min(1, (Date.now() - t0) / ms);
      pintar(interp(desde, hasta, suave(u)));
      if (u < 1) requestAnimationFrame(fotograma);
      else if (seguido) programarSiguiente(mio);
    })();
  }

  function programarSiguiente(mio) {
    setTimeout(() => {
      if (mio !== gen || !seguido || !vivo()) return;
      if (i >= pasos.length - 1) { seguido = false; pintarPlay(); audio.marcar(); return; }
      ir(i + 1);
    }, espera);
  }

  function pintarPlay() {
    btPlay.textContent = seguido ? '⏸ parar' : '▶ reproducir';
    btPlay.classList.toggle('sonando', seguido);
  }

  /** Va al paso `k`, animando desde donde esté. */
  function ir(k, { sonar = true } = {}) {
    k = Math.max(0, Math.min(pasos.length - 1, k));
    const desde = actual;
    const adelante = k >= i;
    i = k;
    actual = pasos[k].estado;

    narra.innerHTML = mdInline(pasos[k].txt);
    tipografiar([narra]);
    marcarPuntos();
    if (mando && pasos[k].v != null) mando.set(pasos[k].v, false);

    /* La nota del paso sube con el índice, así que recorrer la escena entera
       toca una escala. Y debajo va el soplo de la transición, que dura lo que
       dure la animación: es lo que hace que ver encogerse una malla se sienta
       además de verse. */
    if (sonar) {
      audio.paso(k, pasos.length, adelante);
      if (!quieto()) audio.transicion(ms, adelante);
    }

    if (quieto()) {
      gen++;
      pintar(actual);
      if (seguido) programarSiguiente(gen);
      return;
    }
    animar(desde, actual);
  }

  function parar() { gen++; seguido = false; }

  /* ---------------------------------------------------- mandos */

  nav.querySelector('[data-atras]').addEventListener('click', () => {
    seguido = false; pintarPlay(); ir(i - 1);
  });
  nav.querySelector('[data-alante]').addEventListener('click', () => {
    seguido = false; pintarPlay(); ir(i + 1);
  });
  btPlay.addEventListener('click', () => {
    if (seguido) { seguido = false; gen++; pintarPlay(); return; }
    seguido = true;
    pintarPlay();
    ir(i >= pasos.length - 1 ? 0 : i + 1);
  });
  puntos.forEach(p => p.addEventListener('click', () => {
    seguido = false; pintarPlay(); ir(Number(p.dataset.punto));
  }));

  if (explorar) {
    mando = ctrl(marco, {
      min: explorar.min, max: explorar.max,
      valor: explorar.valor, etiqueta: explorar.etiqueta,
      sufijo: explorar.sufijo || '',
      alCambiar: v => {
        parar();                       // el mando manda: corta el guion en curso
        pintarPlay();
        actual = explorar.estado(v);
        pintar(actual);                // sin animar: arrastrar tiene que ir al momento
      }
    });
  }

  /* ---------------------------------------------------- primer fotograma

     Síncrono y sin animar: es lo único que ve el arnés de pruebas, y es lo
     que quiere ver alguien que llega a la página y todavía no ha tocado nada. */

  narra.innerHTML = mdInline(pasos[0].txt);
  marcarPuntos();
  pintar(actual);
  tipografiar([narra]);

  return { ir, parar, el: marco };
}
