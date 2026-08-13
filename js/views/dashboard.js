/* ============================================================
   views/dashboard.js — "Mi progreso": lectura del capítulo +
   avance en ejercicios y problemas. Es la portada de la app.
   ============================================================ */

import { S, MONEDA } from '../store.js';
import { notaActual, fmt as fmtNota, logro, hechos, colorNota } from '../nota.js';
import { mdInline, tipografiar } from '../math.js';
import { SECCIONES } from '../../content/index.js';
import { EJERCICIOS, PROBLEMAS } from '../../content/ejercicios.js';
import { MINIS, minisDe, TOTAL_MINIS } from '../../content/miniejercicios.js';
import {
  activo as psicoActivo, bonoPendiente, importeBono, cobrarBono,
  misionesDeHoy, cobrarMision, aMedias, faltanParaGordo
} from '../psico.js';
import * as audio from '../audio.js';
import { toast, lluviaMonedas, confeti, destello, anuncio, chispas } from '../fx.js';
import { ejercicio, problema } from '../../content/ejercicios.js';

function anillo(pct, tam = 54, grosor = 5, color = 'var(--mint)') {
  const rr = (tam - grosor) / 2;
  const c = 2 * Math.PI * rr;
  const lleno = Math.max(0, Math.min(1, pct)) * c;
  return `<svg class="anillo" viewBox="0 0 ${tam} ${tam}" width="${tam}" height="${tam}">
    <circle cx="${tam / 2}" cy="${tam / 2}" r="${rr}" fill="none" stroke="var(--surface-3)" stroke-width="${grosor}"/>
    <circle cx="${tam / 2}" cy="${tam / 2}" r="${rr}" fill="none" stroke="${color}" stroke-width="${grosor}"
      stroke-linecap="round" stroke-dasharray="${lleno.toFixed(1)} ${c.toFixed(1)}"
      transform="rotate(-90 ${tam / 2} ${tam / 2})"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central"
      font-size="${tam * 0.28}" font-weight="700" fill="var(--text-2)">${Math.round(pct * 100)}</text>
  </svg>`;
}

function pct(a, b) { return b ? a / b : 0; }

/** Cuenta cuántos mini-ejercicios de una clave están hechos. */
function minisHechos(clave) {
  return minisDe(clave).filter(m => S.minis[m.id]).length;
}

