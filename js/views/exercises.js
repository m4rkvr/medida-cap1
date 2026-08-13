/* ============================================================
   views/exercises.js — entrenador de los 39 ejercicios + 7 problemas

   Cada ejercicio se recorre en tres tramos:
     1. la escalera de mini-ejercicios (trozos del enunciado grande),
     2. la pista del libro,
     3. la solución detallada.
   Las ayudas son gratuitas, pero salen en ese orden: la solución no se
   destapa hasta haber pedido la pista.
   ============================================================ */

import { S, guardar, sumarFichas, sumarXP, emitir, marcarActividad,
         marcarEscalon, desmarcarEscalon, MONEDA } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { EJERCICIOS, PROBLEMAS, DIFICULTAD, ejercicio, problema } from '../../content/ejercicios.js';
import { minisDe } from '../../content/miniejercicios.js';
import { REFS, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import * as audio from '../audio.js';
import { toast, flotante, monedasVolando, confeti, destello, lluviaMonedas,
         chispas, aro, anuncio, marcoDorado } from '../fx.js';
import { revisar as revisarLogros } from '../logros.js';
import { tirarPremio, apuntar } from '../psico.js';
import { panelPremio } from '../fx.js';

const PREMIO_MINI = 40;   // yenes por escalón nuevo

/**
 * Paga una recompensa pasándola por la ruleta de multiplicadores
 * (refuerzo de razón variable; ver js/psico.js).
 */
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
      audio.jackpot();
      audio.sirena();
      lluviaMonedas(60);
      destello('rgba(242,193,78,.22)');
      marcoDorado(2400);
      anuncio('PREMIO GORDO', `×10 · ${MONEDA.fmt(importe)}`);
    }, 620);
    toast(`<b>PREMIO GORDO ×10</b> · ${MONEDA.fmt(importe)}`, { icono: '🎰', tono: 'gold', ms: 4200 });
  } else if (t.casi) {
    setTimeout(() => audio.casiPremio(), 560);
  }
}

/* Etiquetas de tema. Sin iconos a propósito: cuarenta y cinco símbolos
   distintos en fila no informaban de nada: el texto y el color bastan. */
const TEMAS = {
  cantor: 'Cantor',
  s1: '§1',
  s2: '§2',
  s3: '§3',
  s4: '§4',
  s5: '§5',
  'no-medible': 'No medibles',
  'borel-cantelli': 'Borel–Cantelli',
  'medida-cero': 'Medida cero',
  'medida-positiva': 'Medida positiva',
  invariancia: 'Invariancia',
  lineal: 'Lineal',
  abiertos: 'Abiertos',
  borel: 'Borel',
  gdelta: 'G_δ / F_σ',
  jordan: 'Jordan',
  'medida-exterior': 'Medida exterior',
  ctp: 'Casi todo punto',
  medibilidad: 'Medibilidad',
  riemann: 'Riemann',
  lusin: 'Lusin',
  'suma-conjuntos': 'Suma',
  desigualdades: 'Desigualdades',
  'am-gm': 'AM–GM',
  densidad: 'Densidad',
  steinhaus: 'Steinhaus',
  homeomorfismo: 'Homeomorfismo',
  'cantor-lebesgue': 'Cantor–Lebesgue',
  'valor-intermedio': 'Valor intermedio',
  recubrimientos: 'Recubrimientos',
  frontera: 'Frontera',
  whitney: 'Whitney',
  medida: 'Medida',
  oscilacion: 'Oscilación',
  'brunn-minkowski': 'Brunn–Minkowski',
  isoperimetrica: 'Isoperimétrica',
  convexos: 'Convexos',
  diofantico: 'Diofántico',
  entornos: 'Entornos',
  digitos: 'Dígitos',
  diferencia: 'Diferencia',
  aditividad: 'Aditividad'
};

function chipTema(t) {
  return `<span class="chip-tema">${TEMAS[t] || t}</span>`;
}

