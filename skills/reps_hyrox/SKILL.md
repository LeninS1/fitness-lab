# Skill: reps_hyrox

Razonar las repeticiones (REPS) de un bloque de entrenamiento
Fitness Lab HYROX a partir de su texto, sin inventar datos.

Fuente de verdad: `GLOSARIO-REPS.md` (repo) /
`~/workspace/hyrox-training/GLOSARIO-REPS.md`.
Compatible con `sets_hyrox` y `descanso_hyrox`: primero se razona
el esquema completo (`NxM`), y las reps son el segundo número;
el tempo, la colocación y la carga nunca van en REPS.

## Regla de Lenin (9 Dic 2026)

En el bloque de **REPS únicamente va la cantidad de
repeticiones, nunca nada más**. Lo máximo que puede haber es una
barra diagonal con un valor que indica repeticiones **por
costado**, porque es un ejercicio unilateral (ej. `10-12/10-12`,
`12/lado`). Fuera de eso, nada más.

## Procedimiento

1. Leer el texto del bloque: título, volumen, objetivo,
   indicaciones. Buscar el esquema `NxM`: el número después de
   la `x` son las reps.
2. Si el ejercicio es unilateral (por lado, por costado, con
   `/lado` o con barra), las reps llevan la barra:
   `10-12/10-12`, `12/lado`.
3. Si el ejercicio trae tempo (`5X1X`) o colocación
   (`@Sobre Paralelas/KB`), **no** van en REPS: van en la
   instrucción del movimiento, debajo del nombre. Ejemplo real:
   Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB → REPS `6`;
   la instrucción dice la bajada en 5 s, la subida explosiva,
   la pausa de 1 s arriba y las manos sobre paralelas o KB.
4. Si el bloque es por tiempo (plancha, handstand hold, Bike
   Erg), no lleva reps: lleva Duración.
5. Si el bloque es un workout, las reps no van en un stat: van
   en la lista por renglón (EMOM Min 1 / Min 2, escalera de
   AMRAP, lista de FOR TIME).
6. Si el bloque es una Prueba, no lleva reps: es 1 esfuerzo y
   se mide el tiempo o la marca.
7. Si Sheets no trae reps, no inventar: dejar «sin dato» y
   reportar al entrenador. Excepción: si el entrenador solo dio
   reps sin sets, se asume el esquema del día y se confirma con
   él.

## Ejemplos

- **Bench Press 3x6** (Lenin, lunes, principal): REPS `6`.
- **Chest Fly 3x12** (Lenin, lunes, accesorio): REPS `12`.
- **Seated Straight Leg Over Kettlebell 3x10-12/10-12**
  (Temo, lunes): REPS `10-12/10-12`, por costado.
- **Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB** (Temo,
  jueves, movilidad): REPS `6`. El tempo y la colocación van
  en la instrucción, no en REPS.
- **Superset 3x: Bar dips 8, Bench dips 12** (Marc, lunes):
  REPS `8 / 12`, dos cantidades, una por movimiento, con
  viñetas debajo.
- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb**
  (Temo, lunes, workout): sin stat REPS; «max reps» va en la
  lista, en el renglón del Min 1.
- **Prueba 1 Km Run @Corredora mecánica** (Temo, jueves):
  sin REPS; se mide el tiempo.

## Lo que no se hace

- No poner tempo, colocación, carga, descanso ni RPE en REPS.
- No convertir una duración en reps («20 min» no son 20 reps).
- No inventar reps si Sheets no las trae.
- No contar como reps un movimiento que es por tiempo.
