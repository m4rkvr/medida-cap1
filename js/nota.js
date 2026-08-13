/* ============================================================
   nota.js — simulador de nota (escala chilena 1,0 – 7,0)

   Convierte el avance en el capítulo en una nota, con el reparto
   clásico: un porcentaje de logro y una exigencia (ver EXIGENCIA)
   para el 4,0. Todo son funciones puras, para que la vista pueda
   jugar con valores hipotéticos sin tocar el estado guardado.
   ============================================================ */

import { S } from './store.js';
import { EJERCICIOS, PROBLEMAS } from '../content/ejercicios.js';
import { MINIS, TOTAL_MINIS } from '../content/miniejercicios.js';
import { SECCIONES } from '../content/index.js';

/** Cuánto pesa cada frente en la nota final. Suman 1. */
export const PESOS = {
  ejercicios: 0.45,
  escalones:  0.35,
  lectura:    0.20
};

/** Porcentaje de logro necesario para el 4,0. */
export const EXIGENCIA = 0.50;

/* ------------------------------------------------------------ la curva

   Antes cada frente aportaba su fracción cruda: el ejercicio nº 46 valía
   exactamente lo mismo que el nº 1. Eso no se parece a aprender. Los
   primeros ejercicios de un capítulo te enseñan el grueso de los trucos;
   los últimos son variaciones de lo que ya sabes hacer.

   Así que la fracción pasa antes por una curva cóncava,

         curva(x) = log(1 + k·x) / log(1 + k),      k = CURVA

   que vale 0 en 0 y 1 en 1, sube muy deprisa al principio y se aplana al
   final. Con k = 4, subir de 1,0 a 2,0 cuesta un 8 % del capítulo, y subir
   de 6,0 a 7,0 cuesta un 29 %: cuanto más sabes, menos avanzas.

   Efecto secundario buscado: como la curva es cóncava, repartir el esfuerzo
   entre los tres frentes rinde más que vaciar uno solo.                    */

export const CURVA = 4;

/** Fracción cruda (0..1) → avance efectivo (0..1). Cóncava y creciente. */
export function curva(x) {
  const t = Math.min(1, Math.max(0, x));
  return Math.log(1 + CURVA * t) / Math.log(1 + CURVA);
}

/** La inversa: qué fracción cruda hace falta para un avance efectivo dado. */
export function curvaInv(y) {
  const t = Math.min(1, Math.max(0, y));
  return (Math.pow(1 + CURVA, t) - 1) / CURVA;
}

export const NOTA_MIN = 1.0;
export const NOTA_APRUEBA = 4.0;
export const NOTA_MAX = 7.0;

export const ETIQUETAS = {
  ejercicios: { nombre: 'Ejercicios y problemas', ico: '✍️' },
  escalones:  { nombre: 'Escalones resueltos',    ico: '🪜' },
  lectura:    { nombre: 'Secciones leídas',       ico: '📖' }
};

/** Los totales del capítulo, que no dependen del progreso. */
export function totales() {
  return {
    ejercicios: EJERCICIOS.length + PROBLEMAS.length,
    escalones:  TOTAL_MINIS,
    lectura:    SECCIONES.length
  };
}

/* Los escalones se cuentan contra los ids que existen HOY en el contenido: una
   partida vieja puede arrastrar marcas de escalones que ya se reescribieron, y
   sin esto el simulador enseñaría un "196/194". */
const IDS_MINIS = new Set(Object.values(MINIS).flat().map(m => m.id));

/** Lo que llevas hecho de verdad, ahora mismo. */
export function hechos() {
  return {
    ejercicios: Object.values(S.ejercicios).filter(v => v === 'resuelto').length,
    escalones:  Object.keys(S.minis).filter(id => S.minis[id] && IDS_MINIS.has(id)).length,
    lectura:    SECCIONES.filter(s => S.leidas[s.id]).length
  };
}

/**
 * Porcentaje de logro (0..1) a partir de un recuento cualquiera.
 * Cada frente pasa por la curva ANTES de ponderarse: así los rendimientos
 * decrecientes se aplican dentro de cada frente, no al total.
 */
