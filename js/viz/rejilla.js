/* ============================================================
   viz/rejilla.js — Lemas 1.1 y 1.2: la misma rejilla, dos finales

   Las dos demostraciones son el mismo movimiento: prolongar los lados de
   todos los rectángulos hasta que formen una rejilla, y darse cuenta de que
   cada $R_k$ es exactamente la unión de las piezas $\tilde R_j$ que caen
   dentro. Lo único que cambia es si los conjuntos de índices $J_k$ son
   disjuntos o no:

     · partición (Lema 1.1)     → cada pieza se cuenta UNA vez  → igualdad
     · recubrimiento (Lema 1.2) → alguna se cuenta VARIAS      → desigualdad

   Por eso aquí no hay dos dibujos sino uno: los cuatro rectángulos se van
   hinchando desde la partición hasta el recubrimiento, y se ve nacer el
   solape que convierte el «=» en un «≤».

   La rejilla se recalcula en cada fotograma a partir de los rectángulos, sin
   quitar repetidos: así la lista de cortes tiene SIEMPRE ocho valores y no
   cambia de longitud a mitad de la transición (los cortes repetidos de la
   partición dan celdas de ancho cero, que no se ven).
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 366;
const LADO = 300, X0 = 160, Y0 = 14;

const px = v => X0 + v * LADO;
const py = v => Y0 + v * LADO;

/* Partición de [0,1]² en cuatro rectángulos casi disjuntos… */
const PARTICION = [
  { x0: 0,    y0: 0,    x1: 0.45, y1: 0.62 },
  { x0: 0.45, y0: 0,    x1: 1,    y1: 0.35 },
  { x0: 0.45, y0: 0.35, x1: 1,    y1: 1    },
  { x0: 0,    y0: 0.62, x1: 0.45, y1: 1    }
];

/* …y los mismos cuatro, hinchados hasta solaparse. Siguen recubriendo [0,1]². */
const RECUBRE = [
  { x0: 0,    y0: 0,    x1: 0.55, y1: 0.70 },
  { x0: 0.40, y0: 0,    x1: 1,    y1: 0.45 },
  { x0: 0.38, y0: 0.30, x1: 1,    y1: 1    },
  { x0: 0,    y0: 0.55, x1: 0.52, y1: 1    }
];

const COLOR = [TINTA.cubo, TINTA.conjunto, TINTA.aprox, TINTA.foco];

/* ------------------------------------------------------------ la rejilla */

/** Cortes de la rejilla: los ocho bordes, ordenados y CON repetidos. */
function cortes(rs, eje) {
  const v = [];
  for (const r of rs) v.push(r[eje + '0'], r[eje + '1']);
  return v.sort((a, b) => a - b);
}

/** Celdas de la rejilla con cuántos rectángulos las contienen. */
function celdas(rs) {
  const gx = cortes(rs, 'x'), gy = cortes(rs, 'y');
  const fuera = [];
  for (let i = 0; i < gx.length - 1; i++) {
    const a = gx[i], b = gx[i + 1];
    if (b - a < 1e-4) continue;                 // corte repetido: celda degenerada
    for (let j = 0; j < gy.length - 1; j++) {
      const c = gy[j], d = gy[j + 1];
      if (d - c < 1e-4) continue;
      const mx = (a + b) / 2, my = (c + d) / 2;
      let veces = 0;
      for (const r of rs) if (mx > r.x0 && mx < r.x1 && my > r.y0 && my < r.y1) veces++;
      if (veces) fuera.push({ a, b, c, d, veces });
    }
  }
  return fuera;
}

const area = r => (r.x1 - r.x0) * (r.y1 - r.y0);

/* ------------------------------------------------------------ la barra del recuento */

const BX = 60, BW = 500, BY = 336, BH = 16, TOPE = 1.4;

function recuento(rs, op) {
  if (op <= 0.01) return '';
  let x = BX, trozos = '';
  rs.forEach((r, k) => {
    const w = (area(r) / TOPE) * BW;
    trozos += caja(x, BY, w, BH, {
      relleno: COLOR[k], color: 'rgba(0,0,0,.35)', ancho: 1, op: op * 0.55
    });
    x += w;
  });
  const xR = BX + (1 / TOPE) * BW;
  return `
    ${caja(BX, BY, BW, BH, { relleno: 'rgba(255,255,255,.04)', color: TINTA.guia, r: 3, op })}
    ${trozos}
    ${linea(xR, BY - 8, xR, BY + BH + 8, { color: '#fff', ancho: 2, op })}
    ${texto(xR + 6, BY - 11, '|R| = 1', { color: '#fff', op })}
    ${texto(BX - 6, BY + BH - 4, '∑|Rₖ|', { anclaje: 'end', op })}`;
}

/* ------------------------------------------------------------ dibujo */

const RELLENO = { 1: 'rgba(76,201,240,.18)', 2: 'rgba(242,193,78,.34)', 3: 'rgba(255,77,109,.42)' };

