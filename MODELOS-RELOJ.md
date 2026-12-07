# Catálogo — Modelos de reloj (Fitness Lab HYROX)

Qué métricas arroja cada modelo de reloj, para que la app y las skills
solo busquen y muestren lo que el reloj del atleta realmente mide.
Un reloj sencillo NO debe mostrar tarjetas vacías de métricas que no
mide: ese campo queda fuera del panel, no en «sin dato» visible.

Leyenda: **✓** lo arroja el modelo (verificado en las fuentes de
abajo) · **✗** no es función de ese modelo · **?** no verificado
contra manual / Garmin Connect / Training Hub — no mostrar hasta
verificarlo, no suponerlo.

Verificado: 7 Dic 2026. Fuentes al final del archivo.

## Regla central

1. **El modelo del reloj vive en el perfil del atleta** (campo
   `modeloReloj`, ya creado en el perfil, commit 5c8ac24). Es un dato
   del perfil, como la disciplina o el foco.
2. La app lee este catálogo antes de pintar una tarjeta
   (`WATCH_MODEL_METRICS` / `modelSupportsMetric` en `index.html`,
   en `renderDayMetrics`): si el modelo no arroja la métrica, no se
   pinta. Si el modelo está vacío o no está catalogado, no se oculta
   nada por desconocido.
3. Que el modelo arroje una métrica no garantiza que venga en cada
   lectura: si ese día no se midió / no se sincronizó / no se estimó,
   queda «sin dato» (ver `GLOSARIO-METRICAS-RELOJ.md`).
4. Cada marca tiene sus propias métricas: **no se mapean etiquetas de
   Garmin sobre un Coros ni viceversa**. Sin equivalencia verificada,
   no se traduce. Lo que cada métrica significa está en
   `GLOSARIO-METRICAS.md`.
5. Las «?» no entran al filtro de la app hasta verificarse: una
   métrica «?» solo se muestra si llega un valor real (las ampliadas
   solo se pintan con valor), nunca como tarjeta fija.

## Garmin

| Métrica | Fénix 8 (Lenin) | Forerunner 955 | Forerunner 255 |
|---|---|---|---|
| FC en reposo | ✓ | ✓ | ✓ |
| HRV + estado de HRV | ✓ | ✓ | ✓ |
| HRV semanal / baseline | ✓ | ✓ | ✓ |
| Body Battery (+ cargado / drenado / máx / mín) | ✓ | ✓ | ✓ |
| Predisposición para entrenar (Readiness) | ✓ | ✓ | ✗ (el 955 fue el primer Forerunner con Readiness; el 255 no lo trae) |
| Estado de entrenamiento | ✓ | ✓ | ✓ |
| Rendimiento (Performance Condition) | ✓ | ✓ | ✓ |
| VO2máx (carrera / ciclismo) | ✓ | ✓ | ✓ |
| SpO2 | ✓ | ✓ | ✓ |
| Sueño por fases + score | ✓ | ✓ | ✓ |
| Puntuación de resistencia (Endurance Score) | ✓ | ✓ (llegó en actualización de firmware, sep 2023) | ✗ |
| Hill Score | ✓ | ✓ | ✗ |
| Carga aguda 7d | ✓ | ✓ | ✓ |
| Load Ratio (ACWR) | ✓ | ✓ | ? (carga aguda sí; el ratio no aparece en la tabla consultada del 255) |
| Altitud / ubicación (GPS) | ✓ | ✓ | ✓ |
| Estrés todo el día | ✓ | ✓ | ✓ |
| Respiración | ✓ | ✓ | ✓ |
| Pasos / distancia / kcal | ✓ | ✓ | ✓ |
| Minutos de intensidad | ✓ | ✓ | ✓ |

## Coros — con sus nombres propios, sin traducir a Garmin

Coros no tiene Body Battery, Readiness ni Endurance Score de Garmin:
tiene sus propias métricas (EvoLab). No hay equivalencia 1:1, así que
no se traduce ninguna etiqueta de Garmin a Coros.

