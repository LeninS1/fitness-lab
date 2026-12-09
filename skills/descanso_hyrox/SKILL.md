# Skill: descanso_hyrox

Razonar el descanso deseado de un bloque de entrenamiento Fitness Lab
HYROX a partir de su texto, sin inventar datos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-DESCANSO.md`.
Compatible con `~/workspace/custom-skills/intensidad_hyrox/SKILL.md`:
primero se razona la intensidad 1–10 del bloque, y el descanso se deduce
de esa intensidad más la capacidad física demandada. Variable Descanso:
tiempo entre series y tiempo entre ejercicios, por ejercicio.
Nunca un solo valor por día.

## Tabla resumida

- Fuerza máxima → 3–5 min entre series.
- Fuerza principal compuesto / potencia / velocidad → 2–3 min.
- Fuerza-resistencia / hipertrofia / accesorios → 60–90 seg.
- Agilidad / técnica → 60–90 seg.
- Resistencia / Z2 / movilidad → 30–60 seg o continuo.
- Test / EMOM / WOD → lo marca el formato, sin descanso extra.

## Procedimiento

1. Leer el texto del bloque: título, volumen, objetivo, indicaciones,
   intensidad 1–10 si ya está razonada, RPE, reps y carga `@`.
2. Identificar la capacidad física demandada: fuerza máxima, fuerza,
   potencia/velocidad, fuerza-resistencia, agilidad/técnica, resistencia,
   movilidad.
3. Buscar keywords en este orden de prioridad (la primera que aplique manda;
   si hay conflicto, manda la más específica del bloque):
   - Test / EMOM / WOD / simulador / "por minuto" / "max reps" → el formato
     manda, sin descanso extra.
   - Principal compuesto / fuerza máxima / potencia / velocidad /
     "3x6" / "3x5" / "3x3" / RPE 8–9 → 2–3 min (3–5 min si es fuerza máxima).
   - Accesorio / hipertrofia / "3x8" / "3x12" / "3x15" / RPE 6–7 → 60–90 seg.
   - Técnica / agilidad → 60–90 seg.
   - Z2 / suave / movilidad / recuperación → 30–60 seg o continuo.
4. Ajustar por factores: intensidad 9–10 o carga cerca del máximo sube
   un nivel; objetivo metabólico o último ejercicio del día puede bajarlo.
5. Distinguir descanso entre series (el de la tarjeta) del descanso entre
   ejercicios (transición, 2 min por cambio de grupo muscular o material).
6. Si no hay ninguna keyword ni dato de descanso, no inventar: dejar
   "sin dato" y reportar al entrenador.
7. Si Sheets ya trae descanso escrito, ese es la fuente; la tabla sirve
   para verificar que es coherente con la capacidad y la intensidad.
   Un «descanso 2 min» escrito tras un ejercicio pertenece a ESE
   ejercicio: se pliega dentro de su tarjeta antes de repartir
   principal/accesorios, y si la fila trae un descanso del día en una
   sola duración («2 min»), ese valor rellena los ejercicios que sigan
   sin descanso. El 60–90 seg de la tabla solo aplica cuando Sheets no
   trae ningún descanso para ese ejercicio, nunca encima de un valor
   escrito (bug 9 Dic 2026: Strict Press y Pullover mostraban 60–90
   seg aunque Sheets decía 2 min).
8. Un superset NO es un workout: es un accesorio más (corrección 9 Dic
   2026, lunes de Marc Faucon). Su 3x va en Sets, sus reps como viñetas
   («8 Bar dips» / «12 Bench dips») y su descanso en su bloque Descanso.
8. El descanso prescrito no cambia con el check-in del atleta; el check-in
   decide el ajuste del día (recortar volumen o carga), no acortar el
   descanso del principal.

## Ejemplos

- **Bench Press 3x6** (Lenin, lunes, principal): compuesto, reps bajas,
  intensidad 7 → **2–3 min** entre series. Entre ejercicios, 2–3 min.
- **Back Squat 3x6** (Lenin, miércoles, principal): igual que Bench Press,
  compuesto, reps bajas → **2–3 min** entre series.
- **Chest Fly 3x12** (Lenin, lunes, accesorio): hipertrofia, 3x12,
  intensidad 5 → **60–90 seg** entre series.
- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb, Min 2 200 m carrera**
  (Temo, lunes, workout): el formato manda → **por minuto, sin descanso
  extra**. La preparación del workout (5 min) va antes, no entre minutos.
- **Long Run comprometida + medio simulador 4x (1 km a ritmo de 1 km fresco)**
  (Lenin, sábado): carrera comprometida, intensidad 9 → **el formato del
  simulador manda**; entre estaciones, lo que marque el simulador, sin
  descanso extra inventado.
- **Movilidad 10-15 min** (domingo): movilidad, intensidad 2 →
  **30–60 seg** entre movimientos, o continuo.

## Lo que no se hace

- No inventar descanso si el bloque no trae keywords ni dato.
- No poner un solo descanso para todo el día: principal 2–3 min,
  accesorios 60–90 seg y workout por minuto pueden convivir en el mismo día.
- No acortar el descanso del principal para "apretar" el tiempo; eso
  destruye el estímulo de fuerza.
- No alargar el descanso de un accesorio metabólico; eso destruye el
  estímulo de volumen.
- No usar el check-in del atleta para cambiar el descanso prescrito.
