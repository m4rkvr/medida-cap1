/* ============================================================
   views/bombo.js — armar el bombo

   Aquí se elige QUÉ entra en la ruleta: qué material, de qué
   secciones, de qué dificultad, de qué tema y —lo importante— qué
   ejercicios concretos. El recuento se recalcula a cada clic.

   La selección no se guarda en ningún sitio: se escribe en la URL.
   Eso la hace sobrevivir a una recarga y, sobre todo, compartible:
   se puede pasar el enlace de "el bombo de la interrogación 1".
   ============================================================ */

import { tipografiar } from '../math.js';
import {
  MATERIALES, CLAVES_MATERIAL, CLAVES_EJ, TOTALES, TEMAS_DISPONIBLES,
  PRESETS, filtrar, contarPorMaterial, codificar, decodificar, selTodo,
  etiquetaTema, duenoDe
} from '../bombo.js';
import { SECCIONES } from '../../content/index.js';
import { DIFICULTAD } from '../../content/ejercicios.js';
import * as audio from '../audio.js';
import { toast, contarHasta, pulsar } from '../fx.js';
import { navegar } from '../router.js';

const DIFS = [1, 2, 3, 4, 5];

/**
 * Los filtros trabajan con `null` = "todo" y con arrays para "solo esto".
 * Marcar y desmarcar un valor tiene que pasar por aquí para que el paso de
 * `null` a lista concreta (y la vuelta) no se haga a mano en cada sitio.
 */
function alternar(sel, campo, valor, universo) {
  const actual = sel[campo] === null ? universo.slice() : sel[campo].slice();
  const i = actual.findIndex(x => String(x) === String(valor));
  if (i >= 0) actual.splice(i, 1);
  else actual.push(valor);
  // Volver a tenerlo todo marcado es lo mismo que no filtrar: se guarda `null`
  // para que la URL quede corta y para que el contenido nuevo entre solo.
  sel[campo] = actual.length === universo.length ? null : actual;
  return sel;
}

function marcado(sel, campo, valor) {
  return sel[campo] === null || sel[campo].some(x => String(x) === String(valor));
}

