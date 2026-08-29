/* ============================================================
   pruebas/prueba.js — las comprobaciones del contenido de la app I1

   Se ejecuta dentro de `bundle.js`, con todos los módulos de las dos apps
   concatenados delante (ver `motor.py`). Devuelve un JSON con la lista de
   fallos; `probar.py` sale con código 1 si hay alguno.

   Lo que se comprueba aquí es lo que NO se ve leyendo el código:

     · que el reparto de la evidencia cuadre con los puntos reales de las
       pruebas del profesor — es el único sitio donde un error de dedo
       cambiaría el ranking entero en silencio;
     · que el modelo no produzca probabilidades imposibles ni costes de
       cero, por raro que sea el contenido que le entre;
     · que el plan coloque los 14 items y no invente enlaces;
     · que las plantillas apunten a sitios que existen.

   Lo que NO se comprueba: si la apuesta es acertada. Eso no lo sabe nadie
   hasta el 3 de septiembre.
   ============================================================ */

var FALLOS = [];
function ok(cond, msg) { if (!cond) FALLOS.push(msg); }
function casi(a, b, msg, tol) { ok(Math.abs(a - b) < (tol || 1e-9), msg + ' (' + a + ' vs ' + b + ')'); }

/* ------------------------------------------------------ 1. la evidencia */

(function () {
  // Cada problema de la tabla existe de verdad, con esos puntos.
  var unidades = {};
  PRUEBAS.forEach(function (pr) {
    pr.problemas.forEach(function (p) {
      unidades[p.id] = p.pts;
      (p.partes || []).forEach(function (a) { unidades[a.id] = a.pts; });
    });
  });

  EVIDENCIA.forEach(function (e) {
    ok(unidades[e.problema] !== undefined,
       'EVIDENCIA cita un problema que no existe: ' + e.problema);
    if (unidades[e.problema] !== undefined) {
      casi(e.pts, unidades[e.problema],
           'EVIDENCIA: los puntos de ' + e.problema + ' no son los de la prueba');
    }
    ok(POR_ID.get(e.prueba) !== undefined,
       'EVIDENCIA cita una prueba que no existe: ' + e.prueba);

    // Cada reparto suma 1 y solo menciona items reales.
    var suma = 0;
    Object.keys(e.reparto).forEach(function (i) {
      suma += e.reparto[i];
      ok(RUTA.some(function (x) { return x.i === Number(i); }),
         'EVIDENCIA: el reparto de ' + e.problema + ' cita el item ' + i + ', que no existe');
      ok(e.reparto[i] > 0, 'EVIDENCIA: reparto no positivo en ' + e.problema);
    });
    casi(suma, 1, 'EVIDENCIA: el reparto de ' + e.problema + ' no suma 1');
  });

  // No se cuenta dos veces lo mismo: o el problema entero, o sus apartados.
  var citados = {};
  EVIDENCIA.forEach(function (e) { citados[e.problema] = true; });
  PRUEBAS.forEach(function (pr) {
    pr.problemas.forEach(function (p) {
      var partes = (p.partes || []).filter(function (a) { return citados[a.id]; });
      ok(!(citados[p.id] && partes.length),
         'EVIDENCIA cuenta dos veces ' + p.id + ': el problema y sus apartados');
    });
  });

  // El total repartido son los puntos de las pruebas transcritas.
  var totalPruebas = 0;
  PRUEBAS.forEach(function (pr) {
    pr.problemas.forEach(function (p) { totalPruebas += p.pts; });
  });
  var totalEvidencia = EVIDENCIA.reduce(function (a, e) { return a + e.pts; }, 0);
  casi(totalEvidencia, totalPruebas,
       'EVIDENCIA no reparte todos los puntos de las pruebas pasadas');

  // Y ese total tiene que ser N_PRUEBAS veces lo que vale una I1.
  casi(totalPruebas, N_PRUEBAS * PUNTOS_I1,
       'Las pruebas transcritas no suman N_PRUEBAS x PUNTOS_I1');
})();

