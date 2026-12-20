# Glosario — Instrucciones (Fitness Lab HYROX)

Variable **Instrucciones**: el texto que el atleta lee en la sesión y le
dice qué hacer y cómo hacerlo. No es la descripción del ejercicio, no es
la justificación del entrenador, no es un mensaje del sistema.
Es la voz del entrenador en la sesión, para un atleta que entrena sin
él al lado.

## Qué significa

Las instrucciones son lo explícito para el atleta: lo que tiene que hacer,
en qué orden, y cómo. Si el texto no le dice al atleta qué hacer, no son
instrucciones, son otra cosa. Si el texto le dice por qué se hace algo,
tampoco son instrucciones: son razonamiento interno que no le toca leer.

## Dónde van (cambio 7 Dic 2026)

La tarjeta de Instrucciones de la sesión (bloque 6, al final) se eliminó.
Las instrucciones no van en un bloque propio: van **debajo del nombre
del movimiento**, dentro de su tarjeta, y solo cuando ese movimiento
las lleva. Es un bloque **dinámico**: hay movimientos con instrucciones
y movimientos sin instrucciones, y eso es normal.

En la app se muestran recortadas a **dos renglones**, con «Leer más»
(flecha hacia abajo) si hay más texto, para que no se vean abrumadoras.

El orden de la sesión es Calentamiento general (5 min, separado de
la movilidad; Lenin, 14 Dic 2026) → Movilidad por zona del día →
Potencia (si toca) → Principal → Accesorios → Core/extra →
Carrera/Workout → Vuelta a la calma → Video, y las instrucciones no
ocupan un lugar propio en ese orden: viven dentro de cada movimiento
(ver `GLOSARIO-BLOQUES.md`). Domingo la movilidad es la sesión y el
sábado el calentamiento es más largo.

## Importancia

El atleta ejecuta solo lo que lee. Una instrucción que falta se traduce
en un ejercicio hecho de otra forma, con otro estímulo; una instrucción
de más se traduce en ruido que diluye lo esencial. Las instrucciones son
el único control que tiene el entrenador sobre la ejecución cuando no
está presente: si el texto está limpio, la sesión se ejecuta como fue
prescrita; si trae residuos, el atleta no distingue qué es orden y qué
es comentario.

## Cómo se conforma

### Qué debe decir

- **Qué hacer**: la acción, en imperativo, una por viñeta.
- **En qué orden**: si el bloque tiene pasos o minutos (EMOM, intervalos),
  el orden es parte de la instrucción.
- **Cómo**: tempo, rango, carga `@`, pausa, cuando aplique.
- **Cuándo parar / qué cuenta como hecho**: regla de parada o de escala,
  cuando el bloque la tenga.
- **Seguridad**: solo si hay un riesgo concreto del movimiento
  (por ejemplo, soltar la barra, no rebotar en el fondo).

### Qué NO debe decir

Solo va lo que el entrenador dijo explícitamente para el atleta, lo
esencial para entrenar. Nada de:

- Residuos de instrucciones internas (texto dirigido a Muse o al sistema,
  no al atleta).
- Razones por las que va cada cosa (el porqué es razonamiento del
  entrenador, no instrucción).
- Etiquetas de lógica interna (nombres de variables, fases, reglas del
  glosario).
- Textos de ejemplo o de relleno.
- Mensajes de sistema o de la app.
- Referencias a columnas de Sheets o al proceso de sincronización.

Si una frase no le dice al atleta qué hacer, sobra.

### Tempo (Lenin, 14 Dic 2026)

**Tempo obligatorio donde aplique:** cuando la velocidad o la pausa
son parte del estímulo (potencia, principal/accesorio con
pausa/control, movilidad de control), se prescribe explícito; donde
no aplica o no fue prescrito, no se inventa.

- **Formato:** `nxn` al inicio, nombre, tempo entre paréntesis
  después del nombre, `@` después del tempo:
  `4x3 Push Press (X3X1)`.
