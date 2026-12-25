# Control cuantitativo HYROX — borrador listo para aprobar (6 Dic 2026)

Propuesta hibrida (no solo GitHub + skill, porque Garmin/Coros/TrueCoach
no tienen API publica simple para jalar datos solos):

1. **Google Sheets** en ENTORNO DE ENTRENAMIENTO / METRICAS = fuente de verdad,
   una fila por dia. Plantilla: `metricas.csv` (columnas ya definidas).
2. **Script Python** `reporte_semanal.py`: carga aguda/cronica, ACWR,
   monotonia/strain, promedios 7d y semaforo. Lee el CSV exportado.
3. **Skill** `SKILL.md`: como Muse corre el contraste cada semana,
   que umbrales usa y que ajuste recomienda.

Pendiente de Lenin: crear el repo en GitHub con estos archivos y la Sheet
en Drive. Nada de eso se creo todavia; esto es el borrador local verificado.

Intervalos: diario para decidir hoy, semanal para medir progreso
(ventana principal), bloque de 4 semanas para tendencia real.

## Actualizacion automatica de las metricas del reloj (7 Dic 2026)

Ya no es solo manual cada manana. La operacion vive en GitHub y el
deposito en Sheets forma parte del mismo workflow, no es un paso a mano.

### Flujo completo

```
Garmin Connect
  -> GitHub Actions, workflow "Actualizar metricas Garmin"
     (automatico 07:00 CDMX, cron 0 13 * * * UTC, o manual: Actions >
     Run workflow, fecha opcional)
  -> leer_metricas_garmin.py: lee FC reposo, HRV, sueno (score y
     horas), Body Battery de la manana, Readiness, VO2max (solo si
     hay GPS), carga aguda 7d. Lo que Garmin no midio queda sin dato.
  -> metricas.csv (upsert por fecha) + ultimas-metricas.json
     (privados: ver «Datos privados»)
  -> depositar_en_sheets.py: POST action=depositMetrics al Apps
     Script desplegado, con los valores de ultimas-metricas.json.
     El Apps Script hace upsert por fecha en el control de Sheets
     del atleta (columnas A:AJ; A:Q originales intactas, R:AJ
     metricas del reloj ampliadas 7 Dic 2026). Al actualizar una
     fila existente nunca toca I:Q (datos del check-in del atleta).
     Correr dos veces el mismo dia no duplica la fila.
  -> Apps Script GET action=updateMetrics lee la ultima fila del
     control y la app la muestra en perfil y check-in.
```

- **Workflow:** `.github/workflows/actualizar-metricas-garmin.yml`
- **Scripts:** `leer_metricas_garmin.py` (lee Garmin) y
  `depositar_en_sheets.py` (deposita en Sheets). El deposito va
  DESPUES del commit en la repo, para que la lectura quede guardada
  aunque el deposito falle.
- **Apps Script:** `apps-script-sync.js` en la raiz de la repo (v2,
  con `updateMetrics`, `profiles`, `saveProfile` y `depositMetrics`).
  Es la misma version ya redesplegada; la repo estaba con la vieja.
- **Que actualiza:** FC reposo, HRV, sueno (score y horas),
  Body Battery de la manana, Readiness, VO2max (solo fecha, solo si
  hay GPS), carga aguda 7d, y las ampliadas R:AJ: HRV semanal y
  baseline, BB cargado/drenado/max/min, estres prom/max, SpO2,
  respiracion, pasos, distancia, kcal, minutos intensidad, fases
  de sueno (profundo/REM/ligero) y VO2max (columna AJ).

### Secrets y donde va cada uno (nunca en la repo)

| Secreto | Donde | Para que |
|---|---|---|
| `GARMIN_EMAIL` | GitHub Secret (repo > Settings > Secrets and variables > Actions) | Login a Garmin Connect |
| `GARMIN_PASSWORD` | GitHub Secret (mismo sitio) | Login a Garmin Connect |
| `METRICS_TOKEN` | GitHub Secret (mismo sitio) **Y** mismo valor en Apps Script > Project Settings > Script properties > `METRICS_TOKEN` | Autoriza el deposito en Sheets |

