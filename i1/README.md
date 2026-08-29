# Interrogación 1

App de una sola pregunta: **¿qué estudio ahora?**

No es un índice del capítulo — eso es `../casino-medida/`, que sigue entera.
Esta es la versión de cinco días antes de la prueba: cinco pantallas, y el
temario puesto en el orden en el que conviene atacarlo.

```
./start.command          # sirve en localhost y abre el navegador
./pruebas/probar.command # las tres suites
```

Se sirve desde la carpeta **padre** (la URL acaba en `/i1/`) porque la mitad
de los módulos vienen de `../casino-medida/` por import relativo. Nada de
código duplicado: el contenido matemático vive todo allí, y aquí solo está lo
que esta app añade.

---

## Lo que hay

| Pantalla | Hash | Qué responde |
|---|---|---|
| Hoy | `#/` | Qué toca esta tarde, calculado de la fecha |
| El plan | `#/i1/plan` | Los siete días, y qué se cae si pierdes uno |
| El temario | `#/i1` | Los 14 items **ordenados por lo que cae** |
| Un item | `#/i1/ej/:i` | La ficha de apuesta y el contenido del item |
| Plantillas | `#/i1/plantillas` | Los 12 moldes que se repiten, y el estilo del profesor |
| Pruebas pasadas | `#/i1/pruebas` | Las dos I1 con las soluciones oficiales |

Se retiraron el cierto o falso, el repaso por cajas, la chuleta, los errores,
el triaje y la ruleta. Siguen enteros en la app grande, y sus rutas aquí
**redirigen con un aviso** en vez de romperse.

## La parte que opina

`content/prediccion.js` es lo único de este repositorio que hace una apuesta,
así que está escrito para poder discutirla:

1. **Lo que cayó** — los 7 problemas de las dos I1 pasadas, con sus 120 puntos
   reales repartidos entre los items que hacen falta para resolverlos. El
   reparto está en la tabla `EVIDENCIA`, con el motivo de cada fila, y una
   prueba comprueba que cuadre con los puntos que el profesor puso de verdad.
2. **Lo que se apuesta** — un prior por item, con su motivo escrito. Es
   criterio, no dato.
3. La estimación mezcla las dos (60 % lo que cayó) con suavizado de Laplace,
   para que un item que no ha salido nunca no caiga a cero: **la muestra son
   dos pruebas**, y con dos pruebas nadie puede afirmar que algo es imposible.
4. **Lo que cuesta** sale del contenido real de `ejercicios.js` — escalones,
   miniejercicios, dificultad. No es una estimación a ojo.
5. El orden final es `puntos esperados ÷ horas`.

De ahí sale el titular: **los items 2, 12 y 4 compran 24 de los 60 puntos en
2 h 20**, el 41 % del valor esperado por el 18 % del tiempo que costaría
estudiarlo todo (12,8 h).

La app enseña siempre las dos mitades por separado, y dice el tamaño de la
muestra en voz alta. Un número solo, sin su procedencia, se leería como un
dato del curso — y no lo es.

## Las pruebas

| Suite | Qué caza |
|---|---|
| `probar.py` | El reparto de puntos, el modelo, el plan y las plantillas |
| `probar_vistas.py` | Pinta las 37 pantallas contra un DOM de mentira |
| `probar_modulos.py` | Sintaxis, imports/exports, y que lo retirado siga fuera |

Dos detalles que costaron descubrirse y conviene no deshacer:

- **Buscar `undefined` en el HTML no basta.** `md()` devuelve cadena vacía
  cuando le llega `undefined`, así que un campo mal escrito no deja rastro:
  deja un hueco. Por eso la sonda busca *titulares vacíos*, no la palabra.
- El DOM de mentira se **importa** de la suite de la app grande; los dos
  métodos que le faltaban (`[...lista]` y `nodo.after`) se añaden desde
  `probar_vistas.py`. Dos copias de un simulador de navegador serían la peor
  decisión posible de este repositorio.

## Invariante

Como en toda la familia: **no se guarda nada**. Ni `localStorage`, ni
progreso, ni casillas. El día que toca se deduce de la fecha, y por eso nunca
miente: una app con casillas te enseña las que marcaste ayer.
