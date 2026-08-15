/* ============================================================
   content/examen.js — la prueba que viene

   Un solo sitio donde cambiar la fecha, y funciones puras para
   calcular lo que falta. Cuando la prueba pase, o se actualiza la
   fecha a la siguiente o se pone `EXAMEN = null` y la cuenta atrás
   desaparece de toda la app sin tocar ninguna vista.
   ============================================================ */

/**
 * `cuando` lleva el desfase horario ESCRITO A MANO, y es lo único
 * delicado de este archivo.
 *
 * Si se pusiera '2026-09-03T17:30' a secas, cada navegador lo leería en
 * SU zona horaria: a un compañero conectado desde Europa le faltarían
 * seis horas de menos, y a quien tenga el reloj del portátil mal puesto,
 * cualquier cosa. Con el desfase explícito la fecha es un instante
 * absoluto y la cuenta atrás sale igual en todas partes.
 *
 * Chile está en UTC−4 el 3 de septiembre de 2026: el horario de verano
 * de ese año entra el día 6. Si se cambia la fecha a otra, hay que
 * comprobar el desfase — entre septiembre y abril Chile va en UTC−3.
 */
export const EXAMEN = {
  nombre: 'Interrogación 1',
  cuando: '2026-09-03T17:30:00-04:00',
  etiqueta: 'jueves 3 de septiembre, 17:30',
  zona: 'hora de Chile'
};

/** Cuánto dura la prueba, para saber cuándo dejar de anunciarla. */
const DURACION_MS = 3 * 60 * 60 * 1000;

/**
 * Lo que falta para una fecha ISO.
 * Devuelve `{ ms, dias, horas, minutos, segundos, fase }`, donde `fase` es
 * 'antes' | 'durante' | 'despues'. Es pura: se le puede pasar un `ahora`
 * cualquiera, que es lo que la hace comprobable sin esperar a septiembre.
 */
export function faltaPara(iso, ahora = Date.now()) {
  const objetivo = new Date(iso).getTime();
  if (!Number.isFinite(objetivo)) return null;

  const ms = objetivo - ahora;
  const fase = ms > 0 ? 'antes'
             : ms > -DURACION_MS ? 'durante'
             : 'despues';

  const t = Math.max(0, ms);
  return {
    ms,
    fase,
    dias:     Math.floor(t / 86400000),
    horas:    Math.floor(t / 3600000) % 24,
    minutos:  Math.floor(t / 60000) % 60,
    segundos: Math.floor(t / 1000) % 60
  };
}

/** El examen que hay que anunciar ahora mismo, o null si no hay ninguno. */
export function examenVigente(ahora = Date.now()) {
  if (!EXAMEN) return null;
  const f = faltaPara(EXAMEN.cuando, ahora);
  if (!f || f.fase === 'despues') return null;
  return { ...EXAMEN, falta: f };
}
