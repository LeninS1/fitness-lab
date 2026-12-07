# Skill: metricas_reloj_hyrox

Leer las métricas del reloj (Garmin / Coros) para Fitness Lab HYROX,
guardarlas con su fecha y contrastarlas con los scores subjetivos del
atleta. Sin inventar datos.

Fuente de verdad: `GLOSARIO-METRICAS-RELOJ.md` y
`GLOSARIO-METRICAS.md` (qué mide cada métrica y para qué sirve), y
`MODELOS-RELOJ.md` (qué arroja cada modelo).
Las métricas del reloj son solo lectura: el atleta nunca las edita.

## Procedimiento

1. Leer la fuente: Garmin Connect / Coros Training Hub, o el archivo de
   control del atleta (un archivo por atleta, en Drive / MÉTRICAS).
   Anotar la fuente y la fecha de la lectura.
2. Para cada métrica, leer valor + fecha, y hora cuando aplique:
   - **FC en reposo**: valor en ppm, con fecha y hora de la medición
     (dato de la mañana, al despertar).
   - **VO2máx**: valor en ml/kg/min, únicamente con fecha, sin hora.
     Solo existe si hay carreras GPS al aire libre; sin GPS, queda
     "sin dato".
   - **Sueño**: score 0–100 y horas, con fecha de la noche a la que
     corresponde.
   - **HRV (VFC)**: media nocturna en ms, con fecha. Si el reloj no da
     estado, guardar el número y marcar "sin estado".
   - **Body Battery**: valor 0–100 de la mañana, con fecha y hora si la hay.
   - **Readiness**: valor 0–100, con fecha.
   - **Carga aguda 7d**: puntos, con fecha del día y ventana de 7 días.
   - **Altitud de entrenamiento**: metros, con fecha y hora de la sesión.
   - **Ubicación**: solo si el reloj la arroja (GPS de la sesión). Si no
     la arroja, dejar "sin dato". Nunca deducirla por el gimnasio o la
     ciudad del atleta.
3. Si una métrica no fue medida, no se estimó o no se sincronizó, dejar
   "sin dato" y reportarlo. No inventar, no aproximar, no copiar el dato
   del día anterior.
4. En el perfil del atleta, mostrar junto a cada valor su fecha (y hora
   cuando aplique) en texto pequeño, con menos contraste, alineada a la
   derecha del mismo renglón del valor. FC en reposo: fecha y hora.
   VO2máx: solo fecha. Altitud: fecha y hora de la sesión, y ubicación
   si el reloj la arrojó.
5. Contrastar objetivo contra subjetivo: métrica del reloj contra score
   del check-in del atleta (energía, dolor, motivación, sueño percibido).
   Si discrepan (por ejemplo, Readiness bajo y energía alta), reportarlo
   tal cual; no promediar ni corregir el dato del reloj.
6. Usar las métricas para el ajuste del día / semana, según la skill de
   control cuantitativo: Readiness bajo o Body Battery bajo → recortar;
   carga aguda fuera de rango → ajustar volumen. El ajuste se decide con
   los datos, no se inventa.

## Regla por modelo de reloj (7 Dic 2026)

**La app solo muestra las métricas que el modelo del atleta (campo
`modeloReloj` del perfil, ya creado) arroja, nunca tarjetas vacías.**
Implementado en `index.html` (`WATCH_MODEL_METRICS` /
`modelSupportsMetric`, en `renderDayMetrics`): si el modelo no arroja
la métrica, la tarjeta no se pinta; si el modelo está vacío o no está
catalogado, no se oculta nada por desconocido. Las métricas «?» del
catálogo no entran al filtro hasta verificarse. Cada tarjeta lleva
además una «i» sutil en la esquina superior derecha que al tocarla
muestra qué mide esa métrica y para qué sirve (`METRIC_INFO` en
`index.html`, textos en `GLOSARIO-METRICAS.md`); también en el perfil
(FC máxima, modelo de reloj) y en el check-in compacto. Los campos
subjetivos del check-in (energía, dolor, motivación, RPE, carga,
duración) llevan su propia «i» y nunca se filtran por modelo: son
percepción del atleta, no del reloj. No se mapean etiquetas de Garmin
sobre un Coros ni viceversa.

## Ejemplos

- **FC en reposo 43 ppm, 6 Dic 2026, 06:40** (Lenin, Garmin): se guarda
  con fecha y hora, se muestra a la derecha del valor en el perfil.
- **VO2máx sin estimación** (Lenin, Dic 2026): sin carreras GPS al aire
  libre, el reloj no lo estima → "sin dato", no se pone un número.
- **Altitud 2,150 m, sesión 6 Dic, ubicación solo si el GPS la arrojó**:
  si el reloj no trae ubicación, se deja sin dato.
- **HRV media nocturna 92 ms, sin estado**: se guarda el número y se
  marca "sin estado".

## Lo que no se hace

- No inventar métricas que el reloj no midió ni estimó.
- No mostrar tarjetas de métricas que el modelo del atleta no arroja
  (ver la regla por modelo arriba y `MODELOS-RELOJ.md`).
- No poner fecha y hora a VO2máx: solo fecha.
- No deducir ubicación si el reloj no la arroja.
- No dejar que el atleta edite las métricas del reloj.
- No usar el dato del día anterior como si fuera el de hoy.

## Disparar la lectura desde el botón «Actualizar métricas» (7 Dic 2026)

El botón ya no obliga a ir a GitHub Actions. Flujo completo:

1. La app (estática, pública) hace POST al Apps Script con
   `{action:"triggerWorkflow", athlete, code}`. La app NUNCA guarda el
   token de GitHub: en una página pública sería público.
2. El Apps Script valida el código contra Accesos y que el atleta sea
   `lenin`, y llama a la API de GitHub
   `POST /repos/LeninS1/fitness-lab/actions/workflows/actualizar-metricas-garmin.yml/dispatches`
   con `{ref:"main", inputs:{fecha:""}}`, usando el token guardado solo en
   Propiedades del script (`GITHUB_TOKEN`). GitHub responde 204, sin run id.
3. La app consulta cada 10 s `GET ?action=workflowStatus` (último run:
   status, conclusion, created_at) hasta que termina (máx. ~2 min).
4. Solo entonces llama a `updateMetrics` y muestra los valores.
5. Si ya hay un run en curso, no se dispara otro: se devuelve
   `{alreadyRunning:true}` y la app espera a ese run.
6. Si `GITHUB_TOKEN` no está configurado, el botón cae de forma honesta a
   leer solo la última fila depositada (`updateMetrics`) y avisa que falta
   configurar el token.

LIMITACIÓN: el workflow lee SOLO la cuenta de Garmin de Lenin (Secrets
`GARMIN_EMAIL`/`GARMIN_PASSWORD` son solo suyos). `triggerWorkflow`
rechaza a cualquier atleta que no sea Lenin. Para los demás atletas la vía
sigue siendo el archivo .FIT o su propio workflow con sus Secrets.
