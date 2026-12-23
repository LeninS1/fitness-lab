#!/usr/bin/env python3
"""Prueba sintética reproducible de calcular_cinetica.py.

Genera landmarks sintéticos deterministas (fs=60 Hz, 240 cuadros,
oscilación vertical de cadera/tronco a 0.5 Hz, amplitud 0.10 m,
ruido de 13 Hz y 1.5 mm), corre el script en los casos
que la auditoría dejó a decisión y verifica con números:

1. carga 0 vs 20 kg (masa corporal 80 kg): frs_y media pasa de
   80*9.81=784.8 N a 100*9.81=981.0 N (diferencia 196.2 N) y
   frs_y_pesos sube 0.25 (sigue contra peso corporal).
2. apoyo simple llena momentos con la FRS completa; doble y
   sin-dato (default) los dejan vacíos y la FRS global es idéntica.
3. Tramo con visibilidad baja (cuadros 100-119): FRS y momentos
   vacíos (sin dato), nunca 0 ni peso corporal inventado.
4. Butterworth fase cero vs media móvil ventana 5 (la anterior):
   atenuación del ruido a 15 Hz con corte 6 Hz y pico sin desplazar.
5. mediana_longitud con mayoría de NaN (antes IndexError / sesgo).
6. --corte-hz >= fs/2 se rechaza.
7. Momentos contra solución independiente (cuerpo libre de todo lo
   distal a cada articulación), estático y dinámico; FRS contra el CM
   corporal analítico; signo de la
   potencia; aspecto 1080x1920 = mismo resultado que cuadrado; sin
   dimensiones se rechaza.
8. Centro de presión: en reposo bajo el CM; en movimiento, contra el
   momento angular de todo el cuerpo.
9. Datos reales publicados: Winter 4.ª ed., Apéndice A.
10. Corte por análisis de residuos con ruido conocido.
11. El motor de la página (cinetica-hml.js) da lo mismo que este, cuadro
    a cuadro. Necesita Node; si no está, se omite y se avisa.

Uso: python3 prueba_cinetica.py   (CSV y salidas en carpeta temporal;
no escribe en la repo)
"""
from __future__ import annotations

import csv
import math
import subprocess
import sys
import tempfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SCRIPT = AQUI / "calcular_cinetica.py"
# salidas temporales: la prueba no deja CSV en la repo
_TMP = tempfile.TemporaryDirectory(prefix="prueba-cinetica-")
SALIDAS = Path(_TMP.name) / "salidas"
FS, N, ESCALA, MASA = 60.0, 240, 2.0, 80.0
G = 9.81
sys.path.insert(0, str(AQUI))
import calcular_cinetica as cc  # noqa: E402

fallos = []
# Extracto mínimo de Winter (2009), Apéndice A, Tablas A.2, A.3 y A.5
# (pp. 296-352), solo para comprobar el cálculo.
WINTER = {  # cuadro: GRF x,y; CP x; por segmento CM x,y, a x,y, alfa; tobillo, rodilla, cadera; momentos
    32: ([-91.9, 476.6], 1.29, [[1.339, 0.073, -4.39, 6.77, 52.05], [1.242, 0.33, -4.01, 2.75, -2.78], [1.154, 0.675, -4.05, 2.63, 3.58]],
         [[1.2846, 0.0955], [1.2097, 0.5083], [1.1121, 0.8023]], [6.9, 7.8, -11.1]),
    45: ([-18.1, 365.0], 1.369, [[1.351, 0.067, 1.07, -0.47, -8.07], [1.337, 0.336, 1.24, -1.5, 0.1], [1.355, 0.697, -0.07, -2.99, 6.1]],
         [[1.3016, 0.0974], [1.3639, 0.5175], [1.3484, 0.8335]], [-22.5, 7.8, 10.1]),
    55: ([26.8, 523.9], 1.432, [[1.358, 0.07, -0.41, 2.38, -17.81], [1.389, 0.333, 2.77, 1.66, -11.61], [1.481, 0.68, 3.02, 0.58, 8.63]],
         [[1.3129, 0.1061], [1.4463, 0.5062], [1.5071, 0.8127]], [-64.8, -7.9, 16.6]),
    62: ([110.4, 576.1], 1.459, [[1.368, 0.089, 8.37, 4.16, -49.61], [1.458, 0.343, 13.11, 0.06, -13.46], [1.605, 0.669, 10.36, -1.58, 21.54]],
         [[1.334, 0.1385], [1.5534, 0.4999], [1.6436, 0.7977]], [-86.7, 2.3, 37.3]),
}
LARGOS_WINTER = (0.1218, 0.4212, 0.3142)  # m, de las coordenadas filtradas


