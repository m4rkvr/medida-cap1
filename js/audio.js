/* ============================================================
   audio.js — casino sintetizado con Web Audio API.
   Cero archivos: todo son osciladores, ruido y envolventes.

   Dos familias de sonido, y conviene no mezclarlas:

   · LA INTERFAZ (clicks, pasos, deslizadores, navegación) se hace con
     `nota()` y `aire()`. Son sonidos de madera: fundamental con un armónico
     flojo, ataque suave y un lowpass que se va cerrando al caer. Y todas las
     notas salen de una ESCALA PENTATÓNICA, así que cualquier combinación
     suena bien junta por muchas veces que se repita.

   · EL CASINO (monedas, rodillos, jackpot, aplauso) se hace con `tono()` y
     `ruido()`, que son más ásperos a propósito: una máquina tragaperras tiene
     que sonar a máquina tragaperras.

   La versión anterior usaba `ruido()` también para la interfaz, con bandpass
   estrechos (Q entre 2 y 3,5) a 2,6–5,2 kHz y ataques de 4 ms. Eso es
   exactamente la receta de un golpe metálico, y a los cien clicks cansaba.
   ============================================================ */

import { AJUSTES } from './estado.js';

let ctx = null;
let master = null;
let compresor = null;
let envio = null;              // el envío a la sala
let arrancado = false;

function crear() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();

  compresor = ctx.createDynamicsCompressor();
  compresor.threshold.value = -14;
  compresor.knee.value = 22;
  compresor.ratio.value = 9;
  compresor.attack.value = 0.003;
  compresor.release.value = 0.22;

  master = ctx.createGain();
  master.gain.value = AJUSTES.sonido ? AJUSTES.volumen : 0;

  master.connect(compresor);
  compresor.connect(ctx.destination);

  sala();
  return ctx;
}

/**
 * Una sala pequeña. No es una reverberación de verdad —eso pediría un
 * convolver y un impulso— pero un eco corto realimentado y filtrado basta
 * para que un sonido deje de parecer pegado a la oreja del que escucha.
 * Es la diferencia entre un pitido y algo que suena a sitio.
 */
function sala() {
  if (!ctx.createDelay) return;               // navegador viejo: nos quedamos secos
  envio = ctx.createGain();
  envio.gain.value = 1;

  const eco = ctx.createDelay(0.4);
  eco.delayTime.value = 0.058;

  const realim = ctx.createGain();
  realim.gain.value = 0.30;

  const techo = ctx.createBiquadFilter();
  techo.type = 'lowpass';
  techo.frequency.value = 1900;

  const nivel = ctx.createGain();
  nivel.gain.value = 0.5;

  envio.connect(eco);
  eco.connect(techo);
  techo.connect(realim);
  realim.connect(eco);                        // la cola
  techo.connect(nivel);
  nivel.connect(master);                      // por el master, para que el volumen
                                              // y el silencio también manden aquí
}

/** Debe llamarse desde un gesto del usuario (política de autoplay). */
export function despertar() {
  crear();
  if (ctx && ctx.state === 'suspended') ctx.resume();
  arrancado = true;
}

export function silenciado() { return !AJUSTES.sonido; }

export function alternarSilencio() {
  AJUSTES.sonido = !AJUSTES.sonido;
  if (master) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(AJUSTES.sonido ? AJUSTES.volumen : 0, t, 0.03);
  }
  if (AJUSTES.sonido) despertar();
  return AJUSTES.sonido;
}

export function ponerVolumen(v) {
  AJUSTES.volumen = Math.max(0, Math.min(1, v));
  if (master && AJUSTES.sonido) {
    master.gain.setTargetAtTime(AJUSTES.volumen, ctx.currentTime, 0.03);
  }
}

/* ------------------------------------------------------------ primitivas */

/* Marca de tiempo del último sonido emitido. La usa la capa global de
   interfaz (main.js) para no doblar el sonido cuando la vista ya sonó. */
let ultimo = 0;

