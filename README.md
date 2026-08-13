# 📐 Medida

Entorno de estudio del **Capítulo 1 de _Real Analysis: Measure Theory, Integration
& Hilbert Spaces_** (Stein & Shakarchi): la construcción de la medida de Lebesgue
en $\mathbb{R}^d$.

La barra lateral tiene cinco destinos, y esto es lo que hay en cada uno:

- **Lectura tipo Notion** (§1–§5, más el **mapa del capítulo**) — la teoría
  organizada en tarjetas de teorema con enunciado, idea en una frase,
  demostración por pasos plegable, la trampa típica y enlaces cruzados a lo que
  usa cada resultado.
- **Ejercicios y problemas** — los 39 ejercicios de §6 y los 7 problemas de §7,
  cada uno con una **escalera de mini-ejercicios** (trozos pequeños del enunciado
  grande, con su respuesta), luego la pista del libro y luego la solución
  detallada paso a paso.
- **🎰 Full Gambler** — ruleta tipo Anki sobre los 194 mini-ejercicios.
- **🎯 Simulador de nota** — escala 1,0–7,0 logarítmica sobre tu progreso real.
- **🧰 Trucos y herramientas** — recetario de 48 movimientos del capítulo, en
  lista o en modo tarjeta.
- **🛍️ Tienda de temas** — seis pieles, de gratis a ¥12.000.

La portada es un **panel de progreso**: qué secciones llevas leídas, por dónde
vas en ejercicios, problemas y escalones, y el panel **"Hoy"** (bono diario,
tres misiones y lo que tienes a medias).

> **Nota.** La capa de repaso espaciado (124 tarjetas, mazos, ronda relámpago) y
> la tragamonedas siguen en el código y sus rutas responden (`#/repaso`,
> `#/quiz`, `#/stats`), pero **ya no aparecen en la barra lateral**. Las fichas,
> los 24 logros y el nivel del HUD se siguen ganando al resolver ejercicios y
> escalones.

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

> **¿Por qué un servidor y no abrir `index.html` directamente?** Safari bloquea
> `localStorage` en `file://` — perderías todo el progreso — y los módulos ES
> fallan por CORS. Con el servidor local todo funciona y no sale nada de tu
> máquina.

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
   que se resuelve en dos o tres líneas, con su respuesta desplegable y una
   casilla para marcarlo. El último escalón te deja a un paso del ejercicio entero.
2. **💡 La pista del libro.** Se pide con un botón.
3. **🗝️ La solución detallada.** El botón solo se habilita **después** de haber
   pedido la pista, para que el orden no se salte. Son demostraciones completas
   (265 pasos en total), no esquemas: cada una justifica los puntos delicados,
   dice qué teorema usa en cada momento y cierra con una observación sobre por
   qué el resultado importa o dónde se vuelve a usar.

Las dos ayudas son **gratuitas**. Lo que sí paga triple es marcar el ejercicio
como resuelto sin haber destapado la solución.

La moneda es el **yen (¥)** y solo entra **resolviendo**: ni leer, ni repasar, ni
la ruleta pagan nada (sí dan XP).

| Acción | Recompensa base |
|---|---|
| Completar un mini-ejercicio | ¥40 · 2 XP |
| Resolver un ejercicio | dificultad × ¥100 |
| …sin destapar la solución | dificultad × ¥300 |

Cada escalón paga **una sola vez en la partida**: la casilla se puede desmarcar
y volver a marcar cuando quieras, pero el premio ya está cobrado.

Toda recompensa pasa además por la ruleta de multiplicadores (ver más abajo), así
que lo que cobras de verdad va de ×1 a ×10.

---

## 🧠 La capa de enganche

El plan completo vive en `js/psico.js` y también se muestra dentro de la app
(**Ajustes → Cómo te engancha esto**), con un interruptor para apagarlo entero.
Cada mecanismo lleva su nombre real:

