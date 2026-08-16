/* ============================================================
   viz/niveles.js — la definición de función medible

   $f$ es medible si $\{x : f(x) < a\}$ es medible **para todo $a$**. Y ya
   está: ni continuidad, ni límites, ni derivadas. La definición no mira a $f$,
   mira a sus conjuntos de nivel.

   Aquí se ve deslizar la recta $y = a$ y pintarse abajo, sobre el eje, el
   conjunto $\{f < a\}$ que le corresponde. La función tiene un salto y oscila
   a propósito: los trozos aparecen, se parten y se juntan de forma nada obvia
   —el número de intervalos sube y baja— y aun así cada uno de esos conjuntos
   es una unión finita de intervalos, o sea medible sin discusión.

   La longitud de $\{f < a\}$ que sale en el panel no es decoración: es lo que
   se integra en el Capítulo 2 para construir $\int f$.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 336;
const X0 = 54, Y0 = 18, PW = 522, PH = 226;
const XMAX = 4, YMAX = 3.1;

const px = x => X0 + (x / XMAX) * PW;
const py = y => Y0 + PH - (y / YMAX) * PH;

const EJE = py(0);
const BANDA = EJE + 22, BH = 20;

/* Fea a propósito: dos frecuencias y un salto en x = 2,45.

   Las amplitudes están elegidas para que la frecuencia ALTA mande sobre la
   baja (0,78 contra 0,38). Con la mezcla al revés el dibujo queda igual de
   bonito pero {f < a} es un solo intervalo en casi todos los niveles, y
   entonces la escena no enseña lo único que tenía que enseñar: que el
   conjunto de nivel se parte, se multiplica y se vuelve a juntar de una
   forma que no se adivina mirando f. Así llega a seis trozos. */
function f(x) {
  let v = 1.6 + 0.38 * Math.sin(1.3 * x + 0.4) + 0.78 * Math.sin(7.4 * x + 1.1);
  if (x > 2.45) v += 0.65;
  return v;
}

const GRAFO = (() => {
  let d = '', roto = true;
  for (let i = 0; i <= 900; i++) {
    const x = (i / 900) * XMAX;
    if (i && Math.abs(x - 2.45) < XMAX / 900) { roto = true; continue; }   // el salto no se une
    d += (roto ? 'M ' : ' L ') + px(x).toFixed(1) + ' ' + py(f(x)).toFixed(1);
    roto = false;
  }
  return d;
})();

/** {f < a} como lista de intervalos, por muestreo fino del eje. */
function nivel(a) {
  const N = 900, ivs = [];
  let ini = null;
  for (let i = 0; i <= N; i++) {
    const x = (i / N) * XMAX;
    const dentro = f(x) < a;
    if (dentro && ini === null) ini = x;
    if (!dentro && ini !== null) { ivs.push([ini, x]); ini = null; }
  }
  if (ini !== null) ivs.push([ini, XMAX]);
  return ivs;
}

const largo = ivs => ivs.reduce((s, [a, b]) => s + (b - a), 0);

/* ------------------------------------------------------------ dibujo */

