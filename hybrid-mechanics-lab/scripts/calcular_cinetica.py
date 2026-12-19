#!/usr/bin/env python3
"""Cinética HML estimada por dinámica inversa 2D sagital.

Lee el CSV de landmarks de leer_video.py y estima momento neto y
potencia en tobillo, rodilla y cadera del lado elegido, más fuerza
de reacción del suelo estimada desde el centro de masa.

Supuestos declarados (ver GLOSARIO-CINETICA-HML.md): masa y escala
medidas por el usuario, parámetros inerciales de de Leva (1996),
sin plataforma de fuerza. Todo resultado es estimado.

Uso:
  python3 calcular_cinetica.py landmarks.csv --masa 88.3 \
      --escala 0.0021 --lado izquierdo --salida cinetica.csv
Escala: metros por unidad normalizada de landmark en el plano.
"""
from __future__ import annotations

import argparse
import csv
import math
from collections import defaultdict

G = 9.81
# de Leva 1996 Tabla 4 VERIFICADA en PDF 19 Dic 2026 (pp.1223-1230):
# fraccion masa, CM desde proximal/craneal, radio giro SAGITAL (plano
# del analisis 2D). Correccion: pierna rg era 0.302 (valor tipo Winter/
# Dempster), de Leva sagital hombre es 0.255. Extremos de Leva: pie
# talon-punta, pierna KJC-maléolo lateral, muslo HJC-KJC, tronco
# suprasternal-midhip. No mezclar con extremos Winter/Dempster.
SEG = {
 "hombre": {"pie":(0.0137,0.4415,0.257),"pierna":(0.0433,0.4459,0.255),
  "muslo":(0.1416,0.4095,0.329),"tronco":(0.4346,0.4486,0.372),
  "brazo":(0.0271,0.5772,0.285),"antebrazo":(0.0162,0.4574,0.276),
  "mano":(0.0061,0.3624,0.288),"cabeza":(0.0694,0.5976,0.362)},
 "mujer": {"pie":(0.0129,0.4014,0.299),"pierna":(0.0481,0.4416,0.271),
  "muslo":(0.1478,0.3612,0.369),"tronco":(0.4257,0.4151,0.357),
  "brazo":(0.0255,0.5754,0.278),"antebrazo":(0.0138,0.4559,0.261),
  "mano":(0.0056,0.3427,0.244),"cabeza":(0.0668,0.5894,0.330)},
}
LM = {
    "izquierdo": ("LEFT_SHOULDER", "LEFT_HIP", "LEFT_KNEE", "LEFT_ANKLE", "LEFT_FOOT_INDEX"),
    "derecho": ("RIGHT_SHOULDER", "RIGHT_HIP", "RIGHT_KNEE", "RIGHT_ANKLE", "RIGHT_FOOT_INDEX"),
}


def leer(path):
    frames = defaultdict(dict)
    tiempos = {}
    with open(path, newline="") as f:
        for row in csv.DictReader(f):
            fr = int(row["frame"])
            def num(v):
                try: return float(v)
                except (TypeError, ValueError): return float("nan")
            frames[fr][row["landmark"]] = (num(row["x"]), num(row["y"]),
                                           num(row["visibilidad"]) or 0)
            tiempos[fr] = float(row["tiempo_s"])
    return frames, tiempos


def derivada(serie, dt):
    n = len(serie)
    out = [0.0] * n
    for i in range(n):
        a = serie[max(0, i - 1)]
        b = serie[min(n - 1, i + 1)]
        out[i] = (b - a) / (2 * dt) if 0 < i < n - 1 else (b - a) / dt
    return out


