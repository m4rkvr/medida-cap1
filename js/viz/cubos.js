/* ============================================================
   viz/cubos.js — Teorema 1.4: descomposición diádica de un abierto
   Se toma un abierto Ω del plano y se ejecuta el algoritmo real:
   aceptar / descartar / bisecar.
   ============================================================ */

import { ctrl, svgEl } from './index.js';
import { S, guardar } from '../store.js';
import * as audio from '../audio.js';

const W = 560, H = 380;
const LADO = 340;                  // lado del cuadrado [0,1]² en píxeles
const X0 = (W - LADO) / 2, Y0 = 20;

/* El abierto Ω: unión de tres discos, en coordenadas [0,1]² */
const DISCOS = [
  { cx: 0.40, cy: 0.42, r: 0.27 },
  { cx: 0.68, cy: 0.62, r: 0.20 },
  { cx: 0.30, cy: 0.72, r: 0.15 }
];

function dentro(x, y) {
  return DISCOS.some(d => (x - d.cx) ** 2 + (y - d.cy) ** 2 < d.r * d.r);
}

/** ¿El cuadrado [x,x+l]×[y,y+l] está enteramente dentro de Ω? */
function cuadradoDentro(x, y, l) {
  // Un cuadrado está dentro de la unión si está dentro de alguno de los discos
  // (suficiente aquí, y es exactamente lo que hace el algoritmo con su test).
  return DISCOS.some(d => {
    const dx = Math.max(Math.abs(x + l / 2 - d.cx) + l / 2, 0);
    const dy = Math.max(Math.abs(y + l / 2 - d.cy) + l / 2, 0);
    return dx * dx + dy * dy <= d.r * d.r;
  });
}

/** ¿El cuadrado corta a Ω? (test por muestreo fino, suficiente para dibujar) */
function cuadradoToca(x, y, l) {
  return DISCOS.some(d => {
    const cx = Math.max(x, Math.min(d.cx, x + l));
    const cy = Math.max(y, Math.min(d.cy, y + l));
    return (cx - d.cx) ** 2 + (cy - d.cy) ** 2 < d.r * d.r;
  });
}

export function cubos(host) {
  const svg = svgEl(W, H);
  host.appendChild(svg);

  const info = document.createElement('div');
  info.className = 'viz-info';
  host.appendChild(info);

  let nivel = 3;

  const control = ctrl(host, {
    min: 0, max: 7, valor: nivel, etiqueta: 'niveles de bisección',
    alCambiar: n => {
      nivel = n;
      audio.click();
      dibujar();
      if (n > (S.stats.nivelCubos || 0)) { S.stats.nivelCubos = n; guardar(); }
    }
  });

  function dibujar() {
    const aceptados = [];

    // El algoritmo del Teorema 1.4, sobre la malla diádica de [0,1]²
    (function paso(x, y, l, k) {
      if (cuadradoDentro(x, y, l)) { aceptados.push({ x, y, l, k }); return; }
      if (!cuadradoToca(x, y, l)) return;                 // descartado
      if (k >= nivel) return;                             // pendiente, sin más presupuesto
      const m = l / 2;
      paso(x, y, m, k + 1);
      paso(x + m, y, m, k + 1);
      paso(x, y + m, m, k + 1);
      paso(x + m, y + m, m, k + 1);
    })(0, 0, 1, 0);

    const area = aceptados.reduce((a, q) => a + q.l * q.l, 0);
    const areaReal = areaOmega();

    const px = v => X0 + v * LADO;
    const py = v => Y0 + v * LADO;

    svg.innerHTML = `
      <defs>
        <linearGradient id="gradCubo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4cc9f0" stop-opacity=".55"/>
          <stop offset="100%" stop-color="#4cc9f0" stop-opacity=".22"/>
        </linearGradient>
      </defs>

      <rect x="${X0}" y="${Y0}" width="${LADO}" height="${LADO}"
            fill="none" stroke="var(--line)" stroke-dasharray="3 4"/>

      <g class="omega">
        ${DISCOS.map(d => `<circle cx="${px(d.cx)}" cy="${py(d.cy)}" r="${d.r * LADO}"
            fill="rgba(62,224,165,.13)" stroke="#3ee0a5" stroke-width="1.5"/>`).join('')}
      </g>

      <g class="cubos">
        ${aceptados.map(q => `<rect x="${px(q.x)}" y="${py(q.y)}"
            width="${q.l * LADO}" height="${q.l * LADO}"
            fill="url(#gradCubo)" stroke="#4cc9f0" stroke-width=".8"
            style="animation-delay:${Math.min(400, q.k * 45)}ms"/>`).join('')}
      </g>

      <text x="${X0}" y="${Y0 + LADO + 22}" class="viz-etq" fill="#3ee0a5">Ω (abierto)</text>
      <text x="${X0 + 100}" y="${Y0 + LADO + 22}" class="viz-etq" fill="#4cc9f0">cubos aceptados</text>`;

    info.innerHTML = `
      <span><b>${aceptados.length}</b> cubos casi disjuntos</span>
      <span>lado mínimo <b>2<sup>−${nivel}</sup></b></span>
      <span>cubren <b>${(area / areaReal * 100).toFixed(1)}%</b> del área de Ω</span>`;
  }

  function areaOmega() {
    // Área por muestreo, para el porcentaje del panel
    const N = 220;
    let c = 0;
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++)
        if (dentro((i + 0.5) / N, (j + 0.5) / N)) c++;
    return c / (N * N);
  }

  dibujar();
}
