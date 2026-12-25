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
import subprocess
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


MOTOR = Path(__file__).resolve().parent.parent / "contraste-motor.js"


def _fila(r):
    c = {"suenoH": "sueno_h", "suenoS": "sueno_score", "hrv": "hrv_ms", "fc": "fc_reposo",
         "bb": "body_battery_manana", "read": "readiness", "hrvSem": "hrv_semanal",
         "hrvBajo": "hrv_baseline_bajo", "hrvAlto": "hrv_baseline_alto",
         "aguda": "carga_aguda_7d", "cronica": "carga_cronica_28d", "acwr": "acwr"}
    d = {k: num(r.get(v)) for k, v in c.items()}
    return {k: v for k, v in d.items() if v is not None}


def estados(dias, rows):
    """Califica cada día con contraste-motor.js, el mismo de la app: un solo criterio."""
    hist = [dict(_fila(r), fecha=r["fecha"].strip()) for r in rows]
    entrada = [{"fecha": f, "hoy": _fila(m), "historial": hist, "manual": {}} for f, m in dias]
    js = ("const C=require(process.argv[1]);let t='';process.stdin.on('data',d=>t+=d)"
          ".on('end',()=>console.log(JSON.stringify(JSON.parse(t).map(c=>{const e=C.estado(c),r=C.rangoHrv(c);"
          "return{score:e.score,nivel:e.nivel,titulo:e.titulo,texto:e.texto,hrvBajo:r&&r.bajo}}))))")
    out = subprocess.run(["node", "-e", js, str(MOTOR)], input=json.dumps(entrada),
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def veredicto_diario(fecha, m, rows):
    e = estados([(fecha, m)], rows)[0]
    if e["score"] is None:
        return ("Sin dato de recuperacion", "Responde en Contraste para ver tu ajuste")
    return (f"{e['titulo']} ({e['score']} de 100). {e['texto'].rstrip('.')}", "abre Contraste para ver el de tu sesión de hoy")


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
    veredicto, ajuste = veredicto_diario(fecha.isoformat(), fuente, rows)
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
    # Contra lo propio (GLOSARIO-CONTRASTE.md). La carga aguda/crónica es contexto, no decide.
    dias = [(r["fecha"].strip(), r) for r in semana]
    es = [e for e in estados(dias, rows) if e["score"] is not None] if dias else []
    rojos = sum(1 for e in es if e["nivel"] == "rojo")
    bajo = next((e["hrvBajo"] for e in reversed(es) if e["hrvBajo"]), None)
    hrv_baja = bajo is not None and promedios["hrv_ms"] is not None and promedios["hrv_ms"] < bajo
    if not es:
        decision = "Sin dato suficiente: no decidir sobre suposiciones"
    elif rojos >= 2 or hrv_baja:
        decision = "Recortar volumen la semana siguiente: " + (
            "tu HRV promedio está debajo de tu rango" if hrv_baja else f"{rojos} días para recuperar")
    elif acwr is not None and acwr > 1.5:
        decision = "Mantener y vigilar: la carga subió mucho frente a lo acostumbrado"
    else:
        decision = "Mantener o progresar una variable si los scores salieron"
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
    assert "progresar una variable" in out["semanales"][0]["decision"]
    assert "de 100" in out["diarios"][0]["veredicto"]
    malo = [dict(rows[0], fecha=f"2026-12-{d:02d}", hrv_ms="95", fc_reposo="44", readiness="75", sueno_h="7.6")
            for d in range(5, 20)] + [dict(rows[0], fecha=f"2026-12-{d}", hrv_ms="70", fc_reposo="52",
            readiness="30", sueno_h="5") for d in (20, 21, 22)]
    assert "Recortar" in contraste_semanal(date(2026, 12, 22), malo, {})["decision"]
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
