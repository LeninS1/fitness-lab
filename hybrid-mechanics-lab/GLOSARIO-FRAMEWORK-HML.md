# Glosario — Framework general (Hybrid Mechanics Lab)

> Frontera: FRAMEWORK define el vocabulario común (sin dato, movimiento, rep, segmento, ángulo articular). La cadena/raíz/momentos los define CADENA-HML; fuerzas/potencia CINETICA-HML; músculo según posición MUSCULO-POSICION-HML; el recorrido de análisis PIPELINE-HML. Aquí no se copian esas definiciones.

Para qué sirve este glosario: es el vocabulario común de todo el proyecto.
Cada movimiento que se analice después (primero HYROX, luego todos) usa
estas mismas palabras con el mismo significado. Si una palabra cambia de
significado entre movimientos, el framework se rompe.

Regla común a todo HML: el glosario explica qué significa cada valor, su
importancia y cómo se conforma; la skill razona y pondera en base al
glosario. Sin dato, se reporta "sin dato", nunca se inventa. Los
intervalos son personalizados y se definen por movimiento después (Punto
6); aquí no hay ningún número ideal, ningún ángulo de referencia y ningún
valor de corte.

**Decisión HML — no es cita de libro:** la regla «sin dato, nunca se
inventa» es una regla del proyecto, no una cita de libro.

Fuentes: John J. Craig, *Introduction to Robotics: Mechanics and Control*,
3.ª ed., Pearson, 2005, caps. 2, 3, 4 y 5 (descripciones espaciales,
cinemática directa, cinemática inversa y Jacobiano; las aceleraciones se
tratan en el cap. 6). Stephen J. Thomas, Joseph A. Zeni y David A. Winter,
*Winter's Biomechanics and Motor Control of Human Movement*, 5.ª ed.,
Wiley, 2023, cap. 4 «Anthropometry» (masa de segmento y centro de masa).
Susan J. Hall, *Basic Biomechanics*, 6.ª ed., McGraw-Hill, 2012: cap. 2
(formas de movimiento y planos anatómicos), cap. 10 (cinemática lineal),
cap. 11 (cinemática angular), cap. 13 (centro de gravedad y método
segmentario) y Apéndice D (parámetros antropométricos). Aydın Tözeren,
*Human Body Dynamics: Classical Mechanics and Human Movement*, Springer,
2000: cap. 2 (posición, velocidad y aceleración), cap. 3 (centro de
masa) y Apéndice 2 (parámetros de segmento). Los archivos están en Drive,
carpeta BIBLIOGRAFÍA. Nota de auditoría (7 Dic 2026): el archivo de
Winter proporcionado contiene solo portada, índice y cap. 1; el cuerpo
del cap. 4 no está incluido en ese archivo, así que las citas a Winter
cap. 4 se apoyan en el índice y quedan marcadas como no verificadas en
su contenido. Las citas a Craig, Hall y Tözeren se verificaron contra el
texto de los archivos proporcionados; el detalle está en
`AUDITORIA-CITAS-HML.md`.

## Sin dato

- **Qué significa:** la marca que se pone cuando un valor, un dato de
  contexto o una definición no existe en ese análisis: no se midió, no
  se ve en el video, no se declaró o no se conoce. «Sin dato» no es
  cero, no es «normal» y no es un valor estimado: es la ausencia
  declarada del valor. **Definición HML.**
- **Por qué importa:** es lo que impide inventar. Un análisis que
  escribe «sin dato» donde no sabe dice la verdad sobre sus límites;
  un análisis que rellena ese hueco con un cero, con el valor de otro
  atleta o con el del día anterior miente sin avisar.
- **Cómo se conforma:** por la causa (no visible por oclusión; por
  debajo del umbral de visibilidad; no declarado; no calibrado; sin
  fps) y por el alcance (qué métrica, qué tramo, qué repetición queda
  sin dato). Se escribe literalmente «sin dato» en la tabla o en el
  informe, con su causa en una frase. Nunca se usa el valor de otro
  atleta, de otra sesión ni de otro día para taparlo. Cada skill tiene
  una tabla de qué se detiene y qué sigue cuando algo es «sin dato».

## Movimiento

- **Qué significa:** una ejecución completa de un gesto por un atleta en
  un contexto real: por ejemplo, una repetición, una pasada de una
  estación o una serie de pasos. No es el gesto en abstracto, es ese
  gesto, hecho por esa persona, ese día, en esa superficie y con esa
  fatiga.
- **Por qué importa:** es la unidad que se analiza. Todo lo demás (cadena,
  métrica, foco rojo) cuelga de un movimiento concreto. Sin acotar el
  movimiento, no se sabe qué se está midiendo.
- **Cómo se conforma:** se define por su inicio y su fin observables en
  el video (por ejemplo, del primer contacto a la llegada), el atleta
  que lo ejecuta y su contexto (superficie, carga, momento de la
  sesión). La definición concreta de cada movimiento se hace en el
  Punto 6; aquí solo queda la forma general.

## Repetición

- **Qué significa:** una ejecución completa del gesto dentro de una
  sesión, con su inicio y su fin observables en el video, contada como
  una unidad. Varias repeticiones del mismo gesto, por el mismo
  atleta, en la misma sesión y en las mismas condiciones, son las que
  se comparan entre sí para ponderar un foco rojo. **Definición HML.**
- **Por qué importa:** es la unidad de la repetición del resultado: un
  valor fuera de intervalo en una sola repetición puede ser un caso
  aislado; el mismo valor en varias repeticiones es un patrón. Sin
  contar repeticiones no se puede aplicar el criterio de confirmación.
