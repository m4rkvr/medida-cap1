/* ============================================================
   logros.js — 24 logros anclados al contenido real del capítulo
   ============================================================ */

import { S, guardar, emitir, rangoDe, sumarFichas } from './store.js';
import { esMadura } from './srs.js';
import { cartasDeMazo } from '../content/cards.js';
import { EJERCICIOS } from '../content/ejercicios.js';
import * as audio from './audio.js';
import { toast, confeti } from './fx.js';

function resueltos(...ns) {
  return ns.every(n => S.ejercicios[n] === 'resuelto');
}

function mazoMaduro(mazo) {
  const l = cartasDeMazo(mazo);
  return l.length > 0 && l.every(c => esMadura(c.id));
}

export const LOGROS = [
  { id: 'primera-medida',  ico: '🎬', nombre: 'Primera medida',
    desc: 'Completa tu primera sesión de repaso.',
    test: () => S.stats.sesiones >= 1, premio: 25 },

  { id: 'diez-tarjetas', ico: '🃏', nombre: 'Reparte cartas',
    desc: 'Califica 10 tarjetas.',
    test: () => S.stats.totalRepasos >= 10, premio: 25 },

  { id: 'cien-tarjetas', ico: '🃏', nombre: 'Crupier',
    desc: 'Califica 100 tarjetas en total.',
    test: () => S.stats.totalRepasos >= 100, premio: 100 },

  { id: 'quinientas', ico: '🏆', nombre: 'La casa siempre gana',
    desc: 'Califica 500 tarjetas en total.',
    test: () => S.stats.totalRepasos >= 500, premio: 400 },

  { id: 'racha-3', ico: '🔥', nombre: 'Se calienta la mesa',
    desc: 'Estudia 3 días seguidos.',
    test: () => S.racha.dias >= 3, premio: 40 },

  { id: 'racha-7', ico: '🔥', nombre: 'Semana perfecta',
    desc: 'Estudia 7 días seguidos.',
    test: () => S.racha.dias >= 7, premio: 120 },

  { id: 'racha-30', ico: '💫', nombre: 'Un mes de Lebesgue',
    desc: 'Estudia 30 días seguidos.',
    test: () => S.racha.dias >= 30, premio: 700 },

  { id: 'multiplicador-5', ico: '💫', nombre: 'Multiplicador máximo',
    desc: 'Alcanza el multiplicador ×5 en una sesión.',
    test: () => S.stats.mejorMultiplicador >= 5, premio: 90 },

  { id: 'sesion-perfecta', ico: '🏆', nombre: 'Sesión perfecta',
    desc: 'Termina una sesión de 10+ tarjetas sin un solo fallo.',
    test: () => S.stats.jackpots >= 1, premio: 100 },

  { id: 'cinco-jackpots', ico: '🎰', nombre: 'La máquina te quiere',
    desc: 'Consigue 5 jackpots de sesión.',
    test: () => S.stats.jackpots >= 5, premio: 300 },

  { id: 'primer-giro', ico: '🎰', nombre: 'Primer giro',
    desc: 'Gira la Ruleta de Lebesgue.',
    test: () => S.stats.girosSlot >= 1, premio: 15 },

  { id: 'triple-igual', ico: '🎰', nombre: 'Triple igual',
    desc: 'Saca tres símbolos iguales en la tragamonedas.',
    test: () => (S.stats.triples || 0) >= 1, premio: 150 },

  // --- Contenido -------------------------------------------------
  { id: 'lector-s1', ico: '🎲', nombre: 'Cimientos',
    desc: 'Lee la sección §1 Preliminares entera.',
    test: () => !!S.leidas.s1, premio: 30 },

  { id: 'lector-todo', ico: '📖', nombre: 'Capítulo leído',
    desc: 'Lee las cinco secciones de teoría.',
    test: () => ['s1', 's2', 's3', 's4', 's5'].every(s => S.leidas[s]), premio: 250 },

  { id: 'cantor-completo', ico: '🍰', nombre: 'Cantor completo',
    desc: 'Madura todas las tarjetas del mazo Cantor.',
    test: () => mazoMaduro('cantor'), premio: 180 },

  { id: 'exterior-completo', ico: '📏', nombre: 'Las cinco observaciones',
    desc: 'Madura todas las tarjetas del mazo Medida exterior.',
    test: () => mazoMaduro('exterior'), premio: 200 },

  { id: 'medibles-completo', ico: '🧩', nombre: 'Dueño de la σ-álgebra',
    desc: 'Madura todas las tarjetas del mazo Conjuntos medibles.',
    test: () => mazoMaduro('medibles'), premio: 260 },

  { id: 'littlewood', ico: '⚔️', nombre: 'Los tres principios',
    desc: 'Madura todas las tarjetas del mazo Littlewood.',
    test: () => mazoMaduro('littlewood'), premio: 220 },

  { id: 'no-medible', ico: '💎', nombre: 'No medible',
    desc: 'Resuelve los ejercicios 31, 32 y 33.',
    test: () => resueltos(31, 32, 33), premio: 200 },

  { id: 'cantor-ejercicios', ico: '🪜', nombre: 'La escalera del diablo',
    desc: 'Resuelve los ejercicios 1, 2, 3 y 4.',
    test: () => resueltos(1, 2, 3, 4), premio: 180 },

  { id: 'diez-ejercicios', ico: '✍️', nombre: 'Manos a la obra',
    desc: 'Marca 10 ejercicios como resueltos.',
    test: () => EJERCICIOS.filter(e => S.ejercicios[e.n] === 'resuelto').length >= 10, premio: 120 },

  { id: 'todos-ejercicios', ico: '🏆', nombre: 'Los 39',
    desc: 'Resuelve los 39 ejercicios del capítulo.',
    test: () => EJERCICIOS.every(e => S.ejercicios[e.n] === 'resuelto'), premio: 1000 },

  { id: 'diadico', ico: '🔬', nombre: 'Diádico',
    desc: 'Llega al nivel 6 en la visualización del Teorema 1.4.',
    test: () => (S.stats.nivelCubos || 0) >= 6, premio: 60 },

  { id: 'maestro', ico: '👑', nombre: 'Maestro de Lebesgue',
    desc: 'Alcanza el rango de Maestro de Lebesgue.',
    test: () => rangoDe(S.xp).nivel >= 7, premio: 500 }
];

export const POR_ID = new Map(LOGROS.map(l => [l.id, l]));

export function desbloqueado(id) { return !!S.logros[id]; }

export function conseguidos() {
  return LOGROS.filter(l => S.logros[l.id]);
}

/** Revisa todos los logros; anuncia y paga los nuevos. */
export function revisar() {
  const nuevos = [];
  for (const l of LOGROS) {
    if (S.logros[l.id]) continue;
    let ok = false;
    try { ok = !!l.test(); } catch (e) { ok = false; }
    if (ok) {
      S.logros[l.id] = Date.now();
      // Por sumarFichas, no a mano: así el premio cuenta en el marcador del día.
      sumarFichas(l.premio, 'logro');
      nuevos.push(l);
    }
  }
  if (nuevos.length) {
    guardar();
    nuevos.forEach((l, i) => setTimeout(() => {
      audio.logro();
      confeti(40, 0.25);
      toast(`<b>${l.nombre}</b> · +${l.premio} 🪙`, { icono: l.ico, tono: 'gold', ms: 3600 });
      emitir('logro', l);
    }, i * 900));
  }
  return nuevos;
}
