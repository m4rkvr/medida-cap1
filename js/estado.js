/* ============================================================
   estado.js — lo poco que la app necesita recordar

   Esta página NO GUARDA NADA. No hay cuentas, no hay progreso, no
   hay racha de días, y en particular no hay `localStorage`: lo de
   aquí vive en memoria y muere al recargar. Es a propósito — que
   cualquiera pueda abrirla y usarla sin dejar rastro es justo lo
   que la hace fácil de publicar y de mantener.

   Lo único que sobrevive a una recarga es la selección de la
   ruleta, y sobrevive porque viaja en la URL (ver js/bombo.js),
   no porque se guarde en ningún sitio.
   ============================================================ */

/**
 * Preferencias de interfaz. Se tocan desde Ajustes y desde el HUD.
 * Es un objeto mutable a propósito: los módulos lo leen en vivo, sin
 * suscribirse a nada, igual que hacían con `S.ajustes`.
 */
export const AJUSTES = {
  sonido: true,
  sonidoUI: true,
  volumen: 0.7,
  tema: 'fieltro'
};

/* ------------------------------------------------------------ eventos */

const oyentes = new Map();

export function on(evento, fn) {
  if (!oyentes.has(evento)) oyentes.set(evento, new Set());
  oyentes.get(evento).add(fn);
  return () => oyentes.get(evento).delete(fn);
}

export function emitir(evento, dato) {
  const set = oyentes.get(evento);
  if (set) for (const fn of set) { try { fn(dato); } catch (e) { console.error(e); } }
}

/* ------------------------------------------------------------ movimiento */

/** ¿Pidió el sistema menos animación? Lo respetan los temas y los efectos. */
export function quieto() {
  return !!(typeof window !== 'undefined' && window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
