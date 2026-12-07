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

El orden del cronograma pone las instrucciones al inicio de la sesión
(ver `GLOSARIO-CRONOGRAMA.md`): Instrucciones → Calentamiento →
Movilidad → Principal → Accesorios → Workout → Video. El atleta las lee
antes de empezar, no en medio del bloque.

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

- **Qué hacer**: la acción, en imperativo, una por renglón.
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

## Cuándo un bloque necesita instrucciones y cuándo no

Parámetros generales, no de un momento puntual.

| El bloque... | ¿Lleva instrucciones? |
|---|---|
| Movimiento poco conocido por el atleta | Sí. Instrucción en 2–3 renglones y, si existe, ilustración con superíndice formal (ver `GLOSARIO-ILUSTRACIONES.md`). |
| Ejecución específica (tempo, rango, pausa, carga `@`) | Sí. Lo específico es justo lo que hay que escribir. |
| Formato con pasos (EMOM por minutos, intervalos, simulador) | Sí. Cada paso en su renglón, nunca en una sola línea corrida. |
| Regla de parada o de escala ("si...", "hasta...") | Sí. La condición es parte de la instrucción. |
| Movimiento estándar que el atleta ya conoce, con series, reps y descanso completos | No. Series, reps y descanso ya dicen todo; añadir texto es rellenar. |
| Bloque de descanso o de vuelta a la calma | No, salvo una indicación concreta (por ejemplo, duración). |

Lectura de la tabla: las instrucciones cubren lo que el atleta no puede
deducir de los números. Si series, reps, carga y descanso ya lo dicen
todo, el bloque no lleva instrucciones y no se inventa texto para
rellenar.

## Longitud

- **Por bloque**: 1–3 renglones. Cada renglón, una acción.
- **Workouts**: siempre como lista por renglón (- Min 1 / - Min 2),
  nunca en una sola línea corrida.
- **Movimientos poco conocidos**: la instrucción del superíndice es de
  2–3 renglones como máximo.
- Nunca un párrafo largo: el atleta lee las instrucciones de pie, antes
  de cargar. Si el texto no cabe en una mirada, no se va a leer.

## Tono

- Directo, en imperativo, en segunda persona implícita.
- Sin motivación ("¡vamos!", "¡tú puedes!"), sin explicaciones del
  porqué, sin rodeos.
- En español, con el peso siempre con `@` (por ejemplo
  "Power Clean max reps @185-225 lb").
- Sin abreviaturas inventadas; si un término necesita explicación, esa
  explicación es la instrucción del superíndice, no una nota aparte.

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
- Una sesión puede tener bloques con instrucciones y bloques sin ellas:
  el workout lleva su lista por renglón y el principal estándar no
  lleva nada. La instrucción es por bloque, no por día.
