#!/usr/bin/env python3
"""Leer metricas del reloj Coros de Temo Giron (Training Hub web).

Coros no tiene API publica como Garmin Connect. La via es la API web
no oficial del Training Hub (teamapi.coros.com), SOLO login web:
el login movil comparte sesion con el telefono y cerraria la app
de Temo, por eso aqui nunca se usa.

Credenciales (nunca en la repo): GitHub Secrets
TEMO_COROS_EMAIL y TEMO_COROS_PASSWORD, pasados como env.

Endpoints web usados:
- POST /account/login {account, accountType:2, pwd: md5(password)}
  -> data.accessToken + data.userId
- GET /dashboard/query -> summaryInfo: recoveryPct, rhr, staminaLevel
- GET /analyse/dayDetail/query?startDay&endDay -> dayList: rhr,
  testRhr, carga, HRV segun modelo
- GET /dashboard/detail/query -> detailList ultimos 7 dias, vo2max

Salida: ultimas-metricas-temo.json con los mismos campos que el
deposito a Sheets ya entiende. Lo que Coros no mida en su modelo
queda null = sin dato, nunca se mapea una etiqueta Garmin sobre
Coros (Body Battery y Readiness son de Garmin; en Coros es
Recovery %, y se guarda como readiness solo como porcentaje de
recuperacion Coros, declarado en la fuente).
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parent
OUT = BASE / "ultimas-metricas-temo.json"
HOSTS = ["https://teamapi.coros.com", "https://teameuapi.coros.com"]


def req(url, token=None, user_id=None, payload=None):
    headers = {"Content-Type": "application/json", "Accept": "application/json"}
    if token:
        headers["accessToken"] = token
    if user_id:
        headers["yfheader"] = json.dumps({"userId": user_id})
    data = json.dumps(payload).encode() if payload is not None else None
    r = urllib.request.Request(url, data=data, headers=headers)
    with urllib.request.urlopen(r, timeout=30) as resp:
        return json.loads(resp.read().decode())


def login(email, password):
    pwd = hashlib.md5(password.encode()).hexdigest()
    last = None
    for host in HOSTS:
        try:
            res = req(host + "/account/login", payload={
                "account": email, "accountType": 2, "pwd": pwd})
            data = res.get("data") or {}
            if data.get("accessToken"):
                return host, data["accessToken"], data.get("userId")
            last = res
        except Exception as e:  # region distinta o red
            last = str(e)
    raise SystemExit(f"Login Coros fallo en todas las regiones: {last}")


def num(v):
    try:
        return float(v) if v is not None and v != "" else None
    except (TypeError, ValueError):
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fecha", default="")
    args = ap.parse_args()
    email = os.environ.get("TEMO_COROS_EMAIL", "").strip()
    password = os.environ.get("TEMO_COROS_PASSWORD", "")
    if not email or not password:
        raise SystemExit("Faltan TEMO_COROS_EMAIL / TEMO_COROS_PASSWORD (GitHub Secrets)")
    tz = ZoneInfo("America/Mexico_City")
    hoy = date.fromisoformat(args.fecha) if args.fecha else datetime.now(tz).date()
    host, token, user_id = login(email, password)

    dash = req(host + "/dashboard/query", token, user_id)
    summary = ((dash.get("data") or {}).get("summaryInfo") or {})
    start = (hoy - timedelta(days=7)).strftime("%Y%m%d")
    end = hoy.strftime("%Y%m%d")
    detail = req(f"{host}/analyse/dayDetail/query?startDay={start}&endDay={end}", token, user_id)
    days = ((detail.get("data") or {}).get("dayList") or [])
    hoy_str = hoy.strftime("%Y%m%d")
    dia = next((d for d in days if str(d.get("happenDay") or d.get("date") or "") == hoy_str),
               days[-1] if days else {})

    ahora = datetime.now(tz)
    meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
    etiqueta = f"{ahora.day} {meses[ahora.month-1]} · {ahora:%H:%M}"
    out = {
        "atleta": "Temo Girón",
        "fecha": hoy.isoformat(),
        "fecha_lectura": etiqueta,
        "fuente": "Coros Training Hub (API web no oficial, GitHub Actions)",
        "fc_reposo": num(dia.get("testRhr") or dia.get("rhr") or summary.get("rhr")),
        "fc_reposo_fecha_hora": etiqueta,
        "hrv_ms": num(dia.get("hrv") or dia.get("avgHrv") or summary.get("hrv")),
        "hrv_estado": None,
        "hrv_semanal": None, "hrv_baseline_bajo": None, "hrv_baseline_alto": None,
        "sueno_h": num(dia.get("sleepHours") or dia.get("sleepDuration")),
        "sueno_score": num(dia.get("sleepScore")),
        "sueno_profundo_h": None, "sueno_rem_h": None, "sueno_ligero_h": None,
        "body_battery_manana": None, "body_battery_manana_hora": None,
        "body_battery_actual": None, "body_battery_actual_hora": None,
        "bb_cargado": None, "bb_drenado": None, "bb_max": None, "bb_min": None,
        "readiness": num(summary.get("recoveryPct")),
        "estres_promedio": num(dia.get("stress") or dia.get("avgStress")),
        "estres_max": None,
        "spo2_promedio": num(dia.get("spo2") or dia.get("avgSpo2")),
        "respiracion_promedio": None,
        "pasos": num(dia.get("steps") or dia.get("step")),
        "distancia_km": None,
        "kcal_totales": num(dia.get("calorie") or dia.get("calories")),
        "minutos_intensidad": None,
        "vo2max": num(summary.get("vo2max") or dia.get("vo2max")),
        "vo2max_fecha": None,
        "carga_aguda_7d": num(dia.get("cti") or dia.get("trainingLoad")),
        "carga_cronica_28d": None, "acwr": None,
        "estado_entrenamiento": summary.get("recoveryState"),
    }
    out["sin_dato"] = [k for k, v in out.items() if v is None]
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2))
    print(json.dumps(out, ensure_ascii=False))


if __name__ == "__main__":
    main()
