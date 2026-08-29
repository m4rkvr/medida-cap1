/* ============================================================
   content/prediccion.js — qué de los 14 items vale la pena, y por qué

   Esta es la única pieza de la app que OPINA. Todo lo demás son datos del
   profesor o del libro; aquí se apuesta. Por eso el archivo está escrito
   para que la apuesta se pueda auditar entera:

     · la EVIDENCIA es objetiva  — los 7 problemas de las dos I1 pasadas,
       con sus puntos reales, repartidos entre los items que tocan;
     · la APUESTA es subjetiva   — un prior por item, con su motivo escrito;
     · lo demás se CALCULA       — nada de números a mano en la vista.

   La honestidad importa más que el número: **la muestra son DOS pruebas**.
   Una frecuencia sobre n=2 no es una probabilidad, es una anécdota con
   decimales. Por eso la estimación no es la frecuencia a secas sino una
   mezcla de la frecuencia (suavizada) con un prior estructural, y por eso
   la vista enseña SIEMPRE las dos columnas por separado: para que se vea
   cuándo un item puntúa alto porque ya cayó y cuándo porque es central.

   La pregunta que responde el archivo no es "¿qué va a caer?" sino la
   pregunta útil cuando quedan cinco días:

       ¿qué estudio primero, contando lo que cuesta estudiarlo?

   El coste NO se inventa: sale de `content/ejercicios.js` (escalones,
   miniejercicios y dificultad), que es contenido real ya escrito. Así, si
   un ejercicio crece, su coste sube solo y el orden se recalcula.
   ============================================================ */

import { ejercicio } from '../../content/ejercicios.js';
import { minisDe } from '../../content/miniejercicios.js';
import { RUTA } from '../../content/i1.js';

const r = String.raw;

/* ------------------------------------------------------------ constantes

   Las cuatro perillas del modelo, juntas y con nombre, para que cambiar
   una sea un cambio de una línea y las pruebas lo detecten.              */

/** Cuántas I1 pasadas hay transcritas. Es el tamaño de la muestra. */
export const N_PRUEBAS = 2;

/**
 * Suavizado de Laplace. Con α=0.5 un item que no ha caído nunca NO baja a
 * cero — bajarlo a cero sería afirmar que es imposible, y con dos pruebas
 * nadie puede afirmar eso. Las tres frecuencias posibles quedan en
 * 1/6 ≈ 0.17, 1/2 y 5/6 ≈ 0.83.
 */
export const ALPHA = 0.5;

/**
 * Cuánto pesa la frecuencia frente al prior. 0.6 dice: *las pruebas pasadas
 * mandan, pero no mandan solas*. Con 1.0 el modelo juraría que la falla de
 * aditividad no entra porque no salió en 2020 ni en 2021, que es justo el
 * error que se quiere evitar.
 */
export const W_FRECUENCIA = 0.6;

/** Puntos que vale la I1. Las dos pasadas suman 60 cada una. */
export const PUNTOS_I1 = 60;

/* ------------------------------------------------------------ 1. evidencia

   Los 7 problemas de las dos I1 transcritas en
   `../content/pruebas.js`, con sus puntos REALES repartidos
   entre los items del temario que hacen falta para resolverlos.

   El reparto es lo único discutible de esta tabla, y por eso cada fila
   lleva escrito el motivo. Suma exactamente 120 = 60 + 60, y hay una
   prueba automática que lo comprueba: si un reparto se toca y deja de
   cuadrar, salta.                                                        */

