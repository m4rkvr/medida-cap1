/* ============================================================
   §6 Ejercicios 1–39 del Capítulo 1 (Stein & Shakarchi)
   Cada uno: enunciado, dificultad, temas, pista del libro y
   esqueleto de solución.
   ============================================================ */
const r = String.raw;

export const EJERCICIOS = [
{
  n: 1, dif: 2, temas: ['cantor', 's1'],
  titulo: 'Cantor es totalmente disconexo y perfecto',
  enunciado: r`Prueba que el conjunto de Cantor $\mathcal{C}$ construido en el texto es **totalmente disconexo** y **perfecto**. Es decir: dados dos puntos distintos $x, y \in \mathcal{C}$, existe un punto $z \notin \mathcal{C}$ entre $x$ e $y$; y sin embargo $\mathcal{C}$ no tiene puntos aislados.`,
  pista: r`Si $x,y\in\mathcal{C}$ y $|x-y| > 1/3^k$, entonces $x$ e $y$ pertenecen a dos intervalos distintos de $C_k$. Además, dado cualquier $x\in\mathcal{C}$ existe un extremo $y_k$ de algún intervalo de $C_k$ con $x \ne y_k$ y $|x-y_k| \le 1/3^k$.`,
  esqueleto: [
    r`**Notación.** $C_0=[0,1]$ y $C_k$ es lo que queda tras $k$ pasos. Por inducción, $C_k$ es unión de $2^{k}$ intervalos cerrados disjuntos de longitud $3^{-k}$, y $\mathcal{C}=\bigcap_{k\ge0}C_k$. Los extremos de esos intervalos **nunca se borran**: en cada paso se quita el tercio central *abierto*, que no los contiene.`,
    r`**$\mathcal{C}$ es cerrado.** Cada $C_k$ es unión finita de cerrados, luego cerrado, y una intersección arbitraria de cerrados es cerrada. Como además $\mathcal{C}\subset[0,1]$ es acotado, $\mathcal{C}$ es compacto.`,
    r`**Totalmente disconexo.** Sean $x,y\in\mathcal{C}$ con $x<y$. Elige $k$ con $3^{-k}<y-x$. Como $x,y\in C_k$ y cada componente de $C_k$ tiene diámetro $3^{-k}<y-x$, los puntos $x$ e $y$ caen en componentes **distintas** $I\ne J$ de $C_k$, con $I$ a la izquierda de $J$.`,
    r`Entre $I$ y $J$ hay al menos un intervalo abierto que fue eliminado en algún paso $j\le k$. Sea $z$ un punto suyo: entonces $x<z<y$ y $z\notin\mathcal{C}$, porque lo borrado no vuelve. Esto prueba que $\mathcal{C}$ no contiene ningún intervalo y que sus componentes conexas son puntos: es totalmente disconexo.`,
    r`**Sin puntos aislados.** Sea $x\in\mathcal{C}$ y $k\ge0$. Sea $I_k=[a_k,b_k]$ la componente de $C_k$ que contiene a $x$, de longitud $3^{-k}$. Ambos extremos $a_k,b_k$ están en $\mathcal{C}$, y como $a_k\ne b_k$, al menos uno de los dos es distinto de $x$; llámalo $y_k$. Entonces
$$y_k\in\mathcal{C}\smallsetminus\lbrace x\rbrace,\qquad |x-y_k|\le|I_k|=3^{-k}\xrightarrow[k\to\infty]{}0 .$$
Luego todo entorno de $x$ contiene puntos de $\mathcal{C}$ distintos de $x$: $x$ no es aislado.`,
    r`**Conclusión.** $\mathcal{C}$ es cerrado y sin puntos aislados, es decir **perfecto**, y a la vez totalmente disconexo. $\blacksquare$

*Observación.* Un cerrado perfecto no vacío de $\mathbb{R}$ es siempre no numerable, así que $\mathcal{C}$ es no numerable pese a tener medida $0$: es el primer ejemplo del capítulo de que "pequeño en medida" y "pequeño en cardinal" no tienen nada que ver.`
  ]
},
{
  n: 2, dif: 3, temas: ['cantor', 'cantor-lebesgue', 's1'],
  titulo: 'Expansiones ternarias y la función de Cantor–Lebesgue',
  enunciado: r`El conjunto de Cantor también se describe con expansiones en base 3.
  **(a)** Todo $x\in[0,1]$ tiene una expansión $x = \sum_{k=1}^\infty a_k 3^{-k}$ con $a_k\in\{0,1,2\}$ (no única: $1/3 = \sum_{k\ge2} 2/3^k$). Prueba que $x\in\mathcal{C}$ si y solo si $x$ admite una expansión donde todo $a_k$ es $0$ o $2$.
  **(b)** La **función de Cantor–Lebesgue** se define en $\mathcal{C}$ por $F(x) = \sum_{k=1}^\infty b_k 2^{-k}$ donde $b_k = a_k/2$. Prueba que $F$ está bien definida y es continua en $\mathcal{C}$, con $F(0)=0$ y $F(1)=1$.
  **(c)** Prueba que $F:\mathcal{C}\to[0,1]$ es **sobreyectiva**.
  **(d)** Extiende $F$ a una función continua en $[0,1]$: si $(a,b)$ es un intervalo del complemento de $\mathcal{C}$, entonces $F(a)=F(b)$, así que se define $F$ constante en ese intervalo.`,
  pista: r`(a) Quitar el tercio central en el paso $k$ es exactamente prohibir $a_k = 1$. (c) Dado $y = \sum b_k 2^{-k}$, toma $a_k = 2b_k$.`,
  esqueleto: [
    r`**(a)** Si $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, el primer paso borra $(1/3,2/3)$, que es exactamente el conjunto de los $x$ cuya **única** expansión tiene $a_1=1$. Los extremos $1/3$ y $2/3$ sobreviven porque admiten expansión alternativa: $1/3=0{,}0222\ldots_3$ y $2/3=0{,}2000\ldots_3$.`,
    r`Dentro de cada componente de $C_{k-1}$ la construcción reproduce el paso $1$ a escala $3^{-(k-1)}$, luego por inducción: $x\in C_k$ si y solo si $x$ admite una expansión con $a_1,\dots,a_k\in\lbrace0,2\rbrace$. Intersecando en $k$,
$$x\in\mathcal{C}\iff x \text{ admite una expansión ternaria con todos los } a_k\in\lbrace0,2\rbrace .$$`,
    r`**(b) $F$ está bien definida.** Un $x\in\mathcal{C}$ puede tener dos expansiones admisibles solo si es extremo de un intervalo borrado, y entonces son de la forma
$$0{,}a_1\ldots a_{n-1}2000\ldots_3 \quad\text{y}\quad 0{,}a_1\ldots a_{n-1}0222\ldots_3 .$$
Dividiendo los dígitos por $2$ se obtienen $0{,}b_1\ldots b_{n-1}1000\ldots_2$ y $0{,}b_1\ldots b_{n-1}0111\ldots_2$, que son el **mismo** número real. Luego $F(x)$ no depende de la expansión elegida.`,
    r`**Continuidad de $F$ en $\mathcal{C}$.** Si $x,x'\in\mathcal{C}$ están en la misma componente de $C_k$, sus expansiones admisibles coinciden en los $k$ primeros dígitos, luego las binarias de $F(x)$ y $F(x')$ coinciden en los $k$ primeros y
$$|F(x)-F(x')|\le 2^{-k}.$$
Dado $\varepsilon>0$ basta tomar $2^{-k}<\varepsilon$ y $\delta=3^{-k}$: si $|x-x'|<\delta$ con $x,x'\in\mathcal{C}$, están en la misma componente de $C_k$. Es continuidad **uniforme**. Además $F(0)=0$ y $F(1)=F(0{,}222\ldots_3)=0{,}111\ldots_2=1$.`,
    r`**(c) Sobreyectividad.** Dado $y\in[0,1]$, escríbelo en binario $y=\sum_k b_k2^{-k}$ y define $x=\sum_k(2b_k)3^{-k}$. Todos los dígitos ternarios de $x$ están en $\lbrace0,2\rbrace$, luego $x\in\mathcal{C}$ por (a), y $F(x)=\sum_kb_k2^{-k}=y$.`,
    r`**(d) Extensión.** Sea $(a,b)$ un intervalo borrado en el paso $n$, con
$$a=0{,}a_1\ldots a_{n-1}0222\ldots_3,\qquad b=0{,}a_1\ldots a_{n-1}2000\ldots_3 .$$
Por el cálculo de (b), $F(a)=F(b)$. Define $F$ **constante** con ese valor en todo $[a,b]$. La función resultante en $[0,1]$ es monótona creciente (los intervalos borrados respetan el orden y $F$ ya era creciente en $\mathcal{C}$) y su imagen es todo $[0,1]$ por (c).`,
    r`Una función monótona cuya imagen es un intervalo no puede tener saltos, luego la extensión es **continua** en $[0,1]$. $\blacksquare$

*Observación.* Esta $F$ —la escalera del diablo— es continua, creciente, $F(0)=0$, $F(1)=1$, y sin embargo $F'=0$ en casi todo punto (es constante fuera de $\mathcal{C}$, que es nulo). El Teorema Fundamental del Cálculo falla estrepitosamente para ella: ese es el tema del Cap. 3.`
  ]
},
{
  n: 3, dif: 2, temas: ['cantor', 'medida-cero', 's1'],
  titulo: 'Conjuntos de Cantor de disección constante',
  enunciado: r`Sea $0 < \xi < 1$ (el caso $\xi = 1/3$ es el $\mathcal{C}$ del texto). En la etapa 1 se borra el intervalo abierto central de $[0,1]$ de longitud $\xi$; en la etapa 2, dos intervalos centrales de longitud relativa $\xi$, uno en cada intervalo restante; y así sucesivamente. Sea $\mathcal{C}_\xi$ lo que queda.
  **(a)** Prueba que el complemento de $\mathcal{C}_\xi$ en $[0,1]$ es unión de intervalos abiertos de longitud total $1$.
  **(b)** Prueba directamente que $m_*(\mathcal{C}_\xi) = 0$.`,
  pista: r`Tras la etapa $k$, el conjunto restante tiene longitud total $(1-\xi)^k$.`,
  esqueleto: [
    r`**Construcción.** $C^{(\xi)}_0=[0,1]$. Dado $C^{(\xi)}_{k-1}$, unión de $2^{k-1}$ intervalos cerrados de igual longitud, se borra de cada uno el subintervalo abierto **central** de longitud relativa $\xi$, y queda $C^{(\xi)}_k$, unión de $2^{k}$ intervalos cerrados. Sea $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$, cerrado.`,
    r`**Longitud tras $k$ etapas.** De cada intervalo sobrevive la fracción $1-\xi$ de su longitud, luego si $L_k$ es la longitud total de $C^{(\xi)}_k$,
$$L_k=(1-\xi)L_{k-1},\qquad L_0=1\ \Longrightarrow\ L_k=(1-\xi)^{k}.$$
En la etapa $k$ hay $2^{k}$ intervalos, cada uno de longitud $(1-\xi)^{k}2^{-k}$.`,
    r`**(b) $m_*(\mathcal{C}_\xi)=0$.** Para cada $k$ se tiene $\mathcal{C}_\xi\subset C^{(\xi)}_k$, que es una unión **finita** de intervalos de longitud total $(1-\xi)^{k}$. Por monotonía y subaditividad finita de la medida exterior,
$$m_*(\mathcal{C}_\xi)\ \le\ m_*\big(C^{(\xi)}_k\big)\ \le\ (1-\xi)^{k}.$$
Como $0<\xi<1$, el lado derecho tiende a $0$ y la desigualdad vale para todo $k$; por tanto $m_*(\mathcal{C}_\xi)=0$. En particular $\mathcal{C}_\xi$ es medible con medida $0$.

Nota que este argumento no usa aditividad numerable: solo monotonía.`,
    r`**(a) Lo borrado suma $1$.** El complemento de $\mathcal{C}_\xi$ en $[0,1]$ es la unión disjunta de todos los intervalos abiertos eliminados. En la etapa $k$ se borran $2^{k-1}$ intervalos de longitud $\xi(1-\xi)^{k-1}2^{-(k-1)}$ cada uno, es decir, la etapa $k$ elimina longitud total $\xi(1-\xi)^{k-1}$. Sumando la serie geométrica,
$$\sum_{k\ge1}\xi(1-\xi)^{k-1}=\frac{\xi}{1-(1-\xi)}=1 .$$`,
    r`También sale sin sumar la serie: lo borrado hasta la etapa $k$ mide $1-L_k=1-(1-\xi)^{k}$, que tiende a $1$. Ambas cuentas son coherentes con (b), pues $m(\mathcal{C}_\xi)=1-1=0$. $\blacksquare$

*Observación.* El caso $\xi=1/3$ es el $\mathcal{C}$ del texto. Para **todo** $\xi\in(0,1)$ el conjunto es cerrado, perfecto, totalmente disconexo, no numerable y de medida cero: la medida no distingue entre ellos, pero el Ejercicio 34 muestra que todos son homeomorfos entre sí.`
  ]
},
{
  n: 4, dif: 3, temas: ['cantor', 'medida-positiva', 's1'],
  titulo: 'Conjuntos tipo Cantor de medida positiva',
  enunciado: r`Construye un cerrado $\hat{\mathcal{C}}$ tal que en la etapa $k$ se borran $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\ell_1 + 2\ell_2 + \cdots + 2^{k-1}\ell_k < 1$.
  **(a)** Si los $\ell_j$ son suficientemente pequeños, $\sum_{k}2^{k-1}\ell_k < 1$; prueba que entonces $m(\hat{\mathcal{C}}) = 1 - \sum_{k=1}^\infty 2^{k-1}\ell_k > 0$.
  **(b)** Si $x\in\hat{\mathcal{C}}$, existen $x_n \notin \hat{\mathcal{C}}$ con $x_n\to x$ y $x_n\in I_n$, donde $I_n$ es un subintervalo del complemento con $|I_n|\to 0$.
  **(c)** Deduce que $\hat{\mathcal{C}}$ es **perfecto** y no contiene ningún intervalo abierto.
  **(d)** Prueba que $\hat{\mathcal{C}}$ es no numerable.`,
  pista: r`El complemento es una unión numerable disjunta de intervalos abiertos; suma sus longitudes y usa la aditividad numerable.`,
  esqueleto: [
    r`**Construcción.** Fija longitudes $\ell_k>0$ con $\sum_{k\ge1}2^{k-1}\ell_k<1$; por ejemplo $\ell_k=\varepsilon\,4^{-k}$ con $0<\varepsilon<1$, que da $\sum_k 2^{k-1}\varepsilon4^{-k}=\varepsilon/2<1$. En la etapa $k$ se borra de cada uno de los $2^{k-1}$ intervalos supervivientes su subintervalo abierto central de longitud $\ell_k$. Sea $\hat{\mathcal{C}}$ la intersección: es cerrada y acotada, luego compacta.

(Hay que comprobar que la construcción es posible, es decir, que en cada etapa el intervalo central de longitud $\ell_k$ cabe; se sigue de que la longitud total superviviente $1-\sum_{j\le k}2^{j-1}\ell_j$ se mantiene positiva.)`,
    r`**(a) La medida.** El complemento de $\hat{\mathcal{C}}$ en $[0,1]$ es la unión **disjunta** de todos los intervalos borrados: son abiertos, dos a dos disjuntos, y en la etapa $k$ hay $2^{k-1}$ de longitud $\ell_k$. Por aditividad numerable ([[thm-3.2]]),
$$m\big([0,1]\smallsetminus\hat{\mathcal{C}}\big)=\sum_{k\ge1}2^{k-1}\ell_k .$$
Como $\hat{\mathcal{C}}$ es cerrado (medible) y todo vive dentro de $[0,1]$, de medida finita, se puede restar:
$$m(\hat{\mathcal{C}})=1-\sum_{k\ge1}2^{k-1}\ell_k\ >\ 0 .$$`,
    r`**(b) Puntos del complemento acercándose.** Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ el intervalo de la etapa $n$ que lo contiene. Cada intervalo se parte en dos hijos tras quitarle un trozo central, luego $|I_n|\le 2^{-n}\to0$.

En la etapa $n+1$ se borra el intervalo abierto central $J_n\subset I_n$, con $|J_n|=\ell_{n+1}\to0$. Tomando $x_n$ = centro de $J_n$ se obtiene $x_n\notin\hat{\mathcal{C}}$ y
$$|x_n-x|\le|I_n|\to0 ,$$
con $x_n\in J_n$ y $|J_n|\to0$, que es lo pedido.`,
    r`**(c) Perfecto y sin interior.** De (b): todo entorno de $x\in\hat{\mathcal{C}}$ contiene puntos del complemento, luego $\hat{\mathcal{C}}$ **no contiene ningún intervalo abierto** (interior vacío).

Sin puntos aislados: los extremos de $J_n$ pertenecen a $\hat{\mathcal{C}}$ (nunca se borran), son distintos de $x$ (porque $x\notin J_n$) y distan de $x$ a lo sumo $|I_n|\to0$. Como $\hat{\mathcal{C}}$ es además cerrado, es **perfecto**.`,
    r`**(d) No numerable.** En cada etapa cada intervalo se parte en hijo izquierdo y derecho. A cada sucesión $\epsilon=(\epsilon_1,\epsilon_2,\ldots)\in\lbrace L,R\rbrace^{\mathbb{N}}$ le corresponde una cadena decreciente de intervalos cerrados encajados con longitudes $\to0$; por el principio de encaje su intersección es exactamente un punto $x_\epsilon\in\hat{\mathcal{C}}$. Sucesiones distintas dan puntos distintos, porque se separan en la primera etapa en que difieren. Luego hay una inyección de $\lbrace L,R\rbrace^{\mathbb{N}}$ en $\hat{\mathcal{C}}$ y este es no numerable. $\blacksquare$

(Atajo: $m(\hat{\mathcal{C}})>0$ y todo conjunto numerable es nulo.)`,
    r`*Observación.* $\hat{\mathcal{C}}$ es un cerrado de medida positiva **con interior vacío**. Eso rompe la intuición de que "medida positiva" implique "contener un trocito de recta", y es la materia prima de los Ejercicios 9, 10, 35 y 36 y del Problema 3.`
  ]
},
{
  n: 5, dif: 2, temas: ['medida', 'entornos', 's2', 's3'],
  titulo: 'Medida de los entornos $\\mathcal{O}_n$',
  enunciado: r`Sea $E$ un conjunto y $\mathcal{O}_n = \{x : d(x,E) < 1/n\}$.
  **(a)** Si $E$ es **compacto**, prueba que $m(E) = \lim_{n\to\infty} m(\mathcal{O}_n)$.
  **(b)** Muestra que la conclusión de (a) puede fallar si $E$ es cerrado y no acotado, o si $E$ es abierto y acotado.`,
  pista: r`Los $\mathcal{O}_n$ decrecen; su intersección es $\overline{E}$. Aplica el [[cor-3.3|Corolario 3.3(ii)]] — y observa dónde se necesita la finitud.`,
  esqueleto: [
    r`**Preliminares.** $x\mapsto d(x,E)$ es $1$-Lipschitz, luego continua, así que $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$ es abierto. Además $\mathcal{O}_1\supset\mathcal{O}_2\supset\cdots$ y
$$\bigcap_{n\ge1}\mathcal{O}_n=\lbrace x: d(x,E)=0\rbrace=\overline{E}.$$`,
    r`**(a) Caso compacto.** Si $E$ es compacto es cerrado, luego $\bigcap_n\mathcal{O}_n=\overline{E}=E$; y es acotado, luego $\mathcal{O}_1$ está contenido en un entorno acotado de $E$ y $m(\mathcal{O}_1)<\infty$.

Los $\mathcal{O}_n$ son medibles, decrecientes y el primero tiene medida finita, así que el [[cor-3.3|Corolario 3.3(ii)]] se aplica:
$$\lim_{n\to\infty}m(\mathcal{O}_n)=m\Big(\bigcap_{n}\mathcal{O}_n\Big)=m(E). \qquad\blacksquare$$`,
    r`**(b) Cerrado no acotado.** Toma $E=\mathbb{Z}\subset\mathbb{R}$: es cerrado y $m(E)=0$ por ser numerable. Pero
$$\mathcal{O}_n=\bigcup_{k\in\mathbb{Z}}\Big(k-\frac1n,\ k+\frac1n\Big)$$
es una unión disjunta de infinitos intervalos de longitud $2/n$, luego $m(\mathcal{O}_n)=\infty$ para todo $n$ y $\lim_n m(\mathcal{O}_n)=\infty\ne0=m(E)$.

Aquí se rompe la hipótesis de **medida finita** del Corolario 3.3(ii), no la de cerrado.`,
    r`**(b) Abierto acotado.** Enumera $\mathbb{Q}\cap(0,1)=\lbrace q_j\rbrace_{j\ge1}$, fija $0<\varepsilon<1$ y toma
$$E=\bigcup_{j\ge1}\Big(q_j-\varepsilon2^{-j-2},\ q_j+\varepsilon2^{-j-2}\Big)\cap(0,1),$$
abierto y acotado, con $m(E)\le\sum_j\varepsilon2^{-j-1}=\varepsilon/2<1$ por subaditividad.`,
    r`Como $E$ contiene todos los racionales de $(0,1)$, es **denso** en $[0,1]$ y $\overline{E}=[0,1]$. Los $\mathcal{O}_n$ son abiertos acotados decrecientes con $m(\mathcal{O}_1)<\infty$, así que el Corolario 3.3(ii) sí se aplica y da
$$\lim_n m(\mathcal{O}_n)=m(\overline{E})=m([0,1])=1\ \ne\ m(E)\le\varepsilon/2 .$$
Aquí lo que falla es que $E$ sea **cerrado**: la intersección de los $\mathcal{O}_n$ da la clausura, no $E$. $\blacksquare$

*Moraleja.* La conclusión de (a) necesita las dos hipótesis por separado, y cada contraejemplo aísla una.`
  ]
},
{
  n: 6, dif: 1, temas: ['invariancia', 's3'],
  titulo: 'Medida de una bola',
  enunciado: r`Usando traslaciones y dilataciones, prueba que si $B$ es una bola de radio $r$ en $\mathbb{R}^d$, entonces $m(B) = v_d r^d$, donde $v_d = m(B_1)$ y $B_1 = \{x : |x| < 1\}$.`,
  pista: r`$B = x_0 + rB_1$. Aplica la invariancia por traslación y $m(\delta E) = \delta^d m(E)$.`,
  esqueleto: [
    r`**Reducción a la bola unidad.** Sea $B=B_r(x_0)=\lbrace x:|x-x_0|<r\rbrace$ y $B_1=\lbrace x:|x|<1\rbrace$. Entonces
$$|x-x_0|<r\iff\Big|\frac{x-x_0}{r}\Big|<1\iff \frac{x-x_0}{r}\in B_1\iff x\in x_0+rB_1 ,$$
es decir $B=x_0+r\,B_1$.`,
    r`**Las dos invariancias.** Para todo medible $E\subset\mathbb{R}^d$, todo $h\in\mathbb{R}^d$ y todo $\delta>0$:
$$m(E+h)=m(E),\qquad m(\delta E)=\delta^{d}m(E).$$
La primera porque trasladar un cubo no altera su volumen y $m_*$ se define por ínfimos sobre recubrimientos por cubos, que se trasladan en bloque. La segunda porque dilatar un cubo de lado $\ell$ produce un cubo de lado $\delta\ell$ y volumen $(\delta\ell)^{d}=\delta^{d}\ell^{d}$; el factor $\delta^{d}$ sale fuera del ínfimo. Ambas preservan además la medibilidad, porque traslaciones y dilataciones son homeomorfismos que llevan abiertos en abiertos.`,
    r`**Conclusión.**
$$m(B)=m(x_0+rB_1)\ \overset{\text{traslación}}{=}\ m(rB_1)\ \overset{\text{dilatación}}{=}\ r^{d}\,m(B_1)=v_d\,r^{d}. \qquad\blacksquare$$`,
    r`*Observación 1.* No hace falta calcular $v_d$: la dependencia $r^{d}$ es puramente una consecuencia de las invariancias. (Para el registro, $v_d=\pi^{d/2}/\Gamma(\tfrac d2+1)$, pero eso requiere integración.)

*Observación 2.* El mismo argumento da $m(\overline{B_r})=v_dr^{d}$: la bola cerrada es la intersección decreciente de las $B_{r+1/n}$, de medidas $v_d(r+1/n)^{d}\to v_dr^{d}$. En particular **la esfera $\partial B_r$ tiene medida cero**, hecho que se usa en el Ejercicio 27.`
  ]
},
{
  n: 7, dif: 2, temas: ['invariancia', 's3'],
  titulo: 'Dilataciones anisótropas',
  enunciado: r`Si $\alpha = (\alpha_1,\dots,\alpha_d)$ con $\alpha_i > 0$, y $E \subset \mathbb{R}^d$, define $\alpha E = \{(\alpha_1 x_1,\dots,\alpha_d x_d) : x \in E\}$. Prueba que $\alpha E$ es medible siempre que $E$ lo sea, y que
  $$m(\alpha E) = \alpha_1\cdots\alpha_d\, m(E).$$`,
  pista: r`La aplicación lleva rectángulos en rectángulos multiplicando el volumen por $\alpha_1\cdots\alpha_d$; eso basta para $m_*$, y luego para la medibilidad porque también lleva abiertos en abiertos.`,
  esqueleto: [
    r`**Efecto sobre rectángulos.** Si $R=\prod_{i=1}^{d}[a_i,b_i]$ entonces $\alpha R=\prod_{i=1}^{d}[\alpha_ia_i,\alpha_ib_i]$ es de nuevo un rectángulo, y
$$|\alpha R|=\prod_{i=1}^{d}\alpha_i(b_i-a_i)=c\,|R|,\qquad c:=\alpha_1\cdots\alpha_d .$$
Ojo: $\alpha Q$ **no** es un cubo aunque $Q$ lo sea, salvo que todos los $\alpha_i$ coincidan. Por eso hará falta el Ejercicio 15.`,
    r`**La medida exterior se escala.** Por el Ejercicio 15, $m_*$ puede calcularse con recubrimientos numerables por **rectángulos**. Si $E\subset\bigcup_jR_j$, entonces $\alpha E\subset\bigcup_j\alpha R_j$ y el coste del recubrimiento imagen es $\sum_j|\alpha R_j|=c\sum_j|R_j|$. Tomando ínfimo sobre todos los recubrimientos de $E$:
$$m_*(\alpha E)\ \le\ c\,m_*(E).$$`,
    r`Para la desigualdad opuesta se aplica lo mismo a $\alpha^{-1}=(1/\alpha_1,\dots,1/\alpha_d)$ y al conjunto $\alpha E$, cuyo factor es $c^{-1}$:
$$m_*(E)=m_*\big(\alpha^{-1}(\alpha E)\big)\le c^{-1}m_*(\alpha E)\iff c\,m_*(E)\le m_*(\alpha E).$$
Las dos juntas dan $m_*(\alpha E)=c\,m_*(E)$ para **todo** $E$, medible o no.`,
    r`**Medibilidad.** Sea $E$ medible y $\varepsilon>0$. Por definición hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon/c$. La aplicación $x\mapsto\alpha x$ es un homeomorfismo lineal de $\mathbb{R}^{d}$ (su inversa es $\alpha^{-1}$, también lineal), luego $\alpha\mathcal{O}$ es **abierto** y contiene a $\alpha E$. Por biyectividad,
$$\alpha\mathcal{O}\smallsetminus\alpha E=\alpha(\mathcal{O}\smallsetminus E)\ \Longrightarrow\ m_*(\alpha\mathcal{O}\smallsetminus\alpha E)=c\,m_*(\mathcal{O}\smallsetminus E)<\varepsilon .$$
Como $\varepsilon$ era arbitrario, $\alpha E$ es medible, y por el paso anterior $m(\alpha E)=c\,m(E)$. $\blacksquare$`,
    r`*Observación.* Es el caso diagonal de la fórmula general $m(L(E))=|\det L|\,m(E)$: aquí $L=\operatorname{diag}(\alpha_1,\dots,\alpha_d)$ y $|\det L|=\alpha_1\cdots\alpha_d$. El Ejercicio 8 prueba la parte cualitativa (medibilidad) para $L$ arbitraria; la fórmula con el determinante llega en el Cap. 2.`
  ]
},
{
  n: 8, dif: 3, temas: ['invariancia', 'lineal', 's3'],
  titulo: 'Imagen por una transformación lineal',
  enunciado: r`Sea $L$ una transformación lineal de $\mathbb{R}^d$. Prueba que si $E$ es medible, también lo es $L(E)$:
  **(a)** Si $E$ es compacto, $L(E)$ es compacto; luego si $E$ es un $F_\sigma$, $L(E)$ es un $F_\sigma$.
  **(b)** Como $|L(x)-L(x')| \le M|x-x'|$, $L$ manda un cubo de lado $\ell$ dentro de un cubo de lado $c_d M\ell$ con $c_d = 2\sqrt{d}$. Si $m(E)=0$, hay cubos $\{Q_j\}$ con $E\subset\bigcup Q_j$ y $\sum m(Q_j)<\varepsilon$; entonces $m_*(L(E)) \le c'\varepsilon$, luego $m(L(E))=0$. Concluye con el [[cor-3.5|Corolario 3.5]].`,
  pista: r`Todo medible es un $F_\sigma$ más un conjunto nulo. $L$ preserva ambas cosas.`,
  esqueleto: [
    r`**Cota de Lipschitz.** Toda aplicación lineal en dimensión finita es acotada: con $M=\|L\|=\sup_{|v|=1}|L(v)|<\infty$ se tiene $|L(x)-L(x')|=|L(x-x')|\le M|x-x'|$.

Si $Q$ es un cubo de lado $\ell$, su diámetro es $\sqrt d\,\ell$, luego $L(Q)$ tiene diámetro $\le M\sqrt d\,\ell$ y por tanto está contenido en un cubo $\tilde Q$ de lado $c_dM\ell$ con $c_d=2\sqrt d$. En particular $|\tilde Q|\le(c_dM)^{d}|Q|$.`,
    r`**Los conjuntos nulos van a conjuntos nulos.** Sea $m(E)=0$ y $\varepsilon>0$. Hay cubos $\lbrace Q_j\rbrace$ con $E\subset\bigcup_jQ_j$ y $\sum_j|Q_j|<\varepsilon$. Entonces $L(E)\subset\bigcup_jL(Q_j)\subset\bigcup_j\tilde Q_j$ y, por subaditividad,
$$m_*(L(E))\le\sum_j|\tilde Q_j|\le(c_dM)^{d}\sum_j|Q_j|<(c_dM)^{d}\varepsilon .$$
Como $\varepsilon$ es arbitrario, $m_*(L(E))=0$; y todo conjunto de medida exterior nula es medible por **completitud**. Esto es (b).`,
    r`**Los $F_\sigma$ van a $F_\sigma$.** Sea $F$ cerrado. Escribe $F=\bigcup_{n\ge1}K_n$ con $K_n=F\cap\overline{B_n(0)}$ cerrado y acotado, o sea compacto. $L$ es continua, y la imagen continua de un compacto es compacta, luego cerrada. Así
$$L(F)=\bigcup_{n\ge1}L(K_n)$$
es unión numerable de cerrados: un $F_\sigma$. Como un $F_\sigma$ es unión numerable de cerrados y la imagen conmuta con uniones, la imagen de un $F_\sigma$ es un $F_\sigma$. Esto es (a).

(El rodeo por los compactos es necesario: la imagen de un cerrado por una aplicación continua **no** tiene por qué ser cerrada.)`,
    r`**Conclusión.** Por el [[cor-3.5|Corolario 3.5(ii)]], $E$ es medible si y solo si $E=F\cup Z$ con $F$ un $F_\sigma$ y $m(Z)=0$. Entonces
$$L(E)=L(F)\cup L(Z),$$
donde $L(F)$ es un $F_\sigma$ (medible) y $m(L(Z))=0$ (medible). Unión de dos medibles: $L(E)$ es medible. $\blacksquare$`,
    r`*Observación.* La demostración solo usa que $L$ es **Lipschitz** y continua, no su linealidad, salvo para tener $M<\infty$ globalmente. De hecho el mismo argumento prueba: *toda aplicación Lipschitz de $\mathbb{R}^d$ en $\mathbb{R}^d$ lleva medibles en medibles.* En cambio, una función meramente **continua** puede llevar un medible en un no medible (Ejercicio 21): la condición de Lipschitz es justo lo que impide que un conjunto nulo se "infle".`
  ]
},
{
  n: 9, dif: 3, temas: ['cantor', 'frontera', 's1', 's3'],
  titulo: 'Un abierto cuya clausura tiene frontera gorda',
  enunciado: r`Da un ejemplo de un conjunto abierto $\mathcal{O}$ tal que **la frontera de su clausura tiene medida de Lebesgue positiva**.`,
  pista: r`Considera el conjunto obtenido tomando la unión de los intervalos abiertos que se borran en los pasos **impares** de la construcción de un conjunto tipo Cantor de medida positiva.`,
  esqueleto: [
    r`**Idea.** Hay que evitar la tentación obvia. Si $\hat{\mathcal{C}}$ es un Cantor gordo y se toma $\mathcal{O}=[0,1]\smallsetminus\hat{\mathcal{C}}$, entonces $\mathcal{O}$ es denso en $[0,1]$ (porque $\hat{\mathcal{C}}$ tiene interior vacío), luego $\overline{\mathcal{O}}=[0,1]$ y $\partial\overline{\mathcal{O}}=\lbrace0,1\rbrace$, de medida $0$. **No sirve.** El truco es quedarse con *la mitad* de los huecos.`,
    r`**Construcción.** Sea $\hat{\mathcal{C}}\subset[0,1]$ un conjunto tipo Cantor con $m(\hat{\mathcal{C}})>0$ e interior vacío (Ejercicio 4), y para cada $n\ge1$ sean $\mathcal{H}_n$ los intervalos abiertos borrados en la etapa $n$. Define
$$\mathcal{O}=\bigcup_{n \text{ impar}}\ \bigcup_{J\in\mathcal{H}_n}J ,$$
la unión de los huecos de las etapas **impares**. Es abierto por ser unión de abiertos.`,
    r`**Los huecos pares son disjuntos de $\overline{\mathcal{O}}$.** Si $J$ es un hueco de una etapa **par**, entonces $J\cap\mathcal{O}=\emptyset$: una vez que un intervalo se borra, la construcción ya no vuelve a tocar su interior, así que dentro de $J$ no hay huecos de ninguna otra etapa. Como $J$ es **abierto** y disjunto de $\mathcal{O}$, también es disjunto de $\overline{\mathcal{O}}$ (un abierto que corta a la clausura de un conjunto corta al conjunto).`,
    r`**$\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$.** Sea $x\in\hat{\mathcal{C}}$ y $I_n$ el intervalo de la etapa $n$ que lo contiene, con $|I_n|\to0$. Tomando $n$ **par**, el hueco central de $I_n$ se borra en la etapa $n+1$, que es impar, luego está en $\mathcal{O}$ y dista de $x$ a lo sumo $|I_n|$. Haciendo $n\to\infty$ por los pares, hay puntos de $\mathcal{O}$ arbitrariamente cerca de $x$: $x\in\overline{\mathcal{O}}$.`,
    r`**$\hat{\mathcal{C}}\cap\operatorname{int}(\overline{\mathcal{O}})=\emptyset$.** Sea $x\in\hat{\mathcal{C}}$ y tomemos ahora $n$ **impar**: el hueco central de $I_n$ se borra en la etapa $n+1$, que es par, luego por el paso anterior es disjunto de $\overline{\mathcal{O}}$, y dista de $x$ a lo sumo $|I_n|\to0$.

Así, todo entorno de $x$ contiene puntos que **no** están en $\overline{\mathcal{O}}$, y por tanto $x\notin\operatorname{int}(\overline{\mathcal{O}})$.`,
    r`**Conclusión.** Uniendo los dos pasos,
$$\hat{\mathcal{C}}\ \subset\ \overline{\mathcal{O}}\smallsetminus\operatorname{int}(\overline{\mathcal{O}})\ =\ \partial\overline{\mathcal{O}},$$
y por monotonía $m(\partial\overline{\mathcal{O}})\ge m(\hat{\mathcal{C}})>0$. $\blacksquare$

*Observación.* Para un abierto $\mathcal{O}$ "razonable" se espera $m(\partial\mathcal{O})=0$; los conjuntos con esa propiedad se llaman **Jordan-medibles**. Este ejercicio muestra que la frontera de un abierto puede ser tan gorda como se quiera, y es la razón de que el contenido de Jordan (Ejercicio 14) no baste como teoría de la medida.`
  ]
},
{
  n: 10, dif: 4, temas: ['riemann', 'cantor', 's1', 's4'],
  titulo: 'Un límite decreciente de continuas no Riemann-integrable',
  enunciado: r`Sea $\hat{\mathcal{C}}$ un conjunto tipo Cantor con $m(\hat{\mathcal{C}})>0$ (Ejercicio 4). Sea $F_1$ continua y lineal a trozos en $[0,1]$, con $F_1 = 1$ fuera del primer intervalo borrado, $F_1 = 0$ en su centro, y $0\le F_1\le 1$. Análogamente $F_2$ para los intervalos de la etapa 2, etc. Sea $f_n = F_1 F_2\cdots F_n$. Prueba:
  **(a)** $0\le f_n\le 1$ y $f_n \ge f_{n+1}$, luego $f_n \to f$ puntualmente.
  **(b)** $f$ es discontinua en todo punto de $\hat{\mathcal{C}}$.
  Como $\int f_n$ es decreciente, converge; pero una función acotada es Riemann-integrable si y solo si su conjunto de discontinuidades tiene medida cero. Luego $f$ **no** es Riemann-integrable.`,
  pista: r`Nota que $f(x)=1$ si $x\in\hat{\mathcal{C}}$, y busca una sucesión $x_n\to x$ con $f(x_n)=0$.`,
  esqueleto: [
    r`**Preparativos.** $\hat{\mathcal{C}}$ es un Cantor de medida positiva (Ejercicio 4). $F_k$ es continua, lineal a trozos, $0\le F_k\le1$, vale $1$ fuera de los huecos borrados en la etapa $k$ y vale $0$ en el centro de cada uno de ellos. Sea $f_n=F_1F_2\cdots F_n$, continua por ser producto finito de continuas.`,
    r`**(a) Monotonía y límite.** Como cada $F_k$ toma valores en $[0,1]$, el producto cumple $0\le f_n\le1$, y
$$f_{n+1}=f_n\,F_{n+1}\le f_n\cdot 1=f_n .$$
Una sucesión decreciente y acotada inferiormente converge en cada punto, luego existe $f(x)=\lim_n f_n(x)$ para todo $x\in[0,1]$, con $0\le f\le1$.`,
    r`**$f\equiv1$ sobre $\hat{\mathcal{C}}$.** Si $x\in\hat{\mathcal{C}}$, entonces $x$ no pertenece a ningún hueco borrado, luego $F_k(x)=1$ para todo $k$ y por tanto $f_n(x)=1$ para todo $n$, de donde $f(x)=1$.`,
    r`**(b) Discontinuidad en cada punto de $\hat{\mathcal{C}}$.** Sea $x\in\hat{\mathcal{C}}$ y $I_n$ el intervalo de la etapa $n$ que lo contiene, con $|I_n|\to0$ (Ejercicio 4(b)). Sea $x_n$ el **centro** del hueco que se borra dentro de $I_n$ en la etapa $n+1$. Entonces $F_{n+1}(x_n)=0$, luego $f_m(x_n)=0$ para todo $m\ge n+1$ y por tanto $f(x_n)=0$. Además $|x_n-x|\le|I_n|\to0$.

Así $x_n\to x$ con $f(x_n)=0$ mientras que $f(x)=1$: $f$ es discontinua en $x$. Como $x\in\hat{\mathcal{C}}$ era arbitrario, el conjunto $D$ de discontinuidades de $f$ contiene a $\hat{\mathcal{C}}$.`,
    r`**$f$ no es Riemann-integrable.** $f$ está acotada ($0\le f\le1$) y $m(D)\ge m(\hat{\mathcal{C}})>0$. Por el criterio de Lebesgue (Problema 4), una función acotada en $[0,1]$ es Riemann-integrable si y solo si su conjunto de discontinuidades es nulo. Luego $f$ **no** es Riemann-integrable. $\blacksquare$`,
    r`*La moraleja.* Cada $f_n$ es continua, la sucesión decrece y está acotada, y por tanto $\int_0^1 f_n$ es una sucesión decreciente y acotada de números reales, que **converge**. Pero el límite puntual $f$ ni siquiera es Riemann-integrable: el límite de las integrales existe y la integral del límite no.

La clase de las funciones Riemann-integrables no es cerrada por límites monótonos acotados. La de Lebesgue sí lo es ($f$ es medible, por ser límite puntual de continuas, y acotada), y de ahí salen los teoremas de convergencia del Cap. 2. Este ejercicio es la mejor justificación del capítulo entero.`
  ]
},
{
  n: 11, dif: 2, temas: ['medida', 'digitos', 's2'],
  titulo: 'Números sin el dígito 4',
  enunciado: r`Sea $A\subset[0,1]$ el conjunto de los números cuya expansión decimal **no contiene el dígito 4**. Halla $m(A)$.`,
  pista: r`Es una construcción tipo Cantor con base 10: en cada paso sobreviven 9 de cada 10 subintervalos.`,
  esqueleto: [
    r`**Los bordes ambiguos no importan.** Algunos números tienen dos expansiones decimales (por ejemplo $0{,}4=0{,}3999\ldots$), y son exactamente los de la forma $p/10^{n}$: hay una cantidad **numerable** de ellos, luego forman un conjunto de medida $0$ y no afectan a $m(A)$. Fijamos pues una expansión para cada $x$ y trabajamos con ella.`,
    r`**Las etapas.** Sea $A_k$ el conjunto de los $x\in[0,1]$ cuyos $k$ primeros dígitos decimales son distintos de $4$.

$A_1$ es la unión de los $9$ intervalos $[j/10,(j+1)/10]$ con $j\ne4$, luego $m(A_1)=9/10$. Dentro de cada intervalo superviviente de longitud $10^{-(k-1)}$, la condición sobre el dígito $k$-ésimo elimina de nuevo uno de sus $10$ subintervalos de longitud $10^{-k}$. Por inducción, $A_k$ es unión de $9^{k}$ intervalos cerrados de longitud $10^{-k}$ y
$$m(A_k)=\Big(\frac{9}{10}\Big)^{k}.$$`,
    r`**Paso al límite.** Se tiene $A=\bigcap_{k\ge1}A_k$, y los $A_k$ son cerrados (uniones finitas de intervalos cerrados), luego medibles, y **decrecientes**. Como $m(A_1)=9/10<\infty$, el [[cor-3.3|Corolario 3.3(ii)]] se aplica:
$$m(A)=\lim_{k\to\infty}m(A_k)=\lim_{k\to\infty}\Big(\frac{9}{10}\Big)^{k}=0 . \qquad\blacksquare$$`,
    r`*Observación.* $A$ es un conjunto de Cantor en base $10$: cerrado, perfecto, totalmente disconexo y **no numerable** (a cada sucesión de dígitos en $\lbrace0,1,2,3,5,6,7,8,9\rbrace$ le corresponde un punto distinto, y hay $9^{\mathbb{N}}$ de ellas), pero de medida nula.

Es también el ejemplo estándar de que "casi todo número contiene todos los dígitos": el conjunto de los que omiten **algún** dígito es unión numerable de conjuntos nulos, luego nulo.`
  ]
},
{
  n: 12, dif: 3, temas: ['abiertos', 's1'],
  titulo: 'El Teorema 1.3 falla en dimensión ≥ 2',
  enunciado: r`El [[thm-1.3|Teorema 1.3]] dice que todo abierto de $\mathbb{R}$ es unión disjunta de intervalos abiertos. El análogo en $\mathbb{R}^d$ con $d\ge 2$ es falso. Prueba:
  **(a)** Un disco abierto de $\mathbb{R}^2$ no es unión disjunta de rectángulos abiertos.
  **(b)** Un abierto conexo $\Omega$ es unión disjunta de rectángulos abiertos si y solo si $\Omega$ es él mismo un rectángulo abierto.`,
  pista: r`¿Qué le pasa a la frontera de cualquiera de esos rectángulos?`,
  esqueleto: [
    r`**Qué dice el Teorema 1.3 y por qué es propio de $\mathbb{R}$.** El [[thm-1.3|Teorema 1.3]] afirma que todo abierto de $\mathbb{R}$ es unión numerable disjunta de intervalos abiertos; la demostración toma las **componentes conexas**, que en $\mathbb{R}$ son precisamente intervalos. En $\mathbb{R}^{d}$ con $d\ge2$ las componentes conexas de un abierto pueden ser cualquier cosa (un disco, una corona), no rectángulos, y el argumento se hunde.`,
    r`**Lema clave.** *Sea $\Omega\subset\mathbb{R}^{d}$ abierto y conexo y supongamos $\Omega=\bigsqcup_{j}R_j$ con $R_j$ rectángulos abiertos no vacíos, disjuntos dos a dos. Entonces solo hay un $R_j$, y $\Omega=R_1$.*

En efecto, veamos que $R_1$ es **cerrado en $\Omega$**. Sea $p\in\Omega\cap\overline{R_1}$ y supongamos $p\notin R_1$. Como los $R_j$ cubren $\Omega$, existe $k\ne1$ con $p\in R_k$; y $R_k$ es abierto, luego contiene una bola $B_\varepsilon(p)$. Por otro lado $p\in\overline{R_1}$ implica que **toda** bola centrada en $p$ corta a $R_1$, en particular $B_\varepsilon(p)\cap R_1\ne\emptyset$. Entonces $R_k\cap R_1\ne\emptyset$, contra la disjunción. Luego $p\in R_1$, es decir, $\Omega\cap\overline{R_1}\subset R_1$: $R_1$ es cerrado en $\Omega$.`,
    r`$R_1$ es a la vez abierto y cerrado en $\Omega$, y no vacío. Como $\Omega$ es **conexo**, forzosamente $R_1=\Omega$, y por disjunción no queda sitio para ningún otro $R_j$. Esto prueba el lema.`,
    r`**(b)** Es exactamente el lema, más la implicación trivial: si $\Omega$ es un rectángulo abierto, se descompone en sí mismo. Luego un abierto conexo admite tal descomposición si y solo si él mismo es un rectángulo abierto.`,
    r`**(a)** Un disco abierto $D\subset\mathbb{R}^{2}$ es abierto y conexo. Si fuera unión disjunta de rectángulos abiertos, el lema daría $D=R_1$, un rectángulo abierto. Pero un disco no es un rectángulo: por ejemplo, la frontera de un rectángulo contiene segmentos y la de un disco no contiene ninguno (tres puntos alineados no pueden estar todos en una circunferencia). Contradicción. $\blacksquare$`,
    r`*Observación.* Lo que sí sobrevive en $\mathbb{R}^{d}$ es el [[thm-1.4|Teorema 1.4]]: todo abierto es unión numerable de cubos **casi disjuntos** (interiores disjuntos, fronteras compartidas). Renunciar a la disjunción total a cambio de la disjunción de interiores es exactamente el precio que hay que pagar, y basta para toda la teoría, porque las fronteras son de medida nula.`
  ]
},
{
  n: 13, dif: 4, temas: ['borel', 'gdelta', 's3'],
  titulo: 'Conjuntos $G_\\delta$ y $F_\\sigma$',
  enunciado: r`**(a)** Prueba que un conjunto cerrado es un $G_\delta$ y un conjunto abierto es un $F_\sigma$.
  **(b)** Da un ejemplo de un $F_\sigma$ que no sea un $G_\delta$.
  **(c)** Da un ejemplo de un boreliano que no sea $G_\delta$ ni $F_\sigma$.`,
  pista: r`(a) Si $F$ es cerrado, considera $\mathcal{O}_n = \{x : d(x,F) < 1/n\}$. (b) Es más difícil: toma $F$ un conjunto numerable **denso**.`,
  esqueleto: [
    r`**(a) Todo cerrado es $G_\delta$.** Sea $F$ cerrado y $\mathcal{O}_n=\lbrace x: d(x,F)<1/n\rbrace$, abierto por continuidad de $d(\cdot,F)$. Si $x\in F$ entonces $d(x,F)=0<1/n$ para todo $n$; recíprocamente, si $x\in\bigcap_n\mathcal{O}_n$ entonces $d(x,F)=0$, luego $x\in\overline{F}=F$. Por tanto
$$F=\bigcap_{n\ge1}\mathcal{O}_n$$
es un $G_\delta$.`,
    r`**Todo abierto es $F_\sigma$.** Si $\mathcal{U}$ es abierto, $F=\mathcal{U}^{c}$ es cerrado y por lo anterior $F=\bigcap_n\mathcal{O}_n$; tomando complementos, $\mathcal{U}=\bigcup_n\mathcal{O}_n^{c}$, unión numerable de cerrados. (Directamente: $\mathcal{U}=\bigcup_n\lbrace x: d(x,\mathcal{U}^{c})\ge1/n\rbrace$.)`,
    r`**(b) $\mathbb{Q}$ es $F_\sigma$ pero no $G_\delta$.** Es $F_\sigma$ porque $\mathbb{Q}=\bigcup_{q\in\mathbb{Q}}\lbrace q\rbrace$ es unión numerable de cerrados.

Supón que $\mathbb{Q}=\bigcap_{n}\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos. Cada $\mathcal{O}_n$ contiene a $\mathbb{Q}$, que es denso, luego cada $\mathcal{O}_n$ es **abierto y denso**. Enumerando $\mathbb{Q}=\lbrace q_1,q_2,\ldots\rbrace$, los conjuntos $U_k=\mathbb{R}\smallsetminus\lbrace q_k\rbrace$ también son abiertos y densos. Entonces
$$\Big(\bigcap_n\mathcal{O}_n\Big)\cap\Big(\bigcap_kU_k\Big)=\mathbb{Q}\cap(\mathbb{R}\smallsetminus\mathbb{Q})=\emptyset .$$
Pero es una intersección numerable de abiertos densos en el espacio métrico **completo** $\mathbb{R}$, que por el teorema de **Baire** ha de ser densa, en particular no vacía. Contradicción.`,
    r`**(c) Ni $G_\delta$ ni $F_\sigma$.** Toma
$$A=\big(\mathbb{Q}\cap(0,1)\big)\ \cup\ \big((\mathbb{R}\smallsetminus\mathbb{Q})\cap(2,3)\big),$$
boreliano por construcción.

*No es $G_\delta$:* si lo fuera, $A\cap(0,1)=\mathbb{Q}\cap(0,1)$ sería intersección numerable de abiertos de $(0,1)$, es decir un $G_\delta$ **relativo al espacio completo $(0,1)$**; el argumento de Baire de (b), aplicado en $(0,1)$, lo prohíbe.

*No es $F_\sigma$:* si lo fuera, $A^{c}$ sería $G_\delta$, y $A^{c}\cap(2,3)=\mathbb{Q}\cap(2,3)$ sería $G_\delta$ en $(2,3)$: la misma contradicción. $\blacksquare$`,
    r`*Observación.* Los $G_\delta$ y $F_\sigma$ son solo los dos primeros pisos de la **jerarquía de Borel**, que tiene $\omega_1$ niveles y en la que cada nivel es estrictamente mayor que el anterior. El apartado (c) exhibe el primer conjunto que ya no cabe en ninguno de los dos primeros.`
  ]
},
{
  n: 14, dif: 2, temas: ['jordan', 's2'],
  titulo: 'El contenido de Jordan no sirve',
  enunciado: r`El **contenido exterior de Jordan** $J_*(E)$ de $E\subset\mathbb{R}$ se define como $J_*(E) = \inf \sum_{j=1}^{N}|I_j|$, donde el ínfimo se toma sobre recubrimientos **finitos** $E\subset\bigcup_{j=1}^N I_j$ por intervalos.
  **(a)** Prueba que $J_*(E) = J_*(\overline{E})$ para todo $E$.
  **(b)** Exhibe un subconjunto numerable $E\subset[0,1]$ con $J_*(E)=1$ mientras que $m_*(E)=0$.`,
  pista: r`Un recubrimiento finito por intervalos cerrados de $E$ también recubre $\overline{E}$.`,
  esqueleto: [
    r`**Se puede suponer que los intervalos son cerrados.** Dado un recubrimiento finito $E\subset\bigcup_{j\le N}I_j$, las clausuras $\overline{I_j}$ también lo recubren y $|\overline{I_j}|=|I_j|$, así que el ínfimo no cambia si se exigen intervalos cerrados.`,
    r`**(a) $J_*(E)=J_*(\overline{E})$.** Por monotonía, $E\subset\overline{E}$ da $J_*(E)\le J_*(\overline{E})$.

Recíprocamente, sea $E\subset\bigcup_{j\le N}I_j$ con los $I_j$ cerrados. Una unión **finita** de cerrados es cerrada, luego $\bigcup_{j\le N}I_j$ es un cerrado que contiene a $E$, y por tanto contiene a $\overline{E}$, la menor clausura. Así el mismo recubrimiento sirve para $\overline{E}$ y cuesta lo mismo, de donde $J_*(\overline{E})\le J_*(E)$.

Las dos desigualdades dan la igualdad. **Aquí está toda la gracia:** con recubrimientos numerables la unión ya no tiene por qué ser cerrada, y la propiedad se cae.`,
    r`**El truco del $\varepsilon2^{-j}$.** Si $E=\lbrace x_1,x_2,\ldots\rbrace$ es numerable y $\varepsilon>0$, cubre $x_j$ con $I_j=[x_j-\varepsilon2^{-j-1},\,x_j+\varepsilon2^{-j-1}]$, de longitud $\varepsilon2^{-j}$. Entonces $E\subset\bigcup_jI_j$ y $\sum_j|I_j|=\varepsilon$. Como $\varepsilon$ es arbitrario, $m_*(E)=0$. Nótese que hacen falta **infinitos** intervalos.`,
    r`**(b) El contraejemplo.** Sea $E=\mathbb{Q}\cap[0,1]$, numerable. Por el paso anterior, $m_*(E)=0$. Por otro lado $\overline{E}=[0,1]$, luego por (a)
$$J_*(E)=J_*([0,1])=1,$$
ya que cualquier recubrimiento finito de $[0,1]$ por intervalos tiene longitudes que suman al menos $1$ (por compacidad y aditividad finita). $\blacksquare$`,
    r`*Moraleja.* El contenido exterior de Jordan es ciego a la diferencia entre $\mathbb{Q}\cap[0,1]$ y $[0,1]$: para él ambos "miden" $1$. Pasar de recubrimientos finitos a numerables no es un tecnicismo, es lo que hace que la teoría funcione. El precio es que $m_*$ deja de ser aditiva sobre conjuntos arbitrarios (Ejercicio 33), y ese precio se paga restringiéndose a los medibles.`
  ]
},
{
  n: 15, dif: 2, temas: ['medida-exterior', 's2'],
  titulo: 'Cubos o rectángulos: da igual',
  enunciado: r`Define $m_*^{\mathcal{R}}(E) = \inf\sum_{j=1}^\infty |R_j|$, con el ínfimo sobre recubrimientos numerables $E\subset\bigcup_j R_j$ por **rectángulos** cerrados. Prueba que $m_*(E) = m_*^{\mathcal{R}}(E)$ para todo $E\subset\mathbb{R}^d$.`,
  pista: r`Usa el [[lema-1.1|Lema 1.1]].`,
  esqueleto: [
    r`**Una desigualdad es gratis.** Todo cubo es un rectángulo, luego todo recubrimiento numerable de $E$ por cubos es también un recubrimiento por rectángulos, con idéntico coste. El ínfimo sobre una familia mayor de candidatos es menor o igual:
$$m_*^{\mathcal{R}}(E)\ \le\ m_*(E).$$`,
    r`**Herramientas para la otra.** El [[thm-1.4|Teorema 1.4]] dice que todo abierto de $\mathbb{R}^{d}$ es unión numerable de cubos cerrados **casi disjuntos**. El [[lema-1.1|Lema 1.1]] (con la [[obs-5|Observación 5]]) dice que si unos rectángulos casi disjuntos están contenidos en un rectángulo $R$, la suma de sus volúmenes es $\le|R|$; aplicado a las subfamilias finitas y pasando al límite, vale también para familias numerables.`,
    r`**Engordar un rectángulo cuesta poco.** Si $R=\prod_i[a_i,b_i]$ y $\eta>0$, el rectángulo abierto $R'=\prod_i(a_i-\delta,b_i+\delta)$ contiene a $R$ y $|R'|=\prod_i(b_i-a_i+2\delta)$ es continua en $\delta$ con valor $|R|$ en $\delta=0$; luego para $\delta$ pequeño, $|R'|\le|R|+\eta$.`,
    r`**Montaje.** Sea $E\subset\bigcup_jR_j$ un recubrimiento por rectángulos y $\varepsilon>0$. Para cada $j$ toma $R'_j\supset R_j$ abierto con $|R'_j|\le|R_j|+\varepsilon2^{-j-1}$, y descompón $R'_j=\bigcup_kQ_{j,k}$ en cubos cerrados casi disjuntos (Teorema 1.4). Por el Lema 1.1,
$$\sum_k|Q_{j,k}|\ \le\ |R'_j|\ \le\ |R_j|+\varepsilon2^{-j-1}.$$`,
    r`La familia $\lbrace Q_{j,k}\rbrace_{j,k}$ es numerable (unión numerable de familias numerables), recubre $E$ porque $\bigcup_jR'_j\supset\bigcup_jR_j\supset E$, y su coste total es
$$\sum_{j,k}|Q_{j,k}|\ \le\ \sum_j|R_j|+\varepsilon\sum_j2^{-j-1}\ \le\ \sum_j|R_j|+\varepsilon .$$
Tomando ínfimo sobre los recubrimientos por rectángulos: $m_*(E)\le m_*^{\mathcal{R}}(E)+\varepsilon$ para todo $\varepsilon>0$, luego $m_*(E)\le m_*^{\mathcal{R}}(E)$.

Con la desigualdad del primer paso, $m_*(E)=m_*^{\mathcal{R}}(E)$. $\blacksquare$`,
    r`*Observación.* Es el resultado que legitima calcular $m_*$ con la familia de conjuntos que más convenga en cada caso. Se usa sin decirlo en el Ejercicio 7 (donde las imágenes de cubos son rectángulos, no cubos) y en cualquier cuenta donde aparezcan rectángulos naturales del problema. Con bolas en vez de rectángulos también es cierto, pero eso requiere un lema de recubrimiento tipo Vitali.`
  ]
},
{
  n: 16, dif: 2, temas: ['borel-cantelli', 's3'],
  titulo: 'Lema de Borel–Cantelli',
  enunciado: r`Sea $\{E_k\}_{k=1}^\infty$ una familia numerable de subconjuntos medibles de $\mathbb{R}^d$ con
  $$\sum_{k=1}^\infty m(E_k) < \infty.$$
  Sea $E = \{x : x\in E_k \text{ para infinitos } k\} = \limsup_{k\to\infty} E_k$.
  **(a)** Prueba que $E$ es medible. **(b)** Prueba que $m(E) = 0$.`,
  pista: r`Escribe $E = \bigcap_{n=1}^\infty \bigcup_{k\ge n} E_k$.`,
  esqueleto: [
    r`**Traducir "infinitas veces".** Un punto $x$ pertenece a infinitos $E_k$ si y solo si para todo $n$ existe algún $k\ge n$ con $x\in E_k$, es decir, si y solo si $x\in\bigcup_{k\ge n}E_k$ para todo $n$. Por tanto
$$E=\bigcap_{n\ge1}\ \bigcup_{k\ge n}E_k\ =:\ \limsup_{k\to\infty}E_k .$$`,
    r`**(a) Medibilidad.** Cada $E_k$ es medible. Por la Propiedad 3 de §3, $U_n=\bigcup_{k\ge n}E_k$ es medible por ser unión numerable de medibles. Por la Propiedad 5 (los medibles forman una $\sigma$-álgebra, cerrada por intersecciones numerables vía complementos), $E=\bigcap_{n\ge1}U_n$ es medible. $\blacksquare$`,
    r`**La cola de una serie convergente tiende a cero.** Si $\sum_{k\ge1}a_k=S<\infty$ con $a_k\ge0$, y $S_{n-1}=\sum_{k<n}a_k$ denota la suma parcial, entonces
$$\sum_{k\ge n}a_k=S-S_{n-1}\xrightarrow[n\to\infty]{}0 ,$$
porque $S_{n-1}\to S$ por definición de suma de la serie.`,
    r`**(b) La medida es nula.** Fija $n$. Por la descripción de (a), $E\subset U_n=\bigcup_{k\ge n}E_k$, luego por monotonía y **subaditividad numerable**
$$m(E)\ \le\ m(U_n)\ \le\ \sum_{k\ge n}m(E_k).$$
Esto vale para todo $n$, y por el paso anterior el lado derecho tiende a $0$ cuando $n\to\infty$ (la hipótesis $\sum_km(E_k)<\infty$ es justo lo que hace falta). Por tanto $m(E)=0$. $\blacksquare$`,
    r`*Observación 1.* Solo se ha usado subaditividad numerable, no aditividad: el lema vale para cualquier medida exterior.

*Observación 2.* En lenguaje probabilístico: si los sucesos $E_k$ tienen probabilidades sumables, casi seguramente ocurren solo finitos de ellos. Es la herramienta que convierte "$\sum_k m(E_k)<\infty$" en "para casi todo $x$ existe $N(x)$ tal que $x\notin E_k$ para $k\ge N(x)$", y en esa forma se usa en los Ejercicios 17 y 18 y en el Problema 1. El recíproco (Borel–Cantelli II) necesita independencia y es falso en general.`
  ]
},
{
  n: 17, dif: 3, temas: ['borel-cantelli', 'ctp', 's4'],
  titulo: 'Normalizar una sucesión para que tienda a 0 en c.t.p.',
  enunciado: r`Sea $\{f_n\}$ una sucesión de funciones medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Prueba que existe una sucesión $c_n$ de reales positivos tal que
  $$\frac{f_n(x)}{c_n} \to 0 \quad \text{en casi todo } x.$$`,
  pista: r`Elige $c_n$ tal que $m(\{x : |f_n(x)/c_n| > 1/n\}) < 2^{-n}$, y aplica Borel–Cantelli.`,
  esqueleto: [
    r`**Paso 1: una función finita en c.t.p. es pequeña fuera de poco.** Sea $g$ medible en $[0,1]$ con $|g|<\infty$ en casi todo punto. Los conjuntos $A_c=\lbrace|g|>c\rbrace$ son medibles y decrecen al crecer $c$, con
$$\bigcap_{n\ge1}A_n=\lbrace|g|=\infty\rbrace,$$
de medida $0$ por hipótesis. Todo vive en $[0,1]$, luego $m(A_1)\le1<\infty$ y el [[cor-3.3|Corolario 3.3(ii)]] da $m(A_n)\to0$. Por monotonía en $c$, $m(\lbrace|g|>c\rbrace)\to0$ cuando $c\to\infty$.`,
    r`**Paso 2: elegir $c_n$.** Fija $n$. Por el Paso 1 aplicado a $g=f_n$, existe $c>0$ con
$$m\big(\lbrace x: |f_n(x)|>c\rbrace\big)<2^{-n}.$$
Define $c_n=n\,c>0$. Entonces
$$E_n:=\Big\lbrace x: \Big|\frac{f_n(x)}{c_n}\Big|>\frac1n\Big\rbrace=\lbrace x:|f_n(x)|>c\rbrace,\qquad m(E_n)<2^{-n}.$$
Obsérvese que $n$ está congelado mientras se elige $c_n$: no hay circularidad.`,
    r`**Paso 3: Borel–Cantelli.** $\sum_{n\ge1}m(E_n)<\sum_{n\ge1}2^{-n}=1<\infty$, así que por el Ejercicio 16 el conjunto
$$E=\lbrace x: x\in E_n \text{ para infinitos } n\rbrace$$
tiene medida $0$. Es decir, para casi todo $x\in[0,1]$ existe $N(x)$ tal que $x\notin E_n$ para todo $n\ge N(x)$.`,
    r`**Paso 4: conclusión.** Sea $x$ uno de esos puntos (casi todos) y $N=N(x)$. Para $n\ge N$, la pertenencia $x\notin E_n$ significa exactamente
$$\Big|\frac{f_n(x)}{c_n}\Big|\le\frac1n .$$
Como $1/n\to0$, se concluye $f_n(x)/c_n\to0$. Por tanto $f_n/c_n\to0$ en casi todo punto. $\blacksquare$`,
    r`*Observación.* Los dos parámetros juegan papeles distintos y conviene no confundirlos: $2^{-n}$ tiene que ser **sumable**, para que Borel–Cantelli se aplique; $1/n$ tiene que **tender a $0$**, para que la conclusión sea convergencia a cero. Cualquier par de sucesiones con esas dos propiedades sirve igual.

Nótese además que la hipótesis "$|f_n|<\infty$ en c.t.p." se usa en cada $n$ por separado, y que la medida finita de $[0,1]$ es esencial en el Paso 1: en $\mathbb{R}$ el enunciado también es cierto, pero hay que trocear primero en conjuntos de medida finita.`
  ]
},
{
  n: 18, dif: 3, temas: ['lusin', 's4'],
  titulo: 'Toda función medible es límite c.t.p. de continuas',
  enunciado: r`Prueba: **toda función medible es el límite en casi todo punto de una sucesión de funciones continuas**.`,
  pista: r`Aplica [[thm-4.5|Lusin]] con $\varepsilon = 2^{-n}$, extiende cada restricción continua a todo $\mathbb{R}^d$ (Tietze), y usa Borel–Cantelli.`,
  esqueleto: [
    r`**Reducción.** Basta probarlo sobre un conjunto $E$ de **medida finita** y para $f$ finita en c.t.p.: partiendo $\mathbb{R}^{d}=\bigsqcup_{k\ge1}A_k$ en los anillos $A_k=\lbrace k-1\le|x|<k\rbrace$, que son medibles, disjuntos y de medida finita, se resuelve en cada uno y se pegan las sucesiones (o se toma una diagonal).`,
    r`**Aplicar Lusin.** El [[thm-4.5|Teorema 4.5 (Lusin)]] dice: si $f$ es medible y finita en c.t.p. sobre $E$ con $m(E)<\infty$, para cada $\varepsilon>0$ existe un **cerrado** $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ tal que la **restricción** $f|_{F_\varepsilon}$ es continua.

Tomando $\varepsilon=2^{-n}$ se obtienen cerrados $F_n\subset E$ con $m(E\smallsetminus F_n)\le2^{-n}$ y $f|_{F_n}$ continua.`,
    r`**Extender con Tietze.** El teorema de extensión de Tietze afirma que si $F\subset\mathbb{R}^{d}$ es cerrado y $h:F\to\mathbb{R}$ es continua, existe $g:\mathbb{R}^{d}\to\mathbb{R}$ continua con $g|_F=h$. Aplicándolo a $h=f|_{F_n}$ se obtiene $g_n$ continua en todo $\mathbb{R}^{d}$ con
$$g_n=f\quad\text{en }F_n .$$
Que $F_n$ sea cerrado es exactamente la hipótesis que Tietze necesita; por eso Lusin se enuncia con cerrados y no con medibles cualesquiera.`,
    r`**Convergencia en casi todo punto.** Sea $Z_n=E\smallsetminus F_n$, con $m(Z_n)\le2^{-n}$, luego $\sum_nm(Z_n)<\infty$. Por Borel–Cantelli (Ejercicio 16), casi todo $x\in E$ pertenece solo a **finitos** $Z_n$; equivalentemente, existe $N(x)$ con $x\in F_n$ para todo $n\ge N(x)$.

Para tal $x$ y todo $n\ge N(x)$ se tiene $g_n(x)=f(x)$, luego trivialmente $g_n(x)\to f(x)$. Es decir, $g_n\to f$ en casi todo punto de $E$. $\blacksquare$`,
    r`*Observación 1.* La convergencia obtenida es fortísima en apariencia (a partir de un índice hay **igualdad**), pero el índice $N(x)$ depende del punto y no está acotado: no hay convergencia uniforme, ni la puede haber si $f$ no es continua.

*Observación 2.* Compárese con el Ejercicio 22: toda medible es *límite* c.t.p. de continuas, pero $\chi_{[0,1]}$ no es *igual* c.t.p. a ninguna continua. Y con el Ejercicio 36, donde toda función equivalente a cierta $f$ es discontinua en todo punto: aun así, esa $f$ es límite c.t.p. de continuas.`
  ]
},
{
  n: 19, dif: 3, temas: ['suma-conjuntos', 's5'],
  titulo: 'Propiedades de $A+B$',
  enunciado: r`**(a)** Si $A$ o $B$ es abierto, entonces $A+B$ es abierto.
  **(b)** Si $A$ y $B$ son cerrados, entonces $A+B$ es medible.
  **(c)** Sin embargo, $A+B$ puede no ser cerrado aunque $A$ y $B$ lo sean.`,
  pista: r`Para (b), prueba que $A+B$ es un $F_\sigma$.`,
  esqueleto: [
    r`**(a) Con un sumando abierto.** Si $A$ es abierto y $B\ne\emptyset$,
$$A+B=\bigcup_{y\in B}(A+y),$$
unión (posiblemente no numerable, da igual) de trasladados de un abierto, que son abiertos. Una unión arbitraria de abiertos es abierta, luego $A+B$ es abierto. No se ha usado nada sobre $B$. $\blacksquare$`,
    r`**Lema: la suma de dos compactos es compacta.** Si $K,L$ son compactos, $K\times L$ es compacto en $\mathbb{R}^{d}\times\mathbb{R}^{d}$ y la suma $s(x,y)=x+y$ es continua, luego
$$K+L=s(K\times L)$$
es imagen continua de un compacto: compacto, y en particular **cerrado**.`,
    r`**(b) Con dos cerrados.** Sean $A,B$ cerrados y define $A_n=A\cap\overline{B_n(0)}$, $B_m=B\cap\overline{B_m(0)}$: son cerrados y acotados, o sea compactos, y $A=\bigcup_nA_n$, $B=\bigcup_mB_m$. Como la suma de conjuntos distribuye sobre uniones,
$$A+B=\bigcup_{n,m\ge1}\big(A_n+B_m\big),$$
unión **numerable** (índices en $\mathbb{N}\times\mathbb{N}$) de compactos, por el lema. Luego $A+B$ es un $F_\sigma$: boreliano y, en particular, medible. $\blacksquare$`,
    r`**(c) Pero puede no ser cerrado.** En $\mathbb{R}$: sean $A=\mathbb{Z}$ y $B=\lbrace n+\tfrac1n : n\ge2\rbrace$. Ambos son cerrados: $\mathbb{Z}$ es discreto y cerrado, y $B$ tampoco tiene puntos de acumulación (sus elementos tienden a infinito). Sin embargo, para cada $n\ge2$,
$$\frac1n=(-n)+\Big(n+\frac1n\Big)\in A+B ,$$
luego $0\in\overline{A+B}$. Pero $0\notin A+B$: una igualdad $0=k+n+\tfrac1n$ con $k\in\mathbb{Z}$ y $n\ge2$ obligaría a que $\tfrac1n$ fuera entero, imposible.`,
    r`En $\mathbb{R}^{2}$ el ejemplo es más visual: $A=\lbrace(x,0):x\in\mathbb{R}\rbrace$ y $B=\lbrace(x,e^{x}):x\in\mathbb{R}\rbrace$ son cerrados y
$$A+B=\lbrace(u,v): v>0\rbrace$$
es el semiplano **abierto**: la suma alcanza toda altura $v>0$ pero nunca $v=0$. $\blacksquare$`,
    r`*Observación.* Lo que este ejercicio garantiza es medibilidad, no clausura. Y ni siquiera la medibilidad es automática en general: existen $A,B$ **medibles** con $A+B$ **no medible**. Por eso el enunciado de [[thm-5.1|Brunn–Minkowski]] incluye la hipótesis explícita de que $A+B$ sea medible. Compárese con el Ejercicio 30, donde de $m(A),m(B)>0$ se deduce que $A+B$ contiene un intervalo (y por tanto no es pequeño).`
  ]
},
{
  n: 20, dif: 3, temas: ['suma-conjuntos', 'cantor', 's5'],
  titulo: 'Dos conjuntos nulos cuya suma es gorda',
  enunciado: r`Prueba que existen cerrados $A$ y $B$ con $m(A)=m(B)=0$ pero $m(A+B)>0$.
  **(a)** En $\mathbb{R}$: toma $A = \mathcal{C}$ (Cantor) y $B = \mathcal{C}/2$; observa que $A+B \supset [0,1]$.
  **(b)** En $\mathbb{R}^2$: si $A = I\times\{0\}$ y $B = \{0\}\times I$ con $I=[0,1]$, entonces $A+B = I\times I$.`,
  pista: r`Usa la caracterización ternaria de $\mathcal{C}$ del Ejercicio 2.`,
  esqueleto: [
    r`**(a) Los dos conjuntos.** Sea $A=\mathcal{C}$ el Cantor estándar y $B=\mathcal{C}/2=\lbrace c/2 : c\in\mathcal{C}\rbrace$. Ambos son cerrados ($B$ es la imagen del compacto $\mathcal{C}$ por una homotecia) y
$$m(\mathcal{C})=0,\qquad m(\mathcal{C}/2)=\tfrac12\,m(\mathcal{C})=0$$
por el Ejercicio 3 y la propiedad de dilatación.`,
    r`**Partir un dígito ternario.** Todo $a\in\lbrace0,1,2\rbrace$ se escribe de forma única como $a=b+c$ con $b\in\lbrace0,2\rbrace$ y $c\in\lbrace0,1\rbrace$:
- $a=0$: $b=0$, $c=0$;
- $a=1$: $b=0$, $c=1$;
- $a=2$: $b=2$, $c=0$.`,
    r`**Dónde cae cada trozo.** Sea $x\in[0,1]$ con expansión ternaria $x=\sum_{k\ge1}a_k3^{-k}$, y sean $b_k,c_k$ como arriba.

El número $\beta=\sum_kb_k3^{-k}$ tiene todos sus dígitos ternarios en $\lbrace0,2\rbrace$, luego $\beta\in\mathcal{C}$ por el Ejercicio 2(a).

El número $\gamma=\sum_kc_k3^{-k}$ cumple $2\gamma=\sum_k(2c_k)3^{-k}$ con $2c_k\in\lbrace0,2\rbrace$, luego $2\gamma\in\mathcal{C}$, es decir $\gamma\in\mathcal{C}/2$.`,
    r`**Conclusión de (a).** Para todo $x\in[0,1]$,
$$x=\sum_k(b_k+c_k)3^{-k}=\beta+\gamma\ \in\ \mathcal{C}+\mathcal{C}/2 ,$$
luego $[0,1]\subset A+B$ y por monotonía $m(A+B)\ge1>0$, mientras que $m(A)=m(B)=0$. $\blacksquare$

(De hecho $A+B\subset[0,\,1+\tfrac12]$, así que $1\le m(A+B)\le\tfrac32$.)`,
    r`**(b) La versión plana.** En $\mathbb{R}^{2}$, con $I=[0,1]$, sean $A=I\times\lbrace0\rbrace$ y $B=\lbrace0\rbrace\times I$, ambos cerrados. Cada uno es un segmento: se recubre con el rectángulo $I\times[-\varepsilon,\varepsilon]$ de área $2\varepsilon$, luego $m_2(A)=m_2(B)=0$. Y como $(x,0)+(0,y)=(x,y)$,
$$A+B=[0,1]^{2},\qquad m_2(A+B)=1>0 . \qquad\blacksquare$$`,
    r`*Observación.* El ejemplo (b) es mucho más barato, pero solo existe en dimensión $\ge2$, donde un conjunto nulo puede ser "grande" en una dirección. La gracia del apartado (a) es que el fenómeno ya ocurre en $\mathbb{R}$, con dos conjuntos **totalmente disconexos y de medida cero** cuya suma contiene un intervalo. Es la primera señal de que la operación $A+B$ no está controlada por la medida de $A$ y $B$, tema que culmina en §5 con Brunn–Minkowski.`
  ]
},
{
  n: 21, dif: 3, temas: ['no-medible', 'cantor-lebesgue', 's4'],
  titulo: 'Una continua que manda un medible en un no medible',
  enunciado: r`Prueba que existe una función continua que aplica un conjunto medible Lebesgue en un conjunto **no medible**.`,
  pista: r`Considera un subconjunto no medible de $[0,1]$ y su imagen inversa en $\mathcal{C}$ por la función $F$ del Ejercicio 2.`,
  esqueleto: [
    r`**La función.** Sea $F:[0,1]\to[0,1]$ la función de Cantor–Lebesgue extendida (Ejercicio 2), continua y creciente, y define
$$G(x)=F(x)+x .$$
$G$ es continua y **estrictamente** creciente: si $x<y$ entonces $F(x)\le F(y)$ y $x<y$, luego $G(x)<G(y)$. Además $G(0)=0$ y $G(1)=2$, y por el teorema del valor intermedio $G$ es sobreyectiva sobre $[0,2]$. Al ser inyectiva y continua sobre un compacto, $G:[0,1]\to[0,2]$ es un **homeomorfismo**.`,
    r`**$G$ engorda el Cantor.** En cada intervalo $(a,b)$ borrado en la construcción de $\mathcal{C}$, la función $F$ es **constante**, luego $G(x)=x+\text{cte}$ allí: $G$ traslada el intervalo sin deformarlo y $|G((a,b))|=|(a,b)|$. Los intervalos borrados son disjuntos y sus longitudes suman $1$, y sus imágenes siguen siendo disjuntas (por inyectividad), luego
$$m\big(G([0,1]\smallsetminus\mathcal{C})\big)=\sum |G((a_j,b_j))| = \sum|(a_j,b_j)| = 1 .$$
Como $G$ es biyectiva de $[0,1]$ en $[0,2]$, el conjunto $G(\mathcal{C})$ es el complemento en $[0,2]$ de un conjunto de medida $1$, de donde
$$m(G(\mathcal{C}))=2-1=1 .$$`,
    r`**Extraer un no medible.** $G(\mathcal{C})$ es medible (es compacto, imagen continua de un compacto) y $m(G(\mathcal{C}))=1>0$. Por el Ejercicio 32(b), **todo** conjunto de medida exterior positiva contiene un subconjunto no medible; sea $V\subset G(\mathcal{C})$ no medible.`,
    r`**Conclusión.** Sea $E=G^{-1}(V)$. Por biyectividad, $E\subset G^{-1}(G(\mathcal{C}))=\mathcal{C}$, y como $m(\mathcal{C})=0$, la monotonía da $m_*(E)=0$. Por **completitud** de la medida de Lebesgue, $E$ es medible (de medida $0$).

Pero $G$ es continua y $G(E)=V$ no es medible. Luego $G$ es una función continua que aplica un conjunto medible en uno no medible. $\blacksquare$`,
    r`*Observación.* Lo que falla es que $G^{-1}$ no es Lipschitz: $G$ estira el conjunto nulo $\mathcal{C}$ hasta medida $1$. Compárese con el Ejercicio 8: una aplicación **Lipschitz** no puede hacer esto, porque manda nulos en nulos, y por eso sí preserva la medibilidad.

En cambio, la **preimagen** por una función continua de un boreliano siempre es boreliana; lo que se rompe aquí es la imagen directa, y la medibilidad Lebesgue (no la de Borel).`
  ]
},
{
  n: 22, dif: 2, temas: ['ctp', 's4'],
  titulo: 'Ninguna continua iguala a $\\chi_{[0,1]}$ en c.t.p.',
  enunciado: r`Sea $\chi_{[0,1]}$ la función característica de $[0,1]$. Prueba que **no existe** ninguna función $f$ continua en todo $\mathbb{R}$ tal que $f(x) = \chi_{[0,1]}(x)$ en casi todo punto.`,
  pista: r`Un conjunto de medida cero no puede contener un intervalo: cerca de $x=0$ hay puntos de ambos lados donde $f$ debe valer $0$ y $1$.`,
  esqueleto: [
    r`**Preliminar: un conjunto nulo no contiene intervalos.** Si $m(Z)=0$ y $\alpha<\beta$, entonces $(\alpha,\beta)\not\subset Z$: si lo estuviera, la monotonía daría $\beta-\alpha\le m(Z)=0$. De hecho
$$m\big((\alpha,\beta)\smallsetminus Z\big)=\beta-\alpha>0,$$
así que $(\alpha,\beta)\smallsetminus Z$ no solo es no vacío: es de medida positiva.`,
    r`**Planteamiento.** Supongamos, por reducción al absurdo, que existe $f$ continua en $\mathbb{R}$ con $f=\chi_{[0,1]}$ salvo en un conjunto $Z$ con $m(Z)=0$.`,
    r`**Aproximación por la izquierda.** Para cada $n\ge1$, aplica el preliminar al intervalo $(-1/n,0)$: existe $x_n\in(-1/n,0)$ con $x_n\notin Z$. Ahí $f(x_n)=\chi_{[0,1]}(x_n)=0$, porque $x_n<0$. Además $x_n\to0$.`,
    r`**Aproximación por la derecha.** Análogamente, para cada $n$ aplica el preliminar a $\big(0,\min(1/n,1)\big)$: existe $y_n$ en ese intervalo con $y_n\notin Z$, luego $f(y_n)=\chi_{[0,1]}(y_n)=1$, porque $0<y_n\le1$. Y $y_n\to0$.`,
    r`**Contradicción.** Por continuidad de $f$ en $0$,
$$f(0)=\lim_{n\to\infty}f(x_n)=0\qquad\text{y}\qquad f(0)=\lim_{n\to\infty}f(y_n)=1 ,$$
de donde $0=1$: absurdo. Por tanto no existe ninguna función continua igual a $\chi_{[0,1]}$ en casi todo punto. $\blacksquare$`,
    r`*Observación.* El mismo argumento prueba algo más general: si $f$ es continua y $g$ tiene un **salto esencial** en un punto $x_0$ —es decir, los conjuntos $\lbrace g\le a\rbrace$ y $\lbrace g\ge b\rbrace$ con $a<b$ tienen medida positiva en todo entorno de $x_0$— entonces $f\ne g$ en un conjunto de medida positiva.

El Ejercicio 36 lleva esto al extremo: construye una $f$ tal que **toda** $g$ equivalente a ella es discontinua en **todos** los puntos, no solo en uno.`
  ]
},
{
  n: 23, dif: 3, temas: ['medibilidad', 's4'],
  titulo: 'Separadamente continua ⟹ medible',
  enunciado: r`Sea $f(x,y)$ una función en $\mathbb{R}^2$ **separadamente continua**: para cada variable fija, $f$ es continua en la otra. Prueba que $f$ es medible en $\mathbb{R}^2$.`,
  pista: r`Aproxima $f$ en la variable $x$ por funciones lineales a trozos $f_n$ de manera que $f_n\to f$ puntualmente.`,
  esqueleto: [
    r`**Paso 1: las rebanadas son medibles.** Para $x_0$ fijo, la función $y\mapsto f(x_0,y)$ es continua por hipótesis, luego medible en $\mathbb{R}$. Escribamos $g_k(y)=f(k/n,\,y)$ para los nodos de la rejilla; cada $g_k$ es medible.`,
    r`**Paso 2: la aproximación.** Para $n\ge1$ define $f_n$ interpolando linealmente en la variable $x$ entre los nodos $k/n$: si $x\in[k/n,(k+1)/n]$ y $t=nx-k\in[0,1]$,
$$f_n(x,y)=(1-t)\,g_k(y)+t\,g_{k+1}(y)=\varphi_k(x)\,g_k(y)+\psi_k(x)\,g_{k+1}(y),$$
con $\varphi_k,\psi_k$ continuas en $x$ (las funciones sombrero de la interpolación lineal).`,
    r`**Paso 3: $f_n$ es medible en $\mathbb{R}^{2}$.** Hay que justificar que $(x,y)\mapsto g_k(y)$ es medible en el plano, y aquí conviene ser cuidadoso, porque "medible $\circ$ continua" **no** es medible en general (Ejercicio 35). Lo que se usa es distinto: para $a\in\mathbb{R}$,
$$\lbrace (x,y): g_k(y)>a\rbrace=\mathbb{R}\times A,\qquad A=g_k^{-1}\big((a,\infty)\big)\subset\mathbb{R}\ \text{medible} .$$
Y si $A\subset\mathbb{R}$ es medible, $\mathbb{R}\times A$ es medible en $\mathbb{R}^{2}$: escribiendo $A=B\cup Z$ con $B$ boreliano y $m(Z)=0$ ([[cor-3.5|Corolario 3.5]]), $\mathbb{R}\times B$ es boreliano y $\mathbb{R}\times Z$ es nulo en $\mathbb{R}^{2}$ (recúbrase $Z$ por intervalos de longitud total $<\varepsilon$ y multiplíquese por $[-N,N]$, haciendo luego $N\to\infty$ por $\sigma$-finitud).`,
    r`Por otra parte $(x,y)\mapsto\varphi_k(x)$ es continua, luego medible. Producto y suma de medibles son medibles, así que $f_n$ es medible en cada franja $S_k=[k/n,(k+1)/n]\times\mathbb{R}$; y como
$$f_n=\sum_{k\in\mathbb{Z}}f_n\,\chi_{S_k}$$
es una suma numerable sobre franjas medibles casi disjuntas, $f_n$ es medible en $\mathbb{R}^{2}$.`,
    r`**Paso 4: convergencia puntual.** Fija $(x,y)$. Los nodos $k/n$ y $(k+1)/n$ que encierran a $x$ distan de $x$ menos de $1/n$. Por la continuidad de $f$ **en la variable $x$** con $y$ fijo,
$$g_k(y)=f(k/n,y)\to f(x,y),\qquad g_{k+1}(y)=f((k+1)/n,y)\to f(x,y).$$
Como $f_n(x,y)$ es una combinación **convexa** de esos dos valores, queda atrapada entre ellos y por tanto $f_n(x,y)\to f(x,y)$.`,
    r`**Conclusión.** $f$ es límite puntual de la sucesión de funciones medibles $\lbrace f_n\rbrace$, luego es medible por la Propiedad 5 de §4. $\blacksquare$

*Observación.* Separadamente continua **no** implica continua: el ejemplo clásico es $f(x,y)=xy/(x^{2}+y^{2})$ con $f(0,0)=0$, continua en cada variable por separado y discontinua en el origen. El ejercicio dice que, aun así, la medibilidad se salva.`
  ]
},
{
  n: 24, dif: 4, temas: ['recubrimientos', 's2'],
  titulo: 'Enumerar los racionales dejando huecos',
  enunciado: r`¿Existe una enumeración $\{r_n\}_{n=1}^\infty$ de los racionales tal que el complemento de
  $$\bigcup_{n=1}^{\infty}\left(r_n - \frac{1}{n},\; r_n + \frac{1}{n}\right)$$
  en $\mathbb{R}$ sea **no vacío**?`,
  pista: r`Fija de antemano un irracional $x$ y exige que ningún intervalo lo cubra. Traduce esa exigencia a una condición sobre el **índice** que recibe cada racional, y construye la enumeración de forma voraz.`,
  esqueleto: [
    r`**La respuesta es sí**, pero hay que resistirse al argumento de medida. Uno querría decir que la unión mide a lo sumo $\sum_n\frac2n$ y por tanto no cubre $\mathbb{R}$; pero $\sum_n\frac2n$ es la **serie armónica**, que diverge, y la cota resulta ser $\infty$: no dice nada. De hecho, con una enumeración cualquiera la unión sí puede ser todo $\mathbb{R}$. El argumento correcto es combinatorio.`,
    r`**Reformulación.** Fija de antemano un irracional $x$ (cualquiera). Que $x$ no quede cubierto significa
$$|x-r_n|\ \ge\ \frac1n\qquad\text{para todo }n\ge1 .$$
Puesto en términos del racional que ocupa cada posición: si al racional $q$ le corresponde el índice $n$, hace falta
$$n\ \ge\ \frac{1}{|x-q|} .$$
Como $x$ es irracional, $|x-q|>0$ para todo $q\in\mathbb{Q}$, así que cada restricción es satisfacible: los racionales **cercanos** a $x$ necesitan índices grandes, y los lejanos pueden ir en cualquier posición.`,
    r`**Construcción voraz.** Fija una enumeración auxiliar $\mathbb{Q}=\lbrace q_1,q_2,q_3,\ldots\rbrace$ y define $\lbrace r_n\rbrace$ por recursión:

> en el paso $n$, sea $r_n=q_j$ donde $j$ es el **menor** índice tal que $q_j$ no ha sido usado todavía y $|x-q_j|\ge1/n$.

Tal $j$ existe siempre: los racionales con $|x-q|\ge1/n$ son infinitos (por ejemplo todos los enteros suficientemente grandes) y en el paso $n$ solo se han usado $n-1$.`,
    r`**Es una enumeración de $\mathbb{Q}$.** *Inyectiva:* por construcción nunca se repite un racional ya usado.

*Sobreyectiva:* fija $q_j$ y sea $N=\lceil 1/|x-q_j|\rceil$. Para todo $n\ge N$ el racional $q_j$ es elegible. Si en el paso $n\ge N$ no se elige $q_j$, es porque se eligió algún $q_i$ con $i<j$ aún sin usar; pero hay a lo sumo $j-1$ índices menores que $j$. Luego, tras a lo sumo $j-1$ pasos a partir de $N$, todos ellos están agotados y $q_j$ es forzosamente elegido. Así todo racional aparece.`,
    r`**Conclusión.** La sucesión $\lbrace r_n\rbrace$ es una enumeración de $\mathbb{Q}$ que satisface $|x-r_n|\ge1/n$ para todo $n$, es decir
$$x\ \notin\ \bigcup_{n\ge1}\Big(r_n-\frac1n,\ r_n+\frac1n\Big).$$
El complemento es, por tanto, no vacío: contiene el irracional $x$ prefijado. $\blacksquare$`,
    r`*Observación 1.* El mismo argumento funciona con cualquier sucesión de radios $\rho_n>0$ que tienda a $0$, sumable o no: lo único que se usa es que $\rho_n\to0$ y que $x$ dista una cantidad positiva de cada racional.

*Observación 2.* Se puede decir bastante más: con una construcción de este tipo se consigue que el complemento tenga incluso **medida infinita**. Lo que no se puede es que el complemento sea no vacío para **toda** enumeración: basta enumerar poniendo primero los racionales de $[-1,1]$ con índices bajos para cubrir toda la recta.`
  ]
},
{
  n: 25, dif: 2, temas: ['medibilidad', 's3'],
  titulo: 'Definición equivalente con cerrados',
  enunciado: r`Una definición alternativa de medibilidad: $E$ es medible si para todo $\varepsilon>0$ existe un conjunto **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Prueba que es equivalente a la del texto.`,
  pista: r`Una dirección es el [[thm-3.4|Teorema 3.4(ii)]]. Para la otra, aplica la nueva definición a $E^c$.`,
  esqueleto: [
    r`**($\Rightarrow$) La definición del texto implica la nueva.** Es exactamente el [[thm-3.4|Teorema 3.4(ii)]]: si $E$ es medible, para todo $\varepsilon>0$ existe un cerrado $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$.`,
    r`**La nueva definición es estable por uniones numerables.** Si cada $E_j$ la cumple y $E=\bigcup_jE_j$, toma cerrados $F_j\subset E_j$ con $m_*(E_j\smallsetminus F_j)<\varepsilon2^{-j-1}$. El conjunto $\bigcup_jF_j$ no tiene por qué ser cerrado, pero
$$m_*\Big(E\smallsetminus\bigcup_jF_j\Big)\le\sum_j m_*(E_j\smallsetminus F_j)<\varepsilon/2 ,$$
y truncando a un $N$ suficientemente grande, $F=\bigcup_{j\le N}F_j$ **sí** es cerrado (unión finita) y cumple $m_*(E\smallsetminus F)<\varepsilon$, sin más que usar la continuidad de la medida exterior sobre la sucesión creciente de las uniones parciales.`,
    r`**La nueva definición pasa al complemento.** Este es el paso delicado, y hay que hacerlo primero para conjuntos **acotados**.

Sea $E$ acotado y $Q$ un cubo cerrado con $E\subset Q$. Aplicando la nueva definición a $E$ se obtiene un cerrado $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Entonces $Q\smallsetminus F$ es un conjunto relativamente abierto en $Q$ que contiene a $Q\smallsetminus E$, y
$$(Q\smallsetminus F)\smallsetminus(Q\smallsetminus E)=E\smallsetminus F$$
tiene medida exterior $<\varepsilon$. Tomando ahora un cerrado dentro de $Q\smallsetminus F$ que lo aproxime por dentro (lo cual es posible porque $Q\smallsetminus F$ es abierto en $Q$, y en un abierto se puede meter un cerrado que deje fuera medida arbitrariamente pequeña, agotándolo con los compactos $\lbrace x\in Q: d(x,F)\ge1/n\rbrace$), se obtiene la nueva definición para $Q\smallsetminus E$.

Para $E$ arbitrario, escribe $E^{c}=\bigcup_k(E^{c}\cap A_k)$ con $A_k$ los anillos $k-1\le|x|<k$: cada trozo es acotado y se aplica lo anterior; luego se junta con el paso previo.`,
    r`**($\Leftarrow$) La nueva definición implica la del texto.** Supón que $E$ cumple la nueva definición. Por el paso anterior, $E^{c}$ también la cumple: para cada $n$ hay un cerrado $F_n\subset E^{c}$ con
$$m_*(E^{c}\smallsetminus F_n)<\tfrac1n .$$
Define $\mathcal{O}_n=F_n^{c}$, que es **abierto**, y como $F_n\subset E^{c}$, tomando complementos $E\subset\mathcal{O}_n$.`,
    r`Además,
$$\mathcal{O}_n\smallsetminus E=\mathcal{O}_n\cap E^{c}=F_n^{c}\cap E^{c}=E^{c}\smallsetminus F_n ,$$
luego $m_*(\mathcal{O}_n\smallsetminus E)<1/n$. Dado $\varepsilon>0$ basta tomar $n>1/\varepsilon$ para tener un abierto $\mathcal{O}_n\supset E$ con $m_*(\mathcal{O}_n\smallsetminus E)<\varepsilon$: la definición del texto. $\blacksquare$`,
    r`*Observación.* La asimetría entre las dos definiciones (aproximar por fuera con abiertos, o por dentro con cerrados) es solo aparente, pero la equivalencia **no** es trivial: el paso al complemento es donde se esconde todo el trabajo, y por eso el Teorema 3.4 se demuestra en el texto en ese orden y no al revés.`
  ]
},
{
  n: 26, dif: 2, temas: ['medibilidad', 's3'],
  titulo: 'Sándwich entre dos medibles de igual medida',
  enunciado: r`Supón $A\subset E\subset B$, donde $A$ y $B$ son medibles de medida finita. Prueba que si $m(A) = m(B)$, entonces $E$ es medible.`,
  pista: r`$E\smallsetminus A \subset B\smallsetminus A$, y $m(B\smallsetminus A)=0$.`,
  esqueleto: [
    r`**Paso 1: el hueco entre $A$ y $B$ es nulo.** $A\subset B$ son medibles y $B\smallsetminus A$ es medible. Como $B=A\sqcup(B\smallsetminus A)$ es unión disjunta,
$$m(B)=m(A)+m(B\smallsetminus A).$$
Al ser $m(B)<\infty$, también $m(A)<\infty$ y se puede **despejar**:
$$m(B\smallsetminus A)=m(B)-m(A)=0 ,$$
usando la hipótesis $m(A)=m(B)$. (La finitud es esencial: sin ella la resta no tiene sentido.)`,
    r`**Paso 2: $E\smallsetminus A$ es nulo.** De $A\subset E\subset B$ se sigue $E\smallsetminus A\subset B\smallsetminus A$, luego por monotonía de la medida exterior
$$m_*(E\smallsetminus A)\le m_*(B\smallsetminus A)=0 .$$`,
    r`**Paso 3: completitud.** Todo conjunto de medida exterior nula es medible (Propiedad 2 de §3). En efecto, si $m_*(Z)=0$ y $\varepsilon>0$, hay un recubrimiento por cubos de coste $<\varepsilon$; engordándolos ligeramente se obtiene un abierto $\mathcal{O}\supset Z$ con $m_*(\mathcal{O})<\varepsilon$, y entonces $m_*(\mathcal{O}\smallsetminus Z)\le m_*(\mathcal{O})<\varepsilon$.

Aplicado a $Z=E\smallsetminus A$: es medible, de medida $0$.`,
    r`**Conclusión.** $E=A\cup(E\smallsetminus A)$ es unión de dos conjuntos medibles, luego medible; y
$$m(E)=m(A)+0=m(A)=m(B). \qquad\blacksquare$$`,
    r`*Observación.* Este es el "principio del sándwich": si un conjunto queda atrapado entre dos medibles que miden lo mismo, es medible. Es la forma más cómoda de la completitud y se usa constantemente, por ejemplo en el [[cor-3.5|Corolario 3.5]] para caracterizar los medibles como $F_\sigma$ más nulo.

Nótese que la hipótesis de medida finita no se puede quitar sin más: con $A=[0,\infty)$, $B=\mathbb{R}$ se tiene $m(A)=m(B)=\infty$ y cualquier $E$ intermedio, incluido uno no medible, cumpliría las hipótesis restantes.`
  ]
},
{
  n: 27, dif: 3, temas: ['valor-intermedio', 's3'],
  titulo: 'Valor intermedio para la medida',
  enunciado: r`Sean $E_1 \subset E_2$ compactos en $\mathbb{R}^d$, con $a = m(E_1)$ y $b = m(E_2)$. Prueba que para todo $c$ con $a<c<b$ existe un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E) = c$.`,
  pista: r`Si $d=1$ y $E$ es un medible de $[0,1]$, considera la función $t\mapsto m(E\cap[0,t])$.`,
  esqueleto: [
    r`**La función candidata.** Para $t\ge0$ define
$$g(t)=m\Big(E_1\cup\big(E_2\cap\overline{B_t(0)}\big)\Big).$$
El conjunto es medible y está contenido en el compacto $E_2$, luego $g(t)\le m(E_2)=b<\infty$. Además $g$ es creciente, porque $\overline{B_t}\subset\overline{B_{t'}}$ para $t\le t'$.`,
    r`**Las esferas son nulas.** $m(\overline{B_t})=m(B_t)=v_dt^{d}$: la bola cerrada es la intersección decreciente de las bolas abiertas $B_{t+1/n}$, de medidas $v_d(t+1/n)^{d}\to v_dt^{d}$ (Ejercicio 6 y Corolario 3.3(ii)). Restando, $m(\partial B_t)=0$.`,
    r`**Continuidad de $g$.** Para $0\le t<t'$, los dos conjuntos difieren solo en la corona:
$$0\le g(t')-g(t)\ \le\ m\big(E_2\cap(\overline{B_{t'}}\smallsetminus\overline{B_t})\big)\ \le\ m(\overline{B_{t'}})-m(\overline{B_t})=v_d\big(t'^{\,d}-t^{d}\big).$$
El lado derecho tiende a $0$ cuando $t'\to t$, luego $g$ es continua (localmente Lipschitz, de hecho).`,
    r`**Valores extremos.** $g(0)=m\big(E_1\cup(E_2\cap\lbrace0\rbrace)\big)=m(E_1)=a$, porque añadir a lo sumo un punto no cambia la medida.

$E_2$ es compacto, luego acotado: existe $T$ con $E_2\subset\overline{B_T(0)}$, y para $t\ge T$,
$$g(t)=m(E_1\cup E_2)=m(E_2)=b ,$$
usando $E_1\subset E_2$.`,
    r`**Teorema del valor intermedio.** $g$ es continua en $[0,T]$ con $g(0)=a<c<b=g(T)$, luego existe $t_0\in(0,T)$ con $g(t_0)=c$. Define
$$E=E_1\cup\big(E_2\cap\overline{B_{t_0}(0)}\big).$$`,
    r`**Verificación.** $m(E)=g(t_0)=c$. Además $E_1\subset E$ por construcción, y $E\subset E_2$ porque $E_1\subset E_2$. Finalmente $E$ es **compacto**: $E_1$ lo es, y $E_2\cap\overline{B_{t_0}}$ es la intersección de un compacto con un cerrado, luego compacta; la unión de dos compactos es compacta. $\blacksquare$`,
    r`*Observación.* El resultado dice que la medida, restringida a los compactos intermedios, no da saltos: toma **todos** los valores entre $m(E_1)$ y $m(E_2)$. La demostración es un ejemplo típico de cómo se convierte una pregunta de teoría de la medida en una de continuidad de una función real, y de por qué es tan útil saber que las esferas son nulas.`
  ]
},
{
  n: 28, dif: 3, temas: ['densidad', 's3'],
  titulo: 'Casi todo un intervalo',
  enunciado: r`Sea $E\subset\mathbb{R}$ con $m_*(E)>0$. Prueba que para todo $0<\alpha<1$ existe un intervalo abierto $I$ tal que
  $$m_*(E\cap I) \ge \alpha\, m_*(I).$$`,
  pista: r`Elige un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge \alpha\, m_*(\mathcal{O})$. Escribe $\mathcal{O}$ como unión numerable de intervalos abiertos disjuntos y muestra que uno de ellos cumple lo pedido.`,
  esqueleto: [
    r`**Reducción al caso de medida finita.** Si $m_*(E)=\infty$, sustituye $E$ por $E\cap[-N,N]$ con $N$ tal que $m_*(E\cap[-N,N])>0$ (existe, porque $E=\bigcup_N E\cap[-N,N]$ y una unión numerable de nulos sería nula). Así podemos suponer $0<m_*(E)<\infty$.`,
    r`**Paso 1: un abierto casi óptimo.** Fija $0<\alpha<1$. Por la [[obs-3|Observación 3]] existe un abierto $\mathcal{O}\supset E$ con $m(\mathcal{O})\le m_*(E)+\varepsilon$ para cualquier $\varepsilon>0$. Eligiendo
$$\varepsilon=m_*(E)\Big(\frac1\alpha-1\Big)>0$$
queda $m(\mathcal{O})\le m_*(E)/\alpha$, es decir
$$m_*(E)\ \ge\ \alpha\,m(\mathcal{O}).$$`,
    r`**Paso 2: descomponer el abierto.** Por el [[thm-1.3|Teorema 1.3]], $\mathcal{O}=\bigsqcup_{j}I_j$ es unión numerable **disjunta** de intervalos abiertos, y por aditividad numerable
$$m(\mathcal{O})=\sum_j|I_j| .$$`,
    r`**Paso 3: repartir $E$.** Como $E\subset\mathcal{O}$, se tiene $E=\bigcup_j(E\cap I_j)$ y por **subaditividad numerable** de la medida exterior
$$m_*(E)\ \le\ \sum_j m_*(E\cap I_j).$$
(No hay igualdad garantizada: $E$ puede no ser medible y $m_*$ solo es subaditiva. Pero la desigualdad va en el sentido bueno.)`,
    r`**Paso 4: el argumento de promedios.** Supón, por reducción al absurdo, que $m_*(E\cap I_j)<\alpha|I_j|$ para **todo** $j$. Sumando y encadenando con los pasos 3, 2 y 1:
$$m_*(E)\ \le\ \sum_j m_*(E\cap I_j)\ <\ \alpha\sum_j|I_j|\ =\ \alpha\,m(\mathcal{O})\ \le\ m_*(E),$$
lo cual es absurdo. (La desigualdad estricta al sumar es legítima porque $m(\mathcal{O})\ge m_*(E)>0$, así que algún $|I_j|>0$ y la suma no es la trivial $0<0$.)

Luego existe $j$ con $m_*(E\cap I_j)\ge\alpha|I_j|=\alpha\,m_*(I_j)$, y $I=I_j$ es el intervalo buscado. $\blacksquare$`,
    r`*Observación.* Es una versión barata y elemental del **teorema de densidad de Lebesgue**, que afirma que casi todo punto de un medible $E$ tiene densidad $1$, es decir, $m(E\cap I)/|I|\to1$ al encoger $I$ alrededor del punto. Aquí no hace falta tanto: basta un intervalo con densidad $\ge\alpha$, y se obtiene sin herramientas de recubrimiento. Es la pieza clave de los Ejercicios 29 y 30.`
  ]
},
{
  n: 29, dif: 4, temas: ['diferencia', 'steinhaus', 's3'],
  titulo: 'El conjunto diferencia contiene un intervalo (Steinhaus)',
  enunciado: r`Sea $E\subset\mathbb{R}$ medible con $m(E)>0$. Prueba que el **conjunto diferencia**
  $$\{z\in\mathbb{R} : z = x-y \text{ para algunos } x,y\in E\}$$
  contiene un intervalo abierto centrado en el origen.`,
  pista: r`Por el Ejercicio 28 hay un intervalo $I$ con $m(E\cap I)\ge (9/10)m(I)$. Llama $E_0 = E\cap I$. Si el conjunto diferencia de $E_0$ no contuviera un intervalo alrededor de $0$, entonces para $a$ arbitrariamente pequeño los conjuntos $E_0$ y $E_0+a$ serían disjuntos. Pero $(E_0\cup(E_0+a))\subset(I\cup(I+a))$ da una contradicción: el miembro izquierdo mide $2m(E_0)$ y el derecho apenas algo más que $m(I)$.`,
  esqueleto: [
    r`**Concentrar el conjunto.** Por el Ejercicio 28 con $\alpha=9/10$, existe un intervalo abierto acotado $I$ tal que, poniendo $E_0=E\cap I$,
$$m(E_0)\ \ge\ \tfrac{9}{10}\,|I| .$$
$E_0$ es medible con $0<m(E_0)\le|I|<\infty$, y su conjunto diferencia está contenido en el de $E$, así que basta probar el enunciado para $E_0$.`,
    r`**Reformular la tesis.** Sea $D=\lbrace x-y : x,y\in E_0\rbrace$. Para $a\in\mathbb{R}$,
$$a\in D\iff \exists\,x,y\in E_0:\ x-y=a\iff E_0\cap(E_0+a)\ne\emptyset .$$
Así que hay que probar que $E_0\cap(E_0+a)\ne\emptyset$ para todo $a$ suficientemente pequeño.`,
    r`**Suposición por reducción al absurdo.** Fijemos $\delta=\tfrac{8}{10}|I|$ y supongamos que existe $a$ con $|a|<\delta$ tal que
$$E_0\cap(E_0+a)=\emptyset .$$`,
    r`**Cota inferior.** Los conjuntos $E_0$ y $E_0+a$ son medibles y disjuntos, luego por aditividad e invariancia por traslación
$$m\big(E_0\cup(E_0+a)\big)=m(E_0)+m(E_0+a)=2\,m(E_0)\ \ge\ \tfrac{18}{10}\,|I| .$$`,
    r`**Cota superior.** $E_0\subset I$ y $E_0+a\subset I+a$. Como $I$ e $I+a$ son intervalos de la misma longitud $|I|$ cuyos centros distan $|a|<\delta<|I|$, se solapan y su unión es un intervalo de longitud $|I|+|a|$. Por monotonía,
$$m\big(E_0\cup(E_0+a)\big)\ \le\ |I|+|a|\ <\ |I|+\delta=|I|+\tfrac{8}{10}|I|=\tfrac{18}{10}|I| .$$`,
    r`**Contradicción y conclusión.** Las dos cotas dan $\tfrac{18}{10}|I|\le m(E_0\cup(E_0+a))<\tfrac{18}{10}|I|$, imposible.

Luego $E_0\cap(E_0+a)\ne\emptyset$ para todo $|a|<\delta$, es decir
$$(-\delta,\delta)\subset D,\qquad \delta=\tfrac{8}{10}\,|I| . \qquad\blacksquare$$`,
    r`*Observación.* El teorema de Steinhaus es sorprendente: de una hipótesis puramente de medida ($m(E)>0$) se deduce una conclusión **topológica y algebraica** (el conjunto diferencia contiene un entorno del origen). Es la herramienta que hace fulminante la demostración de no medibilidad del Ejercicio 31, y el prototipo de una familia de resultados que culminan en el teorema de Weil para grupos topológicos.`
  ]
},
{
  n: 30, dif: 3, temas: ['suma-conjuntos', 's3', 's5'],
  titulo: '$E+F$ contiene un intervalo',
  enunciado: r`Si $E$ y $F$ son medibles con $m(E)>0$ y $m(F)>0$, prueba que
  $$E+F = \{x+y : x\in E,\ y\in F\}$$
  contiene un intervalo.`,
  pista: r`Es la versión general del Ejercicio 29: aplica el mismo argumento de densidad a $E$ y a $-F$.`,
  esqueleto: [
    r`**Reformulación.** Sea $-F=\lbrace-y:y\in F\rbrace$; la reflexión preserva medida y medibilidad, luego $m(-F)=m(F)>0$. Nótese que
$$z\in E+F\iff \exists\,e\in E,\ b\in -F:\ z=e-b\iff E\cap(z+(-F))\ne\emptyset .$$
Así que hay que probar que $E$ y una traslación de $-F$ se cortan, para todo $z$ en algún intervalo.`,
    r`**Lema de recorte (palomar).** *Sea $m(A\cap I)\ge\alpha|I|$ y $0<h\le|I|$, y sea $k=\lfloor|I|/h\rfloor$. Entonces existe un subintervalo $I'\subset I$ de longitud **exactamente** $h$ con $m(A\cap I')\ge(\alpha-\tfrac1k)h$.* En particular, tomando $h$ pequeño (luego $k$ grande) la pérdida de densidad es tan chica como se quiera.

En efecto, parte $I$ en $k=\lfloor|I|/h\rfloor$ intervalos consecutivos de longitud $h$ más un resto $R$ con $|R|<h$. Entonces
$$\sum_{i=1}^{k}m(A\cap I_i)\ \ge\ m(A\cap I)-|R|\ \ge\ \alpha|I|-h\ \ge\ \alpha kh-h=(\alpha k-1)h ,$$
luego algún $i$ cumple $m(A\cap I_i)\ge(\alpha-\tfrac1k)h$. Tomando $h$ pequeño, $k$ es grande y $1/k<\varepsilon$.`,
    r`**Fijar la escala común.** Aplica el Ejercicio 28 con $\alpha=7/8$ a $E$ y a $-F$, obteniendo intervalos $I$ y $J$ con densidad $\ge7/8$. Elige $h>0$ menor que $\min(|I|,|J|)$ y suficientemente pequeño para que el lema de recorte dé, con $\varepsilon=1/8$, subintervalos
$$I'\subset I,\qquad J'\subset J,\qquad |I'|=|J'|=h,$$
tales que, poniendo $A=E\cap I'$ y $B=(-F)\cap J'$,
$$m(A)\ \ge\ \tfrac34 h,\qquad m(B)\ \ge\ \tfrac34 h .$$`,
    r`**El corte forzoso.** Sean $c_{I'}$ y $c_{J'}$ los centros de $I'$ y $J'$, y sea $z$ cualquier número con
$$\big|z-(c_{I'}-c_{J'})\big|\ <\ \frac{h}{2}=:\delta .$$
El conjunto $z+B$ está contenido en el intervalo $z+J'$, de longitud $h$ y centro $z+c_{J'}$, que dista de $c_{I'}$ menos de $\delta$. Por tanto $I'\cup(z+J')$ está contenido en un intervalo de longitud $<h+\delta$.

Si fuera $A\cap(z+B)=\emptyset$, la aditividad y la invariancia por traslación darían
$$\tfrac34h+\tfrac34h\ \le\ m(A)+m(z+B)=m\big(A\cup(z+B)\big)\ \le\ h+\delta=\tfrac32h ,$$
es decir $\tfrac32h\le\tfrac32h$ sin margen; y como la contención en el intervalo de longitud $h+\delta$ es **estricta** en cuanto $z$ no esté en el extremo, la desigualdad es incompatible. Con $\delta<h/2$ estricto se obtiene $\tfrac32h\le h+\delta<\tfrac32h$: contradicción.`,
    r`**Conclusión.** Para todo $z$ con $|z-(c_{I'}-c_{J'})|<\delta$ existe $e\in A\cap(z+B)$, es decir $e\in E$ y $e=z+b$ con $b\in-F$. Entonces $-b\in F$ y
$$z=e-b=e+(-b)\ \in\ E+F .$$
Por tanto $E+F$ contiene el intervalo abierto de centro $c_{I'}-c_{J'}$ y radio $\delta=h/2$. $\blacksquare$`,
    r`*Observación.* El Ejercicio 29 es el caso particular $F=-E$: entonces $E+F$ es el conjunto diferencia y el intervalo sale centrado en el origen. Aquí, con dos conjuntos distintos, el intervalo aparece centrado donde lo dicten las posiciones de las dos "concentraciones", que es lo natural.

Compárese con el Ejercicio 20: allí $m(A)=m(B)=0$ y aun así $A+B$ contenía un intervalo. Medida positiva es suficiente, pero no necesaria.`
  ]
},
{
  n: 31, dif: 3, temas: ['no-medible', 's3'],
  titulo: 'No medibilidad vía el conjunto diferencia',
  enunciado: r`Escribe $x\sim y$ cuando $x-y\in\mathbb{Q}$, y sea $\mathcal{N}^*$ un conjunto con **un elemento de cada clase de equivalencia** de $\sim$ en todo $\mathbb{R}$. Prueba que $\mathcal{N}^*$ es no medible usando el resultado del Ejercicio 29.`,
  pista: r`Si $\mathcal{N}^*$ fuera medible, también lo serían sus trasladados $\mathcal{N}^*_n = \mathcal{N}^*+r_n$ con $\{r_n\}$ una enumeración de $\mathbb{Q}$. ¿Por qué eso implica $m(\mathcal{N}^*)>0$? ¿Puede el conjunto diferencia de $\mathcal{N}^*$ contener un intervalo alrededor del origen?`,
  esqueleto: [
    r`**Los trasladados racionales parten $\mathbb{R}$.** Sea $\mathcal{N}^*$ un conjunto con un representante de cada clase de $\sim$ (su existencia usa el axioma de elección) y sea $\lbrace r_n\rbrace$ una enumeración de $\mathbb{Q}$.

*Cubren:* dado $x\in\mathbb{R}$, sea $v\in\mathcal{N}^*$ el representante de su clase; entonces $x-v\in\mathbb{Q}$, digamos $x-v=r_n$, luego $x\in\mathcal{N}^*+r_n$.

*Disjuntos:* si $x\in(\mathcal{N}^*+r_n)\cap(\mathcal{N}^*+r_m)$, entonces $x-r_n,\,x-r_m\in\mathcal{N}^*$ y su diferencia $r_m-r_n$ es racional, luego son equivalentes; al haber un solo representante por clase, $x-r_n=x-r_m$ y $r_n=r_m$.`,
    r`**Suposición.** Supongamos que $\mathcal{N}^*$ es medible. Entonces cada trasladado $\mathcal{N}^*+r_n$ es medible con la misma medida (invariancia por traslación).`,
    r`**No puede ser nulo.** Por el primer paso y la aditividad numerable,
$$\infty=m(\mathbb{R})=m\Big(\bigsqcup_{n\ge1}(\mathcal{N}^*+r_n)\Big)=\sum_{n\ge1}m(\mathcal{N}^*).$$
Si $m(\mathcal{N}^*)=0$ la suma sería $0\ne\infty$. Luego $m(\mathcal{N}^*)>0$.`,
    r`**Steinhaus.** Al ser $\mathcal{N}^*$ medible con medida positiva, el Ejercicio 29 dice que su conjunto diferencia
$$D=\lbrace x-y : x,y\in\mathcal{N}^*\rbrace$$
contiene un intervalo abierto $(-\delta,\delta)$ con $\delta>0$. Todo intervalo abierto no degenerado contiene racionales distintos de $0$; sea $q\in\mathbb{Q}\cap(-\delta,\delta)$ con $q\ne0$. Entonces $q\in D$.`,
    r`**Contradicción.** $q\in D$ significa $q=x-y$ con $x,y\in\mathcal{N}^*$. Como $q\ne0$, se tiene $x\ne y$; y como $q\in\mathbb{Q}$, se tiene $x\sim y$, o sea, $x$ e $y$ son de la misma clase. Pero $\mathcal{N}^*$ contiene exactamente un representante por clase, luego $x=y$. Absurdo.

Por tanto $\mathcal{N}^*$ **no es medible**. $\blacksquare$`,
    r`*Observación.* Hay dos rutas clásicas a la no medibilidad de un conjunto de Vitali: la del texto, que encaja infinitos trasladados disjuntos de igual medida dentro de un conjunto acotado y llega a $\sum_{k}c\le M$ con $c>0$; y esta, vía Steinhaus. La segunda es más corta pero se apoya en el Ejercicio 29, que a su vez usa el Ejercicio 28; la primera es autocontenida. Nótese que esta versión funciona con representantes de **todo $\mathbb{R}$**, no solo de $[0,1]$, precisamente porque no necesita acotación.`
  ]
},
{
  n: 32, dif: 3, temas: ['no-medible', 's3'],
  titulo: 'Todo conjunto gordo contiene uno no medible',
  enunciado: r`Sea $\mathcal{N}$ el conjunto no medible de $I=[0,1]$ construido al final de §3.
  **(a)** Prueba que si $E\subset\mathcal{N}$ es medible, entonces $m(E)=0$.
  **(b)** Si $G\subset\mathbb{R}$ tiene $m_*(G)>0$, prueba que **algún subconjunto de $G$ es no medible**.`,
  pista: r`Para (a), usa los trasladados de $E$ por los racionales.`,
  esqueleto: [
    r`**(a) Preparativos.** Sea $\mathcal{N}\subset I=[0,1]$ el conjunto de Vitali del texto (un representante por clase de $\mathbb{R}/\mathbb{Q}$ dentro de $[0,1]$) y sea $\lbrace r_k\rbrace$ una enumeración de $\mathbb{Q}\cap[-1,1]$. Sea $E\subset\mathcal{N}$ **medible**.`,
    r`**Los trasladados de $E$ son disjuntos y viven en una caja.** Los $\mathcal{N}+r_k$ son disjuntos dos a dos (mismo argumento que en el Ejercicio 31: un solo representante por clase). Como $E\subset\mathcal{N}$, también $E+r_k\subset\mathcal{N}+r_k$, luego los $E+r_k$ son disjuntos.

Y como $E\subset[0,1]$ y $r_k\in[-1,1]$, se tiene $E+r_k\subset[-1,2]$ para todo $k$.`,
    r`**Conclusión de (a).** Por aditividad numerable, invariancia por traslación y monotonía,
$$\sum_{k\ge1}m(E)=\sum_{k\ge1}m(E+r_k)=m\Big(\bigsqcup_{k}(E+r_k)\Big)\ \le\ m([-1,2])=3 .$$
El lado izquierdo es una serie de **infinitos términos todos iguales** a $m(E)\ge0$: converge (a algo $\le3$) si y solo si $m(E)=0$.

Luego todo subconjunto medible de $\mathcal{N}$ tiene medida $0$. $\blacksquare$ (a)`,
    r`**(b) Trocear un conjunto cualquiera.** Sea $G\subset\mathbb{R}$ con $m_*(G)>0$. Tomando ahora $\lbrace r_k\rbrace$ una enumeración de **todo** $\mathbb{Q}$, los conjuntos $\mathcal{N}_k=\mathcal{N}+r_k$ son disjuntos y cubren $\mathbb{R}$, luego
$$G=\bigsqcup_{k\ge1}\big(G\cap\mathcal{N}_k\big).$$`,
    r`**Conclusión de (b).** Supón que **todos** los $G\cap\mathcal{N}_k$ fueran medibles. Entonces $(G\cap\mathcal{N}_k)-r_k$ sería un subconjunto medible de $\mathcal{N}$, luego de medida $0$ por (a), y por invariancia por traslación $m(G\cap\mathcal{N}_k)=0$ para todo $k$. Por subaditividad numerable,
$$m_*(G)\ \le\ \sum_{k\ge1}m_*(G\cap\mathcal{N}_k)=0 ,$$
contra la hipótesis $m_*(G)>0$.

Luego algún $G\cap\mathcal{N}_k$ es **no medible**, y es un subconjunto de $G$. $\blacksquare$ (b)`,
    r`*Observación.* El apartado (b) es una de las afirmaciones más fuertes del capítulo: **no existe ningún conjunto de medida positiva cuyos subconjuntos sean todos medibles.** Dicho de otro modo, la patología de Vitali no está localizada en un rincón exótico de la recta, sino en todas partes donde haya medida. Se usa en los Ejercicios 21, 33 y 35.`
  ]
},
{
  n: 33, dif: 3, temas: ['no-medible', 'aditividad', 's3'],
  titulo: 'La medida exterior no es aditiva',
  enunciado: r`Sea $\mathcal{N}$ el conjunto no medible del texto. Prueba que $\mathcal{N}^c = I\smallsetminus\mathcal{N}$ satisface $m_*(\mathcal{N}^c) = 1$, y concluye que con $E_1=\mathcal{N}$ y $E_2=\mathcal{N}^c$ se tiene
  $$m_*(E_1)+m_*(E_2) \neq m_*(E_1\cup E_2),$$
  aunque $E_1$ y $E_2$ son **disjuntos**.`,
  pista: r`Para probar $m_*(\mathcal{N}^c)=1$, razona por contradicción y toma un conjunto medible $U$ con $U\subset I$, $\mathcal{N}^c\subset U$ y $m_*(U) < 1-\varepsilon$.`,
  esqueleto: [
    r`**$\mathcal{N}$ no es nulo.** Si $m_*(\mathcal{N})=0$, la completitud de la medida de Lebesgue haría medible a $\mathcal{N}$, contra lo probado en §3. Luego $m_*(\mathcal{N})>0$.`,
    r`**Suposición.** Escribamos $I=[0,1]$ y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$. Supongamos, por reducción al absurdo, que $m_*(\mathcal{N}^{c})<1$.`,
    r`**Envolver el complemento en un medible pequeño.** Por la [[obs-3|Observación 3]] existe un abierto $\mathcal{O}\supset\mathcal{N}^{c}$ con
$$m(\mathcal{O})\le m_*(\mathcal{N}^{c})+\varepsilon<1$$
sin más que tomar $\varepsilon<1-m_*(\mathcal{N}^{c})$. Sea $U=\mathcal{O}\cap I$: es medible, contiene a $\mathcal{N}^{c}$ (que ya estaba en $I$), está contenido en $I$ y $m(U)\le m(\mathcal{O})<1$.`,
    r`**Aparece un trozo gordo dentro de $\mathcal{N}$.** El conjunto $I\smallsetminus U$ es medible y
$$m(I\smallsetminus U)=m(I)-m(U)=1-m(U)>0 .$$
Además, de $\mathcal{N}^{c}\subset U$ se sigue $I\smallsetminus U\subset I\smallsetminus\mathcal{N}^{c}=\mathcal{N}$.

Es decir, $I\smallsetminus U$ es un subconjunto **medible de $\mathcal{N}$ con medida positiva**, lo que contradice el Ejercicio 32(a).`,
    r`**Por tanto $m_*(\mathcal{N}^{c})=1$.** La suposición era falsa, luego $m_*(\mathcal{N}^{c})\ge1$; y como $\mathcal{N}^{c}\subset I$, la monotonía da $m_*(\mathcal{N}^{c})\le1$. Ambas juntas: $m_*(\mathcal{N}^{c})=1$.`,
    r`**La subaditividad es estricta.** Con $E_1=\mathcal{N}$ y $E_2=\mathcal{N}^{c}$, que son **disjuntos** y cuya unión es $I$:
$$m_*(E_1)+m_*(E_2)=m_*(\mathcal{N})+1\ >\ 1\ =\ m_*(I)=m_*(E_1\cup E_2),$$
donde la desigualdad estricta usa $m_*(\mathcal{N})>0$ del primer paso. $\blacksquare$`,
    r`*Observación.* Este ejercicio es el contrapunto exacto del capítulo: la medida exterior está definida para **todos** los conjuntos, pero a cambio solo es subaditiva, y la desigualdad puede ser estricta incluso para conjuntos disjuntos. Restringirse a los medibles es precisamente lo que restaura la aditividad numerable. Nótese además la anomalía: $\mathcal{N}$ y su complemento en $[0,1]$ tienen ambos medida exterior... y la de $\mathcal{N}^{c}$ es $1$, la máxima posible, pese a que le falta $\mathcal{N}$ entero.`
  ]
},
{
  n: 34, dif: 3, temas: ['cantor', 'homeomorfismo', 's1'],
  titulo: 'Un homeomorfismo entre dos conjuntos de Cantor',
  enunciado: r`Sean $\mathcal{C}_1$ y $\mathcal{C}_2$ dos conjuntos de Cantor cualesquiera (construidos como en el Ejercicio 3). Prueba que existe $F:[0,1]\to[0,1]$ con:
  **(i)** $F$ continua y biyectiva; **(ii)** $F$ monótona creciente; **(iii)** $F$ aplica $\mathcal{C}_1$ **sobre** $\mathcal{C}_2$.`,
  pista: r`Copia la construcción de la función de Cantor–Lebesgue estándar.`,
  esqueleto: [
    r`**Estructura común.** Ambos conjuntos se construyen por el mismo árbol binario: en la etapa $k$, $\mathcal{C}_1$ consta de $2^{k}$ intervalos cerrados y $\mathcal{C}_2$ también, ordenados de izquierda a derecha e indexados por las cadenas $\sigma\in\lbrace0,1\rbrace^{k}$ (bit $j$ = ir al hijo izquierdo o derecho en el paso $j$). Escribamos $I_\sigma$ para los de $\mathcal{C}_1$ y $J_\sigma$ para los de $\mathcal{C}_2$. Solo cambian las longitudes: $|I_\sigma|\to0$ y $|J_\sigma|\to0$ uniformemente en $\sigma$ al crecer $k$.`,
    r`**Definición en los huecos.** El complemento de $\mathcal{C}_1$ en $[0,1]$ es la unión numerable disjunta de los huecos borrados, y la indexación empareja el hueco central de $I_\sigma$ con el hueco central de $J_\sigma$. Define $F$ sobre el hueco de $I_\sigma$ como la única aplicación **afín creciente** sobre el hueco de $J_\sigma$ (extremo izquierdo a extremo izquierdo).

Esto define $F$ en $[0,1]\smallsetminus\mathcal{C}_1$, que es denso. No hay conflicto entre etapas: una vez borrado, un hueco no se vuelve a tocar, así que cada punto del complemento recibe una sola definición.`,
    r`**Definición sobre $\mathcal{C}_1$.** Para $x\in\mathcal{C}_1$ sea $\sigma_k(x)$ la cadena de longitud $k$ con $x\in I_{\sigma_k(x)}$. Los intervalos $J_{\sigma_k(x)}$ son cerrados, encajados y con longitudes $\to0$, luego por el principio de encaje su intersección es exactamente un punto; define $F(x)$ como ese punto. Por construcción $F(x)\in\mathcal{C}_2$.`,
    r`**(ii) Monotonía.** La indexación respeta el orden en ambos conjuntos: el hijo $0$ está siempre a la izquierda del hijo $1$, luego $\sigma<\tau$ en orden lexicográfico si y solo si $I_\sigma$ está a la izquierda de $I_\tau$, y lo mismo para los $J$. Como cada trozo afín es creciente y las definiciones en los huecos y en $\mathcal{C}_1$ son compatibles con ese orden, $F$ es **estrictamente creciente** en $[0,1]$: dos puntos distintos se separan en alguna etapa $k$, y sus imágenes caen en intervalos $J$ distintos y ordenados igual.`,
    r`**(iii) Sobre $\mathcal{C}_1\to\mathcal{C}_2$.** Dado $y\in\mathcal{C}_2$, su cadena $\sigma_k(y)$ determina, por el mismo encaje en $\mathcal{C}_1$, un punto $x$ con $F(x)=y$. Luego $F(\mathcal{C}_1)=\mathcal{C}_2$. Y $F$ manda los huecos de $\mathcal{C}_1$ biyectivamente sobre los de $\mathcal{C}_2$.`,
    r`**(i) Continuidad y biyectividad.** $F$ es estrictamente creciente, luego inyectiva. Su imagen contiene $\mathcal{C}_2$ y todos los huecos de $\mathcal{C}_2$, es decir, todo $[0,1]$: es sobreyectiva. Una función **monótona** cuya imagen es un intervalo no puede tener saltos, luego $F$ es continua. Siendo continua y biyectiva de un compacto en un Hausdorff, es un homeomorfismo. $\blacksquare$`,
    r`*Observación.* Todos los conjuntos de Cantor son homeomorfos entre sí —de hecho, homeomorfos a $\lbrace0,1\rbrace^{\mathbb{N}}$—, con independencia de su medida. Por eso un homeomorfismo puede llevar un Cantor de medida $0$ sobre uno de medida positiva: la topología no ve la medida. El Ejercicio 35 explota exactamente esa brecha.`
  ]
},
{
  n: 35, dif: 4, temas: ['no-medible', 'borel', 's4'],
  titulo: 'Composición no medible y un medible que no es boreliano',
  enunciado: r`Da un ejemplo de una función medible $f$ y una función continua $\Phi$ tales que $f\circ\Phi$ **no** sea medible. Usa la construcción para probar que **existe un conjunto medible Lebesgue que no es boreliano**.`,
  pista: r`Sea $\Phi:\mathcal{C}_1\to\mathcal{C}_2$ como en el Ejercicio 34, con $m(\mathcal{C}_1)>0$ y $m(\mathcal{C}_2)=0$. Sea $\mathcal{N}\subset\mathcal{C}_1$ no medible y toma $f = \chi_{\Phi(\mathcal{N})}$.`,
  esqueleto: [
    r`**Las piezas.** Sea $\mathcal{C}_1$ un conjunto tipo Cantor con $m(\mathcal{C}_1)>0$ (Ejercicio 4) y $\mathcal{C}_2=\mathcal{C}$ el Cantor estándar, con $m(\mathcal{C}_2)=0$. Por el Ejercicio 34 existe un homeomorfismo creciente $\Phi:[0,1]\to[0,1]$ con
$$\Phi(\mathcal{C}_1)=\mathcal{C}_2 .$$`,
    r`**Un no medible dentro de $\mathcal{C}_1$.** Como $m(\mathcal{C}_1)>0$, el Ejercicio 32(b) proporciona un conjunto $\mathcal{N}\subset\mathcal{C}_1$ **no medible**.`,
    r`**Su imagen sí es medible.** $\Phi(\mathcal{N})\subset\Phi(\mathcal{C}_1)=\mathcal{C}_2$ y $m(\mathcal{C}_2)=0$, luego por monotonía $m_*(\Phi(\mathcal{N}))=0$ y, por **completitud**, $\Phi(\mathcal{N})$ es medible con medida $0$.

(Obsérvese lo que acaba de ocurrir: un homeomorfismo ha convertido un conjunto no medible en uno medible.)`,
    r`**La composición falla.** Sea $f=\chi_{\Phi(\mathcal{N})}$, medible por ser la característica de un medible. Entonces, usando que $\Phi$ es **inyectiva**,
$$(f\circ\Phi)^{-1}(\lbrace1\rbrace)=\lbrace x:\Phi(x)\in\Phi(\mathcal{N})\rbrace=\Phi^{-1}\big(\Phi(\mathcal{N})\big)=\mathcal{N},$$
que no es medible. Luego $f\circ\Phi$ **no es medible**, pese a que $f$ es medible y $\Phi$ continua. $\blacksquare$ (primera parte)`,
    r`**Un medible que no es boreliano.** Afirmamos que $\Phi(\mathcal{N})$ no es boreliano. Supongamos que lo fuera. La preimagen de un boreliano por una función **continua** es siempre boreliana, luego
$$\Phi^{-1}\big(\Phi(\mathcal{N})\big)=\mathcal{N}$$
sería boreliano y, en particular, medible Lebesgue. Contradicción.

Por tanto $\Phi(\mathcal{N})$ es medible Lebesgue (de medida $0$) y **no** boreliano. $\blacksquare$`,
    r`*Observación 1.* Esto prueba que la inclusión $\mathcal{B}\subsetneq\mathcal{L}$ entre la $\sigma$-álgebra de Borel y la de Lebesgue es **estricta**. La diferencia la crea exactamente la completitud: $\mathcal{L}$ contiene todos los subconjuntos de conjuntos nulos, y $\mathcal{B}$ no.

*Observación 2.* Un recuento de cardinales da otra demostración, no constructiva: $|\mathcal{B}|=2^{\aleph_0}$ mientras que $\mathcal{L}$ contiene todos los subconjuntos de $\mathcal{C}$, que son $2^{2^{\aleph_0}}$. Pero no exhibe ningún ejemplo.

*Observación 3.* La regla que sí funciona es: si $f$ es **boreliana** y $g$ medible Lebesgue, entonces $f\circ g$ es medible. El orden importa.`
  ]
},
{
  n: 36, dif: 4, temas: ['ctp', 'cantor', 's4'],
  titulo: 'Una función discontinua en todo punto, la cambies como la cambies',
  enunciado: r`Este ejercicio da una función medible $f$ en $[0,1]$ tal que **toda** función $g$ equivalente a $f$ (es decir, $g=f$ salvo en un conjunto nulo) es discontinua en **todo** punto.
  **(a)** Construye un medible $E\subset[0,1]$ tal que para todo subintervalo abierto no vacío $I\subset[0,1]$, **ambos** conjuntos $E\cap I$ y $E^c\cap I$ tengan medida positiva.
  **(b)** Prueba que $f = \chi_E$ tiene la propiedad enunciada.`,
  pista: r`Para (a), toma un conjunto tipo Cantor de medida positiva y, dentro de cada intervalo omitido en el primer paso de su construcción, mete otro conjunto tipo Cantor. Repite indefinidamente.`,
  esqueleto: [
    r`**(a) La construcción.** Sea $K_1\subset[0,1]$ un conjunto tipo Cantor de medida positiva e interior vacío (Ejercicio 4). Su complemento en $[0,1]$ es una unión numerable de intervalos abiertos disjuntos. Dentro de **cada** uno de ellos coloca otro conjunto tipo Cantor de medida positiva (reescalando la construcción del Ejercicio 4 al intervalo), y sea $K_2$ la unión de todos ellos. Repite indefinidamente: $K_{n+1}$ vive en los huecos que deja $K_1\cup\cdots\cup K_n$, y cada componente aporta medida positiva. Define
$$E=K_1\cup K_3\cup K_5\cup\cdots=\bigcup_{n \text{ impar}}K_n ,$$
medible por ser unión numerable de cerrados.`,
    r`**(a) Densidad por los dos lados.** Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Como cada $K_n$ tiene interior vacío y los huecos de cada etapa se hacen arbitrariamente pequeños y quedan densos, $I$ contiene por completo algún hueco $H$ de alguna etapa $n$.

Dentro de $H$ la construcción coloca un Cantor gordo de la etapa $n+1$ y, en los huecos de este, otro de la etapa $n+2$. De los índices $n+1$ y $n+2$, uno es impar y el otro par. Por tanto:
$$m(E\cap I)\ \ge\ m(K_{\text{impar}}\cap H)>0,\qquad m(E^{c}\cap I)\ \ge\ m(K_{\text{par}}\cap H)>0 .$$
Esto es (a). $\blacksquare$`,
    r`**(b) Un nulo no se traga un conjunto de medida positiva.** Sea $f=\chi_E$ y sea $g$ cualquier función con $g=f$ salvo en un conjunto $Z$ con $m(Z)=0$. Si $S$ es medible con $m(S)>0$, entonces
$$m(S\smallsetminus Z)\ \ge\ m(S)-m(Z)=m(S)>0 ,$$
luego $S\smallsetminus Z\ne\emptyset$: en $S$ hay puntos donde $g$ coincide con $f$.`,
    r`**(b) Oscilación en todo punto.** Sea $x\in[0,1]$ y sea $I$ cualquier entorno abierto de $x$ dentro de $[0,1]$. Por (a), $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$. Aplicando el paso anterior con $S=E\cap I$ y con $S=E^{c}\cap I$ se obtienen puntos $p,q\in I$ con
$$g(p)=f(p)=1,\qquad g(q)=f(q)=0 .$$`,
    r`Por tanto, para todo $\delta>0$,
$$\sup_{|y-x|,|z-x|<\delta}|g(y)-g(z)|\ \ge\ |g(p)-g(q)|=1 ,$$
luego $\operatorname{osc}(g,x)\ge1>0$. Como una función es continua en $x$ si y solo si su oscilación allí es nula (Problema 4), $g$ es **discontinua en $x$**. Y $x$ era arbitrario. $\blacksquare$`,
    r`*Observación.* Compárese la escala de los enunciados. El Ejercicio 22 exhibe una función ($\chi_{[0,1]}$) que no es igual en c.t.p. a ninguna continua, pero que sí es igual en c.t.p. a una función continua **en casi todo punto**. Aquí, en cambio, ninguna modificación en un conjunto nulo consigue arreglar ni un solo punto: la clase de equivalencia entera de $\chi_E$ está formada por funciones discontinuas en todas partes.

Y sin embargo $\chi_E$ es medible y, por el Ejercicio 18, límite en casi todo punto de funciones continuas. El apartado (a) reaparece como Problema 3.`
  ]
},
{
  n: 37, dif: 2, temas: ['medida-cero', 's3'],
  titulo: 'Una gráfica continua tiene medida cero',
  enunciado: r`Sea $\Gamma$ la curva $y = f(x)$ en $\mathbb{R}^2$, con $f$ continua. Prueba que $m(\Gamma) = 0$.`,
  pista: r`Recubre $\Gamma$ por rectángulos, usando la continuidad **uniforme** de $f$.`,
  esqueleto: [
    r`**Reducción a un compacto.** $\mathbb{R}=\bigcup_{n\in\mathbb{Z}}[n,n+1]$, luego
$$\Gamma=\bigcup_{n\in\mathbb{Z}}\Gamma_n,\qquad \Gamma_n=\lbrace(x,f(x)) : x\in[n,n+1]\rbrace .$$
Es una unión **numerable**, así que por subaditividad basta probar $m(\Gamma_n)=0$ para cada $n$. Trabajemos en un compacto genérico $[a,b]$.`,
    r`**Continuidad uniforme.** $f$ es continua en el compacto $[a,b]$, luego uniformemente continua (Heine–Cantor): dado $\varepsilon>0$ existe $\delta>0$ tal que
$$|x-x'|<\delta\ \Longrightarrow\ |f(x)-f(x')|<\varepsilon ,$$
con un **mismo** $\delta$ válido en todo el intervalo. Esa uniformidad es lo que permite que todos los rectángulos del recubrimiento tengan la misma altura.`,
    r`**Recubrimiento.** Sea $N$ un entero con $(b-a)/N<\delta$ y $x_k=a+k\frac{b-a}{N}$ para $k=0,\dots,N$. Sobre cada $[x_{k-1},x_k]$, de longitud $<\delta$, todos los valores de $f$ distan menos de $\varepsilon$ de $f(x_{k-1})$, luego el trozo de gráfica correspondiente está contenido en el rectángulo
$$R_k=[x_{k-1},x_k]\times\big[f(x_{k-1})-\varepsilon,\ f(x_{k-1})+\varepsilon\big],\qquad |R_k|=\frac{b-a}{N}\cdot2\varepsilon .$$`,
    r`**Conclusión.** Los $R_k$ recubren la gráfica sobre $[a,b]$, luego
$$m_*(\Gamma\cap([a,b]\times\mathbb{R}))\ \le\ \sum_{k=1}^{N}|R_k|=N\cdot\frac{b-a}{N}\cdot2\varepsilon=2\varepsilon(b-a).$$
Obsérvese que **$N$ se cancela**: no importa cuán fino haya que picar. Como $\varepsilon>0$ es arbitrario, la medida exterior es $0$; por completitud el conjunto es medible de medida $0$, y por la reducción inicial $m(\Gamma)=0$. $\blacksquare$`,
    r`*Observación.* La continuidad se usa solo para controlar la oscilación en cada trozo. El resultado es cierto para cualquier $f$ **medible** —la gráfica de una función medible es siempre nula en $\mathbb{R}^{2}$—, pero la demostración general requiere el teorema de Fubini (Cap. 2) o, alternativamente, el teorema de Lusin más este argumento.

Consecuencia útil: las gráficas no aportan medida, de modo que en $\mathbb{R}^{2}$ se pueden ignorar al calcular áreas, igual que se ignoran las fronteras de los rectángulos.`
  ]
},
{
  n: 38, dif: 2, temas: ['desigualdades', 's5'],
  titulo: 'Subaditividad de $t\\mapsto t^\\gamma$',
  enunciado: r`Prueba que $(a+b)^\gamma \ge a^\gamma + b^\gamma$ cuando $\gamma\ge 1$ y $a,b\ge 0$. Prueba también que la desigualdad se invierte cuando $0\le\gamma\le 1$.`,
  pista: r`Integra la desigualdad entre $(a+t)^{\gamma-1}$ y $t^{\gamma-1}$ desde $0$ hasta $b$.`,
  esqueleto: [
    r`**El ingrediente.** Para $s>0$, la función $s\mapsto s^{\gamma-1}$ es **creciente** si $\gamma\ge1$ (exponente $\ge0$) y **decreciente** si $0\le\gamma\le1$ (exponente $\le0$). Como $a+t\ge t$ para $a\ge0$, esto da respectivamente
$$(a+t)^{\gamma-1}\ \ge\ t^{\gamma-1}\qquad\text{o}\qquad (a+t)^{\gamma-1}\ \le\ t^{\gamma-1}.$$`,
    r`**Dos identidades del teorema fundamental del cálculo.** Sea $H(t)=(a+t)^{\gamma}$, de derivada $H'(t)=\gamma(a+t)^{\gamma-1}$. Entonces
$$(a+b)^{\gamma}-a^{\gamma}=H(b)-H(0)=\gamma\int_0^{b}(a+t)^{\gamma-1}\,dt ,$$
y tomando $a=0$,
$$b^{\gamma}=\gamma\int_0^{b}t^{\gamma-1}\,dt .$$
(Para $0<\gamma<1$ la segunda integral es impropia en $t=0$, pero converge porque $\gamma-1>-1$.)`,
    r`**Caso $\gamma\ge1$.** La integral respeta las desigualdades puntuales, luego
$$(a+b)^{\gamma}-a^{\gamma}=\gamma\int_0^{b}(a+t)^{\gamma-1}dt\ \ge\ \gamma\int_0^{b}t^{\gamma-1}dt=b^{\gamma},$$
es decir $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$. $\blacksquare$`,
    r`**Caso $0\le\gamma\le1$.** Con la desigualdad invertida del primer paso, el mismo cálculo da
$$(a+b)^{\gamma}-a^{\gamma}\ \le\ b^{\gamma}\quad\Longrightarrow\quad (a+b)^{\gamma}\le a^{\gamma}+b^{\gamma}. \qquad\blacksquare$$
(Los casos degenerados $a=0$ o $b=0$ son igualdades triviales, y $\gamma=1$ da igualdad siempre.)`,
    r`*Interpretación.* Para $\gamma\le1$ la función $t\mapsto t^{\gamma}$ es **subaditiva**; para $\gamma\ge1$, superaditiva. La razón de fondo es la convexidad: una función convexa que se anula en el origen es superaditiva, y una cóncava que se anula en el origen es subaditiva.

*Dónde se usa.* En §5, con $\gamma=1/d\le1$, para manipular expresiones del tipo $m(\cdot)^{1/d}$ en [[thm-5.1|Brunn–Minkowski]]. Y con $\gamma=d\ge1$ reaparece como la desigualdad de Bernoulli $(1+t)^{d}\ge1+dt$ en el Problema 5.`
  ]
},
{
  n: 39, dif: 3, temas: ['desigualdades', 'am-gm', 's5'],
  titulo: 'Media aritmética ≥ media geométrica',
  enunciado: r`Establece la desigualdad
  $$\frac{x_1+\cdots+x_d}{d} \ \ge\ (x_1\cdots x_d)^{1/d} \tag{10}$$
  para todo $x_j\ge 0$, mediante **inducción hacia atrás**:
  **(a)** La desigualdad es cierta cuando $d$ es potencia de $2$ ($d = 2^k$, $k\ge1$).
  **(b)** Si (10) vale para un entero $d\ge2$, entonces vale para $d-1$.`,
  pista: r`Para (a), si $k\ge2$ escribe $(x_1+\cdots+x_{2^k})/2^k$ como $(A+B)/2$ con $A = (x_1+\cdots+x_{2^{k-1}})/2^{k-1}$, y aplica el caso $d=2$. Para (b), aplica la desigualdad a $x_1=y_1,\dots,x_{d-1}=y_{d-1}$ y $x_d = (y_1+\cdots+y_{d-1})/(d-1)$.`,
  esqueleto: [
    r`**Caso base $d=2$.** Para $x_1,x_2\ge0$,
$$\frac{x_1+x_2}{2}-\sqrt{x_1x_2}=\frac{x_1-2\sqrt{x_1x_2}+x_2}{2}=\frac{\big(\sqrt{x_1}-\sqrt{x_2}\big)^{2}}{2}\ \ge\ 0 ,$$
con igualdad si y solo si $x_1=x_2$. Este caso es el motor de todo lo demás.`,
    r`**Duplicación: de $d$ a $2d$.** Supón (10) cierta para $d$. Dados $x_1,\dots,x_{2d}\ge0$, sean
$$A=\frac{x_1+\cdots+x_d}{d},\qquad B=\frac{x_{d+1}+\cdots+x_{2d}}{d}$$
las medias de las dos mitades; la media total es $(A+B)/2$. Usando el caso $d=2$ y luego la hipótesis de inducción en cada mitad (la raíz cuadrada es creciente, así que se pueden sustituir $A$ y $B$ por cotas inferiores):
$$\frac{A+B}{2}\ \ge\ \sqrt{AB}\ \ge\ \sqrt{(x_1\cdots x_d)^{1/d}\,(x_{d+1}\cdots x_{2d})^{1/d}}=(x_1\cdots x_{2d})^{1/(2d)} .$$`,
    r`**(a) Potencias de $2$.** Inducción sobre $k$: la base $k=1$ es el caso $d=2$, y el paso de $2^{k}$ a $2^{k+1}$ es la duplicación anterior. Luego (10) vale para todo $d=2^{k}$, $k\ge1$. $\blacksquare$ (a)`,
    r`**(b) Bajada de $d$ a $d-1$.** Supón (10) cierta para un $d\ge2$ y sean $y_1,\dots,y_{d-1}\ge0$. Pon
$$A=\frac{y_1+\cdots+y_{d-1}}{d-1}$$
y aplica (10) a los $d$ números $y_1,\dots,y_{d-1},A$. El miembro izquierdo se simplifica porque **añadir el propio promedio no cambia el promedio**:
$$\frac{y_1+\cdots+y_{d-1}+A}{d}=\frac{(d-1)A+A}{d}=A .$$
Luego (10) dice $A\ \ge\ (y_1\cdots y_{d-1}\,A)^{1/d}$.`,
    r`Si $A>0$, eleva a la $d$ y divide por $A$:
$$A^{d}\ \ge\ y_1\cdots y_{d-1}\,A\ \Longrightarrow\ A^{d-1}\ \ge\ y_1\cdots y_{d-1}\ \Longrightarrow\ A\ \ge\ (y_1\cdots y_{d-1})^{1/(d-1)},$$
que es (10) para $d-1$. Si $A=0$, todos los $y_i$ son nulos y (10) es trivial. $\blacksquare$ (b)`,
    r`**Cobertura de todos los $d$.** Dado $d\ge2$ cualquiera, elige $k$ con $2^{k}\ge d$. Por (a), (10) vale para $2^{k}$; aplicando (b) repetidamente $2^{k}-d$ veces se desciende hasta $d$. Como todo entero está por debajo de alguna potencia de $2$, (10) queda probada para todo $d\ge2$. $\blacksquare$`,
    r`*Observación.* Esta técnica —probar primero en una subsucesión y luego bajar— se llama **inducción de Cauchy** o inducción hacia atrás, y es la demostración original de Cauchy de la desigualdad AM–GM (1821).

La versión **ponderada**, $\lambda u+(1-\lambda)v\ge u^{\lambda}v^{1-\lambda}$, se obtiene más rápido por concavidad del logaritmo y es la que hace falta en el Problema 7.`
  ]
},
{
  n: 40, dif: 3, fuente: 'tao', temas: ['borel', 'gdelta', 'medida-cero', 's3'],
  titulo: 'Un medible es un boreliano más basura de medida nula',
  enunciado: r`*(Tao, pp. 34, ej. 1.2.9 — Ejercicio 4 del temario de la I1.)*

Sea $E\subset\mathbb{R}^d$. Prueba que las tres afirmaciones son **equivalentes**:
  **(a)** $E$ es medible Lebesgue.
  **(b)** $E = B\cup Z$ con $B$ boreliano —de hecho $F_\sigma$— y $Z$ nulo.
  **(c)** $E = B'\smallsetminus Z'$ con $B'$ boreliano —de hecho $G_\delta$— y $Z'$ nulo.
Deduce que todo medible difiere de un boreliano en un conjunto nulo, es decir, que existe $B$ boreliano con $m(E\,\triangle\,B)=0$.`,
  pista: r`La dirección difícil ya está hecha: es el [[cor-3.5|Corolario 3.5]]. Lo único que hay que añadir es despejar $E$ de cada una de sus dos afirmaciones. La dirección fácil solo usa que la σ-álgebra de Lebesgue contiene a los borelianos y a los nulos.`,
  esqueleto: [
    r`**Qué hay que probar, y qué ya está probado.** Escribe $\mathcal{B}$ por los borelianos y $\mathcal{L}$ por los medibles Lebesgue. Dos hechos del capítulo que se usan sin más:

- $\mathcal{B}\subset\mathcal{L}$: los abiertos son medibles ([[prop-3-1]]) y $\mathcal{L}$ es una σ-álgebra ([[prop-3-3]], [[prop-3-4]], [[prop-3-5]]), luego contiene a la σ-álgebra **más pequeña** que contiene a los abiertos, que es $\mathcal{B}$.
- Todo conjunto de medida exterior nula es medible ([[prop-3-2]]): la medida de Lebesgue es **completa**.

El esquema será $(b)\Rightarrow(a)$, $(c)\Rightarrow(a)$ —las dos triviales— y luego $(a)\Rightarrow(b)$, $(a)\Rightarrow(c)$ leyendo el Corolario 3.5.`,
    r`**$(b)\Rightarrow(a)$.** Si $E=B\cup Z$ con $B\in\mathcal{B}$ y $m_*(Z)=0$, entonces $B\in\mathcal{L}$ por el primer hecho y $Z\in\mathcal{L}$ por el segundo. Una unión de dos medibles es medible ([[prop-3-3]]), luego $E\in\mathcal{L}$.

**$(c)\Rightarrow(a)$.** Igual: $E=B'\smallsetminus Z'=B'\cap(Z')^c$, intersección de dos medibles ([[prop-3-4]], [[prop-3-5]]).

Nótese que en ninguna de las dos se ha usado nada de la estructura de $B$: da igual que sea $F_\sigma$, $G_\delta$ o cualquier otro boreliano.`,
    r`**$(a)\Rightarrow(b)$: la forma $F_\sigma$.** Sea $E$ medible. El [[cor-3.5|Corolario 3.5(ii)]] da un $F_\sigma$
$$F=\bigcup_{n\ge1}F_n\subset E,\qquad F_n \text{ cerrado},\qquad m(E\smallsetminus F)=0 .$$
Pon $B:=F$ y $Z:=E\smallsetminus F$. Como $F\subset E$,
$$B\cup Z=F\cup(E\smallsetminus F)=E ,$$
y $Z$ es nulo por construcción. Un $F_\sigma$ es unión numerable de cerrados, luego es boreliano.`,
    r`**$(a)\Rightarrow(c)$: la forma $G_\delta$.** El [[cor-3.5|Corolario 3.5(i)]] da un $G_\delta$
$$G=\bigcap_{n\ge1}\mathcal{O}_n\supset E,\qquad \mathcal{O}_n \text{ abierto},\qquad m(G\smallsetminus E)=0 .$$
Pon $B':=G$ y $Z':=G\smallsetminus E$. Como $E\subset G$,
$$B'\smallsetminus Z'=G\smallsetminus(G\smallsetminus E)=G\cap E=E ,$$
y $Z'$ es nulo. Con esto las tres afirmaciones son equivalentes. $\blacksquare$`,
    r`**La diferencia simétrica.** Con el $F$ de arriba, $F\subset E$, luego $F\smallsetminus E=\emptyset$ y
$$m(E\,\triangle\,F)=m(E\smallsetminus F)+m(F\smallsetminus E)=0+0=0 .$$
Con el $G$ sale lo mismo: $E\subset G$ da $E\smallsetminus G=\emptyset$ y $m(G\,\triangle\,E)=m(G\smallsetminus E)=0$.

Así que **todo medible tiene un boreliano a distancia cero**, y se puede elegir por dentro ($F_\sigma$) o por fuera ($G_\delta$), como convenga.`,
    r`**Lo que esto significa: $\mathcal{L}$ es la compleción de $\mathcal{B}$.** La equivalencia dice exactamente que
$$\mathcal{L}=\lbrace B\cup Z\ :\ B\in\mathcal{B},\ m_*(Z)=0\rbrace ,$$
es decir, que la σ-álgebra de Lebesgue se obtiene de la de Borel **añadiéndole todos los subconjuntos de conjuntos nulos** y cerrando por las operaciones. Ese proceso se llama *compleción*, y es la única diferencia entre las dos.

Consecuencia práctica en un examen: si hay que probar algo para todo medible y ya se sabe para los borelianos, basta comprobar que la propiedad no se estropea al añadir o quitar un conjunto nulo.`,
    r`**El recíproco es falso: hay medibles que no son borelianos.** Y no por poco.

*Argumento de cardinalidad.* Los borelianos se generan a partir de los abiertos en $\aleph_1$ pasos numerables, y sale $\#\mathcal{B}=2^{\aleph_0}$. En cambio el conjunto de Cantor $\mathcal{C}$ es nulo, luego **todos** sus subconjuntos son nulos y por tanto medibles: eso ya da $\#\mathcal{L}\ge 2^{2^{\aleph_0}}>2^{\aleph_0}$. Así que $\mathcal{B}\subsetneq\mathcal{L}$, y de hecho "casi todo" medible no es boreliano.

*Ejemplo explícito.* El Ejercicio 35 construye uno con la función de Cantor–Lebesgue.`,
    r`*Observación — por qué esto se pregunta.* Es la frase que hay que tener lista cuando aparece la palabra "boreliano" en un enunciado: **medible $=$ boreliano $+$ nulo**. Con ella:

- El Ejercicio 43 (imágenes por aplicaciones Lipschitz) parte un medible en $\sigma$-compacto más nulo, que es esta descomposición afinada.
- El Ejercicio 45(a) prueba que $f^{-1}(\text{boreliano})$ es boreliano para $f$ continua — y **no** el enunciado análogo con medibles, que es falso justo porque $\mathcal{L}\ne\mathcal{B}$ (Ejercicio 35 otra vez).
- La composición $f\circ\Phi$ con $f$ medible y $\Phi$ continua puede no ser medible; $\Phi\circ f$ sí lo es siempre. La asimetría vive entera en este ejercicio.`
  ]
},
{
  n: 41, dif: 4, fuente: 'tao', temas: ['medibilidad', 'gdelta', 'medida-cero', 's3'],
  titulo: 'Medibilidad de productos',
  enunciado: r`*(Tao, pp. 34, ej. 1.2.2 — Ejercicio 5 del temario de la I1.)*

Sean $E\subset\mathbb{R}^{d_1}$ y $F\subset\mathbb{R}^{d_2}$ **medibles**.
  **(a)** Prueba que $E\times F\subset\mathbb{R}^{d_1+d_2}$ es medible.
  **(b)** Prueba que $m(E\times F)=m(E)\,m(F)$, con el convenio $0\cdot\infty=0$.`,
  pista: r`Sube por una escalera: rectángulos $\to$ abiertos $\to$ el caso general. La pieza que hay que probar aparte, y donde está toda la dificultad, es esta: si $m_*(Z)=0$ entonces $m_*(Z\times A)=0$ **sea cual sea** $A$. Después, escribe $E$ y $F$ como $G_\delta$ menos un nulo con el [[cor-3.5|Corolario 3.5]].`,
  esqueleto: [
    r`**El plan.** Nada de esto se puede atacar de frente, porque la definición de medible pide comparar $E\times F$ con abiertos de $\mathbb{R}^{d_1+d_2}$ y no hay ninguna razón para que un abierto de allí sea un producto. La escalera es:

1. rectángulos: el volumen se multiplica **por definición**;
2. abiertos: por la descomposición diádica ([[thm-1.4]]);
3. **conjuntos nulos por cualquier cosa**: el paso caro;
4. el caso general, escribiendo $E$ y $F$ como $G_\delta$ menos un nulo.

Escribe $d=d_1+d_2$ e identifica $\mathbb{R}^{d}=\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$.`,
    r`**Paso 1 · Rectángulos.** Si $R_1=\prod_{i=1}^{d_1}[a_i,b_i]$ y $R_2=\prod_{j=1}^{d_2}[c_j,e_j]$, entonces
$$R_1\times R_2=\prod_{i=1}^{d_1}[a_i,b_i]\times\prod_{j=1}^{d_2}[c_j,e_j]$$
es un rectángulo cerrado de $\mathbb{R}^{d}$ y, directamente de [[def-rectangulo]],
$$|R_1\times R_2|=\prod_i(b_i-a_i)\prod_j(e_j-c_j)=|R_1|\,|R_2| .$$
No hay nada que probar aquí: es la definición de volumen. Lo mismo vale con rectángulos abiertos.`,
    r`**Paso 2 · Abiertos.** Sean $\mathcal{O}_1\subset\mathbb{R}^{d_1}$ y $\mathcal{O}_2\subset\mathbb{R}^{d_2}$ abiertos. Entonces $\mathcal{O}_1\times\mathcal{O}_2$ es **abierto** en $\mathbb{R}^{d}$ (producto de entornos), luego medible por [[prop-3-1]]. Para la medida, el [[thm-1.4|Teorema 1.4]] da descomposiciones casi disjuntas en cubos cerrados
$$\mathcal{O}_1=\bigcup_j Q_j,\qquad \mathcal{O}_2=\bigcup_k P_k ,$$
y entonces $\mathcal{O}_1\times\mathcal{O}_2=\bigcup_{j,k}Q_j\times P_k$, otra vez unión numerable **casi disjunta** de rectángulos (dos productos distintos tienen interiores disjuntos porque lo son en alguno de los dos factores).`,
    r`Por [[obs-5]] la medida se suma sobre uniones casi disjuntas numerables, y como todos los términos son $\ge0$ la serie doble se reordena libremente:
$$m(\mathcal{O}_1\times\mathcal{O}_2)=\sum_{j,k}|Q_j|\,|P_k|=\Big(\sum_j|Q_j|\Big)\Big(\sum_k|P_k|\Big)=m(\mathcal{O}_1)\,m(\mathcal{O}_2).$$
Este es el único sitio donde se usa el Teorema 1.4, y es lo que hace que "el producto se multiplica" sea cierto para abiertos y no solo para cajas.`,
    r`**Paso 3 · El lema del nulo (la pieza cara).** *Si $m_*(Z)=0$ con $Z\subset\mathbb{R}^{d_1}$, entonces $m_*(Z\times A)=0$ para **todo** $A\subset\mathbb{R}^{d_2}$.*

*Primero con $A$ acotado*, digamos $A\subset P$ con $P$ un cubo. Dado $\varepsilon>0$, cubre $Z\subset\bigcup_j Q_j$ con cubos de $\sum_j|Q_j|<\varepsilon$. Entonces $Z\times A\subset\bigcup_j (Q_j\times P)$ y por subaditividad ([[obs-2]]) más el Paso 1,
$$m_*(Z\times A)\le\sum_j|Q_j\times P|=|P|\sum_j|Q_j|<|P|\,\varepsilon .$$
Como $|P|$ está fijo y $\varepsilon$ es arbitrario, $m_*(Z\times A)=0$.`,
    r`*Ahora $A$ cualquiera.* Sea $P_k=[-k,k]^{d_2}$. Entonces
$$Z\times A=\bigcup_{k\ge1}\big(Z\times(A\cap P_k)\big),$$
unión **numerable** de conjuntos de medida exterior nula por el caso acotado. Otra vez [[obs-2]]:
$$m_*(Z\times A)\le\sum_k m_*\big(Z\times(A\cap P_k)\big)=0 .$$
Y por simetría, $m_*(A\times Z)=0$ si $m_*(Z)=0$. Por completitud ([[prop-3-2]]) estos conjuntos son medibles.

**Ojo:** el paso a $A$ no acotado es imprescindible y se olvida. Sin él no se cubren los casos $m(F)=\infty$, que son la mitad del apartado (b).`,
    r`**Paso 4 · (a) El caso general.** Por [[cor-3.5|Corolario 3.5(i)]] hay $G_\delta$ con
$$E=G_1\smallsetminus Z_1,\qquad F=G_2\smallsetminus Z_2,\qquad m(Z_1)=m(Z_2)=0 .$$
Un producto de $G_\delta$ es $G_\delta$: si $G_1=\bigcap_n\mathcal{O}_n$ y $G_2=\bigcap_n\mathcal{U}_n$, entonces $G_1\times G_2=\bigcap_n(\mathcal{O}_n\times\mathcal{U}_n)$, intersección numerable de abiertos. En particular es medible. Y se comprueba mirando coordenadas que
$$E\times F=(G_1\times G_2)\ \smallsetminus\ \Big[\big(Z_1\times\mathbb{R}^{d_2}\big)\cup\big(\mathbb{R}^{d_1}\times Z_2\big)\Big].$$`,
    r`En efecto: $(x,y)$ está en el lado derecho si y solo si $x\in G_1$, $y\in G_2$, $x\notin Z_1$ e $y\notin Z_2$, que es exactamente $x\in E$ e $y\in F$.

El corchete es nulo por el Paso 3 (dos conjuntos nulos, unión de dos), luego medible; y $G_1\times G_2$ es medible. Una diferencia de medibles es medible ([[prop-3-4]], [[prop-3-5]]):
$$\boxed{E\times F \text{ es medible.}}\qquad\blacksquare\ \text{(a)}$$`,
    r`**Paso 5 · (b) La fórmula, caso finito.** Supón $m(E),m(F)<\infty$. Hace falta una desigualdad auxiliar: *para todo $A\subset\mathbb{R}^{d_1}$ y todo abierto $\mathcal{U}\subset\mathbb{R}^{d_2}$,*
$$m_*(A\times\mathcal{U})\le m_*(A)\,m(\mathcal{U}).$$
Se prueba igual que el Paso 3: se cubre $A$ con cubos **abiertos** $Q_j$ de $\sum_j|Q_j|\le m_*(A)+\varepsilon$ (se puede, agrandando un poco cada cubo), cada $Q_j\times\mathcal{U}$ es abierto y por el Paso 2 mide $|Q_j|\,m(\mathcal{U})$, y se suma.

*Cota superior.* Por [[obs-3]] hay abiertos $\mathcal{O}_1\supset E$, $\mathcal{O}_2\supset F$ con $m(\mathcal{O}_i)\le m(\cdot)+\varepsilon$. Entonces
$$m(E\times F)\le m(\mathcal{O}_1\times\mathcal{O}_2)=m(\mathcal{O}_1)m(\mathcal{O}_2)\le(m(E)+\varepsilon)(m(F)+\varepsilon)\xrightarrow[\varepsilon\to0]{} m(E)m(F).$$`,
    r`*Cota inferior.* Como $E$ es medible y $m(E)<\infty$, se pueden elegir además $m(\mathcal{O}_1\smallsetminus E)<\varepsilon$ y $m(\mathcal{O}_2\smallsetminus F)<\varepsilon$ (definición de medible, [[def-medible]]). De la inclusión
$$\mathcal{O}_1\times\mathcal{O}_2\ \subset\ (E\times F)\ \cup\ \big((\mathcal{O}_1\smallsetminus E)\times\mathcal{O}_2\big)\ \cup\ \big(\mathcal{O}_1\times(\mathcal{O}_2\smallsetminus F)\big)$$
y de la desigualdad auxiliar aplicada a los dos últimos,
$$m(E)m(F)\ \le\ m(\mathcal{O}_1)m(\mathcal{O}_2)\ \le\ m(E\times F)+\varepsilon\,m(\mathcal{O}_2)+m(\mathcal{O}_1)\,\varepsilon .$$
Con $m(\mathcal{O}_1)\le m(E)+\varepsilon$ y $m(\mathcal{O}_2)\le m(F)+\varepsilon$ acotados, el error tiende a $0$ y queda $m(E)m(F)\le m(E\times F)$. Junto con la cota superior, **igualdad**.`,
    r`**Paso 6 · Los casos infinitos.** Ahora se ve por qué el convenio $0\cdot\infty=0$ no es un capricho.

- *$m(E)=0$ (o $m(F)=0$), el otro cualquiera.* El Paso 3 da directamente $m(E\times F)=0$, y el lado derecho es $0\cdot m(F)=0$ por convenio. **Coinciden.**
- *$m(E)>0$ y $m(F)=\infty$.* Sean $B_k=[-k,k]^{d_i}$. Elige $j$ con $m(E\cap B_j)>0$ —existe por [[cor-3.3|continuidad de la medida]], $m(E\cap B_j)\uparrow m(E)>0$— y observa que $m(F\cap B_k)\uparrow\infty$. Por monotonía y el caso finito,
$$m(E\times F)\ \ge\ m\big((E\cap B_j)\times(F\cap B_k)\big)=m(E\cap B_j)\,m(F\cap B_k)\xrightarrow[k\to\infty]{}\infty .$$
Luego $m(E\times F)=\infty=m(E)m(F)$. $\blacksquare$ (b)`,
    r`*Observación 1 — el recíproco es falso, y es una pregunta de Cierto o Falso perfecta.* Que $E\times F$ sea medible **no** implica que $E$ y $F$ lo sean:

- Si $F=\emptyset$, entonces $E\times F=\emptyset$ es medible sea $E$ lo que sea, incluido el conjunto de Vitali.
- Peor aún, sin conjuntos vacíos: con $\mathcal{N}\subset[0,1]$ el conjunto de Vitali ([[def-vitali]]), $\mathcal{N}\times\lbrace0\rbrace\subset\mathbb{R}^2$ está contenido en la recta $y=0$, que es nula, luego **es medible con medida $0$** — y su primer factor no es medible.

Moraleja: la medibilidad viaja hacia arriba en el producto, no hacia abajo.`,
    r`*Observación 2 — dónde se cae la gente.* En el Paso 3. Es tentador escribir "$m(Z\times A)=m(Z)\,m_*(A)=0\cdot m_*(A)=0$" y seguir; pero eso **usa la fórmula (b), que todavía no está probada**, y además $m_*(A)$ puede ser $\infty$, con lo que ni siquiera diría nada. El lema hay que probarlo a mano con recubrimientos, y por eso es el paso caro.

*Observación 3 — hacia el Capítulo 2.* Este ejercicio es el caso más simple del **Teorema de Fubini–Tonelli**: $m(E\times F)=m(E)m(F)$ es $\int\chi_{E\times F}=\int\chi_E\int\chi_F$. Allí se probará que las secciones de un medible de $\mathbb{R}^{d_1+d_2}$ son medibles para casi todo corte — y no para todos, otra vez por culpa de los conjuntos nulos.`
  ]
},
{
  n: 42, dif: 3, fuente: 'nikola', temas: ['medida', 'valor-intermedio', 'continuidad-medida', 's3'],
  titulo: 'Un punto que parte un medible en dos mitades iguales',
  enunciado: r`*(Ejercicio 6 del temario de la I1.)*

Sea $E\subset\mathbb{R}$ medible con $m(E)<\infty$. Prueba que existe $x\in\mathbb{R}$ tal que
$$m\big(E\cap(-\infty,x)\big)=m\big(E\cap(x,\infty)\big).$$`,
  pista: r`Mira la función $g(x)=m(E\cap(-\infty,x))$. No hace falta ningún teorema fino para su continuidad: acota $g(y)-g(x)$ por $y-x$ directamente. Después es Bolzano.`,
  esqueleto: [
    r`**La función que hay que estudiar.** Define
$$g:\mathbb{R}\to[0,\infty),\qquad g(x)=m\big(E\cap(-\infty,x)\big).$$
Está bien definida: $E\cap(-\infty,x)$ es medible (intersección de medibles) y $g(x)\le m(E)<\infty$. Todo el ejercicio es probar que $g$ es continua, calcular sus límites en $\pm\infty$ y aplicar el teorema del valor intermedio.

Si $m(E)=0$ cualquier $x$ sirve, así que se puede suponer $m(E)>0$ (aunque el argumento no lo necesita).`,
    r`**$g$ es creciente.** Si $x\le y$ entonces $(-\infty,x)\subset(-\infty,y)$, luego $E\cap(-\infty,x)\subset E\cap(-\infty,y)$ y por monotonía ([[obs-1]]) $g(x)\le g(y)$.`,
    r`**$g$ es $1$-Lipschitz — y aquí está el ejercicio.** Sean $x<y$. Los conjuntos $E\cap(-\infty,x)$ y $E\cap[x,y)$ son medibles y **disjuntos**, y su unión es $E\cap(-\infty,y)$. Por aditividad ([[thm-3.2]]) y como $m(E)<\infty$ se puede restar:
$$g(y)-g(x)=m\big(E\cap[x,y)\big)\ \le\ m\big([x,y)\big)=y-x .$$
Junto con lo anterior, para todos $x,y$:
$$|g(y)-g(x)|\le|y-x| .$$
Luego $g$ es **uniformemente continua**. (Nótese que la finitud de $m(E)$ se usa dos veces: para que $g$ tome valores finitos y para poder despejar la resta.)`,
    r`**Los límites en $\pm\infty$.** Aquí sí entra la continuidad de la medida, [[cor-3.3|Corolario 3.3]].

*En $+\infty$:* los conjuntos $E\cap(-\infty,n)$ **crecen** con unión $E$, luego por el Corolario 3.3(i)
$$\lim_{n\to\infty}g(n)=m(E).$$
*En $-\infty$:* los conjuntos $E\cap(-\infty,-n)$ **decrecen** con intersección $\emptyset$, y el primero tiene medida finita ($\le m(E)<\infty$), así que el Corolario 3.3(ii) se aplica y
$$\lim_{n\to\infty}g(-n)=m(\emptyset)=0 .$$
Como $g$ es creciente, los límites por sucesiones bastan: $\lim_{x\to-\infty}g(x)=0$ y $\lim_{x\to+\infty}g(x)=m(E)$.

**Ojo:** sin $m(E)<\infty$ el segundo límite no se puede concluir con 3.3(ii) — es exactamente la hipótesis que el Ejercicio 5 enseña a no olvidar.`,
    r`**La otra mitad, en términos de $g$.** Fijado $x$, los tres conjuntos
$$E\cap(-\infty,x),\qquad E\cap\lbrace x\rbrace,\qquad E\cap(x,\infty)$$
son medibles, disjuntos dos a dos y su unión es $E$. El de en medio está contenido en $\lbrace x\rbrace$, que es nulo. Por aditividad numerable ([[thm-3.2]]),
$$m(E)=g(x)+0+m\big(E\cap(x,\infty)\big)\ \Longrightarrow\ m\big(E\cap(x,\infty)\big)=m(E)-g(x).$$
(Este renglón es el que se salta todo el mundo, y es donde se usa que un punto mide cero.)`,
    r`**Bolzano.** Define
$$h(x)=m\big(E\cap(-\infty,x)\big)-m\big(E\cap(x,\infty)\big)=g(x)-\big(m(E)-g(x)\big)=2g(x)-m(E).$$
Es continua por serlo $g$, y por los límites del paso anterior
$$\lim_{x\to-\infty}h(x)=-m(E)\le 0,\qquad \lim_{x\to+\infty}h(x)=+m(E)\ge 0 .$$
Elige $a$ con $h(a)\le0$ y $b>a$ con $h(b)\ge0$. Por el teorema del valor intermedio aplicado a $h$ en $[a,b]$ existe $x\in[a,b]$ con $h(x)=0$, es decir
$$m\big(E\cap(-\infty,x)\big)=m\big(E\cap(x,\infty)\big)=\frac{m(E)}{2}. \qquad\blacksquare$$`,
    r`*Observación 1 — el punto no tiene por qué ser único ni estar en $E$.* Si $E=[0,1]\cup[2,3]$, el conjunto de puntos que sirven es todo $[1,2]$, y ninguno salvo los extremos está en $E$. En general el conjunto de soluciones es el intervalo cerrado $\lbrace x: g(x)=m(E)/2\rbrace$, que se reduce a un punto justo cuando $E$ tiene medida positiva en todo entorno de él.

*Observación 2 — se generaliza sin esfuerzo.* El mismo argumento con $g_\lambda(x)=g(x)-\lambda\,m(E)$ da, para cada $\lambda\in[0,1]$, un $x$ con $m(E\cap(-\infty,x))=\lambda\,m(E)$: la medida de un conjunto se puede cortar en **cualquier** proporción. Es el Ejercicio 27 del capítulo (valor intermedio para la medida) en su versión unidimensional.`,
    r`*Observación 3 — la familia de los tres.* La función $g$ de este ejercicio es la **función de distribución** de $E$: creciente, continua y acotada. Los otros dos ejercicios del profesor la rodean:

- el **Ejercicio 44** prueba que toda función creciente es medible — $g$ lo es, y sin usar nada de aquí;
- el **Ejercicio 45(b)** prueba que toda continua por la derecha es medible — y $F(x)=m(E\cap(-\infty,x])$, la variante con el corchete cerrado, es creciente y continua por la derecha aunque $E$ no sea de medida finita.

Si en la prueba sale un enunciado con "existe $x$ tal que la medida…", la respuesta casi siempre es *mira la función de distribución y aplica Bolzano*.`
  ]
},
{
  n: 43, dif: 4, fuente: 'nikola', temas: ['medibilidad', 'lipschitz', 'medida-cero', 's3'],
  titulo: 'Una aplicación localmente Lipschitz preserva la medibilidad',
  enunciado: r`*(Ejercicio 8 del temario de la I1.)*

Sea $T:\mathbb{R}^d\to\mathbb{R}^d$ **localmente Lipschitz**: para todo compacto $K\subset\mathbb{R}^d$ existe $M_K>0$ tal que
$$|Tx-Ty|\le M_K|x-y|\qquad\text{para todos } x,y\in K .$$
Prueba que $T(E)$ es medible para todo $E\subset\mathbb{R}^d$ medible.`,
  pista: r`Dos ingredientes y una descomposición. Los ingredientes: una aplicación Lipschitz sobre un compacto manda **nulos en nulos** (mira cómo crece el diámetro de un cubo), y una aplicación continua manda **compactos en compactos**. La descomposición: todo medible es unión numerable de compactos más un conjunto nulo, por el [[cor-3.5|Corolario 3.5(ii)]].`,
  esqueleto: [
    r`**Por qué esto no es obvio.** La **imagen** de un medible por una aplicación continua puede **no** ser medible: el Ejercicio 21 construye una función continua y creciente que manda un conjunto medible sobre un conjunto no medible, usando la función de Cantor–Lebesgue. La continuidad no basta porque puede **estirar** un conjunto nulo hasta convertirlo en uno de medida positiva —la escalera del diablo manda $\mathcal{C}$, que es nulo, sobre $[0,1]$— y dentro de un conjunto de medida positiva siempre vive un no medible (Ejercicio 32).

Ser Lipschitz prohíbe exactamente eso: controla cuánto se puede estirar.`,
    r`**Ingrediente 1 · Lipschitz sobre un compacto manda nulos en nulos.**

*Afirmación.* Si $K$ es compacto, $M=M_K$ la constante de $T$ en $K$, y $Z\subset K$ con $m(Z)=0$, entonces $m_*(T(Z))=0$.

*Prueba.* Dado $\varepsilon>0$, cubre $Z\subset\bigcup_j Q_j$ con cubos cerrados de lado $\ell_j$ y $\sum_j|Q_j|<\varepsilon$. Fija $j$ y toma $x,y\in Z\cap Q_j\subset K$. Como ambos están en $K$,
$$|Tx-Ty|\le M|x-y|\le M\,\operatorname{diam}(Q_j)=M\sqrt{d}\,\ell_j .$$`,
    r`Luego $T(Z\cap Q_j)$ tiene diámetro $\le M\sqrt d\,\ell_j$, y **todo conjunto de diámetro $\delta$ cabe en un cubo cerrado de lado $\delta$** (proyecta sobre cada eje: cada proyección es un conjunto de diámetro $\le\delta$, luego cabe en un intervalo de longitud $\delta$). Por monotonía,
$$m_*\big(T(Z\cap Q_j)\big)\le\big(M\sqrt d\,\ell_j\big)^{d}=\big(M\sqrt d\big)^{d}|Q_j| .$$
Sumando y usando subaditividad ([[obs-2]]) sobre $T(Z)=\bigcup_j T(Z\cap Q_j)$:
$$m_*\big(T(Z)\big)\ \le\ \big(M\sqrt d\big)^{d}\sum_j|Q_j|\ <\ \big(M\sqrt d\big)^{d}\,\varepsilon .$$
La constante $(M\sqrt d)^{d}$ **no depende de $\varepsilon$**, así que haciendo $\varepsilon\to0$ queda $m_*(T(Z))=0$. Por completitud ([[prop-3-2]]), $T(Z)$ es medible. $\square$`,
    r`**Ingrediente 2 · $T$ manda compactos en compactos.** Localmente Lipschitz implica continua: dado $x_0$, aplica la condición en $K=\overline{B_1(x_0)}$ y sale $|Tx-Tx_0|\le M_K|x-x_0|$ para $x$ cerca de $x_0$. La imagen continua de un compacto es compacta, luego **cerrada**, luego medible ([[prop-3-4]]).

Este es el paso que no necesita nada de teoría de la medida y que, sin embargo, es el que hace que la demostración funcione: los cerrados sí sabemos que son medibles.`,
    r`**La descomposición de $E$.** Sea $E$ medible. Por [[cor-3.5|Corolario 3.5(ii)]] hay un $F_\sigma$
$$F=\bigcup_{n\ge1}F_n\subset E,\qquad F_n\ \text{cerrado},\qquad Z:=E\smallsetminus F\ \text{ con } m(Z)=0 .$$
Cada cerrado se parte en compactos con las bolas $\overline{B_k}=\overline{B_k(0)}$:
$$F_n=\bigcup_{k\ge1}\big(F_n\cap\overline{B_k}\big),$$
y $F_n\cap\overline{B_k}$ es cerrado y acotado, luego **compacto**. Reindexando la familia numerable $\lbrace F_n\cap\overline{B_k}\rbrace_{n,k}$ como $\lbrace K_i\rbrace_{i\ge1}$,
$$E=\Big(\bigcup_{i\ge1}K_i\Big)\ \cup\ Z,\qquad K_i\ \text{compacto},\quad m(Z)=0 .$$
*Todo medible es un $\sigma$-compacto más un nulo*: esta frase vale su peso en oro.`,
    r`**Se junta todo.** La imagen de una unión es la unión de las imágenes —esto sí vale siempre, a diferencia de lo que pasa con intersecciones y complementos—, luego
$$T(E)=\Big(\bigcup_{i\ge1}T(K_i)\Big)\ \cup\ T(Z).$$
- Cada $T(K_i)$ es compacto por el Ingrediente 2, luego medible.
- Para $T(Z)$: parte $Z=\bigcup_k(Z\cap\overline{B_k})$. Cada $Z\cap\overline{B_k}$ es nulo y vive dentro del **compacto** $\overline{B_k}$, así que el Ingrediente 1 con $K=\overline{B_k}$ da $m\big(T(Z\cap\overline{B_k})\big)=0$. Entonces
$$T(Z)=\bigcup_k T\big(Z\cap\overline{B_k}\big)$$
es unión numerable de nulos, luego nulo ([[obs-2]]) y medible.`,
    r`Por tanto $T(E)$ es una **unión numerable de conjuntos medibles**, y por [[prop-3-3]] es medible. $\blacksquare$

De paso ha salido gratis un poco más: $m(T(E))\le\sum_i m(T(K_i))$, y si $T$ es globalmente Lipschitz con constante $M$, el Ingrediente 1 se aplica a cualquier conjunto y da
$$m_*\big(T(A)\big)\ \le\ \big(M\sqrt d\big)^{d}\,m_*(A)\qquad\text{para todo } A\subset\mathbb{R}^d .$$`,
    r`*Observación 1 — dónde se usa cada hipótesis.* Vale la pena tenerlo claro porque es lo que un corrector busca:

- **Lipschitz local** $\to$ nulos van a nulos. Sin esto se cae todo (Ejercicio 21).
- **Continuidad** (que se deduce de lo anterior) $\to$ compactos van a compactos, que es de donde salen los conjuntos medibles.
- **$E$ medible** $\to$ la descomposición $\sigma$-compacto $+$ nulo. Para $E$ arbitrario el enunciado es falso: $T=\mathrm{id}$ es Lipschitz y manda el conjunto de Vitali en sí mismo.`,
    r`*Observación 2 — el caso estrella.* Toda función $C^1$ es localmente Lipschitz: en un compacto convexo, el teorema del valor medio da $M_K=\sup_K\|DT\|$. En particular **toda aplicación $C^1$ de $\mathbb{R}^d$ en $\mathbb{R}^d$ preserva la medibilidad**, y toda transformación lineal invertible también (Ejercicio 8), donde además la medida se multiplica exactamente por $|\det L|$.

*Observación 3 — cuidado con el sentido de la flecha.* Este ejercicio habla de **imágenes**, $T(E)$. Para **preimágenes** la situación es la contraria: $T^{-1}(B)$ es boreliano para todo boreliano $B$ solo con que $T$ sea continua (Ejercicio 45(a)), pero $T^{-1}$ de un medible Lebesgue puede no ser medible. Las dos direcciones se comportan de forma distinta y confundirlas es el error clásico.`
  ]
},
{
  n: 44, dif: 1, fuente: 'nikola', temas: ['medibilidad', 'borel', 'monotonas', 's4'],
  titulo: 'Las funciones crecientes son medibles',
  enunciado: r`*(Ejercicio 13 del temario de la I1.)*

Prueba que toda función creciente $f:\mathbb{R}\to\mathbb{R}$ es medible. (*Creciente* en sentido amplio: $x\le y\Rightarrow f(x)\le f(y)$.)`,
  pista: r`No hace falta ningún teorema: mira qué forma tiene el conjunto $\lbrace f>a\rbrace$ y responde en una línea. La monotonía dice que si un punto está, todos los de su derecha también.`,
  esqueleto: [
    r`**Lo que hay que comprobar.** Por [[def-funcion-medible]] basta ver que $\lbrace x: f(x)>a\rbrace$ es medible para todo $a\in\mathbb{R}$ (una de las cuatro formas equivalentes de la definición; con $>$ el argumento sale más limpio que con $<$).`,
    r`**$\lbrace f>a\rbrace$ está cerrado hacia la derecha.** Sea $S_a=\lbrace x\in\mathbb{R}: f(x)>a\rbrace$. Si $x\in S_a$ e $y>x$, la monotonía da $f(y)\ge f(x)>a$, luego $y\in S_a$. Es decir:
$$x\in S_a,\ y\ge x\ \Longrightarrow\ y\in S_a .$$
Un subconjunto de $\mathbb{R}$ con esa propiedad se llama *hacia arriba*, y solo hay cuatro formas posibles.`,
    r`**Los cuatro casos.** Sea $c=\inf S_a\in[-\infty,+\infty]$.

- Si $S_a=\emptyset$: es medible.
- Si $c=-\infty$: entonces $S_a=\mathbb{R}$, porque todo real está a la derecha de algún elemento de $S_a$.
- Si $c\in\mathbb{R}$ y $c\in S_a$: entonces $S_a=[c,\infty)$.
- Si $c\in\mathbb{R}$ y $c\notin S_a$: entonces $S_a=(c,\infty)$.

En efecto, en los dos últimos casos $S_a$ contiene a todo $y>c$ (hay algún $x\in S_a$ con $x<y$ por definición de ínfimo, y se aplica el paso anterior) y no contiene ningún $y<c$.`,
    r`**Conclusión.** En los cuatro casos $S_a$ es un **intervalo**, luego un boreliano, luego medible. Como esto vale para todo $a\in\mathbb{R}$, $f$ es medible. $\blacksquare$

De hecho se ha probado algo más fuerte: $\lbrace f>a\rbrace$ es siempre **boreliano**, así que $f$ es *Borel-medible*, no solo Lebesgue-medible.`,
    r`*Observación 1 — Borel-medible es estrictamente mejor, y aquí se nota.* La Propiedad 1 de §4 tiene una asimetría famosa: si $f$ es medible y $\Phi$ continua, $\Phi\circ f$ es medible, pero $f\circ\Phi$ puede **no** serlo (Ejercicio 35). Con $f$ **Borel**-medible la composición $f\circ\Phi$ sí es medible para toda $\Phi$ medible, porque
$$(f\circ\Phi)^{-1}\big((a,\infty)\big)=\Phi^{-1}\big(f^{-1}((a,\infty))\big)=\Phi^{-1}(\text{boreliano}),$$
y la preimagen de un boreliano por una función medible es medible. Como las crecientes son Borel-medibles, **componer con una creciente nunca da problemas**.`,
    r`*Observación 2 — segunda demostración, la de los saltos.* Una función creciente solo puede tener discontinuidades de **salto**, y a cada punto de salto $x$ se le puede asociar un racional distinto dentro del intervalo $\big(f(x^-),f(x^+)\big)$, que es no vacío. Como los saltos tienen intervalos disjuntos, la asignación es inyectiva y el conjunto $D$ de discontinuidades es **numerable**, luego nulo.

Entonces $f$ coincide en casi todo punto con el límite puntual de las escalonadas $f_n(x)=f\big(2^{-n}\lfloor 2^n x\rfloor\big)$, que son medibles; por la Propiedad 5 el límite es medible y por la Propiedad 6 (completitud) $f$ también. Es más maquinaria para lo mismo, pero es exactamente la técnica del **Ejercicio 45(b)**, así que conviene haberla visto.`,
    r`*Observación 3 — el enunciado no depende de la monotonía estricta ni del signo.* Si $f$ es decreciente, aplica lo anterior a $-f$. Si $f:\mathbb{R}\to[-\infty,\infty]$ toma valores infinitos, el mismo argumento vale palabra por palabra. Y si $f$ es monótona solo en cada trozo de una partición numerable de $\mathbb{R}$, también: la unión numerable de medibles es medible.

*Por qué está en el temario.* Es el calentamiento del bloque (III) y el sitio donde se ve que la medibilidad es una condición **muy** débil: una función creciente puede ser discontinua en todos los racionales y sigue siendo medible sin esfuerzo.`
  ]
},
{
  n: 45, dif: 3, fuente: 'nikola', temas: ['borel', 'medibilidad', 's4'],
  titulo: 'Preimágenes de borelianos y funciones continuas por la derecha',
  enunciado: r`*(Ejercicio 14 del temario de la I1.)*

  **(a)** Sea $f:\mathbb{R}^n\to\mathbb{R}^m$ continua y $B\in\mathcal{B}(\mathbb{R}^m)$ un boreliano. Prueba que $f^{-1}(B)\in\mathcal{B}(\mathbb{R}^n)$.
  *(Sugerencia: considera $\mathcal{A}:=\lbrace E\subset\mathbb{R}^m : f^{-1}(E)\in\mathcal{B}(\mathbb{R}^n)\rbrace$ y muestra que $\mathcal{A}\supset\mathcal{B}(\mathbb{R}^m)$.)*

  **(b)** Sea $f:\mathbb{R}\to\mathbb{R}$ **continua por la derecha**: $\lim_{y\to x^+}f(y)=f(x)$ para todo $x\in\mathbb{R}$. Prueba que $f$ es medible.`,
  pista: r`(a) Es el **principio de la buena clase**: en vez de perseguir un boreliano cualquiera —que no se sabe cómo es—, se comprueba que la familia de los conjuntos que funcionan es una σ-álgebra y contiene a los abiertos. (b) Aproxima $x$ **por la derecha** con puntos diádicos: $x_n=2^{-n}\lceil 2^n x\rceil$.`,
  esqueleto: [
    r`**(a) El problema, y por qué el ataque directo no funciona.** $\mathcal{B}(\mathbb{R}^m)$ se define como la **σ-álgebra más pequeña que contiene a los abiertos**: sus elementos no tienen una descripción explícita, así que no se puede "tomar un boreliano $B$ y ver qué le pasa". Hay que darle la vuelta al problema.`,
    r`**La buena clase.** Define
$$\mathcal{A}:=\big\lbrace E\subset\mathbb{R}^m\ :\ f^{-1}(E)\in\mathcal{B}(\mathbb{R}^n)\big\rbrace .$$
La estrategia es probar que $\mathcal{A}$ es una σ-álgebra que contiene a los abiertos; como $\mathcal{B}(\mathbb{R}^m)$ es la **más pequeña** con esa propiedad, saldrá $\mathcal{B}(\mathbb{R}^m)\subset\mathcal{A}$, que es exactamente lo pedido.

Todo descansa en que la preimagen **conmuta con todas las operaciones de conjuntos**, cosa que la imagen directa no hace.`,
    r`**$\mathcal{A}$ es una σ-álgebra.**

- *Contiene el total:* $f^{-1}(\mathbb{R}^m)=\mathbb{R}^n$, que es abierto y por tanto boreliano. Luego $\mathbb{R}^m\in\mathcal{A}$.
- *Cerrada por complementos:* $f^{-1}(E^{c})=\big(f^{-1}(E)\big)^{c}$. Si $f^{-1}(E)$ es boreliano, su complemento también, porque $\mathcal{B}(\mathbb{R}^n)$ es una σ-álgebra. Luego $E\in\mathcal{A}\Rightarrow E^{c}\in\mathcal{A}$.
- *Cerrada por uniones numerables:* $f^{-1}\big(\bigcup_k E_k\big)=\bigcup_k f^{-1}(E_k)$. Unión numerable de borelianos es boreliano. Luego $E_k\in\mathcal{A}\ \forall k\Rightarrow\bigcup_k E_k\in\mathcal{A}$.

Las dos identidades de conjuntos se comprueban en un renglón mirando $x$: $x\in f^{-1}(E^c)\iff f(x)\notin E\iff x\notin f^{-1}(E)$, e igual con la unión.`,
    r`**$\mathcal{A}$ contiene a los abiertos.** Si $\mathcal{U}\subset\mathbb{R}^m$ es abierto, la continuidad de $f$ dice precisamente que $f^{-1}(\mathcal{U})$ es abierto en $\mathbb{R}^n$, luego boreliano, luego $\mathcal{U}\in\mathcal{A}$.

**Conclusión de (a).** $\mathcal{A}$ es una σ-álgebra que contiene a los abiertos de $\mathbb{R}^m$; por minimalidad de $\mathcal{B}(\mathbb{R}^m)$,
$$\mathcal{B}(\mathbb{R}^m)\subset\mathcal{A},$$
es decir, $f^{-1}(B)\in\mathcal{B}(\mathbb{R}^n)$ para todo boreliano $B$. $\blacksquare$ (a)`,
    r`*Nota sobre (a): lo análogo con medibles Lebesgue es **falso**.* Si $\Phi$ es continua y $E$ es Lebesgue-medible, $\Phi^{-1}(E)$ puede no ser medible — el Ejercicio 35 lo construye con la función de Cantor–Lebesgue. La demostración de arriba se rompe en el último paso: $\mathcal{L}(\mathbb{R}^m)$ **no** es la σ-álgebra más pequeña que contiene a los abiertos, es bastante más grande (Ejercicio 40). Sin minimalidad no hay argumento.`,
    r`**(b) La idea.** Se construye una sucesión de funciones **escalonadas** $f_n$ que convergen puntualmente a $f$, y se aplica la Propiedad 5 de §4 (el límite puntual de medibles es medible). El único sitio donde entra la continuidad por la derecha es en la convergencia, y por eso los puntos de aproximación tienen que acercarse a $x$ **desde la derecha**.

Define, para $n\ge1$,
$$f_n(x):=f\Big(\frac{\lceil 2^n x\rceil}{2^n}\Big).$$`,
    r`**$f_n$ es escalonada, luego medible.** Para $k\in\mathbb{Z}$ y $x\in\big(\tfrac{k-1}{2^n},\tfrac{k}{2^n}\big]$ se tiene $\lceil 2^n x\rceil=k$, luego
$$f_n=\sum_{k\in\mathbb{Z}}f\Big(\frac{k}{2^n}\Big)\,\chi_{\left(\frac{k-1}{2^n},\,\frac{k}{2^n}\right]} ,$$
una función constante a trozos sobre una partición numerable de $\mathbb{R}$ en intervalos. Para cualquier $a$,
$$\lbrace f_n<a\rbrace=\bigcup\Big\lbrace \Big(\tfrac{k-1}{2^n},\tfrac{k}{2^n}\Big]\ :\ k\in\mathbb{Z},\ f(k/2^n)<a\Big\rbrace$$
es una unión numerable de intervalos, luego boreliana. Así que cada $f_n$ es medible (de hecho Borel-medible).`,
    r`**$f_n\to f$ puntualmente.** Fija $x$ y escribe $x_n=2^{-n}\lceil 2^n x\rceil$. Como $\lceil t\rceil\in[t,t+1)$,
$$x\ \le\ x_n\ <\ x+2^{-n} .$$
Dos consecuencias: $x_n\to x$, y **siempre $x_n\ge x$**, es decir, la aproximación llega por la derecha. Por continuidad por la derecha en $x$,
$$f_n(x)=f(x_n)\ \xrightarrow[n\to\infty]{}\ f(x).$$
(Los índices con $x_n=x$ —que ocurren cuando $2^n x$ es entero— dan directamente $f(x)$, y los demás tienden a $f(x)$ por el límite lateral. En ambos casos la sucesión converge a $f(x)$.)`,
    r`**Conclusión de (b).** $f$ es el límite puntual de la sucesión de funciones medibles $\lbrace f_n\rbrace$, luego es medible por la **Propiedad 5** de §4. $\blacksquare$ (b)

Igual que en el Ejercicio 44, lo que ha salido es Borel-medibilidad: cada $f_n$ es Borel-medible y $\lbrace\lim f_n<a\rbrace$ se escribe con uniones e intersecciones numerables de borelianos.`,
    r`*Observación 1 — la mitad izquierda.* Si $f$ es continua **por la izquierda**, se usa $\lfloor\ \rfloor$ en vez de $\lceil\ \rceil$: $f_n(x)=f\big(2^{-n}\lfloor 2^n x\rfloor\big)$, que cumple $x-2^{-n}<x_n\le x$. Todo lo demás es idéntico. La elección del redondeo es lo **único** que hay que ajustar, y equivocarse ahí es el error típico: con $\lfloor\ \rfloor$ y continuidad por la derecha la demostración no cierra.

*Observación 2 — qué se usó de verdad.* Solo la existencia del límite lateral correcto en cada punto. En particular el mismo argumento prueba que toda función **reglada** (con límites laterales en todo punto) es medible, y da otra demostración del Ejercicio 44, porque una función creciente es continua por la derecha salvo en un conjunto numerable y se puede corregir ahí.`,
    r`*Observación 3 — la conexión con los otros dos.* La función de distribución $F(x)=m\big(E\cap(-\infty,x]\big)$ de un medible $E$ es creciente **y** continua por la derecha: continua por la derecha porque $E\cap(-\infty,x+1/n]$ decrece hacia $E\cap(-\infty,x]$ y se aplica [[cor-3.3|Corolario 3.3(ii)]] cuando $m(E)<\infty$. Los Ejercicios 42, 44 y 45 son tres cortes del mismo objeto, y en la prueba suelen aparecer juntos.`
  ]
}
];