function ok() {
  if (!AJUSTES.sonido) return false;
  crear();
  if (!ctx) return false;
  if (ctx.state === 'suspended' && arrancado) ctx.resume();
  if (ctx.state === 'suspended') return false;
  ultimo = Date.now();
  return true;
}

/** Milisegundos desde el último sonido. */
export function desdeUltimo() { return Date.now() - ultimo; }

/** ¿Suena la interfaz (clicks, roces, navegación)? Independiente del resto. */
export function uiSuena() { return AJUSTES.sonido && AJUSTES.sonidoUI !== false; }

function okUI() { return uiSuena() && ok(); }

function ahora(off = 0) { return ctx.currentTime + off; }

/** Tono con envolvente ADSR simplificada. */
function tono({ freq, freq2, tipo = 'sine', t0 = 0, dur = 0.2, gain = 0.2,
                ataque = 0.005, dest = null, detune = 0 }) {
  const t = ahora(t0);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t);
  if (freq2 != null) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freq2), t + dur);
  if (detune) osc.detune.setValueAtTime(detune, t);

  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + ataque);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  osc.connect(g);
  g.connect(dest || master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
  return osc;
}

let bufferRuido = null;
function ruidoBuffer() {
  if (bufferRuido) return bufferRuido;
  const n = ctx.sampleRate * 1.2;
  bufferRuido = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = bufferRuido.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return bufferRuido;
}

/** Golpe de ruido filtrado — sirve para fichas, clicks y whooshes. */
function ruido({ t0 = 0, dur = 0.08, gain = 0.15, freq = 2000, q = 1.2,
                 tipo = 'bandpass', barrido = null }) {
  const t = ahora(t0);
  const src = ctx.createBufferSource();
  src.buffer = ruidoBuffer();
  src.loop = true;

  const filtro = ctx.createBiquadFilter();
  filtro.type = tipo;
  filtro.frequency.setValueAtTime(freq, t);
  if (barrido) filtro.frequency.exponentialRampToValueAtTime(Math.max(60, barrido), t + dur);
  filtro.Q.value = q;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  src.connect(filtro); filtro.connect(g); g.connect(master);
  src.start(t);
  src.stop(t + dur + 0.05);
}

const SEMI = f => Math.pow(2, f / 12);

/* ============================================================
   La familia de la interfaz: madera, no metal
   ============================================================ */

/* Pentatónica de La menor. La gracia de una pentatónica es que **no tiene
   ninguna combinación fea**: dos notas cualesquiera suenan bien juntas, en
   cualquier orden y superpuestas. Por eso la interfaz entera sale de aquí —
   doscientos clicks seguidos no llegan a molestar nunca. */
const ESCALA = [220, 261.63, 293.66, 329.63, 392];       // A3 C4 D4 E4 G4

/** Grado `i` de la escala, subiendo de octava al pasarse. Admite negativos. */
function grado(i) {
  const n = ESCALA.length;
  const oct = Math.floor(i / n);
  return ESCALA[((i % n) + n) % n] * Math.pow(2, oct);
}

/** Manda una salida a la sala con el peso que se le diga. */
function aSala(salida, cuanto) {
  if (!envio || !cuanto) return;
  const g = ctx.createGain();
  g.gain.value = cuanto;
  salida.connect(g);
  g.connect(envio);
}

/**
 * Nota con cuerpo de madera. Tres decisiones y las tres importan:
 *
 *  · ATAQUE de 10-14 ms en vez de 4. Por debajo de unos 8 ms el oído lo
 *    interpreta como un impacto —algo que golpea— y por encima como algo que
 *    suena. Es el cambio que más se nota.
 *  · UN ARMÓNICO en 3,01× y flojo. Sin él suena a pitido de test de audición;
 *    con muchos y desafinados sonaría a campana. Uno solo da madera.
 *  · LOWPASS QUE SE CIERRA mientras cae, como hace cualquier cosa física: lo
 *    agudo se va antes que lo grave. Un filtro fijo suena a sintetizador.
 */
