/* ============================================================
   viz/limites.js — Propiedad 5: por qué existe toda la teoría

   Las funciones continuas NO son cerradas por límites puntuales. Las medibles
   SÍ. Ese es el motivo estructural de que la integral de Lebesgue tenga
   buenos teoremas de convergencia y la de Riemann no, y cabe en un dibujo:
   $f_n(x) = x^n$ en $[0,1]$.

   Cada $f_n$ es un polinomio — más continua no se puede ser — y el límite
   puntual vale 0 en $[0,1)$ y 1 en $x=1$. La clase de las continuas se sale
   de sí misma con una sucesión de sus propios elementos.

   Los números del panel son el argumento entero: $f_n(0{,}9) \to 0$ mientras
   $f_n(1) = 1$ siempre. La convergencia es puntual y en cada punto va a su
   ritmo; cerca del 1 tarda tanto que el límite acaba pegando un salto.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 312;
const X0 = 70, Y0 = 20, PW = 400, PH = 240;

const px = x => X0 + x * PW;
const py = y => Y0 + PH - y * PH;

/* Los exponentes que quedan dibujados de fondo: la familia entera de un
   vistazo. Cada uno aparece cuando n lo pasa, y por eso son una lista fija. */
const FAMILIA = [1, 2, 4, 8, 16, 32, 64, 128];

function curva(n) {
  let d = '';
  for (let i = 0; i <= 320; i++) {
    const x = i / 320;
    d += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(Math.pow(x, n)).toFixed(1);
  }
  return d;
}

/* ------------------------------------------------------------ dibujo */

function dibujar(e) {
  const { n, limite, testigo } = e;

  const fondo = FAMILIA.map(k => {
    const op = Math.max(0, Math.min(1, (n - k) / k)) * 0.42;
    if (op <= 0.02) return '';
    return `<path d="${curva(k)}" fill="none" stroke="${TINTA.aprox}"
             stroke-width="1.2" opacity="${op.toFixed(2)}"/>`;
  }).join('');

  const lim = limite <= 0.01 ? '' : `
    ${linea(px(0), py(0), px(1), py(0), { color: TINTA.falla, ancho: 4, op: limite })}
    <circle cx="${px(1)}" cy="${py(0)}" r="4.5" fill="var(--bg)"
            stroke="${TINTA.falla}" stroke-width="2" opacity="${limite.toFixed(2)}"/>
    <circle cx="${px(1)}" cy="${py(1)}" r="4.5" fill="${TINTA.falla}" opacity="${limite.toFixed(2)}"/>
    ${texto(px(1) + 10, py(1) + 4, 'el límite salta aquí', { color: TINTA.falla, op: limite })}`;

  /* El testigo: x = 0,9 baja a cero, x = 1 se queda clavado en 1. */
  const t = testigo <= 0.01 ? '' : `
    ${linea(px(0.9), py(0), px(0.9), py(1), { color: TINTA.foco, ancho: 1, guion: '3 3', op: testigo })}
    <circle cx="${px(0.9)}" cy="${py(Math.pow(0.9, n)).toFixed(1)}" r="4"
            fill="${TINTA.foco}" opacity="${testigo.toFixed(2)}"/>
    ${texto(px(0.9), py(1) - 8, 'x = 0,9', { color: TINTA.foco, anclaje: 'middle', op: testigo })}
    <circle cx="${px(1)}" cy="${py(1)}" r="4" fill="${TINTA.foco}" opacity="${testigo.toFixed(2)}"/>`;

  return `
    ${caja(X0, Y0, PW, PH, { color: TINTA.guia, guion: '3 4' })}
    ${fondo}
    <path d="${curva(n)}" fill="none" stroke="${TINTA.aprox}" stroke-width="2.6"/>
    ${lim}${t}
    ${linea(X0, py(0), X0 + PW, py(0), { color: TINTA.linea, ancho: 1.5 })}
    ${linea(X0, Y0, X0, py(0), { color: TINTA.linea, ancho: 1.5 })}
    ${texto(X0 - 8, py(1) + 4, '1', { anclaje: 'end' })}
    ${texto(X0 - 8, py(0) + 4, '0', { anclaje: 'end' })}
    ${texto(px(1), py(0) + 18, '1', { anclaje: 'middle' })}
    ${texto(px(0.06), py(0.86), `f${'ₙ'}(x) = x^${Math.round(n)}`,
      { color: TINTA.aprox, tam: 13.5, peso: 700 })}

    ${texto(X0 + PW + 34, Y0 + 26, 'continuas', { color: TINTA.aprox, tam: 13, peso: 700 })}
    ${texto(X0 + PW + 34, Y0 + 44, 'cerradas por límites', { color: TINTA.tenue })}
    ${texto(X0 + PW + 34, Y0 + 60, 'puntuales: NO', { color: TINTA.falla, peso: 700 })}
    ${texto(X0 + PW + 34, Y0 + 96, 'medibles', { color: TINTA.conjunto, tam: 13, peso: 700 })}
    ${texto(X0 + PW + 34, Y0 + 114, 'cerradas por límites', { color: TINTA.tenue })}
    ${texto(X0 + PW + 34, Y0 + 130, 'puntuales: SÍ', { color: TINTA.conjunto, peso: 700 })}
    ${texto(X0 + PW + 34, Y0 + 166, '{lím fₙ < a} se escribe', { color: TINTA.tenue })}
    ${texto(X0 + PW + 34, Y0 + 182, 'con ⋃ y ⋂ numerables', { color: TINTA.tenue })}
    ${texto(X0 + PW + 34, Y0 + 198, 'de los {fₙ < ·}', { color: TINTA.tenue })}`;
}

