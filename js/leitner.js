/* ============================================================
   leitner.js — repaso tipo Anki, pero de una sentada

   La ruleta de `bombo.js` no termina nunca: saca cartas al azar con
   pesos hasta que te cansas. Para preparar una prueba eso no basta —
   hace falta una cola que llegue a cero y te diga "ya has pasado las
   62".

   Esto son las cajas de Leitner. Cada carta empieza en la caja 1 y
   sube al acertarla; cuando pasa de la última, sale de la cola y
   queda DOMINADA. La sesión acaba cuando la cola está vacía.

   Un aviso que la interfaz repite y que conviene tener claro: los
   intervalos se miden EN CARTAS, no en días. Aquí no hay calendario
   ni nada guardado — al recargar la página la sesión empieza de cero,
   igual que en el resto de la app. Si quieres intervalos de días de
   verdad, exporta el mazo a Anki.

   El módulo es lógica pura: no toca el DOM, no mira el reloj y el
   azar entra por un parámetro. Por eso `pruebas/probar_leitner.py`
   puede jugar sesiones enteras y comprobar que TERMINAN, que es la
   única propiedad que de verdad importa aquí.
   ============================================================ */

/**
 * Cuántas cajas hay. Pasar de la última es "dominada".
 *
 * Tres, no cinco: con "Bien" cada carta necesita tres aciertos para salir,
 * así que un bloque de veinte fichas se despacha en unas sesenta
 * calificaciones. Con cinco cajas serían cien, y una sentada de repaso deja
 * de caber en una tarde. (Anki, por lo mismo, gradúa una carta nueva en dos
 * pasos, no en cinco.)
 */
export const CAJAS = 3;

/**
 * Qué le pasa a una carta según cómo la califiques.
 *
 *   salto   cuántas cajas sube (o a cuál vuelve, si es 0)
 *   espera  dentro de cuántas cartas vuelve a salir
 *
 * La espera de "Bien" y "Fácil" se multiplica por la caja de destino:
 * cuanto más dominada está una carta, más tarda en volver. Las de
 * "Otra vez" y "Difícil" tienen espera fija y corta, porque el objetivo
 * es verlas otra vez dentro de la misma sesión.
 */
const REGLAS = {
  0: { salto: null, espera: () => 3 },          // Otra vez → vuelve a la caja 1
  1: { salto: 0,    espera: () => 6 },          // Difícil  → se queda donde está
  2: { salto: 1,    espera: (caja) => 4 * caja }, // Bien
  3: { salto: 2,    espera: (caja) => 8 * caja }  // Fácil
};

/** Baraja una copia. El azar entra por parámetro para poder probarlo. */
function barajar(lista, azar) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Arranca una sesión con estas cartas (cualquier cosa con `id`).
 *
 * El estado es un objeto plano y las funciones de abajo lo MUTAN. Es a
 * propósito: la vista guarda una referencia y no tiene que estar
 * reasignándola en cada calificación.
 */
export function nuevaSesion(cartas, azar = Math.random) {
  const unicas = [];
  const vistos = new Set();
  for (const c of cartas || []) {
    if (!c || !c.id || vistos.has(c.id)) continue;
    vistos.add(c.id);
    unicas.push(c);
  }

  const orden = barajar(unicas, azar);
  return {
    porId: new Map(orden.map(c => [c.id, c])),
    // `cuando` es una posición en la cola, no un instante: la carta que
    // sale es siempre la de `cuando` más bajo.
    cola: orden.map((c, i) => ({ id: c.id, caja: 1, cuando: i })),
    total: orden.length,
    reloj: 0,
    dominadas: [],
    vistas: 0,
    fallos: 0,
    ultima: null
  };
}

/**
 * La siguiente carta, o `null` si la sesión ha terminado.
 *
 * No modifica nada: se puede llamar dos veces y da lo mismo. Evita
 * repetir la de antes mientras haya alternativa, que es la única regla
 * "de interfaz" que vive aquí dentro.
 */
export function siguiente(est) {
  if (!est || !est.cola.length) return null;

  let mejor = null;
  for (const e of est.cola) {
    if (!mejor || e.cuando < mejor.cuando) mejor = e;
  }
  if (mejor.id === est.ultima && est.cola.length > 1) {
    let alterna = null;
    for (const e of est.cola) {
      if (e.id === est.ultima) continue;
      if (!alterna || e.cuando < alterna.cuando) alterna = e;
    }
    if (alterna) mejor = alterna;
  }
  return est.porId.get(mejor.id) || null;
}

/** En qué caja está una carta ahora mismo (1..CAJAS), o 0 si ya salió. */
export function cajaDe(est, id) {
  const e = est.cola.find(x => x.id === id);
  return e ? e.caja : 0;
}

/**
 * Califica la carta `id` con `grado` (0 Otra vez … 3 Fácil).
 * Devuelve `{ caja, dominada }` para que la vista pueda decir qué pasó.
 */
export function calificar(est, id, grado) {
  const idx = est.cola.findIndex(x => x.id === id);
  if (idx === -1) return { caja: 0, dominada: true };

  const entrada = est.cola[idx];
  const regla = REGLAS[grado] || REGLAS[0];

  est.cola.splice(idx, 1);
  est.reloj += 1;
  est.vistas += 1;
  est.ultima = id;
  if (grado === 0) est.fallos += 1;

  const caja = regla.salto === null ? 1 : entrada.caja + regla.salto;

  if (caja > CAJAS) {
    est.dominadas.push(id);
    return { caja, dominada: true };
  }

  est.cola.push({ id, caja, cuando: est.reloj + regla.espera(caja) });
  return { caja, dominada: false };
}

/** El marcador: lo que la vista pinta encima de la carta. */
export function progreso(est) {
  const cajas = new Array(CAJAS).fill(0);
  for (const e of est.cola) cajas[e.caja - 1] += 1;
  return {
    total: est.total,
    pendientes: est.cola.length,
    dominadas: est.dominadas.length,
    vistas: est.vistas,
    fallos: est.fallos,
    cajas,
    // Cuánto llevas, en tanto por ciento. Con la cola vacía da 100 aunque
    // el mazo estuviera vacío desde el principio, que es lo que la barra
    // necesita para no quedarse en NaN.
    porcentaje: est.total ? Math.round(100 * est.dominadas.length / est.total) : 100
  };
}

/** ¿Se acabó? */
export function terminada(est) {
  return !est || est.cola.length === 0;
}
