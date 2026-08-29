/* ============================================================
   content/plan.js — los siete días hasta la prueba, como datos

   Aquí no se guarda nada (la invariante de esta familia de apps), así
   que el plan NO lleva progreso: lleva fechas. El día que toca se
   CALCULA de la fecha del examen, que es determinista, y por eso la
   portada puede abrir diciendo "hoy toca esto" sin recordar nada.

   Cada `desde` lleva el desfase horario escrito a mano, por el mismo
   motivo que `../content/examen.js`: sin él, cada navegador
   leería la fecha en SU zona y el día saltaría a destiempo. Chile va en
   UTC−4 hasta el 6 de septiembre de 2026.

   ── Qué cambió al reducir la app ──────────────────────────────────────
   El plan ya no reparte la materia por bloques del temario (I, II, III),
   sino por el **ranking de `content/prediccion.js`**. El motivo es que
   con cinco días por delante el orden del libro es el orden equivocado:
   deja el Teorema 3.4 —lo que más cae— para la mitad de la semana, y
   gasta el sábado en el bloque más corto solo porque lleva el número 1.

   Por eso un día no escribe sus minutos: escribe `items` (números del
   temario) y los minutos SE SUMAN de `costeDe`. Si el modelo reordena,
   el plan se reordena con él y nadie tiene que acordarse de actualizar
   dos sitios. Lo que sí se escribe a mano es el `porQue`: eso es criterio,
   no aritmética.
   ============================================================ */

import { costeDe, ficha } from './prediccion.js';

export const PLAN = [
  {
    dia: 1, desde: '2026-08-28T00:00:00-04:00', etq: 'viernes 28',
    meta: 'Diagnóstico: saber dónde estás',
    porQue: `Antes de estudiar nada conviene saber qué falla. Una prueba entera
      a papel te da ese mapa en dos horas, y ya no vuelves a decidir a ojo qué
      repasar.`,
    items: [],
    bloques: [
      { ico: '📝', que: 'La I1 de 2021 entera, a papel y sin ayudas', min: 80,
        enlace: '#/i1/prueba/i1-2021-1' },
      { ico: '🔎', que: 'Corregirla contra la solución oficial', min: 40,
        enlace: '#/i1/prueba/i1-2021-1' },
      { ico: '📊', que: 'Leer el temario ordenado por lo que cae, y aceptarlo', min: 15,
        enlace: '#/i1' }
    ]
  },
  {
    dia: 2, desde: '2026-08-29T00:00:00-04:00', etq: 'sábado 29',
    meta: 'El tramo caliente: los tres que caen siempre',
    porQue: `Los tres items del primer tramo han aparecido en las **dos**
      interrogaciones pasadas y ninguno pasa de una hora. Es el día de mejor
      relación puntos-por-minuto de la semana entera: si algo se tuerce el
      resto de días, esto ya está hecho.`,
    items: [2, 12, 4],
    bloques: [
      { ico: '✍️', que: 'Reescribir los tres de memoria, en papel, sin mirar', min: 45,
        enlace: '#/i1' }
    ]
  },
  {
    dia: 3, desde: '2026-08-30T00:00:00-04:00', etq: 'domingo 30',
    meta: 'Las hipótesis que se cobran',
    porQue: `Los tres de hoy giran alrededor de una hipótesis que si se olvida
      tumba el problema: la medida finita al bajar sucesiones. El profesor
      puntúa por escrito que digas **qué hipótesis falta**, así que esto es
      dinero directo.`,
    items: [3, 1, 6],
    bloques: [
      { ico: '💎', que: 'El arsenal de contraejemplos, hasta decirlo sin pensar', min: 20,
        enlace: '#/i1/plantillas/contraejemplo' }
    ]
  },
  {
    dia: 4, desde: '2026-08-31T00:00:00-04:00', etq: 'lunes 31',
    meta: 'El día largo: productos y lo que los rodea',
    porQue: `Medibilidad de productos es el item más caro del temario —hora y
      media él solo— y aguanta el puesto porque cayó de 18 puntos en 2021.
      Va acompañado de dos cortos para que el día no sea una sola pared.`,
    items: [9, 5, 13],
    bloques: []
  },
  {
    dia: 5, desde: '2026-09-01T00:00:00-04:00', etq: 'martes 1',
    meta: 'La cola, en modo lectura',
    porQue: `Los cinco de abajo del ranking valen entre dos y cuatro puntos
      cada uno. Estudiarlos a fondo cuesta cinco horas que no tienes; leerlos
      una vez y saber **de qué van** cuesta una y te deja escribir media
      página si aparecen. Hoy se leen, no se dominan.`,
    items: [7, 11, 14, 8, 10],
    modo: 'lectura',
    bloques: [
      { ico: '🧩', que: 'Las doce plantillas, solo el campo «cuándo»', min: 25,
        enlace: '#/i1/plantillas' }
    ]
  },
  {
    dia: 6, desde: '2026-09-02T00:00:00-04:00', etq: 'miércoles 2',
    meta: 'Prueba entera y velocidad',
    porQue: `A un día de la prueba ya no se aprende materia nueva: se entrena
      el reloj y el reconocimiento. La segunda prueba pasada mide si el
      diagnóstico del viernes se ha arreglado.`,
    items: [],
    bloques: [
      { ico: '📝', que: 'La I1 de 2020 entera, a papel: 3 problemas en 80 minutos', min: 80,
        enlace: '#/i1/prueba/i1-2020-1' },
      { ico: '🔎', que: 'Corregirla y anotar qué plantilla era cada problema', min: 30,
        enlace: '#/i1/prueba/i1-2020-1' },
      { ico: '🧩', que: 'Las plantillas una por una, con sus instancias en fila', min: 40,
        enlace: '#/i1/plantillas' },
      { ico: '🔥', que: 'Repasar los tres del tramo caliente, de memoria', min: 30,
        enlace: '#/i1' }
    ]
  },
  {
    dia: 7, desde: '2026-09-03T00:00:00-04:00', etq: 'jueves 3 · día de la prueba',
    meta: 'Solo memoria. Nada nuevo',
    porQue: `Abrir materia nueva el mismo día resta más de lo que suma: cambia
      la sensación de dominio por la de agujero. Hoy solo se repasa lo que ya
      está escrito.`,
    items: [],
    bloques: [
      { ico: '🧩', que: 'Las doce plantillas: el «cuándo» y la trampa de cada una', min: 30,
        enlace: '#/i1/plantillas' },
      { ico: '💎', que: 'Los cinco contraejemplos de cabecera', min: 15,
        enlace: '#/i1/plantillas/contraejemplo' },
      { ico: '✍️', que: 'Cómo escribe el profesor: los ocho patrones de estilo', min: 20,
        enlace: '#/i1/pruebas' }
    ]
  }
];

