#!/usr/bin/env python3
"""Genera los .FIT del miércoles de Temo Girón (9 Dic 2026).

Convenciones (iguales que los .FIT del martes, verificados en vivo):
- Fuerza: un paso por serie, nombre pelado del ejercicio, duración
  REPS; descanso "Descanso" (TIME) tras cada serie excepto tras la
  última del archivo; 90 s tras el principal, 60 s en accesorios;
  sin paso de calentamiento, sin exercise_category.
- Workout FOR TIME: pasos expandidos, 4 rondas x [HSW 20 m, Run 400 m],
  duración DISTANCE, cero descansos (trabajo continuo, como el AMRAP).
- La práctica de Skill (handstand hold) NO va al reloj: es práctica
  técnica sin tiempo ni series, se hace en la app.

Escribe en ts-spaces/fitness-lab-compartida/assets/fit/ y verifica
con fitparse (pasos, nombres, descansos, CRC).
"""
from __future__ import annotations

import base64
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fit_writer import _build, _step  # noqa: E402
from fit_tool.profile.profile_type import (  # noqa: E402
    Intensity,
    Sport,
    SubSport,
    WorkoutStepDuration,
)

OUT_DIR = Path("/home/hatch/workspace/ts-spaces/fitness-lab-compartida/assets/fit")

# (nombre, sets, reps, descanso tras cada serie en s)
FUERZA = [
    ("Back Squat", 3, 6, 90),          # principal
    ("Romanian Deadlift", 3, 8, 60),
    ("Hip Thrust", 3, 8, 60),
    ("Calf raises @agrega peso", 3, 15, 60),
    ("Seated banded tibial curl", 3, 15, 60),
]
RONDAS = 4


def build_fuerza() -> bytes:
    steps = []
    total_sets = sum(s for _, s, _, _ in FUERZA)
    done = 0
    for name, sets, reps, rest in FUERZA:
        for _ in range(sets):
            done += 1
            steps.append(_step(name, Intensity.ACTIVE,
                               WorkoutStepDuration.REPS, duration_reps=reps))
            if done < total_sets:
                steps.append(_step(f"Descanso {rest} s", Intensity.REST,
                                   WorkoutStepDuration.TIME,
                                   duration_time=float(rest)))
    assert len(steps) == total_sets * 2 - 1, len(steps)
    return _build("Miércoles - Fuerza", Sport.TRAINING, steps,
                  "Fuerza · Back squat y accesorios, con sets, reps y descansos.",
                  sub_sport=SubSport.STRENGTH_TRAINING)


def build_for_time() -> bytes:
    steps = []
    for _ in range(RONDAS):
        steps.append(_step("20 mts HSW", Intensity.ACTIVE,
                           WorkoutStepDuration.DISTANCE, duration_distance=20.0))
        steps.append(_step("400 mts Run @Carrera comprometida", Intensity.ACTIVE,
                           WorkoutStepDuration.DISTANCE, duration_distance=400.0))
    assert len(steps) == RONDAS * 2, len(steps)
    return _build("FOR TIME 4 SETS / CAP 20", Sport.TRAINING, steps,
                  "FOR TIME 4 sets: 20 m HSW + 400 m Run @Carrera comprometida. CAP 20 min.",
                  sub_sport=SubSport.CARDIO_TRAINING)


def verify(path: Path, expect_steps: int, expect_name: str, expect_rests: list[float]):
    from fitparse import FitFile
    ff = FitFile(str(path))  # fitparse valida el CRC al leer
    w = next(ff.get_messages("workout")).get_values()
    steps = [m.get_values() for m in ff.get_messages("workout_step")]
    assert w["wkt_name"] == expect_name, w
    assert len(steps) == expect_steps, (len(steps), expect_steps)
    assert w["num_valid_steps"] == expect_steps
    rests = [s["duration_time"] for s in steps if s.get("intensity") == "rest"]
    assert rests == expect_rests, rests
    actives = [s["wkt_step_name"] for s in steps if s.get("intensity") == "active"]
    print(f"OK {path.name}: {len(steps)} pasos, {len(actives)} activos, "
          f"{len(rests)} descansos, CRC válido")
    return actives


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    fuerza_path = OUT_DIR / "temo-miercoles-fuerza.fit"
    ft_path = OUT_DIR / "temo-miercoles-for-time.fit"
    fuerza_path.write_bytes(build_fuerza())
    ft_path.write_bytes(build_for_time())
    verify(fuerza_path, 29, "Miércoles - Fuerza",
           [90.0] * 3 + [60.0] * 11)
    verify(ft_path, 8, "FOR TIME 4 SETS / CAP 20", [])
    for p in (fuerza_path, ft_path):
        b64 = base64.b64encode(p.read_bytes()).decode()
        (OUT_DIR / (p.stem + ".b64")).write_text(b64)
        print(f"{p.name}: {p.stat().st_size} bytes, base64 {len(b64)} chars")


if __name__ == "__main__":
    main()