export function vistaBombo(host, codigo) {
  let sel = decodificar(codigo);

  const UNIVERSOS = {
    m: CLAVES_MATERIAL,
    s: SECCIONES.map(s => s.id),
    d: DIFS,
    t: TEMAS_DISPONIBLES,
    e: CLAVES_EJ
  };

  host.innerHTML = `
  <div class="pagina bombo">
    <header class="pg-hero">
      <div class="pg-hero-ico">🎛️</div>
      <div>
        <div class="pg-kicker">La ruleta juega con lo que le pongas</div>
        <h1 class="pg-titulo">Qué entra en el bombo</h1>
        <p class="pg-resumen">Elige el material, acota por sección, dificultad o tema, y marca los ejercicios que quieras practicar. Tu selección viaja en el enlace de esta página: cópialo y quien lo abra verá exactamente este bombo.</p>
      </div>
    </header>

    <div class="bo-cuerpo" data-cuerpo></div>

    <div class="bo-barra">
      <div class="bo-total">
        <b data-total>0</b><span>cartas en el bombo</span>
        <em data-desglose></em>
      </div>
      <div class="bo-barra-btns">
        <button class="btn ghost" data-enlace>🔗 Copiar enlace</button>
        <button class="btn gold big" data-jugar>🎲 A la ruleta</button>
      </div>
    </div>
  </div>`;

  const cuerpo = host.querySelector('[data-cuerpo]');

  /* ------------------------------------------------------------ pintar */

  function grupoChips(campo, items) {
    return items.map(it => `
      <button class="bo-chip ${marcado(sel, campo, it.v) ? 'on' : ''}"
              data-campo="${campo}" data-valor="${it.v}"
              ${it.title ? `title="${it.title}"` : ''}
              style="${it.color ? `--bc:${it.color}` : ''}">
        ${it.txt}${it.n !== undefined ? `<span class="bo-n">${it.n}</span>` : ''}
      </button>`).join('');
  }

  function pintar() {
    cuerpo.innerHTML = `
    <section class="bo-seccion destacada">
      <div class="bo-cab">
        <h2>Material</h2>
        <p class="muted">Lo primero y lo que más manda. Cada tipo pregunta de una forma distinta.</p>
      </div>
      <div class="bo-chips grandes">
        ${grupoChips('m', CLAVES_MATERIAL.map(k => ({
          v: k, txt: `${MATERIALES[k].ico} ${MATERIALES[k].nombre}`,
          n: TOTALES[k], title: MATERIALES[k].ayuda
        })))}
      </div>
    </section>

    <section class="bo-seccion">
      <div class="bo-cab">
        <h2>Sección del capítulo</h2>
      </div>
      <div class="bo-chips">
        ${grupoChips('s', SECCIONES.map(s => ({
          v: s.id, txt: `${s.ico} §${s.num} ${s.titulo}`, color: s.color
        })))}
      </div>
    </section>

    <section class="bo-seccion">
      <div class="bo-cab">
        <h2>Dificultad</h2>
      </div>
      <div class="bo-chips">
        ${grupoChips('d', DIFS.map(d => ({
          v: d, txt: DIFICULTAD[d].estrellas, color: DIFICULTAD[d].color,
          title: DIFICULTAD[d].txt
        })))}
      </div>
    </section>

    <section class="bo-seccion">
      <div class="bo-cab">
        <h2>Tema</h2>
        <button class="bo-mini" data-todos="t">Todos</button>
        <button class="bo-mini" data-ninguno="t">Ninguno</button>
      </div>
      <div class="bo-chips menudos">
        ${grupoChips('t', TEMAS_DISPONIBLES.map(t => ({ v: t, txt: etiquetaTema(t) })))}
      </div>
    </section>

    <section class="bo-seccion">
      <div class="bo-cab">
        <h2>Ejercicios y problemas</h2>
        <button class="bo-mini" data-todos="e">Todos</button>
        <button class="bo-mini" data-ninguno="e">Ninguno</button>
        <button class="bo-mini" data-invertir="e">Invertir</button>
      </div>
      <div class="bo-rejilla">
        ${CLAVES_EJ.map(k => {
          const d = duenoDe(k);
          const dif = d.e ? DIFICULTAD[d.e.dif] : null;
          return `<button class="bo-num ${marcado(sel, 'e', k) ? 'on' : ''} ${d.esProblema ? 'prob' : ''}"
            data-campo="e" data-valor="${k}"
            style="${dif ? `--bc:${dif.color}` : ''}"
            title="${d.e ? String(d.e.titulo).replace(/[$*`_[\]"]/g, '') : k}">
            ${d.esProblema ? 'P' : ''}${d.n}
          </button>`;
        }).join('')}
      </div>
      <p class="muted bo-nota">
        Los filtros de sección, dificultad, tema y ejercicio solo afectan al material
        que tiene ese dato. Un truco no tiene dificultad, así que filtrar por estrellas
        no lo saca del bombo: para quitar los trucos, desmárcalos arriba.
      </p>
    </section>

    <section class="bo-seccion">
      <div class="bo-cab"><h2>Atajos</h2></div>
      <div class="bo-chips">
        ${PRESETS.map(p => `<button class="filtro" data-preset="${p.id}">${p.txt}</button>`).join('')}
      </div>
    </section>`;

    enlazar();
    pintarTotal();
  }

  /* El contador no salta: sube o baja cifra a cifra, y suena mientras lo hace.
     Es la única recompensa que queda en toda la app y es honesta — no celebra
     un logro, celebra que acabas de decidir cuánto vas a practicar. */
  let ultimoTotal = null;

  function pintarTotal() {
    const mazo = filtrar(sel);
    const c = contarPorMaterial(mazo);
    const cel = host.querySelector('[data-total]');

    if (ultimoTotal === null || ultimoTotal === mazo.length) {
      cel.textContent = mazo.length;
    } else {
      contarHasta(cel, ultimoTotal, mazo.length, { ms: 420 });
      if (mazo.length > ultimoTotal) audio.contando(8, 420);
      pulsar(host.querySelector('.bo-total'));
    }
    ultimoTotal = mazo.length;

    host.querySelector('[data-desglose]').innerHTML = mazo.length
      ? CLAVES_MATERIAL.filter(k => c[k] > 0)
          .map(k => `${MATERIALES[k].ico} ${c[k]}`).join(' · ')
      : 'nada pasa los filtros que hay puestos';
    host.querySelector('[data-jugar]').disabled = mazo.length === 0;
    host.querySelector('.bo-barra').classList.toggle('vacio', mazo.length === 0);
  }

  /** Deja la URL contando la selección, sin llenar el historial de pasos. */
  function sincronizarURL() {
    const txt = codificar(sel);
    const h = '#/bombo' + (txt ? '?b=' + encodeURIComponent(txt) : '');
    history.replaceState(null, '', h);
  }

  /* ------------------------------------------------------------ eventos */

  function enlazar() {
    cuerpo.querySelectorAll('[data-campo]').forEach(b => {
      b.addEventListener('click', () => {
        const campo = b.dataset.campo;
        alternar(sel, campo, b.dataset.valor, UNIVERSOS[campo]);
        b.classList.toggle('on', marcado(sel, campo, b.dataset.valor));
        // Al pasar de "todo" a una lista concreta, el resto de chips del grupo
        // cambian de estado a la vez: hay que repintarlos todos, no solo este.
        cuerpo.querySelectorAll(`[data-campo="${campo}"]`).forEach(otro => {
          otro.classList.toggle('on', marcado(sel, campo, otro.dataset.valor));
        });
        if (marcado(sel, campo, b.dataset.valor)) audio.marcar();
        else audio.desmarcar();
        pintarTotal();
        sincronizarURL();
      });
    });

    cuerpo.querySelectorAll('[data-todos]').forEach(b => {
      b.addEventListener('click', () => {
        sel[b.dataset.todos] = null;
        audio.click();
        pintar();
        sincronizarURL();
      });
    });

    cuerpo.querySelectorAll('[data-ninguno]').forEach(b => {
      b.addEventListener('click', () => {
        sel[b.dataset.ninguno] = [];
        audio.desmarcar();
        pintar();
        sincronizarURL();
      });
    });

    cuerpo.querySelectorAll('[data-invertir]').forEach(b => {
      b.addEventListener('click', () => {
        const campo = b.dataset.invertir;
        const uni = UNIVERSOS[campo];
        const dentro = sel[campo] === null ? uni.slice() : sel[campo];
        const fuera = uni.filter(x => !dentro.some(y => String(y) === String(x)));
        sel[campo] = fuera.length === uni.length ? null : fuera;
        audio.click();
        pintar();
        sincronizarURL();
      });
    });

    cuerpo.querySelectorAll('[data-preset]').forEach(b => {
      b.addEventListener('click', () => {
        const p = PRESETS.find(x => x.id === b.dataset.preset);
        if (!p) return;
        sel = p.sel();
        audio.caja();
        audio.pilaFichas(5);
        pintar();
        sincronizarURL();
      });
    });
  }

  host.querySelector('[data-jugar]').addEventListener('click', () => {
    const txt = codificar(sel);
    navegar('/ruleta' + (txt ? '?b=' + encodeURIComponent(txt) : ''));
  });

  host.querySelector('[data-enlace]').addEventListener('click', () => {
    const txt = codificar(sel);
    const url = location.origin + location.pathname +
      '#/ruleta' + (txt ? '?b=' + encodeURIComponent(txt) : '');
    if (navigator.clipboard) navigator.clipboard.writeText(url);
    audio.caja();
    toast('Enlace copiado · lleva este bombo dentro', { icono: '🔗', tono: 'gold', ms: 3200 });
  });

  pintar();
  tipografiar([host]);
}
