# Glosario — Qué mide cada métrica y para qué sirve (Fitness Lab HYROX)

Qué significa cada métrica que aparece en la app, qué mide y para
qué sirve. Sin valores inventados: aquí no hay rangos «normales» ni
umbrales propios; los rangos y zonas son los del fabricante del
reloj. Qué modelo arroja cada métrica está en `MODELOS-RELOJ.md`
(no en este archivo): una métrica que el modelo del atleta no arroja
no se muestra, nunca queda como tarjeta vacía.

La «i» de cada tarjeta de la app muestra el resumen de este archivo
(ver `METRIC_INFO` en `index.html`): al tocarla se lee qué mide esa
métrica y para qué es. Las tarjetas son: «Métricas del día», perfil
(FC máxima, modelo de reloj) y check-in compacto.

## Del reloj (objetivas, solo lectura)

### FC en reposo
Latidos por minuto al despertar, en reposo. Sube con fatiga o
enfermedad y baja con la adaptación al entreno. Sirve para ver si el
cuerpo viene recuperado. Se guarda con fecha y hora de la medición.

### HRV (VFC)
Variabilidad entre latidos durante el sueño, en ms. Refleja el
equilibrio del sistema nervioso: baja con estrés y fatiga, alta con
buena recuperación. Si el reloj no da estado (media nocturna sin
línea base), se guarda el número y se marca «sin estado».

### HRV semanal
Media de HRV de los últimos 7 días. Da el contexto del valor de
anoche: una noche baja dentro de una semana estable pesa menos.

### HRV baseline bajo / alto
Límites inferior y superior del rango basal personal del reloj. El
HRV de anoche se compara contra este rango, no contra un número fijo.

### Body Battery
Energía disponible del cuerpo, de 0 a 100. Se carga durmiendo y se
gasta con el esfuerzo y el estrés. Sirve para decidir cuánto
exigirle al día. El valor de la mañana es el pico de la serie entre
las 00:00 y las 12:00 (al despertar), nunca la primera lectura de
medianoche (ver `GLOSARIO-METRICAS-RELOJ.md`).

### Body Battery actual
El valor que marca el reloj AL MOMENTO de la lectura: el último valor
de la serie del día, con su hora. No es el de la mañana ni el máx.

### Body Battery cargado / drenado
Cuánto recuperó (cargado) y gastó (drenado) la batería del cuerpo.
Son acumulados del día, no el nivel final.

### Body Battery máx / mín
Pico y piso de Body Battery del día. El máx suele ser al despertar;
el mín, de noche.

### Readiness (Predisposición para entrenar, Garmin)
Qué tan listo está el cuerpo para entrenar hoy, de 0 a 100. El reloj
ya pondera sueño, recuperación, HRV y carga: sirve para ajustar la
sesión del día. Es métrica Garmin; Coros no la tiene (tiene su
Recovery %, que no es lo mismo y no se traduce).

### Score de sueño
Calidad del sueño de anoche, de 0 a 100. Resume duración, fases y
regularidad. Sirve para ver si la noche recuperó.

### Sueño (horas)
Horas dormidas anoche. Junto al score, dice si la cantidad alcanzó
para recuperar.

### Sueño profundo / REM / ligero
Horas de cada fase del sueño de la noche anterior. El profundo es la
fase más reparadora para el cuerpo; el REM es la fase de los sueños;
el ligero es la fase más larga. Sirven para ver cómo se repartió la
noche entre fases.

### VO2 máx
Capacidad aeróbica estimada por el reloj, en ml/kg/min. Solo existe
con carreras GPS al aire libre; sin GPS, queda «sin dato». Sirve para
seguir la forma aeróbica mes a mes. Solo fecha, sin hora. Coros lo
llama «Fitness Level»: es su equivalente propio, no se traduce a
«VO2 máx».

### Altitud de entrenamiento
Altitud a la que se entrenó, en metros. Sirve para leer el esfuerzo
en altura (el aire rinde menos) y no comparar ritmos con el llano.
La ubicación solo aparece si el reloj la arroja (GPS); nunca se
deduce.

### Estrés
Nivel de estrés del día según el reloj, de 0 a 100. Sube con
esfuerzo, tensión o mala recuperación. Sirve para ver la carga total,
no solo la del entreno.

### SpO2
Saturación de oxígeno en sangre, en %. El reloj la mide sobre todo
durmiendo. Sirve como señal de aclimatación en altura y de salud
general.

