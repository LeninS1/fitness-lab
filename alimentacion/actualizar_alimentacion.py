#!/usr/bin/env python3
"""Actualiza el plan de alimentación de un atleta sin convertir el PDF en Drive.

Ruta (14 Dic 2026, tras el 403 de conversión PDF->Doc en Apps Script):
  1. Pide al Apps Script el PDF MÁS RECIENTE de la subcarpeta
     «Plan de alimentación» del atleta (action=nutritionPdf, token
     METRICS_TOKEN). Eso solo exige LECTURA de Drive, que sí funciona:
     el script encuentra y entrega el archivo, no lo convierte.
  2. Extrae el texto aquí con pypdf (extraction_mode="layout", conserva
     las dos columnas Menú 1 / Menú 2) y parsea el formato fijo de
     Luis Angel Villafranco, mismo parser que parseNutritionText_ en
     apps-script-sync.js.
  3. Deposita el plan parseado de vuelta al Apps Script
     (action=depositNutritionPlan, mismo token), que lo guarda en la
     pestaña «Alimentación» del control del atleta. La app lo lee con
     getNutritionPlan sin convertir nada.

Credenciales: nunca en la repo. METRICS_TOKEN y APPS_SCRIPT_URL van
como GitHub Secrets / variables del workflow. Sin token, falla con
mensaje claro y no deposita nada.

Uso local de prueba (sin red):
  python3 actualizar_alimentacion.py --pdf plan.pdf   # imprime el plan JSON
  python3 actualizar_alimentacion.py --self-test
Uso en workflow:
  ATHLETE=temo METRICS_TOKEN=... APPS_SCRIPT_URL=... python3 actualizar_alimentacion.py
"""
import argparse
import base64
import json
import os
import re
import sys
import urllib.request

MEALS = ["Desayuno", "Colación", "Comida", "Cena"]


# Corrección de composición (20 Dic 2026, orden de Lenin): el PDF de
# Villafranco trae la grasa de Lenin por estimación Drinkwater
# (12.3% / 10.8 kg); manda su InBody del 10 Dic 2026: 9.7% / 8.6 kg.
# Solo Lenin; los demás atletas leen su grasa del PDF tal cual.
GRASA_CORREGIDA = {"lenin": "9.7% / 8.6kg"}


def parse_nutrition_text(text, athlete=""):
    """Puerto fiel de parseNutritionText_ (apps-script-sync.js)."""
    raw = (text or "").replace("\r", "")
    lines = raw.split("\n")
    flat = re.sub(r"\s+", " ", raw)

    def grab(pattern):
        m = re.search(pattern, flat, re.I)
        return m.group(1).strip() if m else ""

    fecha_plan = ""
    m = re.search(r"(\d{1,2})/(\d{1,2})/(\d{2,4})", flat)
    if m:
        yy = "20" + m.group(3) if len(m.group(3)) == 2 else m.group(3)
        fecha_plan = f"{yy}-{int(m.group(2)):02d}-{int(m.group(1)):02d}"

    suplementos = next(
        (l.strip() for l in lines if re.search(r"creatina|proteína en polvo", l, re.I)),
        "",
    )
    plan = {
        "fechaPlan": fecha_plan,
        "peso": grab(r"Peso\s*([\d.,]+\s*kg)"),
        "musculo": grab(r"Musculo\s*([\d.,]+%\s*/\s*[\d.,]+\s*kg)"),
        "grasa": grab(r"Grasa\s*([\d.,]+%\s*/\s*[\d.,]+\s*kg)"),
        "kcal": grab(r"([\d.,]+)\s*kcal\s*recomendado"),
        "carbos": grab(r"CH:\s*([\d.,]+)\s*gr"),
        "proteina": grab(r"\bP:\s*([\d.,]+)\s*gr"),
        "grasas": grab(r"\bL:\s*([\d.,]+)\s*gr"),
        "agua": grab(r"([\d.,]+)\s*L de agua[^.]*\.?"),
        "suplementos": suplementos,
        "evitar": grab(r"Evitar\s+([^.]+)\."),
        "menus": [
            {"nombre": "Menú 1", "comidas": []},
            {"nombre": "Menú 2", "comidas": []},
        ],
    }
    current = [None, None]
    in_menus = False

    def meal_for(idx, name):
        meal = {"nombre": name, "items": []}
        plan["menus"][idx]["comidas"].append(meal)
        current[idx] = meal
        return meal

    def add_segment(idx, seg):
        seg = (seg or "").strip()
        if not seg or re.fullmatch(r"Menú\s*[12]", seg, re.I):
            return
        if seg in MEALS:
            meal_for(idx, seg)
            return
        if current[idx] is None:
            meal_for(idx, "Comida")
        current[idx]["items"].append(seg)

    for line in lines:
        if re.search(r"Menú\s*1", line) and re.search(r"Menú\s*2", line):
            in_menus = True
            continue
        if not in_menus and re.fullmatch(r"\s*Menú\s*1\s*", line):
            in_menus = True
            continue
        if not in_menus:
            continue
        if re.search(r"MODELO DE 4 COMPONENTES|Somatocarta", line, re.I):
            break
        if (
            re.search(r"creatina|proteína en polvo|Evitar\s|agua al día", line, re.I)
            and current[0]
            and current[1]
        ):
            break
        if not line.strip():
            continue
        indent = len(re.match(r"^\s*", line).group(0))
        segs = [s.strip() for s in re.split(r"\t+|\s{2,}", line) if s.strip()]
        if len(segs) >= 2:
            add_segment(0, segs[0])
            add_segment(1, " ".join(segs[1:]))
        elif len(segs) == 1:
            # Una sola columna: si venía muy indentada es Menú 2.
            # pypdf layout separa columnas más ancho que la conversión
            # de Drive; 24 sigue separando bien en ambos.
            add_segment(1 if indent >= 24 else 0, segs[0])

    if athlete in GRASA_CORREGIDA:
        plan["grasa"] = GRASA_CORREGIDA[athlete]
    plan["menus"] = [mnu for mnu in plan["menus"] if mnu["comidas"]]
    missing = [k for k in ("kcal", "carbos", "proteina", "grasas", "agua", "evitar") if not plan[k]]
    if not plan["menus"]:
        missing.append("menus")
    elif len(plan["menus"]) < 2:
        missing.append("menu2")
    plan["missing"] = missing
    plan["parsed"] = bool(plan["kcal"] and plan["menus"])
    plan["partial"] = bool(plan["parsed"] and missing)
    return plan


