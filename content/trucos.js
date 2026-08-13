/* ============================================================
   trucos.js — el recetario del capítulo

   No son teoremas: son los MOVIMIENTOS que se repiten una y otra
   vez en los ejercicios. Cada ficha está pensada como tarjeta:
   delante el disparador ("cuándo se usa"), detrás el procedimiento.

   Formato:
     id      clave estable (guarda el progreso del repaso)
     fam     familia, ver FAMILIAS
     nombre  el nombre del truco
     cuando  el disparador: qué pinta tiene el problema — CARA A
     pasos   el procedimiento, en orden — CARA B
     ojo     la trampa clásica (opcional)
     donde   ejercicios/problemas donde aparece
   ============================================================ */
const r = String.raw;

export const FAMILIAS = {
  nulo:      { nombre: 'Probar que algo mide cero', ico: '⚪', color: '#9aa8b5' },
  medible:   { nombre: 'Probar que algo es medible', ico: '🧩', color: '#f2c14e' },
  aprox:     { nombre: 'Aproximar y descomponer',    ico: '🎯', color: '#3ee0a5' },
  limites:   { nombre: 'Límites y convergencia',     ico: '📈', color: '#8b6cff' },
  construir: { nombre: 'Construcciones de cabecera', ico: '🏗️', color: '#ff9a3c' },
  desig:     { nombre: 'Desigualdades (§5)',         ico: '⚖️', color: '#ff4d6d' },
  topo:      { nombre: 'Topología de bolsillo',      ico: '🕸️', color: '#4cc9f0' }
};

