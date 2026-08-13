/* ============================================================
   content/cards.js — mazo de repetición espaciada.
   Tipos: 'basica' (frente/reverso), 'vf' (verdadero/falso),
          'opcion' (opción múltiple).
   ============================================================ */

import { SECCIONES, etiquetaRef } from './index.js';
const r = String.raw;

export const MAZOS = {
  cubos:    { nombre: 'Cubos y abiertos',   ico: '🎲', color: '#4cc9f0', seccion: 's1' },
  cantor:   { nombre: 'Cantor',             ico: '🍰', color: '#00b4d8', seccion: 's1' },
  exterior: { nombre: 'Medida exterior',    ico: '📏', color: '#3ee0a5', seccion: 's2' },
  medibles: { nombre: 'Conjuntos medibles', ico: '🧩', color: '#f2c14e', seccion: 's3' },
  vitali:   { nombre: 'No medibles',        ico: '💎', color: '#ffd97a', seccion: 's3' },
  funciones:{ nombre: 'Funciones medibles', ico: '📈', color: '#8b6cff', seccion: 's4' },
  littlewood:{nombre: 'Littlewood',         ico: '⚔️', color: '#b39dff', seccion: 's4' },
  brunn:    { nombre: 'Brunn–Minkowski',    ico: '💠', color: '#ff4d6d', seccion: 's5' }
};

/* ------------------------------------------------------------ tarjetas escritas a mano */

