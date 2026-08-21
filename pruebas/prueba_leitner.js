var fallos = [];
function chk(c, m) { if (!c) fallos.push(m); }

/* Un azar reproducible: sin esto una suite que baraja falla un dia de cada
   veinte y nadie sabe por que. */
function azarFijo(semilla) {
  var s = semilla;
  return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}

function mazo(n) {
  var out = [];
  for (var i = 1; i <= n; i++) out.push({ id: 'c' + i, q: 'pregunta ' + i });
  return out;
}

/* ---------------------------------------------------------- arranque */

var est = nuevaSesion(mazo(10), azarFijo(7));
chk(est.total === 10, "total mal: " + est.total);
chk(est.cola.length === 10, "la cola no arranca con las 10");
chk(progreso(est).pendientes === 10, "pendientes mal al arrancar");
chk(progreso(est).porcentaje === 0, "porcentaje mal al arrancar");
chk(!terminada(est), "dice terminada con 10 cartas dentro");
chk(est.cola.every(function (e) { return e.caja === 1; }), "alguna carta no arranca en la caja 1");

/* Todas empiezan en la caja 1 */
chk(progreso(est).cajas[0] === 10, "las 10 deberian estar en la caja 1");
chk(progreso(est).cajas.length === CAJAS, "progreso() no reporta " + CAJAS + " cajas");

/* Un mazo vacio no puede romper nada ni dejar la barra en NaN */
var vacia = nuevaSesion([], azarFijo(1));
chk(siguiente(vacia) === null, "un mazo vacio deberia dar null");
chk(terminada(vacia), "un mazo vacio deberia estar terminado");
chk(progreso(vacia).porcentaje === 100, "porcentaje NaN con mazo vacio");

/* Los duplicados se caen: dos veces la misma carta seria contarla dos veces */
var conDup = nuevaSesion([{ id: 'a' }, { id: 'a' }, { id: 'b' }], azarFijo(3));
chk(conDup.total === 2, "no ha quitado el duplicado: " + conDup.total);

/* ---------------------------------------------------------- siguiente() */

/* Es una consulta, no un paso: llamarla dos veces da lo mismo */
var s1 = siguiente(est), s2 = siguiente(est);
chk(s1 && s2 && s1.id === s2.id, "siguiente() no es idempotente");
chk(est.vistas === 0, "siguiente() ha movido el marcador");

/* Nunca repite la de antes SI HAY ALTERNATIVA. Con una sola carta viva en la
   cola no queda mas remedio que repetirla, asi que solo se cuentan las
   repeticiones que se podrian haber evitado. */
var repes = 0, previa = null, evitables = 0;
var estR = nuevaSesion(mazo(6), azarFijo(11));
for (var i = 0; i < 60 && !terminada(estR); i++) {
  var habiaAlternativa = estR.cola.length > 1;
  var c = siguiente(estR);
  if (habiaAlternativa) {
    evitables++;
    if (previa && c.id === previa) repes++;
  }
  previa = c.id;
  calificar(estR, c.id, i % 4);
}
chk(evitables > 10, "la prueba de repeticiones apenas ha ejercitado nada");
chk(repes === 0, "ha repetido la carta anterior " + repes + " veces pudiendo no hacerlo");

/* ---------------------------------------------------------- terminacion

   Es la propiedad que justifica este modulo: la cola llega a cero. Se
   comprueba con cada grado por separado y con una mezcla. */

function jugar(n, elegirGrado, tope) {
  var e = nuevaSesion(mazo(n), azarFijo(n * 13 + 1));
  var pasos = 0;
  while (!terminada(e) && pasos < tope) {
    var carta = siguiente(e);
    if (!carta) break;
    calificar(e, carta.id, elegirGrado(pasos, carta));
    pasos++;
  }
  return { est: e, pasos: pasos };
}

var TOPE = 100000;

/* Todo "Bien": CAJAS subidas por carta (1->2->3->fuera con CAJAS=3) */
var rBien = jugar(20, function () { return 2; }, TOPE);
chk(terminada(rBien.est), "con todo 'Bien' la sesion no termina");
chk(rBien.pasos === 20 * CAJAS,
    "con todo 'Bien' deberian ser " + CAJAS + " por carta (" + (20 * CAJAS) + "), son " + rBien.pasos);
chk(progreso(rBien.est).dominadas === 20, "no ha dominado las 20");
chk(progreso(rBien.est).porcentaje === 100, "porcentaje final != 100");

/* Todo "Facil": sube de dos en dos */
var rFacil = jugar(20, function () { return 3; }, TOPE);
chk(terminada(rFacil.est), "con todo 'Facil' la sesion no termina");
chk(rFacil.pasos === 20 * Math.ceil(CAJAS / 2),
    "con todo 'Facil' deberian ser " + Math.ceil(CAJAS / 2) + " por carta, son " + rFacil.pasos);
