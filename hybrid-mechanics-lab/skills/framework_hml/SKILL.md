# Skill: framework_hml

Razonar cualquier análisis de movimiento de Hybrid Mechanics Lab a partir
del vocabulario común del framework, sin inventar datos.

Fuente de verdad: `hybrid-mechanics-lab/GLOSARIO-FRAMEWORK-HML.md`.
Regla común: el glosario explica qué significa cada valor, su importancia
y cómo se conforma; esta skill razona y pondera en base al glosario. Sin
dato, se reporta "sin dato", nunca se inventa.

## Para qué sirve

Antes de analizar un movimiento concreto, esta skill comprueba que el
análisis habla el mismo idioma que el resto del proyecto: que el
movimiento está acotado, que la cadena está declarada, que cada métrica
tiene definición exacta y que cada recomendación tiene su foco rojo de
origen. Si algo de eso falta, el análisis no avanza: se pide el dato o se
reporta "sin dato".

## Procedimiento

1. Leer la definición del movimiento: inicio y fin observables, atleta,
   contexto real (superficie, carga, momento de la sesión, fatiga). Si
   falta el contexto, reportar "sin dato" en contexto y tenerlo en
   cuenta al interpretar: no fingir que era ideal.
2. Comprobar que la cadena cinemática está declarada: raíz, segmentos,
   articulaciones. Si no está declarada, no calcular ángulos: pedir
   la cadena (ver skill `cadena_hml`).
3. Comprobar que cada métrica tiene definición exacta: qué se mide, en
   qué instante o ventana, con qué unidades y con qué sistema de
   referencia. Una métrica sin definición exacta no se usa ni se
   compara.
4. Comprobar que cada métrica tiene su intervalo personalizado para ese
   atleta. Sin intervalo personalizado no hay foco rojo: un valor sin
   intervalo es solo un número, no una señal.
5. Comprobar que cada recomendación tiene su foco rojo de origen. Una
   recomendación sin foco rojo no se escribe.
6. Comprobar las dos vistas: la vista atleta solo lleva lo accionable y
   simplificado; la vista coach lleva el análisis completo. La vista
   atleta nunca contradice el análisis completo.

## Ejemplos

- Un análisis trae un ángulo de rodilla sin decir en qué instante se
  midió ni con qué referencia: no se usa. Se pide la definición
  exacta de la métrica.
- Un análisis trae una métrica fuera de un intervalo genérico de
  internet: no es un foco rojo. El intervalo tiene que ser
  personalizado para ese atleta; sin él, se reporta "sin intervalo
  personalizado" y no se recomienda nada desde ahí.
- Un análisis propone tres correcciones a la vez: se prioriza. Solo
  quedan las que el atleta puede atender a la vez; las demás quedan
  pendientes, no se borran.

## Lo que no se hace

- No inventar intervalos, ángulos ideales ni valores de referencia.
- No usar la métrica de un movimiento para juzgar otro movimiento.
- No presentar la vista atleta como si fuera todo el análisis, ni la
  vista coach como si fuera para el atleta.
- No dar por cerrado un análisis al que le falta el contexto real.

## Criterios de ponderación

Cuando dos comprobaciones chocan, decide en este orden; no se decide por
intuición (de la entrada Foco rojo, `GLOSARIO-FRAMEWORK-HML.md`, y de las
entradas nuevas Repetición, Observación y Sin dato):

1. **Definición antes que número.** Una métrica sin definición exacta
   (qué se mide, en qué instante o ventana, con qué operación se resume,
   con qué unidades y con qué sistema de referencia) no se usa ni se
   compara, aunque su valor parezca claro. Primero se pide la
   definición; si no llega, la métrica queda «sin dato» en definición.
2. **Intervalo antes que foco rojo.** Sin intervalo personalizado
   calculado para ese atleta y ese movimiento no hay foco rojo, solo un
   número. Un valor fuera de un intervalo genérico no es candidato a
   nada.
