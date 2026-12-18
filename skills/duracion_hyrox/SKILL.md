# Skill: duracion_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-DURACION.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Razonar la duración estimada de una sesión Fitness Lab HYROX calculándola
bloque por bloque desde los bloques de la sesión, sin inventar datos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-DURACION.md`.
Compatible con `~/workspace/custom-skills/descanso_hyrox/SKILL.md`:
los descansos de fuerza y accesorios se toman del glosario de descanso,
en el extremo alto de su rango.
Variable Duración estimada: suma de todos los bloques de la sesión con
descansos, transiciones y holgura, redondeada hacia arriba a bloques de
5 min. Nunca una estimación apretada.

## Fórmula

Duración = calentamiento + movilidad + fuerza/accesorios (trabajo +
descansos en extremo alto) + preparación del workout + workout +
transiciones (2 min por cambio) + estiramiento + holgura (5–10 min),
redondeado hacia arriba a bloques de 5 min.

## Procedimiento

1. Leer los bloques de la sesión en orden de cronograma (ver
   `GLOSARIO-CRONOGRAMA.md`): calentamiento, movilidad, fuerza /
   accesorios, preparación del workout, workout, estiramiento.
2. Sumar cada componente con su tiempo:
   - Calentamiento y movilidad: el tiempo que trae la sesión.
   - Fuerza / accesorios: por ejercicio, series × (trabajo por serie +
     descanso entre series), con el descanso en el **extremo alto** de
     su rango según `GLOSARIO-DESCANSO.md` (por ejemplo, 3 min si el
     rango es 2–3 min).
   - Preparación del workout: 5 min, antes del workout.
   - Workout: la duración que marca su formato (EMOM 20 min, WOD,
     simulador), sin recortes.
   - Transiciones: 2 min por cada cambio de ejercicio o de bloque.
   - Estiramiento: el tiempo que trae la sesión.
   - Holgura: 5–10 min al final del total, siempre.
3. Redondear el total **hacia arriba** a bloques de 5 min (82 min →
   85 min, nunca 80 min).
4. Si falta el tiempo de uno o más bloques, o falta el descanso de
   fuerza y no se puede razonar desde las keywords del bloque, no
   inventar: reportar "sin dato" e indicar qué bloque falta.
5. Si el ajuste del día recorta volumen o carga, recalcular con los
   bloques ajustados, con la misma fórmula y las mismas reglas.
6. La duración prescrita no cambia con el check-in del atleta; el
   check-in decide el ajuste del día, no el tiempo de la sesión.

## Ejemplos

- **Sesión con calentamiento 5, movilidad 10, principal 3x6, accesorios,
  EMOM 20 min**: calentamiento 5 + movilidad 10 + principal ≈ 12 min
  (3 series con descanso alto de 3 min + trabajo) + accesorios ≈ 16 min
  + transiciones 3 cambios × 2 min = 6 min + preparación del workout 5
  + workout 20 min + estiramiento 5 + holgura 5 = 84 min → **85 min**.
- **Sesión solo de movilidad 10–15 min**: movilidad 15 (extremo alto)
  + estiramiento 5 + holgura 5 = 25 min → **25 min**. Sin fuerza ni
  workout, no se inventan esos componentes.
- **Sesión sin duración del workout**: falta un componente necesario →
  **sin dato**. Motivo: no trae duración del workout.
- **Sesión sin dato de descanso en el principal**: si las keywords del
  bloque permiten razonarlo (por ejemplo, "Bench Press 3x6" → 2–3 min,
  extremo alto 3 min), se calcula con 3 min; si no hay keywords ni dato,
  → **sin dato**.

## Lo que no se hace

- No inventar duración si faltan bloques o el descanso no se puede
  razonar.
- No calcular los descansos en el extremo bajo para apretar el tiempo:
  siempre en extremo alto.
- No redondear hacia abajo: el redondeo a bloques de 5 min es siempre
  hacia arriba.
- No quitar la holgura: 5–10 min de margen van siempre.
- No olvidar las transiciones: cada cambio de ejercicio o bloque suma
  2 min.
- No acortar el descanso del principal para que la sesión "quepa" en
  menos tiempo; eso destruye el estímulo de fuerza.
- No usar el check-in del atleta para cambiar la duración prescrita.
