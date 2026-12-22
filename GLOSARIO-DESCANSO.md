# Glosario — Descanso (Fitness Lab HYROX)

Variable **Descanso**: tiempo de recuperación entre series y entre ejercicios,
detrás de cada bloque. No es un número fijo ni un valor único del día.
Es un dato **variable y razonado**: se deduce de lo que el bloque demanda,
para preservar el estímulo que se busca.

El descanso depende de muchos factores: la capacidad física demandada, la
intensidad 1–10 del bloque (ver `GLOSARIO-INTENSIDAD.md`), el RPE, el tipo de
ejercicio (principal compuesto vs. accesorio), el número de reps, la carga
`@`, la fatiga acumulada y el objetivo del bloque (hipertrofia, fuerza,
técnica, test). Cambia uno de esos factores y cambia el descanso.

## Regla de Lenin (9 Dic 2026) — accesorios 2 min, movilidad 3 min

No son valores aleatorios: son la aplicación de la lógica de la tabla
a los dos bloques que más se repiten, fijada por el entrenador.

- **Accesorios: 2 min SIEMPRE.** Series de 8–12 reps en hipertrofia
  (Chest Fly, Strict Press, remos, Hip Thrust, core/tibial): con 2 min
  se recupera lo suficiente para mantener el volumen y la técnica
  serie tras serie. La literatura sobre hipertrofia (Schoenfeld y
  colaboradores) muestra que descansos de 2–3 min permiten acumular
  más volumen total que descansos cortos, y ese volumen es el motor
  de la hipertrofia. Los descansos de 60–90 s son para estrés
  metabólico: suben la fatiga y bajan la carga que se puede mover,
  o sea, destruyen justo el estímulo que busca el accesorio.
- **Movilidad (bloque de técnica con tempo): 3 min.** Un Knee Push Ups
  4x6 con tempo 5X1X es trabajo neural, no metabólico: la bajada
  lenta exige control del patrón, y 3 min permiten recuperar el
  sistema nervioso y mantener la calidad del patrón sin fatiga
  acumulada. Con 60–90 s el patrón se degrada serie tras serie y el
  bloque deja de ser técnica para ser fatiga.

Si Sheets trae un descanso explícito para un ejercicio, ese manda.
Si no lo trae, estas dos reglas son el valor por defecto, nunca 60–90 s.

## Cuándo lleva descanso un bloque y cuándo no (Lenin, 9 Dic 2026)

- **Principal: sí, 2–3 min** (fuerza máxima 3–5 min). Es el
  descanso entre series del ejercicio compuesto.
- **Accesorios: sí, 2 min SIEMPRE** (ver arriba).
- **Superset (dentro de Accesorios): sí, 2 min**, en su propio
  stat Descanso, igual que cualquier accesorio.
- **Movilidad (bloque de técnica con tempo): sí, 3 min** (ver
  arriba). Movilidad suave / recuperación sin tempo: 30–60 seg.
- **Skill: no.** Es práctica técnica, no series con pausa: no
  lleva stat de Descanso.
- **Calentamiento: no.** Activación por pasos, sin stat de
  descanso propio.
- **Workout: no, en ningún formato.** Es trabajo continuo: la tarjeta
  no muestra stat de Descanso (Lenin, 22 Dic 2026). EMOM/AMRAP/FOR TIME
  abajo son casos de esta regla, no excepciones sueltas.
- **Workout — EMOM: no.** El formato manda: por minuto, sin
  descanso extra.
- **Workout — AMRAP: no.** Trabajo continuo: la tarjeta no
  muestra ningún stat de Descanso, ni siquiera un guion. Si se
  prescriben varios sets de AMRAP, el descanso entre sets es el
  que marque el entrenador, nunca inventado.
- **Workout — FOR TIME: no.** Trabajo continuo hasta completar
  el formato o el CAP.
- **Prueba: no.** Es 1 set, un solo esfuerzo: no hay descanso
  porque no hay segundo set. La Prueba 1 Km Run @Corredora
  mecánica (Temo, jueves 10 Dic 2026) no lleva descanso.
- **Base Aeróbica: no.** Trabajo continuo en Zona 2 (20 min Bike
  Erg): no hay series, no hay descanso.

## Tabla por bloque: qué stats lleva cada uno

Ver también `GLOSARIO-REPS.md`, `GLOSARIO-SETS.md` y
`GLOSARIO-BLOQUES.md`. «—» significa: el bloque no lleva ese
stat, y la tarjeta no lo muestra (ni siquiera un guion).

