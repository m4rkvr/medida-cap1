/* ============================================================
   miniejercicios.js — la "escalera" de cada ejercicio del Cap. 1

   Para cada ejercicio (clave '1'…'39') y cada problema (clave
   'p1'…'p7') hay una lista de escalones. Cada escalón es un trozo
   pequeño y autocontenido del enunciado grande: se resuelve en dos
   o tres líneas, y encadenados reconstruyen el ejercicio entero.

   Formato de un escalón:
     { id: '7.2',            // clave estable: se guarda el progreso con ella
       t:  'Título corto',   // qué se practica
       ctx:'el montaje',     // notación y objetivo, AUTOCONTENIDO
       q:  'enunciado',      // la pregunta, con LaTeX
       sol:'respuesta' }     // la respuesta, completa pero breve

   Los escalones van SIEMPRE en orden de dificultad creciente y el
   último deja al lector a un paso del enunciado original.

   Sobre `ctx` — importa. En la escalera el escalón se lee en orden y
   el contexto se arrastra solo, pero el Full Gambler los saca sueltos
   y barajados: allí una pregunta que diga "con $I_n$ como arriba" no
   se puede responder. Por eso CADA escalón lleva su montaje: toda la
   notación que use `q`, más lo ya establecido en los escalones
   previos de su misma escalera. Regla al escribir uno nuevo: si al
   taparlo todo menos `ctx` y `q` la pregunta deja de tener sentido,
   al `ctx` le falta algo.
   ============================================================ */
const r = String.raw;

