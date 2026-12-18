# Skill: lectura_contextual_hml

> Sin glosario homónimo a propósito: esta skill interpreta salidas de FRAMEWORK/CADENA/CINETICA/MUSCULO-POSICION y no define conceptos nuevos; si un concepto se repite, nace en su glosario dueño.

Interpretar las métricas de un análisis de Hybrid Mechanics Lab según el
objetivo del momento y el contexto real, y contrastarlas con las métricas
del reloj solo cuando lo amerite, sin inventar datos.

Fuente de verdad: `hybrid-mechanics-lab/GLOSARIO-FRAMEWORK-HML.md`
(lectura puntual / contextual, realidad física, métrica, foco rojo) y
`../GLOSARIO-METRICAS-RELOJ.md` (FitnessLab, fuera de esta carpeta) (qué
métricas arroja el reloj y cómo se leen). Regla común: el glosario explica qué significa cada
valor, su importancia y cómo se conforma; esta skill razona y pondera en
base al glosario. Sin dato, se reporta "sin dato", nunca se inventa.

## Para qué sirve

Evitar la lectura rígida: la misma métrica puede ser un éxito o un foco
rojo según lo que se buscaba en esa sesión. A veces el éxito es ir más
rápido; a veces es hacer lo mismo saliendo de la estación con menos
fatiga. Esta skill decide cómo se lee cada resultado, y cuándo vale la
pena mirar el reloj para contrastar.

## Procedimiento

1. Leer el objetivo declarado de la sesión antes de mirar ningún número.
   Sin objetivo declarado, no se puede decir si algo es éxito o no:
   se reporta "sin objetivo declarado" y se lee solo lo descriptivo.
2. Leer cada métrica frente a su intervalo personalizado. Lo que queda
   fuera es un foco rojo candidato, no una sentencia.
3. Ponderar el candidato: ¿se repite entre repeticiones? ¿tiene sentido
   con el contexto real (superficie, carga, fatiga, momento de la
   sesión)? Si es un valor aislado sin repetición ni sentido, no se
   convierte en recomendación.
4. Decidir si el contraste con el reloj lo amerita. Lo amerita solo en
   estos dos casos: (a) la pregunta es de costo o fatiga («¿salió con
   menos fatiga haciendo lo mismo?»); (b) la pregunta es de recuperación
   entre estaciones o entre sesiones. No lo amerita en ningún otro caso,
   y en particular no cuando la pregunta es solo de forma en una
   repetición aislada, ni cuando el objetivo de la sesión es solo de
   velocidad sin mención de fatiga. Si no encaja en (a) ni en (b), no se
   contrasta y se escribe «contraste con el reloj no ameritado: [motivo]».
5. Si lo amerita, contrastar solo con métricas que el reloj realmente
   arrojó ese día (FC, fatiga / Body Battery, recuperación /
   Readiness, según `../GLOSARIO-METRICAS-RELOJ.md`). Si el reloj no
   arrojó una métrica, reportar "sin dato" en esa métrica, nunca
   estimarla ni copiarla de otro día.
6. Escribir la lectura en una frase por foco rojo: qué se observó, en
   qué contexto, con qué objetivo, y qué se recomienda. La lectura
   puntual queda escrita: el mismo resultado, en otro contexto, se
   leería distinto, y eso se dice.

## Ejemplos

- Objetivo de la sesión: salir de la estación con menos fatiga haciendo
  el mismo tiempo. El tiempo no mejora, pero la FC al salir baja y la
  recuperación es mejor: es un éxito, no un fracaso. Se escribe así.
- Objetivo de la sesión: ir más rápido. El tiempo mejora pero la
  fatiga se dispara y la técnica se rompe al final: se reporta la
  mejora de tiempo y el costo, juntos, no solo el tiempo.
- Una métrica queda fuera de su intervalo en una sola repetición, sin
  repetirse y con el atleta ya fatigado al final de la sesión: no se
  convierte en recomendación. Se anota como observación, no como foco
  rojo confirmado: era un foco rojo candidato que no cumplió el criterio
  de confirmación.

## Lo que no se hace

- No leer ningún resultado con un criterio único y rígido.
- No afirmar éxito o fracaso sin conocer el objetivo de la sesión.
- No contrastar con el reloj por sistema: solo cuando la pregunta lo
  amerita.
- No inventar métricas del reloj que no se midieron ese día.
- No copiar el valor del reloj de otro día para completar el análisis.

## Criterios de ponderación

La ponderación de un foco rojo candidato se hace en este orden, y se
escribe en una frase por candidato para que se pueda revisar (de Foco
rojo y Observación, `GLOSARIO-FRAMEWORK-HML.md`; de Objetivo de sesión y
Repetición):

1. **¿Tiene objetivo?** Sin objetivo declarado no hay éxito ni fracaso:
   solo descripción. No se escribe ninguna recomendación que dependa del
   objetivo.
2. **¿Se repite?** El candidato se confirma solo si aparece en al menos
   dos repeticiones medibles y en el mismo sentido (mismo lado del
   intervalo). Con una sola repetición medible, o en sentidos opuestos,
   queda como observación, no como foco rojo confirmado.
