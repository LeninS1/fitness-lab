# Skill: contraste_semanal_hyrox

Razonar los resultados de la semana de entrenamiento y contrastarlos
con lo esperado, para generar la inteligencia con la que se programa
la siguiente semana. Lenin, 14 Dic 2026.

Fuente de verdad: `GLOSARIO-CONTRASTE-SEMANAL.md` (repo).
Skills relacionadas, sin duplicar: `metricas_reloj_hyrox` (lectura
diaria del reloj), `checkin_hyrox` (go / ajuste / no-go del día),
`actualizaciones_hyrox` (misma prueba hoy vs hace un mes),
`toma_decisiones_hyrox` (opciones, recomendación y registro),
`protocolo_programacion_ciclo_hyrox` (estructura del bloque y
trayectoria origen→posición→destino), `bloques_hyrox` (estructura de
sesión), `poblacion_bloques_hyrox` (escribir la semana ya decidida en
Sheets). Antes de crear esta skill se buscó cobertura existente: el
contraste diario y el mensual existían, el semanal esperado vs
obtenido no; esta skill es esa capa y enlaza a las demás.

## Cuándo se activa

- Al programar una semana: declarar los objetivos esperados.
- Al cerrar una semana, antes de programar la siguiente.
- Cuando Lenin pide saber cómo va, si un avance es foco rojo, o si
  se sube o se recorta intensidad/volumen/carga.

No sustituye el ajuste del día (check-in) ni el test de cierre de
bloque (protocolo de ciclo): alimenta a ambos.

## Reglas

1. **Sin objetivo esperado declarado no hay contraste.** Se declara
   al programar, no se reconstruye después para que cuadre.
2. **Vacío = «sin dato».** Nunca inventar score, carga, tiempo ni
   métrica. Falta de registro no es entrenamiento saltado; se
   pregunta o queda «sin dato».
3. **Nunca la misma dosis sin progresión** y nunca programar la
   semana nueva ignorando la anterior. La dosis sale de la posición
   real en la trayectoria origen→posición→destino.
4. **Tendencia de 7 días manda**, no un día suelto: readiness, HRV,
   sueño, FC en reposo, rendimiento en sesión.
5. **Nunca dar la razón sin tenerla.** Si el contraste muestra que
   la dosis, el objetivo o la idea de Lenin no funciona, se dice con
   el dato y la alternativa. Asesor en jefe, no adulador.
6. **En la app solo lo esencial.** El contraste, sus razones y sus
   focos rojos viven en conversación y repo, nunca en la página.

## Procedimiento

### Al programar la semana, declarar lo esperado

Junto con las sesiones, registrar por familia: principal/accesorios
(sets × reps, carga o RPE, tempo), potencia (carga rápida RPE 7–8),
workout/estaciones (tiempo, reps unbroken, distancia, roxzone),
carrera por intención y superficie (Z2, Z3 alta/intervalos,
comprometida; pista, corredora mecánica o cinta), y objetivos del
reloj a mantener (readiness, HRV en baseline, sueño, FC en reposo,
Body Battery, carga aguda/ACWR, FC en Z2/Z3). Opcionales con su piso
de readiness declarado.

### Al cerrar la semana, contrastar

1. Leer datos reales: scores de la Sheet del atleta y métricas del
   reloj de la semana, con fuente y fecha. Lo que falte, «sin dato».
2. Tabla esperado vs obtenido, bloque por bloque y métrica por
   métrica. Marcar cada renglón: cumplido, superado, no cumplido por
   fatiga, no cumplido sin señal de fatiga, o sin dato.
3. Cruzar rendimiento con reloj: reps que caen + readiness/HRV mal
   es fatiga; reps que caen + reloj sano es técnica, carga u
   objetivo mal puesto. Discrepancia objetivo/subjetivo se reporta
   tal cual, no se promedia.
4. Ubicar cada objetivo en su trayectoria origen→posición→destino y
   calcular el avance real contra el avance esperado a la fecha.
   Avance frenado = foco rojo, con causa probable investigada antes
   de repetir la dosis. Ejemplo: 50→62 push press unbroken en un
   mes, cuando la trayectoria pedía ~80, es foco rojo.
5. Decidir el ajuste de la semana siguiente:
   - Cumplido y recuperación sana → progresar una variable: carga,
     volumen o velocidad, según trayectoria.
   - Superado → progresión mayor o salto de escalón de movimiento.
   - Readiness <50 dos días, HRV desbalanceada o reps en caída →
     recortar volumen/intensidad y decir cuánto y por qué.
   - Sin dato en lo clave → no subir; declarar objetivo y medir.
6. Presentar a Lenin: resumen esperado vs obtenido, qué se cumplió
   y qué no y por qué, opciones de ajuste con consecuencias y
   recomendación razonada con su porqué, vía `toma_decisiones_hyrox`.
7. Tras su aprobación, escribir la semana siguiente en la Sheet vía
   `poblacion_bloques_hyrox`, actualizada al estado físico actual
   del atleta. Sin aprobación, no se escribe.

## Ejemplo

Bloque 1 Lenin, semana 14–20 Dic 2026, reactivación tras muelas:
esperado RPE 6–7 sin fallo, Z2 lunes nasal, Z3 alta jueves
controlada con HRM 600, sábado control RPE 7 como punto de partida,
readiness sin caer bajo 50 dos días, opcionales solo sobre su piso
(>60 skill, >70 base aeróbica/Z2). El contraste de esa semana decide
si la semana 2 entra a volumen completo con el +20%, se mantiene en
reactivación o recorta. Detalle en el glosario.
