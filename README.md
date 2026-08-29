# 📐 Medida

Entorno de estudio del **Capítulo 1 de _Real Analysis: Measure Theory, Integration
& Hilbert Spaces_** (Stein & Shakarchi): la construcción de la medida de Lebesgue
en $\mathbb{R}^d$.

Es una **página pública y estática**: se abre y se usa. Sin cuentas, sin
registro y **sin guardar nada de nadie** — no hay progreso, ni racha de días, ni
estadísticas. Eso la hace trivial de publicar y de mantener (ver
[DESPLIEGUE.md](DESPLIEGUE.md)), y hace que el primero que entre por un enlace
tenga exactamente la misma experiencia que el que lleva un mes usándola.

Lo que hay dentro:

- **🎯 Una app aparte solo para la Interrogación 1** (`/i1/`) — el mismo temario,
  pero **ordenado por lo que de verdad cae**: reparte los 120 puntos de las dos
  interrogaciones pasadas entre los items que hacen falta para resolverlas,
  calcula lo que cuesta estudiar cada uno y los ordena por puntos esperados por
  hora. Cinco pantallas y un plan por días. Tiene su propio
  [README](i1/README.md).
- **🎯 El temario de la Interrogación 1** (`#/i1`) — la sección de estudio para la
  prueba: los tres bloques del temario oficial, los **14 ejercicios de práctica**
  del PDF del profesor con lo que no está en el libro (por qué entra, cómo se te
  ocurre, qué mira el corrector, qué errores restan y qué variantes podrían
  preguntar), **62 fichas de Cierto o Falso** con el formato exacto de la primera
  pregunta de la prueba, una **chuleta** de lo que hay que saber de memoria, los
  **18 errores** que cuestan puntos y un **repaso por cajas** que, a diferencia de
  la ruleta, termina.
- **Lectura tipo Notion** (§1–§5, más el **mapa del capítulo**) — la teoría
  organizada en tarjetas de teorema con enunciado, idea en una frase,
  demostración por pasos plegable, la trampa típica y enlaces cruzados a lo que
  usa cada resultado.
- **Ejercicios y problemas** — los 39 ejercicios de §6, los 7 problemas de §7 y los
  6 del temario de la I1 (de Tao y del profesor),
  cada uno con una **escalera de mini-ejercicios** (trozos pequeños del enunciado
  grande, con su respuesta), luego la pista del libro y luego la solución
  detallada paso a paso.
- **🎰 La ruleta** — la máquina saca una carta al azar y te la pregunta. Lo que
  entra en el bombo **lo eliges tú**: ver abajo.
- **🧰 Trucos y herramientas** — recetario de 48 movimientos del capítulo.
- **📝 Pruebas pasadas** — las interrogaciones del curso con la solución oficial
  del profesor, y un cronómetro para hacerlas como se hacen.
- **⚡ Ronda relámpago** — 90 segundos contrarreloj de verdadero/falso y opción
  múltiple.
- **🎨 Temas de mesa** — seis pieles, todas abiertas y gratis.

Toda la capa de casino sigue ahí —rodillos, confeti, campanas, jackpots,
anuncios a pantalla, temas con partículas—. Lo que se ha ido es la contabilidad:
no hay dinero, ni experiencia, ni logros que acumular. La única racha que existe
es la de la sesión que estás jugando, y se pierde al recargar.

---

## 🎲 El bombo: tú eliges qué te pregunta la ruleta

Es la pieza central. Todo el material del capítulo —**529 cartas**— se normaliza
a una misma forma, y tú decides qué parte entra en el sorteo:

| Material | Cuántas | Qué te pregunta |
|---|---|---|
| 🪜 Escalones | 230 | Un trozo pequeño de un ejercicio grande |
| 🃏 Tarjetas | 124 | Definiciones, enunciados e ideas de demostración |
| ⚖️ Cierto o falso | 62 | Una afirmación del temario de la I1: decides el veredicto |
| 🧰 Trucos | 48 | El disparador delante, el procedimiento detrás |
| ✍️ Enunciados | 52 | El ejercicio entero, con pista y solución |
| 📝 Pruebas pasadas | 13 | Un apartado de una interrogación real |

