# Skill: cronograma_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-CRONOGRAMA.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Ordenar los bloques dentro de una sesión y las sesiones dentro de la
semana y del ciclo en Fitness Lab HYROX, a partir de su texto, sin
inventar datos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-CRONOGRAMA.md`.
Compatible con `~/workspace/custom-skills/intensidad_hyrox/SKILL.md` y
`~/workspace/custom-skills/descanso_hyrox/SKILL.md`: primero se ordena
con el cronograma, y después se razonan intensidad 1–10 y descanso
dentro de ese orden. El cronograma manda el orden; la intensidad y el
descanso se leen dentro de cada bloque ya ordenado.

Variable Cronograma: orden razonado por función, no orden escrito.
Nunca se ejecuta en el orden escrito solo porque así quedó en Sheets.

## Orden dentro de la sesión

1. Instrucciones
2. Calentamiento general
3. Movilidad por zona
4. Potencia (si toca, fresca)
5. Skill/estrategia — **nunca después de los accesorios**
   (Lenin, 14 Dic 2026): técnica con sistema nervioso fresco,
   antes de principal/accesorios; con potencia ese día, después
   de la potencia y antes del principal; sin potencia, antes
   del principal
6. Principal (fuerza compuesta)
7. Accesorios
8. Core/extra
9. Carrera/Workout
10. Vuelta a la calma
11. Video

## Procedimiento

1. Leer el texto de la sesión y de cada bloque: título, volumen,
   objetivo, indicaciones, tipo, intensidad 1–10 si ya está razonada.
2. Asignar a cada bloque su función por keywords, en este orden de
   prioridad (la primera que aplique manda; si hay conflicto, manda la
   más específica del bloque):
   - Test fresco / test prefatigado → el fresco va primero en su
     sesión y en su día; el prefatigado va al final.
   - Skill/estrategia / técnica → tras calentamiento, movilidad
     y potencia si la hay, **antes del principal y de los
     accesorios, nunca después de los accesorios**.
   - Principal / compuesto / "3x6" → tras potencia y skill,
     antes que accesorios y workout.
   - Workout / EMOM / WOD / simulador / comprometida → después
     del gym, nunca antes del principal.
   - Accesorio / "3x12" / "3x15" → después del principal,
     antes del workout.
   - Calentamiento / movilidad de preparación → al inicio.
   - Estiramiento / movilidad de recuperación → vuelta a la
     calma o día aparte.
   - Carrera Z2 / suave → después de fuerza pesada o en día aparte
     de baja intensidad, nunca antes del principal.
3. Ordenar los bloques por su posición de función. Si dos bloques
   tienen la misma función, mantener su orden relativo escrito.
4. Verificar las prohibiciones: ningún workout antes del principal,
   ningún accesorio fatigante antes del principal del mismo grupo,
   ningún test prefatigado antes del fresco, ninguna carrera de alta
   intensidad antes de piernas pesadas el mismo día, ningún trabajo
   de velocidad después de un workout fatigante, ningún estiramiento
   en medio de la sesión.
5. Ordenar las sesiones de la semana por su función: sesiones duras
   separadas por un día de menor demanda; piernas pesadas lejos de
   carrera comprometida o simulador; tests frescos al inicio de su
   sesión; descanso o movilidad después del día más duro.
6. Si el orden escrito contradice el cronograma, reordenar según
   estas reglas y reportar al entrenador qué cambió y por qué. No
   inventar un bloque nuevo para rellenar el orden.
7. Si un bloque no trae ninguna keyword ni dato de posición, no
   inventar su lugar: dejar "sin dato" y reportar al entrenador.
8. Las indicaciones e instrucciones de cada bloque vienen de Sheets
   (columna Indicaciones) y se suben con el script de
   sincronización; el cronograma ordena los bloques, no escribe sus
   indicaciones.
9. El cronograma prescrito no cambia con el check-in del atleta;
   el check-in decide el ajuste del día, no el orden prescrito.

## Ejemplos

- **Lunes de Lenin, gym pecho**: calentamiento (movilidad torácica,
  apertura pectoral, band pull-apart, push-up escapular, press con
  barra vacía) → principal Bench Press 3x6 → accesorios Chest Fly
  3x12, Strict Press 3x8, Hanging Leg Raise 3x10-12, Pallof Press
  3x12/lado → estiramiento. El principal va fresco; los accesorios
  van con la fatiga del principal.
- **Miércoles de Lenin, gym piernas**: calentamiento (movilidad de
  tobillo, cadera 90/90, glute bridge, tibial raises, squat con barra
  vacía) → principal Back Squat 3x6 → accesorios RFESS 3x8, Hip
  Thrust 3x8, tibial raises 3x15 → estiramiento. La movilidad de
  tobillo va al inicio porque prepara la sentadilla, no al final.
- **Sábado de Lenin, Long Run comprometida + medio simulador**:
  test 1 km carrera fresco → medio simulador 4x (1 km a ritmo de
  1 km fresco + estación: SkiErg 500 m, Sled Push, Burpee Broad
  Jump, Wall Balls) → test 1 km carrera prefatigado. El fresco
  mide la capacidad real; el prefatigado mide la caída. Si se
  invierte, el fresco ya no es fresco.
- **Lunes de Temo, gym + EMOM**: calentamiento → principal Bench
  Press 3x6 → accesorios Chest Fly 3x12, Strict Press 3x8, Seated
  Straight Leg Over Kettlebell 3x10-12/10-12, Pallof Press 3x12/lado
  → workout EMOM 20 min, Min 1 Power Clean max reps @185-225 lb,
  Min 2 200 m carrera → estiramiento. El EMOM va después del gym
  porque entrena fuerza bajo fatiga; antes del gym no hay fatiga
  que sostener y fatigaría el principal.
- **Semana de Lenin**: lunes pecho, martes espalda, miércoles
  piernas, jueves pecho, viernes espalda, sábado Long Run
  comprometida + simulador, domingo descanso + movilidad. Las
  piernas pesadas del miércoles quedan lejos del sábado
  comprometido; el domingo de movilidad va después del día más
  duro, no antes.

## Lo que no se hace

- No ejecutar en el orden escrito si contradice el cronograma.
- No poner un workout antes del principal de fuerza.
- No poner un accesorio fatigante antes del principal del mismo grupo.
- No poner una skill después de los accesorios ni del principal.
- No poner el test prefatigado antes del fresco.
- No poner estiramiento en medio de la sesión.
- No inventar la posición de un bloque sin keywords ni dato.
- No inventar indicaciones: las indicaciones vienen de Sheets.
- No usar el check-in del atleta para cambiar el orden prescrito.
