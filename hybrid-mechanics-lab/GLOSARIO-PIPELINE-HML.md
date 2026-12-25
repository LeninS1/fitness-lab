# Glosario — Pipeline (Hybrid Mechanics Lab)

Para qué sirve este glosario: describir el recorrido completo de un
análisis, de principio a fin, en un solo lugar. Cada paso tiene una
entrada, una salida y un software responsable. Si un paso no tiene salida
clara, el siguiente no puede empezar. El pipeline es el mismo para
cualquier movimiento; lo que cambia por movimiento son las métricas y los
intervalos (Punto 6), no los pasos.

Regla común: cada paso guarda su salida antes de pasar al siguiente, para
que cualquier resultado se pueda revisar hacia atrás. Sin dato, se reporta
"sin dato", nunca se inventa. Nada se finge para que el pipeline "avance".

**Decisión HML:** el pipeline en 7 pasos y el software asignado a cada
paso son decisiones del proyecto, no citas de libro.

## Paso 1 — Video (grabar)

- **Qué entra:** el atleta, el gesto y su contexto real (superficie,
  carga, momento de la sesión, fatiga).
- **Qué sale:** un archivo de video y una ficha de contexto con esos
  datos.
- **Qué software:** la cámara del teléfono. No hay cálculo aquí.
- **Por qué importa:** todo el análisis depende de este video. Un video
  mal grabado no se arregla con matemáticas: si el cuerpo no se ve
  completo, los puntos no existen.
- **Cómo se hace bien:** cámara fija (trípode o apoyo, nunca en la
  mano), cuerpo completo visible durante todo el gesto, buena luz,
  plano lateral para el análisis 2D inicial. La ficha de contexto se
  llena en el momento, no de memoria después.

## Ficha de contexto

- **Qué significa:** el registro escrito que acompaña a cada video, con
  los datos reales de esa grabación: atleta, gesto, fecha, superficie
  y su fricción si se conoce, carga real, momento de la sesión (qué
  repetición de la sesión es), fatiga declarada por el atleta y
  objetivo de la sesión. **Definición HML.**
- **Por qué importa:** es la única fuente del contexto real. Sin ficha,
  el análisis no sabe en qué condiciones se hizo el gesto y tiene que
  fingir que eran ideales — lo que el proyecto prohíbe.
- **Cómo se conforma:** se llena en el momento de grabar, no de memoria
  después. Cada campo que no se conoce se escribe «sin dato» con su
  causa. Una ficha llenada después, de memoria, se marca como tal
  («llenada a posteriori») y el análisis la trata como menos fiable:
  lo que dependa de un dato a posteriori no se convierte en
  recomendación, solo en observación.

## Paso 2 — Análisis cinemático (leer el video)

- **Qué entra:** el archivo de video.
- **Qué sale:** las posiciones de las articulaciones en cada cuadro,
  guardadas como tabla (CSV): cuadro, tiempo, articulación, x, y,
  visibilidad.
- **Qué software:** Python, con OpenCV para leer el video y MediaPipe
  Pose para detectar los puntos del cuerpo. Ver
  `scripts/leer_video.py`.
- **Por qué importa:** es el paso que convierte imágenes en números.
  Aquí se decide qué se ve y qué no se ve: un punto con baja
  visibilidad es "sin dato", no un punto inventado.
- **Cómo se conforma:** se lee el video cuadro por cuadro y en cada
  cuadro se detectan los puntos. Después se filtran las posiciones
  para quitar el ruido, porque derivar posiciones con ruido amplifica
  el error en velocidad y aceleración. El filtrado se registra: qué
  filtro y con qué parámetros, para que sea repetible.

## Ruido

- **Qué significa:** la variación pequeña y rápida de una posición
  detectada entre cuadros consecutivos que no corresponde a un
  movimiento real del atleta, sino a la imprecisión de la detección en
  el video (cambio de luz, borrosidad, oclusión parcial, resolución).
  **Definición HML.**
- **Por qué importa:** es el error que el filtrado tiene que quitar y
  que la derivación numérica amplifica. Un análisis que no distingue
  ruido de gesto no puede decir si una velocidad alta es real o es
  artefacto.
- **Cómo se conforma:** se observa como saltos cuadro a cuadro que no
  siguen la trayectoria suave del gesto. No se mide con un número
  único en el Punto 2; se controla por dos vías: la visibilidad del
  punto y el filtrado registrado. Si un tramo tiene mucho ruido y baja
  visibilidad, ese tramo es «sin dato», no se «limpia» inventando
  posiciones.