En **`#/bombo`** se filtra por **material**, **sección** (§1–§5), **dificultad**
(★ a ★★★★★), **tema** (Cantor, no medibles, Borel–Cantelli…) y **ejercicio
concreto**, con una rejilla de los 52 para marcarlos uno a uno. El contador de
abajo se actualiza a cada clic.

Los filtros de sección, dificultad, tema y ejercicio **solo afectan al material
que tiene ese dato**: un truco no tiene dificultad, así que filtrar por estrellas
no lo saca del bombo. Para quitar los trucos se desmarcan los trucos.

### La selección viaja en el enlace

No se guarda en el navegador: se escribe en la URL.

```
#/ruleta?b=m:esc,tar;s:1,2,3;d:2-4;t:cantor;e:1-9,12,p1-p3
```

Es la única cosa que sobrevive a una recarga, y sobrevive porque va en la
dirección. La consecuencia buena: **el bombo se comparte**. Puedes pasarle a
alguien el enlace de «lo que entra en la interrogación 1» y lo abrirá con tu
misma selección puesta. El botón «🔗 Copiar enlace» lo hace por ti.

### El azar tiene memoria, pero solo de esta visita

Lo que fallas vuelve pronto y lo que dices dominar se aparta, con pesos sobre lo
que ha pasado **en esta sesión**. Nada de eso se guarda: al recargar, el bombo
vuelve a estar entero. Es lo que queda del repaso espaciado cuando no hay dónde
apuntar la agenda — la sensación, sin el fichero.

---

## Arrancar

**Doble clic en `start.command`.**

O desde la terminal:

```bash
cd casino-medida
./start.command
```

Levanta un servidor local en `http://localhost:8777` (busca el siguiente puerto
libre si está ocupado) y abre el navegador. Deja la ventana de terminal abierta
mientras estudias; `Ctrl-C` la cierra.

> **¿Por qué un servidor y no abrir `index.html` directamente?** Los módulos ES
> fallan por CORS en `file://`. Con el servidor local todo funciona y no sale
> nada de tu máquina.

Para publicarlo en internet, ver **[DESPLIEGUE.md](DESPLIEGUE.md)**.

Funciona **sin conexión a internet**: MathJax está vendorizado en
`vendor/tex-svg.js` y todos los sonidos están sintetizados con la Web Audio API,
así que no hay ni un solo archivo de audio que descargar.

---

## Cómo se trabaja un ejercicio

Cada ejercicio se recorre en tres tramos, de menos a más ayuda. **Nada se
despliega solo:** al abrir un ejercicio ves el enunciado y nada más.

1. **🪜 La escalera de mini-ejercicios.** Nace **plegada**, detrás de un botón
   "Desplegar los N escalones". Entre 3 y 6 escalones por ejercicio, en orden de
   dificultad creciente. Cada uno es un trozo autocontenido del enunciado grande
   que se resuelve en dos o tres líneas, con su respuesta desplegable. El último
   escalón te deja a un paso del ejercicio entero.
2. **💡 La pista del libro.** Se pide con un botón.
3. **🗝️ La solución detallada.** El botón solo se habilita **después** de haber
   pedido la pista, para que el orden no se salte. Son demostraciones completas
   (265 pasos en total), no esquemas: cada una justifica los puntos delicados,
   dice qué teorema usa en cada momento y cierra con una observación sobre por
   qué el resultado importa o dónde se vuelve a usar.

Las dos ayudas son **gratuitas** y el candado dura lo que dura la página: al
recargar, la solución vuelve a estar detrás de la pista. No hay nada que marcar
ni nada que cobrar — cuando lo tengas, el botón de abajo te lleva a la ruleta con
ese ejercicio ya metido en el bombo.

---

## 🎰 La capa de casino

Sigue entera, solo que ya no lleva contabilidad detrás. Lo que paga es el
espectáculo, y sube en escalones **dentro de la sesión que estás jugando**:

| Cuándo | Qué pasa |
|---|---|
| Cada tirada | Rodillos girando, redoble que tensa mientras frena, y un aro dorado al parar |
| Acierto | Campana que sube de tono con la racha |
| Racha de 5 | Confeti, cartel a pantalla y toast |
| Racha de 10 | Aplausos y campana gorda |
| Racha de 15 | Jackpot: sirena, lluvia de monedas, destello y marco dorado |
| Fallo | La carta se sacude. Nunca se resta nada: castigar el error hace que estudies menos, no más |

