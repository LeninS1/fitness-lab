# Skill: instrucciones_hyrox

Razonar si un bloque de entrenamiento Fitness Lab HYROX lleva
instrucciones, qué deben contener y qué no, a partir de su texto,
sin inventar datos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-INSTRUCCIONES.md`.
Compatible con `~/workspace/custom-skills/cronograma_hyrox/SKILL.md`:
las instrucciones van al inicio de la sesión, antes del calentamiento.
Variable Instrucciones: texto explícito para el atleta, 1–3 renglones
por bloque. Nunca un párrafo, nunca texto interno.

## Qué debe decir y qué no

- **Sí**: qué hacer (una acción por renglón), en qué orden, cómo
  (tempo, rango, carga `@`, pausa), cuándo parar o qué cuenta como
  hecho, seguridad solo si hay un riesgo concreto.
- **No**: residuos de instrucciones internas, razones por las que va
  cada cosa, etiquetas de lógica interna, textos de ejemplo, mensajes
  de sistema, referencias a columnas de Sheets. Solo lo que el
  entrenador dijo explícitamente para el atleta, lo esencial para
  entrenar.

## Procedimiento

1. Leer la sesión de Sheets: bloque, título, volumen, objetivo,
   indicaciones (columna Indicaciones).
2. Decidir si el bloque lleva instrucciones, buscando señales en este
   orden de prioridad (la primera que aplique manda; si hay conflicto,
   manda la más específica del bloque):
   - Movimiento poco conocido / superíndice → sí, 2–3 renglones con
     ilustración si existe.
   - Formato con pasos / condición ("EMOM", "Min 1", "Min 2",
     "por minuto", "si...", "hasta...", "escala", "max reps") → sí,
     una instrucción por renglón, nunca en una sola línea corrida.
   - Ejecución específica ("tempo", "pausa", "rango", "controlado",
     "sin rebotar") → sí, lo específico va escrito.
   - Bloque estándar conocido ("Bench Press", "Back Squat", "3x6",
     "3x12") con series, reps y descanso completos → no lleva
     instrucciones; no rellenar.
   - Residuo interno (razones, etiquetas de lógica, mensajes de
     sistema, textos de ejemplo) → no va en la app; se reporta al
     entrenador qué se quitó.
3. Si el bloque pide instrucciones y Sheets no trae ninguna, no
   inventar: dejar "sin dato" y reportar al entrenador.
4. Verificar longitud y tono: 1–3 renglones por bloque, imperativo
   directo, en español, peso siempre con `@`. Workouts siempre como
   lista por renglón (- Min 1 / - Min 2).
5. Las instrucciones prescritas no cambian con el check-in del atleta;
   el check-in decide el ajuste del día, no el texto que el atleta lee.

## Ejemplos

- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb, Min 2 200 m carrera**
  (Temo, lunes, workout): formato con pasos → **sí, lista por renglón**:
  "- Min 1: Power Clean max reps @185-225 lb" / "- Min 2: 200 m carrera".
- **Bench Press 3x6** (Lenin, lunes, principal; ejemplo de diciembre
  2026, fase hipertrofia): bloque estándar conocido, series, reps y
  descanso completos → **sin instrucciones**.
- **Movimiento poco conocido de calentamiento** (superíndice formal):
  → **sí, 2–3 renglones** con ilustración, sin la razón por la que va
  en el calentamiento.
- **Long Run comprometida + medio simulador 4x (1 km a ritmo de 1 km fresco)**
  (Lenin, sábado): formato con pasos → **sí**, el orden de los
  intervalos va por renglón.
- **Texto de Sheets con "esto va aquí para preservar el estímulo"**:
  razón interna, no instrucción → **se quita y se reporta** al
  entrenador; no se publica tal cual.

## Lo que no se hace

- No inventar instrucciones si el bloque no trae señal de necesitarlas
  ni dato en Sheets.
- No rellenar un bloque estándar con texto para que "no se vea vacío".
- No publicar residuos internos: razones, etiquetas de lógica, mensajes
  de sistema o textos de ejemplo.
- No reescribir las palabras del entrenador: el glosario razona si el
  bloque lleva instrucciones y qué deben contener; el texto es de Sheets.
- No usar el check-in del atleta para cambiar las instrucciones prescritas.
- No poner las instrucciones en medio del bloque ni después del principal:
  van al inicio de la sesión, antes del calentamiento.
