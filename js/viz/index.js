/* ============================================================
   viz/index.js — registro de visualizaciones

   Aquí no hay lógica de dibujo: solo la lista de qué existe, qué ilustra
   cada cosa y dónde vive. El motor y las utilidades están en `lienzo.js`,
   que NO importa nada de esta carpeta — así el grafo de módulos no tiene
   ciclos y `pruebas/probar_vistas.py` puede enlazarlo sin trucos.

   Cada entrada lleva `ref`: el id del teorema, lema, definición u
   observación que la visualización explica. Es lo que deja a la galería
   (#/viz) enlazar cada dibujo con su enunciado sin mantener una segunda
   tabla a mano.
   ============================================================ */

import { rejilla } from './rejilla.js';
import { cubos } from './cubos.js';
import { cantor } from './cantor.js';
import { cubrir } from './cubrir.js';
import { epsilon } from './epsilon.js';
import { distancia } from './distancia.js';
import { hiperbola } from './hiperbola.js';
import { continuidad } from './continuidad.js';
import { littlewood } from './littlewood.js';
import { invariancia } from './invariancia.js';
import { niveles } from './niveles.js';
import { limites } from './limites.js';
import { minkowski } from './minkowski.js';
import { vitali } from './vitali.js';
import { egorov } from './egorov.js';
import { simples } from './simples.js';

export const VIZ = [
  { id: 'rejilla', fn: rejilla, sec: 's1', ref: 'lema-1.1',
    titulo: 'La rejilla de los Lemas 1.1 y 1.2',
    que: 'Prolongar los lados y contar piezas. Si ninguna se repite hay igualdad; si alguna se repite, ≤.' },

  { id: 'cubos', fn: cubos, sec: 's1', ref: 'thm-1.4',
    titulo: 'Descomposición diádica',
    que: 'El algoritmo del Teorema 1.4 corriendo de verdad: aceptar, descartar, bisecar.' },

  { id: 'cantor', fn: cantor, sec: 's1', ref: null,
    titulo: 'El conjunto de Cantor',
    que: 'La longitud se va a cero y los puntos se quedan. Y los Cantor gordos, que miden más que cero.' },

  { id: 'cubrir', fn: cubrir, sec: 's2', ref: 'def-medida-exterior',
    titulo: 'Tapar y pagar',
    que: 'La factura ∑|Qⱼ| bajando hacia el área sin llegar nunca: por eso es ínfimo y no mínimo.' },

  { id: 'epsilon', fn: epsilon, sec: 's2', ref: 'obs-2',
    titulo: 'El truco del ε2⁻ʲ',
    que: 'Repartir un presupuesto ε entre infinitas cosas. Y de paso, por qué ℚ∩[0,1] mide cero.' },

  { id: 'distancia', fn: distancia, sec: 's2', ref: 'obs-4',
    titulo: 'Distancia positiva, no solo disjuntos',
    que: 'Cuando los cubos caben en la franja, el recubrimiento se parte solo. Con d = 0 ya no.' },

  { id: 'hiperbola', fn: hiperbola, sec: 's3', ref: 'lema-3.1',
    titulo: 'Dos cerrados a distancia cero',
    que: 'La rama xy = 1 y el eje x. La cámara se aleja y el hueco se va a cero sin llegar.' },

  { id: 'continuidad', fn: continuidad, sec: 's3', ref: 'cor-3.3',
    titulo: 'Continuidad de la medida',
    que: 'Creciente siempre funciona. Decreciente necesita medida finita, y (k, ∞) enseña por qué.' },

  { id: 'littlewood', fn: littlewood, sec: 's3', ref: 'thm-3.4',
    titulo: 'Casi una unión finita de cubos',
    que: 'El primer principio de Littlewood, con la diferencia simétrica pintada exacta.' },

  { id: 'invariancia', fn: invariancia, sec: 's3', ref: null,
    titulo: 'Traslación, dilatación, reflexión',
    que: 'Las tres llevan cubos en cubos. De ahí sale el δᵈ, y de ahí el exponente de Brunn–Minkowski.' },

  { id: 'vitali', fn: vitali, sec: 's3', ref: 'thm-3.6',
    titulo: 'Los trasladados de Vitali',
    que: 'Copias disjuntas encajadas entre [0,1] y [−1,2]: la serie no puede sumar lo que debería.' },

  { id: 'niveles', fn: niveles, sec: 's4', ref: 'def-funcion-medible',
    titulo: 'Los conjuntos de nivel',
    que: 'La recta y = a baja y {f < a} se pinta en el eje. Eso es todo lo que pide la definición.' },

  { id: 'limites', fn: limites, sec: 's4', ref: null,
    titulo: 'Las continuas no aguantan límites',
    que: 'xⁿ en [0,1]: todas continuas, el límite salta. Las medibles sí aguantan, y por eso existe la teoría.' },

  { id: 'simples', fn: simples, sec: 's4', ref: 'thm-4.1',
    titulo: 'La escalera φ_k ↗ f',
    que: 'Truncar y rebanar, redondeando siempre hacia abajo: por eso los escalones nunca bajan.' },

  { id: 'egorov', fn: egorov, sec: 's4', ref: 'thm-4.4',
    titulo: 'Egorov: la joroba viajera',
    que: 'Converge en cada punto y nunca uniformemente — salvo que quites un poquito.' },

  { id: 'minkowski', fn: minkowski, sec: 's5', ref: 'thm-5.1',
    titulo: 'A + B y Brunn–Minkowski',
    que: 'Una copia de B en cada punto de A. Y la igualdad, exactamente cuando son homotéticos.' }
];

const POR_ID = new Map(VIZ.map(v => [v.id, v]));

export function viz(id) { return POR_ID.get(id) || null; }

export function montarViz(nombre, host) {
  const v = POR_ID.get(nombre);
  if (!v || !host) return;
  try { v.fn(host); }
  catch (e) {
    console.error('viz', nombre, e);
    host.innerHTML = `<p class="muted">No se pudo dibujar esta visualización.</p>`;
  }
}