export const EVIDENCIA = [
  {
    prueba: 'i1-2020-1', problema: '2020-1.1', n: 1, pts: 20,
    titulo: 'Un criterio de medibilidad por recubrimientos con cubos',
    reparto: { 4: 0.7, 3: 0.3 },
    porQue: r`Es el patrón *medible por diferencia con un nulo* en estado puro —
      item 4 — y se apoya en el Corolario 3.3 con su hipótesis de medida
      finita, que es lo que entrena el item 3.`
  },
  {
    prueba: 'i1-2020-1', problema: '2020-1.2', n: 2, pts: 20,
    titulo: 'La medida exterior no cambia si se recubre con rectángulos',
    reparto: { 2: 1 },
    porQue: r`Recubrimientos, doble desigualdad y [[thm-1.4]]: la misma
      maquinaria del contenido de Jordan del item 2, sin nada más.`
  },
  {
    prueba: 'i1-2020-1', problema: '2020-1.3', n: 3, pts: 20,
    titulo: 'Ninguna función continua es la indicatriz de $[0,1]$ c.t.p.',
    reparto: { 12: 0.6, 6: 0.4 },
    porQue: r`Continuas contra medibles c.t.p. — item 12 — resuelto con el
      teorema del valor intermedio, que es exactamente el motor del item 6.`
  },
  {
    prueba: 'i1-2021-1', problema: '2021-1.1a', n: 1, pts: 5,
    titulo: 'Cierto o falso · dilataciones y conjuntos separados',
    reparto: { 7: 1 },
    porQue: r`$m_*(2E)=2m_*(E)$ es literalmente el item 7.`
  },
  {
    prueba: 'i1-2021-1', problema: '2021-1.1b', n: 1, pts: 5,
    titulo: 'Cierto o falso · compactos dentro de un medible',
    reparto: { 4: 1 },
    porQue: r`Aproximación interior por compactos: es la variante que el
      propio item 4 propone al final, y falla por la hipótesis $m(E)<\infty$.`
  },
  {
    prueba: 'i1-2021-1', problema: '2021-1.1c', n: 1, pts: 5,
    titulo: 'Cierto o falso · nulo si y solo si contable',
    reparto: { 1: 1 },
    porQue: r`Se responde enseñando el Cantor estándar. El item 1 es la
      fábrica de esos contraejemplos.`
  },
  {
    prueba: 'i1-2021-1', problema: '2021-1.2', n: 2, pts: 15,
    titulo: 'Contenido interior de Jordan',
    reparto: { 2: 1 },
    porQue: r`El item 2 es el contenido **exterior** de Jordan; este problema
      es el interior. Mismo ejercicio con el sup en vez del ínfimo.`
  },
  {
    prueba: 'i1-2021-1', problema: '2021-1.3', n: 3, pts: 12,
    titulo: 'El conjunto donde una sucesión de medibles converge es medible',
    reparto: { 12: 0.4, 14: 0.4, 13: 0.2 },
    porQue: r`Todo el bloque (III) a la vez: $\limsup$ y $\liminf$ medibles,
      y el conjunto se describe con preimágenes.`
  },
  {
    prueba: 'i1-2021-1', problema: '2021-1.4', n: 4, pts: 18,
    titulo: r`Productos $E\times I$ y la región bajo una función medible`,
    reparto: { 5: 0.6, 9: 0.2, 14: 0.2 },
    porQue: r`El item 5 **es** este problema. El (c) es la región bajo el
      grafo, que es el item 9 mirado desde arriba, y se arma con preimágenes.`
  }
];

/* ------------------------------------------------------------ 2. la apuesta

   Un prior por item: *si el profesor escribiera una I1 nueva mirando solo
   su temario, ¿qué probabilidad hay de que este item aparezca?* No mira
   las pruebas pasadas — para eso está la evidencia — sino cuánta maquinaria
   del capítulo hace falta atravesar para llegar hasta él.

   `siCae` es lo otro que hace falta: **cuántos puntos vale si sale**. No es
   lo mismo un item que aparece como apartado de 5 puntos de un Cierto o
   Falso que uno que se lleva un problema entero de 18. Sale de mirar qué
   tamaño tuvo cuando cayó, y para los que no han caído, del tamaño de los
   problemas comparables.                                                  */