- **Las 4 posiciones:** 1) excéntrica (bajada), 2) pausa abajo
  (fondo), 3) concéntrica (subida), 4) pausa arriba. Número =
  segundos (`0` sin pausa); `X` = lo más rápido posible con
  control (en posición de pausa: sin pausa deliberada). Así,
  `(X3X1)` = bajada rápida con control, **3 segundos en el
  fondo**, subida rápida con control, 1 segundo arriba.
- **En la tarjeta:** el tempo nunca va en REPS ni pegado al `nxn`;
  SETS/REPS solo el número. La instrucción debajo del nombre lo
  deletrea en palabras, una viñeta: «Baja con control, 3 s en el
  fondo, sube rápido, 1 s arriba.» El código solo no es
  instrucción suficiente.
- **Histórico:** el Knee Push Ups `(5X1X)` del 9 Dic 2026 es
  anterior a este estándar; su ejecución registrada (bajada 5 s,
  subida explosiva, pausa 1 s arriba) en notación estándar es
  `(50X1)`. Al reescribir se traduce sin cambiar la ejecución.

## Forma: viñetas cortas y concretas

- Las instrucciones van en **viñetas, no en texto plano**.
- Cada viñeta, una acción, en imperativo directo.
- **Concretas y cortas**: sin párrafos largos, sin rodeos. Por bloque,
  1–3 viñetas; cada viñeta cabe en un renglón o dos.
- **Bloque de Skill (Lenin, 20 Dic 2026): siempre mínimo 2 viñetas**
  de indicaciones/tips/correcciones, rango 2–3. Nunca Skill sin
  instrucciones ni con una sola viñeta, aunque el movimiento parezca
  conocido o el atleta sea avanzado.
- En español, con el peso siempre con `@` (por ejemplo
  "Power Clean max reps @185-225 lb").
- Sin motivación ("¡vamos!", "¡tú puedes!"), sin explicaciones del
  porqué.
- Sin abreviaturas inventadas; si un término necesita explicación, esa
  explicación es la instrucción del superíndice, no una nota aparte.

## Cuándo un movimiento lleva instrucciones y cuándo no

La skill (`instrucciones_hyrox`) razona esto en dos pasos: primero
**si vale la pena** escribir instrucciones para ese movimiento, y solo
si sí, **qué** instrucciones dar. Parámetros generales, no de un
momento puntual.

| El movimiento... | ¿Lleva instrucciones? |
|---|---|
| Poco conocido por el atleta | Sí. Instrucción en 2–3 renglones y, si existe, ilustración con superíndice formal (ver `GLOSARIO-ILUSTRACIONES.md`). |
| Ejecución específica (tempo, rango, pausa, carga `@`) | Sí. Lo específico es justo lo que hay que escribir. |
| Formato con pasos (EMOM por minutos, intervalos, simulador) | Sí. Cada paso en su renglón, nunca en una sola línea corrida. |
| Regla de parada o de escala ("si...", "hasta...") | Sí. La condición es parte de la instrucción. |
| Movimiento estándar que el atleta ya conoce, con series, reps y descanso completos | No. Series, reps y descanso ya dicen todo; añadir texto es rellenar. |
| Bloque de descanso o de vuelta a la calma | No, salvo una indicación concreta (por ejemplo, duración). |

Lectura de la tabla: las instrucciones cubren lo que el atleta no puede
deducir de los números. Si series, reps, carga y descanso ya lo dicen
todo, el movimiento no lleva instrucciones y no se inventa texto para
rellenar. Un movimiento sin instrucciones no es un hueco: es una
decisión.

## Niveles de instrucción (regla 9 Dic 2026)

Cada movimiento del glosario completo (`GLOSARIO-MOVIMIENTOS.md`,
46 movimientos de Lenin, Temo y Marc, Programa Base Dic 2026) trae
sus instrucciones en **5 niveles**:

1. **Primerizo** — nunca lo ha hecho: qué es, paso a paso básico, seguridad.
2. **Principiante** — ya lo conoce: técnica básica, errores comunes.
3. **Intermedio** — domina la técnica: tempo, rango, respiración.
4. **Avanzado** — ejecución pulida: control, carga, progresión.
5. **Elite** — ejecución de competencia: detalle fino, eficiencia.

