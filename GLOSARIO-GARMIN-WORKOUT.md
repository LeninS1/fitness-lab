# Glosario — Workout estructurado en Garmin (Garmin Connect / reloj)

Glosario general, no puntual de un momento. Explica qué significa cada valor,
su importancia y cómo se conforma, para que la skill razone sobre él sin inventar.

## 1. Qué es un workout estructurado en Garmin

Un workout estructurado es una sesión escrita como una lista de pasos que el
reloj guía paso a paso: pita/vibra al terminar cada paso, muestra el objetivo
del paso en curso (ritmo, FC, potencia, distancia, tiempo) y registra cada
paso como un lap separado. El atleta corre la sesión en vez de mirar el
cronómetro. Se crea una vez en Garmin Connect (web o app), se manda al reloj
y se arranca desde el menú de workouts del reloj.

No es lo mismo que una actividad: la actividad es lo que ya se hizo (el
registro); el workout es la plantilla de lo que se va a hacer. Un workout se
puede repetir; una actividad, no.

## 2. Pasos de un workout

| Paso | Qué es | Cuándo se usa |
|---|---|---|
| Calentamiento (Warm Up) | Esfuerzo suave antes del trabajo | Inicio de la sesión |
| Trabajo (Run / Bike / Swim / otro) | El intervalo o bloque de trabajo | Intervalo, tempo, bloque principal |
| Recuperación (Recover) | Esfuerzo suave entre pasos de trabajo | Entre intervalos |
| Descanso (Rest) | Paso sin actividad | Pausa entre series o bloques |
| Enfriamiento (Cool Down) | Esfuerzo suave para terminar | Final de la sesión |
| Otro (Other) | Lo que no encaja en lo anterior | Estaciones HYROX, transiciones |

Cada paso lleva dos cosas obligatorias:

- **Duración (cuándo termina el paso):** tiempo, distancia, pulsación del
  botón de lap, calorías, FC (hasta llegar a un valor o salir de él) o
  potencia. Si no se define, el paso es abierto y solo termina a mano.
- **Objetivo de intensidad (qué tan fuerte):** ritmo (pace), cadencia,
  zona de FC o zona de potencia. El reloj avisa cuando el atleta se sale
  del rango. Sin objetivo, el paso solo mide, no guía.

Los pasos de trabajo y recuperación se agrupan con **Repeat** (repetir N
veces): por ejemplo, repetir 5 veces [Run 1 km a ritmo X + Recover 2 min].
También existe **Repeat Until** (repetir hasta una condición).

## 3. Tipos de workout en Garmin Connect

- **Carrera (Run):** pasos por tiempo/distancia, objetivo ritmo, FC o
  potencia de carrera. Es el tipo que sirve para intervalos, tempo, Z2,
  tests de 1 km y Long Run.
- **Fuerza (Strength):** en vez de pasos de carrera, ejercicios del
  catálogo de Garmin (1.527 ejercicios en 47 categorías) con sets, reps o
  tiempo, descanso entre sets y peso opcional. Sirve para gym: Bench Press,
  Back Squat, Barbell Row, Hip Thrust, etc. Cada ejercicio debe resolverse
  a su par categoría/ejercicio del catálogo; si no existe, se usa el más
  cercano o un paso genérico, y se reporta, no se inventa otro ejercicio.
- **Ciclismo, natación, multisport, equipo de fitness:** mismo esquema,
  con sus propios pasos y objetivos.
- **HYROX no existe como tipo:** no hay tipo "HYROX" ni estaciones
  (SkiErg, Sled Push/Pull, Burpee Broad Jump, Wall Balls, Farmer Carry,
  Lunges, Row). Las estaciones se representan como pasos "Other" por
  tiempo o por repeticiones, o como un workout de fuerza/carrera según el
  bloque. El simulador completo no cabe en un solo workout de Garmin tal
  cual; se parte en bloques (carrera + estación) o se guía por tiempo.

## 4. Qué datos lleva cada paso

- Nombre del workout y tipo de deporte.
- Orden de los pasos y repeticiones.
- Duración de cada paso (tiempo o distancia).
- Objetivo de cada paso (ritmo, zona de FC, potencia, o ninguno).
- Para fuerza: ejercicio, sets, reps, descanso en segundos, peso en kg.
- Duración total estimada (en segundos).

Todo lo demás (fecha, atleta, día de la semana) es programación, no parte
del workout: se agenda en el calendario de Garmin Connect o se manda al
reloj sin fecha.

## 5. Cómo llega el workout al reloj

1. Se crea en Garmin Connect web (connect.garmin.com, Training >
   Workouts > Create a Workout) o en la app (More > Training & Planning >
   Workouts > Create a Workout). La web es más rápida con teclado para
   sesiones largas.
2. Se guarda con nombre, por ejemplo "HYROX Lun 7 Dic — Pecho + 1 km".
3. Se abre el workout y se pulsa **Send to Device** (icono de reloj con
   flecha) y se elige el reloj, o se agenda en el calendario.
4. Se sincroniza el reloj (Bluetooth con el teléfono o Wi-Fi). El workout
   queda en el reloj en Training > Workouts.
5. Límite del reloj: unas 25 workouts no programados en el dispositivo.
   Hay que borrar los viejos antes de mandar muchos nuevos.

Otras vías para meter un workout:

- **Importar archivo .FIT de workout:** en Garmin Connect web,
  Training > Workouts > Import, se sube el .FIT (o .zwo de Zwift). La app
  de móvil no importa archivos de workout. También se puede copiar el
  .FIT por USB a la carpeta Garmin/NewFiles del reloj (en Fenix, por MTP).