function dibujar(e) {
  const rs = e.rs;
  const cs = celdas(rs);
  const gx = cortes(rs, 'x'), gy = cortes(rs, 'y');

  const piezas = e.piezas <= 0.01 ? '' : cs.map(c => caja(
    px(c.a), py(c.c), (c.b - c.a) * LADO, (c.d - c.c) * LADO,
    { relleno: RELLENO[Math.min(3, c.veces)], color: TINTA.guia, ancho: 0.6, op: e.piezas }
  )).join('');

  const lineas = e.malla <= 0.01 ? '' :
    gx.map(v => linea(px(v), Y0, px(v), py(1), { color: TINTA.tenue, ancho: 0.8, guion: '2 3', op: e.malla * 0.8 })).join('') +
    gy.map(v => linea(X0, py(v), px(1), py(v), { color: TINTA.tenue, ancho: 0.8, guion: '2 3', op: e.malla * 0.8 })).join('');

  const marcos = rs.map((r, k) => caja(
    px(r.x0), py(r.y0), (r.x1 - r.x0) * LADO, (r.y1 - r.y0) * LADO,
    { color: COLOR[k], ancho: 2.2, op: e.bordes }
  ) + texto(px((r.x0 + r.x1) / 2), py((r.y0 + r.y1) / 2) + 5, 'R' + '₁₂₃₄'[k],
    { color: COLOR[k], anclaje: 'middle', tam: 15, peso: 700, op: e.bordes })).join('');

  const dobles = cs.filter(c => c.veces > 1).length;

  return `
    ${piezas}${lineas}${marcos}
    ${caja(X0, Y0, LADO, LADO, { color: '#fff', ancho: 2 })}
    ${texto(X0 - 6, Y0 + 12, 'R', { color: '#fff', anclaje: 'end', tam: 15, peso: 700 })}
    ${texto(X0, py(1) + 16, `${cs.length} piezas de la rejilla` +
      (dobles ? ` · ${dobles} contadas más de una vez` : ' · ninguna repetida'),
      { color: dobles ? TINTA.falla : TINTA.conjunto, op: e.piezas })}
    ${recuento(rs, e.piezas)}`;
}

function datos(e) {
  const suma = e.rs.reduce((a, r) => a + area(r), 0);
  const dobles = celdas(e.rs).filter(c => c.veces > 1).length;
  return [
    { et: '|R|', val: num(1, 3) },
    { et: '∑|Rₖ|', val: num(suma, 3) },
    { et: 'piezas repetidas', val: String(dobles) },
    { et: 'conclusión', val: dobles ? '|R| ≤ ∑|Rₖ|' : '|R| = ∑|Rₖ|' }
  ];
}

/* ------------------------------------------------------------ el guion */

export function rejilla(host) {
  const mezcla = t => PARTICION.map((p, k) => ({
    x0: p.x0 + (RECUBRE[k].x0 - p.x0) * t, y0: p.y0 + (RECUBRE[k].y0 - p.y0) * t,
    x1: p.x1 + (RECUBRE[k].x1 - p.x1) * t, y1: p.y1 + (RECUBRE[k].y1 - p.y1) * t
  }));

  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    ms: 950,
    pasos: [
      { txt: 'Un rectángulo $R$ partido en cuatro rectángulos **casi disjuntos**: comparten caras, pero no interiores. Esto es el [[lema-1.1|Lema 1.1]].',
        estado: { rs: PARTICION, malla: 0, piezas: 0, bordes: 1 }, v: 0 },

      { txt: 'El truco, el único que hay: **prolonga los lados de todos ellos**. Salen unas cuantas rectas que parten $R$ en piezas $\\tilde R_j$.',
        estado: { rs: PARTICION, malla: 1, piezas: 0, bordes: 1 }, v: 0 },

      { txt: 'Cada $R_k$ es exactamente la unión de las piezas que caen dentro de él — su conjunto de índices $J_k$. Y para un rectángulo partido por una rejilla, el volumen sí es la suma: sale de desarrollar el producto de los lados.',
        estado: { rs: PARTICION, malla: 1, piezas: 1, bordes: 1 }, v: 0 },

      { txt: 'Los $J_k$ son **disjuntos** y entre todos dan $\\{1,\\dots,M\\}$: cada pieza se cuenta una vez y solo una. De ahí $|R| = \\sum_k |R_k|$, con igualdad.',
        estado: { rs: PARTICION, malla: 0.35, piezas: 1, bordes: 0.5 }, v: 0 },

      { txt: 'Ahora el [[lema-1.2|Lema 1.2]]: los $R_k$ ya no parten $R$, solo lo **recubren**. Míralos hincharse.',
        estado: { rs: mezcla(1), malla: 0.35, piezas: 1, bordes: 1 }, v: 4 },

      { txt: 'Las piezas doradas están en dos $R_k$ a la vez; las rojas, en tres. Los $J_k$ **se solapan**, así que sumar sobre $k$ cuenta esas piezas varias veces.',
        estado: { rs: mezcla(1), malla: 1, piezas: 1, bordes: 1 }, v: 4 },

      { txt: 'Y esa es toda la diferencia: contar de más nunca puede quedarse corto, luego $|R| \\le \\sum_k |R_k|$. Mira la barra: la pila se pasa de la marca blanca.',
        estado: { rs: mezcla(1), malla: 0.3, piezas: 1, bordes: 0.4 }, v: 4 }
    ],
    explorar: {
      min: 0, max: 4, valor: 4, etiqueta: 'cuánto se hinchan',
      estado: v => ({ rs: mezcla(v / 4), malla: 1, piezas: 1, bordes: 0.8 })
    }
  });
}