function nota({ freq, t0 = 0, dur = 0.3, gain = 0.08, ataque = 0.012,
                brillo = 1, amb = 0.5, tipo = 'sine' }) {
  const t = ahora(t0);

  const salida = ctx.createGain();
  salida.gain.setValueAtTime(0.0001, t);
  salida.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + ataque);
  salida.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  const techo = ctx.createBiquadFilter();
  techo.type = 'lowpass';
  techo.frequency.setValueAtTime(Math.min(11000, freq * 7 * brillo), t);
  techo.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 1.5), t + dur);
  techo.Q.value = 0.5;

  const o1 = ctx.createOscillator();
  o1.type = tipo;
  o1.frequency.setValueAtTime(freq, t);

  const o2 = ctx.createOscillator();
  o2.type = 'sine';
  o2.frequency.setValueAtTime(freq * 3.01, t);
  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.09 * brillo, t);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.5);   // el brillo se va antes

  o1.connect(techo);
  o2.connect(g2); g2.connect(techo);
  techo.connect(salida);
  salida.connect(master);
  aSala(salida, amb);

  o1.start(t); o1.stop(t + dur + 0.06);
  o2.start(t); o2.stop(t + dur + 0.06);
}

/**
 * Aire: ruido por un LOWPASS, no por un bandpass estrecho.
 *
 * Ahí estaba el metal. Un bandpass con Q alto sobre ruido blanco deja sonando
 * una banda muy fina, y una banda fina alrededor de 3 kHz es, literalmente, lo
 * que suena cuando se golpea una chapa. Un lowpass deja pasar todo lo de
 * abajo y el resultado es aire moviéndose, no una pieza golpeada.
 */
function aire({ t0 = 0, dur = 0.2, gain = 0.04, desde = 800, hasta = null,
                q = 0.6, ataque = 0.02, amb = 0.4 }) {
  const t = ahora(t0);

  const src = ctx.createBufferSource();
  src.buffer = ruidoBuffer();
  src.loop = true;

  const techo = ctx.createBiquadFilter();
  techo.type = 'lowpass';
  techo.frequency.setValueAtTime(desde, t);
  if (hasta) techo.frequency.exponentialRampToValueAtTime(Math.max(80, hasta), t + dur);
  techo.Q.value = q;

  const salida = ctx.createGain();
  salida.gain.setValueAtTime(0.0001, t);
  salida.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + Math.min(ataque, dur * 0.4));
  salida.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  src.connect(techo); techo.connect(salida); salida.connect(master);
  aSala(salida, amb);

  src.start(t);
  src.stop(t + dur + 0.05);
}

/* ------------------------------------------------------------ sonidos */

/* Las monedas y las fichas siguen siendo de casino —esto es una máquina
   tragaperras y tiene que sonar a eso— pero se les han quitado las ondas
   cuadradas, que a 1,3 kHz pinchan, y el ruido a 5,2 kHz. Queda el tintineo
   sin la parte que raspa. */

/** Moneda clásica de máquina: dos tonos brillantes encadenados. */
export function moneda(pitch = 0, vol = 1) {
  if (!ok()) return;
  const k = SEMI(pitch);
  nota({ freq: 988 * k, dur: 0.1, gain: 0.085 * vol, ataque: 0.006, brillo: 1.5, amb: 0.5 });
  nota({ freq: 1319 * k, t0: 0.055, dur: 0.26, gain: 0.09 * vol, ataque: 0.006,
         brillo: 1.4, amb: 0.7 });
}

/** Ficha de plástico chocando contra la pila. */
export function ficha(vol = 1) {
  if (!ok()) return;
  aire({ dur: 0.035, gain: 0.06 * vol, desde: 1500 + Math.random() * 700,
         q: 0.7, ataque: 0.004, amb: 0.3 });
  nota({ freq: 420 + Math.random() * 120, dur: 0.09, gain: 0.05 * vol,
         ataque: 0.005, brillo: 0.5, amb: 0.35 });
}