export const CARTAS = [

/* ===================== §1 · Cubos y abiertos ===================== */
{ id: 'c-vol-rect', mazo: 'cubos', tipo: 'basica', dif: 1,
  q: r`¿Cuál es el volumen de un rectángulo cerrado $R = [a_1,b_1]\times\cdots\times[a_d,b_d]$?`,
  a: r`$$|R| = \prod_{j=1}^{d}(b_j - a_j)$$`,
  why: r`Es una **definición**, elegida para que coincida con longitud, área y volumen del cálculo elemental.`,
  refs: ['def-rectangulo'] },

{ id: 'c-casi-disjunta', mazo: 'cubos', tipo: 'basica', dif: 1,
  q: r`¿Qué significa que una unión de rectángulos sea **casi disjunta**?`,
  a: r`Que sus **interiores** son disjuntos dos a dos. Pueden compartir caras.`,
  why: r`Sin esta relajación no se podría partir $[0,2] = [0,1]\cup[1,2]$, porque comparten el punto $1$.`,
  refs: ['def-casi-disjunta'] },

{ id: 'c-lema11', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Lema 1.1.** Si $R = \bigcup_{k=1}^N R_k$ es una unión casi disjunta **finita** de rectángulos, ¿qué se concluye?`,
  a: r`$$|R| = \sum_{k=1}^{N}|R_k|$$`,
  why: r`Se demuestra con la rejilla que se obtiene al extender todos los lados: los conjuntos de índices $J_k$ son **disjuntos** y cubren todo.`,
  refs: ['lema-1.1'] },

{ id: 'c-lema12', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Lema 1.2.** Si $R \subset \bigcup_{k=1}^N R_k$ (recubrimiento finito, sin hipótesis de disjunción), ¿qué se concluye?`,
  a: r`$$|R| \le \sum_{k=1}^{N}|R_k|$$`,
  why: r`Misma rejilla que en el Lema 1.1, pero los $J_k$ ya no son disjuntos: cada pieza se cuenta **al menos** una vez.`,
  refs: ['lema-1.2'] },

{ id: 'c-thm13', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Teorema 1.3.** ¿Cómo es la estructura de un abierto $\mathcal{O}\subset\mathbb{R}$?`,
  a: r`Es una unión **numerable** de intervalos abiertos **disjuntos**, y la descomposición es **única**.`,
  why: r`Se toma $I_x$ = mayor intervalo abierto con $x\in I_x\subset\mathcal{O}$. Numerabilidad: cada $I_x$ contiene un racional distinto.`,
  refs: ['thm-1.3'] },

{ id: 'c-thm13-dim', mazo: 'cubos', tipo: 'vf', dif: 3,
  q: r`Todo abierto de $\mathbb{R}^2$ es unión numerable **disjunta** de rectángulos abiertos.`,
  correcta: false,
  a: r`**Falso.** Un disco abierto no lo es (Ejercicio 12). El Teorema 1.3 es exclusivo de $\mathbb{R}$.`,
  why: r`En $\mathbb{R}^d$ hay que renunciar a "disjunto" y quedarse con **casi disjunto** y cubos **cerrados**: eso es el Teorema 1.4.`,
  refs: ['thm-1.3', 'thm-1.4'] },

{ id: 'c-thm14', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Teorema 1.4.** ¿Cómo se descompone un abierto $\mathcal{O}\subset\mathbb{R}^d$?`,
  a: r`Como unión **numerable** de cubos **cerrados** **casi disjuntos**.`,
  why: r`Rejilla diádica codiciosa: acepta lo que cabe entero, descarta lo que no toca, bisecta lo dudoso. Todo $x\in\mathcal{O}$ tiene una bola libre, luego acaba capturado.`,
  refs: ['thm-1.4'] },

{ id: 'c-thm14-porque', mazo: 'cubos', tipo: 'opcion', dif: 3,
  q: r`En la demostración del Teorema 1.4, ¿por qué todo $x\in\mathcal{O}$ acaba en algún cubo aceptado?`,
  opciones: [
    r`Porque $\mathcal{O}$ es abierto: hay $B_\varepsilon(x)\subset\mathcal{O}$, y un cubo diádico que contiene a $x$ tiene diámetro $\sqrt{d}\,2^{-k}<\varepsilon$ para $k$ grande`,
    r`Porque $\mathcal{O}$ tiene medida finita`,
    r`Porque los cubos diádicos son numerables`,
    r`Porque $\mathcal{O}$ es conexo`
  ],
  correcta: 0,
  why: r`Es exactamente donde se usa que $\mathcal{O}$ es **abierto**. Con un cerrado el argumento se cae en la frontera.`,
  refs: ['thm-1.4'] },

/* ===================== §1 · Cantor ===================== */
{ id: 'c-cantor-def', mazo: 'cantor', tipo: 'basica', dif: 1,
  q: r`¿Cómo se construye el conjunto de Cantor $\mathcal{C}$ y cuánto mide $C_k$?`,
  a: r`$C_0=[0,1]$ y en cada paso se borra el tercio central abierto de cada intervalo. $C_k$ es unión de $2^k$ intervalos de longitud $3^{-k}$, luego $m(C_k) = (2/3)^k$. Y $\mathcal{C} = \bigcap_k C_k$.`,
  why: r`$m(\mathcal{C}) \le (2/3)^k \to 0$, así que $m(\mathcal{C}) = 0$.`,
  refs: [] },

{ id: 'c-cantor-props', mazo: 'cantor', tipo: 'basica', dif: 2,
  q: r`Cita cuatro propiedades del conjunto de Cantor $\mathcal{C}$.`,
  a: r`**Compacto**, **totalmente disconexo** (no contiene ningún intervalo), **perfecto** (cerrado sin puntos aislados) y **no numerable** — con $m(\mathcal{C})=0$.`,
  why: r`La combinación "no numerable + medida cero" es la que rompe la intuición de que cardinal y tamaño van de la mano.`,
  refs: [] },

{ id: 'c-cantor-ternaria', mazo: 'cantor', tipo: 'basica', dif: 2,
  q: r`Caracteriza $\mathcal{C}$ en términos de expansiones ternarias.`,
  a: r`$x\in\mathcal{C}$ si y solo si $x$ admite una expansión $x = \sum_{k\ge1} a_k 3^{-k}$ con **todo $a_k\in\{0,2\}$** (nunca $1$).`,
  why: r`Borrar el tercio central del paso $k$ es exactamente prohibir el dígito $a_k=1$. De ahí sale la biyección con $\{0,2\}^{\mathbb{N}}$ y la no numerabilidad.`,
  refs: [] },

{ id: 'c-cantor-gordo', mazo: 'cantor', tipo: 'vf', dif: 2,
  q: r`Un conjunto tipo Cantor (cerrado, perfecto, sin intervalos) tiene necesariamente medida cero.`,
  correcta: false,
  a: r`**Falso.** Eligiendo longitudes $\ell_k$ con $\sum_k 2^{k-1}\ell_k < 1$ se obtiene $\hat{\mathcal{C}}$ con $m(\hat{\mathcal{C}}) = 1 - \sum_k 2^{k-1}\ell_k > 0$ (Ejercicio 4).`,
  why: r`Estos "Cantor gordos" son la fuente de los contraejemplos del capítulo: Ejercicios 9, 10, 35 y 36 se apoyan todos en ellos.`,
  refs: [] },

{ id: 'c-cantor-lebesgue', mazo: 'cantor', tipo: 'basica', dif: 3,
  q: r`¿Qué es la función de Cantor–Lebesgue y cuál es su propiedad chocante?`,
  a: r`$F(x)=\sum_k b_k 2^{-k}$ con $b_k = a_k/2$, sobre la expansión ternaria de $x\in\mathcal{C}$; se extiende constante en cada intervalo borrado. Es **continua, creciente y sobreyectiva** de $[0,1]$ en $[0,1]$, pero **crece únicamente sobre un conjunto de medida cero**.`,
  why: r`Sube de $0$ a $1$ teniendo derivada $0$ en casi todo punto. Es el contraejemplo estándar al teorema fundamental del cálculo en versión ingenua.`,
  refs: [] },

/* ===================== §2 · Medida exterior ===================== */
{ id: 'c-def-me', mazo: 'exterior', tipo: 'basica', dif: 1,
  q: r`Define la **medida exterior de Lebesgue** $m_*(E)$.`,
  a: r`$$m_*(E) = \inf \sum_{j=1}^{\infty}|Q_j|,$$ con el ínfimo sobre todos los recubrimientos **numerables** de $E$ por cubos **cerrados** $Q_j$.`,
  why: r`Está definida para **todo** $E\subset\mathbb{R}^d$, con valores en $[0,\infty]$.`,
  refs: ['def-medida-exterior'] },

{ id: 'c-me-finito', mazo: 'exterior', tipo: 'opcion', dif: 3,
  q: r`¿Qué pasa si en la definición de $m_*$ se exigen recubrimientos **finitos** en vez de numerables?`,
  opciones: [
    r`Se obtiene el contenido de Jordan $J_*$, que es distinto: $J_*(\mathbb{Q}\cap[0,1]) = 1$ mientras $m_*=0$`,
    r`Se obtiene exactamente la misma medida`,
    r`Se obtiene una medida mayor solo en conjuntos no acotados`,
    r`No está bien definida`
  ],
  correcta: 0,
  why: r`Es el Ejercicio 14: $J_*(E)=J_*(\overline{E})$, así que el contenido de Jordan no distingue un conjunto de su clausura. Toda la teoría vive en el salto finito $\to$ numerable.`,
  refs: ['def-medida-exterior'] },

{ id: 'c-obs1', mazo: 'exterior', tipo: 'basica', dif: 1,
  q: r`**Observación 1** sobre $m_*$.`,
  a: r`**Monotonía**: si $E_1\subset E_2$ entonces $m_*(E_1)\le m_*(E_2)$.`,
  why: r`Todo recubrimiento de $E_2$ recubre $E_1$: el ínfimo de $E_1$ se toma sobre más candidatos.`,
  refs: ['obs-1'] },

{ id: 'c-obs2', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`**Observación 2** sobre $m_*$.`,
  a: r`**Subaditividad numerable**: $m_*\left(\bigcup_{j=1}^\infty E_j\right) \le \sum_{j=1}^{\infty} m_*(E_j)$.`,
  why: r`Truco del $\varepsilon 2^{-j}$: recubre $E_j$ pagando a lo sumo $m_*(E_j)+\varepsilon 2^{-j}$ y junta todos los recubrimientos.`,
  refs: ['obs-2'] },

{ id: 'c-obs3', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`**Observación 3** sobre $m_*$ (regularidad exterior).`,
  a: r`$$m_*(E) = \inf\{\, m_*(\mathcal{O}) \;:\; E\subset\mathcal{O},\ \mathcal{O} \text{ abierto}\,\}.$$`,
  why: r`Se agranda cada cubo del recubrimiento a un cubo abierto pagando $\varepsilon 2^{-j}$ extra.`,
  refs: ['obs-3'] },

{ id: 'c-obs3-trampa', mazo: 'exterior', tipo: 'vf', dif: 4,
  q: r`Por la Observación 3, para todo $E$ existe un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$.`,
  correcta: false,
  a: r`**Falso, y es el error clásico del capítulo.** La Observación 3 solo da $m_*(\mathcal{O}) \le m_*(E)+\varepsilon$, una desigualdad entre **números**. Que la **diferencia de conjuntos** $\mathcal{O}\smallsetminus E$ sea pequeña es precisamente la **definición de medibilidad**, y no vale para todo $E$.`,
  why: r`Si valiera para todo $E$, todo conjunto sería medible — y el conjunto de Vitali demuestra que eso es falso.`,
  refs: ['obs-3', 'def-medible'] },

{ id: 'c-obs4', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`**Observación 4** sobre $m_*$: ¿cuándo hay aditividad exacta para dos conjuntos?`,
  a: r`Si $E = E_1\cup E_2$ con $d(E_1,E_2) > 0$, entonces $m_*(E) = m_*(E_1)+m_*(E_2)$.`,
  why: r`Con distancia positiva se pueden usar cubos de diámetro menor que $d(E_1,E_2)$, y ninguno toca a los dos conjuntos: el recubrimiento se parte limpiamente.`,
  refs: ['obs-4'] },

{ id: 'c-obs4-trampa', mazo: 'exterior', tipo: 'vf', dif: 2,
  q: r`En la Observación 4 basta con que $E_1$ y $E_2$ sean disjuntos.`,
  correcta: false,
  a: r`**Falso.** Hace falta **distancia positiva**. Los racionales y los irracionales de $[0,1]$ son disjuntos y están a distancia $0$; la conclusión falla en general (Ejercicio 33).`,
  why: r`El argumento necesita cubos más pequeños que la separación. Sin separación no hay tamaño que sirva.`,
  refs: ['obs-4'] },

{ id: 'c-obs5', mazo: 'exterior', tipo: 'basica', dif: 3,
  q: r`**Observación 5** sobre $m_*$.`,
  a: r`Si $E = \bigcup_{j=1}^\infty Q_j$ es unión **numerable casi disjunta de cubos**, entonces $m_*(E)=\sum_j |Q_j|$.`,
  why: r`Junto con el Teorema 1.4 esto dice que la medida exterior de un abierto es la suma de los cubos de cualquiera de sus descomposiciones — y que esa suma no depende de la descomposición.`,
  refs: ['obs-5'] },

{ id: 'c-me-cubo', mazo: 'exterior', tipo: 'opcion', dif: 3,
  q: r`Para probar $m_*(Q) \ge |Q|$ con $Q$ un cubo cerrado, ¿qué herramienta es imprescindible?`,
  opciones: [
    r`La **compacidad** de $Q$, para pasar de un recubrimiento numerable a uno finito y aplicar el Lema 1.2`,
    r`La aditividad numerable, que se prueba en §3`,
    r`El teorema de Egorov`,
    r`El axioma de elección`
  ],
  correcta: 0,
  why: r`Se agranda cada $Q_j$ a un cubo abierto $S_j$ con $|S_j|\le(1+\varepsilon)|Q_j|$, se extrae subrecubrimiento finito por compacidad, se aplica el Lema 1.2 y se hace $\varepsilon\to0$.`,
  refs: ['lema-1.2'] },

{ id: 'c-me-numerable', mazo: 'exterior', tipo: 'basica', dif: 1,
  q: r`¿Cuánto vale $m_*(E)$ si $E$ es numerable?`,
  a: r`$0$. Al $j$-ésimo punto se le asigna un cubo de volumen $\varepsilon 2^{-j}$; el total es $\le\varepsilon$ para todo $\varepsilon$.`,
  why: r`En particular $m_*(\mathbb{Q}^d)=0$. Cuidado: el recíproco es falso — $\mathcal{C}$ tiene medida $0$ y no es numerable.`,
  refs: ['obs-2'] },

/* ===================== §3 · Conjuntos medibles ===================== */
{ id: 'c-def-medible', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`Define **conjunto medible Lebesgue** (definición del texto).`,
  a: r`$E$ es medible si para todo $\varepsilon>0$ existe un **abierto** $\mathcal{O}\supset E$ con $$m_*(\mathcal{O}\smallsetminus E)\le\varepsilon.$$ Entonces $m(E) := m_*(E)$.`,
  why: r`Lo pequeño es la **diferencia de conjuntos**, no la diferencia de números. Esa es toda la diferencia con la Observación 3.`,
  refs: ['def-medible'] },

{ id: 'c-props-sigma', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`Enumera las cinco propiedades que hacen de los medibles una σ-álgebra.`,
  a: r`**1.** Los abiertos son medibles. **2.** Medida exterior nula $\Rightarrow$ medible. **3.** Uniones numerables. **4.** Cerrados y complementos. **5.** Intersecciones numerables.`,
  why: r`Juntas: es una σ-álgebra que contiene a los borelianos y además es **completa** (por la Propiedad 2).`,
  refs: ['prop-3-3', 'prop-3-4'] },

{ id: 'c-completa', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`¿Qué significa que la medida de Lebesgue sea **completa**, y qué propiedad lo garantiza?`,
  a: r`Que **todo subconjunto de un conjunto de medida nula es medible** (y de medida nula). Lo garantiza la Propiedad 2: $m_*(E)=0 \Rightarrow E$ medible.`,
  why: r`La σ-álgebra de Borel **no** es completa. Por eso hay medibles Lebesgue que no son borelianos (Ejercicio 35).`,
  refs: ['prop-3-2'] },

{ id: 'c-lema31', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`**Lema 3.1.** Si $F$ es cerrado, $K$ compacto y son disjuntos, ¿qué se concluye?`,
  a: r`$d(F,K) > 0$.`,
  why: r`Es lo que permite aplicar la Observación 4 en las demostraciones de la Propiedad 4 y del Teorema 3.2.`,
  refs: ['lema-3.1'] },

{ id: 'c-lema31-trampa', mazo: 'medibles', tipo: 'vf', dif: 2,
  q: r`Dos conjuntos cerrados disjuntos de $\mathbb{R}^d$ están siempre a distancia positiva.`,
  correcta: false,
  a: r`**Falso.** En $\mathbb{R}^2$, la hipérbola $\{xy=1\}$ y el eje $\{y=0\}$ son cerrados, disjuntos y a distancia $0$. Hace falta que **uno sea compacto**.`,
  why: r`En la demostración del Lema 3.1 la compacidad se usa para extraer un subrecubrimiento finito y tomar el mínimo de los radios.`,
  refs: ['lema-3.1'] },

{ id: 'c-thm32', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`**Teorema 3.2** (el teorema fundamental del capítulo).`,
  a: r`Si $\{E_j\}$ son medibles y **disjuntos dos a dos**, entonces $$m\left(\bigcup_{j=1}^{\infty}E_j\right) = \sum_{j=1}^{\infty} m(E_j).$$`,
  why: r`Se aproxima cada $E_j$ **desde dentro** por cerrados $F_j$; los $F_j$ acotados son compactos disjuntos, luego a distancia positiva (Lema 3.1), y ahí la Observación 4 da aditividad exacta.`,
  refs: ['thm-3.2'] },

{ id: 'c-thm32-hip', mazo: 'medibles', tipo: 'opcion', dif: 3,
  q: r`¿Qué hipótesis del Teorema 3.2 falla en el contraejemplo del Ejercicio 33 ($E_1=\mathcal{N}$, $E_2=\mathcal{N}^c$)?`,
  opciones: [
    r`La **medibilidad**: los conjuntos son disjuntos, pero $\mathcal{N}$ no es medible`,
    r`La disjunción`,
    r`La numerabilidad de la familia`,
    r`Que la medida sea finita`
  ],
  correcta: 0,
  why: r`$m_*(\mathcal{N}) + m_*(\mathcal{N}^c) > 1 = m_*(\mathcal{N}\cup\mathcal{N}^c)$: sin medibilidad la subaditividad es **estricta**.`,
  refs: ['thm-3.2'] },

{ id: 'c-cor33', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`**Corolario 3.3** (continuidad de la medida).`,
  a: r`**(i)** Si $E_k\nearrow E$, entonces $m(E)=\lim_N m(E_N)$.
  **(ii)** Si $E_k\searrow E$ **y $m(E_k)<\infty$ para algún $k$**, entonces $m(E)=\lim_N m(E_N)$.`,
  why: r`(i) se prueba disjuntando: $G_k=E_k\smallsetminus E_{k-1}$. (ii) se reduce a (i) pasando a $E_1\smallsetminus E_k$.`,
  refs: ['cor-3.3'] },

{ id: 'c-cor33-trampa', mazo: 'medibles', tipo: 'vf', dif: 3,
  q: r`Si $E_k\searrow E$ con todos los $E_k$ medibles, entonces $m(E)=\lim_k m(E_k)$.`,
  correcta: false,
  a: r`**Falso sin la hipótesis de medida finita.** Con $E_k=(k,\infty)\subset\mathbb{R}$: $E_k\searrow\emptyset$, pero $m(E_k)=\infty$ para todo $k$ y $m(\emptyset)=0$.`,
  why: r`En la demostración se cancela $m(E_1)$ al final, y $\infty-\infty$ no se cancela.`,
  refs: ['cor-3.3'] },

{ id: 'c-thm34', mazo: 'medibles', tipo: 'basica', dif: 3,
  q: r`**Teorema 3.4.** Enuncia los cuatro apartados de aproximación.`,
  a: r`Para $E$ medible y $\varepsilon>0$:
  **(i)** abierto $\mathcal{O}\supset E$ con $m(\mathcal{O}\smallsetminus E)\le\varepsilon$;
  **(ii)** cerrado $F\subset E$ con $m(E\smallsetminus F)\le\varepsilon$;
  **(iii)** si $m(E)<\infty$, compacto $K\subset E$ con $m(E\smallsetminus K)\le\varepsilon$;
  **(iv)** si $m(E)<\infty$, cubos $Q_1,\dots,Q_N$ con $m\big(E\triangle\bigcup_{j\le N}Q_j\big)\le\varepsilon$.`,
  why: r`(iv) es el **primer principio de Littlewood**: todo medible de medida finita es casi una unión finita de intervalos.`,
  refs: ['thm-3.4'] },

{ id: 'c-thm34-hip', mazo: 'medibles', tipo: 'opcion', dif: 3,
  q: r`¿Cuáles apartados del Teorema 3.4 necesitan $m(E)<\infty$?`,
  opciones: [
    r`(iii) y (iv)`,
    r`Solo (iv)`,
    r`Todos`,
    r`Ninguno`
  ],
  correcta: 0,
  why: r`Para (iv) es evidente: una unión **finita** de cubos tiene medida finita, así que nunca aproximaría a $\mathbb{R}^d$. Para (iii), un compacto es acotado.`,
  refs: ['thm-3.4'] },

{ id: 'c-gdelta', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`¿Qué son un conjunto $G_\delta$ y un conjunto $F_\sigma$?`,
  a: r`$G_\delta$ = intersección **numerable de abiertos**. $F_\sigma$ = unión **numerable de cerrados**.`,
  why: r`Regla mnemotécnica: $G$ de *Gebiet* (abierto) con $\delta$ de *Durchschnitt* (intersección); $F$ de *fermé* (cerrado) con $\sigma$ de *somme* (unión).`,
  refs: ['cor-3.5'] },

{ id: 'c-cor35', mazo: 'medibles', tipo: 'basica', dif: 3,
  q: r`**Corolario 3.5.** Caracteriza la medibilidad vía $G_\delta$ / $F_\sigma$.`,
  a: r`$E$ es medible $\iff$ difiere de un $G_\delta$ en un conjunto de medida nula $\iff$ difiere de un $F_\sigma$ en un conjunto de medida nula.`,
  why: r`Es decir: la σ-álgebra de Lebesgue es exactamente **la de Borel completada**. Medible = boreliano $\pm$ nulo, ni un conjunto más.`,
  refs: ['cor-3.5'] },

{ id: 'c-invariancia', mazo: 'medibles', tipo: 'basica', dif: 1,
  q: r`¿Cómo se comporta $m$ frente a traslaciones, dilataciones y reflexiones?`,
  a: r`$m(E+h)=m(E)$, $\quad m(\delta E)=\delta^d m(E)$, $\quad m(-E)=m(E)$.`,
  why: r`Todas salen de que estas transformaciones llevan cubos en cubos escalando el volumen por el factor correspondiente. La invariancia por traslación es la que mata al conjunto de Vitali.`,
  refs: [] },

{ id: 'c-borel-lebesgue', mazo: 'medibles', tipo: 'vf', dif: 3,
  q: r`Todo conjunto medible Lebesgue es boreliano.`,
  correcta: false,
  a: r`**Falso.** Todo boreliano es medible Lebesgue, pero no al revés: el Ejercicio 35 construye un medible Lebesgue que no es boreliano, usando un homeomorfismo entre un Cantor gordo y uno nulo.`,
  why: r`La razón estructural: Lebesgue es **completa** (Propiedad 2) y Borel no. Hay $2^{\mathfrak{c}}$ medibles Lebesgue y solo $\mathfrak{c}$ borelianos.`,
  refs: ['cor-3.5', 'prop-3-2'] },

/* ===================== §3 · No medibles ===================== */
{ id: 'c-vitali-def', mazo: 'vitali', tipo: 'basica', dif: 2,
  q: r`¿Cómo se construye el conjunto de Vitali $\mathcal{N}$?`,
  a: r`En $[0,1]$ se define $x\sim y \iff x-y\in\mathbb{Q}$. Por el **axioma de elección**, $\mathcal{N}$ toma exactamente **un elemento de cada clase de equivalencia**.`,
  why: r`No hay receta explícita: el axioma de elección lo produce sin describirlo. Esa opacidad es lo que le permite ser patológico.`,
  refs: ['def-vitali'] },

{ id: 'c-vitali-demo', mazo: 'vitali', tipo: 'basica', dif: 3,
  q: r`Esboza la demostración de que $\mathcal{N}$ no es medible.`,
  a: r`Los trasladados $\mathcal{N}_k = \mathcal{N}+r_k$ por los racionales $r_k\in[-1,1]$ son **disjuntos** y cumplen $[0,1]\subset\bigcup_k\mathcal{N}_k\subset[-1,2]$. Si $\mathcal{N}$ fuera medible, la aditividad numerable daría $1\le\sum_{k=1}^{\infty}m(\mathcal{N})\le 3$ — imposible: la serie vale $0$ o $\infty$.`,
  why: r`Los tres ingredientes son insustituibles: axioma de elección, invariancia por traslación y aditividad **numerable**.`,
  refs: ['thm-3.6'] },

{ id: 'c-vitali-ingredientes', mazo: 'vitali', tipo: 'opcion', dif: 3,
  q: r`¿Cuál de estas propiedades **no** se usa en la demostración del Teorema 3.6?`,
  opciones: [
    r`La regularidad exterior (Observación 3)`,
    r`La invariancia por traslación de $m$`,
    r`La aditividad numerable (Teorema 3.2)`,
    r`El axioma de elección`
  ],
  correcta: 0,
  why: r`Solo hacen falta: elección (para construir $\mathcal{N}$), traslación (para que todos los $\mathcal{N}_k$ midan lo mismo) y aditividad numerable (para sumar). Cualquier medida con esas tres propiedades no puede medirlo todo.`,
  refs: ['thm-3.6'] },

{ id: 'c-subconjuntos-N', mazo: 'vitali', tipo: 'basica', dif: 3,
  q: r`¿Qué dice el Ejercicio 32 sobre los conjuntos no medibles?`,
  a: r`**(a)** Todo subconjunto **medible** de $\mathcal{N}$ tiene medida $0$. **(b)** Todo conjunto $G$ con $m_*(G)>0$ **contiene** un subconjunto no medible.`,
  why: r`Es decir: los no medibles están por todas partes. Lo raro no es encontrarlos, es evitarlos.`,
  refs: ['thm-3.6'] },

{ id: 'c-me-no-aditiva', mazo: 'vitali', tipo: 'basica', dif: 3,
  q: r`Da un par de conjuntos **disjuntos** con $m_*(E_1)+m_*(E_2) \ne m_*(E_1\cup E_2)$.`,
  a: r`$E_1=\mathcal{N}$ y $E_2 = [0,1]\smallsetminus\mathcal{N}$. Se prueba que $m_*(E_2)=1$ y $m_*(E_1)>0$, luego la suma es $>1 = m_*([0,1])$ (Ejercicio 33).`,
  why: r`Este es **el** motivo de existir de §3: $m_*$ no es aditiva, y no se puede arreglar. La solución es restringir el dominio a los medibles.`,
  refs: ['thm-3.6', 'obs-2'] },

/* ===================== §4 · Funciones medibles ===================== */
{ id: 'c-def-fmedible', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`Define **función medible** $f:E\to[-\infty,\infty]$.`,
  a: r`Para todo $a\in\mathbb{R}$, el conjunto $\{x\in E : f(x)<a\}$ es medible.`,
  why: r`Es equivalente a pedirlo con $\le$, $>$ o $\ge$, o a que $f^{-1}(\mathcal{O})$ sea medible para todo abierto $\mathcal{O}$. Solo se exige regularidad de los **conjuntos de nivel**, ninguna en $f$.`,
  refs: ['def-funcion-medible'] },

{ id: 'c-simple-vs-step', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`Distingue función **escalonada** de función **simple**.`,
  a: r`Ambas son $\sum_{k=1}^N a_k\chi_{E_k}$ con suma finita. En la **escalonada** los $E_k$ son **rectángulos**; en la **simple** son medibles cualesquiera de medida finita.`,
  why: r`Simple $\supsetneq$ escalonada: $\chi_{\mathcal{C}}$ es simple pero no escalonada. Por eso el Teorema 4.3 solo consigue convergencia en c.t.p.`,
  refs: [] },

{ id: 'c-cierre-limites', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`¿Cuál es la propiedad de cierre que hace tan útiles a las funciones medibles?`,
  a: r`Si $f_n$ son medibles y $f_n\to f$ **puntualmente**, entonces $f$ es medible. También $\sup_n f_n$, $\inf_n f_n$, $\limsup$ y $\liminf$ son medibles.`,
  why: r`Las funciones **continuas no** tienen esta propiedad. Es la razón estructural de que la integral de Lebesgue tenga buenos teoremas de convergencia.`,
  refs: [] },

{ id: 'c-sup-medible', mazo: 'funciones', tipo: 'opcion', dif: 3,
  q: r`¿Por qué $\sup_n f_n$ es medible cuando cada $f_n$ lo es?`,
  opciones: [
    r`Porque $\{\sup_n f_n > a\} = \bigcup_n \{f_n > a\}$, unión numerable de medibles`,
    r`Porque el supremo de funciones continuas es continuo`,
    r`Por el teorema de Egorov`,
    r`Porque $\sup_n f_n$ es siempre acotada`
  ],
  correcta: 0,
  why: r`Ojo al detalle: con $\ge$ en vez de $>$ la identidad **falla** (el sup podría alcanzarse solo en el límite). Hay que usar la desigualdad estricta.`,
  refs: [] },

{ id: 'c-thm41', mazo: 'funciones', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.1.** ¿Cómo se aproxima $f\ge0$ medible?`,
  a: r`Por una sucesión **creciente** de funciones **simples** no negativas: $\varphi_k\le\varphi_{k+1}$ y $\varphi_k(x)\to f(x)$ **para todo $x$**.`,
  why: r`Truncar (en el cubo $Q_k$ y en el valor $k$) y rebanar el eje de valores en escalones $2^{-k}$ **redondeando hacia abajo**. Redondear hacia abajo es lo que hace crecer la sucesión.`,
  refs: ['thm-4.1'] },

{ id: 'c-thm41-vs-43', mazo: 'funciones', tipo: 'opcion', dif: 4,
  q: r`¿Por qué el Teorema 4.1 da convergencia en **todo** punto pero el 4.3 solo en **casi todo** punto?`,
  opciones: [
    r`Porque las simples pueden usar conjuntos medibles cualesquiera, mientras que las escalonadas están limitadas a rectángulos y no pueden seguir la geometría de un conjunto como $\mathcal{C}$`,
    r`Porque el 4.3 no supone $f\ge0$`,
    r`Porque el 4.3 usa el axioma de elección`,
    r`Porque en el 4.3 la sucesión no es creciente`
  ],
  correcta: 0,
  why: r`Los conjuntos de nivel de $\varphi_k$ se definen como preimágenes de $f$, así que se ajustan exactamente. Los rectángulos son rígidos.`,
  refs: ['thm-4.1', 'thm-4.3'] },

{ id: 'c-thm42', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`**Teorema 4.2.** ¿Y si $f$ tiene signo cualquiera?`,
  a: r`Existen simples $\varphi_k$ con $|\varphi_k|\le|\varphi_{k+1}|$ y $\varphi_k\to f$ en todo punto; en particular $|\varphi_k|\le|f|$.`,
  why: r`Descomponer $f = f^+ - f^-$ con $f^\pm\ge0$ medibles y aplicar el Teorema 4.1 a cada parte.`,
  refs: ['thm-4.2'] },

{ id: 'c-thm43', mazo: 'funciones', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.3.** ¿Qué se consigue con funciones **escalonadas**?`,
  a: r`Existen escalonadas $\psi_k$ con $\psi_k(x)\to f(x)$ **en casi todo punto**.`,
  why: r`Reduce a $\chi_E$ con $m(E)<\infty$ y usa el Teorema 3.4(iv): $E$ es casi una unión finita de cubos.`,
  refs: ['thm-4.3'] },

/* ===================== §4 · Littlewood ===================== */
{ id: 'c-littlewood', mazo: 'littlewood', tipo: 'basica', dif: 2,
  q: r`Enuncia los **tres principios de Littlewood** y di dónde se formalizan.`,
  a: r`**1.** Todo medible es casi una unión finita de intervalos → Teorema 3.4(iv).
  **2.** Toda función medible es casi continua → Lusin (4.5).
  **3.** Toda sucesión convergente de medibles es casi uniformemente convergente → Egorov (4.4).`,
  why: r`En los tres, "casi" significa "salvo un conjunto de medida $\le\varepsilon$", no "salvo un conjunto nulo".`,
  refs: ['thm-3.4', 'thm-4.4', 'thm-4.5'] },

{ id: 'c-egorov', mazo: 'littlewood', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.4 (Egorov).** Enuncia hipótesis y conclusión.`,
  a: r`Si $f_k\to f$ en c.t.p. sobre $E$ medible con **$m(E)<\infty$**, entonces para todo $\varepsilon>0$ existe un **cerrado** $A_\varepsilon\subset E$ con $m(E\smallsetminus A_\varepsilon)\le\varepsilon$ y $f_k\to f$ **uniformemente** en $A_\varepsilon$.`,
  why: r`Se define $E_k^n=\{|f_j-f|<1/n \ \forall j>k\}$, que crece a $E$; por el Corolario 3.3 se elige $k_n$ que deje fuera menos de $2^{-n}$, y se intersecan.`,
  refs: ['thm-4.4'] },

{ id: 'c-egorov-hip', mazo: 'littlewood', tipo: 'vf', dif: 3,
  q: r`Egorov vale igual si $m(E)=\infty$.`,
  correcta: false,
  a: r`**Falso.** Contraejemplo en $\mathbb{R}$: $f_k=\chi_{[k,k+1]}\to 0$ puntualmente, pero la "joroba" viaja a infinito y en ningún conjunto de complemento pequeño la convergencia es uniforme.`,
  why: r`La finitud se usa al aplicar el Corolario 3.3 a los $E_k^n$: sin ella, $m(E\smallsetminus E_k^n)$ no tiene por qué tender a $0$.`,
  refs: ['thm-4.4', 'cor-3.3'] },

{ id: 'c-egorov-cero', mazo: 'littlewood', tipo: 'vf', dif: 3,
  q: r`En Egorov se puede mejorar la conclusión a $m(E\smallsetminus A)=0$.`,
  correcta: false,
  a: r`**Falso.** Con $f_k = x^k$ en $[0,1]$, la convergencia a $\chi_{\{1\}}$ nunca es uniforme en un conjunto de complemento nulo: hace falta quitar un entorno de $1$, que tiene medida positiva.`,
  why: r`Por eso el principio dice "casi uniformemente" con $\varepsilon$, no "uniformemente salvo un nulo".`,
  refs: ['thm-4.4'] },

{ id: 'c-lusin', mazo: 'littlewood', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.5 (Lusin).** Enuncia hipótesis y conclusión.`,
  a: r`Si $f$ es medible y **de valores finitos** en $E$ con $m(E)<\infty$, entonces para todo $\varepsilon>0$ existe un **cerrado** $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ y **$f|_{F_\varepsilon}$ continua**.`,
  why: r`Escalonadas ($\to$ Teorema 4.3) + quitar los bordes de sus rectángulos + Egorov para que la convergencia sea uniforme. Límite uniforme de continuas es continua.`,
  refs: ['thm-4.5'] },

{ id: 'c-lusin-trampa', mazo: 'littlewood', tipo: 'vf', dif: 4,
  q: r`Lusin dice que $f$ es continua **en los puntos** de $F_\varepsilon$.`,
  correcta: false,
  a: r`**Falso.** Dice que **la restricción** $f|_{F_\varepsilon}$ es continua, que es más débil. Ejemplo: $\chi_{\mathbb{Q}}$ restringida a los irracionales es idénticamente $0$ (continua), pero $\chi_{\mathbb{Q}}$ no es continua en ningún punto de $\mathbb{R}$.`,
  why: r`La restricción solo ve los puntos de $F_\varepsilon$; los puntos de alrededor, donde $f$ salta, quedan fuera del dominio.`,
  refs: ['thm-4.5'] },

{ id: 'c-lusin-orden', mazo: 'littlewood', tipo: 'opcion', dif: 4,
  q: r`En la cadena de dependencias, ¿qué orden es el correcto?`,
  opciones: [
    r`Teorema 3.4 → Teorema 4.3 → Egorov → Lusin`,
    r`Lusin → Egorov → Teorema 4.3`,
    r`Egorov → Teorema 3.4 → Lusin`,
    r`Teorema 4.1 → Lusin → Egorov`
  ],
  correcta: 0,
  why: r`Lusin usa 4.3 (escalonadas) **y** Egorov (uniformidad); Egorov usa el Corolario 3.3 y el Teorema 3.4(ii); y 4.3 usa el Teorema 3.4(iv).`,
  refs: ['thm-4.3', 'thm-4.4', 'thm-4.5'] },

/* ===================== §5 · Brunn–Minkowski ===================== */
{ id: 'c-bm', mazo: 'brunn', tipo: 'basica', dif: 3,
  q: r`**Teorema 5.1 (Brunn–Minkowski).** Enuncia hipótesis y conclusión.`,
  a: r`Si $A$, $B$ y **$A+B$** son medibles en $\mathbb{R}^d$, entonces $$m(A+B)^{1/d} \ge m(A)^{1/d} + m(B)^{1/d}.$$`,
  why: r`La hipótesis "$A+B$ medible" no se puede quitar: la suma de dos medibles puede no serlo. Con $A$, $B$ abiertos o compactos es automática.`,
  refs: ['thm-5.1'] },

{ id: 'c-bm-exponente', mazo: 'brunn', tipo: 'opcion', dif: 3,
  q: r`¿Por qué aparece el exponente $1/d$ en Brunn–Minkowski?`,
  opciones: [
    r`Porque $m(\delta E)=\delta^d m(E)$, así que $m^{1/d}$ es homogénea de grado $1$: se comporta como una longitud`,
    r`Porque hay $d$ coordenadas que sumar`,
    r`Porque es lo que sale de la desigualdad de Cauchy–Schwarz`,
    r`Porque garantiza que ambos lados sean finitos`
  ],
  correcta: 0,
  why: r`Con ese exponente, $E\mapsto m(E)^{1/d}$ resulta **cóncava** respecto de la suma de Minkowski, exactamente como lo sería una norma.`,
  refs: ['thm-5.1'] },

{ id: 'c-bm-escalera', mazo: 'brunn', tipo: 'basica', dif: 4,
  q: r`¿Cuáles son los peldaños de la demostración de Brunn–Minkowski?`,
  a: r`**1.** Rectángulos (es AM–GM puro, Ejercicio 39). **2.** Uniones finitas de rectángulos casi disjuntos (inducción cortando por un hiperplano de coordenada). **3.** Abiertos (Teorema 1.4). **4.** Compactos. **5.** Medibles (Teorema 3.4(iii)).`,
  why: r`Es el patrón típico del capítulo: probarlo en lo simple y subir por los teoremas de aproximación.`,
  refs: ['thm-5.1'] },

{ id: 'c-suma-nulos', mazo: 'brunn', tipo: 'vf', dif: 3,
  q: r`Si $m(A)=m(B)=0$, entonces $m(A+B)=0$.`,
  correcta: false,
  a: r`**Falso.** Con $A=\mathcal{C}$ y $B=\mathcal{C}/2$ se tiene $A+B\supset[0,1]$, luego $m(A+B)\ge1$ (Ejercicio 20).`,
  why: r`La descomposición ternaria $a_k = b_k + c_k$ con $b_k\in\{0,2\}$, $c_k\in\{0,1\}$ lo hace explícito. La suma de conjuntos no respeta los conjuntos nulos.`,
  refs: ['def-suma-conjuntos'] },

{ id: 'c-suma-medible', mazo: 'brunn', tipo: 'vf', dif: 3,
  q: r`Si $A$ y $B$ son cerrados, entonces $A+B$ es cerrado.`,
  correcta: false,
  a: r`**Falso**, pero $A+B$ sí es un $F_\sigma$ y por tanto **medible** (Ejercicio 19). Contraejemplo en $\mathbb{R}$: $A=\mathbb{Z}$ y $B=\{n+1/n : n\ge2\}$.`,
  why: r`$A+B=\bigcup_{n,m}(A_n+B_m)$ con $A_n$, $B_m$ compactos, y la suma de compactos es compacta.`,
  refs: ['def-suma-conjuntos'] },

{ id: 'c-isoperimetrica', mazo: 'brunn', tipo: 'basica', dif: 3,
  q: r`¿Qué consecuencia geométrica famosa se deduce de Brunn–Minkowski?`,
  a: r`La **desigualdad isoperimétrica**: entre todos los conjuntos de volumen dado, la **bola** minimiza el área de superficie.`,
  why: r`Se aplica BM a $A$ y $\overline{B_\delta}$, se usa $(1+t)^d\ge1+dt$ y se hace $\delta\to0$. La igualdad corresponde al caso homotético.`,
  refs: ['thm-5.1'] },

/* ===================== Síntesis / transversales ===================== */
{ id: 'c-cadena', mazo: 'medibles', tipo: 'opcion', dif: 4,
  q: r`¿Cuál es la dependencia lógica correcta para el Teorema 3.2 (aditividad numerable)?`,
  opciones: [
    r`Definición de medible → cerrado $F_j\subset E_j$ → Lema 3.1 (distancia positiva) → Observación 4 (aditividad) → límite`,
    r`Teorema 1.3 → Observación 5 → Corolario 3.3`,
    r`Egorov → Teorema 3.4 → Observación 2`,
    r`Corolario 3.5 → Propiedad 2 → Observación 1`
  ],
  correcta: 0,
  why: r`Toda la gracia está en aproximar **desde dentro** por cerrados: los cerrados acotados son compactos, los compactos disjuntos están a distancia positiva, y ahí sí hay aditividad exacta.`,
  refs: ['thm-3.2'] },

{ id: 'c-medida-cero-num', mazo: 'exterior', tipo: 'vf', dif: 2,
  q: r`Un conjunto de medida cero es necesariamente numerable.`,
  correcta: false,
  a: r`**Falso.** El conjunto de Cantor tiene medida $0$ y el cardinal del continuo.`,
  why: r`La implicación cierta es la otra: numerable $\Rightarrow$ medida $0$. El recíproco falla estrepitosamente.`,
  refs: [] },

{ id: 'c-eps2j', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`¿Qué es el "truco del $\varepsilon 2^{-j}$" y dónde aparece?`,
  a: r`Repartir un presupuesto total $\varepsilon$ entre infinitos objetos dando $\varepsilon 2^{-j}$ al $j$-ésimo, porque $\sum_j \varepsilon2^{-j}=\varepsilon$.`,
  why: r`Aparece en: $m_*$ de un numerable, Observación 2, Observación 3, Observación 5, Propiedad 3, Teorema 3.2, Egorov… Es **el** truco del capítulo.`,
  refs: ['obs-2', 'obs-3', 'thm-3.2'] },

{ id: 'c-dentro-fuera', mazo: 'medibles', tipo: 'basica', dif: 3,
  q: r`En este capítulo, ¿cuándo se aproxima **desde fuera** (abiertos) y cuándo **desde dentro** (cerrados/compactos)?`,
  a: r`**Desde fuera** para *definir* (medida exterior, definición de medibilidad, Observación 3). **Desde dentro** para *demostrar aditividad*, porque los cerrados acotados son compactos y los compactos disjuntos están a distancia positiva.`,
  why: r`Ese cambio de dirección es el motor del Teorema 3.2 y reaparece en Egorov, Lusin y Brunn–Minkowski.`,
  refs: ['thm-3.2', 'thm-3.4'] }
];