La racha es de la sesión y **se pierde al recargar**. Es a propósito: la tensión
de no querer cortarla ahora funciona igual de bien sin necesidad de guardar un
número en el navegador de nadie.

Lo que se quitó al hacerla pública, y por qué: el dinero, la experiencia, los
rangos, los 24 logros, la racha de días, el bono diario, las misiones, el
*pity timer* y el efecto de casi-premio. Todo eso solo tiene sentido si hay
una persona identificada a la que llevarle la cuenta.

### 🔊 La capa sensorial

Todo está sintetizado con la Web Audio API: **cero archivos que cargar**. Son
osciladores, ruido filtrado y envolventes.

Hay **dos familias** y conviene no mezclarlas. El **casino** (monedas, rodillos,
jackpot, aplauso) se hace con osciladores ásperos y ruido de banda estrecha: una
tragaperras tiene que sonar a tragaperras. La **interfaz** se hace con madera.

**La interfaz.** Cada botón devuelve una *onda* que sale del punto exacto del
dedo y una **nota**: fundamental, un armónico flojo en 3,01×, ataque de 10–14 ms
y un lowpass que se va cerrando mientras cae, como hace cualquier objeto físico.
Todas las notas salen de una **pentatónica de La menor**, cuya gracia es que no
tiene ninguna combinación fea — dos notas cualesquiera suenan bien juntas, así
que doscientos clicks seguidos no llegan a cansar. Por debajo va una sala
pequeña (un eco corto realimentado) para que nada suene pegado a la oreja.

> La primera versión usaba ruido blanco por un **bandpass estrecho** (Q entre 2
> y 3,5) a 2,6–5,2 kHz con ataque de 4 ms. Una banda fina alrededor de 3 kHz es
> literalmente lo que suena al golpear una chapa, y por debajo de unos 8 ms de
> ataque el oído lo lee como un impacto y no como algo que suena. `probar_sensorial.py`
> guarda ahora la frontera para que no vuelva a pasar.

**Las visualizaciones suenan.** Cada paso de una escena toca **un grado de la
escala**, así que recorrer una de ocho pasos toca `D4 E4 G4 A4 C5 D5 E5 G5` —una
escala ascendente— y volver atrás la toca al revés; el último añade la tercera
por encima para que se oiga que se acabó. Debajo va un soplo de aire que barre
en el sentido del movimiento y dura lo que dure la animación: casi no se
escucha, se siente. Y los deslizadores no hacen clic — **la nota sigue al
valor**, cuantizada a la escala, así que afinar una malla sube la nota y se oye
hacia dónde va sin mirar el número.

Pasar el ratón por encima produce un **roce** casi inaudible, limitado a uno
cada 90 ms: es lo que hacen las máquinas de sala, responder *antes* de que
decidas. Los botones de acción suenan a dos notas, y lo deshabilitado da una
nota grave y sorda — dice «no» sin regañar.

Nada de esto se enganchó botón a botón. Hay una **capa global** en `main.js` que
escucha en `document`: la onda en `pointerdown` (esperar al `click` se siente
roto) y el sonido en la fase de burbuja del `click`, que llega *después* del
manejador de la vista — así, si la vista ya sonó, se detecta y no se dobla.

**Al conseguir algo,** por orden de intensidad:

| Momento | Qué pasa |
|---|---|
| Respuesta destapada | Voltear de carta y chispas verdes saliendo del botón |
| Acierto en la ruleta | Campana de dos notas que sube de tono con la racha |
| Racha de 5 | Campana por escalón, confeti y cartel «RACHA DE 5» |
| Racha de 10 | Aplauso sintetizado y campana gorda |
| **Racha de 15** | Fanfarria, **sirena de sala**, lluvia de monedas, destello y **marco dorado parpadeando en el borde de la pantalla** |
| Tema elegido | Caja, campana grande y cartel con el nombre |

Otros detalles: el contador del bombo **se oye subir** cifra a cifra cuando
metes material (ticks sincronizados con la cuenta), la ruleta lleva un
**redoble** que se acelera mientras frena, el deslizador de volumen tiene un
tono que **sube con el valor** —se oye a qué nivel lo estás dejando—, y
desplegar o plegar un panel hace un barrido de aire en el sentido del gesto.

