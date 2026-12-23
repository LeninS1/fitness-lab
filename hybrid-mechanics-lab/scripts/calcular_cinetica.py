#!/usr/bin/env python3
"""Cinética HML estimada por dinámica inversa 2D sagital.

Lee el CSV de landmarks de leer_video.py y estima momento neto y
potencia en tobillo, rodilla y cadera del lado elegido, más fuerza
de reacción del suelo estimada desde el centro de masa.

Supuestos declarados (ver GLOSARIO-CINETICA-HML.md): masa y escala
medidas por el usuario, parámetros inerciales de de Leva (1996),
sin plataforma de fuerza. Todo resultado es estimado.

Corrección 21 Dic 2026 (orden Lenin, bloque B auditoría):
1. Filtrado Butterworth pasa-bajas 4.º orden fase cero (ida y vuelta,
   dos biquads por transformación bilineal, solo stdlib: scipy no
   está en scripts/requirements.txt). Corte declarado con --corte-hz
   y reportado en cada fila de salida. Convención declarada: el
   corte es la frecuencia de diseño del Butterworth de 4.º orden;
   al aplicarlo ida y vuelta la atenuación en el corte es -6 dB y
   el orden efectivo es 8, con fase cero (sin desplazamiento).
2. Apoyo declarado con --apoyo {sin-dato,simple,doble}, default
   sin-dato. Solo en apoyo simple se asigna toda la FRS estimada al
   pie analizado y se calculan momentos/potencias. En doble o
   sin-dato el reparto entre pies es sin dato (glosario): momentos
   y potencias quedan vacíos en el CSV y solo se reporta la FRS
   global estimada. (23 Dic 2026: --apoyo simetrico reparte mitad y
   mitad como supuesto declarado por Lenin para gestos bilaterales.)
3. --carga-kg entra en la FRS estimada: masa total = masa corporal
   + carga. Supuesto declarado: la carga se mueve con el CM del
   tronco; no se
   modela su posición ni su momento propio. frs_y_pesos sigue
   contra el peso corporal (sin carga). Las masas segmentales de
   de Leva siguen siendo fracción de la masa corporal.
4. Sin dato se propaga: visibilidad baja o landmark ausente deja
   NaN que atraviesa filtrado, derivadas y dinámica inversa; nunca
   se convierte a 0. El filtrado corre por tramos contiguos con
   dato; un tramo con dato más corto que MIN_TRAMO_FILTRO queda
   sin dato (no se filtra lo que no alcanza para filtrar). Si un
   segmento de la cadena queda sin dato, los momentos proximales
   también: la cadena distal->proximal está rota en ese cuadro.
   Además long_media es ahora la mediana de las longitudes con
   dato (antes el índice len(longs)//2 sobre la lista filtrada
   sesgaba hacia longitudes altas y tronaba con mayoría de NaN).

Corrección 23 Dic 2026 (revisión contra bibliografía):
5. Tercera ley entre segmentos: la fuerza y el momento proximales de
   un segmento entran al siguiente con signo contrario (Winter 4.ª ed.
   ej. 5.3 pp. 115-116). Antes pasaban sin invertir y rodilla y
   cadera salían mal.
6. Potencia articular P = M*(omega_distal - omega_proximal), porque M
   es el momento que actúa sobre el segmento distal. Positiva genera,
   negativa absorbe. Antes el signo salía invertido.
7. Relación de aspecto: MediaPipe normaliza x por el ancho e y por el
   alto. X se multiplica además por ancho/alto. Las dimensiones salen
   del CSV (ancho_px, alto_px) o de --ancho-px/--alto-px; sin ellas no
   se calcula.

8. FRS desde el CM corporal (suma de masa por posición de segmentos,
   Winter ec. 5.7 p. 120), no desde el tronco. El conjunto de segmentos
   es fijo en todo el video (los visibles en >=80% de los cuadros, con
   al menos 60% de la masa) para que perder un landmark no invente una
   aceleración; si falta uno del conjunto, ese cuadro es sin dato. La
   carga sigue suponiéndose unida al CM del tronco. Cabeza aproximada
   en el punto medio de los hombros.

Uso:
  python3 calcular_cinetica.py landmarks.csv --masa 88.3 \
      --escala 0.0021 --lado izquierdo --apoyo simple \
      --corte-hz 6 --carga-kg 20 --salida cinetica.csv
Escala: metros que cubre el ALTO completo del cuadro en el plano del
movimiento (unidad normalizada vertical).
Sin --apoyo declarado no hay momentos: es sin dato por diseño.
"""
from __future__ import annotations

