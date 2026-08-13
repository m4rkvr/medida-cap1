/* ============================================================
   psico.js — la capa de enganche

   PLAN. Los casinos retienen con un puñado de mecanismos bien
   estudiados. Aquí están implementados, pero apuntados a que la
   acción reforzada sea *resolver matemáticas*, no gastar dinero.
   Cada técnica lleva su nombre real y una nota de para qué sirve.

   El catálogo TECNICAS de abajo es el plan, y además se muestra
   dentro de la app (Ajustes → "Cómo te engancha esto"), porque un
   sistema así solo es honesto si el usuario puede verlo entero y
   apagarlo. El interruptor es S.ajustes.psico.

   Lo que NO se ha copiado del casino, a propósito:
     · Pérdidas. Aquí nunca se resta dinero por fallar: castigar el
       error hace que estudies menos, no más.
     · Cuentas atrás agresivas ni "última oportunidad": la urgencia
       fabricada empuja a repetir sin pensar, que es lo contrario
       de lo que sirve para aprender.
     · Cajas de botín compradas con dinero real. Obvio.
   ============================================================ */

import { S, guardar, sumarFichas, emitir, hoyISO } from './store.js';

export const TECNICAS = [
  { id: 'razon-variable', nombre: 'Refuerzo de razón variable',
    casino: 'La tragamonedas paga cantidades impredecibles. Lo imprevisible engancha mucho más que lo fijo.',
    aqui: 'Cada escalón y cada ejercicio pagan una cantidad base multiplicada por una tirada al azar: casi siempre ×1, a veces ×2 o ×3, rara vez ×10.' },
  { id: 'pity', nombre: 'Protección de mala racha (pity timer)',
    casino: 'Los juegos garantizan un premio gordo si llevas mucho sin ganar, para que no abandones.',
    aqui: 'Si pasas 40 acciones sin premio gordo, el siguiente está garantizado. Nunca te vas de vacío mucho rato.' },
  { id: 'casi', nombre: 'Efecto de casi-premio',
    casino: 'Ver dos sietes y fallar el tercero activa el circuito de recompensa casi como ganar.',
    aqui: 'El medidor de multiplicador se para a veces justo al lado del ×10, y te lo dice. Es la técnica más manipuladora de todas y por eso es la única que no da ninguna ventaja real.' },
  { id: 'bono-diario', nombre: 'Bono por volver, escalado',
    casino: 'El casino online regala fichas por conectarte, más cada día seguido, para crear el hábito.',
    aqui: 'La primera acción de cada día paga un bono que sube con los días seguidos, hasta ¥1.500. Si faltas, vuelve al principio.' },
  { id: 'aversion', nombre: 'Aversión a la pérdida (la racha)',
    casino: 'Duele más perder una racha que ilusiona ganarla. Por eso se enseña siempre en pantalla.',
    aqui: 'La llama de días seguidos está en el HUD, y hay congeladores para no perderla. El miedo a romperla es el motor.' },
  { id: 'zeigarnik', nombre: 'Efecto Zeigarnik (lo inacabado)',
    casino: 'Una partida a medias tira de ti hasta que la cierras.',
    aqui: 'El panel "A medias" enseña los ejercicios con la escalera empezada y sin terminar. Cerrar un bucle abierto pica.' },
  { id: 'dotado', nombre: 'Progreso dotado',
    casino: 'La tarjeta de 10 sellos con 2 ya puestos se completa mucho más que la de 8 vacía.',
    aqui: 'Las misiones del día nacen con el primer paso ya regalado.' },
  { id: 'gradiente', nombre: 'Gradiente de meta',
    casino: 'Cuanto más cerca ves el premio, más aceleras.',
    aqui: 'Cuando te faltan pocos escalones para cerrar una escalera o pocos puntos para la siguiente nota, la app te lo dice con el número exacto.' },
  { id: 'sensorial', nombre: 'Refuerzo sensorial inmediato',
    casino: 'Luz y sonido en cada micro-victoria, sin esperar.',
    aqui: 'Monedas volando, destello de pantalla, el contador del HUD subiendo cifra a cifra y un sonido cuyo tono sube con la racha.' },
  { id: 'anclaje', nombre: 'Anclaje de precios',
    casino: 'La ficha carísima del fondo hace que las demás parezcan razonables.',
    aqui: 'La Suite VIP a ¥12.000 existe sobre todo para que Medianoche a ¥1.500 parezca barata.' }
];

