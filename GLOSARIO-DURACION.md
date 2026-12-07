# Glosario — Duración estimada (Fitness Lab HYROX)

Variable **Duración estimada**: el tiempo total que tomará completar la
sesión, calculado bloque por bloque como una calculadora.
No es una promesa de hora exacta, no es el tiempo del bloque más largo,
no es una estimación apretada para que quepa en la agenda.
Es la **suma de todos los bloques de la sesión, con sus descansos,
transiciones y holgura**, redondeada a bloques de 5 min.

## Qué es

La duración estimada responde una sola pregunta: **¿cuánto tiempo necesito
para hacer esta sesión completa, de principio a fin?**

Se conforma sumando cada parte real de la sesión. Nada de lo que toma
tiempo queda fuera del cálculo: si el atleta lo va a hacer, se cuenta.

## Cómo se conforma (la calculadora)

Parámetros generales, no de un momento puntual. Los valores concretos de
cada bloque los trae la sesión; lo que no cambia es la fórmula y la regla
de no apretar el tiempo.

| Componente | Qué cuenta | Regla |
|---|---|---|
| Calentamiento | Tiempo del bloque de calentamiento | El tiempo que trae la sesión (en general 5–10 min). |
| Movilidad | Tiempo del bloque de movilidad | El tiempo que trae la sesión (en general 10–15 min). |
| Fuerza / accesorios | Trabajo + descansos de cada ejercicio | Series × (trabajo por serie + descanso entre series), tomando el **extremo alto** del rango de descanso (ver `GLOSARIO-DESCANSO.md`). Más la transición entre ejercicios. |
| Preparación del workout | Preparar el material y el formato antes del workout | En general 5 min. Va antes del workout, no entre sus minutos. |
| Workout | Duración del formato | La que marca el formato (EMOM 20 min, WOD, simulador). Sin recortes. |
| Transiciones por cambio | Cambiar de un bloque o ejercicio a otro | 2 min por cambio de ejercicio o de bloque (ver `GLOSARIO-DESCANSO.md`). |
| Estiramiento | Tiempo del bloque de estiramiento al final | El tiempo que trae la sesión (en general 5–10 min). |
| Holgura | Margen para imprevistos | 5–10 min al final del total. Siempre se añade, nunca se quita. |

Fórmula general:

> Duración = calentamiento + movilidad + fuerza/accesorios (con descansos
> en extremo alto) + preparación del workout + workout + transiciones +
> estiramiento + holgura, redondeado **hacia arriba** a bloques de 5 min.

Ejemplo de cálculo, no parámetro: calentamiento 5 + movilidad 10 +
principal 3 series con descanso alto de 3 min (3 × 3 min de descanso +
trabajo ≈ 12 min) + accesorios 2 ejercicios × 8 min ≈ 16 min +
transiciones 3 cambios × 2 min = 6 min + preparación del workout 5 +
workout EMOM 20 min + estiramiento 5 + holgura 5 = 84 min → redondeado
hacia arriba a **85 min**.

## Reglas de cálculo

- **Descansos en extremo alto**: en fuerza y accesorios, el descanso se
  toma en el extremo alto de su rango (por ejemplo, 3 min si el rango es
  2–3 min). El descanso preserva el estímulo (ver `GLOSARIO-DESCANSO.md`);
  calcularlo en el extremo bajo es apretar el tiempo a costa del
  entrenamiento.
- **No ser tan apretado en tiempo**: la estimación debe dar holgura
  real. Si el cálculo sale justo, se sube, no se baja. Mejor que sobre
  tiempo a que falte.
- **Redondeo a bloques de 5 min, siempre hacia arriba**: 82 min se
  reporta como 85 min, nunca como 80 min. El redondeo nunca recorta.
- **Holgura siempre**: 5–10 min de margen al final del total, para
  imprevistos (material, agua, interrupciones). Una sesión sin holgura
  es una sesión mal calculada.
- **Las transiciones se cuentan**: cada cambio de ejercicio o de bloque
  suma 2 min. No son tiempo muerto, son tiempo real de la sesión.

## Cuándo NO se puede calcular

- **Faltan bloques**: la sesión no trae uno o más bloques con su tiempo
  (por ejemplo, no trae duración del workout ni del calentamiento). No se
  estima lo que falta: se reporta "sin dato" y se indica qué bloque falta.
- **Falta el descanso de fuerza**: sin dato de descanso no se puede
  calcular la parte de fuerza. Se reporta "sin dato" salvo que el
  descanso se pueda razonar desde `GLOSARIO-DESCANSO.md` con las keywords
  del bloque.
- **Formato de workout sin duración**: un workout sin duración definida
  (por ejemplo, "hasta terminar" sin rondas ni tiempo) no se puede
  calcular.

En todos estos casos no se inventa duración: se reporta "sin dato" y se
indica qué falta para calcularla.

## Reglas generales

- La duración es por sesión, no por día ni por semana. Cada sesión tiene
  su propio cálculo desde sus propios bloques.
- La duración estimada no cambia con el check-in del atleta. El check-in
  (Readiness, sueño, dolor) decide el **ajuste** del día, no el tiempo
  que toma la sesión prescrita.
- Si el ajuste del día recorta volumen o carga, la duración se puede
  recalcular con los bloques ajustados, pero siempre con la misma
  fórmula y las mismas reglas.
- La duración estimada es una guía para planear el día, no un cronómetro
  del rendimiento: que la sesión tome más o menos no es en sí mismo
  bueno ni malo.
