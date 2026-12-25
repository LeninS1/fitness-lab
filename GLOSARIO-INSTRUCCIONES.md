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

En la app llevan el título **INSTRUCCIONES:** en mayúsculas y debajo las
viñetas (Lenin, 25 Dic 2026). En computadora se ven completas; en
celular, las 2 primeras y «Leer más». Nunca se corta una viñeta a media
línea.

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
| Movimiento estándar (Bench Press, Lateral Raise…) | Sí, si tiene entrada en el glosario (Lenin, 25 Dic 2026: más ejercicios con indicaciones, pero no genéricas). Lo que dice es propio de ese movimiento. |
| Movimiento sin entrada en el glosario | No. Se queda sin texto; no se rellena con algo general. |
| Bloque de descanso o de vuelta a la calma | No, salvo una indicación concreta (por ejemplo, duración). |

Lectura de la tabla: las instrucciones cubren lo que el atleta no puede
deducir de los números. Si series, reps, carga y descanso ya lo dicen
todo, el movimiento no lleva instrucciones y no se inventa texto para
rellenar. Un movimiento sin instrucciones no es un hueco: es una
decisión.

## Cómo se arma la tarjeta (25 Dic 2026)

Lo ejecuta `instrucciones.js`, que lee los `GLOSARIO-MOVIMIENTOS-*.md`
cada vez que se abre la app. No hay textos copiados en el código.

**Orden de las viñetas**, sin repetir ideas:

1. Lo que el entrenador escribió en la hoja para ese ejercicio.
2. Lo que «Indicaciones por bloque» del día diga de ese movimiento
   («Jefferson Curl ligero, cadera fija» va en su tarjeta). La viñeta
   debe empezar con el nombre del movimiento.
3. El tempo `(X3X1)` en palabras.
4. «Del entrenador» en el glosario: texto que Lenin dictó.
5. El nivel del atleta para ese movimiento.
6. El error más común con su corrección: «Si la barra se aleja del
   cuerpo, baja la carga». Siempre cabe.

**Cuántas:** 3; hasta 4 si el movimiento es técnico; 2 si es simple y el
atleta es Avanzado o Elite.

**Qué nivel:** se detecta por atleta y por movimiento.

| Dato que hay | Nivel |
|---|---|
| «Nivel» en «Perfil y objetivos» | Ese. Si es un rango («Intermedio/avanzado»), el bajo en movimientos técnicos y el alto en los demás. |
| Solo «Años entrenando» | <0.5 Primerizo, <1.5 Principiante, <4 Intermedio, <8 Avanzado, 8+ Elite; un nivel menos en movimientos técnicos. Cortes propuestos, a revisar con Lenin. |
| Nada | Intermedio. |

**Aproximación:** usa como máximo el nivel Principiante, porque ahí se
repasa la técnica; la serie de trabajo lleva el suyo.

**Con tempo prescrito** no se muestran viñetas del glosario que digan
otros segundos.

**Después, con video:** cada error del glosario está escrito como se ve.
Cuando Mechanics Lab detecte cuál comete el atleta, la tarjeta podrá
elegir esa corrección en lugar de la más común. Hoy eso no existe.

## Niveles de instrucción (regla 9 Dic 2026)

Cada movimiento de los `GLOSARIO-MOVIMIENTOS-<FAMILIA>.md` trae sus
instrucciones en **5 niveles** (dos niveles vecinos pueden compartir
texto):

1. **Primerizo** — nunca lo ha hecho: qué es, paso a paso básico, seguridad.
2. **Principiante** — ya lo conoce: técnica básica, errores comunes.
3. **Intermedio** — domina la técnica: tempo, rango, respiración.
4. **Avanzado** — ejecución pulida: control, carga, progresión.
5. **Elite** — ejecución de competencia: detalle fino, eficiencia.

El nivel se detecta como dice la tabla de arriba: el mismo movimiento
se explica distinto a un primerizo que a un elite, y al mismo atleta se
le habla distinto en un Power Clean que en un curl. Cada nivel lleva 1–3 viñetas cortas,
sin inventar datos del atleta, solo técnica del movimiento.

## Proceso retroalimentativo

Las instrucciones base que se guardaban aquí por ejercicio pasaron a la
entrada de cada movimiento, bajo **Del entrenador** (25 Dic 2026). Cuando
Lenin dicte o corrija una indicación, se escribe ahí y la app la muestra
sin tocar código. Las de Chest Fly y Strict Press («controla el peso»,
«rango completo») se retiraron por genéricas: servían para cualquier
ejercicio.

## Perfil del atleta (lo que falta)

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
4. **Bloque estándar conocido** → lleva las de su entrada en el glosario
   - "principal", "Bench Press", "Back Squat", "Barbell Row", "3x6",
     "3x12", con series, reps y descanso completos
   - Ejemplo: "Bench Press 3x6" → sus viñetas de colocación y el error
     más común; nada que sirva igual para otro ejercicio.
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