- **Archivo .FIT generado por código:** librerías FIT (por ejemplo
  fit-tool / fitencode) pueden escribir un workout estructurado. Garmin
  acepta .FIT de workout importado por web, pero **no** acepta subir por
  API un .FIT estructurado como si fuera una actividad ya hecha: son
  dos cosas distintas.

## 6. Vía por API no oficial (programática)

Garmin **no ofrece API pública para particulares**. Lo que existe es
no oficial, usa los mismos endpoints privados que la web/app de Garmin,
y puede cambiar sin aviso. No está sancionado por los términos de Garmin;
sirve para la propia cuenta y los propios datos.

- **python-garminconnect** (`pip install garminconnect`, Python 3.12+):
  364 métodos. Para workouts: clases tipadas `RunningWorkout`,
  `CyclingWorkout`, `SwimmingWorkout`, `StrengthWorkout`,
  `MultiSportWorkout`, `FitnessEquipmentWorkout`, con ayudantes
  `create_warmup_step`, `create_interval_step`,
  `create_distance_interval_step`, `create_cooldown_step`,
  `create_repeat_group`, `create_strength_set(category, step_order,
  sets, reps, rest_seconds, weight_kg)`. Subida con
  `upload_running_workout(workout)` / `upload_strength_workout(workout)`,
  programación con `schedule_workout(workout_id, fecha)` y envío al
  reloj con `push_workout_to_device(workout_id, device_id)`.
- **garth** (`pip install garth`): autenticación SSO OAuth1/OAuth2 con
  refresco automático, cliente de la API de Connect. Sirve para leer
  datos y para subir archivos .FIT de actividades ya hechas; **no**
  acepta subir .FIT estructurados como workouts por esa vía.
- **garmin-connect-api** (MCP/CLI sobre python-garminconnect): crea
  workouts de carrera, fuerza, natación, los programa y los manda al
  reloj; lee actividades con detalle por set.

Autenticación: login con correo y contraseña de Garmin, con MFA si está
activado; el token se guarda en local y se refresca. La contraseña nunca
va en la repo ni en Sheets; solo en el flujo seguro de conexión.

## 7. Qué se puede leer después y contrastar

Cuando el atleta hace el workout en el reloj, Garmin registra la
actividad con cada paso como un lap. De ahí se lee, por paso y en total:

- **Tiempos de intervalo:** duración y distancia de cada lap/paso, ritmo
  medio por paso, ritmo del primer y último intervalo (fade).
- **Intensidades:** FC media y máxima por paso, % de FC máxima, zona de
  FC por paso, potencia media/normalizada (si el reloj la mide), cadencia.
- **Latidos por minuto:** FC media/máx por paso, deriva de FC (HR drift)
  entre primera y segunda mitad, recuperación de FC en los descansos.
- **Lactato:** Garmin estima el **umbral de lactato** (ritmo y FC de
  umbral) solo cuando el reloj lo detecta en una actividad con FC de
  pecho (HRM 600) y ritmo sostenido; no es un valor por paso, es un
  valor de la actividad. No se inventa: si el reloj no lo trae, queda
  "sin dato".
- **Otros por paso:** potencia, oscilación vertical, tiempo de contacto
  con el suelo, ratio vertical, longitud de zancada (carrera con HRM).
- **VO2máx, tiempo de recuperación, Training Effect:** valores de la
  actividad, no por paso.
- **Veredicto por paso:** si el paso tenía objetivo, Garmin compara lo
  hecho contra el objetivo (hit/miss y cuánto fuera, en s/km para ritmo).

Con eso se contrasta, cuantitativa, matemática y físicamente: lo
prescrito (ritmo/FC/descanso del workout) contra lo hecho (ritmo/FC/
tiempo real por paso), la caída de ritmo entre intervalos (fatiga), la
deriva de FC a mismo ritmo (erosión de la capacidad de suministrar
fuerza), y la recuperación de FC en los descansos (si el descanso fue
suficiente). Esa es la información que luego alimenta el ajuste
diario/semanal.

## 8. Limitaciones que no se pueden saltar

- Garmin no tiene tipo HYROX ni estaciones; el simulador se aproxima
  con pasos Other/tiempo, no se mide en el reloj como estación.
- Un workout de fuerza en Garmin no guía la barra ni mide la carga real;
  solo registra sets/reps/descanso que el atleta confirma en el reloj.
- El reloj no estima lactato por paso ni en tiempo real como dato de
  laboratorio; el umbral de lactato de Garmin es una estimación del
  reloj, no una medición de sangre.
- VO2máx solo se estima con carreras GPS al aire libre; sin GPS no hay
  estimación.
- La API no oficial puede romperse si Garmin cambia sus endpoints; la
  vía web manual siempre sigue disponible.
- Máximo ~25 workouts en el reloj; hay que limpiar los viejos.
- Los datos del reloj son solo lectura: el atleta no los edita, y la
  skill nunca inventa un valor que el reloj no trajo.

## Fuentes

- Garmin Connect, crear workout (web y app): connect.garmin.com,
  Training > Workouts > Create a Workout.
- textfit.app — How to Create a Workout in Garmin Connect.
- 8020endurance.com — How To Load a FIT File on Your Garmin Device.
- negative-split.run — Complete Guide to FIT Files.
- python-garminconnect (cyberjunky), README y módulo workout.
- garth (PyPI), documentación de upload.
- garmin-connect-api (PyPI), v0.2.