| Técnica | En el casino | Aquí |
|---|---|---|
| **Refuerzo de razón variable** | La tragamonedas paga cantidades impredecibles | Cada escalón y ejercicio pasa por una ruleta de multiplicadores: ×1 (68 %), ×2, ×3, ×5, ×10 |
| **Pity timer** | Premio garantizado si llevas mucho sin ganar, para que no abandones | A las 40 acciones secas, el ×10 está garantizado. El HUD del panel "Hoy" te dice cuántas faltan |
| **Casi-premio** | Dos sietes y fallas el tercero: el cerebro reacciona casi como si ganara | El medidor se para en ×5, pegado al ×10, y te lo dice. Es la más manipuladora, y por eso la única que no da ninguna ventaja real |
| **Bono por volver, escalado** | Fichas por conectarte, más cada día seguido | ¥100 → ¥200 → … → ¥1.500. Si faltas un día, vuelve al principio |
| **Aversión a la pérdida** | Duele más perder la racha que ilusiona ganarla | La llama de días seguidos en el HUD, más congeladores para salvarla |
| **Efecto Zeigarnik** | Una partida a medias tira de ti hasta cerrarla | Panel "A medias": ejercicios con la escalera empezada, ordenados por lo poco que falta |
| **Progreso dotado** | La tarjeta de 10 sellos con 2 ya puestos se completa mucho más | Las misiones del día nacen con el primer paso regalado |
| **Gradiente de meta** | Cuanto más cerca ves el premio, más aceleras | "Faltan 2" en cada escalera a medias; el simulador dice cuánto falta para cada nota |
| **Refuerzo sensorial** | Luz y sonido en cada micro-victoria | Monedas volando, destello, el contador del HUD subiendo cifra a cifra, tono que sube con la racha |
| **Anclaje de precios** | La ficha carísima hace que el resto parezca barato | La Suite VIP a ¥12.000 existe para que Medianoche a ¥1.500 parezca razonable |

**Misiones del día:** tres, elegidas al azar de un repertorio, con premio en yenes
y caducidad a medianoche.

### 🔊 La capa sensorial

Todo está sintetizado con la Web Audio API: **cero archivos que cargar**. Son
osciladores, ruido filtrado y envolventes.

**Al pulsar.** Cada botón devuelve una *onda* que sale del punto exacto del dedo
y un "tock" de dos capas —el chasquido del contacto y un cuerpo cortísimo que le
da peso—, con el tono ligeramente aleatorio para que doscientos clicks seguidos
no suenen a metrónomo. Los botones de acción (dorados y mint) suenan más graves y
llenos, y al pasar el ratón les cruza un **barrido de luz**. Los filtros y la
barra lateral hacen un tick; lo deshabilitado hace un zumbido seco en vez de
callarse. Pasar el ratón por encima produce un **roce** casi inaudible, limitado
a uno cada 90 ms: es lo que hacen las máquinas de sala, responder *antes* de que
decidas.

Nada de esto se enganchó botón a botón. Hay una **capa global** en `main.js` que
escucha en `document`: la onda en `pointerdown` (esperar al `click` se siente
roto) y el sonido en la fase de burbuja del `click`, que llega *después* del
manejador de la vista — así, si la vista ya sonó, se detecta y no se dobla.

**Al conseguir algo,** por orden de intensidad:

| Momento | Qué pasa |
|---|---|
| Escalón marcado | Campanita de dos notas, chispas y un anillo verde saliendo del check |
| Escalera completa | Campana grande, aplauso sintetizado, confeti y cartel central |
| Ejercicio resuelto | Caja registradora, monedas volando al HUD, aplauso y cartel |
| Racha de 5 en el Gambler | Campana por escalón + cartel «RACHA DE 5» |
| Bono diario / misión | Campanita ascendente y cartel con el importe |
| Tema comprado | Caja, campana grande, aplauso y cartel con el nombre |
| Subida de nivel | Arpegio, aplauso, confeti y cartel |
| **Premio gordo ×10** | Fanfarria, **sirena de sala**, lluvia de monedas, destello, **marco dorado parpadeando en el borde de la pantalla** y cartel |

