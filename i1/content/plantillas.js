/* ============================================================
   content/plantillas.js — los doce moldes que se repiten

   Una plantilla es un argumento que ya sabes escribir y que solo hay que
   rellenar. No son "trucos": son los esqueletos que aparecen una y otra
   vez en los ejercicios del temario Y en las soluciones que escribió el
   profesor, y por eso cada una lleva el campo `instancias` — dónde se ha
   visto, con el enlace — y el campo `estilo`, que apunta a los patrones de
   redacción de `../content/pruebas.js`.

   Regla igual que en el resto de la familia: **aquí no se copia ningún
   enunciado**. Las instancias son punteros.

   Cómo se usan cinco días antes de la prueba: leer `cuando` de las doce
   seguidas —son doce frases— y quedarse con el reflejo de *reconocer* cuál
   toca. Los `pasos` son para cuando ya la reconociste y quieres escribirla.
   ============================================================ */

const r = String.raw;

export const PLANTILLAS = [

  {
    id: 'cubrir-epsilon',
    ico: '🫧',
    nombre: r`El recubrimiento $\varepsilon 2^{-j}$`,
    cuando: r`Cuando hay que probar que algo **numerable** es nulo, o fabricar
      un abierto de medida tan pequeña como se quiera alrededor de un
      conjunto denso.`,
    pasos: [
      r`Enumera el conjunto: $E=\lbrace x_1,x_2,\dots\rbrace$.`,
      r`Mete cada punto en un intervalo suyo: $I_j\ni x_j$ con $|I_j|=\varepsilon 2^{-j}$.`,
      r`Suma: $m_*(E)\le\sum_j|I_j|=\varepsilon\sum_j 2^{-j}=\varepsilon$.`,
      r`Cierra con la frase del profesor: *"ya que $\varepsilon>0$ es arbitrario"*, luego $m_*(E)=0$.`
    ],
    trampa: r`Que te pidan el **abierto** y entregues los intervalos cerrados.
      Si hace falta abierto, toma $I_j$ abierto desde el principio; no cuesta
      nada y evita la corrección.`,
    instancias: [
      { que: r`$m_*(\mathbb{Q}\cap[0,1])=0$ frente a $J_*=1$`, ruta: '#/i1/ej/2' },
      { que: r`Un abierto denso de medida arbitrariamente pequeña`, ruta: '#/i1/ej/1' }
    ],
    estilo: ['epsilon-primero', 'cierra-arbitrario']
  },

  {
    id: 'medir-el-complemento',
    ico: '🔄',
    nombre: 'Mide lo que quitaste, no lo que queda',
    cuando: r`Cuando el conjunto está definido por una construcción que
      **borra** trozos y medirlo de frente es imposible.`,
    pasos: [
      r`Comprueba que todo vive dentro de un conjunto de **medida finita** (normalmente $[0,1]$). Sin esto no se puede restar.`,
      r`Describe lo borrado como unión **disjunta y numerable** de abiertos.`,
      r`Usa aditividad numerable — el signo es $=$, no $\le$ — para sumar lo borrado.`,
      r`Resta: $m(E)=m([0,1])-m([0,1]\smallsetminus E)$.`
    ],
    trampa: r`Usar subaditividad ($\le$) donde hace falta aditividad ($=$).
      Deja una cota en la dirección inútil y el ejercicio no sale. Es el
      error clásico del Cantor gordo.`,
    instancias: [
      { que: r`El Cantor de medida positiva $\hat{\mathcal{C}}$`, ruta: '#/i1/ej/1' }
    ],
    estilo: ['nombra-la-propiedad']
  },

  {
    id: 'doble-desigualdad',
    ico: '⚖️',
    nombre: 'Igualdad por doble desigualdad, la fácil primero',
    cuando: r`Siempre que el enunciado pida probar $A=B$ y los dos lados sean
      ínfimos, supremos o medidas exteriores.`,
    pasos: [
      r`Despacha el lado barato en una línea, casi siempre por **monotonía**, y dilo: *"notamos inmediatamente que…"*.`,
      r`Anuncia que el resto del ejercicio es la otra desigualdad. Así el corrector sabe dónde está el contenido.`,
      r`Fija $\varepsilon>0$, toma un recubrimiento (o una familia) casi óptima, y trabaja con ella.`,
      r`Termina con un $\varepsilon$ suelto y la frase de cierre.`
    ],
    trampa: r`Probar solo una de las dos. Es la pérdida de puntos más tonta
      del capítulo y la comete todo el mundo con prisa.`,
    instancias: [
      { que: r`$m_*$ con rectángulos $=$ $m_*$ con cubos`, ruta: '#/i1/prueba/i1-2020-1' },
      { que: r`$J_*(E)=J_*(\overline{E})$ para el contenido de Jordan`, ruta: '#/i1/ej/2' },
      { que: r`El apartado (b) del Jordan interior de 2021`, ruta: '#/i1/prueba/i1-2021-1' }
    ],
    estilo: ['doble-desigualdad', 'cierra-arbitrario']
  },

  {
    id: 'medible-por-diferencia',
    ico: '➖',
    nombre: r`$E=F\smallsetminus(F\smallsetminus E)$`,
    cuando: r`**El molde favorito del profesor.** Cuando hay que probar que un
      conjunto es medible y tienes cómo aproximarlo por fuera.`,
    pasos: [
      r`Construye $F\supseteq E$ medible — un $G_\delta$, una intersección de abiertos, una unión de cubos — con $m_*(F\smallsetminus E)$ tan pequeño como quieras.`,
      r`Deduce $m_*(F\smallsetminus E)=0$ haciendo $\varepsilon\to0$ sobre una sucesión.`,
      r`Cita la **completitud**: todo conjunto de medida exterior nula es medible.`,
      r`Concluye: $E=F\smallsetminus(F\smallsetminus E)$ es diferencia de medibles, luego medible.`
    ],
    trampa: r`Escribir la diferencia sin haber comprobado $E\subseteq F$. Sin
      la inclusión la identidad es falsa.`,
    instancias: [
      { que: r`El criterio de medibilidad por recubrimientos (Problema 1 de 2020)`, ruta: '#/i1/prueba/i1-2020-1' },
      { que: r`Medible $=$ Borel $+$ nulo`, ruta: '#/i1/ej/4' },
      { que: r`$E\times I$ medible, apartado (b) de 2021`, ruta: '#/i1/prueba/i1-2021-1' }
    ],
    estilo: ['medible-por-diferencia', 'nombra-la-propiedad']
  },

  {
    id: 'continuidad-medida',
    ico: '📉',
    nombre: 'Subir y bajar sucesiones de conjuntos',
    cuando: r`Cuando aparece una familia $E_1\subseteq E_2\subseteq\cdots$ o
      $\mathcal{O}_1\supseteq\mathcal{O}_2\supseteq\cdots$ y hay que pasar la
      medida al límite.`,
    pasos: [
      r`Decide si sube o baja e identifica el límite del conjunto: $\bigcup_n E_n$ o $\bigcap_n E_n$.`,
      r`**Si baja, comprueba $m(E_1)<\infty$ antes de nada.** Escríbelo aunque sea obvio.`,
      r`Aplica $m(\lim E_n)=\lim m(E_n)$ y di el nombre del corolario.`
    ],
    trampa: r`Bajar sin medida finita. Es el error más caro del capítulo: con
      $E_n=[n,\infty)$ el límite es vacío y las medidas valen todas $\infty$.
      Y en el ejercicio de los entornos, creer que $\bigcap_n\mathcal{O}_n=E$
      cuando en realidad es $\overline{E}$.`,
    instancias: [
      { que: r`La medida de los entornos $\mathcal{O}_n$`, ruta: '#/i1/ej/3' },
      { que: r`El punto que parte $E$ en dos mitades`, ruta: '#/i1/ej/6' }
    ],
    estilo: ['nombra-la-propiedad']
  },

  {
    id: 'distribucion',
    ico: '📈',
    nombre: 'La función de distribución y el valor intermedio',
    cuando: r`Cuando el enunciado pide que **exista un punto** donde una
      medida vale exactamente algo.`,
    pasos: [
      r`Define $g(t)=m\big(E\cap(-\infty,t]\big)$.`,
      r`Prueba que $g$ es continua: la diferencia $g(t')-g(t)$ está acotada por $|t'-t|$, luego es $1$-Lipschitz.`,
      r`Calcula los dos extremos: $g(-\infty)=0$ y $g(+\infty)=m(E)$.`,
      r`Suelta el teorema del valor intermedio y coge el $t$ que te hace falta.`
    ],
    trampa: r`Dar por continua a $g$ sin decir por qué. La continuidad es
      justamente lo que hay que demostrar, y sale de la continuidad de la
      medida, no de la nada.`,
    instancias: [
      { que: r`Un punto que parte $E$ en dos mitades de igual medida`, ruta: '#/i1/ej/6' },
      { que: r`Ninguna continua es $\chi_{[0,1]}$ c.t.p. (Problema 3 de 2020)`, ruta: '#/i1/prueba/i1-2020-1' }
    ],
    estilo: ['nombra-la-propiedad']
  },

  {
    id: 'compactos-mas-nulo',
    ico: '🧱',
    nombre: 'Aproximar por dentro con compactos',
    cuando: r`Cuando hace falta un trozo **compacto** grande dentro de un
      medible, para poder usar recubrimientos finitos o continuidad uniforme.`,
    pasos: [
      r`Exige $m(E)<\infty$ o trunca: $E\cap B_M$ para $M$ grande.`,
      r`Toma $F\subseteq E$ cerrado con $m(E\smallsetminus F)<\varepsilon/2$.`,
      r`Corta con una bola cerrada grande para hacerlo acotado: $K=F\cap \overline{B_M}$, compacto.`,
      r`Ajusta $M$ para que lo perdido al truncar sea $<\varepsilon/2$.`
    ],
    trampa: r`Olvidar la hipótesis de medida finita. Es exactamente la trampa
      del apartado (b) del Cierto o Falso de 2021: con $E=\mathbb{R}$ el
      enunciado es falso, y el profesor lo puso para eso.`,
    instancias: [
      { que: r`El (b) del Cierto o Falso de 2021`, ruta: '#/i1/prueba/i1-2021-1' },
      { que: r`Medible $=$ Borel $+$ nulo, variante final`, ruta: '#/i1/ej/4' }
    ],
    estilo: ['contraejemplos-de-cabecera']
  },

  {
    id: 'vitali',
    ico: '🚫',
    nombre: 'El conjunto no medible',
    cuando: r`Cuando hay que enseñar que **algo falla**: la aditividad sin
      hipótesis, la invariancia por traslaciones llevada demasiado lejos, o
      que $m_*$ no es una medida sobre todos los subconjuntos.`,
    pasos: [
      r`Relación de equivalencia $x\sim y\iff x-y\in\mathbb{Q}$ en $[0,1]$.`,
      r`Elección: un representante por clase, $\mathcal{N}$.`,
      r`Traslada por los racionales de $[-1,1]$: las copias son **disjuntas** y su unión encaja entre dos intervalos.`,
      r`Si $\mathcal{N}$ fuera medible, la aditividad numerable daría $0<1$ o $\infty<1$. Contradicción por los dos lados.`
    ],
    trampa: r`Saltarse la doble acotación. Hace falta el sándwich por los dos
      lados: uno mata el caso $m(\mathcal{N})=0$ y el otro el caso
      $m(\mathcal{N})>0$.`,
    instancias: [
      { que: r`La falla de aditividad`, ruta: '#/i1/ej/11' }
    ],
    estilo: ['nombra-la-propiedad']
  },

  {
    id: 'niveles',
    ico: '📊',
    nombre: r`Traducirlo todo a $\lbrace f>a\rbrace$`,
    cuando: r`En cuanto aparece la palabra "medible" aplicada a una
      **función**. Es el reflejo del bloque (III) entero.`,
    pasos: [
      r`Escribe el conjunto que te piden en términos de niveles de $f$.`,
      r`Recuerda que basta con $a\in\mathbb{Q}$: uniones e intersecciones **numerables** conservan la medibilidad.`,
      r`Si hay varias funciones o un límite, pasa por $\sup$, $\inf$, $\limsup$, $\liminf$, que son medibles.`,
      r`Cierra diciendo qué operación de σ-álgebra usaste.`
    ],
    trampa: r`Indexar por todos los reales y quedarte con una unión **no
      numerable**. La σ-álgebra no aguanta eso, y es el fallo que invalida el
      argumento entero.`,
    instancias: [
      { que: r`Las funciones crecientes son medibles`, ruta: '#/i1/ej/13' },
      { que: r`Preimágenes de borelianos`, ruta: '#/i1/ej/14' },
      { que: r`Dónde converge una sucesión de medibles (Problema 3 de 2021)`, ruta: '#/i1/prueba/i1-2021-1' },
      { que: r`La región bajo el grafo, apartado (c) de 2021`, ruta: '#/i1/prueba/i1-2021-1' }
    ],
    estilo: ['nombra-la-propiedad']
  },

  {
    id: 'buena-clase',
    ico: '🪜',
    nombre: 'La escalera: rectángulos, abiertos, $G_\\delta$, general',
    cuando: r`Cuando la propiedad es fácil para los objetos simples y hay que
      subirla hasta los medibles cualesquiera.`,
    pasos: [
      r`Compruébalo para **rectángulos o cubos**, donde es un cálculo.`,
      r`Súbelo a **abiertos** por el teorema de descomposición en cubos casi disjuntos.`,
      r`Súbelo a $G_\delta$ por continuidad de la medida (¡mirando la medida finita!).`,
      r`Cierra el caso general escribiendo el medible como $G_\delta$ menos un nulo, y demuestra **aparte** el lema del nulo.`
    ],
    trampa: r`Demostrar el lema del nulo usando la fórmula del producto que
      todavía no has probado. Es circular, y el corrector lo ve.`,
    instancias: [
      { que: r`Medibilidad de productos`, ruta: '#/i1/ej/5' },
      { que: r`Preimágenes de borelianos y la clase buena`, ruta: '#/i1/ej/14' },
      { que: r`$m^*_{d+1}(E\times I)\le m^*_d(E)|I|$, apartado (a) de 2021`, ruta: '#/i1/prueba/i1-2021-1' }
    ],
    estilo: ['numera-lo-que-reusa', 'epsilon-primero']
  },

  {
    id: 'lusin-egorov',
    ico: '💡',
    nombre: 'Los tres principios de Littlewood',
    cuando: r`Cuando el enunciado enfrenta una función **medible** con una
      **continua**, o una convergencia puntual con una uniforme.`,
    pasos: [
      r`Identifica cuál de los tres principios te están pidiendo: todo conjunto es casi una unión finita de intervalos; toda función es casi continua (Lusin); toda convergencia puntual es casi uniforme (Egorov).`,
      r`Escribe el "casi" con un $\varepsilon$ y un conjunto excepcional de medida $<\varepsilon$.`,
      r`Trabaja en el conjunto bueno, donde ya tienes continuidad o uniformidad.`,
      r`Recupera el enunciado global dejando $\varepsilon\to0$ por una sucesión.`
    ],
    trampa: r`Egorov necesita **medida finita**. En $\mathbb{R}^d$ entero es
      falso, y el contraejemplo es $f_n=\chi_{[n,n+1]}$.`,
    instancias: [
      { que: r`Medibles son límites c.t.p. de continuas`, ruta: '#/i1/ej/12' },
      { que: r`Ninguna continua es $\chi_{[0,1]}$ c.t.p. (Problema 3 de 2020)`, ruta: '#/i1/prueba/i1-2020-1' }
    ],
    estilo: ['nombra-la-propiedad']
  },

  {
    id: 'contraejemplo',
    ico: '💎',
    nombre: 'El arsenal de contraejemplos',
    cuando: r`En cuanto una afirmación huele a falsa. **El profesor no
      inventa contraejemplos: reutiliza cinco.** Si sabes cuál rompe qué
      hipótesis, los Cierto o Falso se contestan en dos líneas.`,
    pasos: [
      r`$E=\mathbb{R}$ — rompe todo lo que necesita **medida finita**: continuidad por arriba, aproximación por compactos, Egorov.`,
      r`El Cantor estándar $\mathcal{C}$ — **nulo pero no numerable**. Mata cualquier "nulo $\iff$ contable".`,
      r`El Cantor gordo $\hat{\mathcal{C}}$ — **cerrado, medida positiva, interior vacío**. Mata "medida positiva $\Rightarrow$ contiene un intervalo".`,
      r`$\mathbb{Q}\cap[0,1]$ — **denso pero nulo**, y con $J_*=1\neq0=m_*$. Separa Jordan de Lebesgue.`,
      r`El conjunto de Vitali $\mathcal{N}$ — **no medible**. Mata todo lo que suponga que $m_*$ es aditiva sin hipótesis.`
    ],
    trampa: r`Dar el contraejemplo y no decir **qué hipótesis rompe**. El
      profesor puntúa esa frase explícitamente en su propia pauta: media
      respuesta es el ejemplo, la otra media es nombrar la hipótesis que
      falta.`,
    instancias: [
      { que: r`Los tres apartados del Cierto o Falso de 2021`, ruta: '#/i1/prueba/i1-2021-1' },
      { que: r`Los dos contraejemplos de los entornos $\mathcal{O}_n$`, ruta: '#/i1/ej/3' },
      { que: r`La fábrica: el Cantor de medida positiva`, ruta: '#/i1/ej/1' }
    ],
    estilo: ['contraejemplos-de-cabecera']
  }

];

/* ------------------------------------------------------------ índice */

export const PLANTILLAS_POR_ID = new Map(PLANTILLAS.map(p => [p.id, p]));

export function plantilla(id) {
  return PLANTILLAS_POR_ID.get(String(id)) || null;
}

export const TOTAL_PLANTILLAS = PLANTILLAS.length;
