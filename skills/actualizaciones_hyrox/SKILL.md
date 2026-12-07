# Skill: actualizaciones_hyrox

Razonar el bloque Actualizaciones de Fitness Lab HYROX a partir de los
resultados guardados, contrastando la misma prueba hoy frente a hace un
mes, sin inventar mejora.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-ACTUALIZACIONES.md`.
Variable Actualizaciones: contraste de un resultado guardado hoy contra el
resultado guardado de la misma prueba hace un mes. Nunca una comparación
entre pruebas distintas, nunca una mejora sin par comparable.

## Procedimiento

1. Leer los resultados guardados (Sheets es la fuente). Identificar qué
   pruebas tienen resultado registrado hoy.
2. Para cada prueba de hoy, buscar el resultado guardado de **la misma
   prueba, en el mismo formato**, de hace aproximadamente un mes.
   La identidad de la prueba la define su nombre y su formato: distancia,
   máquina, estado (fresco / prefatigado), número de series.
3. Verificar que el par sea comparable:
   - Misma prueba, mismo formato: sí se compara.
   - Fresco contra prefatigado, Row contra Ski, distancia distinta,
     formato distinto: no se compara.
   - Falta el dato de hoy o el de hace un mes: no se compara.
4. Contrastar con la regla de "mejor" según lo que mide la prueba:
   - Tiempo (carrera 1 km, Row/Ski 1,000 m): menos tiempo es mejor.
   - Reps o carga (max reps, carga `@`): más es mejor.
   - Distancia en tiempo fijo: más distancia es mejor.
5. Reportar la diferencia con magnitud y dirección (por ejemplo, "−15 seg",
   "+3 reps"), junto con los dos valores y sus fechas.
6. Si no hay par comparable, no inventar: reportar "sin dato" e indicar el
   motivo (falta el dato de hoy, falta el de hace un mes, formato distinto).
7. Si los dos resultados son iguales, reportar empate, no mejora.
8. Si el registro anterior no es de hace un mes exacto, indicar su fecha
   real; no fingir que es de hace un mes.

## Ejemplos

- **Test 1 km fresco, hoy 4:10, hace un mes 4:25**: misma prueba, mismo
  formato → **mejora de 15 seg**. Reporte: "1 km fresco: 4:10 hoy frente a
  4:25 hace un mes (−15 seg)".
- **Row 1,000 m, hoy 3:50, hace un mes 3:50**: misma prueba → **empate**.
  No se reporta mejora.
- **Test 1 km prefatigado hoy, pero hace un mes solo hay 1 km fresco**:
  pruebas distintas → **sin dato**. Motivo: no hay 1 km prefatigado
  anterior con el que comparar.
- **Ski 1,000 m hoy, sin registro anterior de Ski 1,000 m**: solo hay un
  dato → **sin dato**. Un solo registro no es progreso.
- **Row 1,000 m hoy frente a Ski 1,000 m hace un mes**: máquinas distintas
  → **sin dato**. Row solo se compara con Row.
- **Test 1 km fresco hoy 4:30, hace un mes 4:20**: misma prueba →
  **empeora 10 seg**. Se reporta tal cual, sin suavizarlo ni ocultarlo.

## Lo que no se hace

- No inventar mejora si no hay par comparable.
- No comparar fresco con prefatigado, ni Row con Ski, ni distancias
  o formatos distintos.
- No reconstruir un resultado de memoria ni de un mensaje: si no está
  guardado, no existe para el bloque.
- No reportar "mejoró" sin número: la diferencia lleva magnitud y
  dirección.
- No usar Actualizaciones para ajustar el programa del día: es
  información de progreso, no un ajuste de la sesión.
- No prometer mejora futura a partir de una mejora de hoy.
