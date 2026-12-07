# Catálogo — Modelos de reloj (Fitness Lab HYROX)

Qué métricas arroja cada modelo de reloj, para que la app y las skills
solo busquen y muestren lo que el reloj del atleta realmente mide.
Un reloj sencillo NO debe mostrar tarjetas vacías de métricas que no
mide: ese campo queda fuera del panel, no en «sin dato» visible.

Leyenda: **✓** lo arroja el modelo · **✗** no es función de ese modelo
· **?** no verificado contra manual / Garmin Connect — no mostrar
hasta verificarlo, no suponerlo.

## Regla central

1. **El modelo del reloj vive en el perfil del atleta.** Es un dato
   del perfil, como la disciplina o el foco (campo `reloj_modelo`,
   pendiente de añadir al perfil; hoy el perfil aún no lo tiene y
   eso queda anotado como paso pendiente antes de pintar el bloque
   «Entreno»).
2. La app y la skill leen este catálogo antes de buscar una métrica:
   si el modelo no la arroja, no se busca, no se pinta y no se
   reporta como fallo.
3. Que el modelo arroje una métrica no garantiza que venga en cada
   lectura: si ese día no se midió / no se sincronizó / no se estimó,
   queda «sin dato» (ver `GLOSARIO-METRICAS-RELOJ.md`).
4. Cada marca tiene sus propias métricas: **no se mapean etiquetas de
   Garmin sobre un Coros ni viceversa**. Sin equivalencia verificada,
   no se traduce.

## Garmin

| Métrica | Fénix 8 (Lenin) | Forerunner 955 | Forerunner 255 |
|---|---|---|---|
| FC en reposo | ✓ | ✓ | ✓ |
| HRV + estado de HRV | ✓ | ✓ | ✓ |
| Body Battery | ✓ | ✓ | ✓ |
| Predisposición para entrenar (Readiness) | ✓ | ✓ | ✗ (el 955 fue el primer Forerunner con Readiness; el 255 no lo trae) |
| Estado de entrenamiento | ✓ | ✓ | ✓ |
| Rendimiento (Performance Condition) | ✓ | ✓ | ✓ |
| VO2máx (carrera / ciclismo) | ✓ | ✓ | ✓ |
| SpO2 promedio | ✓ | ✓ | ✓ |
| Sueño por fases (profundo / REM / ligero) | ✓ | ✓ | ✓ |
| Puntuación de resistencia (Endurance Score) | ✓ | ? (no aparece en la lista de funciones consultada del 955; por verificar en Garmin Connect) | ? (no aparece en la lista de funciones consultada del 255; por verificar) |
| Carga aguda 7d / carga crónica / ACWR | ✓ (el reloj la calcula; en la lectura de la repo del 7 Dic 2026 vino en `null`, parser sin verificar) | ✓ | ✓ |
| Altitud / ubicación (GPS) | ✓ | ✓ | ✓ |

Fuentes de esta tabla: lista de funciones del Fénix 8 (Training
Readiness, Training Status, Endurance Score, HRV Status, Performance
Metrics) y de Forerunner 255 / 955 (HRV Status, Body Battery, Training
Status, Performance Condition, VO2máx, Race Predictor; Training
Readiness solo en el 955), y las lecturas reales de Lenin del 7 Dic
2026 (FC 47, HRV 83, Body Battery 72, Readiness 56, sueño 75 / 8.45 h).
Los «?» se resuelven mirando el reloj / Garmin Connect del atleta,
nunca suponiéndolos.

## Coros — pendiente de verificar, sin equivalencias inventadas

Coros no tiene Body Battery, Readiness ni Endurance Score de Garmin:
tiene sus propias métricas (carga de entrenamiento, recuperación,
etc.). No hay equivalencia 1:1, así que no se traduce ninguna
etiqueta de Garmin a Coros.

| Modelo | Estado |
|---|---|
| Coros Pace 3 | ? — pendiente de verificar en Training Hub / manual: qué mide (FC en reposo, sueño, HRV, SpO2, carga) y con qué nombres propios |
| Coros Apex 2 / Vertix 2 | ? — igual que Pace 3, pendiente de verificar |

Hasta que ese catálogo Coros se verifique, un atleta con Coros solo
recibe las métricas que ya se leen por .FIT / Training Hub y que
están verificadas; el resto no se pinta. El acceso a Coros de Lenin
sigue sin establecerse (Dic 2026) y ningún export se ha recibido:
ese es el primer paso para verificar esta sección.

## Relojes sencillos — ejemplo de aplicación de la regla

Un reloj que solo mide FC, sueño y pasos (sin HRV, sin Readiness, sin
Body Battery) muestra en «Métricas del día» solo FC, sueño y pasos.
No aparecen tarjetas vacías de HRV, Readiness ni Body Battery, y el
bloque «Entreno» no se pinta para ese atleta: no hay panel que
presentar. Si el atleta cambia de modelo, se actualiza `reloj_modelo`
en su perfil y el catálogo decide de nuevo qué se muestra.

## Pasos pendientes (no hechos en este trabajo)

- [ ] Añadir el campo `reloj_modelo` al perfil del atleta (app +
  Apps Script + hoja de perfiles) y pedirle a cada atleta su modelo
  exacto.
- [ ] Resolver los «?» de Forerunner 955 / 255 (Endurance Score) en
  Garmin Connect.
- [ ] Verificar el catálogo Coros (Pace 3, Apex 2, Vertix 2) contra
  Training Hub cuando llegue el export.
- [ ] Que la app filtre las tarjetas de «Métricas del día» y el
  futuro bloque «Entreno» según este catálogo, no según una lista
  fija de métricas.
