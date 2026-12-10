# Glosario — Sets (Fitness Lab HYROX)

Variable **Sets**: la cantidad de series (sets) que se hacen de un
ejercicio. Es un número, nada más.

## Regla de Lenin (9 Dic 2026) — en SETS solo va el número

En el bloque de **SETS únicamente va el número de sets, nunca
nada más**. No va el tempo, no va la colocación, no va la carga,
no va el descanso, no va el RPE, no va texto.

- `3` en Bench Press 3x6: tres sets.
- `4` en Knee Push Ups 4x6: cuatro sets.
- `3` en el Superset del lunes de Marc: el 3x es la cantidad de
  sets y va en el bloque de Sets, **nunca en el título**
  (corrección 9 Dic 2026: el título es solo «Superset»).

## Qué es un set y qué no es

- Un set es **un grupo de repeticiones seguidas** del mismo
  ejercicio, con un descanso después (si el bloque lleva descanso).
  Termina el set, descansas lo que marca el bloque, empieza el
  siguiente set.
- `3x12` son 3 sets de 12 repeticiones cada uno. El primer número
  es sets, el segundo es reps. No se leen al revés.
- Un set no es un minuto, no es una ronda, no es un bloque: en un
  EMOM, cada minuto es un minuto, no un set; en un FOR TIME con
  «4 SETS», cada set es una ronda completa del circuito, y eso se
  escribe así en el formato, no como sets de un ejercicio.
- Hacer 1 set de algo no es «no llevar sets»: es llevar **1 set**.
  La Prueba es 1 set, un solo esfuerzo (ver abajo).

## Cuándo lleva sets un bloque y cuándo no

| Bloque | ¿Lleva SETS? | Cómo se ve |
|---|---|---|
| Principal | **Sí** | El número del esquema (`3` en Bench Press 3x6) |
| Accesorios | **Sí** | El número del esquema (`3` en Chest Fly 3x12) |
| Superset (dentro de Accesorios) | **Sí** | El 3x va en Sets, nunca en el título (`3`, título «Superset») |
| Movilidad | **Sí** | El número del esquema (`4` en Knee Push Ups 4x6) |
| Skill | **Sí, o «1 bloque»** | El esquema si es por repeticiones (`4x6`); «1 bloque» si es práctica por tiempo (handstand hold 10–15 min) |
| Calentamiento | **Sí** | El número por movimiento (`2` en `2x10`, `2x30s`) |
| Workout — EMOM | **No como stat** | El formato es por minuto; el stat es Formato, no Sets |
| Workout — AMRAP | **No, salvo que se indiquen varios sets de AMRAP** | Un AMRAP es un solo bloque continuo: sin sets y sin descanso. Si el entrenador prescribe varios sets de AMRAP (ej. «3 sets de AMRAP 5 min»), cada set es un AMRAP completo, y eso se escribe en el formato, no como sets de un ejercicio |
| Workout — FOR TIME | **No como stat, salvo el formato** | «FOR TIME 4 SETS / CAP 20»: los 4 sets son rondas del circuito y van en el formato, no en el stat Sets de un ejercicio |
| Prueba | **Sí: 1** | **1 set, un solo esfuerzo, sin descanso.** La Prueba 1 Km Run es un solo intento medido; no hay segundo set ni descanso entre sets |
| Base Aeróbica | **No** | Trabajo continuo: lleva «1 bloque» en Formato y Duración (`20 min`), no sets |

## El caso AMRAP, en detalle

Un AMRAP es, por definición, trabajo continuo durante un tiempo
fijo: tantas rondas/reps como puedas en ese tiempo. Por eso **no
lleva sets ni descanso**: no hay series que separar ni pausas que
marcar. La tarjeta de un AMRAP no muestra ningún stat de Sets ni
de Descanso, ni siquiera un guion.

La única excepción es que el entrenador prescriba **varios sets
de AMRAP**: por ejemplo, «3 sets de AMRAP 5 min». Ahí cada set es
un AMRAP completo de 5 min, con su descanso entre sets (el que
marque el entrenador, nunca inventado). Eso se escribe en el
formato del workout, no como sets de un ejercicio suelto, y la
tarjeta lo muestra como formato, no como «3x» de un movimiento.

Ejemplo real: AMRAP 15 min de Temo, martes 8 Dic 2026 (Devil
Press 10-8-6-4-2 @70 lb, Burpees over the DB 10-8-6-4-2): un solo
AMRAP, sin sets y sin descansos.

## La Prueba es 1 set

Una Prueba (ej. Prueba 1 Km Run @Corredora mecánica, Temo, jueves
10 Dic 2026) es **1 set, un solo esfuerzo, sin descanso**. No hay
segundo intento en la misma sesión, no hay descanso entre sets
porque no hay sets que separar. Su stat es Formato («1 bloque» /
«1 esfuerzo») y Duración (el tiempo medido), y su score va a la
hoja de Scores del atleta. Si el entrenador quisiera dos intentos,
lo prescribiría como dos pruebas separadas, no como 2 sets de una.

## Cómo se escribe en Sheets

- En el Volumen (columna H), el esquema va pegado al ejercicio:
  `Bench Press 3x6`, `Chest Fly 3x12`, `Knee Push Ups 4x6 (5X1X)
  @Sobre Paralelas/KB`, `Superset 3x: Bar dips 8, Bench dips 12`.
  El parser separa el número antes de la `x` (sets) del número
  después (reps).
- En un workout, los sets no se escriben como `3x` de un
  ejercicio: se escriben en el formato (`EMOM 20 min`,
  `AMRAP 15 min`, `FOR TIME 4 SETS / CAP 20`).
- Si el entrenador solo dio reps sin sets, se asume el esquema
  del día y se confirma con él; nunca se inventa el número de
  sets.

## Qué nunca hacer con sets

- Nunca poner el 3x en el título: el título es el nombre del
  ejercicio («Superset», «Bench Press»), los sets van en su stat.
- Nunca poner tempo, colocación, carga, descanso ni RPE en el
  stat SETS.
- Nunca inventar sets en un AMRAP de un solo bloque ni en una
  Prueba: son 1 esfuerzo continuo, no series.
- Nunca convertir minutos en sets: «20 min» de EMOM o de Base
  Aeróbica no son 20 sets.
- Nunca inventar sets si Sheets no los trae: sin dato, se reporta
  «sin dato», nunca se rellena con un número que nadie prescribió.