`METRICS_TOKEN` es un token aleatorio que genera Lenin, no una
contrasena de Google. Generarlo con: `openssl rand -hex 32`.
El mismo valor va en los dos sitios; si no coinciden, el deposito
falla con "Token no válido" y no se escribe nada.

`APPS_SCRIPT_URL` no es secreto: la URL /exec ya es publica en
`index.html` y va como valor por defecto en `depositar_en_sheets.py`.

### Por que HRV y Body Battery salian sin dato el 7 Dic 2026 (corregido)

No era que Garmin no los midiera: era el mismo tipo de bug que el
de readiness (lista vs dict), pero en los parsers.

- **HRV:** el parser buscaba `lastNightAvg` a nivel superior. La
  respuesta real de `get_hrv_data` es
  `{"hrvSummary": {"lastNightAvg": ..., "weeklyAvg": ...,
  "status": ..., "baseline": {...}}, "hrvReadings": [...]}`.
  Verificado en el modelo tipado `HrvData`/`HrvSummary` de la
  libreria instalada (`garminconnect/typed.py`) y en la doc publica
  de la API. Con la forma real, el parser viejo devolvia None.
- **Body Battery:** el parser asumia que `bb[0]` era un par
  `[timestamp, nivel]`. La respuesta real de `get_body_battery` es
  una lista con UN dict por dia:
  `[{"date": ..., "charged": ..., "drained": ...,
  "bodyBatteryValuesArray": [[timestamp, nivel], ...]}]`.
  Verificado en el modelo tipado `BodyBatteryEntry`. La manana es el
  PICO de la serie entre las 00:00 y las 12:00 hora local (valor al
  despertar), NO el primer par: a medianoche la bateria esta en su
  piso nocturno. 7 Dic 2026: medianoche 20, pico 72 a las 07:00,
  reloj 53 a las 10:56; el parser que tomaba el primer par mostraba
  20. Fallback: maximo del dia; comprobacion piso + cargado ≈ pico
  (20 + 53 = 73 ≈ 72). Ver `parse_body_battery` y el glosario.
- **VO2max null NO es bug:** Garmin solo estima VO2max con carreras
  GPS al aire libre; las carreras de noviembre fueron en Woodway /
  cinta (sin GPS), asi que aun no existe estimacion. Aparecera solo
  tras carreras GPS al aire libre.
- **Carga aguda null (resuelto 22 Dic 2026):** la respuesta real de
  `get_training_status` anida por dispositivo en
  `mostRecentTrainingStatus.latestTrainingStatusData.{deviceId}` con
  `trainingStatusFeedbackPhrase` y `acuteTrainingLoadDTO`
  (`dailyTrainingLoadAcute`, `dailyTrainingLoadChronic`, `acwrStatus`).
  El parser buscaba claves planas y devolvía null aunque el reloj
  marcara 293. `acwrStatus` es etiqueta; ACWR numérico solo si viene
  como número o si hay aguda y crónica reales.
- **Leccion estructural:** el parse ahora tambien va dentro de
  `safe()`: un formato inesperado ya no tumba todo el run, como
  paso con readiness. Y el merge solo pisa un valor si el nuevo no
  es None, para que el fallback de `get_stats` no se borre.

### Metricas nuevas (7 Dic 2026, ya en Sheets y en la app)

Ademas de las de antes, el script ahora lee (todo en
`metricas.csv` y `ultimas-metricas.json`) y el deposito las escribe
en el control en R:AJ; la app las muestra en el perfil, bloque
"Mas metricas del reloj" (solo las que traen valor). La division
reloj vs subjetivas queda para despues.

Columnas R:AJ del control (las 4 hojas, mismo encabezado):
R HRV semanal (ms), S HRV baseline bajo (ms), T HRV baseline alto
(ms), U BB cargado, V BB drenado, W BB max (0-100), X BB min
(0-100), Y Estres promedio (0-100), Z Estres max (0-100), AA SpO2
promedio (%), AB Respiracion promedio (rpm), AC Pasos, AD Distancia
(km), AE Kcal totales, AF Minutos intensidad, AG Sueno profundo (h),
AH Sueno REM (h), AI Sueno ligero (h), AJ VO2max (ml/kg/min).
Decision: ampliar en el mismo tab (A:AJ), no una pestana nueva,
para no romper lo que la app ya lee (A:H en updateMetrics, A:Q en
el check-in) y porque la hoja ya tenia 26 columnas de ancho.

