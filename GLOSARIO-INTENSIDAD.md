# Glosario — Intensidad (Fitness Lab HYROX)

Variable **Intensidad**: semáforo 1–10. Un solo número por bloque.
No es RPE, no es carga, no es esfuerzo percibido del atleta.
Es la intensidad **deseada** del bloque, la que el entrenador prescribe.

## Rangos

| Intensidad | Nombre | RPE típico | Qué significa |
|---|---|---|---|
| 1–3 | Baja | 1–4 | Técnica, movilidad, recuperación. Calidad priorizada. Nunca se falla. |
| 4–6 | Media | 5–6 | Trabajo controlado, volumen, accesorios. Se puede hablar. |
| 7–8 | Alta | 7–8 | Carga fuerte. Esfuerzo serio, técnica se mantiene. |
| 9–10 | Muy alta | 9–10 | Test, máximo, competición, prefatigado. Se busca el límite. Solo en bloques señalados. |

## Por tipo de bloque

Parámetros generales, no de un momento puntual. La fase del ciclo define el valor concreto dentro del rango, no el rango.

- **Fuerza principal** (Bench Press, Back Squat, Barbell Row): 7–8 en general. Nunca 9–10 salvo test de fuerza.
- **Accesorios** (Chest Fly, Strict Press, RFESS, Hip Thrust, Pallof Press): 4–6. RPE controlado, aunque el principal sea 7–8.
- **Workout** (EMOM, WOD, simulador): 7–10 según el formato. EMOM con carga: 8–9. Medio simulador a ritmo de 1 km fresco: 9. Test: 9–10.
- **Carrera**: Z2 suave 3–4; intervalos / 1 km fresco 8–9; 1 km prefatigado 9–10; Long Run comprometida 8–9.
- **Movilidad / descanso**: 1–3. Siempre baja, aunque esté en un día alto.

Ejemplo puntual, no parámetro: en diciembre 2026, fase de hipertrofia, el principal de fuerza se prescribe a RPE 7, dentro del rango general 7–8.

## Señales de keywords (aplicación en este glosario)

El parseo general del texto del bloque lo define `GLOSARIO-POBLACION-BLOQUES.md` §Lectura de keywords (dueño único). Aquí solo viven las señales propias de este tema y su prioridad; no se redefine el parseo.

Leer el texto del bloque (título, volumen, objetivo, indicaciones) y buscar
estas palabras, en este orden de prioridad. La primera regla que aplique manda;
si hay dos señales en conflicto, manda la más específica del bloque
(por ejemplo "test" manda sobre "principal").

**Solo cuenta el texto propio del bloque.** La intensidad se razona
únicamente desde lo que ese bloque trae escrito (su nombre, su volumen,
su nota, su lista, su campo propio de intensidad). Nunca desde el texto
del día, de la sesión ni de otro bloque: una keyword de otro bloque no
sube ni baja a este.

**El hueco «Workout» no es una keyword máxima.** El hueco se asigna
por posición (el segmento tras «|» del Volumen), así que un bloque
que cae ahí no va a 10 solo por el hueco. A 10 solo va si su propio
texto dice workout / test / EMOM / WOD / simulador / max reps /
prefatigado / máximo. Ejemplo: «Después del gym: Carrera en cinta
20 min RPE 7» es un bloque de workout por posición, pero su propio
texto es una carrera a RPE 7 → **7**, no 10.

**El RPE nunca se imprime en el título.** El RPE vive solo en el
banner («RPE N de 10») y en el campo de intensidad del bloque. Al
parsear, un RPE escrito pegado al nombre («Carrera en cinta 20 min
RPE 7», «Bench Press 3x6 RPE 7») se quita del título y se guarda en
el campo propio de intensidad del bloque, sin borrarlo de Sheets:
la intensidad se sigue razonando desde ese RPE, pero el título que
se muestra queda limpio.

