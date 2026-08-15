/* ============================================================
   views/temas.js — elegir tema de mesa

   Esto era una tienda donde los temas costaban yenes. Ya no hay
   dinero que ganar, así que están todos abiertos: se elige y ya.
   Dura lo que dure la visita — al recargar se vuelve al fieltro.
   ============================================================ */

import { TEMAS, temaActual, ponerTema } from '../temas.js';
import { emitir } from '../estado.js';
import * as audio from '../audio.js';
import { toast, confeti, anuncio, chispas } from '../fx.js';

export function vistaTemas(host) {
  host.innerHTML = `
  <div class="pagina tienda">
    <header class="pg-hero">
      <div class="pg-hero-ico">🎨</div>
      <div>
        <div class="pg-kicker">Todos abiertos, todos gratis</div>
        <h1 class="pg-titulo">Temas de mesa</h1>
        <p class="pg-resumen">No cambian solo el fondo: cada uno enciende sus propios efectos en pantalla. El tema dura lo que dure la visita; al recargar la página se vuelve al fieltro.</p>
      </div>
    </header>

    <div class="tienda-temas" data-lista></div>
  </div>`;

  function pintar() {
    const activo = temaActual();
    host.querySelector('[data-lista]').innerHTML = Object.entries(TEMAS).map(([k, t]) => `
      <div class="tema-card ${k === activo ? 'activo' : ''} tengo" data-tema-card="${k}">
        <div class="tema-muestra" data-tema="${k}">
          <span class="tema-ico">${t.ico}</span>
          ${k === activo ? '<span class="tema-flag">en uso</span>' : ''}
        </div>
        <div class="tema-cuerpo">
          <b>${t.nombre}</b>
          <span class="tema-desc">${t.desc}</span>
          <span class="tema-dice">${t.dice}</span>
          ${(t.efectos || []).length
            ? `<span class="tema-fx">${t.efectos.map(f => `<i>${f}</i>`).join('')}</span>`
            : ''}
        </div>
        <button class="btn ${k === activo ? '' : 'gold'}" data-usar="${k}"
          ${k === activo ? 'disabled' : ''}>${k === activo ? 'En uso' : 'Usar'}</button>
      </div>`).join('');

    host.querySelectorAll('[data-usar]').forEach(b => {
      b.addEventListener('click', () => {
        const k = b.dataset.usar;
        if (!ponerTema(k)) return;
        const t = TEMAS[k];
        audio.caja();
        setTimeout(() => audio.campanaGorda(), 200);
        chispas(b, 10);
        if ((t.efectos || []).length >= 3) {
          confeti(50, 0.3);
          anuncio(t.nombre.toUpperCase(), t.dice);
        }
        toast(`<b>${t.nombre}</b> · ${t.dice}`, { icono: t.ico, tono: 'gold', ms: 3600 });
        emitir('tema', k);
        pintar();
      });
    });
  }

  pintar();
}
