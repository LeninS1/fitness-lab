# Skill: instrucciones_hyrox

Razonar si un movimiento de entrenamiento Fitness Lab HYROX lleva
instrucciones, qué deben contener y de qué forma ponerlas, a partir
del movimiento, de las instrucciones base del glosario y (cuando
exista) del perfil del atleta, sin inventar datos.

**Lenguaje de Lenin (20 Dic 2026):** toda instrucción o indicación
se redacta con su lenguaje y forma de hablar — palabras que usa,
estilo corto y directo, imperativo sin rodeos — según
`GLOSARIO-LENGUAJE.md` (repo). Antes de redactar, leer ese
glosario; al corregirte Lenin una palabra o forma de decir algo,
enriquecerlo ahí. Su registro coloquial es solo para conversar
con él, nunca para el texto del atleta.

Fuente de verdad: `GLOSARIO-INSTRUCCIONES.md` (repo) /
`~/workspace/hyrox-training/GLOSARIO-INSTRUCCIONES.md`.
Compatible con `cronograma_hyrox`: las instrucciones ya no van en un
bloque propio de sesión; van **debajo del nombre del movimiento**,
dentro de su tarjeta, solo cuando ese movimiento las lleva, en
**viñetas cortas y concretas**, recortadas a dos renglones en la app
con «Leer más» si hay más.
Variable Instrucciones: texto explícito para el atleta, 1–3 viñetas
por movimiento. Nunca un párrafo, nunca texto interno.
**Corrección Lenin, 20 Dic 2026: SIEMPRE que exista un bloque de
Skill, lleva mínimo 2 viñetas de indicaciones/tips/correcciones.**
En Skill no aplica la opción de dejarlo sin instrucciones ni con
una sola viñeta, aunque el movimiento parezca conocido o el atleta
sea avanzado; el rango en Skill es 2–3 viñetas.
En Sheets (columna IndicacionesSkill) las viñetas de un ejercicio
van en una sola línea separadas por «•»; el «;» y el salto de
línea separan ejercicios en la app, no viñetas.

## Cómo trabaja esta skill (25 Dic 2026)

- **Quién arma la tarjeta:** `instrucciones.js`, con el orden, el número
  de viñetas y el nivel que define `GLOSARIO-INSTRUCCIONES.md` («Cómo se
  arma la tarjeta»). La app lee los glosarios directo; no hay copias.
- **Qué hace esta skill:** que cada movimiento programado tenga una
  entrada buena. Al programar o al cambiar un programa:
  1. `node skills/instrucciones_hyrox/revisar.js "Nombre como en Sheets"`
     muestra las viñetas que saldrían, o «SIN ENTRADA».
  2. Sin entrada → escribirla en su familia con el molde de
     `GLOSARIO-MOVIMIENTOS.md`, o agregar el alias si ya existe con otro
     nombre.
  3. Correr `revisar.js` sin nombres: valida molde, alias repetidos y
     viñetas genéricas. Debe dar 0 fallas.
- **Nada genérico:** si la viñeta sirve igual para otro ejercicio, no va.
  Cada una dice una posición, un punto del recorrido, un tiempo o algo
  que se ve o se siente en ese movimiento.
- Donde el texto de abajo contradiga esto, manda esta sección.

## Qué debe decir y qué no

- **Sí**: qué hacer (una acción por viñeta), en qué orden, cómo
  (tempo, rango, carga `@`, pausa), cuándo parar o qué cuenta como
  hecho, seguridad solo si hay un riesgo concreto.
- **Tempo (Lenin, 14 Dic 2026): obligatorio donde aplique**
  (velocidad/pausa = estímulo: potencia, pausa/control,
  movilidad de control), explícito tras el nombre:
  `4x3 Push Press (X3X1)`. 4 posiciones: excéntrica / pausa
  abajo (fondo) / concéntrica / pausa arriba; número = segundos,
  `X` = lo más rápido posible con control. Nunca en REPS ni
  pegado al `nxn`; la instrucción lo deletrea en palabras
  («Baja con control, 3 s en el fondo, sube rápido, 1 s
  arriba»). Donde no aplica o no fue prescrito, no se inventa.
  Histórico `(5X1X)` (9 Dic) = `(50X1)` en el estándar, misma
  ejecución registrada.
- **No**: residuos de instrucciones internas, razones por las que va
  cada cosa, etiquetas de lógica interna, textos de ejemplo, mensajes
  de sistema, referencias a columnas de Sheets. Solo lo que el
  entrenador dijo explícitamente para el atleta, lo esencial para
  entrenar.

## Procedimiento

### Paso 1 — ¿Vale la pena escribir instrucciones para este movimiento?

Razonar primero esto, antes de escribir nada. Leer la sesión de
Sheets: bloque, título, volumen, objetivo, indicaciones (columna
Indicaciones). Buscar señales en este orden de prioridad (la primera
que aplique manda; si hay conflicto, manda la más específica del
bloque):