**Interruptor propio.** Ajustes → *Sonido de la interfaz* apaga el chrome (tocks,
roces, barridos, deslizadores) **sin tocar** los sonidos de recompensa. Y todo
respeta `prefers-reduced-motion`: con esa preferencia activada no hay ondas,
chispas, confeti ni marco.

**Lo que deliberadamente NO se copió del casino:** no se pierde dinero al fallar
(castigar el error hace que estudies menos, no más), no hay cuentas atrás
agresivas ni "última oportunidad" (la urgencia fabricada empuja a repetir sin
pensar, justo lo contrario de aprender), y no hay cajas que se paguen con dinero
real.

---

## 🧰 Trucos y herramientas

Un **recetario de 48 movimientos** que se repiten por todo el capítulo, agrupados
en siete familias: probar que algo mide cero (7), probar que algo es medible (8),
aproximar y descomponer (8), límites y convergencia (8), construcciones de
cabecera (6), desigualdades de §5 (5) y topología de bolsillo (6).

Cada ficha está montada como tarjeta: delante el **disparador** ("¿qué pinta tiene
el problema donde esto se usa?"), detrás el **procedimiento** paso a paso, la
**trampa clásica** y enlaces a los ejercicios donde aparece.

La pantalla es la **lista**, para hojear y buscar, filtrable por familia. Para
que te los pregunten en vez de leerlos, los trucos son uno de los cinco
materiales del bombo: el botón de arriba abre la ruleta con solo trucos dentro.

---

## ⌨️ Atajos de teclado

Globales, en cualquier pantalla:

| Tecla | Acción |
|---|---|
| `r` | ir a la ruleta |
| `b` | armar el bombo |
| `e` | ir a ejercicios y problemas |
| `s` | silenciar / activar sonido |
| `m` | abrir/cerrar el menú lateral |
| `?` | recordatorio de atajos |
| `esc` | cerrar el menú lateral |

Dentro de la ruleta, estas mandan sobre las globales:

| Tecla | Acción |
|---|---|
| `espacio` / `enter` | girar; con carta en mesa, revelar; ya revelada, califica "Bien" |
| `1`–`4` | Otra vez / Difícil / Bien / Fácil |
| `g` | girar |

---

## Qué hay dentro del capítulo

| Sección | Contenido |
|---|---|
| **§1 Preliminares** | Rectángulos y cubos, Lemas 1.1–1.2, Teoremas 1.3–1.4, conjunto de Cantor |
| **§2 Medida exterior** | Definición de $m_*$, ejemplos, Observaciones 1–5 |
| **§3 Conjuntos medibles** | Propiedades 1–5, Lema 3.1, Teorema 3.2, Corolario 3.3, Teorema 3.4, Corolario 3.5, Teorema 3.6 (Vitali) |
| **§4 Funciones medibles** | Teoremas 4.1–4.3, principios de Littlewood, Egorov (4.4), Lusin (4.5) |
| **§5 Brunn–Minkowski** | Teorema 5.1 y la isoperimétrica |
| **§6–§7** | Los 39 ejercicios y los 7 problemas, con la pista original del libro y un esqueleto de solución. Más los 6 del temario de la I1 (Tao 1.2.2 y 1.2.9, y cuatro del profesor), numerados 40–45 y marcados con `fuente` |

Además hay **16 visualizaciones**, un **mapa de dependencias** clicable entre los
33 resultados del capítulo, y una **galería** (`#/viz`) donde se ven todas
seguidas.

### Las visualizaciones son escenas narradas

No son dibujos con un deslizador: cada una es una **secuencia de pasos**, y cada
paso trae una frase que dice qué mirar y un estado al que el motor va
interpolando. Se avanza con ◀ ▶, o se le da a **reproducir** y va sola. El
último paso suelta el deslizador para trastear.

Lo que se graba no es el dibujo final, es el movimiento de uno a otro — ver la
factura de un recubrimiento bajar hacia el área sin llegar nunca dice lo que es
un ínfimo mucho mejor que la palabra «ínfimo».

| §1 | `rejilla` los Lemas 1.1 y 1.2 en un dibujo · `cubos` la descomposición diádica · `cantor` |
| §2 | `cubrir` la definición de $m_*$ como una subasta · `epsilon` el truco del $\varepsilon 2^{-j}$ · `distancia` por qué «disjuntos» no basta |
| §3 | `hiperbola` dos cerrados a distancia cero · `continuidad` · `littlewood` · `invariancia` · `vitali` |
| §4 | `niveles` los conjuntos de nivel · `limites` las continuas no aguantan límites · `simples` · `egorov` |
| §5 | `minkowski` $A+B$ y Brunn–Minkowski |

El motor está en **`js/viz/lienzo.js`** y su cabecera lleva las reglas que hay
que respetar al escribir una escena nueva. La más importante: `dibujar` es una
función **pura** del estado al SVG, y el primer fotograma se pinta de forma
síncrona — la animación es una mejora encima, nunca un requisito.

---

## Aquí no se guarda nada

Sin cuentas, sin registro, sin base de datos. La página **no escribe en
`localStorage`**, no pone cookies y no manda analíticas. Las preferencias de
sonido y de tema viven en memoria y se reinician al recargar.

La única excepción es a propósito: la selección del bombo va en la URL
(`#/ruleta?b=…`), que es lo que la hace sobrevivir a una recarga y, sobre todo,
compartible.

No es una promesa de palabra: `pruebas/probar_modulos.py` revisa los 51 módulos
y **falla si alguno menciona `localStorage`, `sessionStorage`, `indexedDB` o
`document.cookie`**.

---

## Estructura del código

```
casino-medida/
├── index.html          maquetación base y configuración de MathJax
├── DESPLIEGUE.md       cómo publicarlo en internet
├── .nojekyll           obligatorio en GitHub Pages (ver DESPLIEGUE.md)
├── start.command       servidor local + abre el navegador
├── css/
│   ├── base.css        tokens, layout, HUD
│   ├── notion.css      páginas de teoría, ejercicios, mapa
│   └── game.css        casino: portada, bombo, ruleta, efectos, temas
├── js/
│   ├── main.js         arranque, HUD, barra lateral, tabla de rutas, atajos
│   ├── estado.js       preferencias en memoria + bus de eventos. NO persiste
│   ├── bombo.js        el motor: normaliza los 5 materiales, filtra, codifica
│   │                   la URL y sortea con pesos de sesión
│   ├── router.js       router de hash
│   ├── audio.js        32 sonidos sintetizados: madera para la interfaz,
│   │                   casino para los premios
│   ├── fx.js           ondas, chispas, aros, confeti, carteles, toasts
│   ├── math.js         MathJax + mini-markdown
│   ├── temas.js        los 6 temas y su capa de partículas
│   ├── views/          una vista por ruta (13)
│   └── viz/            lienzo.js (el motor) + las 16 escenas SVG
├── content/            TODO el material del capítulo, como datos
│   ├── index.js        árbol del capítulo, índice de refs, grafo de `usa:`
│   ├── s1…s5.js        la teoría, en bloques
│   ├── ejercicios.js   45 ejercicios + 7 problemas, pista y esqueleto
│   ├── i1.js          el temario de la I1: 14 items, 62 cierto/falso, chuleta, errores
│   ├── miniejercicios.js  las 52 escaleras (230 escalones)
│   ├── trucos.js       las 48 fichas del recetario
│   ├── pruebas.js      las interrogaciones con la solución del profesor
│   └── cards.js        las tarjetas de repaso
├── vendor/tex-svg.js   MathJax vendorizado (2,2 MB, para trabajar sin conexión)
├── pruebas/            las siete suites + probar.command
└── i1/                 la app corta de la Interrogación 1 — un sitio DENTRO
    │                   de este: su propio index.html, servido en /i1/, pero
    │                   importa js/, content/ y vendor/ de aquí arriba
    ├── content/
    │   ├── prediccion.js  la evidencia de las dos I1 pasadas, la apuesta y
    │   │                  el ranking de los 14 items (lo único que opina)
    │   ├── plantillas.js  los 12 moldes que se repiten en las pruebas
    │   └── plan.js        los siete días, calculados de la fecha del examen
    ├── js/views/       cinco vistas propias; el resto se reusa de ../js/views/
    ├── css/app.css     solo lo que esta app añade
    └── pruebas/        sus tres suites + probar.command
```

`i1/` **no puede moverse de sitio ni publicarse por separado**: la mitad de sus
módulos son `import`s relativos a `../js/` y `../content/`. Es a propósito — el
contenido matemático existe una sola vez.

El corazón es **`js/bombo.js`**. Todo el material —escalones, tarjetas, trucos,
enunciados y problemas de prueba— se normaliza ahí a una misma forma de carta, y
a partir de ese momento la ruleta no necesita saber de qué tipo es lo que ha
sacado. Añadir un sexto material es escribir un normalizador más.

### Rutas

```
/                portada          /ruleta        la ruleta
/bombo           armar el bombo   /quiz          ronda relámpago
/s/:id           una sección      /mapa          grafo de dependencias
/viz             galería visual
/ejercicios      la lista         /ej/:n  /pr/:n  un ejercicio o problema
/trucos          el recetario     /pruebas  /prueba/:id   pruebas pasadas
/temas           temas de mesa    /ajustes       ajustes y "qué es esto"
/ref/:id         salta al teorema, definición o lema con ese id
```

Las rutas viejas (`/gambler`, `/repaso`, `/tienda`, `/stats`, `/nota`) redirigen
o caen en la portada, para no romper enlaces que anden por ahí.

`/i1/` **no es una ruta de esta app**: es otro documento, con su propio router y
sus propios hashes (`/i1/#/i1`, `/i1/#/i1/plan`, `/i1/#/i1/pruebas`). Se llega
desde el aviso de `#/i1` y desde el menú.

### Pruebas

**Doble clic en `pruebas/probar.command`** (o `./pruebas/probar.command`). La app
de la I1 tiene las suyas: `./i1/pruebas/probar.command`.

Son siete suites que se ejecutan de verdad, sin navegador, usando JavaScriptCore
(`osascript -l JavaScript`) porque en este Mac no hay Node:

- `probar.py` — **contenido**: que las 5 secciones estén completas, que toda
  referencia `[[id]]` y todo `usa:` apunte a algo que existe, que las tablas
  estén cuadradas, que los ejercicios vayan del 1 al 39 con pista y esqueleto,
  que ninguna tarjeta esté rota o duplicada, y que el mini-markdown **no rompa
  ninguna fórmula LaTeX**.
- `probar_bombo.py` — **el motor de la ruleta**: que los seis materiales se
  normalicen a cartas con pregunta y respuesta no vacías e id único, que los
  filtros crucen bien (incluida la regla de que un truco no se cae por filtrar
  dificultad), que el **código de la URL vaya y vuelva sin perder nada** —rangos
  incluidos—, que un enlace roto no reviente la app, que el código no lleve
  caracteres que la URL tendría que escapar, y que los pesos sesguen de verdad
  hacia lo fallado.
- `probar_vistas.py` — **las vistas, pintadas de verdad**. Es un enlazador en
  miniatura: envuelve cada módulo en su propio ámbito, resuelve los `import`
  contra el módulo que toca (con enlaces vivos, que es lo único que deja pasar
  el ciclo que había entre `viz/index.js` y las visualizaciones) y ejecuta
  **117 pantallas** contra un DOM de mentira: las 5 secciones, los 52 ejercicios
  y problemas, cada prueba pasada, la ruleta con cada material, la galería y
  **cada una de las 16 visualizaciones**. Falla si alguna revienta, si apenas
  pinta nada, o si escribe **`undefined`**, `NaN` o `[object Object]` en el HTML
  — que es exactamente lo que deja un campo que se creía que existía. También
  comprueba que todo bloque `{t:'viz', name}` del contenido apunte a una
  visualización registrada: una errata ahí no revienta nada, solo deja un hueco.
- `probar_escenas.py` — **la animación, fotograma a fotograma**. La suite de
  vistas solo llega a ver el primer fotograma, porque el DOM de mentira tiene un
  `requestAnimationFrame` que devuelve 0 y no llama nunca; o sea que lo que da
  sentido a estas visualizaciones no lo miraba nadie. Esta le pone al motor un
  reloj adelantable a mano y una cola de rAF gobernable, y comprueba que haya
  fotogramas intermedios, que los números interpolen dentro de objetos y arrays
  anidados, que el último cierre **exacto** en el destino, y que el bucle **se
  pare al desmontar la vista** — si no, cada visita a una sección deja un rAF
  girando hasta que se cierre la pestaña.
- `probar_sensorial.py` — **sonidos y efectos**: lanza los 32 sonidos contra un
  Web Audio de mentira y comprueba que ninguno peta, que todos emiten algo, que
  cada nodo que arranca también para (sin fugas), que apagar *Sonido de la
  interfaz* calla el chrome **pero no las recompensas**, y que cada efecto visual
  crea sus nodos y **los limpia** al terminar. Y guarda la frontera entre las dos
  familias de sonido: **ninguno de los 15 sonidos de interfaz puede volver a
  llamar a `ruido()` o `tono()`**, que es lo que los hacía sonar a metal.
- `probar_modulos.py` — **el grafo de módulos y el CSS**: que los 51 módulos
  parsean, que las 111 importaciones apuntan a un fichero que existe y que cada
  nombre importado lo exporta de verdad el fichero de origen. Más dos reglas
  propias de esta versión:
  - **ningún módulo puede mencionar `localStorage`, `sessionStorage`,
    `indexedDB` ni `document.cookie`**. Si alguien "arregla" el que no se guarde
    el tema, esta prueba salta;
  - **toda clase que el JS pinta tiene que tener CSS** (con una lista corta de
    contenedores exentos). Caza el caso feo de borrar un bloque de estilos que
    resulta que compartían dos pantallas: nada peta, solo se ve mal.

Cualquier cambio en `content/` o en la lógica debería dejarlas en verde.

### Añadir o corregir contenido

El contenido son **datos, no código**. Para tocar la teoría, edita el array
`bloques` de `content/s*.js`; los tipos de bloque disponibles son:

```js
{ t: 'p',       md: 'texto con $m_*(E)$ inline' }
{ t: 'h',       txt: 'Subtítulo' }
{ t: 'def',     id, nombre, md, intuicion }
{ t: 'thm',     id, kind, num, nombre, enunciado, idea, demo: [...], usa: [...], trampa }
{ t: 'callout', tono: 'idea'|'trampa'|'ojo', titulo, md }
{ t: 'tabla',   cols: [...], filas: [[...]] }
{ t: 'viz',     name: 'cubos'|'cantor'|'vitali'|'egorov'|'simples', titulo, pie }
{ t: 'ex',      ids: [1, 2, 3] }
{ t: 'quote',   md, autor }
```

Dentro de cualquier texto, `[[thm-3.4]]` o `[[thm-3.4|el teorema de aproximación]]`
crea un enlace interno; `usa: ['lema-3.1']` alimenta el mapa de dependencias.
Cada teorema genera automáticamente hasta tres tarjetas de repaso —enunciado,
reconocerlo al verlo e idea de la demostración—, saltándose las que ya pregunte
una tarjeta escrita a mano; ahora mismo salen 55 de los 26 teoremas. Así que
**añadir un teorema añade material de estudio sin escribir tarjetas a mano**.

Las tarjetas escritas a mano están en `content/cards.js` y los ejercicios en
`content/ejercicios.js`.

### Los mini-ejercicios

Viven en `content/miniejercicios.js`, en un mapa indexado por la clave del
ejercicio (`'1'`…`'39'`) o del problema (`'p1'`…`'p7'`):

```js
'7': [
  { id: '7.1',                 // clave estable: con ella se guarda el progreso
    t:  'Qué le hace $\\alpha$ a un rectángulo',
    ctx: r`el montaje: notación y objetivo, autocontenido`,
    q:  r`enunciado del escalón, con LaTeX`,
    sol: r`la respuesta, completa pero breve` },
  …
]
```

Reglas: el `id` empieza siempre por la clave del ejercicio, los escalones van en
orden de dificultad creciente y el último debe dejar al lector a un paso del
enunciado original. El `ctx` es obligatorio y debe bastarse solo: si al tapar
todo menos `ctx` y `q` la pregunta deja de tener sentido, al montaje le falta
algo — la ruleta saca los escalones sueltos y sin vecinos.

Añadir o quitar escalones no requiere tocar nada más: los contadores del bombo,
de la lista y de la portada se calculan solos a partir del array.
