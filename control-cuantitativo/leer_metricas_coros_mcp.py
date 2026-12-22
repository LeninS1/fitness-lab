#!/usr/bin/env python3
"""Leer metricas Coros por la via oficial COROS MCP (OAuth).

Temo autorizo Fitness Lab el 14 Dic 2026. Secrets en GitHub:
TEMO_COROS_CLIENT_ID y TEMO_COROS_REFRESH_TOKEN. El access token
se renueva en cada corrida; nunca se guarda en la repo.

Herramientas oficiales usadas: queryRecoveryStatus,
queryRestingHeartRate, querySleepOverview, querySleepHrv,
queryDailyHealthData, queryStressLevel, queryFitnessAssessmentOverview.
Lo que Coros no entregue queda null = sin dato.
"""
from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parent
OUT = BASE / "ultimas-metricas-temo.json"
TOKEN_URL = "https://mcpeu.coros.com/oauth2/token"
MCP_URL = "https://mcp.coros.com/mcp"


def access_token():
    # Coros rota el refresh token en cada uso y el nuevo se perderia
    # en Actions; el access token dura 30 dias y se guarda como
    # secreto TEMO_COROS_ACCESS_TOKEN, renovable reautorizando.
    tok = os.environ.get("TEMO_COROS_ACCESS_TOKEN", "").strip()
    if not tok:
        raise SystemExit("Falta TEMO_COROS_ACCESS_TOKEN (GitHub Secrets)")
    return tok


def call(tok, name, args=None):
    body = {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
            "params": {"name": name, "arguments": args or {}}}
    req = urllib.request.Request(MCP_URL, data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json",
                 "Accept": "application/json, text/event-stream",
                 "Authorization": "Bearer " + tok})
    res = json.loads(urllib.request.urlopen(req, timeout=90).read())
    if res.get("error"):
        raise RuntimeError(f"{name}: error MCP {res['error']}")
    content = (res.get("result") or {}).get("content") or []
    text = "\n".join(c.get("text", "") for c in content)
    try:
        return json.loads(text)
    except Exception:
        return text


def call_seguro(tok, name, args=None, critico=False):
    """Una herramienta que falla deja su metrica en sin dato y nombra el
    error en el log; no tumba las demas. Solo la autenticacion (401/403)
    o la llamada critica (Recovery, primera) detienen la corrida, para
    no depositar una fila vacia fingiendo exito."""
    try:
        return call(tok, name, args)
    except urllib.error.HTTPError as e:
        print(f"COROS {name}: HTTP {e.code}", file=sys.stderr)
        if e.code in (401, 403) or critico:
            raise SystemExit(
                f"COROS {name}: HTTP {e.code} - token rechazado o vencido; "
                "revisar TEMO_COROS_ACCESS_TOKEN")
        return None
    except Exception as e:
        print(f"COROS {name}: {type(e).__name__}: {e}", file=sys.stderr)
        if critico:
            raise SystemExit(f"COROS {name}: {type(e).__name__}: {e}")
        return None


def find(pattern, text):
    m = re.search(pattern, str(text), re.I)
    return float(m.group(1)) if m else None


def main():
    tok = access_token()
    tz = ZoneInfo("America/Mexico_City")
    ahora = datetime.now(tz)
    hoy = ahora.date()
    meses = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"]
    etiqueta = f"{ahora.day} {meses[ahora.month-1]} · {ahora:%H:%M}"

    recovery = call_seguro(tok, "queryRecoveryStatus", critico=True)
    rhr = call_seguro(tok, "queryRestingHeartRate", {"days": 3})
    sleep = call_seguro(tok, "querySleepOverview", {"days": 3})
    hrv = call_seguro(tok, "querySleepHrv", {"days": 7})
    health = call_seguro(tok, "queryDailyHealthData", {"days": 3})
    stress = call_seguro(tok, "queryStressLevel", {"days": 3})
    fitness = call_seguro(tok, "queryFitnessAssessmentOverview")

    out = {
        "atleta": "Temo Girón", "fecha": hoy.isoformat(),
        "fecha_lectura": etiqueta,
        "fuente": "COROS MCP oficial (OAuth, GitHub Actions)",
        "fc_reposo": find(r"(\d+(?:\.\d+)?)\s*(?:bpm|ppm)", rhr),
        "fc_reposo_fecha_hora": etiqueta,
        "hrv_ms": find(r"(?:hrv|rmssd)[^\d]*(\d+(?:\.\d+)?)\s*ms", hrv),
        "hrv_estado": None, "hrv_semanal": None,
        "hrv_baseline_bajo": None, "hrv_baseline_alto": None,
        "sueno_h": find(r"(?:duration|total sleep|sleep time)[^\d]*(\d+(?:\.\d+)?)\s*h", sleep),
        "sueno_score": find(r"(?:sleep score|score)[^\d]*(\d+(?:\.\d+)?)", sleep),
        "sueno_profundo_h": find(r"deep[^\d]*(\d+(?:\.\d+)?)\s*h", sleep),
        "sueno_rem_h": find(r"rem[^\d]*(\d+(?:\.\d+)?)\s*h", sleep),
        "sueno_ligero_h": find(r"light[^\d]*(\d+(?:\.\d+)?)\s*h", sleep),
        "body_battery_manana": None, "body_battery_manana_hora": None,
        "body_battery_actual": None, "body_battery_actual_hora": None,
        "bb_cargado": None, "bb_drenado": None, "bb_max": None, "bb_min": None,
        "readiness": find(r"recovery[^\d]*(\d+(?:\.\d+)?)\s*%", recovery),
        "estres_promedio": find(r"stress[^\d]*(\d+(?:\.\d+)?)", stress),
        "estres_max": None,
        "spo2_promedio": find(r"spo2[^\d]*(\d+(?:\.\d+)?)", health),
        "respiracion_promedio": find(r"(?:respiration|breathing)[^\d]*(\d+(?:\.\d+)?)", health),
        "pasos": find(r"steps?[^\d]*([\d,]+)", health),
        "distancia_km": find(r"distance[^\d]*(\d+(?:\.\d+)?)\s*km", health),
        "kcal_totales": find(r"(?:calories|kcal)[^\d]*([\d,]+)", health),
        "minutos_intensidad": None,
        "vo2max": find(r"vo2\s*max[^\d]*(\d+(?:\.\d+)?)", fitness),
        "vo2max_fecha": None,
        "carga_aguda_7d": None, "carga_cronica_28d": None, "acwr": None,
        "estado_entrenamiento": None,
    }
    if out["pasos"]:
        out["pasos"] = float(str(out["pasos"]).replace(",", ""))
    out["sin_dato"] = [k for k, v in out.items() if v is None]
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2))
    print(json.dumps(out, ensure_ascii=False))


if __name__ == "__main__":
    main()
