/* ============================================================
   audio.js — casino sintetizado con Web Audio API.
   Cero archivos: todo son osciladores, ruido y envolventes.
   ============================================================ */

import { S, guardar } from './store.js';

let ctx = null;
let master = null;
let compresor = null;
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
  master.gain.value = S.ajustes.sonido ? S.ajustes.volumen : 0;

  master.connect(compresor);
  compresor.connect(ctx.destination);
  return ctx;
}

/** Debe llamarse desde un gesto del usuario (política de autoplay). */
export function despertar() {
  crear();
  if (ctx && ctx.state === 'suspended') ctx.resume();
  arrancado = true;
}

export function silenciado() { return !S.ajustes.sonido; }

export function alternarSilencio() {
  S.ajustes.sonido = !S.ajustes.sonido;
  if (master) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(S.ajustes.sonido ? S.ajustes.volumen : 0, t, 0.03);
  }
  guardar();
  if (S.ajustes.sonido) despertar();
  return S.ajustes.sonido;
}

export function ponerVolumen(v) {
  S.ajustes.volumen = Math.max(0, Math.min(1, v));
  if (master && S.ajustes.sonido) {
    master.gain.setTargetAtTime(S.ajustes.volumen, ctx.currentTime, 0.03);
  }
  guardar();
}

/* ------------------------------------------------------------ primitivas */

/* Marca de tiempo del último sonido emitido. La usa la capa global de
   interfaz (main.js) para no doblar el sonido cuando la vista ya sonó. */
let ultimo = 0;