### Respiración
Respiraciones por minuto, medidas durante el sueño. Sube con
enfermedad o esfuerzo acumulado. Sirve como señal temprana de que
algo viene.

### Pasos
Pasos totales del día. Miden la actividad fuera del entreno. Sirven
para ver si el día fue activo o sedentario.

### Distancia
Distancia total recorrida en el día, en km. Es la suma de caminar,
correr y moverse. Sirve para ver el volumen de movimiento.

### kcal totales
Energía gastada en el día, en kilocalorías. Incluye metabolismo basal
y actividad. Sirve para contrastar gasto con comida.

### Minutos de intensidad
Minutos del día con esfuerzo moderado o alto. Sirven para ver si el
día sumó estímulo, además del entreno.

### Carga aguda (7 días)
Suma de carga de los últimos 7 días (duración por intensidad).
Sirve para sumar la semana y no pasarse de volumen. Garmin la llama
Acute Load; Coros, Training Load / Load Impact (su propia escala,
no equivalente numérica).

### ACWR / Load Ratio
Relación entre la carga de esta semana y el promedio de las últimas
semanas. Sirve para ver si la carga subió de golpe (riesgo) o se
mantiene. En Garmin aparece como Load Ratio; en Coros no existe esa
etiqueta (lo más cercano es comparar Load Impact de 7 días con Base
Fitness de 42 días, sin equivalencia).

### Estado de entrenamiento (Training Status)
Etiqueta de tendencia del reloj (Productivo, Mantenimiento,
Recuperación, Tenso…). Se lee en el contraste semanal, no cambia la
sesión de hoy por sí solo. Coros tiene su propio Training Status con
etiquetas distintas (Excessive, Optimized, Maintaining, Recovery,
Performance): no se traducen las etiquetas de una marca a la otra.

### Rendimiento (Performance Condition, Garmin)
Condición de rendimiento durante una actividad, de −20 a +20. Solo
vale para la actividad en la que se midió, nunca como dato de la
mañana. Coros no tiene esta métrica.

### Puntuación de resistencia (Endurance Score, Garmin)
Capacidad de sostener esfuerzo prolongado, según VO2 máx y cargas.
Es un dato de largo plazo: se sigue mes a mes, no día a día. Coros
no la tiene (su Marathon Level es un predictor de carrera, no una
puntuación de resistencia).

### Recovery % (Coros, EvoLab)
Porcentaje de recuperación propio de Coros, calculado desde carga de
entrenamiento y forma física; el sueño y el HRV se reportan aparte.
No es el Readiness de Garmin ni el Body Battery: no se traduce.

### Base Fitness / Fatiga (Coros, EvoLab)
Base Fitness es la forma de largo plazo (carga de 42 días); Fatiga
es la diferencia entre la carga de 7 días y la base. Sirven para ver
si la semana pesa más que lo habitual. No tienen equivalente con
nombre Garmin.

## Del atleta (subjetivas, las escribe él)

No vienen del reloj. Son percepción del atleta y se contrastan con
las objetivas; si discrepan, se reporta, no se promedia ni se corrige
el dato del reloj.

### Energía (1–10)
Cómo te sientes hoy. Sirve para contrastarla con Readiness y Body
Battery.

### Dolor / molestia (0–10)
Dolor o molestia de hoy. Sirve para frenar a tiempo si algo duele
más de lo normal.

### Motivación (1–10)
Ganas de entrenar hoy. Sirve para ver si el freno es físico o de
ánimo.

### RPE sesión (1–10)
Esfuerzo percibido de la sesión. Sirve para contrastar lo planeado
con lo que costó de verdad.

### Duración (min)
Minutos que duró la sesión. Sirve para sumar el volumen de la
semana.

### Carga (check-in)
Carga que el atleta anota para la sesión. No es la carga del reloj:
es el registro manual del día.

## Del perfil (datos, no métricas del día)

### FC máxima (si se conoce)
Frecuencia cardiaca máxima del atleta, solo si la conoce (prueba o
registro del reloj). Sirve para calcular sus zonas; si no se conoce,
se deja sin dato, nunca se estima.

### Modelo de reloj
El modelo exacto del reloj del atleta. La app solo muestra las
métricas que ese modelo mide: si el reloj no arroja una métrica, su
tarjeta no aparece, no queda vacía. Ver `MODELOS-RELOJ.md`.