/* ------------------------------------------------------------ lista */

export function vistaEjercicios(host) {
  const total = EJERCICIOS.length + PROBLEMAS.length;
  const hechos = Object.values(S.ejercicios).filter(v => v === 'resuelto').length;

  const fila = (e, esProblema) => {
    const d = DIFICULTAD[e.dif];
    const clave = esProblema ? 'p' + e.n : String(e.n);
    const estado = S.ejercicios[clave] || 'pendiente';
    const minis = minisDe(clave);
    const minisOK = minis.filter(m => S.minis[m.id]).length;
    return `<a class="ej-fila estado-${estado}" href="#/${esProblema ? 'pr' : 'ej'}/${e.n}">
      <span class="ej-n">${e.n}</span>
      <span class="ej-cuerpo">
        <span class="ej-titulo">${mdInline(e.titulo)}</span>
        <span class="ej-temas">${(e.temas || []).slice(0, 3).map(chipTema).join('')}</span>
      </span>
      ${minis.length ? `<span class="ej-minis ${minisOK === minis.length ? 'full' : ''}"
        title="${minisOK} de ${minis.length} mini-ejercicios hechos">🪜 ${minisOK}/${minis.length}</span>` : ''}
      <span class="ej-dif" style="color:${d.color}" title="${d.txt}">${d.estrellas}</span>
      <span class="ej-estado">${estado === 'resuelto' ? '✅' : estado === 'intentado' ? '🟡' : '○'}</span>
    </a>`;
  };

  host.innerHTML = `
  <div class="pagina">
    <header class="pg-hero">
      <div class="pg-hero-ico">✍️</div>
      <div>
        <div class="pg-kicker">Capítulo 1 · Secciones 6 y 7</div>
        <h1 class="pg-titulo">Ejercicios y problemas</h1>
        <p class="pg-resumen">Los 39 ejercicios y los 7 problemas del capítulo. Cada uno trae una escalera de mini-ejercicios, la pista del libro y una solución detallada paso a paso.</p>
      </div>
    </header>

    <div class="ej-resumen">
      <div class="panel-cab"><span>Resueltos</span><b>${hechos}/${total}</b></div>
      <div class="panel-barra"><i style="width:${(hechos / total * 100).toFixed(1)}%"></i></div>
      <p class="muted">Empieza por los <b>🪜 mini-ejercicios</b>: son trozos pequeños del enunciado grande. Cuando los tengas, la pista y la solución completa están un clic más abajo.</p>
    </div>

    <div class="ej-filtros">
      <button class="filtro activo" data-f="todos">Todos</button>
      <button class="filtro" data-f="pendiente">Pendientes</button>
      <button class="filtro" data-f="intentado">Intentados</button>
      <button class="filtro" data-f="resuelto">Resueltos</button>
    </div>

    <h2 class="pg-h2">§6 · Ejercicios</h2>
    <div class="ej-lista-grande" data-lista>
      ${EJERCICIOS.map(e => fila(e, false)).join('')}
    </div>

    <h2 class="pg-h2">§7 · Problemas</h2>
    <div class="ej-lista-grande" data-lista>
      ${PROBLEMAS.map(e => fila(e, true)).join('')}
    </div>
  </div>`;

  host.querySelectorAll('.filtro').forEach(b => {
    b.addEventListener('click', () => {
      host.querySelectorAll('.filtro').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      audio.click();
      const f = b.dataset.f;
      host.querySelectorAll('.ej-fila').forEach(fila => {
        fila.style.display = (f === 'todos' || fila.classList.contains('estado-' + f)) ? '' : 'none';
      });
    });
  });

  tipografiar([host]);
}

/* ------------------------------------------------------------ detalle */

