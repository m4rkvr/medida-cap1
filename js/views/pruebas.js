/* ============================================================
   views/pruebas.js — pruebas pasadas del profesor

   Dos vistas: la lista de interrogaciones y el detalle de una.

   La diferencia con los ejercicios del libro es deliberada: aquí
   NO hay escalera ni pista. Una prueba se hace como se hace una
   prueba — con el reloj, sin ayudas — y solo después se compara
   con la solución oficial. Por eso el único botón antes de la
   solución es el cronómetro, y la solución nace cerrada.
   ============================================================ */

import { S, guardar, sumarFichas, sumarXP, emitir, marcarActividad, MONEDA } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { PRUEBAS, ESTILO, prueba, unidadesDe, totalUnidades, TOTAL_UNIDADES } from '../../content/pruebas.js';
import { REFS, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import * as audio from '../audio.js';
import { toast, flotante, confeti, chispas, aro, anuncio, monedasVolando,
         destello, lluviaMonedas, marcoDorado, panelPremio } from '../fx.js';
import { revisar as revisarLogros } from '../logros.js';
import { tirarPremio, apuntar } from '../psico.js';

/* Una prueba real vale más que un escalón suelto: el pago va por puntos
   del enunciado, que es la escala que usa el profesor. */
const YEN_POR_PUNTO = 30;

function hecho(id)  { return !!S.pruebas[id]; }
function vistaSol(id) { return !!S.ayudas['sol-prueba-' + id]; }

function hechasDe(pr) {
  return pr.problemas.reduce(
    (a, p) => a + unidadesDe(p).filter(u => hecho(u.id)).length, 0);
}

function pagarConTirada(base, origen, motivo) {
  const t = tirarPremio();
  const importe = base * t.mult;
  sumarFichas(importe, motivo);
  if (t.mult > (S.stats.mejorMultiplicador || 0)) S.stats.mejorMultiplicador = t.mult;

  if (t.mult === 1) {
    flotante(`+${MONEDA.fmt(importe)}`, origen, { tam: 18 });
    return;
  }
  audio.escalaPremio();
  panelPremio({ ...t, importe, fmtImporte: n => '+' + MONEDA.fmt(n) });
  if (t.gordo) {
    setTimeout(() => {
      audio.jackpot(); audio.sirena(); lluviaMonedas(60);
      destello('rgba(242,193,78,.22)'); marcoDorado(2400);
      anuncio('PREMIO GORDO', `×10 · ${MONEDA.fmt(importe)}`);
    }, 620);
    toast(`<b>PREMIO GORDO ×10</b> · ${MONEDA.fmt(importe)}`, { icono: '🎰', tono: 'gold', ms: 4200 });
  } else if (t.casi) {
    setTimeout(() => audio.casiPremio(), 560);
  }
}

/* ------------------------------------------------------------ lista */

export function vistaPruebas(host) {
  const filas = PRUEBAS.map(pr => {
    const tot = totalUnidades(pr);
    const ok = hechasDe(pr);
    const pts = pr.problemas.reduce((a, p) => a + p.pts, 0);
    return `<a class="prueba-fila ${ok === tot ? 'completa' : ''}" href="#/prueba/${pr.id}">
      <span class="prueba-anio">${pr.anio}</span>
      <span class="prueba-cuerpo">
        <span class="prueba-titulo">${pr.titulo} · ${pr.periodo}</span>
        <span class="prueba-meta">${pr.problemas.length} problemas · ${pts} pts${
          pr.horario ? ` · ${pr.horario}` : ''}</span>
        <span class="panel-barra"><i style="width:${(ok / tot * 100).toFixed(1)}%"></i></span>
      </span>
      <span class="prueba-cuenta ${ok === tot ? 'full' : ''}">${ok}/${tot}</span>
      →
    </a>`;
  }).join('');

  const totalOK = PRUEBAS.reduce((a, pr) => a + hechasDe(pr), 0);

  host.innerHTML = `
  <div class="pagina">
    <header class="pg-hero">
      <div class="pg-hero-ico">📝</div>
      <div>
        <div class="pg-kicker">MAT2535 / 253I · Nikola Kamburov</div>
        <h1 class="pg-titulo">Pruebas pasadas</h1>
        <p class="pg-resumen">Las interrogaciones del curso, con las soluciones oficiales del profesor. Se hacen como se hace una prueba: con el reloj corriendo y sin destapar nada.</p>
      </div>
    </header>

    <div class="ej-resumen">
      <div class="panel-cab"><span>Problemas trabajados</span><b>${totalOK}/${TOTAL_UNIDADES}</b></div>
      <div class="panel-barra"><i style="width:${(totalOK / TOTAL_UNIDADES * 100).toFixed(1)}%"></i></div>
    </div>

    <div class="prueba-lista">${filas}</div>

    <section class="estilo-caja">
      <h2 class="pg-h2">🔍 Cómo resuelve el profesor</h2>
      <p class="muted">Patrones que se repiten en las dos pruebas. No son del PDF: salen de leerlas y compararlas. Escribir en su forma es la mitad de la nota.</p>
      <div class="estilo-lista">
        ${ESTILO.map(e => `
          <details class="estilo-item">
            <summary>${mdInline(e.titulo)}</summary>
            <div class="estilo-cuerpo">
              ${md(e.txt)}
              <div class="estilo-donde">
                <span class="muted">Se ve en</span>
                ${e.donde.map(d => `<code>${d}</code>`).join(' ')}
              </div>
            </div>
          </details>`).join('')}
      </div>
    </section>
  </div>`;

  tipografiar([host]);
}

/* ------------------------------------------------------------ detalle */

export function vistaPrueba(host, id) {
  const pr = prueba(id);
  if (!pr) { host.innerHTML = `<div class="pagina"><h1>Prueba no encontrada</h1></div>`; return; }

  const tot = totalUnidades(pr);
  const pts = pr.problemas.reduce((a, p) => a + p.pts, 0);

  /* Una unidad = un problema sin incisos, o un inciso. */
  const unidadHTML = (u, p, conCabecera) => {
    const ok = hecho(u.id);
    const abierta = vistaSol(u.id);
    const sols = u.soluciones || [];
    return `<div class="pb-unidad ${ok ? 'hecha' : ''}" data-unidad="${u.id}">
      ${conCabecera ? `<div class="pb-inciso-cab">
        <span class="pb-letra">${u.letra})</span>
        <span class="pb-pts">${u.pts} pts</span>
      </div>` : ''}
      <div class="pb-enunciado">${md(u.enunciado)}</div>

      <div class="pb-acciones">
        <button class="btn ${abierta ? '' : 'ghost'}" data-ver-sol="${u.id}" ${abierta ? 'hidden' : ''}>
          🗝️ Ver la solución del profesor
        </button>
        <button class="btn mint" data-marcar="${u.id}" ${ok ? 'disabled' : ''}>
          ${ok ? '✅ Trabajado' : '✅ Marcar como trabajado'}
        </button>
      </div>

      <div class="pb-sol" data-sol="${u.id}" ${abierta ? '' : 'hidden'}>
        ${sols.map(sol => `
          <div class="pb-sol-bloque">
            <div class="pb-sol-etq">
              ${sol.etq}${sol.veredicto ? ` <span class="pb-veredicto ${sol.veredicto.toLowerCase()}">${sol.veredicto}</span>` : ''}
            </div>
            <ol class="demo-pasos">${sol.pasos.map(x => `<li>${md(x)}</li>`).join('')}</ol>
            ${sol.nota ? `<aside class="pg-callout tono-ojo pb-nota">
              <div class="cal-ico">🔍</div>
              <div class="cal-cuerpo">
                <div class="cal-tit">Nota de la app, no del profesor</div>
                ${md(sol.nota)}
              </div>
            </aside>` : ''}
          </div>`).join('')}
      </div>
    </div>`;
  };

  const problemas = pr.problemas.map(p => {
    const refs = (p.usa || []).filter(x => REFS.has(x));
    const partes = p.partes && p.partes.length;
    return `<article class="pb-problema" id="${p.id}">
      <header class="pb-cab">
        <div>
          <div class="pb-n">Problema ${p.n} <span class="pb-pts-grande">${p.pts} pts</span></div>
          <h2>${mdInline(p.titulo)}</h2>
        </div>
      </header>

      ${refs.length ? `<div class="ej-refs">
        <span class="muted">Se apoya en</span>
        ${refs.map(x => `<a class="chip-ref" href="#/ref/${x}" title="${etiquetaRef(x)}">${etiquetaCorta(x)}</a>`).join('')}
      </div>` : ''}

      ${partes ? `<div class="pb-preambulo">${md(p.enunciado)}</div>` : ''}
      ${partes
        ? p.partes.map(u => unidadHTML(u, p, true)).join('')
        : unidadHTML(p, p, false)}
    </article>`;
  }).join('');

  host.innerHTML = `
  <div class="pagina estrecha prueba">
    <a class="volver" href="#/pruebas">← Pruebas pasadas</a>

    <header class="pb-hero">
      <div class="pb-hero-etq">${pr.titulo} · ${pr.periodo}</div>
      <h1>${pr.fecha}${pr.horario ? ` · ${pr.horario}` : ''}</h1>
      <div class="pb-hero-meta">
        <span>Profesor: <b>${pr.profesor}</b></span>
        <span>Ayudante: ${pr.ayudante}</span>
        <span>${pr.problemas.length} problemas · ${pts} pts</span>
      </div>
      <div class="panel-barra doble"><i data-barra style="width:${(hechasDe(pr) / tot * 100).toFixed(1)}%"></i></div>
      <div class="pb-progreso"><b data-cuenta>${hechasDe(pr)}</b> de ${tot} trabajados</div>
    </header>

    <div class="pb-crono" data-crono>
      <div class="crono-cara">
        <span class="crono-tiempo" data-tiempo>00:00</span>
        <span class="crono-etq">tiempo en esta prueba</span>
      </div>
      <button class="btn gold" data-crono-btn>⏱️ Empezar</button>
    </div>

    <div class="pb-problemas">${problemas}</div>
  </div>`;

  /* ---------------- cronómetro ---------------- */

  let desde = 0, tic = null;
  const tiempoEl = host.querySelector('[data-tiempo]');
  const cronoBtn = host.querySelector('[data-crono-btn]');

  const pinta = () => {
    const s = Math.floor((Date.now() - desde) / 1000);
    tiempoEl.textContent =
      String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };

  cronoBtn.addEventListener('click', () => {
    audio.click();
    if (tic) {
      clearInterval(tic); tic = null;
      cronoBtn.textContent = '⏱️ Seguir';
      host.querySelector('[data-crono]').classList.remove('corriendo');
    } else {
      desde = Date.now() - (tiempoEl.textContent.split(':').reduce((m, x) => m * 60 + +x, 0) * 1000);
      tic = setInterval(pinta, 1000);
      cronoBtn.textContent = '⏸️ Pausar';
      host.querySelector('[data-crono]').classList.add('corriendo');
      pinta();
    }
  });

  // El reloj no puede sobrevivir a la vista
  const obs = new MutationObserver(() => {
    if (!document.body.contains(tiempoEl)) { clearInterval(tic); obs.disconnect(); }
  });
  obs.observe(document.getElementById('view'), { childList: true });

  /* ---------------- soluciones ---------------- */

  host.querySelectorAll('[data-ver-sol]').forEach(btn => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.verSol;
      S.ayudas['sol-prueba-' + uid] = true;
      guardar();
      audio.voltear();
      btn.hidden = true;
      const caja = host.querySelector(`[data-sol="${uid}"]`);
      caja.hidden = false;
      caja.classList.add('aparece');
      tipografiar([caja]);
    });
  });

  /* ---------------- marcar como trabajado ---------------- */

  host.querySelectorAll('[data-marcar]').forEach(btn => {
    btn.addEventListener('click', () => {
      const uid = btn.dataset.marcar;
      if (hecho(uid)) return;

      // El pago va por puntos, y solo la primera vez (ver store.marcarEscalon)
      const u = pr.problemas.flatMap(p => unidadesDe(p)).find(x => x.id === uid);
      const puntos = (u && u.pts) || 10;
      const nuevo = !S.pagados['prueba:' + uid];

      S.pruebas[uid] = Date.now();
      S.pagados['prueba:' + uid] = true;
      guardar();

      btn.disabled = true;
      btn.textContent = '✅ Trabajado';
      host.querySelector(`[data-unidad="${uid}"]`).classList.add('hecha');
      audio.caja();
      chispas(btn, 12, 'var(--mint)');
      aro(btn, 'var(--mint)');

      if (nuevo) {
        const sinAyuda = !vistaSol(uid);
        pagarConTirada(puntos * YEN_POR_PUNTO * (sinAyuda ? 2 : 1), btn, 'prueba');
        sumarXP(puntos * 2);
        monedasVolando(btn, 10);
        apuntar('ejercicios');
        marcarActividad();
        if (sinAyuda) {
          toast(`<b>Sin mirar la solución</b> · ${puntos} pts de ${pr.titulo} ${pr.anio}`,
                { icono: '🏆', tono: 'gold' });
        }
      }

      const ok = hechasDe(pr);
      host.querySelector('[data-cuenta]').textContent = ok;
      host.querySelector('[data-barra]').style.width = (ok / tot * 100).toFixed(1) + '%';
      if (ok === tot) {
        confeti(50, 0.35);
        audio.aplauso(1.6);
        audio.campanaGorda();
        anuncio('PRUEBA COMPLETA', `${pr.titulo} · ${pr.periodo}`, { tono: 'mint' });
      }
      emitir('progreso');
      revisarLogros();
    });
  });

  tipografiar([host]);
}
