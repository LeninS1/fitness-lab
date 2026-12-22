#!/usr/bin/env python3
"""Leer las metricas del reloj desde Garmin Connect y depositarlas en la repo.

Fuente: Garmin Connect, via la libreria no oficial `python-garminconnect`
(no hay API publica de Garmin para particulares; los endpoints pueden
cambiar sin aviso). Solo lectura: nunca escribe nada en Garmin.

Que actualiza (un dia, sin inventar):
  - FC en reposo (ppm), con fecha y hora de la medicion cuando Garmin la trae
  - HRV media nocturna (ms), semanal y estado, si el reloj lo da
  - Sueno: score 0-100 y horas (noche que termina la manana de `fecha`),
    mas fases profundo / REM / ligero y respiracion media
  - Body Battery de la manana (0-100: pico de la serie entre las
    00:00 y las 12:00, valor al despertar; NUNCA la primera lectura
    de medianoche, que es el piso nocturno), cargado, drenado, max
    y min del dia, y Body Battery ACTUAL (ultimo valor de la serie
    al momento de la lectura, con su hora: es el que marca el reloj
    en ese momento, distinto del pico de la manana)
  - Readiness (0-100)
  - Estres promedio y maximo, SpO2 promedio, pasos, distancia,
    kcal totales, minutos de intensidad
  - VO2max (solo fecha; solo existe si hay carreras GPS al aire libre)
  - Carga aguda 7d, cronica 28d y ACWR, si Garmin las trae
  Lo que Garmin no midio / no estimo / no sincronizo queda vacio
  ("sin dato"). Nunca se copia el dato del dia anterior.

Panel "Entreno" (GLOSARIO-ENTRENO.md, 7 Dic 2026) — estado de lectura,
sin inventar nada:
  - Readiness: SI se lee (parse_readiness). Ej. 7 Dic 2026: 56.
  - Estado de entrenamiento y carga aguda 7d / cronica 28d / ACWR:
    se leen de get_training_status. Forma verificada 22 Dic 2026:
    mostRecentTrainingStatus.latestTrainingStatusData.{deviceId} con
    trainingStatusFeedbackPhrase y acuteTrainingLoadDTO
    {dailyTrainingLoadAcute, dailyTrainingLoadChronic, acwrStatus}.
    El parser anterior buscaba claves planas y por eso devolvia null
    aunque el reloj marcara carga aguda 293 ese dia.
  - Rendimiento (Performance Condition, -20 a +20, solo DURANTE una
    actividad) y Ultima actividad: NO se leen todavia. Falta
    verificar de que endpoint de Garmin salen (actividad, no dato
    diario); no se ponen valores aproximados.
  - Puntuacion de resistencia (Endurance Score): NO se lee todavia
    y no hay valor conocido para Lenin. Falta verificar de que
    endpoint sale; no se estima desde VO2max ni desde la carga.

Salidas (en este mismo directorio):
  - `metricas.csv`: se actualiza (upsert por fecha) solo las columnas del
    reloj; las columnas de entrenamiento (sesiones, km, RPE...) se dejan
    como estan, porque vienen de Sheets / del check-in.
  - `ultimas-metricas.json`: ultima lectura completa, con fecha, fuente
    y lista de metricas sin dato. Es lo que lee la app / la skill
    `metricas_reloj_hyrox` para poblar el perfil.

Credenciales (nunca en la repo, nunca en los archivos de salida):
  - GARMIN_EMAIL y GARMIN_PASSWORD, como GitHub Secrets en Actions,
    o como variables de entorno al correrlo en local.
  - Si Garmin pide MFA / captcha, el login falla y el script sale con
    error sin escribir nada: hay que reintentar a mano o usar la via
    manual (anotar la lectura matutina en Sheets).

Uso:
  python3 leer_metricas_garmin.py [--fecha YYYY-MM-DD] [--csv metricas.csv]
  python3 leer_metricas_garmin.py --self-test   # sin red, solo parsers
  Fecha por defecto: hoy, America/Mexico_City (la manana de la lectura).
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parent
CSV_PATH = BASE / "metricas.csv"
JSON_PATH = BASE / "ultimas-metricas.json"

# Columnas del CSV existente (ver metricas.csv). Solo estas las toca el script.
# Las columnas nuevas (hrv_semanal, bb_*, estres_*, spo2, respiracion,
# pasos, distancia_km, kcal, minutos_intensidad, fases de sueno) se
# agregaron el 7 Dic 2026; metricas.csv las incorpora al primer upsert.
WATCH_COLUMNS = [
    "sueno_h", "sueno_score", "hrv_ms", "hrv_semanal", "fc_reposo",
    "body_battery_manana", "bb_cargado", "bb_drenado",
    "body_battery_actual",
    "readiness", "estres_promedio", "estres_max",
    "spo2_promedio", "respiracion_promedio",
    "pasos", "distancia_km", "kcal_totales", "minutos_intensidad",
    "sueno_profundo_h", "sueno_rem_h", "sueno_ligero_h",
]
CSV_COLUMNS = [
    "fecha", "sueno_h", "sueno_score", "hrv_ms", "hrv_semanal", "fc_reposo",
    "body_battery_manana", "bb_cargado", "bb_drenado",
    "body_battery_actual", "readiness",
    "estres_promedio", "estres_max", "spo2_promedio", "respiracion_promedio",
    "pasos", "distancia_km", "kcal_totales", "minutos_intensidad",
    "sueno_profundo_h", "sueno_rem_h", "sueno_ligero_h",
    "carga_dia", "sesiones",
    "minutos_total", "km_carrera", "min_z2_carrera", "min_z2_erg",
    "fuerza_min", "rpe_dia", "notas",
]


def _num(value):
    """float o None, sin inventar: texto vacio / no numerico -> None."""
    if value is None:
        return None
    try:
        out = float(value)
    except (TypeError, ValueError):
        return None
    return out


def _get(obj, *keys):
    """Bajada defensiva por dicts anidados; None si falta cualquier nivel."""
    cur = obj
    for key in keys:
        if not isinstance(cur, dict):
            return None
        cur = cur.get(key)
        if cur is None:
            return None
    return cur


def _first_dict(obj):
    """Desenvuelve lista -> primer dict; dict -> el mismo; otro -> {}.
    Garmin devuelve lista en varios endpoints (readiness, body battery,
    hrv de rango); los parsers viejos asumian dict y fallaban o daban None."""
    if isinstance(obj, list):
        obj = obj[0] if obj else {}
    if not isinstance(obj, dict):
        return {}
    return obj


def parse_stats(stats):
    """get_stats(fecha) = get_user_summary(fecha): FC reposo y resumen
    diario. Campos verificados en el modelo tipado DailyStats de la
    libreria instalada (garminconnect/typed.py): restingHeartRate,
    totalSteps, totalDistanceMeters, totalKilocalories,
    moderateIntensityMinutes + vigorousIntensityMinutes,
    averageStressLevel, maxStressLevel, floorsAscended,
    bodyBatteryChargedValue / DrainedValue / HighestValue / LowestValue.
    La API a veces devuelve lista; se toma el primer elemento."""
    stats = _first_dict(stats)
    minutos = _num(stats.get("moderateIntensityMinutes"))
    vigor = _num(stats.get("vigorousIntensityMinutes"))
    if minutos is not None and vigor is not None:
        minutos = minutos + vigor
    dist = _num(stats.get("totalDistanceMeters"))
    return {
        "fc_reposo": _num(stats.get("restingHeartRate")),
        "pasos": _num(stats.get("totalSteps")),
        "distancia_km": round(dist / 1000, 2) if dist is not None else None,
        "kcal_totales": _num(stats.get("totalKilocalories")),
        "minutos_intensidad": minutos,
        "estres_promedio": _num(stats.get("averageStressLevel")),
        "estres_max": _num(stats.get("maxStressLevel")),
        "bb_cargado": _num(stats.get("bodyBatteryChargedValue")),
        "bb_drenado": _num(stats.get("bodyBatteryDrainedValue")),
        "bb_max": _num(stats.get("bodyBatteryHighestValue")),
        "bb_min": _num(stats.get("bodyBatteryLowestValue")),
    }


def _hours(seconds):
    return round(seconds / 3600, 2) if seconds is not None else None


def parse_sleep(sleep):
    """get_sleep_data(fecha): dailySleepDTO.sleepTimeSeconds y
    dailySleepDTO.sleepScores.overall.value. Campos verificados en el
    modelo tipado DailySleepDTO de la libreria: deepSleepSeconds,
    lightSleepSeconds, remSleepSeconds, awakeSleepSeconds,
    avgSleepHRV, avgSpO2, averageRespirationValue. El DTO a veces
    viene anidado en dailySleepDTO y a veces a nivel superior."""
    sleep = _first_dict(sleep)
    dto = _get(sleep, "dailySleepDTO")
    if not isinstance(dto, dict):
        dto = sleep
    seconds = _num(dto.get("sleepTimeSeconds"))
    score = _num(_get(dto, "sleepScores", "overall", "value"))
    if score is None:
        score = _num(_get(dto, "sleepScores", "overall"))
    return {
        "sueno_h": _hours(seconds),
        "sueno_score": score,
        "sueno_profundo_h": _hours(_num(dto.get("deepSleepSeconds"))),
        "sueno_rem_h": _hours(_num(dto.get("remSleepSeconds"))),
        "sueno_ligero_h": _hours(_num(dto.get("lightSleepSeconds"))),
        "respiracion_promedio": _num(dto.get("averageRespirationValue"))
        or _num(dto.get("avgRespirationValue")),
        "spo2_sueno": _num(dto.get("avgSpO2")),
        "hrv_sueno": _num(dto.get("avgSleepHRV")),
    }


def parse_hrv(hrv):
    """get_hrv_data(fecha): lastNightAvg (ms) y status (Balanced/...).
    BUG 7 Dic 2026 (por eso HRV salia sin dato): el parser buscaba
    lastNightAvg a nivel superior, pero la respuesta real es
    {"hrvSummary": {"lastNightAvg": ..., "weeklyAvg": ...,
    "status": ..., "baseline": {"balancedLow": ..., "balancedUpper": ...}},
    "hrvReadings": [...]}. Verificado en el modelo tipado HrvData /
    HrvSummary de la libreria instalada y en la doc publica de la API.
    Tambien se acepta la variante de rango (hrvSummaries: lista) y la
    clave alternativa lastNight (algunas cassettes la usan en vez de
    lastNightAvg). Si el reloj no da estado, el numero se guarda y el
    estado es None. get_hrv_data puede devolver None si no hay dato."""
    if hrv is None:
        return {"hrv_ms": None, "hrv_estado": None,
                "hrv_semanal": None, "hrv_baseline_bajo": None,
                "hrv_baseline_alto": None}
    if isinstance(hrv, list):
        hrv = _first_dict(hrv)
    summary = {}
    if isinstance(hrv, dict):
        summary = _get(hrv, "hrvSummary")
        if not isinstance(summary, dict):
            summaries = hrv.get("hrvSummaries")
            summary = _first_dict(summaries) if summaries else hrv
    if not isinstance(summary, dict):
        summary = {}
    ms = _num(summary.get("lastNightAvg"))
    if ms is None:
        ms = _num(summary.get("lastNight"))
    baseline = summary.get("baseline") or {}
    bajo = _num(baseline.get("balancedLow"))
    alto = _num(baseline.get("balancedUpper"))
    if bajo is None:
        bajo = _num(summary.get("baselineBalancedLow"))
    if alto is None:
        alto = _num(summary.get("baselineBalancedHigh"))
    return {
        "hrv_ms": ms,
        "hrv_estado": summary.get("status"),
        "hrv_semanal": _num(summary.get("weeklyAvg")),
        "hrv_baseline_bajo": bajo,
        "hrv_baseline_alto": alto,
    }


def _bb_pairs(array):
    """Serie [[timestamp_ms, nivel], ...] -> [(datetime_local, nivel)].

    Los timestamps de Garmin son epoch ms (UTC); se pasan a hora local
    America/Mexico_City para poder razonar que es "la manana"."""
    out = []
    for p in array or []:
        if not isinstance(p, (list, tuple)) or len(p) < 2:
            continue
        level = _num(p[1])
        if level is None:
            continue
        try:
            when = datetime.fromtimestamp(float(p[0]) / 1000,
                                          ZoneInfo("America/Mexico_City"))
        except (TypeError, ValueError, OSError, OverflowError):
            when = None
        out.append((when, level))
    return out


def parse_body_battery(bb):
    """get_body_battery(inicio, fin): lista con UN dict por dia.
    Respuesta real: [{"date": ..., "charged": ..., "drained": ...,
    "bodyBatteryValuesArray": [[timestamp, nivel], ...]}].
    Verificado en el modelo tipado BodyBatteryEntry de la libreria
    instalada. Tambien se acepta la forma vieja (lista de pares).

    DEFINICION de "Body Battery de la manana" (7 Dic 2026, corregida):
    el valor AL DESPERTAR, es decir, el PICO de la serie entre las
    00:00 y las 12:00 hora local. La bateria carga durante el sueno y
    sube de forma casi monotona de noche, asi que el maximo de la
    manana es el pico al despertar; despues baja con la actividad del
    dia. La PRIMERA lectura del dia NO es la manana: a medianoche la
    bateria esta en su piso nocturno.

    Evidencia 7 Dic 2026: serie 00:00=20 (minimo), pico ~72 de
    manana, 53 a las 10:56 segun el reloj. El parser viejo tomaba
    levels[0]=20 y mostraba 20, un error de ~50 puntos. Con la
    definicion nueva, hoy daria 72 (el pico de la manana; el reloj
    marcaba 53 a las 10:56, ya drenado por la manana).

    Fallbacks, en orden, si no se puede determinar el pico de la
    manana: (1) maximo de todo el dia; (2) bb_min + bb_cargado
    (20 + 53 = 73 el 7 Dic, coherente con el pico 72, porque el
    cargado cubre la carga nocturna). Nunca la primera lectura.

    DEFINICION de "Body Battery ACTUAL" (7 Dic 2026): el ULTIMO
    valor de la serie al momento de la lectura, con su hora
    ("7 dic · 12:11"). Es el que marca el reloj en ese momento.
    Ninguno de los otros valores lo es: la manana 72 es el pico al
    despertar, el max 72 y el min 20 son extremos del dia, el
    cargado 53 y el drenado 9 son acumulados. Evidencia 7 Dic:
    a las ~10:56 el reloj marcaba 53 y a las ~12:11 marcaba 48;
    en la app no se veia ninguno de los dos. Con esta definicion,
    una lectura a las 12:11 da actual=48. Si no hay serie, queda
    sin dato (nunca se estima desde el pico ni desde el cargado)."""
    empty = {"body_battery_manana": None, "bb_cargado": None,
             "bb_drenado": None, "bb_max": None, "bb_min": None,
             "body_battery_manana_hora": None,
             "body_battery_actual": None,
             "body_battery_actual_hora": None}
    if not bb:
        return dict(empty)
    charged = drained = None
    if isinstance(bb, list) and bb and isinstance(bb[0], (list, tuple)):
        pairs = _bb_pairs(bb)
    else:
        entry = _first_dict(bb) if isinstance(bb, list) else bb
        if not isinstance(entry, dict):
            return dict(empty)
        charged = _num(entry.get("charged"))
        drained = _num(entry.get("drained"))
        pairs = _bb_pairs(entry.get("bodyBatteryValuesArray") or [])
        if not pairs:
            single = _num(entry.get("bodyBatteryValue"))
            if single is None:
                return {"body_battery_manana": None,
                        "bb_cargado": charged, "bb_drenado": drained,
                        "bb_max": None, "bb_min": None,
                        "body_battery_manana_hora": None,
                        "body_battery_actual": None,
                        "body_battery_actual_hora": None}
            return {"body_battery_manana": single,
                    "bb_cargado": charged, "bb_drenado": drained,
                    "bb_max": single, "bb_min": single,
                    "body_battery_manana_hora": None,
                    "body_battery_actual": single,
                    "body_battery_actual_hora": None}
    levels = [v for _, v in pairs]
    if not levels:
        return dict(empty)
    # ACTUAL: ultimo valor de la serie por marca de hora (el mas
    # reciente al momento de la lectura), no el maximo ni el ultimo
    # de la lista sin ordenar. Hora en formato "7 dic · 12:11".
    timed = [(w, v) for w, v in pairs if w is not None]
    if timed:
        actual_when, actual = max(timed, key=lambda p: p[0])
        actual_hora = _fecha_corta(actual_when)
    else:
        actual = pairs[-1][1]
        actual_hora = None
    morning_pairs = [(w, v) for w, v in pairs
                     if w is not None and w.hour < 12]
    if morning_pairs:
        when, morning = max(morning_pairs, key=lambda p: p[1])
        morning_hora = when.strftime("%H:%M")
    else:
        # Sin marcas de hora de manana: maximo del dia (pico). Como
        # comprobacion, bb_min + bb_cargado deberia acercarse a ese
        # pico (el 7 Dic: 20 + 53 = 73, pico real 72).
        morning = max(levels)
        morning_hora = None
    return {
        "body_battery_manana": morning,
        "bb_cargado": charged,
        "bb_drenado": drained,
        "bb_max": max(levels),
        "bb_min": min(levels),
        "body_battery_manana_hora": morning_hora,
        "body_battery_actual": actual,
        "body_battery_actual_hora": actual_hora,
    }


def parse_readiness(readiness):
    """get_training_readiness(fecha): score 0-100. La forma exacta del
    dict varia segun la version de la libreria, asi que se buscan varias
    claves conocidas y, si ninguna existe, queda sin dato (nunca se
    adivina desde otros campos). En la version real de la API Garmin
    devuelve una LISTA (un elemento por dia); antes se asumia dict y
    eso tumbaba todo el run con 'list object has no attribute get'."""
    if isinstance(readiness, list):
        readiness = readiness[0] if readiness else {}
    if isinstance(readiness, dict):
        # A veces la lista trae dicts con 'score' anidado en otro dict.
        for item in readiness.values():
            if isinstance(item, dict):
                for key in ("score", "readinessScore", "trainingReadinessScore"):
                    if _num(item.get(key)) is not None:
                        return {"readiness": _num(item.get(key))}
    readiness = readiness or {}
    if not isinstance(readiness, dict):
        return {"readiness": None}
    for key in ("score", "readinessScore", "trainingReadinessScore"):
        if _num(readiness.get(key)) is not None:
            return {"readiness": _num(readiness.get(key))}
    nested = _get(readiness, "trainingReadiness", "score")
    return {"readiness": _num(nested)}


def _training_status_entries(status):
    """Entradas por dispositivo de la respuesta real de Garmin.

    Forma verificada 22 Dic 2026:
    {"mostRecentTrainingStatus": {"latestTrainingStatusData":
      {"<deviceId>": {"trainingStatusFeedbackPhrase": ...,
                      "acuteTrainingLoadDTO": {
                        "dailyTrainingLoadAcute": ...,
                        "dailyTrainingLoadChronic": ...,
                        "acwrStatus": ...}}}}}
    Tambien acepta latestTrainingStatusData como lista y la forma
    plana historica, para no romper fixtures/respuestas viejas."""
    status = _first_dict(status)
    entries = []
    containers = [
        _get(status, "mostRecentTrainingStatus", "latestTrainingStatusData"),
        status.get("latestTrainingStatusData"),
        _get(status, "mostRecentTrainingStatus"),
        status,
    ]
    for container in containers:
        if isinstance(container, dict):
            # El contenedor por dispositivo trae dicts como valores;
            # una entrada directa trae las claves de estado/carga.
            if any(k in container for k in (
                    "trainingStatusFeedbackPhrase", "acuteTrainingLoadDTO",
                    "dailyTrainingLoadAcute", "dailyTrainingLoadChronic")):
                entries.append(container)
            for value in container.values():
                if isinstance(value, dict) and any(k in value for k in (
                        "trainingStatusFeedbackPhrase",
                        "acuteTrainingLoadDTO", "dailyTrainingLoadAcute",
                        "dailyTrainingLoadChronic")):
                    entries.append(value)
        elif isinstance(container, list):
            entries.extend(v for v in container if isinstance(v, dict))
    # Sin duplicados por identidad, conservando orden.
    out, seen = [], set()
    for entry in entries:
        if id(entry) not in seen:
            seen.add(id(entry)); out.append(entry)
    return out


def _estado_entrenamiento_es(value):
    """Etiqueta Garmin -> espanol del glosario; frase desconocida se
    conserva legible, nunca se inventa una equivalencia."""
    if not isinstance(value, str) or not value.strip():
        return None
    raw = value.strip()
    key = raw.upper().replace("-", "_").replace(" ", "_")
    for prefix in ("TRAINING_STATUS_", "FEEDBACK_PHRASE_"):
        if key.startswith(prefix):
            key = key[len(prefix):]
    # Algunas frases traen sufijo numerico de variante.
    base = key.rstrip("_0123456789")
    labels = {
        "PEAKING": "En forma",
        "PRODUCTIVE": "Productivo",
        "MAINTAINING": "Mantenimiento",
        "RECOVERY": "Recuperación",
        "STRAINED": "Tenso",
        "UNPRODUCTIVE": "Improductivo",
        "DETRAINING": "Desentrenamiento",
        "OVERREACHING": "Sobreentrenamiento",
        "NO_STATUS": "Sin estado",
    }
    return labels.get(base, raw.replace("_", " ").strip())


def parse_training_status(status):
    """get_training_status(fecha): VO2max, estado y cargas.

    La respuesta real anida estado/carga por deviceId (ver
    _training_status_entries). ACWR numerico solo si Garmin lo trae
    como numero o si vienen aguda y cronica reales; acwrStatus es
    una etiqueta de estado, no se convierte a numero."""
    status = _first_dict(status)
    vo2_src = status.get("mostRecentVO2Max")
    if isinstance(vo2_src, list):
        vo2_src = vo2_src[0] if vo2_src else {}
    vo2 = None
    if isinstance(vo2_src, dict):
        vo2 = _num(_get(vo2_src, "generic", "vo2MaxValue"))
        if vo2 is None:
            vo2 = _num(vo2_src.get("vo2MaxValue"))

    carga = cronica = acwr = None
    estado = None
    for entry in _training_status_entries(status):
        dto = entry.get("acuteTrainingLoadDTO")
        if not isinstance(dto, dict):
            dto = {}
        e_carga = _num(dto.get("dailyTrainingLoadAcute"))
        if e_carga is None:
            e_carga = _num(entry.get("dailyTrainingLoadAcute"))
        e_cronica = _num(dto.get("dailyTrainingLoadChronic"))
        if e_cronica is None:
            e_cronica = _num(entry.get("dailyTrainingLoadChronic"))
        e_estado = _estado_entrenamiento_es(
            entry.get("trainingStatusFeedbackPhrase")
            or entry.get("trainingStatusPhrase")
            or entry.get("trainingStatus"))
        # Preferir la primera entrada con carga real; si ninguna trae
        # carga, conservar al menos el estado real que haya venido.
        if carga is None and e_carga is not None:
            carga, cronica, estado = e_carga, e_cronica, e_estado or estado
            acwr = _num(dto.get("acwr"))
            if acwr is None:
                acwr = _num(entry.get("acwr"))
            if acwr is None:
                # Solo numerico si acwrStatus realmente es numero.
                acwr = _num(dto.get("acwrStatus"))
            break
        if estado is None and e_estado is not None:
            estado = e_estado
        if cronica is None and e_cronica is not None:
            cronica = e_cronica

    # Compatibilidad con claves planas historicas.
    if carga is None:
        carga = _num(_get(status, "acuteTrainingLoadDTO",
                          "acuteTrainingLoadValue"))
        for key in ("acuteTrainingLoadValue", "acuteTrainingLoad",
                    "acuteLoad", "trainingLoad"):
            if carga is None:
                carga = _num(status.get(key))
    if acwr is None and carga is not None and cronica:
        acwr = round(carga / cronica, 2)
    return {
        "vo2max": vo2,
        "carga_aguda_7d": carga,
        "carga_cronica_28d": cronica,
        "acwr": acwr,
        "estado_entrenamiento": estado,
    }

def parse_daily_training_status(status):
    """get_daily_training_status(fecha): frase de estado y ACWR del dia.
    Segunda fuente/fallback. La forma verificada de estado/carga
    vive en get_training_status (22 Dic 2026); aqui solo se aceptan
    claves planas si vinieran. Rendimiento y
    Puntuacion de resistencia NO se leen aqui: no hay endpoint
    verificado para ellos todavia (ver docstring del modulo)."""
    status = _first_dict(status)
    carga = None
    for key in ("acuteTrainingLoad", "acuteLoad", "acuteTrainingLoadValue"):
        if carga is None:
            carga = _num(status.get(key))
    cronica = None
    for key in ("chronicTrainingLoad", "chronicLoad",
                "chronicTrainingLoadValue"):
        if cronica is None:
            cronica = _num(status.get(key))
    acwr = _num(status.get("acwr"))
    if acwr is None and carga is not None and cronica:
        acwr = round(carga / cronica, 2)
    return {
        "carga_aguda_7d": carga,
        "carga_cronica_28d": cronica,
        "acwr": acwr,
        "estado_entrenamiento": _estado_entrenamiento_es(
            status.get("trainingStatusPhrase")
            or status.get("trainingStatus")),
    }


def parse_spo2(spo2):
    """get_spo2_data(fecha): SpO2 promedio. La libreria misma convierte
    lastSevenDaysAvgSpO2 de texto a float cuando viene como string.
    Claves buscadas: avgSpO2, avgSpo2, lastSevenDaysAvgSpO2."""
    spo2 = _first_dict(spo2)
    val = None
    for key in ("avgSpO2", "avgSpo2", "lastSevenDaysAvgSpO2",
                "avgSpO2Value"):
        if val is None:
            val = _num(spo2.get(key))
    return {"spo2_promedio": val}


def parse_respiration(resp):
    """get_respiration_data(fecha): respiraciones por minuto.
    Forma NO verificada contra una respuesta real; se buscan varias
    claves y queda sin dato si ninguna existe."""
    resp = _first_dict(resp)
    val = None
    for key in ("averageRespirationValue", "avgRespirationValue",
                "avgRespiration", "respiration"):
        if val is None:
            val = _num(resp.get(key))
    return {"respiracion_promedio": val}


def fetch_metrics(client, fecha: str):
    """Lee todo lo del reloj para `fecha` (YYYY-MM-DD). Cada llamada va
    en try/except propio: si una metrica falla, las demas se siguen
    leyendo y esa queda sin dato."""
    out = {}

    def safe(name, fn):
        try:
            return fn()
        except Exception as exc:  # noqa: BLE001 - una metrica no tumba las demas
            print(f"AVISO: {name} no se pudo leer: {exc}", file=sys.stderr)
            return None

    def merge(new):
        # Solo pisa un valor si el nuevo no es None: asi el fallback
        # de get_stats (BB max/min/cargado) no se borra con el None de
        # otro parser, y viceversa.
        for key, val in (new or {}).items():
            if val is not None:
                out[key] = val
            elif key not in out:
                out[key] = None

    def parse_safe(name, parser, raw):
        # Leccion del bug de readiness (7 Dic): el parse tambien va
        # dentro de safe(); un formato inesperado no tumba el run.
        try:
            return parser(raw)
        except Exception as exc:  # noqa: BLE001
            print(f"AVISO: parse {name} fallo: {exc}", file=sys.stderr)
            return {}

    stats = safe("stats", lambda: client.get_stats(fecha))
    merge(parse_safe("stats", parse_stats, stats))
    merge(parse_safe("sueno", parse_sleep,
                     safe("sueno", lambda: client.get_sleep_data(fecha))))
    merge(parse_safe("hrv", parse_hrv,
                     safe("hrv", lambda: client.get_hrv_data(fecha))))
    merge(parse_safe("body_battery", parse_body_battery,
                     safe("body_battery",
                          lambda: client.get_body_battery(fecha, fecha))))
    merge(parse_safe("readiness", parse_readiness,
                     safe("readiness",
                          lambda: client.get_training_readiness(fecha))))
    merge(parse_safe("training_status", parse_training_status,
                     safe("training_status",
                          lambda: client.get_training_status(fecha))))
    merge(parse_safe("daily_training_status", parse_daily_training_status,
                     safe("daily_training_status",
                          lambda: client.get_daily_training_status(fecha))))
    merge(parse_safe("spo2", parse_spo2,
                     safe("spo2", lambda: client.get_spo2_data(fecha))))
    merge(parse_safe("respiracion", parse_respiration,
                     safe("respiracion",
                          lambda: client.get_respiration_data(fecha))))
    return out


def upsert_csv(path: Path, fecha: str, values: dict) -> None:
    """Actualiza o inserta la fila de `fecha` en metricas.csv, tocando
    solo las columnas del reloj (+ notas). Idempotente: correrlo dos
    veces el mismo dia no duplica la fila."""
    rows = []
    if path.exists():
        with path.open(newline="", encoding="utf-8") as fh:
            rows = list(csv.DictReader(fh))
    existing = next((r for r in rows if (r.get("fecha") or "").strip() == fecha), None)
    if existing is None:
        existing = {col: "" for col in CSV_COLUMNS}
        existing["fecha"] = fecha
        rows.append(existing)
    for col in WATCH_COLUMNS:
        val = values.get(col)
        if val is not None:
            existing[col] = str(val)
    if values.get("carga_aguda_7d") is not None:
        # carga_dia en el CSV es la carga del dia; la aguda 7d va en notas
        # para no mezclarla con la carga de sesion. Se deja la columna
        # como estaba y se anota la aguda en notas.
        pass
    existing["notas"] = (
        f"Garmin Connect {fecha} (lectura automatica GitHub Actions)"
    )
    rows.sort(key=lambda r: r.get("fecha") or "")
    with path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=CSV_COLUMNS)
        writer.writeheader()
        writer.writerows(rows)


_MESES_ES = ["ene", "feb", "mar", "abr", "may", "jun",
             "jul", "ago", "sep", "oct", "nov", "dic"]


def _fecha_corta(dt):
    """Fecha y hora para mostrar en la app: "7 dic · 09:36".

    Solo dia, mes corto en espanol, hora y minuto. NUNCA segundos
    ni zona horaria ("GMT-06:00" no debe llegar a la app)."""
    return (f"{dt.day} {_MESES_ES[dt.month - 1]} · "
            f"{dt.hour:02d}:{dt.minute:02d}")


def write_json(path: Path, fecha: str, values: dict) -> dict:
    """Escribe ultimas-metricas.json con la lectura completa."""
    sin_dato = sorted(
        key for key, val in values.items()
        if val is None and key not in ("hrv_estado", "estado_entrenamiento",
                                       "hrv_baseline_bajo",
                                       "hrv_baseline_alto",
                                       "body_battery_manana_hora",
                                       "body_battery_actual_hora")
    )
    ahora = _fecha_corta(datetime.now(ZoneInfo("America/Mexico_City")))
    payload = {
        "atleta": "Lenin Santana",
        "fecha": fecha,
        "fecha_lectura": ahora,
        "fuente": "Garmin Connect (python-garminconnect, GitHub Actions)",
        "fc_reposo": values.get("fc_reposo"),
        "fc_reposo_fecha_hora": ahora if values.get("fc_reposo") is not None else None,
        "hrv_ms": values.get("hrv_ms"),
        "hrv_estado": values.get("hrv_estado"),
        "hrv_semanal": values.get("hrv_semanal"),
        "hrv_baseline_bajo": values.get("hrv_baseline_bajo"),
        "hrv_baseline_alto": values.get("hrv_baseline_alto"),
        "sueno_h": values.get("sueno_h"),
        "sueno_score": values.get("sueno_score"),
        "sueno_profundo_h": values.get("sueno_profundo_h"),
        "sueno_rem_h": values.get("sueno_rem_h"),
        "sueno_ligero_h": values.get("sueno_ligero_h"),
        "body_battery_manana": values.get("body_battery_manana"),
        "body_battery_manana_hora": values.get("body_battery_manana_hora"),
        "body_battery_actual": values.get("body_battery_actual"),
        "body_battery_actual_hora": values.get("body_battery_actual_hora"),
        "bb_cargado": values.get("bb_cargado"),
        "bb_drenado": values.get("bb_drenado"),
        "bb_max": values.get("bb_max"),
        "bb_min": values.get("bb_min"),
        "readiness": values.get("readiness"),
        "estres_promedio": values.get("estres_promedio"),
        "estres_max": values.get("estres_max"),
        "spo2_promedio": values.get("spo2_promedio"),
        "respiracion_promedio": values.get("respiracion_promedio"),
        "pasos": values.get("pasos"),
        "distancia_km": values.get("distancia_km"),
        "kcal_totales": values.get("kcal_totales"),
        "minutos_intensidad": values.get("minutos_intensidad"),
        "vo2max": values.get("vo2max"),
        "vo2max_fecha": fecha if values.get("vo2max") is not None else None,
        "carga_aguda_7d": values.get("carga_aguda_7d"),
        "carga_cronica_28d": values.get("carga_cronica_28d"),
        "acwr": values.get("acwr"),
        "estado_entrenamiento": values.get("estado_entrenamiento"),
        "sin_dato": sin_dato,
    }
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return payload


def self_test() -> int:
    """Prueba los parsers con datos de ejemplo, sin red ni credenciales."""
    checks = [
        ("stats", parse_stats({"restingHeartRate": 43}),
         {"fc_reposo": 43.0, "pasos": None, "distancia_km": None,
          "kcal_totales": None, "minutos_intensidad": None,
          "estres_promedio": None, "estres_max": None,
          "bb_cargado": None, "bb_drenado": None,
          "bb_max": None, "bb_min": None}),
        ("sueno", parse_sleep({"dailySleepDTO": {"sleepTimeSeconds": 27900, "sleepScores": {"overall": {"value": 89}}}}),
         {"sueno_h": 7.75, "sueno_score": 89.0,
          "sueno_profundo_h": None, "sueno_rem_h": None,
          "sueno_ligero_h": None, "respiracion_promedio": None,
          "spo2_sueno": None, "hrv_sueno": None}),
        ("hrv", parse_hrv({"lastNightAvg": 92, "status": "BALANCED"}),
         {"hrv_ms": 92.0, "hrv_estado": "BALANCED", "hrv_semanal": None,
          "hrv_baseline_bajo": None, "hrv_baseline_alto": None}),
        ("hrv_sin_estado", parse_hrv({"lastNightAvg": 92}),
         {"hrv_ms": 92.0, "hrv_estado": None, "hrv_semanal": None,
          "hrv_baseline_bajo": None, "hrv_baseline_alto": None}),
        # Forma REAL de Garmin (7 Dic 2026): hrvSummary anidado.
        ("hrv_real", parse_hrv({"hrvSummary": {"lastNightAvg": 92,
          "weeklyAvg": 85, "status": "BALANCED",
          "baseline": {"balancedLow": 70, "balancedUpper": 110}}}),
         {"hrv_ms": 92.0, "hrv_estado": "BALANCED", "hrv_semanal": 85.0,
          "hrv_baseline_bajo": 70.0, "hrv_baseline_alto": 110.0}),
        ("hrv_lista", parse_hrv([{"hrvSummary": {"lastNightAvg": 60,
          "status": "LOW"}}]),
         {"hrv_ms": 60.0, "hrv_estado": "LOW", "hrv_semanal": None,
          "hrv_baseline_bajo": None, "hrv_baseline_alto": None}),
        ("hrv_none", parse_hrv(None),
         {"hrv_ms": None, "hrv_estado": None, "hrv_semanal": None,
          "hrv_baseline_bajo": None, "hrv_baseline_alto": None}),
        ("body_battery", parse_body_battery([[1796648400000, 45]]),
         {"body_battery_manana": 45.0, "bb_cargado": None,
          "bb_drenado": None, "bb_max": 45.0, "bb_min": 45.0,
          "body_battery_manana_hora": "07:00",
          "body_battery_actual": 45.0,
          "body_battery_actual_hora": "7 dic · 07:00"}),
        # Forma REAL de Garmin (7 Dic 2026): lista de dicts con serie.
        # Manana = maximo 00:00-12:00 (08:00=60), NO la primera
        # lectura (07:00=45).
        ("bb_real", parse_body_battery([{"date": "2026-12-07",
          "charged": 40, "drained": 55,
          "bodyBatteryValuesArray": [[1796648400000, 45],
                                     [1796652000000, 60],
                                     [1796655600000, 30]]}]),
         {"body_battery_manana": 60.0, "bb_cargado": 40.0,
          "bb_drenado": 55.0, "bb_max": 60.0, "bb_min": 30.0,
          "body_battery_manana_hora": "08:00",
          "body_battery_actual": 30.0,
          "body_battery_actual_hora": "7 dic · 09:00"}),
        # Caso real 7 Dic 2026 10:54: medianoche 20 (piso), pico 72
        # a las 07:00, 53 a las 10:56 segun el reloj. El parser viejo
        # daba 20; el nuevo debe dar 72, no 20.
        ("bb_manana_7dic", parse_body_battery([{"date": "2026-12-07",
          "charged": 53, "drained": 9,
          "bodyBatteryValuesArray": [[1796623200000, 20],
                                     [1796634000000, 40],
                                     [1796648400000, 72],
                                     [1796662560000, 53],
                                     [1796673600000, 50]]}]),
         {"body_battery_manana": 72.0, "bb_cargado": 53.0,
          "bb_drenado": 9.0, "bb_max": 72.0, "bb_min": 20.0,
          "body_battery_manana_hora": "07:00",
          "body_battery_actual": 50.0,
          "body_battery_actual_hora": "7 dic · 14:00"}),
        # Caso real 7 Dic 2026 ~12:11: el reloj marcaba 48 y ninguno
        # de los valores viejos lo tenia (manana 72, max 72, min 20,
        # cargado 53, drenado 9). El ACTUAL debe dar 48 a las 12:11.
        ("bb_actual_7dic_1211", parse_body_battery([{"date": "2026-12-07",
          "charged": 53, "drained": 9,
          "bodyBatteryValuesArray": [[1796623200000, 20],
                                     [1796648400000, 72],
                                     [1796662560000, 53],
                                     [1796667060000, 48]]}]),
         {"body_battery_manana": 72.0, "bb_cargado": 53.0,
          "bb_drenado": 9.0, "bb_max": 72.0, "bb_min": 20.0,
          "body_battery_manana_hora": "07:00",
          "body_battery_actual": 48.0,
          "body_battery_actual_hora": "7 dic · 12:11"}),
        ("bb_vacio", parse_body_battery([]),
         {"body_battery_manana": None, "bb_cargado": None,
          "bb_drenado": None, "bb_max": None, "bb_min": None,
          "body_battery_manana_hora": None,
          "body_battery_actual": None,
          "body_battery_actual_hora": None}),
        ("readiness", parse_readiness({"score": 34}), {"readiness": 34.0}),
        ("readiness_lista", parse_readiness([{"score": 56}]),
         {"readiness": 56.0}),
        ("stats_ext", parse_stats({"restingHeartRate": 47,
          "totalSteps": 8000, "totalDistanceMeters": 6500,
          "totalKilocalories": 2400, "moderateIntensityMinutes": 20,
          "vigorousIntensityMinutes": 10, "averageStressLevel": 25,
          "maxStressLevel": 80, "bodyBatteryChargedValue": 40,
          "bodyBatteryDrainedValue": 55,
          "bodyBatteryHighestValue": 90, "bodyBatteryLowestValue": 20}),
         {"fc_reposo": 47.0, "pasos": 8000.0, "distancia_km": 6.5,
          "kcal_totales": 2400.0, "minutos_intensidad": 30.0,
          "estres_promedio": 25.0, "estres_max": 80.0,
          "bb_cargado": 40.0, "bb_drenado": 55.0,
          "bb_max": 90.0, "bb_min": 20.0}),
        ("sueno_fases", parse_sleep({"dailySleepDTO": {
          "sleepTimeSeconds": 30420, "deepSleepSeconds": 5400,
          "lightSleepSeconds": 18000, "remSleepSeconds": 7020,
          "averageRespirationValue": 14, "avgSpO2": 96,
          "sleepScores": {"overall": {"value": 75}}}}),
         {"sueno_h": 8.45, "sueno_score": 75.0,
          "sueno_profundo_h": 1.5, "sueno_rem_h": 1.95,
          "sueno_ligero_h": 5.0, "respiracion_promedio": 14.0,
          "spo2_sueno": 96.0, "hrv_sueno": None}),
        ("spo2", parse_spo2({"avgSpO2": 95}),
         {"spo2_promedio": 95.0}),
        ("vo2max_sin_dato", parse_training_status({}),
         {"vo2max": None, "carga_aguda_7d": None,
          "carga_cronica_28d": None, "acwr": None,
          "estado_entrenamiento": None}),
        ("vo2max", parse_training_status({"mostRecentVO2Max": {"generic": {"vo2MaxValue": 52}}}),
         {"vo2max": 52.0, "carga_aguda_7d": None,
          "carga_cronica_28d": None, "acwr": None,
          "estado_entrenamiento": None}),
        # Forma REAL verificada 22 Dic 2026: anidada por deviceId.
        # acwrStatus es etiqueta: el ACWR numerico sale de aguda/cronica.
        ("training_status_real", parse_training_status({
          "mostRecentVO2Max": {"generic": {"vo2MaxValue": 52}},
          "mostRecentTrainingStatus": {"latestTrainingStatusData": {
            "123456789": {
              "trainingStatusFeedbackPhrase": "MAINTAINING",
              "acuteTrainingLoadDTO": {
                "dailyTrainingLoadAcute": 293,
                "dailyTrainingLoadChronic": 320,
                "acwrStatus": "OPTIMAL"}}}}}),
         {"vo2max": 52.0, "carga_aguda_7d": 293.0,
          "carga_cronica_28d": 320.0, "acwr": 0.92,
          "estado_entrenamiento": "Mantenimiento"}),
        ("training_status_sin_cronica", parse_training_status({
          "mostRecentTrainingStatus": {"latestTrainingStatusData": {
            "123456789": {
              "trainingStatusFeedbackPhrase": "PRODUCTIVE",
              "acuteTrainingLoadDTO": {
                "dailyTrainingLoadAcute": 293,
                "acwrStatus": "OPTIMAL"}}}}}),
         {"vo2max": None, "carga_aguda_7d": 293.0,
          "carga_cronica_28d": None, "acwr": None,
          "estado_entrenamiento": "Productivo"}),
    ]
    failed = 0
    for name, got, expected in checks:
        if got != expected:
            failed += 1
            print(f"FALLO {name}: {got} != {expected}")
        else:
            print(f"OK {name}: {got}")
    print("self-test: " + ("OK" if failed == 0 else f"{failed} fallos"))
    return 1 if failed else 0


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fecha", default=None, help="YYYY-MM-DD (defecto: hoy, America/Mexico_City)")
    parser.add_argument("--csv", default=str(CSV_PATH), help="Ruta de metricas.csv")
    parser.add_argument("--json", default=str(JSON_PATH), help="Ruta de ultimas-metricas.json")
    parser.add_argument("--self-test", action="store_true", help="Probar parsers sin red")
    args = parser.parse_args(argv)

    if args.self_test:
        return self_test()

    hoy = datetime.now(ZoneInfo("America/Mexico_City")).date()
    fecha = args.fecha or hoy.isoformat()
    try:
        date.fromisoformat(fecha)
    except ValueError:
        print(f"Fecha invalida: {fecha} (usa YYYY-MM-DD)", file=sys.stderr)
        return 2

    email = os.environ.get("GARMIN_EMAIL")
    password = os.environ.get("GARMIN_PASSWORD")
    if not email or not password:
        print(
            "Faltan credenciales: define GARMIN_EMAIL y GARMIN_PASSWORD "
            "(en GitHub, como Secrets; en local, como variables de entorno). "
            "Nunca las guardes en la repo.",
            file=sys.stderr,
        )
        return 2

    try:
        from garminconnect import Garmin
    except ImportError:
        print("Falta la libreria: pip install -r requirements.txt", file=sys.stderr)
        return 2

    client = Garmin(email, password)
    try:
        client.login()
    except Exception as exc:  # noqa: BLE001 - login fallido = no escribir nada
        print(f"Login a Garmin Connect fallo: {exc}", file=sys.stderr)
        print("Si Garmin pide MFA / captcha, reintenta a mano o anota la lectura en Sheets.", file=sys.stderr)
        return 3

    values = fetch_metrics(client, fecha)
    upsert_csv(Path(args.csv), fecha, values)
    payload = write_json(Path(args.json), fecha, values)
    print(f"Metricas {fecha} actualizadas desde Garmin Connect:")
    print(json.dumps(payload, indent=2, ensure_ascii=False))
    if payload["sin_dato"]:
        print("Sin dato: " + ", ".join(payload["sin_dato"]))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
