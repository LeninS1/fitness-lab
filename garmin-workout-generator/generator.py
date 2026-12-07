#!/usr/bin/env python3
"""Generador de workouts de Garmin desde una sesión de Fitness Lab.

Lee una sesión ("Sesiones de Entrenamiento": bloques, sets x reps,
descanso, intensidad) y genera la definición de workout de Garmin con
python-garminconnect (RunningWorkout / StrengthWorkout /
FitnessEquipmentWorkout), sin subir nada.

Reglas (skill garmin_workout_hyrox):
- Sesión mixta -> se parte en dos workouts: fuerza y test de remo.
  No existe tipo HYROX en Garmin.
- El descanso entre sets va en rest_seconds del ejercicio, no como
  paso aparte. Si el descanso viene como rango ("2-3 min"), se toma
  el extremo alto (3 min = 180 s), igual que la calculadora de duración.
- Reps como rango ("3x10-12"): se usa el mínimo (10) y el rango queda
  en la descripción, no se inventa un número.
- Peso: la sesión de hoy no trae peso @, así que weight_kg queda
  "sin dato" (None). Nunca inventar un peso.
- Ejercicio sin par exacto en el catálogo de Garmin: se usa el más
  cercano y se reporta (Chest Fly -> Dumbbell Flye; Pallof Press ->
  Cable Core Press). Si no hay cercano, queda "sin dato".
- Intensidad 1-10 no se escribe tal cual en Garmin: solo se traduce
  si hay ritmo/FC/potencia real detrás. El test de remo lleva como
  duración objetivo su marca anterior real (3:23.8), no un ritmo
  inventado.

Uso:
    python generator.py session_monday_2026-12-07.json
    python generator.py session_monday_2026-12-07.json --out out.json
    python generator.py session_monday_2026-12-07.json --no-fit  # solo JSON
    python generator.py session_monday_2026-12-07.json --upload  # requiere login

Por defecto también escribe los dos archivos .FIT (fit_writer.py):
la skill deposita el .FIT en el entrenamiento para que cada atleta
lo descargue e importe en su propia cuenta de Garmin Connect web
(Training > Workouts > Import) o por USB a Garmin/NewFiles. La vía
programática solo puede manipular la cuenta de Lenin, así que para
los demás atletas el .FIT es la vía.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

# ---------------------------------------------------------------------------
# Resolución de ejercicios (catálogo de Garmin, vía python-garminconnect)
# ---------------------------------------------------------------------------
# Mapa de aproximaciones verificadas contra garminconnect.exercises.resolve.
# La skill decía create_strength_set(category, sets, reps, rest_seconds,
# weight_kg); la firma real de la librería instalada es
# create_strength_set(category, step_order, sets, reps, rest_seconds,
# exercise_name='', weight_kg=None). Este generador usa la firma real.
FALLBACK = {
    "Chest Fly": "Dumbbell Fly",          # catálogo: FLYE / DUMBBELL_FLYE
    "Pallof Press": "Cable Core Press",   # catálogo: CORE / CABLE_CORE_PRESS
    "Bench Press": "Barbell Bench Press",
}

WARMUP_SECONDS = 600  # 10 min, estimación (la sesión no trae duración de calentamiento)
ROW_TEST_SECONDS = 204  # 3:23.8, marca anterior real del 9 Nov 2026


def parse_rest(text: str) -> int:
    """'2-3 min' -> 180, '60-90 seg' -> 90, '60 seg' -> 60 (extremo alto)."""
    m = re.search(r"(\d+)\s*-\s*(\d+)\s*(min|seg)", text)
    if m:
        hi = int(m.group(2))
        return hi * 60 if m.group(3) == "min" else hi
    m = re.search(r"(\d+)\s*(min|seg)", text)
    if m:
        return int(m.group(1)) * 60 if m.group(2) == "min" else int(m.group(1))
    return 0


def parse_volume(volume: str) -> list[dict]:
    """'Bench Press 3x6, descanso 2-3 min, Chest Fly 3x12, ...' -> ejercicios."""
    exercises = []
    # Cada ejercicio: Nombre NxM[-N], descanso ...
    pattern = re.compile(
        r"([A-Za-z ]+?)\s+(\d+)x(\d+)(?:-(\d+))?(?:/lado)?\s*,\s*descanso\s+([^,]+)",
        re.IGNORECASE,
    )
    for m in pattern.finditer(volume.split("|")[0]):
        name = m.group(1).strip()
        sets = int(m.group(2))
        reps = int(m.group(3))
        reps_hi = int(m.group(4)) if m.group(4) else None
        exercises.append(
            {
                "name": name,
                "sets": sets,
                "reps": reps,
                "reps_range": f"{reps}-{reps_hi}" if reps_hi else None,
                "rest_seconds": parse_rest(m.group(5)),
                "weight_kg": None,  # sin dato: la sesión no trae peso @
            }
        )
    return exercises


def resolve_exercise(name: str) -> dict:
    """Resuelve el ejercicio en el catálogo de Garmin, con aproximación."""
    from garminconnect.exercises import resolve

    candidate = FALLBACK.get(name, name)
    found = resolve(candidate)
    if found:
        return {
            "requested": name,
            "garmin_name": found["name"],
            "category": found["category"],
            "exercise": found["exercise"],
            "approximate": candidate != name,
        }
    return {"requested": name, "garmin_name": None, "category": None,
            "exercise": None, "approximate": False}


def build_strength_workout(session: dict, exercises: list[dict]) -> dict:
    """StrengthWorkout de Garmin (dict listo para upload_strength_workout)."""
    from garminconnect.workout import (
        StrengthWorkout, WorkoutSegment, create_strength_set, create_warmup_step,
    )

    steps = []
    order = 1
    steps.append(create_warmup_step(WARMUP_SECONDS, step_order=order))
    order += 1
    notes = []
    for ex in exercises:
        resolved = resolve_exercise(ex["name"])
        if not resolved["category"]:
            notes.append(f"{ex['name']}: sin par en el catálogo de Garmin, queda sin dato")
            continue
        if resolved["approximate"]:
            notes.append(
                f"{ex['name']}: aproximado a {resolved['garmin_name']} "
                f"({resolved['category']}/{resolved['exercise']})"
            )
        desc = f"{ex['name']} {ex['sets']}x{ex['reps']}"
        if ex["reps_range"]:
            desc += f" (rango {ex['reps_range']})"
        desc += f", descanso {ex['rest_seconds']} s"
        group = create_strength_set(
            resolved["category"], order, ex["sets"], ex["reps"],
            float(ex["rest_seconds"]),
            exercise_name=resolved["exercise"],
            weight_kg=ex["weight_kg"], description=desc,
        )
        steps.append(group)
        order += 3  # la librería pide avanzar 3 por cada bloque
    segment = WorkoutSegment(segmentOrder=1, sportType={
        "sportTypeId": 5, "sportTypeKey": "strength_training", "displayOrder": 5,
    }, workoutSteps=steps)
    total = WARMUP_SECONDS + sum(
        e["sets"] * (45 + e["rest_seconds"]) for e in exercises
    )
    workout = StrengthWorkout(
        workoutName=f"HYROX {session['day']} — {session['session']}",
        estimatedDurationInSecs=total,
        workoutSegments=[segment],
        description=f"{session['goal']}. Intensidad {session['intensity']}. "
                    f"Peso: sin dato (la sesión no trae @). " + " ".join(notes),
    )
    return workout.to_dict()


def build_row_test_workout(session: dict) -> dict:
    """Test de remo 1,000 m como FitnessEquipmentWorkout (cardio_training).

    El remo no es carrera: no se usa RunningWorkout. La duración objetivo
    es la marca anterior real (3:23.8 = 204 s), no un ritmo inventado.
    """
    from garminconnect.workout import (
        FitnessEquipmentWorkout, WorkoutSegment,
        create_interval_step, create_warmup_step, create_cooldown_step,
    )

    steps = [
        create_warmup_step(300, step_order=1),  # 5 min, estimación
        create_interval_step(ROW_TEST_SECONDS, step_order=2),
        create_cooldown_step(300, step_order=3),
    ]
    segment = WorkoutSegment(segmentOrder=1, sportType={
        "sportTypeId": 6, "sportTypeKey": "cardio_training", "displayOrder": 6,
    }, workoutSteps=steps)
    workout = FitnessEquipmentWorkout(
        workoutName=f"HYROX {session['day']} — Test Row 1,000 m fresco",
        estimatedDurationInSecs=300 + ROW_TEST_SECONDS + 300,
        workoutSegments=[segment],
        description="Test fresco Row 1,000 m, antes del gym. "
                    "Marca anterior 3:23.8 (9 Nov 2026). Sin objetivo de ritmo.",
    )
    return workout.to_dict()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("session", type=Path, help="JSON de la sesión de Fitness Lab")
    ap.add_argument("--out", type=Path, default=None, help="Archivo de salida JSON")
    ap.add_argument("--upload", action="store_true",
                    help="Subir de verdad a Garmin (requiere GARMIN_EMAIL y GARMIN_PASSWORD)")
    ap.add_argument("--no-fit", action="store_true",
                    help="No escribir los archivos .FIT (por defecto sí se escriben)")
    args = ap.parse_args()

    session = json.loads(args.session.read_text())
    exercises = parse_volume(session["volume"])
    if not exercises:
        print("No se pudo parsear ningún ejercicio del volumen.", file=sys.stderr)
        return 1

    result = {
        "session": f"{session['day']} — {session['session']}",
        "split": "Sesión mixta partida en dos workouts (no existe tipo HYROX en Garmin)",
        "workouts": [
            {"kind": "strength", "payload": build_strength_workout(session, exercises)},
            {"kind": "row_test", "payload": build_row_test_workout(session)},
        ],
        "sin_dato": [
            "Peso @ de cada ejercicio (la sesión no lo trae)",
            "Duración del calentamiento (estimación 10 min)",
            "Ritmo objetivo del test de remo (solo marca anterior 3:23.8)",
        ],
    }
    out = args.out or Path("garmin_workouts_monday_2026-12-07.json")
    out.write_text(json.dumps(result, indent=2, ensure_ascii=False))
    print(f"Generados {len(result['workouts'])} workouts -> {out}")
    for w in result["workouts"]:
        print(f"- {w['kind']}: {w['payload']['workoutName']} "
              f"({w['payload']['estimatedDurationInSecs']} s estimados, "
              f"{len(w['payload']['workoutSegments'][0]['workoutSteps'])} pasos)")

    if not args.no_fit:
        from fit_writer import write_fit_files

        fit_files = write_fit_files(session, exercises, args.session.parent)
        result["fit_files"] = [str(p) for p in fit_files]
        out.write_text(json.dumps(result, indent=2, ensure_ascii=False))
        for p in fit_files:
            print(f"- .FIT: {p} ({p.stat().st_size} bytes)")

    if args.upload:
        import os
        from garminconnect import Garmin

        email = os.environ.get("GARMIN_EMAIL")
        password = os.environ.get("GARMIN_PASSWORD")
        if not email or not password:
            print("Falta GARMIN_EMAIL / GARMIN_PASSWORD en el entorno.", file=sys.stderr)
            return 2
        client = Garmin(email, password)
        client.login()
        for w in result["workouts"]:
            if w["kind"] == "strength":
                r = client.upload_strength_workout(w["payload"])
            else:
                r = client.upload_workout(w["payload"])
            print(f"Subido {w['kind']}: {r}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
