#!/usr/bin/env python3
"""Escritura de workouts de Garmin en archivo .FIT (vía para otros atletas).

Por qué .FIT y no la API: la vía programática (python-garminconnect)
solo puede manipular la cuenta de Garmin a la que se tiene acceso, la
de Lenin. Para los demás atletas la skill razona el workout y deposita
el archivo .FIT en el entrenamiento; el atleta lo descarga y lo importa
en su propia cuenta, sin que nadie entre a ella.

Formato: archivo FIT de workout (file_id type=WORKOUT), con los
mensajes file_id / workout / workout_step del perfil FIT de Garmin,
escrito con fit-tool (SDK 21.222.0), siguiendo su ejemplo oficial
write_workout_example.py. Sin librería externa de escritura a medida:
fit-tool es la que codifica, con CRC de cabecera y de archivo.

Diseño de los pasos (sin inventar datos):
- Fuerza: un paso por serie, no grupos de repetición. Cada serie es
  un workout_step con duration_type=REPS, duration_reps=reps, con su
  exercise_category / exercise_name del catálogo FIT. El descanso NO
  es un bloque aparte: es un paso de intensidad REST con
  duration_type=TIME y duration_time=descanso en segundos, entre
  serie y serie (no después de la última serie del ejercicio).
- Test de remo: 3 pasos (calentamiento 5 min / intervalo 204 s /
  enfriamiento 5 min), duración objetivo = marca anterior real
  3:23.8, sin ritmo inventado; el intervalo lleva exercise
  INDOOR_ROW / ROWING_MACHINE.
- Peso: la sesión no trae peso @, así que exercise_weight queda sin
  poner (sin dato), nunca inventado.
- Intensidad 1-10 de Fitness Lab no se escribe en el .FIT: solo se
  traduce si hay ritmo/FC/potencia real detrás.

Importación por el atleta (Garmin Connect web, no la app del móvil):
  connect.garmin.com > Training & Planning > Workouts > Import >
  elegir el .fit > Send to Device > sincronizar el reloj.
O por USB: conectar el reloj, copiar el .fit a Garmin/NewFiles, y el
reloj lo importa solo; aparece en Training > Workouts.
"""
from __future__ import annotations

import datetime
from pathlib import Path

from fit_tool.fit_file_builder import FitFileBuilder
from fit_tool.profile.messages.file_id_message import FileIdMessage
from fit_tool.profile.messages.workout_message import WorkoutMessage
from fit_tool.profile.messages.workout_step_message import WorkoutStepMessage
from fit_tool.profile.profile_type import (
    BenchPressExerciseName,
    CoreExerciseName,
    ExerciseCategory,
    FileType,
    FlyeExerciseName,
    IndoorRowExerciseName,
    Intensity,
    LegRaiseExerciseName,
    Manufacturer,
    ShoulderPressExerciseName,
    Sport,
    SubSport,
    WorkoutStepDuration,
    WorkoutStepTarget,
)

# Ejercicio de Fitness Lab -> (categoría FIT, ejercicio FIT).
# Verificado contra el catálogo de Garmin (garminconnect) y el perfil FIT.
FIT_EXERCISES = {
    "Bench Press": (ExerciseCategory.BENCH_PRESS,
                    BenchPressExerciseName.BARBELL_BENCH_PRESS),
    "Chest Fly": (ExerciseCategory.FLYE,
                  FlyeExerciseName.DUMBBELL_FLYE),  # aproximado, sin par exacto
    "Strict Press": (ExerciseCategory.SHOULDER_PRESS,
                     ShoulderPressExerciseName.STRICT_PRESS),
    "Hanging Leg Raise": (ExerciseCategory.LEG_RAISE,
                          LegRaiseExerciseName.HANGING_LEG_RAISE),
    "Pallof Press": (ExerciseCategory.CORE,
                     CoreExerciseName.CABLE_CORE_PRESS),  # aproximado
}


def _file_id() -> FileIdMessage:
    msg = FileIdMessage()
    msg.type = FileType.WORKOUT
    msg.manufacturer = Manufacturer.GARMIN
    msg.product = 0
    msg.time_created = round(datetime.datetime.now().timestamp() * 1000)
    return msg