export const APUESTA = {
  1: {
    prior: 0.75, siCae: 10,
    porQue: r`El Cantor gordo casi nunca es el problema; es la **munición**
      del problema de otro. Entra muchísimo, pero repartido en trozos
      pequeños: un contraejemplo aquí, un apartado de Cierto o Falso allá.`
  },
  2: {
    prior: 0.55, siCae: 17,
    porQue: r`Cayó en las dos, y cada vez como problema grande y autónomo.
      Estructuralmente es medio: es §1, y §1 es corto. Pero al profesor le
      gusta abrir con él.`
  },
  3: {
    prior: 0.60, siCae: 12,
    porQue: r`Es donde vive el error más caro del capítulo — aplicar
      [[cor-3.3]](ii) sin comprobar $m(\mathcal{O}_1)<\infty$ — y el profesor
      puntúa explícitamente que digas qué hipótesis falta.`
  },
  4: {
    prior: 0.85, siCae: 16,
    porQue: r`Es el [[thm-3.4|Teorema 3.4]], el centro de gravedad de §3. Casi
      cualquier problema de medibilidad pasa por aquí, y el profesor lo usa
      como patrón fijo: construir $F$, probar que la diferencia es nula,
      restar. El prior más alto de los catorce, y con razón.`
  },
  5: {
    prior: 0.45, siCae: 18,
    porQue: r`Cuando cae, cae grande — fue el problema de 18 puntos de 2021.
      Pero es el item más largo del temario con diferencia, y eso es
      precisamente lo que hay que meter en la cuenta.`
  },
  6: {
    prior: 0.45, siCae: 15,
    porQue: r`Tiene la forma exacta de un problema de prueba: continuidad de
      la medida más valor intermedio, enunciado en dos líneas y demostración
      en media página. 2020 lo usó de motor de su Problema 3.`
  },
  7: {
    prior: 0.40, siCae: 6,
    porQue: r`Aparece, pero pequeño: es una línea dentro de un Cierto o Falso.
      Nadie dedica 15 puntos a una dilatación.`
  },
  8: {
    prior: 0.30, siCae: 14,
    porQue: r`No ha caído en ninguna de las dos, y es de los caros. Lipschitz
      no está en el cuerpo de Stein–Shakarchi 1.1–1.4: llega por la hoja de
      Tao, y el profesor examina sobre todo lo que él explicó en clase.`
  },
  9: {
    prior: 0.45, siCae: 8,
    porQue: r`El grafo de medida nula es corto y reutilizable, y salió de
      refilón en el (c) de 2021. Buen tamaño-precio, poco volumen.`
  },
  10: {
    prior: 0.25, siCae: 14,
    porQue: r`Dos ejercicios largos (19 y 20) que además están etiquetados de
      §5 en la app aunque entren por §1.3. No ha caído nunca. Es el candidato
      número uno a **no** estudiar si el tiempo aprieta.`
  },
  11: {
    prior: 0.55, siCae: 12,
    porQue: r`Aquí el prior le gana a la frecuencia a propósito: el conjunto
      de Vitali es el final de §3 y la razón de ser de la palabra "medible".
      Que no haya caído en dos pruebas no lo hace improbable, lo hace
      **pendiente**.`
  },
  12: {
    prior: 0.65, siCae: 15,
    porQue: r`Los tres principios de Littlewood son el gancho narrativo de
      §4, y las dos pruebas pasadas tienen un problema que vive ahí.`
  },
  13: {
    prior: 0.35, siCae: 8,
    porQue: r`Las funciones crecientes son medibles es casi una observación:
      dificultad 1, y se despacha mirando $\lbrace f>a\rbrace$. Barato, pero
      también barato de puntuar.`
  },
  14: {
    prior: 0.45, siCae: 12,
    porQue: r`Las preimágenes de borelianos son la herramienta con la que se
      escriben los otros dos items del bloque (III), pero por sí solas rara
      vez son el problema entero.`
  }
};

/* ------------------------------------------------------------ 3. el cálculo

   Todo lo que sigue es puro y derivado. Ningún número de aquí abajo está
   escrito a mano: si cambia la evidencia o la apuesta, cambia solo.       */