- Movimiento poco conocido / superíndice → **sí**, 2–3 renglones con
  ilustración si existe.
- Formato con pasos / condición ("EMOM", "Min 1", "Min 2",
  "por minuto", "si...", "hasta...", "escala", "max reps") → **sí**,
  una instrucción por renglón, nunca en una sola línea corrida.
- Ejecución específica ("tempo", "pausa", "rango", "controlado",
  "sin rebotar", un código tipo `(X3X1)`) → **sí**, lo
  específico va escrito y el tempo se deletrea en palabras,
  nunca solo el código.
- Bloque de Skill → **sí, siempre, mínimo 2 viñetas** de
  indicaciones/tips/correcciones (Lenin, 20 Dic 2026), aunque el
  movimiento parezca conocido. Esta señal manda sobre la de bloque
  estándar conocido.
- Bloque estándar conocido ("Bench Press", "Back Squat") → **sí**, las de
  su entrada (Lenin, 25 Dic 2026). Sin entrada, no se rellena.
- Residuo interno (razones, etiquetas de lógica, mensajes de
  sistema, textos de ejemplo) → no va en la app; se reporta al
  entrenador qué se quitó.

Si la respuesta es no, se deja el movimiento sin bloque de
instrucciones. Un movimiento sin instrucciones no es un hueco: es
una decisión.

### Paso 2 — Si sí, ¿qué instrucciones dar, en función del movimiento?

**Niveles de instrucción (regla Lenin, 9 Dic 2026):** cada movimiento
tiene sus instrucciones en 5 niveles: Primerizo, Principiante,
Intermedio, Avanzado, Elite. Al insertar el bloque de instrucciones,
la skill elige el nivel según la **categoría asignada al atleta en
su perfil**. Si el atleta no tiene categoría asignada, usa
**Intermedio** como default y lo dice. La categoría es del atleta,
no del movimiento: el mismo movimiento se explica distinto a un
primerizo que a un elite. Dentro del nivel elegido, las viñetas son
1–3, cortas, en imperativo, solo técnica.

**Dónde vive cada entrada:** un archivo por familia
(`GLOSARIO-MOVIMIENTOS-SKILL.md`, `-HALTEROFILIA`, `-FUERZA`,
`-ACCESORIOS`, `-MOVILIDAD`, `-ACTIVACION-CORE`, `-HYROX`, `-SALTOS`).
`GLOSARIO-MOVIMIENTOS.md` es el índice y el estándar. La llave es el
nombre de Sheets sin dosis; las otras formas de escribirlo van en Alias.

De la entrada nueva, esta skill usa: los bullets del nivel elegido,
los **errores comunes jerarquizados** (la instrucción apunta primero
al error más frecuente, con su cue) y la **rep válida solo donde es
intrínseca** (estaciones HYROX, tests, rango en movilidad) y solo
como control cuando Lenin lo activó en
`GLOSARIO-TOMA-DECISIONES.md`. El encabezado (patrón, equipo, fuente,
jerarquía) es razonamiento interno: la fuente nunca se pinta en la
app. Qué escalón de la jerarquía abajo/arriba recibe el atleta lo
razona `asignacion_movimientos_hyrox`, no esta skill.

1. Leer las **instrucciones base del ejercicio en el glosario**
   (sección "Proceso retroalimentativo"), si ese ejercicio ya se
   trabajó. Son la base para razonar, **no un texto para copiar y
   pegar tal cual**. Si la base ya no aplica al momento actual, se
   razona y se cambia.
2. Si el ejercicio no tiene base en el glosario, razonar desde el
   movimiento mismo: qué es lo específico que el atleta no puede
   deducir de los números (tempo, rango, pausa, orden, condición).
   **Regla de Lenin (9 Dic 2026): cada vez que se mencione un
   movimiento nuevo, razonarlo con profundidad** — qué es, qué bloque
   es, tempo, posición, por qué va ahí, de qué es progresión — y
   Lenin lo revisa; así se enriquece el glosario. La estructura de
   los bloques se razona en función de su contenido: no es la misma
   para skill, workout y accesorios (skill = técnica/control, fresco,
   sin ir al fallo; workout = prueba máxima 10/10; accesorios =
   volumen complementario).
3. Leer el **perfil del atleta** si existe (ver abajo). En función
   de él, decidir el detalle y la forma: qué apuntar, cuánto
   detalle, si hace falta la instrucción o basta con los números.
4. Escribir las instrucciones en **viñetas cortas y concretas**,
   una acción por viñeta, en imperativo directo, en español, peso
   siempre con `@`. Workouts siempre como lista por renglón
   (- Min 1 / - Min 2).
