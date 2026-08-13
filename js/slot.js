/* ============================================================
   slot.js — "La Ruleta de Lebesgue"
   Tres rodillos; el resultado elige el mazo de la próxima sesión.
   ============================================================ */

import { S, guardar, gastarFichas, emitir } from './store.js';
import * as audio from './audio.js';
import { confeti, lluviaMonedas, toast, destello } from './fx.js';
import { revisar as revisarLogros } from './logros.js';

export const SIMBOLOS = [
  { s: '🎲', mazo: 'cubos',      nombre: 'Cubos y abiertos' },
  { s: '📏', mazo: 'exterior',   nombre: 'Medida exterior' },
  { s: '🧩', mazo: 'medibles',   nombre: 'Conjuntos medibles' },
  { s: '📈', mazo: 'funciones',  nombre: 'Funciones medibles' },
  { s: '🍰', mazo: 'cantor',     nombre: 'Cantor' },
  { s: '💎', mazo: 'vitali',     nombre: 'No medibles' },
  { s: '⚔️', mazo: 'littlewood', nombre: 'Littlewood' },
  { s: '💠', mazo: 'brunn',      nombre: 'Brunn–Minkowski' },
  { s: '🃏', mazo: 'todos',      nombre: 'Comodín · todos los mazos' }
];

export const COSTE_GIRO = 30;

export function girosGratis() { return S.slot.girosGratisHoy || 0; }

export function puedeGirar() {
  return girosGratis() > 0 || S.fichas >= COSTE_GIRO;
}

/**
 * Monta la tragamonedas en `host`. `alResultado(mazo, esTriple)` se llama al parar.
 */
