# Skill: entreno_hyrox

Presentar el panel «Entreno» de Garmin (Fénix 8) en Fitness Lab HYROX:
varias lecturas del reloj juntas, tal cual las da Garmin, sin inventar
una ponderación nueva y sin mostrar tarjetas vacías de lo que el reloj
del atleta no mide.

Fuente de verdad: `GLOSARIO-ENTRENO.md` y `MODELOS-RELOJ.md`.
Regla de oro: Garmin ya pondera el Readiness; Fitness Lab no crea un
segundo índice con estos campos.

## Qué es el panel

El bloque «Entreno» del reloj no es una métrica sola, es un panel:

- **Predisposición para entrenar (Training Readiness)**: 1–100, con
  5 zonas de Garmin: 95–100 Óptima, 75–94 Alta, 50–74 Moderada,
  25–49 Baja, 1–24 Deficiente. Ejemplo real: Lenin, 7 Dic 2026,
  Readiness 56 → Moderada.
- **Estado de entrenamiento (Training Status)**: etiqueta de tendencia
  (En forma, Productivo, Mantenimiento, Recuperación, Tenso,
  Improductivo, Desentrenamiento, Sobreentrenamiento, Sin estado).
  Ejemplo real: Lenin, 7 Dic 2026, el reloj marcaba «Mantenimiento».
- **Rendimiento (Performance Condition)**: −20 a +20, medido DURANTE
  una actividad; se presenta con la fecha de esa actividad, nunca
  como dato de la mañana.
- **Última actividad**: nombre + fecha + duración, del historial de
  actividades del reloj.
- **Puntuación de resistencia (Endurance Score)**: capacidad de
  sostener esfuerzo prolongado (VO2máx, cargas y otros factores);
  dato de largo plazo, zonas cualitativas de Garmin.

## Procedimiento

1. Leer el modelo de reloj del perfil del atleta (campo
   `modeloReloj`, ya creado en el perfil, commit 5c8ac24) y
   consultarlo en `MODELOS-RELOJ.md`. **Regla: la app solo muestra
   las métricas que ese modelo realmente arroja, nunca tarjetas
   vacías.** En la app esto ya está implementado
   (`WATCH_MODEL_METRICS` / `modelSupportsMetric` en `index.html`,
   en `renderDayMetrics`): si el modelo no arroja la métrica, la
   tarjeta no se pinta. Si el modelo está vacío o no está
   catalogado, no se oculta nada por desconocido. Un reloj sencillo
   NO muestra tarjetas vacías de métricas que no mide: el campo
   queda fuera del panel, no en «sin dato» visible. Las métricas
   «?» del catálogo no entran al filtro hasta verificarse.
2. Leer cada campo de la última lectura (`ultimas-metricas.json` /
   control de Sheets del atleta), con su fecha (y hora cuando aplique):
   Readiness y Estado con fecha del día; Rendimiento y Última
   actividad con fecha de esa actividad; Resistencia con fecha de la
   última estimación del reloj.
3. Presentar cada valor tal cual lo da Garmin, con su zona o etiqueta
   de Garmin. No convertir, no promediar, no re-ponderar.
4. Si un campo no viene en la lectura, dejar «sin dato» y reportarlo
   (qué campo falta y por qué: el reloj no lo mide, no se sincronizó
   o el parser aún no lo lee). Nunca estimarlo, nunca copiar el del
   día anterior.
5. Usar cada campo para lo que es:
   - Readiness decide el ajuste del día (ver skill de check-in).
   - Estado de entrenamiento se lee en el contraste semanal, no
     cambia la sesión de hoy por sí solo.
   - Rendimiento solo vale para la actividad en la que se midió.
   - Puntuación de resistencia se sigue mes a mes, no día a día.

## Ejemplos

- **Readiness 56, 7 Dic 2026 (Lenin, Fénix 8)**: 50–74 → Moderada,
  verde, «vía libre para entrenar». Se muestra tal cual, con su
  fecha. No se mezcla con la Escala del día (que es un número propio
  de Fitness Lab con fórmula fija, ver `GLOSARIO-ESCALA-DIA.md`).
- **Estado «Mantenimiento», 7 Dic 2026**: visto en el reloj, pero la
  lectura de la repo de ese día lo trae en `null` (parser sin
  verificar contra una respuesta real). Se reporta «sin dato en la
  lectura», no se escribe «Mantenimiento» en Sheets a mano.
- **Rendimiento / Resistencia, 7 Dic 2026**: no se leen todavía en
  el parser; quedan «sin dato» hasta que se verifique de dónde los
  saca la API de Garmin. No se pone un número aproximado.

## Lo que no se hace

- No inventar una ponderación nueva con Readiness + Estado +
  Rendimiento + Resistencia. Garmin ya pondera el Readiness con
  sueño, HRV, estrés, carga aguda y recuperación; esa fórmula no es
  pública y no se replica.
- No promediar el panel Entreno con la Escala del día: son dos
  números distintos, uno de Garmin y uno propio.
- No mostrar tarjetas vacías de campos que el modelo del atleta no
  mide (ver `MODELOS-RELOJ.md` y la regla del paso 1).
- No usar el Rendimiento de una actividad como dato de la mañana
  siguiente, ni la Resistencia como decisión del día.
- No copiar el dato del día anterior como si fuera el de hoy.
- No mapear etiquetas de Garmin sobre un Coros (o viceversa): cada
  marca tiene sus propias métricas; sin equivalencia verificada, no
  se traduce.

## Info «i» de cada métrica (7 Dic 2026)

Cada tarjeta de métrica lleva en la esquina superior derecha una «i»
sutil y muy pequeña que al tocarla muestra qué mide esa métrica y
para qué sirve (`METRIC_INFO` en `index.html`, textos en
`GLOSARIO-METRICAS.md`). Aplica a «Métricas del día», perfil y
check-in compacto. La «i» del calentamiento (superíndice en los
movimientos con guía) sigue como estaba: estaba presente en el
código, no se había quitado.
