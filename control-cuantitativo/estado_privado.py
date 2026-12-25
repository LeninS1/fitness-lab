#!/usr/bin/env python3
"""Historial del reloj en privado: lo trae del control del atleta o lo guarda ahi.

  python3 estado_privado.py traer     # antes de leer Garmin
  python3 estado_privado.py guardar   # al terminar

metricas.csv, ultimas-metricas.json y estatus-bandeja.json son datos de
salud y la repo es publica. Viven en la pestana oculta "Reloj" del control
(Apps Script, action=estadoReloj, con METRICS_TOKEN). "traer" no hace nada
si los archivos ya estan en la carpeta; si faltan y no puede traerlos,
falla: nunca se empieza un historial vacio encima del que ya existe.
"""
from __future__ import annotations

import json
import os
import sys
import time
import urllib.request
from pathlib import Path

from depositar_en_sheets import DEFAULT_APPS_SCRIPT_URL

BASE = Path(__file__).resolve().parent
ARCHIVOS = {"csv": "metricas.csv", "ultimas": "ultimas-metricas.json", "bandeja": "estatus-bandeja.json"}


def llama(extra: dict) -> dict:
    token = os.environ.get("METRICS_TOKEN")
    if not token:
        return {"ok": False, "error": "falta METRICS_TOKEN"}
    cuerpo = json.dumps({"action": "estadoReloj", "athlete": "lenin", "token": token, **extra}).encode("utf-8")
    url = os.environ.get("APPS_SCRIPT_URL") or DEFAULT_APPS_SCRIPT_URL
    error = ""
    for intento in range(3):
        if intento:
            time.sleep(5)
        try:
            req = urllib.request.Request(url, data=cuerpo, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=90) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as exc:  # noqa: BLE001 - transporte inestable: reintentar
            error = str(exc)
    return {"ok": False, "error": f"sin respuesta del Apps Script ({error})"}


def lee(nombre: str) -> str:
    return (BASE / nombre).read_bytes().decode("utf-8")


def traer() -> int:
    faltan = [n for n in ARCHIVOS.values() if not (BASE / n).exists()]
    if not faltan:
        print("El historial ya esta en la carpeta.")
        return 0
    r = llama({})
    archivos = r.get("archivos") or {}
    if not r.get("ok") or any(not archivos.get(k) for k in ARCHIVOS):
        print(f"No se pudo traer el historial privado: {r.get('error', 'vacio')}", file=sys.stderr)
        return 1
    for k, n in ARCHIVOS.items():
        (BASE / n).write_bytes(archivos[k].encode("utf-8"))
    print("Historial privado listo.")
    return 0


def guardar() -> int:
    try:
        archivos = {k: lee(n) for k, n in ARCHIVOS.items()}
    except FileNotFoundError as exc:
        print(f"Falta {Path(exc.filename).name}; no se guarda nada.", file=sys.stderr)
        return 1
    r = llama({"archivos": archivos})
    if not (r.get("ok") and r.get("saved")):
        print(f"No se guardo en privado: {r.get('error', r)}", file=sys.stderr)
        return 1
    print(f"Guardado en privado: {r.get('dias')} dias.")
    return 0


if __name__ == "__main__":
    orden = {"traer": traer, "guardar": guardar}.get(sys.argv[1] if len(sys.argv) > 1 else "")
    sys.exit(orden() if orden else __doc__)