/* ------------------------------------------------------ 2. la apuesta */

(function () {
  RUTA.forEach(function (x) {
    var a = APUESTA[x.i];
    ok(a !== undefined, 'APUESTA no tiene entrada para el item ' + x.i);
    if (!a) return;
    ok(a.prior >= 0 && a.prior <= 1, 'APUESTA: prior fuera de [0,1] en el item ' + x.i);
    ok(a.siCae > 0 && a.siCae <= PUNTOS_I1,
       'APUESTA: siCae fuera de rango en el item ' + x.i);
    ok(typeof a.porQue === 'string' && a.porQue.length > 40,
       'APUESTA: al item ' + x.i + ' le falta el motivo escrito');
  });

  // Nadie sobra: APUESTA no habla de items inexistentes.
  Object.keys(APUESTA).forEach(function (i) {
    ok(RUTA.some(function (x) { return x.i === Number(i); }),
       'APUESTA habla del item ' + i + ', que no está en el temario');
  });
})();

/* ------------------------------------------------------ 3. el cálculo */

(function () {
  ok(FICHAS.length === RUTA.length,
     'FICHAS no tiene una ficha por item (' + FICHAS.length + ' vs ' + RUTA.length + ')');

  var suma = 0;
  FICHAS.forEach(function (f) {
    ok(f.p > 0 && f.p < 1, 'Probabilidad imposible en el item ' + f.i + ': ' + f.p);
    ok(f.coste >= 5, 'Coste demasiado bajo en el item ' + f.i + ': ' + f.coste);
    ok(f.coste % 5 === 0, 'El coste del item ' + f.i + ' no está redondeado a 5');
    ok(f.rendimiento > 0, 'Rendimiento no positivo en el item ' + f.i);
    ok(f.escalones > 0, 'El item ' + f.i + ' no tiene escalones: ¿cambió ejercicios.js?');
    suma += f.peso;
  });

  // La normalización tiene que devolver exactamente los puntos de la prueba.
  casi(suma, PUNTOS_I1, 'Los pesos normalizados no suman los puntos de la I1', 1e-6);

  // El suavizado hace lo que promete: nada baja a cero.
  var nunca = FICHAS.filter(function (f) { return f.veces === 0; });
  ok(nunca.length > 0, 'La prueba del suavizado no vale: todos los items han caído');
  nunca.forEach(function (f) {
    ok(f.p > 0.1, 'El item ' + f.i + ' no ha caído nunca y su probabilidad se hundió a ' + f.p);
  });

  // FICHAS viene ordenada por rendimiento, que es de lo que vive la vista.
  for (var k = 1; k < FICHAS.length; k++) {
    ok(FICHAS[k - 1].rendimiento >= FICHAS[k].rendimiento,
       'FICHAS no está ordenada por rendimiento en el puesto ' + (k + 1));
    ok(FICHAS[k].puesto === k + 1, 'Puesto mal numerado en la posición ' + k);
  }

  // Los tramos parten los 14 items, sin solapes ni huecos.
  var enTramos = 0, vistos = {};
  TRAMOS.forEach(function (t) {
    t.fichas.forEach(function (f) {
      ok(!vistos[f.i], 'El item ' + f.i + ' aparece en dos tramos');
      vistos[f.i] = true;
      enTramos++;
    });
  });
  ok(enTramos === FICHAS.length,
     'Los tramos no cubren los ' + FICHAS.length + ' items (cubren ' + enTramos + ')');
  TRAMOS.forEach(function (t) {
    ok(t.fichas.length > 0, 'El tramo "' + t.etq + '" quedó vacío');
  });

  // El titular no puede prometer más de lo que hay.
  ok(TITULAR.puntos > 0 && TITULAR.puntos < PUNTOS_I1,
     'TITULAR promete unos puntos imposibles: ' + TITULAR.puntos);
  ok(TITULAR.porcentajePuntos > TITULAR.porcentajeTiempo,
     'TITULAR ya no es un titular: el primer tramo no compra más de lo que cuesta');
  casi(TOTAL_MINUTOS, FICHAS.reduce(function (a, f) { return a + f.coste; }, 0),
       'TOTAL_MINUTOS no es la suma de los costes');
})();