def check(nombre, condicion, detalle):
    print(f"{'OK  ' if condicion else 'FALLO'} {nombre}: {detalle}")
    if not condicion:
        fallos.append(nombre)


def posiciones(t):
    """Posiciones sagitales en metros (X adelante, Y arriba)."""
    fase = 2 * math.pi * 0.5 * t
    cadera = (0.03 * math.sin(fase), 0.95 - 0.10 * math.cos(fase))
    return {
        "LEFT_SHOULDER": (cadera[0] + 0.08 + 0.02 * math.sin(fase),
                          cadera[1] + 0.55),
        "LEFT_HIP": cadera,
        "LEFT_KNEE": (0.28 + 0.04 * math.sin(fase),
                      0.50 - 0.05 * math.cos(fase)),
        "LEFT_ANKLE": (0.02, 0.09 - 0.01 * math.cos(fase)),
        "LEFT_FOOT_INDEX": (0.22, 0.04),
        "LEFT_HEEL": (-0.04, 0.04),
    }


def bilateral(pose):
    """Vista lateral pura: el lado derecho coincide con el izquierdo."""
    return {**pose, **{k.replace("LEFT_", "RIGHT_"): v
                       for k, v in pose.items()}}


def generar_csv(path, hueco=None):
    with open(path, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["frame", "tiempo_s", "landmark", "x", "y", "visibilidad",
                    "ancho_px", "alto_px"])
        for i in range(N):
            t = i / FS
            for k, (nombre, (xm, ym)) in enumerate(bilateral(posiciones(t)).items()):
                ruido = 0.0015 * math.sin(2 * math.pi * 13 * t + k)
                xm, ym = xm + ruido, ym + ruido
                # a coordenadas normalizadas: el script hace
                # X = x*escala, Y = -y*escala (offset constante)
                x = (xm + 1.0) / ESCALA
                y = (1.8 - ym) / ESCALA
                vis = 0.2 if hueco and hueco[0] <= i <= hueco[1] else 0.99
                w.writerow([i, round(t, 6), nombre,
                            round(x, 6), round(y, 6), vis, 1000, 1000])


def correr(csv_in, salida, *extra):
    cmd = [sys.executable, str(SCRIPT), str(csv_in),
           "--masa", str(MASA), "--escala", str(ESCALA),
           "--salida", str(salida), *extra]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"script falló: {' '.join(cmd)}\n{r.stderr}")
    print("   ", r.stdout.strip())
    with open(salida, newline="") as f:
        return list(csv.DictReader(f))


def media(filas, col):
    vals = [float(f[col]) for f in filas if f[col] != ""]
    return sum(vals) / len(vals), len(vals)


def llenos(filas, col):
    return sum(1 for f in filas if f[col] != "")


def sentadilla(t, dinamica):
    """Pose exacta (m) de una sentadilla: baja 0-1 s y sube 1-2 s."""
    s = (1 - math.cos(math.pi * t)) / 2 if dinamica else 0.8
    pierna, muslo, tronco = (math.radians(a) for a in
                             (5 + 22 * s, 5 + 75 * s, 4 + 36 * s))
    tob = (0.0, 0.09)
    rod = (tob[0] + .43 * math.sin(pierna), tob[1] + .43 * math.cos(pierna))
    cad = (rod[0] - .42 * math.sin(muslo), rod[1] + .42 * math.cos(muslo))
    hom = (cad[0] + .52 * math.sin(tronco), cad[1] + .52 * math.cos(tronco))
    return {"LEFT_FOOT_INDEX": (.18, .02), "LEFT_HEEL": (-.06, .02), "LEFT_ANKLE": tob,
            "LEFT_KNEE": rod, "LEFT_HIP": cad, "LEFT_SHOULDER": hom}


