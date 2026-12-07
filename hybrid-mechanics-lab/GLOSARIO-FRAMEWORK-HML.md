# Glosario — Framework general (Hybrid Mechanics Lab)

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

Fuentes: John J. Craig, *Introduction to Robotics: Mechanics and Control*,
3.ª ed., Pearson, 2005, caps. 2, 3 y 5 (descripciones espaciales,
cinemática de manipuladores y Jacobiano). David A. Winter y cols.,
*Biomechanics and Motor Control of Human Movement*, 5.ª ed., Wiley, 2023,
cap. 4 (masa de segmento y centro de masa). Susan Hall, *Basic
Biomechanics*, 6.ª ed., como apoyo didáctico. Los archivos están en
Drive, carpeta BIBLIOGRAFÍA.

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

## Análisis cinemático

- **Qué significa:** estudiar el movimiento sin preguntarse por las
  fuerzas que lo causan. Solo posición, velocidad y aceleración en el
  tiempo (Craig, 2005, cap. 3: "la cinemática es la ciencia del
  movimiento que trata el movimiento sin tener en cuenta las fuerzas
  que lo causan").
- **Por qué importa:** es el primer paso del pipeline y el único que el
  video puede dar directamente. Todo lo que venga después (métricas,
  recomendaciones) se apoya en que este paso esté bien hecho.
- **Cómo se conforma:** a partir de las posiciones de las articulaciones
  en cada cuadro del video, se derivan velocidades y aceleraciones.
  Si las posiciones tienen ruido, la derivación lo amplifica; por eso
  el filtrado forma parte del análisis y no es un detalle.

## Cadena cinemática

- **Qué significa:** el cuerpo modelado como una serie de segmentos
  rígidos unidos por articulaciones. Cada articulación aporta uno o
  más grados de libertad y la posición de un extremo depende de todas
  las articulaciones anteriores (Craig, 2005, cap. 3: un manipulador
  es, en general, una cadena cinemática abierta).
- **Por qué importa:** es lo que permite pasar de "dónde está la mano
  o el pie" a "qué ángulo tiene cada articulación", y al revés. Sin
  cadena no hay cálculo matricial, solo puntos sueltos.
- **Cómo se conforma:** se define una raíz (ver
  `GLOSARIO-CADENA-HML.md`), una lista ordenada de segmentos y las
  articulaciones que los unen. La cadena concreta de cada movimiento
  se define en el Punto 6.

## Segmento

- **Qué significa:** una parte rígida del cuerpo entre dos
  articulaciones: muslo, pierna, pie, tronco, brazo, antebrazo, mano.
  Se trata como rígido aunque en la realidad se deforma un poco; esa
  es una simplificación declarada del modelo, no un error escondido.
- **Por qué importa:** es la unidad de longitud y de masa del modelo.
  Su longitud y su masa (relativa al cuerpo) son datos antropométricos
  del atleta, no valores genéricos.
- **Cómo se conforma:** por sus dos articulaciones extremas y por sus
  datos antropométricos medidos o estimados desde tablas publicadas
  (Winter y cols., 2023, cap. 4, secciones 4.1.3 y 4.1.4: masa de
  segmento y centro de masa de un sistema multisegmento). Si no se
  tiene el dato del atleta, se reporta "sin dato", nunca se inventa.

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

## Matriz de rotación

- **Qué significa:** una matriz que describe la orientación de un
  sistema de referencia respecto a otro: cuánto está girado un
  segmento respecto al anterior (Craig, 2005, cap. 2).
- **Por qué importa:** es la pieza básica de la calculadora matricial.
  Con matrices de rotación se encadena la cadena completa y se pasa
  de ángulos articulares a posición del extremo, y al revés.
- **Cómo se conforma:** es una matriz ortonormal: sus columnas son
  vectores unitarios perpendiculares entre sí y su inversa es su
  transpuesta. Esa propiedad se usa para comprobar que un cálculo no
  se ha roto: si la matriz deja de ser ortonormal, algo falló.

## Transformación homogénea

- **Qué significa:** una matriz que junta en una sola operación la
  rotación y la traslación entre dos sistemas de referencia (Craig,
  2005, cap. 2).
- **Por qué importa:** es la forma compacta de recorrer la cadena:
  multiplicando transformaciones homogéneas se llega de la raíz al
  extremo en un solo cálculo, y se puede invertir el recorrido.
- **Cómo se conforma:** una matriz 4x4 formada por una matriz de
  rotación 3x3, un vector de posición 3x1 y una fila final fija
  [0 0 0 1]. La fila final no es un dato, es la convención que hace
  que la multiplicación funcione.

## Jacobiano

- **Qué significa:** una matriz que relaciona las velocidades
  articulares (qué tan rápido gira cada articulación) con la
  velocidad del extremo de la cadena, y también las fuerzas del
  extremo con los torques articulares (Craig, 2005, cap. 5: "el
  Jacobiano especifica un mapeo de velocidades en el espacio
  articular a velocidades en el espacio cartesiano").
- **Por qué importa:** es el puente entre lo que se mide (ángulos y
  sus velocidades) y lo que interesa para el rendimiento (a qué
  velocidad se mueve el cuerpo o el implemento, y con qué torque
  trabaja cada articulación).
- **Cómo se conforma:** se construye a partir de la geometría de la
  cadena en esa postura concreta. Cambia con la postura: no hay un
  Jacobiano único por movimiento, hay uno por cada instante. Su uso
  para fuerzas y torques pertenece a una fase posterior al MVP
  cinemático; aquí se define para no confundirlo después.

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
  instante o en qué ventana, con qué unidades y con qué sistema de
  referencia), por el cálculo que la produce y por su intervalo
  personalizado. Una métrica sin definición exacta no se puede
  repetir ni discutir. Las métricas concretas de cada movimiento se
  definen en el Punto 6.

## Intervalo personalizado

- **Qué significa:** el rango de valores aceptables de una métrica
  para *ese* atleta, calculado desde su antropometría y su contexto,
  no un rango universal para todos.
- **Por qué importa:** es el corazón del principio del proyecto: no
  hay técnica ideal única. Un mismo valor puede ser correcto para un
  atleta alto y un foco rojo para una atleta baja.
- **Cómo se conforma:** se calcula por movimiento y por atleta en el
  Punto 6, a partir de sus longitudes de segmento, su masa y su
  contexto. Aquí no se fija ningún intervalo numérico: hacerlo ahora
  sería inventar.

## Foco rojo

- **Qué significa:** una métrica cuyo valor queda fuera de su
  intervalo personalizado en ese movimiento, en ese momento. No es un
  juicio sobre el atleta, es una señal de que ahí hay algo que mirar.
- **Por qué importa:** es lo que convierte un informe de números en
  una lista corta de prioridades. Sin focos rojos, el atleta recibe
  demasiada información y no actúa.
- **Cómo se conforma:** por la comparación de la métrica medida con su
  intervalo personalizado. Un solo valor fuera no basta para una
  recomendación: hay que ver si se repite entre repeticiones y si
  tiene sentido con el contexto. Esa ponderación la hace la skill
  `lectura_contextual_hml`.

## Recomendación

- **Qué significa:** una corrección concreta y accionable que sale de
  un foco rojo: qué cambiar, en qué parte del gesto y cómo se ve
  corregido.
- **Por qué importa:** es el producto que recibe el atleta. Un análisis
  sin recomendación es solo un informe; una recomendación sin foco
  rojo que la sostenga es solo una opinión.
- **Cómo se conforma:** por el foco rojo que la origina, por el cambio
  propuesto y por la simulación del gesto corregido. Cada
  recomendación lleva su origen: sin origen, no se escribe. Nunca
  más de unas pocas recomendaciones por análisis: las que el atleta
  puede atender a la vez.

## Lectura puntual / contextual

- **Qué significa:** interpretar una métrica según el objetivo de ese
  momento, no con un criterio rígido y único. La misma métrica puede
  leerse bien o mal según lo que se buscaba en esa sesión.
- **Por qué importa:** porque el éxito no siempre es ir más rápido o
  cargar más. A veces el éxito es hacer lo mismo saliendo de la
  estación con menos fatiga, y eso solo se ve si se lee el contexto.
- **Cómo se conforma:** por el objetivo declarado de la sesión, por el
  contexto real y, cuando lo amerite, por el contraste con las
  métricas del reloj. La regla completa vive en la skill
  `lectura_contextual_hml`.

## Realidad física / contexto

- **Qué significa:** las condiciones reales en las que se ejecuta el
  movimiento: superficie y su fricción, carga real, fatiga acumulada,
  momento de la sesión y antropometría del atleta.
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
  métricas, intervalos, matrices y focos rojos.
- **Por qué importa:** el atleta no necesita ver tanto y el coach sí
  necesita verlo todo. Darle al atleta el análisis completo es
  ruido; darle al coach solo el resumen es quitarle su herramienta.
- **Cómo se conforma:** el análisis completo es uno solo; las dos
  vistas son dos formas de presentarlo. La vista atleta nunca
  inventa simplificaciones que contradigan el análisis completo.
