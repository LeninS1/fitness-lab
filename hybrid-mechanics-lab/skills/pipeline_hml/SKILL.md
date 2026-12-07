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
   punto con baja visibilidad es "sin dato", no se rellena.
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
7. **Re-grabación:** repetir los pasos 1 a 5 con el nuevo video, en las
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