/* ------------------------------------------------------ 4. el plan */

(function () {
  ok(PLAN.length === TOTAL_DIAS, 'TOTAL_DIAS no cuadra con PLAN');

  // Ningún item del temario se queda sin día.
  var huerfanos = itemsHuerfanos(RUTA.map(function (x) { return x.i; }));
  ok(huerfanos.length === 0,
     'El plan no coloca los items: ' + huerfanos.join(', '));

  // Ni se coloca dos veces, que sería estudiar lo mismo dos tardes.
  var veces = {};
  PLAN.forEach(function (d) {
    (d.items || []).forEach(function (i) { veces[i] = (veces[i] || 0) + 1; });
  });
  Object.keys(veces).forEach(function (i) {
    ok(veces[i] === 1, 'El item ' + i + ' está en ' + veces[i] + ' días del plan');
    ok(RUTA.some(function (x) { return x.i === Number(i); }),
       'El plan coloca el item ' + i + ', que no existe');
  });

  PLAN.forEach(function (d) {
    ok(minutosDe(d) > 0, 'El día ' + d.dia + ' no tiene nada que hacer');
    ok(minutosDe(d) <= 300,
       'El día ' + d.dia + ' pide ' + minutosDe(d) + ' minutos: no cabe en una tarde');
    ok(!isNaN(new Date(d.desde).getTime()), 'Fecha ilegible en el día ' + d.dia);
    ok(d.desde.indexOf('-04:00') > 0 || d.desde.indexOf('-03:00') > 0,
       'Al día ' + d.dia + ' le falta el desfase horario explícito');
    ok(typeof d.porQue === 'string' && d.porQue.length > 40,
       'Al día ' + d.dia + ' le falta el motivo escrito');
    (d.bloques || []).forEach(function (b) {
      ok(b.min > 0, 'Bloque sin minutos en el día ' + d.dia);
      ok(b.enlace.indexOf('#/') === 0, 'Enlace raro en el día ' + d.dia + ': ' + b.enlace);
    });
  });

  // Los días van en orden y el último es el de la prueba.
  for (var k = 1; k < PLAN.length; k++) {
    ok(new Date(PLAN[k].desde).getTime() > new Date(PLAN[k - 1].desde).getTime(),
       'Los días del plan no van en orden en el ' + PLAN[k].dia);
  }
  var ultimo = new Date(PLAN[PLAN.length - 1].desde);
  var fechaPrueba = new Date(EXAMEN.cuando);
  ok(ultimo.getUTCFullYear() === fechaPrueba.getUTCFullYear() &&
     ultimo.getUTCMonth() === fechaPrueba.getUTCMonth(),
     'El último día del plan no cae en el mes de la prueba');

  // `indiceDeHoy` es pura y se comporta en los tres regímenes.
  ok(indiceDeHoy(new Date('2026-08-01T12:00:00-04:00').getTime()) === -1,
     'indiceDeHoy: antes de empezar debería dar -1');
  ok(indiceDeHoy(new Date(PLAN[0].desde).getTime()) === 0,
     'indiceDeHoy: el primer día debería dar 0');
  ok(indiceDeHoy(new Date('2026-09-10T12:00:00-04:00').getTime()) === PLAN.length,
     'indiceDeHoy: después del plan debería dar PLAN.length');
  ok(diaDeHoy(new Date('2026-08-30T12:00:00-04:00').getTime()).dia === 3,
     'diaDeHoy: el 30 de agosto debería ser el día 3');

  // El modo lectura abarata de verdad, que es su única razón de ser.
  PLAN.forEach(function (d) {
    if (d.modo !== 'lectura') return;
    (d.items || []).forEach(function (i) {
      ok(minutosDeItem(d, i) < costeDe(i),
         'El modo lectura del día ' + d.dia + ' no abarata el item ' + i);
    });
  });
})();