/** Pila de fichas: varias fichas seguidas. */
export function pilaFichas(n = 5) {
  if (!ok()) return;
  for (let i = 0; i < n; i++) {
    setTimeout(() => ficha(0.85), i * 42 + Math.random() * 14);
  }
}

/** Campana de racha: sube un tono por escalón. */
export function racha(nivel = 1) {
  if (!ok()) return;
  const base = 660 * SEMI(Math.min(nivel, 14) * 2);
  tono({ freq: base, tipo: 'sine', dur: 0.5, gain: 0.16 });
  tono({ freq: base * 2, tipo: 'sine', dur: 0.36, gain: 0.07 });
  tono({ freq: base * 3.01, tipo: 'sine', dur: 0.22, gain: 0.035 });
  ruido({ dur: 0.05, gain: 0.04, freq: 6500, q: 1 });
}

/** Acierto suave (revelar respuesta correcta). */
export function acierto() {
  if (!ok()) return;
  tono({ freq: 784, tipo: 'sine', dur: 0.12, gain: 0.11 });
  tono({ freq: 1175, tipo: 'sine', t0: 0.08, dur: 0.2, gain: 0.09 });
}

/** Fallo: sierra que cae. Corto, no humillante. */
export function fallo() {
  if (!ok()) return;
  tono({ freq: 220, freq2: 104, tipo: 'sawtooth', dur: 0.3, gain: 0.10 });
  tono({ freq: 110, freq2: 55, tipo: 'square', dur: 0.26, gain: 0.045 });
}

/** Voltear tarjeta: papel, no chapa. */
export function voltear() {
  if (!ok()) return;
  aire({ dur: 0.16, gain: 0.05, desde: 480, hasta: 1900, q: 0.5, ataque: 0.03, amb: 0.5 });
}

/**
 * Click de interfaz. Es el sonido más repetido de toda la app —y por eso el
 * que más puede llegar a molestar—, así que es el más blando de todos: una
 * sola nota corta de la pentatónica, sin una brizna de ruido.
 *
 * El grado va rotando entre tres notas vecinas en vez de sortearse, para que
 * pulsar varias veces seguidas dé una frase y no una lotería.
 */
let giroClick = 0;
export function click() {
  if (!okUI()) return;
  const g = grado(3 + (giroClick++ % 3));
  nota({ freq: g, dur: 0.17, gain: 0.055, ataque: 0.009, brillo: 0.75, amb: 0.35 });
}

/** Botón de acción principal (dorado o grande): dos notas, A3 y G4. */
export function botonGrande() {
  if (!okUI()) return;
  nota({ freq: grado(0), dur: 0.42, gain: 0.085, ataque: 0.012, brillo: 0.9, amb: 0.7 });
  nota({ freq: grado(4), t0: 0.045, dur: 0.34, gain: 0.05, brillo: 1, amb: 0.7 });
  aire({ dur: 0.09, gain: 0.014, desde: 500, hasta: 1200, amb: 0.3 });
}

/** Tick minúsculo: filtros, pestañas, pasos sueltos. */
export function tick(vol = 1) {
  if (!okUI()) return;
  nota({ freq: grado(9), dur: 0.1, gain: 0.032 * vol, ataque: 0.007,
         brillo: 0.6, amb: 0.3 });
}

/* El roce del ratón por encima de un botón. Es lo que hacen las máquinas de
   casino con las luces: responder ANTES de que decidas. Va casi inaudible, y
   ahora además grave: los 5,2 kHz de antes eran un siseo. */
let ultimoRoce = 0;
export function roce() {
  if (!uiSuena()) return;
  const t = Date.now();
  if (t - ultimoRoce < 90) return;      // sin esto, pasar el ratón es metralla
  ultimoRoce = t;
  if (!ok()) return;
  aire({ dur: 0.07, gain: 0.009, desde: 700, hasta: 1100, q: 0.4, amb: 0.25 });
}

