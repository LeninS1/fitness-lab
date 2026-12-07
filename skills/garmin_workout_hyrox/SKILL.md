# Skill: garmin_workout_hyrox

Crear en Garmin Connect (web) el workout que corresponde al entrenamiento
de la app Fitness Lab, para que el atleta lo tenga listo en su reloj
Fénix 8, con sus descansos, intervalos y objetivos, y después leer lo
que el reloj registró y contrastarlo con lo prescrito.

Lee primero el glosario: `~/workspace/hyrox-training/GLOSARIO-GARMIN-WORKOUT.md`.
Si un dato no está en la sesión de la app ni en Sheets, queda "sin dato".
Nunca inventar ritmo, FC, peso, distancia ni tiempo.

## Entrada

La sesión de la app Fitness Lab ("Sesiones de Entrenamiento"):

- Día y nombre de la sesión (ej. "Lunes 7 Dic — Pecho + deltoide anterior").
- Bloques en orden de cronograma: Instrucciones → Calentamiento →
  Movilidad → Principal → Accesorios → Workout → Video.
- Por ejercicio: nombre, sets × reps, peso con @, descanso entre sets,
  intensidad 1–10.
- Workout como lista (ej. Min 1 / Min 2, EMOM 20 min).
- Para carrera: distancia o tiempo, ritmo objetivo si existe, tipo
  (Z2, test 1 km fresco, test 1 km prefatigado, Long Run comprometida).
- Para fuerza: ejercicio, sets, reps, descanso, peso @.

## Procedimiento

### Paso 1. Decidir el tipo de workout en Garmin

- Sesión de carrera o intervalos → tipo **Run**.
- Sesión de gym / fuerza → tipo **Strength**.
- Sesión mixta (gym + workout, o carrera + simulador) → se parte en dos
  workouts: uno de fuerza y uno de carrera, o se usa el workout de
  carrera con pasos "Other" por tiempo para las estaciones. Reportar
  cómo se partió; no fingir que HYROX existe como tipo en Garmin.

### Paso 2. Traducir cada bloque a pasos de Garmin

| Bloque Fitness Lab | Paso Garmin |
|---|---|
| Calentamiento | Warm Up, por tiempo (ej. 10 min), objetivo Z2 o sin objetivo |
| Movilidad | No es un paso de Garmin; va dentro del calentamiento o como nota. No crear un paso falso |
| Principal (fuerza) | Ejercicio del catálogo, sets × reps, descanso en segundos, peso en kg |
| Accesorios (fuerza) | Ejercicio del catálogo, sets × reps, descanso en segundos, peso en kg |
| Workout EMOM / WOD | Pasos Run/Other por minuto, con Repeat; el descanso lo marca el formato (por minuto, sin extra) |
| Intervalos de carrera | Repeat [Run distancia/tiempo a ritmo objetivo + Recover tiempo] |
| Test 1 km fresco | Run 1 km, objetivo ritmo del test anterior o sin objetivo si es la primera vez |
| Test 1 km prefatigado | Mismo paso, después del simulador, en el mismo workout |
| Enfriamiento | Cool Down, por tiempo, Z2 |

Reglas de traducción:

- El descanso entre sets de fuerza va en `rest_seconds` del ejercicio,
  no como paso aparte.
- El descanso entre intervalos de carrera va como paso Recover con su
  tiempo, no como paso Rest vacío, salvo que la sesión pida pausa total.
- La intensidad 1–10 de Fitness Lab no se escribe tal cual en Garmin:
  se traduce a objetivo de Garmin solo si hay un número real detrás
  (ritmo en min/km, zona de FC, potencia). Un workout es una prueba:
  intensidad 10/10 full → objetivo de ritmo/FC del test, o sin objetivo
  y a máximo esfuerzo, reportado como tal.
- Si no hay ritmo ni FC objetivo en Sheets, el paso queda sin objetivo
  ("sin dato"), no se inventa un ritmo.

### Paso 3. Crear el workout — vía A (viable hoy, manual)

Vía recomendada hoy, porque no depende de ninguna API no oficial.

1. Entrar a connect.garmin.com con la cuenta de Garmin del atleta.
2. Training > Workouts > Create a Workout.
3. Elegir el tipo (Run o Strength).
4. Nombrar: "HYROX [día] — [sesión]", ej. "HYROX Sáb 12 Dic — 1 km fresco + simulador".
5. Añadir los pasos en orden, con su duración y su objetivo.
6. Agrupar intervalos con Repeat y poner el número de repeticiones.
7. Guardar (Save Workout).
8. Abrir el workout, pulsar **Send to Device**, elegir el Fénix 8.
9. Sincronizar el reloj (Bluetooth o Wi-Fi).