export function vistaEjercicio(host, n, esProblema) {
  const e = esProblema ? problema(n) : ejercicio(n);
  if (!e) { host.innerHTML = `<div class="pagina"><h1>No encontrado</h1></div>`; return; }

  const clave = esProblema ? 'p' + e.n : String(e.n);
  const lista = esProblema ? PROBLEMAS : EJERCICIOS;
  const idx = lista.findIndex(x => x.n === e.n);
  const prefijo = esProblema ? 'pr' : 'ej';
  const d = DIFICULTAD[e.dif];
  const estado = S.ejercicios[clave] || 'pendiente';

  const vioPista = !!S.ayudas['pista-' + clave];
  const vioSol = !!S.ayudas['sol-' + clave];

  const minis = minisDe(clave);
  const minisOK = () => minis.filter(m => S.minis[m.id]).length;

  const refs = (e.enunciado + ' ' + (e.pista || '') + ' ' + (e.esqueleto || []).join(' '))
    .match(/\[\[([a-z0-9.\-]+)/gi) || [];
  const refsUnicas = [...new Set(refs.map(x => x.replace('[[', '')))].filter(id => REFS.has(id));

  const filaMini = (m, i) => {
    const hecho = !!S.minis[m.id];
    return `<li class="mini ${hecho ? 'hecho' : ''}" data-mini="${m.id}">
      <div class="mini-cab">
        <span class="mini-n">${i + 1}</span>
        <span class="mini-titulo">${mdInline(m.t)}</span>
        <button class="mini-check" data-check="${m.id}" title="${hecho ? 'Marcado' : 'Marcar como hecho'}"
          aria-pressed="${hecho}">${hecho ? '✅' : '○'}</button>
      </div>
      <div class="mini-q">${md(m.q)}</div>
      <button class="btn ghost peq" data-abrir="${m.id}">Ver respuesta</button>
      <div class="mini-sol" data-sol="${m.id}" hidden>${md(m.sol)}</div>
    </li>`;
  };

  host.innerHTML = `
  <div class="pagina estrecha ejercicio" style="--sec-color:${d.color}">
    <a class="volver" href="#/ejercicios">← Ejercicios y problemas</a>

    <header class="ej-cab">
      <div class="ej-cab-n">${esProblema ? 'Problema' : 'Ejercicio'} ${e.n}</div>
      <h1>${mdInline(e.titulo)}</h1>
      <div class="ej-cab-meta">
        <span class="ej-dif-grande" style="color:${d.color}">${d.estrellas} ${d.txt}</span>
        ${(e.temas || []).map(chipTema).join('')}
      </div>
    </header>

    <div class="ej-enunciado">${md(e.enunciado)}</div>

    ${refsUnicas.length ? `<div class="ej-refs">
      <span class="muted">Usa</span>
      ${refsUnicas.map(id => `<a class="chip-ref" href="#/ref/${id}" title="${etiquetaRef(id)}">${etiquetaCorta(id)}</a>`).join('')}
    </div>` : ''}

    ${minis.length ? `
    <section class="escalera plegada" data-escalera>
      <div class="escalera-cab">
        <div>
          <h2>🪜 Escalera hacia el ejercicio</h2>
          <p class="muted">Cada escalón es un trozo pequeño del enunciado de arriba. Hazlos en orden y el ejercicio grande se queda casi montado solo.</p>
        </div>
        <div class="escalera-cuenta"><b data-cuenta>${minisOK()}</b>/${minis.length}</div>
      </div>
      <div class="panel-barra"><i data-barra style="width:${(minisOK() / minis.length * 100).toFixed(1)}%"></i></div>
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
          <button class="btn" data-ver="pista" ${vioPista ? 'hidden' : ''}>Pedir pista</button>
        </div>
        <div class="ayuda-cuerpo" ${vioPista ? '' : 'hidden'}>${md(e.pista || '—')}</div>
      </div>

      <div class="ayuda" data-ayuda="sol">
        <div class="ayuda-cab">
          <span>🗝️ Solución detallada <span class="muted">(${(e.esqueleto || []).length} pasos)</span></span>
          <button class="btn" data-ver="sol" ${vioSol ? 'hidden' : ''} ${vioPista ? '' : 'disabled'}
            title="${vioPista ? '' : 'Pide antes la pista'}">Ver solución detallada</button>
        </div>
        ${vioPista || vioSol ? '' : '<p class="ayuda-bloqueo muted">Primero pide la pista de arriba.</p>'}
        <div class="ayuda-cuerpo" ${vioSol ? '' : 'hidden'}>
          <ol class="demo-pasos">${(e.esqueleto || []).map(p => `<li>${md(p)}</li>`).join('')}</ol>
        </div>
      </div>
    </div>

    <div class="ej-acciones">
      <button class="btn ${estado === 'intentado' ? 'activo' : ''}" data-estado="intentado">🟡 Lo estoy intentando</button>
      <button class="btn mint" data-estado="resuelto" ${estado === 'resuelto' ? 'disabled' : ''}>
        ${estado === 'resuelto' ? '✅ Resuelto' : '✅ Marcar como resuelto'}
      </button>
    </div>

    <nav class="ej-nav">
      ${lista[idx - 1] ? `<a class="btn ghost" href="#/${prefijo}/${lista[idx - 1].n}">← ${lista[idx - 1].n}</a>` : '<span></span>'}
      <span class="muted">${idx + 1} de ${lista.length}</span>
      ${lista[idx + 1] ? `<a class="btn ghost" href="#/${prefijo}/${lista[idx + 1].n}">${lista[idx + 1].n} →</a>` : '<span></span>'}
    </nav>
  </div>`;

  /* ---------- mini-ejercicios ---------- */

  const refrescarEscalera = () => {
    const b = host.querySelector('[data-cuenta]');
    if (!b) return;
    const hechos = minisOK();
    b.textContent = hechos;
    host.querySelector('[data-barra]').style.width = (hechos / minis.length * 100).toFixed(1) + '%';
  };

  // La escalera nace plegada: el enunciado se lee primero, sin spoilers debajo.
  const btnDesplegar = host.querySelector('[data-desplegar]');
  if (btnDesplegar) {
    btnDesplegar.addEventListener('click', () => {
      const seccion = host.querySelector('[data-escalera]');
      const lista = host.querySelector('[data-mini-lista]');
      const vaADesplegarse = seccion.classList.contains('plegada');
      seccion.classList.toggle('plegada', !vaADesplegarse);
      lista.hidden = !vaADesplegarse;
      btnDesplegar.setAttribute('aria-expanded', String(vaADesplegarse));
      host.querySelector('[data-toggle-txt]').textContent = vaADesplegarse
        ? 'Plegar la escalera'
        : `Desplegar los ${minis.length} escalones`;
      audio.desplegar(vaADesplegarse);
      // MathJax mide mal dentro de un display:none, así que se tipografía al abrir
      if (vaADesplegarse) tipografiar([lista]);
    });
  }

  host.querySelectorAll('[data-abrir]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cuerpo = host.querySelector(`[data-sol="${btn.dataset.abrir}"]`);
      const abierto = !cuerpo.hidden;
      cuerpo.hidden = abierto;
      btn.textContent = abierto ? 'Ver respuesta' : 'Ocultar respuesta';
      audio.voltear();
      if (!abierto) { cuerpo.classList.add('aparece'); tipografiar([cuerpo]); }
    });
  });

  host.querySelectorAll('[data-check]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.check;
      const fila = host.querySelector(`[data-mini="${id}"]`);
      if (S.minis[id]) {
        desmarcarEscalon(id);
        btn.textContent = '○';
        btn.setAttribute('aria-pressed', 'false');
        fila.classList.remove('hecho');
        audio.desmarcar();
      } else {
        // Un escalón solo paga la primera vez en la vida. Sin esto, desmarcar
        // y volver a marcar sería una máquina de yenes (y de misiones).
        const nuevo = marcarEscalon(id);
        btn.textContent = '✅';
        btn.setAttribute('aria-pressed', 'true');
        fila.classList.add('hecho');
        audio.marcar();
        chispas(btn, 12, 'var(--mint)');
        aro(btn, 'var(--mint)');

        if (nuevo) {
          pagarConTirada(PREMIO_MINI, btn, 'mini');
          sumarXP(2);
          apuntar('escalones');
          marcarActividad();
          if (minisOK() === minis.length) {
            apuntar('escaleras');
            confeti(30, 0.25);
            audio.aplauso(1.2);
            audio.campanaGorda();
            anuncio('ESCALERA COMPLETA', `${minis.length} escalones`, { tono: 'mint' });
            toast(`Escalera completa · ya tienes todas las piezas del ${esProblema ? 'problema' : 'ejercicio'} ${e.n}`,
              { icono: '🪜', tono: 'gold' });
          }
        }
        if (S.ejercicios[clave] !== 'resuelto') S.ejercicios[clave] = 'intentado';
      }
      guardar();
      refrescarEscalera();
      emitir('progreso');
      revisarLogros();
    });
  });

  /* ---------- pista y solución ---------- */

  host.querySelectorAll('[data-ver]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tipo = btn.dataset.ver;
      S.ayudas[tipo + '-' + clave] = true;
      if (S.ejercicios[clave] !== 'resuelto') S.ejercicios[clave] = 'intentado';
      guardar();
      audio.voltear();
      btn.hidden = true;

      const bloque = btn.closest('.ayuda');
      const cuerpo = bloque.querySelector('.ayuda-cuerpo');
      cuerpo.hidden = false;
      cuerpo.classList.add('aparece');
      tipografiar([cuerpo]);

      if (tipo === 'pista') {
        // Pedida la pista, se abre el candado de la solución
        const btnSol = host.querySelector('[data-ver="sol"]');
        if (btnSol) { btnSol.disabled = false; btnSol.title = ''; }
        const aviso = host.querySelector('.ayuda-bloqueo');
        if (aviso) aviso.remove();
      }
      emitir('progreso');
    });
  });

  /* ---------- estado ---------- */

  host.querySelectorAll('[data-estado]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nuevo = btn.dataset.estado;
      if (S.ejercicios[clave] === 'resuelto') return;

      if (nuevo === 'resuelto') {
        // Resolverlo sin haber destapado la solución paga el triple
        const sinAyuda = !S.ayudas['sol-' + clave];
        const premio = (sinAyuda ? e.dif * 300 : e.dif * 100);
        S.ejercicios[clave] = 'resuelto';
        guardar();
        audio.caja();
        setTimeout(() => audio.aplauso(1.6), 220);
        confeti(50, 0.35);
        monedasVolando(btn, 12);
        anuncio(sinAyuda ? 'SIN MIRAR LA SOLUCIÓN' : 'RESUELTO',
                `${esProblema ? 'Problema' : 'Ejercicio'} ${e.n}`);
        pagarConTirada(premio, btn, 'ejercicio');
        sumarXP(e.dif * 15);
        apuntar('ejercicios');
        marcarActividad();
        toast(sinAyuda
          ? `<b>Sin destapar la solución</b> · ${esProblema ? 'Problema' : 'Ejercicio'} ${e.n}`
          : `${esProblema ? 'Problema' : 'Ejercicio'} ${e.n} resuelto`,
          { icono: '✅', tono: 'gold' });
        btn.disabled = true;
        btn.textContent = '✅ Resuelto';
      } else {
        S.ejercicios[clave] = 'intentado';
        guardar();
        audio.click();
        btn.classList.add('activo');
      }
      emitir('progreso');
      revisarLogros();
    });
  });

  tipografiar([host]);
}
