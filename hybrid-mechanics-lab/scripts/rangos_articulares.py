#!/usr/bin/env python3
"""Rangos naturales articulares HML: marco normativo y límites duros.

Fuente normativa: Norkin & White, Measurement of Joint Motion, 5a ed.
2016, Apéndice A (AAOS 1965), sistema 0-180 neutral cero, pp. impresas
537-541. Advertencia de la propia fuente (p.13): valores guía general,
no límites anatómicos universales; comparar misma edad/sexo/método o
contralateral. Neumann (Kinesiology of the Musculoskeletal System,
1a ed. Mosby 2002, edicion resuelta 21 Dic 2026 desde prefacio
p.xviii e ISBN de contraportada; sin pagina legal en el escaneo) da
rangos pasivos medios y tejido limitante; tampoco son techo
individual.

Regla HML (Lenin, 18 Dic 2026): el límite duro para analizar y para
sugerir técnica es la capacidad medida del atleta en reposo. El rango
normativo es marco de plausibilidad: un ángulo de video muy fuera del
marco se marca como probable error de detección/compensación, nunca
como objetivo. Ninguna sugerencia puede pedir superar la capacidad
medida ni, sin medición, el marco normativo.

Conversión φ absoluto -> excursión desde neutro (21 Dic 2026):
φ es el ángulo absoluto de cada eslabón contra la vertical/gravedad,
misma convención que analisis-vectorial.html (L0 pie, L1 tibia,
L2 fémur, L3 tronco, L4 brazo, L5 antebrazo codo->muñeca). El ángulo
articular con signo es la resta de φ adyacentes, con 0 en
neutro/extensión y signo positivo hacia flexión (tobillo:
dorsiflexión):

    tobillo = φL1 - φL0    rodilla = φL1 - φL2    cadera = φL3 - φL2
    hombro  = φL4 - φL3    codo    = φL5 - φL4

La diferencia se normaliza a (-180, 180]. Si falta un φ, esa
articulación es sin dato: nunca se asume φ=0.

Muñeca y pronosupinación: la muñeca no sale de L0-L5 (L5 termina en
la muñeca); necesita φ de la mano (muñeca->dedos, misma convención
que L4/L5) y su ángulo con signo, + flexión, es φL5 - φmano, válido
solo en plano sagital declarado. La pronosupinación es rotación
axial del antebrazo: no sale de φ sagital en absoluto; entra como
medición directa con signo (+ pronación, - supinación, 0 neutro
declarado por quien mide). Sin esos inputs, ambas son sin dato,
aunque su marco normativo exista abajo. Lo mismo aplica a
abducción y rotaciones de hombro/cadera: evaluables con evaluar()
desde medición directa, sin dato desde φ sagital.

Capacidad del atleta como input: evaluar()/evaluar_con_signo()
aceptan capacidad_medida (grados de excursión de ese movimiento) o
un dict {(articulacion, movimiento): grados} / {"art_mov": grados};
en CLI, --capacidad tobillo_dorsiflexion=25 (repetible). Sin
capacidad declarada es sin dato y manda solo el marco, etiquetado.

Uso:
  python3 rangos_articulares.py --phi L0=0,L1=28,L2=-58,L3=32,L4=55,L5=55
  python3 rangos_articulares.py --phi L0=0,L1=32 --capacidad tobillo_dorsiflexion=25
  python3 rangos_articulares.py --pronosupinacion -70 --phi-mano 40 --phi L5=55
Sin argumentos corre una demostración con φ de esquema (no de un
atleta). Prueba: scripts/prueba_rangos_articulares.py.
"""
from __future__ import annotations

import argparse
import math
import sys

# excursion en grados desde neutro, AAOS via Norkin & White Apendice A
NORMATIVO_AAOS = {
    ("hombro_complejo","flexion"):180, ("hombro_complejo","extension"):60,
    ("hombro_complejo","abduccion"):180, ("hombro_complejo","rotacion_interna"):70,
    ("hombro_complejo","rotacion_externa"):90,
    ("codo","flexion"):150, ("codo","extension"):0,
    ("antebrazo","pronacion"):80, ("antebrazo","supinacion"):80,
    ("muneca","flexion"):80, ("muneca","extension"):70,
    ("cadera","flexion"):120, ("cadera","extension"):20,
    ("cadera","rotacion_interna"):45, ("cadera","rotacion_externa"):45,
    ("rodilla","flexion"):135, ("rodilla","extension"):10,
    ("tobillo","dorsiflexion"):20, ("tobillo","flexion_plantar"):50,
}
# Neumann 1a ed. 2002 rangos pasivos medios, verificados 21 Dic 2026
# en el PDF de Drive: codo flexion 145 p.140; cadera flexion 120/80
# p.402, extension 20, abduccion 40, aduccion 25 p.404; rodilla
# flexion 130-140 p.443 (se reporta 140, extremo del rango medio);
# tobillo dorsiflexion 26 / flexion plantar 48 p.486. Muneca NO
# entra: Neumann p.180 da rangos medios sin clasificarlos pasivos
# puros, asi que su contexto sigue sin dato (None), no inventado.
# SOLO contexto reportado en evaluar()
# (contexto_pasivo_neumann_grados), nunca limite, techo individual
# ni sugerencia maxima. Antes era codigo muerto: estaba definido y
# ninguna funcion lo leia (auditoria 21 Dic 2026).
NEUMANN_PASIVO = {
    ("codo","flexion"):145, ("cadera","flexion_rodilla_flexionada"):120,
    ("cadera","flexion_rodilla_extendida"):80, ("cadera","extension"):20,
    ("cadera","abduccion"):40, ("cadera","aduccion"):25,
    ("rodilla","flexion"):140, ("tobillo","dorsiflexion"):26,
    ("tobillo","flexion_plantar"):48,
}
TOLERANCIA_MARCO = 10.0  # decision HML: banda de plausibilidad, no norma