function datos(e) {
  const n = Math.round(e.n);
  return [
    { et: 'n', val: String(n) },
    { et: 'fₙ(0,9)', val: num(Math.pow(0.9, n), 4) },
    { et: 'fₙ(1)', val: '1' },
    { et: 'lím fₙ', val: '0 en [0,1) · 1 en x=1' }
  ];
}

/* ------------------------------------------------------------ el guion */

export function limites(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    pasos: [
      { txt: '$f_n(x) = x^n$ en $[0,1]$. Polinomios: **más continua no se puede ser**, y por tanto todas son medibles.',
        estado: { n: 1, limite: 0, testigo: 0 }, v: 1 },

      { txt: 'Sube $n$. La gráfica se pega al suelo por la izquierda y se levanta cada vez más tarde, pero en $x=1$ siempre vale 1: $1^n = 1$.',
        estado: { n: 6, limite: 0, testigo: 1 }, v: 2 },

      { txt: 'En $x = 0{,}9$ el valor baja a cero — despacio, pero baja. Mira el panel. En **cada** punto de $[0,1)$ pasa lo mismo, solo que cada uno a su ritmo.',
        estado: { n: 30, limite: 0, testigo: 1 }, v: 4 },

      { txt: 'Cuanto mayor es $n$, más se parece a una escuadra. La sucesión converge en todo punto: eso es convergencia **puntual**, y no pide nada más.',
        estado: { n: 128, limite: 0, testigo: 1 }, v: 6 },

      { txt: 'Y este es el límite: **0 en $[0,1)$ y 1 en $x = 1$**. Una sucesión de funciones continuas se ha salido de las continuas — el límite tiene un salto.',
        estado: { n: 128, limite: 1, testigo: 1 }, v: 6 },

      { txt: 'Las medibles, en cambio, aguantan: $\\{\\lim_n f_n < a\\}$ se escribe con uniones e intersecciones **numerables** de los $\\{f_n < \\cdot\\}$, y una σ-álgebra está cerrada exactamente por eso.',
        estado: { n: 128, limite: 1, testigo: 0 }, v: 6 },

      { txt: 'Ahí está el motivo de toda la teoría. Riemann trabaja con funciones que su clase no conserva al pasar al límite; Lebesgue trabaja con una clase que sí, y por eso tiene teoremas de convergencia y la otra no.',
        estado: { n: 128, limite: 1, testigo: 0 }, v: 6 }
    ],
    explorar: {
      min: 1, max: 8, valor: 6, etiqueta: 'n = 2^(v−1)',
      estado: v => ({ n: Math.pow(2, v - 1), limite: 1, testigo: 1 })
    }
  });
}