def csv_sentadilla(path, dinamica, ancho=1000, alto=1000, dims=True):
    with open(path, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["frame", "tiempo_s", "landmark", "x", "y", "visibilidad"]
                   + (["ancho_px", "alto_px"] if dims else []))
        for i in range(N):
            for k, (x, y) in bilateral(sentadilla(i / FS, dinamica)).items():
                w.writerow([i, i / FS, k, (x + 1) / ESCALA * alto / ancho,
                            (1.8 - y) / ESCALA, .99]
                           + ([ancho, alto] if dims else []))


def momentos_independientes(t, fila, dinamica, reparto=1.0):
    """Momento neto por d(H)/dt de TODO lo distal a la articulación, sin
    propagar segmento a segmento (no comparte algoritmo con el script)."""
    h = 1e-3
    F = (reparto * float(fila["frs_x_n"]), reparto * float(fila["frs_y_n"]))
    segs = [("pie", "LEFT_HEEL", "LEFT_FOOT_INDEX"),
            ("pierna", "LEFT_KNEE", "LEFT_ANKLE"),
            ("muslo", "LEFT_HIP", "LEFT_KNEE")]

    def cm(tt, p, d, c):
        q = sentadilla(tt, dinamica)
        return [q[p][k] + (q[d][k] - q[p][k]) * c for k in (0, 1)]

    def ang(tt, p, d):
        q = sentadilla(tt, dinamica)
        return math.atan2(q[d][1] - q[p][1], q[d][0] - q[p][0])

    pose, out = sentadilla(t, dinamica), []
    for n, art in enumerate(("LEFT_ANKLE", "LEFT_KNEE", "LEFT_HIP")):
        J, H = pose[art], 0.0
        for seg, p, d in segs[:n + 1]:
            frac, c, rg = cc.SEG["hombre"][seg]
            m, largo = frac * MASA, math.dist(pose[p], pose[d])
            c0, c1, c2 = (cm(t + e, p, d, c) for e in (-h, 0, h))
            ax, ay = ((c0[k] - 2 * c1[k] + c2[k]) / h ** 2 for k in (0, 1))
            alfa = (ang(t - h, p, d) - 2 * ang(t, p, d)
                    + ang(t + h, p, d)) / h ** 2
            H += (m * (rg * largo) ** 2 * alfa
                  + (c1[0] - J[0]) * m * (ay + G) - (c1[1] - J[1]) * m * ax)
        cp = (pose["LEFT_ANKLE"][0] + float(fila["cop_usado_x_m"]), .02)
        out.append(H - ((cp[0] - J[0]) * F[1] - (cp[1] - J[1]) * F[0]))
    return out


def csv_completo(path, espejo, oidos):
    """Cuerpo entero con ruido, brazos, hueco y cuadro vertical."""
    import random
    rnd = random.Random(3)
    with open(path, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["frame", "tiempo_s", "landmark", "x", "y", "visibilidad",
                    "ancho_px", "alto_px"])
        for i in range(N):
            t = i / FS
            p = sentadilla(t, True)
            h = p["LEFT_SHOULDER"]
            p["LEFT_ELBOW"] = (h[0] + .10, h[1] - .27)
            p["LEFT_WRIST"] = (h[0] + .22, h[1] - .05)
            p["LEFT_INDEX"] = (h[0] + .25, h[1] + .03)
            if oidos:
                p["LEFT_EAR"] = (h[0] + .06, h[1] + .22)
            for nombre, (xm, ym) in bilateral(p).items():
                x = (1 if not espejo else -1) * (xm + rnd.gauss(0, .003)) / ESCALA * 1920 / 1080 + .5
                y = (1.9 - ym + rnd.gauss(0, .003)) / ESCALA
                w.writerow([i, round(t, 6), nombre, round(x, 7), round(y, 7),
                            .1 if 150 <= i < 160 else .99, 1080, 1920])