/** Interruptor: dos alturas según encienda o apague. */
export function alternar(encendido) {
  if (!okUI()) return;
  nota({ freq: grado(encendido ? 3 : 5), dur: 0.16, gain: 0.055, brillo: 0.7, amb: 0.4 });
  nota({ freq: grado(encendido ? 6 : 2), t0: 0.055, dur: 0.28, gain: 0.05,
         brillo: 0.8, amb: 0.6 });
}

/** Desplegar / plegar un panel: aire en el sentido del gesto. */
export function desplegar(abre = true) {
  if (!okUI()) return;
  aire({ dur: 0.26, gain: 0.035, desde: abre ? 320 : 1600,
         hasta: abre ? 1600 : 320, q: 0.5, ataque: 0.05, amb: 0.6 });
  nota({ freq: grado(abre ? 2 : 5), dur: 0.22, gain: 0.035, brillo: 0.6, amb: 0.5 });
}

/** Cambio de página: un soplo corto, muy por debajo del resto. */
export function navegar() {
  if (!okUI()) return;
  aire({ dur: 0.22, gain: 0.026, desde: 340, hasta: 1250, q: 0.4,
         ataque: 0.06, amb: 0.7 });
}

/** Marcar algo como hecho: dos notas subiendo, cálidas. */
export function marcar() {
  if (!ok()) return;
  nota({ freq: grado(5), dur: 0.2, gain: 0.075, brillo: 0.9, amb: 0.7 });
  nota({ freq: grado(7), t0: 0.075, dur: 0.5, gain: 0.07, brillo: 1, amb: 0.9 });
}

/** Desmarcar: las mismas dos notas, al revés y más apagadas. */
export function desmarcar() {
  if (!ok()) return;
  nota({ freq: grado(7), dur: 0.13, gain: 0.045, brillo: 0.6, amb: 0.4 });
  nota({ freq: grado(4), t0: 0.06, dur: 0.3, gain: 0.04, brillo: 0.5, amb: 0.5 });
}

/**
 * Acción no disponible. Antes eran dos ondas cuadradas a 150 Hz, o sea un
 * zumbador de concurso. Ahora es una nota grave y sorda que se repite: dice
 * «no» sin regañar, que es lo que tiene que hacer un botón deshabilitado.
 */
export function bloqueado() {
  if (!okUI()) return;
  nota({ freq: grado(-3), dur: 0.11, gain: 0.05, ataque: 0.014, brillo: 0.28, amb: 0.2 });
  nota({ freq: grado(-3), t0: 0.1, dur: 0.16, gain: 0.04, ataque: 0.014,
         brillo: 0.24, amb: 0.3 });
}

/**
 * Deslizador. El tono sigue al valor, pero **cuantizado a la escala**: al
 * arrastrar salen notas de una pentatónica en vez de una sirena continua, y
 * mover el mando de punta a punta toca una escala entera.
 *
 * Es el sonido de "las cosas se hacen más pequeñas": subir el nivel de una
 * malla sube la nota. `p` ∈ [0,1].
 */
export function deslizador(p) {
  if (!okUI()) return;
  const q = Math.max(0, Math.min(1, p));
  nota({ freq: grado(2 + Math.round(q * 9)), dur: 0.14, gain: 0.042,
         ataque: 0.007, brillo: 0.7, amb: 0.4 });
}

/* ============================================================
   Las visualizaciones
   ============================================================ */

/**
 * Un paso de una escena narrada.
 *
 * La nota sube con el índice del paso, así que recorrer una visualización de
 * principio a fin **toca una escala ascendente**, y volver atrás la toca al
 * revés. Eso es lo que convierte "pulsar siete veces" en algo que apetece
 * terminar, y lo que hace que se note si vas hacia delante o hacia atrás sin
 * mirar los puntos.
 *
 * El último paso añade la tercera por encima: un acorde en vez de una nota,
 * para que se oiga que la escena se ha acabado.
 */