# alias de articulacion: el marco AAOS de hombro es del complejo, no
# glenohumeral aislada (advertencia en GLOSARIO-CADENA-HML.md)
ALIAS_ARTICULACION = {"hombro": "hombro_complejo"}

# pares con signo: (movimiento positivo, movimiento negativo)
PARES_SIGNO = {
    "tobillo": ("dorsiflexion", "flexion_plantar"),
    "rodilla": ("flexion", "extension"),
    "cadera": ("flexion", "extension"),
    "hombro_complejo": ("flexion", "extension"),
    "codo": ("flexion", "extension"),
    "muneca": ("flexion", "extension"),
    "antebrazo": ("pronacion", "supinacion"),
}

# resta de phi adyacentes por articulacion (ver docstring)
RESTA_PHI = {
    "tobillo": ("L1", "L0"),
    "rodilla": ("L1", "L2"),
    "cadera": ("L3", "L2"),
    "hombro_complejo": ("L4", "L3"),
    "codo": ("L5", "L4"),
}


def _articulacion(articulacion):
    return ALIAS_ARTICULACION.get(articulacion, articulacion)


def _es_numero(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool) \
        and math.isfinite(x)


def rango_con_signo(articulacion):
    """Intervalo normativo con signo (minimo, maximo, mov_neg, mov_pos).

    Derivado de NORMATIVO_AAOS, sin valores nuevos: p. ej. codo
    flexion 150 / extension 0 -> (0, 150); tobillo dorsiflexion 20 /
    flexion plantar 50 -> (-50, 20). None si no hay par con signo.
    """
    articulacion = _articulacion(articulacion)
    par = PARES_SIGNO.get(articulacion)
    if par is None:
        return None
    mov_pos, mov_neg = par
    maximo = NORMATIVO_AAOS.get((articulacion, mov_pos))
    minimo = NORMATIVO_AAOS.get((articulacion, mov_neg))
    if maximo is None or minimo is None:
        return None
    return (-minimo, maximo, mov_neg, mov_pos)


def _capacidad_de(capacidad, articulacion, movimiento):
    """Normaliza el input de capacidad a grados o None (sin dato)."""
    if capacidad is None:
        return None
    if isinstance(capacidad, dict):
        for clave in ((articulacion, movimiento),
                      f"{articulacion}_{movimiento}"):
            if clave in capacidad:
                return capacidad[clave]
        # alias hombro <-> hombro_complejo en la clave de texto
        for clave, valor in capacidad.items():
            if isinstance(clave, str) and "_" in clave:
                art, mov = clave.split("_", 1)
                if _articulacion(art) == articulacion and mov == movimiento:
                    return valor
        return None
    return capacidad


def _contexto_neumann(articulacion, movimiento):
    """Rango pasivo medio Neumann como contexto, o None sin dato.

    Cadera flexion depende de la rodilla: se reportan ambas
    variantes declaradas, no se elige una en silencio.
    """
    if (articulacion, movimiento) == ("cadera", "flexion"):
        return {"flexion_rodilla_flexionada":
                NEUMANN_PASIVO[("cadera", "flexion_rodilla_flexionada")],
                "flexion_rodilla_extendida":
                NEUMANN_PASIVO[("cadera", "flexion_rodilla_extendida")]}
    return NEUMANN_PASIVO.get((articulacion, movimiento))


