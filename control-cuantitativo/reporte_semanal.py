#!/usr/bin/env python3
"""Reporte semanal de control cuantitativo HYROX (Lenin).

Lee metricas.csv (una fila por dia, exportada desde Google Sheets
ENTORNO DE ENTRENAMIENTO / METRICAS) y calcula:
- Carga aguda (7 dias) y cronica (28 dias, promedio semanal), ACWR
- Monotonia y strain de 7 dias (desde carga_dia)
- Promedios 7 dias: sueno, HRV, FC reposo, Body Battery, Readiness
- Totales 7 dias: km carrera, minutos Z2 (carrera + erg), sesiones
- Semafaros segun umbrales acordados el 6 Dic 2026:
  carga aguda 750-1000 verde; ACWR 0.8-1.3 verde, <0.8 bajo (subentrenar),
  >1.3 alto, >1.5 rojo; Readiness <40 o Body Battery <50 -> recortar 30-40% hoy.
No inventa datos: columnas vacias se reportan como sin dato.
Uso: python3 reporte_semanal.py [metricas.csv]
"""
import csv, statistics, sys
from pathlib import Path

def num(row, key):
    v = (row.get(key) or "").strip()
    try:
        return float(v) if v else None
    except ValueError:
        return None

def avg(vals):
    vals = [v for v in vals if v is not None]
    return round(statistics.mean(vals), 1) if vals else None

def total(vals):
    vals = [v for v in vals if v is not None]
    return round(sum(vals), 1) if vals else None

def main(path):
    rows = list(csv.DictReader(Path(path).open(newline="", encoding="utf-8")))
    rows = [r for r in rows if (r.get("fecha") or "").strip()]
    if not rows:
        print("Sin filas con fecha en", path); return
    last = rows[-1]["fecha"].strip()
    w7, w28 = rows[-7:], rows[-28:]
    aguda = total([num(r, "carga_dia") for r in w7])
    cronica_sem = (total([num(r, "carga_dia") for r in w28]) or 0) / max(1, len(w28) / 7) if w28 else None
    acwr = round(aguda / cronica_sem, 2) if aguda and cronica_sem else None
    loads = [num(r, "carga_dia") or 0 for r in w7]
    monotonia = round(statistics.mean(loads) / statistics.pstdev(loads), 2) if len(loads) > 1 and statistics.pstdev(loads) > 0 else None
    strain = round(monotonia * sum(loads), 1) if monotonia else None

    def sem_acwr(a):
        if a is None: return "sin dato (faltan <28 dias o carga_dia)"
        if a > 1.5: return "ROJO >1.5"
        if a > 1.3: return "AMARILLO alto 1.3-1.5"
        if a < 0.8: return "AMARILLO bajo <0.8 (riesgo subentrenar)"
        return "VERDE 0.8-1.3"
    def sem_aguda(a):
        if a is None: return "sin dato"
        return "VERDE 750-1000" if 750 <= a <= 1000 else ("AMARILLO fuera de 750-1000")

    print(f"Control HYROX hasta {last}  (dias cargados: {len(rows)})")
    print(f"Carga aguda 7d: {aguda}  [{sem_aguda(aguda)}]")
    print(f"Carga cronica (prom/sem 28d): {round(cronica_sem,1) if cronica_sem else None}  ACWR: {acwr}  [{sem_acwr(acwr)}]")
    if len(w28) < 28:
        print(f"AVISO: solo {len(w28)} dias cargados; ACWR/cronica se estabilizan con 28 dias.")
    print(f"Monotonia 7d: {monotonia}  Strain 7d: {strain}")
    print("Promedios 7d: sueno_h", avg([num(r,"sueno_h") for r in w7]),
          "| sueno_score", avg([num(r,"sueno_score") for r in w7]),
          "| HRV_ms", avg([num(r,"hrv_ms") for r in w7]),
          "| FC_reposo", avg([num(r,"fc_reposo") for r in w7]),
          "| BodyBattery", avg([num(r,"body_battery_manana") for r in w7]),
          "| Readiness", avg([num(r,"readiness") for r in w7]))
    print("Totales 7d: sesiones", total([num(r,"sesiones") for r in w7]),
          "| minutos", total([num(r,"minutos_total") for r in w7]),
          "| km_carrera", total([num(r,"km_carrera") for r in w7]),
          "| min_Z2_carrera", total([num(r,"min_z2_carrera") for r in w7]),
          "| min_Z2_erg", total([num(r,"min_z2_erg") for r in w7]))
    rdy, bb = num(rows[-1], "readiness"), num(rows[-1], "body_battery_manana")
    if (rdy is not None and rdy < 40) or (bb is not None and bb < 50):
        print(f"ALERTA HOY: Readiness={rdy} BodyBattery={bb} -> recortar 30-40% la sesion de hoy.")
    else:
        print(f"Hoy: Readiness={rdy} BodyBattery={bb} (sin alerta de recorte).")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "metricas.csv")
