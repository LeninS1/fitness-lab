# Glosario — Métricas del reloj (Fitness Lab HYROX)

Variable **Métrica del reloj**: dato objetivo que viene del reloj o la
banda (Garmin / Coros), no del atleta. El atleta no lo edita.
Se lee, se guarda con su fecha, y se usa para contrastar con los scores
subjetivos del check-in. Nunca se inventa.

## Qué métricas se leen

| Métrica | Unidad | Qué dice |
|---|---|---|
| FC en reposo | ppm | Latidos por minuto en reposo. Sube con fatiga, baja con adaptación. |
| VO2máx | ml/kg/min | Capacidad aeróbica estimada por el reloj. Solo con carreras GPS al aire libre. |
| Sueño | score 0–100 y horas | Calidad y duración del sueño de la noche anterior. |
| HRV (VFC) | ms | Variabilidad de la frecuencia cardiaca nocturna. Baja con estrés/fatiga. |
| Body Battery | 0–100 | Energía disponible al despertar: el PICO de la serie entre las 00:00 y las 12:00 hora local (el valor al despertar). NUNCA la primera lectura de medianoche, que es el piso nocturno (7 Dic 2026: medianoche 20, pico 72 a las 07:00, reloj 53 a las 10:56; el parser viejo mostraba 20). Fallback si no hay marcas de hora de mañana: máximo del día; comprobación: piso + cargado ≈ pico (20 + 53 = 73 ≈ 72). |
| Readiness | 0–100 | Qué tan listo está el cuerpo para entrenar hoy. |
| Carga aguda 7d | puntos | Suma de carga de los últimos 7 días. |
| Altitud de entrenamiento | m | Altitud a la que se entrenó. |
| Ubicación | lugar | Dónde se entrenó, solo si el reloj la arroja (GPS). |
| HRV semanal | ms | Media de HRV de la última semana; contexto del valor de anoche. |
| HRV baseline bajo / alto | ms | Rango basal personal del reloj; anoche dentro o fuera de rango. |
| BB cargado / drenado | puntos | Cuánto recuperó (cargado) y gastó (drenado) la batería del cuerpo. |
| BB máx / mín | 0–100 | Pico y piso de Body Battery del día. |
| Estrés promedio / máx | 0–100 | Nivel de estrés del día según el reloj. |
| SpO2 promedio | % | Saturación de oxígeno media. |
| Respiración promedio | rpm | Respiraciones por minuto (sueño). |
| Pasos / Distancia / Kcal | pasos, km, kcal | Actividad total del día. |
| Minutos de intensidad | min | Minutos de intensidad del día. |
| Sueño profundo / REM / ligero | h | Fases del sueño de la noche anterior. |

Las ampliadas viven en el control de Sheets en R:AJ (A:Q intactas) y se
muestran en el perfil, bloque "Más métricas del reloj", solo las que
traen valor. La división reloj vs subjetivas queda para después.

## Fecha y hora de cada dato

Cada métrica se guarda con su fecha, y algunas con su hora, porque un
dato sin fecha no sirve para contrastar con el entrenamiento de ese día:

- **FC en reposo**: fecha y hora de la medición. Es un dato de la mañana,
  al despertar; la hora importa porque cambia durante el día.
- **VO2máx**: únicamente fecha, no fecha y hora. Es una estimación que
  cambia despacio, no un dato de un momento del día.
- **Sueño, HRV, Body Battery, Readiness**: fecha de la noche / mañana a la
  que corresponden, con hora de despertar si la hay.
- **Carga**: fecha del día que cubre, y ventana (7 días) que suma.
- **Altitud de entrenamiento**: fecha y hora de la sesión, y ubicación si
  el reloj la arroja. Si el reloj no arroja ubicación, se deja sin dato,
  no se inventa.

En el perfil del atleta, junto a cada valor, se muestra esa fecha (y hora
cuando aplica) en texto pequeño, con menos contraste, alineada a la derecha
del mismo renglón del valor.

**Formato de fecha y hora (7 Dic 2026):** siempre "7 dic · 09:36" —
día, mes corto en español, hora y minuto. NUNCA segundos ni zona
horaria ("GMT-06:00" no debe llegar a la app). Un Date de Sheets
stringificado llegaba como "Sun Dec 06 2026 18:00:00 GMT-0600...";
el Apps Script ahora lo formatea a "7 dic 2026" (la hora no se
inventa: Sheets solo guarda la fecha). En el JSON del workflow,
`fecha_lectura` y `fc_reposo_fecha_hora` usan el mismo formato.

## Reglas generales

- Sin dato, no se inventa: si el reloj no midió, no estimó o no sincronizó,
  la métrica queda "sin dato" y se reporta.
- VO2máx sin carreras GPS al aire libre no existe: el reloj no lo estima
  solo con cinta. No se pone un número aproximado.
- HRV sin estado: si el reloj no da estado (por ejemplo, media nocturna
  sin línea base), se guarda el número y se marca "sin estado".
- La ubicación solo aparece si el reloj la arroja (GPS de la sesión).
  Nunca se deduce la ubicación por el nombre del gimnasio ni por la ciudad
  del atleta.
- Las métricas del reloj son solo lectura. El atleta edita sus datos
  personales (edad, peso, estatura, disciplina, foco); nunca las métricas.
- El contraste es: métrica objetiva del reloj contra score subjetivo del
  atleta (energía, dolor, motivación). Si discrepan, se reporta, no se
  promedia ni se corrige el dato del reloj.

## Disparo desde la app (7 Dic 2026)

- **Botón «Actualizar métricas»**: ya no abre GitHub. Dispara el workflow
  desde la app: app → Apps Script (`triggerWorkflow`) → API de GitHub
  (`workflow_dispatch`) → workflow lee Garmin → deposita en Sheets →
  app consulta `workflowStatus` cada 10 s → `updateMetrics` muestra los
  valores. Estados honestos: lanzando, leyendo el reloj, listo o falló.
- **GITHUB_TOKEN**: token de GitHub guardado SOLO en Propiedades del
  script. Necesita permiso «Actions: Read and write» (fine-grained, solo
  este repo) o scope `workflow` (classic PAT). Nunca va en la repo, en
  Sheets ni en el código de la app.
- **Solo Lenin**: el workflow lee solo su Garmin. El botón de otro atleta
  no dispara la lectura de su reloj; para ellos sigue el .FIT.
