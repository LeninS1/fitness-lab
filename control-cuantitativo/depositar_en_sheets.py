#!/usr/bin/env python3
"""Depositar la ultima lectura del reloj en el control de Sheets del atleta.

Lee `ultimas-metricas.json` (escrito por `leer_metricas_garmin.py`) y la
deposita en la hoja de control de Google Sheets del atleta, via POST al
Apps Script ya desplegado (action=depositMetrics, v2). El Apps Script
hace upsert por fecha en las columnas A:AL del control (A:H basicas:
Fecha, Sueno score, Sueno horas, FC reposo, HRV, Body Battery,
Readiness, Carga aguda; R:AL ampliadas 7 Dic 2026: HRV semanal y
baseline, BB cargado/drenado/max/min, estres prom/max, SpO2,
respiracion, pasos, distancia, kcal, minutos intensidad, fases de
sueno y VO2max; AK: BB actual, AL: hora del BB actual "7 dic · 12:11"); correrlo dos veces el mismo dia no duplica la fila.

Por que esta via y no una service account de Google Sheets:
  - El handler ya existe y esta desplegado en el Apps Script v2, con
    token y upsert; no hay que crear cuentas de servicio, compartir
    hojas ni guardar llaves JSON.
  - El token es un solo secreto compartido entre GitHub y el script,
    no una credencial de Google con acceso a Drive/Sheets.

Transporte (verificado en vivo 7 Dic 2026): un POST normal con
`urllib` y su manejo de redirects por defecto funciona. Apps Script
responde 302 a script.googleusercontent.com y el cliente sigue con
GET; reenviar el cuerpo en el redirect (curl -X POST, o un handler
que re-POSTee) rompe con 411 / timeout. No cambiar eso.

Reglas: nunca inventa valores ni deposita una fila vacia. Si todas
las metricas son nulas, sale con error sin hacer POST. Si falta el
token, sale con error claro sin hacer POST.

Uso:
  METRICS_TOKEN=<token> python3 depositar_en_sheets.py [--json ...]
  python3 depositar_en_sheets.py --dry-run   # imprime el payload, no hace POST
  APPS_SCRIPT_URL=<url> python3 depositar_en_sheets.py   # override, raro

Secrets / configuracion (nunca en la repo):
  - METRICS_TOKEN: mismo valor en DOS sitios:
      1. GitHub Secret en la repo (Settings > Secrets and variables >
         Actions > METRICS_TOKEN), que el workflow pasa como env.
      2. Propiedades del script en Apps Script (Project Settings >
         Script properties > METRICS_TOKEN).
    Generarlo con: openssl rand -hex 32
  - APPS_SCRIPT_URL: no es secreto (la URL /exec ya es publica en
    index.html). Valor por defecto en este script; solo se pasa por
    env si la implementacion cambia de URL.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = Path(__file__).resolve().parent
JSON_PATH = BASE / "ultimas-metricas.json"

# URL /exec del Apps Script desplegado (v2). Publica, ya esta en index.html.
DEFAULT_APPS_SCRIPT_URL = (
    "https://script.google.com/macros/s/"
    "AKfycbwQ2A8fWXuYQ7MF7IptD2lAboGyEgViRm8773OHwqc84KsQXrMwMSb4Q3hIQ4g68GAF-A/exec"
)

# JSON (leer_metricas_garmin.py) -> campos que acepta depositMetrics (v2).
# A:H son las basicas; R:AL son las ampliadas el 7 Dic 2026 (ver
# encabezado del control). Las columnas I:Q (Entrenamiento...Ajuste)
# son del check-in del atleta y el deposito nunca las toca.
FIELD_MAP = {
    "sueno_score": "sueno_score",
    "sueno_h": "sueno_horas",
    "fc_reposo": "fc_reposo",
    "hrv_ms": "hrv",
    "body_battery_manana": "body_battery",
    "readiness": "readiness",
    "carga_aguda_7d": "carga_aguda",
    "hrv_semanal": "hrv_semanal",
    "hrv_baseline_bajo": "hrv_baseline_bajo",
    "hrv_baseline_alto": "hrv_baseline_alto",
    "bb_cargado": "bb_cargado",
    "bb_drenado": "bb_drenado",
    "bb_max": "bb_max",
    "bb_min": "bb_min",
    "body_battery_actual": "bb_actual",
    "body_battery_actual_hora": "bb_actual_hora",
    "estres_promedio": "estres_promedio",
    "estres_max": "estres_max",
    "spo2_promedio": "spo2_promedio",
    "respiracion_promedio": "respiracion_promedio",
    "pasos": "pasos",
    "distancia_km": "distancia_km",
    "kcal_totales": "kcal_totales",
    "minutos_intensidad": "minutos_intensidad",
    "sueno_profundo_h": "sueno_profundo_h",
    "sueno_rem_h": "sueno_rem_h",
    "sueno_ligero_h": "sueno_ligero_h",
    "vo2max": "vo2max",
}


def build_payload(data: dict, athlete: str, token: str) -> dict:
    payload = {
        "action": "depositMetrics",
        "athlete": athlete,
        "token": token,
        "fecha": data.get("fecha"),
    }
    for src, dst in FIELD_MAP.items():
        payload[dst] = data.get(src)
    return payload


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", default=str(JSON_PATH),
                        help="Ruta a ultimas-metricas.json")
    parser.add_argument("--atleta", default="lenin",
                        help="Atleta del control (defecto: lenin)")
    parser.add_argument("--dry-run", action="store_true",
                        help="Imprime el payload y no hace POST")
    args = parser.parse_args(argv)

    token = os.environ.get("METRICS_TOKEN")
    if not token:
        print(
            "Falta METRICS_TOKEN: define el GitHub Secret METRICS_TOKEN "
            "y el mismo valor en Propiedades del script (Apps Script). "
            "Generarlo con: openssl rand -hex 32. "
            "Sin token no se deposita nada.",
            file=sys.stderr,
        )
        return 2

    json_path = Path(args.json)
    if not json_path.exists():
        print(
            f"No existe {json_path}: primero corre leer_metricas_garmin.py "
            "para leer Garmin Connect.",
            file=sys.stderr,
        )
        return 2

    data = json.loads(json_path.read_text(encoding="utf-8"))
    if not data.get("fecha"):
        print("ultimas-metricas.json no trae fecha; no se deposita nada.",
              file=sys.stderr)
        return 2

    values = {src: data.get(src) for src in FIELD_MAP}
    if all(v is None for v in values.values()):
        print(
            f"Todas las metricas del {data['fecha']} son nulas (sin dato); "
            "no se deposita una fila vacia en Sheets.",
            file=sys.stderr,
        )
        return 2

    payload = build_payload(data, args.atleta, token)
    if args.dry_run:
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        return 0

    url = os.environ.get("APPS_SCRIPT_URL") or DEFAULT_APPS_SCRIPT_URL
    body = json.dumps(payload).encode("utf-8")
    # El transporte al Apps Script es inestable (11 Dic 2026: 2 de 3 POST
    # murieron en transito con IncompleteRead/RemoteDisconnected antes de
    # entregar la respuesta, y la corrida del 10 Dic fallo asi con un solo
    # intento). El upsert por fecha hace seguro reintentar: se reintenta
    # solo ante errores de transporte, nunca ante un rechazo limpio del
    # script (ok=false) ni ante un HTTP de error.
    result = None
    last_exc = None
    for attempt in range(1, 4):
        req = urllib.request.Request(
            url, data=body,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                result = json.loads(resp.read().decode("utf-8"))
            break
        except urllib.error.HTTPError as exc:
            print(f"El Apps Script devolvio HTTP {exc.code}; no se deposito nada.",
                  file=sys.stderr)
            return 3
        except Exception as exc:  # noqa: BLE001 - transporte inestable: reintentar
            last_exc = exc
            print(
                f"Intento {attempt}/3: fallo de transporte ({exc})"
                + ("; reintentando..." if attempt < 3 else "."),
                file=sys.stderr,
            )
            if attempt < 3:
                time.sleep(5)
    if result is None:
        print(
            f"No se pudo contactar el Apps Script tras 3 intentos: {last_exc}",
            file=sys.stderr,
        )
        return 3

    if not result.get("ok") or not result.get("saved"):
        print(
            "El Apps Script rechazo el deposito: "
            f"{result.get('error', result)}",
            file=sys.stderr,
        )
        return 3

    print(
        f"Depositado en Sheets: atleta={args.atleta} "
        f"fecha={data['fecha']} fila={result.get('row')}"
    )
    sin_dato = [k for k, v in values.items() if v is None]
    if sin_dato:
        print("Sin dato (no se invento nada): " + ", ".join(sin_dato))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
