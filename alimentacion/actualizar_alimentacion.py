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
     apps-script-sync.js. El nombre del nutriólogo se busca en cada
     PDF, en el texto y, si no está, en la imagen (pie o membrete).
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
import subprocess
import sys
import tempfile
import unicodedata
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
        "altura": grab(r"(?:Altura|Estatura|Talla)\s*([\d.,]+\s*(?:cm|m)\b)"),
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


# ---- Menús con jerarquía (25 Dic 2026, orden de Lenin) ----
# El texto plano parte los renglones y pone todo al mismo nivel. Aquí se
# usa la POSICIÓN de cada palabra en la hoja:
#   - Renglón partido: si la primera palabra ya no cabía en el renglón
#     anterior, es la misma indicación y se une.
#   - Título de grupo: termina en dos puntos («Omelette:», «Elegir una
#     verdura:», «Tacos:»). No es ingrediente; lo que sigue va adentro.
#   - El grupo cierra con otro título, con un renglón en blanco o, si
#     sus elementos llevan guion, al terminar los guiones.
# Cada elemento es un texto, o {"titulo": ..., "items": [...]}.
# LECTURA sube cuando cambia la forma del plan: la app compara y pide
# releer los que se guardaron con una lectura anterior.
LECTURA = 2
COMIDA = re.compile(
    r"(?:pre\s*|post\s*)?(?:desayuno|almuerzo|colaci[oó]n|comida|merienda|cena|snack|refrigerio)(?:\s*\d)?\s*:?", re.I
)
FIN_MENUS = re.compile(r"MODELO DE 4 COMPONENTES|Somatocarta|creatina|proteína en polvo|^Evitar\s|agua al día", re.I)
GUION = re.compile(r"^[-–—•·▪●*]\s*")
NEXO_FINAL = re.compile(r"(?:^|\s)(?:o|u|y|e|de|del|con|en|a|al|la|el|para|sin|por)$", re.I)


def _renglones(words):
    filas = []
    for w in sorted(words, key=lambda w: (w["bottom"], w["x0"])):
        if filas and abs(filas[-1][0]["bottom"] - w["bottom"]) <= 3:
            filas[-1].append(w)
        else:
            filas.append([w])
    return [sorted(f, key=lambda w: w["x0"]) for f in filas]