## Filtrado y suavizado de datos cinemáticos

- **Qué significa:** filtrar es limpiar las posiciones medidas cuadro a
  cuadro antes de derivarlas. Las posiciones que salen del video
  siempre tienen ruido, y al derivar para obtener velocidad y
  aceleración ese ruido se amplifica: un error pequeño en posición se
  convierte en un error grande en velocidad y aún mayor en
  aceleración. Suavizar (ajustar una curva a los datos) reduce ese
  ruido antes de derivar.
- **Por qué importa:** sin filtrado, las velocidades y aceleraciones
  calculadas reflejan el ruido de la detección tanto como el
  movimiento real, y las métricas que dependen de ellas no son
  fiables. El filtrado no es un detalle cosmético: forma parte del
  análisis y condiciona todo lo que viene después.
- **Cómo se conforma:** se elige un método de suavizado o ajuste de
  curva y sus parámetros antes de derivar, y se registra por escrito
  qué filtro se usó y con qué parámetros, para que el cálculo sea
  repetible. Un filtro demasiado fuerte borra movimiento real; uno
  demasiado débil deja pasar el ruido. Winter 4.ª ed. §3.4 sí trata
  Butterworth pasa-bajas; la frecuencia de corte concreta para
  MediaPipe/HYROX no la da ningún libro: es decisión HML declarada
  por análisis (ver GLOSARIO-CINETICA-HML).
- Fuente: Winter, 2009, 4.ª ed. completa verificada, cap. 3,
  §3.4 «Processing of Raw Kinematic Data», pp. 64-74 (ruido, problemas
  al calcular velocidades/aceleraciones, suavizado y comparación de
  técnicas; incluye Butterworth en §3.4.4-3.4.5). Las páginas 52-60
  citadas antes eran del índice de la 5.ª ed. y quedan sustituidas.
  En Hall y en Tözeren no se encontró tratamiento del filtrado de
  datos cinemáticos.

## Derivación numérica

- **Qué significa:** calcular la velocidad como el cambio de posición
  entre cuadros dividido por el tiempo entre cuadros, y la aceleración
  como el cambio de velocidad entre cuadros dividido por ese mismo
  tiempo. La velocidad y la aceleración no se miden directamente en el
  video: se calculan desde las posiciones. **Definición HML.**
- **Por qué importa:** sin el tiempo entre cuadros no hay velocidad,
  solo desplazamiento. Por eso la derivación depende de la frecuencia
  de muestreo y del filtrado: derivar posiciones sin filtrar amplifica
  el ruido y produce velocidades y aceleraciones falsas.
- **Cómo se conforma:** por las posiciones filtradas, por el tiempo de
  cada cuadro y por el método de derivación declarado (por ejemplo,
  diferencia entre cuadros consecutivos). Se deriva siempre después de
  filtrar, nunca antes. El método concreto se fija en el Punto 3 con
  el primer video real; lo que queda fijado aquí es el orden:
  posiciones → filtrado → derivación, sin saltos.

## Visibilidad

- **Qué significa:** el número de 0 a 1 que MediaPipe asigna a cada
  punto detectado en cada cuadro, como confianza de que ese punto está
  realmente ahí y no tapado o fuera de plano. 1 es totalmente visible;
  0 es no detectado. **Definición HML, sobre el valor que arroja
  MediaPipe Pose.**
- **Por qué importa:** es la única señal que dice, cuadro a cuadro, si
  una posición existe o hay que reportarla como «sin dato». Sin umbral
  declarado, «baja visibilidad» lo decide cada uno y dos análisis del
  mismo video dan resultados distintos.
- **Cómo se conforma:** por el valor que arroja MediaPipe en la columna
  `visibilidad` de la CSV y por un umbral declarado por escrito en
  cada análisis. Por debajo del umbral, la posición se reporta «sin
  dato» (x, y vacíos) y no se usa para derivar ni para calcular
  ángulos. El umbral vigente es el del script (`VISIBILIDAD_MINIMA =
  0.5` en `scripts/leer_video.py`); si se cambia, se cambia en el
  script y en esta entrada a la vez, y se anota en el análisis. Nunca
  se rellena un punto por debajo del umbral con el valor del cuadro
  anterior ni con una interpolación silenciosa.

## Oclusión

