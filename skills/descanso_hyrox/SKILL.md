# Skill: descanso_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-DESCANSO.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Razonar el descanso deseado de un bloque de entrenamiento Fitness Lab
HYROX a partir de su texto, sin inventar datos.

Fuente de verdad: `GLOSARIO-DESCANSO.md` (repo) /
`~/workspace/hyrox-training/GLOSARIO-DESCANSO.md`.
Compatible con `intensidad_hyrox`: primero se razona la intensidad
1–10 del bloque, y el descanso se deduce de esa intensidad más la
capacidad física demandada. Variable Descanso: tiempo entre series
y tiempo entre ejercicios, por ejercicio. Nunca un solo valor por día.
Compatible con `reps_hyrox` y `sets_hyrox`: el descanso va en su
propio stat, nunca en REPS ni en SETS.

## Reglas de Lenin (9 Dic 2026) — no son valores aleatorios

- **Accesorios: 2 min SIEMPRE.** Series de 8–12 reps en
  hipertrofia: con 2 min se recupera lo suficiente para mantener
  el volumen y la técnica serie tras serie. La literatura sobre
  hipertrofia (Schoenfeld y colaboradores) muestra que descansos
  de 2–3 min permiten acumular más volumen total que descansos
  cortos, y ese volumen es el motor de la hipertrofia. Los
  descansos de 60–90 s son para estrés metabólico: suben la
  fatiga y bajan la carga que se puede mover.
- **Movilidad (bloque de técnica con tempo): 3 min.** Trabajo
  neural, no metabólico: la bajada lenta exige control del
  patrón, y 3 min permiten recuperar el sistema nervioso y
  mantener la calidad del patrón sin fatiga acumulada.
- **Prueba: sin descanso.** Es 1 set, un solo esfuerzo: no hay
  segundo set, no hay descanso.

## Cuándo lleva descanso un bloque y cuándo no

| Bloque | ¿Lleva Descanso? |
|---|---|
| Principal | Sí, 2–3 min (fuerza máxima 3–5 min) |
| Accesorios | Sí, **2 min SIEMPRE** |
| Superset | Sí, 2 min, en su propio stat |
| Movilidad (con tempo) | Sí, **3 min** |
| Movilidad suave (sin tempo) | Sí, 30–60 seg |
| Skill | No (práctica, sin pausa) |
| Calentamiento | No |
| Workout — EMOM | No (por minuto) |
| Workout — AMRAP | No (continuo; salvo varios sets de AMRAP, con el descanso que marque el entrenador) |
| Workout — FOR TIME | No (continuo) |
| Prueba | **No (1 set, sin descanso)** |
| Base Aeróbica | No (continuo, Zona 2) |

## Tabla resumida

- Fuerza máxima → 3–5 min entre series.
- Fuerza principal compuesto / potencia / velocidad → 2–3 min.
- Hipertrofia / accesorios → **2 min SIEMPRE** (regla Lenin 9 Dic 2026).
- Movilidad con tempo → **3 min** (regla Lenin 9 Dic 2026).
- Agilidad / técnica (sin tempo) → 60–90 seg.
- Resistencia / Z2 / movilidad suave → 30–60 seg o continuo.
- Test / Prueba / EMOM / AMRAP / FOR TIME → lo marca el formato,
  sin descanso extra; la Prueba no lleva descanso.

## Procedimiento

1. Leer el texto del bloque: título, volumen, objetivo, indicaciones,
   intensidad 1–10 si ya está razonada, RPE, reps y carga `@`.
2. Identificar el bloque (principal, accesorio, movilidad, skill,
   workout, prueba, base aeróbica) y la capacidad física demandada.
3. Buscar keywords en este orden de prioridad (la primera que aplique manda;
   si hay conflicto, manda la más específica del bloque):
   - Prueba / test / EMOM / AMRAP / FOR TIME / "por minuto" / "max reps" →
     el formato manda, sin descanso extra; la Prueba no lleva descanso.
   - Accesorio / hipertrofia / "3x8" / "3x12" / "3x15" / RPE 6–7 → **2 min
     SIEMPRE** (regla Lenin 9 Dic 2026).
   - Movilidad con tempo / "5X1X" / "Knee Push Ups" → **3 min**
     (regla Lenin 9 Dic 2026).
   - Principal compuesto / fuerza máxima / potencia / velocidad /
     "3x6" / "3x5" / "3x3" / RPE 8–9 → 2–3 min (3–5 min si es fuerza máxima).
   - Técnica / agilidad (sin tempo) → 60–90 seg.
   - Z2 / suave / movilidad suave / recuperación → 30–60 seg o continuo.