| Métrica (nombre Coros) | Pace 3 | Apex 2 | Vertix 2 |
|---|---|---|---|
| FC en reposo | ✓ | ✓ | ✓ |
| HRV nocturno (Overnight HRV, RMSSD) | ✓ | ? (manual HRV Index verificado; el nocturno continuo no está verificado en este modelo) | ? (manual HRV Index verificado; el nocturno continuo no está verificado en este modelo) |
| HRV Index manual (60 s) | ? | ✓ (óptico; en el Pro, por ECG) | ✓ (por ECG) |
| Recovery % (EvoLab, propio) | ✓ | ✓ | ✓ |
| Tiempo de recuperación | ✓ | ✓ | ✓ |
| Training Load / Load Impact 7d / Base Fitness 42d / Fatiga | ✓ | ✓ | ✓ |
| Training Status (etiquetas propias) | ✓ | ✓ | ✓ |
| Fitness Level (equivalente propio de VO2 máx; NO se muestra como «VO2 máx») | ✓ | ✓ | ✓ |
| Race Predictor / Marathon Level | ✓ | ✓ | ✓ |
| Running Power (muñeca) | ✓ | ✓ | ✓ |
| SpO2 | ✓ | ✓ | ✓ |
| Sueño por fases + Sleep Score | ✓ | ✓ | ✓ |
| Estrés todo el día | ? (Sleep Stress sí existe; el de todo el día no está verificado) | ? | ✓ |
| Respiración | ? (solo en Wellness Check bajo demanda; no continuo verificado) | ? (igual que Pace 3) | ? (igual que Pace 3) |
| Pasos / distancia / kcal | ✓ | ✓ | ✓ |
| Altitud (barómetro) | ✓ | ✓ | ✓ |
| Body Battery / Readiness / Endurance Score / Performance Condition (Garmin) | ✗ | ✗ | ✗ |
| Minutos de intensidad (Garmin) | ✗ (ese concepto no existe en Coros) | ✗ | ✗ |

Notas Coros:

- El acceso a Coros de Lenin sigue sin establecerse (Dic 2026) y
  ningún export se ha recibido: el primer paso para resolver las «?»
  es ese export de Training Hub / .FIT.
- El Pace 3 fue descontinuado por Coros en febrero de 2026 (sigue en
  uso; sus métricas no cambian por eso).
- Apex 2 base no tiene sensor ECG; el Apex 2 Pro sí (igual que el
  Vertix 2). El HRV Index manual del base es por sensor óptico.
- Vertix 2: las lecturas de HRV son manuales, no automáticas, según
  las revisiones consultadas (el nocturno continuo queda «?» hasta
  verificar el firmware actual).

## Relojes sencillos — ejemplo de aplicación de la regla

Un reloj que solo mide FC, sueño y pasos (sin HRV, sin Readiness, sin
Body Battery) muestra en «Métricas del día» solo FC, sueño y pasos.
No aparecen tarjetas vacías de HRV, Readiness ni Body Battery, y el
bloque «Entreno» no se pinta para ese atleta: no hay panel que
presentar. Si el atleta cambia de modelo, se actualiza `reloj_modelo`
en su perfil y el catálogo decide de nuevo qué se muestra.

## Fuentes (7 Dic 2026)

Garmin Fénix 8:

- Manual del Fénix 8 (Training Readiness, Endurance Score, Training
  Status, HRV Status): https://www.manualslib.com/manual/3576973/Garmin-Fenix-8-Series.html?page=93
- Especificaciones (Endurance Score, Training Readiness, Training
  Status, HRV Status, Body Battery, Pulse Ox, respiración, estrés,
  minutos de intensidad): https://gpspro.eu/products/en/285/1015455/sort/1/filter/0_0_0_2905/Fenix-8-51-mm-AMOLED-Slate-Gray-HRM-200-Sensor-sports-watch.html
- Minutos de intensidad, compatibilidad por modelo (Fénix 8, FR 255,
  FR 955): https://support.garmin.com/en-ZA/?faq=pNU9nnDzzGAHmEavp9rpY8&productID=679335&tab=topics

Garmin Forerunner 955:

- Página oficial de Garmin (Training Readiness, Endurance Score, Hill
  Score, Training Status, Acute Load): https://www.garmin-india.com/p/010-02638-H0