def probar_pagina():
    import json
    import shutil
    node = shutil.which("node")
    if not node:
        print("omitida: no hay Node instalado")
        return
    pares = {"frs_x_n": "frsX", "frs_y_n": "frsY", "momento_tobillo_nm": "tobillo",
             "momento_rodilla_nm": "rodilla", "momento_cadera_nm": "cadera",
             "momento_soporte_nm": "soporte", "cop_x_m": "cpX",
             "potencia_tobillo_w": "potTobillo", "potencia_rodilla_w": "potRodilla",
             "potencia_cadera_w": "potCadera"}
    for k, (espejo, oidos, sexo, carga, en, corte, apoyo) in enumerate((
            (False, True, "hombre", 0, "hombros", "6", "simetrico"),
            (True, False, "mujer", 60, "hombros", "auto", "simetrico"),
            (True, True, "hombre", 40, "manos", "6", "simple"))):
        ruta = SALIDAS / f"pagina{k}.csv"
        csv_completo(ruta, espejo, oidos)
        py = correr(ruta, SALIDAS / f"pagina{k}_py.csv", "--sexo", sexo, "--carga-kg", str(carga),
                    "--carga-en", en, "--corte-hz", corte, "--apoyo", apoyo)
        js = json.loads(subprocess.run(
            [node, str(AQUI / "cinetica_panel.js"), str(ruta), json.dumps(dict(
                masa=MASA, escala=ESCALA, sexo=sexo, carga=carga, cargaEn=en,
                corte=corte, apoyo=apoyo))], capture_output=True, text=True, check=True).stdout)
        peor, huecos, n = 0.0, 0, 0
        for c_py, c_js in pares.items():
            for fila, b in zip(py, js[c_js]):
                a = fila[c_py]
                huecos += (a == "") != (b is None)
                if a != "" and b is not None:
                    n += 1
                    peor = max(peor, abs(float(a) - b))
        check(f"caso {k + 1}: {sexo}, carga {carga} en {en}, corte {corte}",
              peor < 0.1 and huecos == 0 and n > 1500,
              f"diferencia máxima {peor:.3f} en {n} valores; huecos distintos {huecos}")


