#!/usr/bin/env python3
"""Genera estatus diario y contraste dominical para la Bandeja.

Fuente: metricas.csv + ultimas-metricas.json de Lenin (Garmin).
Salida: estatus-bandeja.json con historial diario/semanal de los
ultimos 30 días. La app lo lee solo para Lenin y lo enriquece con
sesión de hoy, check-in y scores locales de ese atleta. Otros
atletas arman su aviso desde sus propios datos en la app; este
archivo nunca se les muestra.

Vacio = sin dato: no se inventan metricas, sesiónes ni decisiones.
Uso:
  python3 generar_estatus_bandeja.py [--fecha YYYY-MM-DD]
      [--tipo auto|diario|semanal|ambos] [--self-test]
Horarios (workflow): diario 07:00 y domingo 18:00 America/Mexico_City.
"""
import argparse
import csv
import json
import statistics
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parent
CSV_PATH = BASE / "metricas.csv"
ULTIMAS_PATH = BASE / "ultimas-metricas.json"
OUT_PATH = BASE / "estatus-bandeja.json"
TZ = ZoneInfo("America/Mexico_City")
RETENCION_DIAS = 30


def num(v):
    try:
        if v is None or str(v).strip() == "":
            return None
        return float(str(v).replace(",", "."))
    except ValueError:
        return None


def entero(v):
    n = num(v)
    return None if n is None else int(round(n))


def redondea(v, dec=1):
    n = num(v)
    return None if n is None else round(n, dec)


def promedio(vals, dec=1):
    vals = [v for v in vals if v is not None]
    return round(statistics.mean(vals), dec) if vals else None


def leer_filas(path=CSV_PATH):
    if not path.exists():
        return []
    with path.open(newline="", encoding="utf-8") as fh:
        rows = [r for r in csv.DictReader(fh) if (r.get("fecha") or "").strip()]
    rows.sort(key=lambda r: r["fecha"].strip())
    return rows


def leer_ultimas(path=ULTIMAS_PATH):
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (ValueError, OSError):
        return {}


def veredicto_diario(m):
    """Reglas ya definidas en app/glosarios; sin dato no se fuerza."""
    rdy, bb, sueno = m.get("readiness"), m.get("body_battery_manana"), m.get("sueno_h")
    if (rdy is not None and rdy < 40) or (bb is not None and bb < 50):
        return ("Recortar 30-40% la sesión de hoy",
                "Bajar carga: movilidad / técnica suave / descanso")
    if (sueno is not None and sueno < 6) or (bb is not None and bb < 25):
        return ("Zona roja: bajar carga hoy",
                "Bajar carga: movilidad / técnica suave / descanso")
    senales = [rdy, bb]
    if any(v is not None and v < 65 for v in senales) or (sueno is not None and sueno < 7):
        return ("Entrenar con ajuste",
                "-20-30% volumen/intensidad, RPE máx 7")
    if rdy is None and bb is None and sueno is None:
        return ("Sin dato de recuperacion", "Ajustar por check-in del día")
    return ("Sesión completa", "Sin ajuste según métricas de hoy")