export function logro(cuenta, tot = totales()) {
  let p = 0;
  for (const k of Object.keys(PESOS)) {
    const frac = tot[k] ? Math.min(1, Math.max(0, cuenta[k] / tot[k])) : 0;
    p += PESOS[k] * curva(frac);
  }
  return Math.min(1, Math.max(0, p));
}

/**
 * Escala chilena con exigencia: lineal a trozos, 1,0 en el 0 %,
 * 4,0 justo en la exigencia y 7,0 en el 100 %. Sin redondear.
 */
export function notaExacta(p) {
  const n = p < EXIGENCIA
    ? NOTA_MIN + (NOTA_APRUEBA - NOTA_MIN) * (p / EXIGENCIA)
    : NOTA_APRUEBA + (NOTA_MAX - NOTA_APRUEBA) * ((p - EXIGENCIA) / (1 - EXIGENCIA));
  return Math.min(NOTA_MAX, Math.max(NOTA_MIN, n));
}

/** La nota que se enseña, con un decimal. */
export function nota(p) {
  return Math.round(notaExacta(p) * 10) / 10;
}

/** El logro que hace falta para una nota dada. Inversa de notaExacta. */
export function logroParaNota(n) {
  const c = Math.min(NOTA_MAX, Math.max(NOTA_MIN, n));
  return c < NOTA_APRUEBA
    ? EXIGENCIA * (c - NOTA_MIN) / (NOTA_APRUEBA - NOTA_MIN)
    : EXIGENCIA + (1 - EXIGENCIA) * (c - NOTA_APRUEBA) / (NOTA_MAX - NOTA_APRUEBA);
}

/**
 * Qué fracción del capítulo (llevando lo mismo en los tres frentes) hace
 * falta para una nota dada. Es lo que dibuja el eje horizontal del gráfico.
 */
export function fraccionParaNota(n) {
  return curvaInv(logroParaNota(n));
}

/**
 * La fracción uniforme equivalente a un logro dado: el punto del eje
 * horizontal donde te deja tu avance real. Por construcción,
 * notaExacta(logro) === notaExacta(curva(fraccionEquivalente(logro))).
 */
export function fraccionEquivalente(p) {
  return curvaInv(p);
}

/**
 * Cuánto sube la nota la SIGUIENTE unidad de cada frente. Es la prueba
 * numérica de la curva: el número encoge según avanzas.
 */
export function marginal(cuenta = hechos(), tot = totales()) {
  const base = notaExacta(logro(cuenta, tot));
  const salida = {};
  for (const k of Object.keys(PESOS)) {
    if (cuenta[k] >= tot[k]) { salida[k] = 0; continue; }
    const mas = Object.assign({}, cuenta);
    mas[k] = cuenta[k] + 1;
    salida[k] = notaExacta(logro(mas, tot)) - base;
  }
  return salida;
}

/** "5,4" — con coma, como se escriben las notas aquí. */
export function fmt(n) {
  return n.toFixed(1).replace('.', ',');
}

/** Nota actual, sin simular nada. */
export function notaActual() {
  return nota(logro(hechos()));
}

/**
 * Cuántas unidades más de `clave` hacen falta para llegar a `objetivo`.
 * Devuelve null si es inalcanzable solo con ese frente.
 */
export function cuantoFalta(clave, objetivo, cuenta = hechos(), tot = totales()) {
  const base = Object.assign({}, cuenta);
  for (let extra = 0; base[clave] + extra <= tot[clave]; extra++) {
    const prueba = Object.assign({}, base);
    prueba[clave] = base[clave] + extra;
    if (nota(logro(prueba, tot)) >= objetivo - 1e-9) return extra;
  }
  return null;
}

/** Color según el tramo de la nota, para pintarla. */
export function colorNota(n) {
  if (n < 4) return 'var(--red)';
  if (n < 5) return '#ff9a3c';
  if (n < 6) return 'var(--gold)';
  return 'var(--mint)';
}