La skill `instrucciones_hyrox`, al insertar el bloque de
instrucciones en la app, elige el nivel según la **categoría
asignada al atleta en su perfil** (Primerizo / Principiante /
Intermedio / Avanzado / Elite). Si el atleta no tiene categoría
asignada, usa **Intermedio** como default y lo dice. La categoría es
del atleta, no del movimiento: el mismo movimiento se explica distinto
a un primerizo que a un elite. Cada nivel lleva 1–3 viñetas cortas,
sin inventar datos del atleta, solo técnica del movimiento.

## Proceso retroalimentativo: instrucciones base por ejercicio

Este glosario va acumulando, **a grandes rasgos**, las instrucciones de
los ejercicios ya trabajados. Cada vez que se trabaja un ejercicio, sus
instrucciones base se meten aquí, para que la skill las tenga como
referencia al razonar.

**Regla clave: la skill NO copia y pega estas instrucciones tal cual.**
Son la base para razonar, no un texto fijo. La skill lee la base, lee
el movimiento y (cuando exista) el perfil del atleta, y razona qué
instrucciones dar en ese momento, con qué forma y con qué detalle.
Si la base dice algo que ya no aplica, se razona y se cambia; si el
atleta ya domina el movimiento, las instrucciones se acortan o se
quitan.

### Ejercicios con instrucciones base guardadas

#### Chest Fly 3x12 (accesorio, lunes, Lenin — guardado 7 Dic 2026)

Base desde Sheets, columna Indicaciones del lunes (M2), reescrita en
viñetas cortas:

- Controla el peso en todo el recorrido.
- Baja con calma y sube con control.
- Completa el rango completo en cada repetición.
- Mantén la tensión en el músculo, sin rebotes ni impulsos.

#### Strict Press 3x8 (accesorio, lunes, Lenin — guardado 7 Dic 2026)

Base desde Sheets, columna Indicaciones del lunes (M2), reescrita en
viñetas cortas (misma base del bloque de accesorios del lunes):

- Controla el peso en todo el recorrido.
- Baja con calma y sube con control.
- Completa el rango completo en cada repetición.
- Mantén la tensión en el músculo, sin rebotes ni impulsos.

Nota: en Sheets el lunes es una fila por día, no una por accesorio, así
que Chest Fly y Strict Press comparten la celda M2 del lunes 7 Dic.
Cuando se trabaje cada ejercicio por separado, sus bases se afinan
aquí por separado.

#### Seated banded tibial curl 3x15 (accesorio, miércoles, Temo — guardado 8 Dic 2026)

Base razonada con Lenin (8 Dic 2026), posición corregida por él:
sentado en L, 90° en la cadera, rodillas extendidas (no rodilla a
90°). Viñetas escritas en Sheets, columna IndicacionesAccesorios del
miércoles (N4), 4.ª posición:

- Sentado en L, piernas extendidas y tronco erguido a 90° en la cadera, banda anclada al frente y pasada por el empeine.
- Levanta la punta del pie hacia la espinilla en 2 s y baja en 3 s sin soltar la tensión.
- Rango completo en cada repetición, talón apoyado y rodillas extendidas y quietas.

#### Práctica de handstand hold 10-15 min (Skill, miércoles, Temo — guardado 8 Dic 2026)

Base desde Sheets, columna IndicacionesSkill del miércoles (O4), instrucción de Lenin (8 Dic 2026): progresión en pared antes de practicar sin pared.

- Inicia en la pared y ve despegando poco a poco una pierna y luego las dos.
- Después practica el hold sin pared.

#### Remo en polea al abdomen 3x12 (accesorio, miércoles, Marc Faucon — guardado 9 Dic 2026)

Base desde Sheets, columna Indicaciones del miércoles (M3), instrucción de Lenin (9 Dic 2026). Ejercicio nuevo en el glosario, como pidió Lenin.

- Agarre cerrado.

#### Remo en polea alta al pecho 3x12 (accesorio, miércoles, Marc Faucon — guardado 9 Dic 2026)

Base desde Sheets, columna Indicaciones del miércoles (M3), instrucción de Lenin (9 Dic 2026).