const items = () => RUTA.map(x => x.i);

/** Los puntos de pruebas pasadas atribuidos a un item. */
export function puntosDe(i) {
  return EVIDENCIA.reduce((a, e) => a + e.pts * (e.reparto[i] || 0), 0);
}

/** Los problemas pasados que tocan un item, para poder enseñarlos. */
export function evidenciaDe(i) {
  return EVIDENCIA.filter(e => e.reparto[i]).map(e => ({
    ...e, puntos: e.pts * e.reparto[i], parte: e.reparto[i]
  }));
}

/** En cuántas de las `N_PRUEBAS` aparece el item. Es el conteo, no los puntos. */
export function veces(i) {
  return new Set(evidenciaDe(i).map(e => e.prueba)).size;
}

/**
 * Frecuencia suavizada. Con dos pruebas solo hay tres valores posibles, y
 * eso es exactamente lo que el modelo sabe: nada más fino sería honesto.
 */
export function frecuencia(i) {
  return (veces(i) + ALPHA) / (N_PRUEBAS + 2 * ALPHA);
}

/** La estimación que usa la app: frecuencia y prior, mezclados. */
export function probabilidad(i) {
  return W_FRECUENCIA * frecuencia(i) + (1 - W_FRECUENCIA) * APUESTA[i].prior;
}

/* ------------------------------------------------------------ el coste

   Minutos para dejar un item *escrito de memoria*, no leído. Sale del
   contenido real: cada escalón del esqueleto es un paso de demostración
   que hay que poder reproducir, cada miniejercicio es una comprobación
   suelta, y la dificultad recarga el tiempo de atasco.

   Los coeficientes son groseros a propósito — 4 minutos por escalón, 2 por
   mini, 8 por estrella de más — y el resultado se redondea a múltiplos de
   5 para que nadie lea "37 minutos" como si fuera medible.                */

export function ingredientesDe(i) {
  const x = RUTA.find(v => v.i === i);
  const ejs = x.ejs.map(n => ejercicio(n)).filter(Boolean);
  return {
    ejs: x.ejs,
    escalones: ejs.reduce((a, e) => a + (e.esqueleto || []).length, 0),
    minis: x.ejs.reduce((a, n) => a + (minisDe(n) || []).length, 0),
    dif: Math.max(1, ...ejs.map(e => e.dif || 1))
  };
}

export function costeDe(i) {
  const g = ingredientesDe(i);
  const bruto = 4 * g.escalones + 2 * g.minis + 8 * (g.dif - 1);
  return Math.max(5, Math.round(bruto / 5) * 5);
}

/* ------------------------------------------------------------ el peso

   `probabilidad × siCae` da los puntos que te juegas en un item. La suma de
   los catorce pasa de 60 porque los items SE SOLAPAN: un problema de prueba
   toca varios a la vez, y esta cuenta se los apunta a todos.

   Así que se normaliza a los 60 puntos de la prueba. Eso convierte el
   número en algo legible —"este item vale 8.9 de los 60"— repartiendo lo
   compartido entre quienes lo comparten, que es la lectura correcta: si te
   saltas uno, pierdes su trozo, no el problema entero.                     */

const PESO_BRUTO = new Map(items().map(i => [i, probabilidad(i) * APUESTA[i].siCae]));
const SUMA_BRUTA = [...PESO_BRUTO.values()].reduce((a, b) => a + b, 0);

export function pesoDe(i) {
  return PESO_BRUTO.get(i) * PUNTOS_I1 / SUMA_BRUTA;
}

/** Puntos esperados por hora de estudio. Es el número que ordena la lista. */
export function rendimientoDe(i) {
  return pesoDe(i) * 60 / costeDe(i);
}

/* ------------------------------------------------------------ las fichas

   Los catorce items ya calculados y ordenados por rendimiento. Las vistas
   leen esto y no vuelven a hacer aritmética.                              */