| Metrica | Metodo | Verificado |
|---|---|---|
| HRV semanal, baseline bajo/alto | `get_hrv_data` | Si, modelo tipado `HrvSummary` |
| BB cargado, drenado, max, min | `get_body_battery` + `get_stats` | Si, `BodyBatteryEntry` / `DailyStats` |
| Estres promedio y maximo | `get_stats` | Si, `DailyStats` |
| SpO2 promedio | `get_spo2_data` | Si, la libreria convierte `lastSevenDaysAvgSpO2` |
| Respiracion promedio | `get_sleep_data` (DTO) + `get_respiration_data` | Si (DTO) / no verificado (endpoint) |
| Pasos, distancia km, kcal, minutos intensidad | `get_stats` | Si, `DailyStats` |
| Sueno profundo / REM / ligero (h) | `get_sleep_data` | Si, `DailySleepDTO` |
| Carga aguda/cronica, ACWR, estado entrenamiento | `get_training_status` anidado por deviceId | Si, forma verificada 22 Dic 2026; self-test `training_status_real` |

Probar: `python3 leer_metricas_garmin.py --self-test`.

### Si falla

- **Sin `METRICS_TOKEN`:** el paso "Depositar en Sheets" falla con
  mensaje claro (exit 2) y no deposita nada. La lectura queda en la
  repo, solo falta el deposito.
- **Token distinto en GitHub y en el script:** "Token no válido"
  (exit 3), no se escribe nada.
- **Todas las metricas nulas:** no se deposita una fila vacia.
- **Garmin pide MFA / captcha o cambia endpoints:** el login falla,
  el workflow falla sin escribir nada y queda visible en Actions.
  En ese caso, anotar la lectura matutina a mano en Sheets.
- **Probar sin red:** `python3 leer_metricas_garmin.py --self-test`.
  Probar el deposito sin escribir:
  `METRICS_TOKEN=ficticio python3 depositar_en_sheets.py --dry-run`.


## Datos privados (25 Dic 2026)

- `metricas.csv`, `ultimas-metricas.json` y `estatus-bandeja.json` son
  datos de salud y la repo es pública. Viven en la pestaña oculta
  «Reloj» del control de Lenin.
- `estado_privado.py traer` los baja antes de leer Garmin y
  `estado_privado.py guardar` los sube al terminar (Apps Script,
  `estadoReloj`, con METRICS_TOKEN). La app los lee con el código del
  atleta (`archivosReloj`).
- El primer guardado privado que sale bien retira los tres archivos de
  la repo. Mientras el Apps Script nuevo no esté desplegado, se siguen
  guardando en la repo como antes.
- Nunca se reemplaza el historial por uno con menos días.

## Estatus diario y contraste dominical en Bandeja (22 Dic 2026)

- `generar_estatus_bandeja.py` lee `metricas.csv` +
  `ultimas-metricas.json` y escribe `estatus-bandeja.json`
  (historial podado a 30 días, solo Lenin).
- Workflow «Actualizar metricas Garmin»: diario 07:00
  America/Mexico_City genera estatus del día; domingo 18:00
  America/Mexico_City genera contraste semanal sin releer Garmin.
  Activos en `.github/workflows/` desde el 25 Dic 2026.
- La app lee ese archivo solo en sesión de Lenin y lo enriquece
  con sesión de hoy, check-in y scores/splits/quiebres locales.
  Otros atletas arman diario/semanal desde sus propios datos.
- COROS de Temo vive en workflow separado
  (`actualizar-metricas-coros-temo.yml`, diario 07:10 CDMX):
  el run 61 falló en «Leer Coros de Temo» tras guardar/depositar
  lo de Lenin; aislarlo evita que tumbe su estatus, sin ocultar
  el fallo con continue-on-error.
- Probar sin red: `python3 generar_estatus_bandeja.py --self-test`.
