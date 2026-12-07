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