/* ------------------------------------------------------------ tarjetas automáticas */

const MAZO_POR_SECCION = { s1: 'cubos', s2: 'exterior', s3: 'medibles', s4: 'funciones', s5: 'brunn' };

/**
 * Deriva tarjetas del propio contenido, de tres formas:
 *  · directa  — «¿Qué dice X?» → enunciado (solo si nadie lo pregunta ya a mano)
 *  · inversa  — enunciado → «¿qué resultado es?» (reconocerlo al verlo)
 *  · idea     — «¿cuál es la idea de la demostración?» → idea
 * Las tres son patrones distintos de recuerdo, no repeticiones.
 */
function cartasAutomaticas() {
  // Un teorema "ya se pregunta directamente" si alguna tarjeta básica escrita
  // a mano lo tiene como primera referencia.
  const preguntadosDirecto = new Set(
    CARTAS.filter(c => c.tipo === 'basica' && (c.refs || []).length)
          .map(c => c.refs[0])
  );

  const out = [];

  for (const sec of SECCIONES) {
    const mazo = MAZO_POR_SECCION[sec.id] || 'medibles';

    for (const b of sec.bloques) {
      if (b.t !== 'thm' || !b.id || !b.enunciado) continue;
      const etiqueta = etiquetaRef(b.id);

      if (!preguntadosDirecto.has(b.id)) {
        out.push({
          id: 'auto-' + b.id, mazo, tipo: 'basica', dif: 2, auto: true,
          q: `¿Qué dice el **${etiqueta}**?`,
          a: b.enunciado,
          why: b.idea || '',
          refs: [b.id]
        });
      }

      // Inversa: reconocer el resultado a partir del enunciado.
      if (b.nombre) {
        out.push({
          id: 'inv-' + b.id, mazo, tipo: 'basica', dif: 3, auto: true,
          q: `¿Qué resultado del capítulo es este?\n\n${b.enunciado}`,
          a: `**${etiqueta}**`,
          why: b.trampa || b.idea || '',
          refs: [b.id]
        });
      }

      // Idea de la demostración.
      if (b.idea) {
        out.push({
          id: 'idea-' + b.id, mazo, tipo: 'basica', dif: 3, auto: true,
          q: `¿Cuál es **la idea de la demostración** del ${etiqueta}?`,
          a: b.idea,
          why: (b.demo || []).length ? `La demostración completa tiene ${b.demo.length} pasos; ábrela en la sección para repasarlos.` : '',
          refs: [b.id]
        });
      }
    }
  }
  return out;
}

/** Normaliza: toda tarjeta debe tener respuesta visible al revelar. */
function normalizar(c) {
  if (c.tipo === 'opcion' && !c.a) {
    return Object.assign({}, c, { a: `**${'ABCD'[c.correcta]}.** ${c.opciones[c.correcta]}` });
  }
  if (c.tipo === 'vf' && !c.a) {
    return Object.assign({}, c, { a: c.correcta ? '**Verdadero.**' : '**Falso.**' });
  }
  return c;
}

/** Mazo completo, listo para el motor de SRS. */
export const TODAS = (() => {
  const lista = CARTAS.concat(cartasAutomaticas()).map(normalizar);
  const vistos = new Set();
  return lista.filter(c => {
    if (vistos.has(c.id)) { console.warn('Tarjeta duplicada:', c.id); return false; }
    vistos.add(c.id);
    return true;
  });
})();

export const POR_ID = new Map(TODAS.map(c => [c.id, c]));

export function cartasDeMazo(mazo) {
  return mazo && mazo !== 'todos' ? TODAS.filter(c => c.mazo === mazo) : TODAS.slice();
}