def evaluar(articulacion, movimiento, angulo_grados, capacidad_medida=None):
    """Veredicto para una excursion desde neutro (siempre >= 0).

    capacidad_medida: grados medidos del atleta para este movimiento
    (numero, o dict de capacidades; ver docstring). Sin capacidad es
    sin dato y el limite de sugerencia es el marco normativo.
    """
    articulacion = _articulacion(articulacion)
    capacidad = _capacidad_de(capacidad_medida, articulacion, movimiento)
    base = {"articulacion": articulacion, "movimiento": movimiento,
            "excursion_grados": angulo_grados if _es_numero(angulo_grados)
            else None,
            "marco_normativo_grados":
                NORMATIVO_AAOS.get((articulacion, movimiento)),
            "capacidad_medida_grados": capacidad if _es_numero(capacidad)
            else None,
            # contexto Neumann: informativo, jamas limite/sugerencia
            "contexto_pasivo_neumann_grados":
                _contexto_neumann(articulacion, movimiento)}
    if not _es_numero(angulo_grados):
        return {**base, "veredicto": "sin dato", "limite": None,
                "origen": "angulo sin dato", "sugerencia_maxima_grados": None}
    if angulo_grados < 0:
        return {**base, "veredicto": "sin dato", "limite": None,
                "origen": "excursion negativa: usar evaluar_con_signo()",
                "sugerencia_maxima_grados": None}
    if capacidad is not None and not (_es_numero(capacidad)
                                      and capacidad >= 0):
        return {**base, "veredicto": "sin dato", "limite": None,
                "origen": "capacidad medida invalida (debe ser >= 0)",
                "sugerencia_maxima_grados": None}
    marco = base["marco_normativo_grados"]
    if capacidad is None and marco is None:
        return {**base, "veredicto": "sin dato", "limite": None,
                "origen": "sin marco ni capacidad",
                "sugerencia_maxima_grados": None}
    limite = capacidad if capacidad is not None else marco
    origen = ("capacidad medida del atleta" if capacidad is not None
              else "marco normativo AAOS/Norkin (sin capacidad medida)")
    if angulo_grados <= limite:
        v = "dentro"
        if capacidad is not None and marco is not None \
                and angulo_grados > marco:
            v = "dentro de capacidad medida, sobre marco normativo: manda capacidad"
    elif capacidad is not None and marco is not None \
            and angulo_grados <= marco:
        v = "sobre capacidad medida, dentro de marco normativo: no sugerir"
    elif capacidad is None and angulo_grados <= marco + TOLERANCIA_MARCO:
        v = "sobre marco normativo, dentro de tolerancia: verificar metodo"
    else:
        v = "fuera de limite: probable error de deteccion o compensacion, nunca objetivo"
    return {**base, "veredicto": v, "limite": limite, "origen": origen,
            "sugerencia_maxima_grados": limite}


def evaluar_con_signo(articulacion, angulo_con_signo, capacidad_medida=None):
    """Veredicto para un angulo articular con signo desde neutro.

    El signo elige el movimiento del par (PARES_SIGNO): positivo el
    primero, negativo el segundo; la excursion es el valor absoluto.
    Angulo sin dato (None/NaN) devuelve veredicto sin dato.
    """
    articulacion = _articulacion(articulacion)
    if not _es_numero(angulo_con_signo) or articulacion not in PARES_SIGNO:
        motivo = ("angulo sin dato" if articulacion in PARES_SIGNO
                  else "articulacion sin par con signo declarado")
        return {"articulacion": articulacion, "movimiento": None,
                "angulo_con_signo_grados": None, "excursion_grados": None,
                "rango_con_signo_grados": rango_con_signo(articulacion),
                "veredicto": "sin dato", "limite": None, "origen": motivo,
                "sugerencia_maxima_grados": None}
    mov_pos, mov_neg = PARES_SIGNO[articulacion]
    movimiento = mov_pos if angulo_con_signo >= 0 else mov_neg
    r = evaluar(articulacion, movimiento, abs(angulo_con_signo),
                capacidad_medida=capacidad_medida)
    r["angulo_con_signo_grados"] = angulo_con_signo
    r["rango_con_signo_grados"] = rango_con_signo(articulacion)
    return r


def _normalizar_diferencia(grados):
    d = (grados + 180.0) % 360.0 - 180.0
    return 180.0 if d == -180.0 else d


def angulos_desde_phi(phi, phi_mano=None, pronosupinacion=None):
    """Convierte phi absolutos L0-L5 a angulos articulares con signo.

    phi: dict {"L0": grados, ...}; eslabon ausente o no numerico deja
    sin dato (None) las articulaciones que lo usan. phi_mano y
    pronosupinacion son inputs directos opcionales (ver docstring);
    sin ellos muneca y antebrazo quedan sin dato.
    """
    phi = phi or {}
    angulos = {}
    for articulacion, (a, b) in RESTA_PHI.items():
        va, vb = phi.get(a), phi.get(b)
        angulos[articulacion] = (
            _normalizar_diferencia(va - vb)
            if _es_numero(va) and _es_numero(vb) else None)
    v5 = phi.get("L5")
    angulos["muneca"] = (
        _normalizar_diferencia(v5 - phi_mano)
        if _es_numero(v5) and _es_numero(phi_mano) else None)
    angulos["antebrazo"] = (pronosupinacion
                            if _es_numero(pronosupinacion) else None)
    return angulos


