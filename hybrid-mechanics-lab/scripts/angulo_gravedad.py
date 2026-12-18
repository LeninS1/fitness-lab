#!/usr/bin/env python3
"""Tablas ángulo respecto a la gravedad (HML).

Derivación geométrica, no medición: un eslabón de longitud L con carga W
en su extremo libre, inclinado θ respecto a la vertical (línea de
gravedad, peso en Y negativa):
  brazo de momento externo = L·sinθ   -> momento = W·L·sinθ
  componente axial (compresión a lo largo del eslabón) = W·cosθ
  componente transversal (la que crea momento) = W·sinθ
Involucramiento relativo normalizado = sinθ (0 = eslabón alineado con
la gravedad, sin momento; 1 = eslabón perpendicular, momento máximo).
Genera CSV revisable en Excel y tabla markdown.
Uso: python3 angulo_gravedad.py [--paso 5] [--carga-kg 20] [--longitud-m 0.40]
"""
import argparse, csv, math, pathlib

def filas(paso, carga_kg, longitud_m):
    W = carga_kg * 9.81
    for theta in range(0, 91, paso):
        r = math.radians(theta)
        yield {
            "angulo_vs_vertical_grados": theta,
            "involucramiento_relativo_sen": round(math.sin(r), 4),
            "componente_axial_cos": round(math.cos(r), 4),
            "brazo_momento_m": round(longitud_m * math.sin(r), 4),
            "momento_Nm": round(W * longitud_m * math.sin(r), 2),
            "lectura": ("alineado con gravedad: compresión, momento ~0" if theta == 0 else
                        "perpendicular: momento máximo" if theta == 90 else
                        "mixto: compresión + momento" if theta < 45 else
                        "domina momento sobre compresión"),
        }

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--paso", type=int, default=5)
    ap.add_argument("--carga-kg", type=float, default=20.0)
    ap.add_argument("--longitud-m", type=float, default=0.40)
    ap.add_argument("--salida", default=str(pathlib.Path(__file__).with_name("angulo_gravedad.csv")))
    a = ap.parse_args()
    datos = list(filas(a.paso, a.carga_kg, a.longitud_m))
    with open(a.salida, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(datos[0])); w.writeheader(); w.writerows(datos)
    print(f"CSV: {a.salida} ({len(datos)} filas, carga {a.carga_kg} kg, eslabón {a.longitud_m} m)")
    print("| θ vs vertical | Involucramiento senθ | Axial cosθ | Brazo (m) | Momento (N·m) |")
    print("|---|---|---|---|---|")
    for d in datos:
        print(f"| {d['angulo_vs_vertical_grados']}° | {d['involucramiento_relativo_sen']} | "
              f"{d['componente_axial_cos']} | {d['brazo_momento_m']} | {d['momento_Nm']} |")

if __name__ == "__main__":
    main()