def extract_pdf_text(pdf_bytes):
    from pypdf import PdfReader
    import io

    reader = PdfReader(io.BytesIO(pdf_bytes))
    return "\n".join(
        page.extract_text(extraction_mode="layout") or "" for page in reader.pages
    )


def http_json(url, payload=None):
    data = None
    headers = {"Content-Type": "application/json"}
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers)
    with urllib.request.urlopen(req, timeout=120) as res:
        return json.loads(res.read().decode("utf-8"))


def run_workflow(athlete, token, base_url):
    sep = "&" if "?" in base_url else "?"
    got = http_json(
        f"{base_url}{sep}action=nutritionPdf&athlete={athlete}&token={token}"
    )
    if not got.get("ok") or not got.get("base64"):
        raise SystemExit(f"No se obtuvo el PDF: {got.get('error') or got}")
    pdf_bytes = base64.b64decode(got["base64"])
    plan = parse_nutrition_text(extract_pdf_text(pdf_bytes), athlete)
    if not plan["parsed"]:
        raise SystemExit(
            f"Se leyó {got['file']['name']} pero no se reconoció el formato "
            f"(faltan: {', '.join(plan['missing'])}). No se deposita nada."
        )
    out = http_json(
        base_url,
        {
            "action": "depositNutritionPlan",
            "token": token,
            "athlete": athlete,
            "file": got["file"],
            "plan": plan,
        },
    )
    if not out.get("ok"):
        raise SystemExit(f"El depósito falló: {out.get('error') or out}")
    print(
        f"Plan de {athlete} depositado desde {got['file']['name']} "
        f"({got['file'].get('updated', '')}): {plan['kcal']} kcal, "
        f"CH {plan['carbos']} P {plan['proteina']} L {plan['grasas']}, "
        f"{len(plan['menus'])} menús, faltantes: {plan['missing'] or 'ninguno'}"
    )


def self_test():
    sample = (
        "05/12/26 Peso 93.7kg Musculo 46.5% / 43.6kg Grasa 19.9% / 18.6kg\n"
        "2600kcal recomendado CH:267gr P:180gr L:90gr\n"
        " Menú 1                                          Menú 2\n"
        " Desayuno                                        Desayuno\n"
        " 3 huevos                                        2 sándwiches\n"
        " Colación                                        Colación\n"
        " 1 manzana                                       1 pera\n"
        "5gr de creatina monohidratada y proteína en polvo\n"
        "Evitar brócoli, col.\n2.2L de agua al día mínimo.\n"
    )
    plan = parse_nutrition_text(sample, "temo")
    assert plan["parsed"] and plan["kcal"] == "2600", plan
    assert plan["grasa"] == "19.9% / 18.6kg", plan  # Temo: del PDF
    lenin = parse_nutrition_text(sample.replace("19.9% / 18.6kg", "12.3% / 10.8kg"), "lenin")
    assert lenin["grasa"] == "9.7% / 8.6kg", lenin  # Lenin: InBody manda
    assert len(plan["menus"]) == 2, plan
    print("self-test ok")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf", help="PDF local: solo parsea e imprime JSON")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        self_test()
        return
    if args.pdf:
        with open(args.pdf, "rb") as fh:
            plan = parse_nutrition_text(extract_pdf_text(fh.read()))
        print(json.dumps(plan, ensure_ascii=False, indent=2))
        if not plan["parsed"]:
            sys.exit(1)
        return
    athlete = os.environ.get("ATHLETE", "").strip()
    token = os.environ.get("METRICS_TOKEN", "").strip()
    base_url = os.environ.get("APPS_SCRIPT_URL", "").strip()
    missing = [
        name
        for name, value in (
            ("ATHLETE", athlete),
            ("METRICS_TOKEN", token),
            ("APPS_SCRIPT_URL", base_url),
        )
        if not value
    ]
    if missing:
        # Nombrar exactamente qué falta (sin mostrar valores): ATHLETE
        # viene del input del workflow, los otros dos son Secrets.
        raise SystemExit(
            "Falta: "
            + ", ".join(missing)
            + ". ATHLETE lo pasa el botón como input; METRICS_TOKEN y "
            "APPS_SCRIPT_URL deben existir como Secrets del repo "
            "(Settings > Secrets and variables > Actions > Secrets, "
            "no como Variables ni en un Environment)."
        )
    run_workflow(athlete, token, base_url)


if __name__ == "__main__":
    main()
