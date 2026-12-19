#!/usr/bin/env python3
"""Rangos naturales articulares HML: marco normativo y límites duros.

Fuente normativa: Norkin & White, Measurement of Joint Motion, 5a ed.
2016, Apéndice A (AAOS 1965), sistema 0-180 neutral cero, pp. impresas
537-541. Advertencia de la propia fuente (p.13): valores guía general,
no límites anatómicos universales; comparar misma edad/sexo/método o
contralateral. Neumann (Kinesiology, ed. sin dato en PDF) da rangos
pasivos medios y tejido limitante; tampoco son techo individual.

Regla HML (Lenin, 18 Dic 2026): el límite duro para analizar y para
sugerir técnica es la capacidad medida del atleta en reposo. El rango
normativo es marco de plausibilidad: un ángulo de video muy fuera del
marco se marca como probable error de detección/compensación, nunca
como objetivo. Ninguna sugerencia puede pedir superar la capacidad
medida ni, sin medición, el marco normativo.
"""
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
# Neumann rangos pasivos medios / contexto, no techo individual
NEUMANN_PASIVO = {
    ("codo","flexion"):145, ("cadera","flexion_rodilla_flexionada"):120,
    ("cadera","flexion_rodilla_extendida"):80, ("cadera","extension"):20,
    ("cadera","abduccion"):40, ("cadera","aduccion"):25,
    ("rodilla","flexion"):140, ("tobillo","dorsiflexion"):26,
    ("tobillo","flexion_plantar"):48,
}
TOLERANCIA_MARCO = 10.0  # decision HML: banda de plausibilidad, no norma

def evaluar(articulacion, movimiento, angulo_grados, capacidad_medida=None):
    """Devuelve dict con veredicto. angulo = excursion desde neutro."""
    marco = NORMATIVO_AAOS.get((articulacion, movimiento))
    if capacidad_medida is not None:
        limite, origen = capacidad_medida, "capacidad medida del atleta"
    elif marco is not None:
        limite, origen = marco, "marco normativo AAOS/Norkin (sin capacidad medida)"
    else:
        return {"veredicto":"sin dato","limite":None,"origen":"sin marco ni capacidad"}
    if angulo_grados <= limite:
        v = "dentro"
    elif capacidad_medida is None and angulo_grados <= limite + TOLERANCIA_MARCO:
        v = "sobre marco normativo, dentro de tolerancia: verificar metodo"
    else:
        v = "fuera de limite: probable error de deteccion o compensacion, nunca objetivo"
    return {"veredicto":v,"limite":limite,"origen":origen,
            "sugerencia_maxima_grados":limite}

if __name__ == "__main__":
    for caso in [("codo","flexion",150),("codo","flexion",175),
                 ("tobillo","dorsiflexion",32),("tobillo","dorsiflexion",32)]:
        cap = 25 if caso[0]=="tobillo" and caso is not None else None
        print(caso, evaluar(*caso, capacidad_medida=cap if caso[2]==32 else None))
