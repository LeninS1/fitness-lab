#!/usr/bin/env python3
"""Cinética HML estimada por dinámica inversa 2D sagital.

Lee el CSV de landmarks de leer_video.py y estima momento neto y
potencia en tobillo, rodilla y cadera del lado elegido, más fuerza
de reacción del suelo estimada desde el centro de masa.

Supuestos declarados (ver GLOSARIO-CINETICA-HML.md): masa y escala
medidas por el usuario, parámetros inerciales de de Leva (1996),
sin plataforma de fuerza. Todo resultado es estimado.

Corrección 21 Dic 2026 (orden Lenin, bloque B auditoría):
1. Filtrado Butterworth pasa-bajas 4.º orden fase cero. Corte declarado
   con --corte-hz y reportado en cada fila de salida (ver punto 9).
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
   aceleración; si falta uno del conjunto, ese cuadro es sin dato.

Corrección 23 Dic 2026, segunda revisión contra bibliografía:
9. Filtro de Winter (4.ª ed. ec. 3.8, p. 68-69): 2.º orden ida y vuelta =
   4.º orden sin desfase, con C = 0.802 para que el corte real sea el
   declarado. Antes eran 8 órdenes sin corregir: declarar 6 Hz cortaba
   en 5.4 Hz. --corte-hz auto lo elige por análisis de residuos
   (§3.4.4.3, p. 70-73).
10. Aceleración con tres puntos (ec. 3.18c, p. 78). Derivar dos veces con
   diferencia central quitaba hasta 20% del pico a 30 cuadros/s.
11. La FRS se aplica en el centro de presión (§5.0.2, p. 109), no en la
   punta del pie. Sin plataforma, sale del balance de momento angular de
   todo el cuerpo y la carga respecto al suelo. Antes el momento de
   tobillo salía varias veces mayor y arrastraba rodilla y cadera.
12. Extremos de de Leva (Tabla 4, p. 1228): pie de TALÓN a punta, no desde
   el tobillo; mano hasta el nudillo (MET3), que es lo que marca
   MediaPipe, no hasta la punta del dedo; cabeza en el oído (Winter,
   Tabla 4.1, p. 86) o, si no se ve, sobre la línea del tronco.
13. La carga va donde se declara: --carga-en hombros, cadera, codos o manos.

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
  "mano":(0.0061,0.7900,0.513),"cabeza":(0.0694,0.5976,0.376)},
 "mujer": {"pie":(0.0129,0.4014,0.279),"pierna":(0.0481,0.4416,0.267),
  "muslo":(0.1478,0.3612,0.364),"tronco":(0.4257,0.3782,0.361),
  "brazo":(0.0255,0.5754,0.260),"antebrazo":(0.0138,0.4559,0.257),
  "mano":(0.0056,0.7474,0.454),"cabeza":(0.0668,0.5894,0.359)},
}
# CM de la cabeza sobre MIDS, en longitudes de tronco MIDS-MIDH, si no se
# ve el oido: (CERV sobre MIDS + CM sobre CERV) / tronco. Hombre: (603.3-515.5
# + 0.4998*242.9)/515.5; mujer: (614.8-497.9 + 0.5159*243.7)/497.9.
CABEZA_SOBRE_HOMBRO = {"hombre": 0.4058, "mujer": 0.4873}
C_DOBLE_PASADA = 0.802  # Winter ec. 3.8: (2**(1/2) - 1)**0.25
MARGEN_COP = 0.03  # m fuera del pie que se atribuyen a error de medida
PRESENCIA_COM = 0.8   # segmento usado en el CM: visible en >=80% de cuadros
MASA_MINIMA_COM = 0.6  # fraccion de masa corporal minima para dar CM
LM = {
    "izquierdo": ("LEFT_SHOULDER", "LEFT_HIP", "LEFT_KNEE", "LEFT_ANKLE", "LEFT_FOOT_INDEX", "LEFT_HEEL"),
    "derecho": ("RIGHT_SHOULDER", "RIGHT_HIP", "RIGHT_KNEE", "RIGHT_ANKLE", "RIGHT_FOOT_INDEX", "RIGHT_HEEL"),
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


def segunda_derivada(serie, dt):
    """Winter ec. 3.18c: (x[i+1] - 2x[i] + x[i-1]) / dt^2. Los extremos
    repiten el valor vecino."""
    n = len(serie)
    if n < 3:
        return [math.nan] * n
    out = [math.nan] * n
    for i in range(1, n - 1):
        a, b, c = serie[i - 1:i + 2]
        if not (math.isnan(a) or math.isnan(b) or math.isnan(c)):
            out[i] = (c - 2 * b + a) / dt ** 2
    out[0], out[-1] = out[1], out[-2]
    return out


def _secciones_winter(corte_hz, fs):
    """Butterworth de 2.º orden para doble pasada (Winter ec. 3.8)."""
    wc = math.tan(math.pi * corte_hz / fs) / C_DOBLE_PASADA
    k1, k2 = math.sqrt(2) * wc, wc * wc
    a0 = k2 / (1 + k1 + k2)
    return [(a0, 2 * a0, a0, 2 * (k2 - 1) / (1 + k1 + k2),
             (1 - k1 + k2) / (1 + k1 + k2))]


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
    secciones = _secciones_winter(corte_hz, fs)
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


def analisis_residuos(serie, fs):
    """Corte por residuos (Winter §3.4.4.3, ec. 3.9, p. 70-73; Bartlett p. 137).

    R(fc) = rms(crudo - filtrado). Donde solo queda ruido, R baja en línea
    recta hasta cero en fs/2; su ordenada al origen es el rms del ruido. El
    corte elegido es donde R iguala ese valor: tanta distorsión como
    ruido. Devuelve (corte_hz, ruido) o None sin datos suficientes."""
    vals = [v for v in serie if not math.isnan(v)]
    if len(vals) < 4 * MIN_TRAMO_FILTRO:
        return None
    nyq = fs / 2
    fcs = [0.5 * k for k in range(2, int((nyq * 0.92) / 0.5) + 1)]
    res = []
    for fc in fcs:
        d = [(a - b) ** 2 for a, b in zip(serie, butterworth_fase_cero(serie, fc, fs))
             if not (math.isnan(a) or math.isnan(b))]
        res.append(math.sqrt(sum(d) / len(d)))
    cola = [(f, q) for f, q in zip(fcs, res) if f >= 0.55 * nyq]
    if len(cola) < 4:
        return None
    mf, mr = (sum(c[k] for c in cola) / len(cola) for k in (0, 1))
    pend = (sum((f - mf) * (q - mr) for f, q in cola)
            / sum((f - mf) ** 2 for f, _ in cola))
    ruido = mr - pend * mf
    if ruido <= 0:
        return None
    for (f0, r0), (f1, r1) in zip(zip(fcs, res), list(zip(fcs, res))[1:]):
        if r0 >= ruido >= r1:
            return (f0 + (f1 - f0) * (r0 - ruido) / ((r0 - r1) or 1), ruido)
    return (fcs[0], ruido)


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


def segmentos_com(sexo, oidos=()):
    """(landmark a, landmark b, fraccion de masa, CM desde a, radio de giro).

    oidos: los que se ven en el video. Sin ninguno, la cabeza va sobre la
    línea del tronco, prolongada por encima del hombro (c negativo)."""
    s = SEG[sexo]
    m_cab = s["cabeza"][0]
    if oidos:
        out = [(oidos[0], oidos[-1], m_cab, 0.5, None)]
    else:
        out = [(l + "SHOULDER", l + "HIP", m_cab / 2,
                -CABEZA_SOBRE_HOMBRO[sexo], None) for l in ("LEFT_", "RIGHT_")]
    for lado in ("LEFT_", "RIGHT_"):
        m, c, rg = s["tronco"]
        out.append((lado + "SHOULDER", lado + "HIP", m / 2, c, rg))
        for seg, a, b in (("brazo", "SHOULDER", "ELBOW"),
                          ("antebrazo", "ELBOW", "WRIST"),
                          ("mano", "WRIST", "INDEX"),
                          ("muslo", "HIP", "KNEE"),
                          ("pierna", "KNEE", "ANKLE"),
                          ("pie", "HEEL", "FOOT_INDEX")):
            out.append((lado + a, lado + b, *s[seg]))
    return out


def oidos_visibles(frames, orden):
    return tuple(o for o in ("LEFT_EAR", "RIGHT_EAR")
                 if sum(frames[fr].get(o, (0, 0, 0))[2] >= 0.5 for fr in orden)
                 >= PRESENCIA_COM * len(orden))


def _hay(p):
    return not (math.isnan(p[0]) or math.isnan(p[1]))


def com_corporal(filtrados, segmentos, n):
    """CM corporal por cuadro, fraccion de masa que lo sustenta y segmentos
    usados. Winter ec. 4.6-4.7."""
    def ok(a, i):
        return a in filtrados and _hay(filtrados[a][i])
    usados = [sg for sg in segmentos
              if sum(ok(sg[0], i) and ok(sg[1], i) for i in range(n))
              >= PRESENCIA_COM * n]
    masa = sum(sg[2] for sg in usados)
    com = []
    for i in range(n):
        if masa < MASA_MINIMA_COM or not all(
                ok(sg[0], i) and ok(sg[1], i) for sg in usados):
            com.append((math.nan, math.nan))
            continue
        com.append(tuple(
            sum(sg[2] * (filtrados[sg[0]][i][k] + sg[3] * (
                filtrados[sg[1]][i][k] - filtrados[sg[0]][i][k]))
                for sg in usados) / masa for k in (0, 1)))
    return com, masa, usados


def cinematica_segmento(a, b, frac_cm, dt):
    """CM, aceleraciones y giro de un segmento a->b."""
    n = len(a)
    nan2 = (math.nan, math.nan)
    ok = [_hay(p) and _hay(q) for p, q in zip(a, b)]
    cm = [(p[0] + (q[0] - p[0]) * frac_cm, p[1] + (q[1] - p[1]) * frac_cm)
          if s else nan2 for p, q, s in zip(a, b, ok)]
    ang = _desenvolver([math.atan2(q[1] - p[1], q[0] - p[0]) if s else math.nan
                        for p, q, s in zip(a, b, ok)])
    largo = mediana_longitud([math.hypot(q[0] - p[0], q[1] - p[1]) if s else math.nan
                              for p, q, s in zip(a, b, ok)])
    return dict(cm=cm, largo=largo, omega=derivada(ang, dt) if n else [],
                alfa=segunda_derivada(ang, dt),
                ax=segunda_derivada([c[0] for c in cm], dt),
                ay=segunda_derivada([c[1] for c in cm], dt))


def centro_de_presion(partes, i, piso):
    """X donde actúa la FRS, sin plataforma: balance de momento angular
    respecto al suelo de todas las masas (cuerpo y carga).

        x_cp * Fy = suma[ m x (ay+g) - m (y-piso) ax + I alfa ]

    Es la forma general de Winter ec. 5.9 (péndulo invertido). partes:
    (m, I, cinemática). En reposo da la proyección del CM."""
    fy = mom = 0.0
    for m, inercia, c in partes:
        (x, y), ax, ay = c["cm"][i], c["ax"][i], c["ay"][i]
        fy += m * (ay + G)
        mom += m * x * (ay + G) - m * (y - piso) * ax
        if inercia:
            mom += inercia * c["alfa"][i]
    return mom / fy if fy > 0 else math.nan


def momento_proximal(m, inercia, cin, i, prox, dist, f_dist, m_dist):
    """Newton-Euler de un segmento (Winter ec. 5.1-5.3, p. 113).
    f_dist y m_dist actúan SOBRE el segmento en su extremo distal.
    Devuelve (fuerza proximal, momento proximal) sobre el segmento."""
    cmx, cmy = cin["cm"][i]
    fx = m * cin["ax"][i] - f_dist[0]
    fy = m * (cin["ay"][i] + G) - f_dist[1]
    mom = (inercia * cin["alfa"][i] - m_dist
           - ((dist[0] - cmx) * f_dist[1] - (dist[1] - cmy) * f_dist[0])
           - ((prox[0] - cmx) * fy - (prox[1] - cmy) * fx))
    return (fx, fy), mom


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
                    help="carga externa declarada, movida con los hombros "
                         "o las manos (--carga-en)")
    ap.add_argument("--apoyo", choices=("sin-dato", "simple", "simetrico", "doble"),
                    default="sin-dato",
                    help="simple: toda la FRS estimada al pie analizado "
                         "y momentos calculados; simetrico: supuesto de "
                         "mitad de la FRS por pie (sentadilla, peso "
                         "muerto); doble/sin-dato: reparto "
                         "sin dato, momentos vacíos, solo FRS global")
    ap.add_argument("--carga-en", choices=("hombros", "cadera", "codos", "manos"), default="hombros",
                    help="dónde se apoya la carga externa")
    ap.add_argument("--corte-hz", default="6", help="'auto' (análisis de residuos) o corte del Butterworth 4.º orden fase cero "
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
    if args.apoyo == "simetrico":
        # De perfil, el cuerpo tapa el otro lado. En un gesto declarado
        # simétrico se le asigna la posición del lado visible; si no,
        # faltaría su masa. Igual que cinetica-hml.js.
        este = nombres[0].split("_")[0] + "_"
        otro = "RIGHT_" if este == "LEFT_" else "LEFT_"
        def visto(n):
            return sum(frames[fr].get(n, (0, 0, 0))[2] >= 0.5 for fr in orden) >= PRESENCIA_COM * len(orden)
        for k in ("ELBOW", "WRIST", "INDEX", "KNEE", "ANKLE", "HEEL", "FOOT_INDEX"):
            if visto(este + k) and not visto(otro + k):
                for fr in orden:
                    frames[fr][otro + k] = frames[fr].get(este + k, (0.0, 0.0, 0.0))
    # Frente = +x (23 Dic 2026): de perfil izquierdo el atleta mira a la
    # izquierda de la imagen. Sin esto, FRS horizontal y momentos salían
    # con signo contrario según el lado al que mirara. Igual que panel.html.
    # Acostado o en plancha manda de tobillo a hombro.
    talon = nombres[5]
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
    segmentos = segmentos_com(args.sexo, oidos_visibles(frames, orden))
    todos = sorted(set(nombres) | {x for sg in segmentos for x in sg[:2]}
                   | {"LEFT_SHOULDER", "RIGHT_SHOULDER", "LEFT_ELBOW", "RIGHT_ELBOW", "LEFT_WRIST", "RIGHT_WRIST"})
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

    # Filtrar posiciones de cada landmark (NaN se propaga) y derivar todo
    # de ellas: brazos de momento y CM vienen de la misma señal.
    ruido_mm = math.nan
    if str(args.corte_hz).lower() == "auto":
        rs = [analisis_residuos([p[k] for p in puntos[n]], fs)
              for n in nombres[:4] for k in (0, 1)]
        rs = [q for q in rs if q]
        if not rs:
            sys.exit("sin dato: no alcanza para el análisis de residuos; declara --corte-hz")
        ruido_mm = 1000 * statistics.median(q[1] for q in rs)
        # Un corte por análisis: el mayor que pide algún punto, dentro de
        # 4 Hz y fs/4 (Bartlett p. 136: fs al menos 4 veces el corte).
        corte = min(max(4.0, max(q[0] for q in rs)), fs / 4)
    else:
        corte = float(args.corte_hz)
    if fs < 4 * corte:
        print(f"aviso: {fs:.0f} cuadros/s es menos de 4 veces el corte de "
              f"{corte:g} Hz (Bartlett p. 136)", file=sys.stderr)
    try:
        filtrados = {
            n: list(zip(*(butterworth_fase_cero([p[k] for p in puntos[n]], corte, fs)
                          for k in (0, 1))))
            for n in todos
        }
    except ValueError as e:
        sys.exit(str(e))

    hombro, cadera, rodilla, tobillo, punta, talon_n = nombres
    datos = {}
    for seg, a, b in (("pie", talon_n, punta), ("pierna", rodilla, tobillo),
                      ("muslo", cadera, rodilla), ("tronco", hombro, cadera)):
        frac, cm_frac, rg = SEG[args.sexo][seg]
        d = cinematica_segmento(filtrados[a], filtrados[b], cm_frac, dt)
        d["masa"] = frac * args.masa
        d["inercia"] = d["masa"] * (rg * d["largo"]) ** 2
        datos[seg] = d

    com, masa_com, usados = com_corporal(filtrados, segmentos, len(orden))
    if masa_com < MASA_MINIMA_COM:
        print(f"aviso: solo {masa_com:.0%} de la masa corporal es visible; "
              "CM y FRS sin dato", file=sys.stderr)
    acel_com = [segunda_derivada([c[k] for c in com], dt) for k in (0, 1)]
    # Cuerpo por partes para el centro de presión; lo no visible se reparte
    # en proporción, igual que en el CM.
    partes = []
    for a, b, frac, c, rg in usados:
        cin = cinematica_segmento(filtrados[a], filtrados[b], c, dt)
        m = frac * args.masa / masa_com
        partes.append((m, m * (rg * cin["largo"]) ** 2 if rg else 0.0, cin))
    carga_cin = None
    if args.carga_kg:
        base = {"hombros": "SHOULDER", "cadera": "HIP", "codos": "ELBOW", "manos": "WRIST"}[args.carga_en]
        vistos = [l + base for l in ("LEFT_", "RIGHT_")
                  if sum(map(_hay, filtrados[l + base])) >= PRESENCIA_COM * len(orden)]
        if not vistos:
            sys.exit(f"sin dato: no se ven {args.carga_en}, donde se declaró la carga")
        carga_cin = cinematica_segmento(filtrados[vistos[0]], filtrados[vistos[-1]], 0.5, dt)
        partes.append((args.carga_kg, 0.0, carga_cin))
    bajos = sorted(p[1] for n in ("LEFT_HEEL", "RIGHT_HEEL", "LEFT_FOOT_INDEX", "RIGHT_FOOT_INDEX")
                   if n in puntos for p in puntos[n] if _hay(p))
    piso = bajos[int(len(bajos) * 0.02)] if bajos else math.nan
    fuera_cop = 0

    filas = []
    for i, fr in enumerate(orden):
        # FRS estimada global: masa corporal con a del CM corporal, más la
        # carga con su propia aceleración. NaN se propaga.
        frs_x, frs_y = args.masa * acel_com[0][i], args.masa * (acel_com[1][i] + G)
        if carga_cin:
            frs_x += args.carga_kg * carga_cin["ax"][i]
            frs_y += args.carga_kg * (carga_cin["ay"][i] + G)
        momentos = {}
        cop = cop_usado = math.nan
        en_vuelo = frs_y < 0.05 * args.masa * G
        if not (math.isnan(frs_x) or math.isnan(frs_y)) and not en_vuelo:
            cop = centro_de_presion(partes, i, piso)
            x0, x1 = sorted((filtrados[talon_n][i][0], filtrados[punta][i][0]))
            # Físicamente no puede salir del pie: se usa el borde y se avisa.
            cop_usado = min(max(cop, x0), x1) if not math.isnan(x0 + x1) else math.nan
            fuera_cop += abs(cop - cop_usado) > MARGEN_COP
        reparto = {"simple": 1.0, "simetrico": 0.5}.get(args.apoyo)
        if reparto and not (math.isnan(frs_x) or math.isnan(frs_y)):
            # Dinámica inversa de distal a proximal. Simétrico: mitad por
            # pie, supuesto declarado. Las masas de de Leva ya son de un
            # solo lado: no se dividen.
            f = (0.0, 0.0) if en_vuelo else (frs_x * reparto, frs_y * reparto)
            punto = filtrados[tobillo][i] if en_vuelo else (cop_usado, piso)
            m_dist = 0.0
            for seg, prox in (("pie", tobillo), ("pierna", rodilla), ("muslo", cadera)):
                d = datos[seg]
                f_prox, m_prox = momento_proximal(
                    d["masa"], d["inercia"], d, i, filtrados[prox][i], punto, f, m_dist)
                momentos[seg] = m_prox  # NaN se propaga hacia arriba
                # Tercera ley: lo proximal de este segmento actúa con
                # signo contrario sobre el siguiente.
                f, m_dist = (-f_prox[0], -f_prox[1]), -m_prox
                punto = filtrados[prox][i]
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
        # Momento de soporte (Winter §11.1, p. 282): extensión total de la
        # pierna. Con + antihorario y frente a la derecha: Ms = Mk - Ma - Mh.
        soporte = (momentos.get("pierna", math.nan) - momentos.get("pie", math.nan)
                   - momentos.get("muslo", math.nan))
        filas.append({
            "frame": fr, "tiempo_s": round(tiempos[fr], 4),
            "frs_x_n": _r(frs_x, 1), "frs_y_n": _r(frs_y, 1),
            "frs_y_pesos": (_r(frs_y / (args.masa * G), 3)
                            if not math.isnan(frs_y) else ""),
            "momento_tobillo_nm": _r(momentos.get("pie")),
            "momento_rodilla_nm": _r(momentos.get("pierna")),
            "momento_cadera_nm": _r(momentos.get("muslo")),
            "momento_soporte_nm": _r(soporte),
            "cop_x_m": _r(cop - filtrados[tobillo][i][0], 4),
            "cop_usado_x_m": _r(cop_usado - filtrados[tobillo][i][0], 4),
            "potencia_tobillo_w": _r(pot("pie")),
            "potencia_rodilla_w": _r(pot("pierna")),
            "potencia_cadera_w": _r(pot("muslo")),
            "estimado": 1,
            "filtro": "winter_2o_orden_doble_pasada",
            "corte_hz": round(corte, 2),
            "apoyo": args.apoyo,
            "supuesto_reparto": ("mitad_por_pie" if args.apoyo == "simetrico" else ""),
            "carga_kg": args.carga_kg,
            "carga_en": args.carga_en if args.carga_kg else "",
            "masa_total_kg": masa_total,
            "masa_com_fraccion": round(masa_com, 4),
        })
    with open(args.salida, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(filas[0]))
        w.writeheader(); w.writerows(filas)
    print(f"{len(filas)} cuadros -> {args.salida} (estimado; "
          f"Butterworth 4.º sin desfase, corte {corte:.2f} Hz, "
          f"apoyo {args.apoyo}, carga {args.carga_kg} kg, "
          f"masa total {masa_total} kg; supuestos en glosario)")
    if not math.isnan(ruido_mm):
        print(f"ruido de medida (rms, análisis de residuos): {ruido_mm:.1f} mm")
    if fuera_cop:
        print(f"aviso: el centro de presión sale del pie en {fuera_cop} de {len(filas)} "
              "cuadros; revisa carga, escala o que la cámara esté fija", file=sys.stderr)


def _r(v, decimales=2):
    return round(v, decimales) if v is not None and not math.isnan(v) else ""


if __name__ == "__main__":
    main()
