# Skill: intensidad_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-INTENSIDAD.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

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
   Solo cuenta el texto propio de ese bloque: nunca el texto del día,
   de la sesión ni de otro bloque.
2. El hueco «Workout» no es una keyword máxima: se asigna por posición
   (el segmento tras «|» del Volumen). Un bloque que cae ahí no va a
   10 solo por el hueco; a 10 solo va si su propio texto dice workout /
   test / EMOM / WOD / simulador / max reps / prefatigado / máximo.
   Ejemplo: «Después del gym: Carrera en cinta 20 min RPE 7» → **7**.
3. El RPE nunca se imprime en el título del bloque / ejercicio /
   sesión: solo vive en el banner («RPE N de 10») y en el campo de
   intensidad. Al parsear, el RPE escrito pegado al nombre se quita
   del título y se guarda en el campo propio de intensidad del bloque,
   sin borrarlo de Sheets.
3b. Un «test» que mide no es una prueba máxima: si el bloque dice
   «test» pero mide tobillo, knee-to-wall, talón, dorsiflexión o
   rango, es una medición de control → **2**, no 10. Esta regla manda
   antes que la de test. Ejemplo: «Test tobillo: knee-to-wall izq vs
   der en cm, elevación talón a una pierna hasta fallo por pierna»
   (domingo) → **2**.
3c. El corte del Volumen no parte dentro de paréntesis: las comas
   dentro de un paréntesis pertenecen a ese bloque (las estaciones
   del medio simulador del sábado). Si se partiera ahí, el «Test …
   prefatigado» del final se pegaba al bloque de las estaciones y
   estas heredaban su 10 sin ser una prueba. La dosis también
   reconoce distancia («1 km», «500 m»).
4. Buscar keywords en este orden de prioridad (la primera que aplique manda;
   si hay conflicto, manda la más específica del bloque):
   - RPE explícito del bloque (cualquiera que sea) → ese número. Manda sobre
     todas las demás keywords: es la prescripción directa. Una carrera tempo
     «RPE 7» con tramos suaves es 7, ni 2 por «suave» ni 10 por el hueco de
     workout. (Corrección 7 Dic 2026: el RPE estaba después de «suave» y el
     texto de la cinta del lunes 7 Dic salía a 2 en vez de 7.)
   - Test / máximo / prefatigado / "max reps" → 9–10. «fresco» manda sobre
     «test» / «simulador»: «Test 1 km carrera fresco» → 9 (no 10);
     «Medio simulador a ritmo de 1 km fresco» → 9. Solo prefatigado /
     max reps / máximo van a 10 antes que «fresco».
   - EMOM / WOD / simulador / comprometida → 8–9
   - Principal / compuesto / "RPE 7" / "RPE 8" → 7–8
   - Accesorio / "3x12" / "3x15" / RPE controlado → 4–6
   - Técnica / suave / movilidad / descanso → 1–3
5. Si no hay ninguna keyword, no inventar: dejar sin banner y reportar
   "sin dato" al entrenador.
6. Un día puede tener varios banners distintos (principal 7, accesorios 5,
   workout 9). El banner es por bloque, no por día.
7. La intensidad prescrita no cambia con el check-in del atleta; el check-in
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
- **Carrera en cinta 20 min RPE 7** (Lenin, lunes, bloque tras «|» del
  Volumen, o sea hueco Workout por posición): su propio texto es una
  carrera a RPE 7, sin decir workout/test/EMOM → **7**, no 10. Su título
  se muestra sin el RPE: «Después del gym: Carrera en cinta 20 min».
- **Test tobillo: knee-to-wall izq vs der en cm, elevación talón a una
  pierna hasta fallo por pierna** (Lenin, domingo, movilidad): dice
  «test» pero mide tobillo y rango → **2**, no 10.
- **Sábado 12 Dic** (Lenin): el Volumen se corta en tres bloques
  limpios — «Test 1 km carrera fresco» → **10**, «Medio simulador 4x»
  con sus estaciones como nota → **10**, «Test 1 km carrera
  prefatigado» → **10** — y las estaciones ya no heredan el 10 del
  test prefatigado.

## Lo que no se hace

- No inventar intensidad si el bloque no trae keywords.
- No promediar bloques distintos en un solo número del día.
- No usar el RPE del check-in del atleta como intensidad prescrita.
- No subir a 9–10 un gym normal de trabajo base; el techo normal depende de la fase del ciclo.