export function montarSlot(host, alResultado) {
  host.innerHTML = `
    <div class="slot">
      <div class="slot-marco">
        <div class="slot-luces"></div>
        <div class="slot-rodillos">
          ${[0, 1, 2].map(i => `
            <div class="rodillo" data-r="${i}">
              <div class="rodillo-cinta">
                ${SIMBOLOS.concat(SIMBOLOS).map(x => `<span>${x.s}</span>`).join('')}
              </div>
            </div>`).join('')}
        </div>
        <div class="slot-linea"></div>
      </div>
      <div class="slot-pie">
        <div class="slot-info" data-info>Gira para elegir tu mazo de repaso</div>
        <button class="btn gold big slot-palanca" data-girar></button>
      </div>
    </div>`;

  const btn = host.querySelector('[data-girar]');
  const info = host.querySelector('[data-info]');
  const cintas = [...host.querySelectorAll('.rodillo-cinta')];
  let girando = false;

  function pintarBoton() {
    const g = girosGratis();
    btn.disabled = girando || !puedeGirar();
    btn.innerHTML = girando
      ? '🎰 Girando…'
      : g > 0
        ? `🎰 Girar  ·  <b>gratis</b> (${g})`
        : `🎰 Girar  ·  ${COSTE_GIRO} 🪙`;
  }

  /** Alto real de una celda; el CSS lo cambia en pantallas pequeñas. */
  function altoCelda() {
    const celda = host.querySelector('.rodillo-cinta span');
    return celda ? celda.getBoundingClientRect().height || 84 : 84;
  }

  function posicionar(cinta, idx, animar) {
    const y = -(idx * altoCelda());
    cinta.style.transition = animar ? 'transform .55s cubic-bezier(.15,.9,.25,1)' : 'none';
    cinta.style.transform = `translateY(${y}px)`;
  }

  // Posición inicial aleatoria
  cintas.forEach(c => posicionar(c, Math.floor(Math.random() * SIMBOLOS.length), false));

  btn.addEventListener('click', () => {
    if (girando || !puedeGirar()) return;

    if (girosGratis() > 0) {
      S.slot.girosGratisHoy -= 1;
    } else if (!gastarFichas(COSTE_GIRO)) {
      return;
    }

    girando = true;
    S.stats.girosSlot = (S.stats.girosSlot || 0) + 1;
    guardar();
    pintarBoton();
    info.textContent = '…';
    host.querySelector('.slot').classList.add('girando');
    audio.despertar();
    audio.girarRodillos(1.9);

    // Resultado: sesgo hacia los mazos con más tarjetas pendientes
    const objetivos = [0, 1, 2].map(() => Math.floor(Math.random() * SIMBOLOS.length));
    // 1 de cada 12 giros se fuerza a triple, para que el jackpot exista de verdad
    if (Math.random() < 1 / 12) { objetivos[1] = objetivos[0]; objetivos[2] = objetivos[0]; }

    const vueltas = [12, 17, 22];
    const alto = altoCelda();
    cintas.forEach((c, i) => {
      // Giro largo: se lleva la cinta muy abajo y luego se recoloca sin animación
      c.style.transition = `transform ${1.0 + i * 0.35}s cubic-bezier(.25,.1,.2,1)`;
      c.style.transform = `translateY(${-(vueltas[i] * SIMBOLOS.length + objetivos[i]) * alto}px)`;

      setTimeout(() => {
        posicionar(c, objetivos[i], false);
        audio.pararRodillo(i);
        c.parentElement.classList.add('para');
        setTimeout(() => c.parentElement.classList.remove('para'), 260);
      }, 1000 + i * 350);
    });

    setTimeout(() => {
      girando = false;
      host.querySelector('.slot').classList.remove('girando');
      const simbolos = objetivos.map(i => SIMBOLOS[i]);
      const triple = simbolos[0].mazo === simbolos[1].mazo && simbolos[1].mazo === simbolos[2].mazo;
      const doble = !triple && (simbolos[0].mazo === simbolos[1].mazo
        || simbolos[1].mazo === simbolos[2].mazo
        || simbolos[0].mazo === simbolos[2].mazo);

      // Mazo elegido: el que más se repita, o el del rodillo central
      let mazo = simbolos[1].mazo;
      if (simbolos[0].mazo === simbolos[2].mazo) mazo = simbolos[0].mazo;
      if (doble) {
        mazo = simbolos[0].mazo === simbolos[1].mazo ? simbolos[0].mazo
             : simbolos[1].mazo === simbolos[2].mazo ? simbolos[1].mazo
             : simbolos[0].mazo;
      }

      if (triple) {
        S.stats.triples = (S.stats.triples || 0) + 1;
        S.slot.multiplicadorSesion = 3;
        guardar();
        audio.jackpot();
        lluviaMonedas(60);
        confeti(110, 0.3);
        info.innerHTML = `<b class="slot-jackpot">¡TRIPLE ${simbolos[0].s}!</b> · próxima sesión a <b>×3</b>`;
        toast(`<b>JACKPOT</b> · ${simbolos[0].nombre} a ×3`, { icono: '🎰', tono: 'gold', ms: 4200 });
      } else if (doble) {
        S.slot.multiplicadorSesion = 1.5;
        guardar();
        destello('rgba(62,224,165,.18)');
        audio.racha(4);
        info.innerHTML = `<b>Pareja ${simbolos.find((s, i) => simbolos.filter(t => t.mazo === s.mazo).length > 1).s}</b> · sesión a <b>×1.5</b> en <b>${nombreMazo(mazo)}</b>`;
      } else {
        S.slot.multiplicadorSesion = 1;
        guardar();
        info.innerHTML = `Te toca <b>${nombreMazo(mazo)}</b> ${simbolos[1].s}`;
      }

      S.slot.ultimoResultado = mazo;
      guardar();
      pintarBoton();
      emitir('progreso');
      revisarLogros();
      if (alResultado) alResultado(mazo, triple);
    }, 1000 + 2 * 350 + 400);
  });

  pintarBoton();
}

function nombreMazo(m) {
  const s = SIMBOLOS.find(x => x.mazo === m);
  return s ? s.nombre : m;
}