### Paso 4. Crear el workout — vía B (programática, API no oficial)

Viable, pero no oficial y con riesgo de rotura si Garmin cambia endpoints.
Solo para la propia cuenta del atleta, nunca para cuentas de terceros sin
su login en el flujo seguro.

Con `python-garminconnect` (Python 3.12+, `pip install garminconnect`):

```python
from garminconnect import Garmin
from garminconnect.workout import (
    RunningWorkout, WorkoutSegment,
    create_warmup_step, create_distance_interval_step,
    create_cooldown_step, create_repeat_group,
)
client = Garmin(email, password)  # login seguro, nunca en la repo
client.login()
workout = RunningWorkout(
    workoutName="HYROX Sáb 12 Dic — 1 km fresco + simulador",
    estimatedDurationInSecs=3600,
    workoutSegments=[...],
)
result = client.upload_running_workout(workout)
client.schedule_workout(result["workoutId"], "2026-12-12")
client.push_workout_to_device(result["workoutId"], device_id)
```

Para fuerza, `StrengthWorkout` + `create_strength_set(category,
step_order, sets, reps, rest_seconds, weight_kg)`, resolviendo el
ejercicio con `garminconnect.exercises.resolve(nombre)`.

Vía C (archivo .FIT): generar el .FIT del workout con una librería FIT
e importarlo en Garmin Connect web (Training > Workouts > Import), o
copiarlo por USB a Garmin/NewFiles del reloj. No subir un .FIT
estructurado por la API de upload de actividades: Garmin lo rechaza
como actividad.

Comparación:

| Vía | Pros | Contras |
|---|---|---|
| A. Web manual | Oficial, siempre disponible, sin código | Lenta, sesión por sesión, a mano |
| B. python-garminconnect | Automática, desde Sheets/app, programa y manda al reloj | No oficial, puede romperse, requiere login del atleta |
| C. Archivo .FIT | Portable, se puede compartir entre atletas | Hay que generar el .FIT, importar a mano en web |

Recomendación: hoy, vía A para sesiones sueltas y para validar; vía B
cuando el flujo semanal esté estable y el atleta autorice el login en
el flujo seguro. La vía C queda como respaldo para compartir workouts
entre atletas.

### Paso 5. Verificar que quedó en el reloj

1. En Garmin Connect web/app, abrir Workouts y comprobar que el workout
   existe con su nombre y sus pasos.
2. En el reloj: Training > Workouts, buscar el nombre. Si no está,
   sincronizar de nuevo (Bluetooth/Wi-Fi) y revisar que no se superó
   el límite de ~25 workouts en el reloj; borrar viejos si hace falta.
3. Antes de la sesión, el atleta abre el workout en el reloj y lo
   arranca; el reloj guía cada paso.

### Paso 6. Leer lo hecho y contrastar

Después de la sesión, leer la actividad en Garmin Connect (o por
`python-garminconnect` / `garth`):

- Por paso/lap: duración, distancia, ritmo medio, FC media y máx,
  cadencia, potencia, deriva de FC.
- Veredicto por paso: si el objetivo se cumplió (hit/miss, cuánto fuera).
- Umbral de lactato, VO2máx y tiempo de recuperación: solo si el reloj
  los trae; si no, "sin dato".
- Contrastar prescrito vs hecho: ritmo prescrito vs ritmo real por
  intervalo, caída de ritmo entre intervalos, deriva de FC a mismo
  ritmo, recuperación de FC en descansos.
- Entregar el contraste como números, sin promediar ni corregir el dato
  del reloj. Ese contraste alimenta el ajuste diario/semanal (skills de
  check-in y escala del día).

## Qué no hacer

- No inventar ritmo, FC, peso, distancia ni tiempo que no esté en
  Sheets o en la sesión.
- No crear un workout de tipo HYROX: no existe en Garmin.
- No guardar la contraseña de Garmin en la repo, en Sheets ni en
  archivos de la app.
- No subir .FIT estructurados como si fueran actividades hechas.
- No prometer lactato por paso: Garmin no lo mide así; el umbral de
  lactato es una estimación de la actividad, no un dato de laboratorio.
