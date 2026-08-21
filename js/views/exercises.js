/* ============================================================
   views/exercises.js — los 39 ejercicios y los 7 problemas

   Cada ejercicio se recorre en tres tramos:
     1. la escalera de mini-ejercicios (trozos del enunciado grande),
     2. la pista del libro,
     3. la solución detallada.
   Las ayudas son gratuitas, pero salen en ese orden: la solución no
   se destapa hasta haber pedido la pista. Ese candado dura lo que
   dura la página — aquí no se guarda nada de nadie.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../math.js';
import { EJERCICIOS, PROBLEMAS, DIFICULTAD, ejercicio, problema } from '../../content/ejercicios.js';
import { RUTA } from '../../content/i1.js';
import { minisDe } from '../../content/miniejercicios.js';
import { REFS, etiquetaCorta, etiquetaRef, SECCIONES } from '../../content/index.js';
import { etiquetaTema, codificar } from '../bombo.js';
import * as audio from '../audio.js';
import { toast, chispas, aro } from '../fx.js';
import { noEncontrado } from './comun.js';

function chipTema(t) {
  return `<span class="chip-tema">${etiquetaTema(t)}</span>`;
}

const ES_SECCION = /^s[1-5]$/;

/* La lista se parte en tres. Los 39 de Stein-Shakarchi no llevan `fuente`; los
   del temario de la I1 (40-45) vienen de Tao y del profesor y sí la llevan, así
   que meterlos bajo "§6 · Ejercicios" sería etiquetarlos mal. */
const DE_STEIN = EJERCICIOS.filter(e => !e.fuente);
const DE_TEMARIO = EJERCICIOS.filter(e => !!e.fuente);

/** El número que ese ejercicio tiene en el temario de la I1, si tiene alguno. */
function enElTemario(n) {
  return RUTA.find(x => x.ejs.includes(n)) || null;
}

/** Enlace a la ruleta con el bombo ya puesto en un ejercicio concreto. */
function rutaRuleta(clave) {
  return '#/ruleta?b=' + encodeURIComponent(codificar({
    m: ['esc', 'enu'], s: null, d: null, t: null, e: [clave]
  }));
}

/* ------------------------------------------------------------ lista */