- **Qué significa:** que un punto del cuerpo no se ve en el video en un
  tramo, porque algo lo tapa (el implemento, otro segmento del cuerpo,
  otra persona) o porque sale del plano de la cámara. **Definición
  HML.**
- **Por qué importa:** es la causa más frecuente de «sin dato» en el
  Paso 2. Una oclusión no es un error del atleta ni un cero: es un
  tramo no medido. Confundirla con una posición real produce ángulos
  inventados.
- **Cómo se conforma:** por su causa (qué tapa qué), su tramo (de qué
  cuadro a qué cuadro) y los puntos afectados. Se anota en el análisis:
  «tramo [cuadros] sin dato en [puntos] por oclusión de [causa]». Las
  métricas que dependen de esos puntos en ese tramo quedan «sin dato»;
  las demás métricas siguen. No se rellena la oclusión con posiciones
  estimadas.

## Calibración / escala

- **Qué significa:** el paso que convierte las posiciones del video (en
  píxeles o en unidades normalizadas de la cámara) a longitudes reales
  (en metros), usando una longitud conocida que aparece en el video,
  por ejemplo la estatura del atleta o una marca de longitud conocida
  colocada en el suelo. **Definición HML.**
- **Por qué importa:** sin calibración, una «longitud de paso» o una
  velocidad en el video no tienen unidades reales y no se pueden
  comparar entre videos grabados a distinta distancia. Con
  calibración, sí. Es la diferencia entre describir el gesto en la
  pantalla y medirlo en el suelo.
- **Cómo se conforma:** por la longitud de referencia usada, su valor
  real en metros y el factor de escala que resulta (metros por píxel o
  por unidad normalizada), registrado por escrito en cada análisis. Si
  no hay longitud de referencia en el video, las métricas de longitud
  y de velocidad lineal se reportan «sin dato» en metros; los ángulos,
  que no necesitan escala, sí se pueden calcular. La calibración
  vigente es la tibia medida; la distancia de cámara (2-6 m) sirve de
  escala aproximada y de contraste. Ver Control de Calidad en
  PROTOCOLO-GRABACION-HML.md. Sin ninguna, no hay metros.

## Convención común de ángulos (Panel y Análisis Vectorial)

- **Qué significa:** las dos páginas dan el mismo número para la misma
  postura (Decisión HML, 24 Dic 2026).
- **Flexión articular:** 0° es la articulación extendida. Rodilla, cadera
  y codo suben al flexionarse; hombro es + en flexión y − en extensión;
  tobillo es + en dorsiflexión. Se obtiene restando las inclinaciones θ de
  los dos segmentos, no del ángulo interno, que no distingue flexión de
  extensión.
- **Inclinación θ:** contra la vertical, + hacia el frente del atleta.
- **Fuerzas:** Análisis Vectorial es cuasiestático. El Panel añade la
  aceleración del cuerpo: por eso el momento de un gesto con velocidad
  puede diferir entre las dos páginas, y sin inercia coinciden.
- **Límite:** con piernas alternadas, el video de perfil no dice cuánto
  carga cada una; el Panel lo deja «sin dato».

## Frecuencia de muestreo / fps

- **Qué significa:** el número de cuadros por segundo (fps) con el que
  se grabó el video y, por tanto, el número de posiciones que hay por
  segundo para cada articulación. El tiempo entre dos cuadros
  consecutivos es 1 / fps segundos. **Definición HML.**
- **Por qué importa:** es el denominador de la derivación numérica: sin
  fps no hay velocidad ni aceleración, y dos videos con distinto fps
  no dan series temporales comparables aunque midan el mismo gesto.
- **Cómo se conforma:** por el fps que registra la cámara al grabar, que
  queda guardado con el video y en la CSV (columna `tiempo_s`). Se
  registra en cada análisis: fps del video y tiempo entre cuadros. Si
  el fps no se conoce, el tiempo de cada cuadro es «sin dato» y no se
  derivan velocidades ni aceleraciones.

## Paso 3 — Calculadora matricial (calcular)

- **Qué entra:** las posiciones filtradas y la cadena cinemática
  declarada para ese movimiento (raíz, segmentos, articulaciones).
- **Qué sale:** ángulos articulares, velocidades y aceleraciones en el
  tiempo, calculados con matrices de rotación y transformaciones
  homogéneas y, para las velocidades, con el Jacobiano en su uso
  cinemático (Craig, 2005, caps. 2, 3, 4 y 5; las aceleraciones se
  tratan en el cap. 6). Los ángulos a partir de posiciones son
  cinemática inversa (Craig, 2005, cap. 4). El uso del Jacobiano para
  fuerzas y torques no se hace en este paso: pertenece a una fase
  posterior.
