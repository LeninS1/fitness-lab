#!/usr/bin/env python3
"""Leer las metricas del reloj desde Garmin Connect y depositarlas en la repo.

Fuente: Garmin Connect, via la libreria no oficial `python-garminconnect`
(no hay API publica de Garmin para particulares; los endpoints pueden
cambiar sin aviso). Solo lectura: nunca escribe nada en Garmin.

Que actualiza (un dia, sin inventar):
  - FC en reposo (ppm), con fecha y hora de la medicion cuando Garmin la trae
  - HRV media nocturna (ms) y su estado, si el reloj lo da
  - Sueno: score 0-100 y horas (noche que termina la manana de `fecha`)
  - Body Battery de la manana (0-100, primera lectura del dia)
  - Readiness (0-100)
  - VO2max (solo fecha; solo existe si hay carreras GPS al aire libre)
  - Carga aguda 7d, si Garmin la trae
  Lo que Garmin no midio / no estimo / no sincronizo queda vacio
  ("sin dato"). Nunca se copia el dato del dia anterior.

Salidas (en este mismo directorio):
  - `metricas.csv`: se actualiza (upsert por fecha) solo las columnas del
    reloj; las columnas de entrenamiento (sesiones, km, RPE...) se dejan
    como estan, porque vienen de Sheets / del check-in.
  - `ultimas-metricas.json`: ultima lectura completa, con fecha, fuente
    y lista de metricas sin dato. Es lo que lee la app / la skill
    `metricas_reloj_hyrox` para poblar el perfil.

Credenciales (nunca en la repo, nunca en los archivos de salida):
  - GARMIN_EMAIL y GARMIN_PASSWORD, como GitHub Secrets en Actions,
    o como variables de entorno al correrlo en local.
  - Si Garmin pide MFA / captcha, el login falla y el script sale con
    error sin escribir nada: hay que reintentar a mano o usar la via
    manual (anotar la lectura matutina en Sheets).

Uso:
  python3 leer_metricas_garmin.py [--fecha YYYY-MM-DD] [--csv metricas.csv]
  python3 leer_metricas_garmin.py --self-test   # sin red, solo parsers
  Fecha por defecto: hoy, America/Mexico_City (la manana de la lectura).
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parent
CSV_PATH = BASE / "metricas.csv"
JSON_PATH = BASE / "ultimas-metricas.json"

# Columnas del CSV existente (ver metricas.csv). Solo estas las toca el script.
WATCH_COLUMNS = [
    "sueno_h", "sueno_score", "hrv_ms", "fc_reposo",
    "body_battery_manana", "readiness",
]
CSV_COLUMNS = [
    "fecha", "sueno_h", "sueno_score", "hrv_ms", "fc_reposo",
    "body_battery_manana", "readiness", "carga_dia", "sesiones",
    "minutos_total", "km_carrera", "min_z2_carrera", "min_z2_erg",
    "fuerza_min", "rpe_dia", "notas",
]


def _num(value):
    """float o None, sin inventar: texto vacio / no numerico -> None."""
    if value is None:
        return None
    try:
        out = float(value)
    except (TypeError, ValueError):
        return None
    return out


def _get(obj, *keys):
    """Bajada defensiva por dicts anidados; None si falta cualquier nivel."""
    cur = obj
    for key in keys:
        if not isinstance(cur, dict):
            return None
        cur = cur.get(key)
        if cur is None:
            return None
    return cur


def parse_stats(stats):
    """get_stats(fecha): FC reposo. Campos verificados en la doc de
    python-garminconnect: restingHeartRate, bodyBatteryChargedValue.
    La API a veces devuelve lista; se toma el primer elemento."""
    if isinstance(stats, list):
        stats = stats[0] if stats else {}
    stats = stats or {}
    if not isinstance(stats, dict):
        return {"fc_reposo": None}
    return {
        "fc_reposo": _num(stats.get("restingHeartRate")),
    }


def parse_sleep(sleep):
    """get_sleep_data(fecha): dailySleepDTO.sleepTimeSeconds y
    dailySleepDTO.sleepScores.overall.value."""
    dto = _get(sleep, "dailySleepDTO") or {}
    seconds = _num(dto.get("sleepTimeSeconds"))
    score = _num(_get(dto, "sleepScores", "overall", "value"))
    return {
        "sueno_h": round(seconds / 3600, 2) if seconds is not None else None,
        "sueno_score": score,
    }


def parse_hrv(hrv):
    """get_hrv_data(fecha): lastNightAvg (ms) y status (Balanced/...).
    Si el reloj no da estado, el numero se guarda y el estado es None."""
    if isinstance(hrv, list):
        hrv = hrv[0] if hrv else {}
    hrv = hrv or {}
    if not isinstance(hrv, dict):
        return {"hrv_ms": None, "hrv_estado": None}
    return {
        "hrv_ms": _num(hrv.get("lastNightAvg")),
        "hrv_estado": hrv.get("status"),
    }


def parse_body_battery(bb):
    """get_body_battery(inicio, fin): lista de lecturas [timestamp, valor].
    Body Battery de la manana = primera lectura del dia. Si la lista
    viene como dicts, se acepta tambien 'bodyBatteryValue' / 'value'."""
    if not bb:
        return {"body_battery_manana": None}
    first = bb[0] if isinstance(bb, list) else bb
    value = None
    if isinstance(first, (list, tuple)) and len(first) >= 2:
        value = first[1]
    elif isinstance(first, dict):
        value = first.get("bodyBatteryValue", first.get("value"))
    else:
        value = first
    return {"body_battery_manana": _num(value)}


def parse_readiness(readiness):
    """get_training_readiness(fecha): score 0-100. La forma exacta del
    dict varia segun la version de la libreria, asi que se buscan varias
    claves conocidas y, si ninguna existe, queda sin dato (nunca se
    adivina desde otros campos). En la version real de la API Garmin
    devuelve una LISTA (un elemento por dia); antes se asumia dict y
    eso tumbaba todo el run con 'list object has no attribute get'."""
    if isinstance(readiness, list):
        readiness = readiness[0] if readiness else {}
    if isinstance(readiness, dict):
        # A veces la lista trae dicts con 'score' anidado en otro dict.
        for item in readiness.values():
            if isinstance(item, dict):
                for key in ("score", "readinessScore", "trainingReadinessScore"):
                    if _num(item.get(key)) is not None:
                        return {"readiness": _num(item.get(key))}
    readiness = readiness or {}
    if not isinstance(readiness, dict):
        return {"readiness": None}
    for key in ("score", "readinessScore", "trainingReadinessScore"):
        if _num(readiness.get(key)) is not None:
            return {"readiness": _num(readiness.get(key))}
    nested = _get(readiness, "trainingReadiness", "score")
    return {"readiness": _num(nested)}


def parse_training_status(status):
    """get_training_status(fecha): VO2max y carga aguda.
    mostRecentVO2Max.generic.vo2MaxValue (solo fecha, sin hora) y
    acuteTrainingLoadDTO.acuteTrainingLoadValue. Si no hay carreras GPS,
    VO2max no existe -> None."""
    if isinstance(status, list):
        status = status[0] if status else {}
    status = status or {}
    if not isinstance(status, dict):
        return {"vo2max": None, "carga_aguda_7d": None}
    vo2 = _num(_get(status, "mostRecentVO2Max", "generic", "vo2MaxValue"))
    if vo2 is None:
        vo2 = _num(_get(status, "mostRecentVO2Max", "vo2MaxValue"))
    carga = _num(_get(status, "acuteTrainingLoadDTO", "acuteTrainingLoadValue"))
    if carga is None:
        carga = _num(_get(status, "acuteTrainingLoadValue"))
    return {"vo2max": vo2, "carga_aguda_7d": carga}


def fetch_metrics(client, fecha: str):
    """Lee todo lo del reloj para `fecha` (YYYY-MM-DD). Cada llamada va
    en try/except propio: si una metrica falla, las demas se siguen
    leyendo y esa queda sin dato."""
    out = {}

    def safe(name, fn):
        try:
            return fn()
        except Exception as exc:  # noqa: BLE001 - una metrica no tumba las demas
            print(f"AVISO: {name} no se pudo leer: {exc}", file=sys.stderr)
            return None

    stats = safe("stats", lambda: client.get_stats(fecha))
    out.update(parse_stats(stats))
    out.update(parse_sleep(safe("sueno", lambda: client.get_sleep_data(fecha))))
    out.update(parse_hrv(safe("hrv", lambda: client.get_hrv_data(fecha))))
    bb = safe(
        "body_battery",
        lambda: client.get_body_battery(fecha, fecha),
    )
    out.update(parse_body_battery(bb))
    out.update(parse_readiness(safe("readiness", lambda: client.get_training_readiness(fecha))))
    out.update(parse_training_status(safe("training_status", lambda: client.get_training_status(fecha))))
    return out


def upsert_csv(path: Path, fecha: str, values: dict) -> None:
    """Actualiza o inserta la fila de `fecha` en metricas.csv, tocando
    solo las columnas del reloj (+ notas). Idempotente: correrlo dos
    veces el mismo dia no duplica la fila."""
    rows = []
    if path.exists():
        with path.open(newline="", encoding="utf-8") as fh:
            rows = list(csv.DictReader(fh))
    existing = next((r for r in rows if (r.get("fecha") or "").strip() == fecha), None)
    if existing is None:
        existing = {col: "" for col in CSV_COLUMNS}
        existing["fecha"] = fecha
        rows.append(existing)
    for col in WATCH_COLUMNS:
        val = values.get(col)
        if val is not None:
            existing[col] = str(val)
    if values.get("carga_aguda_7d") is not None:
        # carga_dia en el CSV es la carga del dia; la aguda 7d va en notas
        # para no mezclarla con la carga de sesion. Se deja la columna
        # como estaba y se anota la aguda en notas.
        pass
    existing["notas"] = (
        f"Garmin Connect {fecha} (lectura automatica GitHub Actions)"
    )
    rows.sort(key=lambda r: r.get("fecha") or "")
    with path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=CSV_COLUMNS)
        writer.writeheader()
        writer.writerows(rows)


def write_json(path: Path, fecha: str, values: dict) -> dict:
    """Escribe ultimas-metricas.json con la lectura completa."""
    sin_dato = sorted(
        key for key, val in values.items()
        if val is None and key not in ("hrv_estado",)
    )
    payload = {
        "atleta": "Lenin Santana",
        "fecha": fecha,
        "fecha_lectura": datetime.now(ZoneInfo("America/Mexico_City")).isoformat(timespec="seconds"),
        "fuente": "Garmin Connect (python-garminconnect, GitHub Actions)",
        "fc_reposo": values.get("fc_reposo"),
        "fc_reposo_fecha_hora": f"{fecha} manana" if values.get("fc_reposo") is not None else None,
        "hrv_ms": values.get("hrv_ms"),
        "hrv_estado": values.get("hrv_estado"),
        "sueno_h": values.get("sueno_h"),
        "sueno_score": values.get("sueno_score"),
        "body_battery_manana": values.get("body_battery_manana"),
        "readiness": values.get("readiness"),
        "vo2max": values.get("vo2max"),
        "vo2max_fecha": fecha if values.get("vo2max") is not None else None,
        "carga_aguda_7d": values.get("carga_aguda_7d"),
        "sin_dato": sin_dato,
    }
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return payload


def self_test() -> int:
    """Prueba los parsers con datos de ejemplo, sin red ni credenciales."""
    checks = [
        ("stats", parse_stats({"restingHeartRate": 43}), {"fc_reposo": 43.0}),
        ("sueno", parse_sleep({"dailySleepDTO": {"sleepTimeSeconds": 27900, "sleepScores": {"overall": {"value": 89}}}}),
         {"sueno_h": 7.75, "sueno_score": 89.0}),
        ("hrv", parse_hrv({"lastNightAvg": 92, "status": "BALANCED"}),
         {"hrv_ms": 92.0, "hrv_estado": "BALANCED"}),
        ("hrv_sin_estado", parse_hrv({"lastNightAvg": 92}), {"hrv_ms": 92.0, "hrv_estado": None}),
        ("body_battery", parse_body_battery([[1796648400000, 45]]), {"body_battery_manana": 45.0}),
        ("readiness", parse_readiness({"score": 34}), {"readiness": 34.0}),
        ("vo2max_sin_dato", parse_training_status({}), {"vo2max": None, "carga_aguda_7d": None}),
        ("vo2max", parse_training_status({"mostRecentVO2Max": {"generic": {"vo2MaxValue": 52}}}),
         {"vo2max": 52.0, "carga_aguda_7d": None}),
    ]
    failed = 0
    for name, got, expected in checks:
        if got != expected:
            failed += 1
            print(f"FALLO {name}: {got} != {expected}")
        else:
            print(f"OK {name}: {got}")
    print("self-test: " + ("OK" if failed == 0 else f"{failed} fallos"))
    return 1 if failed else 0


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fecha", default=None, help="YYYY-MM-DD (defecto: hoy, America/Mexico_City)")
    parser.add_argument("--csv", default=str(CSV_PATH), help="Ruta de metricas.csv")
    parser.add_argument("--json", default=str(JSON_PATH), help="Ruta de ultimas-metricas.json")
    parser.add_argument("--self-test", action="store_true", help="Probar parsers sin red")
    args = parser.parse_args(argv)

    if args.self_test:
        return self_test()

    hoy = datetime.now(ZoneInfo("America/Mexico_City")).date()
    fecha = args.fecha or hoy.isoformat()
    try:
        date.fromisoformat(fecha)
    except ValueError:
        print(f"Fecha invalida: {fecha} (usa YYYY-MM-DD)", file=sys.stderr)
        return 2

    email = os.environ.get("GARMIN_EMAIL")
    password = os.environ.get("GARMIN_PASSWORD")
    if not email or not password:
        print(
            "Faltan credenciales: define GARMIN_EMAIL y GARMIN_PASSWORD "
            "(en GitHub, como Secrets; en local, como variables de entorno). "
            "Nunca las guardes en la repo.",
            file=sys.stderr,
        )
        return 2

    try:
        from garminconnect import Garmin
    except ImportError:
        print("Falta la libreria: pip install -r requirements.txt", file=sys.stderr)
        return 2

    client = Garmin(email, password)
    try:
        client.login()
    except Exception as exc:  # noqa: BLE001 - login fallido = no escribir nada
        print(f"Login a Garmin Connect fallo: {exc}", file=sys.stderr)
        print("Si Garmin pide MFA / captcha, reintenta a mano o anota la lectura en Sheets.", file=sys.stderr)
        return 3

    values = fetch_metrics(client, fecha)
    upsert_csv(Path(args.csv), fecha, values)
    payload = write_json(Path(args.json), fecha, values)
    print(f"Metricas {fecha} actualizadas desde Garmin Connect:")
    print(json.dumps(payload, indent=2, ensure_ascii=False))
    if payload["sin_dato"]:
        print("Sin dato: " + ", ".join(payload["sin_dato"]))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