def estatus_diario(fecha, rows, ultimas):
    fila = next((r for r in reversed(rows) if r["fecha"].strip() <= fecha.isoformat()), None)
    # ultimas-metricas manda para Estado de entrenamiento si es de la fecha.
    misma = str(ultimas.get("fecha") or "") == fecha.isoformat()
    fuente = ultimas if misma else (fila or {})
    m = {
        "readiness": entero(fuente.get("readiness")),
        "hrv_ms": entero(fuente.get("hrv_ms")),
        "sueno_h": redondea(fuente.get("sueno_h"), 2),
        "sueno_score": entero(fuente.get("sueno_score")),
        "fc_reposo": entero(fuente.get("fc_reposo")),
        "body_battery_manana": entero(fuente.get("body_battery_manana")),
        "estado_entrenamiento": (str(fuente.get("estado_entrenamiento") or "").strip() or None),
        "carga_aguda_7d": entero(fuente.get("carga_aguda_7d")),
        "carga_cronica_28d": entero(fuente.get("carga_cronica_28d")),
        "acwr": redondea(fuente.get("acwr"), 2),
    }
    if m["acwr"] is None and m["carga_aguda_7d"] and m["carga_cronica_28d"]:
        m["acwr"] = round(m["carga_aguda_7d"] / m["carga_cronica_28d"], 2)
    if all(v is None for v in m.values()):
        return None
    veredicto, ajuste = veredicto_diario(m)
    partes = []
    if m["readiness"] is not None:
        partes.append(f"Readiness {m['readiness']}")
    if m["hrv_ms"] is not None:
        partes.append(f"HRV {m['hrv_ms']} ms")
    if m["sueno_h"] is not None:
        partes.append(f"Sueño {m['sueno_h']} h" + (f" score {m['sueno_score']}" if m["sueno_score"] is not None else ""))
    if m["fc_reposo"] is not None:
        partes.append(f"FC reposo {m['fc_reposo']} ppm")
    if m["body_battery_manana"] is not None:
        partes.append(f"Body Battery {m['body_battery_manana']}")
    if m["estado_entrenamiento"] or m["carga_aguda_7d"] is not None:
        carga = "Estado de entrenamiento"
        if m["estado_entrenamiento"]:
            carga += f" {m['estado_entrenamiento']}"
        if m["carga_aguda_7d"] is not None:
            carga += f" · aguda {m['carga_aguda_7d']}"
        if m["carga_cronica_28d"] is not None:
            carga += f" · crónica {m['carga_cronica_28d']}"
        if m["acwr"] is not None:
            carga += f" · ACWR {m['acwr']}"
        partes.append(carga)
    return {
        "id": f"estatus-diario|{fecha.isoformat()}",
        "fecha": fecha.isoformat(),
        "titulo": "Estatus del día",
        "metricas": m,
        "veredicto": veredicto,
        "ajuste": ajuste,
        "resumen": " · ".join(partes),
    }


def contraste_semanal(fecha, rows, ultimas):
    desde = fecha - timedelta(days=6)
    semana = [r for r in rows if desde.isoformat() <= r["fecha"].strip() <= fecha.isoformat()]
    if not semana and not ultimas:
        return None
    def col(key):
        return [num(r.get(key)) for r in semana]
    promedios = {
        "readiness": promedio(col("readiness")),
        "hrv_ms": promedio(col("hrv_ms")),
        "sueno_h": promedio(col("sueno_h"), 2),
        "sueno_score": promedio(col("sueno_score")),
        "fc_reposo": promedio(col("fc_reposo")),
        "body_battery_manana": promedio(col("body_battery_manana")),
    }
    def tendencia(key):
        vals = [(r["fecha"].strip(), num(r.get(key))) for r in semana]
        vals = [v for _, v in vals if v is not None]
        if len(vals) < 2:
            return None
        return round(vals[-1] - vals[0], 1)
    tendencias = {k: tendencia(k) for k in
                  ("readiness", "hrv_ms", "sueno_h", "fc_reposo", "body_battery_manana")}
    diaria = estatus_diario(fecha, rows, ultimas) or {}
    m = diaria.get("metricas") or {}
    acwr = m.get("acwr")
    rdy_bajos = sum(1 for v in col("readiness") if v is not None and v < 50)
    if (acwr is not None and acwr > 1.5) or rdy_bajos >= 2:
        decision = "Recortar: bajar volumen/intensidad la semana siguiente"
    elif acwr is not None and acwr > 1.3:
        decision = "Mantener y vigilar: carga alta, no subir otra variable"
    elif acwr is not None and acwr < 0.8 and rdy_bajos == 0:
        decision = "Subir volumen gradual: hay margen de carga"
    elif semana:
        decision = "Mantener o progresar una variable si scores y escalón salieron"
    else:
        decision = "Sin dato suficiente: no decidir sobre suposiciones"
    partes = [f"{len(semana)} día(s) con metricas"]
    etiquetas = [("readiness", "Readiness prom"), ("hrv_ms", "HRV prom"),
                 ("sueno_h", "Sueño prom"), ("fc_reposo", "FC reposo prom"),
                 ("body_battery_manana", "Body Battery prom")]
    for key, label in etiquetas:
        if promedios[key] is not None:
            suf = " h" if key == "sueno_h" else (" ms" if key == "hrv_ms" else "")
            partes.append(f"{label} {promedios[key]}{suf}")
    if acwr is not None:
        partes.append(f"ACWR Garmin {acwr}")
    return {
        "id": f"contraste-semanal|{fecha.isoformat()}",
        "fecha": fecha.isoformat(),
        "desde": desde.isoformat(),
        "hasta": fecha.isoformat(),
        "titulo": "Contraste de la semana",
        "días_con_dato": len(semana),
        "promedios_7d": promedios,
        "tendencia_7d": tendencias,
        "estado_entrenamiento": m.get("estado_entrenamiento"),
        "carga_aguda_7d": m.get("carga_aguda_7d"),
        "carga_cronica_28d": m.get("carga_cronica_28d"),
        "acwr": acwr,
        "decision": decision,
        "resumen": " · ".join(partes),
    }