export const MINIS = {

/* ---------------------------------------------------------- 1 */
'1': [
  { id: '1.1', t: 'La forma de $C_k$',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Tras $k$ pasos de la construcción de Cantor queda $C_k$. ¿De cuántos intervalos cerrados consta y qué longitud tiene cada uno? ¿Cuánto mide $C_k$ en total?`,
    sol: r`$C_k$ consta de $2^k$ intervalos cerrados disjuntos, cada uno de longitud $3^{-k}$. En total mide $2^k\cdot 3^{-k} = (2/3)^k$.

Cada paso parte cada intervalo en dos hijos de un tercio de la longitud del padre: de ahí el $2^k$ y el $3^{-k}$.` },

  { id: '1.2', t: 'Dos puntos lejanos no caben en el mismo intervalo',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Sean $x,y \in \mathcal{C}$ con $x \ne y$. Si eliges $k$ tal que $3^{-k} < |x-y|$, ¿pueden $x$ e $y$ estar en el **mismo** intervalo de $C_k$?`,
    sol: r`No. Cada intervalo de $C_k$ tiene longitud $3^{-k}$, así que dos puntos suyos distan a lo sumo $3^{-k}$. Como $|x-y| > 3^{-k}$, están en intervalos **distintos** de $C_k$.

Tal $k$ siempre existe: $3^{-k}\to 0$.` },

  { id: '1.3', t: 'Entre dos intervalos de $C_k$ hay basura borrada',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Si $I$ y $J$ son dos intervalos distintos de $C_k$, con $I$ a la izquierda de $J$, ¿qué hay en el hueco que los separa? ¿Está ese hueco dentro de $\mathcal{C}$?`,
    sol: r`Entre $I$ y $J$ hay **al menos un** intervalo abierto que fue borrado en algún paso $j\le k$: si no lo hubiera, $I$ y $J$ serían el mismo intervalo de $C_k$.

(Cuidado: el hueco entre $I$ y $J$ no tiene por qué ser *solo* material borrado — si $I$ y $J$ no son contiguos, entre medias hay más componentes de $C_k$. Pero eso da igual: basta con que haya un trozo borrado.)

Ningún punto borrado vuelve, así que ese trozo es disjunto de $\mathcal{C}$: contiene puntos $z\notin\mathcal{C}$ con $x<z<y$. Junto con el escalón anterior, esto ya es la disconexión total.` },

  { id: '1.4', t: '$\\mathcal{C}$ es cerrado',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Justifica en una línea por qué $\mathcal{C} = \bigcap_{k\ge0} C_k$ es cerrado. ¿Es compacto?`,
    sol: r`Cada $C_k$ es unión **finita** de intervalos cerrados, luego cerrado; y una intersección arbitraria de cerrados es cerrada. Así $\mathcal{C}$ es cerrado.

Además $\mathcal{C}\subset[0,1]$ es acotado, luego es compacto (Heine–Borel). Ser cerrado es la mitad de "perfecto"; falta que no tenga puntos aislados.` },

  { id: '1.5', t: 'Los extremos nunca se borran',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Sea $x\in\mathcal{C}$ y sea $I$ el intervalo de $C_k$ que lo contiene. Prueba que hay un punto $y_k\in\mathcal{C}$ con $y_k\ne x$ y $|x-y_k|\le 3^{-k}$.`,
    sol: r`Los dos extremos de $I$ pertenecen a $\mathcal{C}$: en cada paso solo se borra el **tercio central abierto**, que nunca contiene a los extremos, así que sobreviven para siempre.

Como $x\in I$ y $I$ tiene dos extremos distintos, al menos uno de ellos, llámalo $y_k$, cumple $y_k\ne x$. Y ambos están en $I$, de longitud $3^{-k}$, luego $|x-y_k|\le 3^{-k}$.

Haciendo $k\to\infty$: $y_k\to x$ con $y_k\in\mathcal{C}\smallsetminus\lbrace x\rbrace$, o sea, $x$ no es aislado.` }
],

/* ---------------------------------------------------------- 2 */
'2': [
  { id: '2.1', t: 'Borrar el tercio central = prohibir el dígito 1',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`Escribe $x\in[0,1]$ como $x=\sum_{k\ge1} a_k 3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$. ¿Qué condición sobre $a_1$ describe el intervalo borrado $(1/3,2/3)$?`,
    sol: r`$x\in(1/3,2/3)$ si y solo si **toda** expansión ternaria de $x$ tiene $a_1=1$.

Los bordes son la excepción: $1/3 = 0{,}1000\ldots_3 = 0{,}0222\ldots_3$ y $2/3 = 0{,}2000\ldots_3$, así que ambos admiten una expansión sin dígito $1$ y sobreviven.

Moraleja: "sobrevivir al paso 1" = "poder elegir $a_1\in\lbrace0,2\rbrace$".` },

  { id: '2.2', t: 'La inducción',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$. Del escalón previo: $x$ sobrevive a la primera etapa exactamente cuando admite una expansión con $a_1\in\lbrace0,2\rbrace$.`,
    q: r`Sabiendo que $x$ sobrevive a la etapa $1$ exactamente cuando admite $a_1\in\lbrace0,2\rbrace$, ¿qué caracteriza a los puntos de $C_k$ en términos de $a_1,\dots,a_k$? Deduce la caracterización de $\mathcal{C}$.`,
    sol: r`$x\in C_k$ si y solo si admite una expansión ternaria con $a_1,\dots,a_k\in\lbrace0,2\rbrace$: dentro de cada intervalo de $C_{k-1}$ la construcción repite a escala $3^{-(k-1)}$ el paso 1, que prohíbe el dígito $1$ en la posición $k$.

Como $\mathcal{C}=\bigcap_k C_k$, se obtiene: $x\in\mathcal{C}$ si y solo si $x$ admite una expansión con **todos** los $a_k\in\lbrace0,2\rbrace$. Eso es (a).` },

  { id: '2.3', t: 'Por qué $F$ está bien definida',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`$F(x)=\sum_k b_k 2^{-k}$ con $b_k=a_k/2$. El único problema es que algún $x\in\mathcal{C}$ tenga **dos** expansiones con dígitos en $\lbrace0,2\rbrace$. Comprueba que en ese caso el valor de $F$ coincide.`,
    sol: r`Los únicos $x$ con dos expansiones admisibles son los extremos de los intervalos borrados, del tipo
$$x = 0{,}a_1\ldots a_{n-1}2000\ldots_3 = 0{,}a_1\ldots a_{n-1}0222\ldots_3 .$$
Al dividir los dígitos por $2$ quedan las dos expansiones binarias
$$0{,}b_1\ldots b_{n-1}1000\ldots_2 \quad\text{y}\quad 0{,}b_1\ldots b_{n-1}0111\ldots_2,$$
que representan el **mismo** número real (es la ambigüedad binaria de siempre: $0{,}1000\ldots_2 = 0{,}0111\ldots_2$).

Luego $F$ no depende de la expansión elegida. Y $F(0)=0$, $F(1)=F(0{,}222\ldots_3)=0{,}111\ldots_2=1$.` },

  { id: '2.4', t: 'Sobreyectividad',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`Dado $y\in[0,1]$, construye explícitamente $x\in\mathcal{C}$ con $F(x)=y$.`,
    sol: r`Escribe $y$ en binario, $y=\sum_k b_k 2^{-k}$ con $b_k\in\lbrace0,1\rbrace$, y define
$$x=\sum_k (2b_k)\,3^{-k}.$$
Los dígitos ternarios de $x$ son $2b_k\in\lbrace0,2\rbrace$, luego $x\in\mathcal{C}$ por el escalón 2.2, y por definición $F(x)=\sum_k b_k 2^{-k}=y$. Eso es (c).` },

  { id: '2.5', t: 'Por qué se puede extender constante en los huecos',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`Sea $(a,b)$ uno de los intervalos borrados. Comprueba que $F(a)=F(b)$, y explica por qué eso permite definir $F$ en todo $[0,1]$ de forma continua.`,
    sol: r`Si $(a,b)$ se borra en el paso $n$ dentro del intervalo con prefijo $a_1\ldots a_{n-1}$, entonces
$$a = 0{,}a_1\ldots a_{n-1}0222\ldots_3,\qquad b = 0{,}a_1\ldots a_{n-1}2000\ldots_3 .$$
Aplicando $F$: $F(a)=0{,}b_1\ldots b_{n-1}0111\ldots_2$ y $F(b)=0{,}b_1\ldots b_{n-1}1000\ldots_2$, que son el mismo número. Luego $F(a)=F(b)$.

Definiendo $F$ **constante** igual a ese valor común en todo $[a,b]$, la extensión es monótona creciente y no tiene saltos; una función monótona de $[0,1]$ en $[0,1]$ que además es sobreyectiva no puede tener saltos, luego es continua. Eso es (d).` }
],

/* ---------------------------------------------------------- 3 */
'3': [
  { id: '3.1', t: 'El primer paso',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$.`,
    q: r`En $\mathcal{C}_\xi$ se borra de $[0,1]$ el intervalo abierto central de longitud $\xi$. ¿Cuánto mide lo que queda y de cuántos intervalos consta?`,
    sol: r`Quedan $2$ intervalos cerrados y su longitud total es $1-\xi$. Por simetría cada uno mide $(1-\xi)/2$.` },

  { id: '3.2', t: 'La recurrencia',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$.`,
    q: r`Si tras la etapa $k-1$ queda un conjunto $C^{(\xi)}_{k-1}$ de longitud total $L_{k-1}$, y en la etapa $k$ se borra de **cada** intervalo su parte central de longitud relativa $\xi$, ¿cuánto vale $L_k$? Resuelve la recurrencia.`,
    sol: r`De cada intervalo sobrevive la fracción $1-\xi$ de su longitud, luego $L_k=(1-\xi)L_{k-1}$.

Con $L_0=1$: $L_k=(1-\xi)^k$. Además en la etapa $k$ hay $2^k$ intervalos, cada uno de longitud $(1-\xi)^k/2^k$.` },

  { id: '3.3', t: 'La medida exterior se va a cero',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$. Ya establecido: $\mathcal{C}_\xi\subset C^{(\xi)}_k$ y $C^{(\xi)}_k$ es unión **finita** de intervalos de longitud total $(1-\xi)^{k}$.`,
    q: r`Usando solo que $\mathcal{C}_\xi\subset C^{(\xi)}_k$ y que $C^{(\xi)}_k$ mide $(1-\xi)^{k}$, concluye que $m_*(\mathcal{C}_\xi)=0$. ¿Qué propiedad de $m_*$ basta? (Ojo: aquí no hace falta aditividad numerable.)`,
    sol: r`Para cada $k$ se tiene $\mathcal{C}_\xi \subset C^{(\xi)}_k$, y $C^{(\xi)}_k$ es una unión **finita** de intervalos de longitud total $(1-\xi)^k$. Por monotonía y subaditividad finita,
$$m_*(\mathcal{C}_\xi)\ \le\ m_*(C^{(\xi)}_k)\ \le\ (1-\xi)^k .$$
Como $0<\xi<1$, $(1-\xi)^k\to0$, y la desigualdad vale para **todo** $k$: $m_*(\mathcal{C}_\xi)=0$. Eso es (b).` },

  { id: '3.4', t: 'Lo borrado suma 1',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$. Ya establecido: tras $k$ etapas sobrevive longitud $(1-\xi)^{k}$, y en la etapa $k$ se borran $2^{k-1}$ intervalos.`,
    q: r`El complemento de $\mathcal{C}_\xi$ en $[0,1]$ es la unión de todos los intervalos abiertos borrados. Calcula su longitud total y concluye (a).`,
    sol: r`En la etapa $k$ se borran $2^{k-1}$ intervalos, cada uno de longitud $\xi\,(1-\xi)^{k-1}/2^{k-1}$; la etapa $k$ borra pues $\xi(1-\xi)^{k-1}$. Sumando:
$$\sum_{k\ge1}\xi(1-\xi)^{k-1}=\frac{\xi}{1-(1-\xi)}=1.$$
Alternativamente y sin sumar la serie: lo borrado hasta la etapa $k$ mide $1-(1-\xi)^k\to1$. Eso es (a).` }
],

/* ---------------------------------------------------------- 4 */
'4': [
  { id: '4.1', t: 'Elegir longitudes que funcionen',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva.`,
    q: r`Hay que elegir $\ell_k>0$ con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Da una elección explícita y calcula la suma.`,
    sol: r`Toma $\ell_k=\varepsilon\,4^{-k}$ con $0<\varepsilon<1$. Entonces
$$\sum_{k\ge1}2^{k-1}\varepsilon\,4^{-k}=\frac{\varepsilon}{2}\sum_{k\ge1}\Big(\frac12\Big)^{k}=\frac{\varepsilon}{2}<1 .$$
Con $\varepsilon=1/2$, por ejemplo, lo borrado suma $1/4$ y sobra $3/4$.` },

  { id: '4.2', t: 'La medida del conjunto gordo',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva. Ya establecido: se pueden elegir los $\ell_k$ con $\sum_k 2^{k-1}\ell_k<1$.`,
    q: r`El complemento de $\hat{\mathcal{C}}$ en $[0,1]$ es la unión **disjunta** de todos los intervalos borrados. Usa la aditividad numerable para calcular $m(\hat{\mathcal{C}})$.`,
    sol: r`Los intervalos borrados son abiertos y disjuntos dos a dos, y en la etapa $k$ hay $2^{k-1}$ de longitud $\ell_k$. Por aditividad numerable ([[thm-3.2]]),
$$m\big([0,1]\smallsetminus\hat{\mathcal{C}}\big)=\sum_{k\ge1}2^{k-1}\ell_k .$$
$\hat{\mathcal{C}}$ es cerrado, luego medible, y como todo vive en $[0,1]$ (medida finita),
$$m(\hat{\mathcal{C}})=1-\sum_{k\ge1}2^{k-1}\ell_k>0 .$$
Eso es (a). Compara con el Ejercicio 3: la diferencia es que allí lo borrado sumaba exactamente $1$.` },

  { id: '4.3', t: 'Los intervalos que quedan se encogen',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva.`,
    q: r`Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ el intervalo de la etapa $n$ que lo contiene. ¿Por qué $|I_n|\to0$?`,
    sol: r`Cada intervalo de la etapa $n$ nace partiendo un intervalo de la etapa $n-1$ en dos hijos, tras quitarle un trozo central. Luego cada hijo mide **a lo sumo la mitad** que su padre:
$$|I_n|\ \le\ \tfrac12|I_{n-1}|\ \le\ \cdots\ \le\ 2^{-n}|I_0|=2^{-n}\ \xrightarrow[n\to\infty]{}\ 0 .$$
(También vale el recuento global —en la etapa $n$ hay $2^{n}$ intervalos de longitud total $\le1$— pero solo porque en esta construcción todos los intervalos de una misma etapa miden igual; el argumento del padre y el hijo no necesita esa simetría.)` },

  { id: '4.4', t: 'Puntos de fuera acercándose',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva. Ya establecido: si $x\in\hat{\mathcal{C}}$ y $I_n$ es la componente de la etapa $n$ que lo contiene, entonces $|I_n|\to0$.`,
    q: r`Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ la componente de la etapa $n$ que lo contiene, con $|I_n|\to0$. Localiza puntos $x_n\notin\hat{\mathcal{C}}$ con $x_n\to x$. Eso es (b).`,
    sol: r`En el centro de $I_n$ se borra, en la etapa $n+1$, un intervalo abierto $J_n\subset I_n$ de longitud $\ell_{n+1}$. Toma $x_n$ = el centro de $J_n$.

Entonces $x_n\notin\hat{\mathcal{C}}$ (está borrado) y $x_n, x\in I_n$, luego $|x_n-x|\le|I_n|\to0$. Y $J_n$ es el subintervalo del complemento con $|J_n|=\ell_{n+1}\to0$.` },

  { id: '4.5', t: 'Perfecto y con interior vacío',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva. Ya establecido (b): todo $x\in\hat{\mathcal{C}}$ es límite de puntos $x_n\notin\hat{\mathcal{C}}$.`,
    q: r`Deduce de (b) que $\hat{\mathcal{C}}$ no contiene ningún intervalo abierto y que no tiene puntos aislados. Eso es (c).`,
    sol: r`**Interior vacío:** por (b), todo $x\in\hat{\mathcal{C}}$ tiene puntos del complemento arbitrariamente cerca; luego ningún entorno de $x$ está contenido en $\hat{\mathcal{C}}$, es decir, $\hat{\mathcal{C}}$ no contiene intervalos abiertos.

**Sin puntos aislados:** los extremos de los intervalos borrados están en $\hat{\mathcal{C}}$ (no se borran nunca). Los extremos de $J_n$ distan de $x$ a lo sumo $|I_n|\to0$ y son distintos de $x$ (porque $x\notin J_n$). Como $\hat{\mathcal{C}}$ es además cerrado, es perfecto.

Nota lo raro del bicho: mide $>0$ pero no contiene ni un intervalo.` },

  { id: '4.6', t: 'No numerable',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva.`,
    q: r`¿Por qué $\hat{\mathcal{C}}$ es no numerable? Da el argumento de codificación.`,
    sol: r`En cada etapa, cada intervalo se parte en dos hijos, izquierdo y derecho. A cada sucesión $(\epsilon_1,\epsilon_2,\ldots)\in\lbrace L,R\rbrace^{\mathbb{N}}$ le corresponde una cadena de intervalos cerrados encajados cuyas longitudes tienden a $0$; por el principio de los intervalos encajados, la intersección es **un** punto de $\hat{\mathcal{C}}$.

Sucesiones distintas dan puntos distintos (se separan en la primera etapa en que difieren). Así hay una inyección de $\lbrace L,R\rbrace^{\mathbb{N}}$, que tiene el cardinal del continuo, en $\hat{\mathcal{C}}$. Eso es (d).

(Atajo alternativo: $m(\hat{\mathcal{C}})>0$ y todo conjunto numerable es nulo.)` }
],

/* ---------------------------------------------------------- 5 */
'5': [
  { id: '5.1', t: 'Los $\\mathcal{O}_n$ decrecen',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Con $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$, comprueba que $\mathcal{O}_n$ es abierto y que $\mathcal{O}_1\supset\mathcal{O}_2\supset\cdots$`,
    sol: r`La función $x\mapsto d(x,E)$ es $1$-Lipschitz, luego continua, y $\mathcal{O}_n$ es la preimagen del abierto $[0,1/n)$: abierto.

Y si $d(x,E)<1/(n+1)$ entonces $d(x,E)<1/n$, luego $\mathcal{O}_{n+1}\subset\mathcal{O}_n$.` },

  { id: '5.2', t: 'La intersección es la clausura',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Prueba que $\bigcap_{n\ge1}\mathcal{O}_n=\overline{E}$. ¿Qué vale entonces cuando $E$ es cerrado?`,
    sol: r`$x\in\bigcap_n\mathcal{O}_n$ significa $d(x,E)<1/n$ para todo $n$, es decir $d(x,E)=0$, que es exactamente $x\in\overline{E}$.

Si $E$ es cerrado, $\overline{E}=E$ y la intersección es $E$.` },

  { id: '5.3', t: 'Dónde entra la hipótesis de medida finita',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Enuncia el [[cor-3.3|Corolario 3.3(ii)]] y di qué hipótesis extra pide, además de $\mathcal{O}_n\searrow E$.`,
    sol: r`Si $E_1\supset E_2\supset\cdots$ son medibles y **$m(E_1)<\infty$**, entonces $m\big(\bigcap_n E_n\big)=\lim_n m(E_n)$.

La hipótesis de finitud es imprescindible: sin ella el resultado es falso (ver el escalón 5.5). Aquí se aplica con $E_n=\mathcal{O}_n$.` },

  { id: '5.4', t: 'El caso compacto',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es. Ya establecido: los $\mathcal{O}_n$ son abiertos y decrecientes, $\bigcap_n\mathcal{O}_n=\overline{E}$, y el Corolario 3.3(ii) exige además que algún $m(\mathcal{O}_{n_0})$ sea finito.`,
    q: r`Junta las tres piezas —$\mathcal{O}_n$ abiertos y decrecientes, $\bigcap_n\mathcal{O}_n=\overline{E}$, y la hipótesis de medida finita del Corolario 3.3(ii)— para probar (a): si $E$ es compacto, $m(E)=\lim_n m(\mathcal{O}_n)$.`,
    sol: r`$E$ compacto $\Rightarrow$ $E$ cerrado y acotado. Cerrado da $\bigcap_n\mathcal{O}_n=E$ (5.2); acotado da que $\mathcal{O}_1$ está contenido en un entorno acotado de $E$, luego $m(\mathcal{O}_1)<\infty$.

Los $\mathcal{O}_n$ son abiertos (medibles) y decrecen, así que el [[cor-3.3|Corolario 3.3(ii)]] se aplica y da $\lim_n m(\mathcal{O}_n)=m\big(\bigcap_n\mathcal{O}_n\big)=m(E)$.` },

  { id: '5.5', t: 'Los dos contraejemplos',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Encuentra: (i) un cerrado **no acotado** donde falle; (ii) un abierto **acotado** donde falle. Identifica en cada caso qué hipótesis de (a) se rompe.`,
    sol: r`**(i) Cerrado no acotado.** $E=\mathbb{Z}\subset\mathbb{R}$: es cerrado y $m(E)=0$, pero $\mathcal{O}_n=\bigcup_{k\in\mathbb{Z}}(k-1/n,k+1/n)$ tiene medida $\infty$ para todo $n$. Falla la **medida finita**.

**(ii) Abierto acotado.** Enumera $\mathbb{Q}\cap[0,1]=\lbrace q_j\rbrace$ y toma $E=\bigcup_j (q_j-\varepsilon 2^{-j-2},\,q_j+\varepsilon 2^{-j-2})\cap(0,1)$, que es abierto con $m(E)\le\varepsilon<1$. Como $E$ es denso en $[0,1]$, $\overline{E}=[0,1]$ y $m(\mathcal{O}_n)\to m([0,1])=1\ne m(E)$. Falla que $E$ sea **cerrado**: la intersección da $\overline{E}$, no $E$.` }
],

/* ---------------------------------------------------------- 6 */
'6': [
  { id: '6.1', t: 'Escribir la bola con la unidad',
    ctx: r`**Medida de una bola.** $B=B_r(x_0)$ es la bola abierta de radio $r$ en $\mathbb{R}^d$, $B_1=\lbrace x:|x|<1\rbrace$ es la unidad y $v_d=m(B_1)$. Objetivo: $m(B)=v_dr^d$.`,
    q: r`Sea $B=B_r(x_0)=\lbrace x:|x-x_0|<r\rbrace$ y $B_1=\lbrace x:|x|<1\rbrace$. Escribe $B$ en términos de $B_1$ usando una traslación y una dilatación.`,
    sol: r`$B_r(x_0)=x_0+r\,B_1$, porque $|x-x_0|<r \iff \big|\tfrac{x-x_0}{r}\big|<1 \iff \tfrac{x-x_0}{r}\in B_1 \iff x\in x_0+rB_1$.` },

  { id: '6.2', t: 'Las dos invariancias que hacen falta',
    ctx: r`**Medida de una bola.** $B=B_r(x_0)$ es la bola abierta de radio $r$ en $\mathbb{R}^d$, $B_1=\lbrace x:|x|<1\rbrace$ es la unidad y $v_d=m(B_1)$. Objetivo: $m(B)=v_dr^d$.`,
    q: r`Enuncia las dos propiedades de la medida de Lebesgue en $\mathbb{R}^d$ que vas a usar: invariancia por traslación y comportamiento bajo dilataciones.`,
    sol: r`Para todo medible $E\subset\mathbb{R}^d$, todo $h\in\mathbb{R}^d$ y todo $\delta>0$:
$$m(E+h)=m(E),\qquad m(\delta E)=\delta^{d}\,m(E).$$
La primera porque trasladar un cubo no cambia su volumen (y $m_*$ se define por recubrimientos con cubos); la segunda porque dilatar un cubo de lado $\ell$ da un cubo de lado $\delta\ell$, y $(\delta\ell)^d=\delta^d\ell^d$.

Las dos preservan además la **medibilidad**, porque traslaciones y dilataciones son homeomorfismos: llevan abiertos en abiertos, que es lo que pide la definición de conjunto medible.` },

  { id: '6.3', t: 'Rematar',
    ctx: r`**Medida de una bola.** $B=B_r(x_0)$ es la bola abierta de radio $r$ en $\mathbb{R}^d$, $B_1=\lbrace x:|x|<1\rbrace$ es la unidad y $v_d=m(B_1)$. Objetivo: $m(B)=v_dr^d$. Ya establecido: $B_r(x_0)=x_0+r\,B_1$; y $m$ es invariante por traslaciones con $m(\lambda E)=\lambda^{d}m(E)$.`,
    q: r`Combina $B_r(x_0)=x_0+r\,B_1$ con la invariancia por traslación y el comportamiento bajo dilataciones para obtener $m(B)=v_d r^d$, con $v_d=m(B_1)$.`,
    sol: r`$$m(B)=m(x_0+rB_1)\overset{\text{trasl.}}{=}m(rB_1)\overset{\text{dilat.}}{=}r^{d}m(B_1)=v_d\,r^{d}.$$
Observa que no hace falta calcular $v_d$: la homogeneidad en $r$ sale gratis de las invariancias.` }
],

/* ---------------------------------------------------------- 7 */
'7': [
  { id: '7.1', t: 'Qué le hace $\\alpha$ a un rectángulo',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$.`,
    q: r`Sea $R=[a_1,b_1]\times\cdots\times[a_d,b_d]$ y $\alpha=(\alpha_1,\dots,\alpha_d)$ con $\alpha_i>0$. Describe $\alpha R$ y calcula $|\alpha R|$.`,
    sol: r`$\alpha R=[\alpha_1a_1,\alpha_1b_1]\times\cdots\times[\alpha_da_d,\alpha_db_d]$: sigue siendo un rectángulo, con el lado $i$-ésimo multiplicado por $\alpha_i$. Luego
$$|\alpha R|=\prod_{i=1}^{d}\alpha_i(b_i-a_i)=\alpha_1\cdots\alpha_d\,|R| .$$
Ojo: $\alpha Q$ **no** es un cubo aunque $Q$ lo sea, salvo que todos los $\alpha_i$ sean iguales. Por eso hace falta el Ejercicio 15.` },

  { id: '7.2', t: 'Recubrimientos de ida y de vuelta',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$.`,
    q: r`Si $E\subset\bigcup_j R_j$, comprueba que $\alpha E\subset\bigcup_j \alpha R_j$, y que la correspondencia $R\mapsto \alpha R$ es una biyección entre recubrimientos de $E$ y de $\alpha E$.`,
    sol: r`Si $x\in E$ está en $R_j$, entonces $\alpha x\in\alpha R_j$: luego $\alpha E\subset\bigcup_j\alpha R_j$.

Y la aplicación $x\mapsto\alpha x$ es biyectiva con inversa $x\mapsto\alpha^{-1}x$, $\alpha^{-1}=(1/\alpha_1,\dots,1/\alpha_d)$, así que todo recubrimiento de $\alpha E$ por rectángulos viene de uno de $E$. Las dos direcciones son simétricas.` },

  { id: '7.3', t: 'La igualdad para $m_*$',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$. Ya establecido: $|\alpha R|=\alpha_1\cdots\alpha_d\,|R|$, y $R\mapsto\alpha R$ biyecta los recubrimientos de $E$ por rectángulos con los de $\alpha E$.`,
    q: r`Usando el Ejercicio 15 ($m_*$ se puede calcular con rectángulos), que $|\alpha R|=\alpha_1\cdots\alpha_d|R|$ y que $R\mapsto\alpha R$ biyecta recubrimientos, prueba que $m_*(\alpha E)=\alpha_1\cdots\alpha_d\, m_*(E)$ para todo $E\subset\mathbb{R}^d$.`,
    sol: r`Sea $c=\alpha_1\cdots\alpha_d$. Dado un recubrimiento $E\subset\bigcup_j R_j$ por rectángulos, $\lbrace\alpha R_j\rbrace$ recubre $\alpha E$ y cuesta $\sum_j|\alpha R_j| = c\sum_j|R_j|$. Tomando ínfimos y usando el Ejercicio 15,
$$m_*(\alpha E)\le c\, m_*(E).$$
Aplicando lo mismo a $\alpha^{-1}$ y al conjunto $\alpha E$: $m_*(E)=m_*(\alpha^{-1}(\alpha E))\le c^{-1}m_*(\alpha E)$, o sea $c\,m_*(E)\le m_*(\alpha E)$. Las dos desigualdades dan la igualdad.` },

  { id: '7.4', t: 'De $m_*$ a la medibilidad',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$. Ya establecido: $m_*(\alpha E)=\alpha_1\cdots\alpha_d\,m_*(E)$ para **todo** $E$, medible o no.`,
    q: r`Falta ver que $\alpha E$ es medible cuando $E$ lo es. ¿Por qué basta observar que $x\mapsto\alpha x$ es un homeomorfismo?`,
    sol: r`$E$ medible significa: para todo $\varepsilon>0$ hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$.

Dado $\varepsilon>0$, elige $\mathcal{O}\supset E$ abierto con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon/c$. Entonces $\alpha\mathcal{O}$ es **abierto** (la aplicación es un homeomorfismo), contiene a $\alpha E$, y
$$\alpha\mathcal{O}\smallsetminus\alpha E=\alpha(\mathcal{O}\smallsetminus E)\ \Rightarrow\ m_*(\alpha\mathcal{O}\smallsetminus\alpha E)=c\,m_*(\mathcal{O}\smallsetminus E)<\varepsilon .$$
Luego $\alpha E$ es medible, y por 7.3 su medida es $c\,m(E)$.` }
],

/* ---------------------------------------------------------- 8 */
'8': [
  { id: '8.1', t: 'La cota de Lipschitz',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea.`,
    q: r`Sea $L:\mathbb{R}^d\to\mathbb{R}^d$ lineal. ¿Por qué existe $M$ con $|L(x)-L(x')|\le M|x-x'|$? Deduce dónde cabe la imagen de un cubo de lado $\ell$.`,
    sol: r`$L$ es lineal en dimensión finita, luego acotada: con $M=\|L\|$ se tiene $|L(v)|\le M|v|$, y por linealidad $|L(x)-L(x')|=|L(x-x')|\le M|x-x'|$.

Un cubo $Q$ de lado $\ell$ tiene diámetro $\sqrt d\,\ell$, luego $L(Q)$ tiene diámetro $\le M\sqrt d\,\ell$ y cabe en un cubo de lado $c_d M\ell$ con $c_d=2\sqrt d$. Por tanto $|L(Q)|\le (c_dM)^d|Q|$ en el sentido de que $L(Q)$ está dentro de un cubo de ese volumen.` },

  { id: '8.2', t: 'Los nulos van a nulos',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea. Ya establecido: $|L(x)-L(x')|\le M|x-x'|$, luego $L$ mete un cubo de lado $\ell$ dentro de un cubo de lado $c_dM\ell$.`,
    q: r`Prueba que si $m(E)=0$ entonces $m(L(E))=0$.`,
    sol: r`Dado $\varepsilon>0$, hay cubos $\lbrace Q_j\rbrace$ con $E\subset\bigcup_j Q_j$ y $\sum_j|Q_j|<\varepsilon$. Entonces $L(E)\subset\bigcup_j L(Q_j)$ y, por 8.1, cada $L(Q_j)$ cabe en un cubo $\tilde Q_j$ con $|\tilde Q_j|\le (c_dM)^d|Q_j|$. Por subaditividad,
$$m_*(L(E))\le\sum_j|\tilde Q_j|\le (c_dM)^d\varepsilon .$$
Como $\varepsilon$ es arbitrario, $m_*(L(E))=0$, y todo conjunto de medida exterior nula es medible (completitud).` },

  { id: '8.3', t: 'Los cerrados van a $F_\\sigma$',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea.`,
    q: r`Prueba que si $F$ es cerrado, $L(F)$ es un $F_\sigma$. (Cuidado: la imagen continua de un cerrado **no** tiene por qué ser cerrada.)`,
    sol: r`Escribe $F=\bigcup_{n\ge1}\big(F\cap\overline{B_n(0)}\big)$: cada $K_n=F\cap\overline{B_n(0)}$ es cerrado y acotado, o sea **compacto**.

$L$ es continua y la imagen continua de un compacto es compacta, luego cerrada. Así
$$L(F)=\bigcup_{n\ge1}L(K_n)$$
es unión numerable de cerrados: un $F_\sigma$. En particular es boreliano y medible.

Por la misma descomposición, la imagen de un $F_\sigma$ es un $F_\sigma$.` },

  { id: '8.4', t: 'Montar la estructura de un medible',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea. Ya establecido: $L$ manda conjuntos nulos en nulos y cerrados en $F_\sigma$.`,
    q: r`Enuncia el [[cor-3.5|Corolario 3.5(ii)]] y úsalo, junto con «$L$ manda nulos en nulos» y «$L$ manda cerrados en $F_\sigma$», para concluir que $L(E)$ es medible.`,
    sol: r`**Corolario 3.5(ii):** $E$ es medible si y solo si $E=F\cup Z$ con $F$ un $F_\sigma$ y $m(Z)=0$.

Entonces $L(E)=L(F)\cup L(Z)$. Por 8.3, $L(F)$ es un $F_\sigma$ (medible); por 8.2, $m(L(Z))=0$ (medible). Unión de dos medibles: $L(E)$ es medible. ∎

(La fórmula $m(L(E))=|\det L|\,m(E)$ es más fina y se ve en el Cap. 2.)` }
],

/* ---------------------------------------------------------- 9 */
'9': [
  { id: '9.1', t: 'Qué es la frontera de una clausura',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$.`,
    q: r`Si $\mathcal{O}$ es abierto, escribe $\partial\overline{\mathcal{O}}$ en términos de $\overline{\mathcal{O}}$ y su interior. ¿Cuándo es "gorda"?`,
    sol: r`$\partial\overline{\mathcal{O}}=\overline{\mathcal{O}}\smallsetminus\operatorname{int}(\overline{\mathcal{O}})$, porque $\overline{\mathcal{O}}$ es cerrado y por tanto coincide con su clausura.

Será gorda si $\overline{\mathcal{O}}$ contiene un conjunto de medida positiva que **no** toca el interior. La estrategia: fabricar $\mathcal{O}$ cuya clausura se trague un Cantor gordo $\hat{\mathcal{C}}$, que tiene interior vacío.` },

  { id: '9.2', t: 'La construcción',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor de medida positiva (Ejercicio 4) y $\mathcal{O}$ es la unión de los intervalos borrados en las etapas **impares**.`,
    q: r`Sea $\hat{\mathcal{C}}\subset[0,1]$ un Cantor de medida positiva (Ejercicio 4). Define $\mathcal{O}$ como la unión de los intervalos borrados en las etapas **impares**. ¿Por qué es abierto y por qué no es todo el complemento?`,
    sol: r`Es unión de intervalos abiertos, luego abierto.

No es todo el complemento porque nos quedamos solo con las etapas $1,3,5,\ldots$; los intervalos de las etapas pares quedan fuera de $\mathcal{O}$. Esa asimetría es la que impedirá que $\overline{\mathcal{O}}$ tenga interior donde no queremos.` },

  { id: '9.3', t: 'Los huecos pares no tocan la clausura',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}$ es un Cantor de medida positiva y $\mathcal{O}$ es la unión de sus intervalos borrados de etapa **impar**.`,
    q: r`Sea $J$ un hueco borrado en una etapa **par**. Prueba que $J\cap\overline{\mathcal{O}}=\emptyset$. (Este es el paso que hace falta luego para el interior.)`,
    sol: r`Primero, $J\cap\mathcal{O}=\emptyset$: una vez que un intervalo se borra, la construcción no vuelve a tocar su interior, así que dentro de $J$ no hay huecos de ninguna otra etapa —ni pares ni impares—, y $\mathcal{O}$ está hecho solo de huecos.

Ahora bien, $J$ es **abierto**. Y un abierto disjunto de un conjunto es también disjunto de su clausura: si $J$ cortara a $\overline{\mathcal{O}}$ en un punto $p$, entonces $J$ sería un entorno de $p$, luego cortaría a $\mathcal{O}$, contradicción.

Por tanto $J\cap\overline{\mathcal{O}}=\emptyset$.` },

  { id: '9.4', t: '$\\hat{\\mathcal{C}}$ queda dentro de la clausura',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}$ es un Cantor de medida positiva y $\mathcal{O}$ es la unión de sus intervalos borrados de etapa **impar**. Ya establecido: si $x\in\hat{\mathcal{C}}$, la componente $I_n$ de la etapa $n$ que lo contiene cumple $|I_n|\to0$.`,
    q: r`Prueba que $\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$.`,
    sol: r`Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ el intervalo de la etapa $n$ que lo contiene, con $|I_n|\to0$ (escalón 4.3). Dentro de $I_n$, en la etapa $n+1$, se borra un intervalo central; eligiendo $n$ **par** ese intervalo pertenece a una etapa impar, luego está en $\mathcal{O}$.

Así hay puntos de $\mathcal{O}$ a distancia $\le|I_n|\to0$ de $x$: $x\in\overline{\mathcal{O}}$.` },

  { id: '9.5', t: 'Rematar con el interior vacío',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}$ es un Cantor de medida positiva y $\mathcal{O}$ es la unión de sus intervalos borrados de etapa **impar**. Ya establecido: los huecos de etapa **par** no cortan a $\overline{\mathcal{O}}$, y $\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$.`,
    q: r`Sabiendo que los huecos de etapa **par** son disjuntos de $\overline{\mathcal{O}}$ y que $\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$, prueba que ningún $x\in\hat{\mathcal{C}}$ está en $\operatorname{int}(\overline{\mathcal{O}})$, y concluye $m(\partial\overline{\mathcal{O}})>0$.`,
    sol: r`Sea $x\in\hat{\mathcal{C}}$. Por 9.4 ya sabemos que $x\in\overline{\mathcal{O}}$.

Veamos que $x\notin\operatorname{int}(\overline{\mathcal{O}})$. Repite el argumento de 9.4 pero con $n$ **impar**: el hueco central de $I_n$ se borra en la etapa $n+1$, que es **par**, luego por 9.3 es disjunto de $\overline{\mathcal{O}}$; y dista de $x$ a lo sumo $|I_n|\to0$. Así, todo entorno de $x$ contiene puntos que **no** están en $\overline{\mathcal{O}}$, y por tanto $x$ no es interior.

Uniendo ambas cosas,
$$\hat{\mathcal{C}}\ \subset\ \overline{\mathcal{O}}\smallsetminus\operatorname{int}(\overline{\mathcal{O}})\ =\ \partial\overline{\mathcal{O}},$$
y por monotonía $m(\partial\overline{\mathcal{O}})\ \ge\ m(\hat{\mathcal{C}})>0$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 10 */
'10': [
  { id: '10.1', t: 'La sucesión decrece',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$.`,
    q: r`Con $f_n=F_1F_2\cdots F_n$ y $0\le F_k\le1$, prueba que $0\le f_n\le 1$ y $f_{n+1}\le f_n$. ¿Qué garantiza eso?`,
    sol: r`Un producto de números de $[0,1]$ está en $[0,1]$, luego $0\le f_n\le1$. Y
$$f_{n+1}=f_n\,F_{n+1}\le f_n\cdot 1=f_n .$$
Una sucesión decreciente y acotada inferiormente converge en **cada** punto: existe $f(x)=\lim_n f_n(x)$. Eso es (a).` },

  { id: '10.2', t: '$f$ vale 1 sobre el Cantor gordo',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$. Ya establecido: $f_n$ decrece y $0\le f_n\le1$, luego el límite puntual $f$ existe.`,
    q: r`Si $x\in\hat{\mathcal{C}}$, ¿cuánto vale $F_k(x)$ para cada $k$? ¿Y $f(x)$?`,
    sol: r`$F_k$ vale $1$ **fuera** de los intervalos borrados en la etapa $k$. Si $x\in\hat{\mathcal{C}}$, $x$ no fue borrado en ninguna etapa, luego $F_k(x)=1$ para todo $k$.

Por tanto $f_n(x)=1$ para todo $n$ y $f(x)=1$.` },

  { id: '10.3', t: 'Ceros arbitrariamente cerca',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$. Ya establecido: $f=1$ sobre $\hat{\mathcal{C}}$.`,
    q: r`Encuentra puntos $x_n\to x$ (con $x\in\hat{\mathcal{C}}$) donde $f(x_n)=0$.`,
    sol: r`Toma $x_n$ = el **centro** del intervalo borrado en la etapa $n+1$ dentro de $I_n$, el intervalo de la etapa $n$ que contiene a $x$ (escalón 4.4). Ahí $F_{n+1}(x_n)=0$ por construcción, luego $f_m(x_n)=0$ para todo $m\ge n+1$ y $f(x_n)=0$.

Y $|x_n-x|\le|I_n|\to0$.` },

  { id: '10.4', t: 'Discontinua en todo $\\hat{\\mathcal{C}}$, y la moraleja',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$. Ya establecido: $f=1$ en $\hat{\mathcal{C}}$ y hay puntos $x_n\to x$ con $f(x_n)=0$, para todo $x\in\hat{\mathcal{C}}$.`,
    q: r`Concluye (b) y explica por qué $f$ no es Riemann-integrable pese a ser límite decreciente de continuas.`,
    sol: r`**(b)** En todo entorno de $x\in\hat{\mathcal{C}}$ hay puntos con $f=0$ (escalón 10.3) mientras que $f(x)=1$ (escalón 10.2). Luego $f$ es discontinua en $x$, para **todo** $x\in\hat{\mathcal{C}}$.

**No Riemann-integrable.** El conjunto de discontinuidades contiene a $\hat{\mathcal{C}}$, de medida positiva. Por el criterio de Lebesgue (Problema 4), una función acotada es Riemann-integrable si y solo si sus discontinuidades forman un conjunto nulo. Luego $f$ no lo es.

La moraleja: la clase de las Riemann-integrables **no es cerrada** por límites monótonos acotados. La de Lebesgue sí, y de ahí el teorema de convergencia monótona del Cap. 2.` }
],

/* ---------------------------------------------------------- 11 */
'11': [
  { id: '11.1', t: 'El primer dígito',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$.`,
    q: r`Sea $A_1\subset[0,1]$ el conjunto de los $x$ cuyo **primer** dígito decimal no es $4$. Descríbelo y calcula $m(A_1)$.`,
    sol: r`$A_1$ es la unión de los $9$ intervalos $[j/10,(j+1)/10]$ con $j\in\lbrace0,1,2,3,5,6,7,8,9\rbrace$ (se cae $[4/10,5/10]$).

$m(A_1)=9\cdot\tfrac1{10}=\tfrac9{10}$.` },

  { id: '11.2', t: 'La recurrencia decimal',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$.`,
    q: r`Sea $A_k$ el conjunto de los $x$ cuyos $k$ primeros dígitos no son $4$. Halla $m(A_k)$.`,
    sol: r`Dentro de cada intervalo superviviente de longitud $10^{-(k-1)}$ se repite el paso 1 a escala: sobreviven $9$ de sus $10$ subintervalos. Luego $A_k$ consta de $9^k$ intervalos de longitud $10^{-k}$ y
$$m(A_k)=\Big(\frac{9}{10}\Big)^{k}.$$` },

  { id: '11.3', t: 'Los bordes ambiguos no molestan',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$.`,
    q: r`Algunos $x$ tienen dos expansiones decimales (por ejemplo $0{,}4=0{,}3999\ldots$). ¿Por qué eso no afecta al valor de $m(A)$?`,
    sol: r`Los números con dos expansiones decimales son exactamente los racionales de la forma $p/10^{n}$, y de esos hay una cantidad **numerable**: forman un conjunto $Z$ con $m(Z)=0$ (escalón 14.3).

El problema real es que "$A$" ni siquiera está bien definido hasta decidir qué expansión se usa: las dos versiones posibles de $A$ difieren en un subconjunto de $Z$. Pero como $m(Z)=0$, ambas tienen la **misma medida**, así que la ambigüedad no afecta a la respuesta. (Lo mismo pasaba en el Ejercicio 2 con las expansiones ternarias.)` },

  { id: '11.4', t: 'Pasar al límite',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$. Ya establecido: si $A_k$ son los $x$ sin ningún $4$ entre los $k$ primeros dígitos, $m(A_k)=(9/10)^{k}$.`,
    q: r`Escribe $A$ como intersección de los $A_k$ y aplica el corolario adecuado para obtener $m(A)$.`,
    sol: r`$A=\bigcap_{k\ge1}A_k$, y los $A_k$ son cerrados (uniones finitas de intervalos cerrados), luego medibles, y **decrecen**: $A_1\supset A_2\supset\cdots$

Como $m(A_1)=9/10<\infty$, el [[cor-3.3|Corolario 3.3(ii)]] da
$$m(A)=\lim_{k\to\infty}m(A_k)=\lim_{k\to\infty}\Big(\frac{9}{10}\Big)^{k}=0 .$$
Es un Cantor en base $10$: no numerable, pero de medida cero.` }
],

/* ---------------------------------------------------------- 12 */
'12': [
  { id: '12.1', t: 'Qué dice el Teorema 1.3 y por qué es especial de $\\mathbb{R}$',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos.`,
    q: r`Enuncia el [[thm-1.3|Teorema 1.3]]. ¿Qué propiedad de $\mathbb{R}$ usa su demostración y falla en $\mathbb{R}^2$?`,
    sol: r`**Teorema 1.3.** Todo abierto $\mathcal{O}\subset\mathbb{R}$ es unión **numerable y disjunta** de intervalos abiertos.

La demostración usa las componentes conexas de $\mathcal{O}$: en $\mathbb{R}$ los conexos son exactamente los intervalos, así que las componentes ya son intervalos abiertos. En $\mathbb{R}^2$ los conexos abiertos son cualquier cosa (un disco, una corona…), no rectángulos, y ahí muere el argumento.` },

  { id: '12.2', t: 'Un punto frontera atrapado dentro',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos.`,
    q: r`Supón $D=\bigsqcup_j R_j$ (disco abierto, rectángulos abiertos disjuntos). Prueba que existe $p\in D$ con $p\in\partial R_1$.`,
    sol: r`$R_1\subsetneq D$: un rectángulo abierto nunca es un disco abierto. Toma $q\in R_1$ y $q'\in D\smallsetminus R_1$; como $D$ es conexo por caminos, une $q$ con $q'$ por un camino dentro de $D$.

El camino empieza dentro de $R_1$ y acaba fuera, luego corta a $\partial R_1$ en algún $p$, y ese $p$ está en $D$.` },

  { id: '12.3', t: 'La contradicción',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos. Ya establecido: si el disco abierto fuera $D=\bigsqcup_j R_j$, existiría un punto $p\in D$ perteneciente a $\partial R_1$.`,
    q: r`Sea $p\in D$ un punto que está en $\partial R_1$. Deriva la contradicción con que los $R_j$ sean disjuntos.`,
    sol: r`$p\in D=\bigsqcup_j R_j$, y $p\notin R_1$ (porque $R_1$ es abierto y $p\in\partial R_1$). Luego $p\in R_k$ para algún $k\ne1$.

$R_k$ es abierto, así que contiene una bola $B_\varepsilon(p)$. Y $p\in\partial R_1$ significa que **toda** bola centrada en $p$ corta a $R_1$. Luego $B_\varepsilon(p)\cap R_1\ne\emptyset$, es decir $R_k\cap R_1\ne\emptyset$: contradice la disjunción. Eso es (a).` },

  { id: '12.4', t: 'El caso conexo general',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos. Ya establecido (a): un disco abierto no es unión disjunta de rectángulos abiertos, por el argumento del punto frontera atrapado.`,
    q: r`Adapta el argumento para probar (b): un abierto **conexo** $\Omega$ es unión disjunta de rectángulos abiertos si y solo si es él mismo un rectángulo abierto.`,
    sol: r`($\Leftarrow$) Trivial: $\Omega$ se descompone en sí mismo.

($\Rightarrow$) Supón $\Omega=\bigsqcup_j R_j$ con más de un $R_j$. El argumento de 12.2–12.3 no usó que $D$ fuera un disco, solo que era abierto y conexo y que $R_1\ne\Omega$: da la misma contradicción.

Dicho de otro modo: cada $R_j$ resulta ser abierto **y cerrado** en $\Omega$ (los puntos de $\partial R_j\cap\Omega$ tendrían que estar en otro $R_k$, imposible). Por conexión solo puede haber uno, luego $\Omega=R_1$.` }
],

/* ---------------------------------------------------------- 13 */
'13': [
  { id: '13.1', t: 'Todo cerrado es $G_\\delta$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados.`,
    q: r`Sea $F$ cerrado y $\mathcal{O}_n=\lbrace x: d(x,F)<1/n\rbrace$. Prueba que $F=\bigcap_n\mathcal{O}_n$.`,
    sol: r`Cada $\mathcal{O}_n$ es abierto (preimagen de $[0,1/n)$ por la función continua $d(\cdot,F)$).

$\subset$: si $x\in F$, $d(x,F)=0<1/n$ para todo $n$.
$\supset$: si $x\in\bigcap_n\mathcal{O}_n$ entonces $d(x,F)=0$, luego $x\in\overline{F}=F$ por ser $F$ cerrado.

Así $F$ es intersección numerable de abiertos: un $G_\delta$.` },

  { id: '13.2', t: 'Todo abierto es $F_\\sigma$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados. Ya establecido: todo cerrado es un $G_\delta$.`,
    q: r`Deduce por complementación que todo abierto es un $F_\sigma$. Eso completa (a).`,
    sol: r`Sea $\mathcal{U}$ abierto. Entonces $F=\mathcal{U}^{c}$ es cerrado, y por 13.1 $F=\bigcap_n\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos.

Tomando complementos, $\mathcal{U}=F^{c}=\bigcup_n\mathcal{O}_n^{c}$, unión numerable de cerrados: un $F_\sigma$.

(Directo, sin pasar por 13.1: $\mathcal{U}=\bigcup_n\lbrace x: d(x,\mathcal{U}^{c})\ge 1/n\rbrace$.)` },

  { id: '13.3', t: '$\\mathbb{Q}$ es un $F_\\sigma$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados.`,
    q: r`Comprueba que $\mathbb{Q}$ es un $F_\sigma$. ¿Y por qué **no** es un abierto ni un cerrado?`,
    sol: r`$\mathbb{Q}=\bigcup_{q\in\mathbb{Q}}\lbrace q\rbrace$ es unión numerable de conjuntos unipuntuales, que son cerrados: es un $F_\sigma$.

No es abierto (todo intervalo contiene irracionales) ni cerrado ($\overline{\mathbb{Q}}=\mathbb{R}\ne\mathbb{Q}$).` },

  { id: '13.4', t: 'Baire mata la posibilidad de que sea $G_\\delta$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados. Ya establecido: $\mathbb{Q}$ es un $F_\sigma$ (unión numerable de puntos).`,
    q: r`Supón $\mathbb{Q}=\bigcap_n\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos. Prueba que cada $\mathcal{O}_n$ es **denso** y llega a una contradicción con el teorema de Baire. Eso da (b).`,
    sol: r`Cada $\mathcal{O}_n\supset\mathbb{Q}$, que es denso, luego $\mathcal{O}_n$ es abierto denso.

Enumera $\mathbb{Q}=\lbrace q_1,q_2,\ldots\rbrace$ y considera $U_k=\mathbb{R}\smallsetminus\lbrace q_k\rbrace$, también abierto y denso. Entonces
$$\Big(\bigcap_n\mathcal{O}_n\Big)\cap\Big(\bigcap_k U_k\Big)=\mathbb{Q}\cap(\mathbb{R}\smallsetminus\mathbb{Q})=\emptyset .$$
Pero es una intersección **numerable de abiertos densos** en el espacio métrico completo $\mathbb{R}$, que por el teorema de Baire tiene que ser densa, en particular no vacía. Contradicción: $\mathbb{Q}$ es $F_\sigma$ y no $G_\delta$.` },

  { id: '13.5', t: 'Ni lo uno ni lo otro',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados. Ya establecido: $\mathbb{Q}$ es un $F_\sigma$ que no es $G_\delta$, y los irracionales son un $G_\delta$ que no es $F_\sigma$.`,
    q: r`Construye un boreliano que no sea $G_\delta$ ni $F_\sigma$. Eso es (c).`,
    sol: r`Toma
$$A=\big(\mathbb{Q}\cap(0,1)\big)\ \cup\ \big((\mathbb{R}\smallsetminus\mathbb{Q})\cap(2,3)\big).$$
Es boreliano (operaciones numerables sobre abiertos y cerrados).

**No es $G_\delta$:** si lo fuera, $A\cap(0,1)=\mathbb{Q}\cap(0,1)$ sería $G_\delta$ en $(0,1)$, y el argumento de Baire de 13.4 (aplicado en el espacio completo $(0,1)$) lo prohíbe.

**No es $F_\sigma$:** si lo fuera, su complemento sería $G_\delta$, y $A^{c}\cap(2,3)=\mathbb{Q}\cap(2,3)$ sería $G_\delta$: misma contradicción.` }
],

/* ---------------------------------------------------------- 14 */
'14': [
  { id: '14.1', t: 'Cerrar los intervalos es gratis',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**.`,
    q: r`En la definición de $J_*(E)$ con recubrimientos **finitos**, ¿cambia el ínfimo si exiges que los $I_j$ sean cerrados?`,
    sol: r`No. Dado un recubrimiento finito por intervalos cualesquiera $I_1,\dots,I_N$, sus clausuras $\overline{I_j}$ también lo recubren y $|\overline{I_j}|=|I_j|$, luego el coste es idéntico.

Al revés, todo recubrimiento por cerrados es un recubrimiento. Así que los dos ínfimos coinciden y podemos suponer siempre intervalos cerrados.` },

  { id: '14.2', t: 'Jordan no distingue $E$ de su clausura',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**. Ya establecido: exigir que los intervalos del recubrimiento finito sean cerrados no cambia el ínfimo.`,
    q: r`Prueba que $J_*(E)=J_*(\overline{E})$. Eso es (a).`,
    sol: r`$\ge$ no: por monotonía, $E\subset\overline{E}$ da $J_*(E)\le J_*(\overline{E})$.

$\le$: sea $E\subset\bigcup_{j\le N}I_j$ con $I_j$ **cerrados** (lícito por 14.1). Una unión **finita** de cerrados es cerrada, luego $\bigcup_{j\le N}I_j$ es un cerrado que contiene a $E$, y por tanto contiene a $\overline{E}$. Así el mismo recubrimiento sirve para $\overline{E}$ al mismo coste: $J_*(\overline{E})\le J_*(E)$.

**Aquí está todo el asunto:** con recubrimientos numerables la unión ya no es cerrada, y la propiedad se cae.` },

  { id: '14.3', t: 'El truco del $\\varepsilon 2^{-j}$',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**.`,
    q: r`Prueba que todo conjunto numerable $E=\lbrace x_1,x_2,\ldots\rbrace\subset\mathbb{R}$ tiene $m_*(E)=0$.`,
    sol: r`Dado $\varepsilon>0$, cubre $x_j$ con el intervalo $I_j=[x_j-\varepsilon2^{-j-1},\,x_j+\varepsilon2^{-j-1}]$, de longitud $\varepsilon2^{-j}$. Entonces $E\subset\bigcup_j I_j$ y
$$\sum_{j\ge1}|I_j|=\varepsilon\sum_{j\ge1}2^{-j}=\varepsilon .$$
Como $\varepsilon$ es arbitrario, $m_*(E)=0$. **Esto necesita infinitos intervalos**: con finitos no se puede.` },

  { id: '14.4', t: 'El contraejemplo y la moraleja',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**. Ya establecido: $J_*(E)=J_*(\overline{E})$, y todo conjunto numerable tiene $m_*=0$.`,
    q: r`Exhibe $E\subset[0,1]$ numerable con $J_*(E)=1$ y $m_*(E)=0$. Eso es (b).`,
    sol: r`$E=\mathbb{Q}\cap[0,1]$.

- $m_*(E)=0$ por 14.3 (es numerable).
- $\overline{E}=[0,1]$, luego por 14.2 $J_*(E)=J_*([0,1])=1$.

  (Que $J_*([0,1])=1$ es la parte que hay que justificar: si $[0,1]\subset\bigcup_{j\le N}I_j$, la **subaditividad finita** de $m_*$ da $1=m_*([0,1])\le\sum_{j\le N}|I_j|$, luego el ínfimo es $\ge1$; y el recubrimiento trivial $I_1=[0,1]$ muestra que es $\le1$.)

**Moraleja:** pasar de recubrimientos finitos a numerables no es un tecnicismo, es lo que separa una teoría inservible (Jordan no ve la diferencia entre $\mathbb{Q}\cap[0,1]$ y $[0,1]$) de la de Lebesgue.` }
],

/* ---------------------------------------------------------- 15 */
'15': [
  { id: '15.1', t: 'La desigualdad fácil',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa.`,
    q: r`Prueba que $m_*^{\mathcal{R}}(E)\le m_*(E)$ para todo $E$.`,
    sol: r`Todo cubo **es** un rectángulo. Luego todo recubrimiento numerable de $E$ por cubos es también un recubrimiento por rectángulos, con el mismo coste.

El ínfimo sobre una familia **más grande** de candidatos es menor o igual: $m_*^{\mathcal{R}}(E)\le m_*(E)$.` },

  { id: '15.2', t: 'De cerrado a abierto sin pagar casi nada',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa.`,
    q: r`Dado un rectángulo cerrado $R$ y $\eta>0$, encuentra un rectángulo **abierto** $R'\supset R$ con $|R'|\le|R|+\eta$.`,
    sol: r`Agranda cada lado un poquito: si $R=\prod_i[a_i,b_i]$, toma $R'=\prod_i(a_i-\delta,\,b_i+\delta)$.

$|R'|=\prod_i(b_i-a_i+2\delta)$ es una función continua de $\delta$ que en $\delta=0$ vale $|R|$; luego eligiendo $\delta$ suficientemente pequeño, $|R'|\le|R|+\eta$.` },

  { id: '15.3', t: 'Picar un abierto en cubos',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa. Ya establecido: $m_*^{\mathcal{R}}(E)\le m_*(E)$, porque todo cubo es un rectángulo.`,
    q: r`Enuncia el [[thm-1.4|Teorema 1.4]] y el [[lema-1.1|Lema 1.1]], y explica cómo se combinan para acotar la suma de volúmenes de los cubos dentro de un rectángulo.`,
    sol: r`**Teorema 1.4.** Todo abierto $\mathcal{U}\subset\mathbb{R}^d$ es unión numerable de cubos cerrados **casi disjuntos** (interiores disjuntos).

**Lema 1.1.** Si un rectángulo $R$ es unión finita de rectángulos casi disjuntos $R_1,\dots,R_N$, entonces $|R|=\sum_k|R_k|$; y si los $R_k$ son casi disjuntos y están **dentro** de $R$, entonces $\sum_k|R_k|\le|R|$.

Combinados: si $R'$ es abierto y $R'=\bigcup_k Q_k$ con cubos casi disjuntos, toda subfamilia finita cumple $\sum_{k\le N}|Q_k|\le|R'|$; haciendo $N\to\infty$, $\sum_k|Q_k|\le|R'|$.` },

  { id: '15.4', t: 'Montar la desigualdad que falta',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa. Ya establecido: todo rectángulo cerrado cabe en uno abierto que cuesta $\eta$ más, y el Teorema 1.4 pica un abierto en cubos de interiores disjuntos.`,
    q: r`Dado un recubrimiento $E\subset\bigcup_j R_j$ por rectángulos y $\varepsilon>0$, fabrica un recubrimiento de $E$ por **cubos** que cueste $\le\sum_j|R_j|+\varepsilon$.`,
    sol: r`Para cada $j$, por 15.2 toma un rectángulo abierto $R'_j\supset R_j$ con $|R'_j|\le|R_j|+\varepsilon2^{-j-1}$. Por el Teorema 1.4, $R'_j=\bigcup_k Q_{j,k}$ con cubos casi disjuntos, y por 15.3
$$\sum_k|Q_{j,k}|\le|R'_j|\le|R_j|+\varepsilon2^{-j-1}.$$
La familia $\lbrace Q_{j,k}\rbrace_{j,k}$ es numerable y recubre $E$, con coste
$$\sum_{j,k}|Q_{j,k}|\ \le\ \sum_j|R_j|+\varepsilon .$$
Luego $m_*(E)\le m_*^{\mathcal{R}}(E)+\varepsilon$ para todo $\varepsilon$, y con 15.1 se concluye $m_*=m_*^{\mathcal{R}}$.` }
],

/* ---------------------------------------------------------- 16 */
'16': [
  { id: '16.1', t: 'Escribir "infinitas veces" con uniones e intersecciones',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$.`,
    q: r`Traduce $E=\lbrace x: x\in E_k$ para infinitos $k\rbrace$ a una fórmula con $\bigcap$ y $\bigcup$.`,
    sol: r`$$E=\bigcap_{n\ge1}\ \bigcup_{k\ge n}E_k .$$
En efecto: $x$ está en infinitos $E_k$ $\iff$ para **todo** $n$ existe $k\ge n$ con $x\in E_k$ $\iff$ para todo $n$, $x\in\bigcup_{k\ge n}E_k$.

Por eso se llama $\limsup_k E_k$.` },

  { id: '16.2', t: 'Medibilidad',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$. Ya establecido: $E=\bigcap_{n\ge1}\bigcup_{k\ge n}E_k$.`,
    q: r`Deduce que $E$ es medible. ¿Qué propiedades de la $\sigma$-álgebra usas?`,
    sol: r`Cada $E_k$ es medible. Por la **Propiedad 3** (unión numerable de medibles es medible), $U_n=\bigcup_{k\ge n}E_k$ es medible. Por la **Propiedad 5** (intersección numerable de medibles es medible, vía complementos), $E=\bigcap_n U_n$ es medible. Eso es (a).` },

  { id: '16.3', t: 'La cola de una serie convergente',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$.`,
    q: r`Si $\sum_{k\ge1}a_k<\infty$ con $a_k\ge0$, ¿qué le pasa a $\sum_{k\ge n}a_k$ cuando $n\to\infty$? Justifícalo.`,
    sol: r`Tiende a $0$. Sea $S=\sum_{k\ge1}a_k<\infty$ y $S_{n-1}=\sum_{k<n}a_k$ la suma parcial. Entonces
$$\sum_{k\ge n}a_k=S-S_{n-1}\xrightarrow[n\to\infty]{}S-S=0 ,$$
porque $S_{n-1}\to S$ por definición de suma de la serie.` },

  { id: '16.4', t: 'Rematar Borel–Cantelli',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$. Ya establecido: $E=\bigcap_{n\ge1}\bigcup_{k\ge n}E_k$, y la cola $\sum_{k\ge n}m(E_k)\to0$.`,
    q: r`Junta $E=\bigcap_n\bigcup_{k\ge n}E_k$ con «la cola de una serie convergente tiende a $0$» y la subaditividad numerable para probar $m(E)=0$.`,
    sol: r`Para cada $n$ fijo, $E\subset\bigcup_{k\ge n}E_k$ (por 16.1, $E$ es la intersección de esos conjuntos). Por monotonía y subaditividad numerable,
$$m(E)\ \le\ m\Big(\bigcup_{k\ge n}E_k\Big)\ \le\ \sum_{k\ge n}m(E_k).$$
Esto vale para **todo** $n$, y por 16.3 el lado derecho tiende a $0$. Luego $m(E)=0$. Eso es (b). $\blacksquare$

Guárdalo bien: se usa en los Ejercicios 17, 18 y en el Problema 1.` }
],

/* ---------------------------------------------------------- 17 */
'17': [
  { id: '17.1', t: 'Una función finita c.t.p. es pequeña fuera de poco',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto.`,
    q: r`Sea $g$ medible en $[0,1]$ con $|g|<\infty$ en c.t.p. Prueba que $m(\lbrace x:|g(x)|>c\rbrace)\to0$ cuando $c\to\infty$.`,
    sol: r`Los conjuntos $A_c=\lbrace|g|>c\rbrace$ son medibles y **decrecen** al crecer $c$; basta mirar $c=1,2,3,\ldots$ Su intersección es
$$\bigcap_{n\ge1}\lbrace|g|>n\rbrace=\lbrace|g|=\infty\rbrace,$$
que tiene medida $0$ por hipótesis. Todo vive en $[0,1]$, luego $m(A_1)\le1<\infty$ y el [[cor-3.3|Corolario 3.3(ii)]] da
$$\lim_{n\to\infty}m(A_n)=m(\lbrace|g|=\infty\rbrace)=0 .$$` },

  { id: '17.2', t: 'Elegir la constante de normalización',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto. Ya establecido: si $g$ es medible y finita c.t.p. en $[0,1]$, entonces $m(\lbrace|g|>c\rbrace)\to0$ cuando $c\to\infty$.`,
    q: r`Aplica 17.1 a cada $f_n$ para elegir $c_n>0$ con $m(E_n)<2^{-n}$, donde $E_n=\lbrace x: |f_n(x)/c_n|>1/n\rbrace$.`,
    sol: r`$E_n=\lbrace x:|f_n(x)|>c_n/n\rbrace$. Por 17.1 aplicado a $g=f_n$, la medida de $\lbrace|f_n|>c\rbrace$ tiende a $0$ cuando $c\to\infty$.

Luego existe un umbral $c$ con $m(\lbrace|f_n|>c\rbrace)<2^{-n}$; basta tomar $c_n=n\,c$. El índice $n$ está fijo mientras se elige $c_n$: no hay circularidad.` },

  { id: '17.3', t: 'Aplicar Borel–Cantelli',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto. Ya elegidos los $c_n$ de modo que $m(E_n)<2^{-n}$, donde $E_n=\lbrace x:|f_n(x)/c_n|>1/n\rbrace$.`,
    q: r`Con esos $E_n=\lbrace x:|f_n(x)/c_n|>1/n\rbrace$, que cumplen $m(E_n)<2^{-n}$, ¿qué dice el Ejercicio 16 (Borel–Cantelli) sobre casi todo $x$?`,
    sol: r`$\sum_n m(E_n)<\sum_n 2^{-n}=1<\infty$, así que por Borel–Cantelli el conjunto de los $x$ que están en **infinitos** $E_n$ tiene medida $0$.

Es decir: para casi todo $x$ existe $N(x)$ tal que $x\notin E_n$ para todo $n\ge N(x)$.` },

  { id: '17.4', t: 'Rematar la convergencia',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto. Ya establecido: $m(E_n)<2^{-n}$ con $E_n=\lbrace x:|f_n(x)/c_n|>1/n\rbrace$, y por Borel–Cantelli casi todo $x$ pertenece solo a **finitos** $E_n$.`,
    q: r`Deduce que $f_n(x)/c_n\to0$ en casi todo punto.`,
    sol: r`Sea $x$ uno de esos puntos (casi todos) y sea $N=N(x)$. Para $n\ge N$, $x\notin E_n$ significa exactamente
$$\Big|\frac{f_n(x)}{c_n}\Big|\le\frac1n .$$
El lado derecho tiende a $0$, luego $f_n(x)/c_n\to0$. $\blacksquare$

El truco de fondo: $2^{-n}$ es sumable (para Borel–Cantelli) y $1/n$ tiende a $0$ (para la conclusión); son dos papeles distintos.` }
],

/* ---------------------------------------------------------- 18 */
'18': [
  { id: '18.1', t: 'Qué dice exactamente Lusin',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto.`,
    q: r`Enuncia el [[thm-4.5|Teorema 4.5 (Lusin)]]. Cuidado con el matiz: ¿dice que $f$ es continua en $F_\varepsilon$, o que $f|_{F_\varepsilon}$ es continua?`,
    sol: r`**Lusin.** Si $f$ es medible y finita en c.t.p. sobre un conjunto $E$ de medida finita, entonces para todo $\varepsilon>0$ existe un **cerrado** $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ tal que $f|_{F_\varepsilon}$ es continua.

El matiz importa: se afirma que la **restricción** es continua, no que $f$ lo sea en esos puntos como función en $E$. Ejemplo: $\chi_{\mathbb{Q}}$ es discontinua en todo punto, pero su restricción a los irracionales es constante.` },

  { id: '18.2', t: 'Reducir a medida finita',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto. Ya establecido: Lusin da, para $E$ de medida finita y $\varepsilon>0$, un cerrado $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)<\varepsilon$ tal que $f|_{F_\varepsilon}$ es continua.`,
    q: r`Lusin pide $m(E)<\infty$. ¿Cómo se trata una $f$ medible en todo $\mathbb{R}^d$?`,
    sol: r`Parte $\mathbb{R}^d$ en los anillos $A_k=\lbrace x: k-1\le|x|<k\rbrace$, $k\ge1$: son medibles, disjuntos, de medida **finita** y cubren $\mathbb{R}^d$.

Se resuelve el problema en cada $A_k$ y se pegan las soluciones. (Alternativamente basta probarlo en cada bola $B_k(0)$ y usar un argumento diagonal.)` },

  { id: '18.3', t: 'De continua-en-un-cerrado a continua-en-todo',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto. Ya establecido: Lusin se aplica trozo a trozo y da cerrados $F_n$ con $f|_{F_n}$ continua y $m(F_n^{c}\cap E)$ pequeño.`,
    q: r`Lusin da $f|_{F_n}$ continua con $F_n$ cerrado. ¿Qué teorema permite fabricar una $g_n$ continua en **todo** $\mathbb{R}^d$ que coincida con $f$ en $F_n$?`,
    sol: r`El **teorema de extensión de Tietze**: si $F\subset\mathbb{R}^d$ es cerrado y $h:F\to\mathbb{R}$ es continua, existe $g:\mathbb{R}^d\to\mathbb{R}$ continua con $g|_F=h$ (y se puede pedir $\sup|g|=\sup|h|$).

Que $F_n$ sea **cerrado** es justo la hipótesis que hace falta; por eso Lusin se enuncia con cerrados y no con medibles cualesquiera.` },

  { id: '18.4', t: 'Montar la convergencia c.t.p.',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto. Ya establecido: para cada $n$ hay un cerrado $F_n$ con $m(E\smallsetminus F_n)$ pequeño y una $g_n$ **continua en todo $\mathbb{R}^d$** (Tietze) que coincide con $f$ en $F_n$.`,
    q: r`Toma $\varepsilon=2^{-n}$ en Lusin y usa Borel–Cantelli para probar que $g_n\to f$ en casi todo punto.`,
    sol: r`Por Lusin con $\varepsilon=2^{-n}$ hay cerrados $F_n\subset E$ con $m(E\smallsetminus F_n)\le2^{-n}$ y $f|_{F_n}$ continua; por Tietze hay $g_n$ continua en $\mathbb{R}^d$ con $g_n=f$ en $F_n$.

Sea $Z_n=E\smallsetminus F_n$. Como $\sum_n m(Z_n)\le\sum_n2^{-n}<\infty$, Borel–Cantelli dice que casi todo $x\in E$ está en **finitos** $Z_n$; es decir, existe $N(x)$ con $x\in F_n$ para todo $n\ge N(x)$.

Para tal $x$: $g_n(x)=f(x)$ si $n\ge N(x)$, luego trivialmente $g_n(x)\to f(x)$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 19 */
'19': [
  { id: '19.1', t: 'Sumar un abierto',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$.`,
    q: r`Prueba que si $A$ es abierto, $A+B$ es abierto, sea cual sea $B\ne\emptyset$. Eso es (a).`,
    sol: r`$$A+B=\bigcup_{y\in B}(A+y).$$
Cada traslación $A+y$ de un abierto es abierta, y una unión **arbitraria** (no hace falta que sea numerable) de abiertos es abierta.

Nota que aquí no se usa nada de $B$: puede ser feísimo.` },

  { id: '19.2', t: 'La suma de dos compactos es compacta',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$.`,
    q: r`Si $K$ y $L$ son compactos, prueba que $K+L$ es compacto.`,
    sol: r`$K\times L$ es compacto en $\mathbb{R}^d\times\mathbb{R}^d$ (producto de compactos) y la suma $s(x,y)=x+y$ es continua.

$K+L=s(K\times L)$ es imagen continua de un compacto, luego compacto. En particular **cerrado**.` },

  { id: '19.3', t: 'Trocear cerrados en compactos',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$. Ya establecido: la suma de dos compactos es compacta.`,
    q: r`Sean $A,B$ cerrados. Escribe $A+B$ como unión numerable de compactos y concluye que es medible. Eso es (b).`,
    sol: r`Pon $A_n=A\cap\overline{B_n(0)}$ y $B_m=B\cap\overline{B_m(0)}$: son cerrados y acotados, o sea compactos, y $A=\bigcup_nA_n$, $B=\bigcup_mB_m$.

Entonces
$$A+B=\bigcup_{n,m\ge1}(A_n+B_m),$$
unión **numerable** (índices en $\mathbb{N}\times\mathbb{N}$) de compactos por 19.2. Luego $A+B$ es un $F_\sigma$: boreliano, y por tanto medible.` },

  { id: '19.4', t: 'Cerrado + cerrado puede no ser cerrado',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$.`,
    q: r`Da dos cerrados de $\mathbb{R}$ (o de $\mathbb{R}^2$) cuya suma no sea cerrada. Eso es (c).`,
    sol: r`**En $\mathbb{R}$:** $A=\mathbb{Z}$ y $B=\lbrace n+\tfrac1n : n\ge2\rbrace$, ambos cerrados (sin puntos de acumulación). Entonces $\tfrac1n = -n + (n+\tfrac1n)\in A+B$ para todo $n\ge2$, luego $0\in\overline{A+B}$. Pero $0\notin A+B$: $0=k+n+\tfrac1n$ obligaría a $\tfrac1n$ entero, imposible para $n\ge2$.

**En $\mathbb{R}^2$:** $A=\lbrace(x,0)\rbrace$ y $B=\lbrace(x,e^{x})\rbrace$ son cerrados y $A+B=\lbrace(u,v):v>0\rbrace$, el semiplano **abierto**.

Lo que sí sobrevive: la suma es medible (19.3). Compárese con el Ejercicio 30.` }
],

/* ---------------------------------------------------------- 20 */
'20': [
  { id: '20.1', t: 'Cantor es nulo, y su mitad también',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es.`,
    q: r`Recuerda por qué $m(\mathcal{C})=0$ y deduce $m(\mathcal{C}/2)=0$, donde $\mathcal{C}/2=\lbrace c/2 : c\in\mathcal{C}\rbrace$.`,
    sol: r`$\mathcal{C}\subset C_k$ con $m(C_k)=(2/3)^k\to0$, luego $m(\mathcal{C})=0$ (Ejercicio 3 con $\xi=1/3$).

Por la propiedad de dilatación en $\mathbb{R}$, $m(\delta E)=\delta\,m(E)$, así que $m(\mathcal{C}/2)=\tfrac12\cdot0=0$. Ambos son cerrados (imagen de un cerrado por una homotecia).` },

  { id: '20.2', t: 'Partir un dígito ternario en dos',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es.`,
    q: r`Sea $a\in\lbrace0,1,2\rbrace$. Encuentra $b\in\lbrace0,2\rbrace$ y $c\in\lbrace0,1\rbrace$ con $a=b+c$. ¿Es única la elección?`,
    sol: r`- $a=0$: $b=0$, $c=0$
- $a=1$: $b=0$, $c=1$
- $a=2$: $b=2$, $c=0$

Sí es única con esas restricciones: $b+c=1$ solo admite $b=0,c=1$ (porque $b\ne1$), y $b+c=2$ solo $b=2,c=0$ (porque $c\le1$).` },

  { id: '20.3', t: 'Dónde cae cada trozo',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es. Ya establecido: todo dígito $a\in\lbrace0,1,2\rbrace$ se parte como $a=b+c$ con $b\in\lbrace0,2\rbrace$ y $c\in\lbrace0,1\rbrace$.`,
    q: r`Partiendo cada dígito $a_k$ de $x=\sum_k a_k3^{-k}$ como $a_k=b_k+c_k$ con $b_k\in\lbrace0,2\rbrace$ y $c_k\in\lbrace0,1\rbrace$, ¿dónde viven $\sum_k b_k3^{-k}$ y $\sum_k c_k3^{-k}$?`,
    sol: r`$\sum_k b_k3^{-k}$ tiene todos sus dígitos ternarios en $\lbrace0,2\rbrace$, luego está en $\mathcal{C}$ (Ejercicio 2a).

Para el otro: $2\sum_k c_k3^{-k}=\sum_k (2c_k)3^{-k}$ y $2c_k\in\lbrace0,2\rbrace$, luego $2\sum_kc_k3^{-k}\in\mathcal{C}$, es decir
$$\sum_k c_k 3^{-k}\in \tfrac12\mathcal{C}=\mathcal{C}/2 .$$` },

  { id: '20.4', t: 'La suma se traga el intervalo',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es. Ya establecido: cada $x=\sum_k a_k3^{-k}$ se parte en $\sum_k b_k3^{-k}$, que está en $\mathcal{C}$, y $\sum_k c_k3^{-k}$, que está en $\mathcal{C}/2$.`,
    q: r`Concluye que $[0,1]\subset\mathcal{C}+\mathcal{C}/2$ y remata (a).`,
    sol: r`Sea $x\in[0,1]$ y $x=\sum_k a_k3^{-k}$ una expansión ternaria. Por 20.2 y 20.3,
$$x=\underbrace{\sum_k b_k3^{-k}}_{\in\,\mathcal{C}}+\underbrace{\sum_k c_k3^{-k}}_{\in\,\mathcal{C}/2}\ \in\ \mathcal{C}+\mathcal{C}/2 .$$
Luego $m(\mathcal{C}+\mathcal{C}/2)\ge m([0,1])=1>0$, mientras que $m(\mathcal{C})=m(\mathcal{C}/2)=0$ por 20.1. Con $A=\mathcal{C}$, $B=\mathcal{C}/2$ (ambos cerrados) queda probado (a).` },

  { id: '20.5', t: 'La versión plana',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es.`,
    q: r`En $\mathbb{R}^2$, calcula $m_2(I\times\lbrace0\rbrace)$ y $(I\times\lbrace0\rbrace)+(\lbrace0\rbrace\times I)$ con $I=[0,1]$. Eso es (b).`,
    sol: r`$I\times\lbrace0\rbrace$ es un segmento: se recubre con rectángulos $I\times[-\varepsilon,\varepsilon]$ de área $2\varepsilon\to0$, luego $m_2(I\times\lbrace0\rbrace)=0$. Igual para $\lbrace0\rbrace\times I$.

Y $(x,0)+(0,y)=(x,y)$, luego la suma es exactamente $[0,1]^2$, de medida $1$.

Este ejemplo es mucho más barato que (a), pero solo funciona en dimensión $\ge2$: la gracia del apartado (a) es que ocurre ya en $\mathbb{R}$.` }
],

/* ---------------------------------------------------------- 21 */
'21': [
  { id: '21.1', t: '$G(x)=F(x)+x$ es un homeomorfismo',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible.`,
    q: r`Con $F$ la función de Cantor–Lebesgue extendida a $[0,1]$, prueba que $G(x)=F(x)+x$ es continua, estrictamente creciente y biyectiva de $[0,1]$ en $[0,2]$.`,
    sol: r`$F$ es continua y **creciente** (no estrictamente), y $x\mapsto x$ es continua y estrictamente creciente. La suma es continua y estrictamente creciente: si $x<y$, $F(x)\le F(y)$ y $x<y$, luego $G(x)<G(y)$.

$G(0)=0$, $G(1)=1+1=2$, y por el valor intermedio $G$ es sobreyectiva sobre $[0,2]$. Estrictamente creciente $\Rightarrow$ inyectiva. Una biyección continua de un compacto en un Hausdorff es homeomorfismo.` },

  { id: '21.2', t: 'La imagen de Cantor engorda',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible. Ya establecido: $G$ es un homeomorfismo creciente de $[0,1]$ sobre $[0,2]$.`,
    q: r`Prueba que $m(G(\mathcal{C}))=1$. (Mira qué le hace $G$ a cada intervalo borrado.)`,
    sol: r`En un intervalo borrado $(a,b)$, $F$ es **constante**, luego $G(x)=x+\text{cte}$ ahí: $G$ lo traslada sin estirar, y $|G((a,b))|=|(a,b)|$.

Los intervalos borrados suman longitud $1$, así que su imagen —que sigue siendo una unión disjunta de intervalos— también suma $1$:
$$m\big(G([0,1]\smallsetminus\mathcal{C})\big)=1 .$$
Como $G$ es una biyección de $[0,1]$ en $[0,2]$, $G(\mathcal{C})$ es el complemento de eso en $[0,2]$, luego
$$m(G(\mathcal{C}))=2-1=1 .$$` },

  { id: '21.3', t: 'Dentro de medida positiva siempre hay basura',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible. Ya establecido: $G$ es un homeomorfismo de $[0,1]$ en $[0,2]$ y $m(G(\mathcal{C}))=1$.`,
    q: r`Cita el resultado que garantiza que $G(\mathcal{C})$ contiene un subconjunto **no medible**.`,
    sol: r`El Ejercicio 32(b): **todo** conjunto $G\subset\mathbb{R}$ con $m_*(G)>0$ contiene un subconjunto no medible.

Como $m(G(\mathcal{C}))=1>0$, existe $V\subset G(\mathcal{C})$ no medible.` },

  { id: '21.4', t: 'Rematar',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible. Ya establecido: $G$ es un homeomorfismo de $[0,1]$ en $[0,2]$, $m(G(\mathcal{C}))=1$, y por el Ejercicio 32(b) existe $V\subset G(\mathcal{C})$ no medible.`,
    q: r`Sea $V\subset G(\mathcal{C})$ no medible. Prueba que $E=G^{-1}(V)$ es medible y que $G(E)=V$ no lo es.`,
    sol: r`$E=G^{-1}(V)\subset G^{-1}(G(\mathcal{C}))=\mathcal{C}$ (usando que $G$ es biyectiva).

Como $m(\mathcal{C})=0$, la monotonía da $m_*(E)=0$, y **todo conjunto de medida exterior nula es medible** (completitud de la medida de Lebesgue). Luego $E$ es medible, de medida $0$.

Pero $G$ es continua y $G(E)=V$ no es medible. $\blacksquare$

La lección: las funciones continuas **no** preservan la medibilidad hacia adelante. Lo que sí se preserva es la preimagen de borelianos.` }
],

/* ---------------------------------------------------------- 22 */
'22': [
  { id: '22.1', t: 'Un conjunto nulo no se traga un intervalo',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$.`,
    q: r`Sea $Z$ con $m(Z)=0$ y sea $(\alpha,\beta)$ un intervalo con $\alpha<\beta$. Prueba que $(\alpha,\beta)\smallsetminus Z\ne\emptyset$.`,
    sol: r`Si fuera $(\alpha,\beta)\subset Z$, la monotonía daría $\beta-\alpha=m((\alpha,\beta))\le m(Z)=0$, luego $\beta\le\alpha$: contradicción.

De hecho $m((\alpha,\beta)\smallsetminus Z)=\beta-\alpha>0$, así que no solo es no vacío: es gordo.` },

  { id: '22.2', t: 'Aproximarse por la izquierda',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$. Ya establecido: un conjunto nulo no puede contener ningún intervalo, luego $(\alpha,\beta)\smallsetminus Z\ne\emptyset$ siempre.`,
    q: r`Supón que $f$ es continua y $f=\chi_{[0,1]}$ salvo en un nulo $Z$. Encuentra $x_n\to0^{-}$ con $f(x_n)=0$.`,
    sol: r`Para cada $n$, aplica 22.1 al intervalo $(-1/n,0)$: existe $x_n\in(-1/n,0)$ con $x_n\notin Z$.

Ahí $f(x_n)=\chi_{[0,1]}(x_n)=0$, porque $x_n<0$. Y $x_n\to0$ por construcción.` },

  { id: '22.3', t: 'Aproximarse por la derecha',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$. Ya establecido: un conjunto nulo no contiene intervalos, y hay $x_n\to0^{-}$ con $f(x_n)=0$.`,
    q: r`Igual pero por la derecha: encuentra $y_n\to0^{+}$ con $f(y_n)=1$.`,
    sol: r`Aplica 22.1 a $(0,\min(1/n,1))$: existe $y_n$ en ese intervalo con $y_n\notin Z$, luego $f(y_n)=\chi_{[0,1]}(y_n)=1$ porque $0<y_n\le1$.

Y $y_n\to0$.` },

  { id: '22.4', t: 'La contradicción',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$. Ya establecido: hay $x_n\to0^{-}$ con $f(x_n)=0$ y $y_n\to0^{+}$ con $f(y_n)=1$.`,
    q: r`Concluye que no existe tal $f$ continua.`,
    sol: r`Por continuidad de $f$ en $0$ y $x_n\to0$: $f(0)=\lim_n f(x_n)=0$.
Por continuidad de $f$ en $0$ y $y_n\to0$: $f(0)=\lim_n f(y_n)=1$.

Luego $0=1$: absurdo. No existe ninguna $f$ continua igual a $\chi_{[0,1]}$ en casi todo punto. $\blacksquare$

Compara con el Ejercicio 18 (toda medible **sí** es límite c.t.p. de continuas): ser límite de continuas es mucho más débil que ser igual a una continua.` }
],

/* ---------------------------------------------------------- 23 */
'23': [
  { id: '23.1', t: 'Continua ⟹ medible',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano.`,
    q: r`Para $x_0$ fijo, ¿por qué la función $y\mapsto f(x_0,y)$ es medible en $\mathbb{R}$?`,
    sol: r`Por hipótesis es **continua**, y toda función continua es medible: $\lbrace y : f(x_0,y)>a\rbrace$ es la preimagen del abierto $(a,\infty)$, luego abierto, luego medible.` },

  { id: '23.2', t: 'Congelar $x$ en una rejilla e interpolar',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano.`,
    q: r`Define $f_n(x,y)$ interpolando linealmente en $x$ entre los valores $f(k/n,y)$ y $f((k+1)/n,y)$ para $k/n\le x\le (k+1)/n$. Escribe la fórmula.`,
    sol: r`Para $x\in[k/n,(k+1)/n]$, con $t=nx-k\in[0,1]$:
$$f_n(x,y)=(1-t)\,f\!\Big(\frac{k}{n},y\Big)+t\,f\!\Big(\frac{k+1}{n},y\Big).$$
Es la poligonal en $x$ que pasa por los nodos de la rejilla. Depende de $y$ solo a través de los dos valores $f(k/n,y)$ y $f((k+1)/n,y)$.` },

  { id: '23.3', t: 'Cada $f_n$ es medible en el plano',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano. Ya definida $f_n$: interpolación **lineal en $x$** entre los valores $f(k/n,y)$ y $f((k+1)/n,y)$ sobre la banda $k/n\le x\le(k+1)/n$.`,
    q: r`Justifica que $f_n$ es medible como función de $(x,y)\in\mathbb{R}^2$.`,
    sol: r`En cada franja $S_k=[k/n,(k+1)/n]\times\mathbb{R}$, $f_n$ es
$$f_n(x,y)=\varphi_k(x)\,g_k(y)+\psi_k(x)\,g_{k+1}(y),$$
producto y suma de funciones **continuas en $x$** ($\varphi_k,\psi_k$) y **medibles en $y$** ($g_k(y)=f(k/n,y)$, medibles por 23.1).

**Cuidado con el paso fácil.** Sería tentador decir que $(x,y)\mapsto g_k(y)$ es medible "por composición con la proyección, que es continua". Eso **no** vale: el Ejercicio 35 construye una medible compuesta con una continua que no es medible. Hay que hacerlo a mano:
$$\lbrace (x,y): g_k(y)>a\rbrace=\mathbb{R}\times A,\qquad A=g_k^{-1}\big((a,\infty)\big)\ \text{medible en }\mathbb{R},$$
y $\mathbb{R}\times A$ **sí** es medible en $\mathbb{R}^{2}$: escribiendo $A=B\cup Z$ con $B$ boreliano y $m(Z)=0$ ([[cor-3.5|Corolario 3.5]]), $\mathbb{R}\times B$ es boreliano y $\mathbb{R}\times Z$ es nulo (recubre $Z$ con intervalos de longitud total $<\varepsilon$, multiplica por $[-N,N]$ y haz $N\to\infty$).

En cambio $(x,y)\mapsto\varphi_k(x)$ sí es continua, luego medible sin más. Producto y suma de medibles son medibles, y $f_n=\sum_k f_n\chi_{S_k}$ es una suma numerable sobre franjas medibles casi disjuntas: medible.` },

  { id: '23.4', t: 'Pasar al límite',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano. Ya establecido: cada $f_n$ (la interpolación lineal en $x$ sobre la rejilla $k/n$) es medible en $\mathbb{R}^2$.`,
    q: r`Prueba que $f_n(x,y)\to f(x,y)$ en todo punto y concluye.`,
    sol: r`Fija $(x,y)$. Los nodos $k/n$ y $(k+1)/n$ que rodean a $x$ distan de $x$ menos de $1/n$. Por la continuidad de $f$ **en la variable $x$** (con $y$ fijo), $f(k/n,y)\to f(x,y)$ y $f((k+1)/n,y)\to f(x,y)$.

$f_n(x,y)$ es una combinación convexa de esos dos valores, luego queda atrapada entre ellos y también tiende a $f(x,y)$.

Por la Propiedad 5 de §4 (el límite puntual de funciones medibles es medible), $f$ es medible. $\blacksquare$

Curiosidad: separadamente continua **no** implica continua — piensa en $xy/(x^2+y^2)$ — pero sí implica medible.` }
],

/* ---------------------------------------------------------- 24 */
'24': [
  { id: '24.1', t: 'Por qué el argumento fácil de medida NO funciona',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$.`,
    q: r`Uno querría decir: "la unión mide a lo sumo $\sum_n \tfrac2n<\infty$, luego no cubre $\mathbb{R}$". ¿Qué falla?`,
    sol: r`Que $\sum_{n\ge1}\tfrac2n=\infty$: la serie armónica diverge. La cota de subaditividad es infinita y no dice **nada**.

De hecho, con una enumeración mala la unión sí cubre todo $\mathbb{R}$ (los racionales son densos y los intervalos, aunque cortos, son infinitos). El ejercicio pide construir una enumeración **buena**, y hará falta un argumento combinatorio, no de medida.` },

  { id: '24.2', t: 'Traducir "x no está cubierto" a una condición sobre índices',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$.`,
    q: r`Fija un irracional $x$. Escribe qué condición debe cumplir el índice $n$ asignado a cada racional $q$ para que $x$ no quede cubierto.`,
    sol: r`$x$ está cubierto por el intervalo $n$-ésimo si $|x-r_n|<1/n$. Luego $x$ **no** queda cubierto si y solo si
$$|x-r_n|\ \ge\ \frac1n\qquad\text{para todo }n .$$
Puesto del revés: si al racional $q$ le toca el índice $n$, hace falta
$$n\ \ge\ \frac{1}{|x-q|} .$$
Es decir: **los racionales cercanos a $x$ necesitan índices grandes**, y los lejanos pueden ir en cualquier sitio. Como $x$ es irracional, $|x-q|>0$ para todo racional $q$, así que ninguna restricción es imposible.` },

  { id: '24.3', t: 'La construcción voraz',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$. Ya establecido: fijado un irracional $x$, este se salva si y solo si el índice $n$ asignado a cada racional $q$ cumple $|x-q|\ge1/n$.`,
    q: r`Fija una enumeración auxiliar $\mathbb{Q}=\lbrace q_1,q_2,q_3,\ldots\rbrace$. Construye la enumeración buena $\lbrace r_n\rbrace$ paso a paso.`,
    sol: r`En el paso $n$, define
$$r_n=q_j,\quad\text{donde }j\text{ es el menor índice tal que }q_j\text{ no se ha usado aún y }|x-q_j|\ge\frac1n .$$
Tal $j$ existe siempre: solo hay finitos racionales usados, y los racionales con $|x-q|\ge1/n$ son infinitos (por ejemplo todos los enteros grandes).

Por construcción, $|x-r_n|\ge 1/n$ para todo $n$, que es justo la condición de 24.2.` },

  { id: '24.4', t: 'Comprobar que es una enumeración de verdad',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$. Ya construida la enumeración voraz: en el paso $n$ se toma el primer racional aún sin usar con $|x-q|\ge1/n$.`,
    q: r`Falta ver que $\lbrace r_n\rbrace$ recorre **todos** los racionales (si no, no es una enumeración de $\mathbb{Q}$). Pruébalo y concluye.`,
    sol: r`Inyectiva: por construcción nunca se repite un racional ya usado.

Sobreyectiva: fija $q_j$ y sea $N=\lceil 1/|x-q_j|\rceil$. Para todo $n\ge N$, $q_j$ es **elegible**. Si en el paso $n$ no se elige $q_j$, es porque se eligió algún $q_i$ con $i<j$ aún sin usar; pero hay a lo sumo $j-1$ de esos. Luego tras a lo sumo $j-1$ pasos más allá de $N$, ya no queda ninguno y se elige $q_j$.

Así $\lbrace r_n\rbrace$ es una enumeración de $\mathbb{Q}$ con $|x-r_n|\ge1/n$ para todo $n$, es decir
$$x\ \notin\ \bigcup_{n\ge1}\Big(r_n-\frac1n,\ r_n+\frac1n\Big).$$
**La respuesta es sí**, y el complemento contiene el irracional $x$ que hayas prefijado. $\blacksquare$` }
],

/* ---------------------------------------------------------- 25 */
'25': [
  { id: '25.1', t: 'La dirección regalada',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes.`,
    q: r`Enuncia el [[thm-3.4|Teorema 3.4(ii)]] y úsalo para la implicación "medible (texto) $\Rightarrow$ medible (nueva definición)".`,
    sol: r`**Teorema 3.4(ii).** Si $E$ es medible, para todo $\varepsilon>0$ existe un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$.

Eso es literalmente la nueva definición, así que esta dirección no requiere trabajo: $(\Rightarrow)$ hecho.` },

  { id: '25.2', t: 'Complementar un cerrado da un abierto que envuelve',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes.`,
    q: r`Supón la nueva definición aplicada a $E^{c}$: hay cerrados $F_n\subset E^{c}$ con $m_*(E^{c}\smallsetminus F_n)<1/n$. Define $\mathcal{O}_n=F_n^{c}$ y di qué propiedades tiene.`,
    sol: r`$\mathcal{O}_n=F_n^{c}$ es **abierto** (complemento de cerrado).

Y $F_n\subset E^{c}$ implica, tomando complementos, $E\subset F_n^{c}=\mathcal{O}_n$. O sea: $\mathcal{O}_n$ es un abierto que contiene a $E$, justo el tipo de objeto que pide la definición del texto.` },

  { id: '25.3', t: 'La identidad conjuntista clave',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes. Ya establecido: aplicando la definición con cerrados a $E^{c}$ se obtienen cerrados $F_n\subset E^{c}$ con $m_*(E^{c}\smallsetminus F_n)<1/n$, y $\mathcal{O}_n=F_n^{c}$ es abierto con $E\subset\mathcal{O}_n$.`,
    q: r`Comprueba que $\mathcal{O}_n\smallsetminus E=E^{c}\smallsetminus F_n$, y concluye la implicación que falta.`,
    sol: r`$$\mathcal{O}_n\smallsetminus E=\mathcal{O}_n\cap E^{c}=F_n^{c}\cap E^{c}=E^{c}\smallsetminus F_n .$$
Luego $m_*(\mathcal{O}_n\smallsetminus E)=m_*(E^{c}\smallsetminus F_n)<1/n$.

Dado $\varepsilon>0$, elige $n>1/\varepsilon$: hay un abierto $\mathcal{O}_n\supset E$ con $m_*(\mathcal{O}_n\smallsetminus E)<\varepsilon$. Esa es exactamente la definición del texto. $(\Leftarrow)$ hecho.` },

  { id: '25.4', t: 'El detalle que casi todo el mundo se salta',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes. Ya establecido: la implicación que falta se probó aplicando la definición con **cerrados** a $E^{c}$, no a $E$.`,
    q: r`La implicación «nueva $\Rightarrow$ texto» se probó aplicando la **nueva** definición a $E^{c}$, pero la hipótesis solo la garantiza para $E$. ¿Cómo se arregla?`,
    sol: r`Hay que probar que la nueva definición es cerrada por complementos, y se hace primero para $E$ acotado:

1. Si $E$ es acotado, mete $E$ en un cubo grande $Q$. Aplicando la nueva definición a $E$ se obtiene $F\subset E$ cerrado con $m_*(E\smallsetminus F)<\varepsilon$; entonces $Q\smallsetminus F$ es (relativamente) abierto y sirve para aproximar $E^{c}\cap Q$ por dentro con un cerrado, usando que en un cubo se puede pasar de "aproximar por fuera con abiertos" a "por dentro con cerrados".
2. Para $E$ general, escribe $E=\bigcup_k (E\cap A_k)$ con $A_k$ los anillos $k-1\le|x|<k$: cada trozo es acotado, y una unión numerable de conjuntos que cumplen la nueva definición vuelve a cumplirla (junta los cerrados con $\varepsilon2^{-k}$).

Sin este paso el razonamiento sería circular. Es la parte fea del ejercicio y conviene no barrerla bajo la alfombra.` }
],

/* ---------------------------------------------------------- 26 */
'26': [
  { id: '26.1', t: 'Restar medidas finitas',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible.`,
    q: r`Sean $A\subset B$ medibles con $m(B)<\infty$. Prueba que $m(B\smallsetminus A)=m(B)-m(A)$. ¿Dónde se usa la finitud?`,
    sol: r`$B=A\sqcup(B\smallsetminus A)$ es unión disjunta de medibles, luego por aditividad
$$m(B)=m(A)+m(B\smallsetminus A).$$
Como $m(B)<\infty$, también $m(A)<\infty$ y se puede **despejar**: $m(B\smallsetminus A)=m(B)-m(A)$.

Sin finitud la resta no tiene sentido ($\infty-\infty$): con $A=[0,\infty)$, $B=\mathbb{R}$ la fórmula sería $\infty=\infty-\infty$.` },

  { id: '26.2', t: 'El hueco es nulo',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible. Ya establecido: para medibles $A\subset B$ con $m(B)<\infty$ se tiene $m(B\smallsetminus A)=m(B)-m(A)$.`,
    q: r`Con la hipótesis $m(A)=m(B)$, ¿cuánto vale $m(B\smallsetminus A)$? ¿Y $m_*(E\smallsetminus A)$?`,
    sol: r`Por 26.1, $m(B\smallsetminus A)=m(B)-m(A)=0$.

Y como $A\subset E\subset B$, se tiene $E\smallsetminus A\subset B\smallsetminus A$. Por **monotonía** de la medida exterior,
$$m_*(E\smallsetminus A)\le m_*(B\smallsetminus A)=0 ,$$
luego $m_*(E\smallsetminus A)=0$.` },

  { id: '26.3', t: 'Completitud',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible.`,
    q: r`Enuncia la propiedad de la medida de Lebesgue que convierte "$m_*(Z)=0$" en "$Z$ es medible".`,
    sol: r`**Propiedad 2 (§3) / completitud.** Todo conjunto $Z$ con $m_*(Z)=0$ es medible (y $m(Z)=0$).

Razón: dado $\varepsilon>0$, por definición de $m_*$ hay un recubrimiento por cubos de coste $<\varepsilon$; agrandándolos ligeramente se obtiene un abierto $\mathcal{O}\supset Z$ con $m_*(\mathcal{O})<\varepsilon$, y entonces $m_*(\mathcal{O}\smallsetminus Z)\le m_*(\mathcal{O})<\varepsilon$.

Es la razón de fondo por la que la $\sigma$-álgebra de Lebesgue es estrictamente mayor que la de Borel (Ejercicio 35).` },

  { id: '26.4', t: 'Rematar el sándwich',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible. Ya establecido: $m_*(E\smallsetminus A)=0$, y todo conjunto de medida exterior nula es medible (completitud).`,
    q: r`Escribe $E$ como unión de dos medibles y concluye.`,
    sol: r`$$E=A\ \cup\ (E\smallsetminus A).$$
$A$ es medible por hipótesis; $E\smallsetminus A$ es medible por 26.2 + 26.3 (tiene medida exterior $0$).

Una unión de dos medibles es medible, luego $E$ lo es. Además $m(E)=m(A)+0=m(A)=m(B)$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 27 */
'27': [
  { id: '27.1', t: 'La función candidata',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$.`,
    q: r`Define $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$ para $t\ge0$. Comprueba que está bien definida y que es creciente.`,
    sol: r`El conjunto es medible (unión e intersección de medibles) y está dentro de $E_2$, compacto, luego $g(t)\le m(E_2)=b<\infty$.

Creciente: si $t\le t'$, entonces $\overline{B_t}\subset\overline{B_{t'}}$, luego el conjunto crece y por monotonía $g(t)\le g(t')$.` },

  { id: '27.2', t: 'Las esferas no miden nada',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$. Ya definida la candidata $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$, creciente y finita para $t\ge0$.`,
    q: r`Prueba que $m(\partial B_t(0))=0$ en $\mathbb{R}^d$, y úsalo para acotar $g(t')-g(t)$.`,
    sol: r`$\partial B_t=\overline{B_t}\smallsetminus B_t$ y $m(\overline{B_t})=m(B_t)=v_dt^{d}$ (Ejercicio 6; la bola cerrada es límite decreciente de bolas abiertas $B_{t+1/n}$ de medida $v_d(t+1/n)^d\to v_dt^d$). Restando, $m(\partial B_t)=0$.

Para $t<t'$:
$$0\le g(t')-g(t)\le m\big(E_2\cap(\overline{B_{t'}}\smallsetminus \overline{B_t})\big)\le m(\overline{B_{t'}})-m(\overline{B_t})=v_d(t'^{d}-t^{d}).$$` },

  { id: '27.3', t: 'Continuidad y valores extremos',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$. Ya definida $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$, y ya acotado $0\le g(t')-g(t)\le v_d(t'^{d}-t^{d})$ para $t<t'$.`,
    q: r`Deduce que $g$ es continua, y calcula $g(0)$ y $\lim_{t\to\infty}g(t)$.`,
    sol: r`La cota de 27.2 es $v_d|t'^d-t^d|$, que tiende a $0$ cuando $t'\to t$: $g$ es continua (de hecho localmente Lipschitz).

$g(0)=m\big(E_1\cup(E_2\cap\lbrace0\rbrace)\big)=m(E_1)=a$ (añadir un punto no cambia la medida).

$E_2$ es compacto, luego acotado: para $t$ grande, $E_2\subset\overline{B_t}$ y $g(t)=m(E_1\cup E_2)=m(E_2)=b$, usando $E_1\subset E_2$.` },

  { id: '27.4', t: 'Valor intermedio y compacidad',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$. Ya establecido: $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$ es **continua**, con $g(0)=a$ y $g(t)=b$ para $t$ grande.`,
    q: r`Aplica el teorema del valor intermedio y comprueba que el conjunto que sale es **compacto** y está encajado entre $E_1$ y $E_2$.`,
    sol: r`$g$ es continua con $g(0)=a<c<b=g(t)$ para $t$ grande, luego por el TVI existe $t_0$ con $g(t_0)=c$.

Toma $E=E_1\cup(E_2\cap\overline{B_{t_0}(0)})$. Entonces:
- $m(E)=g(t_0)=c$.
- $E_1\subset E$ por construcción, y $E\subset E_2$ porque $E_1\subset E_2$.
- $E$ es unión de dos compactos ($E_1$, y $E_2\cap\overline{B_{t_0}}$ = intersección de un compacto con un cerrado), luego compacto. $\blacksquare$` }
],

/* ---------------------------------------------------------- 28 */
'28': [
  { id: '28.1', t: 'Aproximar por fuera perdiendo poco',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$.`,
    q: r`Enuncia la [[obs-3|Observación 3]] y úsala para encontrar un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\, m(\mathcal{O})$, dado $0<\alpha<1$.`,
    sol: r`**Observación 3.** Para todo $E$ y todo $\varepsilon>0$ existe un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O})\le m_*(E)+\varepsilon$.

Supongamos primero $m_*(E)<\infty$. Toma $\varepsilon$ con $m_*(E)+\varepsilon\le m_*(E)/\alpha$, es decir $\varepsilon\le m_*(E)\big(\tfrac1\alpha-1\big)$, que es $>0$ porque $m_*(E)>0$ y $\alpha<1$. Entonces
$$m(\mathcal{O})\le \frac{m_*(E)}{\alpha}\iff m_*(E)\ge\alpha\,m(\mathcal{O}).$$
(Si $m_*(E)=\infty$, sustituye $E$ por $E\cap[-N,N]$ con $N$ grande para tener medida finita positiva.)` },

  { id: '28.2', t: 'Descomponer el abierto',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$. Ya establecido: existe un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\,m(\mathcal{O})$.`,
    q: r`Aplica el [[thm-1.3|Teorema 1.3]] a $\mathcal{O}$ y escribe $m(\mathcal{O})$ como una suma.`,
    sol: r`$\mathcal{O}=\bigsqcup_{j}I_j$, unión numerable **disjunta** de intervalos abiertos.

Por aditividad numerable, $m(\mathcal{O})=\sum_j|I_j|$.` },

  { id: '28.3', t: 'Repartir $E$ entre los intervalos',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$. Ya establecido: hay un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\,m(\mathcal{O})$, y $\mathcal{O}=\bigsqcup_j I_j$ es unión disjunta de intervalos abiertos.`,
    q: r`Prueba que $m_*(E)\le\sum_j m_*(E\cap I_j)$. ¿Por qué no hay igualdad garantizada?`,
    sol: r`$E\subset\mathcal{O}=\bigcup_jI_j$, luego $E=\bigcup_j(E\cap I_j)$ y por **subaditividad numerable** de $m_*$,
$$m_*(E)\le\sum_j m_*(E\cap I_j).$$
No hay igualdad garantizada porque $E$ puede no ser medible, y $m_*$ solo es subaditiva (Ejercicio 33 da un ejemplo con desigualdad estricta). Pero para este ejercicio la desigualdad en este sentido es justo la que hace falta.` },

  { id: '28.4', t: 'El argumento por promedios',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$. Ya establecido: $m_*(E)\ge\alpha\,m(\mathcal{O})$ con $\mathcal{O}=\bigsqcup_j I_j$, $m(\mathcal{O})=\sum_j|I_j|$ y $m_*(E)\le\sum_j m_*(E\cap I_j)$.`,
    q: r`Combina todo y razona por contradicción: si ningún $I_j$ sirviera, ¿qué pasaría al sumar?`,
    sol: r`Supón que $m_*(E\cap I_j)<\alpha|I_j|$ para **todo** $j$. Sumando y usando 28.3 y 28.2:
$$m_*(E)\ \le\ \sum_j m_*(E\cap I_j)\ <\ \alpha\sum_j|I_j|\ =\ \alpha\,m(\mathcal{O}).$$
Pero 28.1 dice $m_*(E)\ge\alpha\,m(\mathcal{O})$: contradicción.

Luego existe algún $j$ con $m_*(E\cap I_j)\ge\alpha|I_j|=\alpha\,m_*(I_j)$. $\blacksquare$

(Detalle: la desigualdad estricta al sumar necesita que algún $|I_j|>0$, cierto porque $m(\mathcal{O})\ge m_*(E)>0$.)

Este es un sustituto barato del **teorema de densidad de Lebesgue**, que se verá en el Cap. 3.` }
],

/* ---------------------------------------------------------- 29 */
'29': [
  { id: '29.1', t: 'Concentrar el conjunto',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$.`,
    q: r`Aplica el Ejercicio 28 con $\alpha=9/10$ a un $E$ medible con $m(E)>0$. Llama $E_0$ al trozo concentrado.`,
    sol: r`Por el Ejercicio 28 existe un intervalo abierto **acotado** $I$ con
$$m(E_0)\ \ge\ \tfrac9{10}\,|I|,\qquad E_0:=E\cap I .$$
$E_0$ es medible (intersección de medibles) y $0<m(E_0)\le|I|<\infty$. Además el conjunto diferencia de $E_0$ está contenido en el de $E$, así que basta trabajar con $E_0$.` },

  { id: '29.2', t: 'Negar la tesis',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$. Ya establecido: por el Ejercicio 28 hay un intervalo $I$ tal que $E_0=E\cap I$ cumple $m(E_0)\ge\tfrac{9}{10}|I|$.`,
    q: r`Escribe qué significa exactamente que el conjunto diferencia de $E_0$ **no** contenga ningún intervalo $(-\delta,\delta)$.`,
    sol: r`El conjunto diferencia es $D=\lbrace x-y : x,y\in E_0\rbrace$. Observa que
$$a\in D\iff \exists\,x,y\in E_0 \text{ con } x-y=a \iff E_0\cap(E_0+a)\ne\emptyset .$$
Luego "$D$ no contiene $(-\delta,\delta)$" significa: existe $a$ con $|a|<\delta$ tal que
$$E_0\cap(E_0+a)=\emptyset .$$
Y si esto vale para **todo** $\delta>0$, tenemos tales $a$ arbitrariamente pequeños.` },

  { id: '29.3', t: 'Medir la unión disjunta',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$. Ya establecido: $E_0=E\cap I$ con $m(E_0)\ge\tfrac{9}{10}|I|$, y se supone por absurdo que existe $a$ con $|a|<\delta$ y $a\notin D$.`,
    q: r`Con $E_0\cap(E_0+a)=\emptyset$, calcula $m\big(E_0\cup(E_0+a)\big)$.`,
    sol: r`Son disjuntos y medibles, luego por aditividad y por invariancia por traslación
$$m\big(E_0\cup(E_0+a)\big)=m(E_0)+m(E_0+a)=2\,m(E_0)\ \ge\ \tfrac{18}{10}\,|I| .$$` },

  { id: '29.4', t: 'La cota de arriba y la contradicción',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$. Ya establecido: $E_0=E\cap I$ con $m(E_0)\ge\tfrac{9}{10}|I|$; suponiendo $a\notin D$ con $|a|<\delta$ resulta $E_0\cap(E_0+a)=\emptyset$ y por tanto $m\big(E_0\cup(E_0+a)\big)=2m(E_0)$.`,
    q: r`Acota $m\big(E_0\cup(E_0+a)\big)$ **por arriba** usando que $E_0\subset I$ y que $E_0+a$ está a distancia $<\delta$ de $I$; elige entonces $\delta$ en función de $|I|$ para llegar al absurdo.`,
    sol: r`$E_0\subset I$ y $E_0+a\subset I+a$, luego
$$E_0\cup(E_0+a)\subset I\cup(I+a)\subset \text{un intervalo de longitud }|I|+|a| ,$$
(porque $I$ e $I+a$ son intervalos de la misma longitud que se solapan cuando $|a|<|I|$). Por monotonía,
$$m\big(E_0\cup(E_0+a)\big)\le |I|+|a| < |I|+\delta .$$
Juntando con 29.3: $\tfrac{18}{10}|I|<|I|+\delta$, es decir $\delta>\tfrac{8}{10}|I|$.

Basta elegir desde el principio $\delta\le\tfrac{8}{10}|I|$ para tener la contradicción. Luego $D\supset(-\delta,\delta)$ con $\delta=\tfrac{8}{10}|I|$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 30 */
'30': [
  { id: '30.1', t: 'Cambiar $F$ de signo',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$.`,
    q: r`Prueba que $m(-F)=m(F)$, donde $-F=\lbrace-y:y\in F\rbrace$, y explica por qué conviene trabajar con $-F$.`,
    sol: r`La reflexión $y\mapsto-y$ es la dilatación de factor $-1$; lleva intervalos en intervalos de la misma longitud, luego preserva $m_*$ y la medibilidad: $m(-F)=m(F)>0$.

Conviene porque $z\in E+F$ significa $z=x+y$ con $x\in E,y\in F$, es decir
$$x=z-y\in E\cap\big(z-F\big)\quad\text{con } z-F=z+(-F).$$
Así el problema se convierte en: **¿cortan $E$ y una traslación de $-F$?** — exactamente la forma del Ejercicio 29.` },

  { id: '30.2', t: 'Recortar a una longitud prefijada (palomar)',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$.`,
    q: r`Sea $m(A\cap I)\ge\alpha|I|$ y sea $h>0$ **dado de antemano**, con $h\le|I|$. Encuentra un subintervalo $I'\subset I$ de longitud **exactamente** $h$ y densidad casi $\alpha$. ¿Cuánta densidad se pierde?`,
    sol: r`Parte $I$ en $k=\lfloor|I|/h\rfloor$ intervalos consecutivos $I_1,\dots,I_k$ de longitud exactamente $h$, más un resto $R$ con $|R|<h$. Entonces
$$\sum_{i=1}^{k}m(A\cap I_i)\ \ge\ m(A\cap I)-|R|\ \ge\ \alpha|I|-h\ \ge\ \alpha kh-h=(\alpha k-1)h .$$
Si todos cumplieran $m(A\cap I_i)<(\alpha-\tfrac1k)h$, la suma sería $<(\alpha k-1)h$: contradicción. Luego algún $I_i$ cumple
$$m(A\cap I_i)\ \ge\ \Big(\alpha-\frac1k\Big)h .$$

**Se pierde $1/k$ de densidad**, y $k=\lfloor|I|/h\rfloor$ es grande cuando $h$ es pequeño. Por eso hay que partir con margen: en 30.4 se arranca con $\alpha=7/8$ del Ejercicio 28 y se aterriza en $3/4$.

**Por qué no basta el palomar ingenuo.** Partir $I$ en $k$ trozos *iguales* conserva la densidad exacta $\alpha$, pero solo produce longitudes $|I|/k$: no se puede exigir un valor prefijado $h$, y menos aún **el mismo** $h$ para dos intervalos $I$ y $J$ sin relación entre sí. La versión con resto sí lo consigue, a cambio de esa pérdida de $1/k$.` },

  { id: '30.3', t: 'Dos conjuntos densos en intervalos casi concéntricos se cortan',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$. Ya establecido: se puede recortar cualquier intervalo denso en $A$ a un subintervalo de longitud **exactamente** $h$ perdiendo poca densidad.`,
    q: r`Sean $A\subset I$ y $B'\subset I'$ con $|I|=|I'|=h$, $m(A)\ge\tfrac34h$ y $m(B')\ge\tfrac34h$, y supón que los centros de $I$ e $I'$ distan menos de $\delta<h/2$. Prueba que $A\cap B'\ne\emptyset$.`,
    sol: r`$I$ e $I'$ tienen la misma longitud $h$ y sus centros distan $<\delta$, luego $I\cup I'$ está contenido en un intervalo de longitud $<h+\delta$. Como $A\cup B'\subset I\cup I'$, la monotonía da
$$m(A\cup B')\ <\ h+\delta .$$
Si $A$ y $B'$ fueran **disjuntos**, la aditividad daría
$$m(A\cup B')=m(A)+m(B')\ \ge\ \tfrac34h+\tfrac34h=\tfrac32h .$$
Combinando, $\tfrac32h<h+\delta$, es decir $\delta>h/2$, contra la hipótesis $\delta<h/2$. Luego $A\cap B'\ne\emptyset$.` },

  { id: '30.4', t: 'Rematar: un entorno entero dentro de $E+F$',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$. Ya establecido: $m(-F)=m(F)$ y $z\in E+F\iff E\cap\big(z+(-F)\big)\ne\emptyset$; se puede recortar a subintervalos de longitud exactamente $h$ con densidad $\ge3/4$; y dos conjuntos de densidad $\ge3/4$ en intervalos casi concéntricos de longitud $h$ se cortan.`,
    q: r`Junta las tres piezas del montaje para probar que $E+F$ contiene un intervalo abierto. **Ojo al signo:** conviene escribir la condición como $E\cap(z+(-F))\ne\emptyset$.`,
    sol: r`Por 30.1, $z\in E+F$ si y solo si existen $e\in E$ y $b\in-F$ con $z=e-b$, es decir, si y solo si
$$E\cap\big(z+(-F)\big)\ne\emptyset .$$

Aplica el Ejercicio 28 con $\alpha=7/8$ a $E$ y a $-F$, y recorta con 30.2 hasta obtener subintervalos $I'$ y $J'$ de la **misma** longitud $h$ tales que $A=E\cap I'$ y $B=(-F)\cap J'$ cumplen $m(A)\ge\tfrac34h$ y $m(B)\ge\tfrac34h$. Sean $c_{I'}$ y $c_{J'}$ sus centros.

Fija $z$ con $|z-(c_{I'}-c_{J'})|<\delta:=h/2$. El conjunto $z+B$ está contenido en el intervalo $z+J'$, de longitud $h$ y centro $z+c_{J'}$, que dista de $c_{I'}$ menos de $\delta$; y $m(z+B)=m(B)\ge\tfrac34h$ por invariancia por traslación.

Por 30.3 aplicado a $A$ y $z+B$, existe $e\in A\cap(z+B)$. Entonces $e\in E$ y $e=z+b$ con $b\in-F$, luego $-b\in F$ y
$$z=e-b=e+(-b)\ \in\ E+F .$$

Como esto vale para **todo** $z$ del intervalo abierto de centro $c_{I'}-c_{J'}$ y radio $h/2$, ese intervalo entero está dentro de $E+F$. $\blacksquare$

(El Ejercicio 29 es el caso $F=-E$: ahí $E+F$ es el conjunto diferencia y el intervalo sale centrado en $0$.)` }
],

/* ---------------------------------------------------------- 31 */
'31': [
  { id: '31.1', t: 'Los trasladados racionales parten $\\mathbb{R}$',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible.`,
    q: r`Sea $\mathcal{N}^*$ un conjunto de representantes de $\mathbb{R}/\mathbb{Q}$ y $\lbrace r_n\rbrace$ una enumeración de $\mathbb{Q}$. Prueba que los $\mathcal{N}^*+r_n$ son disjuntos y cubren $\mathbb{R}$.`,
    sol: r`**Cubren:** dado $x\in\mathbb{R}$, sea $v$ el representante de su clase; entonces $x-v\in\mathbb{Q}$, digamos $x-v=r_n$, luego $x\in\mathcal{N}^*+r_n$.

**Disjuntos:** si $x\in(\mathcal{N}^*+r_n)\cap(\mathcal{N}^*+r_m)$, entonces $x-r_n$ y $x-r_m$ están ambos en $\mathcal{N}^*$ y difieren en el racional $r_m-r_n$: son equivalentes. Como $\mathcal{N}^*$ tiene **un solo** representante por clase, $x-r_n=x-r_m$, luego $r_n=r_m$.

(La existencia de $\mathcal{N}^*$ usa el axioma de elección.)` },

  { id: '31.2', t: 'No puede ser nulo',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible. Ya establecido: con $\lbrace r_n\rbrace$ una enumeración de $\mathbb{Q}$, los trasladados $\mathcal{N}^*+r_n$ son disjuntos y cubren $\mathbb{R}$.`,
    q: r`Suponiendo $\mathcal{N}^*$ medible, prueba que $m(\mathcal{N}^*)>0$.`,
    sol: r`Si $\mathcal{N}^*$ es medible, cada trasladado $\mathcal{N}^*+r_n$ lo es y tiene la misma medida (invariancia por traslación). Por 31.1 y aditividad numerable,
$$\infty=m(\mathbb{R})=\sum_{n\ge1}m(\mathcal{N}^*+r_n)=\sum_{n\ge1}m(\mathcal{N}^*).$$
Si $m(\mathcal{N}^*)=0$ la suma valdría $0\ne\infty$. Luego $m(\mathcal{N}^*)>0$.` },

  { id: '31.3', t: 'Meter a Steinhaus',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible. Ya establecido: los trasladados racionales de $\mathcal{N}^*$ son disjuntos y cubren $\mathbb{R}$; si $\mathcal{N}^*$ fuera medible, tendría medida positiva.`,
    q: r`Aplica el Ejercicio 29 a $\mathcal{N}^*$ y di qué contiene su conjunto diferencia. ¿Contiene racionales no nulos?`,
    sol: r`Por 31.2, $m(\mathcal{N}^*)>0$, así que el Ejercicio 29 dice que el conjunto diferencia
$$D=\lbrace x-y : x,y\in\mathcal{N}^*\rbrace$$
contiene un intervalo abierto $(-\delta,\delta)$ centrado en $0$.

Por densidad de $\mathbb{Q}$ en $\mathbb{R}$, el intervalo $(0,\delta)$ —no vacío— contiene algún racional $q$, que es no nulo. Luego existe $q\in\mathbb{Q}\smallsetminus\lbrace0\rbrace$ con $q\in D$.` },

  { id: '31.4', t: 'La contradicción final',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible. Ya establecido: si $\mathcal{N}^*$ fuera medible tendría $m(\mathcal{N}^*)>0$, y entonces el Ejercicio 29 daría $(-\delta,\delta)\subset D$ para su conjunto diferencia $D$.`,
    q: r`Traduce «existe $q\in D\cap\mathbb{Q}$ con $q\ne0$», donde $D$ es el conjunto diferencia de $\mathcal{N}^*$, y choca con la definición de $\mathcal{N}^*$ como conjunto de representantes.`,
    sol: r`$q\in D$ significa $q=x-y$ con $x,y\in\mathcal{N}^*$. Como $q\ne0$, se tiene $x\ne y$. Y como $q\in\mathbb{Q}$, se tiene $x\sim y$: son de la **misma clase**.

Pero $\mathcal{N}^*$ contiene exactamente un elemento de cada clase, así que $x=y$. Contradicción.

Por tanto $\mathcal{N}^*$ **no es medible**. $\blacksquare$

Compara con la construcción del texto: allí la contradicción sale de encajar infinitos trasladados disjuntos en un conjunto acotado; aquí, de Steinhaus. Dos caminos al mismo sitio.` }
],

/* ---------------------------------------------------------- 32 */
'32': [
  { id: '32.1', t: 'Trasladados dentro de una caja',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$.`,
    q: r`Sea $\mathcal{N}\subset[0,1]$ el no medible del texto y $E\subset\mathcal{N}$ medible. Sea $\lbrace r_k\rbrace$ una enumeración de $\mathbb{Q}\cap[-1,1]$. Prueba que los $E+r_k$ son disjuntos y están todos en $[-1,2]$.`,
    sol: r`**Disjuntos:** los $\mathcal{N}+r_k$ son disjuntos (mismo argumento que en 31.1: $\mathcal{N}$ tiene un representante por clase). Como $E\subset\mathcal{N}$, también $E+r_k\subset\mathcal{N}+r_k$, luego los $E+r_k$ son disjuntos.

**Acotados:** $E\subset[0,1]$ y $r_k\in[-1,1]$, luego $E+r_k\subset[-1,2]$.` },

  { id: '32.2', t: 'Infinitos sumandos iguales',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$. Ya establecido: con $\lbrace r_k\rbrace$ una enumeración de $\mathbb{Q}\cap[-1,1]$ y $E\subset\mathcal{N}$ medible, los trasladados $E+r_k$ son disjuntos y todos caben en $[-1,2]$.`,
    q: r`Usa la aditividad numerable para concluir $m(E)=0$. Eso es (a).`,
    sol: r`Por 32.1 y aditividad numerable, más monotonía:
$$\sum_{k\ge1}m(E)=\sum_{k\ge1}m(E+r_k)=m\Big(\bigsqcup_k(E+r_k)\Big)\le m([-1,2])=3 .$$
La serie $\sum_k m(E)$ tiene **todos los términos iguales** y hay infinitos: converge (a algo $\le3$) solo si el término vale $0$.

Luego $m(E)=0$. $\blacksquare$ (a)

Es decir: $\mathcal{N}$ no solo es no medible, sino que **todo** medible dentro de él es nulo. $\mathcal{N}$ no tiene "trozos gordos medibles".` },

  { id: '32.3', t: 'Trocear un conjunto cualquiera',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$. Ya establecido (a): todo subconjunto medible de $\mathcal{N}$ tiene medida $0$.`,
    q: r`Sea $G\subset\mathbb{R}$ con $m_*(G)>0$. Escribe $G$ como unión numerable usando los trasladados de $\mathcal{N}$.`,
    sol: r`Los conjuntos $\mathcal{N}_k=\mathcal{N}+r_k$, con $\lbrace r_k\rbrace$ recorriendo **todo** $\mathbb{Q}$, son disjuntos y cubren $\mathbb{R}$ (31.1 aplicado a $\mathcal{N}$ como sistema de representantes de $\mathbb{R}/\mathbb{Q}$). Luego
$$G=\bigcup_{k\ge1}\big(G\cap\mathcal{N}_k\big),$$
unión numerable disjunta.` },

  { id: '32.4', t: 'Alguno tiene que ser no medible',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$. Ya establecido (a): todo subconjunto medible de $\mathcal{N}$ tiene medida $0$; y $G=\bigcup_k (G\cap\mathcal{N}_k)$ con $\mathcal{N}_k=\mathcal{N}+r_k$.`,
    q: r`Razona por contradicción suponiendo que todos los $G\cap\mathcal{N}_k$ son medibles. Eso da (b).`,
    sol: r`Si $G\cap\mathcal{N}_k$ es medible, entonces $(G\cap\mathcal{N}_k)-r_k$ es un medible contenido en $\mathcal{N}$, luego por (a) tiene medida $0$; por invariancia por traslación, $m(G\cap\mathcal{N}_k)=0$.

Si eso pasara para **todo** $k$, la subaditividad numerable daría
$$m_*(G)\le\sum_{k\ge1}m_*(G\cap\mathcal{N}_k)=0 ,$$
contra $m_*(G)>0$.

Luego algún $G\cap\mathcal{N}_k$ es **no medible**, y es un subconjunto de $G$. $\blacksquare$ (b)

Consecuencia brutal: **ningún** conjunto de medida positiva es "seguro". Se usa en los Ejercicios 21 y 35.` }
],

/* ---------------------------------------------------------- 33 */
'33': [
  { id: '33.1', t: '$\\mathcal{N}$ no es nulo',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**.`,
    q: r`Prueba que $m_*(\mathcal{N})>0$.`,
    sol: r`Si fuera $m_*(\mathcal{N})=0$, por completitud (escalón 26.3) $\mathcal{N}$ sería **medible**, contra lo probado en §3.

Luego $m_*(\mathcal{N})>0$. (No podemos decir cuánto: $\mathcal{N}$ no tiene medida.)` },

  { id: '33.2', t: 'Envolver el complemento',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**. Ya establecido: $m_*(\mathcal{N})>0$, porque un conjunto de medida exterior nula sería medible por completitud.`,
    q: r`Supón, por reducción al absurdo, que $m_*(\mathcal{N}^{c})<1$ (donde $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$, $I=[0,1]$). Construye un **medible** $U$ con $\mathcal{N}^{c}\subset U\subset I$ y $m(U)<1$.`,
    sol: r`Por la [[obs-3|Observación 3]] hay un abierto $\mathcal{O}\supset\mathcal{N}^{c}$ con
$$m(\mathcal{O})\le m_*(\mathcal{N}^{c})+\varepsilon<1$$
eligiendo $\varepsilon<1-m_*(\mathcal{N}^{c})$.

Toma $U=\mathcal{O}\cap I$: es medible (intersección de un abierto con un cerrado), contiene a $\mathcal{N}^{c}$ (que ya estaba en $I$), está en $I$, y $m(U)\le m(\mathcal{O})<1$.` },

  { id: '33.3', t: 'Aparece un trozo gordo dentro de $\\mathcal{N}$',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**. Ya establecido: suponiendo $m_*(\mathcal{N}^{c})<1$, existe un **medible** $U$ con $\mathcal{N}^{c}\subset U\subset I$ y $m(U)<1$.`,
    q: r`Mira $I\smallsetminus U$: ¿es medible? ¿dónde está? ¿cuánto mide? Llega a la contradicción.`,
    sol: r`$I\smallsetminus U$ es medible (diferencia de medibles) y
$$m(I\smallsetminus U)=m(I)-m(U)=1-m(U)>0 .$$
Y como $\mathcal{N}^{c}\subset U$, se tiene $I\smallsetminus U\subset I\smallsetminus\mathcal{N}^{c}=\mathcal{N}$.

Así $I\smallsetminus U$ es un subconjunto **medible de $\mathcal{N}$ con medida positiva**, lo que contradice el Ejercicio 32(a).

Luego la suposición era falsa: $m_*(\mathcal{N}^{c})\ge1$. Y como $\mathcal{N}^{c}\subset I$, la monotonía da $m_*(\mathcal{N}^{c})\le1$. Por tanto $m_*(\mathcal{N}^{c})=1$.` },

  { id: '33.4', t: 'La subaditividad es estricta',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**. Ya establecido: $m_*(\mathcal{N})>0$ y $m_*(\mathcal{N}^{c})=1$, mientras que $\mathcal{N}\sqcup\mathcal{N}^{c}=I$.`,
    q: r`Con $E_1=\mathcal{N}$ y $E_2=\mathcal{N}^{c}$, compara $m_*(E_1)+m_*(E_2)$ con $m_*(E_1\cup E_2)$.`,
    sol: r`$E_1$ y $E_2$ son **disjuntos** y $E_1\cup E_2=I$, luego $m_*(E_1\cup E_2)=1$.

Pero por 33.1 y 33.3,
$$m_*(E_1)+m_*(E_2)=m_*(\mathcal{N})+1>1=m_*(E_1\cup E_2).$$
Es decir, la medida exterior **no es aditiva** ni siquiera sobre conjuntos disjuntos: la desigualdad de subaditividad es estricta. $\blacksquare$

Y esa es precisamente la razón de ser de toda la §3: restringirse a los medibles es lo que devuelve la aditividad.` }
],

/* ---------------------------------------------------------- 34 */
'34': [
  { id: '34.1', t: 'El árbol binario común',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$.`,
    q: r`Tanto $\mathcal{C}_1$ como $\mathcal{C}_2$ se construyen quitando intervalos centrales. Describe la indexación común de sus intervalos en la etapa $k$.`,
    sol: r`En la etapa $k$ cada uno consta de $2^{k}$ intervalos cerrados, ordenados de izquierda a derecha e indexados por cadenas $\sigma\in\lbrace0,1\rbrace^{k}$: el bit $j$-ésimo dice si en el paso $j$ se fue al hijo izquierdo ($0$) o derecho ($1$).

Llamemos $I_\sigma\subset\mathcal{C}_1$-etapa y $J_\sigma\subset\mathcal{C}_2$-etapa a los intervalos correspondientes. **La combinatoria es idéntica**; solo cambian las longitudes.` },

  { id: '34.2', t: 'Definir $F$ afín trozo a trozo',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$. Ya establecido: en la etapa $k$, los $2^{k}$ intervalos de $\mathcal{C}_1$ y los de $\mathcal{C}_2$ se indexan por la **misma** cadena $\sigma\in\lbrace0,1\rbrace^{k}$; se les llama $I_\sigma$ y $J_\sigma$.`,
    q: r`Define $F$ sobre los intervalos borrados. ¿Por qué es ahí donde conviene definirla, y no sobre $\mathcal{C}_1$?`,
    sol: r`El complemento de $\mathcal{C}_1$ en $[0,1]$ es una unión numerable de intervalos abiertos, y lo mismo para $\mathcal{C}_2$; la indexación de 34.1 los empareja: el hueco central de $I_\sigma$ con el hueco central de $J_\sigma$.

Define $F$ en el hueco de $I_\sigma$ como la **aplicación afín creciente** sobre el hueco de $J_\sigma$ (manda extremo izquierdo en extremo izquierdo). Esto define $F$ en $[0,1]\smallsetminus\mathcal{C}_1$, que es denso.

Sobre $\mathcal{C}_1$ no hay nada que elegir: se extiende por continuidad / monotonía (escalón 34.4). Es más cómodo así porque los huecos son intervalos, donde "afín" tiene sentido.` },

  { id: '34.3', t: 'Compatibilidad y monotonía',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$. Ya establecido: la indexación común $I_\sigma\leftrightarrow J_\sigma$, y $F$ definida como la aplicación **afín creciente** del hueco central de $I_\sigma$ sobre el de $J_\sigma$.`,
    q: r`Comprueba que las definiciones de las distintas etapas no se contradicen y que $F$ respeta el orden.`,
    sol: r`Los huecos de distintas etapas son **disjuntos** (una vez borrado, un intervalo no se vuelve a tocar), así que cada punto del complemento recibe una única definición: no hay conflicto.

Orden: la indexación $\sigma$ respeta el orden de izquierda a derecha en ambos conjuntos (el hijo $0$ va siempre a la izquierda del hijo $1$). Luego $\sigma<\tau$ en el orden lexicográfico $\iff$ $I_\sigma$ está a la izquierda de $I_\tau$ $\iff$ $J_\sigma$ está a la izquierda de $J_\tau$. Como además cada trozo afín es creciente, $F$ es creciente en todo su dominio.` },

  { id: '34.4', t: 'Extender, y comprobar (i)–(iii)',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$. Ya establecido: $F$ está definida y es creciente y coherente sobre $[0,1]\smallsetminus\mathcal{C}_1$, que es denso.`,
    q: r`Extiende $F$ a $\mathcal{C}_1$ y verifica que es continua, biyectiva, creciente y que $F(\mathcal{C}_1)=\mathcal{C}_2$.`,
    sol: r`**Extensión.** Para $x\in\mathcal{C}_1$, sea $\sigma_k(x)$ la cadena de longitud $k$ con $x\in I_{\sigma_k}$. Los $J_{\sigma_k(x)}$ son cerrados encajados con longitudes $\to0$, luego su intersección es un único punto: define $F(x)$ como ese punto. Por construcción $F(x)\in\mathcal{C}_2$.

**(iii) Sobre.** Dado $y\in\mathcal{C}_2$, su cadena $\sigma_k(y)$ determina un $x\in\mathcal{C}_1$ con $F(x)=y$. Luego $F(\mathcal{C}_1)=\mathcal{C}_2$.

**(ii) Creciente.** Ya en 34.3 para el complemento; en $\mathcal{C}_1$ se hereda pasando al límite, y es estricta porque puntos distintos se separan en alguna etapa.

**(i) Continua y biyectiva.** Una función **monótona** de $[0,1]$ en $[0,1]$ con $F(0)=0$, $F(1)=1$ y cuya imagen es todo $[0,1]$ (contiene $\mathcal{C}_2$ y todos los huecos) no puede tener saltos, luego es continua; la monotonía estricta da la inyectividad. $\blacksquare$

**Ojo al contraste con el Ejercicio 2:** allí $F$ era constante en los huecos (no inyectiva); aquí es afín y estrictamente creciente. La diferencia: allí se iba de $\mathcal{C}$ a $[0,1]$, aquí de un Cantor a otro Cantor.` }
],

/* ---------------------------------------------------------- 35 */
'35': [
  { id: '35.1', t: 'Elegir las piezas',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores.`,
    q: r`Escoge $\mathcal{C}_1$, $\mathcal{C}_2$ y $\Phi$ con las medidas adecuadas. ¿Qué necesitas de cada uno?`,
    sol: r`- $\mathcal{C}_1$: un Cantor de **medida positiva** (Ejercicio 4). Sirve para que contenga un no medible.
- $\mathcal{C}_2=\mathcal{C}$: el Cantor estándar, de **medida $0$**. Sirve para que todo subconjunto suyo sea medible.
- $\Phi:[0,1]\to[0,1]$: el homeomorfismo creciente del Ejercicio 34, con $\Phi(\mathcal{C}_1)=\mathcal{C}_2$.

La gracia es que $\Phi$ es continua y biyectiva pero **destroza la medida**: manda un conjunto gordo en uno nulo.` },

  { id: '35.2', t: 'Fabricar el no medible y su imagen',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores. Ya elegidas las piezas: $\mathcal{C}_1$ un Cantor de **medida positiva**, $\mathcal{C}_2=\mathcal{C}$ el Cantor estándar (**nulo**), y $\Phi:[0,1]\to[0,1]$ el homeomorfismo creciente del Ejercicio 34 con $\Phi(\mathcal{C}_1)=\mathcal{C}_2$.`,
    q: r`Encuentra $\mathcal{N}\subset\mathcal{C}_1$ no medible y decide si $\Phi(\mathcal{N})$ es medible.`,
    sol: r`Como $m(\mathcal{C}_1)>0$, el Ejercicio 32(b) da un $\mathcal{N}\subset\mathcal{C}_1$ **no medible**.

Su imagen $\Phi(\mathcal{N})\subset\Phi(\mathcal{C}_1)=\mathcal{C}_2$, y $m(\mathcal{C}_2)=0$, luego $m_*(\Phi(\mathcal{N}))=0$ por monotonía. Por completitud, $\Phi(\mathcal{N})$ **sí es medible** (de medida $0$).

Nota lo que acaba de pasar: un homeomorfismo ha convertido un conjunto no medible en uno medible.` },

  { id: '35.3', t: 'La composición se rompe',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores. Ya establecido: $\Phi$ es un homeomorfismo con $\Phi(\mathcal{C}_1)=\mathcal{C}_2$ nulo, $\mathcal{N}\subset\mathcal{C}_1$ es no medible y $\Phi(\mathcal{N})$ **sí** es medible, de medida $0$.`,
    q: r`Sea $f=\chi_{\Phi(\mathcal{N})}$. Comprueba que $f$ es medible y calcula $(f\circ\Phi)^{-1}(\lbrace1\rbrace)$.`,
    sol: r`$f$ es la característica de un conjunto medible, luego es **medible**.

$$(f\circ\Phi)^{-1}(\lbrace1\rbrace)=\lbrace x: f(\Phi(x))=1\rbrace=\lbrace x:\Phi(x)\in\Phi(\mathcal{N})\rbrace=\Phi^{-1}\big(\Phi(\mathcal{N})\big)=\mathcal{N},$$
donde la última igualdad usa que $\Phi$ es **inyectiva**.

$\mathcal{N}$ no es medible, luego $f\circ\Phi$ **no es medible**, pese a que $f$ es medible y $\Phi$ continua. $\blacksquare$ (primera parte)

Moraleja: "medible ∘ continua" no es medible. Lo que sí funciona es "continua ∘ medible", y "boreliana ∘ medible".` },

  { id: '35.4', t: 'Un medible que no es boreliano',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores. Ya establecido: $\Phi$ es un homeomorfismo, $\mathcal{N}\subset\mathcal{C}_1$ no es medible, $\Phi(\mathcal{N})$ es medible de medida $0$ y $\Phi^{-1}(\Phi(\mathcal{N}))=\mathcal{N}$.`,
    q: r`Prueba que $\Phi(\mathcal{N})$ es medible Lebesgue pero **no** boreliano.`,
    sol: r`Ya sabemos que $\Phi(\mathcal{N})$ es medible (35.2). Supón que fuera boreliano.

$\Phi$ es continua, y la **preimagen de un boreliano por una función continua es boreliana**. Luego $\Phi^{-1}(\Phi(\mathcal{N}))=\mathcal{N}$ sería boreliano, y por tanto medible Lebesgue.

Pero $\mathcal{N}$ no es medible: contradicción. Así que $\Phi(\mathcal{N})$ es medible Lebesgue y **no** boreliano. $\blacksquare$

Esto demuestra que la inclusión $\mathcal{B}\subsetneq\mathcal{L}$ es **estricta**: la $\sigma$-álgebra de Lebesgue es genuinamente más grande que la de Borel, y la diferencia la crea exactamente la completitud (escalón 26.3).` }
],

/* ---------------------------------------------------------- 36 */
'36': [
  { id: '36.1', t: 'Un Cantor gordo dentro de cada hueco',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$.`,
    q: r`Describe la construcción recursiva: $K_1$ tipo Cantor gordo en $[0,1]$, luego uno dentro de cada intervalo borrado, y así sucesivamente. ¿Qué es $E$?`,
    sol: r`Etapa 1: $K_1\subset[0,1]$ tipo Cantor de medida positiva e interior vacío (Ejercicio 4). Su complemento en $[0,1]$ es una unión numerable de intervalos abiertos.

Etapa 2: dentro de **cada** uno de esos intervalos, mete otro Cantor gordo (de medida positiva relativa a ese intervalo). Llama $K_2$ a su unión. Etapa 3: repite dentro de los huecos que quedan. Etc.

Define
$$E=K_1\cup K_3\cup K_5\cup\cdots\qquad(\text{las etapas impares}).$$
$E$ es medible (unión numerable de cerrados).` },

  { id: '36.2', t: 'Densidad por los dos lados',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$. Ya construido $E$: se mete un Cantor gordo $K_1$ en $[0,1]$, luego otro dentro de cada intervalo borrado, y así indefinidamente; $E$ es la unión de todos ellos.`,
    q: r`Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Prueba que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$. Eso es (a).`,
    sol: r`$I$ es abierto no vacío. Como cada $K_n$ tiene interior vacío, $I$ no está contenido en ningún $K_n$; y como los huecos de cada etapa se van haciendo arbitrariamente pequeños y densos, $I$ contiene algún hueco entero de alguna etapa $n$.

Dentro de ese hueco, la construcción coloca un Cantor gordo de la etapa $n+1$ **y** (dentro de sus propios huecos) uno de la etapa $n+2$. Uno de esos dos índices es impar y el otro par.

- El de índice impar está en $E$ y tiene medida positiva $\Rightarrow m(E\cap I)>0$.
- El de índice par está en $E^{c}$ y tiene medida positiva $\Rightarrow m(E^{c}\cap I)>0$. $\blacksquare$ (a)` },

  { id: '36.3', t: 'Un nulo no se traga un conjunto gordo',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$. Ya establecido (a): $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para todo subintervalo abierto no vacío $I\subset[0,1]$.`,
    q: r`Sea $g=f$ salvo en un nulo $Z$, con $f=\chi_E$. Si $m(E\cap I)>0$, prueba que existe un punto de $I$ donde $g$ vale $1$.`,
    sol: r`$m\big((E\cap I)\smallsetminus Z\big)\ge m(E\cap I)-m(Z)=m(E\cap I)>0$, luego $(E\cap I)\smallsetminus Z\ne\emptyset$.

Toma $p$ en ese conjunto: $p\in E$ (luego $f(p)=1$) y $p\notin Z$ (luego $g(p)=f(p)$). Así $g(p)=1$.

Simétricamente, usando $m(E^{c}\cap I)>0$, hay $q\in I$ con $g(q)=0$.` },

  { id: '36.4', t: 'Discontinua en todo punto',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$. Ya establecido (a): $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ en todo subintervalo abierto; y toda $g$ equivalente a $\chi_E$ toma el valor $1$ y el valor $0$ dentro de cualquier intervalo.`,
    q: r`Concluye (b): toda $g$ equivalente a $f=\chi_E$ es discontinua en **todo** punto de $[0,1]$.`,
    sol: r`Sea $x\in[0,1]$ y sea $I$ cualquier entorno abierto de $x$. Por 36.2, $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$; por 36.3 hay $p,q\in I$ con $g(p)=1$ y $g(q)=0$.

Luego la oscilación de $g$ en todo entorno de $x$ es $\ge1$:
$$\operatorname{osc}(g,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|g(y)-g(z)|\ \ge\ 1>0 .$$
Una función es continua en $x$ si y solo si $\operatorname{osc}(g,x)=0$, así que $g$ es discontinua en $x$. Y $x$ era arbitrario. $\blacksquare$

Contraste con el Ejercicio 18: toda medible es **límite** c.t.p. de continuas, pero puede no ser **igual** c.t.p. a ninguna función con un solo punto de continuidad.` }
],

/* ---------------------------------------------------------- 37 */
'37': [
  { id: '37.1', t: 'Reducir a un compacto',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano.`,
    q: r`¿Por qué basta probar que $m(\Gamma\cap([a,b]\times\mathbb{R}))=0$ para cada intervalo compacto $[a,b]$?`,
    sol: r`$\mathbb{R}=\bigcup_{n\in\mathbb{Z}}[n,n+1]$, luego
$$\Gamma=\bigcup_{n\in\mathbb{Z}}\Gamma_n,\qquad \Gamma_n=\lbrace(x,f(x)) : x\in[n,n+1]\rbrace .$$
Es una unión **numerable**. Si cada $m(\Gamma_n)=0$, la subaditividad numerable da $m(\Gamma)\le\sum_n 0=0$.` },

  { id: '37.2', t: 'Continuidad uniforme',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano.`,
    q: r`Enuncia el teorema que da la continuidad uniforme de $f$ en $[a,b]$ y escribe qué proporciona.`,
    sol: r`**Teorema de Heine–Cantor.** Una función continua sobre un compacto es uniformemente continua.

Proporciona: para todo $\varepsilon>0$ existe $\delta>0$ tal que
$$|x-x'|<\delta\ \Longrightarrow\ |f(x)-f(x')|<\varepsilon ,$$
con un **mismo** $\delta$ válido en todo $[a,b]$. Esa uniformidad es exactamente lo que permitirá que todos los rectángulos tengan la misma altura.` },

  { id: '37.3', t: 'Recubrir la gráfica con rectángulos bajitos',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano. Ya establecido: basta trabajar sobre $[a,b]$ compacto, donde $f$ es **uniformemente** continua: dado $\varepsilon>0$ hay $\delta>0$ con $|f(s)-f(t)|<\varepsilon$ si $|s-t|<\delta$.`,
    q: r`Parte $[a,b]$ en $N$ trozos de longitud $<\delta$ y construye un rectángulo que contenga el trozo de gráfica sobre cada uno.`,
    sol: r`Sea $N>(b-a)/\delta$ y $x_k=a+k\frac{b-a}{N}$, de modo que cada $[x_{k-1},x_k]$ tiene longitud $\frac{b-a}{N}<\delta$.

Sobre $[x_{k-1},x_k]$, por 37.2, todos los valores de $f$ distan menos de $\varepsilon$ de $f(x_{k-1})$. Luego el trozo de gráfica cabe en
$$R_k=[x_{k-1},x_k]\times[f(x_{k-1})-\varepsilon,\ f(x_{k-1})+\varepsilon],$$
un rectángulo de área $\frac{b-a}{N}\cdot2\varepsilon$.` },

  { id: '37.4', t: 'Sumar y concluir',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano. Ya establecido: partiendo $[a,b]$ en $N$ trozos de longitud $<\delta$, el trozo de gráfica sobre cada uno cabe en un rectángulo de base $(b-a)/N$ y altura $2\varepsilon$.`,
    q: r`Suma las áreas y termina.`,
    sol: r`$$m_*(\Gamma_n)\ \le\ \sum_{k=1}^{N}|R_k|\ =\ N\cdot\frac{b-a}{N}\cdot2\varepsilon\ =\ 2\varepsilon(b-a).$$
Nota que $N$ **se cancela**: por eso no importa cuán fino haya que picar. Como $\varepsilon>0$ es arbitrario, $m_*(\Gamma_n)=0$, luego $\Gamma_n$ es medible de medida $0$ (completitud), y por 37.1, $m(\Gamma)=0$. $\blacksquare$

La continuidad es esencial: la gráfica de una función medible cualquiera también es nula, pero eso ya requiere Fubini (Cap. 2).` }
],

/* ---------------------------------------------------------- 38 */
'38': [
  { id: '38.1', t: 'Monotonía de la potencia',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$.`,
    q: r`Para $\gamma\ge1$ y $t>0$, compara $(a+t)^{\gamma-1}$ con $t^{\gamma-1}$ (con $a\ge0$). ¿Y si $0\le\gamma\le1$?`,
    sol: r`Si $\gamma\ge1$, el exponente $\gamma-1\ge0$ y $s\mapsto s^{\gamma-1}$ es **creciente** en $s>0$. Como $a+t\ge t$:
$$(a+t)^{\gamma-1}\ \ge\ t^{\gamma-1}.$$
Si $0\le\gamma\le1$, el exponente $\gamma-1\le0$ y la función es **decreciente**, luego la desigualdad se invierte:
$$(a+t)^{\gamma-1}\ \le\ t^{\gamma-1}.$$` },

  { id: '38.2', t: 'La identidad del teorema fundamental',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$.`,
    q: r`Comprueba que $(a+b)^{\gamma}-a^{\gamma}=\gamma\displaystyle\int_0^{b}(a+t)^{\gamma-1}\,dt$ y que $b^{\gamma}=\gamma\displaystyle\int_0^{b}t^{\gamma-1}\,dt$.`,
    sol: r`Sea $H(t)=(a+t)^{\gamma}$. Entonces $H'(t)=\gamma(a+t)^{\gamma-1}$, y por el teorema fundamental del cálculo
$$\int_0^{b}\gamma(a+t)^{\gamma-1}dt=H(b)-H(0)=(a+b)^{\gamma}-a^{\gamma}.$$
Con $a=0$ queda la segunda: $\int_0^b\gamma t^{\gamma-1}dt=b^{\gamma}-0=b^{\gamma}$.

(Para $0<\gamma<1$ la integral es impropia en $t=0$ pero converge, porque $\gamma-1>-1$.)` },

  { id: '38.3', t: 'Integrar la desigualdad',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$. Ya establecido: para $\gamma\ge1$ y $a\ge0$ se tiene $(a+t)^{\gamma-1}\ge t^{\gamma-1}$; y $(a+b)^{\gamma}-a^{\gamma}=\gamma\int_0^{b}(a+t)^{\gamma-1}dt$, $b^{\gamma}=\gamma\int_0^{b}t^{\gamma-1}dt$.`,
    q: r`Junta la monotonía de $t\mapsto(a+t)^{\gamma-1}$ con las dos identidades integrales para cerrar el caso $\gamma\ge1$.`,
    sol: r`La integral respeta las desigualdades puntuales. Por 38.1, $(a+t)^{\gamma-1}\ge t^{\gamma-1}$ en $t\in(0,b]$, luego
$$(a+b)^{\gamma}-a^{\gamma}=\gamma\int_0^{b}(a+t)^{\gamma-1}dt\ \ge\ \gamma\int_0^{b}t^{\gamma-1}dt=b^{\gamma}.$$
Reordenando: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$. $\blacksquare$` },

  { id: '38.4', t: 'El caso subaditivo',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$. Ya establecido el caso $\gamma\ge1$ integrando $(a+t)^{\gamma-1}\ge t^{\gamma-1}$ entre $0$ y $b$.`,
    q: r`Repite el argumento para $0\le\gamma\le1$ y di qué significa geométricamente.`,
    sol: r`Con $\gamma\in[0,1]$, por 38.1 la desigualdad de 38.1 se invierte, luego también la integrada:
$$(a+b)^{\gamma}-a^{\gamma}\ \le\ b^{\gamma}\quad\Longrightarrow\quad (a+b)^{\gamma}\le a^{\gamma}+b^{\gamma}.$$

**Significado:** para $\gamma\le1$ la función $t\mapsto t^{\gamma}$ es **subaditiva** (es cóncava con $0$ en el origen); para $\gamma\ge1$ es superaditiva (convexa con $0$ en el origen). Los casos límite $\gamma=1$ dan igualdad.

En §5 se usa con $\gamma=1/d\le1$ para manipular $m(\cdot)^{1/d}$ en Brunn–Minkowski.` }
],

/* ---------------------------------------------------------- 39 */
'39': [
  { id: '39.1', t: 'El caso $d=2$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$.`,
    q: r`Prueba $\frac{x_1+x_2}{2}\ge\sqrt{x_1x_2}$ para $x_1,x_2\ge0$.`,
    sol: r`$$\frac{x_1+x_2}{2}-\sqrt{x_1x_2}=\frac{x_1-2\sqrt{x_1x_2}+x_2}{2}=\frac{(\sqrt{x_1}-\sqrt{x_2})^{2}}{2}\ \ge\ 0 .$$
Con igualdad si y solo si $x_1=x_2$. Este caso es el motor de todo lo demás.` },

  { id: '39.2', t: 'Duplicar: de $d$ a $2d$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido el caso $d=2$: $\tfrac{x_1+x_2}{2}\ge\sqrt{x_1x_2}$.`,
    q: r`Suponiendo (10) cierta para $d$, pruébala para $2d$ agrupando los términos en dos mitades.`,
    sol: r`Sean $A=\frac{x_1+\cdots+x_d}{d}$ y $B=\frac{x_{d+1}+\cdots+x_{2d}}{d}$ las medias de cada mitad. La media total es $\frac{A+B}{2}$.

Aplicando 39.1 y luego la hipótesis de inducción a cada mitad:
$$\frac{A+B}{2}\ \ge\ \sqrt{AB}\ \ge\ \sqrt{(x_1\cdots x_d)^{1/d}\,(x_{d+1}\cdots x_{2d})^{1/d}}=(x_1\cdots x_{2d})^{1/(2d)} .$$
(La raíz cuadrada es creciente, por eso se pueden sustituir $A$ y $B$ por cotas inferiores.)` },

  { id: '39.3', t: 'Todas las potencias de 2',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido: (10) para $d=2$, y que de $d$ se pasa a $2d$ agrupando los términos en dos mitades.`,
    q: r`Concluye (a): partiendo del caso $d=2$ y del paso «de $d$ a $2d$», la desigualdad (10) vale para $d=2^{k}$, todo $k\ge1$.`,
    sol: r`Inducción sobre $k$. Base $k=1$: es 39.1. Paso: si vale para $d=2^{k}$, por 39.2 vale para $2d=2^{k+1}$.

Luego (10) es cierta para todo $d$ potencia de $2$. $\blacksquare$ (a)` },

  { id: '39.4', t: 'Bajar un escalón: de $d$ a $d-1$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido (a): (10) vale para todo $d$ potencia de $2$.`,
    q: r`Supón (10) para $d$. Dados $y_1,\dots,y_{d-1}\ge0$, aplica (10) a los $d$ números $y_1,\dots,y_{d-1},A$ con $A=\frac{y_1+\cdots+y_{d-1}}{d-1}$ y simplifica el lado izquierdo.`,
    sol: r`El lado izquierdo de (10) para esos $d$ números es
$$\frac{y_1+\cdots+y_{d-1}+A}{d}=\frac{(d-1)A+A}{d}=\frac{dA}{d}=A .$$
(usando $y_1+\cdots+y_{d-1}=(d-1)A$). Así (10) dice
$$A\ \ge\ (y_1\cdots y_{d-1}\,A)^{1/d}.$$
El truco está en que **el promedio no cambia al añadir el propio promedio**.` },

  { id: '39.5', t: 'Despejar y cubrir todos los $d$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido: aplicando (10) en dimensión $d$ a los números $y_1,\dots,y_{d-1},A$ con $A$ la media de los $y_i$, el lado izquierdo se simplifica a $A$.`,
    q: r`Termina (b) despejando, y explica por qué (a)+(b) dan (10) para **todo** $d\ge2$.`,
    sol: r`Eleva a la $d$: $A^{d}\ge y_1\cdots y_{d-1}\,A$. Si $A>0$, divide por $A$:
$$A^{d-1}\ge y_1\cdots y_{d-1}\iff A\ge (y_1\cdots y_{d-1})^{1/(d-1)},$$
que es (10) para $d-1$. (Si $A=0$ entonces todos los $y_i$ son $0$ y (10) es trivial.) $\blacksquare$ (b)

**Cobertura.** Dado cualquier $d\ge2$, elige $k$ con $2^{k}\ge d$. Por (a), (10) vale para $2^{k}$; aplicando (b) repetidamente $2^{k}-d$ veces se baja hasta $d$. Como todo $d$ está por debajo de alguna potencia de $2$, quedan cubiertos todos. $\blacksquare$

A esto se le llama **inducción de Cauchy** o inducción hacia atrás.` }
],

/* ------------------------------------------------- 40 · temario I1 (Tao 1.2.9) */
'40': [
  { id: '40.1', t: 'Los borelianos son medibles',
    ctx: r`**Dos σ-álgebras.** $\mathcal{B}(\mathbb{R}^d)$ es la σ-álgebra **más pequeña** que contiene a los abiertos; $\mathcal{L}(\mathbb{R}^d)$ es la de los conjuntos medibles Lebesgue.`,
    q: r`Justifica en dos líneas por qué $\mathcal{B}\subset\mathcal{L}$. ¿Qué dos hechos del capítulo hacen falta?`,
    sol: r`Hacen falta exactamente dos:

1. **Los abiertos son medibles** ([[prop-3-1]]).
2. **$\mathcal{L}$ es una σ-álgebra**: cerrada por complementos ([[prop-3-4]]), uniones numerables ([[prop-3-3]]) e intersecciones numerables ([[prop-3-5]]).

Entonces $\mathcal{L}$ es *una* σ-álgebra que contiene a los abiertos, y $\mathcal{B}$ es *la más pequeña* con esa propiedad, luego $\mathcal{B}\subset\mathcal{L}$.

La palabra clave es **minimalidad**: es lo único que se usa, y es también lo que falta cuando el argumento análogo con $\mathcal{L}$ falla.` },

  { id: '40.2', t: 'Completitud: los nulos son medibles',
    ctx: r`**Dos σ-álgebras.** $\mathcal{B}(\mathbb{R}^d)$ es la σ-álgebra más pequeña que contiene a los abiertos; $\mathcal{L}(\mathbb{R}^d)$ es la de los medibles Lebesgue.`,
    q: r`Si $m_*(Z)=0$, ¿es $Z$ medible? ¿Y todo subconjunto de $Z$? ¿Vale lo mismo con $\mathcal{B}$ en lugar de $\mathcal{L}$?`,
    sol: r`Sí a las dos primeras: por [[prop-3-2]], $m_*(Z)=0\Rightarrow Z$ medible; y si $W\subset Z$ entonces $m_*(W)\le m_*(Z)=0$ por monotonía, luego $W$ también. A esa propiedad se le llama **completitud** de la medida de Lebesgue.

Con $\mathcal{B}$ **no** vale: hay subconjuntos del conjunto de Cantor —que es nulo y boreliano— que no son borelianos. Esta es la única diferencia real entre las dos σ-álgebras, y es la que hace verdadero el ejercicio.` },

  { id: '40.3', t: 'La dirección fácil',
    ctx: r`**Objetivo.** Probar que $E\subset\mathbb{R}^d$ es medible si y solo si $E=B\cup Z$ con $B$ boreliano y $Z$ nulo (o bien $E=B'\smallsetminus Z'$ con $B'$ boreliano y $Z'$ nulo). Ya se sabe que $\mathcal{B}\subset\mathcal{L}$ y que todo nulo es medible.`,
    q: r`Prueba las dos implicaciones fáciles: si $E=B\cup Z$, o si $E=B'\smallsetminus Z'$, entonces $E$ es medible.`,
    sol: r`En ambos casos $B,B'$ son medibles (por $\mathcal{B}\subset\mathcal{L}$) y $Z,Z'$ son medibles (por completitud). Entonces:

- $E=B\cup Z$ es unión de dos medibles ([[prop-3-3]]);
- $E=B'\smallsetminus Z'=B'\cap(Z')^{c}$ es intersección de dos medibles ([[prop-3-4]] y [[prop-3-5]]).

No se usa nada de la forma de $B$: da igual que sea $F_\sigma$, $G_\delta$ o cualquier otro boreliano.` },

  { id: '40.4', t: 'Despejar $E$ del Corolario 3.5(ii)',
    ctx: r`**Objetivo.** Probar que todo medible $E\subset\mathbb{R}^d$ se escribe $E=B\cup Z$ con $B$ un $F_\sigma$ y $Z$ nulo. El [[cor-3.5|Corolario 3.5(ii)]] dice que $E$ es medible si y solo si difiere de un $F_\sigma$ en un conjunto de medida nula.`,
    q: r`El Corolario 3.5(ii) da un $F_\sigma$ con $F\subset E$ y $m(E\smallsetminus F)=0$. ¿Cómo se despeja $E$ de ahí? ¿Dónde se usa que $F\subset E$?`,
    sol: r`Con $B:=F$ y $Z:=E\smallsetminus F$:
$$B\cup Z=F\cup(E\smallsetminus F)=E ,$$
y esta última igualdad **necesita $F\subset E$**: en general $F\cup(E\smallsetminus F)=E\cup F$, que solo es $E$ si $F$ ya estaba dentro.

$Z$ es nulo por construcción y $F$, unión numerable de cerrados, es boreliano. Hecho.` },

  { id: '40.5', t: 'Despejar $E$ del Corolario 3.5(i)',
    ctx: r`**Objetivo.** Probar que todo medible $E\subset\mathbb{R}^d$ se escribe $E=B'\smallsetminus Z'$ con $B'$ un $G_\delta$ y $Z'$ nulo. El [[cor-3.5|Corolario 3.5(i)]] da un $G_\delta$ con $G\supset E$ y $m(G\smallsetminus E)=0$.`,
    q: r`Despeja $E$ en términos de $G$. Comprueba la identidad de conjuntos que usas.`,
    sol: r`Con $B':=G$ y $Z':=G\smallsetminus E$:
$$B'\smallsetminus Z'=G\smallsetminus(G\smallsetminus E)=G\cap E=E ,$$
donde la última igualdad usa $E\subset G$.

La identidad $A\smallsetminus(A\smallsetminus C)=A\cap C$ vale siempre: $x$ está a la izquierda si y solo si $x\in A$ y no ($x\in A$ y $x\notin C$), es decir $x\in A$ y $x\in C$.` },

  { id: '40.6', t: 'La diferencia simétrica mide cero',
    ctx: r`**Ya establecido.** Todo medible $E$ cumple $E=F\cup(E\smallsetminus F)$ con $F$ un $F_\sigma$ contenido en $E$ y $m(E\smallsetminus F)=0$; y también $E=G\smallsetminus(G\smallsetminus E)$ con $G$ un $G_\delta$ que contiene a $E$ y $m(G\smallsetminus E)=0$.`,
    q: r`Prueba que $m(E\,\triangle\,F)=0$ y $m(E\,\triangle\,G)=0$, donde $A\triangle B=(A\smallsetminus B)\cup(B\smallsetminus A)$.`,
    sol: r`Como $F\subset E$, se tiene $F\smallsetminus E=\emptyset$, luego
$$m(E\,\triangle\,F)=m(E\smallsetminus F)+m(F\smallsetminus E)=0+0=0 .$$
Como $E\subset G$, se tiene $E\smallsetminus G=\emptyset$ y $m(E\,\triangle\,G)=m(G\smallsetminus E)=0$.

Conclusión que conviene memorizar tal cual: **todo medible tiene un boreliano a distancia cero**, y se puede elegir por dentro ($F_\sigma$) o por fuera ($G_\delta$).` },

  { id: '40.7', t: '¿Todo medible es boreliano?',
    ctx: r`**Ya establecido.** $\mathcal{L}=\lbrace B\cup Z: B\in\mathcal{B},\ m_*(Z)=0\rbrace$: la σ-álgebra de Lebesgue es la **compleción** de la de Borel.`,
    q: r`¿Se sigue de ahí que $\mathcal{B}=\mathcal{L}$? Da un argumento de cardinalidad.`,
    sol: r`No. Los borelianos se generan en $\aleph_1$ pasos a partir de una base numerable y sale $\#\mathcal{B}=2^{\aleph_0}$.

En cambio el conjunto de Cantor $\mathcal{C}$ es nulo, luego **todos** sus subconjuntos son nulos y por tanto medibles; ya solo con esos,
$$\#\mathcal{L}\ \ge\ \#\mathcal{P}(\mathcal{C})=2^{2^{\aleph_0}}\ >\ 2^{\aleph_0}=\#\mathcal{B}.$$
Luego $\mathcal{B}\subsetneq\mathcal{L}$, y estrictamente. Un ejemplo explícito de medible no boreliano está en el Ejercicio 35.` }
],

/* ------------------------------------------------- 41 · temario I1 (Tao 1.2.2) */
'41': [
  { id: '41.1', t: 'El producto de dos rectángulos',
    ctx: r`**Productos.** Se identifica $\mathbb{R}^{d_1+d_2}=\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ y se estudia $E\times F$ para $E\subset\mathbb{R}^{d_1}$, $F\subset\mathbb{R}^{d_2}$.`,
    q: r`Si $R_1\subset\mathbb{R}^{d_1}$ y $R_2\subset\mathbb{R}^{d_2}$ son rectángulos cerrados, ¿qué es $R_1\times R_2$ y cuánto mide?`,
    sol: r`Es un rectángulo cerrado de $\mathbb{R}^{d_1+d_2}$: el producto de los $d_1$ intervalos de $R_1$ por los $d_2$ de $R_2$. Y por [[def-rectangulo]], el volumen es el producto de las longitudes de todos los lados, es decir
$$|R_1\times R_2|=|R_1|\,|R_2| .$$
No hay nada que demostrar: es la definición de volumen. Este es el único escalón gratis del ejercicio.` },

  { id: '41.2', t: 'El producto de dos abiertos',
    ctx: r`**Productos.** $E\times F\subset\mathbb{R}^{d_1+d_2}$ con $E\subset\mathbb{R}^{d_1}$, $F\subset\mathbb{R}^{d_2}$. Ya establecido: $|R_1\times R_2|=|R_1||R_2|$ para rectángulos cerrados.`,
    q: r`Sean $\mathcal{O}_1,\mathcal{O}_2$ abiertos. Prueba que $\mathcal{O}_1\times\mathcal{O}_2$ es medible y que $m(\mathcal{O}_1\times\mathcal{O}_2)=m(\mathcal{O}_1)\,m(\mathcal{O}_2)$.`,
    sol: r`$\mathcal{O}_1\times\mathcal{O}_2$ es abierto (producto de entornos), luego medible por [[prop-3-1]].

Para la medida, el [[thm-1.4|Teorema 1.4]] da $\mathcal{O}_1=\bigcup_j Q_j$ y $\mathcal{O}_2=\bigcup_k P_k$, uniones numerables **casi disjuntas** de cubos cerrados. Entonces
$$\mathcal{O}_1\times\mathcal{O}_2=\bigcup_{j,k}Q_j\times P_k$$
también es casi disjunta (dos productos distintos tienen interiores disjuntos en al menos un factor). Por [[obs-5]], y como todos los términos son $\ge0$ y la serie doble se reordena libremente,
$$m(\mathcal{O}_1\times\mathcal{O}_2)=\sum_{j,k}|Q_j||P_k|=\Big(\sum_j|Q_j|\Big)\Big(\sum_k|P_k|\Big)=m(\mathcal{O}_1)m(\mathcal{O}_2).$$` },

  { id: '41.3', t: 'Nulo por acotado es nulo',
    ctx: r`**Productos.** $E\times F\subset\mathbb{R}^{d_1+d_2}$. Ya establecido: $|R_1\times R_2|=|R_1||R_2|$ para rectángulos.`,
    q: r`Sea $Z\subset\mathbb{R}^{d_1}$ con $m_*(Z)=0$ y sea $A\subset P$, con $P\subset\mathbb{R}^{d_2}$ un cubo. Prueba que $m_*(Z\times A)=0$.`,
    sol: r`Dado $\varepsilon>0$, cubre $Z\subset\bigcup_j Q_j$ con cubos de $\sum_j|Q_j|<\varepsilon$. Entonces $Z\times A\subset\bigcup_j(Q_j\times P)$, y por subaditividad ([[obs-2]]) más el escalón de rectángulos,
$$m_*(Z\times A)\ \le\ \sum_j|Q_j\times P|\ =\ |P|\sum_j|Q_j|\ <\ |P|\,\varepsilon .$$
El factor $|P|$ está **fijo** y $\varepsilon$ es arbitrario, luego $m_*(Z\times A)=0$.

Nótese que de $A$ no se ha usado nada salvo que cabe en un cubo: no hace falta que sea medible.` },

  { id: '41.4', t: 'Quitar la acotación',
    ctx: r`**Productos.** Ya establecido: si $m_*(Z)=0$ con $Z\subset\mathbb{R}^{d_1}$ y $A\subset\mathbb{R}^{d_2}$ está contenido en un cubo, entonces $m_*(Z\times A)=0$.`,
    q: r`Extiende el resultado a $A\subset\mathbb{R}^{d_2}$ **cualquiera**, acotado o no. ¿Por qué es imprescindible este paso?`,
    sol: r`Con $P_k=[-k,k]^{d_2}$,
$$Z\times A=\bigcup_{k\ge1}\big(Z\times(A\cap P_k)\big),$$
unión **numerable** de conjuntos de medida exterior nula por el caso acotado. Por subaditividad numerable ([[obs-2]]), $m_*(Z\times A)=0$.

Es imprescindible porque el ejercicio incluye los casos $m(F)=\infty$: sin este paso no se puede decir nada de $E\times F$ cuando $F$ no está acotado, que es justo donde vive el convenio $0\cdot\infty=0$.` },

  { id: '41.5', t: 'Producto de $G_\\delta$ es $G_\\delta$',
    ctx: r`**Productos.** Se quiere probar que $E\times F$ es medible cuando $E$ y $F$ lo son. Recuerda que un $G_\delta$ es una intersección numerable de abiertos.`,
    q: r`Si $G_1\subset\mathbb{R}^{d_1}$ y $G_2\subset\mathbb{R}^{d_2}$ son $G_\delta$, ¿es $G_1\times G_2$ un $G_\delta$?`,
    sol: r`Sí. Si $G_1=\bigcap_n\mathcal{O}_n$ y $G_2=\bigcap_n\mathcal{U}_n$ con $\mathcal{O}_n,\mathcal{U}_n$ abiertos, entonces
$$G_1\times G_2=\bigcap_{n\ge1}\big(\mathcal{O}_n\times\mathcal{U}_n\big),$$
intersección numerable de abiertos de $\mathbb{R}^{d_1+d_2}$.

*Comprobación:* $(x,y)$ está a la derecha si y solo si $x\in\mathcal{O}_n$ e $y\in\mathcal{U}_n$ para **todo** $n$, que es $x\in G_1$ e $y\in G_2$. (Ojo: hace falta el **mismo** índice $n$ en los dos factores, y por eso se toman las dos sucesiones indexadas por $n$.)` },

  { id: '41.6', t: 'La identidad que cierra el ejercicio',
    ctx: r`**Productos.** Ya establecido: por el [[cor-3.5|Corolario 3.5(i)]] se puede escribir $E=G_1\smallsetminus Z_1$ y $F=G_2\smallsetminus Z_2$ con $G_i$ conjuntos $G_\delta$ y $m(Z_i)=0$; que $G_1\times G_2$ es $G_\delta$; y que $m_*(Z\times A)=0$ siempre que $m_*(Z)=0$.`,
    q: r`Escribe $E\times F$ en términos de $G_1\times G_2$ y de conjuntos nulos, y concluye que es medible.`,
    sol: r`La identidad es
$$E\times F=(G_1\times G_2)\ \smallsetminus\ \Big[\big(Z_1\times\mathbb{R}^{d_2}\big)\cup\big(\mathbb{R}^{d_1}\times Z_2\big)\Big].$$
*Comprobación:* $(x,y)$ está a la derecha si y solo si $x\in G_1$, $y\in G_2$, $x\notin Z_1$ e $y\notin Z_2$, que es exactamente $x\in E$ e $y\in F$.

El corchete es unión de dos conjuntos nulos, luego nulo y medible; $G_1\times G_2$ es medible. Una diferencia de medibles es medible ([[prop-3-4]], [[prop-3-5]]), luego $E\times F$ lo es. $\blacksquare$` },

  { id: '41.7', t: 'El recíproco es falso',
    ctx: r`**Productos.** Ya establecido: si $E$ y $F$ son medibles, $E\times F$ es medible y $m(E\times F)=m(E)m(F)$ (convenio $0\cdot\infty=0$).`,
    q: r`¿Es cierto el recíproco? Es decir, si $E\times F$ es medible, ¿tienen que serlo $E$ y $F$?`,
    sol: r`**No.** Sea $\mathcal{N}\subset[0,1]$ el conjunto de Vitali ([[def-vitali]]), que no es medible. Entonces
$$\mathcal{N}\times\lbrace0\rbrace\ \subset\ \mathbb{R}\times\lbrace0\rbrace ,$$
y la recta $y=0$ es nula en $\mathbb{R}^2$ (cúbrela con rectángulos $[-k,k]\times[-\delta,\delta]$). Por monotonía y completitud, $\mathcal{N}\times\lbrace0\rbrace$ es **medible con medida $0$**, y su primer factor no es medible.

(El caso degenerado $F=\emptyset$ también sirve: $E\times\emptyset=\emptyset$ es medible sea $E$ lo que sea.) La medibilidad viaja hacia arriba en el producto, no hacia abajo.` }
],

/* ------------------------------------------------- 42 · temario I1 (Nikola) */
'42': [
  { id: '42.1', t: 'La función de distribución',
    ctx: r`**Montaje.** $E\subset\mathbb{R}$ medible con $m(E)<\infty$. Se define $g(x)=m\big(E\cap(-\infty,x)\big)$.`,
    q: r`Comprueba que $g$ está bien definida y que es creciente. ¿Dónde se usa $m(E)<\infty$?`,
    sol: r`$E\cap(-\infty,x)$ es intersección de dos medibles, luego medible, y $g(x)\le m(E)<\infty$ por monotonía ([[obs-1]]): $g$ toma valores **finitos**, y ahí es donde se usa la hipótesis.

Creciente: si $x\le y$ entonces $E\cap(-\infty,x)\subset E\cap(-\infty,y)$, luego $g(x)\le g(y)$ otra vez por monotonía.` },

  { id: '42.2', t: '$g$ es $1$-Lipschitz',
    ctx: r`**Montaje.** $E\subset\mathbb{R}$ medible con $m(E)<\infty$ y $g(x)=m\big(E\cap(-\infty,x)\big)$, que es finita y creciente.`,
    q: r`Sean $x<y$. Acota $g(y)-g(x)$ y deduce que $g$ es continua. (No hace falta ningún teorema de continuidad de la medida.)`,
    sol: r`Los conjuntos $E\cap(-\infty,x)$ y $E\cap[x,y)$ son medibles, disjuntos, y su unión es $E\cap(-\infty,y)$. Por aditividad ([[thm-3.2]]), y pudiendo restar porque todo es finito,
$$g(y)-g(x)=m\big(E\cap[x,y)\big)\ \le\ m\big([x,y)\big)=y-x .$$
Con la monotonía, $|g(y)-g(x)|\le|y-x|$ para todos $x,y$: $g$ es $1$-Lipschitz y por tanto **uniformemente continua**.

Es el escalón clave del ejercicio y sale de una línea de aditividad más monotonía.` },

  { id: '42.3', t: 'Los límites en $\\pm\\infty$',
    ctx: r`**Montaje.** $E\subset\mathbb{R}$ medible con $m(E)<\infty$ y $g(x)=m\big(E\cap(-\infty,x)\big)$, creciente y continua.`,
    q: r`Calcula $\lim_{x\to-\infty}g(x)$ y $\lim_{x\to+\infty}g(x)$. ¿Cuál de los dos necesita $m(E)<\infty$?`,
    sol: r`Los conjuntos $E\cap(-\infty,n)$ **crecen** con unión $E$, luego por [[cor-3.3|Corolario 3.3(i)]]
$$\lim_{x\to+\infty}g(x)=m(E).$$
Los conjuntos $E\cap(-\infty,-n)$ **decrecen** con intersección $\emptyset$; el primero tiene medida $\le m(E)<\infty$, así que el Corolario 3.3(ii) sí se aplica y
$$\lim_{x\to-\infty}g(x)=m(\emptyset)=0 .$$
Es **el segundo** el que necesita la finitud: la parte decreciente del Corolario 3.3 la exige, y con $E=\mathbb{R}$ el límite sería $\infty$ en vez de $0$.` },

  { id: '42.4', t: 'La otra mitad, y el punto que mide cero',
    ctx: r`**Montaje.** $E\subset\mathbb{R}$ medible con $m(E)<\infty$ y $g(x)=m\big(E\cap(-\infty,x)\big)$.`,
    q: r`Expresa $m\big(E\cap(x,\infty)\big)$ en términos de $g(x)$ y $m(E)$. Cuidado con el punto $x$.`,
    sol: r`Los tres conjuntos $E\cap(-\infty,x)$, $E\cap\lbrace x\rbrace$ y $E\cap(x,\infty)$ son medibles, **disjuntos dos a dos** y su unión es $E$. Por aditividad ([[thm-3.2]]),
$$m(E)=g(x)+m\big(E\cap\lbrace x\rbrace\big)+m\big(E\cap(x,\infty)\big).$$
El de en medio está contenido en $\lbrace x\rbrace$, que es nulo, así que vale $0$. Luego
$$m\big(E\cap(x,\infty)\big)=m(E)-g(x).$$
Este renglón es el que se salta todo el mundo: sin él no se puede reducir el problema a una sola función.` },

  { id: '42.5', t: 'Bolzano',
    ctx: r`**Montaje.** $E\subset\mathbb{R}$ medible con $m(E)<\infty$ y $g(x)=m\big(E\cap(-\infty,x)\big)$. Ya establecido: $g$ es continua, $g(-\infty)=0$, $g(+\infty)=m(E)$, y $m\big(E\cap(x,\infty)\big)=m(E)-g(x)$.`,
    q: r`Concluye que existe $x$ con $m\big(E\cap(-\infty,x)\big)=m\big(E\cap(x,\infty)\big)$. ¿Cuánto vale ese valor común?`,
    sol: r`Define $h(x)=g(x)-\big(m(E)-g(x)\big)=2g(x)-m(E)$, continua. Por los límites,
$$\lim_{x\to-\infty}h(x)=-m(E)\le0,\qquad \lim_{x\to+\infty}h(x)=m(E)\ge0 .$$
Elige $a$ con $h(a)\le0$ y $b>a$ con $h(b)\ge0$; por el teorema del valor intermedio hay $x\in[a,b]$ con $h(x)=0$, es decir $g(x)=m(E)/2$. El valor común es
$$m\big(E\cap(-\infty,x)\big)=m\big(E\cap(x,\infty)\big)=\frac{m(E)}{2}. \qquad\blacksquare$$
(El punto no tiene por qué ser único ni pertenecer a $E$: con $E=[0,1]\cup[2,3]$ sirve todo $[1,2]$.)` }
],
/* ------------------------------------------------- 43 · temario I1 (Nikola) */
'43': [
  { id: '43.1', t: 'Diámetro pequeño, cubo pequeño',
    ctx: r`**Montaje.** Se estudia cuánto puede agrandar un conjunto una aplicación $T:\mathbb{R}^d\to\mathbb{R}^d$ que cumple $|Tx-Ty|\le M|x-y|$ sobre un compacto.`,
    q: r`Prueba que todo conjunto $S\subset\mathbb{R}^d$ con $\operatorname{diam}(S)\le\delta$ está contenido en un cubo cerrado de lado $\delta$. ¿Cuánto mide ese cubo?`,
    sol: r`Proyecta $S$ sobre el eje $i$-ésimo: $\pi_i(S)$ tiene diámetro $\le\operatorname{diam}(S)\le\delta$, porque $|x_i-y_i|\le|x-y|$. Un subconjunto de $\mathbb{R}$ de diámetro $\le\delta$ cabe en un intervalo cerrado de longitud $\delta$ (toma $[\inf,\inf+\delta]$).

Luego $S\subset\prod_{i=1}^d[\inf\pi_i(S),\ \inf\pi_i(S)+\delta]$, un cubo cerrado de lado $\delta$ y volumen $\delta^{d}$.

Es el paso que convierte "no se estira mucho" en una cota de **volumen**, y donde aparece el exponente $d$.` },

  { id: '43.2', t: 'Lipschitz manda nulos en nulos',
    ctx: r`**Montaje.** $K\subset\mathbb{R}^d$ compacto y $T$ con $|Tx-Ty|\le M|x-y|$ para $x,y\in K$. Ya establecido: un conjunto de diámetro $\le\delta$ cabe en un cubo de lado $\delta$, que mide $\delta^d$.`,
    q: r`Sea $Z\subset K$ con $m(Z)=0$. Prueba que $m_*(T(Z))=0$. Sigue la constante que aparece.`,
    sol: r`Dado $\varepsilon>0$, cubre $Z\subset\bigcup_j Q_j$ con cubos de lado $\ell_j$ y $\sum_j|Q_j|<\varepsilon$. Para $x,y\in Z\cap Q_j\subset K$,
$$|Tx-Ty|\le M|x-y|\le M\operatorname{diam}(Q_j)=M\sqrt d\,\ell_j ,$$
luego $T(Z\cap Q_j)$ tiene diámetro $\le M\sqrt d\,\ell_j$ y cabe en un cubo de ese lado:
$$m_*\big(T(Z\cap Q_j)\big)\le\big(M\sqrt d\,\ell_j\big)^{d}=\big(M\sqrt d\big)^{d}|Q_j| .$$
Sumando sobre $j$ y usando [[obs-2]] sobre $T(Z)=\bigcup_j T(Z\cap Q_j)$:
$$m_*\big(T(Z)\big)\le\big(M\sqrt d\big)^{d}\varepsilon .$$
La constante $(M\sqrt d)^{d}$ **no depende de $\varepsilon$**, así que $m_*(T(Z))=0$. (Si dependiera, el argumento no cerraría: es el detalle que hay que decir en voz alta.)` },

  { id: '43.3', t: 'Compactos en compactos',
    ctx: r`**Montaje.** $T:\mathbb{R}^d\to\mathbb{R}^d$ es **localmente Lipschitz**: para todo compacto $K$ hay $M_K$ con $|Tx-Ty|\le M_K|x-y|$ para $x,y\in K$.`,
    q: r`Prueba que $T$ es continua y que $T(K)$ es medible para todo compacto $K$.`,
    sol: r`*Continuidad:* dado $x_0$, aplica la hipótesis al compacto $K=\overline{B_1(x_0)}$; para $x$ en esa bola, $|Tx-Tx_0|\le M_K|x-x_0|$, que tiende a $0$ cuando $x\to x_0$.

*Medibilidad:* la imagen continua de un compacto es compacta, luego **cerrada**, y los cerrados son medibles ([[prop-3-4]]).

Este es el ingrediente que aporta conjuntos medibles de verdad; el otro (nulos en nulos) solo controla la basura.` },

  { id: '43.4', t: 'Todo medible es $\\sigma$-compacto más un nulo',
    ctx: r`**Montaje.** $E\subset\mathbb{R}^d$ medible. Recuerda que el [[cor-3.5|Corolario 3.5(ii)]] da un $F_\sigma$ $F=\bigcup_n F_n\subset E$ con $F_n$ cerrados y $m(E\smallsetminus F)=0$.`,
    q: r`Prueba que $E=\big(\bigcup_{i\ge1}K_i\big)\cup Z$ con $K_i$ **compactos** y $Z$ nulo.`,
    sol: r`Del Corolario 3.5(ii): $E=F\cup Z$ con $Z=E\smallsetminus F$ nulo y $F=\bigcup_n F_n$, $F_n$ cerrados. Cada cerrado se parte con las bolas cerradas $\overline{B_k}=\overline{B_k(0)}$:
$$F_n=\bigcup_{k\ge1}\big(F_n\cap\overline{B_k}\big),$$
y $F_n\cap\overline{B_k}$ es cerrado y acotado, luego **compacto** (Heine–Borel). La familia $\lbrace F_n\cap\overline{B_k}\rbrace_{n,k}$ es numerable; reindéxala como $\lbrace K_i\rbrace$.

La frase a memorizar: *todo medible es un $\sigma$-compacto más un conjunto nulo.*` },

  { id: '43.5', t: 'Juntarlo todo',
    ctx: r`**Montaje.** $T$ localmente Lipschitz y $E$ medible. Ya establecido: $E=\big(\bigcup_i K_i\big)\cup Z$ con $K_i$ compactos y $Z$ nulo; $T(K)$ es compacto para $K$ compacto; y $T$ manda nulos **contenidos en un compacto** en nulos.`,
    q: r`Concluye que $T(E)$ es medible. Cuidado con $T(Z)$: el lema de los nulos pide que el conjunto esté dentro de un compacto.`,
    sol: r`La imagen de una unión es la unión de las imágenes (esto sí vale siempre):
$$T(E)=\Big(\bigcup_i T(K_i)\Big)\cup T(Z).$$
Cada $T(K_i)$ es compacto, luego medible.

Para $T(Z)$, parte $Z=\bigcup_k(Z\cap\overline{B_k})$: cada trozo es nulo y vive dentro del compacto $\overline{B_k}$, luego $m\big(T(Z\cap\overline{B_k})\big)=0$ por el lema. Entonces $T(Z)=\bigcup_k T(Z\cap\overline{B_k})$ es unión numerable de nulos, luego nulo ([[obs-2]]) y medible.

Todo junto, $T(E)$ es unión numerable de medibles, luego medible por [[prop-3-3]]. $\blacksquare$` },

  { id: '43.6', t: '¿Por qué no basta con continua?',
    ctx: r`**Montaje.** Se ha probado que si $T$ es localmente Lipschitz, $T(E)$ es medible para todo $E$ medible.`,
    q: r`¿Sigue siendo cierto si a $T$ solo se le pide continuidad? ¿Qué hipótesis se rompe exactamente?`,
    sol: r`**No.** El Ejercicio 21 construye una función continua y creciente que manda un conjunto medible sobre uno **no** medible, usando la función de Cantor–Lebesgue.

Lo que se rompe es el primer ingrediente: la escalera del diablo manda $\mathcal{C}$, que es **nulo**, sobre $[0,1]$, de medida $1$. Una continua puede estirar infinitamente y convertir un nulo en un conjunto gordo — y dentro de todo conjunto de medida positiva vive un no medible (Ejercicio 32).

Ser Lipschitz prohíbe exactamente ese estiramiento: la cota $m_*(T(Z))\le(M\sqrt d)^d m_*(Z)$ dice que el volumen se multiplica a lo sumo por una constante.` }
],

/* ------------------------------------------------- 44 · temario I1 (Nikola) */
'44': [
  { id: '44.1', t: 'La forma de $\\lbrace f>a\\rbrace$',
    ctx: r`**Montaje.** $f:\mathbb{R}\to\mathbb{R}$ creciente en sentido amplio: $x\le y\Rightarrow f(x)\le f(y)$. Se quiere ver que $f$ es medible.`,
    q: r`Sea $S_a=\lbrace x: f(x)>a\rbrace$. Prueba que si $x\in S_a$ e $y\ge x$, entonces $y\in S_a$.`,
    sol: r`Si $y\ge x$, la monotonía da $f(y)\ge f(x)$, y como $f(x)>a$ queda $f(y)>a$, es decir $y\in S_a$.

O sea: $S_a$ es **cerrado hacia la derecha**. Toda la medibilidad de las funciones crecientes está en esta línea; el resto es clasificar qué subconjuntos de $\mathbb{R}$ tienen esa propiedad.` },

  { id: '44.2', t: 'Los conjuntos hacia arriba son intervalos',
    ctx: r`**Montaje.** $S\subset\mathbb{R}$ cumple: $x\in S$ e $y\ge x$ $\Rightarrow$ $y\in S$.`,
    q: r`Clasifica todas las posibilidades para $S$. (Sugerencia: mira $c=\inf S$.)`,
    sol: r`Sea $c=\inf S\in[-\infty,+\infty]$. Hay cuatro casos:

- $S=\emptyset$;
- $c=-\infty$, y entonces $S=\mathbb{R}$;
- $c\in\mathbb{R}$ con $c\in S$, y entonces $S=[c,\infty)$;
- $c\in\mathbb{R}$ con $c\notin S$, y entonces $S=(c,\infty)$.

*Por qué:* si $y>c$, por definición de ínfimo hay $x\in S$ con $x<y$, luego $y\in S$; y si $y<c$ entonces $y\notin S$ porque $c$ es cota inferior. Solo queda decidir qué pasa en $c$ mismo.

En los cuatro casos $S$ es un **intervalo**.` },

  { id: '44.3', t: 'Concluir, y concluir más',
    ctx: r`**Montaje.** $f:\mathbb{R}\to\mathbb{R}$ creciente y $S_a=\lbrace f>a\rbrace$. Ya establecido: $S_a$ es siempre un intervalo ($\emptyset$, $\mathbb{R}$, $[c,\infty)$ o $(c,\infty)$).`,
    q: r`Concluye que $f$ es medible. ¿Qué se ha probado exactamente: medibilidad Lebesgue o algo mejor?`,
    sol: r`Todo intervalo es un **boreliano**, luego medible; y esto vale para todo $a\in\mathbb{R}$. Por [[def-funcion-medible]] (en su forma equivalente con $\lbrace f>a\rbrace$), $f$ es medible. $\blacksquare$

Se ha probado **más**: los conjuntos de nivel son borelianos, no solo Lebesgue-medibles. Es decir, $f$ es **Borel-medible**. Y eso importa: componer con una Borel-medible siempre da algo medible, mientras que componer con una Lebesgue-medible cualquiera puede fallar (Ejercicio 35).` },

  { id: '44.4', t: 'Los saltos de una creciente son numerables',
    ctx: r`**Montaje.** $f:\mathbb{R}\to\mathbb{R}$ creciente. En cada $x$ existen los límites laterales $f(x^-)\le f(x)\le f(x^+)$, y $f$ es discontinua en $x$ exactamente cuando $f(x^-)<f(x^+)$.`,
    q: r`Prueba que el conjunto $D$ de discontinuidades de $f$ es numerable. ¿Qué se deduce sobre su medida?`,
    sol: r`Para cada $x\in D$ el intervalo $I_x=\big(f(x^-),f(x^+)\big)$ es **no vacío**, y si $x<y$ son dos puntos de $D$ entonces $f(x^+)\le f(y^-)$ por monotonía, luego $I_x$ e $I_y$ son **disjuntos**. Elige un racional $q_x\in I_x$: la asignación $x\mapsto q_x$ es inyectiva, luego $D$ se inyecta en $\mathbb{Q}$ y es numerable.

Por tanto $m(D)=0$: **una función creciente es continua en casi todo punto**. Da una segunda demostración de la medibilidad y es un hecho que conviene tener a mano.` },

  { id: '44.5', t: 'Decrecientes, monótonas a trozos, con valores infinitos',
    ctx: r`**Montaje.** Ya probado: toda $f:\mathbb{R}\to\mathbb{R}$ creciente es Borel-medible, porque $\lbrace f>a\rbrace$ es un intervalo.`,
    q: r`¿Qué pasa si $f$ es decreciente? ¿Y si toma valores en $[-\infty,+\infty]$? ¿Y si solo es monótona en cada trozo de una partición numerable?`,
    sol: r`- **Decreciente:** aplica el resultado a $-f$, que es creciente; $\lbrace f>a\rbrace=\lbrace -f<-a\rbrace$ es medible. (O directamente: $\lbrace f>a\rbrace$ es un intervalo hacia la **izquierda**.)
- **Valores en $[-\infty,+\infty]$:** el argumento es idéntico palabra por palabra; $\lbrace f>a\rbrace$ sigue siendo hacia arriba.
- **Monótona a trozos:** si $\mathbb{R}=\bigcup_n I_n$ con $I_n$ intervalos y $f|_{I_n}$ monótona, entonces
$$\lbrace f>a\rbrace=\bigcup_n\big(I_n\cap\lbrace f|_{I_n}>a\rbrace\big)$$
es unión numerable de medibles, luego medible.

La medibilidad es una condición muy débil: aguanta todo esto sin despeinarse.` }
],

/* ------------------------------------------------- 45 · temario I1 (Nikola) */
'45': [
  { id: '45.1', t: 'La preimagen conmuta con todo',
    ctx: r`**Montaje.** $f:\mathbb{R}^n\to\mathbb{R}^m$ una función cualquiera y $E,E_k\subset\mathbb{R}^m$.`,
    q: r`Comprueba las identidades $f^{-1}(E^{c})=\big(f^{-1}(E)\big)^{c}$ y $f^{-1}\big(\bigcup_k E_k\big)=\bigcup_k f^{-1}(E_k)$. ¿Valen también para la **imagen** directa?`,
    sol: r`*Complemento:* $x\in f^{-1}(E^{c})\iff f(x)\notin E\iff x\notin f^{-1}(E)$.
*Unión:* $x\in f^{-1}(\bigcup_k E_k)\iff f(x)\in E_k$ para algún $k$ $\iff x\in f^{-1}(E_k)$ para algún $k$.

Para la **imagen** directa solo sobrevive la unión: $f(A\cup B)=f(A)\cup f(B)$ sí, pero $f(A^c)\ne f(A)^c$ y $f(A\cap B)\subsetneq f(A)\cap f(B)$ en general (con $f$ no inyectiva).

Esa asimetría es la razón de que las preimágenes se porten bien y las imágenes no, y es lo que separa este ejercicio del Ejercicio 43.` },

  { id: '45.2', t: 'La buena clase es una σ-álgebra',
    ctx: r`**Montaje.** $f:\mathbb{R}^n\to\mathbb{R}^m$ continua. Se define $\mathcal{A}=\lbrace E\subset\mathbb{R}^m : f^{-1}(E)\in\mathcal{B}(\mathbb{R}^n)\rbrace$. Ya establecido: la preimagen conmuta con complementos y uniones numerables.`,
    q: r`Prueba que $\mathcal{A}$ es una σ-álgebra.`,
    sol: r`Las tres condiciones:

- $\mathbb{R}^m\in\mathcal{A}$, porque $f^{-1}(\mathbb{R}^m)=\mathbb{R}^n$ es abierto, luego boreliano.
- Si $E\in\mathcal{A}$: $f^{-1}(E^{c})=\big(f^{-1}(E)\big)^{c}$, complemento de un boreliano, luego boreliano. Así $E^{c}\in\mathcal{A}$.
- Si $E_k\in\mathcal{A}$ para todo $k$: $f^{-1}\big(\bigcup_k E_k\big)=\bigcup_k f^{-1}(E_k)$, unión numerable de borelianos, luego boreliano. Así $\bigcup_k E_k\in\mathcal{A}$.

Obsérvese que **no se ha usado la continuidad** todavía: $\mathcal{A}$ es σ-álgebra para cualquier $f$.` },

  { id: '45.3', t: 'Cerrar con minimalidad',
    ctx: r`**Montaje.** $f:\mathbb{R}^n\to\mathbb{R}^m$ continua y $\mathcal{A}=\lbrace E: f^{-1}(E)\in\mathcal{B}(\mathbb{R}^n)\rbrace$, que ya se sabe que es una σ-álgebra.`,
    q: r`Termina la demostración de que $f^{-1}(B)$ es boreliano para todo boreliano $B$. ¿Dónde entra la continuidad?`,
    sol: r`La continuidad entra **aquí y solo aquí**: si $\mathcal{U}\subset\mathbb{R}^m$ es abierto, $f^{-1}(\mathcal{U})$ es abierto en $\mathbb{R}^n$, luego boreliano, luego $\mathcal{U}\in\mathcal{A}$.

Así que $\mathcal{A}$ es una σ-álgebra que contiene a todos los abiertos de $\mathbb{R}^m$. Como $\mathcal{B}(\mathbb{R}^m)$ es la **más pequeña** con esa propiedad,
$$\mathcal{B}(\mathbb{R}^m)\subset\mathcal{A},$$
es decir, $f^{-1}(B)\in\mathcal{B}(\mathbb{R}^n)$ para todo boreliano $B$. $\blacksquare$

El esquema —"la familia de los que funcionan es una σ-álgebra y contiene a los generadores"— se llama **principio de la buena clase** y aparece una y otra vez.` },

  { id: '45.4', t: 'Por qué falla con los medibles Lebesgue',
    ctx: r`**Montaje.** Ya probado: $f$ continua $\Rightarrow$ $f^{-1}(\text{boreliano})$ es boreliano, por el principio de la buena clase.`,
    q: r`¿Es cierto que $f$ continua $\Rightarrow$ $f^{-1}(\text{medible Lebesgue})$ es medible Lebesgue? ¿En qué paso se rompería la demostración?`,
    sol: r`**Es falso.** El Ejercicio 35 construye, con la función de Cantor–Lebesgue, una $\Phi$ continua y un medible $E$ con $\Phi^{-1}(E)$ no medible.

La demostración se rompe en el **último** paso. Los tres primeros valen igual (la buena clase $\mathcal{A}'=\lbrace E:\Phi^{-1}(E)\in\mathcal{L}\rbrace$ es una σ-álgebra y contiene a los abiertos), pero de ahí solo se concluye $\mathcal{B}\subset\mathcal{A}'$, no $\mathcal{L}\subset\mathcal{A}'$: $\mathcal{L}$ **no** es la σ-álgebra más pequeña que contiene a los abiertos, es estrictamente mayor (Ejercicio 40). Sin minimalidad no hay argumento.` },

  { id: '45.5', t: 'Las escalonadas diádicas',
    ctx: r`**Montaje.** $f:\mathbb{R}\to\mathbb{R}$ cualquiera. Se define $f_n(x)=f\big(2^{-n}\lceil 2^n x\rceil\big)$, con $\lceil t\rceil$ el menor entero $\ge t$.`,
    q: r`Prueba que $f_n$ es constante a trozos y que es medible, sin suponer nada de $f$.`,
    sol: r`Si $x\in\big(\tfrac{k-1}{2^n},\tfrac{k}{2^n}\big]$ entonces $\lceil 2^n x\rceil=k$, luego
$$f_n=\sum_{k\in\mathbb{Z}}f\Big(\frac{k}{2^n}\Big)\,\chi_{\left(\frac{k-1}{2^n},\,\frac{k}{2^n}\right]} ,$$
constante en cada uno de los intervalos de una partición numerable de $\mathbb{R}$. Para todo $a$,
$$\lbrace f_n<a\rbrace=\bigcup\Big\lbrace\Big(\tfrac{k-1}{2^n},\tfrac{k}{2^n}\Big] : k\in\mathbb{Z},\ f(k/2^n)<a\Big\rbrace$$
es unión numerable de intervalos, luego boreliana. Así que $f_n$ es Borel-medible **sea $f$ lo que sea**: la medibilidad de $f_n$ no usa ninguna hipótesis.` },

  { id: '45.6', t: 'La aproximación llega por la derecha',
    ctx: r`**Montaje.** $f:\mathbb{R}\to\mathbb{R}$ continua por la derecha ($\lim_{y\to x^+}f(y)=f(x)$ para todo $x$), y $f_n(x)=f(x_n)$ con $x_n=2^{-n}\lceil 2^n x\rceil$. Ya establecido: cada $f_n$ es medible.`,
    q: r`Acota $x_n$ en términos de $x$ y prueba que $f_n(x)\to f(x)$. ¿Por qué $\lceil\ \rceil$ y no $\lfloor\ \rfloor$?`,
    sol: r`Como $\lceil t\rceil\in[t,t+1)$, dividiendo por $2^n$:
$$x\ \le\ x_n\ <\ x+2^{-n} .$$
Dos consecuencias: $x_n\to x$, y **siempre $x_n\ge x$**, o sea la aproximación llega **desde la derecha**. Por continuidad por la derecha en $x$, $f(x_n)\to f(x)$. (Los índices con $x_n=x$, que ocurren si $2^nx$ es entero, dan $f(x)$ exactamente.)

Con $\lfloor\ \rfloor$ se tendría $x_n\le x$ y la aproximación llegaría por la **izquierda**: la continuidad por la derecha no diría nada y la demostración no cerraría. Elegir mal el redondeo es el error típico de este ejercicio.

Por la Propiedad 5 de §4 (límite puntual de medibles es medible), $f$ es medible. $\blacksquare$` },

  { id: '45.7', t: 'La función de distribución cierra el círculo',
    ctx: r`**Montaje.** Ya probado: toda función creciente es medible (Ejercicio 44) y toda función continua por la derecha es medible (Ejercicio 45(b)). Sea $E\subset\mathbb{R}$ medible con $m(E)<\infty$ y $F(x)=m\big(E\cap(-\infty,x]\big)$.`,
    q: r`Comprueba que $F$ es creciente y continua por la derecha. ¿Qué papel juega en el Ejercicio 42?`,
    sol: r`*Creciente:* por monotonía de la medida ([[obs-1]]).
*Continua por la derecha:* los conjuntos $E\cap(-\infty,x+1/n]$ **decrecen** con intersección $E\cap(-\infty,x]$, y el primero tiene medida $\le m(E)<\infty$, así que el [[cor-3.3|Corolario 3.3(ii)]] da $F(x+1/n)\to F(x)$. Con $F$ creciente eso basta para el límite lateral entero.

En el Ejercicio 42 es exactamente la función que se usa —con $(-\infty,x)$ abierto en vez de cerrado— para partir $E$ en dos mitades de igual medida vía Bolzano. Los tres ejercicios del profesor (42, 44 y 45) son tres cortes del mismo objeto.` }
],

/* ---------------------------------------------------------- P1 */
'p1': [
  { id: 'p1.1', t: 'Bastaría con $[0,1]$',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$.`,
    q: r`Sea $A$ el conjunto de los $x\in\mathbb{R}$ aproximables infinitas veces con error $\le q^{-3}$. ¿Por qué basta probar $m(A\cap[0,1])=0$?`,
    sol: r`La condición es **invariante por traslaciones enteras**: si $|x-p/q|\le q^{-3}$ entonces $|(x+k)-\tfrac{p+kq}{q}|\le q^{-3}$, y $p+kq$ sigue siendo entero con el mismo denominador.

Luego $A=\bigcup_{k\in\mathbb{Z}}\big((A\cap[0,1])+k\big)$, unión numerable de trasladados. Si $m(A\cap[0,1])=0$, la subaditividad numerable da $m(A)=0$.` },

  { id: 'p1.2', t: 'La franja del denominador $q$',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$. Ya establecido: basta con probar $m(A\cap[0,1])=0$, porque $\mathbb{R}$ es unión numerable de trasladados de $[0,1]$.`,
    q: r`Queremos un conjunto $E_q$ que contenga a todos los $x\in[0,1]$ aproximables con denominador $q$ y error $\le q^{-3}$. **¿Entre qué límites se mueve $p$?** Define $E_q$ y acota $m(E_q)$.`,
    sol: r`Si $x\in[0,1]$ y $|x-p/q|\le q^{-3}\le1$, entonces $p/q\in[-1,2]$, es decir $-q\le p\le 2q$. **No basta con $0\le p\le q$**: la fracción que aproxima puede caerse ligeramente fuera de $[0,1]$. Define pues
$$E_q=\bigcup_{p=-q}^{2q}\Big[\frac{p}{q}-\frac{1}{q^{3}},\ \frac{p}{q}+\frac{1}{q^{3}}\Big],$$
unión de $3q+1$ intervalos de longitud $2/q^{3}$. Por subaditividad,
$$m(E_q)\ \le\ (3q+1)\cdot\frac{2}{q^{3}}\ =\ \frac{6q+2}{q^{3}}\ \le\ \frac{8}{q^{2}}\qquad(q\ge1).$$
La constante da igual; lo único que importa es que sea $O(q^{-2})$.` },

  { id: 'p1.3', t: 'La serie converge (y por eso $3$ y no $2$)',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$. Ya establecido: $E_q$ es la unión de los intervalos de radio $q^{-3}$ centrados en las fracciones $p/q$ con $-q\le p\le 2q$, y $m(E_q)\le 8/q^{2}$.`,
    q: r`Comprueba que $\sum_q m(E_q)<\infty$. ¿Qué pasaría con el exponente $2$ en lugar de $3$?`,
    sol: r`$$\sum_{q\ge1}m(E_q)\ \le\ \sum_{q\ge1}\frac{8}{q^{2}}\ =\ \frac{8\pi^{2}}{6}<\infty .$$

Con exponente $2$ la cota sería $(3q+1)\cdot\frac2{q^{2}}\approx\frac6q$ y $\sum_q\frac6q=\infty$: la serie diverge y Borel–Cantelli no dice nada. Coherente, porque con exponente $2$ el conjunto es **todo** $\mathbb{R}\smallsetminus\mathbb{Q}$ (Dirichlet). El salto de $q^{-2}$ a $q^{-3}$ es exactamente lo que convierte "todos" en "casi ninguno".` },

  { id: 'p1.4', t: 'Rematar con Borel–Cantelli',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$. Ya establecido: $m(E_q)\le 8/q^{2}$ y $\sum_q m(E_q)<\infty$, donde $E_q$ recoge los $x\in[0,1]$ aproximables con denominador $q$ y error $\le q^{-3}$.`,
    q: r`Prueba que $A\cap[0,1]\subset\limsup_q E_q$ y concluye.`,
    sol: r`Si $x\in A\cap[0,1]$, hay infinitas fracciones $p/q$ (irreducibles) con $|x-p/q|\le q^{-3}$. Para $q$ fijo solo hay finitos $p$ con $p/q$ cerca de $[0,1]$, luego los denominadores $q$ que aparecen son **infinitos**. Para cada uno de ellos, $x\in E_q$.

Así $x$ pertenece a infinitos $E_q$, es decir $x\in\limsup_q E_q$.

Por p1.3 y Borel–Cantelli (Ejercicio 16), $m(\limsup_q E_q)=0$, luego $m(A\cap[0,1])=0$ y por p1.1, $m(A)=0$. $\blacksquare$

Es el primer teorema de la **teoría métrica de números**: casi ningún real es "muy bien aproximable".` }
],

/* ---------------------------------------------------------- P2 */
'p2': [
  { id: 'p2.1', t: 'La malla diádica',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro.`,
    q: r`Describe la familia de cubos diádicos de $\mathbb{R}^d$ y su propiedad de anidamiento.`,
    sol: r`Para cada $k\in\mathbb{Z}$, la malla $\mathcal{D}_k$ está formada por los cubos
$$Q=\prod_{i=1}^{d}\big[\tfrac{m_i}{2^{k}},\tfrac{m_i+1}{2^{k}}\big],\qquad m_i\in\mathbb{Z},$$
de lado $2^{-k}$ y diámetro $\sqrt d\,2^{-k}$.

**Anidamiento:** dos cubos diádicos cualesquiera o son casi disjuntos, o uno contiene al otro. Cada cubo de $\mathcal{D}_k$ se parte en $2^{d}$ hijos de $\mathcal{D}_{k+1}$. Esta estructura de árbol es lo que hará funcionar la selección.` },

  { id: 'p2.2', t: 'El criterio de selección',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro.`,
    q: r`El [[thm-1.4|Teorema 1.4]] acepta un cubo cuando simplemente **cabe** en $\Omega$. Escribe el criterio más exigente de Whitney y di qué gana.`,
    sol: r`Whitney selecciona los cubos diádicos $Q\subset\Omega$ que cumplen
$$\operatorname{diam}(Q)\ \le\ d(Q,\Omega^{c})\ \le\ 4\operatorname{diam}(Q).$$
Es decir: el cubo debe estar a distancia del borde **comparable a su propio tamaño**, ni pegado ni demasiado lejos.

Lo que gana: la condición (ii) del enunciado sale por construcción, con $c=1$ y $C=4$. Los cubos son pequeños cerca de $\partial\Omega$ y grandes en el centro, que es justo lo que hace útil la descomposición.` },

  { id: 'p2.3', t: 'Todo punto queda cubierto',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro. Ya fijado el criterio de Whitney: se selecciona un cubo diádico $Q\subset\Omega$ cuando $\operatorname{diam}(Q)\le d(Q,\Omega^{c})\le4\operatorname{diam}(Q)$.`,
    q: r`Sea $x\in\Omega$ con $\delta=d(x,\Omega^{c})>0$. Encuentra una escala $k$ tal que el cubo diádico de $\mathcal{D}_k$ que contiene a $x$ cumple el criterio.`,
    sol: r`Sea $Q_k\in\mathcal{D}_k$ el cubo que contiene a $x$, con $\operatorname{diam}(Q_k)=\sqrt d\,2^{-k}$. Como $x\in Q_k$,
$$\delta-\operatorname{diam}(Q_k)\ \le\ d(Q_k,\Omega^{c})\ \le\ \delta .$$
Elige $k$ tal que $\operatorname{diam}(Q_k)\in(\delta/4,\ \delta/2]$ (posible: al pasar de $k$ a $k+1$ el diámetro se divide por $2$, así que alguna escala cae en ese intervalo). Entonces
$$d(Q_k,\Omega^{c})\ \ge\ \delta-\tfrac\delta2=\tfrac\delta2\ \ge\ \operatorname{diam}(Q_k),$$
$$d(Q_k,\Omega^{c})\ \le\ \delta\ <\ 4\operatorname{diam}(Q_k).$$
Ambas desigualdades del criterio. En particular $Q_k\subset\Omega$ (su distancia al complemento es positiva) y $x\in Q_k$: **todo punto de $\Omega$ está en algún cubo seleccionado**.` },

  { id: 'p2.4', t: 'Quedarse con los maximales',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro. Ya establecido: todo punto de $\Omega$ pertenece a algún cubo diádico que cumple el criterio de Whitney $\operatorname{diam}(Q)\le d(Q,\Omega^{c})\le4\operatorname{diam}(Q)$.`,
    q: r`La familia seleccionada puede tener cubos contenidos en otros. Arregla eso y comprueba (i) y (ii).`,
    sol: r`**Existen los maximales.** Fija un cubo seleccionado $Q$ y sea $x\in Q$. Todo cubo diádico que contenga a $Q$ contiene a $x$, y los cubos diádicos que contienen a un punto forman una **cadena** creciente, una por escala. Si $Q'\supset Q$ está seleccionado, el criterio de p2.2 da
$$\operatorname{diam}(Q')\ \le\ d(Q',\Omega^{c})\ \le\ d(Q,\Omega^{c})\ \le\ 4\operatorname{diam}(Q),$$
así que $\operatorname{diam}(Q')\le4\operatorname{diam}(Q)$: solo hay **finitas** escalas posibles por encima de $Q$. Luego la cadena de cubos seleccionados que contienen a $Q$ es finita y tiene un elemento maximal. Quédate solo con los maximales $\lbrace Q_j\rbrace$.

**(i)** Dos maximales distintos no pueden contenerse (maximalidad), luego por el anidamiento diádico (p2.1) son casi disjuntos: interiores disjuntos.

**(ii)** Cada $Q_j$ sigue cumpliendo el criterio de p2.2, que es exactamente
$$1\ \le\ \frac{d(Q_j,\Omega^{c})}{\operatorname{diam}(Q_j)}\ \le\ 4 ,$$
y $\operatorname{diam}(Q_j)=\sqrt d\,\ell(Q_j)$, así que la misma cota vale para $d(Q_j,\Omega^c)/\ell(Q_j)$ con $c=\sqrt d$ y $C=4\sqrt d$.

Y siguen cubriendo $\Omega$ por p2.3. $\blacksquare$

Es la herramienta básica de la teoría de Calderón–Zygmund.` }
],

/* ---------------------------------------------------------- P3 */
'p3': [
  { id: 'p3.1', t: 'Qué se pide exactamente',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$.`,
    q: r`Traduce "$0<m(C\cap I)<m(I)$ para todo subintervalo $I$" a una frase sobre $C$ y $C^{c}$.`,
    sol: r`$m(C\cap I)>0$ dice que $C$ tiene **peso positivo en todas partes**.
$m(C\cap I)<m(I)$ equivale a $m(C^{c}\cap I)=m(I)-m(C\cap I)>0$: el complemento también.

Es decir: $C$ y $C^{c}$ tienen ambos medida positiva en **todo** subintervalo. Ni $C$ ni su complemento pueden ser despreciables en ninguna ventana, por pequeña que sea.

Observa que esto prohíbe que $C$ contenga un intervalo y que $C^c$ contenga un intervalo.` },

  { id: 'p3.2', t: 'Ya está construido',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$.`,
    q: r`¿Qué ejercicio del capítulo construye exactamente un conjunto con esa propiedad? Describe la construcción en una frase.`,
    sol: r`El **Ejercicio 36(a)**: se toma un Cantor gordo $K_1\subset[0,1]$, dentro de cada intervalo borrado se mete otro Cantor gordo, y así indefinidamente; $C$ es la unión de los conjuntos de las etapas **impares**.

Los escalones 36.1 y 36.2 contienen la construcción y la verificación completas.` },

  { id: 'p3.3', t: 'Por qué un solo Cantor gordo no basta',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$. Ya establecido: se pide que $C$ y $C^{c}$ tengan **ambos** medida positiva en cada subintervalo.`,
    q: r`Si tomas $C=\hat{\mathcal{C}}$ (un único Cantor gordo), ¿qué condición falla?`,
    sol: r`Falla $m(C\cap I)>0$. $\hat{\mathcal{C}}$ tiene interior vacío, y sus huecos son intervalos **enteramente** fuera del conjunto: si $I$ es uno de esos huecos (o un subintervalo suyo), entonces
$$m(\hat{\mathcal{C}}\cap I)=0 .$$
Por eso hay que **rellenar recursivamente los huecos** con más Cantores gordos: para que ninguna ventana quede vacía. Y hay que quedarse solo con las etapas impares para que el complemento tampoco quede vacío en ninguna ventana.` },

  { id: 'p3.4', t: 'La verificación',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$. Ya establecido: el conjunto pedido es el $E$ del Ejercicio 36, hecho encajando Cantores gordos dentro de cada hueco, y allí se probó $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para todo subintervalo abierto $I$.`,
    q: r`Comprueba las dos desigualdades $0<m(C\cap I)<m(I)$ usando lo probado en el Ejercicio 36(a).`,
    sol: r`Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Por el escalón 36.2:

- $m(C\cap I)>0$, porque $I$ contiene un hueco entero de alguna etapa $n$, y dentro se colocó un Cantor gordo de etapa impar, de medida positiva.
- $m(C^{c}\cap I)>0$, por el mismo argumento con la etapa par.

De la segunda, $m(C\cap I)=m(I)-m(C^{c}\cap I)<m(I)$. Juntas dan
$$0<m(C\cap I)<m(I). \qquad\blacksquare$$` }
],

/* ---------------------------------------------------------- P4 */
'p4': [
  { id: 'p4.1', t: 'Oscilación y continuidad',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$.`,
    q: r`Prueba que $f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$.`,
    sol: r`Escribe $\omega(x,\delta)=\sup\lbrace|f(y)-f(z)| : |y-x|<\delta,\ |z-x|<\delta\rbrace$, de modo que $\operatorname{osc}(f,x)=\lim_{\delta\to0}\omega(x,\delta)$ (el límite existe porque $\omega$ decrece al decrecer $\delta$).

($\Rightarrow$) Si $f$ es continua en $x$: dado $\varepsilon>0$ hay $\delta$ con $|f(y)-f(x)|<\varepsilon/2$ para $|y-x|<\delta$; entonces $|f(y)-f(z)|<\varepsilon$ y $\omega(x,\delta)\le\varepsilon$. Luego $\operatorname{osc}(f,x)=0$.

($\Leftarrow$) Si $\operatorname{osc}(f,x)=0$: dado $\varepsilon$ hay $\delta$ con $\omega(x,\delta)<\varepsilon$; tomando $z=x$ queda $|f(y)-f(x)|<\varepsilon$ para $|y-x|<\delta$.` },

  { id: 'p4.2', t: 'Los conjuntos de oscilación grande son cerrados',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$.`,
    q: r`Prueba que $D_\varepsilon=\lbrace x:\operatorname{osc}(f,x)\ge\varepsilon\rbrace$ es cerrado.`,
    sol: r`Veamos que su complemento es abierto. Si $\operatorname{osc}(f,x)<\varepsilon$, existe $\delta>0$ con $\omega(x,\delta)<\varepsilon$.

Para cualquier $x'$ con $|x'-x|<\delta/2$, la bola $B_{\delta/2}(x')$ está dentro de $B_\delta(x)$, luego $\omega(x',\delta/2)\le\omega(x,\delta)<\varepsilon$ y por tanto $\operatorname{osc}(f,x')<\varepsilon$.

Así todo el entorno $B_{\delta/2}(x)$ está en el complemento: $D_\varepsilon$ es cerrado. Y acotado si trabajamos en $[a,b]$: **compacto**.` },

  { id: 'p4.3', t: 'El conjunto de discontinuidades es un $F_\\sigma$',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $D_\varepsilon=\lbrace x:\operatorname{osc}(f,x)\ge\varepsilon\rbrace$ es cerrado, y $f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$.`,
    q: r`Escribe $D$ (el conjunto de discontinuidades) en términos de los $D_{1/n}$ y deduce que es medible.`,
    sol: r`Por p4.1, $x\in D\iff\operatorname{osc}(f,x)>0\iff\operatorname{osc}(f,x)\ge1/n$ para algún $n$. Luego
$$D=\bigcup_{n\ge1}D_{1/n},$$
unión numerable de cerrados (p4.2): un $F_\sigma$, luego boreliano y medible. Tiene sentido preguntarse por $m(D)$.` },

  { id: 'p4.4', t: 'Si $m(D)=0$, es Riemann-integrable',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $D=\bigcup_n D_{1/n}$ con $D_{1/n}$ cerrado, luego $D$ es un $F_\sigma$ y en particular medible.`,
    q: r`Supón $m(D)=0$ y $|f|\le M$ en $[a,b]$. Construye una partición con $U(f,P)-L(f,P)$ pequeña.`,
    sol: r`Dado $\varepsilon>0$: $D_\varepsilon\subset D$ es **compacto** (p4.2) de medida $0$, luego se recubre con finitos intervalos abiertos $J_1,\dots,J_N$ de longitud total $<\eta$.

Sea $K=[a,b]\smallsetminus\bigcup_iJ_i$, compacto. Todo $x\in K$ tiene $\operatorname{osc}(f,x)<\varepsilon$, luego un entorno donde la oscilación de $f$ es $<\varepsilon$; por compacidad hay un $\delta>0$ uniforme (número de Lebesgue del recubrimiento).

Toma una partición $P$ de paso $<\delta$ que incluya los extremos de los $J_i$. Los subintervalos que caen en $K$ aportan $\le\varepsilon(b-a)$; los que caen en $\bigcup J_i$ aportan $\le 2M\eta$. Luego
$$U(f,P)-L(f,P)\ \le\ \varepsilon(b-a)+2M\eta ,$$
tan pequeño como se quiera eligiendo $\varepsilon$ y $\eta$. Por el criterio de Riemann, $f$ es integrable.` },

  { id: 'p4.5', t: 'Si es Riemann-integrable, $m(D)=0$',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $D=\bigcup_n D_{1/n}$ con cada $D_{1/n}$ cerrado, y que $m(D)=0$ implica integrabilidad.`,
    q: r`Prueba el recíproco por contrapositiva: si $m(D)>0$, ninguna partición aprieta las sumas.`,
    sol: r`Si $m(D)>0$, como $D=\bigcup_n D_{1/n}$ es una unión **creciente**, algún $D_{1/n_0}$ tiene $m(D_{1/n_0})=:\rho>0$.

Sea $P$ cualquier partición. Los subintervalos de $P$ cuyo **interior** corta a $D_{1/n_0}$ cubren $D_{1/n_0}$ salvo los finitos puntos de la partición (medida $0$), luego su longitud total es $\ge\rho$. En cada uno de ellos, $\sup f-\inf f\ge \operatorname{osc}(f,x)\ge 1/n_0$ para algún $x$ interior. Por tanto
$$U(f,P)-L(f,P)\ \ge\ \frac{\rho}{n_0}\ >\ 0 ,$$
con una cota **independiente de $P$**. El criterio de Riemann falla: $f$ no es integrable. $\blacksquare$

Este es el criterio que hace falta en el Ejercicio 10.` }
],

/* ---------------------------------------------------------- P5 */
'p5': [
  { id: 'p5.1', t: 'La medida del engorde',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$.`,
    q: r`Enuncia [[thm-5.1|Brunn–Minkowski]] y aplícalo a $A$ y $\overline{B_\delta}$. Necesitarás $m(\overline{B_\delta})$.`,
    sol: r`**Brunn–Minkowski.** Si $A,B$ y $A+B$ son medibles y no vacíos,
$$m(A+B)^{1/d}\ \ge\ m(A)^{1/d}+m(B)^{1/d}.$$

Por el Ejercicio 6, $m(\overline{B_\delta})=v_d\delta^{d}$, luego $m(\overline{B_\delta})^{1/d}=v_d^{1/d}\delta$. Aplicando el teorema:
$$m(A+\overline{B_\delta})^{1/d}\ \ge\ m(A)^{1/d}+v_d^{1/d}\,\delta .$$` },

  { id: 'p5.2', t: 'Bernoulli',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$.`,
    q: r`Prueba que $(1+t)^{d}\ge1+dt$ para $t\ge0$ y $d\ge1$ entero.`,
    sol: r`Por el binomio de Newton, todos los términos son $\ge0$ para $t\ge0$:
$$(1+t)^{d}=1+dt+\binom{d}{2}t^{2}+\cdots\ \ge\ 1+dt .$$
(También sale de la convexidad de $t\mapsto(1+t)^d$, o del Ejercicio 38 con $\gamma=d$.)` },

  { id: 'p5.3', t: 'Desarrollar la potencia',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$. Ya establecido: Brunn–Minkowski aplicado a $A$ y $\overline{B_\delta}$ da $m(A+\overline{B_\delta})^{1/d}\ge m(A)^{1/d}+v_d^{1/d}\delta$; y $(1+t)^{d}\ge1+dt$ para $t\ge0$.`,
    q: r`Eleva a la potencia $d$ la desigualdad $m(A+\overline{B_\delta})^{1/d}\ge m(A)^{1/d}+v_d^{1/d}\delta$ y usa Bernoulli para obtener una cota lineal en $\delta$.`,
    sol: r`Escribe $a=m(A)^{1/d}$ (supongamos $m(A)>0$) y saca factor común:
$$m(A+\overline{B_\delta})\ \ge\ \big(a+v_d^{1/d}\delta\big)^{d}=a^{d}\Big(1+\frac{v_d^{1/d}\delta}{a}\Big)^{d}.$$
Por p5.2 con $t=v_d^{1/d}\delta/a\ge0$:
$$\ \ge\ a^{d}\Big(1+d\,\frac{v_d^{1/d}\delta}{a}\Big)=a^{d}+d\,\delta\,v_d^{1/d}a^{d-1}=m(A)+d\,\delta\,v_d^{1/d}\,m(A)^{(d-1)/d}.$$` },

  { id: 'p5.4', t: 'Despejar el contenido de Minkowski',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$. Ya establecido: $m(A+\overline{B_\delta})\ \ge\ m(A)+d\,m(A)^{(d-1)/d}v_d^{1/d}\delta$.`,
    q: r`Resta $m(A)$, divide por $\delta$ y toma $\liminf$. Concluye.`,
    sol: r`De p5.3,
$$\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}$$
para **todo** $\delta>0$. El lado derecho no depende de $\delta$, luego sobrevive al $\liminf$:
$$\text{área}(\partial A)=\liminf_{\delta\to0}\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}. \qquad\blacksquare$$

**Comprobación con la bola.** Si $A=B_R$, entonces $m(A)=v_dR^{d}$ y el lado derecho vale $d\,v_d^{1/d}(v_dR^d)^{(d-1)/d}=d\,v_dR^{d-1}$, que es exactamente el área de la esfera de radio $R$. Es decir: **la bola alcanza la igualdad**, y por eso es el minimizador. Esa es la desigualdad isoperimétrica.` }
],

/* ---------------------------------------------------------- P6 */
'p6': [
  { id: 'p6.1', t: 'La convexidad, vista por secciones',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$.`,
    q: r`Sea $A\subset\mathbb{R}^{d}$ convexo y $A_t=\lbrace x\in\mathbb{R}^{d-1} : (x,t)\in A\rbrace$. Prueba que
$$\lambda A_{t_1}+(1-\lambda)A_{t_2}\ \subset\ A_{\lambda t_1+(1-\lambda)t_2}.$$`,
    sol: r`Sean $x_1\in A_{t_1}$ y $x_2\in A_{t_2}$, es decir $(x_1,t_1)\in A$ y $(x_2,t_2)\in A$.

Por convexidad de $A$, para $\lambda\in(0,1)$:
$$\lambda(x_1,t_1)+(1-\lambda)(x_2,t_2)=\big(\lambda x_1+(1-\lambda)x_2,\ \lambda t_1+(1-\lambda)t_2\big)\in A .$$
Leyendo la primera coordenada: $\lambda x_1+(1-\lambda)x_2\in A_{\lambda t_1+(1-\lambda)t_2}$. Como $x_1,x_2$ eran arbitrarios, queda la inclusión.` },

  { id: 'p6.2', t: 'Homogeneidad en dimensión $d-1$',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$. Ya establecido: si $A$ es convexo, $\lambda A_{t_1}+(1-\lambda)A_{t_2}\subset A_{\lambda t_1+(1-\lambda)t_2}$.`,
    q: r`Calcula $m_{d-1}(\lambda E)$ para $E\subset\mathbb{R}^{d-1}$ y $\lambda>0$.`,
    sol: r`$$m_{d-1}(\lambda E)=\lambda^{\,d-1}\,m_{d-1}(E),$$
por la propiedad de dilatación en $\mathbb{R}^{d-1}$ (Ejercicio 7 con todos los $\alpha_i=\lambda$).

Elevando a $1/(d-1)$:
$$m_{d-1}(\lambda E)^{\frac1{d-1}}=\lambda\, m_{d-1}(E)^{\frac1{d-1}} .$$
Es decir, $E\mapsto m_{d-1}(E)^{1/(d-1)}$ es **homogénea de grado 1**: por eso es la potencia correcta para que Brunn–Minkowski parezca una desigualdad triangular.` },

  { id: 'p6.3', t: 'Meter Brunn–Minkowski',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$. Ya establecido: $\lambda A_{t_1}+(1-\lambda)A_{t_2}\subset A_{\lambda t_1+(1-\lambda)t_2}$, y $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$.`,
    q: r`Aplica [[thm-5.1|Brunn–Minkowski]] en $\mathbb{R}^{d-1}$ a los conjuntos $\lambda A_{t_1}$ y $(1-\lambda)A_{t_2}$.`,
    sol: r`$$m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}}\ \ge\ m_{d-1}(\lambda A_{t_1})^{\frac1{d-1}}+m_{d-1}\big((1-\lambda)A_{t_2}\big)^{\frac1{d-1}} .$$
Por p6.2, el lado derecho es
$$\lambda\, m_{d-1}(A_{t_1})^{\frac1{d-1}}+(1-\lambda)\, m_{d-1}(A_{t_2})^{\frac1{d-1}} .$$
(Los $A_t$ son abiertos de $\mathbb{R}^{d-1}$, luego medibles, y no vacíos en el intervalo considerado.)` },

  { id: 'p6.4', t: 'Rematar la concavidad',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$. Ya establecido: la inclusión de las secciones, la homogeneidad $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$, y Brunn–Minkowski en $\mathbb{R}^{d-1}$ aplicado a $\lambda A_{t_1}$ y $(1-\lambda)A_{t_2}$.`,
    q: r`Usa la inclusión de p6.1 y la monotonía para cerrar el argumento. Escribe la definición de función cóncava y comprueba que es justo lo obtenido.`,
    sol: r`Por p6.1 y la monotonía de $m_{d-1}$:
$$m_{d-1}\big(A_{\lambda t_1+(1-\lambda)t_2}\big)^{\frac1{d-1}}\ \ge\ m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}} .$$
Encadenando con p6.3 y escribiendo $\varphi(t)=m_{d-1}(A_t)^{1/(d-1)}$:
$$\varphi\big(\lambda t_1+(1-\lambda)t_2\big)\ \ge\ \lambda\,\varphi(t_1)+(1-\lambda)\,\varphi(t_2),$$
que es exactamente la definición de **función cóncava** en el intervalo donde $A_t\ne\emptyset$. $\blacksquare$

Ejemplo para fijar ideas: si $A$ es la bola unidad de $\mathbb{R}^3$, $A_t$ es un disco de radio $\sqrt{1-t^2}$ y $\varphi(t)=(\pi(1-t^2))^{1/2}$, efectivamente cóncava en $[-1,1]$.` }
],

/* ---------------------------------------------------------- P7 */
'p7': [
  { id: 'p7.1', t: 'Aplicar la forma estándar',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$.`,
    q: r`Aplica [[thm-5.1|Brunn–Minkowski]] a los conjuntos $\lambda A$ y $(1-\lambda)B$, y simplifica con la homogeneidad.`,
    sol: r`$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(\lambda A)^{1/d}+m\big((1-\lambda)B\big)^{1/d}.$$
Por la dilatación, $m(\lambda A)=\lambda^{d}m(A)$, luego $m(\lambda A)^{1/d}=\lambda\,m(A)^{1/d}$ (y análogamente para $B$). Queda
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ \lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}.$$` },

  { id: 'p7.2', t: 'AM–GM ponderada',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$.`,
    q: r`Prueba que $\lambda u+(1-\lambda)v\ \ge\ u^{\lambda}v^{1-\lambda}$ para $u,v\ge0$ y $0<\lambda<1$.`,
    sol: r`Si $u=0$ o $v=0$ el lado derecho es $0$ y es trivial. Para $u,v>0$, usa que $\log$ es **cóncava**:
$$\log\big(\lambda u+(1-\lambda)v\big)\ \ge\ \lambda\log u+(1-\lambda)\log v=\log\big(u^{\lambda}v^{1-\lambda}\big).$$
Aplicando la exponencial (creciente) se obtiene la desigualdad.

(Con $\lambda=1/2$ es la media aritmética $\ge$ geométrica del Ejercicio 39.)` },

  { id: 'p7.3', t: 'Encadenar y elevar',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$. Ya establecido: $m(\lambda A+(1-\lambda)B)^{1/d}\ge\lambda\,m(A)^{1/d}+(1-\lambda)m(B)^{1/d}$, y la AM–GM ponderada $\lambda u+(1-\lambda)v\ge u^{\lambda}v^{1-\lambda}$.`,
    q: r`Encadena la desigualdad de Brunn–Minkowski con la AM–GM ponderada tomando $u=m(A)^{1/d}$ y $v=m(B)^{1/d}$, y termina.`,
    sol: r`Por p7.2 con esos $u,v$:
$$\lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}\ \ge\ \big(m(A)^{1/d}\big)^{\lambda}\big(m(B)^{1/d}\big)^{1-\lambda}=m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d}.$$
Encadenando con p7.1:
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d}.$$
Elevando a la $d$ (la función $s\mapsto s^{d}$ es creciente en $s\ge0$):
$$m\big(\lambda A+(1-\lambda)B\big)\ \ge\ m(A)^{\lambda}\,m(B)^{1-\lambda}. \qquad\blacksquare$$` },

  { id: 'p7.4', t: 'Por qué esta versión es "mejor"',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$. Ya establecido: $m(\lambda A+(1-\lambda)B)\ge m(A)^{\lambda}m(B)^{1-\lambda}$.`,
    q: r`¿Qué ventaja tiene la forma multiplicativa frente a la aditiva? Comprueba que no depende de la dimensión.`,
    sol: r`En la forma multiplicativa **$d$ ha desaparecido**: la desigualdad
$$m\big(\lambda A+(1-\lambda)B\big)\ \ge\ m(A)^{\lambda}m(B)^{1-\lambda}$$
tiene la misma forma en toda dimensión. Eso la hace estable al pasar a dimensión infinita y es la versión que se generaliza a la desigualdad de **Prékopa–Leindler** y a la teoría de medidas log-cóncavas.

El precio: es formalmente **más débil** que la aditiva (se dedujo de ella vía AM–GM, que pierde información). Curiosamente, Prékopa–Leindler permite recuperar Brunn–Minkowski a partir de ella por un argumento de inducción en la dimensión, así que en el fondo son equivalentes.` }
]

};

/* ------------------------------------------------------------ API */

/** Escalones de un ejercicio ('7') o problema ('p3'). Siempre un array. */
export function minisDe(clave) {
  return MINIS[String(clave)] || [];
}

/** Total de escalones en todo el capítulo. */
export const TOTAL_MINIS = Object.values(MINIS).reduce((a, l) => a + l.length, 0);
