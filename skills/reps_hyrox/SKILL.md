# Skill: reps_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-REPS.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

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
`12/12`). Fuera de eso, nada más. Unilateral siempre `n/n`
(Lenin, 14 Dic 2026): `4x12/12 Patada de glúteo en polea` =
4 sets de 12 por lado, REPS en tarjeta `12/12`; supersede
`3x12/lado`, ya no se escribe `/lado`. Y el esquema `nxn` se
escribe **al inicio del texto del ejercicio, antes del nombre**
(Lenin, 14 Dic 2026): `4x12 Chest Fly`, nunca `Chest Fly 4x12`,
en Sheets, listados y web/app; el stat REPS sigue solo con el
número (`12`). Peso `@` después del nombre; tempo y colocación
en la instrucción.

## Procedimiento

1. Leer el texto del bloque: título, volumen, objetivo,
   indicaciones. Buscar el esquema `NxM` **al inicio del texto
   del ejercicio** (`4x12 Chest Fly`): el número después de la
   `x` son las reps. Fila vieja con el esquema después del
   nombre se lee igual y al reescribirse pasa al inicio.
2. Si el ejercicio es unilateral (por lado o por costado), las
   reps van siempre en forma `n/n`: `12/12`, `10-12/10-12`.
   Fila vieja con `/lado` se lee igual y al reescribirse pasa
   a `n/n` sin perder la dosis (`3x12/lado` → `3x12/12`).
3. Si el ejercicio trae tempo (`(X3X1)`, obligatorio donde
   aplique; Lenin, 14 Dic 2026) o colocación
   (`@Sobre Paralelas/KB`), **no** van en REPS: el tempo va
   entre paréntesis tras el nombre en la prescripción
   (`4x3 Push Press (X3X1)` → REPS `3`) y la instrucción debajo
   del nombre lo deletrea en palabras. 4 posiciones: excéntrica
   / pausa abajo (fondo) / concéntrica / pausa arriba; número =
   segundos, `X` = lo más rápido posible con control. Ejemplo
   real: 4x6 Knee Push Ups (50X1) @Sobre Paralelas/KB → REPS
   `6`; la instrucción dice la bajada en 5 s, sin pausa abajo,
   la subida explosiva, la pausa de 1 s arriba y las manos
   sobre paralelas o KB. (Se escribió `(5X1X)` el 9 Dic, antes
   del estándar; misma ejecución.)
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

- **3x6 Bench Press** (Lenin, lunes, principal): REPS `6`.
- **3x12 Chest Fly** (Lenin, lunes, accesorio): REPS `12`.
- **4x12/12 Patada de glúteo en polea**: REPS `12/12`,
  12 por lado. Nunca `4x12/lado`.
- **3x10-12/10-12 Seated Straight Leg Over Kettlebell**
  (Temo, lunes): REPS `10-12/10-12`, por costado.
- **4x3 Push Press (X3X1)** (potencia): REPS `3`. El tempo va
  tras el nombre y deletreado en la instrucción, no en REPS.
- **4x6 Knee Push Ups (50X1) @Sobre Paralelas/KB** (Temo,
  jueves, movilidad): REPS `6`. El tempo y la colocación van
  en la instrucción, no en REPS.
- **3x Superset: Bar dips 8, Bench dips 12** (Marc, lunes):
  REPS `8 / 12`, dos cantidades, una por movimiento, con
  viñetas debajo.
- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb**
  (Temo, lunes, workout): sin stat REPS; «max reps» va en la
  lista, en el renglón del Min 1.
- **Prueba 1 Km Run @Corredora mecánica** (Temo, jueves):
  sin REPS; se mide el tiempo.

## Lo que no se hace

- No poner el `nxn` después del nombre: va al inicio
  (`4x12 Chest Fly`, Lenin, 14 Dic 2026).
- No escribir `/lado` en unilateral: siempre `n/n`
  (`4x12/12 Patada de glúteo en polea`). Fila vieja con
  `/lado` se lee igual y se reescribe a `n/n`.
- No poner tempo, colocación, carga, descanso ni RPE en REPS.
- No convertir una duración en reps («20 min» no son 20 reps).
- No inventar reps si Sheets no las trae.
- No contar como reps un movimiento que es por tiempo.
