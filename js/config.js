/* ============================================================
   config.js — a dónde se conecta la app

   Rellenar las dos constantes de abajo con los datos del proyecto de
   Supabase (Project Settings → Data API). Mientras estén sin tocar,
   `configurada()` devuelve false y la app funciona exactamente como
   siempre: todo en localStorage, sin red y sin cuentas.
   ============================================================ */

/* ------------------------------------------------------------ Supabase */

/**
 * Estas dos constantes son PÚBLICAS a propósito y van en el código sin
 * ningún problema: la clave `anon` está pensada para viajar en el
 * navegador de cualquiera. Lo que protege los datos no es esconderla,
 * es RLS (row level security) en la base, donde cada política exige
 * `usuario_id = auth.uid()`.
 *
 * Dicho de otro modo: si RLS estuviera mal, esconder la clave no
 * salvaría nada; y estando bien, publicarla no cuesta nada. Que no se
 * "arregle" moviéndolas a un archivo aparte — no hay nada que ocultar.
 *
 * La que NO va aquí jamás es la `service_role`: esa se salta RLS entera
 * y solo tiene sentido en el panel de Supabase.
 */
export const SUPABASE_URL  = 'https://TU-PROYECTO.supabase.co';
export const SUPABASE_ANON = 'PEGA-AQUI-LA-CLAVE-ANON';

/** ¿Hay algo real que usar, o seguimos en modo solo-local? */
export function configurada() {
  return !SUPABASE_URL.includes('TU-PROYECTO') &&
         !SUPABASE_ANON.startsWith('PEGA-AQUI');
}

/* ------------------------------------------------------------ correos UC */

/**
 * Dominios aceptados. Esta lista tiene un gemelo en SQL, dentro de
 * `es_uc()` en migraciones/001_esquema.sql y del trigger `solo_uc` en
 * 002_invariantes.sql. Si se toca aquí, hay que tocarlo allí: el de
 * aquí solo da un mensaje de error temprano y legible, el que manda de
 * verdad es el de la base.
 */
export const DOMINIOS_UC = ['uc.cl', 'estudiante.uc.cl'];

/**
 * Primera de las tres capas que filtran el correo (ver PLAN-NUBE.md).
 * Solo sirve para avisar antes de gastar un correo: quien se la salte
 * se estrella igual contra el trigger de registro y contra RLS.
 */
export function esCorreoUC(correo) {
  const c = String(correo || '').trim().toLowerCase();
  // Un solo '@', y con algo a cada lado
  const partes = c.split('@');
  if (partes.length !== 2 || !partes[0]) return false;
  return DOMINIOS_UC.includes(partes[1]);
}