- **Qué software:** MATLAB para el prototipo y la validación (es su
  fuerte: álgebra matricial), Python para el producto (el mismo
  cálculo, ya validado, con NumPy). Ver
  `scripts/calcular_angulos.m`.
- **Por qué importa:** es el corazón matemático del proyecto. Aquí es
  donde el cuerpo se trata como mecanismo: vectores, matrices y
  cadenas, no opiniones.
- **Cómo se conforma:** se construye la cadena desde su raíz,
  multiplicando transformaciones homogéneas, y se derivan ángulos,
  velocidades y aceleraciones. Cada cálculo lleva su referencia
  (qué raíz, qué segmentos, qué sistema de referencia) para que
  otro lo pueda repetir.

## Paso 4 — Métricas (resumir)

- **Qué entra:** las series temporales de ángulos, velocidades y
  aceleraciones.
- **Qué sale:** una lista corta de métricas por movimiento, cada una
  con su definición exacta, sus unidades y su valor medido.
- **Qué software:** el mismo de la calculadora (MATLAB en prototipo,
  Python en producto).
- **Por qué importa:** una serie temporal completa no se puede leer de
  un vistazo. La métrica resume lo que importa de esa serie en un
  número comparable.
- **Cómo se conforma:** cada métrica se define en el Punto 6 por
  movimiento. Aquí solo queda la forma: qué se mide, en qué instante
  o ventana, con qué operación se resume la serie, con qué unidades y
  con qué referencia. Una métrica sin definición exacta no se usa.

## Paso 5 — Focos rojos y recomendaciones (interpretar)

- **Qué entra:** las métricas medidas, sus intervalos personalizados y
  el contexto real del gesto.
- **Qué sale:** una lista corta de focos rojos, cada uno con su
  recomendación: qué cambiar, en qué parte del gesto y cómo se ve
  corregido.
- **Qué software:** razonamiento con las skills `lectura_contextual_hml`
  y las de cada movimiento (Punto 6). No es un cálculo automático
  ciego: un valor fuera de intervalo se pondera antes de convertirse
  en recomendación.
- **Por qué importa:** es el paso que convierte números en acción. Sin
  él, el atleta recibe un informe que no sabe usar.
- **Cómo se conforma:** se compara cada métrica con su intervalo
  personalizado; lo que queda fuera es un foco rojo candidato; se
  revisa si se repite entre repeticiones y si tiene sentido con el
  contexto; solo entonces se escribe la recomendación, con su origen.
  Nunca más de tres recomendaciones por análisis (ver
  `GLOSARIO-FRAMEWORK-HML.md`, entrada Recomendación).

## Paso 6 — Simulación (mostrar el gesto corregido)

- **Qué entra:** la cadena del atleta, sus datos antropométricos y la
  recomendación (qué ángulo o qué posición debe cambiar).
- **Qué sale:** una animación del gesto corregido con el propio cuerpo
  del atleta: cómo debe verse la ejecución.
- **Qué software:** primero una simulación cinemática 2D (un esqueleto
  animado, actual vs corregido), hecha en Python. Después, si hace
  falta 3D con músculos y fuerzas, el software es OpenSim, no MATLAB
  (MATLAB con Simscape Multibody solo llega a simulaciones sencillas).
- **Por qué importa:** el atleta aprende viendo, no leyendo números.
  La simulación es la recomendación en imágenes.
- **Cómo se conforma:** se toma la cadena medida, se aplica el cambio
  recomendado a los ángulos y se anima el resultado. Es una
  simulación cinemática: muestra posiciones, no fuerzas. Las fuerzas
  y torques pertenecen a una fase posterior y no se fingen aquí.
  **Decisión HML:** empezar por una simulación cinemática 2D sin
  fuerzas es una decisión de alcance del MVP.

## Dos páginas, un recorrido (Lenin, 23 Dic 2026)

- **Panel de Análisis:** recibe el video y explica qué pasó, en cinemática
  y cinética. Ahí se elige el movimiento, el apoyo y la carga.
- **Análisis Vectorial:** recibe esa ejecución y la contrasta con la
  técnica ideal. No recibe videos.
- **Ida:** «Comparar con la ideal» pasa atleta, movimiento, carga, origen
  del peso y la repetición que se está viendo.