function ok() {
  if (!S.ajustes.sonido) return false;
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
export function uiSuena() { return S.ajustes.sonido && S.ajustes.sonidoUI !== false; }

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

/* ------------------------------------------------------------ sonidos */

/** Moneda clásica de máquina: dos tonos brillantes encadenados. */
export function moneda(pitch = 0, vol = 1) {
  if (!ok()) return;
  const k = SEMI(pitch);
  tono({ freq: 988 * k, tipo: 'square', dur: 0.07, gain: 0.10 * vol });
  tono({ freq: 1319 * k, tipo: 'square', t0: 0.055, dur: 0.16, gain: 0.11 * vol });
  ruido({ t0: 0, dur: 0.03, gain: 0.05 * vol, freq: 5200, q: 2 });
}

/** Ficha de plástico chocando contra la pila. */
export function ficha(vol = 1) {
  if (!ok()) return;
  ruido({ dur: 0.045, gain: 0.13 * vol, freq: 1800 + Math.random() * 900, q: 3.2 });
  tono({ freq: 420 + Math.random() * 120, tipo: 'triangle', dur: 0.05, gain: 0.05 * vol });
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

/** Voltear tarjeta. */
export function voltear() {
  if (!ok()) return;
  ruido({ dur: 0.14, gain: 0.07, freq: 900, barrido: 3400, q: .8, tipo: 'bandpass' });
}

/**
 * Click de interfaz. Es el sonido más repetido de toda la app, así que tiene
 * dos capas: el chasquido del contacto y un cuerpo cortísimo que le da peso.
 * Un botón que suena a plástico hueco se deja de pulsar; uno que hace "tock"
 * invita a seguir. Lleva algo de azar en el tono para que 200 clicks seguidos
 * no suenen a metrónomo.
 */
export function click() {
  if (!okUI()) return;
  const d = 1 + (Math.random() - 0.5) * 0.06;
  ruido({ dur: 0.018, gain: 0.055, freq: 2600 * d, q: 2 });
  tono({ freq: 640 * d, freq2: 380, tipo: 'triangle', dur: 0.045, gain: 0.035 });
}

/** Botón de acción principal (dorado o grande): el mismo tock, con cuerpo. */
export function botonGrande() {
  if (!okUI()) return;
  ruido({ dur: 0.022, gain: 0.07, freq: 2200, q: 1.8 });
  tono({ freq: 420, freq2: 210, tipo: 'triangle', dur: 0.11, gain: 0.075 });
  tono({ freq: 1260, tipo: 'sine', t0: 0.012, dur: 0.07, gain: 0.03 });
}

/** Tick minúsculo: filtros, pestañas, pasos de un deslizador. */
export function tick(vol = 1) {
  if (!okUI()) return;
  ruido({ dur: 0.012, gain: 0.04 * vol, freq: 3400 + Math.random() * 800, q: 3 });
}

/* El roce del ratón por encima de un botón. Es lo que hacen las máquinas de
   casino con las luces: responder ANTES de que decidas. Va casi inaudible. */
let ultimoRoce = 0;
export function roce() {
  if (!uiSuena()) return;
  const t = Date.now();
  if (t - ultimoRoce < 90) return;      // sin esto, pasar el ratón es metralla
  ultimoRoce = t;
  if (!ok()) return;
  ruido({ dur: 0.014, gain: 0.016, freq: 5200, q: 1.4 });
}

/** Interruptor: dos alturas según encienda o apague. */
export function alternar(encendido) {
  if (!okUI()) return;
  ruido({ dur: 0.02, gain: 0.05, freq: 2400, q: 2.4 });
  tono({ freq: encendido ? 520 : 400, freq2: encendido ? 780 : 260,
         tipo: 'triangle', dur: 0.09, gain: 0.06 });
}

/** Desplegar / plegar un panel: barrido de aire en el sentido del gesto. */
export function desplegar(abre = true) {
  if (!okUI()) return;
  ruido({ dur: 0.2, gain: 0.05, freq: abre ? 500 : 2600,
          barrido: abre ? 2800 : 400, q: 0.8 });
  tono({ freq: abre ? 300 : 520, freq2: abre ? 520 : 300,
         tipo: 'sine', dur: 0.14, gain: 0.035 });
}

/** Cambio de página: barrido corto, muy por debajo del resto. */
export function navegar() {
  if (!okUI()) return;
  ruido({ dur: 0.16, gain: 0.035, freq: 700, barrido: 2600, q: 0.7 });
}

/** Marcar algo como hecho: campanita de dos notas, brevísima. */
export function marcar() {
  if (!ok()) return;
  tono({ freq: 1046.5, tipo: 'sine', dur: 0.07, gain: 0.09 });
  tono({ freq: 1568, tipo: 'sine', t0: 0.05, dur: 0.16, gain: 0.075 });
  ruido({ dur: 0.03, gain: 0.035, freq: 6000, q: 1.6 });
}

/** Desmarcar: la misma campanita, al revés y apagada. */
export function desmarcar() {
  if (!ok()) return;
  tono({ freq: 700, freq2: 420, tipo: 'triangle', dur: 0.14, gain: 0.05 });
}

/** Acción no disponible (botón deshabilitado): zumbido corto y seco. */
export function bloqueado() {
  if (!okUI()) return;
  tono({ freq: 150, tipo: 'square', dur: 0.06, gain: 0.045 });
  tono({ freq: 148, tipo: 'square', t0: 0.075, dur: 0.06, gain: 0.04 });
}

/** Deslizador: el tono sigue al valor, así que se oye hacia dónde vas. `p`∈[0,1]. */
export function deslizador(p) {
  if (!okUI()) return;
  const f = 420 * Math.pow(2, Math.max(0, Math.min(1, p)) * 1.6);
  tono({ freq: f, tipo: 'sine', dur: 0.035, gain: 0.03 });
  ruido({ dur: 0.008, gain: 0.02, freq: 4000, q: 3 });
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

/** Subida de nivel: arpegio mayor ascendente + brillo. */
export function subidaNivel() {
  if (!ok()) return;
  const notas = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notas.forEach((f, i) => {
    tono({ freq: f, tipo: 'triangle', t0: i * 0.085, dur: 0.42, gain: 0.13 });
    tono({ freq: f * 2, tipo: 'sine', t0: i * 0.085, dur: 0.3, gain: 0.045 });
  });
  ruido({ t0: 0.34, dur: 0.5, gain: 0.05, freq: 400, barrido: 7000, q: .7 });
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

/** Carta repartida sobre el fieltro. */
export function repartir() {
  if (!ok()) return;
  ruido({ dur: 0.09, gain: 0.06, freq: 2800, barrido: 700, q: .9 });
}

export const sonidos = {
  moneda, ficha, pilaFichas, racha, acierto, fallo, voltear, click, caja,
  subidaNivel, girarRodillos, pararRodillo, jackpot, fanfarriaCorta, logro, repartir,
  botonGrande, tick, roce, alternar, desplegar, navegar, marcar, desmarcar,
  bloqueado, deslizador, tambor, sirena, campanaGorda, aplauso, contando
};

/* ------------------------------------------------------------ capa de enganche */

/** Medidor de premio recorriendo la escala: clicks que frenan. */
export function escalaPremio(pasos = 5) {
  if (!ok()) return;
  let t = 0;
  for (let i = 0; i < pasos + 4; i++) {
    tono({ freq: 660 * SEMI(i), tipo: 'square', t0: t, dur: 0.045, gain: 0.055 });
    t += 0.06 + Math.pow(i, 2) * 0.0016;
  }
}

/** Casi-premio: el sonido sube y se corta de golpe. Frustra, y por eso engancha. */
export function casiPremio() {
  if (!ok()) return;
  const t = 0;
  tono({ freq: 440, freq2: 1400, tipo: 'sawtooth', t0: t, dur: 0.5, gain: 0.07 });
  ruido({ t0: 0.44, dur: 0.1, gain: 0.07, freq: 2600, barrido: 200, q: 1.4 });
  tono({ freq: 196, tipo: 'sine', t0: 0.5, dur: 0.32, gain: 0.09 });
}

/** Bono diario: campanita ascendente, corta y limpia. */
export function bonoDiario() {
  if (!ok()) return;
  [784, 988, 1175, 1568].forEach((f, i) => {
    tono({ freq: f, tipo: 'sine', t0: i * 0.07, dur: 0.5, gain: 0.1 });
  });
  pilaFichas(6);
}

/** Misión cumplida: dos notas resueltas, sin estridencia. */
export function mision() {
  if (!ok()) return;
  tono({ freq: 659.25, tipo: 'triangle', dur: 0.16, gain: 0.11 });
  tono({ freq: 987.77, tipo: 'triangle', t0: 0.12, dur: 0.4, gain: 0.11 });
  ruido({ t0: 0.1, dur: 0.22, gain: 0.04, freq: 3000, barrido: 800, q: 1 });
}
