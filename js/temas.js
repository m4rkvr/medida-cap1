/* ============================================================
   temas.js — temas de mesa

   Un tema no es solo una paleta: cada uno enciende una lista de
   `efectos`, y cuanto más recargado, más cosas pasan en pantalla.
   Los efectos son clases en <html> (los pinta el CSS) más, cuando
   hace falta, una capa de partículas que se monta aquí.

   Son todos gratis y están todos abiertos: aquí no hay monedas ni
   nada que desbloquear. Se elige en #/temas y dura lo que dure la
   visita — al recargar se vuelve al fieltro.
   ============================================================ */

import { AJUSTES, quieto } from './estado.js';

/**
 * efectos — lista de identificadores; el CSS lee `data-fx` de <html>
 * dice    — qué se ve, en una línea
 */
export const TEMAS = {
  fieltro: {
    nombre: 'Fieltro clásico', ico: '🎴',
    desc: 'Verde de mesa de casino. El de siempre.',
    efectos: [], dice: 'Sin adornos.'
  },
  medianoche: {
    nombre: 'Medianoche', ico: '🌌',
    desc: 'Azules profundos y neón violeta.',
    efectos: ['estrellas'],
    dice: 'Un cielo estrellado que parpadea de fondo.'
  },
  esmeralda: {
    nombre: 'Esmeralda', ico: '💚',
    desc: 'Verde eléctrico sobre negro.',
    efectos: ['lluvia', 'neon'],
    dice: 'Lluvia de dígitos cayendo y bordes de neón.'
  },
  rubi: {
    nombre: 'Rubí', ico: '♥️',
    desc: 'Terciopelo rojo y oro viejo.',
    efectos: ['brillo', 'latido'],
    dice: 'Los títulos brillan y las cartas laten al aparecer.'
  },
  sakura: {
    nombre: 'Hanami', ico: '🌸',
    desc: 'Rosa pálido y madera. Primavera en Kioto.',
    efectos: ['petalos', 'brillo'],
    dice: 'Pétalos de cerezo cayendo sin parar.'
  },
  vip: {
    nombre: 'Suite VIP', ico: '👑',
    desc: 'Todo oro. Sin disimulo.',
    efectos: ['brillo', 'neon', 'monedas', 'latido', 'aurora'],
    dice: 'Aurora dorada, monedas cayendo, neón y brillo. Todo a la vez.'
  }
};

export function temaActual() {
  return TEMAS[AJUSTES.tema] ? AJUSTES.tema : 'fieltro';
}

/** Cambia el tema y lo aplica. */
export function ponerTema(k) {
  if (!TEMAS[k]) return false;
  AJUSTES.tema = k;
  aplicarTema();
  return true;
}

/* ------------------------------------------------------------ capa de partículas */

const CAPA = 'fxTema';

function quitarCapa() {
  const v = document.getElementById(CAPA);
  if (v) v.remove();
}

/* Las partículas caen SOLO por las bandas laterales: nunca por encima de la
   columna donde se lee. BANDA es el ancho de cada margen, en % de pantalla. */
const BANDA = 15;

/** Genera n elementos con retardo y posición aleatorios, repartidos en los lados. */
function sembrar(clase, n, glifos) {
  let html = '';
  for (let i = 0; i < n; i++) {
    // mitad a la izquierda, mitad a la derecha
    const derecha = i % 2 === 1;
    const dentro = Math.random() * BANDA;
    const izq = (derecha ? 100 - BANDA + dentro : dentro).toFixed(2);
    const dur = (6 + Math.random() * 10).toFixed(2);
    const ret = (-Math.random() * 16).toFixed(2);
    const esc = (0.6 + Math.random() * 0.9).toFixed(2);
    const g = glifos ? glifos[Math.floor(Math.random() * glifos.length)] : '';
    html += `<i class="${clase}" style="left:${izq}%;animation-duration:${dur}s;animation-delay:${ret}s;--esc:${esc}">${g}</i>`;
  }
  return html;
}

/**
 * Monta la capa de efectos del tema activo. Es puramente decorativa:
 * `pointer-events:none` y `aria-hidden`, así que nunca estorba.
 */
export function montarEfectos() {
  quitarCapa();
  const t = TEMAS[temaActual()];
  const fx = t.efectos || [];
  const conCapa = fx.filter(f => ['estrellas', 'lluvia', 'petalos', 'monedas'].includes(f));
  if (!conCapa.length) return;

  const capa = document.createElement('div');
  capa.id = CAPA;
  capa.setAttribute('aria-hidden', 'true');

  let html = '';
  if (fx.includes('estrellas')) html += sembrar('fx-estrella', 40);
  if (fx.includes('lluvia')) html += sembrar('fx-lluvia', 26, ['0', '1', '2', 'm', '∫', 'δ', 'σ', 'μ']);
  if (fx.includes('petalos')) html += sembrar('fx-petalo', 22, ['🌸', '🌸', '🌸', '❀']);
  if (fx.includes('monedas')) html += sembrar('fx-moneda', 14, ['💴', '🪙', '💴']);
  capa.innerHTML = html;

  document.body.appendChild(capa);
}

/** Aplica paleta + efectos del tema guardado. Se llama al arrancar y al cambiar. */
export function aplicarTema() {
  const k = temaActual();
  const raiz = document.documentElement;
  raiz.dataset.tema = k;
  raiz.dataset.fx = (TEMAS[k].efectos || []).join(' ');
  // Respeta a quien pidió menos movimiento en el sistema
  if (quieto()) { quitarCapa(); return; }
  montarEfectos();
}
