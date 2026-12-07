# Skill: pipeline_hml

Recorrer el pipeline de un análisis de Hybrid Mechanics Lab de principio
a fin, sin saltarse pasos ni inventar datos.

Fuente de verdad: `hybrid-mechanics-lab/GLOSARIO-PIPELINE-HML.md`.
Regla común: el glosario explica qué significa cada valor, su importancia
y cómo se conforma; esta skill razona y pondera en base al glosario. Sin
dato, se reporta "sin dato", nunca se inventa.

## Para qué sirve

Garantizar que ningún análisis llega a recomendaciones sin haber pasado
por todos los pasos: video, análisis cinemático, calculadora matricial,
métricas, focos rojos y recomendaciones, simulación y re-grabación. Cada
paso guarda su salida antes de pasar al siguiente, para que todo se pueda
revisar hacia atrás.

## Procedimiento

1. **Video:** comprobar que el video existe, que la cámara estaba fija,
   que el cuerpo se ve completo y que la ficha de contexto está llena
   (superficie, carga, momento de la sesión, fatiga). Si el cuerpo no
   se ve completo en algún tramo, ese tramo es "sin dato".
2. **Análisis cinemático:** correr `scripts/leer_video.py` y comprobar
   la tabla de salida: cuadros, tiempos y visibilidad por punto. Un
   punto con visibilidad por debajo del umbral declarado (vigente: 0.5)
   es "sin dato", no se rellena.
   Registrar el filtrado usado (qué filtro y con qué parámetros).
3. **Calculadora matricial:** comprobar que la cadena está declarada
   (ver skill `cadena_hml`) y calcular ángulos, velocidades y
   aceleraciones con las funciones de `scripts/calcular_angulos.m`
   (prototipo MATLAB) o su equivalente en Python. Cada cálculo lleva
   su referencia (raíz, segmentos, sistema de referencia).
4. **Métricas:** comprobar que cada métrica tiene definición exacta y
   su valor medido. Una métrica sin definición exacta no se usa.
5. **Focos rojos y recomendaciones:** comparar cada métrica con su
   intervalo personalizado (ver skill `lectura_contextual_hml`).
   Solo lo que queda fuera y se repite entre repeticiones y tiene
   sentido con el contexto se convierte en recomendación, con su
   origen. Nunca más recomendaciones de las que el atleta puede
   atender a la vez.
6. **Simulación:** generar la simulación cinemática 2D del gesto
   corregido (actual vs corregido) con la cadena y la antropometría
   del atleta. No fingir fuerzas ni torques en esta simulación: solo
   muestra posiciones.
7. **Re-grabación:** repetir los pasos 1 a 6 con el nuevo video, en las
   mismas condiciones, y comparar antes y después con lectura
   puntual (ver skill `lectura_contextual_hml`).

## Ejemplos

- El video tiene un tramo donde el implemento tapa las piernas: ese
  tramo queda "sin dato" en las métricas de pierna; las demás métricas
  siguen, y el informe dice qué tramo no se pudo medir.
- La calculadora da un ángulo, pero la cadena no estaba declarada: no
  se interpreta. Primero se declara la cadena y se vuelve a calcular.
- La re-grabación se hizo con otra carga y otra cámara: no es
  comparable con la primera. Se reporta así y no se afirma mejora.

## Lo que no se hace

- No saltarse pasos para llegar antes a las recomendaciones.
- No rellenar puntos no detectados en el video.
- No afirmar mejora sin re-grabación en las mismas condiciones.
- No simular fuerzas o torques en la simulación cinemática 2D.

## Criterios de ponderación — puertas de paso

Cada paso es una puerta: si no pasa, el siguiente no empieza con datos de
ese paso. No se «avanza para no perder el análisis» (de
`GLOSARIO-PIPELINE-HML.md` y de las entradas nuevas Visibilidad,
Oclusión, Calibración, Frecuencia de muestreo y Sin dato):