export function vistaInicio(host) {
  /* ---------- lectura ---------- */
  const leidas = SECCIONES.filter(s => S.leidas[s.id]).length;
  const pLectura = pct(leidas, SECCIONES.length);
  const siguienteSec = SECCIONES.find(s => !S.leidas[s.id]);

  /* ---------- práctica ---------- */
  const estado = (e, esP) => S.ejercicios[(esP ? 'p' : '') + e.n] || 'pendiente';
  const cuenta = (lista, esP, v) => lista.filter(e => estado(e, esP) === v).length;

  const ejResueltos = cuenta(EJERCICIOS, false, 'resuelto');
  const prResueltos = cuenta(PROBLEMAS, true, 'resuelto');
  const ejIntentados = cuenta(EJERCICIOS, false, 'intentado');
  const prIntentados = cuenta(PROBLEMAS, true, 'intentado');

  const totalEj = EJERCICIOS.length + PROBLEMAS.length;
  const resueltos = ejResueltos + prResueltos;
  const intentados = ejIntentados + prIntentados;
  const pPractica = pct(resueltos, totalEj);

  const minisOK = Object.values(S.minis).filter(Boolean).length;
  const pMinis = pct(minisOK, TOTAL_MINIS);

  const siguienteEj =
    EJERCICIOS.find(e => estado(e, false) === 'intentado') ||
    EJERCICIOS.find(e => estado(e, false) === 'pendiente');

  /* ---------- render ---------- */
  const filaSeccion = s => {
    const leida = !!S.leidas[s.id];
    return `<a class="prog-fila ${leida ? 'ok' : ''}" href="#/s/${s.id}" style="--sc:${s.color}">
      <span class="prog-ico">${s.ico}</span>
      <span class="prog-cuerpo">
        <span class="prog-titulo">§${s.num} · ${s.titulo}</span>
        <span class="prog-sub">${mdInline(s.resumen)}</span>
      </span>
      <span class="prog-marca">${leida ? '✅' : '○'}</span>
    </a>`;
  };

  const barraPractica = (etiqueta, hechos, intent, total) => `
    <div class="prog-linea">
      <div class="prog-linea-cab"><span>${etiqueta}</span><b>${hechos}/${total}</b></div>
      <div class="panel-barra doble">
        <i class="hecho" style="width:${(pct(hechos, total) * 100).toFixed(1)}%"></i>
        <i class="intento" style="width:${(pct(intent, total) * 100).toFixed(1)}%"></i>
      </div>
    </div>`;

  host.innerHTML = `
  <div class="pagina progreso">

    <header class="pg-hero">
      <div class="pg-hero-ico">📈</div>
      <div>
        <div class="pg-kicker">Stein &amp; Shakarchi · Real Analysis</div>
        <h1 class="pg-titulo">Capítulo 1 · La medida de Lebesgue</h1>
        <p class="pg-resumen">Dónde vas con la lectura de la teoría y con los ejercicios y problemas del capítulo.</p>
      </div>
    </header>

    <a class="nt-tira" href="#/nota" style="--nc:${colorNota(notaActual())}">
      <div class="nt-tira-num">${fmtNota(notaActual())}</div>
      <div class="nt-tira-txt">
        <b>Tu nota ahora mismo</b>
        <span>${Math.round(logro(hechos()) * 100)} % de logro · pulsa para simular qué pasaría si resolvieras más</span>
      </div>
      <div class="nt-tira-cartera">${MONEDA.fmt(S.fichas)}</div>
    </a>

    <section class="hoy" data-hoy></section>

    <section class="prog-tarjetas">
      <div class="prog-tarjeta">
        <div class="prog-tarjeta-cab">
          ${anillo(pLectura, 62, 6, 'var(--blue)')}
          <div>
            <h2>Lectura del capítulo</h2>
            <p class="muted">${leidas} de ${SECCIONES.length} secciones marcadas como leídas</p>
          </div>
        </div>
        <div class="prog-lista">${SECCIONES.map(filaSeccion).join('')}</div>
        ${siguienteSec
          ? `<a class="btn gold ancho" href="#/s/${siguienteSec.id}">Seguir por §${siguienteSec.num} · ${siguienteSec.titulo} →</a>`
          : `<div class="prog-remate">📖 Capítulo leído entero.</div>`}
      </div>

      <div class="prog-tarjeta">
        <div class="prog-tarjeta-cab">
          ${anillo(pPractica, 62, 6, 'var(--mint)')}
          <div>
            <h2>Ejercicios y problemas</h2>
            <p class="muted">${resueltos} resueltos${intentados ? ` · ${intentados} en marcha` : ''} de ${totalEj}</p>
          </div>
        </div>

        <div class="prog-barras">
          ${barraPractica('§6 · Ejercicios', ejResueltos, ejResueltos + ejIntentados, EJERCICIOS.length)}
          ${barraPractica('§7 · Problemas', prResueltos, prResueltos + prIntentados, PROBLEMAS.length)}
          ${barraPractica('Mini-ejercicios de calentamiento', minisOK, minisOK, TOTAL_MINIS)}
        </div>

        <p class="muted prog-nota">
          Cada ejercicio trae una <b>escalera de mini-ejercicios</b>: trozos pequeños del enunciado grande
          que, encadenados, te dejan a un paso de la solución completa.
        </p>

        ${siguienteEj
          ? `<a class="btn gold ancho" href="#/ej/${siguienteEj.n}">
               ${estado(siguienteEj, false) === 'intentado' ? 'Retomar' : 'Empezar por'} el ejercicio ${siguienteEj.n}
               <span class="btn-sub">${minisHechos(String(siguienteEj.n))}/${minisDe(String(siguienteEj.n)).length} escalones hechos</span>
             </a>`
          : `<a class="btn gold ancho" href="#/ejercicios">Ver la lista completa →</a>`}
      </div>
    </section>

    <section class="prog-atajos">
      <a class="panel" href="#/ejercicios">
        <div class="panel-cab"><span>✍️ Lista de ejercicios y problemas</span><b>${resueltos}/${totalEj}</b></div>
        <p class="muted">Los 39 ejercicios de §6 y los 7 problemas de §7, filtrables por estado.</p>
      </a>
      <a class="panel" href="#/mapa">
        <div class="panel-cab"><span>🗺️ Mapa del capítulo</span><b>${
          SECCIONES.reduce((a, s) => a + s.bloques.filter(b => b.t === 'thm').length, 0)
        }</b></div>
        <p class="muted">Quién se apoya en quién: el grafo de dependencias entre los resultados.</p>
      </a>
    </section>

  </div>`;

  pintarHoy(host);
  tipografiar([host]);
}

