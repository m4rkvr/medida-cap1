/* §4 — Funciones medibles (Stein & Shakarchi, Cap. 1) */
const r = String.raw;

export default {
  id: 's4',
  num: '4',
  titulo: 'Funciones medibles',
  ico: '📈',
  resumen: 'De conjuntos a funciones: aproximación por simples y escalonadas, y los principios de Littlewood (Egorov y Lusin).',
  color: '#8b6cff',
  bloques: [

    { t: 'p', md:
      r`Las funciones medibles son a los conjuntos medibles lo que las funciones continuas son a los abiertos. Su gran ventaja sobre las continuas: **la clase es cerrada por límites puntuales**.` },

    { t: 'h', txt: 'Los tres tipos de función elemental' },

    { t: 'tabla',
      cols: ['Tipo', 'Forma', 'Restricción'],
      filas: [
        ['Característica', r`$\chi_E(x) = 1$ si $x\in E$, $0$ si no`, r`$E$ medible`],
        ['Escalonada (*step*)', r`$\sum_{k=1}^{N} a_k \chi_{R_k}$`, r`los $R_k$ son **rectángulos**`],
        ['Simple', r`$\sum_{k=1}^{N} a_k \chi_{E_k}$`, r`los $E_k$ son **medibles cualesquiera**, de medida finita`]
      ] },

    { t: 'callout', tono: 'ojo', titulo: 'Simple ⊋ escalonada', md:
      r`Toda escalonada es simple, pero no al revés: $\chi_{\mathcal{C}}$ (característica del conjunto de Cantor) es simple y no es escalonada. Esta diferencia es la razón de que el [[thm-4.3|Teorema 4.3]] solo consiga convergencia **en casi todo punto** mientras que el [[thm-4.1|4.1]] la consigue en todo punto.` },

    { t: 'def', id: 'def-funcion-medible', nombre: 'Función medible', md:
      r`Una función $f : E \to [-\infty,+\infty]$, con $E\subset\mathbb{R}^d$ medible, es **medible** si para todo $a \in \mathbb{R}$ el conjunto
      $$f^{-1}\big([-\infty,a)\big) = \{x \in E : f(x) < a\}$$
      es medible.`,
      intuicion:
      r`Solo se exige que los **conjuntos de nivel** sean medibles, no que $f$ tenga ninguna regularidad. Es una condición mucho más débil que la continuidad: hay funciones medibles discontinuas en todo punto ($\chi_{\mathbb{Q}}$).` },

    { t: 'p', md:
      r`Las siguientes condiciones son **equivalentes** a la definición (basta con una de ellas):
      $$\{f < a\},\quad \{f \le a\},\quad \{f > a\},\quad \{f \ge a\} \ \text{ medibles para todo } a,$$
      y también: $f^{-1}(\mathcal{O})$ medible para todo abierto $\mathcal{O}$, o $f^{-1}(B)$ medible para todo boreliano $B$. Se pasa de unas a otras con complementos e intersecciones numerables, por ejemplo $\{f\le a\} = \bigcap_{n} \{f < a + 1/n\}$.` },

    { t: 'viz', name: 'niveles', titulo: 'Lo único que pide la definición',
      pie: 'La función tiene un salto y oscila en dos frecuencias, y a la definición le da igual: solo mira los conjuntos $\\{f < a\\}$. Fíjate en cómo el número de trozos sube y baja de forma nada obvia mientras el nivel desciende — y aun así cada uno es unión finita de intervalos. La longitud que sale en el panel es lo que se integrará en el Capítulo 2.' },

    { t: 'h', txt: 'Propiedades de cierre' },

    { t: 'tabla',
      cols: ['#', 'Enunciado', 'Comentario'],
      filas: [
        ['1', r`$f$ continua $\Rightarrow$ $f$ medible; $f$ medible y $\Phi$ continua $\Rightarrow$ $\Phi\circ f$ medible`, r`**Ojo al orden**: $f\circ\Phi$ con $f$ medible y $\Phi$ continua puede **no** ser medible (Ejercicio 35)`],
        ['2', r`$f,g$ medibles $\Rightarrow$ $f+g$, $fg$ medibles`, r`Para $f+g$: $\{f+g>a\} = \bigcup_{q\in\mathbb{Q}} \big(\{f>q\}\cap\{g>a-q\}\big)$`],
        ['3', r`$\{f_n\}$ medibles $\Rightarrow$ $\sup_n f_n$, $\inf_n f_n$ medibles`, r`$\{\sup_n f_n > a\} = \bigcup_n \{f_n > a\}$`],
        ['4', r`$\Rightarrow$ $\limsup_n f_n$, $\liminf_n f_n$ medibles`, r`Combinación de sup e inf`],
        ['5', r`Si $f_n \to f$ puntualmente, $f$ es medible`, r`**La propiedad estrella**: la clase es cerrada por límites puntuales`],
        ['6', r`Si $f$ es medible y $g = f$ en c.t.p., $g$ es medible`, r`Consecuencia de la completitud de la medida ([[prop-3-2|Propiedad 2]])`]
      ] },

    { t: 'callout', tono: 'idea', titulo: 'Por qué esto justifica toda la teoría', md:
      r`Las funciones continuas **no** son cerradas por límites puntuales: un límite puntual de continuas puede ser discontinuo en todo punto. Las medibles sí lo son. Ese es el motivo estructural por el que la integral de Lebesgue tiene buenos teoremas de convergencia y la de Riemann no.` },

    { t: 'viz', name: 'limites', titulo: 'El motivo estructural de toda la teoría',
      pie: 'Cada $f_n$ es un polinomio y el límite puntual tiene un salto: la clase de las continuas se sale de sí misma con una sucesión de sus propios elementos. La de las medibles no, porque $\\{\\lim_n f_n < a\\}$ se escribe con uniones e intersecciones numerables y una σ-álgebra está cerrada justo por eso.' },

    { t: 'h', txt: 'Aproximación' },

    { t: 'thm', id: 'thm-4.1', kind: 'teorema', num: '4.1', nombre: 'Aproximación creciente por simples',
      enunciado:
        r`Sea $f \ge 0$ medible en $\mathbb{R}^d$. Existe una sucesión **creciente** de funciones simples no negativas $\{\varphi_k\}$ con
        $$\varphi_k(x) \le \varphi_{k+1}(x) \qquad\text{y}\qquad \lim_{k\to\infty}\varphi_k(x) = f(x) \quad\text{para todo } x.$$`,
      idea:
        r`**Truncar y rebanar.** En el paso $k$: mira solo el cubo $Q_k$ centrado en el origen de lado $k$, trunca los valores en $k$, y parte el eje de valores en escalones de altura $2^{-k}$ redondeando **hacia abajo**. Redondear hacia abajo es lo que garantiza que la sucesión crezca.`,
      demo: [
        r`Sea $Q_k$ el cubo centrado en el origen de lado $k$. Define $F_k(x) = f(x)$ si $x \in Q_k$ y $f(x) \le k$; $F_k(x) = k$ si $x\in Q_k$ y $f(x) > k$; $F_k(x) = 0$ si $x \notin Q_k$.`,
        r`Cada $F_k$ es medible, acotada, de soporte acotado, y $F_k \nearrow f$ puntualmente.`,
        r`Ahora discretiza los valores: parte $[0,k]$ en intervalos $[\ell 2^{-k}, (\ell+1)2^{-k})$ y define $\varphi_k = \sum_\ell \ell 2^{-k}\, \chi_{E_{k,\ell}}$ con $E_{k,\ell} = F_k^{-1}\big([\ell 2^{-k},(\ell+1)2^{-k})\big)$, que es medible.`,
        r`$\varphi_k$ es simple, $0 \le F_k - \varphi_k \le 2^{-k}$, y refinando la malla de $2^{-k}$ a $2^{-(k+1)}$ los escalones solo pueden subir. Luego $\varphi_k \nearrow f$.`
      ],
      usa: ['def-funcion-medible'],
      trampa:
        r`La convergencia es **puntual en todo punto**, no solo en casi todo punto, y **monótona**. Esas dos cosas son las que permiten definir la integral de Lebesgue de una función no negativa como un supremo, en el Capítulo 2.` },

    { t: 'viz', name: 'simples', titulo: 'La escalera $\\varphi_k \\nearrow f$',
      pie: 'Sube el índice k: la malla de valores se parte por la mitad y el truncamiento se aleja. Los escalones nunca bajan.' },

    { t: 'thm', id: 'thm-4.2', kind: 'teorema', num: '4.2', nombre: 'Aproximación por simples (signo cualquiera)',
      enunciado:
        r`Sea $f$ medible en $\mathbb{R}^d$. Existe una sucesión de funciones simples $\{\varphi_k\}$ con
        $$|\varphi_k(x)| \le |\varphi_{k+1}(x)| \qquad\text{y}\qquad \lim_{k\to\infty}\varphi_k(x) = f(x)\quad\text{para todo } x.$$
        En particular $|\varphi_k(x)| \le |f(x)|$ para todo $x$ y todo $k$.`,
      idea:
        r`Descomponer $f = f^+ - f^-$ con $f^+ = \max(f,0)$ y $f^- = \max(-f,0)$, aplicar el [[thm-4.1|Teorema 4.1]] a cada parte (ambas son $\ge 0$ y medibles) y restar.`,
      usa: ['thm-4.1'] },

    { t: 'thm', id: 'thm-4.3', kind: 'teorema', num: '4.3', nombre: 'Aproximación por escalonadas',
      enunciado:
        r`Sea $f$ medible en $\mathbb{R}^d$. Existe una sucesión de funciones **escalonadas** $\{\psi_k\}$ que converge a $f(x)$ **en casi todo punto**.`,
      idea:
        r`Por el [[thm-4.2|Teorema 4.2]] basta aproximar $\chi_E$ con $m(E)<\infty$ por escalonadas. Y eso es exactamente el apartado (iv) del [[thm-3.4|Teorema 3.4]]: $E$ es casi una unión finita de cubos.`,
      demo: [
        r`Por el [[thm-4.2|Teorema 4.2]] basta el caso $f = \chi_E$ con $E$ medible de medida finita.`,
        r`Por el [[thm-3.4|Teorema 3.4(iv)]], para cada $\varepsilon$ hay cubos $Q_1,\dots,Q_N$ con $m\big(E \triangle \bigcup_{j\le N} Q_j\big) \le \varepsilon$.`,
        r`Extendiendo los lados de esos cubos se obtienen rectángulos casi disjuntos $\tilde R_1,\dots,\tilde R_M$ con $\bigcup_{j\le N} Q_j = \bigcup_{j\le M}\tilde R_j$. Encogiéndolos ligeramente a rectángulos disjuntos $R_j$, la función $\sum_j \chi_{R_j}$ es escalonada y difiere de $\chi_E$ salvo en un conjunto de medida $\le 2\varepsilon$.`,
        r`Tomando $\varepsilon = 2^{-k}$ y aplicando el lema de Borel–Cantelli (Ejercicio 16), la sucesión converge en casi todo punto.`
      ],
      usa: ['thm-4.2', 'thm-3.4'],
      trampa:
        r`Aquí **no** se puede exigir convergencia en todo punto: los rectángulos son objetos "de bordes rectos" y no pueden seguir la geometría de un conjunto como $\mathcal{C}$ en cada punto. El "casi" es esencial.` },

    { t: 'h', txt: 'Los tres principios de Littlewood' },

    { t: 'quote', autor: 'J. E. Littlewood', md:
      r`Todo conjunto medible es **casi** una unión finita de intervalos; toda función medible es **casi** continua; toda sucesión convergente de funciones medibles es **casi** uniformemente convergente.` },

    { t: 'tabla',
      cols: ['Principio', 'Enunciado preciso', 'Dónde'],
      filas: [
        ['1º — casi un intervalo', r`$m(E \triangle \bigcup_{j\le N} Q_j) \le \varepsilon$`, r`[[thm-3.4|Teorema 3.4(iv)]]`],
        ['2º — casi continua', r`$f|_{F_\varepsilon}$ continua con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$`, r`[[thm-4.5|Teorema 4.5, Lusin]]`],
        ['3º — casi uniforme', r`$f_k \to f$ uniformemente en $A_\varepsilon$ con $m(E\smallsetminus A_\varepsilon)\le\varepsilon$`, r`[[thm-4.4|Teorema 4.4, Egorov]]`]
      ] },

    { t: 'thm', id: 'thm-4.4', kind: 'teorema', num: '4.4', nombre: 'Egorov',
      enunciado:
        r`Sea $\{f_k\}$ una sucesión de funciones medibles definidas en un conjunto medible $E$ con $m(E) < \infty$, y supón que $f_k \to f$ en casi todo punto de $E$. Entonces para todo $\varepsilon > 0$ existe un **cerrado** $A_\varepsilon \subset E$ con
        $$m(E \smallsetminus A_\varepsilon) \le \varepsilon \qquad\text{y}\qquad f_k \to f \ \text{ uniformemente en } A_\varepsilon.$$`,
      idea:
        r`Para cada tolerancia $1/n$, los conjuntos donde *toda la cola* de la sucesión está a distancia $< 1/n$ crecen hasta llenar $E$. Por la continuidad de la medida se puede elegir un índice $k_n$ que deje fuera menos de $2^{-n}$. Intersecando en $n$ se obtiene un conjunto donde la convergencia es uniforme, y que solo perdió $\sum 2^{-n}$.`,
      demo: [
        r`Se puede suponer $f_k \to f$ en **todo** punto de $E$ (descartar un conjunto nulo no cambia nada).`,
        r`Para $n,k \ge 1$ define $E_k^n = \{x\in E : |f_j(x) - f(x)| < 1/n \ \text{ para todo } j > k\}$. Es medible.`,
        r`Para $n$ fijo, $E_k^n \nearrow E$ cuando $k\to\infty$ (por convergencia puntual, todo $x$ acaba entrando).`,
        r`Como $m(E)<\infty$, el [[cor-3.3|Corolario 3.3]] da $m(E\smallsetminus E_{k}^n)\to 0$; elige $k_n$ con $m(E\smallsetminus E_{k_n}^n) < 2^{-n}$.`,
        r`Elige $N$ con $\sum_{n\ge N} 2^{-n} < \varepsilon/2$ y pon $\tilde A_\varepsilon = \bigcap_{n\ge N} E_{k_n}^n$. Entonces $m(E\smallsetminus \tilde A_\varepsilon) \le \sum_{n\ge N} 2^{-n} < \varepsilon/2$.`,
        r`**Uniformidad:** dado $\delta>0$ toma $n\ge N$ con $1/n<\delta$; para todo $x\in\tilde A_\varepsilon$ y todo $j>k_n$ se tiene $|f_j(x)-f(x)|<1/n<\delta$, con $k_n$ **independiente de $x$**.`,
        r`Por el [[thm-3.4|Teorema 3.4(ii)]] toma un cerrado $A_\varepsilon\subset\tilde A_\varepsilon$ con $m(\tilde A_\varepsilon\smallsetminus A_\varepsilon)<\varepsilon/2$.`
      ],
      usa: ['cor-3.3', 'thm-3.4'],
      trampa:
        r`**$m(E)<\infty$ es imprescindible.** Contraejemplo en $E=\mathbb{R}$: $f_k = \chi_{[k,k+1]}$ converge puntualmente a $0$, pero en cualquier conjunto de complemento pequeño la convergencia nunca es uniforme, porque la "joroba" se escapa a infinito. Y **no** se puede pedir $m(E\smallsetminus A_\varepsilon)=0$: sobre todo $E$ la convergencia puede no ser uniforme.` },

    { t: 'viz', name: 'egorov', titulo: 'Egorov: la joroba viajera',
      pie: 'La sucesión converge puntualmente a 0, pero nunca uniformemente. Quita un conjunto pequeño (la franja sombreada) y en el resto sí lo hace uniformemente — salvo que el dominio tenga medida infinita, donde la joroba siempre encuentra sitio para escaparse.' },

    { t: 'thm', id: 'thm-4.5', kind: 'teorema', num: '4.5', nombre: 'Lusin',
      enunciado:
        r`Sea $f$ medible y **de valores finitos** en $E$, con $m(E) < \infty$. Para todo $\varepsilon > 0$ existe un **cerrado** $F_\varepsilon \subset E$ con
        $$m(E \smallsetminus F_\varepsilon) \le \varepsilon \qquad\text{y}\qquad f|_{F_\varepsilon} \ \text{ continua}.$$`,
      idea:
        r`Aproxima $f$ por escalonadas $f_k \to f$ en c.t.p. ([[thm-4.3|Teorema 4.3]]). Cada $f_k$ es continua salvo en un conjunto pequeño (los bordes de sus rectángulos): quítalo. Luego aplica [[thm-4.4|Egorov]] para que la convergencia sea uniforme en lo que queda. Límite uniforme de continuas es continua.`,
      demo: [
        r`Por el [[thm-4.3|Teorema 4.3]] toma escalonadas $f_k \to f$ en casi todo punto de $E$.`,
        r`Cada $f_k$ es continua salvo en un conjunto de medida nula (los bordes de sus rectángulos); toma $E_k \subset E$ con $m(E\smallsetminus E_k) \le \varepsilon 2^{-k-1}$ y $f_k$ continua en $E_k$.`,
        r`Por [[thm-4.4|Egorov]] hay $A_{\varepsilon/3}\subset E$ con $m(E\smallsetminus A_{\varepsilon/3})\le\varepsilon/3$ donde $f_k\to f$ uniformemente.`,
        r`Sea $F' = A_{\varepsilon/3}\cap\bigcap_k E_k$. Entonces $m(E\smallsetminus F')\le 2\varepsilon/3$, cada $f_k|_{F'}$ es continua y $f_k\to f$ uniformemente en $F'$: luego $f|_{F'}$ es continua.`,
        r`Por el [[thm-3.4|Teorema 3.4(ii)]] toma un cerrado $F_\varepsilon\subset F'$ con $m(F'\smallsetminus F_\varepsilon)\le\varepsilon/3$.`
      ],
      usa: ['thm-4.3', 'thm-4.4', 'thm-3.4'],
      trampa:
        r`Dice que **la restricción $f|_{F_\varepsilon}$ es continua**, no que $f$ sea continua en los puntos de $F_\varepsilon$. Son cosas distintas: $\chi_{\mathbb{Q}}$ restringida a los irracionales es idénticamente $0$ (continua), pero $\chi_{\mathbb{Q}}$ no es continua en ningún punto.` },

    { t: 'ex', ids: [17, 18, 21, 22, 23, 35, 36], titulo: 'Ejercicios de esta sección' }
  ]
};
