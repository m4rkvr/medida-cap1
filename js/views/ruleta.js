/* ============================================================
   views/ruleta.js — la ruleta

   Gira, saca una carta al azar del bombo y te la pregunta. El bombo
   lo armas tú en #/bombo (o con los atajos de aquí arriba), y viaja
   en la URL: `#/ruleta?b=m:esc;s:1,2` es un enlace que se comparte.

   El azar tiene pesos, pero solo con lo que ha pasado en ESTA visita:
   lo que fallas vuelve pronto, lo que dices dominar se aparta. Nada
   de eso se guarda — al recargar, el bombo vuelve a estar entero.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../math.js';
import {
  MATERIALES, GRADOS, filtrar, contarPorMaterial, contarSesion,
  sortear, apuntar, decodificar, codificar, selTodo, PRESETS
} from '../bombo.js';
import * as audio from '../audio.js';
import { toast, confeti, sacudir, aro, chispas, anuncio, destello, lluviaMonedas,
         marcoDorado, contarHasta } from '../fx.js';
import { navegar } from '../router.js';

/* ------------------------------------------------------------ la carta */

/** El bloque de respuesta: una lista de pasos por sección, ya en HTML. */
function respuestaHTML(carta) {
  return (carta.respuesta || []).map(bloque => {
    const pasos = (bloque.pasos || []).filter(p => p && String(p).trim());
    if (!pasos.length) return '';
    const cuerpo = pasos.length > 1
      ? `<ol class="demo-pasos">${pasos.map(p => `<li>${md(p)}</li>`).join('')}</ol>`
      : `<div class="resp-cuerpo">${md(pasos[0])}</div>`;
    return `<div class="rl-bloque">
      ${bloque.etq ? `<div class="resp-titulo">${bloque.etq}</div>` : ''}
      ${cuerpo}
    </div>`;
  }).join('');
}

/* ------------------------------------------------------------ vista */