1. **Paso 1 → 2.** Sin video con cuerpo completo y ficha de contexto, no
   hay Paso 2. Un tramo sin cuerpo completo es «sin dato» en ese tramo,
   no se analiza con puntos inventados.
2. **Paso 2 → 3.** Sin tabla CSV con visibilidad por punto y sin filtrado
   registrado, no hay Paso 3. Un punto por debajo del umbral de
   visibilidad (vigente: 0.5) es «sin dato» y no entra al cálculo.
3. **Paso 3 → 4.** Sin cadena declarada y sin sistema de referencia
   declarado, no hay Paso 3 ni Paso 4. Sin fps conocido no hay
   velocidades ni aceleraciones; sin calibración no hay longitudes en
   metros, solo ángulos.
4. **Paso 4 → 5.** Sin definición exacta de la métrica (incluida la
   operación de resumen) y sin intervalo personalizado, no hay foco rojo
   desde esa métrica.
5. **Paso 5 → 6.** Sin recomendación con origen no hay simulación de esa
   recomendación. La simulación muestra posiciones, nunca fuerzas ni
   torques.
6. **Paso 7.** La re-grabación repite los pasos 1 a 6, en las mismas
   condiciones. Si cambia la carga, la cámara o el plano, no es
   comparable: se reporta así y no se afirma mejora.

## Qué hacer cuando falta un dato

| Paso y dato que falta | Se reporta | Se detiene | Sigue |
|---|---|---|---|
| Paso 1: cuerpo no completo en un tramo | «sin dato» en ese tramo, con causa (oclusión u otra) | Las métricas de ese tramo | Las métricas de los tramos visibles |
| Paso 1: ficha de contexto incompleta | «sin dato» en el campo que falta | La lectura puntual que dependa de ese campo | El cálculo y la descripción |
| Paso 2: punto por debajo del umbral de visibilidad | «sin dato» en ese punto y cuadro | La derivación y el ángulo que dependen de ese punto en ese cuadro | Los demás puntos y cuadros |
| Paso 2: filtrado no registrado | «sin filtrado registrado» | La derivación de velocidad y aceleración (no es repetible) | La lectura de posiciones y ángulos, si los hay |
| Paso 3: fps desconocido | «sin dato» en tiempo entre cuadros | Velocidades y aceleraciones | Ángulos (no necesitan fps) |
| Paso 3: sin calibración | «sin dato» en metros | Longitudes y velocidades lineales en metros | Ángulos y velocidades articulares en grados/s |
| Paso 5: intervalo sin calcular | «sin intervalo personalizado» | Foco rojo y recomendación desde esa métrica | El valor medido como descriptivo |
| Paso 7: condiciones distintas a la primera grabación | «no comparable: cambió [carga / cámara / plano]» | Cualquier afirmación de mejora | La descripción del segundo análisis por separado |

## Ejemplos (añadidos)

- **Correcto.** El video tiene fps desconocido porque se perdió el
  metadato. El análisis calcula ángulos y los informa, y reporta
  velocidades y aceleraciones como «sin dato» por falta de fps. Es
  correcto: lo que no necesita tiempo sigue; lo que lo necesita se
  detiene.
- **Incorrecto.** El mismo caso, pero el análisis estima el fps («seguro
  que eran 30») y calcula velocidades con ese valor. Es incorrecto: un
  fps estimado es un dato inventado; sin fps no hay velocidad.
- **Correcto.** La re-grabación se hizo con la misma carga y la misma
  cámara, pero con el trípode 20 cm más lejos. El informe lo anota,
  recalibra con la longitud de referencia y compara ángulos —que no
  dependen de la distancia— mientras marca las longitudes en metros como
  «recalibradas, verificar». Es correcto: dice qué cambió y qué sigue
  siendo comparable.
- **Incorrecto.** La simulación del gesto corregido muestra el esqueleto
  con una flecha de fuerza en la rodilla para «explicar el torque». Es
  incorrecto: la simulación cinemática 2D muestra posiciones, no fuerzas
  ni torques; la flecha inventa una dinámica que el Paso 6 no calcula.