- Codos hacia adelante, estirar en la medida en que se sienta la espalda y no los brazos.

#### Leg raises en diagonal acostado 3x12/12 (accesorio, lunes, Marc Faucon — guardado 9 Dic 2026)

Base desde Sheets, columna Indicaciones del lunes (M2), instrucción de Lenin (9 Dic 2026).

- Levantar las piernas con la fuerza del abdomen, los pies van a la altura de las rodillas y el regreso es lento y consciente.

#### Jefferson curl (accesorio, miércoles, Marc Faucon — guardado 9 Dic 2026)

Base desde Sheets, columna Indicaciones del miércoles (M3), instrucción de Lenin (9 Dic 2026). Vale para los dos: el 2x sin peso y el 3x @KB/DB ligera.

- Movimiento muy lento y controlado, manteniendo cadera fija; en el que usa peso, usar un peso que no provoque hacer fuerza con la espalda alta o brazos.

#### Knee Push Ups 4x6 (50X1) @Sobre Paralelas/KB (Movilidad, jueves, Temo — guardado 9 Dic 2026 como (5X1X), notación traducida al estándar 14 Dic 2026 sin cambiar la ejecución; corregido 9 Dic 2026: NO es Skill, es Movilidad)

Movimiento nuevo en el glosario, razonado con Lenin (9 Dic 2026). Movilidad de técnica y control, no fuerza principal: se practica fresco antes del Bench Press, no al fallo.

- **Tempo (50X1):** excéntrica en 5 s (bajada lenta y controlada), pausa abajo 0 (sin pausa en el fondo), concéntrica X (subida explosiva), pausa arriba 1 s en extensión. Se escribió (5X1X) el 9 Dic 2026, antes del estándar de 4 posiciones del 14 Dic; misma ejecución. Si se pone solo «4x6», se pierde lo que busca Lenin: el control excéntrico.
- **Posición @Sobre Paralelas/KB:** manos sobre paralelas o KB, rodillas en el piso. Las manos elevadas quitan carga, dan más rango para bajar el pecho y dejan practicar el patrón de empuje sin que el peso del cuerpo lo rompa.
- **Por qué es Movilidad y va antes del principal:** es práctica del patrón, no trabajo al fallo; va fresco, antes del Bench Press, no cansado después. Va al inicio del día, en el bloque de Movilidad (orden 2 del cronograma), no en el bloque Skill (orden 5).
- **Progresión:** del handstand hold del miércoles (empuje vertical) a este empuje en horizontal con control.

Instrucción para la app:

- Bajada en 5 s, subida explosiva, pausa de 1 s arriba. Manos sobre paralelas o KB, rodillas en el piso. Control total, sin rebotes, sin ir al fallo.

## Perfil del atleta (archivo pendiente, aún no existe)

La skill, cuando el archivo exista, debe leer el **perfil del atleta**
antes de decidir si escribe instrucciones y cuáles. Ese archivo **aún
no se ha creado**; se creará después y se poblará con información que
haga entender el estado físico actual del atleta.

Campos que deberá tener el perfil del atleta (mínimo):

- **Nivel de desarrollo**: en qué punto está el atleta (fuerza,
  técnica, experiencia en cada tipo de movimiento).
- **Agilidad**: qué tan ágil es, qué movimientos le cuestan más.
- **Si requiere correcciones puntuales o no**: si hay que estarle
  corrigiendo cosas concretas en cada sesión, o si ya ejecuta solo.
- **Limitaciones y puntos débiles**: por ejemplo, rango de movimiento
  (tobillo izquierdo), músculos a priorizar.
- **Historial de errores**: qué errores ha cometido en cada movimiento,
  para que la instrucción apunte justo ahí.
- **Autonomía**: si el atleta ya conoce el movimiento y solo necesita
  los números, o si necesita la instrucción escrita cada vez.

Cómo razona la skill con el perfil (cuando exista):

- Atleta que **requiere correcciones puntuales** → instrucciones más
  presentes, apuntando al error concreto, en viñetas cortas.
- Atleta que **ya domina el movimiento** → instrucciones más cortas
  o ninguna; los números bastan.
