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
| Hipertrofia (accesorios 3x8–12) | Media | Volumen acumulado, congestión | 60–90 seg | 90 seg |
| Agilidad / técnica | Media-baja | Patrón de movimiento, coordinación | 60–90 seg | 90 seg |
| Resistencia / Z2 | Baja | Recuperación aeróbica | 30–60 seg o continuo | 60 seg |
| Movilidad / recuperación | Baja | Rango de movimiento, relajación | 30–60 seg | 30–60 seg |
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
- Accesorios de hipertrofia (3x12, 3x15): baja a 60–90 seg.
- Core / tibial / movilidad: baja a 30–60 seg.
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
3. **Fuerza-resistencia / hipertrofia / accesorio** → 60–90 seg
   - "accesorio", "Chest Fly", "Strict Press", "RFESS", "Hip Thrust", "Pallof Press", "tibial raises", "3x8", "3x12", "3x15", "RPE 6", "RPE 7"
   - Ejemplo: "Chest Fly 3x12" → 60–90 seg.
4. **Agilidad / técnica** → 60–90 seg
   - "técnica", "agilidad", "coordinación", "patrón"
   - Ejemplo: trabajo técnico de salto o de cambio de dirección → 60–90 seg.
5. **Resistencia / Z2 / movilidad / recuperación** → 30–60 seg o continuo
   - "Z2", "suave", "movilidad", "descanso", "recuperación", "knee-to-wall", "trote"
   - Ejemplo: "Movilidad 10-15 min" → 30–60 seg entre movimientos.

## Reglas generales

- El descanso es por ejercicio, no por día. Un día puede tener 2–3 min en
  el principal, 60–90 seg en accesorios y por minuto en el workout.
- Si el bloque no trae ninguna keyword ni dato de descanso, no se inventa:
  se deja "sin dato" y se reporta al entrenador.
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
  de la tabla solo aplica cuando Sheets no trae ningún descanso para ese
  ejercicio, nunca encima de un valor escrito (bug 9 Dic 2026: Strict
  Press y Pullover mostraban 60–90 seg aunque Sheets decía 2 min).
- El descanso deseado no cambia con el check-in del atleta. El check-in
  (Readiness, sueño, dolor) decide el **ajuste** del día, no el descanso
  prescrito. Si el atleta llega fatigado, el ajuste puede ser recortar
  volumen o carga, no acortar el descanso del principal.
- Entre ejercicios, añadir transición: 2 min por cambio de ejercicio
  cuando cambia el grupo muscular o el material, además del descanso
  entre series del ejercicio anterior.
