/* ============================================================
   views/trucos.js — el recetario

   La lista, para hojear y buscar, agrupada por familia. Practicarlos
   tipo tarjeta ya no vive aquí: los trucos son uno de los cinco
   materiales de la ruleta, y allí se mezclan con todo lo demás.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../math.js';
import { TRUCOS, FAMILIAS, TOTAL_TRUCOS } from '../../content/trucos.js';
import { ejercicio, problema } from '../../content/ejercicios.js';
import { codificar } from '../bombo.js';
import * as audio from '../audio.js';

/** La ruleta con el bombo puesto solo en los trucos. */
function rutaRuleta() {
  return '#/ruleta?b=' + encodeURIComponent(codificar({
    m: ['tru'], s: null, d: null, t: null, e: null
  }));
}

/** Enlace al ejercicio donde aparece el truco. */
function chipDonde(k) {
  const esP = k.startsWith('p');
  const n = Number(esP ? k.slice(1) : k);
  const e = esP ? problema(n) : ejercicio(n);
  if (!e) return '';
  return `<a class="truco-donde" href="#/${esP ? 'pr' : 'ej'}/${n}"
    title="${esc(e.titulo)}">${esP ? 'P' : 'E'}${n}</a>`;
}

/* ------------------------------------------------------------ vista */

export function vistaTrucos(host) {
  let fam = 'todas';

  const lista = () => fam === 'todas' ? TRUCOS : TRUCOS.filter(t => t.fam === fam);

  const ficha = t => {
    const f = FAMILIAS[t.fam];
    return `
    <article class="truco" data-truco="${t.id}" style="--tc:${f.color}">
      <header class="truco-cab">
        <span class="truco-fam">${f.ico}</span>
        <h3>${mdInline(t.nombre)}</h3>
      </header>

      <div class="truco-cuando">
        <span class="truco-etq">Cuándo</span>
        ${md(t.cuando)}
      </div>

      <button class="btn ghost peq" data-abrir="${t.id}">Ver el procedimiento</button>

      <div class="truco-cuerpo" data-cuerpo="${t.id}" hidden>
        <ol class="truco-pasos">${t.pasos.map(p => `<li>${md(p)}</li>`).join('')}</ol>
        ${t.ojo ? `<div class="truco-ojo"><span>Ojo</span>${md(t.ojo)}</div>` : ''}
        ${(t.donde || []).length ? `<div class="truco-dondes">
          <span class="muted">Aparece en</span>${t.donde.map(chipDonde).join('')}
        </div>` : ''}
      </div>
    </article>`;
  };

  host.innerHTML = `
  <div class="pagina trucos">
    <header class="pg-hero">
      <div class="pg-hero-ico">🧰</div>
      <div>
        <div class="pg-kicker">Recetario · ${TOTAL_TRUCOS} movimientos</div>
        <h1 class="pg-titulo">Trucos y herramientas</h1>
        <p class="pg-resumen">No son teoremas: son los movimientos que se repiten en los ejercicios. Delante, cuándo se usa cada uno; detrás, el procedimiento y la trampa clásica.</p>
      </div>
    </header>

    <div class="tr-barra">
      <div class="tr-cuenta">
        <b>${TOTAL_TRUCOS}</b> trucos en ${Object.keys(FAMILIAS).length} familias
      </div>
      <a class="btn gold" href="${rutaRuleta()}">🎴 Que la ruleta me los pregunte</a>
    </div>

    <div class="ej-filtros">
      <button class="filtro ${fam === 'todas' ? 'activo' : ''}" data-fam="todas">Todas</button>
      ${Object.entries(FAMILIAS).map(([k, f]) =>
        `<button class="filtro ${fam === k ? 'activo' : ''}" data-fam="${k}">${f.ico} ${f.nombre}</button>`
      ).join('')}
    </div>

    <div class="truco-lista" data-lista>${lista().map(ficha).join('')}</div>
  </div>`;

  function enlazar() {
    host.querySelectorAll('[data-abrir]').forEach(b => {
      b.addEventListener('click', () => {
        const cuerpo = host.querySelector(`[data-cuerpo="${b.dataset.abrir}"]`);
        const abierto = !cuerpo.hidden;
        cuerpo.hidden = abierto;
        b.textContent = abierto ? 'Ver el procedimiento' : 'Ocultar';
        audio.desplegar(!abierto);
        if (!abierto) { cuerpo.classList.add('aparece'); tipografiar([cuerpo]); }
      });
    });
  }

  host.querySelectorAll('[data-fam]').forEach(b => {
    b.addEventListener('click', () => {
      host.querySelectorAll('[data-fam]').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      fam = b.dataset.fam;
      audio.click();
      host.querySelector('[data-lista]').innerHTML = lista().map(ficha).join('');
      enlazar();
      tipografiar([host.querySelector('[data-lista]')]);
    });
  });

  enlazar();
  tipografiar([host]);
}