export function paso(i = 0, total = 7, adelante = true) {
  if (!okUI()) return;
  const f = grado(2 + i);
  nota({ freq: f, dur: 0.5, gain: 0.08, ataque: 0.011, brillo: 1.1, amb: 0.8 });
  nota({ freq: f * 2, t0: 0.014, dur: 0.22, gain: 0.02, brillo: 0.7, amb: 0.5 });
  if (adelante && i >= total - 1) {
    nota({ freq: grado(4 + i), t0: 0.12, dur: 0.7, gain: 0.05, brillo: 1, amb: 1 });
  }
}

/**
 * El fondo de una transición: aire barriendo en el sentido del movimiento.
 * Va por debajo de la nota, casi en el umbral. No se escucha — se siente, y
 * es lo que hace que ver encogerse una malla resulte satisfactorio en vez de
 * simplemente informativo.
 */
export function transicion(ms = 850, adelante = true) {
  if (!okUI()) return;
  const d = Math.max(0.12, Math.min(1.6, ms / 1000));
  aire({ dur: d, gain: 0.02, desde: adelante ? 260 : 1400,
         hasta: adelante ? 1400 : 260, q: 0.45, ataque: d * 0.35, amb: 0.7 });
}

/** Redoble de tensión: ruido que sube justo antes de un resultado. */
export function tambor(dur = 0.9) {
  if (!ok()) return;
  let t = 0, i = 0;
  while (t < dur) {
    ruido({ t0: t, dur: 0.02, gain: 0.02 + 0.05 * (t / dur), freq: 260, q: 1.1, tipo: 'lowpass' });
    t += Math.max(0.022, 0.075 - i * 0.004);
    i++;
  }
  tono({ freq: 60, freq2: 120, tipo: 'sine', dur, gain: 0.035 });
}

/** Sirena de sala: dos barridos encadenados. Solo para premios gordos. */
export function sirena() {
  if (!ok()) return;
  tono({ freq: 660, freq2: 1320, tipo: 'sine', dur: 0.34, gain: 0.055 });
  tono({ freq: 1320, freq2: 660, tipo: 'sine', t0: 0.36, dur: 0.34, gain: 0.055 });
  tono({ freq: 660, freq2: 1320, tipo: 'sine', t0: 0.72, dur: 0.34, gain: 0.045 });
}

/** Campana grande con armónicos inarmónicos: suena a metal, no a pitido. */
export function campanaGorda() {
  if (!ok()) return;
  const f = 523.25;
  [[1, 0.13, 1.6], [2.76, 0.05, 1.1], [5.4, 0.03, 0.7], [8.9, 0.015, 0.45]]
    .forEach(([r, g, d]) => tono({ freq: f * r, tipo: 'sine', dur: d, gain: g }));
  ruido({ dur: 0.06, gain: 0.05, freq: 4000, q: 1 });
}

/** Aplauso sintetizado: ruido rosado con muchos ataques desordenados. */
export function aplauso(dur = 1.4) {
  if (!ok()) return;
  const n = Math.round(dur * 36);
  for (let i = 0; i < n; i++) {
    const t = Math.random() * dur;
    const caida = 1 - t / dur;
    ruido({ t0: t, dur: 0.03 + Math.random() * 0.03,
            gain: (0.012 + Math.random() * 0.02) * (0.4 + caida),
            freq: 1200 + Math.random() * 2600, q: 0.9 });
  }
}

/** Ticks del contador mientras el dinero sube en pantalla. */
export function contando(n = 10, ms = 700) {
  if (!ok()) return;
  const paso = ms / 1000 / n;
  for (let i = 0; i < n; i++) {
    ruido({ t0: i * paso, dur: 0.01, gain: 0.028, freq: 3000 + i * 60, q: 3.5 });
  }
}

/** Caja registradora: compra en la tienda. */
export function caja() {
  if (!ok()) return;
  tono({ freq: 1568, tipo: 'sine', dur: 0.09, gain: 0.12 });
  tono({ freq: 2093, tipo: 'sine', t0: 0.06, dur: 0.28, gain: 0.10 });
  ruido({ t0: 0.02, dur: 0.16, gain: 0.06, freq: 900, barrido: 300, q: 1 });
  pilaFichas(4);
}