export function vistaEjercicios(host) {
  const fila = (e, esProblema) => {
    const d = DIFICULTAD[e.dif];
    const clave = esProblema ? 'p' + e.n : String(e.n);
    const minis = minisDe(clave);
    const secs = (e.temas || []).filter(t => ES_SECCION.test(t)).join(' ');
    const enI1 = esProblema ? null : enElTemario(e.n);
    return `<a class="ej-fila" href="#/${esProblema ? 'pr' : 'ej'}/${e.n}"
       data-dif="${e.dif}" data-sec="${secs}">
      <span class="ej-n">${e.n}</span>
      <span class="ej-cuerpo">
        <span class="ej-titulo">${mdInline(e.titulo)}</span>
        <span class="ej-temas">
          ${enI1 ? `<span class="chip-i1" title="Ejercicio ${enI1.i} del temario de la Interrogación 1">🎯 I1 · ${enI1.i}</span>` : ''}
          ${(e.temas || []).filter(t => !ES_SECCION.test(t)).slice(0, 3).map(chipTema).join('')}
        </span>
      </span>
      ${minis.length ? `<span class="ej-minis" title="${minis.length} mini-ejercicios en la escalera">🪜 ${minis.length}</span>` : ''}
      <span class="ej-dif" style="color:${d.color}" title="${d.txt}">${d.estrellas}</span>
    </a>`;
  };

  host.innerHTML = `
  <div class="pagina">
    <header class="pg-hero">
      <div class="pg-hero-ico">✍️</div>
      <div>
        <div class="pg-kicker">Capítulo 1 · Secciones 6 y 7</div>
        <h1 class="pg-titulo">Ejercicios y problemas</h1>
        <p class="pg-resumen">Los ${DE_STEIN.length} ejercicios de §6 y los ${PROBLEMAS.length} problemas de §7 del capítulo, más los ${DE_TEMARIO.length} que añade el temario de la I1. Cada uno trae una escalera de mini-ejercicios, la pista del libro y una solución detallada paso a paso.</p>
      </div>
    </header>

    <div class="ej-resumen">
      <p class="muted">Empieza por los <b>🪜 mini-ejercicios</b>: son trozos pequeños del
        enunciado grande. Cuando los tengas, la pista y la solución completa están un clic
        más abajo. Y si prefieres que te los pregunten al azar,
        <a href="#/bombo">arma un bombo</a> y échalos a la ruleta.</p>
    </div>

    <div class="ej-filtros" data-filtros>
      <span class="filtro-etq">Sección</span>
      <button class="filtro activo" data-sec="todas">Todas</button>
      ${SECCIONES.map(s => `<button class="filtro" data-sec="${s.id}">§${s.num}</button>`).join('')}
    </div>
    <div class="ej-filtros" data-filtros>
      <span class="filtro-etq">Dificultad</span>
      <button class="filtro activo" data-dif="todas">Todas</button>
      ${[1, 2, 3, 4, 5].map(d =>
        `<button class="filtro" data-dif="${d}" title="${DIFICULTAD[d].txt}"
                 style="color:${DIFICULTAD[d].color}">${DIFICULTAD[d].estrellas}</button>`).join('')}
    </div>

    <h2 class="pg-h2">§6 · Ejercicios</h2>
    <div class="ej-lista-grande">
      ${DE_STEIN.map(e => fila(e, false)).join('')}
    </div>

    <h2 class="pg-h2">§7 · Problemas</h2>
    <div class="ej-lista-grande">
      ${PROBLEMAS.map(e => fila(e, true)).join('')}
    </div>

    <h2 class="pg-h2">🎯 Temario de la I1 · fuera de Stein–Shakarchi</h2>
    <p class="muted ej-extra-nota">Estos ${DE_TEMARIO.length} no están en el libro: los pide el
      temario de la Interrogación 1 y vienen de Tao y del propio profesor. Se numeran a
      continuación de los del capítulo para que todo lo demás —la ruleta, los enlaces, los
      escalones— siga funcionando igual. <a href="#/i1">Ver el temario completo →</a></p>
    <div class="ej-lista-grande">
      ${DE_TEMARIO.map(e => fila(e, false)).join('')}
    </div>

    <p class="muted ej-vacio" data-vacio hidden>Ningún ejercicio cumple los dos filtros a la vez.</p>
  </div>`;

  /* Los dos filtros se cruzan: la fila se ve si pasa el de sección Y el de
     dificultad. Guardarlos aparte evita el clásico de que el segundo filtro
     resucite lo que el primero había escondido. */
  let filtroSec = 'todas';
  let filtroDif = 'todas';

  function aplicar() {
    let visibles = 0;
    host.querySelectorAll('.ej-fila').forEach(f => {
      const okSec = filtroSec === 'todas' || f.dataset.sec.split(' ').includes(filtroSec);
      const okDif = filtroDif === 'todas' || f.dataset.dif === filtroDif;
      const ok = okSec && okDif;
      f.style.display = ok ? '' : 'none';
      if (ok) visibles++;
    });
    host.querySelector('[data-vacio]').hidden = visibles > 0;
  }

  host.querySelectorAll('[data-sec]').forEach(b => {
    if (!b.classList.contains('filtro')) return;
    b.addEventListener('click', () => {
      host.querySelectorAll('[data-sec].filtro').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      filtroSec = b.dataset.sec;
      audio.click();
      aplicar();
    });
  });

  host.querySelectorAll('[data-dif].filtro').forEach(b => {
    b.addEventListener('click', () => {
      host.querySelectorAll('[data-dif].filtro').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      filtroDif = b.dataset.dif;
      audio.click();
      aplicar();
    });
  });

  tipografiar([host]);
}

/* ------------------------------------------------------------ detalle */

