/* ============================================================
   viz/hiperbola.js — Lema 3.1: por qué uno de los dos tiene que ser compacto

   El lema dice que un cerrado y un compacto disjuntos están a distancia
   positiva. La trampa es creerse que basta con «dos cerrados disjuntos», y el
   contraejemplo es tan bueno que merece verse moverse: la rama de $xy = 1$ y
   el eje $x$ son cerrados, son disjuntos, y están a distancia CERO.

   La escena es una cámara que se aleja. El eje vertical no cambia de escala,
   solo el horizontal: por eso la hipérbola parece aplastarse contra el eje
   mientras la ventana crece. El hueco vale $1/x$, baja a cero y no lo alcanza
   nunca — que es exactamente lo que quiere decir que el ínfimo no se alcanza.

   Al final se vuelve y se recorta un TROZO compacto de la misma rama. Ahí sí
   hay un δ, y se ve de dónde sale: del extremo derecho, el punto más bajo, que
   existe justamente porque el trozo está acotado y cerrado.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 336;
const X0 = 54, Y0 = 18, PW = 542, PH = 252;
const YMAX = 2.3;

const py = y => Y0 + PH - (y / YMAX) * PH;
const EJE = py(0);

/* El trozo compacto: K = {(x, 1/x) : 0,5 ≤ x ≤ 3}. Su punto más bajo está en
   x = 3, así que d(K, eje) = 1/3 — y ese mínimo EXISTE porque K es compacto. */
const KA = 0.5, KB = 3, DELTA = 1 / KB;

function curva(px, desde, hasta) {
  let d = '';
  const N = 260;
  for (let i = 0; i <= N; i++) {
    const x = desde * Math.pow(hasta / desde, i / N);   // reparto logarítmico
    d += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(1 / x).toFixed(1);
  }
  return d;
}

function dibujar(e) {
  const { xmax, huecos, comp } = e;
  const px = x => X0 + (x / xmax) * PW;
  const xIni = Math.max(1 / YMAX, xmax / 400);          // donde la rama entra por arriba

  /* Los seis testigos: segmentos verticales de la curva al eje. Van en
     posiciones relativas a la ventana, así que siempre son seis. */
  let testigos = '';
  if (huecos > 0.01) {
    for (let i = 1; i <= 6; i++) {
      const x = (xmax * i) / 7;
      if (x < xIni) continue;
      const h = 1 / x;
      testigos += linea(px(x), py(h), px(x), EJE, { color: TINTA.foco, ancho: 1.4, op: huecos });
      if (i % 2 === 1) {
        testigos += texto(px(x), py(h) - 6, num(h, 3),
          { color: TINTA.foco, anclaje: 'middle', op: huecos });
      }
    }
  }

  /* El trozo compacto y su δ */
  let compacto = '';
  if (comp > 0.01 && KB < xmax) {
    compacto = `
      ${caja(X0, py(DELTA), PW, EJE - py(DELTA), { relleno: 'rgba(62,224,165,.10)', op: comp })}
      <path d="${curva(px, KA, KB)}" fill="none" stroke="${TINTA.conjunto}"
            stroke-width="4.5" opacity="${comp.toFixed(2)}"/>
      <circle cx="${px(KB).toFixed(1)}" cy="${py(DELTA).toFixed(1)}" r="4"
              fill="${TINTA.conjunto}" opacity="${comp.toFixed(2)}"/>
      ${linea(X0, py(DELTA), px(xmax), py(DELTA), { color: TINTA.conjunto, ancho: 1.2, guion: '5 4', op: comp })}
      ${linea(px(KB), py(DELTA), px(KB), EJE, { color: TINTA.conjunto, ancho: 2.5, op: comp })}
      ${texto(px(KB) + 8, (py(DELTA) + EJE) / 2 + 4, `δ = ${num(DELTA, 3)}`,
        { color: TINTA.conjunto, tam: 13, peso: 700, op: comp })}
      ${texto(px((KA + KB) / 2), py(1 / ((KA + KB) / 2)) - 12, 'K compacto',
        { color: TINTA.conjunto, anclaje: 'middle', op: comp })}`;
  }

  const marcas = [1, 2, 5, 10, 20, 50, 100]
    .filter(v => v <= xmax * 0.97)
    .map(v => linea(px(v), EJE, px(v), EJE + 5, { color: TINTA.linea, ancho: 1 }) +
      texto(px(v), EJE + 17, String(v), { anclaje: 'middle' })).join('');

  return `
    ${caja(X0, py(DELTA), PW, EJE - py(DELTA), { relleno: 'none' })}
    ${testigos}
    <path d="${curva(px, xIni, xmax)}" fill="none" stroke="${TINTA.aprox}" stroke-width="2.4"/>
    ${compacto}
    ${linea(X0, EJE, X0 + PW, EJE, { color: TINTA.falla, ancho: 3.5 })}
    ${linea(X0, Y0, X0, EJE, { color: TINTA.linea, ancho: 1.5 })}
    ${marcas}
    ${texto(X0 + PW, EJE + 30, 'F = el eje x, cerrado', { color: TINTA.falla, anclaje: 'end' })}
    ${texto(X0 + 10, Y0 + 14, 'la rama xy = 1, cerrada', { color: TINTA.aprox })}`;
}