| Bloque | Sets | Reps | Descanso | Formato / Duración |
|---|---|---|---|---|
| Principal | Sí (3) | Sí (6) | Sí, 2–3 min (máxima 3–5 min) | — |
| Accesorios | Sí (3) | Sí (12) | Sí, **2 min SIEMPRE** | — |
| Superset (Accesorios) | Sí (3, nunca en el título) | Sí, `8 / 12` + viñetas | Sí, 2 min | — |
| Movilidad | Sí (4) | Sí (6) | Sí, **3 min** (con tempo); 30–60 seg si es suave sin tempo | — |
| Skill | Sí, o «1 bloque» | Sí, o duración | — (práctica, sin pausa) | Duración si es por tiempo (10–15 min) |
| Calentamiento | Sí (2) | Sí (10 / 30s) | — | — |
| Workout — EMOM | — | — (en la lista, por minuto) | — (por minuto) | Formato + Duración (20 min) |
| Workout — AMRAP | — (salvo varios sets de AMRAP) | — (en la escalera) | — (continuo) | Formato + Duración (15 min) |
| Workout — FOR TIME | — (las rondas van en el formato) | — (en la lista) | — (continuo) | Formato (4 SETS) + CAP (20 min) |
| Workout — continuo (ej. Bike Erg Z2) | 1 bloque | Sí, minutos (30 min) | — (continuo) | — |
| Prueba | **1** (un solo esfuerzo) | — (se mide el tiempo) | **— (sin descanso)** | Formato + Duración (tiempo medido) |
| Base Aeróbica | — («1 bloque») | — | — (continuo) | Duración (20 min) |

## Dos descansos distintos

- **Entre series**: el descanso dentro del mismo ejercicio, entre una serie
  y la siguiente. Es el que se muestra en la tarjeta de cada ejercicio.
- **Entre ejercicios**: el descanso al cambiar de un ejercicio a otro
  (transición). Es mayor que el descanso entre series cuando cambia el
  grupo muscular o el patrón de movimiento, porque hay que preparar el
  siguiente ejercicio.

Si un bloque no trae dato de descanso, no se inventa: se deja "sin dato"
y se reporta al entrenador.

## Tabla — nivel de demanda por capacidad física y descanso

Parámetros generales, no de un momento puntual. La fase del ciclo define
el valor concreto dentro del rango, no el rango. La lógica es: a mayor
demanda neurológica y de carga, mayor descanso; a mayor demanda metabólica
y de volumen, menor descanso, porque el estímulo es precisamente la
fatiga acumulada.

| Capacidad física | Demanda | Qué se recupera | Descanso entre series | Descanso entre ejercicios |
|---|---|---|---|---|
| Fuerza máxima | Muy alta | Sistema nervioso, fosfágenos, técnica bajo carga | 3–5 min | 3–5 min |
| Fuerza (principal compuesto) | Alta | Sistema nervioso, fosfágenos | 2–3 min | 2–3 min |
| Potencia / velocidad | Alta | Sistema nervioso, velocidad de ejecución | 2–3 min | 2–3 min |
| Fuerza-resistencia | Media | Tolerancia metabólica, técnica bajo fatiga | 60–90 seg | 90 seg–2 min |
| Hipertrofia (accesorios 3x8–12) | Media | Volumen acumulado, congestión | **2 min (regla Lenin 9 Dic 2026)** | 2 min |
| Movilidad (bloque de técnica con tempo) | Media | Patrón de movimiento, control neural | **3 min (regla Lenin 9 Dic 2026)** | 3 min |
| Agilidad / técnica (sin tempo) | Media-baja | Patrón de movimiento, coordinación | 60–90 seg | 90 seg |
| Resistencia / Z2 | Baja | Recuperación aeróbica | 30–60 seg o continuo | 60 seg |
| Movilidad suave / recuperación (sin tempo, sin sets) | Baja | Rango de movimiento, relajación | 30–60 seg | 30–60 seg |
| Test / máximo | Muy alta | Rendimiento máximo, sin interferencia | El test lo marca (sin descanso extra) | El test lo marca |
| EMOM / WOD | Muy alta | El formato lo marca | Por minuto, sin descanso extra | Por minuto, sin descanso extra |

Lectura de la tabla: el descanso no es premio ni castigo, es lo que
preserva el estímulo. Si el objetivo es mover carga máxima con técnica,
descansar poco destruye el estímulo. Si el objetivo es acumular volumen
o fatiga metabólica, descansar mucho destruye el estímulo.

## Factores que suben el descanso

- Intensidad 9–10 o RPE 9–10: sube un nivel (por ejemplo, de 60–90 seg a 2–3 min).
- Carga alta `@` cerca del máximo, reps bajas (3–6): sube a 2–3 min o más.
- Ejercicio principal compuesto (Bench Press, Back Squat, Barbell Row, Deadlift):
  sube a 2–3 min, aunque el resto del día sea de accesorios.
- Velocidad / potencia (Power Clean, salto, sprint): sube a 2–3 min, porque
  lo que se recupera es el sistema nervioso, no el músculo.
- Fatiga acumulada al final del día o de la semana: sube el descanso entre
  ejercicios, no necesariamente entre series.
- Test: no se añade descanso, el formato del test manda.

## Factores que bajan el descanso

- Intensidad 4–6 o RPE 5–6: baja a 60–90 seg.
- Accesorios: NO bajan. Por regla de Lenin (9 Dic 2026) son 2 min
  siempre, incluidos core/tibial; bajarlos a 60–90 seg es estrés
  metabólico, no hipertrofia.