/* ------------------------------------------------------------ API

   Todo es puro y admite un `ahora` cualquiera: así se puede comprobar
   sin esperar a septiembre, igual que `faltaPara` en examen.js.        */

/**
 * Minutos de un item dentro de un día. En los días de estudio es su coste
 * entero; en los de `modo: 'lectura'` se cuenta un tercio, que es lo que
 * cuesta leer un ejercicio entendiéndolo sin llegar a saber escribirlo.
 */
export function minutosDeItem(d, i) {
  const c = costeDe(i);
  return d.modo === 'lectura' ? Math.round(c / 3 / 5) * 5 : c;
}

/** Minutos que suma un día: los items del ranking más los bloques sueltos. */
export function minutosDe(d) {
  const deItems = (d.items || []).reduce((a, i) => a + minutosDeItem(d, i), 0);
  const deBloques = (d.bloques || []).reduce((a, b) => a + (b.min || 0), 0);
  return deItems + deBloques;
}

/** Los items de un día, ya resueltos contra el ranking, en orden de puesto. */
export function fichasDe(d) {
  return (d.items || [])
    .map(i => ficha(i))
    .filter(Boolean)
    .sort((a, b) => a.puesto - b.puesto);
}

/**
 * En qué día del plan estás.
 *   -1   el plan todavía no ha empezado
 *   0..6 el índice del día de hoy
 *   PLAN.length  ya pasó el último día
 */
export function indiceDeHoy(ahora = Date.now()) {
  let i = -1;
  for (let k = 0; k < PLAN.length; k++) {
    if (new Date(PLAN[k].desde).getTime() <= ahora) i = k;
  }
  // El último día dura hasta que empieza la prueba; después, se acabó.
  if (i === PLAN.length - 1) {
    const finDelUltimo = new Date(PLAN[i].desde).getTime() + 86400000;
    if (ahora >= finDelUltimo) return PLAN.length;
  }
  return i;
}

/** El día que toca hoy, o null si el plan no ha empezado o ya terminó. */
export function diaDeHoy(ahora = Date.now()) {
  const i = indiceDeHoy(ahora);
  return i >= 0 && i < PLAN.length ? PLAN[i] : null;
}

export const MINUTOS_TOTALES = PLAN.reduce((a, d) => a + minutosDe(d), 0);
export const TOTAL_DIAS = PLAN.length;

/**
 * Los items del temario que el plan NO coloca en ningún día. Debería estar
 * vacío siempre; existe porque es la clase de fallo que nadie ve —añades un
 * item al temario, se te olvida meterlo en un día y desaparece en silencio.
 * `pruebas/probar.py` lo comprueba.
 */
export function itemsHuerfanos(todos) {
  const puestos = new Set(PLAN.flatMap(d => d.items || []));
  return todos.filter(i => !puestos.has(i));
}