- **Vuelta:** «Enviar contraste al Panel» lo pone junto al veredicto. Solo
  se guarda en la hoja si se pide.
- **Eficacia:** recorrido de la articulación guía contra el de la ideal.
- **Eficiencia:** esfuerzo en el punto clave contra la ideal, con el mismo
  cuerpo y la misma carga: el mayor momento de las articulaciones que
  cargan más 10% de su suma. Decisión HML, no cita. Es estático.
- **Se leen juntas:** con menos recorrido cuesta menos, y eso no es mejor
  técnica.
- **Código:** `movimientos.js` (lista compartida) y `tecnica-real.js`.

## Solo la técnica ideal, sin video (24 Dic 2026)

- Análisis Vectorial abre en «Solo ideal» cuando no hay video; con video
  abre en «Ideal y real». El cambio es manual y no borra el video.
- En «Solo ideal» el movimiento va a su propio ritmo y las gráficas no
  mezclan la técnica real.
- Desde el Panel, «Ver ideal» abre el movimiento elegido con su
  carga. No necesita video.

## Técnica ideal contra técnica real (23 Dic 2026)

- **Qué significa:** en Análisis Vectorial, el panel ideal resuelve el
  movimiento elegido con las longitudes y capacidades del atleta; el
  panel real muestra la ejecución medida en su video.
- **Por qué importa:** los dos usan las mismas longitudes. Del video
  salen solo los ángulos y la altura del apoyo, así que la diferencia es
  de técnica y no de proporciones ni de cámara.
- **Cómo se conforma:** se comparan en la misma fase: inicio, punto clave
  y fin de cada repetición. La articulación guía es la de mayor recorrido
  en el ideal. Al reproducir manda el tiempo real del video.
- **«Ideal» aquí:** la postura de menor esfuerzo para las medidas, la
  capacidad y la carga de ese atleta, con el CM de cuerpo + carga lo más
  cerca posible del mediopié. No es una técnica única para todos (Bartlett,
  pp. 61-72). El objetivo (equilibrado, cadera, rodilla) se elige en
  «Técnica óptima». Cubre sentadillas, deadlift, sumo high pull, balón y dips;
  press, jalones, lagartija, desplante, bisagra y core siguen por
  geometría y el panel lo dice.
- **Si no alcanza:** cede primero el rango y lo muestra: «profundidad
  80%» o «sale 4 cm arriba del suelo».
- **Cadera–rodilla:** diagrama ángulo-ángulo (Bartlett, pp. 99-105).
  Compara la coordinación, no solo la postura en un instante.
- **Longitudes:** la medida del atleta manda. Si falta y hay estatura, se
  estima (Winter Fig. 4.1, p. 83) y se marca como estimada.
- **Límites:** plano sagital y un solo lado; no hay desplazamiento
  horizontal del pie; en gestos de varias fases (push jerk, clean) solo
  coinciden tres instantes. Lo que no se ve es «sin dato».
- **Código:** `lector-video.js` (lectura, compartida con el Panel) y
  `tecnica-real.js`; `tecnica-ideal.js` (menor esfuerzo);
  `cinetica-hml.js` (dinámica inversa del Panel).

## Paso 7 — Re-grabación (cerrar el loop)

- **Qué entra:** el atleta ejecutando el gesto después de atender las
  recomendaciones, en las mismas condiciones que la primera
  grabación (misma cámara, mismo plano, misma carga, mismo contexto).
- **Qué sale:** un nuevo video y un nuevo análisis, comparable con el
  anterior.
- **Qué software:** el mismo pipeline, desde el Paso 1.
- **Por qué importa:** sin re-grabación no se sabe si la recomendación
  funcionó. El análisis que no se comprueba es una hipótesis, no un
  resultado.
- **Cómo se conforma:** se repiten los pasos 1 a 6 con el nuevo video
  (incluida la simulación del gesto corregido con los nuevos ángulos)
  y se comparan las métricas antes y después, con lectura puntual:
  el éxito depende del objetivo de ese momento (a veces es ir más
  rápido, a veces es salir con menos fatiga). El contraste con las
  métricas del reloj, cuando lo amerite, se hace aquí.

## Señal: muestreo, filtrado y derivación (Robertson cap. 12; Oppenheim caps. 4, 5, 7)

- **Qué significa:** la posición de cada landmark es una señal en el
  tiempo con ruido de detección. Derivar amplifica el ruido: velocidad
  más que posición, aceleración mucho más.