import argparse
import csv
import math
import statistics
import sys
from collections import defaultdict

G = 9.81
MIN_TRAMO_FILTRO = 13  # muestras contiguas mínimas para filtrar
# de Leva 1996 Tabla 4 (p. 1228), re-verificada en PDF 23 Dic 2026:
# fraccion masa, CM desde proximal/craneal, radio de giro TRANSVERSAL.
# "Sagittal r" en la tabla es el radio respecto al eje sagital; el giro
# en el plano sagital ocurre alrededor del eje transversal. Tronco con
# los extremos alternativos MIDS-MIDH (hombros-caderas), que son los
# landmarks disponibles; no SUPR-MIDH. Mano: WJC-DAC3. No mezclar con
# extremos Winter/Dempster.
SEG = {
 "hombre": {"pie":(0.0137,0.4415,0.245),"pierna":(0.0433,0.4459,0.249),
  "muslo":(0.1416,0.4095,0.329),"tronco":(0.4346,0.4310,0.358),
  "brazo":(0.0271,0.5772,0.269),"antebrazo":(0.0162,0.4574,0.265),
  "mano":(0.0061,0.3624,0.235),"cabeza":(0.0694,0.5976,0.376)},
 "mujer": {"pie":(0.0129,0.4014,0.279),"pierna":(0.0481,0.4416,0.267),
  "muslo":(0.1478,0.3612,0.364),"tronco":(0.4257,0.3782,0.361),
  "brazo":(0.0255,0.5754,0.260),"antebrazo":(0.0138,0.4559,0.257),
  "mano":(0.0056,0.3427,0.208),"cabeza":(0.0668,0.5894,0.359)},
}
PRESENCIA_COM = 0.8   # segmento usado en el CM: visible en >=80% de cuadros
MASA_MINIMA_COM = 0.6  # fraccion de masa corporal minima para dar CM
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
            vis = num(row["visibilidad"])
            frames[fr][row["landmark"]] = (num(row["x"]), num(row["y"]),
                                           vis if not math.isnan(vis) else 0.0)
            tiempos[fr] = float(row["tiempo_s"])
    return frames, tiempos


def dimensiones_csv(path):
    """(ancho_px, alto_px) del CSV de leer_video.py, o None si faltan."""
    with open(path, newline="") as f:
        fila = next(csv.DictReader(f), None)
    try:
        ancho, alto = float(fila["ancho_px"]), float(fila["alto_px"])
    except (TypeError, KeyError, ValueError):
        return None
    return (ancho, alto) if ancho > 0 and alto > 0 else None


def derivada(serie, dt):
    """Diferencia central (unilateral en bordes). NaN se propaga:
    si alguna muestra del stencil es sin dato, el resultado es
    sin dato, nunca un número inventado."""
    n = len(serie)
    out = [math.nan] * n
    for i in range(n):
        if 0 < i < n - 1:
            a, b, paso = serie[i - 1], serie[i + 1], 2 * dt
        elif i == 0 and n > 1:
            a, b, paso = serie[0], serie[1], dt
        elif i == n - 1 and n > 1:
            a, b, paso = serie[n - 2], serie[n - 1], dt
        else:
            continue
        if not (math.isnan(a) or math.isnan(b)):
            out[i] = (b - a) / paso
    return out


def _biquads_butterworth4(corte_hz, fs):
    """Dos biquads pasa-bajas (transformación bilineal, fórmulas RBJ)
    que componen un Butterworth de 4.º orden. Q de los pares de
    polos: 1/(2cos(pi/8)) y 1/(2cos(3pi/8))."""
    w0 = 2 * math.pi * corte_hz / fs
    cos_w0, sin_w0 = math.cos(w0), math.sin(w0)
    secciones = []
    for q in (1 / (2 * math.cos(math.pi / 8)),
              1 / (2 * math.cos(3 * math.pi / 8))):
        alfa = sin_w0 / (2 * q)
        b0 = (1 - cos_w0) / 2
        b1 = 1 - cos_w0
        b2 = (1 - cos_w0) / 2
        a0 = 1 + alfa
        a1 = -2 * cos_w0
        a2 = 1 - alfa
        secciones.append((b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0))
    return secciones


