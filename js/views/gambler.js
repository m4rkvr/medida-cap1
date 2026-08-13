/* ============================================================
   views/gambler.js — "Full Gambler"

   Una ruleta sobre los mini-ejercicios: la máquina saca un escalón
   al azar (sesgada hacia lo vencido y lo nuevo), lo pregunta tipo
   Anki y lo reprograma con el mismo SM-2 que el resto de la app.

   La idea es interiorizar los TRUCOS del capítulo, no releer teoría:
   por eso el material son los escalones, que son procedimientos.
   ============================================================ */

import { S, guardar, sumarXP, emitir, marcarActividad } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { DIFICULTAD, ejercicio, problema } from '../../content/ejercicios.js';
import { MINIS, minisDe, TOTAL_MINIS } from '../../content/miniejercicios.js';
import { GRADOS, calificar } from '../srs.js';
import * as audio from '../audio.js';
import { toast, flotante, confeti, sacudir, aro, chispas, anuncio } from '../fx.js';
import { apuntar } from '../psico.js';

/* El SRS se indexa por id de tarjeta; prefijamos para no chocar con las
   124 tarjetas de content/cards.js, que viven en el mismo S.srs. */
const clave = miniId => 'mini:' + miniId;

const FILTROS = {
  completos: {
    txt: 'Ejercicios completos',
    ayuda: 'Solo escalones de ejercicios que ya has resuelto o cuya escalera está entera.'
  },
  marcados: {
    txt: 'Escalones marcados',
    ayuda: 'Todos los escalones que has marcado como hechos, aunque su ejercicio siga abierto.'
  },
  todo: {
    txt: 'Todo el capítulo',
    ayuda: `Los ${TOTAL_MINIS} escalones, hayas pasado por ellos o no. Modo kamikaze.`
  }
};

/* ------------------------------------------------------------ el mazo */

/** Datos del ejercicio (o problema) al que pertenece una clave. */
function dueño(k) {
  const esProblema = k.startsWith('p');
  const n = Number(esProblema ? k.slice(1) : k);
  const e = esProblema ? problema(n) : ejercicio(n);
  return { e, n, esProblema, etiqueta: `${esProblema ? 'Problema' : 'Ejercicio'} ${n}` };
}

/** ¿Se considera "completo" el ejercicio de clave k? */
function completo(k) {
  if (S.ejercicios[k] === 'resuelto') return true;
  const ms = minisDe(k);
  return ms.length > 0 && ms.every(m => S.minis[m.id]);
}

/** Construye el mazo según el filtro: [{mini, k, dueño}] */
export function mazoDe(filtro) {
  const salida = [];
  for (const k of Object.keys(MINIS)) {
    if (filtro === 'completos' && !completo(k)) continue;
    for (const m of MINIS[k]) {
      if (filtro === 'marcados' && !S.minis[m.id]) continue;
      salida.push({ m, k });
    }
  }
  return salida;
}

function contar(mazo) {
  const ahora = Date.now();
  let nuevas = 0, vencidas = 0, maduras = 0;
  for (const x of mazo) {
    const e = S.srs[clave(x.m.id)];
    if (!e) nuevas++;
    else {
      if (e.due <= ahora) vencidas++;
      if (e.int >= 21) maduras++;
    }
  }
  return { total: mazo.length, nuevas, vencidas, maduras };
}

/**
 * Elige el siguiente escalón. Es una ruleta, así que hay azar de verdad,
 * pero con pesos: lo vencido pesa más que lo nuevo, y lo ya maduro casi nada.
 */