/* ------------------------------------------------------ 5. las plantillas */

(function () {
  var rutasVivas = ['#/i1', '#/i1/pruebas', '#/i1/plantillas'];
  var idsEstilo = {};
  ESTILO.forEach(function (e) { idsEstilo[e.id] = true; });

  PLANTILLAS.forEach(function (p) {
    ok(p.pasos.length >= 3, 'La plantilla ' + p.id + ' tiene menos de 3 pasos');
    ok(p.instancias.length > 0, 'La plantilla ' + p.id + ' no dice dónde se ha visto');
    ok(typeof p.trampa === 'string' && p.trampa.length > 30,
       'A la plantilla ' + p.id + ' le falta la trampa');
    ok(typeof p.cuando === 'string' && p.cuando.length > 30,
       'A la plantilla ' + p.id + ' le falta el "cuándo"');

    (p.estilo || []).forEach(function (e) {
      ok(idsEstilo[e], 'La plantilla ' + p.id + ' cita un estilo inexistente: ' + e);
    });

    p.instancias.forEach(function (x) {
      var r = x.ruta;
      var vale = rutasVivas.indexOf(r) >= 0;
      var mItem = r.match(/^#\/i1\/ej\/(\d+)$/);
      var mPr = r.match(/^#\/i1\/prueba\/(.+)$/);
      var mPt = r.match(/^#\/i1\/plantillas\/(.+)$/);
      if (mItem) vale = RUTA.some(function (y) { return y.i === Number(mItem[1]); });
      if (mPr) vale = POR_ID.get(mPr[1]) !== undefined;
      if (mPt) vale = PLANTILLAS_POR_ID.get(mPt[1]) !== undefined;
      ok(vale, 'La plantilla ' + p.id + ' enlaza a algo que no existe: ' + r);
    });
  });

  // Los ids son únicos: la URL de cada plantilla depende de ello.
  var vistos = {};
  PLANTILLAS.forEach(function (p) {
    ok(!vistos[p.id], 'Id de plantilla repetido: ' + p.id);
    vistos[p.id] = true;
  });

  // El plan solo enlaza a plantillas que existen.
  PLAN.forEach(function (d) {
    (d.bloques || []).forEach(function (b) {
      var m = b.enlace.match(/^#\/i1\/plantillas\/(.+)$/);
      if (m) ok(PLANTILLAS_POR_ID.get(m[1]) !== undefined,
                'El día ' + d.dia + ' enlaza a la plantilla ' + m[1] + ', que no existe');
    });
  });
})();

/* ------------------------------------------------------ 6. lo que no debe volver */

(function () {
  // Las pantallas retiradas no pueden reaparecer por la puerta de atrás:
  // si un enlace del contenido apunta ahí, el usuario acaba en un aviso.
  var muertas = ['#/i1/vf', '#/i1/chuleta', '#/i1/repaso', '#/i1/triaje', '#/ruleta', '#/bombo'];
  var textos = [];
  PLAN.forEach(function (d) {
    (d.bloques || []).forEach(function (b) { textos.push(b.enlace); });
  });
  PLANTILLAS.forEach(function (p) {
    p.instancias.forEach(function (x) { textos.push(x.ruta); });
  });
  textos.forEach(function (t) {
    muertas.forEach(function (m) {
      ok(t.indexOf(m) !== 0, 'Un enlace apunta a una pantalla retirada: ' + t);
    });
  });
})();

return JSON.stringify({ FALLOS: FALLOS, total: FALLOS.length }, null, 2);