- **Por qué importa:** sin filtrar, la aceleración del COM y todo lo
  cinético derivado es ruido disfrazado de newtons.
- **Cómo se conforma:** muestreo suficiente (Nyquist: más del doble de
  la frecuencia más rápida; por debajo hay aliasing y la frecuencia
  falsa no se puede deshacer), filtrado pasa-bajas antes de derivar,
  y derivación con el mismo criterio en todo el análisis.
- **Butterworth:** filtro pasa-bajas clásico de diseño por
  transformación bilineal (Oppenheim cap. 7). Su respuesta de fase
  introduce retardo; filtrar ida y vuelta (fase cero) evita desplazar
  eventos en el tiempo, a costa de duplicar el orden efectivo.
  Decisión HML — no es cita de libro: el tipo, orden y corte concretos
  del panel, que deben declararse en cada análisis y contrastarse con
  el gesto, no copiarse de otro deporte.
- **Continuidad circular:** al filtrar/transformar series finitas, los
  extremos se contaminan si el inicio y el fin no empalman
  (Robertson cap. 12). Los primeros y últimos cuadros se leen con
  cautela o se recortan declarando el recorte.
- **Errores frecuentes:** derivar sin filtrar, corte tan bajo que borra
  el impacto real, corte tan alto que deja el ruido, cambiar el corte
  entre sesiones y comparar, reportar aceleración pico de un solo cuadro.

## Técnica ideal en el Panel (24 Dic 2026)

«Reproducir ideal» mueve la técnica ideal en el Panel y llena las mismas gráficas, sin video. Análisis Vectorial, abierto oculto, calcula los cuadros (`ciclo-ideal.js`); el Panel les aplica las mismas fórmulas que a un video, con filtro fijo de 6 Hz.

- El video analizado se guarda aparte y regresa con «Cerrar ideal». La ideal no genera veredicto ni se guarda en la hoja.
- Sin momentos ni fuerzas (decisión HML): gestos rápidos, trineos y cables, y cuando la fuerza en el apoyo sale de 0.3 a 2.5 veces el peso. En esos casos quedan ángulos, velocidades y centro de masa.
- Si el equilibrio sale del apoyo en más de 5 % del gesto, se avisa que los momentos son aproximados.

## Video de frente (24 Dic 2026)

- **Vista del video**: Automática la reconoce por el ancho de hombros; se puede fijar. De frente se miden los dos lados y no se intercambian.
- El Panel cambia sus 11 gráficas, lecturas, Control de Calidad y veredicto a los de frente. «Reproducir ideal» con la vista de frente llena las mismas gráficas.
- «Comparar con la ideal» abre Análisis Vectorial en «Frente», empareja cada repetición con la ideal por su punto clave y regresa el contraste al Panel.
- La unidad sale del eslabón que mejor se ve de frente contra la medida del atleta. Sin medidas ni distancia hay ángulos, pero no centímetros ni momentos.
- El video de perfil y el de frente son dos grabaciones: se leen juntos, no se funden en un solo 3D.
- Prueba: la ideal convertida en video simulado y vuelta a medir da la misma ideal (menos de 2° sin ruido).

## Quién hace qué: Panel y Análisis Vectorial (24 Dic 2026, idea de Lenin)

Regla: **el Panel mide; Análisis Vectorial decide la técnica ideal y compara.** Ningún número del video se calcula en los dos lados.

| Proceso | Dónde | El otro |
|---|---|---|
| Leer el video, filtrar, Control de Calidad | Panel | No recibe videos |
| Contar repeticiones | Panel, con el patrón del movimiento elegido | Las recibe |
| Ángulos, velocidades, N·m, potencia, trabajo, peso en cada lado | Panel | Solo muestra cuánto se apartan de la ideal |
| Diferencias entre lados y cambios en la serie | Panel | No los repite |
| Gráficas, también las de la técnica ideal | Panel | Solo ideal contra real y coordinación |
| Técnica ideal, medidas, objetivo, optimización | Análisis Vectorial | La pide y la reproduce |
| Contraste y qué corregir | Análisis Vectorial | Lo recibe junto al veredicto |

**Se repite a propósito**, para que cada página funcione sola: código del atleta, movimiento, carga y dónde nace. Lo elegido en una abre igual en la otra.

**Conteo:** antes cada página contaba por su cuenta. En la prueba con 3 repeticiones el Panel daba 5 en snatch, 2 en deadlift y 0 en dips. Sin movimiento elegido se cuentan los fondos de cadera, rodilla o codo.
