/* ============================================================
   views/shop.js — tienda

   El dinero (yenes) solo entra resolviendo ejercicios y escalones.
   Lo que se compra son temas, y un tema caro no cambia solo el color:
   enciende efectos de pantalla. Ver js/temas.js.
   ============================================================ */

import { S, guardar, gastarFichas, emitir, sumarXP, MONEDA } from '../store.js';
import { TEMAS, comprado, aplicarTema } from '../temas.js';
import * as audio from '../audio.js';
import { toast, confeti, monedasVolando, anuncio, chispas, aro } from '../fx.js';

const CONSUMIBLES = [
  { id: 'congelador', ico: '🧊', nombre: 'Congelador de racha', precio: 800,
    desc: 'Si un día no estudias, tu racha sobrevive. Se gasta solo.',
    accion: () => { S.racha.congeladores += 1; },
    estado: () => `Tienes ${S.racha.congeladores}` }
];

/** Los temas, de barato a caro. */
function porPrecio() {
  return Object.entries(TEMAS).sort((a, b) => a[1].precio - b[1].precio);
}

export function vistaTienda(host) {
  const saldo = Math.round(S.fichas);

  host.innerHTML = `
  <div class="pagina tienda">
    <header class="pg-hero">
      <div class="pg-hero-ico">🛍️</div>
      <div>
        <div class="pg-kicker">Tu cartera</div>
        <h1 class="pg-titulo">${MONEDA.fmt(saldo)}</h1>
        <p class="pg-resumen">Los ${MONEDA.nombre}es se ganan <b>solo</b> resolviendo: ${MONEDA.fmt(40)} por escalón y hasta ${MONEDA.fmt(1500)} por un ejercicio difícil sin destapar la solución. Ni la ruleta ni leer teoría dan dinero.</p>
      </div>
    </header>

    <h2 class="pg-h2">Temas de mesa</h2>
    <p class="muted tienda-sub">No cambian solo el fondo: cuanto más caro, más cosas ocurren en pantalla.</p>
    <div class="tienda-temas">
      ${porPrecio().map(([k, t]) => {
        const tengo = comprado(k);
        const activo = (S.tema || 'fieltro') === k;
        const puedo = saldo >= t.precio;
        return `<div class="tema-card ${activo ? 'activo' : ''} ${tengo ? 'tengo' : ''}" data-tema-card="${k}">
          <div class="tema-muestra" data-tema="${k}">
            <span class="tema-ico">${t.ico}</span>
            ${activo ? '<span class="tema-flag">en uso</span>' : ''}
          </div>
          <div class="tema-cuerpo">
            <b>${t.nombre}</b>
            <span class="tema-desc">${t.desc}</span>
            <span class="tema-dice">${t.dice}</span>
            ${(t.efectos || []).length
              ? `<span class="tema-fx">${t.efectos.map(f => `<i>${f}</i>`).join('')}</span>`
              : ''}
          </div>
          <button class="btn ${activo ? '' : tengo ? 'mint' : puedo ? 'gold' : ''}"
            data-comprar-tema="${k}"
            ${activo || (!tengo && !puedo) ? 'disabled' : ''}>
            ${activo ? 'En uso' : tengo ? 'Usar' : MONEDA.fmt(t.precio)}
          </button>
        </div>`;
      }).join('')}
    </div>

    <h2 class="pg-h2">Otros</h2>
    <div class="tienda-grid">
      ${CONSUMIBLES.map(it => `
        <div class="item">
          <div class="item-ico">${it.ico}</div>
          <div class="item-cuerpo">
            <b>${it.nombre}</b>
            <span>${it.desc}</span>
            <em>${it.estado()}</em>
          </div>
          <button class="btn ${saldo >= it.precio ? 'gold' : ''}" data-comprar="${it.id}"
            ${saldo < it.precio ? 'disabled' : ''}>${MONEDA.fmt(it.precio)}</button>
        </div>`).join('')}
    </div>
  </div>`;

  /* ---------------- consumibles ---------------- */
  host.querySelectorAll('[data-comprar]').forEach(b => {
    b.addEventListener('click', () => {
      const it = CONSUMIBLES.find(x => x.id === b.dataset.comprar);
      if (!it || !gastarFichas(it.precio)) { audio.fallo(); audio.bloqueado(); return; }
      it.accion();
      guardar();
      audio.caja();
      chispas(b, 10);
      monedasVolando(b, 6);
      toast(`<b>${it.nombre}</b> comprado`, { icono: it.ico, tono: 'gold' });
      emitir('progreso');
      vistaTienda(host);
    });
  });

  /* ---------------- temas ---------------- */
  host.querySelectorAll('[data-comprar-tema]').forEach(b => {
    b.addEventListener('click', () => {
      const k = b.dataset.comprarTema;
      const t = TEMAS[k];

      if (!comprado(k)) {
        if (!gastarFichas(t.precio)) {
          audio.fallo();
          toast(`Te faltan ${MONEDA.fmt(t.precio - Math.round(S.fichas))}`, { icono: MONEDA.ico });
          return;
        }
        S.compras['tema-' + k] = true;
        audio.caja();
        setTimeout(() => { audio.campanaGorda(); audio.aplauso(1.1); }, 260);
        confeti(50, 0.3);
        anuncio(t.nombre.toUpperCase(), t.dice);
        toast(`<b>${t.nombre}</b> desbloqueado · ${t.dice}`, { icono: t.ico, tono: 'gold', ms: 4200 });
        sumarXP(20);
      } else {
        audio.click();
      }

      S.tema = k;
      guardar();
      aplicarTema();
      emitir('progreso');
      vistaTienda(host);
    });
  });
}

// Se reexporta para no romper a quien ya importaba aplicarTema desde aquí.
export { aplicarTema };
