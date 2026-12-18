# Skill: sets_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-SETS.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Razonar los sets (series) de un bloque de entrenamiento Fitness
Lab HYROX a partir de su texto, sin inventar datos.

Fuente de verdad: `GLOSARIO-SETS.md` (repo) /
`~/workspace/hyrox-training/GLOSARIO-SETS.md`.
Compatible con `reps_hyrox` y `descanso_hyrox`: primero se razona
el esquema completo (`NxM`), y los sets son el primer número;
el tempo, la colocación y la carga nunca van en SETS.

## Regla de Lenin (9 Dic 2026)

En el bloque de **SETS únicamente va el número de sets, nunca
nada más**. Y el esquema `nxn` se escribe **al inicio del texto
del ejercicio, antes del nombre** (Lenin, 14 Dic 2026):
`4x12 Chest Fly`, nunca `Chest Fly 4x12`, en Sheets, listados
y web/app; el stat Sets de la tarjeta sigue solo con el número
(`4`). Esto supersede la parte del 9 Dic que decía que el `3x`
nunca iba en el título. Peso `@` después del nombre; tempo y
colocación en la instrucción. En unilateral, las reps del
esquema van siempre **`n/n`** (Lenin, 14 Dic 2026):
`4x12/12 Patada de glúteo en polea` = 4 sets de 12 por lado;
SETS solo `4`, REPS `12/12`. Supersede `3x12/lado`: ya no se
escribe `/lado`; fila vieja con `/lado` se lee y se reescribe
a `n/n` sin perder dosis.

## Procedimiento

1. Leer el texto del bloque: título, volumen, objetivo,
   indicaciones. Buscar el esquema `NxM` **al inicio del texto
   del ejercicio** (`4x12 Chest Fly`): el número antes de la
   `x` son los sets. Fila vieja con el esquema después del
   nombre se lee igual y al reescribirse pasa al inicio.
2. Si el bloque es un superset, el texto es «3x Superset» y el
   stat Sets lleva solo `3`.
3. Si el bloque es un workout por tiempo (EMOM, AMRAP, FOR
   TIME), no lleva stat Sets: el formato va en Formato/Duración.
   - **AMRAP: sin sets ni descanso**, salvo que el entrenador
     prescriba varios sets de AMRAP; ahí cada set es un AMRAP
     completo y se escribe en el formato, no como sets de un
     ejercicio.
   - **FOR TIME «4 SETS»**: las rondas van en el formato, no
     en el stat Sets de un ejercicio.
4. Si el bloque es una **Prueba, es 1 set**: un solo esfuerzo,
   sin descanso. No hay segundo set.
5. Si el bloque es Base Aeróbica, no lleva sets: lleva
   «1 bloque» en Formato y Duración.
6. Si el bloque es Skill por tiempo (handstand hold 10–15 min),
   lleva «1 bloque» en Formato, no sets numerados.
7. Si Sheets no trae sets, no inventar: dejar «sin dato» y
   reportar al entrenador. Excepción: si el entrenador solo dio
   reps sin sets, se asume el esquema del día y se confirma
   con él.

## Ejemplos

- **3x6 Bench Press** (Lenin, lunes, principal): SETS `3`.
- **3x12 Chest Fly** (Lenin, lunes, accesorio): SETS `3`.
- **4x12/12 Patada de glúteo en polea** (unilateral):
  SETS `4`, REPS `12/12` (12 por lado).
- **4x6 Knee Push Ups (5X1X)** (Temo, jueves, movilidad):
  SETS `4`.
- **3x Superset: Bar dips 8, Bench dips 12** (Marc, lunes):
  SETS `3`.
- **AMRAP 15 min** (Temo, martes): sin SETS y sin Descanso.
- **FOR TIME 4 SETS / CAP 20** (Temo, miércoles): los 4 sets
  son rondas del circuito, van en el formato.
- **Prueba 1 Km Run @Corredora mecánica** (Temo, jueves):
  SETS `1`, un solo esfuerzo, sin descanso.
- **Base Aeróbica 20 min Bike Erg @Zona 2** (Temo, jueves):
  sin SETS; «1 bloque» en Formato.

## Lo que no se hace

- No poner el `nxn` después del nombre: va al inicio
  (`4x12 Chest Fly`, Lenin, 14 Dic 2026), y en unilateral
  nunca `/lado`: siempre `n/n` (`4x12/12 ...`).
- No poner tempo, colocación, carga, descanso ni RPE en SETS.
- No inventar sets en un AMRAP de un solo bloque ni en una
  Prueba.
- No convertir minutos en sets («20 min» no son 20 sets).
- No inventar sets si Sheets no los trae.
