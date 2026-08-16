/* ============================================================
   viz/vitali.js — los trasladados N + r_k del conjunto de Vitali
   ============================================================ */

import { ctrl, svgEl } from './lienzo.js';
import * as audio from '../audio.js';

const W = 600, H = 330;
const X0 = 70, ANCHO = W - 100;

/* Representación esquemática de N: un conjunto de puntos "elegidos",
   uno por clase de equivalencia. Se dibuja con posiciones fijas para
   que los trasladados se vean como copias exactas. */
const REPRESENTANTES = [];
for (let i = 0; i < 26; i++) {
  // Posiciones irracionales-ish, deterministas y sin patrón visible
  REPRESENTANTES.push(((i * 0.3819660112501051) % 1) * 0.92 + 0.03);
}

const RACIONALES = [0, 1 / 3, -1 / 4, 2 / 5, -3 / 7, 1 / 6, -2 / 3, 4 / 9, -1 / 9, 5 / 8, -5 / 6, 3 / 11];

export function vitali(host) {
  const svg = svgEl(W, H);
  host.appendChild(svg);

  const info = document.createElement('div');
  info.className = 'viz-info';
  host.appendChild(info);

  let n = 4;

  ctrl(host, {
    min: 1, max: 12, valor: n, etiqueta: 'trasladados visibles',
    alCambiar: v => { n = v; audio.click(); dibujar(); }
  });

  function dibujar() {
    // El eje va de -1 a 2
    const px = v => X0 + ((v + 1) / 3) * ANCHO;
    const sep = 21;
    const yBase = 74;

    const filas = RACIONALES.slice(0, n).map((r, k) => {
      const y = yBase + k * sep;
      const color = k === 0 ? '#f2c14e' : '#8b6cff';
      const puntos = REPRESENTANTES
        .map(x => x + r)
        .map(x => `<circle cx="${px(x)}" cy="${y}" r="2.6" fill="${color}" opacity=".9"/>`)
        .join('');
      const etq = k === 0 ? '𝒩' : `𝒩+${fmt(r)}`;
      return `<g class="vitali-fila" style="animation-delay:${k * 60}ms">
        <text x="${X0 - 8}" y="${y + 4}" class="viz-etq" text-anchor="end" fill="${color}">${etq}</text>
        <line x1="${X0}" y1="${y}" x2="${X0 + ANCHO}" y2="${y}" stroke="var(--line-soft)" stroke-width="1"/>
        ${puntos}
      </g>`;
    }).join('');

    svg.innerHTML = `
      <!-- Marcos [0,1] y [-1,2] -->
      <rect x="${px(0)}" y="46" width="${px(1) - px(0)}" height="${yBase - 46 + n * 21}"
            fill="rgba(62,224,165,.07)" stroke="#3ee0a5" stroke-width="1" stroke-dasharray="4 3"/>
      <rect x="${px(-1)}" y="40" width="${px(2) - px(-1)}" height="${yBase - 40 + n * 21 + 6}"
            fill="none" stroke="#ff4d6d" stroke-width="1" stroke-dasharray="2 4" opacity=".6"/>

      <text x="${(px(0) + px(1)) / 2}" y="38" class="viz-etq" text-anchor="middle" fill="#3ee0a5">[0,1] ⊂ ⋃ 𝒩+r</text>
      <text x="${px(-1) + 6}" y="32" class="viz-etq" fill="#ff4d6d">[−1,2]</text>

      ${filas}

      <!-- Eje -->
      <line x1="${X0}" y1="${yBase + n * 21 + 14}" x2="${X0 + ANCHO}" y2="${yBase + n * 21 + 14}"
            stroke="var(--line)" stroke-width="1.5"/>
      ${[-1, 0, 1, 2].map(v => `
        <line x1="${px(v)}" y1="${yBase + n * 21 + 10}" x2="${px(v)}" y2="${yBase + n * 21 + 18}" stroke="var(--line)"/>
        <text x="${px(v)}" y="${yBase + n * 21 + 32}" class="viz-etq" text-anchor="middle">${v}</text>`).join('')}`;

    info.innerHTML = `
      <span>Todos <b>disjuntos</b> entre sí</span>
      <span>Todos con la <b>misma</b> medida (invariancia por traslación)</span>
      <span>Si esa medida fuese <b>c</b>: ${'∑'}c debería estar entre <b>1</b> y <b>3</b> — imposible</span>`;
  }

  dibujar();
}

function fmt(r) {
  if (r === 0) return '0';
  const signo = r < 0 ? '−' : '';
  const a = Math.abs(r);
  for (let q = 2; q <= 12; q++) {
    const p = a * q;
    if (Math.abs(p - Math.round(p)) < 1e-9) return `${signo}${Math.round(p)}/${q}`;
  }
  return signo + a.toFixed(2);
}
