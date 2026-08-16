/* ============================================================
   viz/cantor.js — construcción de C y de los "Cantor gordos"
   ============================================================ */

import { ctrl, svgEl } from './lienzo.js';
import * as audio from '../audio.js';

const W = 600, H = 300;
const X0 = 30, ANCHO = W - 60;

export function cantor(host) {
  const svg = svgEl(W, H);
  host.appendChild(svg);

  const info = document.createElement('div');
  info.className = 'viz-info';
  host.appendChild(info);

  let pasos = 5;
  let xi = 1 / 3;              // fracción que se borra en cada paso

  const tabs = document.createElement('div');
  tabs.className = 'viz-tabs';
  tabs.innerHTML = `
    <button class="viz-tab activa" data-xi="0.3333">Clásico · ξ = 1/3</button>
    <button class="viz-tab" data-xi="0.2">Disección ξ = 1/5</button>
    <button class="viz-tab" data-xi="gordo">Cantor gordo · m &gt; 0</button>`;
  host.appendChild(tabs);

  ctrl(host, {
    min: 1, max: 8, valor: pasos, etiqueta: 'etapas',
    alCambiar: n => { pasos = n; audio.click(); dibujar(); }
  });

  let modoGordo = false;

  tabs.querySelectorAll('.viz-tab').forEach(b => {
    b.addEventListener('click', () => {
      tabs.querySelectorAll('.viz-tab').forEach(x => x.classList.remove('activa'));
      b.classList.add('activa');
      audio.click();
      if (b.dataset.xi === 'gordo') { modoGordo = true; }
      else { modoGordo = false; xi = Number(b.dataset.xi); }
      dibujar();
    });
  });

  function dibujar() {
    const alto = 16;
    const sep = (H - 40) / Math.max(1, pasos + 1);
    let intervalos = [[0, 1]];
    const filas = [];

    for (let k = 0; k <= pasos; k++) {
      filas.push(intervalos);
      const siguiente = [];
      // En el Cantor gordo, la fracción borrada disminuye con k: ℓ_k = ξ·4^{-k}
      const fraccion = modoGordo ? 0.4 * Math.pow(0.28, k) : xi;
      for (const [a, b] of intervalos) {
        const L = b - a;
        const hueco = L * fraccion;
        const trozo = (L - hueco) / 2;
        siguiente.push([a, a + trozo], [b - trozo, b]);
      }
      intervalos = siguiente;
    }

    const px = v => X0 + v * ANCHO;

    svg.innerHTML = filas.map((fila, k) => {
      const y = 22 + k * sep;
      const medida = fila.reduce((a, [p, q]) => a + (q - p), 0);
      return `
        <g class="cantor-fila" style="animation-delay:${k * 55}ms">
          <text x="4" y="${y + alto - 4}" class="viz-etq">C<tspan baseline-shift="sub" font-size="9">${k}</tspan></text>
          <rect x="${X0}" y="${y}" width="${ANCHO}" height="${alto}" fill="rgba(255,255,255,.03)" rx="2"/>
          ${fila.map(([a, b]) => `<rect x="${px(a)}" y="${y}" width="${Math.max(0.7, (b - a) * ANCHO)}"
              height="${alto}" rx="1.5" fill="${modoGordo ? '#f2c14e' : '#00b4d8'}" opacity="${0.55 + 0.45 * (k / pasos)}"/>`).join('')}
          <text x="${W - 26}" y="${y + alto - 4}" class="viz-etq" text-anchor="end">${(medida * 100).toFixed(medida < 0.01 ? 2 : 1)}%</text>
        </g>`;
    }).join('');

    const ultima = filas[filas.length - 1];
    const medidaFinal = ultima.reduce((a, [p, q]) => a + (q - p), 0);
    const limite = modoGordo
      ? productoInfinito()
      : 0;

    info.innerHTML = `
      <span><b>${ultima.length.toLocaleString('es')}</b> intervalos</span>
      <span>longitud total <b>${(medidaFinal * 100).toFixed(2)}%</b></span>
      <span>límite: <b>${modoGordo ? (limite * 100).toFixed(1) + '%' : '0'}</b></span>`;
  }

  function productoInfinito() {
    let m = 1;
    for (let k = 0; k < 40; k++) m *= (1 - 0.4 * Math.pow(0.28, k));
    return m;
  }

  dibujar();
}
