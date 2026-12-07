# Scripts — Hybrid Mechanics Lab

Para qué sirve esta carpeta: aquí viven los códigos del proyecto, creados
sobre la marcha, por módulos. Cada script hace una sola parte del
pipeline y guarda su salida antes de pasar a la siguiente. Nada de un
código gigante que lo haga todo a la vez.

## Qué hay aquí (Punto 2, inicio)

| Script | Paso del pipeline | Qué hace | Qué no hace |
|---|---|---|---|
| `leer_video.py` | 2 — Análisis cinemático | Lee un video mp4/mov cuadro por cuadro con OpenCV y MediaPipe Pose, y guarda los 33 landmarks en un CSV (cuadro, tiempo, articulación, x, y, z, visibilidad). | No calcula ángulos, no decide si algo está bien o mal. |
| `calcular_angulos.m` | 3 — Calculadora matricial | Prototipo MATLAB: matriz de rotación, transformación homogénea, ángulo entre dos vectores y ángulo articular a partir de tres puntos. | No lee videos, no trae ángulos ideales ni intervalos. |
| `requirements.txt` | — | Dependencias de Python para `leer_video.py`. | — |

## Cómo se usan

```bash
# Instalar dependencias (una vez)
pip install -r requirements.txt

# Paso 2: leer el video y sacar los puntos a CSV
python3 leer_video.py video.mp4 -o puntos.csv

# Paso 3: prototipo MATLAB (en MATLAB, no en la terminal)
#   Correr calcular_angulos.m y sustituir los puntos del ejemplo
#   por las posiciones medidas del CSV.
```

## Requisitos del video

Cámara fija, cuerpo completo visible durante todo el gesto, buena luz,
plano lateral para el análisis 2D inicial. Si el video no cumple esto,
los puntos salen mal y todo lo demás sale mal: no se arregla con
matemáticas. Los cuadros sin detección quedan como sin dato en el CSV;
nunca se rellenan.

## Qué sigue (se crea sobre la marcha)

- Filtrado de las posiciones (quitar ruido antes de derivar velocidad
  y aceleración).
- Cálculo de métricas por movimiento (Punto 6, primero Sled Push y
  Lunges como ejemplos).
- Simulación cinemática 2D del gesto corregido (actual vs corregido).
- Versión en Python de la calculadora matricial, una vez validado el
  prototipo MATLAB.