- **Cómo se conforma:** por su número dentro de la sesión (repetición
  1, 2, 3…), su inicio y su fin observables y su contexto (que debe
  ser el mismo entre repeticiones comparadas: misma carga, misma
  superficie). Una repetición en la que la métrica es «sin dato» no
  cuenta como repetición medible para esa métrica. El número de
  repeticiones de cada análisis se registra por escrito.

## Análisis cinemático

- **Qué significa:** estudiar el movimiento sin preguntarse por las
  fuerzas que lo causan. Solo posición, velocidad y aceleración en el
  tiempo, y todas las derivadas de orden superior de las variables de
  posición (Craig, 2005, cap. 1, sec. 1.2, p. 4: "la cinemática es la
  ciencia del movimiento que trata el movimiento sin tener en cuenta
  las fuerzas que lo causan").
- **Por qué importa:** es el primer paso del pipeline y el único que el
  video puede dar directamente. Todo lo que venga después (métricas,
  recomendaciones) se apoya en que este paso esté bien hecho.
- **Cómo se conforma:** a partir de las posiciones de las articulaciones
  en cada cuadro del video, se derivan velocidades y aceleraciones.
  Si las posiciones tienen ruido, la derivación lo amplifica; por eso
  el filtrado forma parte del análisis y no es un detalle.

## Cadena cinemática

- **Qué significa:** el cuerpo modelado como una serie de segmentos
  rígidos unidos por articulaciones. Cada articulación aporta grados
  de libertad y la posición de un extremo depende de todas las
  articulaciones anteriores. En el tratamiento de Craig, cada
  articulación tiene un solo grado de libertad y una articulación de
  *n* grados se modela como *n* articulaciones de un grado unidas por
  eslabones de longitud cero (Craig, 2005, cap. 3, sec. 3.2, p. 63).
- **Por qué importa:** es lo que permite pasar de "dónde está la mano
  o el pie" a "qué ángulo tiene cada articulación", y al revés. Sin
  cadena no hay cálculo matricial, solo puntos sueltos.
- **Cómo se conforma:** se define una raíz, una lista ordenada de
  segmentos y las articulaciones que los unen. La definición canónica
  de cadena, raíz y grados de libertad vive en
  `GLOSARIO-CADENA-HML.md`; esta entrada es solo un resumen y no se
  usa para decidir. La cadena concreta de cada movimiento se define
  en el Punto 6. (Craig, 2005, cap. 1, sec. 1.2, p. 5: en el caso de
  los robots industriales típicos, un manipulador es usualmente una
  cadena cinemática abierta.)

## Segmento

- **Qué significa:** una parte rígida del cuerpo entre dos
  articulaciones: muslo, pierna, pie, tronco, brazo, antebrazo, mano.
  Se trata como rígido aunque en la realidad se deforma un poco; esa
  es una simplificación declarada del modelo, no un error escondido.
  La pelvis se trata como segmento cuando se usa como pieza del
  modelo (ver `GLOSARIO-CADENA-HML.md`) y como raíz cuando se usa
  como origen del cálculo; en cada análisis se dice en cuál de los dos
  papeles está.
- **Por qué importa:** es la unidad de longitud y de masa del modelo.
  Su longitud y su masa (relativa al cuerpo) son datos antropométricos
  del atleta, no valores genéricos.
- **Cómo se conforma:** por sus dos articulaciones extremas y por sus
  datos antropométricos medidos o estimados desde tablas publicadas
  (Thomas, Zeni y Winter, 2023, cap. 4, secs. 4.1.3, p. 69, y 4.1.4,
  p. 72, según índice — cuerpo del capítulo no incluido en el archivo
  proporcionado —; Hall, 2012, cap. 13, método segmentario,
  pp. 436–437; Tözeren, 2000, cap. 3, sec. 3.3, pp. 58–59). Si no se
  tiene el dato del atleta, se reporta "sin dato", nunca se inventa.

## Antropometría

- **Qué significa:** la antropometría es la medida de las dimensiones,
  la masa y las propiedades inerciales de los segmentos del cuerpo.
  Las tablas antropométricas publicadas dan, por segmento y por sexo,
  su longitud como proporción de la estatura total, su masa como
  proporción de la masa corporal total, la posición de su centro de
  masa como proporción de la longitud del segmento (medida desde el
  extremo proximal) y su radio de giro. Son valores medios de una
  población de referencia, no medidas de un atleta concreto.
- **Por qué importa:** sin estos datos el modelo no sabe cuánto mide ni
  cuánto pesa cada segmento, y sin masa de segmento no se puede
  calcular el centro de masa del cuerpo ni, más adelante, fuerzas ni
  momentos. Pero como son medias poblacionales, nunca sustituyen al
  dato medido del atleta: si el dato del atleta no existe, se reporta
  «sin dato». Los datos antropométricos que el modelo necesita de cada
  atleta son: estatura, masa corporal y longitudes de segmento
  (muslo, pierna, pie, tronco, brazo, antebrazo), medidas en ese
  atleta, no tomadas de otro. **Definición HML, con base en Thomas,
  Zeni y Winter (2023, cap. 4) para masa de segmento y centro de
  masa.**
- **Cómo se conforma:** se consulta la tabla por segmento (y por sexo
  cuando la tabla lo distingue) y se anota la fuente exacta de la
  tabla usada, porque distintas fuentes (Dempster, de Leva,
  Plagenhoef y cols.) dan valores distintos. Las tablas sirven para
  estimar y para comprobar órdenes de magnitud; la longitud de
  segmento medida en video y la masa corporal medida en báscula son
  datos del atleta y van por separado. Cada medida lleva su valor,
  sus unidades y su fecha de medición. Si una medida falta, lo que
  dependa de ella (el intervalo de esa métrica, la simulación de ese
  segmento) queda «sin dato» también.
- Fuente: Hall, 2012, Apéndice D, pp. 514–515 (longitudes, pesos,
  localizaciones del centro de gravedad segmentario y radios de giro;
  fuente original: Plagenhoef, Evans y Abdelnour, 1983); Tözeren,
  2000, Apéndice 2, Tablas A.2.2 (Dempster 1955) y A.2.3 (de Leva
  1996), pp. 302–303; Thomas, Zeni y Winter, 2023, cap. 4, secs.
  4.1.1–4.1.7, según índice — contenido no verificado en el archivo
  proporcionado (cuerpo del capítulo no incluido).

## Centro de masa de un sistema multisegmento

- **Qué significa:** el centro de masa del cuerpo es el punto alrededor
  del cual el peso del cuerpo está equilibrado en cualquier posición.
  Para un cuerpo formado por varios segmentos, su posición es la media
  de las posiciones de los centros de masa de cada segmento, ponderada
  por la masa de cada segmento: los segmentos más pesados influyen más
  que los ligeros. El centro de masa puede quedar fuera del cuerpo y
  se mueve cada vez que cambia la configuración del cuerpo, porque al
  mover un segmento se desplaza su peso.
- **Por qué importa:** el movimiento del centro de masa es el índice del
  movimiento total del cuerpo: resume hacia dónde se desplaza el
  cuerpo como un todo, al margen de lo que haga cada articulación.
  Por eso es la referencia natural para describir la postura y la
  trayectoria del cuerpo, y por eso la raíz pelvis se coloca cerca de
  él.
- **Cómo se conforma:** se necesitan, por segmento, su masa y la
  posición de su centro de masa en el sistema de referencia declarado;
  se multiplica cada posición por su masa, se suman todos los
  productos y se divide entre la masa total del cuerpo. El cálculo se
  repite en cada instante, porque la configuración cambia. Si falta la
  masa o la posición del centro de masa de un segmento, el centro de
  masa total queda «sin dato», no se estima en silencio.
- Fuente: Tözeren, 2000, cap. 3, sec. 3.3, pp. 58–59 (ecs. 3.7–3.9);
  Hall, 2012, cap. 3, p. 64 (definición) y cap. 13, método
  segmentario, pp. 436–437; Thomas, Zeni y Winter, 2023, cap. 4,
  sec. 4.1.4, p. 72, según índice — contenido no verificado en el
  archivo proporcionado (cuerpo del capítulo no incluido).

## Articulación

- **Qué significa:** la unión entre dos segmentos, donde ocurre la
  rotación relativa: cadera, rodilla, tobillo, hombro, codo, muñeca.
- **Por qué importa:** es donde se mide el ángulo. El ángulo de una
  articulación es la rotación relativa entre los dos segmentos que
  une.
- **Cómo se conforma:** por los dos segmentos que une y por su eje o
  ejes de rotación. En el análisis 2D inicial se trabaja
  principalmente en el plano sagital; los demás planos se añaden
  después, no se fingen.

## Ángulo articular

- **Qué significa:** la rotación relativa entre los dos segmentos que
  une una articulación, medida en grados, en el plano de análisis
  declarado (en el análisis 2D inicial, el plano sagital). Es el
  número que dice cuánto está flexionada o extendida esa articulación
  en un instante. **Definición HML.**
- **Por qué importa:** es la métrica articular básica: sin ángulo no hay
  comparación entre repeticiones ni foco rojo articular. Un ángulo sin
  plano, sin raíz y sin instante declarado no se puede comparar con
  nada.
- **Cómo se conforma:** por los dos segmentos que forman la
  articulación, por la raíz de la cadena (pelvis o pie), por el plano
  de análisis y por el instante o la ventana en que se mide. Se
  calcula en el Paso 3 desde las posiciones filtradas, con matrices de
  rotación. Un ángulo de una articulación que no se midió (grado de
  libertad no medido) se reporta «sin dato», nunca como cero.

## Vector

- **Qué significa:** una cantidad con magnitud y dirección: una
  posición, una velocidad, una fuerza. En el modelo, cada segmento
  es un vector que va de su articulación proximal a su articulación
  distal.
- **Por qué importa:** todo el cálculo es álgebra de vectores y
  matrices. Si no se sabe qué vector se está usando, no se sabe qué
  se está calculando.
- **Cómo se conforma:** por sus componentes en un sistema de referencia
  declarado (por ejemplo, el sistema de la cámara o el sistema del
  suelo). Un vector sin sistema de referencia no significa nada.
  (Craig, 2005, cap. 2, sec. 2.2: una posición es un vector 3×1
  referido a un sistema declarado.)

## Sistema de referencia

- **Qué significa:** el origen, los ejes y las unidades con los que se
  expresan una posición, una velocidad o un ángulo. Sin sistema de
  referencia, un número como «x = 120» no significa nada: no se sabe
  desde dónde se mide, hacia dónde crece ni en qué unidades. Un
  sistema de referencia (marco) es un sistema de coordenadas fijado
  rígidamente a un cuerpo, definido por una posición (dónde está su
  origen) y una orientación (hacia dónde apuntan sus ejes). **Definición
  HML, con base en Craig (2005, cap. 2, sec. 2.2).**
- **Por qué importa:** es lo que hace comparables dos análisis. Dos
  ángulos medidos con raíces distintas o dos posiciones medidas en
  sistemas distintos no se pueden comparar aunque midan el mismo
  gesto. Toda la calculadora matricial consiste en pasar descripciones
  de un marco a otro, y la cadena cinemática no es más que una serie
  de marcos unidos.
- **Cómo se conforma:** por su origen (por ejemplo, la esquina del
  cuadro de video, el pie de apoyo o la pelvis), sus ejes (por
  ejemplo, x horizontal, y vertical en el plano sagital) y sus unidades
  (píxeles, unidades normalizadas o metros, según la calibración).
  En el Punto 2 hay dos sistemas en uso y no se confunden: el sistema
  de la cámara (el de la tabla CSV del Paso 2) y el sistema del suelo
  / de la cadena (el del cálculo del Paso 3). Cada análisis declara en
  cuál de los dos está cada número. El paso de uno a otro exige la
  calibración; sin ella, no se pasa. Un marco se describe con cuatro
  vectores: uno de posición y tres de orientación (Craig, 2005, cap.
  2, sec. 2.2).
- Fuente: Craig, 2005, cap. 2, sec. 2.2, pp. 20–23; tres
  interpretaciones de la transformación homogénea en sec. 2.5, p. 34.

## Matriz de rotación

- **Qué significa:** una matriz que describe la orientación de un
  sistema de referencia respecto a otro: cuánto está girado un
  segmento respecto al anterior. Más exactamente, sus tres columnas
  son los tres vectores unitarios del sistema {B} escritos en el
  sistema {A} (Craig, 2005, cap. 2, sec. 2.2).
- **Por qué importa:** es la pieza básica de la calculadora matricial.
  Con matrices de rotación se encadena la cadena completa y se pasa
  de ángulos articulares a posición del extremo, y al revés.
- **Cómo se conforma:** es una matriz ortonormal propia: sus columnas
  son vectores unitarios perpendiculares entre sí, su determinante es
  +1 y su inversa es su transpuesta (Craig, 2005, cap. 2, secs. 2.2
  y 2.8, pp. 22 y 40). Son nueve números, solo tres independientes.
  Esa propiedad se usa para comprobar que un cálculo no se ha roto:
  si la matriz deja de ser ortonormal, algo falló.

## Matriz de rotación: propiedades que se comprueban

- **Qué significa:** las propiedades que distinguen a una matriz de
  rotación válida de cualquier matriz 3×3: sus columnas son vectores
  unitarios perpendiculares entre sí (ortonormalidad), su determinante
  es +1 (es ortonormal *propia*, no una reflexión) y su inversa es su
  transpuesta. Son nueve números, pero solo tres son independientes.
- **Por qué importa:** es el criterio de control de calidad de la
  calculadora matricial. Si una matriz de rotación deja de cumplir
  estas propiedades (por ruido, por un cálculo mal encadenado o por
  una interpolación), el resultado ya no es una orientación y todo lo
  que cuelga de ella —ángulos, posiciones del extremo— sale mal.
  Comprobarlas es barato y detecta el error antes de que se propague.
- **Cómo se conforma:** se comprueba en cada matriz calculada: que cada
  columna tenga magnitud unidad y sea perpendicular a las demás, que
  el determinante sea +1 y que multiplicarla por su transpuesta dé la
  identidad. La inversa no se calcula invirtiendo la matriz: se toma
  su transpuesta, que es lo mismo y es más simple.
- Fuente: Craig, 2005, cap. 2, sec. 2.2, p. 22 (inversa = transpuesta,
  ecs. 2.6–2.7) y p. 25 (columnas unitarias y ortogonales); sec. 2.8,
  p. 40 (determinante +1 y matriz ortonormal propia); nueve números y
  tres independientes, p. 60.

## Transformación homogénea

- **Qué significa:** una matriz que junta en una sola operación la
  rotación y la traslación entre dos sistemas de referencia (Craig,
  2005, cap. 2). La matriz 4×4 de la ec. 2.19 «puede considerarse
  puramente como una construcción usada para expresar la rotación y
  la traslación de la transformación general en una sola forma
  matricial».
- **Por qué importa:** es la forma compacta de recorrer la cadena:
  multiplicando transformaciones homogéneas se llega de la raíz al
  extremo en un solo cálculo, y se puede invertir el recorrido.
- **Cómo se conforma:** una matriz 4×4 formada por una matriz de
  rotación 3×3, un vector de posición 3×1 y una fila final fija
  [0 0 0 1]. La fila final no es un dato, es la convención que hace
  que la multiplicación funcione. La misma matriz admite tres
  lecturas: descripción de un sistema de referencia, mapeo que cambia
  una descripción de un marco a otro, y operador que mueve un vector;
  su inversión aprovecha su estructura (Craig, 2005, cap. 2, secs.
  2.5–2.6, pp. 34–36).

## Cinemática directa vs cinemática inversa

- **Qué significa:** la cinemática directa es el problema de calcular
  la posición y orientación del extremo a partir de los ángulos
  articulares: se conocen las articulaciones y se pregunta dónde queda
  el extremo. La cinemática inversa es el problema contrario: se
  conoce la posición y orientación deseada del extremo y se pregunta
  qué ángulos articulares la alcanzan.
- **Por qué importa:** son los dos sentidos del cálculo y no son
  simétricos. La directa es el paso que va de lo medido (ángulos) a lo
  que se ve (posición del extremo); la inversa es el paso que va de lo
  que se quiere (una posición del extremo) a lo que hay que poner en
  cada articulación, y es el que se necesita para simular un gesto
  corregido. Confundirlas es confundir medir con prescribir.
- **Cómo se conforma:** la directa se resuelve encadenando las
  transformaciones de cada eslabón: multiplicarlas da una sola
  transformación del extremo respecto a la base, en función de todos
  los ángulos articulares, así que cada conjunto de ángulos da una
  sola pose. La inversa es resolver esas mismas ecuaciones al revés:
  son ecuaciones no lineales, por lo que la solución puede no existir
  (el objetivo está fuera del espacio de trabajo) o puede haber varias
  soluciones distintas para el mismo objetivo. Por eso la inversa
  exige preguntarse siempre si hay solución y cuántas hay, mientras
  que la directa no tiene ese problema.
- Fuente: Craig, 2005, cap. 1, sec. 1.2, pp. 5–6 (definiciones de
  cinemática directa e inversa); cap. 3, sec. 3.5, p. 76
  (concatenación de transformaciones, ec. 3.8); cap. 4, secs. 4.1–4.2,
  pp. 101–103 (existencia de soluciones, soluciones múltiples y
  espacio de trabajo); cap. 4, sec. 4.1, p. 101 (el cap. 3 es la
  cinemática directa).

## Parámetros Denavit-Hartenberg

- **Qué significa:** cuatro números por eslabón que describen por
  completo la geometría fija de una cadena: dos describen el eslabón
  mismo (su longitud, distancia entre sus dos ejes articulares medida
  sobre su perpendicular común, y su torsión, ángulo entre esos dos
  ejes) y dos describen cómo se conecta con el eslabón vecino (el
  desplazamiento a lo largo del eje articular común y el ángulo
  articular alrededor de ese eje). Con esos cuatro números por eslabón
  queda definida la cinemática de la cadena; es la convención que
  Craig llama notación Denavit-Hartenberg.
- **Por qué importa:** es lo que convierte una cadena dibujada en una
  cadena calculable: sin estos cuatro parámetros por eslabón no se
  pueden escribir las transformaciones entre eslabones ni, por tanto,
  encadenarlas hasta el extremo. Fijar la convención antes de calcular
  evita que dos análisis de la misma cadena usen marcos distintos y
  obtengan ángulos no comparables.
- **Cómo se conforma:** se fija un marco a cada eslabón (su eje Z
  coincide con su eje articular y su origen está donde la perpendicular
  común corta ese eje) y se leen los cuatro parámetros en esos marcos.
  En cada articulación, uno de los cuatro es la variable articular
  —el ángulo si la articulación gira, el desplazamiento si se
  desliza— y los otros tres son parámetros fijos de la geometría. La
  asignación de marcos no es única en casos especiales (ejes que se
  cortan o ejes paralelos), así que la convención elegida debe quedar
  declarada por escrito.
- Fuente: Craig, 2005, cap. 3, sec. 3.2, pp. 63–65 (longitud y torsión
  del eslabón); sec. 3.3, pp. 65–66 (desplazamiento y ángulo
  articular); sec. 3.4, p. 67 («la definición de mecanismos por medio
  de estas cantidades es una convención usualmente llamada notación
  Denavit-Hartenberg»); sec. 3.4, p. 69 (no unicidad de la asignación
  de marcos).

## Jacobiano

- **Qué significa:** una matriz que relaciona las velocidades
  articulares (qué tan rápido gira cada articulación) con la
  velocidad del extremo de la cadena (Craig, 2005, cap. 1, sec. 1.2,
  p. 7: "el Jacobiano especifica un mapeo de velocidades en el espacio
  articular a velocidades en el espacio cartesiano"). En el dominio de
  las fuerzas, es su transpuesta la que relaciona las fuerzas
  cartesianas del extremo con los torques articulares (Craig, 2005,
  cap. 5, sec. 5.10, p. 157: la transpuesta del Jacobiano mapea
  fuerzas cartesianas en la mano a torques articulares equivalentes).
- **Por qué importa:** es el puente entre lo que se mide (ángulos y
  sus velocidades) y lo que interesa para el rendimiento (a qué
  velocidad se mueve el cuerpo o el implemento, y con qué torque
  trabaja cada articulación).
- **Cómo se conforma:** es la matriz de derivadas parciales de las
  ecuaciones cinemáticas: una transformación lineal variable en el
  tiempo, que cambia con la postura. No hay un Jacobiano único por
  movimiento, hay uno por cada instante. Sus filas son los grados de
  libertad del espacio cartesiano considerado y sus columnas el número
  de articulaciones (Craig, 2005, cap. 5, sec. 5.7, pp. 149–150). Su
  uso para fuerzas y torques pertenece a una fase posterior al MVP
  cinemático; aquí se define para no confundirlo después.

## Singularidad del Jacobiano

- **Qué significa:** una postura de la cadena en la que el Jacobiano
  deja de ser invertible: su determinante es cero y ha perdido rango.
  En esa postura la cadena ha perdido uno o más grados de libertad
  vistos desde el espacio cartesiano: hay una dirección del espacio
  en la que el extremo no se puede mover, por más que se muevan las
  articulaciones.
- **Por qué importa:** cerca de una singularidad, las velocidades
  articulares necesarias para mover el extremo en una dirección dada
  crecen sin límite, así que cualquier cálculo que invierta el
  Jacobiano (pasar de velocidad del extremo a velocidades articulares)
  se rompe o da valores sin sentido. Es también un aviso físico: una
  cadena estirada del todo o plegada sobre sí misma no puede hacer lo
  mismo que en una postura intermedia, y eso se ve igual en el dominio
  de las fuerzas (en singularidad, el extremo no puede ejercer fuerza
  en ciertas direcciones aunque se quiera).
- **Cómo se conforma:** se detecta examinando el determinante del
  Jacobiano: donde es cero, hay singularidad. Craig distingue dos
  clases: singularidades en el borde del espacio de trabajo (la cadena
  está totalmente estirada o totalmente plegada y el extremo está en
  el límite de lo alcanzable) y singularidades en el interior del
  espacio de trabajo (generalmente porque dos o más ejes articulares
  se alinean). No son un error de medida: son propiedades de la
  geometría de la cadena en esa postura.
- Fuente: Craig, 2005, cap. 1, sec. 1.2, p. 7 (en las singularidades el
  mapeo no es invertible); cap. 5, sec. 5.8, pp. 151–152 (definición,
  dos clases, pérdida de grados de libertad y velocidades articulares
  que tienden a infinito); sec. 5.10, p. 157 (singularidades en el
  dominio de las fuerzas).

## Métrica

- **Qué significa:** un número que resume un aspecto del movimiento y
  que se puede comparar entre repeticiones, entre atletas y antes y
  después de una corrección. Por ejemplo: un ángulo en un instante
  concreto, una velocidad media, una longitud de paso o una simetría
  izquierda-derecha.
- **Por qué importa:** sin métricas no hay análisis, solo impresiones.
  La métrica es lo que se pone frente a su intervalo y lo que decide
  si hay foco rojo o no.
- **Cómo se conforma:** por su definición exacta (qué se mide, en qué
  instante o en qué ventana, con qué operación se resume la serie
  —valor en un instante, media, máximo, mínimo o rango—, con qué
  unidades y con qué sistema de referencia), por el cálculo que la
  produce y por su intervalo personalizado. Una métrica sin definición
  exacta, o que no dice con qué operación resume la serie, no se puede
  repetir ni discutir. Las métricas concretas de cada movimiento se
  definen en el Punto 6.

## Instante y ventana de una métrica

- **Qué significa:** el instante es el momento concreto del gesto en el
  que se toma el valor de una métrica (por ejemplo, el cuadro del
  primer contacto con el suelo, o el cuadro de máxima flexión de
  rodilla). La ventana es el tramo del gesto sobre el que se resume el
  valor (por ejemplo, del primer contacto al despegue, o toda la
  repetición). Una métrica es siempre «un valor en un instante» o «un
  valor resumido en una ventana», nunca un valor sin momento.
  **Definición HML.**
- **Por qué importa:** el mismo ángulo en dos instantes distintos del
  gesto son dos métricas distintas. Sin instante o ventana declarados,
  dos valores no se pueden comparar aunque tengan el mismo nombre.
- **Cómo se conforma:** por el evento observable que marca el instante
  (visible en el video) o por los dos eventos que abren y cierran la
  ventana, y por la operación de resumen si es ventana (valor en un
  instante, media, máximo, mínimo o rango). El instante o la ventana
  se declaran en la definición exacta de cada métrica, en el Punto 6.
  Un instante que no se ve en el video (por oclusión) deja esa métrica
  «sin dato» en esa repetición.

## Simetría izquierda–derecha

- **Qué significa:** la comparación del mismo valor medido en el lado
  izquierdo y en el lado derecho del cuerpo en el mismo gesto (por
  ejemplo, el ángulo de rodilla izquierda frente al de rodilla derecha
  en el mismo instante, o la longitud de paso de cada lado).
  **Definición HML.**
- **Por qué importa:** una diferencia entre lados que se repite puede
  señalar una compensación o una asimetría de carga, mientras que una
  diferencia en una sola repetición puede ser ruido o contexto. Sin
  definir qué se compara, «asimétrico» no significa nada.
- **Cómo se conforma:** por la métrica que se compara, el lado izquierdo
  y el lado derecho medidos en el mismo instante o en la misma
  ventana, y la diferencia entre ambos con sus unidades. La simetría
  es una métrica derivada: necesita que los dos lados estén medidos;
  si un lado es «sin dato», la simetría de esa repetición es «sin
  dato», no cero ni «simétrico».

## Intervalo personalizado

- **Qué significa:** el rango de valores aceptables de una métrica
  para *ese* atleta, calculado desde su antropometría y su contexto,
  no un rango universal para todos. **Decisión HML — no es cita de
  libro:** que no haya técnica ideal única y que cada intervalo se
  calcule para ese atleta es el principio del proyecto (Punto 1).
- **Por qué importa:** es el corazón del principio del proyecto: no
  hay técnica ideal única. Un mismo valor puede ser correcto para un
  atleta alto y un foco rojo para una atleta baja.
- **Cómo se conforma:** se calcula por movimiento y por atleta en el
  Punto 6, a partir de sus longitudes de segmento, su masa y su
  contexto. Cómo se calcula (qué fórmula o procedimiento, quién lo
  calcula y cuándo se actualiza —por ejemplo, si cambia la
  antropometría o el contexto de la sesión—) se define en el Punto 6.
  Hasta entonces, un intervalo sin procedimiento declarado no existe:
  una métrica sin intervalo personalizado calculado no genera foco
  rojo. Aquí no se fija ningún intervalo numérico: hacerlo ahora
  sería inventar.

## Foco rojo

- **Qué significa:** una métrica cuyo valor queda fuera de su intervalo
  personalizado en ese movimiento, en ese momento, y cumple el
  criterio de confirmación: se repite entre repeticiones y tiene
  sentido con el contexto. Lo que queda fuera pero no cumple el
  criterio es un foco rojo candidato, y si no se confirma se anota
  como observación (ver Observación). No es un juicio sobre el atleta,
  es una señal de que ahí hay algo que mirar. **Decisión HML — no es
  cita de libro:** el foco rojo es una categoría del proyecto.
- **Por qué importa:** es lo que convierte un informe de números en
  una lista corta de prioridades. Sin focos rojos, el atleta recibe
  demasiada información y no actúa.
- **Cómo se conforma:** por la comparación de la métrica medida con su
  intervalo personalizado, más la ponderación de la skill
  `lectura_contextual_hml`: el candidato solo se confirma como foco
  rojo si aparece en al menos dos repeticiones medibles y en el mismo
  sentido (mismo lado del intervalo) y tiene sentido con el contexto.
  Un solo valor fuera no basta para una recomendación ni para un foco
  rojo confirmado.

## Observación

- **Qué significa:** un valor fuera de su intervalo personalizado, o un
  hecho del contexto, que se anota pero no se convierte en foco rojo
  confirmado ni en recomendación, porque no cumple el criterio de
  confirmación: no se repite entre repeticiones, no tiene sentido con
  el contexto, o le falta un dato necesario para ponderarlo.
  **Definición HML.**
- **Por qué importa:** es lo que impide dos errores opuestos: convertir
  un caso aislado en recomendación, y borrar un caso aislado como si
  no hubiera pasado. La observación queda guardada para la
  re-grabación (Paso 7): si ahí se repite, puede subir a foco rojo
  confirmado.
- **Cómo se conforma:** por el valor observado, el intervalo contra el
  que quedó fuera, en cuántas repeticiones apareció y por qué no se
  confirma (una frase). Se escribe en el informe en un apartado
  propio, separado de los focos rojos confirmados. Una observación
  nunca origina una recomendación por sí sola.

## Recomendación

- **Qué significa:** una corrección concreta y accionable que sale de
  un foco rojo: qué cambiar, en qué parte del gesto y cómo se ve
  corregido. **Decisión HML — no es cita de libro:** la recomendación
  es el producto del proyecto: una corrección accionable con su foco
  rojo de origen, con tope de tres por análisis.
- **Por qué importa:** es el producto que recibe el atleta. Un análisis
  sin recomendación es solo un informe; una recomendación sin foco
  rojo que la sostenga es solo una opinión.
- **Cómo se conforma:** por el foco rojo que la origina, por el cambio
  propuesto y por la simulación del gesto corregido. Cada
  recomendación lleva su origen: sin origen, no se escribe. Nunca más
  de tres recomendaciones por análisis, y preferiblemente una o dos:
  las que el atleta puede atender a la vez. Las demás quedan
  pendientes por escrito, no se borran. El tope de tres es una decisión
  del proyecto, no una cita de libro; se revisa en el Punto 6 si tres
  resultan demasiadas en la práctica.

## Lectura puntual / contextual

- **Qué significa:** interpretar una métrica según el objetivo de ese
  momento, no con un criterio rígido y único. La misma métrica puede
  leerse bien o mal según lo que se buscaba en esa sesión.
  **Decisión HML — no es cita de libro:** leer según el objetivo del
  momento, y no con un criterio único, es una decisión del proyecto.
- **Por qué importa:** porque el éxito no siempre es ir más rápido o
  cargar más. A veces el éxito es hacer lo mismo saliendo de la
  estación con menos fatiga, y eso solo se ve si se lee el contexto.
- **Cómo se conforma:** por el objetivo declarado de la sesión, por el
  contexto real y, cuando lo amerite, por el contraste con las
  métricas del reloj. La regla completa vive en la skill
  `lectura_contextual_hml`.

## Objetivo de sesión

- **Qué significa:** lo que se buscaba en esa sesión concreta, declarado
  por Lenin antes del análisis, en una frase: por ejemplo, «ir más
  rápido en el mismo gesto», «salir de la estación con menos fatiga
  haciendo el mismo tiempo» o «practicar la forma sin mirar el
  tiempo». No es el objetivo del proyecto ni el del atleta en general:
  es el de ese día, ese gesto, esa sesión. **Definición HML.**
- **Por qué importa:** es el criterio contra el que se lee cada métrica.
  El mismo resultado es un éxito con un objetivo y un fracaso con
  otro. Sin objetivo declarado, no hay lectura puntual posible: solo
  descripción.
- **Cómo se conforma:** por una frase declarada antes de mirar ningún
  número y registrada junto a la ficha de contexto. Si no se declaró,
  se reporta «sin objetivo declarado» y la skill
  `lectura_contextual_hml` solo describe, no califica éxito o fracaso
  y no escribe recomendaciones que dependan del objetivo. El objetivo
  no se deduce después, mirando los números: eso sería leer al revés.

## Realidad física / contexto

- **Qué significa:** las condiciones reales en las que se ejecuta el
  movimiento: superficie y su fricción, carga real, fatiga acumulada,
  momento de la sesión y antropometría del atleta. **Decisión HML —
  no es cita de libro:** analizar en el contexto real (superficie,
  carga, fatiga) y no en laboratorio ideal es el principio del proyecto
  (Punto 1).
- **Por qué importa:** una técnica medida en laboratorio ideal no dice
  cómo se mueve ese atleta en su gimnasio, en la estación 5, ya
  cansado. Ignorar el contexto es medir otro movimiento.
- **Cómo se conforma:** se registra junto al video, antes del análisis:
  qué superficie, qué carga, qué repetición de la sesión, qué
  fatiga. Si un dato de contexto falta, se reporta "sin dato" y el
  análisis lo tiene en cuenta: no se finge que el contexto era ideal.

## Vista atleta vs vista coach

- **Qué significa:** el mismo análisis, presentado en dos niveles. La
  vista atleta muestra solo lo accionable y simplificado: qué cambiar
  y cómo se ve corregido. La vista coach muestra el análisis completo:
  métricas, intervalos, matrices y focos rojos. **Decisión HML — no es
  cita de libro:** presentar el mismo análisis en dos niveles
  (accionable para el atleta, completo para el coach) es una decisión
  de presentación del proyecto.
- **Por qué importa:** el atleta no necesita ver tanto y el coach sí
  necesita verlo todo. Darle al atleta el análisis completo es
  ruido; darle al coach solo el resumen es quitarle su herramienta.
- **Cómo se conforma:** el análisis completo es uno solo; las dos
  vistas son dos formas de presentarlo. La vista atleta nunca
  inventa simplificaciones que contradigan el análisis completo.

## Velocidad y aceleración lineal

- **Qué significa:** la velocidad lineal es el cambio de posición en el
  tiempo; la aceleración lineal es el cambio de velocidad en el
  tiempo. Rapidez (*speed*) es escalar: distancia recorrida dividida
  entre el tiempo, sin dirección. Velocidad (*velocity*) es vectorial:
  desplazamiento (de la posición inicial a la final, en línea recta)
  dividido entre el tiempo, con magnitud y dirección. Aceleración
  también es vectorial y puede ser positiva o negativa según el sentido
  declarado como positivo. Se distingue la cantidad media (entre dos
  instantes) de la instantánea (en un instante).
- **Por qué importa:** son las dos primeras derivadas de la posición y,
  por tanto, lo primero que se obtiene del video después de las
  posiciones. Casi todas las métricas de ritmo y de cambio de ritmo
  dependen de ellas, y su fiabilidad depende del filtrado previo.
- **Cómo se conforma:** a partir de la serie temporal de posiciones
  filtradas, derivando respecto al tiempo: velocidad como primera
  derivada de la posición, aceleración como primera derivada de la
  velocidad (segunda de la posición). Se expresan con sus unidades
  (longitud/tiempo para la velocidad; longitud/tiempo² para la
  aceleración), su sistema de referencia y si son medias o
  instantáneas. Sin sistema de referencia declarado, no significan
  nada.
- Fuente: Hall, 2012, cap. 10, «Speed and Velocity», p. 322,
  «Acceleration», pp. 326–329, y «Average and Instantaneous
  Quantities», p. 329; Tözeren, 2000, cap. 2, sec. 2.4, pp. 40–42
  (v = dr/dt; a = dv/dt).

## Velocidad y aceleración angular

- **Qué significa:** la velocidad angular es el cambio de posición
  angular en el tiempo; la aceleración angular es el cambio de
  velocidad angular en el tiempo. La rapidez angular es escalar
  (distancia angular recorrida entre tiempo); la velocidad angular es
  vectorial (desplazamiento angular entre tiempo, con sentido de giro:
  horario o antihorario, positivo o negativo). Se distingue el ángulo
  relativo (rotación de un segmento respecto al adyacente, es decir, el
  ángulo articular) del ángulo absoluto (orientación de un segmento
  respecto a una referencia fija).
- **Por qué importa:** los ángulos articulares y sus velocidades son el
  núcleo del análisis de la cadena: dicen qué tan rápido gira cada
  articulación y, a través del Jacobiano, a qué velocidad se mueve el
  extremo de la cadena. La aceleración angular es, además, el paso
  previo a cualquier análisis de momentos y torques en fases
  posteriores.
- **Cómo se conforma:** a partir de la serie temporal de ángulos
  articulares (relativos) o de orientaciones de segmento (absolutos),
  derivando respecto al tiempo: velocidad angular como primera
  derivada del ángulo, aceleración angular como primera derivada de
  la velocidad angular. Se expresan con sus unidades (grados/s o
  radianes/s para la velocidad; grados/s² o radianes/s² para la
  aceleración), indicando si el ángulo es relativo o absoluto y en qué
  plano se mide. Las relaciones entre magnitudes lineales y angulares
  (desplazamiento, velocidad y aceleración) se aplican por segmento,
  con su distancia al eje de rotación.
- Fuente: Hall, 2012, cap. 11, «Measuring Angles» (relativos frente a
  absolutos), p. 356, «Angular Speed and Velocity», pp. 363–365,
  «Angular Acceleration», p. 368, y «Relationships Between Linear and
  Angular Motion», pp. 370–372; Tözeren, 2000, cap. 4, sec. 4.3,
  pp. 88–91 (velocidad angular como derivada del ángulo de rotación).

## Cinemática 2D y planos anatómicos

- **Qué significa:** la cinemática 2D estudia el movimiento proyectado
  en un solo plano. Los tres planos anatómicos de referencia son el
  sagital o anteroposterior (divide el cuerpo en izquierda y derecha;
  en él ocurren los movimientos adelante/atrás, como flexión y
  extensión), el frontal o coronal (divide el cuerpo en delante y
  detrás; en él ocurren los movimientos laterales) y el transverso u
  horizontal (divide el cuerpo en arriba y abajo; en él ocurren las
  rotaciones horizontales). Los tres planos se cortan en el centro de
  masa del cuerpo. Cada plano tiene un eje de rotación perpendicular a
  él: mediolateral (sagital), anteroposterior (frontal) y longitudinal
  (transverso).
- **Por qué importa:** el plano declara qué se está mirando y qué se
  está ignorando. Un ángulo medido en el plano sagital no dice nada de
  lo que pasa en el frontal; mezclar planos es mezclar medidas. El
  análisis 2D inicial de HML trabaja en el plano sagital, y eso hay
  que declararlo en cada análisis.
- **Cómo se conforma:** se declara el plano de análisis (en el MVP, el
  sagital, con cámara en plano lateral) y se describen los movimientos
  según la terminología de ese plano. La mayoría de los movimientos
  humanos no son estrictamente planos: los planos sirven para describir
  el componente dominante del movimiento, no para afirmar que todo el
  movimiento ocurre en un plano.
- Fuente: Hall, 2012, cap. 2, «Anatomical Reference Planes» y
  «Anatomical Reference Axes», pp. 34–35, y «Joint Movement
  Terminology», pp. 37–40.

## Lectura del panel: ritmo, fatiga, cadena y rango

- **Ritmo y técnica:** tiempo por repetición y su variación; técnica se
  respeta si ángulos e inclinaciones se mantienen repetición a repetición.
- **Fatiga por segmento:** caída de velocidad angular, ROM o potencia de
  una articulación entre primeras y últimas repeticiones.
- **Efecto en cadena:** cuando una articulación pierde rango o velocidad,
  otra compensa; se lee en el orden temporal de las gráficas.
- **Rango de movimiento:** ROM articular por repetición y su tendencia.
- **Mejora:** máximo tres recomendaciones, causa antes que efecto,
  sin intervalos inventados; sin dato, «sin dato».