3. **Repetición antes que recomendación.** Un foco rojo candidato se
   confirma solo si aparece en al menos dos repeticiones medibles y en
   el mismo sentido (mismo lado del intervalo). Con una sola repetición
   medible, o con repeticiones en sentidos opuestos, no se confirma: se
   anota como observación.
4. **Objetivo antes que prioridad.** Entre focos rojos confirmados, va
   primero el que toca el objetivo declarado de la sesión; después, la
   causa antes que el efecto en la cadena (lo proximal antes que lo
   distal); después, el que se repite en más repeticiones. Máximo tres
   recomendaciones por análisis, preferiblemente una o dos; las demás
   quedan pendientes por escrito.
5. **Contexto antes que corrección.** Si el contexto real contradice la
   lectura (por ejemplo, el valor fuera de intervalo aparece solo en la
   última repetición, con el atleta ya fatigado), el candidato baja a
   observación aunque se repita en dos repeticiones. La fatiga no es una
   excusa automática: tiene que estar registrada en la ficha de contexto
   para contar.

**Decisión HML, a validar en el Punto 6:** estos criterios de
confirmación y prioridad (2 repeticiones, tope de 3, objetivo > causa >
frecuencia) son decisiones del proyecto, no citas de libro ni verdades
biomecánicas.

## Qué hacer cuando falta un dato

| Dato que falta | Se reporta | Se detiene | Sigue |
|---|---|---|---|
| Contexto real (superficie, carga, momento, fatiga) | «sin dato» en contexto, con el campo que falta | La lectura puntual y cualquier recomendación que dependa de ese campo | La descripción de lo medido y el cálculo de ángulos y métricas |
| Cadena no declarada (raíz, segmentos o grados) | «sin cadena declarada» | Todo cálculo de ángulos y todo lo que cuelga de él | Nada del análisis: se pide la cadena (skill `cadena_hml`) |
| Definición exacta de una métrica | «sin definición exacta» en esa métrica | El uso y la comparación de esa métrica | Las demás métricas que sí tienen definición exacta |
| Intervalo personalizado | «sin intervalo personalizado» en esa métrica | El foco rojo y la recomendación desde esa métrica | El valor medido, como número descriptivo, sin calificarlo |
| Objetivo de la sesión | «sin objetivo declarado» | Cualquier juicio de éxito o fracaso y cualquier recomendación que dependa del objetivo | La lectura descriptiva (qué se midió, en qué contexto) |
| Foco rojo de origen de una recomendación | «sin origen» | Esa recomendación: no se escribe | Las recomendaciones que sí tienen origen |

## Ejemplos (añadidos)

- **Correcto.** Un análisis trae el ángulo de rodilla fuera de su
  intervalo en la repetición 2 y en la repetición 3, en el mismo sentido,
  con el objetivo de la sesión declarado y la ficha de contexto completa.
  Se confirma el foco rojo y se escribe una recomendación con su origen.
  Es correcto porque cumple los criterios 2, 3 y 4.
- **Incorrecto.** Un análisis trae el mismo ángulo fuera de intervalo en
  una sola repetición medible (las demás son «sin dato» por oclusión) y
  propone corregirlo. Es incorrecto: con una sola repetición medible no
  se confirma nada; se anota como observación y se espera a la
  re-grabación.
- **Correcto.** Un análisis trae dos focos rojos confirmados, uno sobre el
  objetivo de la sesión y otro no, y solo escribe la recomendación del
  primero, dejando el segundo pendiente por escrito. Es correcto: el
  objetivo manda en la prioridad y el tope es tres, no «todos los que
  salgan».
- **Incorrecto.** Un análisis trae una métrica sin intervalo personalizado
  pero la compara con un intervalo genérico de internet y la marca como
  foco rojo. Es incorrecto: sin intervalo personalizado no hay foco rojo;
  el valor queda como número descriptivo y se reporta «sin intervalo
  personalizado».