export const PROBLEMAS = [
{
  n: 1, dif: 4, temas: ['borel-cantelli', 'diofantico'],
  titulo: 'Aproximación diofántica y medida cero',
  enunciado: r`Dado un irracional $x$, se puede probar (principio del palomar) que existen infinitas fracciones $p/q$ con $p,q$ coprimos tales que $\left|x - \frac{p}{q}\right| \le \frac{1}{q^2}$. Sin embargo, prueba que el conjunto de los $x\in\mathbb{R}$ para los que existen infinitas fracciones $p/q$ con
  $$\left|x-\frac{p}{q}\right| \le \frac{1}{q^3} \qquad\Big(\text{o } \le 1/q^{2+\varepsilon}\Big)$$
  es un conjunto de **medida cero**.`,
  pista: r`Usa el lema de Borel–Cantelli (Ejercicio 16).`,
  esqueleto: [
    r`**Reducción a $[0,1]$.** La condición es invariante por traslaciones enteras: si $|x-p/q|\le q^{-3}$, entonces $|(x+k)-\tfrac{p+kq}{q}|\le q^{-3}$ con $p+kq\in\mathbb{Z}$ y el mismo denominador. Luego, si $A$ denota el conjunto buscado,
$$A=\bigcup_{k\in\mathbb{Z}}\big((A\cap[0,1])+k\big),$$
unión numerable de trasladados, y basta ver que $m(A\cap[0,1])=0$.`,
    r`**Las franjas.** Fijado $q\ge1$: si $x\in[0,1]$ cumple $|x-p/q|\le q^{-3}\le1$, entonces $p/q\in[-1,2]$, o sea $-q\le p\le2q$ (el numerador puede caerse fuera de $[0,1]$, así que restringirlo a $0\le p\le q$ sería insuficiente). Define
$$E_q=\bigcup_{p=-q}^{2q}\Big[\frac{p}{q}-\frac{1}{q^{3}},\ \frac{p}{q}+\frac{1}{q^{3}}\Big],$$
que contiene todos los $x\in[0,1]$ aproximables con denominador exactamente $q$ y error $\le q^{-3}$. Es unión de $3q+1$ intervalos de longitud $2/q^{3}$, luego por subaditividad
$$m(E_q)\ \le\ (3q+1)\cdot\frac{2}{q^{3}}\ \le\ \frac{8}{q^{2}} .$$`,
    r`**La serie converge.**
$$\sum_{q\ge1}m(E_q)\ \le\ \sum_{q\ge1}\frac{8}{q^{2}}=\frac{8\pi^{2}}{6}<\infty .$$
Aquí está la clave del exponente: con $q^{-2}$ en lugar de $q^{-3}$ la cota sería $(3q+1)\cdot\tfrac{2}{q^{2}}\approx\tfrac6q$ y la serie **divergiría**. Coherente, porque con exponente $2$ el conjunto es todo $\mathbb{R}\smallsetminus\mathbb{Q}$ por el principio del palomar (Dirichlet).`,
    r`**Infinitos denominadores.** Si $x\in A\cap[0,1]$, hay infinitas fracciones irreducibles $p/q$ con $|x-p/q|\le q^{-3}$. Para cada $q$ fijo solo hay finitos $p$ con $p/q$ a distancia $\le1$ de $[0,1]$, luego los denominadores que aparecen son **infinitos**, y para cada uno de ellos $x\in E_q$. Por tanto
$$A\cap[0,1]\ \subset\ \limsup_{q\to\infty}E_q .$$`,
    r`**Borel–Cantelli.** Por el paso anterior y el Ejercicio 16, $m(\limsup_qE_q)=0$, luego $m(A\cap[0,1])=0$ y, por la reducción inicial, $m(A)=0$. El mismo argumento con $q^{-(2+\varepsilon)}$ funciona igual, porque $\sum_q(q+1)\,2q^{-(2+\varepsilon)}<\infty$ para todo $\varepsilon>0$. $\blacksquare$`,
    r`*Observación.* Es el primer teorema de la **teoría métrica de números**: casi ningún real es "muy bien aproximable" por racionales. El contraste con Dirichlet es notable: **todo** irracional admite infinitas aproximaciones con error $\le q^{-2}$, pero **casi ninguno** las admite con error $\le q^{-3}$.

Los pocos que sí (los llamados números de Liouville) forman un conjunto de medida $0$ que, sin embargo, es un $G_\delta$ **denso** y por tanto "grande" en el sentido de Baire: otro ejemplo de que medida y categoría no tienen nada que ver.`
  ]
},
{
  n: 2, dif: 4, temas: ['whitney', 's1'],
  titulo: 'Descomposición de Whitney',
  enunciado: r`Todo abierto $\Omega$ se puede escribir como unión de cubos cerrados $\Omega = \bigcup Q_j$ con:
  **(i)** los $Q_j$ tienen interiores disjuntos;
  **(ii)** $d(Q_j,\Omega^c)\approx$ longitud del lado de $Q_j$; es decir, existen constantes $c, C>0$ con
  $$c \le \frac{d(Q_j,\Omega^c)}{\ell(Q_j)} \le C.$$`,
  pista: r`Refina la construcción del [[thm-1.4|Teorema 1.4]]: acepta un cubo diádico cuando su tamaño es comparable a su distancia al complemento, no cuando simplemente cabe.`,
  esqueleto: [
    r`**La malla diádica.** Para cada $k\in\mathbb{Z}$, sea $\mathcal{D}_k$ la familia de cubos
$$Q=\prod_{i=1}^{d}\Big[\frac{m_i}{2^{k}},\frac{m_i+1}{2^{k}}\Big],\qquad m_i\in\mathbb{Z},$$
de lado $\ell(Q)=2^{-k}$ y diámetro $\operatorname{diam}(Q)=\sqrt d\,2^{-k}$. Propiedad esencial: dos cubos diádicos cualesquiera o son casi disjuntos, o uno contiene al otro. Es una estructura de árbol.`,
    r`**El criterio de selección.** El [[thm-1.4|Teorema 1.4]] acepta un cubo cuando simplemente cabe en $\Omega$. Whitney es más exigente: selecciona los cubos diádicos $Q\subset\Omega$ que cumplen
$$\operatorname{diam}(Q)\ \le\ d(Q,\Omega^{c})\ \le\ 4\operatorname{diam}(Q).$$
Es decir, el cubo debe estar a distancia del borde **comparable a su propio tamaño**: ni pegado ni demasiado lejos. Así los cubos son pequeños cerca de $\partial\Omega$ y grandes en el interior.`,
    r`**Todo punto de $\Omega$ está cubierto.** Sea $x\in\Omega$ y $\delta=d(x,\Omega^{c})>0$ (positivo porque $\Omega$ es abierto). Sea $Q_k\in\mathcal{D}_k$ el cubo que contiene a $x$. Como $x\in Q_k$,
$$\delta-\operatorname{diam}(Q_k)\ \le\ d(Q_k,\Omega^{c})\ \le\ \delta .$$
Elige $k$ con $\operatorname{diam}(Q_k)\in(\delta/4,\ \delta/2]$; es posible porque al pasar de $k$ a $k+1$ el diámetro se divide exactamente por $2$, así que alguna escala cae en ese intervalo. Entonces
$$d(Q_k,\Omega^{c})\ \ge\ \delta-\tfrac{\delta}{2}=\tfrac{\delta}{2}\ \ge\ \operatorname{diam}(Q_k),\qquad d(Q_k,\Omega^{c})\ \le\ \delta\ <\ 4\operatorname{diam}(Q_k).$$
Ambas condiciones del criterio. En particular $d(Q_k,\Omega^{c})>0$, luego $Q_k\subset\Omega$.`,
    r`**Quedarse con los maximales.** Todo cubo seleccionado está contenido en uno maximal: la condición $\operatorname{diam}(Q)\le d(Q,\Omega^{c})$ acota el tamaño de los cubos seleccionados que contienen a un punto dado, así que la cadena ascendente de cubos diádicos que lo contienen se corta. Sea $\lbrace Q_j\rbrace$ la familia de los seleccionados maximales; es numerable, por serlo la malla diádica entera.`,
    r`**(i) Interiores disjuntos.** Dos maximales distintos no pueden contenerse el uno al otro, por maximalidad; y por la dicotomía diádica del primer paso, entonces son **casi disjuntos**: sus interiores son disjuntos. Y siguen cubriendo $\Omega$ por el paso anterior, luego $\Omega=\bigcup_jQ_j$.`,
    r`**(ii) La condición de tamaño.** Cada $Q_j$ satisface el criterio de selección, es decir
$$1\ \le\ \frac{d(Q_j,\Omega^{c})}{\operatorname{diam}(Q_j)}\ \le\ 4 .$$
Como $\operatorname{diam}(Q_j)=\sqrt d\,\ell(Q_j)$, esto se reescribe como
$$\sqrt d\ \le\ \frac{d(Q_j,\Omega^{c})}{\ell(Q_j)}\ \le\ 4\sqrt d ,$$
que es (ii) con $c=\sqrt d$ y $C=4\sqrt d$, constantes que solo dependen de la dimensión. $\blacksquare$`,
    r`*Observación.* La descomposición de Whitney es la herramienta básica de la teoría de Calderón–Zygmund y de las extensiones de funciones (el teorema de extensión de Whitney). La idea de "trocear un abierto en piezas cuyo tamaño es proporcional a su distancia al borde" reaparece por todo el análisis armónico. Nótese que las constantes $1$ y $4$ son arbitrarias: cualquier par $c<C$ con $C/c$ suficientemente grande funciona igual.`
  ]
},
{
  n: 3, dif: 4, temas: ['cantor', 'medida'],
  titulo: 'Un conjunto de medida intermedia en todo intervalo',
  enunciado: r`Encuentra un subconjunto medible $C$ de $[0,1]$ tal que para todo subintervalo $I\subset[0,1]$ se cumpla
  $$0 < m(C\cap I) < m(I).$$`,
  pista: r`Es exactamente el conjunto del Ejercicio 36(a).`,
  esqueleto: [
    r`**Qué se pide.** Un medible $C\subset[0,1]$ tal que, para todo subintervalo $I$,
$$0<m(C\cap I)<m(I).$$
La primera desigualdad dice que $C$ tiene peso positivo en toda ventana; la segunda, como $m(C^{c}\cap I)=m(I)-m(C\cap I)$, dice que el complemento también. En particular ni $C$ ni $C^{c}$ pueden contener ningún intervalo.`,
    r`**Por qué un solo Cantor gordo no basta.** Si $C=\hat{\mathcal{C}}$ es un único conjunto tipo Cantor de medida positiva, sus huecos son intervalos **enteramente** disjuntos de $C$: tomando $I$ igual a uno de esos huecos se tiene $m(C\cap I)=0$, y falla la primera desigualdad. Hay que rellenar los huecos.`,
    r`**La construcción.** Es exactamente la del Ejercicio 36(a). Sea $K_1\subset[0,1]$ tipo Cantor de medida positiva e interior vacío; dentro de cada hueco de $K_1$ coloca otro Cantor gordo, obteniendo $K_2$; dentro de cada hueco restante, otro, y así indefinidamente. Define
$$C=\bigcup_{n \text{ impar}}K_n ,$$
medible por ser unión numerable de cerrados.`,
    r`**Verificación.** Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Como cada $K_n$ tiene interior vacío y los huecos se hacen arbitrariamente pequeños y densos, $I$ contiene entero algún hueco $H$ de alguna etapa $n$. Dentro de $H$ hay un Cantor gordo de la etapa $n+1$ y otro de la etapa $n+2$; uno de los dos índices es impar y el otro par, luego
$$m(C\cap I)\ \ge\ m(K_{\text{impar}}\cap H)>0,\qquad m(C^{c}\cap I)\ \ge\ m(K_{\text{par}}\cap H)>0 .$$`,
    r`De la segunda desigualdad, $m(C\cap I)=m(I)-m(C^{c}\cap I)<m(I)$. Juntando ambas,
$$0<m(C\cap I)<m(I)\qquad\text{para todo subintervalo } I. \qquad\blacksquare$$`,
    r`*Observación.* Un conjunto así no tiene **ningún** punto de densidad $0$ ni $1$ obvio a simple vista; de hecho, el teorema de densidad de Lebesgue (Cap. 3) garantiza que casi todo punto de $C$ tiene densidad $1$ y casi todo punto de $C^{c}$ densidad $0$, pese a que ninguna ventana es homogénea. Es un buen antídoto contra la intuición de que "densidad intermedia en todas las escalas" sea posible en casi todo punto.

Este conjunto es también el que hace funcionar el Ejercicio 36(b).`
  ]
},
{
  n: 4, dif: 4, temas: ['riemann', 'oscilacion'],
  titulo: 'Criterio de Lebesgue para la integrabilidad de Riemann',
  enunciado: r`Una función acotada en $[a,b]$ es **Riemann-integrable si y solo si su conjunto de discontinuidades tiene medida de Lebesgue cero**. Esboza la demostración vía la **oscilación**
  $$\operatorname{osc}(f,x) = \lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta} |f(y)-f(z)|.$$`,
  pista: r`$f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$. Los conjuntos $\{x : \operatorname{osc}(f,x)\ge\varepsilon\}$ son cerrados.`,
  esqueleto: [
    r`**Oscilación y continuidad.** Para $\delta>0$ escribe
$$\omega(x,\delta)=\sup\lbrace|f(y)-f(z)| : |y-x|<\delta,\ |z-x|<\delta\rbrace ,$$
que decrece al decrecer $\delta$, de modo que $\operatorname{osc}(f,x)=\lim_{\delta\to0}\omega(x,\delta)$ existe.

*$f$ continua en $x$ $\Rightarrow$ $\operatorname{osc}(f,x)=0$:* dado $\varepsilon>0$ hay $\delta$ con $|f(y)-f(x)|<\varepsilon/2$ si $|y-x|<\delta$, luego $|f(y)-f(z)|<\varepsilon$ y $\omega(x,\delta)\le\varepsilon$.

*$\operatorname{osc}(f,x)=0$ $\Rightarrow$ continua en $x$:* dado $\varepsilon$ hay $\delta$ con $\omega(x,\delta)<\varepsilon$; tomando $z=x$ queda $|f(y)-f(x)|<\varepsilon$ para $|y-x|<\delta$.`,
    r`**Los conjuntos de oscilación grande son cerrados.** Sea $D_\varepsilon=\lbrace x:\operatorname{osc}(f,x)\ge\varepsilon\rbrace$. Si $\operatorname{osc}(f,x)<\varepsilon$, existe $\delta>0$ con $\omega(x,\delta)<\varepsilon$; y para todo $x'$ con $|x'-x|<\delta/2$ se tiene $B_{\delta/2}(x')\subset B_\delta(x)$, luego $\omega(x',\delta/2)\le\omega(x,\delta)<\varepsilon$ y $\operatorname{osc}(f,x')<\varepsilon$. Así el complemento de $D_\varepsilon$ es abierto: $D_\varepsilon$ es cerrado, y dentro de $[a,b]$ es **compacto**.`,
    r`**El conjunto de discontinuidades es medible.** Por el primer paso, $x$ es punto de discontinuidad si y solo si $\operatorname{osc}(f,x)>0$, es decir, $\operatorname{osc}(f,x)\ge1/n$ para algún $n$. Luego
$$D=\bigcup_{n\ge1}D_{1/n}$$
es un $F_\sigma$: boreliano y medible. La pregunta "$m(D)=0$" tiene sentido.`,
    r`**($\Leftarrow$) Si $m(D)=0$, $f$ es Riemann-integrable.** Sea $|f|\le M$ y $\varepsilon,\eta>0$. El conjunto $D_\varepsilon\subset D$ es compacto de medida $0$, luego se recubre con finitos intervalos abiertos $J_1,\dots,J_N$ de longitud total $<\eta$. Sea $K=[a,b]\smallsetminus\bigcup_iJ_i$, compacto; cada $x\in K$ tiene $\operatorname{osc}(f,x)<\varepsilon$, luego un entorno donde la oscilación de $f$ es $<\varepsilon$, y por compacidad existe un $\delta>0$ uniforme (número de Lebesgue del recubrimiento).`,
    r`Toma una partición $P$ de paso $<\delta$ que incluya los extremos de los $J_i$. Los subintervalos contenidos en $K$ contribuyen a lo sumo $\varepsilon(b-a)$ a la diferencia de sumas; los contenidos en $\bigcup_iJ_i$ contribuyen a lo sumo $2M\eta$. Por tanto
$$U(f,P)-L(f,P)\ \le\ \varepsilon(b-a)+2M\eta ,$$
que se hace arbitrariamente pequeño eligiendo primero $\varepsilon$ y luego $\eta$. Por el criterio de Riemann, $f$ es integrable.`,
    r`**($\Rightarrow$) Si $m(D)>0$, $f$ no es Riemann-integrable.** Como $D=\bigcup_nD_{1/n}$ es unión **creciente**, algún $D_{1/n_0}$ tiene medida $\rho>0$.

Sea $P$ una partición cualquiera. Los subintervalos de $P$ cuyo interior corta a $D_{1/n_0}$ cubren $D_{1/n_0}$ salvo los finitos puntos de la partición (de medida $0$), luego su longitud total es $\ge\rho$. En cada uno de ellos hay un punto interior de oscilación $\ge1/n_0$, de donde $\sup f-\inf f\ge1/n_0$ allí. Por tanto
$$U(f,P)-L(f,P)\ \ge\ \frac{\rho}{n_0}\ >\ 0 ,$$
con una cota **independiente de $P$**: el criterio de Riemann falla. $\blacksquare$`,
    r`*Observación.* Este es el criterio que se usa en el Ejercicio 10 para exhibir un límite decreciente de funciones continuas que no es Riemann-integrable. Es también la explicación conceptual de por qué la integral de Riemann es insuficiente: exige un control **topológico** (pocas discontinuidades) donde la teoría de la medida solo pide un control **métrico**.`
  ]
},
{
  n: 5, dif: 5, temas: ['brunn-minkowski', 'isoperimetrica'],
  titulo: 'Isoperimétrica desde Brunn–Minkowski',
  enunciado: r`Usando [[thm-5.1|Brunn–Minkowski]], deduce que entre todos los conjuntos de volumen dado, la bola minimiza el área de superficie. Formalmente, con el contenido de Minkowski
  $$\text{área}(\partial A) = \liminf_{\delta\to0}\frac{m(A+\overline{B_\delta}) - m(A)}{\delta},$$
  prueba que $\text{área}(\partial A) \ge d\, v_d^{1/d}\, m(A)^{(d-1)/d}$.`,
  pista: r`Aplica Brunn–Minkowski a $A$ y $\overline{B_\delta}$, y desarrolla $(1+t)^d \ge 1+dt$.`,
  esqueleto: [
    r`**Brunn–Minkowski aplicado al engorde.** El [[thm-5.1|Teorema 5.1]] afirma que si $A,B$ y $A+B$ son medibles y no vacíos,
$$m(A+B)^{1/d}\ \ge\ m(A)^{1/d}+m(B)^{1/d}.$$
Con $B=\overline{B_\delta}$, y usando $m(\overline{B_\delta})=v_d\delta^{d}$ (Ejercicio 6), luego $m(B)^{1/d}=v_d^{1/d}\delta$:
$$m\big(A+\overline{B_\delta}\big)^{1/d}\ \ge\ m(A)^{1/d}+v_d^{1/d}\,\delta .$$`,
    r`**Desigualdad de Bernoulli.** Para $t\ge0$ y $d\ge1$ entero, el binomio de Newton da
$$(1+t)^{d}=1+dt+\binom{d}{2}t^{2}+\cdots\ \ge\ 1+dt ,$$
pues todos los términos omitidos son no negativos. (Es también el Ejercicio 38 con $\gamma=d$.)`,
    r`**Desarrollar.** Supongamos $m(A)>0$ y escribamos $a=m(A)^{1/d}>0$. Elevando a la $d$ la desigualdad del primer paso y sacando factor común:
$$m\big(A+\overline{B_\delta}\big)\ \ge\ \big(a+v_d^{1/d}\delta\big)^{d}=a^{d}\Big(1+\frac{v_d^{1/d}\delta}{a}\Big)^{d}\ \overset{\text{Bernoulli}}{\ge}\ a^{d}\Big(1+d\,\frac{v_d^{1/d}\delta}{a}\Big),$$
es decir
$$m\big(A+\overline{B_\delta}\big)\ \ge\ m(A)+d\,\delta\,v_d^{1/d}\,m(A)^{(d-1)/d}.$$`,
    r`**Despejar el contenido de Minkowski.** Restando $m(A)$ y dividiendo por $\delta>0$,
$$\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}$$
para **todo** $\delta>0$. El lado derecho no depende de $\delta$, luego sobrevive al tomar $\liminf$:
$$\text{área}(\partial A)=\liminf_{\delta\to0}\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}. \qquad\blacksquare$$
(Si $m(A)=0$ la desigualdad es trivial.)`,
    r`**La bola alcanza la igualdad.** Si $A=B_R$, entonces $m(A)=v_dR^{d}$ y $A+\overline{B_\delta}=B_{R+\delta}$ (salvo la frontera, de medida nula), luego
$$\frac{m(B_{R+\delta})-m(B_R)}{\delta}=v_d\frac{(R+\delta)^{d}-R^{d}}{\delta}\ \xrightarrow[\delta\to0]{}\ d\,v_dR^{d-1},$$
que coincide exactamente con $d\,v_d^{1/d}(v_dR^{d})^{(d-1)/d}=d\,v_dR^{d-1}$.

Es decir: entre todos los conjuntos de volumen dado, **la bola minimiza el área de superficie**, y la desigualdad probada es la forma cuantitativa de esa afirmación. Esa es la desigualdad isoperimétrica.`,
    r`*Observación.* El caso de igualdad en Brunn–Minkowski se da solo cuando $A$ y $B$ son homotéticos (uno es traslación y dilatación del otro), lo que aquí fuerza que $A$ sea una bola. La demostración clásica de la isoperimétrica requería cálculo de variaciones; esta ruta, vía Brunn–Minkowski, es puramente de teoría de la medida y es la razón por la que §5 cierra el capítulo.`
  ]
},
{
  n: 6, dif: 5, temas: ['brunn-minkowski', 'convexos'],
  titulo: 'Concavidad de las secciones de un convexo',
  enunciado: r`Sea $A\subset\mathbb{R}^d$ un convexo abierto y, para cada $t$, sea $A_t = \{x\in\mathbb{R}^{d-1} : (x,t)\in A\}$ su sección horizontal. Prueba que la función
  $$t \longmapsto m_{d-1}(A_t)^{1/(d-1)}$$
  es **cóncava** en el intervalo donde $A_t \ne \emptyset$.`,
  pista: r`Por convexidad, $A_{\lambda t_1 + (1-\lambda)t_2} \supset \lambda A_{t_1} + (1-\lambda)A_{t_2}$. Aplica Brunn–Minkowski en $\mathbb{R}^{d-1}$.`,
  esqueleto: [
    r`**La convexidad, leída por secciones.** Sean $t_1,t_2$ con $A_{t_1},A_{t_2}\ne\emptyset$, $\lambda\in(0,1)$ y $x_1\in A_{t_1}$, $x_2\in A_{t_2}$, es decir $(x_1,t_1)\in A$ y $(x_2,t_2)\in A$. Por convexidad de $A$,
$$\lambda(x_1,t_1)+(1-\lambda)(x_2,t_2)=\big(\lambda x_1+(1-\lambda)x_2,\ \lambda t_1+(1-\lambda)t_2\big)\in A ,$$
y leyendo la primera coordenada, $\lambda x_1+(1-\lambda)x_2\in A_{\lambda t_1+(1-\lambda)t_2}$. Como $x_1,x_2$ eran arbitrarios,
$$\lambda A_{t_1}+(1-\lambda)A_{t_2}\ \subset\ A_{\lambda t_1+(1-\lambda)t_2}.$$`,
    r`**Homogeneidad en $\mathbb{R}^{d-1}$.** Para $E\subset\mathbb{R}^{d-1}$ medible y $\lambda>0$, la propiedad de dilatación (Ejercicio 7 con todos los factores iguales) da $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$, es decir
$$m_{d-1}(\lambda E)^{\frac{1}{d-1}}=\lambda\,m_{d-1}(E)^{\frac{1}{d-1}} .$$
O sea, $E\mapsto m_{d-1}(E)^{1/(d-1)}$ es **homogénea de grado $1$**: por eso esa potencia es la correcta para que Brunn–Minkowski tenga forma de desigualdad triangular.`,
    r`**Brunn–Minkowski en dimensión $d-1$.** Los $A_t$ son abiertos de $\mathbb{R}^{d-1}$ (secciones de un abierto), luego medibles; y las sumas de abiertos son abiertas (Ejercicio 19(a)), así que las hipótesis de medibilidad se cumplen. Aplicando [[thm-5.1|Brunn–Minkowski]] a $\lambda A_{t_1}$ y $(1-\lambda)A_{t_2}$ y usando la homogeneidad:
$$m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}}\ \ge\ \lambda\,m_{d-1}(A_{t_1})^{\frac1{d-1}}+(1-\lambda)\,m_{d-1}(A_{t_2})^{\frac1{d-1}} .$$`,
    r`**Conclusión.** Por la inclusión del primer paso y la monotonía de la medida,
$$m_{d-1}\big(A_{\lambda t_1+(1-\lambda)t_2}\big)^{\frac1{d-1}}\ \ge\ m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}} .$$
Encadenando con el paso anterior y escribiendo $\varphi(t)=m_{d-1}(A_t)^{1/(d-1)}$:
$$\varphi\big(\lambda t_1+(1-\lambda)t_2\big)\ \ge\ \lambda\,\varphi(t_1)+(1-\lambda)\,\varphi(t_2),$$
que es exactamente la definición de función **cóncava** en el intervalo donde $A_t\ne\emptyset$. $\blacksquare$`,
    r`*Comprobación.* Si $A$ es la bola unidad de $\mathbb{R}^{3}$, entonces $A_t$ es el disco de radio $\sqrt{1-t^{2}}$ y
$$\varphi(t)=\big(\pi(1-t^{2})\big)^{1/2},$$
que es efectivamente cóncava en $(-1,1)$.

*Observación.* El resultado se conoce como el teorema de Brunn sobre secciones, y fue históricamente **anterior** a la desigualdad de Brunn–Minkowski: Brunn lo probó en 1887 para convexos y Minkowski extrajo después la desigualdad general. Aquí se ha recorrido el camino inverso.`
  ]
},
{
  n: 7, dif: 5, temas: ['brunn-minkowski', 'medida'],
  titulo: 'Versión con medida producto',
  enunciado: r`Prueba la variante multiplicativa de [[thm-5.1|Brunn–Minkowski]]: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$,
  $$m\big(\lambda A + (1-\lambda)B\big) \ \ge\ m(A)^{\lambda}\, m(B)^{1-\lambda}.$$`,
  pista: r`Aplica la forma estándar a $\lambda A$ y $(1-\lambda)B$, y luego AM–GM ponderada.`,
  esqueleto: [
    r`**Aplicar la forma estándar.** Por [[thm-5.1|Brunn–Minkowski]] a los conjuntos $\lambda A$ y $(1-\lambda)B$,
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(\lambda A)^{1/d}+m\big((1-\lambda)B\big)^{1/d}.$$
Por la propiedad de dilatación, $m(\lambda A)=\lambda^{d}m(A)$, luego $m(\lambda A)^{1/d}=\lambda\,m(A)^{1/d}$, y análogamente para $B$. Queda
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ \lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}.$$`,
    r`**AM–GM ponderada.** Para $u,v\ge0$ y $0<\lambda<1$ se tiene $\lambda u+(1-\lambda)v\ge u^{\lambda}v^{1-\lambda}$.

Si $u=0$ o $v=0$ el lado derecho es $0$ y es trivial. Para $u,v>0$, la **concavidad del logaritmo** da
$$\log\big(\lambda u+(1-\lambda)v\big)\ \ge\ \lambda\log u+(1-\lambda)\log v=\log\big(u^{\lambda}v^{1-\lambda}\big),$$
y se concluye aplicando la exponencial, que es creciente. (Con $\lambda=1/2$ es el Ejercicio 39 para $d=2$.)`,
    r`**Encadenar.** Tomando $u=m(A)^{1/d}$ y $v=m(B)^{1/d}$ en la desigualdad anterior,
$$\lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}\ \ge\ m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d},$$
y combinando con el primer paso,
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d}.$$`,
    r`**Elevar a la $d$.** La función $s\mapsto s^{d}$ es creciente en $s\ge0$, luego
$$m\big(\lambda A+(1-\lambda)B\big)\ \ge\ m(A)^{\lambda}\,m(B)^{1-\lambda}. \qquad\blacksquare$$`,
    r`*Observación 1: la dimensión desaparece.* En la forma multiplicativa no aparece $d$ por ningún lado. Eso la hace estable al pasar a dimensiones altas o infinitas, y es la versión que se generaliza a la desigualdad de **Prékopa–Leindler** y a la teoría de medidas log-cóncavas.

*Observación 2: aparentemente más débil, en realidad equivalente.* Se ha deducido de la forma aditiva usando AM–GM, que pierde información, así que formalmente es más débil. Sin embargo, Prékopa–Leindler permite recuperar Brunn–Minkowski a partir de la versión multiplicativa mediante una inducción sobre la dimensión: las dos formulaciones resultan ser equivalentes.`
  ]
}
];

export const DIFICULTAD = {
  1: { txt: 'Calentamiento', estrellas: '★☆☆☆☆', color: '#3ee0a5' },
  2: { txt: 'Estándar',      estrellas: '★★☆☆☆', color: '#4cc9f0' },
  3: { txt: 'Exigente',      estrellas: '★★★☆☆', color: '#f2c14e' },
  4: { txt: 'Difícil',       estrellas: '★★★★☆', color: '#ff9a3c' },
  5: { txt: 'Problema',      estrellas: '★★★★★', color: '#ff4d6d' }
};

export function ejercicio(n) { return EJERCICIOS.find(e => e.n === Number(n)) || null; }
export function problema(n) { return PROBLEMAS.find(e => e.n === Number(n)) || null; }