Otros detalles: el contador de yenes del HUD **se oye subir** (ticks
sincronizados con la cuenta), la ruleta lleva un **redoble** que se acelera
mientras frena, los deslizadores del simulador de nota tienen un tono que **sube
con el valor** —se oye hacia dónde vas sin mirar el número—, y desplegar o plegar
un panel hace un barrido de aire en el sentido del gesto.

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

## 🎯 Simulador de nota

Escala 1,0 – 7,0 con **exigencia del 50 %**. El logro es la media ponderada de
ejercicios (45 %), escalones (35 %) y secciones leídas (20 %), y la nota sale de una
recta a trozos: 1,0 con el capítulo intacto, 4,0 en la exigencia, 7,0 con todo hecho.

**La escala es logarítmica.** Antes cada frente aportaba su fracción cruda, así que
el ejercicio nº 46 valía lo mismo que el nº 1 — y eso no se parece a aprender. Ahora
la fracción pasa antes por una curva cóncava

$$\mathrm{curva}(x)=\frac{\log(1+4x)}{\log 5},$$

que vale 0 en 0 y 1 en 1, sube deprisa al principio y se aplana al final. El
resultado es que **cada punto de nota cuesta más que el anterior**:

| Nota | Capítulo necesario | Coste del salto |
|---|---|---|
| 2,0 | 8 % | +8 pts |
| 3,0 | 18 % | +10 pts |
| 4,0 | 31 % | +13 pts |
| 5,0 | 48 % | +17 pts |
| 6,0 | 71 % | +23 pts |
| 7,0 | 100 % | +29 pts |

Subir de 6,0 a 7,0 cuesta casi **cuatro veces** lo que subir de 1,0 a 2,0. La curva
se aplica **dentro de cada frente**, no al total, así que —al ser cóncava— repartir
el esfuerzo entre teoría, escalones y ejercicios rinde más que vaciar uno solo.

**El gráfico.** Arriba del todo, la regla 1–7 con tu marcador, y debajo la curva
completa: eje vertical la nota, eje horizontal el capítulo completado, con bandas de
color por tramo, la línea del 4,0 punteada, tu posición marcada con guías a los dos
ejes y —en punteado— **la escala lineal de antes**, para ver de un vistazo qué
cambia. Cada frente indica además cuánto sube la nota su **siguiente** unidad, que
es la prueba numérica de que el rendimiento decrece.

Tres deslizadores permiten simular sin guardar nada, y una tabla dice cuánto falta
para cada nota por cada frente.

---

## 🧰 Trucos y herramientas

Un **recetario de 48 movimientos** que se repiten por todo el capítulo, agrupados
en siete familias: probar que algo mide cero (7), probar que algo es medible (8),
aproximar y descomponer (8), límites y convergencia (8), construcciones de
cabecera (6), desigualdades de §5 (5) y topología de bolsillo (6).