**Un «test» que mide no es una prueba máxima.** Si el bloque dice
«test» pero lo que mide es tobillo, knee-to-wall, talón,
dorsiflexión o rango, es una medición de control, no un esfuerzo
máximo: va a 2 (baja), no a 10. Ejemplo: «Test tobillo: knee-to-wall
izq vs der en cm, elevación talón a una pierna hasta fallo por
pierna» → **2**, no 10. Un test de rendimiento («Test 1 km carrera
fresco», «Test fresco antes del gym: Row 1,000 m») no trae esas
palabras y sigue a 9–10.

**El corte del Volumen no parte dentro de paréntesis.** Las comas
dentro de un paréntesis pertenecen a ese bloque (las estaciones del
medio simulador del sábado: «SkiErg 500 m, Sled Push, Burpee Broad
Jump, Wall Balls» van dentro del paréntesis del simulador). Si se
partiera ahí, el «Test … prefatigado» que cierra el texto se pegaba
al bloque de las estaciones y estas heredaban su 10 sin ser una
prueba. La dosis también reconoce distancia («1 km», «500 m»): un
test de 1 km es un ejercicio completo, no el nombre del siguiente.
Ejemplo: el sábado 12 Dic queda en tres bloques limpios — «Test
1 km carrera fresco» (10, test), «Medio simulador 4x» con sus
estaciones como nota (10, simulador) y «Test 1 km carrera
prefatigado» (10, prefatigado) — en vez de dos bloques pegados.

1. **RPE explícito del bloque** → ese número, sea el que sea.
   Manda sobre TODAS las demás keywords: es la prescripción
   directa del bloque. Ejemplo: «Después del gym: Carrera en
   cinta 20 min RPE 7 (5 min suave + 20 min tempo + 5 min suave)»
   → **7**, ni 2 por «suave» ni 10 por el hueco de workout.
   (Corrección 7 Dic 2026: el RPE estaba después de «suave» y el
   texto de la cinta salía a 2 en vez de 7.)
2. **Test / máximo / prefatigado** → 9–10
   - "test", "1 km prefatigado", "max reps", "máximo", "PR"
   - «fresco» manda sobre «test» / «simulador»: «Test 1 km carrera
     fresco» → 9 (no 10); «Medio simulador a ritmo de 1 km fresco»
     → 9. Solo prefatigado / max reps / máximo van a 10 antes que
     «fresco». Ejemplo: "Test 1 km carrera fresco" → 9.
     "Power Clean max reps @185-225 lb" → 9.
2. **EMOM / WOD / simulador / comprometida** → 8–9
   - "EMOM", "WOD", "simulador", "comprometida", "Long Run comprometida"
   - Ejemplo: "EMOM 20 min" → 8 (9 si además trae "max reps").
3. **Principal / compuesto / carga fuerte** → 7–8
   - "principal", "Bench Press", "Back Squat", "Barbell Row", "3x6", "RPE 7", "RPE 8"
   - Ejemplo: "Bench Press 3x6" → 7.
4. **Accesorio / RPE controlado** → 4–6
   - "accesorio", "Chest Fly", "Strict Press", "Pallof Press", "tibial raises", "3x12", "3x15"
   - Ejemplo: "Chest Fly 3x12" → 5.
5. **Técnica / suave / movilidad / descanso** → 1–3
   - "técnica", "suave", "movilidad", "descanso", "recuperación", "knee-to-wall"
   - Ejemplo: "Movilidad 10-15 min" → 2.

## Reglas generales

- Si el bloque no trae ninguna keyword, no se inventa intensidad: se deja
  sin banner o se marca "sin dato", y se reporta al entrenador.
- El RPE escrito en Sheets es la fuente de la intensidad del
  principal; el banner no lo duplica en otro lado. El RPE nunca se
  imprime en el título del bloque / ejercicio / sesión: solo vive en
  el banner y en el campo de intensidad.
- Un día puede tener bloques de distinta intensidad: principal 7, accesorios 5,
  workout 9. El banner es por bloque, no por día.
- La intensidad deseada no cambia con el check-in del atleta. El check-in
  (Readiness, sueño, dolor) decide el **ajuste** del día, no la intensidad
  prescrita.
- El techo normal depende de la fase del ciclo, no de un mes concreto. Un 9–10 solo aparece en
  test / EMOM / simulador, nunca en un gym normal de trabajo base.