export function vistaEjercicio(host, n, esProblema) {
  const e = esProblema ? problema(n) : ejercicio(n);
  if (!e) {
    return noEncontrado(host, {
      que: `No hay ${esProblema ? 'problema' : 'ejercicio'} ${n}`,
      sub: `El capítulo tiene ${EJERCICIOS.length} ejercicios y ${PROBLEMAS.length} problemas.`,
      volver: '#/ejercicios', volverTxt: '← Ver la lista completa'
    });
  }

  const clave = esProblema ? 'p' + e.n : String(e.n);
  const lista = esProblema ? PROBLEMAS : EJERCICIOS;
  const idx = lista.findIndex(x => x.n === e.n);
  const prefijo = esProblema ? 'pr' : 'ej';
  const d = DIFICULTAD[e.dif];
  const minis = minisDe(clave);

  const refs = (e.enunciado + ' ' + (e.pista || '') + ' ' + (e.esqueleto || []).join(' '))
    .match(/\[\[([a-z0-9.\-]+)/gi) || [];
  const refsUnicas = [...new Set(refs.map(x => x.replace('[[', '')))].filter(id => REFS.has(id));

  const filaMini = (m, i) => `
    <li class="mini" data-mini="${m.id}">
      <div class="mini-cab">
        <span class="mini-n">${i + 1}</span>
        <span class="mini-titulo">${mdInline(m.t)}</span>
      </div>
      <div class="mini-q">${md(m.q)}</div>
      <button class="btn ghost peq" data-abrir="${m.id}">Ver respuesta</button>
      <div class="mini-sol" data-sol="${m.id}" hidden>${md(m.sol)}</div>
    </li>`;

  host.innerHTML = `
  <div class="pagina estrecha ejercicio" style="--sec-color:${d.color}">
    <a class="volver" href="#/ejercicios">← Ejercicios y problemas</a>

    <header class="ej-cab">
      <div class="ej-cab-n">${esProblema ? 'Problema' : 'Ejercicio'} ${e.n}</div>
      <h1>${mdInline(e.titulo)}</h1>
      <div class="ej-cab-meta">
        <span class="ej-dif-grande" style="color:${d.color}">${d.estrellas} ${d.txt}</span>
        ${(e.temas || []).filter(t => !ES_SECCION.test(t)).map(chipTema).join('')}
      </div>
    </header>

    <div class="ej-enunciado">${md(e.enunciado)}</div>

    ${refsUnicas.length ? `<div class="ej-refs">
      <span class="muted">Usa</span>
      ${refsUnicas.map(id => `<a class="chip-ref" href="#/ref/${id}" title="${esc(etiquetaRef(id))}">${etiquetaCorta(id)}</a>`).join('')}
    </div>` : ''}

    ${minis.length ? `
    <section class="escalera plegada" data-escalera>
      <div class="escalera-cab">
        <div>
          <h2>🪜 Escalera hacia el ejercicio</h2>
          <p class="muted">Cada escalón es un trozo pequeño del enunciado de arriba. Hazlos en orden y el ejercicio grande se queda casi montado solo.</p>
        </div>
        <div class="escalera-cuenta"><b>${minis.length}</b> escalones</div>
      </div>
      <button class="btn escalera-toggle" data-desplegar aria-expanded="false">
        <span data-toggle-txt>Desplegar los ${minis.length} escalones</span>
        <span class="escalera-flecha">▾</span>
      </button>
      <div class="mini-lista-caja" data-mini-lista hidden>
        ${minis[0].ctx ? `<div class="escalera-montaje">
          <span class="montaje-etq">Montaje</span>${md(minis[0].ctx)}
        </div>` : ''}
        <ol class="mini-lista">${minis.map(filaMini).join('')}</ol>
      </div>
    </section>` : ''}

    <div class="ej-ayudas">
      <div class="ayuda" data-ayuda="pista">
        <div class="ayuda-cab">
          <span>💡 Pista del libro</span>
          <button class="btn" data-ver="pista">Pedir pista</button>
        </div>
        <div class="ayuda-cuerpo" hidden>${md(e.pista || '—')}</div>
      </div>

      <div class="ayuda" data-ayuda="sol">
        <div class="ayuda-cab">
          <span>🗝️ Solución detallada <span class="muted">(${(e.esqueleto || []).length} pasos)</span></span>
          <button class="btn" data-ver="sol" disabled title="Pide antes la pista">Ver solución detallada</button>
        </div>
        <p class="ayuda-bloqueo muted">Primero pide la pista de arriba.</p>
        <div class="ayuda-cuerpo" hidden>
          <ol class="demo-pasos">${(e.esqueleto || []).map(p => `<li>${md(p)}</li>`).join('')}</ol>
        </div>
      </div>
    </div>

    <div class="ej-acciones">
      <a class="btn gold big" href="${rutaRuleta(clave)}">
        🎲 Practicar este ${esProblema ? 'problema' : 'ejercicio'} en la ruleta
        <span class="btn-sub">${minis.length ? `sus ${minis.length} escalones y el enunciado` : 'el enunciado entero'}</span>
      </a>
    </div>

    <nav class="ej-nav">
      ${lista[idx - 1] ? `<a class="btn ghost" href="#/${prefijo}/${lista[idx - 1].n}">← ${lista[idx - 1].n}</a>` : '<span></span>'}
      <span class="muted">${idx + 1} de ${lista.length}</span>
      ${lista[idx + 1] ? `<a class="btn ghost" href="#/${prefijo}/${lista[idx + 1].n}">${lista[idx + 1].n} →</a>` : '<span></span>'}
    </nav>
  </div>`;

  /* ---------- escalera ---------- */

  // La escalera nace plegada: el enunciado se lee primero, sin spoilers debajo.
  const btnDesplegar = host.querySelector('[data-desplegar]');
  if (btnDesplegar) {
    btnDesplegar.addEventListener('click', () => {
      const seccion = host.querySelector('[data-escalera]');
      const caja = host.querySelector('[data-mini-lista]');
      const vaADesplegarse = seccion.classList.contains('plegada');
      seccion.classList.toggle('plegada', !vaADesplegarse);
      caja.hidden = !vaADesplegarse;
      btnDesplegar.setAttribute('aria-expanded', String(vaADesplegarse));
      host.querySelector('[data-toggle-txt]').textContent = vaADesplegarse
        ? 'Plegar la escalera'
        : `Desplegar los ${minis.length} escalones`;
      audio.desplegar(vaADesplegarse);
      // MathJax mide mal dentro de un display:none, así que se tipografía al abrir
      if (vaADesplegarse) tipografiar([caja]);
    });
  }

  host.querySelectorAll('[data-abrir]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cuerpo = host.querySelector(`[data-sol="${btn.dataset.abrir}"]`);
      const abierto = !cuerpo.hidden;
      cuerpo.hidden = abierto;
      btn.textContent = abierto ? 'Ver respuesta' : 'Ocultar respuesta';
      audio.voltear();
      if (!abierto) {
        cuerpo.classList.add('aparece');
        chispas(btn, 8, 'var(--mint)');
        tipografiar([cuerpo]);
      }
    });
  });

  /* ---------- pista y solución ---------- */

  host.querySelectorAll('[data-ver]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.voltear();
      btn.hidden = true;

      const bloque = btn.closest('.ayuda');
      const cuerpo = bloque.querySelector('.ayuda-cuerpo');
      cuerpo.hidden = false;
      cuerpo.classList.add('aparece');
      aro(bloque, 'var(--gold)');
      tipografiar([cuerpo]);

      if (btn.dataset.ver === 'pista') {
        // Pedida la pista, se abre el candado de la solución
        const btnSol = host.querySelector('[data-ver="sol"]');
        if (btnSol) { btnSol.disabled = false; btnSol.title = ''; }
        const aviso = host.querySelector('.ayuda-bloqueo');
        if (aviso) aviso.remove();
        toast('La solución detallada ya está desbloqueada más abajo', { icono: '🗝️', ms: 2600 });
      }
    });
  });

  tipografiar([host]);
}