def suavizar(serie, ventana=5):
    n = len(serie)
    return [sum(serie[max(0, i - ventana // 2):min(n, i + ventana // 2 + 1)]) /
            len(serie[max(0, i - ventana // 2):min(n, i + ventana // 2 + 1)])
            for i in range(n)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--masa", type=float, required=True, help="kg medidos")
    ap.add_argument("--escala", type=float, required=True,
                    help="metros por unidad normalizada en el plano")
    ap.add_argument("--lado", choices=list(LM), default="izquierdo")
    ap.add_argument("--carga-kg", type=float, default=0.0)
    ap.add_argument("--sexo", choices=list(SEG), default="hombre", help="tabla de Leva")
    ap.add_argument("--salida", default="cinetica.csv")
    args = ap.parse_args()

    frames, tiempos = leer(args.csv)
    orden = sorted(frames)
    nombres = LM[args.lado]
    puntos = {n: [] for n in nombres}
    for fr in orden:
        for n in nombres:
            x, y, vis = frames[fr].get(n, (math.nan, math.nan, 0))
            puntos[n].append((x * args.escala, -y * args.escala) if vis >= 0.5
                             else (math.nan, math.nan))
    dt = (tiempos[orden[-1]] - tiempos[orden[0]]) / max(1, len(orden) - 1)

    # Segmentos distal a proximal: pie, pierna, muslo, tronco
    cadenas = [("pie", nombres[3], nombres[4]), ("pierna", nombres[2], nombres[3]),
               ("muslo", nombres[1], nombres[2]), ("tronco", nombres[0], nombres[1])]
    datos = {}
    for seg, prox, dist in cadenas:
        frac, cm_frac, rg_frac = SEG[args.sexo][seg]
        masa = frac * args.masa
        cms, angs, longs = [], [], []
        for (xp, yp), (xd, yd) in zip(puntos[prox], puntos[dist]):
            if math.isnan(xp) or math.isnan(xd):
                cms.append((math.nan, math.nan)); angs.append(math.nan); longs.append(math.nan)
                continue
            cms.append((xp + (xd - xp) * cm_frac, yp + (yd - yp) * cm_frac))
            angs.append(math.atan2(yd - yp, xd - xp))
            longs.append(math.hypot(xd - xp, yd - yp))
        long_media = sorted([l for l in longs if not math.isnan(l)])[len(longs) // 2]
        inercia = masa * (rg_frac * long_media) ** 2
        xs = suavizar([c[0] if not math.isnan(c[0]) else 0 for c in cms])
        ys = suavizar([c[1] if not math.isnan(c[1]) else 0 for c in cms])
        angs_s = suavizar([a if not math.isnan(a) else 0 for a in angs])
        vx, vy = derivada(xs, dt), derivada(ys, dt)
        ax, ay = derivada(vx, dt), derivada(vy, dt)
        omega = derivada(angs_s, dt)
        alfa = derivada(omega, dt)
        datos[seg] = dict(masa=masa, inercia=inercia, cm=list(zip(xs, ys)),
                          ax=ax, ay=ay, omega=omega, alfa=alfa,
                          prox=puntos[prox], dist=puntos[dist])

    # Centro de masa total aproximado con tronco + miembros del lado
    filas = []
    for i, fr in enumerate(orden):
        # FRS estimada global: F = m(a+g) con a del CM del tronco
        ax_t, ay_t = datos["tronco"]["ax"][i], datos["tronco"]["ay"][i]
        frs_x = args.masa * ax_t
        frs_y = args.masa * (ay_t + G)
        # Dinámica inversa distal a proximal, fuerza externa en el pie
        fx, fy = frs_x / 2, frs_y / 2  # un pie, reparto declarado
        momento_distal = 0.0
        momentos = {}
        for seg in ("pie", "pierna", "muslo"):
            d = datos[seg]
            cmx, cmy = d["cm"][i]
            dx, dy = d["dist"][i]
            px, py = d["prox"][i]
            if math.isnan(cmx) or math.isnan(dx) or math.isnan(px):
                momentos[seg] = math.nan
                continue
            # Momento proximal: I*alfa - momento distal - r_dist x F - r_prox...
            m_prox = (d["inercia"] * d["alfa"][i] - momento_distal
                      - ((dx - cmx) * fy - (dy - cmy) * fx)
                      - ((px - cmx) * (d["masa"] * d["ay"][i] + d["masa"] * G - fy)
                         - (py - cmy) * (d["masa"] * d["ax"][i] - fx)))
            momentos[seg] = m_prox
            fx = d["masa"] * d["ax"][i] - fx
            fy = d["masa"] * (d["ay"][i] + G) - fy
            momento_distal = m_prox
        # Potencia articular P=M*omega_articular (Winter cap.6, Robertson
        # cap.6-7): omega articular es diferencia entre segmentos, NO
        # omega del segmento. Correccion 19 Dic 2026.
        omega_art = {"pie": datos["pierna"]["omega"][i]-datos["pie"]["omega"][i],
                     "pierna": datos["muslo"]["omega"][i]-datos["pierna"]["omega"][i],
                     "muslo": datos["tronco"]["omega"][i]-datos["muslo"]["omega"][i]}
        def pot(seg):
            m = momentos.get(seg, math.nan)
            return m * omega_art[seg] if not math.isnan(m) else math.nan
        filas.append({
            "frame": fr, "tiempo_s": round(tiempos[fr], 4),
            "frs_x_n": round(frs_x, 1), "frs_y_n": round(frs_y, 1),
            "frs_y_pesos": round(frs_y / (args.masa * G), 3),
            "momento_tobillo_nm": _r(momentos.get("pie")),
            "momento_rodilla_nm": _r(momentos.get("pierna")),
            "momento_cadera_nm": _r(momentos.get("muslo")),
            "potencia_tobillo_w": _r(pot("pie")),
            "potencia_rodilla_w": _r(pot("pierna")),
            "potencia_cadera_w": _r(pot("muslo")),
            "estimado": 1,
        })
    with open(args.salida, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(filas[0]))
        w.writeheader(); w.writerows(filas)
    print(f"{len(filas)} cuadros -> {args.salida} (estimado, supuestos en glosario)")


def _r(v):
    return round(v, 2) if v is not None and not math.isnan(v) else ""


if __name__ == "__main__":
    main()