def main():
    SALIDAS.mkdir(exist_ok=True)
    csv_ok = Path(_TMP.name) / "landmarks_sintetico.csv"
    csv_hueco = Path(_TMP.name) / "landmarks_sintetico_hueco.csv"
    generar_csv(csv_ok)
    generar_csv(csv_hueco, hueco=(100, 119))
    print(f"CSV sintéticos: {csv_ok.name}, {csv_hueco.name} "
          f"({N} cuadros, fs={FS:.0f} Hz, masa={MASA} kg, escala={ESCALA})")

    print("\n[1-2] Carga y apoyo")
    a = correr(csv_ok, SALIDAS / "simple_carga0.csv",
               "--apoyo", "simple", "--carga-kg", "0")
    b = correr(csv_ok, SALIDAS / "simple_carga20.csv",
               "--apoyo", "simple", "--carga-kg", "20")
    c = correr(csv_ok, SALIDAS / "doble_carga20.csv",
               "--apoyo", "doble", "--carga-kg", "20")
    d = correr(csv_ok, SALIDAS / "sin_dato_carga20.csv",
               "--carga-kg", "20")  # sin --apoyo: default sin-dato

    ma, na = media(a, "frs_y_n")
    mb, _ = media(b, "frs_y_n")
    pa, _ = media(a, "frs_y_pesos")
    pb, _ = media(b, "frs_y_pesos")
    check("carga entra en frs_y",
          abs(ma - MASA * G) < 8 and abs(mb - (MASA + 20) * G) < 8
          and abs((mb - ma) - 20 * G) < 3,
          f"media frs_y carga0={ma:.1f} N (esperado {MASA*G:.1f}), "
          f"carga20={mb:.1f} N (esperado {(MASA+20)*G:.1f}), "
          f"diferencia={mb-ma:.1f} N (esperado {20*G:.1f}), n={na}")
    check("frs_y_pesos contra peso corporal",
          abs((pb - pa) - 0.25) < 0.01,
          f"media {pa:.3f} -> {pb:.3f} pesos (sube 0.25 = 20/80)")
    cols_m = ["momento_tobillo_nm", "momento_rodilla_nm", "momento_cadera_nm",
              "potencia_tobillo_w", "potencia_rodilla_w", "potencia_cadera_w"]
    check("apoyo simple llena momentos/potencias",
          all(llenos(b, col) >= 230 for col in cols_m),
          ", ".join(f"{col}={llenos(b, col)}/{N}" for col in cols_m))
    check("doble y sin-dato dejan momentos/potencias vacíos",
          all(llenos(c, col) == 0 and llenos(d, col) == 0 for col in cols_m),
          f"doble y default: 0/{N} en las 6 columnas")
    check("FRS global idéntica entre apoyos",
          all(fb["frs_y_n"] == fc["frs_y_n"] == fd["frs_y_n"]
              for fb, fc, fd in zip(b, c, d)),
          "frs_y_n fila a fila igual en simple/doble/sin-dato (carga 20)")
    check("corte/apoyo/carga reportados en salida",
          b[0]["filtro"] == "winter_2o_orden_doble_pasada"
          and float(b[0]["corte_hz"]) == 6.0 and b[0]["apoyo"] == "simple"
          and float(b[0]["carga_kg"]) == 20.0
          and float(b[0]["masa_total_kg"]) == 100.0
          and d[0]["apoyo"] == "sin-dato",
          f"fila0 simple: filtro={b[0]['filtro']}, corte_hz={b[0]['corte_hz']}, "
          f"apoyo={b[0]['apoyo']}, carga_kg={b[0]['carga_kg']}, "
          f"masa_total_kg={b[0]['masa_total_kg']}; default apoyo={d[0]['apoyo']}")

    print("\n[3] Tramo sin dato (visibilidad 0.2, cuadros 100-119)")
    e = correr(csv_hueco, SALIDAS / "hueco_simple_carga0.csv",
               "--apoyo", "simple", "--carga-kg", "0")
    en_hueco = e[100:120]
    check("hueco queda sin dato, no 0",
          all(f["frs_y_n"] == "" and f["momento_rodilla_nm"] == ""
              and f["momento_cadera_nm"] == "" for f in en_hueco),
          f"cuadros 100-119: frs_y y momentos vacíos en "
          f"{sum(1 for f in en_hueco if f['frs_y_n'] == '')}/20")
    vacios_frs = [int(f["frame"]) for f in e if f["frs_y_n"] == ""]
    check("halo de derivadas declarado y acotado",
          vacios_frs == list(range(99, 121)),
          f"frs_y vacía en cuadros {vacios_frs[0]}-{vacios_frs[-1]} "
          f"({len(vacios_frs)} cuadros: hueco 100-119 + 1 por lado de "
          f"la segunda derivada); cuadro 90 frs_y={e[90]['frs_y_n']} N, "
          f"cuadro 130 frs_y={e[130]['frs_y_n']} N")

    print("\n[4] Butterworth fase cero vs media móvil ventana 5")
    n2 = 600
    limpia = [math.sin(2 * math.pi * 0.5 * i / FS) for i in range(n2)]
    sucia = [v + 0.1 * math.sin(2 * math.pi * 15 * i / FS)
             for i, v in enumerate(limpia)]
    butter = cc.butterworth_fase_cero(sucia, 6.0, FS)

    def media_movil(serie, ventana=5):  # la suavizar() anterior
        n = len(serie)
        return [sum(serie[max(0, i - ventana // 2):
                          min(n, i + ventana // 2 + 1)])
                / len(serie[max(0, i - ventana // 2):
                            min(n, i + ventana // 2 + 1)])
                for i in range(n)]

    movil = media_movil(sucia)

    def amplitud(serie, frec, desde=60, hasta=540):
        s = sum(v * math.sin(2 * math.pi * frec * i / FS)
                for i, v in enumerate(serie[desde:hasta], desde))
        co = sum(v * math.cos(2 * math.pi * frec * i / FS)
                 for i, v in enumerate(serie[desde:hasta], desde))
        return 2 * math.hypot(s, co) / (hasta - desde)

    def rms_error(serie, desde=60, hasta=540):
        return math.sqrt(sum((serie[i] - limpia[i]) ** 2
                             for i in range(desde, hasta)) / (hasta - desde))

    amp_b, amp_m = amplitud(butter, 15), amplitud(movil, 15)
    check("atenuación de ruido 15 Hz (corte 6 Hz)",
          amp_b < 0.004 and amp_m > 0.01,
          f"amplitud residual de 0.100 inicial: Butterworth={amp_b:.6f}, "
          f"media móvil={amp_m:.4f}; RMS vs señal limpia: "
          f"Butterworth={rms_error(butter):.6f}, media móvil={rms_error(movil):.4f}")
    amp_corte = amplitud(cc.butterworth_fase_cero(
        [math.sin(2 * math.pi * 6 * i / FS) for i in range(n2)], 6.0, FS), 6)
    check("el corte declarado es el real: -3 dB (Winter ec. 3.8)",
          abs(amp_corte - 0.7071) < 0.005,
          f"amplitud a 6 Hz con corte 6 Hz: {amp_corte:.3f} de 1.000 "
          f"(antes 0.476)")
    solo_limpia = cc.butterworth_fase_cero(limpia, 6.0, FS)
    pico = max(range(100, 200), key=lambda i: solo_limpia[i])
    pico_ref = max(range(100, 200), key=lambda i: limpia[i])
    check("fase cero: pico no se desplaza",
          pico == pico_ref,
          f"pico de la sinusoide 0.5 Hz en cuadro {pico} "
          f"(sin filtrar: {pico_ref})")

    print("\n[5] mediana_longitud (bug long_media)")
    mayoria_nan = [math.nan] * 60 + [0.40] * 40
    try:
        sorted([l for l in mayoria_nan if not math.isnan(l)])[len(mayoria_nan) // 2]
        viejo = "no tronó"
    except IndexError:
        viejo = "IndexError"
    sesgo = [0.30 + 0.01 * i for i in range(60)] + [math.nan] * 40
    viejo_sesgo = sorted([l for l in sesgo if not math.isnan(l)])[len(sesgo) // 2]
    check("mediana con NaN",
          cc.mediana_longitud(mayoria_nan) == 0.40
          and abs(cc.mediana_longitud(sesgo) - 0.595) < 1e-9
          and math.isnan(cc.mediana_longitud([math.nan] * 10)),
          f"mayoría NaN: fórmula anterior={viejo}, nueva=0.40; "
          f"sesgo: anterior={viejo_sesgo:.2f} m, mediana real="
          f"{cc.mediana_longitud(sesgo):.3f} m; todo NaN -> sin dato")

    print("\n[6] Corte inválido")
    r = subprocess.run([sys.executable, str(SCRIPT), str(csv_ok),
                        "--masa", str(MASA), "--escala", str(ESCALA),
                        "--corte-hz", "40", "--salida",
                        str(SALIDAS / "no_debe_existir.csv")],
                       capture_output=True, text=True)
    check("--corte-hz 40 con fs=60 se rechaza",
          r.returncode != 0 and "fuera de rango" in (r.stderr + r.stdout),
          f"exit={r.returncode}, mensaje: {(r.stderr + r.stdout).strip()}")

    print("\n[7] Momentos, potencia y aspecto contra solución conocida")
    cols = cols_m[:3]
    for dinamica in (False, True):
        ruta = Path(_TMP.name) / f"sentadilla_{dinamica}.csv"
        csv_sentadilla(ruta, dinamica)
        filas = correr(ruta, SALIDAS / "sentadilla.csv", "--apoyo", "simple")
        peor = max(abs(float(filas[i][col]) - ref)
                   for i in range(40, 200, 5)
                   for col, ref in zip(cols, momentos_independientes(
                       i / FS, filas[i], dinamica)))
        check(f"momentos {'dinámico' if dinamica else 'estático'}",
              peor < 1.0, f"error máximo {peor:.3f} N·m en tobillo, "
              f"rodilla y cadera")
    # cuadros 70-110: la subida; los músculos deben generar en total
    trabajo = sum(float(filas[i][c]) for i in range(70, 110)
                  for c in cols_m[3:]) / FS
    check("potencia: subir genera trabajo positivo", trabajo > 0,
          f"trabajo articular total en la subida = {trabajo:.0f} J")
    sim = correr(Path(_TMP.name) / "sentadilla_True.csv",
                 SALIDAS / "simetrico.csv", "--apoyo", "simetrico")
    peor = max(abs(float(sim[i][col]) - ref) for i in range(40, 200, 5)
               for col, ref in zip(cols, momentos_independientes(
                   i / FS, sim[i], True, 0.5)))
    check("simétrico: mitad de la FRS, masas de una pierna", peor < 1.0,
          f"error máximo {peor:.3f} N·m")
    # FRS contra m*(a_CM+g) analítica con los segmentos presentes
    segs = [sg[:4] for sg in cc.segmentos_com("hombre")
            if "ELBOW" not in sg[1] and "WRIST" not in sg[1]
            and "INDEX" not in sg[1] or "FOOT" in sg[1]]

    def y_com(t):
        q = bilateral(sentadilla(t, True))
        return (sum(m * (q[a][1] + c * (q[b][1] - q[a][1]))
                    for a, b, m, c in segs) / sum(sg[2] for sg in segs))
    h = 1e-3
    err = max(abs(float(filas[i]["frs_y_n"]) - MASA * (G + (
        y_com(i / FS + h) - 2 * y_com(i / FS) + y_com(i / FS - h)) / h ** 2))
        for i in range(20, 220))
    check("FRS desde el CM corporal", err < 5, f"error máximo {err:.2f} N")
    ruta = Path(_TMP.name) / "vertical.csv"
    csv_sentadilla(ruta, True, 1080, 1920)
    vertical = correr(ruta, SALIDAS / "vertical.csv", "--apoyo", "simple")
    dif = max(abs(float(a[c]) - float(b[c])) for a, b in
              zip(filas[10:-10], vertical[10:-10]) for c in cols)
    check("aspecto 1080x1920 igual a cuadrado", dif < 0.1,
          f"diferencia máxima {dif:.3f} N·m")
    csv_sentadilla(ruta, True, dims=False)
    r = subprocess.run([sys.executable, str(SCRIPT), str(ruta), "--masa",
                        "80", "--escala", "2", "--salida",
                        str(SALIDAS / "no.csv")],
                       capture_output=True, text=True)
    check("sin dimensiones se rechaza", r.returncode != 0
          and "dimensiones" in r.stderr, r.stderr.strip())

    print("\n[8] Centro de presión")
    # Estático: tiene que caer bajo el CM (Winter §5.2.8, p. 127-129)
    quieta = correr(Path(_TMP.name) / "sentadilla_False.csv",
                    SALIDAS / "quieta.csv", "--apoyo", "simple")
    q = bilateral(sentadilla(0, False))
    cm = [sum(m * (q[a][k] + c * (q[b][k] - q[a][k])) for a, b, m, c in segs)
          / sum(sg[2] for sg in segs) for k in (0, 1)]
    dif = max(abs(float(f["cop_x_m"]) - cm[0]) for f in quieta[20:-20])
    check("en reposo cae bajo el CM", dif < 0.002, f"diferencia {dif * 1000:.2f} mm")
    # Dinámico: contra d(H)/dt de todo el cuerpo, derivado de la pose exacta
    inercias = {sg[:4]: sg[4] for sg in cc.segmentos_com("hombre")}

    def momento_angular(t):
        H = 0.0
        for a, b, m, c in segs:
            def estado(tt):
                p = bilateral(sentadilla(tt, True))
                return ([p[a][k] + c * (p[b][k] - p[a][k]) for k in (0, 1)],
                        math.atan2(p[b][1] - p[a][1], p[b][0] - p[a][0]),
                        math.dist(p[a], p[b]))
            (c0, a0, _), (c1, _, largo), (c2, a2, _) = (estado(t + e) for e in (-h, 0, h))
            v = [(c2[k] - c0[k]) / (2 * h) for k in (0, 1)]
            y = c1[1] - .02
            H += m * (c1[0] * v[1] - y * v[0])
            if inercias[(a, b, m, c)]:
                H += m * (inercias[(a, b, m, c)] * largo) ** 2 * (a2 - a0) / (2 * h)
        return H / sum(sg[2] for sg in segs) * MASA
    peor = 0.0
    for i in range(40, 200, 5):
        t = i / FS
        q = bilateral(sentadilla(t, True))
        xcm = sum(m * (q[a][0] + c * (q[b][0] - q[a][0])) for a, b, m, c in segs) / sum(sg[2] for sg in segs)
        dH = (momento_angular(t + .01) - momento_angular(t - .01)) / .02
        peor = max(peor, abs((dH + MASA * G * xcm) / float(filas[i]["frs_y_n"])
                             - float(filas[i]["cop_x_m"])))
    check("en movimiento sale del momento angular", peor < 0.003,
          f"diferencia máxima {peor * 1000:.2f} mm")

    print("\n[9] Contra Winter 4.ª ed., Apéndice A: marcha real de 56.7 kg")
    antropometria = ((0.0145, 0.475), (0.0465, 0.302), (0.100, 0.323))  # Tabla 4.1, p. 86
    peor = 0.0
    for (grf, cp, segs_w, art, ref) in WINTER.values():
        fuerza, m_dist, punto = tuple(grf), 0.0, (cp, 0.0)
        for (frac, rg), largo, (x, y, ax, ay, alfa), prox, esperado in zip(
                antropometria, LARGOS_WINTER, segs_w, art, ref):
            cin = dict(cm=[(x, y)], ax=[ax], ay=[ay], alfa=[alfa])
            m = frac * 56.7
            f_prox, mom = cc.momento_proximal(
                m, m * (rg * largo) ** 2, cin, 0, prox, punto, fuerza, m_dist)
            peor = max(peor, abs(mom - esperado))
            fuerza, m_dist, punto = (-f_prox[0], -f_prox[1]), -mom, prox
    check("reproduce los momentos de la Tabla A.5", peor < 0.7,
          f"diferencia máxima {peor:.2f} N·m en {len(WINTER)} cuadros, "
          "tobillo, rodilla y cadera")

    print("\n[10] Corte automático por residuos")
    import random
    rnd = random.Random(7)
    senal = [100 * math.sin(2 * math.pi * 0.7 * i / FS) + rnd.gauss(0, 3) for i in range(600)]
    fc, ruido = cc.analisis_residuos(senal, FS)
    check("recupera el ruido puesto (3.0)", abs(ruido - 3) < 0.4,
          f"ruido {ruido:.2f}, corte elegido {fc:.1f} Hz")

    print("\n[11] Página contra Python, cuadro a cuadro")
    probar_pagina()

    print(f"\n{'TODO OK' if not fallos else 'FALLOS: ' + ', '.join(fallos)}")
    return 1 if fallos else 0


if __name__ == "__main__":
    sys.exit(main())
