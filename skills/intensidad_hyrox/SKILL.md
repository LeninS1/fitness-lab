# Skill: intensidad_hyrox

Razonar la intensidad deseada de un bloque de entrenamiento Fitness Lab
HYROX a partir de su texto, sin inventar datos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-INTENSIDAD.md`.
Variable Intensidad: semáforo 1–10 por bloque. Nunca un solo valor por día.

## Rangos

- 1–3 baja / técnica (RPE 1–4): movilidad, técnica, recuperación.
- 4–6 media (RPE 5–6): accesorios, trabajo controlado.
- 7–8 alta (RPE 7–8): fuerza principal. El valor concreto dentro del rango lo define la fase del ciclo, no un momento puntual.
- 9–10 muy alta (RPE 9–10): test, máximo, prefatigado. Solo en bloques señalados.

## Procedimiento

1. Leer el texto del bloque: título, volumen, objetivo, indicaciones.
2. Buscar keywords en este orden de prioridad (la primera que aplique manda;
   si hay conflicto, manda la más específica del bloque):
   - Test / máximo / fresco / prefatigado / "max reps" → 9–10
   - EMOM / WOD / simulador / comprometida → 8–9
   - Principal / compuesto / "RPE 7" / "RPE 8" → 7–8
   - Accesorio / "3x12" / "3x15" / RPE controlado → 4–6
   - Técnica / suave / movilidad / descanso → 1–3
3. Si no hay ninguna keyword, no inventar: dejar sin banner y reportar
   "sin dato" al entrenador.
4. Un día puede tener varios banners distintos (principal 7, accesorios 5,
   workout 9). El banner es por bloque, no por día.
5. La intensidad prescrita no cambia con el check-in del atleta; el check-in
   decide el ajuste del día, no la intensidad.

## Ejemplos

- **Bench Press 3x6** (Lenin, lunes, principal; ejemplo de diciembre 2026, fase hipertrofia a RPE 7): keyword
  "principal" + "3x6" → **7**. Banner: "Intensidad alta".
- **EMOM 20 min, Min 1 Power Clean max reps @185-225 lb, Min 2 200 m carrera**
  (Temo, lunes, workout): "EMOM" → 8, "max reps" sube a **9**.
  Banner: "Intensidad muy alta".
- **Long Run comprometida + medio simulador 4x (1 km a ritmo de 1 km fresco)**
  (Lenin, sábado): "comprometida" + "fresco" → **9**.
- **Movilidad 10-15 min** (domingo): "movilidad" → **2**.
  Banner: "Intensidad baja · Calidad priorizada".
- **Chest Fly 3x12** (accesorio): "3x12" → **5**. Banner: "Intensidad media".

## Lo que no se hace

- No inventar intensidad si el bloque no trae keywords.
- No promediar bloques distintos en un solo número del día.
- No usar el RPE del check-in del atleta como intensidad prescrita.
- No subir a 9–10 un gym normal de trabajo base; el techo normal depende de la fase del ciclo.
