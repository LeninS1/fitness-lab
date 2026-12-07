# Generador de workouts de Garmin desde Fitness Lab

La skill (`garmin_workout_hyrox`) crea los workouts, no a mano: este
script traduce una sesión de "Sesiones de Entrenamiento" (bloques,
sets x reps, descanso, intensidad) a la definición de workout de
Garmin con `python-garminconnect`, lista para subirse.

## Qué genera

A partir de `session_monday_2026-12-07.json` (sesión real de Lenin,
lunes 7 Dic, verificada por el endpoint de Apps Script):

1. **StrengthWorkout** — "HYROX Lunes 7 Dic — Pecho + deltoide
   anterior + core/oblicuos": calentamiento 10 min + 5 ejercicios.
   - Bench Press 3x6, descanso 180 s (BENCH_PRESS / BARBELL_BENCH_PRESS)
   - Chest Fly 3x12, descanso 90 s → aproximado a Dumbbell Flye (FLYE)
   - Strict Press 3x8, descanso 90 s (SHOULDER_PRESS / STRICT_PRESS)
   - Hanging Leg Raise 3x10 (rango 10-12), descanso 60 s (LEG_RAISE)
   - Pallof Press 3x12, descanso 60 s → aproximado a Cable Core Press (CORE)
   - El descanso va en `rest_seconds` de cada ejercicio, no como paso aparte.
2. **FitnessEquipmentWorkout** — "HYROX Lunes 7 Dic — Test Row 1,000 m
   fresco": el remo no es carrera, así que no se usa RunningWorkout.
   Duración objetivo 204 s = marca anterior real 3:23.8 (9 Nov 2026).

La sesión mixta se parte en dos workouts: no existe tipo HYROX en Garmin.

## Sin dato (nunca inventado)

- Peso @ de cada ejercicio: la sesión no lo trae, queda `weight_kg: null`.
- Duración del calentamiento: estimación 10 min (5 min en el test de remo).
- Ritmo objetivo del test de remo: solo la marca anterior, sin ritmo inventado.
- Duración total estimada: suma con 45 s por serie de trabajo, estimación.

## Cómo correrlo

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/python generator.py session_monday_2026-12-07.json
# genera garmin_workouts_monday_2026-12-07.json (los 2 payloads)
```

Requisito: `pip install "garminconnect[workout]"` — sin el extra
`[workout]` no se instala `pydantic` y los modelos de workout fallan
(`ExecutableStep() takes no arguments`). Probado con garminconnect
0.3.22, Python 3.12.

## Archivos .FIT — la vía para los demás atletas

La vía programática solo puede manipular la cuenta de Garmin a la
que se tiene acceso, la de Lenin. Para los demás atletas la skill
razona el workout y **deposita el archivo .FIT en el entrenamiento**:
el atleta lo descarga y lo importa en su propia cuenta. Así de
sencillo: la skill crea el archivo, el atleta lo importa, nadie
entra a la cuenta de nadie.

Por defecto `generator.py` escribe, junto al JSON, los dos .FIT en
esta misma carpeta:

- `hyrox-lunes-7-dic-fuerza.fit` (3,443 bytes): 26 pasos — calentamiento
  10 min + 15 series (1 paso por serie, con su ejercicio del catálogo
  FIT y sus reps) + 10 pasos de descanso entre series (180 s en el
  principal, 90 s accesorios, 60 s core/tibial). El descanso no es un
  bloque aparte: es un paso REST dentro del workout.
- `hyrox-lunes-7-dic-test-row-1000m.fit` (565 bytes): 3 pasos —
  calentamiento 5 min, test Row 1,000 m 204 s (marca anterior real),
  enfriamiento 5 min.

Escritura con `fit-tool` (SDK 21.222.0, `fit_writer.py`), mensajes
file_id (type=WORKOUT) / workout / workout_step del perfil FIT, con
message_index secuencial 0..n-1. Verificado releyendo los archivos
con `fitparse` (CRC válido, 26 y 3 pasos, ejercicios resueltos).

### Cómo lo descarga e importa el atleta

1. En el entrenamiento, descarga el archivo .FIT de su sesión.
2. En **Garmin Connect web** (connect.garmin.com, en el navegador;
   la app del móvil no importa archivos): Training & Planning >
   Workouts > Import > elegir el .fit > aparece en su biblioteca >
   Send to Device > sincronizar el reloj.
3. O por USB: conectar el reloj, copiar el .fit a `Garmin/NewFiles`,
   el reloj lo importa solo. Aparece en Training > Workouts.

## Qué falta para subirlo de verdad

1. **Credenciales de Garmin de Lenin, en flujo seguro, nunca en la
   repo ni en Sheets.** El script solo las lee del entorno:
   `GARMIN_EMAIL` y `GARMIN_PASSWORD`. Con MFA activado, el login
   puede pedir un código; eso se hace en el momento, no se guarda.
2. Correr con `--upload`:
   ```bash
   GARMIN_EMAIL=... GARMIN_PASSWORD=... \
     .venv/bin/python generator.py session_monday_2026-12-07.json --upload
   ```
   Sube con `upload_strength_workout` / `upload_workout`, y luego
   hay que programarlo (`schedule_workout`) y mandarlo al reloj
   (`push_workout_to_device`, device_id del Fénix 8).
3. Verificar en el reloj: Training > Workouts. Límite ~25 workouts
   en el reloj; borrar viejos si hace falta.
4. Después de la sesión, leer la actividad y contrastar prescrito
   vs hecho (tiempos por paso, FC media/máx, deriva, recuperación
   en descansos, lactato estimado) — eso es el paso 6 de la skill,
   todavía no está en este script.

## Correcciones a la skill documentada

- La firma real de `create_strength_set` en garminconnect 0.3.22 es
  `(category, step_order, sets, reps, rest_seconds, exercise_name='',
  weight_kg=None)`, no `(category, sets, reps, rest_seconds, weight_kg)`
  como decía la skill. Este generador usa la firma real; conviene
  corregir la skill y el glosario.
- `resolve("Chest Fly")` devuelve `None`; el par real es
  "Dumbbell Fly" (FLYE / DUMBBELL_FLYE). `resolve("Pallof Press")`
  también devuelve `None`; lo más cercano es "Cable Core Press".