def podar(items, fecha):
    limite = fecha - timedelta(days=RETENCION_DIAS)
    out = []
    for item in items or []:
        try:
            f = date.fromisoformat(str(item.get("fecha")))
        except (ValueError, TypeError):
            continue
        if limite < f <= fecha:
            out.append(item)
    return sorted(out, key=lambda x: x["fecha"])


def generar(fecha, tipo, rows=None, ultimas=None, previo=None):
    rows = leer_filas() if rows is None else rows
    ultimas = leer_ultimas() if ultimas is None else ultimas
    if previo is None:
        previo = {}
        if OUT_PATH.exists():
            try:
                previo = json.loads(OUT_PATH.read_text(encoding="utf-8"))
            except (ValueError, OSError):
                previo = {}
    if previo.get("atleta") not in (None, "lenin"):
        previo = {}
    diarios = {x["fecha"]: x for x in podar(previo.get("diarios"), fecha)}
    semanales = {x["fecha"]: x for x in podar(previo.get("semanales"), fecha)}
    if tipo in ("auto", "diario", "ambos"):
        d = estatus_diario(fecha, rows, ultimas)
        if d:
            diarios[d["fecha"]] = d
    if tipo in ("semanal", "ambos") or (tipo == "auto" and fecha.weekday() == 6):
        s = contraste_semanal(fecha, rows, ultimas)
        if s:
            semanales[s["fecha"]] = s
    return {
        "atleta": "lenin",
        "actualizado": fecha.isoformat(),
        "retencion_dias": RETENCION_DIAS,
        "diarios": podar(list(diarios.values()), fecha),
        "semanales": podar(list(semanales.values()), fecha),
    }


def self_test():
    rows = [
        {"fecha": "2026-12-21", "readiness": "64", "hrv_ms": "97", "sueno_h": "5.88",
         "sueno_score": "78", "fc_reposo": "44", "body_battery_manana": "75"},
        {"fecha": "2026-12-22", "readiness": "67", "hrv_ms": "101", "sueno_h": "8.25",
         "sueno_score": "81", "fc_reposo": "45", "body_battery_manana": "94"},
    ]
    ultimas = {"fecha": "2026-12-22", "readiness": 67, "hrv_ms": 101,
               "sueno_h": 8.25, "sueno_score": 81, "fc_reposo": 45,
               "body_battery_manana": 94, "estado_entrenamiento": "Recuperación",
               "carga_aguda_7d": 293, "carga_cronica_28d": 391, "acwr": 0.75}
    out = generar(date(2026, 12, 22), "ambos", rows, ultimas, {})
    assert out["diarios"][0]["metricas"]["acwr"] == 0.75
    assert "aguda 293" in out["diarios"][0]["resumen"]
    assert out["semanales"][0]["días_con_dato"] == 2
    assert "Subir volumen" in out["semanales"][0]["decision"]
    vacio = generar(date(2026, 12, 22), "ambos", [], {}, {})
    assert vacio["diarios"] == [] and vacio["semanales"] == []
    viejo = {"atleta": "lenin", "diarios": [{"fecha": "2026-11-20"}], "semanales": []}
    assert generar(date(2026, 12, 22), "diario", rows, ultimas, viejo)["diarios"][0]["fecha"] == "2026-12-22"
    print("self-test OK: diario, semanal, sin dato y poda 30 días")
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument("--fecha", default="")
    parser.add_argument("--tipo", choices=("auto", "diario", "semanal", "ambos"), default="auto")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args(argv)
    if args.self_test:
        return self_test()
    fecha = date.fromisoformat(args.fecha) if args.fecha else datetime.now(TZ).date()
    data = generar(fecha, args.tipo)
    OUT_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"estatus-bandeja.json: {len(data['diarios'])} diario(s), "
          f"{len(data['semanales'])} semanal(es), hasta {fecha.isoformat()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