chk(rFacil.pasos < rBien.pasos, "'Facil' deberia despachar antes que 'Bien'");

/* Mezcla realista: se falla una de cada cuatro, al azar, y aun asi acaba.

   El azar aqui NO es decoracion. Con un patron periodico —fallar en cada
   cuarta calificacion— la sesion puede no terminar nunca, y no es un fallo
   del motor: cuando queda una sola carta en la cola, esa carta recibe el
   patron entero, y si el fallo llega antes de acumular CAJAS aciertos
   seguidos, vuelve a la caja 1 para siempre. Es la semantica correcta de
   Leitner (lo que fallas no se gradua) y la misma que tiene Anki. Se prueba
   con azar porque es lo que se parece a una persona. */
var azarGrado = azarFijo(4242);
var rMezcla = jugar(30, function () { return azarGrado() < 0.25 ? 0 : 2; }, TOPE);
chk(terminada(rMezcla.est), "con fallos al azar la sesion no termina");
chk(rMezcla.pasos < TOPE, "la mezcla se ha comido el tope");
chk(progreso(rMezcla.est).fallos > 0, "no ha contado ningun fallo");
chk(rMezcla.pasos > rBien.pasos, "fallar deberia alargar la sesion");

/* Todo "Otra vez" NO termina, y eso es correcto: si no te sabes nada, la
   cola no baja. Lo que si tiene que pasar es que no CREZCA. */
var rNunca = jugar(5, function () { return 0; }, 500);
chk(!terminada(rNunca.est), "con todo 'Otra vez' no deberia terminar");
chk(rNunca.est.cola.length === 5, "la cola ha cambiado de tamano: " + rNunca.est.cola.length);
chk(rNunca.est.cola.every(function (e) { return e.caja === 1; }),
    "'Otra vez' deberia devolver todas a la caja 1");

/* Todo "Dificil" tampoco termina, pero deja las cartas donde estaban */
var estD = nuevaSesion(mazo(4), azarFijo(5));
for (var d = 0; d < 40; d++) { var cd = siguiente(estD); calificar(estD, cd.id, 1); }
chk(!terminada(estD), "'Dificil' no deberia hacer avanzar la sesion");
chk(estD.cola.every(function (e) { return e.caja === 1; }), "'Dificil' ha movido de caja");

/* ---------------------------------------------------------- las cajas */

var estC = nuevaSesion(mazo(1), azarFijo(2));
chk(cajaDe(estC, 'c1') === 1, "no arranca en la caja 1");
chk(calificar(estC, 'c1', 2).caja === 2, "'Bien' deberia subir a la 2");
chk(calificar(estC, 'c1', 0).caja === 1, "'Otra vez' deberia devolver a la 1");
chk(calificar(estC, 'c1', 1).caja === 1, "'Dificil' no deberia mover de caja");
chk(calificar(estC, 'c1', 3).caja === 3, "'Facil' deberia subir dos cajas");

/* Salir por arriba es lo unico que domina una carta */
var estF = nuevaSesion(mazo(1), azarFijo(4));
var res = null;
for (var k = 0; k < CAJAS; k++) res = calificar(estF, 'c1', 2);
chk(res.dominada === true, "no se ha dominado tras " + CAJAS + " aciertos");
chk(cajaDe(estF, 'c1') === 0, "sigue en la cola despues de dominarse");
chk(terminada(estF), "la sesion de una carta no ha terminado");

/* Calificar una carta que ya salio no puede romper el marcador */
var antes = progreso(estF).vistas;
calificar(estF, 'c1', 2);
chk(progreso(estF).vistas === antes, "calificar una carta fuera de la cola mueve el marcador");
calificar(estF, 'no-existe', 2);
chk(progreso(estF).vistas === antes, "calificar un id inexistente mueve el marcador");

/* Las cajas suman siempre lo que queda en la cola */
var estS = nuevaSesion(mazo(12), azarFijo(9));
for (var t = 0; t < 25 && !terminada(estS); t++) {
  var cs = siguiente(estS);
  calificar(estS, cs.id, t % 3);
  var pr = progreso(estS);
  var suma = pr.cajas.reduce(function (a, b) { return a + b; }, 0);
  chk(suma === pr.pendientes, "las cajas suman " + suma + " y hay " + pr.pendientes + " pendientes");
  chk(pr.dominadas + pr.pendientes === pr.total,
      "dominadas + pendientes != total en el paso " + t);
}

return JSON.stringify({
  FALLOS: fallos,
  comprobaciones: 'cajas de Leitner',
  pasosBien: rBien.pasos, pasosFacil: rFacil.pasos, pasosMezcla: rMezcla.pasos
}, null, 1);
