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

## Paso 3 — Calculadora matricial (calcular)

- **Qué entra:** las posiciones filtradas y la cadena cinemática
  declarada para ese movimiento (raíz, segmentos, articulaciones).
- **Qué sale:** ángulos articulares, velocidades y aceleraciones en el
  tiempo, calculados con matrices de rotación, transformaciones
  homogéneas y Jacobiano (Craig, 2005, caps. 2, 3 y 5).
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
  o ventana, con qué unidades y con qué referencia. Una métrica sin
  definición exacta no se usa.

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
  Nunca más recomendaciones de las que el atleta puede atender a la
  vez.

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
- **Cómo se conforma:** se repiten los pasos 1 a 5 con el nuevo video
  y se comparan las métricas antes y después, con lectura puntual:
  el éxito depende del objetivo de ese momento (a veces es ir más
  rápido, a veces es salir con menos fatiga). El contraste con las
  métricas del reloj, cuando lo amerite, se hace aquí.