function datos(e) {
  const borde = 1 / e.xmax;
  return [
    { et: 'ventana', val: '0 … ' + num(e.xmax, 0) },
    { et: 'hueco en el borde', val: num(borde, 4) },
    { et: 'ínfimo de la distancia', val: '0' },
    { et: '¿se alcanza?', val: e.comp > 0.5 ? 'sí, con K compacto: δ = 1/3' : 'no' }
  ];
}

/* ------------------------------------------------------------ el guion */

export function hiperbola(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    ms: 1000, espera: 750,
    pasos: [
      { txt: 'Dos conjuntos **cerrados** y **disjuntos** del plano: el eje $x$ y la rama de la hipérbola $xy = 1$. No se cortan en ningún punto.',
        estado: { xmax: 4, huecos: 0, comp: 0 }, v: 1 },

      { txt: 'El hueco entre ellos, medido en vertical, vale $1/x$. En esta ventana se ve grande y da la sensación de que hay sitio de sobra.',
        estado: { xmax: 4, huecos: 1, comp: 0 }, v: 1 },

      { txt: 'Aléjate. La escala vertical no cambia — solo miramos más a la derecha — y la rama empieza a aplastarse contra el eje.',
        estado: { xmax: 14, huecos: 1, comp: 0 }, v: 2 },

      { txt: 'Más. Los huecos se hacen tan pequeños como quieras: dado cualquier $\\delta > 0$, basta ir a $x > 1/\\delta$ para bajar de él.',
        estado: { xmax: 55, huecos: 1, comp: 0 }, v: 3 },

      { txt: 'Luego $d(F,K) = \\inf 1/x = 0$, **y no se alcanza**: no hay ningún par de puntos a distancia cero, porque los conjuntos son disjuntos. Dos cerrados disjuntos pueden estar infinitamente cerca.',
        estado: { xmax: 55, huecos: 1, comp: 0 }, v: 3 },

      { txt: 'Lo que falla es que ninguno de los dos está **acotado**. Volvemos y nos quedamos con un trozo compacto de la rama: $K = \\{(x,1/x) : \\tfrac12 \\le x \\le 3\\}$.',
        estado: { xmax: 4, huecos: 0, comp: 1 }, v: 1 },

      { txt: 'Ahora sí hay un mínimo, y está en el extremo derecho: $\\delta = 1/3$. Existe **porque $K$ es cerrado y acotado** — es justo lo que el [[lema-3.1|Lema 3.1]] saca de la compacidad al extraer un subrecubrimiento finito.',
        estado: { xmax: 4, huecos: 1, comp: 1 }, v: 1 }
    ],
    explorar: {
      min: 1, max: 6, valor: 1, etiqueta: 'cuánto te alejas',
      estado: v => ({ xmax: [4, 9, 20, 45, 90, 180][v - 1], huecos: 1, comp: v === 1 ? 1 : 0 })
    }
  });
}
