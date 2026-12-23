#!/usr/bin/env python3
"""Leer un video y extraer las posiciones de las articulaciones.

Hybrid Mechanics Lab — Paso 2 del pipeline (análisis cinemático).
Para qué sirve: convierte un video en una tabla de números (CSV) con la
posición de cada articulación en cada cuadro. Eso es lo que después entra
a la calculadora matricial. Este script NO analiza nada: no calcula
ángulos, no decide si algo está bien o mal, solo lee y guarda puntos.

Cómo se usa:
    python3 leer_video.py video.mp4 -o salida.csv
    python3 leer_video.py video.mp4 -o salida.csv --cada 2   # 1 de cada 2 cuadros

Requisitos del video (si no se cumplen, los puntos salen mal y todo lo
demás sale mal):
- Cámara fija (trípode o apoyo, nunca en la mano).
- Cuerpo completo visible durante todo el gesto.
- Buena luz, sin contraluz fuerte.
- Plano lateral para el análisis 2D inicial.
- Formato mp4 o mov.

Salida (CSV, una fila por articulación y cuadro):
    video,frame,tiempo_s,landmark,x,y,z,visibilidad,ancho_px,alto_px
- x, y: posición normalizada (0 a 1): x por el ancho, y por el alto.
- ancho_px, alto_px: tamaño del cuadro; sin él x e y no son comparables.
- z: profundidad estimada por MediaPipe (relativa, no es distancia real
  en metros; para el análisis 2D inicial no se usa como medida).
- visibilidad: 0 a 1. Un punto con visibilidad baja es "sin dato": en
  ese cuadro se escriben x, y, z vacíos y visibilidad 0.0, nunca se
  inventa su posición.

Dependencias: ver requirements.txt (opencv-python, mediapipe, numpy).
"""

import argparse
import csv
import sys
from pathlib import Path

import cv2
import mediapipe as mp


# Umbral de visibilidad: por debajo, el punto se reporta como sin dato.
VISIBILIDAD_MINIMA = 0.5


def leer_video(ruta_video: Path, ruta_salida: Path, cada: int = 1) -> dict:
    """Lee el video cuadro por cuadro y guarda los landmarks en CSV.

    Devuelve un resumen con el conteo de cuadros leídos, con detección
    y sin detección, para que quede registrado qué se pudo medir.
    """
    captura = cv2.VideoCapture(str(ruta_video))
    if not captura.isOpened():
        raise SystemExit(f"No se pudo abrir el video: {ruta_video}")

    fps = captura.get(cv2.CAP_PROP_FPS) or 0.0
    total_cuadros = int(captura.get(cv2.CAP_PROP_FRAME_COUNT) or 0)

    mp_pose = mp.solutions.pose
    nombres = [punto.name for punto in mp_pose.PoseLandmark]

    cuadros_leidos = 0
    cuadros_con_deteccion = 0
    cuadros_sin_deteccion = 0

    with mp_pose.Pose(
        static_image_mode=False,
        model_complexity=1,
        min_detection_confidence=0.5,
        min_tracking_confidence=0.5,
    ) as pose, open(ruta_salida, "w", newline="", encoding="utf-8") as archivo:
        escritor = csv.writer(archivo)
        escritor.writerow(
            ["video", "frame", "tiempo_s", "landmark", "x", "y", "z", "visibilidad",
             "ancho_px", "alto_px"]
        )

        indice = 0
        while True:
            ok, cuadro = captura.read()
            if not ok:
                break
            if indice % cada != 0:
                indice += 1
                continue

            tiempo_s = (indice / fps) if fps else 0.0
            cuadros_leidos += 1
            alto_px, ancho_px = cuadro.shape[:2]

            cuadro_rgb = cv2.cvtColor(cuadro, cv2.COLOR_BGR2RGB)
            resultado = pose.process(cuadro_rgb)

            if resultado.pose_landmarks is None:
                cuadros_sin_deteccion += 1
                for nombre in nombres:
                    escritor.writerow(
                        [ruta_video.name, indice, f"{tiempo_s:.3f}", nombre, "", "", "", "0.0",
                         ancho_px, alto_px]
                    )
            else:
                cuadros_con_deteccion += 1
                for nombre, punto in zip(nombres, resultado.pose_landmarks.landmark):
                    if punto.visibility < VISIBILIDAD_MINIMA:
                        escritor.writerow(
                            [ruta_video.name, indice, f"{tiempo_s:.3f}", nombre, "", "", "", "0.0",
                         ancho_px, alto_px]
                        )
                    else:
                        escritor.writerow(
                            [
                                ruta_video.name,
                                indice,
                                f"{tiempo_s:.3f}",
                                nombre,
                                f"{punto.x:.6f}",
                                f"{punto.y:.6f}",
                                f"{punto.z:.6f}",
                                f"{punto.visibility:.3f}",
                                ancho_px,
                                alto_px,
                            ]
                        )
            indice += 1

    captura.release()
    return {
        "video": ruta_video.name,
        "fps": fps,
        "cuadros_totales_video": total_cuadros,
        "cuadros_leidos": cuadros_leidos,
        "cuadros_con_deteccion": cuadros_con_deteccion,
        "cuadros_sin_deteccion": cuadros_sin_deteccion,
        "salida": str(ruta_salida),
    }


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Lee un video y extrae los 33 landmarks de MediaPipe Pose a CSV."
    )
    parser.add_argument("video", type=Path, help="Archivo de video (mp4 o mov).")
    parser.add_argument(
        "-o", "--salida", type=Path, required=True, help="Archivo CSV de salida."
    )
    parser.add_argument(
        "--cada",
        type=int,
        default=1,
        help="Procesa 1 de cada N cuadros (por defecto 1: todos).",
    )
    args = parser.parse_args()

    if not args.video.is_file():
        print(f"Error: no existe el archivo de video: {args.video}", file=sys.stderr)
        raise SystemExit(1)
    if args.cada < 1:
        print("Error: --cada debe ser 1 o mayor.", file=sys.stderr)
        raise SystemExit(1)

    resumen = leer_video(args.video, args.salida, cada=args.cada)
    print("Lectura terminada:")
    for clave, valor in resumen.items():
        print(f"  {clave}: {valor}")
    if resumen["cuadros_sin_deteccion"]:
        print(
            "  Aviso: hay cuadros sin detección. Esos cuadros quedaron "
            "como sin dato en el CSV; no se rellenan."
        )


if __name__ == "__main__":
    main()