def _filtrar_una_pasada(serie, secciones):
    salida = list(serie)
    for b0, b1, b2, a1, a2 in secciones:
        x1 = x2 = salida[0]  # arranque en reposo sobre el primer valor
        y1 = y2 = salida[0]  # (ganancia DC = 1: sin transitorio de nivel)
        nueva = []
        for x in salida:
            y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
            nueva.append(y)
            x2, x1 = x1, x
            y2, y1 = y1, y
        salida = nueva
    return salida


def _filtfilt_tramo(tramo, secciones):
    """Ida y vuelta sobre un tramo sin NaN, con extensión por
    reflexión en los bordes para bajar el transitorio."""
    n = len(tramo)
    pad = min(n - 1, 12)
    extendido = ([2 * tramo[0] - tramo[i] for i in range(pad, 0, -1)]
                 + list(tramo)
                 + [2 * tramo[-1] - tramo[n - 1 - i] for i in range(1, pad + 1)])
    ida = _filtrar_una_pasada(extendido, secciones)
    vuelta = _filtrar_una_pasada(ida[::-1], secciones)[::-1]
    return vuelta[pad:pad + n]


def butterworth_fase_cero(serie, corte_hz, fs):
    """Butterworth pasa-bajas 4.º orden fase cero, NaN-aware: filtra
    cada tramo contiguo con dato por separado; los NaN quedan NaN y
    los tramos con dato más cortos que MIN_TRAMO_FILTRO quedan sin
    dato (declarado en el docstring)."""
    if not 0 < corte_hz < fs / 2:
        raise ValueError(
            f"--corte-hz {corte_hz} fuera de rango: debe cumplir "
            f"0 < corte < fs/2 = {fs / 2:.2f} Hz (fs={fs:.2f} Hz)")
    secciones = _biquads_butterworth4(corte_hz, fs)
    out = [math.nan] * len(serie)
    i = 0
    while i < len(serie):
        if math.isnan(serie[i]):
            i += 1
            continue
        j = i
        while j < len(serie) and not math.isnan(serie[j]):
            j += 1
        if j - i >= MIN_TRAMO_FILTRO:
            out[i:j] = _filtfilt_tramo(serie[i:j], secciones)
        i = j
    return out


def _desenvolver(angs):
    """Quita saltos de +-2pi dentro de cada tramo con dato, para que
    filtrar/derivar el ángulo no invente un giro. NaN se conserva."""
    out = list(angs)
    previo = None
    offset = 0.0
    for i, a in enumerate(angs):
        if math.isnan(a):
            previo, offset = None, 0.0
            continue
        if previo is not None:
            while a + offset - previo > math.pi:
                offset -= 2 * math.pi
            while a + offset - previo < -math.pi:
                offset += 2 * math.pi
        out[i] = a + offset
        previo = out[i]
    return out


def segmentos_com(sexo):
    """(landmark a, landmark b, fraccion de masa, CM desde a)."""
    s = SEG[sexo]
    out = [("LEFT_SHOULDER", "RIGHT_SHOULDER", s["cabeza"][0], 0.5)]
    for lado in ("LEFT_", "RIGHT_"):
        out.append((lado + "SHOULDER", lado + "HIP", s["tronco"][0] / 2,
                    s["tronco"][1]))
        for seg, a, b in (("brazo", "SHOULDER", "ELBOW"),
                          ("antebrazo", "ELBOW", "WRIST"),
                          ("mano", "WRIST", "INDEX"),
                          ("muslo", "HIP", "KNEE"),
                          ("pierna", "KNEE", "ANKLE"),
                          ("pie", "ANKLE", "FOOT_INDEX")):
            out.append((lado + a, lado + b, s[seg][0], s[seg][1]))
    return out


def com_corporal(filtrados, sexo, n):
    """CM corporal por cuadro y fraccion de masa que lo sustenta."""
    def ok(a, i):
        return a in filtrados and not math.isnan(filtrados[a][i][0])
    usados = [sg for sg in segmentos_com(sexo)
              if sum(ok(sg[0], i) and ok(sg[1], i) for i in range(n))
              >= PRESENCIA_COM * n]
    masa = sum(sg[2] for sg in usados)
    com = []
    for i in range(n):
        if masa < MASA_MINIMA_COM or not all(
                ok(a, i) and ok(b, i) for a, b, _, _ in usados):
            com.append((math.nan, math.nan))
            continue
        com.append(tuple(
            sum(m * (filtrados[a][i][k] + c * (filtrados[b][i][k]
                                               - filtrados[a][i][k]))
                for a, b, m, c in usados) / masa for k in (0, 1)))
    return com, masa