export function vistaRuleta(host, codigo) {
  let sel = decodificar(codigo);
  let mazo = filtrar(sel);
  let actual = null;
  let revelada = false;
  let respondida = null;          // solo para las tarjetas cerradas
  const ses = { tiradas: 0, aciertos: 0, racha: 0, mejorRacha: 0 };

  host.innerHTML = `
  <div class="pagina ruleta">
    <header class="pg-hero">
      <div class="pg-hero-ico">🎰</div>
      <div>
        <div class="pg-kicker">Practica lo que tú elijas</div>
        <h1 class="pg-titulo">La ruleta</h1>
        <p class="pg-resumen">La máquina saca una carta al azar de tu bombo y te la pregunta. Lo que falles volverá antes; lo que domines se apartará. Nada de esto se guarda: al recargar, el bombo vuelve a estar entero.</p>
      </div>
    </header>

    <div class="rl-bombo">
      <div class="rl-bombo-cab">
        <div class="rl-cuenta"><b data-total>0</b><span>cartas en el bombo</span></div>
        <div class="rl-acciones">
          <a class="btn" href="#/bombo${codigo ? '?b=' + encodeURIComponent(codigo) : ''}">🎛️ Elegir qué entra</a>
          <button class="btn ghost" data-enlace>🔗 Copiar enlace</button>
        </div>
      </div>
      <div class="rl-desglose" data-desglose></div>
      <div class="rl-atajos" data-atajos>
        ${PRESETS.map(p => `<button class="filtro" data-preset="${p.id}">${p.txt}</button>`).join('')}
      </div>
    </div>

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

  /* ---------------- el marcador del bombo ---------------- */

  let ultimoTotal = null;

  function pintarBombo() {
    const cel = $('[data-total]');
    if (ultimoTotal === null || ultimoTotal === mazo.length) cel.textContent = mazo.length;
    else contarHasta(cel, ultimoTotal, mazo.length, { ms: 420 });
    ultimoTotal = mazo.length;

    const c = contarPorMaterial(mazo);
    const s = contarSesion(mazo);
    $('[data-desglose]').innerHTML =
      Object.keys(MATERIALES)
        .filter(k => c[k] > 0)
        .map(k => `<span class="rl-chip" title="${MATERIALES[k].ayuda}">
            ${MATERIALES[k].ico} <b>${c[k]}</b> ${MATERIALES[k].nombre.toLowerCase()}
          </span>`).join('') +
      (s.vistas ? `<span class="rl-chip vistas">👁️ <b>${s.vistas}</b> vistas en esta sesión</span>` : '');
    btnGirar.disabled = mazo.length === 0;
  }

  function pintarSesion() {
    $('[data-sesion]').innerHTML = ses.tiradas
      ? `${ses.tiradas} tiradas · ${ses.aciertos} acertadas · racha ${ses.racha}`
      : '';
  }

  function pintarVacio() {
    mesa.innerHTML = `
      <div class="gb-vacio">
        <div class="gb-vacio-ico">🕳️</div>
        <h2>El bombo está vacío</h2>
        <p class="muted">Los filtros que hay puestos no dejan pasar nada. Suelta alguno, o empieza otra vez desde todo el capítulo.</p>
        <div class="vacio-acciones">
          <a class="btn gold" href="#/bombo">🎛️ Elegir qué entra</a>
          <button class="btn ghost" data-todo>Todo el capítulo</button>
        </div>
      </div>`;
    const b = mesa.querySelector('[data-todo]');
    if (b) b.addEventListener('click', () => aplicarSel(selTodo()));
  }

  /** Cambia el bombo y deja la URL contándolo, sin llenar el historial. */
  function aplicarSel(nueva) {
    sel = nueva;
    codigo = codificar(sel);
    mazo = filtrar(sel);
    actual = null;
    navegar('/ruleta' + (codigo ? '?b=' + encodeURIComponent(codigo) : ''), true);
  }

  /* ---------------- el carrete ---------------- */

  /* Cada celda mide CELDA px, así que para dejar la nº i justo bajo el
     puntero basta con desplazar el carrete -(i·CELDA + CELDA/2). */
  const CELDA = 104;
  const LARGO = 46;    // celdas que se generan por tirada
  const PARADA = 39;   // índice donde se coloca la carta ganadora

  function celdaHTML(c, marcada) {
    return `<span class="gb-celda${marcada ? ' ganadora' : ''}" style="--gc:${c.color}">
      <b>${MATERIALES[c.material].ico}</b><i>${esc(c.etiqueta)}</i>
    </span>`;
  }

  function pintarCarrete(ganador) {
    if (!mazo.length) { carrete.innerHTML = ''; return; }
    const celdas = [];
    for (let i = 0; i < LARGO; i++) {
      const esGanadora = !!ganador && i === PARADA;
      const c = esGanadora ? ganador : mazo[Math.floor(Math.random() * mazo.length)];
      celdas.push(celdaHTML(c, esGanadora));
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

    const elegido = sortear(mazo, actual ? actual.id : null);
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
    respondida = null;
    const c = actual;
    const m = MATERIALES[c.material];

    let interaccion = '';
    if (c.tipo === 'vf') {
      interaccion = `<div class="carta-opciones vf">
        <button class="opcion" data-vf="true">✔️ Verdadero</button>
        <button class="opcion" data-vf="false">✖️ Falso</button>
      </div>`;
    } else if (c.tipo === 'opcion') {
      interaccion = `<div class="carta-opciones">
        ${(c.opciones || []).map((o, i) =>
          `<button class="opcion" data-op="${i}"><span class="op-letra">${'ABCD'[i]}</span><span>${mdInline(o)}</span></button>`
        ).join('')}
      </div>`;
    } else {
      interaccion = `<button class="btn mint big gb-revelar" data-revelar>Revelar <kbd>espacio</kbd></button>`;
    }

    mesa.innerHTML = `
      <div class="gb-carta entra" data-carta style="--gc:${c.color}">
        <div class="gb-carta-cab">
          <span class="rl-material" title="${m.ayuda}">${m.ico} ${m.nombre}</span>
          ${c.ruta ? `<a class="gb-origen" href="${c.ruta}">${esc(c.etiqueta)} ↗</a>`
                   : `<span class="gb-origen">${esc(c.etiqueta)}</span>`}
          ${c.dif ? `<span class="gb-pos">${'★'.repeat(c.dif)}</span>` : ''}
        </div>

        ${c.sub ? `<h2 class="gb-titulo">${mdInline(c.sub)}</h2>` : ''}

        ${c.montaje ? `<div class="gb-montaje">
          <span class="montaje-etq">Montaje</span>${md(c.montaje)}
        </div>` : ''}

        <div class="gb-pregunta">${md(c.pregunta)}</div>

        ${interaccion}

        <div class="gb-respuesta" data-respuesta hidden>${respuestaHTML(c)}</div>

        <div class="gb-grados" data-grados hidden>
          ${GRADOS.map(g => `
            <button class="grado" data-g="${g.g}" style="--gc:${g.color}">
              <span class="grado-txt">${g.txt}</span>
              <span class="grado-meta"><kbd>${g.tecla}</kbd></span>
            </button>`).join('')}
        </div>
      </div>`;

    audio.repartir();

    const btnRev = mesa.querySelector('[data-revelar]');
    if (btnRev) btnRev.addEventListener('click', revelar);

    mesa.querySelectorAll('[data-vf]').forEach(b =>
      b.addEventListener('click', () => responderCerrada(b.dataset.vf === 'true', c.correcta, b)));
    mesa.querySelectorAll('[data-op]').forEach(b =>
      b.addEventListener('click', () => responderCerrada(Number(b.dataset.op), c.correcta, b)));
    mesa.querySelectorAll('[data-g]').forEach(b =>
      b.addEventListener('click', () => calificar(Number(b.dataset.g))));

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

  /** Verdadero/falso y opción múltiple: ahí ya sabemos si acertaste. */
  function responderCerrada(elegida, correcta, boton) {
    if (respondida !== null) return;
    const bien = elegida === correcta;
    respondida = bien;

    mesa.querySelectorAll('.opcion').forEach(b => {
      b.disabled = true;
      const v = b.dataset.vf !== undefined ? (b.dataset.vf === 'true') : Number(b.dataset.op);
      if (v === correcta) b.classList.add('correcta');
      else if (b === boton) b.classList.add('incorrecta');
    });

    if (bien) audio.acierto();
    else { audio.fallo(); sacudir(mesa.querySelector('[data-carta]')); }

    revelar();

    // Si has fallado no tiene sentido dejarte decir que fue fácil.
    if (!bien) {
      mesa.querySelectorAll('.grado').forEach(b => {
        if (Number(b.dataset.g) !== 0) b.disabled = true;
      });
    }
  }

  function calificar(grado) {
    if (!revelada || !actual) return;
    const g = GRADOS[grado];
    apuntar(actual.id, grado);

    ses.tiradas++;
    if (grado === 0) {
      ses.racha = 0;
      audio.fallo();
      sacudir(mesa.querySelector('[data-carta]'));
    } else {
      ses.aciertos++;
      ses.racha++;
      if (ses.racha > ses.mejorRacha) ses.mejorRacha = ses.racha;
      audio.acierto();
      const boton = mesa.querySelector(`[data-g="${grado}"]`);
      aro(boton, g.color);
      if (grado === 3) chispas(boton, 8, g.color);
    }

    /* Lo único que paga esta casa es espectáculo, y sube en tres escalones.
       Se cuenta la racha de ESTA sesión, que se pierde al recargar: no es un
       logro que nadie acumule, es la tensión de no querer cortarla ahora. */
    if (ses.racha > 0 && ses.racha % 5 === 0) {
      confeti(30, 0.3);
      audio.racha(ses.racha / 5);
      anuncio(`RACHA DE ${ses.racha}`, 'seguidas sin fallar', { tono: 'mint', ms: 1200 });
      toast(`<b>Racha de ${ses.racha}</b> seguidas`, { icono: '🔥', tono: 'gold' });
    }
    if (ses.racha === 10) {
      audio.aplauso(1.5);
      audio.campanaGorda();
      confeti(70, 0.3);
    }
    if (ses.racha > 0 && ses.racha % 15 === 0) {
      audio.jackpot();
      audio.sirena();
      lluviaMonedas(60);
      destello('rgba(242,193,78,.22)');
      marcoDorado(2400);
      anuncio('EN RACHA', `${ses.racha} seguidas`);
    }

    pintarBombo();
    pintarSesion();
    setTimeout(girar, 220);
  }

  /* ---------------- atajos de bombo ---------------- */

  host.querySelectorAll('[data-preset]').forEach(b => {
    b.addEventListener('click', () => {
      const p = PRESETS.find(x => x.id === b.dataset.preset);
      if (!p) return;
      audio.click();
      aplicarSel(p.sel());
    });
  });

  host.querySelector('[data-enlace]').addEventListener('click', () => {
    const url = location.origin + location.pathname +
      '#/ruleta' + (codigo ? '?b=' + encodeURIComponent(codigo) : '');
    if (navigator.clipboard) navigator.clipboard.writeText(url);
    audio.caja();
    toast('Enlace del bombo copiado · quien lo abra verá esta misma selección',
          { icono: '🔗', tono: 'gold', ms: 3200 });
  });

  /* ---------------- teclado ---------------- */

  function teclas(ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (!host.querySelector('.ruleta')) { window.removeEventListener('keydown', teclas); return; }

    if (ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault();
      if (!actual) girar();
      else if (!revelada) { if (actual.tipo === 'abierta') revelar(); }
      else if (respondida !== false) calificar(2);
    } else if (['1', '2', '3', '4'].includes(ev.key) && revelada) {
      ev.preventDefault();
      const g = Number(ev.key) - 1;
      if (respondida === false && g !== 0) return;
      calificar(g);
    } else if (ev.key === 'g') {
      girar();
    }
  }
  window.addEventListener('keydown', teclas);

  /* ---------------- arranque ---------------- */

  btnGirar.addEventListener('click', girar);
  pintarCarrete();
  pintarBombo();
  pintarSesion();
  if (!mazo.length) pintarVacio();
  tipografiar([host]);
}