export const TRUCOS = [

/* ---------------------------------------------------------- medida cero */
{
  id: 'eps2j', fam: 'nulo', nombre: 'El truco del $\\varepsilon 2^{-j}$',
  cuando: r`Quieres probar que un conjunto **numerable** es nulo, o repartir un error $\varepsilon$ entre infinitos trozos sin que la suma se dispare.`,
  pasos: [
    r`Enumera el conjunto: $E=\lbrace x_1,x_2,\ldots\rbrace$.`,
    r`Cubre $x_j$ con un intervalo de longitud $\varepsilon2^{-j}$ centrado en él.`,
    r`La suma total es $\varepsilon\sum_j 2^{-j}=\varepsilon$, tan pequeña como quieras.`,
    r`Concluye $m_*(E)=0$, y por completitud $E$ es medible.`
  ],
  ojo: r`Necesita **infinitos** intervalos: con recubrimientos finitos esto es imposible, y de ahí que el contenido de Jordan fracase (Ejercicio 14).`,
  donde: ['14', 'p1']
},
{
  id: 'monotonia-cero', fam: 'nulo', nombre: 'Atrapar entre conjuntos que encogen',
  cuando: r`Tienes un conjunto definido como intersección de etapas, $E=\bigcap_k A_k$, y sospechas que mide $0$.`,
  pasos: [
    r`Comprueba $E\subset A_k$ para **todo** $k$.`,
    r`Calcula o acota $m_*(A_k)$ — normalmente $A_k$ es una unión **finita** de intervalos y sale de cabeza.`,
    r`Por monotonía, $m_*(E)\le m_*(A_k)$ para todo $k$.`,
    r`Si $m_*(A_k)\to0$, entonces $m_*(E)=0$.`
  ],
  ojo: r`Esto **no** usa aditividad numerable ni el Corolario 3.3: solo monotonía. Por eso funciona incluso antes de saber si $E$ es medible.`,
  donde: ['3', '11', '20']
},
{
  id: 'rect-finos', fam: 'nulo', nombre: 'Recubrir con rectángulos aplastados',
  cuando: r`El conjunto vive en $\mathbb{R}^{d}$ pero es "de dimensión menor": una gráfica, un segmento, un hiperplano, una esfera.`,
  pasos: [
    r`Reduce a un trozo compacto (luego unes numerablemente).`,
    r`Usa continuidad **uniforme** para controlar cuánto sube el conjunto en cada trocito del dominio.`,
    r`Recubre con $N$ rectángulos de base $\tfrac{b-a}{N}$ y altura $2\varepsilon$.`,
    r`El área total es $2\varepsilon(b-a)$: **la $N$ se cancela**, así que da igual lo fino que haya que picar.`
  ],
  ojo: r`Sin continuidad uniforme la altura $\varepsilon$ dependería del trozo y la suma no se cerraría. Por eso hay que estar en un compacto.`,
  donde: ['37', '20']
},
{
  id: 'borel-cantelli', fam: 'nulo', nombre: 'Borel–Cantelli',
  cuando: r`Tienes una familia $\lbrace E_k\rbrace$ con $\sum_k m(E_k)<\infty$ y quieres decir algo sobre "casi todo punto".`,
  pasos: [
    r`Escribe $E=\limsup_k E_k=\bigcap_n\bigcup_{k\ge n}E_k$: los puntos que están en **infinitos** $E_k$.`,
    r`$E$ es medible por ser combinación numerable de medibles.`,
    r`Para cada $n$: $m(E)\le\sum_{k\ge n}m(E_k)$, que es la cola de una serie convergente.`,
    r`La cola tiende a $0$, luego $m(E)=0$.`
  ],
  ojo: r`La forma en que casi siempre se usa: *para casi todo $x$ existe $N(x)$ tal que $x\notin E_k$ para todo $k\ge N(x)$.* Ese $N(x)$ **depende del punto** y no está acotado.`,
  donde: ['16', '17', '18', 'p1']
},
{
  id: 'lipschitz-nulo', fam: 'nulo', nombre: 'Lipschitz no infla los nulos',
  cuando: r`Quieres saber si una aplicación conserva la medibilidad o la nulidad.`,
  pasos: [
    r`Si $|L(x)-L(y)|\le M|x-y|$, un cubo de lado $\ell$ va a parar dentro de un cubo de lado $c_dM\ell$.`,
    r`Recubre el nulo con cubos de volumen total $<\varepsilon$; las imágenes caben en cubos de volumen total $<(c_dM)^{d}\varepsilon$.`,
    r`Luego $m(L(Z))=0$.`
  ],
  ojo: r`**Solo Lipschitz.** Una función meramente continua puede llevar un nulo a un conjunto de medida $1$ (la $G(x)=F(x)+x$ del Ejercicio 21) y un medible a un no medible.`,
  donde: ['8', '21', '35']
},

{
  id: 'nulo-invariante', fam: 'nulo', nombre: 'Los nulos aguantan casi todo',
  cuando: r`Tienes un nulo y lo mueves, lo estiras, lo reflejas o lo unes con otros nulos, y necesitas saber si sigue siendo nulo.`,
  pasos: [
    r`**Traslación:** $m(E+h)=m(E)$, siempre. Un trasladado de un nulo es nulo.`,
    r`**Dilatación:** $m(\lambda E)=|\lambda|^{d}m(E)$; en particular $-E$ es nulo si $E$ lo es.`,
    r`**Unión numerable:** $\bigcup_j Z_j$ con todos los $Z_j$ nulos es nulo, por subaditividad.`,
    r`**Subconjunto:** todo $A\subset Z$ con $Z$ nulo es nulo, y **medible** por completitud.`
  ],
  ojo: r`Lo que **no** aguantan es la imagen continua: $\Phi$ puede llevar un nulo a un conjunto de medida $1$ (Ejercicio 21). Solo las Lipschitz están a salvo.`,
  donde: ['7', '8', '20', '21']
},
{
  id: 'nulo-sin-interior', fam: 'nulo', nombre: 'Un nulo no se traga un intervalo',
  cuando: r`Alguien te dice "$f=g$ salvo en un conjunto nulo" y quieres extraer un punto **concreto** donde $f$ y $g$ coinciden, dentro de un intervalo dado.`,
  pasos: [
    r`Si $Z$ es nulo y $(\alpha,\beta)$ es un intervalo con $\alpha<\beta$, entonces $(\alpha,\beta)\not\subset Z$: si no, $\beta-\alpha\le m(Z)=0$.`,
    r`Luego $(\alpha,\beta)\smallsetminus Z\ne\emptyset$: el complemento de un nulo es **denso**.`,
    r`Repítelo con intervalos cada vez más pequeños para fabricar una **sucesión** de esos puntos que converja a donde quieras.`
  ],
  ojo: r`Es el motor de todos los ejercicios del tipo "ninguna modificación en un nulo puede hacerla continua": el nulo nunca es lo bastante gordo para tapar el mal comportamiento.`,
  donde: ['22', '36', 'p3']
},
/* ---------------------------------------------------------- medibilidad */
{
  id: 'completitud', fam: 'medible', nombre: 'Completitud: nulo ⟹ medible',
  cuando: r`Has conseguido acotar $m_*(Z)=0$ y necesitas que $Z$ sea medible para seguir operando.`,
  pasos: [
    r`$m_*(Z)=0$ implica directamente que $Z$ es medible, con $m(Z)=0$.`,
    r`Razón: hay un abierto $\mathcal{O}\supset Z$ con $m_*(\mathcal{O})<\varepsilon$, y entonces $m_*(\mathcal{O}\smallsetminus Z)\le m_*(\mathcal{O})<\varepsilon$.`
  ],
  ojo: r`Es la propiedad que hace que la $\sigma$-álgebra de Lebesgue sea **estrictamente mayor** que la de Borel (Ejercicio 35): todo subconjunto de un nulo entra, sea lo feo que sea.`,
  donde: ['21', '26', '35', '37']
},
{
  id: 'sandwich', fam: 'medible', nombre: 'El sándwich',
  cuando: r`$E$ está atrapado entre dos medibles, $A\subset E\subset B$, y no sabes nada más de él.`,
  pasos: [
    r`Si $m(B)<\infty$ y $m(A)=m(B)$, entonces $m(B\smallsetminus A)=0$.`,
    r`$E\smallsetminus A\subset B\smallsetminus A$, luego $m_*(E\smallsetminus A)=0$ por monotonía.`,
    r`Por completitud, $E\smallsetminus A$ es medible; y $E=A\cup(E\smallsetminus A)$ también.`
  ],
  ojo: r`La **finitud** de $m(B)$ es imprescindible: sin ella no se puede restar y el argumento se cae.`,
  donde: ['26']
},
{
  id: 'estructura', fam: 'medible', nombre: 'Todo medible es $F_\\sigma$ + nulo',
  cuando: r`Quieres probar que una operación (una imagen, una suma, una transformación) preserva la medibilidad.`,
  pasos: [
    r`Por el Corolario 3.5(ii), $E=F\cup Z$ con $F$ un $F_\sigma$ y $m(Z)=0$.`,
    r`Prueba la propiedad **por separado** para el $F_\sigma$ (topología: compactos, imágenes continuas) y para el nulo (medida: recubrimientos).`,
    r`La unión de dos medibles es medible.`
  ],
  ojo: r`Es el patrón de demostración más rentable del capítulo: parte el problema en una mitad topológica y otra métrica.`,
  donde: ['8', '23', '25']
},
{
  id: 'sigma-algebra', fam: 'medible', nombre: 'Cerrar por operaciones numerables',
  cuando: r`El conjunto se describe con "para todo $n$…", "existe $k$…", "infinitas veces…".`,
  pasos: [
    r`Traduce los cuantificadores: "para todo" $\to\bigcap$, "existe" $\to\bigcup$.`,
    r`Comprueba que los índices recorren un conjunto **numerable**.`,
    r`Aplica que los medibles forman una $\sigma$-álgebra: cerrada por complementos y uniones/intersecciones numerables.`
  ],
  ojo: r`Si el índice recorre algo no numerable (por ejemplo, todos los $t\in\mathbb{R}$), esto **no vale**. Busca un subíndice numerable denso primero.`,
  donde: ['13', '16', 'p4']
},

{
  id: 'preimagen', fam: 'medible', nombre: 'Medibilidad de funciones: basta un generador',
  cuando: r`Hay que probar que una **función** es medible y no apetece comprobar todas las preimágenes.`,
  pasos: [
    r`Definición: $f$ es medible si $\lbrace x: f(x)>a\rbrace$ es medible para todo $a\in\mathbb{R}$.`,
    r`Basta con eso: los $(a,\infty]$ generan los borelianos, así que $f^{-1}(B)$ es medible para **todo** boreliano $B$.`,
    r`Sirve igual $\lbrace f\ge a\rbrace$, $\lbrace f<a\rbrace$ o $\lbrace f\le a\rbrace$; se pasa de una a otra con $\lbrace f\ge a\rbrace=\bigcap_n\lbrace f>a-\tfrac1n\rbrace$.`,
    r`Y basta con los $a$ **racionales**, que es lo que permite usar uniones numerables.`
  ],
  ojo: r`Toda continua es medible (la preimagen de un abierto es abierta), pero el recíproco falla estrepitosamente: $\chi_{\mathbb{Q}}$ es medible y no es continua en ningún punto.`,
  donde: ['23', '35', '36']
},
{
  id: 'ops-medibles', fam: 'medible', nombre: 'Las operaciones que preservan medibilidad',
  cuando: r`Tu función es un $\sup$, un límite, una suma o una composición de otras, y quieres medibilidad sin trabajar.`,
  pasos: [
    r`$\sup_n f_n$, $\inf_n f_n$, $\limsup_n f_n$, $\liminf_n f_n$: medibles. La clave es $\lbrace\sup_n f_n>a\rbrace=\bigcup_n\lbrace f_n>a\rbrace$.`,
    r`Si $f_n\to f$ puntualmente (o en c.t.p.), $f$ es medible: es un $\limsup$.`,
    r`$f+g$, $fg$, $|f|$, $f^{\pm}$, $cf$: medibles.`,
    r`$\varphi\circ f$ con $\varphi$ **continua** y $f$ medible: medible.`
  ],
  ojo: r`El orden importa: "continua $\circ$ medible" es medible, pero **"medible $\circ$ continua" no** — ese es exactamente el contraejemplo del Ejercicio 35.`,
  donde: ['23', '35', '17', '18']
},
{
  id: 'simples', fam: 'medible', nombre: 'Subir por la escalera de funciones simples',
  cuando: r`Quieres probar algo para toda función medible y prefieres probarlo primero para características, luego simples, luego el caso general.`,
  pasos: [
    r`Si $f\ge0$ es medible, el [[thm-4.1|Teorema 4.1]] da simples $\varphi_k\nearrow f$ puntualmente.`,
    r`Para signo cualquiera, descompón $f=f^{+}-f^{-}$ y aplícalo a cada parte ([[thm-4.2|Teorema 4.2]]).`,
    r`Un peldaño más: el [[thm-4.3|Teorema 4.3]] da **escalonadas** $\to f$ en casi todo punto, que además son continuas salvo en un nulo.`,
    r`Prueba la propiedad para $\chi_E$, extiéndela por linealidad a las simples y pasa al límite.`
  ],
  ojo: r`"Simple" (finitos valores sobre medibles) es más general que "escalonada" (finitos valores sobre rectángulos). Confundirlas rompe el argumento de Lusin.`,
  donde: ['18', '17']
},
{
  id: 'borel-lebesgue', fam: 'medible', nombre: 'Borel $\\subsetneq$ Lebesgue',
  cuando: r`El enunciado distingue "medible Lebesgue" de "boreliano", o te piden un medible que no sea boreliano.`,
  pasos: [
    r`$\mathcal{B}$ es la $\sigma$-álgebra generada por los abiertos; $\mathcal{L}$ es la de Lebesgue, y $\mathcal{B}\subset\mathcal{L}$.`,
    r`La inclusión es **estricta**, y la diferencia la crea la completitud: $\mathcal{L}$ se traga todos los subconjuntos de nulos, $\mathcal{B}$ no.`,
    r`Receta del contraejemplo: homeomorfismo $\Phi$ de un Cantor gordo sobre uno nulo, $\mathcal{N}\subset\mathcal{C}_1$ no medible, y $\Phi(\mathcal{N})$ es medible (está en un nulo) pero no boreliano.`,
    r`El cierre del argumento: la preimagen de un boreliano por una continua **sí** es boreliana; si $\Phi(\mathcal{N})$ lo fuera, $\mathcal{N}=\Phi^{-1}(\Phi(\mathcal{N}))$ también.`
  ],
  ojo: r`Por eso "$f$ medible Lebesgue" solo garantiza que $f^{-1}(\text{boreliano})$ es medible, **no** que $f^{-1}(\text{medible})$ lo sea.`,
  donde: ['34', '35', '13']
},
/* ---------------------------------------------------------- aproximación */
{
  id: 'abierto-cerrado', fam: 'aprox', nombre: 'Abierto por fuera, cerrado por dentro',
  cuando: r`Necesitas convertir un medible abstracto en algo topológico con lo que trabajar.`,
  pasos: [
    r`Por **definición**: hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$.`,
    r`Por el **Teorema 3.4(ii)**: hay un cerrado $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$.`,
    r`Elige la dirección según lo que necesites: abiertos para unir, cerrados para compactar.`
  ],
  ojo: r`Las dos definiciones son equivalentes, pero probarlo **no es trivial**: el paso al complemento hay que hacerlo primero para conjuntos acotados (Ejercicio 25).`,
  donde: ['25', '28', '33']
},
{
  id: 'thm13', fam: 'aprox', nombre: 'Abierto de $\\mathbb{R}$ = intervalos disjuntos',
  cuando: r`Trabajas en dimensión $1$ y aparece un abierto.`,
  pasos: [
    r`Toma las componentes conexas: en $\mathbb{R}$ los conexos son intervalos.`,
    r`Son numerables (cada una contiene un racional) y disjuntas.`,
    r`Por aditividad, $m(\mathcal{O})=\sum_j|I_j|$.`
  ],
  ojo: r`**Falla en $\mathbb{R}^{d}$ con $d\ge2$** (Ejercicio 12): un disco no es unión disjunta de rectángulos. Ahí hay que conformarse con cubos *casi* disjuntos.`,
  donde: ['12', '28']
},
{
  id: 'thm14', fam: 'aprox', nombre: 'Abierto de $\\mathbb{R}^d$ = cubos casi disjuntos',
  cuando: r`Necesitas trocear un abierto en dimensión cualquiera.`,
  pasos: [
    r`Malla diádica: quédate con los cubos que caben enteros dentro del abierto.`,
    r`Quédate con los **maximales**: dos cubos diádicos o se contienen o son casi disjuntos.`,
    r`"Casi disjuntos" = interiores disjuntos. Basta, porque las fronteras son nulas.`
  ],
  ojo: r`Si además exiges que el tamaño del cubo sea **comparable a su distancia al borde**, obtienes la descomposición de **Whitney** (Problema 2), que es mucho más útil.`,
  donde: ['15', 'p2']
},
{
  id: 'cubos-rect', fam: 'aprox', nombre: 'Cubos o rectángulos: da igual',
  cuando: r`Los objetos naturales del problema son rectángulos (o los produce una transformación) y la definición de $m_*$ habla de cubos.`,
  pasos: [
    r`Un cubo es un rectángulo, así que $m_*^{\mathcal{R}}\le m_*$ sale gratis.`,
    r`Para la otra: engorda cada rectángulo a uno abierto pagando $\varepsilon2^{-j}$, y pícalo en cubos con el Teorema 1.4.`,
    r`El Lema 1.1 acota la suma de los cubos por el volumen del rectángulo.`
  ],
  ojo: r`Se usa sin decirlo cada vez que una transformación lineal deforma cubos en rectángulos (Ejercicio 7).`,
  donde: ['15', '7']
},
{
  id: 'densidad', fam: 'aprox', nombre: 'Concentrar en un intervalo (densidad barata)',
  cuando: r`Tienes $m_*(E)>0$ y necesitas un trozo de $E$ que ocupe casi todo un intervalo.`,
  pasos: [
    r`Toma un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\,m(\mathcal{O})$.`,
    r`Parte $\mathcal{O}=\bigsqcup_jI_j$ en intervalos disjuntos.`,
    r`Si **todos** cumplieran $m_*(E\cap I_j)<\alpha|I_j|$, sumando saldría $m_*(E)<\alpha\,m(\mathcal{O})$: contradicción.`,
    r`Luego algún $I_j$ cumple $m_*(E\cap I_j)\ge\alpha|I_j|$.`
  ],
  ojo: r`Es un sustituto elemental del teorema de densidad de Lebesgue (Cap. 3), y es la llave de Steinhaus y de todo lo que viene detrás.`,
  donde: ['28', '29', '30']
},
{
  id: 'steinhaus', fam: 'aprox', nombre: 'Steinhaus: $E-E$ contiene un intervalo',
  cuando: r`Tienes medida positiva y quieres sacar una conclusión **algebraica** (que haya diferencias pequeñas, que la suma cubra algo).`,
  pasos: [
    r`Concentra: un intervalo $I$ con $m(E_0)\ge\tfrac9{10}|I|$, $E_0=E\cap I$.`,
    r`Si $E_0$ y $E_0+a$ fueran disjuntos, su unión mediría $2m(E_0)\ge\tfrac{18}{10}|I|$.`,
    r`Pero caben en un intervalo de longitud $|I|+|a|$.`,
    r`Con $|a|$ pequeño eso es imposible: se cortan, luego $a\in E-E$.`
  ],
  ojo: r`Convierte una hipótesis de medida en una conclusión topológica. Con él, la no medibilidad de Vitali sale en tres líneas (Ejercicio 31).`,
  donde: ['29', '30', '31']
},

{
  id: 'regularidad', fam: 'aprox', nombre: 'Regularidad: apretar desde fuera y desde dentro',
  cuando: r`Quieres cambiar un medible cualquiera por un abierto, un cerrado o un compacto perdiendo tan poca medida como quieras.`,
  pasos: [
    r`**Fuera, siempre:** la [[obs-3|Observación 3]] da un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O})\le m_*(E)+\varepsilon$, sin pedir medibilidad.`,
    r`**Dentro, si es medible:** el [[thm-3.4|Teorema 3.4(ii)]] da un cerrado $F\subset E$ con $m(E\smallsetminus F)<\varepsilon$.`,
    r`**Compacto:** si además $m(E)<\infty$, corta ese cerrado con una bola grande, [[thm-3.4|Teorema 3.4(iii)]].`,
    r`Traduce: $m(E)=\inf\lbrace m(\mathcal{O}): \mathcal{O}\supset E$ abierto$\rbrace=\sup\lbrace m(K): K\subset E$ compacto$\rbrace$.`
  ],
  ojo: r`La aproximación exterior vale para conjuntos **cualesquiera**; la interior necesita medibilidad. De hecho la diferencia entre ambas *es* la medibilidad.`,
  donde: ['25', '28', '33', '5']
},
{
  id: 'casi-cubos', fam: 'aprox', nombre: 'Casi una unión finita de cubos',
  cuando: r`Necesitas reducir un medible de medida finita a algo tan simple como una unión **finita** de cubos.`,
  pasos: [
    r`El [[thm-3.4|Teorema 3.4(iv)]]: si $m(E)<\infty$, para todo $\varepsilon>0$ hay una unión finita de cubos $F=\bigcup_{j\le N}Q_j$ con $m(E\triangle F)\le\varepsilon$.`,
    r`Úsalo para transferir a $E$ una propiedad que sabes comprobar sobre cubos, controlando el error con la diferencia simétrica.`,
    r`Recuerda que $m(A)\le m(B)+m(A\triangle B)$: la simétrica es exactamente el presupuesto de error.`
  ],
  ojo: r`Es el **primer principio de Littlewood** ("todo conjunto es casi una unión finita de intervalos"). Falla sin $m(E)<\infty$: $E=\mathbb{R}$ no se parece a ninguna unión finita de cubos.`,
  donde: ['28', '29', '30']
},
/* ---------------------------------------------------------- límites */
{
  id: 'cor33', fam: 'limites', nombre: 'Sucesiones monótonas de conjuntos',
  cuando: r`Tienes $E_k$ que crecen o decrecen y quieres pasar la medida al límite.`,
  pasos: [
    r`**Crecientes:** $m\big(\bigcup_kE_k\big)=\lim_k m(E_k)$, sin ninguna condición extra.`,
    r`**Decrecientes:** $m\big(\bigcap_kE_k\big)=\lim_k m(E_k)$, **pero solo si $m(E_1)<\infty$**.`
  ],
  ojo: r`El contraejemplo que hay que tener siempre a mano: $E_k=[k,\infty)$ decrece a $\emptyset$, pero $m(E_k)=\infty$ para todo $k$. Casi todos los errores del capítulo con este corolario son olvidar la finitud.`,
  donde: ['5', '11', '17', '27']
},
{
  id: 'trocear', fam: 'limites', nombre: 'Trocear en medida finita',
  cuando: r`Un teorema pide medida finita (Egorov, Lusin, Corolario 3.3) y tú estás en todo $\mathbb{R}^{d}$.`,
  pasos: [
    r`Parte $\mathbb{R}^{d}=\bigsqcup_k A_k$ en los anillos $A_k=\lbrace k-1\le|x|<k\rbrace$: medibles, disjuntos, de medida finita.`,
    r`Resuelve el problema en cada $A_k$ con un $\varepsilon2^{-k}$.`,
    r`Pega las soluciones y suma los errores.`
  ],
  ojo: r`Solo funciona si la conclusión es estable al pegar. Para convergencia **uniforme** no lo es: por eso Egorov no se globaliza.`,
  donde: ['17', '18', '25']
},
{
  id: 'limite-medible', fam: 'limites', nombre: 'Límite puntual de medibles',
  cuando: r`Quieres probar que una función rara es medible.`,
  pasos: [
    r`Fabrica una sucesión $f_n$ de funciones **claramente** medibles (escalonadas, poligonales, continuas a trozos).`,
    r`Comprueba $f_n\to f$ **puntualmente** — no hace falta uniformemente.`,
    r`Por la Propiedad 5 de §4, $f$ es medible.`
  ],
  ojo: r`Cuidado al construir las $f_n$: "medible $\circ$ continua" **no** es medible en general (Ejercicio 35). Justifica la medibilidad de cada pieza a mano.`,
  donde: ['23', '18']
},
{
  id: 'littlewood', fam: 'limites', nombre: 'Los tres principios de Littlewood',
  cuando: r`Quieres recordar qué se puede "casi" hacer con conjuntos y funciones medibles.`,
  pasos: [
    r`**1.** Todo medible es casi una unión finita de intervalos.`,
    r`**2.** Toda función medible es casi continua — es **Lusin**.`,
    r`**3.** Toda sucesión convergente de medibles es casi uniformemente convergente — es **Egorov**.`
  ],
  ojo: r`"Casi" siempre significa *salvo un conjunto de medida $<\varepsilon$*, no *salvo un nulo*. Y en Lusin lo continuo es la **restricción** $f|_F$, no $f$ en esos puntos.`,
  donde: ['18', '22', '36']
},
{
  id: 'lusin-tietze', fam: 'limites', nombre: 'Lusin + Tietze + Borel–Cantelli',
  cuando: r`Quieres aproximar una función medible por funciones continuas.`,
  pasos: [
    r`Lusin con $\varepsilon=2^{-n}$: cerrados $F_n$ con $f|_{F_n}$ continua.`,
    r`Tietze: extiende cada $f|_{F_n}$ a una $g_n$ continua en todo el espacio. (Aquí hace falta que $F_n$ sea **cerrado**.)`,
    r`Borel–Cantelli sobre $Z_n=E\smallsetminus F_n$: casi todo $x$ está en $F_n$ salvo para finitos $n$.`,
    r`Para ese $x$, $g_n(x)=f(x)$ desde un índice en adelante.`
  ],
  ojo: r`Da convergencia **en casi todo punto**, no igualdad. Ser límite c.t.p. de continuas es muchísimo más débil que ser igual c.t.p. a una continua (Ejercicio 22).`,
  donde: ['18', '22']
},

{
  id: 'egorov', fam: 'limites', nombre: 'Egorov: convergencia casi uniforme',
  cuando: r`Tienes $f_k\to f$ solo **puntualmente** y el argumento se te cae porque necesitarías uniformidad.`,
  pasos: [
    r`Comprueba la hipótesis: $m(E)<\infty$ y $f_k\to f$ en casi todo $E$.`,
    r`El [[thm-4.4|Teorema 4.4]] da un **cerrado** $A_\varepsilon\subset E$ con $m(E\smallsetminus A_\varepsilon)\le\varepsilon$ y convergencia **uniforme** en $A_\varepsilon$.`,
    r`Trabaja en $A_\varepsilon$, donde ya puedes intercambiar límites, y controla el resto por $\varepsilon$.`,
    r`Si quieres convergencia en casi todo punto del total, toma $\varepsilon=2^{-n}$ y une.`
  ],
  ojo: r`$m(E)<\infty$ es imprescindible: $f_k=\chi_{[k,k+1]}\to0$ puntualmente en $\mathbb{R}$ y nunca casi uniformemente. Y no se puede pedir $m(E\smallsetminus A_\varepsilon)=0$.`,
  donde: ['17', '18']
},
{
  id: 'liminf-conjuntos', fam: 'limites', nombre: '$\\limsup$ y $\\liminf$ de conjuntos',
  cuando: r`El enunciado dice "pertenece a infinitos $E_k$" o "pertenece a todos salvo finitos".`,
  pasos: [
    r`**Infinitos $k$** (infinitamente a menudo): $\limsup_k E_k=\bigcap_{n}\bigcup_{k\ge n}E_k$.`,
    r`**Todos salvo finitos** (finalmente): $\liminf_k E_k=\bigcup_{n}\bigcap_{k\ge n}E_k$.`,
    r`Ambos son medibles si los $E_k$ lo son: solo hay uniones e intersecciones numerables.`,
    r`Complementación: $(\limsup E_k)^{c}=\liminf E_k^{c}$. Cambiar de uno a otro es a menudo lo que desatasca.`
  ],
  ojo: r`$m(\liminf E_k)\le\liminf m(E_k)$ siempre; la desigualdad de arriba, $\limsup m(E_k)\le m(\limsup E_k)$, necesita $m(\bigcup_k E_k)<\infty$.`,
  donde: ['16', '17', 'p1']
},
{
  id: 'diagonal', fam: 'limites', nombre: 'Extracción diagonal',
  cuando: r`Para cada $n$ sabes construir algo, y quieres **un solo** objeto que funcione para todos los $n$ a la vez.`,
  pasos: [
    r`Construye la familia índice a índice: para cada $n$, un conjunto $A_n$ (o un índice $k_n$) que cumple la propiedad con tolerancia $2^{-n}$.`,
    r`Interseca: $A=\bigcap_n A_n$. El error total es $\sum_n 2^{-n}$, controlado.`,
    r`Si lo que extraes son subsucesiones, encájalas ($\lbrace n_k^{(1)}\rbrace\supset\lbrace n_k^{(2)}\rbrace\supset\cdots$) y quédate con la diagonal $n_k^{(k)}$.`
  ],
  ojo: r`La intersección numerable solo es gratis en medida; en topología puede vaciarse. Comprueba siempre que lo que queda no es vacío.`,
  donde: ['17', '18', '27']
},
/* ---------------------------------------------------------- construcciones */
{
  id: 'cantor-ternario', fam: 'construir', nombre: 'Cantor en base 3',
  cuando: r`Aparece el conjunto de Cantor y necesitas manipular sus puntos.`,
  pasos: [
    r`$x\in\mathcal{C}$ $\iff$ $x$ admite expansión ternaria con todos los dígitos en $\lbrace0,2\rbrace$.`,
    r`Borrar el tercio central del paso $k$ = prohibir el dígito $1$ en la posición $k$.`,
    r`La función de Cantor–Lebesgue es "divide los dígitos por 2 y léelos en binario".`
  ],
  ojo: r`Los extremos de los intervalos borrados tienen **dos** expansiones. Siempre hay que comprobar que lo que definas no dependa de cuál elijas.`,
  donde: ['1', '2', '20']
},
{
  id: 'cantor-gordo', fam: 'construir', nombre: 'Cantor gordo',
  cuando: r`Necesitas un contraejemplo con **medida positiva pero interior vacío**.`,
  pasos: [
    r`Misma construcción que Cantor, pero borrando en la etapa $k$ intervalos de longitud $\ell_k$ con $\sum_k2^{k-1}\ell_k<1$ (por ejemplo $\ell_k=\varepsilon4^{-k}$).`,
    r`$m(\hat{\mathcal{C}})=1-\sum_k2^{k-1}\ell_k>0$.`,
    r`Sigue siendo cerrado, perfecto, totalmente disconexo y sin interior.`
  ],
  ojo: r`Es la materia prima de casi todos los contraejemplos raros del capítulo: Ejercicios 9, 10, 35, 36 y el Problema 3. Si el enunciado pide algo "gordo pero sin intervalos", es esto.`,
  donde: ['4', '9', '10', '36', 'p3']
},
{
  id: 'vitali', fam: 'construir', nombre: 'La maquinaria de Vitali',
  cuando: r`Quieres construir un no medible, o probar que algo no puede ser medible.`,
  pasos: [
    r`Relación $x\sim y\iff x-y\in\mathbb{Q}$; elige un representante por clase (axioma de elección).`,
    r`Los trasladados por racionales son **disjuntos** y **cubren** todo.`,
    r`Si fuera medible: por invariancia todos miden igual, y una serie de infinitos términos iguales solo converge si el término es $0$.`,
    r`Eso contradice o bien que cubren, o bien que caben en un acotado.`
  ],
  ojo: r`Consecuencia que se usa mucho: **todo** conjunto de medida exterior positiva contiene un subconjunto no medible (Ejercicio 32b). No hay refugios seguros.`,
  donde: ['31', '32', '33', '21', '35']
},
{
  id: 'escalera-diablo', fam: 'construir', nombre: 'La escalera del diablo',
  cuando: r`Necesitas una función continua y monótona que haga algo imposible: mover medida sin derivada, o llevar un nulo a un gordo.`,
  pasos: [
    r`$F$ de Cantor–Lebesgue: continua, creciente, $F(0)=0$, $F(1)=1$, constante en cada hueco.`,
    r`$F'=0$ en casi todo punto y aun así sube de $0$ a $1$.`,
    r`$G(x)=F(x)+x$ es un **homeomorfismo** que manda $\mathcal{C}$ (nulo) en un conjunto de medida $1$.`
  ],
  ojo: r`Con $G$ se fabrica: un continuo que manda medible en no medible (Ej. 21), y con el homeomorfismo entre Cantors (Ej. 34), un medible que no es boreliano (Ej. 35).`,
  donde: ['2', '21', '34', '35']
},

{
  id: 'cantores-encajados', fam: 'construir', nombre: 'Cantores dentro de cada hueco',
  cuando: r`Te piden un conjunto que sea **gordo y flaco a la vez en todas partes**: medida positiva en cada intervalo, y complemento también.`,
  pasos: [
    r`Mete un Cantor gordo $K_1\subset[0,1]$: cerrado, sin interior, $m(K_1)>0$.`,
    r`Su complemento es una unión numerable de intervalos abiertos. Mete dentro de **cada uno** otro Cantor gordo.`,
    r`Repite indefinidamente y toma $E=\bigcup_n(\text{Cantores de la etapa }n)$.`,
    r`Cualquier subintervalo $I$ acaba conteniendo un hueco de alguna etapa, y dentro un Cantor entero: $m(E\cap I)>0$. Y como cada Cantor tiene interior vacío, también $m(E^{c}\cap I)>0$.`
  ],
  ojo: r`Un único Cantor gordo **no** sirve: en un intervalo contenido en un hueco tendría medida $0$. La recursión es imprescindible.`,
  donde: ['36', 'p3']
},
{
  id: 'whitney', fam: 'construir', nombre: 'Descomposición de Whitney',
  cuando: r`Quieres partir un abierto en cubos cuyo tamaño se adapte a la distancia al borde: pequeños cerca de $\partial\Omega$, grandes en el centro.`,
  pasos: [
    r`Trabaja con la malla **diádica** $\mathcal{D}_k$: dos cubos diádicos o son casi disjuntos o uno contiene al otro.`,
    r`Selecciona los $Q\subset\Omega$ con $\operatorname{diam}(Q)\le d(Q,\Omega^{c})\le4\operatorname{diam}(Q)$.`,
    r`Todo $x\in\Omega$ cae en uno: elige la escala con $\operatorname{diam}(Q_k)\in(\delta/4,\delta/2]$, donde $\delta=d(x,\Omega^{c})$.`,
    r`Quédate con los **maximales** para que los interiores queden disjuntos.`
  ],
  ojo: r`El [[thm-1.4|Teorema 1.4]] solo pide que el cubo quepa; Whitney pide además que esté a distancia comparable a su tamaño. Esa exigencia extra es justo lo que hace útil la descomposición.`,
  donde: ['p2']
},
/* ---------------------------------------------------------- desigualdades */
{
  id: 'brunn', fam: 'desig', nombre: 'Brunn–Minkowski y la potencia $1/d$',
  cuando: r`Aparece una suma de conjuntos $A+B$ y hay que acotar su volumen por abajo.`,
  pasos: [
    r`$m(A+B)^{1/d}\ \ge\ m(A)^{1/d}+m(B)^{1/d}$.`,
    r`La potencia $1/d$ es la correcta porque hace la expresión **homogénea de grado 1**: $m(\lambda E)^{1/d}=\lambda\,m(E)^{1/d}$.`,
    r`Con eso, la desigualdad tiene forma de desigualdad triangular y se puede iterar.`
  ],
  ojo: r`Hay que pedir explícitamente que $A+B$ sea **medible**: hay medibles cuya suma no lo es. El Ejercicio 19 solo garantiza medibilidad cuando ambos son cerrados.`,
  donde: ['19', '20', '30', 'p5', 'p6', 'p7']
},
{
  id: 'amgm', fam: 'desig', nombre: 'AM–GM ponderada',
  cuando: r`Tienes una combinación convexa $\lambda u+(1-\lambda)v$ y quieres pasarla a producto.`,
  pasos: [
    r`$\lambda u+(1-\lambda)v\ \ge\ u^{\lambda}v^{1-\lambda}$ para $u,v\ge0$.`,
    r`Sale en una línea de la **concavidad del logaritmo**.`,
    r`Con $\lambda=1/2$ es la media aritmética $\ge$ geométrica de toda la vida.`
  ],
  ojo: r`Es lo que convierte Brunn–Minkowski aditiva en la versión multiplicativa, donde **la dimensión desaparece** (Problema 7).`,
  donde: ['39', 'p7']
},
{
  id: 'bernoulli', fam: 'desig', nombre: 'Bernoulli para abrir potencias',
  cuando: r`Te queda un $(a+\delta)^{d}$ y quieres una cota lineal en $\delta$ para poder dividir y tomar límite.`,
  pasos: [
    r`$(1+t)^{d}\ge1+dt$ para $t\ge0$: todos los términos del binomio son positivos.`,
    r`Saca factor común: $(a+\delta)^{d}=a^{d}\big(1+\tfrac{\delta}{a}\big)^{d}\ge a^{d}+d\,\delta\,a^{d-1}$.`,
    r`Resta, divide por $\delta$ y toma $\liminf$.`
  ],
  ojo: r`Es exactamente el paso que convierte Brunn–Minkowski en la desigualdad isoperimétrica (Problema 5).`,
  donde: ['38', 'p5']
},

{
  id: 'homogeneidad', fam: 'desig', nombre: 'Cómo reacciona $m$ a las transformaciones',
  cuando: r`Aparece un conjunto trasladado, dilatado, reflejado o pasado por una lineal, y necesitas su medida.`,
  pasos: [
    r`**Traslación:** $m(E+h)=m(E)$.`,
    r`**Dilatación isótropa:** $m(\lambda E)=|\lambda|^{d}m(E)$; en particular $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$ al bajar de dimensión.`,
    r`**Dilatación anisótropa:** $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$ (Ejercicio 7).`,
    r`**Lineal cualquiera:** $m(L(E))=|\det L|\,m(E)$, y $L(E)$ es medible si $E$ lo es (Ejercicio 8).`
  ],
  ojo: r`El exponente $d$ de la dilatación es la razón de que Brunn–Minkowski se enuncie con $m^{1/d}$: es la única potencia que convierte la medida en algo **homogéneo de grado 1**, y por tanto sumable.`,
  donde: ['6', '7', '8', 'p6', 'p7']
},
{
  id: 'minkowski', fam: 'desig', nombre: 'Engordar un conjunto y derivar',
  cuando: r`El enunciado habla de área de superficie, perímetro o contenido de Minkowski.`,
  pasos: [
    r`Define el engorde $A+\overline{B_\delta}$ y el contenido $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$.`,
    r`Aplica Brunn–Minkowski a $A$ y $\overline{B_\delta}$, usando $m(\overline{B_\delta})=v_d\delta^{d}$.`,
    r`Eleva a la potencia $d$ y abre con Bernoulli $(1+t)^{d}\ge1+dt$ para quedarte con el término lineal en $\delta$.`,
    r`Resta $m(A)$, divide por $\delta$ y toma $\liminf$.`
  ],
  ojo: r`El $\liminf$ no es un capricho: para un $A$ cualquiera el límite puede no existir. La igualdad con el área clásica solo se garantiza si $\partial A$ es razonable.`,
  donde: ['p5', '19']
},
/* ---------------------------------------------------------- topología */
{
  id: 'compactos', fam: 'topo', nombre: 'Agotar por compactos',
  cuando: r`Tienes un cerrado (o un $F_\sigma$) y necesitas compacidad para aplicar algo.`,
  pasos: [
    r`$F=\bigcup_{n}\big(F\cap\overline{B_n(0)}\big)$: cada trozo es cerrado y acotado, o sea compacto.`,
    r`Haz el argumento en cada compacto.`,
    r`Reúne: unión numerable de compactos es un $F_\sigma$, luego medible.`
  ],
  ojo: r`La imagen continua de un **cerrado** no tiene por qué ser cerrada; la de un **compacto**, sí. Ese es exactamente el motivo del rodeo.`,
  donde: ['8', '19']
},
{
  id: 'baire', fam: 'topo', nombre: 'Baire para negar un $G_\\delta$',
  cuando: r`Quieres probar que un conjunto **no** es $G_\delta$ (o no es $F_\sigma$).`,
  pasos: [
    r`Supón $\mathbb{Q}=\bigcap_n\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos; como contienen a $\mathbb{Q}$, son abiertos **densos**.`,
    r`Añade los $U_k=\mathbb{R}\smallsetminus\lbrace q_k\rbrace$, también abiertos densos.`,
    r`La intersección de todos es vacía, pero Baire la obliga a ser densa. Contradicción.`
  ],
  ojo: r`Baire es de **categoría**, no de medida. Los dos conceptos de "pequeño" son independientes: los números de Liouville son nulos y densos $G_\delta$ a la vez (Problema 1).`,
  donde: ['13', 'p1']
},
{
  id: 'palomar', fam: 'topo', nombre: 'Palomar de promedios',
  cuando: r`Quieres encontrar **un** trozo que cumpla una cota, y solo sabes algo sobre la suma.`,
  pasos: [
    r`Supón que **ningún** trozo la cumple.`,
    r`Suma todas las desigualdades estrictas.`,
    r`El total contradice la hipótesis global. Luego alguno la cumple.`
  ],
  ojo: r`Si quieres una longitud **prefijada** (no simplemente "alguno"), hay que partir con resto y aceptar una pérdida de $1/k$ en la densidad — ver Ejercicio 30.`,
  donde: ['28', '30', 'p2']
},
{
  id: 'oscilacion', fam: 'topo', nombre: 'Oscilación',
  cuando: r`Hay que medir el conjunto de discontinuidades de una función.`,
  pasos: [
    r`$\operatorname{osc}(f,x)=\lim_{\delta\to0}\sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$.`,
    r`$f$ es continua en $x$ $\iff$ $\operatorname{osc}(f,x)=0$.`,
    r`$D_\varepsilon=\lbrace\operatorname{osc}\ge\varepsilon\rbrace$ es **cerrado**, luego $D=\bigcup_nD_{1/n}$ es un $F_\sigma$: medible.`
  ],
  ojo: r`Con esto se prueba el criterio de Lebesgue: acotada es Riemann-integrable $\iff$ sus discontinuidades son nulas (Problema 4).`,
  donde: ['p4', '10', '36']
},
{
  id: 'dist-conjunto', fam: 'topo', nombre: 'La función distancia a un conjunto',
  cuando: r`Necesitas fabricar abiertos que aprieten a un cerrado, o una función continua que valga $0$ exactamente en él.`,
  pasos: [
    r`$d(x,E)=\inf_{y\in E}|x-y|$ es **$1$-Lipschitz**, luego continua, sin pedirle nada a $E$.`,
    r`$\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$ es abierto (preimagen de un abierto), y decrece.`,
    r`$\bigcap_n\mathcal{O}_n=\overline{E}$; en particular, **todo cerrado es un $G_\delta$**.`,
    r`Complementando: todo abierto es un $F_\sigma$.`
  ],
  ojo: r`$d(x,E)=0$ caracteriza $\overline{E}$, no $E$. Si $E$ no es cerrado, $\bigcap_n\mathcal{O}_n$ se pasa de largo — y ahí muere el Ejercicio 5 para abiertos acotados.`,
  donde: ['5', '13', '27']
},
{
  id: 'imagen-continua', fam: 'topo', nombre: 'Qué sobrevive a una función continua',
  cuando: r`Aplicas una continua a un conjunto y necesitas saber qué propiedad se conserva.`,
  pasos: [
    r`**Compacto $\to$ compacto:** siempre. Es la vía rápida para "cerrado y acotado".`,
    r`**Cerrado $\to$ cerrado:** ¡falso! Pero cerrado $=\bigcup_n(\text{cerrado}\cap\overline{B_n})$ es unión numerable de compactos, luego su imagen es un $F_\sigma$: **medible**.`,
    r`**Preimagen de abierto $\to$ abierto**, y preimagen de boreliano $\to$ boreliano. Las preimágenes se portan; las imágenes no.`,
    r`**Medible $\to$ medible:** falso incluso para homeomorfismos (Ejercicio 21).`
  ],
  ojo: r`El contraejemplo estándar de "cerrado + cerrado no es cerrado": $A=\mathbb{Z}$ y $B=\lbrace n\sqrt2: n\in\mathbb{Z}\rbrace$, cuya suma es densa y no cerrada.`,
  donde: ['8', '19', '21', '37']
}
];

/* ------------------------------------------------------------ API */

export function trucosDe(fam) {
  return fam === 'todas' ? TRUCOS : TRUCOS.filter(t => t.fam === fam);
}

export function truco(id) {
  return TRUCOS.find(t => t.id === id) || null;
}

export const TOTAL_TRUCOS = TRUCOS.length;