def evaluar_desde_phi(phi, capacidad_medida=None, phi_mano=None,
                      pronosupinacion=None):
    """Conversion + veredicto por articulacion, con capacidad input."""
    return {art: evaluar_con_signo(art, angulo,
                                   capacidad_medida=capacidad_medida)
            for art, angulo in angulos_desde_phi(
                phi, phi_mano=phi_mano,
                pronosupinacion=pronosupinacion).items()}


def _parsear_pares(textos, que):
    """['L1=28,L2=-58', 'L3=32'] -> {'L1': 28.0, ...}; error si no."""
    pares = {}
    for texto in textos or []:
        for trozo in texto.split(","):
            trozo = trozo.strip()
            if not trozo:
                continue
            if "=" not in trozo:
                raise ValueError(f"{que}: se esperaba clave=grados, "
                                 f"llego '{trozo}'")
            clave, valor = trozo.split("=", 1)
            try:
                pares[clave.strip()] = float(valor)
            except ValueError:
                raise ValueError(f"{que}: '{trozo}' no es un numero") \
                    from None
    return pares


def _validar_capacidades(capacidades):
    for clave, valor in capacidades.items():
        if "_" not in clave:
            raise ValueError(f"--capacidad: se esperaba "
                             f"articulacion_movimiento=grados, llego "
                             f"'{clave}={valor}'")
        art, mov = clave.split("_", 1)
        if (_articulacion(art), mov) not in NORMATIVO_AAOS:
            raise ValueError(f"--capacidad: '{clave}' no es un movimiento "
                             f"del marco normativo (sin dato, no se inventa)")
        if valor < 0:
            raise ValueError(f"--capacidad: '{clave}={valor}' debe ser >= 0")


def _imprimir(resultados):
    for art, r in resultados.items():
        if r["angulo_con_signo_grados"] is None:
            print(f"{art}: sin dato ({r['origen']})")
            continue
        rango = r["rango_con_signo_grados"]
        rango_txt = (f"rango con signo [{rango[0]}, {rango[1]}] "
                     f"({rango[2]}/{rango[3]})" if rango else "sin rango")
        cap = r.get("capacidad_medida_grados")
        cap_txt = (f"capacidad {cap:g}" if cap is not None
                   else "capacidad sin dato")
        print(f"{art} {r['movimiento']}: {r['angulo_con_signo_grados']:+g} "
              f"grados desde neutro; {rango_txt}; marco "
              f"{r['marco_normativo_grados']}; {cap_txt}; "
              f"veredicto: {r['veredicto']}")


def main(argv=None):
    p = argparse.ArgumentParser(
        description="Rangos articulares con signo desde phi absoluto "
                    "(marco Norkin/AAOS; limite duro = capacidad medida)")
    p.add_argument("--phi", action="append", metavar="L1=28,L2=-58",
                   help="phi absolutos por eslabon L0-L5, repetible")
    p.add_argument("--phi-mano", type=float, default=None,
                   help="phi de la mano (muneca->dedos); sin el, muneca "
                        "es sin dato")
    p.add_argument("--pronosupinacion", type=float, default=None,
                   help="medicion directa con signo: + pronacion, "
                        "- supinacion; sin ella, antebrazo es sin dato")
    p.add_argument("--capacidad", action="append",
                   metavar="tobillo_dorsiflexion=25",
                   help="capacidad medida del atleta por movimiento, "
                        "repetible; sin ella es sin dato")
    args = p.parse_args(argv)
    try:
        phi = _parsear_pares(args.phi, "--phi")
        desconocidos = set(phi) - {f"L{i}" for i in range(6)}
        if desconocidos:
            raise ValueError(f"--phi: eslabones desconocidos "
                             f"{sorted(desconocidos)} (solo L0-L5)")
        capacidades = _parsear_pares(args.capacidad, "--capacidad")
        _validar_capacidades(capacidades)
    except ValueError as e:
        print(str(e), file=sys.stderr)
        return 1
    if not phi and args.phi_mano is None and args.pronosupinacion is None:
        # phi de esquema (preset sentadilla de analisis-vectorial.html),
        # no de un atleta: solo demuestra la conversion
        phi = {"L0": 0, "L1": 28, "L2": -58, "L3": 32, "L4": 55, "L5": 55}
        print("Demostracion con phi de esquema (sentadilla), sin "
              "capacidad de atleta:")
    _imprimir(evaluar_desde_phi(phi, capacidad_medida=capacidades or None,
                                phi_mano=args.phi_mano,
                                pronosupinacion=args.pronosupinacion))
    return 0


if __name__ == "__main__":
    sys.exit(main())