/* ------------------------------------------------------------ ¿activo? */

export function activo() {
  return S.ajustes.psico !== false;
}

/* ------------------------------------------------------------ 1 + 2. recompensa variable */

/** Tabla de multiplicadores. `p` son pesos, no probabilidades exactas. */
const RULETA = [
  { mult: 1,  p: 68, etq: '',            tono: '' },
  { mult: 2,  p: 18, etq: 'doble',       tono: 'mint' },
  { mult: 3,  p: 9,  etq: 'triple',      tono: 'mint' },
  { mult: 5,  p: 4,  etq: '¡x5!',        tono: 'gold' },
  { mult: 10, p: 1,  etq: 'PREMIO GORDO', tono: 'gold' }
];

const PITY = 40;   // acciones sin premio gordo tras las que se garantiza

function sortearMult() {
  const total = RULETA.reduce((a, r) => a + r.p, 0);
  let r = Math.random() * total;
  for (const fila of RULETA) {
    r -= fila.p;
    if (r <= 0) return fila;
  }
  return RULETA[0];
}

/**
 * Tira el multiplicador de una recompensa.
 * Devuelve { mult, etq, tono, gordo, casi } — `casi` marca el casi-premio.
 */
export function tirarPremio() {
  if (!activo()) return { mult: 1, etq: '', tono: '', gordo: false, casi: false };

  S.psico.desdeGordo = (S.psico.desdeGordo || 0) + 1;

  // Pity timer: tras PITY acciones secas, el gordo está garantizado
  let fila;
  if (S.psico.desdeGordo >= PITY) {
    fila = RULETA[RULETA.length - 1];
  } else {
    fila = sortearMult();
  }

  const gordo = fila.mult >= 10;
  if (gordo) {
    S.psico.desdeGordo = 0;
    S.psico.totalGordos = (S.psico.totalGordos || 0) + 1;
  }

  // Casi-premio: cuando sale ×5 (el escalón justo por debajo del gordo)
  const casi = !gordo && fila.mult === 5;

  guardar();
  return { mult: fila.mult, etq: fila.etq, tono: fila.tono, gordo, casi };
}

/** Cuántas acciones faltan para el gordo garantizado. */
export function faltanParaGordo() {
  return Math.max(0, PITY - (S.psico.desdeGordo || 0));
}

/* ------------------------------------------------------------ 4. bono diario */

const ESCALA_BONO = [100, 200, 350, 550, 800, 1100, 1500];

export function bonoPendiente() {
  return activo() && S.psico.ultimoBono !== hoyISO();
}

/**
 * En qué peldaño de la escalera caería el bono de hoy. Sube si vienes de ayer
 * y se reinicia si te saltaste un día. `cobrarBono` e `importeBono` tienen que
 * leerlo del mismo sitio: si no, el panel promete una cifra y paga otra.
 */
function peldanoDeHoy() {
  const ayer = new Date(Date.now() - 86400000);
  const seguido = S.psico.ultimoBono === hoyISO(ayer);
  return seguido
    ? Math.min((S.psico.diasBono || 0) + 1, ESCALA_BONO.length - 1)
    : 0;
}

/** Lo que se va a cobrar hoy — el importe de verdad, no el de la última vez. */
export function importeBono() {
  return ESCALA_BONO[peldanoDeHoy()];
}

/**
 * Cobra el bono del día. Devuelve {importe, dias} o null si ya estaba cobrado.
 */
export function cobrarBono() {
  if (!bonoPendiente()) return null;

  S.psico.diasBono = peldanoDeHoy();
  const importe = ESCALA_BONO[S.psico.diasBono];
  S.psico.ultimoBono = hoyISO();
  guardar();
  sumarFichas(importe, 'bono-diario');
  emitir('bono-diario', { importe, dias: S.psico.diasBono + 1 });
  return { importe, dias: S.psico.diasBono + 1 };
}