def parse_menus(pages):
    """pages: [(borde derecho de la tabla, palabras con x0, x1, top, bottom)]"""
    menus, cols, fin = [], [], False

    def poner(c, ws, nueva_hoja):
        texto = " ".join(w["text"] for w in ws)
        if COMIDA.fullmatch(texto):
            c.update(comida={"nombre": texto.strip(" :"), "items": []}, grupo=None, ult=None)
            c["menu"]["comidas"].append(c["comida"])
            return
        if c["comida"] is None:
            return
        alto = ws[0]["bottom"] - ws[0]["top"]
        ult = c["ult"]
        guion = bool(GUION.match(texto))
        blanco = bool(ult) and not nueva_hoja and ws[0]["bottom"] - ult["y"] > 1.6 * alto
        if ult and not guion and not blanco and not ult["texto"].endswith(":"):
            nexo = bool(NEXO_FINAL.search(ult["texto"]))
            no_cabia = ult["x1"] + 0.2 * alto + ws[0]["x1"] - ws[0]["x0"] > c["der"]
            if nexo or (no_cabia and not re.match(r"[\d½⅓⅔¼¾]", texto)):
                ult["texto"] += " " + texto
                ult["lista"][ult["i"]] = ult["texto"]
                ult.update(x1=ws[-1]["x1"], y=ws[0]["bottom"])
                return
        texto = GUION.sub("", texto).strip()
        if not texto:
            return
        g = c["grupo"]
        if g and g["d"]["items"] and (blanco or (g["guion"] and not guion)):
            g = c["grupo"] = None
        lista = c["comida"]["items"]
        if texto.endswith(":") and not guion:
            d = {"titulo": texto[:-1].strip(), "items": []}
            lista.append(d)
            c["grupo"] = {"d": d, "guion": False}
            c["ult"] = {"texto": texto, "x1": ws[-1]["x1"], "y": ws[0]["bottom"], "lista": None, "i": 0}
            return
        if g:
            lista = g["d"]["items"]
            g["guion"] = g["guion"] or guion
        lista.append(texto)
        c["ult"] = {"texto": texto, "x1": ws[-1]["x1"], "y": ws[0]["bottom"], "lista": lista, "i": len(lista) - 1}

    for borde, words in pages:
        vistas = set()
        for fila in _renglones(words):
            linea = " ".join(w["text"] for w in fila)
            titulos = [i for i, w in enumerate(fila) if re.fullmatch(r"Men[uú]", w["text"], re.I)]
            if titulos and titulos[0] == 0 and re.fullmatch(r"(?:Men[uú]\s*\w{0,2}\s*:?\s*)+", linea, re.I):
                cols = []
                for n, i in enumerate(titulos):
                    j = titulos[n + 1] if n + 1 < len(titulos) else len(fila)
                    menu = {"nombre": " ".join(w["text"] for w in fila[i:j]).strip(" :"), "comidas": []}
                    menus.append(menu)
                    cols.append({"x": fila[i]["x0"], "menu": menu, "comida": None, "grupo": None, "ult": None})
                for n, c in enumerate(cols):
                    margen = 6
                    c["der"] = (cols[n + 1]["x"] - 2 * margen) if n + 1 < len(cols) else borde - margen
                continue
            if not cols or fin:
                continue
            if FIN_MENUS.search(linea) and all(c["comida"] for c in cols):
                fin = True
                continue
            for n, c in enumerate(cols):
                izq = c["x"] - 8 if n else -1
                der = cols[n + 1]["x"] - 8 if n + 1 < len(cols) else 1e9
                ws = [w for w in fila if izq <= w["x0"] < der]
                if ws:
                    poner(c, ws, n not in vistas)
                    vistas.add(n)
    for m in menus:
        for comida in m["comidas"]:
            # Un título sin nada adentro es una indicación suelta.
            comida["items"] = [
                i if isinstance(i, str) or i["items"] else i["titulo"] for i in comida["items"]
            ]
    return [m for m in menus if m["comidas"]]


def read_menus(pdf_bytes):
    import io
    import pdfplumber

    pages = []
    with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
        for pg in pdf.pages:
            words = pg.extract_words()
            anchos = [r["x1"] for r in pg.rects + pg.lines if r["x1"] - r["x0"] > 50 and r["x1"] < pg.width * 0.98]
            izq = min((w["x0"] for w in words), default=0)
            pages.append((max(anchos) if anchos else pg.width - izq, words))
    return parse_menus(pages)


# ---- Nombre del nutriólogo (25 Dic 2026, orden de Lenin) ----
# Nunca va escrito a mano: se busca en cada PDF, sea de quien sea. La
# pista es el cargo; el nombre está en esa línea o en la de junto. Si
# no aparece, queda vacío y la app dice «sin dato».
CARGO = re.compile(
    r"\b(?:nutri[oó]log[oa]|nutricionista|dietista|diet[oó]log[oa]|"
    r"(?:asesor[a]?|especialista|consultor[a]?|coach|lic(?:enciad[oa])?\.?|maestr[oa]|dr[a]?\.?)"
    r"\s+(?:en\s+|de\s+)?nutrici(?:[oó]n|onal))(?:\s+(?:cl[ií]nic[oa]|deportiv[oa]))?(?:\s*[-/]\s*(?:nutri[oó]loga|dietista))?",
    re.I,
)
SIGLAS = re.compile(r"\b(?:L\.?\s?N\.?(?:\s?[CD]\.?)?|M\.?N\.?C\.?|N\.?C\.)(?=\s|:|$)")
TITULO = re.compile(
    r"^(?:(?:elabor[oó]|elaborado\s+por|realiz[oó]|atendi[oó]|por|nombre|"
    r"lic(?:enciad[oa])?|l\.?\s?n\.?(?:\s?[cd]\.?)?|m\.?n\.?c\.?|dr[a]?|mtr[oa]|mta|ing|esp)\b[.:]*\s*)+",
    re.I,
)
NEXO = {"de", "del", "la", "las", "los", "y"}
NO_NOMBRE = set(
    "plan alimentacion nutricion nutricional menu desayuno colacion comida cena paciente "
    "fecha peso altura edad cedula profesional tel telefono correo consultorio clinica "
    "universidad instituto facebook instagram whatsapp cita citas salud deportiva clinica "
    "certificado certificada especialidad evaluacion campeon tu mi".split()
)