- Tabla de especificaciones (Training readiness Yes, Endurance score
  Yes, Load ratio Yes, VO2 Max Yes): https://rununited.com/garmin-forerunner-955-solar-black-smartwatch-010-02638-00
- Manual del 955 (Intensity minutes): https://www.libble.eu/garmin-forerunner-955/online-manual-1030596/?page=0029
- Endurance Score llegó al 955 en la actualización de sep 2023:
  https://woo.gpscentral.ca/product/garmin-forerunner-955-solar/

Garmin Forerunner 255:

- Tabla de especificaciones (Training Readiness No, Endurance Score
  No, Hill Score No, Real-Time Stamina No, Performance Condition Yes,
  Body Battery Yes): https://gadgetsandwearables.com/technical-specs/garmin-forerunner-255/
- Página de distribuidor Garmin (HRV Status, Training Status, Acute
  Load, Performance Condition): https://www.garmincyprus.com/product/forerunner-255/
- Tabla de especificaciones (Pulse Ox, respiración, Sleep Score,
  Body Battery, HRV Status): https://backpackeroutdoors.com/products/forerunner-255?srsltid=AfmBOopVprqIt2NJxaJd_h0d2bjsVufmeCfIxPmkHy8JibK6pZvT_6gc

Coros Pace 3:

- EvoLab (Training Load, Recovery, Base Fitness, Race Predictor),
  HRV nocturno, sueño por fases, SpO2: https://lifestack.ai/blog/coros-pace-3-review
- EvoLab, VO2 Max, SpO2, sueño: https://www.wareable.com/sport/coros-pace-3-review
- HRV nocturno (RMSSD), Sleep Score, Fitness Level, Training Load
  (TRIMP), Training Status 7d/42d, Wellness Check (respiración,
  SpO2, estrés bajo demanda): https://knowyourprime.com/coros
- Training Load, Running Fitness, Recovery Timer, Load Impact, Base
  Fitness, Fatiga, Training Status, Marathon Level: https://watches.downto1.com/first-30-days/coros-pace-3

Coros Apex 2 / Vertix 2:

- Apex 2 = mismo software que Vertix 2; HRV manual, SpO2:
  https://www.dcrainmaker.com/2022/11/coros-apex-depth-review.html
- Apex 2 Pro: sensor ECG, HRV Index 0–100:
  https://www.wareable.com/sport/coros-apex-2-pro-review
- Vertix 2: ECG, HRV manual 60 s, SpO2, EvoLab:
  https://www.dcrainmaker.com/2021/08/coros-vertix-review.html
- Vertix 2: sensores, SpO2, HRV Index, altitud:
  https://the5krunner.com/2021/08/17/coros-vertix-2-review/
- Vertix 2: HRV manual en lugar de automático:
  https://www.tomsguide.com/reviews/coros-vertix-2
- Vertix 2: SpO2 24 h, estrés, EvoLab, recuperación:
  https://watchard.com/coros-vertix-2-wvtx2-blk-smartwatch

Lecturas reales de Lenin (Fénix 8, 7 Dic 2026): FC 47, HRV 83,
Body Battery 72, Readiness 56, sueño 75 / 8.45 h.

## Pasos pendientes (no hechos en este trabajo)

- [x] Añadir el campo `reloj_modelo` al perfil del atleta (app +
  Apps Script + hoja de perfiles) — hecho en commit 5c8ac24; falta
  pedirle a cada atleta su modelo exacto.
- [x] Resolver los «?» de Forerunner 955 / 255 (Endurance Score) —
  resuelto 7 Dic 2026: 955 ✓, 255 ✗.
- [ ] Resolver las «?» restantes: Load Ratio del FR 255; HRV
  nocturno del Apex 2 / Vertix 2; respiración y estrés de todo el
  día en Coros. Se resuelven mirando el reloj / Garmin Connect /
  Training Hub del atleta, nunca suponiéndolas.
- [ ] Verificar el catálogo Coros contra Training Hub cuando llegue
  el export (el acceso a Coros sigue sin establecerse).
- [x] Que la app filtre las tarjetas de «Métricas del día» según
  este catálogo — hecho en este paso (`modelSupportsMetric`).
- [ ] Lo mismo para el futuro bloque «Entreno»: solo los campos que
  el modelo arroja.
