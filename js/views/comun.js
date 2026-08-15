/* ============================================================
   views/comun.js — trozos de pantalla que comparten varias vistas
   ============================================================ */

/**
 * La pantalla de "esto no existe".
 *
 * Importa más de lo que parece: esta página es pública y se llega a ella por
 * enlaces que alguien pegó en un chat. Un enlace viejo o mal copiado tiene que
 * dejar al visitante dentro de la app, no delante de un `<h1>` a secas.
 */
export function noEncontrado(host, { que, sub = '', volver, volverTxt }) {
  host.innerHTML = `
  <div class="pagina estrecha center vacio-404">
    <div class="vacio-ico">🕳️</div>
    <h1>${que}</h1>
    <p class="muted">${sub ||
      'El enlace apunta a algo que no existe. Puede que se haya copiado a medias, o que la numeración haya cambiado.'}</p>
    <div class="vacio-acciones">
      <a class="btn gold big" href="${volver}">${volverTxt}</a>
      <a class="btn ghost" href="#/">Ir a la portada</a>
      <a class="btn ghost" href="#/ruleta">🎰 A la ruleta</a>
    </div>
  </div>`;
}
