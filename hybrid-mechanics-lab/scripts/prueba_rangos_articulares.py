#!/usr/bin/env python3
"""Prueba de rangos_articulares.py: conversion phi -> excursion con
signo, capacidad del atleta como input, muneca/pronosupinacion sin
dato sin input directo, y sin dato nunca convertido a cero.

Uso: python3 prueba_rangos_articulares.py  (exit 0 = todo OK)
"""
from __future__ import annotations

import math
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import rangos_articulares as ra  # noqa: E402

fallos = []


def check(nombre, condicion, detalle):
    print(f"{'OK  ' if condicion else 'FALLO'} {nombre}: {detalle}")
    if not condicion:
        fallos.append(nombre)


def main():
    # 1. Conversion phi absoluto -> angulo con signo (preset sentadilla
    #    de analisis-vectorial.html: mismas restas que la pagina)
    phi = {"L0": 0, "L1": 28, "L2": -58, "L3": 32, "L4": 55, "L5": 55}
    a = ra.angulos_desde_phi(phi)
    check("conversion phi sentadilla",
          (a["tobillo"], a["rodilla"], a["cadera"], a["hombro_complejo"],
           a["codo"]) == (28, 86, 90, 23, 0),
          f"tobillo={a['tobillo']} rodilla={a['rodilla']} "
          f"cadera={a['cadera']} hombro={a['hombro_complejo']} "
          f"codo={a['codo']} (esperado 28/86/90/23/0)")
    de_pie = ra.angulos_desde_phi(
        {"L0": 0, "L1": 0, "L2": 0, "L3": 0, "L4": 6, "L5": 10})
    check("de pie = neutro salvo brazo colgando",
          (de_pie["tobillo"], de_pie["rodilla"], de_pie["cadera"],
           de_pie["codo"]) == (0, 0, 0, 4),
          f"{de_pie}")
    check("diferencia normalizada a (-180,180]",
          ra.angulos_desde_phi({"L4": -170, "L5": 170})["codo"] == -20,
          "phiL5=170, phiL4=-170 -> codo -20 (extension), no 340")

    # 2. Rangos con signo derivados del marco, sin valores nuevos
    check("rango con signo tobillo/codo/muneca/antebrazo",
          ra.rango_con_signo("tobillo") == (-50, 20, "flexion_plantar",
                                            "dorsiflexion")
          and ra.rango_con_signo("codo")[:2] == (0, 150)
          and ra.rango_con_signo("muneca")[:2] == (-70, 80)
          and ra.rango_con_signo("antebrazo")[:2] == (-80, 80)
          and ra.rango_con_signo("hombro")[:2] == (-60, 180),
          f"tobillo={ra.rango_con_signo('tobillo')} "
          f"codo={ra.rango_con_signo('codo')} "
          f"muneca={ra.rango_con_signo('muneca')} "
          f"antebrazo={ra.rango_con_signo('antebrazo')}")

    # 3. Signo elige movimiento; excursion negativa ya no pasa como dentro
    r = ra.evaluar_con_signo("tobillo", -30)
    check("signo negativo = flexion plantar",
          r["movimiento"] == "flexion_plantar"
          and r["excursion_grados"] == 30 and r["veredicto"] == "dentro",
          f"{r['movimiento']} {r['excursion_grados']} -> {r['veredicto']}")
    check("excursion negativa en evaluar() es sin dato, no dentro",
          ra.evaluar("codo", "flexion", -50)["veredicto"] == "sin dato",
          ra.evaluar("codo", "flexion", -50)["origen"])
    check("hiperextension de codo sobre marco 0",
          ra.evaluar_con_signo("codo", -25)["veredicto"].startswith("fuera"),
          ra.evaluar_con_signo("codo", -25)["veredicto"])

    # 4. Capacidad del atleta como input (numero y dict)
    sin_cap = ra.evaluar_con_signo("tobillo", 28)
    con_cap = ra.evaluar_con_signo(
        "tobillo", 28, capacidad_medida={"tobillo_dorsiflexion": 32})
    check("sin capacidad: marco manda y se etiqueta sin dato",
          sin_cap["capacidad_medida_grados"] is None
          and "sin capacidad" in sin_cap["origen"]
          and sin_cap["sugerencia_maxima_grados"] == 20,
          f"{sin_cap['veredicto']} / {sin_cap['origen']}")
    check("capacidad 32 > marco 20: dentro, manda capacidad",
          con_cap["veredicto"].startswith("dentro de capacidad")
          and con_cap["sugerencia_maxima_grados"] == 32,
          f"{con_cap['veredicto']} / sugerencia max "
          f"{con_cap['sugerencia_maxima_grados']}")
    sobre_cap = ra.evaluar_con_signo("tobillo", 18, capacidad_medida=12)
    check("sobre capacidad dentro de marco: no sugerir",
          sobre_cap["veredicto"].startswith("sobre capacidad")
          and sobre_cap["sugerencia_maxima_grados"] == 12,
          sobre_cap["veredicto"])

    # 5. Muneca y pronosupinacion: sin dato desde phi sagital,
    #    evaluables solo con input directo
    check("muneca/antebrazo sin dato sin input directo",
          a["muneca"] is None and a["antebrazo"] is None
          and ra.evaluar_desde_phi(phi)["muneca"]["veredicto"] == "sin dato"
          and ra.evaluar_desde_phi(phi)["antebrazo"]["veredicto"]
          == "sin dato",
          "L5 termina en la muneca; pronosupinacion es axial")
    con_mano = ra.angulos_desde_phi(phi, phi_mano=15,
                                   pronosupinacion=-70)
    check("muneca con phi_mano y supinacion directa",
          con_mano["muneca"] == 40 and con_mano["antebrazo"] == -70
          and ra.evaluar_con_signo("antebrazo", -70)["movimiento"]
          == "supinacion"
          and ra.evaluar_con_signo("muneca", 40)["veredicto"] == "dentro",
          f"muneca={con_mano['muneca']} (+flexion, marco 80); "
          f"antebrazo={con_mano['antebrazo']} (supinacion, marco 80)")

    # 6. Sin dato se propaga: phi ausente/NaN no se convierte a 0
    parcial = ra.evaluar_desde_phi({"L1": 28, "L2": float("nan")})
    check("phi ausente/NaN -> sin dato, no cero",
          parcial["tobillo"]["veredicto"] == "sin dato"
          and parcial["rodilla"]["veredicto"] == "sin dato"
          and parcial["codo"]["angulo_con_signo_grados"] is None,
          "sin L0 no hay tobillo; L2 NaN rompe rodilla y cadera")
    check("angulo None/NaN -> sin dato",
          ra.evaluar_con_signo("codo", None)["veredicto"] == "sin dato"
          and ra.evaluar("codo", "flexion", math.nan)["veredicto"]
          == "sin dato", "nunca 0")

    # 7. CLI: capacidad como input y rechazo de capacidad inventada
    r = subprocess.run(
        [sys.executable, str(AQUI / "rangos_articulares.py"),
         "--phi", "L0=0,L1=28", "--capacidad", "tobillo_dorsiflexion=32"],
        capture_output=True, text=True)
    check("CLI phi + capacidad",
          r.returncode == 0 and "tobillo dorsiflexion: +28" in r.stdout
          and "capacidad 32" in r.stdout
          and "muneca: sin dato" in r.stdout,
          r.stdout.strip().splitlines()[0] if r.stdout else r.stderr)
    r = subprocess.run(
        [sys.executable, str(AQUI / "rangos_articulares.py"),
         "--capacidad", "tobillo_inventado=10"],
        capture_output=True, text=True)
    check("CLI rechaza movimiento fuera del marco",
          r.returncode == 1 and "no se inventa" in r.stderr,
          f"exit={r.returncode}, {r.stderr.strip()}")

    # 8. Neumann pasivo: contexto reportado, nunca limite (antes
    #    NEUMANN_PASIVO era codigo muerto, ninguna funcion lo leia)
    tob = ra.evaluar("tobillo", "dorsiflexion", 28)
    cad = ra.evaluar("cadera", "flexion", 100)
    check("contexto Neumann no manda sobre limite ni sugerencia",
          tob["contexto_pasivo_neumann_grados"] == 26
          and tob["limite"] == 20
          and tob["sugerencia_maxima_grados"] == 20
          and cad["contexto_pasivo_neumann_grados"] == {
              "flexion_rodilla_flexionada": 120,
              "flexion_rodilla_extendida": 80}
          and cad["limite"] == 120
          and ra.evaluar("muneca", "flexion", 40)[
              "contexto_pasivo_neumann_grados"] is None,
          f"tobillo contexto={tob['contexto_pasivo_neumann_grados']} "
          f"limite={tob['limite']}; cadera contexto="
          f"{cad['contexto_pasivo_neumann_grados']}; muneca sin "
          "contexto Neumann en tabla = None, no inventado")

    print(f"\n{'TODO OK' if not fallos else 'FALLOS: ' + ', '.join(fallos)}")
    return 1 if fallos else 0


if __name__ == "__main__":
    sys.exit(main())