def _llano(t):
    t = unicodedata.normalize("NFD", t or "")
    return "".join(c for c in t if unicodedata.category(c) != "Mn").lower()


def _como_nombre(t, paciente):
    """Devuelve t limpio si parece nombre de persona; si no, vacío."""
    t = re.split(r"\S+@\S+|https?:|www\.|\d|[|•·,;()]|\s{3,}", (t or "").strip(" :.-–—_"))[0]
    t = re.sub(r"\s+", " ", TITULO.sub("", t.strip())).strip(" :.-–—_")
    p = t.split()
    if not 2 <= len(p) <= 6:
        return ""
    fuertes = [w for w in p if _llano(w) not in NEXO]
    if len(fuertes) < 2 or not all(re.fullmatch(r"[A-ZÁÉÍÓÚÜÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ'’.-]*", w) for w in fuertes):
        return ""
    if any(_llano(w).strip(".") in NO_NOMBRE for w in fuertes):
        return ""
    if len({_llano(w) for w in fuertes} & paciente) >= 2:
        return ""  # es el atleta, no quien hizo el plan
    return t.title().replace(" De ", " de ").replace(" Del ", " del ").replace(" La ", " la ") if t.isupper() else t


def find_nutritionist(text, patient=""):
    lineas = [l.strip() for l in (text or "").replace("\r", "").split("\n") if l.strip()]
    paciente = {w for w in re.findall(r"[a-z]{3,}", _llano(patient))}
    for l in lineas[:3]:  # el encabezado trae al atleta junto a la fecha
        if re.search(r"\d{1,2}/\d{1,2}/\d{2,4}", l) and not CARGO.search(l):
            paciente |= set(re.findall(r"[a-z]{3,}", _llano(l)))
    for l in lineas:
        m = re.match(r"(?:paciente|nombre del paciente)\s*:?\s*(.+)", l, re.I)
        if m:
            paciente |= set(re.findall(r"[a-z]{3,}", _llano(m.group(1))))
    for patron in (CARGO, SIGLAS):
        for i, l in enumerate(lineas):
            m = patron.search(l)
            if not m:
                continue
            for c in (l[m.end():], l[: m.start()], lineas[i - 1] if i else "", lineas[i + 1] if i + 1 < len(lineas) else ""):
                n = _como_nombre(c, paciente)
                if n:
                    return n
    return ""


def ocr_pdf(pdf_bytes, pages=2):
    """Texto de lo que en el PDF es imagen (membrete, pie, firma)."""
    with tempfile.TemporaryDirectory() as d:
        ruta = os.path.join(d, "p.pdf")
        with open(ruta, "wb") as fh:
            fh.write(pdf_bytes)
        try:
            subprocess.run(["pdftoppm", "-r", "200", "-l", str(pages), "-png", ruta, os.path.join(d, "h")], check=True, capture_output=True, timeout=120)
            return "\n".join(
                subprocess.run(["tesseract", os.path.join(d, f), "-", "-l", "spa", "--psm", "11"], check=True, capture_output=True, text=True, timeout=120).stdout
                for f in sorted(os.listdir(d)) if f.endswith(".png")
            )
        except (OSError, subprocess.SubprocessError) as err:
            print(f"Aviso: no se pudo leer la imagen del PDF ({err}).", file=sys.stderr)
            return ""


