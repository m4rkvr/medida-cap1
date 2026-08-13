/* ============================================================
   srs.js — repetición espaciada (SM-2 reducido)
   Calificaciones: 0 Otra vez · 1 Difícil · 2 Bien · 3 Fácil
   ============================================================ */

import { S, guardar } from './store.js';
import { TODAS, POR_ID, cartasDeMazo } from '../content/cards.js';

const MIN = 60 * 1000;
const DIA = 24 * 60 * MIN;

export const GRADOS = [
  { g: 0, txt: 'Otra vez', tecla: '1', color: '#ff4d6d', fichas: 0,  xp: 1 },
  { g: 1, txt: 'Difícil',  tecla: '2', color: '#ff9a3c', fichas: 5,  xp: 4 },
  { g: 2, txt: 'Bien',     tecla: '3', color: '#3ee0a5', fichas: 10, xp: 8 },
  { g: 3, txt: 'Fácil',    tecla: '4', color: '#4cc9f0', fichas: 15, xp: 10 }
];

function estadoNuevo() {
  return { ef: 2.5, int: 0, due: 0, reps: 0, lapses: 0, vistas: 0 };
}

export function estadoDe(id) {
  return S.srs[id] || null;
}

/** Aplica SM-2 reducido y devuelve el nuevo estado. */
export function calificar(id, grado) {
  const prev = S.srs[id] || estadoNuevo();
  const e = Object.assign({}, prev);
  e.vistas += 1;

  if (grado === 0) {
    e.lapses += 1;
    e.reps = 0;
    e.ef = Math.max(1.3, e.ef - 0.2);
    e.int = 0;
    e.due = Date.now() + 8 * MIN;   // vuelve dentro de la misma sesión
  } else {
    e.reps += 1;
    // Ajuste del factor de facilidad
    const q = grado === 1 ? 3 : grado === 2 ? 4 : 5;
    e.ef = Math.max(1.3, e.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

    if (e.reps === 1)      e.int = grado === 1 ? 0.5 : grado === 2 ? 1 : 3;
    else if (e.reps === 2) e.int = grado === 1 ? 1.5 : grado === 2 ? 4 : 7;
    else {
      const factor = grado === 1 ? 1.2 : grado === 3 ? e.ef * 1.3 : e.ef;
      e.int = Math.round(e.int * factor * 10) / 10;
    }
    e.int = Math.min(e.int, 365);
    e.due = Date.now() + e.int * DIA;
  }

  S.srs[id] = e;
  guardar();
  return e;
}

/* ------------------------------------------------------------ selección de la cola */

export function esNueva(id) { return !S.srs[id]; }

export function estaVencida(id, ahora = Date.now()) {
  const e = S.srs[id];
  return !!e && e.due <= ahora;
}

/** Tarjeta "madura": intervalo de 21 días o más. */
export function esMadura(id) {
  const e = S.srs[id];
  return !!e && e.int >= 21;
}

export function contadores(mazo = 'todos') {
  const ahora = Date.now();
  const lista = cartasDeMazo(mazo);
  let nuevas = 0, vencidas = 0, maduras = 0, aprendiendo = 0;
  for (const c of lista) {
    const e = S.srs[c.id];
    if (!e) nuevas++;
    else {
      if (e.due <= ahora) vencidas++;
      if (e.int >= 21) maduras++;
      else if (e.reps > 0) aprendiendo++;
    }
  }
  return { total: lista.length, nuevas, vencidas, maduras, aprendiendo };
}

/** Progreso 0..1 de un mazo o sección: fracción de tarjetas ya vistas y no falladas. */
export function progreso(mazo = 'todos') {
  const lista = cartasDeMazo(mazo);
  if (!lista.length) return 0;
  let suma = 0;
  for (const c of lista) {
    const e = S.srs[c.id];
    if (!e) continue;
    suma += Math.min(1, e.int / 21);
  }
  return suma / lista.length;
}

function barajar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Construye la cola de una sesión: primero las vencidas (más atrasadas
 * primero), luego tarjetas nuevas hasta el tope diario.
 */
export function construirCola(mazo = 'todos', limite = 24) {
  const ahora = Date.now();
  const lista = cartasDeMazo(mazo);

  const vencidas = lista
    .filter(c => S.srs[c.id] && S.srs[c.id].due <= ahora)
    .sort((a, b) => S.srs[a.id].due - S.srs[b.id].due);

  const cupoNuevas = Math.max(0, S.ajustes.nuevasPorDia - S.hoy.nuevas);
  const nuevas = barajar(lista.filter(c => !S.srs[c.id])).slice(0, cupoNuevas);

  // Intercalar: bloques de 3 vencidas por 1 nueva, para que la sesión no
  // sea un muro de material nuevo ni una lista aburrida de repasos.
  const cola = [];
  let i = 0, j = 0;
  while ((i < vencidas.length || j < nuevas.length) && cola.length < limite) {
    for (let k = 0; k < 3 && i < vencidas.length && cola.length < limite; k++) cola.push(vencidas[i++]);
    if (j < nuevas.length && cola.length < limite) cola.push(nuevas[j++]);
  }
  return cola;
}

/** Si no hay nada vencido, permite un repaso libre (no altera la agenda). */
export function colaLibre(mazo = 'todos', limite = 15) {
  return barajar(cartasDeMazo(mazo)).slice(0, limite);
}

export { TODAS, POR_ID, cartasDeMazo };