function dibujar(e) {
  const { a, corte, banda } = e;
  const ivs = nivel(a);

  const trozos = banda <= 0.01 ? '' : ivs.map(([p, q]) =>
    caja(px(p), BANDA, Math.max(1, (q - p) * PW / XMAX), BH, {
      relleno: 'rgba(62,224,165,.45)', color: TINTA.conjunto, ancho: 1, op: banda
    })).join('');

  // Verticales desde los extremos del nivel hasta el eje: enseñan de dónde sale cada trozo
  const caidas = banda <= 0.01 ? '' : ivs.map(([p, q]) =>
    [p, q].filter(v => v > 0.001 && v < XMAX - 0.001)
      .map(v => linea(px(v), py(a), px(v), BANDA, {
        color: TINTA.conjunto, ancho: 0.8, guion: '2 3', op: banda * 0.55
      })).join('')).join('');

  // El trozo del grafo que está por debajo de a, resaltado
  let bajo = '';
  if (corte > 0.01) {
    for (const [p, q] of ivs) {
      let d = '';
      const N = Math.max(2, Math.round((q - p) * 300));
      for (let i = 0; i <= N; i++) {
        const x = p + ((q - p) * i) / N;
        if (Math.abs(x - 2.45) < 0.004) continue;
        d += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(f(x)).toFixed(1);
      }
      bajo += `<path d="${d}" fill="none" stroke="${TINTA.conjunto}" stroke-width="4"
               opacity="${(corte * 0.8).toFixed(2)}"/>`;
    }
  }

  return `
    ${[1, 2, 3].map(v => linea(X0, py(v), X0 + PW, py(v), { color: TINTA.guia, ancho: 0.6 }) +
      texto(X0 - 7, py(v) + 4, String(v), { anclaje: 'end' })).join('')}

    <path d="${GRAFO}" fill="none" stroke="${TINTA.aprox}" stroke-width="2.2"/>
    ${bajo}

    ${linea(X0, py(a), X0 + PW, py(a), { color: TINTA.foco, ancho: 2, guion: '6 4', op: corte })}
    ${texto(X0 + PW + 2, py(a) + 4, 'a', { color: TINTA.foco, anclaje: 'end', tam: 14, peso: 700, op: corte })}

    ${caidas}
    ${linea(X0, EJE, X0 + PW, EJE, { color: TINTA.linea, ancho: 1.5 })}
    ${[0, 1, 2, 3, 4].map(v => linea(px(v), EJE, px(v), EJE + 5, { color: TINTA.linea }) +
      texto(px(v), EJE + 17, String(v), { anclaje: 'middle' })).join('')}
    ${trozos}
    ${texto(X0, BANDA + BH + 16, '{ x : f(x) < a }',
      { color: TINTA.conjunto, tam: 12.5, peso: 700, op: banda })}
    ${texto(X0 + 8, Y0 + 14, 'f', { color: TINTA.aprox, tam: 15, peso: 700 })}`;
}

function datos(e) {
  const ivs = nivel(e.a);
  return [
    { et: 'a', val: num(e.a, 2) },
    { et: 'trozos de {f < a}', val: String(ivs.length) },
    { et: 'longitud', val: num(largo(ivs), 3) },
    { et: '¿medible?', val: 'sí — unión finita de intervalos' }
  ];
}

/* ------------------------------------------------------------ el guion */

export function niveles(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    pasos: [
      { txt: 'Una función fea: oscila deprisa y encima **da un salto** en $x = 2{,}45$. No es continua, y a la definición de medible le da exactamente igual.',
        estado: { a: 3.08, corte: 0, banda: 0 }, v: 11 },

      { txt: 'La definición mira otra cosa. Fija un nivel $a$, quédate con el trozo de gráfica que queda **por debajo**, y proyéctalo sobre el eje: eso es $\\{x : f(x) < a\\}$. Con $a$ arriba del todo sale el intervalo entero.',
        estado: { a: 3.08, corte: 1, banda: 1 }, v: 11 },

      { txt: 'Baja el nivel y el conjunto **se parte**: seis trozos. Y no hay forma de adivinar cuántos van a ser mirando $f$ — depende de por dónde corte la recta.',
        estado: { a: 2.52, corte: 1, banda: 1 }, v: 9 },

      { txt: 'Sigue bajando y se vuelven a juntar: ahora cinco. El salto de $x=2{,}45$ hace que un trozo entero entre o salga de golpe, sin avisar.',
        estado: { a: 1.96, corte: 1, banda: 1 }, v: 7 },

      { txt: 'Dos. Solo quedan los valles más hondos.',
        estado: { a: 1.12, corte: 1, banda: 1 }, v: 4 },

      { txt: 'Uno. Y por debajo del mínimo de $f$, ninguno: el conjunto vacío, que también es medible.',
        estado: { a: 0.84, corte: 1, banda: 1 }, v: 3 },

      { txt: 'La definición pide que **todos** estos conjuntos, para todo $a$, sean medibles. Nada más. Por eso hay funciones medibles discontinuas en todo punto, como $\\chi_{\\mathbb{Q}}$: sus conjuntos de nivel son $\\emptyset$, $\\mathbb{Q}$ y todo, y los tres son medibles.',
        estado: { a: 1.96, corte: 1, banda: 1 }, v: 7 },

      { txt: 'Y con una de las cuatro formas se tienen las otras tres: $\\{f \\le a\\} = \\bigcap_n \\{f < a + 1/n\\}$, y el resto por complemento. Intersecciones y complementos numerables — justo lo que una σ-álgebra aguanta.',
        estado: { a: 1.96, corte: 1, banda: 1 }, v: 7 }
    ],
    explorar: {
      min: 1, max: 11, valor: 7, etiqueta: 'nivel a (en pasos de 0,28)',
      estado: v => ({ a: v * 0.28, corte: 1, banda: 1 })
    }
  });
}