def _build(name: str, sport: Sport, steps: list[WorkoutStepMessage],
           description: str = "", sub_sport=None) -> bytes:
    workout = WorkoutMessage()
    workout.message_index = 0
    workout.workout_name = name
    workout.sport = sport
    if sub_sport is not None:
        workout.sub_sport = sub_sport
    workout.num_valid_steps = len(steps)
    if description:
        workout.workout_description = description
    for i, step in enumerate(steps):
        # message_index secuencial 0..n-1: Garmin lo exige para ordenar
        # los pasos del workout; sin él el paso se lee como inválido.
        step.message_index = i
    builder = FitFileBuilder(auto_define=True, min_string_size=50)
    builder.add(_file_id())
    builder.add(workout)
    builder.add_all(steps)
    return builder.build().to_bytes()


def _step(name: str, intensity: Intensity, duration_type,
          notes: str = "", **kwargs) -> WorkoutStepMessage:
    step = WorkoutStepMessage()
    step.workout_step_name = name
    step.intensity = intensity
    step.duration_type = duration_type
    step.target_type = WorkoutStepTarget.OPEN
    step.target_value = 0
    if notes:
        step.notes = notes
    for key, value in kwargs.items():
        setattr(step, key, value)
    return step


def build_strength_fit(session: dict, exercises: list[dict],
                       warmup_seconds: int = 600) -> bytes:
    """Fuerza de hoy como .FIT: 1 paso por serie + descanso entre series."""
    steps: list[WorkoutStepMessage] = [
        _step(f"Calentamiento {warmup_seconds // 60} min", Intensity.WARMUP,
              WorkoutStepDuration.TIME, duration_time=float(warmup_seconds)),
    ]
    for ex in exercises:
        category, fit_name = FIT_EXERCISES.get(ex["name"], (None, None))
        for serie in range(1, ex["sets"] + 1):
            kwargs = {}
            if ex.get("weight_kg") is not None:
                kwargs["exercise_weight"] = float(ex["weight_kg"])
            if category is not None:
                kwargs["exercise_category"] = category
                kwargs["exercise_name"] = fit_name
            steps.append(_step(
                f"{ex['name']} {ex['sets']}x{ex['reps']} — serie {serie}",
                Intensity.ACTIVE, WorkoutStepDuration.REPS,
                notes=f"{ex['name']} {ex['sets']}x{ex['reps']}"
                      + (f" (rango {ex['reps_range']})" if ex.get("reps_range") else "")
                      + f", descanso {ex['rest_seconds']} s",
                duration_reps=ex["reps"], **kwargs))
            if serie < ex["sets"]:
                steps.append(_step(
                    f"Descanso {ex['rest_seconds']} s", Intensity.REST,
                    WorkoutStepDuration.TIME,
                    duration_time=float(ex["rest_seconds"])))
    name = f"HYROX {session['day']} — {session['session']}"
    return _build(name, Sport.TRAINING, steps,
                  f"{session['goal']}. Intensidad {session['intensity']}. "
                  "Peso: sin dato (la sesión no trae @).")


def build_row_test_fit(session: dict, row_test_seconds: int = 204,
                       warmup_seconds: int = 300) -> bytes:
    """Test de remo 1,000 m fresco como .FIT (3 pasos)."""
    steps = [
        _step(f"Calentamiento {warmup_seconds // 60} min", Intensity.WARMUP,
              WorkoutStepDuration.TIME, duration_time=float(warmup_seconds)),
        _step("Test Row 1,000 m fresco", Intensity.ACTIVE,
              WorkoutStepDuration.TIME,
              notes="Test fresco Row 1,000 m, antes del gym. "
                    "Marca anterior 3:23.8 (9 Nov 2026). Sin objetivo de ritmo.",
              duration_time=float(row_test_seconds),
              exercise_category=ExerciseCategory.INDOOR_ROW,
              exercise_name=IndoorRowExerciseName.ROWING_MACHINE),
        _step("Enfriamiento 5 min", Intensity.COOLDOWN,
              WorkoutStepDuration.TIME, duration_time=float(warmup_seconds)),
    ]
    name = f"HYROX {session['day']} — Test Row 1,000 m fresco"
    return _build(name, Sport.FITNESS_EQUIPMENT, steps,
                  "Test fresco Row 1,000 m. Marca anterior 3:23.8 (9 Nov 2026).")


def write_fit_files(session: dict, exercises: list[dict],
                    out_dir: Path) -> list[Path]:
    """Escribe los dos .FIT de la sesión y devuelve sus rutas."""
    out_dir.mkdir(parents=True, exist_ok=True)
    strength = out_dir / "hyrox-lunes-7-dic-fuerza.fit"
    row = out_dir / "hyrox-lunes-7-dic-test-row-1000m.fit"
    strength.write_bytes(build_strength_fit(session, exercises))
    row.write_bytes(build_row_test_fit(session))
    return [strength, row]