/* ------------------------------------------------------------ 5. misiones del día */

const PLANTILLAS = [
  { id: 'escalones', ico: '🪜', meta: 6,  premio: 400,
    txt: n => `Completa ${n} escalones`,        mide: p => p.escalones },
  { id: 'ejercicio', ico: '✍️', meta: 2,  premio: 600,
    txt: n => `Resuelve ${n} ejercicios`,       mide: p => p.ejercicios },
  { id: 'gambler',   ico: '🎰', meta: 10, premio: 350,
    txt: n => `${n} tiradas en el Full Gambler`, mide: p => p.tiradas },
  { id: 'escalera',  ico: '🏁', meta: 1,  premio: 500,
    txt: n => `Cierra ${n} escalera entera`,    mide: p => p.escaleras }
];

/** Progreso del día, contado por quien llama a `apuntar()`. */
function progresoHoy() {
  const m = S.psico.misiones;
  return m.progreso || { escalones: 0, ejercicios: 0, tiradas: 0, escaleras: 0 };
}

/** Genera (o recupera) las misiones de hoy. Tres, elegidas al azar. */
export function misionesDeHoy() {
  if (!activo()) return [];
  const hoy = hoyISO();
  const m = S.psico.misiones;

  if (m.fecha !== hoy) {
    const baraja = PLANTILLAS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    S.psico.misiones = {
      fecha: hoy,
      progreso: { escalones: 0, ejercicios: 0, tiradas: 0, escaleras: 0 },
      lista: baraja.map(p => ({
        id: p.id,
        meta: p.meta,
        // Progreso dotado: el primer paso viene regalado si la meta lo permite
        regalo: p.meta > 1 ? 1 : 0,
        cobrada: false
      }))
    };
    guardar();
  }

  const prog = progresoHoy();
  return S.psico.misiones.lista.map(x => {
    const pl = PLANTILLAS.find(p => p.id === x.id);
    const hecho = Math.min(x.meta, pl.mide(prog) + x.regalo);
    return {
      id: x.id, ico: pl.ico, texto: pl.txt(x.meta), premio: pl.premio,
      meta: x.meta, hecho, regalo: x.regalo,
      lista: hecho >= x.meta, cobrada: x.cobrada
    };
  });
}

/** Suma progreso a las misiones. `que` ∈ escalones|ejercicios|tiradas|escaleras */
export function apuntar(que, n = 1) {
  if (!activo()) return;
  misionesDeHoy();                       // asegura que existan las de hoy
  const p = S.psico.misiones.progreso;
  p[que] = (p[que] || 0) + n;
  guardar();
  emitir('misiones');
}

/** Cobra el premio de una misión terminada. Devuelve el importe o 0. */
export function cobrarMision(id) {
  const x = (S.psico.misiones.lista || []).find(y => y.id === id);
  if (!x || x.cobrada) return 0;
  const vista = misionesDeHoy().find(y => y.id === id);
  if (!vista || !vista.lista) return 0;
  x.cobrada = true;
  guardar();
  sumarFichas(vista.premio, 'mision');
  emitir('misiones');
  return vista.premio;
}

/* ------------------------------------------------------------ 6. asuntos a medias */

/**
 * Ejercicios con la escalera empezada y sin cerrar, ordenados por lo poco
 * que les falta: primero los que están a un paso (gradiente de meta).
 */
export function aMedias(MINIS, minisDe, limite = 4) {
  const salida = [];
  for (const k of Object.keys(MINIS)) {
    if (S.ejercicios[k] === 'resuelto') continue;
    const ms = minisDe(k);
    const hechos = ms.filter(m => S.minis[m.id]).length;
    if (hechos > 0 && hechos < ms.length) {
      salida.push({ k, hechos, total: ms.length, faltan: ms.length - hechos });
    }
  }
  return salida.sort((a, b) => a.faltan - b.faltan).slice(0, limite);
}