def mediana_longitud(longs):
    """Mediana de las longitudes con dato; sin dato si no hay
    ninguna. (Antes: sorted(validas)[len(longs)//2], que sesgaba
    hacia arriba con NaN y tronaba con mayoría de NaN.)"""
    validas = [l for l in longs if not math.isnan(l)]
    return statistics.median(validas) if validas else math.nan


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--masa", type=float, required=True, help="kg medidos")
    ap.add_argument("--escala", type=float, required=True,
                    help="metros que cubre el alto completo del cuadro")
    ap.add_argument("--ancho-px", type=float, help="ancho del video si el CSV no lo trae")
    ap.add_argument("--alto-px", type=float, help="alto del video si el CSV no lo trae")
    ap.add_argument("--lado", choices=list(LM), default="izquierdo")
    ap.add_argument("--carga-kg", type=float, default=0.0,
                    help="carga externa declarada; entra en la FRS "
                         "estimada suponiendo que se mueve con el CM "
                         "del tronco")
    ap.add_argument("--apoyo", choices=("sin-dato", "simple", "simetrico", "doble"),
                    default="sin-dato",
                    help="simple: toda la FRS estimada al pie analizado "
                         "y momentos calculados; simetrico: supuesto de "
                         "mitad de la FRS por pie (sentadilla, peso "
                         "muerto); doble/sin-dato: reparto "
                         "sin dato, momentos vacíos, solo FRS global")
    ap.add_argument("--corte-hz", type=float, default=6.0,
                    help="corte del Butterworth 4.º orden fase cero "
                         "(declarado en cada análisis, ver glosario)")
    ap.add_argument("--sexo", choices=list(SEG), default="hombre", help="tabla de Leva")
    ap.add_argument("--salida", default="cinetica.csv")
    args = ap.parse_args()
    if args.masa <= 0 or args.escala <= 0 or args.carga_kg < 0:
        ap.error("--masa y --escala deben ser > 0 y --carga-kg >= 0")
    masa_total = args.masa + args.carga_kg
    if (args.ancho_px is None) != (args.alto_px is None):
        ap.error("--ancho-px y --alto-px se declaran juntos")
    if args.ancho_px is not None:
        dims = (args.ancho_px, args.alto_px)
    else:
        dims = dimensiones_csv(args.csv)
    if dims is None or min(dims) <= 0:
        sys.exit("sin dato: faltan las dimensiones del video; usa un CSV "
                 "nuevo de leer_video.py o declara --ancho-px y --alto-px")
    aspecto = dims[0] / dims[1]

    frames, tiempos = leer(args.csv)
    orden = sorted(frames)
    if len(orden) < 2:
        sys.exit("sin dato: se necesitan al menos 2 cuadros")
    nombres = LM[args.lado]
    # Frente = +x (23 Dic 2026): de perfil izquierdo el atleta mira a la
    # izquierda de la imagen. Sin esto, FRS horizontal y momentos salían
    # con signo contrario según el lado al que mirara. Igual que panel.html.
    # Acostado o en plancha manda de tobillo a hombro.
    talon = nombres[4].replace("FOOT_INDEX", "HEEL")
    def mediana_dif(a, b, eje):
        d = sorted(frames[fr][b][eje] - frames[fr][a][eje] for fr in orden
                   if all(frames[fr].get(n, (0, 0, 0))[2] >= 0.5 for n in (a, b)))
        q = len(d) // 2
        return 0 if not d else d[q] if len(d) % 2 else (d[q - 1] + d[q]) / 2
    cuerpo_x = mediana_dif(nombres[3], nombres[0], 0) * aspecto
    cuerpo_y = mediana_dif(nombres[3], nombres[0], 1)
    sentido = (cuerpo_x if abs(cuerpo_x) > abs(cuerpo_y)
               else mediana_dif(talon, nombres[4], 0))
    if not sentido:
        print("aviso: no se ve hacia dónde mira el atleta; se supone a la derecha, "
              "el signo de momentos y FRS horizontal no es confiable", file=sys.stderr)
    signo_x = -1 if sentido < 0 else 1
    todos = sorted(set(nombres) | {x for sg in segmentos_com(args.sexo)
                                   for x in sg[:2]})
    puntos = {n: [] for n in todos}
    for fr in orden:
        for n in todos:
            x, y, vis = frames[fr].get(n, (math.nan, math.nan, 0))
            puntos[n].append((signo_x * x * aspecto * args.escala, -y * args.escala) if vis >= 0.5
                             else (math.nan, math.nan))
    dt = (tiempos[orden[-1]] - tiempos[orden[0]]) / (len(orden) - 1)
    if dt <= 0:
        sys.exit("sin dato: tiempos no crecientes en el CSV")
    fs = 1 / dt
    # Supuesto declarado: muestreo uniforme (dt medio). Si no lo es,
    # se avisa; el filtro y las derivadas usan el dt medio.
    pasos = [tiempos[b] - tiempos[a] for a, b in zip(orden, orden[1:])]
    if max(pasos) > 1.5 * dt or min(pasos) < 0.5 * dt:
        print("aviso: muestreo no uniforme; se usa dt medio "
              f"({dt:.4f} s) para filtro y derivadas", file=sys.stderr)

    # Filtrar posiciones de cada landmark (NaN se propaga) y derivar
    # CM, ángulo y longitud desde las posiciones ya filtradas, para
    # que brazos de momento y CM vengan de la misma señal.
    try:
        filtrados = {
            n: list(zip(butterworth_fase_cero([p[0] for p in puntos[n]],
                                              args.corte_hz, fs),
                        butterworth_fase_cero([p[1] for p in puntos[n]],
                                              args.corte_hz, fs)))
            for n in todos
        }
    except ValueError as e:
        sys.exit(str(e))

    # Segmentos distal a proximal: pie, pierna, muslo, tronco
    cadenas = [("pie", nombres[3], nombres[4]), ("pierna", nombres[2], nombres[3]),
               ("muslo", nombres[1], nombres[2]), ("tronco", nombres[0], nombres[1])]
    datos = {}
    for seg, prox, dist in cadenas:
        frac, cm_frac, rg_frac = SEG[args.sexo][seg]
        masa = frac * args.masa  # de Leva: fracción de masa corporal
        cms, angs, longs = [], [], []
        for (xp, yp), (xd, yd) in zip(filtrados[prox], filtrados[dist]):
            if math.isnan(xp) or math.isnan(yp) or math.isnan(xd) or math.isnan(yd):
                cms.append((math.nan, math.nan)); angs.append(math.nan); longs.append(math.nan)
                continue
            cms.append((xp + (xd - xp) * cm_frac, yp + (yd - yp) * cm_frac))
            angs.append(math.atan2(yd - yp, xd - xp))
            longs.append(math.hypot(xd - xp, yd - yp))
        long_media = mediana_longitud(longs)
        inercia = (masa * (rg_frac * long_media) ** 2
                   if not math.isnan(long_media) else math.nan)
        xs = [c[0] for c in cms]
        ys = [c[1] for c in cms]
        angs = _desenvolver(angs)
        vx, vy = derivada(xs, dt), derivada(ys, dt)
        ax, ay = derivada(vx, dt), derivada(vy, dt)
        omega = derivada(angs, dt)
        alfa = derivada(omega, dt)
        datos[seg] = dict(masa=masa, inercia=inercia, cm=cms,
                          ax=ax, ay=ay, omega=omega, alfa=alfa,
                          prox=filtrados[prox], dist=filtrados[dist])

    com, masa_com = com_corporal(filtrados, args.sexo, len(orden))
    if masa_com < MASA_MINIMA_COM:
        print(f"aviso: solo {masa_com:.0%} de la masa corporal es visible; "
              "CM y FRS sin dato", file=sys.stderr)
    acel_com = [derivada(derivada([c[k] for c in com], dt), dt) for k in (0, 1)]

    filas = []
    for i, fr in enumerate(orden):
        # FRS estimada global: masa corporal con a del CM corporal, más
        # la carga con a del CM del tronco. NaN se propaga.
        ax_c, ay_c = acel_com[0][i], acel_com[1][i]
        frs_x, frs_y = args.masa * ax_c, args.masa * (ay_c + G)
        if args.carga_kg:
            frs_x += args.carga_kg * datos["tronco"]["ax"][i]
            frs_y += args.carga_kg * (datos["tronco"]["ay"][i] + G)
        momentos = {}
        reparto = {"simple": 1.0, "simetrico": 0.5}.get(args.apoyo)
        if reparto and not (math.isnan(frs_x) or math.isnan(frs_y)):
            # Dinámica inversa distal a proximal; en apoyo simple
            # toda la FRS estimada entra por el pie analizado.
            # Simétrico: mitad por pie, supuesto declarado. Las masas de
            # de Leva ya son de un solo lado: no se dividen.
            fx, fy = frs_x * reparto, frs_y * reparto
            momento_distal = 0.0
            cadena_rota = False
            for seg in ("pie", "pierna", "muslo"):
                d = datos[seg]
                cmx, cmy = d["cm"][i]
                dx, dy = d["dist"][i]
                px, py = d["prox"][i]
                if (cadena_rota or math.isnan(cmx) or math.isnan(dx)
                        or math.isnan(px) or math.isnan(d["inercia"])
                        or math.isnan(d["ax"][i]) or math.isnan(d["ay"][i])
                        or math.isnan(d["alfa"][i])):
                    momentos[seg] = math.nan
                    cadena_rota = True
                    continue
                # Momento proximal: I*alfa - momento distal - r_dist x F - r_prox...
                m_prox = (d["inercia"] * d["alfa"][i] - momento_distal
                          - ((dx - cmx) * fy - (dy - cmy) * fx)
                          - ((px - cmx) * (d["masa"] * d["ay"][i] + d["masa"] * G - fy)
                             - (py - cmy) * (d["masa"] * d["ax"][i] - fx)))
                momentos[seg] = m_prox
                # Tercera ley: lo proximal de este segmento actúa con
                # signo contrario sobre el siguiente.
                fx = -(d["masa"] * d["ax"][i] - fx)
                fy = -(d["masa"] * (d["ay"][i] + G) - fy)
                momento_distal = -m_prox
        # apoyo doble/sin-dato: reparto sin dato, momentos sin dato.
        # Potencia articular P=M*omega_articular (Winter cap.6, Robertson
        # cap.6-7): omega articular es diferencia entre segmentos, NO
        # omega del segmento. M actúa sobre el segmento distal, así
        # que omega articular = distal - proximal (23 Dic 2026).
        omega_art = {"pie": datos["pie"]["omega"][i]-datos["pierna"]["omega"][i],
                     "pierna": datos["pierna"]["omega"][i]-datos["muslo"]["omega"][i],
                     "muslo": datos["muslo"]["omega"][i]-datos["tronco"]["omega"][i]}
        def pot(seg):
            m = momentos.get(seg, math.nan)
            w = omega_art[seg]
            return m * w if not (math.isnan(m) or math.isnan(w)) else math.nan
        filas.append({
            "frame": fr, "tiempo_s": round(tiempos[fr], 4),
            "frs_x_n": _r(frs_x, 1), "frs_y_n": _r(frs_y, 1),
            "frs_y_pesos": (_r(frs_y / (args.masa * G), 3)
                            if not math.isnan(frs_y) else ""),
            "momento_tobillo_nm": _r(momentos.get("pie")),
            "momento_rodilla_nm": _r(momentos.get("pierna")),
            "momento_cadera_nm": _r(momentos.get("muslo")),
            "potencia_tobillo_w": _r(pot("pie")),
            "potencia_rodilla_w": _r(pot("pierna")),
            "potencia_cadera_w": _r(pot("muslo")),
            "estimado": 1,
            "filtro": "butterworth4_fase_cero",
            "corte_hz": args.corte_hz,
            "apoyo": args.apoyo,
            "supuesto_reparto": ("mitad_por_pie" if args.apoyo == "simetrico" else ""),
            "carga_kg": args.carga_kg,
            "masa_total_kg": masa_total,
            "masa_com_fraccion": round(masa_com, 4),
        })
    with open(args.salida, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(filas[0]))
        w.writeheader(); w.writerows(filas)
    print(f"{len(filas)} cuadros -> {args.salida} (estimado; "
          f"Butterworth 4.º fase cero corte {args.corte_hz} Hz, "
          f"apoyo {args.apoyo}, carga {args.carga_kg} kg, "
          f"masa total {masa_total} kg; supuestos en glosario)")


def _r(v, decimales=2):
    return round(v, decimales) if v is not None and not math.isnan(v) else ""


if __name__ == "__main__":
    main()