- Atleta con **limitación en un movimiento** → la instrucción cubre
  justo esa limitación (rango, control, tempo), no todo el movimiento.
- Atleta **poco ágil / movimiento nuevo** → instrucción en 2–3
  renglones con ilustración si existe.

**Hasta que el perfil exista, la skill usa solo el movimiento y las
instrucciones base de este glosario. No inventa datos del atleta:**
ni su nivel, ni su agilidad, ni si necesita correcciones. Si no hay
perfil, se razona como si el atleta conociera el movimiento estándar
y solo lo específico (tempo, rango, pausa, formato) pidiera texto.

## Longitud

- **Por movimiento**: 1–3 viñetas. Cada viñeta, una acción.
- **Workouts**: siempre como lista por renglón (- Min 1 / - Min 2),
  nunca en una sola línea corrida.
- **Movimientos poco conocidos**: la instrucción del superíndice es de
  2–3 renglones como máximo.
- Nunca un párrafo largo: el atleta lee las instrucciones de pie, antes
  de cargar. Si el texto no cabe en una mirada, no se va a leer.
- En la app solo se ven dos renglones directos; el resto queda tras
  «Leer más».

## Reglas de lectura de keywords

Leer el texto de la sesión y del bloque (título, volumen, objetivo,
indicaciones) y buscar estas señales, en este orden de prioridad.
La primera regla que aplique manda; si hay dos señales en conflicto,
manda la más específica del bloque.

1. **Movimiento poco conocido / superíndice** → lleva instrucciones
   - "poco conocido", superíndice, "ilustración", "técnica nueva"
   - Ejemplo: un movimiento de calentamiento que el atleta no conoce →
     instrucción en 2–3 renglones con ilustración.
2. **Formato con pasos / condición** → lleva instrucciones, una por renglón
   - "EMOM", "Min 1", "Min 2", "por minuto", "si...", "hasta...",
     "escala", "max reps"
   - Ejemplo: "EMOM 20 min, Min 1 Power Clean max reps @185-225 lb,
     Min 2 200 m carrera" → lista por renglón, un minuto por renglón.
3. **Ejecución específica** → lleva instrucciones
   - "tempo", "pausa", "rango", "controlado", "sin rebotar", "fondo"
   - Ejemplo: "3x6 con pausa de 2 seg en el fondo" → la pausa va escrita.
4. **Bloque estándar conocido** → no lleva instrucciones
   - "principal", "Bench Press", "Back Squat", "Barbell Row", "3x6",
     "3x12", con series, reps y descanso completos
   - Ejemplo: "Bench Press 3x6" con descanso 2–3 min → sin texto extra.
5. **Residuo interno** → no va en la app, se reporta al entrenador
   - Razones ("porque...", "para que..."), etiquetas de lógica,
     mensajes de sistema, textos de ejemplo
   - Ejemplo: "esto va aquí para preservar el estímulo" → se quita,
     no es instrucción para el atleta.

## Reglas generales

- Las instrucciones vienen de Sheets (columna Indicaciones) y se suben
  con el script de sincronización; el glosario razona si el bloque debe
  llevarlas y qué deben contener, no reescribe las palabras del
  entrenador.
- Si el bloque no trae ninguna señal de que necesite instrucciones, no
  se inventa texto: se deja sin bloque de instrucciones y se reporta
  al entrenador solo si el bloque lo pedía y no lo trae ("sin dato").
- Si el texto de Sheets trae residuos internos, no se publican tal cual:
  se limpia lo que no es para el atleta y se reporta al entrenador
  qué se quitó.
- Las instrucciones prescritas no cambian con el check-in del atleta.
  El check-in (Readiness, sueño, dolor) decide el **ajuste** del día,
  no el texto que el atleta lee.
- Una sesión puede tener movimientos con instrucciones y movimientos sin
  ellas: el workout lleva su lista por renglón y el principal estándar
  no lleva nada. La instrucción es por movimiento, no por día.
- Cada ejercicio trabajado alimenta este glosario con sus instrucciones
  base (a grandes rasgos); la skill las usa como referencia para
  razonar, nunca para copiar y pegar.