- Movilidad suave / recuperación (sin tempo): baja a 30–60 seg.
- Objetivo metabólico o de resistencia: baja a 30–60 seg o continuo.
- Último ejercicio del día, sin otro bloque detrás: puede bajar, porque
  ya no hay que preservar rendimiento para lo siguiente.

## Reglas de lectura de keywords

Leer el texto del bloque (título, volumen, objetivo, indicaciones) y buscar
estas palabras, en este orden de prioridad. La primera regla que aplique manda;
si hay dos señales en conflicto, manda la más específica del bloque
(por ejemplo "test" manda sobre "principal", y "max reps" manda sobre "EMOM").

1. **Test / EMOM / WOD / formato que manda** → el formato marca el descanso, sin extra
   - "test", "EMOM", "WOD", "simulador", "por minuto", "max reps"
   - Ejemplo: "EMOM 20 min" → por minuto, sin descanso extra.
2. **Principal compuesto / fuerza máxima / potencia / velocidad** → 2–3 min (3–5 min si es fuerza máxima)
   - "principal", "Bench Press", "Back Squat", "Barbell Row", "Deadlift", "Power Clean", "3x6", "3x5", "3x3", "RPE 8", "RPE 9"
   - Ejemplo: "Bench Press 3x6" → 2–3 min entre series.
3. **Fuerza-resistencia / hipertrofia / accesorio** → 2 min SIEMPRE
   (regla de Lenin, 9 Dic 2026)
   - "accesorio", "Chest Fly", "Strict Press", "RFESS", "Hip Thrust", "Pallof Press", "tibial raises", "3x8", "3x12", "3x15", "RPE 6", "RPE 7"
   - Ejemplo: "Chest Fly 3x12" → 2 min.
4. **Movilidad (bloque de técnica con tempo)** → 3 min
   (regla de Lenin, 9 Dic 2026)
   - "movilidad", "tempo", "5X1X", "Knee Push Ups"
   - Ejemplo: "Knee Push Ups 4x6 (5X1X)" → 3 min.
5. **Agilidad / técnica (sin tempo)** → 60–90 seg
   - "técnica", "agilidad", "coordinación", "patrón"
   - Ejemplo: trabajo técnico de salto o de cambio de dirección → 60–90 seg.
6. **Resistencia / Z2 / movilidad suave / recuperación** → 30–60 seg o continuo
   - "Z2", "suave", "descanso", "recuperación", "knee-to-wall", "trote"
   - Ejemplo: "Movilidad 10-15 min" → 30–60 seg entre movimientos.

## Reglas generales

- El descanso es por ejercicio, no por día. Un día puede tener 2–3 min en
  el principal, 2 min en accesorios, 3 min en movilidad y por minuto en el workout.
- Si el bloque no trae ninguna keyword ni dato de descanso, no se inventa:
  se deja "sin dato" y se reporta al entrenador. Excepción: accesorios
  (2 min) y movilidad con tempo (3 min) tienen valor por defecto por
  regla de Lenin (9 Dic 2026), nunca 60–90 seg.
- El descanso escrito en Sheets (columna Descanso entre sets) es la fuente
  cuando existe; la tabla de este glosario es la regla para razonarlo cuando
  no existe o para verificar que el escrito es coherente.
- **Un superset NO es un workout: es un accesorio más** (corrección 9 Dic
  2026, lunes de Marc Faucon). Su 3x va en el bloque Sets, sus reps van
  como viñetas («8 Bar dips» / «12 Bench dips») y su descanso va en su
  bloque Descanso, igual que cualquier accesorio. Nunca se le asigna
  intensidad de workout ni descanso por minuto.
- **El descanso de Sheets nunca se inventa ni se sustituye por defecto.**
  Un «descanso 2 min» escrito tras un ejercicio pertenece a ESE ejercicio
  y se pliega dentro de su tarjeta antes de repartir principal/accesorios;
  si la fila trae un descanso del día en una sola duración («2 min»),
  ese valor rellena los ejercicios que sigan sin descanso. El 60–90 seg
  ya NO es el valor por defecto para accesorios: por regla de Lenin
  (9 Dic 2026) un accesorio sin descanso en Sheets es 2 min, y un
  bloque de movilidad con tempo es 3 min. El 60–90 seg solo queda para
  bloques de técnica/agilidad sin tempo y sin dato en Sheets (bug 9 Dic
  2026: Strict Press y Pullover mostraban 60–90 seg aunque Sheets decía
  2 min; corregido al plegar primero y luego dedupar).
- El descanso deseado no cambia con el check-in del atleta. El check-in
  (Readiness, sueño, dolor) decide el **ajuste** del día, no el descanso
  prescrito. Si el atleta llega fatigado, el ajuste puede ser recortar
  volumen o carga, no acortar el descanso del principal.
- Entre ejercicios, añadir transición: 2 min por cambio de ejercicio
  cuando cambia el grupo muscular o el material, además del descanso
  entre series del ejercicio anterior.