function sortear(mazo, evitarId) {
  const ahora = Date.now();
  const candidatos = mazo.filter(x => x.m.id !== evitarId);
  const pool = candidatos.length ? candidatos : mazo;
  if (!pool.length) return null;

  const pesos = pool.map(x => {
    const e = S.srs[clave(x.m.id)];
    if (!e) return 3;                    // nuevo
    if (e.due <= ahora) return 6;        // vencido: lo que toca
    if (e.int >= 21) return 0.4;         // maduro: de vez en cuando
    return 1.2;                          // aprendiendo, aún no vencido
  });

  let total = pesos.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= pesos[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

/* ------------------------------------------------------------ vista */

export function vistaGambler(host) {
  let filtro = S.ajustes.gamblerFiltro || 'completos';
  if (!FILTROS[filtro]) filtro = 'completos';

  let mazo = mazoDe(filtro);
  let actual = null;
  let revelada = false;
  const ses = { vistas: 0, aciertos: 0, racha: 0, mejorRacha: 0 };

  host.innerHTML = `
  <div class="pagina gambler">
    <header class="pg-hero">
      <div class="pg-hero-ico">🎰</div>
      <div>
        <div class="pg-kicker">Repaso relámpago de procedimientos</div>
        <h1 class="pg-titulo">Full Gambler</h1>
        <p class="pg-resumen">La ruleta saca un escalón al azar de tus ejercicios y te lo pregunta. Cada tirada se reprograma sola: lo que fallas vuelve pronto, lo que dominas se aleja.</p>
      </div>
    </header>

    <div class="gb-filtros" data-filtros>
      ${Object.entries(FILTROS).map(([k, f]) =>
        `<button class="filtro ${k === filtro ? 'activo' : ''}" data-f="${k}" title="${f.ayuda}">${f.txt}</button>`
      ).join('')}
    </div>
    <p class="muted gb-ayuda" data-ayuda>${FILTROS[filtro].ayuda}</p>

    <div class="gb-marcador" data-marcador></div>

    <div class="gb-ruleta" data-ruleta>
      <div class="gb-puntero" aria-hidden="true">▼</div>
      <div class="gb-pista"><div class="gb-carrete" data-carrete></div></div>
      <div class="gb-marca" aria-hidden="true"></div>
    </div>

    <div class="gb-accion">
      <button class="btn gold big" data-girar>🎲 Girar la ruleta</button>
      <div class="gb-sesion" data-sesion></div>
    </div>

    <div class="gb-mesa" data-mesa></div>
  </div>`;

  const $ = s => host.querySelector(s);
  const mesa = $('[data-mesa]');
  const carrete = $('[data-carrete]');
  const btnGirar = $('[data-girar]');

  /* ---------------- marcador ---------------- */

  function pintarMarcador() {
    const c = contar(mazo);
    $('[data-marcador]').innerHTML = `
      <div class="gb-chip"><b>${c.total}</b><span>en el bombo</span></div>
      <div class="gb-chip vencidas"><b>${c.vencidas}</b><span>toca repasar</span></div>
      <div class="gb-chip nuevas"><b>${c.nuevas}</b><span>sin ver</span></div>
      <div class="gb-chip maduras"><b>${c.maduras}</b><span>dominados</span></div>`;
    btnGirar.disabled = c.total === 0;
  }

  function pintarSesion() {
    $('[data-sesion]').innerHTML = ses.vistas
      ? `${ses.vistas} tiradas · ${ses.aciertos} acertadas · racha ${ses.racha}`
      : '';
  }

  /* ---------------- mazo vacío ---------------- */

  function pintarVacio() {
    mesa.innerHTML = `
      <div class="gb-vacio">
        <div class="gb-vacio-ico">🕳️</div>
        <h2>El bombo está vacío</h2>
        <p class="muted">${filtro === 'completos'
          ? 'Todavía no has terminado ningún ejercicio. Completa la escalera de uno (o márcalo como resuelto) y sus escalones entrarán aquí automáticamente.'
          : filtro === 'marcados'
            ? 'No has marcado ningún escalón como hecho todavía.'
            : 'No hay escalones cargados.'}</p>
        <a class="btn gold" href="#/ejercicios">Ir a los ejercicios →</a>
      </div>`;
  }

  /* ---------------- ruleta ---------------- */

  /* El carrete enseña los identificadores reales de los escalones ("7.2",
     "p5.1"). Cada celda mide CELDA px, así que para dejar la nº i justo bajo
     el puntero basta con desplazar el carrete -(i·CELDA + CELDA/2). */
  const CELDA = 104;
  const LARGO = 46;    // celdas que se generan por tirada
  const PARADA = 39;   // índice donde se coloca el escalón ganador

  function celdaHTML(x, marcada) {
    const d = dueño(x.k);
    return `<span class="gb-celda${marcada ? ' ganadora' : ''}">
      <b>${x.m.id}</b><i>${d.esProblema ? 'Prob.' : 'Ej.'} ${d.n}</i>
    </span>`;
  }

  /**
   * Relleno visual: escalones al azar del propio mazo. Si se pasa `ganador`,
   * va en la posición PARADA; sin él solo se muestra un carrete en reposo.
   */
  function pintarCarrete(ganador) {
    if (!mazo.length) { carrete.innerHTML = ''; return; }
    const celdas = [];
    for (let i = 0; i < LARGO; i++) {
      const esGanadora = !!ganador && i === PARADA;
      const x = esGanadora ? ganador : mazo[Math.floor(Math.random() * mazo.length)];
      celdas.push(celdaHTML(x, esGanadora));
    }
    carrete.innerHTML = celdas.join('');
  }

  function colocar(px, animado) {
    carrete.style.transition = animado
      ? 'transform 2.3s cubic-bezier(.13,.72,.14,1)'
      : 'none';
    carrete.style.transform = `translateX(${px}px)`;
  }

  let girando = false;

  function girar() {
    if (girando) return;
    if (!mazo.length) { pintarVacio(); return; }

    girando = true;
    btnGirar.disabled = true;
    mesa.innerHTML = '';
    carrete.classList.add('rodando');

    const elegido = sortear(mazo, actual ? actual.m.id : null);
    pintarCarrete(elegido);

    // Arranca desde el principio, sin animación...
    colocar(0, false);
    void carrete.offsetWidth;            // fuerza el reflow para que el salto no se anime
    audio.girarRodillos();
    audio.tambor(2.0);                   // la tensión sube mientras frena

    // ...y frena con la celda ganadora bajo el puntero.
    const destino = -(PARADA * CELDA + CELDA / 2);
    requestAnimationFrame(() => colocar(destino, true));

    const alParar = (ev) => {
      if (ev && ev.propertyName !== 'transform') return;
      carrete.removeEventListener('transitionend', alParar);
      clearTimeout(reserva);
      carrete.classList.remove('rodando');
      audio.pararRodillo();
      audio.tick(1.4);
      aro(host.querySelector('.gb-marca') || carrete, 'var(--gold)');
      girando = false;
      btnGirar.disabled = false;
      actual = elegido;
      pintarCarta();
    };
    carrete.addEventListener('transitionend', alParar);
    // Red de seguridad: si el navegador se traga el transitionend, seguimos igual
    const reserva = setTimeout(alParar, 2600);
  }

  /* ---------------- la carta ---------------- */

  function pintarCarta() {
    revelada = false;
    const { m, k } = actual;
    const d = dueño(k);
    const dif = d.e ? DIFICULTAD[d.e.dif] : null;
    const est = S.srs[clave(m.id)];
    const nueva = !est;

    // Dónde cae el escalón dentro de su escalera: orienta sin desvelar nada.
    const hermanos = minisDe(k);
    const pos = hermanos.findIndex(x => x.id === m.id) + 1;

    mesa.innerHTML = `
      <div class="gb-carta entra" data-carta style="--gc:${dif ? dif.color : 'var(--mint)'}">
        <div class="gb-carta-cab">
          <a class="gb-origen" href="#/${d.esProblema ? 'pr' : 'ej'}/${d.n}">
            ${d.etiqueta} · ${d.e ? mdInline(d.e.titulo) : ''}
          </a>
          <span class="gb-escalon">🪜 ${m.id}</span>
          ${pos ? `<span class="gb-pos" title="Posición en la escalera">escalón ${pos} de ${hermanos.length}</span>` : ''}
          ${nueva ? '<span class="carta-nueva">NUEVO</span>'
                  : `<span class="gb-int" title="Próximo repaso">${est.int < 1 ? '<1' : Math.round(est.int)} d</span>`}
        </div>

        <h2 class="gb-titulo">${mdInline(m.t)}</h2>

        ${m.ctx ? `<div class="gb-montaje">
          <span class="montaje-etq">Montaje</span>${md(m.ctx)}
        </div>` : ''}

        <div class="gb-pregunta">${md(m.q)}</div>

        ${d.e ? `<button class="gb-enunciado-btn" data-enun>Ver el enunciado completo del ${d.esProblema ? 'problema' : 'ejercicio'} ▾</button>
        <div class="gb-enunciado" data-enun-cuerpo hidden>${md(d.e.enunciado)}</div>` : ''}

        <button class="btn mint big gb-revelar" data-revelar>Revelar <kbd>espacio</kbd></button>

        <div class="gb-respuesta" data-respuesta hidden>
          <div class="resp-titulo">Respuesta</div>
          <div class="resp-cuerpo">${md(m.sol)}</div>
        </div>

        <div class="gb-grados" data-grados hidden>
          ${GRADOS.map(g => `
            <button class="grado" data-g="${g.g}" style="--gc:${g.color}">
              <span class="grado-txt">${g.txt}</span>
              <span class="grado-meta">${g.xp ? '+' + g.xp + ' XP' : '—'}<kbd>${g.tecla}</kbd></span>
            </button>`).join('')}
        </div>
      </div>`;

    audio.repartir();
    mesa.querySelector('[data-revelar]').addEventListener('click', revelar);
    mesa.querySelectorAll('[data-g]').forEach(b =>
      b.addEventListener('click', () => aplicar(Number(b.dataset.g))));

    const btnEnun = mesa.querySelector('[data-enun]');
    if (btnEnun) btnEnun.addEventListener('click', () => {
      const cuerpo = mesa.querySelector('[data-enun-cuerpo]');
      const abierto = !cuerpo.hidden;
      cuerpo.hidden = abierto;
      btnEnun.textContent = abierto
        ? `Ver el enunciado completo del ${d.esProblema ? 'problema' : 'ejercicio'} ▾`
        : 'Ocultar el enunciado ▴';
      audio.click();
      if (!abierto) tipografiar([cuerpo]);
    });

    tipografiar([mesa]);
  }

  function revelar() {
    if (revelada || !actual) return;
    revelada = true;
    const btn = mesa.querySelector('[data-revelar]');
    if (btn) btn.hidden = true;
    const resp = mesa.querySelector('[data-respuesta]');
    resp.hidden = false;
    resp.classList.add('aparece');
    mesa.querySelector('[data-grados]').hidden = false;
    audio.voltear();
    tipografiar([resp]);
  }

  function aplicar(grado) {
    if (!revelada || !actual) return;
    const g = GRADOS[grado];
    calificar(clave(actual.m.id), grado);

    ses.vistas++;
    if (grado === 0) {
      ses.racha = 0;
      audio.fallo();
      sacudir(mesa.querySelector('[data-carta]'));
    } else {
      ses.aciertos++;
      ses.racha++;
      if (ses.racha > ses.mejorRacha) ses.mejorRacha = ses.racha;
      audio.acierto();
    }

    // La ruleta NO paga: el dinero solo entra resolviendo ejercicios y
    // escalones por primera vez. Aquí se gana experiencia y agenda.
    if (g.xp) {
      const botón = mesa.querySelector(`[data-g="${grado}"]`);
      flotante(`+${g.xp} XP`, botón, { tam: 18, color: 'var(--mint)' });
      aro(botón, g.color);
      if (grado === 3) chispas(botón, 8, g.color);
      sumarXP(g.xp);
    }
    if (ses.racha > 0 && ses.racha % 5 === 0) {
      confeti(30, 0.3);
      audio.racha(ses.racha / 5);
      anuncio(`RACHA DE ${ses.racha}`, 'seguidas sin fallar', { tono: 'mint', ms: 1200 });
      toast(`<b>Racha de ${ses.racha}</b> seguidas`, { icono: '🔥', tono: 'gold' });
    }
    apuntar('tiradas');
    S.hoy.repasos = (S.hoy.repasos || 0) + 1;
    S.stats.totalRepasos = (S.stats.totalRepasos || 0) + 1;
    if (grado > 0) S.stats.totalAciertos = (S.stats.totalAciertos || 0) + 1;
    marcarActividad();
    guardar();
    emitir('progreso');

    pintarMarcador();
    pintarSesion();
    setTimeout(girar, 220);
  }

  /* ---------------- filtros ---------------- */

  host.querySelectorAll('[data-f]').forEach(b => {
    b.addEventListener('click', () => {
      host.querySelectorAll('[data-f]').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      filtro = b.dataset.f;
      S.ajustes.gamblerFiltro = filtro;
      guardar();
      audio.click();
      $('[data-ayuda]').textContent = FILTROS[filtro].ayuda;
      mazo = mazoDe(filtro);
      actual = null;
      pintarMarcador();
      if (mazo.length) mesa.innerHTML = ''; else pintarVacio();
    });
  });

  /* ---------------- teclado ---------------- */

  function teclas(ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (!host.querySelector('.gambler')) { window.removeEventListener('keydown', teclas); return; }

    if (ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault();
      if (!actual || (revelada && !mesa.querySelector('[data-grados]'))) girar();
      else if (!revelada) revelar();
      else aplicar(2);
    } else if (['1', '2', '3', '4'].includes(ev.key) && revelada) {
      ev.preventDefault();
      aplicar(Number(ev.key) - 1);
    } else if (ev.key === 'g' && !actual) {
      girar();
    }
  }
  window.addEventListener('keydown', teclas);

  /* ---------------- arranque ---------------- */

  btnGirar.addEventListener('click', girar);
  pintarCarrete();
  pintarMarcador();
  pintarSesion();
  if (!mazo.length) pintarVacio();
  tipografiar([host]);
}