/** Rodillos girando: tren de clicks que acelera y frena. */
export function girarRodillos(dur = 1.6) {
  if (!ok()) return;
  let t = 0;
  let intervalo = 0.028;
  while (t < dur) {
    ruido({ t0: t, dur: 0.016, gain: 0.055, freq: 1400 + Math.random() * 600, q: 3 });
    // acelera al principio, frena al final
    const p = t / dur;
    intervalo = 0.022 + (p > 0.6 ? (p - 0.6) * 0.16 : 0);
    t += intervalo;
  }
  tono({ freq: 90, tipo: 'sine', dur: dur, gain: 0.03 });
}

/** Parada de un rodillo: click + golpe grave. */
export function pararRodillo(i = 0) {
  if (!ok()) return;
  ruido({ dur: 0.04, gain: 0.13, freq: 1100, q: 2.5 });
  tono({ freq: 150 - i * 14, freq2: 70, tipo: 'sine', dur: 0.17, gain: 0.13 });
}

/** JACKPOT: fanfarria + cascada larga de monedas. */
export function jackpot() {
  if (!ok()) return;
  // Fanfarria
  const acorde = [523.25, 659.25, 783.99, 1046.5];
  acorde.forEach((f, i) => {
    tono({ freq: f, tipo: 'square', t0: i * 0.06, dur: 1.1, gain: 0.075 });
    tono({ freq: f, tipo: 'triangle', t0: i * 0.06, dur: 1.1, gain: 0.05, detune: 8 });
  });
  // Sirena de casino
  tono({ freq: 880, freq2: 1760, tipo: 'sine', t0: 0.1, dur: 0.35, gain: 0.06 });
  tono({ freq: 1760, freq2: 880, tipo: 'sine', t0: 0.45, dur: 0.35, gain: 0.06 });
  // Lluvia de monedas
  for (let i = 0; i < 34; i++) {
    setTimeout(() => moneda(Math.round(Math.random() * 10 - 2), 0.55), 260 + i * 62);
  }
  // Campana final
  setTimeout(() => racha(9), 2500);
}

/** Sesión completada. */
export function fanfarriaCorta() {
  if (!ok()) return;
  [659.25, 783.99, 1046.5].forEach((f, i) =>
    tono({ freq: f, tipo: 'triangle', t0: i * 0.1, dur: 0.5, gain: 0.12 })
  );
}

/** Logro desbloqueado. */
export function logro() {
  if (!ok()) return;
  tono({ freq: 1046.5, tipo: 'sine', dur: 0.18, gain: 0.13 });
  tono({ freq: 1396.9, tipo: 'sine', t0: 0.12, dur: 0.2, gain: 0.12 });
  tono({ freq: 2093, tipo: 'sine', t0: 0.26, dur: 0.45, gain: 0.10 });
  ruido({ t0: 0.26, dur: 0.4, gain: 0.04, freq: 3000, barrido: 9000, q: .6 });
}

/** Carta repartida sobre el fieltro: el roce y el golpecito al posarse. */
export function repartir() {
  if (!ok()) return;
  aire({ dur: 0.12, gain: 0.045, desde: 1700, hasta: 420, q: 0.5, ataque: 0.012, amb: 0.4 });
  nota({ freq: grado(-2), t0: 0.05, dur: 0.13, gain: 0.03, brillo: 0.3, amb: 0.3 });
}

export const sonidos = {
  moneda, ficha, pilaFichas, racha, acierto, fallo, voltear, click, caja,
  girarRodillos, pararRodillo, jackpot, fanfarriaCorta, logro, repartir,
  botonGrande, tick, roce, alternar, desplegar, navegar, marcar, desmarcar,
  bloqueado, deslizador, tambor, sirena, campanaGorda, aplauso, contando,
  paso, transicion
};

/* ------------------------------------------------------------ premios gordos */