3. **¿Tiene sentido con el contexto?** Se lee la ficha de contexto:
   superficie, carga, momento de la sesión y fatiga. Un candidato que
   aparece solo al final de la sesión, con fatiga registrada, y no
   aparece al principio, se lee como efecto de la fatiga y baja a
   observación, salvo que el objetivo de la sesión fuera precisamente
   medir bajo fatiga.
4. **¿Merece el reloj?** Solo en los dos casos cerrados del paso 4
   (costo/fatiga o recuperación entre estaciones). Fuera de ellos,
   «contraste con el reloj no ameritado: [motivo]».
5. **¿Cuánto pesa el reloj?** Si el contraste amerita, el reloj no decide
   solo: una métrica del reloj que mejora y una técnica que se rompe se
   reportan juntas, con su costo. El éxito es el balance, no un solo
   número. Si el reloj no arrojó una métrica ese día, esa métrica es
   «sin dato», nunca se copia de otro día.
6. **Prioridad entre confirmados.** Primero el que toca el objetivo de la
   sesión; después, la causa antes que el efecto en la cadena; después,
   el que se repite en más repeticiones. Máximo tres recomendaciones,
   preferiblemente una o dos.

## Qué hacer cuando falta un dato

| Dato que falta | Se reporta | Se detiene | Sigue |
|---|---|---|---|
| Objetivo de la sesión | «sin objetivo declarado» | Juicio de éxito/fracaso y recomendaciones dependientes del objetivo | Lectura descriptiva de cada métrica frente a su intervalo |
| Contexto (un campo de la ficha) | «sin dato» en ese campo | La ponderación que dependa de ese campo (no se puede decir «es por la fatiga» si la fatiga es «sin dato») | La ponderación por repetición, que no necesita contexto |
| Repeticiones medibles (solo 1, resto «sin dato») | «una sola repetición medible» | La confirmación del foco rojo | La anotación como observación, guardada para la re-grabación |
| Métrica del reloj de ese día | «sin dato» en esa métrica del reloj | El contraste con esa métrica | El contraste con las métricas del reloj que sí se arrojaron ese día, y la lectura de la técnica por sí sola |
| Intervalo personalizado | «sin intervalo personalizado» | El foco rojo desde esa métrica | La descripción del valor medido |

## Ejemplos (añadidos)

- **Correcto.** Objetivo: «salir con menos fatiga haciendo el mismo
  tiempo». El tiempo es el mismo, la FC al salir baja y la técnica se
  mantiene en las tres repeticiones medidas. Se escribe: «Éxito según el
  objetivo: mismo tiempo con menos costo». Es correcto porque el objetivo
  manda y el reloj se contrastó porque la pregunta era de fatiga.
- **Incorrecto.** El mismo objetivo, pero el tiempo mejora 5 s, la FC sube
  y la técnica se rompe en la última repetición, y el informe dice solo
  «mejora de tiempo». Es incorrecto: el éxito se lee contra el objetivo
  (menos fatiga), no contra el tiempo; la mejora con costo se reporta
  junta.
- **Correcto.** Una métrica queda fuera de intervalo en las repeticiones 1
  y 2, en el mismo sentido, al principio de la sesión, sin fatiga
  registrada. Se confirma el foco rojo y se recomienda. Es correcto: se
  repite, tiene sentido con el contexto (sin fatiga que lo explique) y no
  depende del reloj.
- **Incorrecto.** Una métrica queda fuera de intervalo en la repetición 1
  y dentro en las repeticiones 2 y 3, y el informe la convierte en
  recomendación «porque en la primera estaba mal». Es incorrecto: no
  cumple el criterio de repetición (una de tres, en un solo sentido
  aislado); es una observación, no un foco rojo confirmado.

## Lectura del panel (resumen y gráficas por variable)

1. Ritmo: tiempo por rep y variación; ¿se respeta la técnica?
2. Fatiga: qué articulación pierde velocidad, ROM o potencia primero.
3. Cadena: qué compensa después y en qué orden temporal.
4. ROM: rango por rep y tendencia entre primeras y últimas.
5. Cierre: máximo tres mejoras, causa antes que efecto, sin inventar
   intervalos; escala sin calibrar = cinética métrica «sin dato».

## Lectura con cadena y error (Hamill; Robertson caps. 7, 12–14)

1. Primero validez: protocolo, calibración, filtrado declarado. Si
   falla, la lectura baja a descriptiva y se dice por qué.
2. Ritmo y técnica: tiempo por rep y conservación de ángulos relativos.
3. Fatiga por segmento: qué articulación pierde ROM, velocidad angular
   o potencia primero entre primeras y últimas reps (Hamill caps. 5–7).
4. Efecto en cadena: en cadena cerrada, qué compensa después y en qué
   orden temporal; causa antes que efecto en la recomendación.
5. Coordinación (Robertson cap. 13) y forma de onda (cap. 14) quedan
   como capa futura: no se fingen con promedios simples.
6. Máximo tres mejoras, sin intervalos inventados, sin dato honesto.

## Brecha capacidad-uso

Al leer ROM, contrastar capacidad en reposo/prueba controlada contra uso
en el movimiento. Brecha grande y repetida = limitante o estrategia a
programar; brecha chica = articulación trabajando cerca de su capacidad.
Sin capacidad registrada, ROM en trabajo se describe, no se sentencia.