export const FICHAS = items().map(i => {
  const x = RUTA.find(v => v.i === i);
  return {
    i,
    bloque: x.bloque,
    etiqueta: x.etiqueta,
    fuente: x.fuente,
    ejs: x.ejs,
    ...ingredientesDe(i),
    veces: veces(i),
    puntosPasados: puntosDe(i),
    frecuencia: frecuencia(i),
    prior: APUESTA[i].prior,
    porQueApuesta: APUESTA[i].porQue,
    siCae: APUESTA[i].siCae,
    p: probabilidad(i),
    coste: costeDe(i),
    peso: pesoDe(i),
    rendimiento: rendimientoDe(i),
    evidencia: evidenciaDe(i)
  };
}).sort((a, b) => b.rendimiento - a.rendimiento);

FICHAS.forEach((f, k) => { f.puesto = k + 1; });

/** Una ficha por número de item. */
export function ficha(i) {
  return FICHAS.find(f => f.i === Number(i)) || null;
}

/* ------------------------------------------------------------ los tramos

   Tres cajones por corte de rendimiento. Conviene decir de dónde sale cada
   corte, porque no son iguales de sólidos:

     · **8.0** cae en un salto real de la lista ordenada: entre el tercer
       item y el cuarto el rendimiento se desploma de 8.9 a 6.4, y no hay
       otro hueco parecido en toda la mitad de arriba. Ese corte lo dicta
       el dato.
     · **3.4** es una raya de conveniencia. De la mitad para abajo la lista
       baja lisa, sin huecos, y los tres tramos existen para poder decidir,
       no porque la naturaleza los separe. Está dicho aquí y en la vista:
       la frontera entre "después" y "si sobra tiempo" es discutible.      */

const CORTES = [8, 3.4];

export function tramoDe(i) {
  const r = rendimientoDe(i);
  return r >= CORTES[0] ? 0 : r >= CORTES[1] ? 1 : 2;
}

export const TRAMOS = [
  {
    id: 'primero', ico: '🔥', etq: 'Primero',
    color: '#e0b341',
    txt: r`Los tres han caído en **las dos** pruebas pasadas y ninguno pasa
      de una hora. Si solo tuvieras una tarde, esto y nada más.`
  },
  {
    id: 'despues', ico: '🟡', etq: 'Después',
    color: '#7fb3d5',
    txt: r`Valen lo que cuestan, sin ganga. Entran cuando los de arriba están
      **escritos de memoria**, no antes. Aquí está el item más largo del
      temario (productos), que aguanta el puesto solo porque cayó de 18
      puntos en 2021.`
  },
  {
    id: 'sobra', ico: '⚪', etq: 'Si sobra tiempo',
    color: '#8a8f98',
    txt: r`Caros, pequeños al puntuar, o nunca vistos en prueba. Leerlos una
      vez y saber **de qué van** ya te da casi todo su valor: lo que se
      pierde por no saberlos a fondo son dos o tres puntos de sesenta.`
  }
].map((t, k) => ({
  ...t,
  fichas: FICHAS.filter(f => tramoDe(f.i) === k)
}));

/* ------------------------------------------------------------ el titular

   El número que abre la portada: cuánto del valor esperado compra el primer
   tramo, y a cambio de cuántos minutos. Es toda la tesis de la app en una
   frase, así que se calcula en vez de escribirse.                          */

export const TOTAL_MINUTOS = FICHAS.reduce((a, f) => a + f.coste, 0);

export const TITULAR = (() => {
  const t = TRAMOS[0].fichas;
  const min = t.reduce((a, f) => a + f.coste, 0);
  const pts = t.reduce((a, f) => a + f.peso, 0);
  return {
    items: t.map(f => f.i),
    cuantos: t.length,
    minutos: min,
    horas: min / 60,
    puntos: pts,
    porcentajePuntos: 100 * pts / PUNTOS_I1,
    porcentajeTiempo: 100 * min / TOTAL_MINUTOS
  };
})();