4. Ajustar por factores: intensidad 9–10 o carga cerca del máximo sube
   un nivel; objetivo metabólico o último ejercicio del día puede bajarlo
   (salvo accesorios: siempre 2 min).
5. Distinguir descanso entre series (el de la tarjeta) del descanso entre
   ejercicios (transición, 2 min por cambio de grupo muscular o material).
6. Si no hay ninguna keyword ni dato de descanso, no inventar: dejar
   "sin dato" y reportar al entrenador. Excepción: accesorios (2 min)
   y movilidad con tempo (3 min) tienen valor por defecto por regla
   de Lenin (9 Dic 2026), nunca 60–90 seg.
7. Si Sheets ya trae descanso escrito, ese es la fuente; la tabla sirve
   para verificar que es coherente con la capacidad y la intensidad.
   Un «descanso 2 min» escrito tras un ejercicio pertenece a ESE
   ejercicio: se pliega dentro de su tarjeta antes de repartir
   principal/accesorios, y si la fila trae un descanso del día en una
   sola duración («2 min»), ese valor rellena los ejercicios que sigan
   sin descanso. El 60–90 seg de la tabla solo aplica cuando Sheets no
   trae ningún descanso para ese ejercicio, nunca encima de un valor
   escrito (bug 9 Dic 2026: Strict Press y Pullover mostraban 60–90
   seg aunque Sheets decía 2 min).
8. Un superset NO es un workout: es un accesorio más (corrección 9 Dic
   2026, lunes de Marc Faucon). Su 3x va en Sets, sus reps como viñetas
   («8 Bar dips» / «12 Bench dips») y su descanso en su bloque Descanso.
9. El descanso prescrito no cambia con el check-in del atleta; el check-in
   decide el ajuste del día (recortar volumen o carga), no acortar el
   descanso del principal.

## Ejemplos

- **Bench Press 3x6** (Lenin, lunes, principal): compuesto, reps bajas,
  intensidad 7 → **2–3 min** entre series. Entre ejercicios, 2–3 min.
- **Back Squat 3x6** (Lenin, miércoles, principal): igual que Bench Press,
  compuesto, reps bajas → **2–3 min** entre series.
- **Chest Fly 3x12** (Lenin, lunes, accesorio): hipertrofia, 3x12,
  intensidad 5 → **2 min SIEMPRE** (regla Lenin 9 Dic 2026).
- **Knee Push Ups 4x6 (5X1X)** (Temo, jueves, movilidad): tempo lento,
  trabajo neural → **3 min** (regla Lenin 9 Dic 2026).
- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb, Min 2 200 m carrera**
  (Temo, lunes, workout): el formato manda → **por minuto, sin descanso
  extra**. La preparación del workout (5 min) va antes, no entre minutos.
- **AMRAP 15 min** (Temo, martes, workout): trabajo continuo → **sin
  descansos**, la tarjeta no muestra ningún stat de Descanso.
- **Prueba 1 Km Run @Corredora mecánica** (Temo, jueves): 1 set, un solo
  esfuerzo → **sin descanso**.
- **Base Aeróbica 20 min Bike Erg @Zona 2** (Temo, jueves): trabajo
  continuo → **sin descanso**.
- **Long Run comprometida + medio simulador 4x (1 km a ritmo de 1 km fresco)**
  (Lenin, sábado): carrera comprometida, intensidad 9 → **el formato del
  simulador manda**; entre estaciones, lo que marque el simulador, sin
  descanso extra inventado.
- **Movilidad 10-15 min** (domingo): movilidad suave, intensidad 2 →
  **30–60 seg** entre movimientos, o continuo.

## Lo que no se hace

- No inventar descanso si el bloque no trae keywords ni dato
  (salvo los valores por defecto de accesorios y movilidad con tempo).
- No poner un solo descanso para todo el día: principal 2–3 min,
  accesorios 2 min, movilidad 3 min y workout por minuto pueden
  convivir en el mismo día.
- No acortar el descanso del principal para "apretar" el tiempo; eso
  destruye el estímulo de fuerza.
- No bajar el descanso de un accesorio a 60–90 seg; eso es estrés
  metabólico, no hipertrofia (regla Lenin 9 Dic 2026).
- No poner descanso en un AMRAP, en una Prueba ni en la Base Aeróbica.
- No usar el check-in del atleta para cambiar el descanso prescrito.