def read_plan(pdf_bytes, athlete="", file_name=""):
    text = extract_pdf_text(pdf_bytes)
    plan = parse_nutrition_text(text, athlete)
    menus = read_menus(pdf_bytes)
    if menus:
        plan["menus"] = menus
        plan["missing"] = [k for k in plan["missing"] if k not in ("menus", "menu2")]
        plan["parsed"] = bool(plan["kcal"])
        plan["partial"] = bool(plan["parsed"] and plan["missing"])
    plan["lectura"] = LECTURA
    patient = f"{athlete} {os.path.splitext(file_name)[0]}"
    plan["nutriologo"] = find_nutritionist(text, patient) or find_nutritionist(ocr_pdf(pdf_bytes), patient)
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
    plan = read_plan(pdf_bytes, athlete, got["file"].get("name", ""))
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
        f"nutriólogo: {plan['nutriologo'] or 'sin dato'}, {len(plan['menus'])} menús, faltantes: {plan['missing'] or 'ninguno'}"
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
    # Jerarquía de menús: hoja simulada, 5 puntos por letra.
    def hoja(filas):
        ws = []
        for n, y, col in ((n, y, col) for col in (0, 1) for n, (y, *_) in enumerate(filas)):
            txt = filas[n][1 + col]
            x = (90 if col == 0 else 310) + 5 * (len(txt) - len(txt.lstrip()))
            for p in txt.split():
                ws.append({"text": p, "x0": x, "x1": x + 5 * len(p), "top": y - 12, "bottom": y})
                x += 5 * (len(p) + 1)
        return ws

    menus = parse_menus([(520, hoja([
        (100, "Menú 1", "Menú 2"),
        (113, "Desayuno", "Cena"),
        (126, "Omelette:", "Tacos:"),
        (139, "40gr de queso panela o 1 rebanada de", "4 tortillas"),
        (152, "pechuga de pavo", "120gr de pollo"),
        (165, "Elegir una verdura:", ""),
        (178, "   - ½ taza de champiñones cocidos", "1 manzana"),
        (191, "     rebanados", ""),
        (204, "   - 1 jitomate", ""),
        (217, "6 tortillas", ""),
        (230, "5gr de creatina", ""),
    ]))])
    assert menus[0]["comidas"][0]["items"] == [
        {"titulo": "Omelette", "items": ["40gr de queso panela o 1 rebanada de pechuga de pavo"]},
        {"titulo": "Elegir una verdura", "items": ["½ taza de champiñones cocidos rebanados", "1 jitomate"]},
        "6 tortillas",
    ], menus
    assert menus[1]["comidas"][0]["items"] == [
        {"titulo": "Tacos", "items": ["4 tortillas", "120gr de pollo"]}, "1 manzana"], menus
    for texto, espera in (
        ("Luis Angel Villafranco\nAsesor nutricional   correo@x.com   5500000000", "Luis Angel Villafranco"),
        ("Plan de alimentación\nNutrióloga: María Fernanda López Ruiz\nCédula 1234567", "María Fernanda López Ruiz"),
        ("L.N. Jorge Pérez de la Torre\nTel. 5511112222", "Jorge Pérez de la Torre"),
        ("Lic. en Nutrición ANA SOFÍA GÓMEZ", "Ana Sofía Gómez"),
        ("Dra. Laura Méndez Solís\nNutrióloga clínica", "Laura Méndez Solís"),
        ("Temo Ruiz Lara 05/12/26\nNutriólogo\nPeso 80kg", ""),
        ("Paciente: Ana Ruiz Lara\nNutricionista", ""),
        ("NUTRICION DE CAMPEON\nDesayuno\n3 huevos", ""),
    ):
        assert find_nutritionist(texto) == espera, (texto, find_nutritionist(texto))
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
            plan = read_plan(fh.read(), "", os.path.basename(args.pdf))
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