5. Verificar longitud y tono: 1–3 viñetas por movimiento y
   **2–3 viñetas si es bloque de Skill** (mínimo 2, siempre). En la app
   solo se ven dos renglones directos; el resto queda tras
   «Leer más».

### Paso 3 — Retroalimentación: guardar la base en el glosario

Después de trabajar un ejercicio, meter sus instrucciones base
(a grandes rasgos) en `GLOSARIO-INSTRUCCIONES.md`, sección
"Proceso retroalimentativo". Así el glosario crece ejercicio por
ejercicio y la próxima vez la skill razona desde esa base, sin
empezar de cero y sin copiar y pegar.

## Perfil del atleta (archivo pendiente, aún no existe)

El archivo **"perfil del atleta" aún no se ha creado**. Se creará
después y se poblará con el estado físico actual del atleta. Hasta
entonces, la skill usa **solo el movimiento y las instrucciones base
del glosario, sin inventar datos del atleta**.

Cuando el perfil exista, la skill debe leerlo antes de decidir
(Paso 1 y Paso 2) y razonar con él:

- **Nivel de desarrollo**: en qué punto está el atleta en ese
  movimiento. Si ya lo domina, las instrucciones se acortan o se
  quitan; si está en desarrollo, se escriben.
- **Agilidad**: qué tan ágil es, qué movimientos le cuestan más.
  Un movimiento que le cuesta lleva instrucción; uno que domina, no.
- **Si requiere correcciones puntuales o no**: si hay que estarle
  corrigiendo cosas concretas, la instrucción apunta justo a ese
  error; si ya ejecuta solo, basta con los números.
- **Limitaciones y puntos débiles**: la instrucción cubre justo esa
  limitación (rango, control, tempo), no todo el movimiento.
- **Historial de errores**: qué errores ha cometido en ese
  movimiento, para que la instrucción apunte ahí.
- **Autonomía**: si el atleta ya conoce el movimiento o necesita la
  instrucción escrita cada vez.

Campos mínimos que deberá tener el perfil (ver glosario): nivel de
desarrollo, agilidad, correcciones puntuales (sí/no y cuáles),
limitaciones y puntos débiles, historial de errores, autonomía.

**Sin perfil, no se inventa nada del atleta**: ni su nivel, ni su
agilidad, ni si necesita correcciones. Se razona como si el atleta
conociera el movimiento estándar y solo lo específico pidiera texto.

## Ejemplos

- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb, Min 2 200 m carrera**
  (Temo, lunes, workout): formato con pasos → **sí, lista por renglón**:
  "- Min 1: Power Clean max reps @185-225 lb" / "- Min 2: 200 m carrera".
- **Bench Press 3x6**: estándar → colocación y el error más común de su
  entrada en `GLOSARIO-MOVIMIENTOS-FUERZA.md`.
- **Movimiento poco conocido de calentamiento** (superíndice formal):
  → **sí, 2–3 renglones** con ilustración, sin la razón por la que va
  en el calentamiento.
- **Chest Fly 3x12** (Lenin, lunes, accesorio): ejecución específica
  (control, rango) → **sí, en viñetas**, desde la base del glosario
  (controla el peso / baja con calma / rango completo / tensión sin
  rebotes), razonada, no copiada tal cual. Si el perfil (cuando
  exista) dice que el atleta ya lo domina, se acorta a lo esencial.
- **Strict Press 3x8** (Lenin, lunes, accesorio): igual que Chest Fly,
  base en el glosario desde Sheets M2 del lunes 7 Dic 2026.
- **Long Run comprometida + medio simulador 4x (1 km a ritmo de 1 km fresco)**
  (Lenin, sábado): formato con pasos → **sí**, el orden de los
  intervalos va por renglón.
- **Texto de Sheets con "esto va aquí para preservar el estímulo"**:
  razón interna, no instrucción → **se quita y se reporta** al
  entrenador; no se publica tal cual.

## Lo que no se hace

- No dejar un bloque de Skill sin instrucciones ni con una sola
  viñeta: mínimo 2 viñetas siempre (Lenin, 20 Dic 2026).
- No inventar instrucciones si el movimiento no trae señal de necesitarlas
  ni dato en Sheets.
- No rellenar con texto general un movimiento sin entrada: se escribe la entrada.
- No publicar residuos internos: razones, etiquetas de lógica, mensajes
  de sistema o textos de ejemplo.
- No reescribir las palabras del entrenador: el glosario razona si el
  movimiento lleva instrucciones y qué deben contener; el texto es de Sheets.
- No copiar y pegar las instrucciones base del glosario tal cual: son
  base para razonar, no texto fijo.
- No inventar datos del perfil del atleta mientras ese archivo no exista.
- No usar el check-in del atleta para cambiar las instrucciones prescritas.
- No poner las instrucciones en un bloque propio de sesión: van debajo
  del nombre del movimiento, dentro de su tarjeta.