/* ============================================================
   Panel "Hoy": bono diario, misiones y asuntos a medias.
   Es la capa de enganche; ver js/psico.js.
   ============================================================ */

function nombreDe(k) {
  const esP = k.startsWith('p');
  const n = Number(esP ? k.slice(1) : k);
  const e = esP ? problema(n) : ejercicio(n);
  return { ruta: `#/${esP ? 'pr' : 'ej'}/${n}`, etq: `${esP ? 'Problema' : 'Ejercicio'} ${n}`,
           titulo: e ? e.titulo : '' };
}

function pintarHoy(host) {
  const caja = host.querySelector('[data-hoy]');
  if (!caja) return;
  if (!psicoActivo()) { caja.hidden = true; return; }

  const misiones = misionesDeHoy();
  const medias = aMedias(MINIS, minisDe);
  const gordo = faltanParaGordo();

  caja.innerHTML = `
    <div class="hoy-cab">
      <h2 class="ini-h2">Hoy</h2>
      <span class="hoy-pity" title="Acciones que faltan para el premio gordo garantizado">
        🎰 gordo garantizado en <b>${gordo}</b>
      </span>
    </div>

    <div class="hoy-grid">
      ${bonoPendiente() ? `
        <button class="hoy-bono" data-bono>
          <span class="hoy-bono-ico">🎁</span>
          <span class="hoy-bono-txt">
            <b>Bono de hoy</b>
            <span>${MONEDA.fmt(importeBono())} por aparecer. Sube cada día seguido.</span>
          </span>
          <span class="hoy-bono-btn">Cobrar</span>
        </button>` : `
        <div class="hoy-bono cobrado">
          <span class="hoy-bono-ico">✅</span>
          <span class="hoy-bono-txt"><b>Bono cobrado</b><span>Vuelve mañana y sube la escalera.</span></span>
        </div>`}

      <div class="hoy-misiones">
        ${misiones.map(m => `
          <div class="mision ${m.lista ? 'lista' : ''} ${m.cobrada ? 'cobrada' : ''}">
            <span class="mision-ico">${m.ico}</span>
            <span class="mision-cuerpo">
              <b>${m.texto}</b>
              <span class="panel-barra"><i style="width:${(m.hecho / m.meta * 100).toFixed(0)}%"></i></span>
              <em>${m.hecho}/${m.meta}${m.regalo ? ` · ${m.regalo} de regalo` : ''}</em>
            </span>
            ${m.cobrada
              ? '<span class="mision-ok">✅</span>'
              : m.lista
                ? `<button class="btn gold peq" data-mision="${m.id}">${MONEDA.fmt(m.premio)}</button>`
                : `<span class="mision-premio">${MONEDA.fmt(m.premio)}</span>`}
          </div>`).join('')}
      </div>
    </div>

    ${medias.length ? `
      <div class="hoy-medias">
        <div class="hoy-medias-cab">🧩 A medias <span class="muted">— cerrar lo empezado cuesta poco</span></div>
        ${medias.map(x => {
          const d = nombreDe(x.k);
          return `<a class="media-fila" href="${d.ruta}">
            <span class="media-etq">${d.etq}</span>
            <span class="media-titulo">${mdInline(d.titulo)}</span>
            <span class="media-faltan">falta${x.faltan === 1 ? '' : 'n'} <b>${x.faltan}</b></span>
          </a>`;
        }).join('')}
      </div>` : ''}`;

  const bono = caja.querySelector('[data-bono]');
  if (bono) {
    bono.addEventListener('click', () => {
      const r = cobrarBono();
      if (!r) return;
      audio.bonoDiario();
      anuncio(`DÍA ${r.dias}`, `bono de ${MONEDA.fmt(r.importe)}`);
      lluviaMonedas(40);
      destello('rgba(242,193,78,.18)');
      toast(`<b>Bono día ${r.dias}</b> · +${MONEDA.fmt(r.importe)}`, { icono: '🎁', tono: 'gold' });
      pintarHoy(host);
    });
  }

  caja.querySelectorAll('[data-mision]').forEach(b => {
    b.addEventListener('click', () => {
      const premio = cobrarMision(b.dataset.mision);
      if (!premio) return;
      audio.mision();
      audio.campanaGorda();
      confeti(35, 0.3);
      chispas(b, 10);
      toast(`Misión cumplida · +${MONEDA.fmt(premio)}`, { icono: '🏁', tono: 'gold' });
      pintarHoy(host);
    });
  });

  tipografiar([caja]);
}