Cada ficha está montada como tarjeta: delante el **disparador** ("¿qué pinta tiene
el problema donde esto se usa?"), detrás el **procedimiento** paso a paso, la
**trampa clásica** y enlaces a los ejercicios donde aparece.

Dos modos sobre el mismo material:

- **Lista** — para hojear y buscar, filtrable por familia.
- **🎴 Practicar** — tipo Anki: sale el disparador, recitas el procedimiento y lo
  calificas. Va al mismo SM-2, con claves `truco:<id>`, así que no se mezcla con
  los escalones ni con el mazo clásico.

---

## 🎰 Full Gambler

Una ruleta tipo Anki sobre los **mini-ejercicios**, pensada para interiorizar los
trucos y procedimientos del capítulo en vez de releer teoría. Cada tirada saca un
escalón al azar, te lo pregunta, y al calificarlo (Otra vez / Difícil / Bien /
Fácil) lo reprograma con el mismo SM-2 que usa el resto de la app: lo que fallas
vuelve enseguida, lo que dominas se aleja hasta 365 días.

El sorteo **no es uniforme**: pesa ×6 lo vencido, ×3 lo que no has visto nunca,
×1.2 lo que estás aprendiendo y ×0.4 lo ya maduro.

Tres bombos, seleccionables arriba:

| Bombo | Qué entra |
|---|---|
| **Ejercicios completos** (por defecto) | Escalones de ejercicios ya resueltos o con la escalera entera |
| **Escalones marcados** | Los que hayas marcado como hechos, aunque el ejercicio siga abierto |
| **Todo el capítulo** | Los 194 escalones, hayas pasado por ellos o no |

**Cada carta se explica sola.** En la escalera los escalones se leen en orden y el
contexto se arrastra; aquí salen sueltos y barajados, así que una pregunta del
tipo "con $I_n$ como arriba" sería incontestable. Por eso cada escalón lleva su
**montaje**: un bloque corto, antes de la pregunta, con toda la notación que usa
más lo ya establecido por los escalones previos de su escalera. La carta indica
además la posición ("escalón 3 de 5") y esconde, a un clic, el **enunciado
completo** del ejercicio.

Se maneja entero con el teclado (ver [Atajos](#️-atajos-de-teclado)).

El progreso del Gambler vive en `S.srs` con claves prefijadas `mini:<id>`, así
que **no se mezcla** con las 124 tarjetas del mazo clásico.

---

## ⌨️ Atajos de teclado

Globales, en cualquier pantalla:

| Tecla | Acción |
|---|---|
| `e` | ir a ejercicios y problemas |
| `s` | silenciar / activar sonido |
| `m` | abrir/cerrar el menú lateral |
| `?` | recordatorio de atajos |
| `esc` | cerrar el menú lateral |

Dentro de una sesión de tarjetas (Full Gambler o Trucos → Practicar), estas
mandan sobre las globales:

| Tecla | Acción |
|---|---|
| `espacio` / `enter` | revelar; si ya está revelada, califica "Bien" |
| `1`–`4` | Otra vez / Difícil / Bien / Fácil |
| `g` | girar (solo en el Gambler) |
| `esc` | salir del modo tarjeta (solo en Trucos) |

---

## Qué hay dentro del capítulo

| Sección | Contenido |
|---|---|
| **§1 Preliminares** | Rectángulos y cubos, Lemas 1.1–1.2, Teoremas 1.3–1.4, conjunto de Cantor |
| **§2 Medida exterior** | Definición de $m_*$, ejemplos, Observaciones 1–5 |
| **§3 Conjuntos medibles** | Propiedades 1–5, Lema 3.1, Teorema 3.2, Corolario 3.3, Teorema 3.4, Corolario 3.5, Teorema 3.6 (Vitali) |
| **§4 Funciones medibles** | Teoremas 4.1–4.3, principios de Littlewood, Egorov (4.4), Lusin (4.5) |
| **§5 Brunn–Minkowski** | Teorema 5.1 y la isoperimétrica |
| **§6–§7** | Los 39 ejercicios y los 7 problemas, con la pista original del libro y un esqueleto de solución |

Además hay cinco **visualizaciones interactivas** (descomposición diádica de un
abierto, construcción de Cantor y de los Cantor gordos, trasladados de Vitali,
la joroba viajera de Egorov, la escalera $\varphi_k \nearrow f$) y un **mapa de
dependencias** clicable entre los 33 resultados del capítulo.

---

## Tu progreso

Todo se guarda en el `localStorage` del navegador, bajo la clave
`casino-medida:v1`. **No se sube a ningún sitio.** Si borras los datos del sitio,
se pierde: en **Ajustes** puedes exportar e importar un JSON con toda la partida.

---

## Estructura del código

```
casino-medida/
├── index.html          maquetación base y configuración de MathJax
├── start.command       servidor local + abre el navegador
├── css/
│   ├── base.css        tokens, layout, HUD
│   ├── notion.css      páginas de teoría, ejercicios, mapa
│   └── game.css        casino: portada, repaso, slot, efectos, temas
├── js/
│   ├── main.js         arranque, HUD, barra lateral, tabla de rutas, atajos
│   ├── store.js        estado + localStorage + bus de eventos
│   ├── router.js       router de hash
│   ├── srs.js          repetición espaciada (SM-2 reducido)
│   ├── psico.js        ruleta de multiplicadores, pity, bono diario, misiones
│   ├── nota.js         curva logarítmica y simulación de la nota
│   ├── audio.js        35 sonidos de casino sintetizados
│   ├── fx.js           ondas, chispas, aros, confeti, carteles, toasts
│   ├── math.js         MathJax + mini-markdown
│   ├── slot.js         tragamonedas
│   ├── logros.js       24 logros
│   ├── temas.js        6 temas de la tienda
│   ├── views/          una vista por ruta (14)
│   └── viz/            las 5 visualizaciones SVG
├── content/            TODO el material del capítulo, como datos
│   ├── index.js        árbol del capítulo, índice de refs, grafo de `usa:`
│   ├── s1…s5.js        la teoría, en bloques
│   ├── ejercicios.js   39 ejercicios + 7 problemas, pista y esqueleto
│   ├── miniejercicios.js  las 46 escaleras (194 escalones)
│   ├── trucos.js       las 48 fichas del recetario
│   └── cards.js        las tarjetas de repaso escritas a mano
├── vendor/tex-svg.js   MathJax vendorizado (2 MB, para trabajar sin conexión)
└── pruebas/            las cuatro suites + probar.command
```

### Pruebas

**Doble clic en `pruebas/probar.command`** (o `./pruebas/probar.command`).

Son cuatro suites que se ejecutan de verdad, sin navegador, usando JavaScriptCore
(`osascript -l JavaScript`) porque en este Mac no hay Node:

- `probar.py` — **contenido**: que las 5 secciones estén completas, que toda
  referencia `[[id]]` y todo `usa:` apunte a algo que existe, que las tablas
  estén cuadradas, que los ejercicios vayan del 1 al 39 con pista y esqueleto,
  que ninguna tarjeta esté rota o duplicada, y que el mini-markdown **no rompa
  ninguna fórmula LaTeX**.
- `probar_bucle.py` — **bucle de juego**: la programación del SRS crece al
  acertar y se reinicia al fallar, el factor de facilidad respeta su suelo,
  las fichas nunca quedan en negativo, los niveles avisan una sola vez, la racha
  se salva con un congelador a un día y se rompe a dos, la cola respeta el tope
  diario, los logros no se pagan dos veces, **un escalón no se puede cobrar dos
  veces desmarcándolo**, el bono diario paga exactamente lo que anuncia, y
  exportar/importar restaura la partida — también desde una copia vieja o a
  medias.
- `probar_sensorial.py` — **sonidos y efectos**: lanza los 35 sonidos contra un
  Web Audio de mentira y comprueba que ninguno peta, que todos emiten algo, que
  cada nodo que arranca también para (sin fugas), que apagar *Sonido de la
  interfaz* calla el chrome **pero no las recompensas**, y que cada efecto visual
  crea sus nodos y **los limpia** al terminar.
- `probar_modulos.py` — **el grafo de módulos**, que es lo que nadie más mira.
  Las otras suites empaquetan a mano unos pocos ficheros, así que las vistas y
  las visualizaciones no las carga ningún test: un `import` mal escrito o un
  paréntesis de más solo se descubriría abriendo la app. Esta hace de enlazador:
  comprueba que los 40 módulos **parsean**, que las 144 importaciones apuntan a
  un fichero que existe y que **cada nombre importado lo exporta de verdad** el
  fichero de origen. Y una regla de bucle: toda vista que reparta premios tiene
  que registrar la actividad del día (si no, la racha no sube nunca).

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
algo — el Full Gambler saca los escalones sueltos y sin vecinos. Añadir o quitar escalones no requiere tocar nada más: la
barra de progreso, el contador de la lista y el total de la portada se calculan
solos a partir del array.
