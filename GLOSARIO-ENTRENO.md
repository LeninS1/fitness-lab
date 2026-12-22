# Glosario — Entreno (Fitness Lab HYROX)

Variable **Entreno**: el panel «Entreno» del reloj Garmin (en el Fénix 8
de Lenin es el bloque que se llama «Entreno»). NO es una métrica sola:
es un panel con varias lecturas del reloj juntas. Cada una se presenta
tal cual la da Garmin, con su fecha, y si una no viene en la lectura
queda «sin dato». Nunca se estima, nunca se copia del día anterior y
nunca se inventa una ponderación nueva con ellas.

## Qué lleva el panel (Garmin Fénix 8)

| Campo | Qué es | Unidad / forma |
|---|---|---|
| Predisposición para entrenar (Training Readiness) | Puntuación diaria de qué tan listo está el cuerpo para entrenar hoy. Se actualiza durante el día; la de la mañana es la que decide el día. | 1–100, con 5 zonas de color (ver abajo) |
| Estado de entrenamiento (Training Status) | Lectura de tendencia (semanas): cómo el entrenamiento está afectando la forma física y el rendimiento. | Etiqueta, no número (ver abajo) |
| Rendimiento (Performance Condition) | Cómo rinde el cuerpo DURANTE una actividad, frente a su línea base. No es un dato de la mañana: es el de la última actividad, con la fecha de esa actividad. | −20 a +20 (cada punto ≈ 1% del VO2máx configurado en el reloj) |
| Última actividad | La última actividad registrada por el reloj. | Nombre + fecha + duración |
| Puntuación de resistencia (Endurance Score) | Capacidad de sostener un esfuerzo prolongado, a partir del VO2máx, las cargas de entrenamiento y otros factores. Es una capacidad de largo plazo, no un dato del día. | Puntuación con zonas cualitativas (ver abajo) |

## Predisposición para entrenar: zonas de Garmin

Del manual de Garmin (Forerunner / fēnix). Cinco zonas, no cuatro:

| Puntuación | Zona (Garmin) | Color | Qué dice Garmin |
|---|---|---|---|
| 95–100 | Óptima (Prime) | Morado | La mejor posible |
| 75–94 | Alta (High) | Azul | Listo para retos |
| 50–74 | Moderada (Moderate) | Verde | Vía libre para entrenar |
| 25–49 | Baja (Low) | Naranja | Momento de bajar el ritmo |
| 1–24 | Deficiente (Poor) | Rojo | El cuerpo necesita recuperarse |

**Ejemplo real, Lenin, 7 Dic 2026: Readiness 56 → Moderada (50–74),
verde.** Por eso en el reloj aparecía en moderado con 56.

Factores que Garmin pondera para el Readiness (manual de Garmin):
puntuación de sueño de anoche, tiempo de recuperación, estado de HRV,
carga aguda, historial de sueño de las últimas 3 noches e historial de
estrés de los últimos 3 días. La fórmula exacta es de Garmin / Firstbeat
y no es pública: **no se replica ni se re-pondera en Fitness Lab**.
Garmin ya pondera; nosotros solo mostramos su número.

## Estado de entrenamiento: etiquetas de Garmin

Garmin lo calcula a partir de cambios en el VO2máx, la carga aguda y el
estado de HRV durante un periodo largo. Necesita 1–2 semanas de
historial con actividades con resultado de VO2máx; sin eso es
«Sin estado». Etiquetas (Garmin):

- **En forma (Peaking)**: condición ideal de carrera; la carga reducida
  reciente permite recuperar y compensar el entrenamiento anterior.
- **Productivo (Productive)**: la carga actual mueve la forma física y
  el rendimiento en la dirección correcta.
- **Mantenimiento (Maintaining)**: la carga actual basta para mantener
  el nivel de forma física. Para mejorar, más variedad o más volumen.
- **Recuperación (Recovery)**: la carga más ligera permite recuperar.
- **Tenso (Strained)**: la capacidad de rendimiento está limitada, con
  recuperación insuficiente como causa probable.
- **Improductivo (Unproductive)**: la carga está a buen nivel, pero la
  forma física baja.
- **Desentrenamiento (Detraining)**: se entrena mucho menos de lo
  habitual desde hace una semana o más y eso afecta la forma física.
- **Sobreentrenamiento (Overreaching)**: la carga es muy alta y
  contraproducente.
- **Sin estado (No Status)**: aún no hay historial suficiente.

**Ejemplo real, Lenin, 7 Dic 2026: el reloj marcaba «Mantenimiento».**
Ese valor no llegó entonces porque el parser buscaba claves planas.
Forma verificada 22 Dic 2026: la respuesta anida por dispositivo en
`mostRecentTrainingStatus.latestTrainingStatusData.{deviceId}`, con
`trainingStatusFeedbackPhrase` y `acuteTrainingLoadDTO`
(`dailyTrainingLoadAcute`, `dailyTrainingLoadChronic`, `acwrStatus`).
Ese día el reloj marcaba carga aguda 293. `acwrStatus` es etiqueta;
el ACWR numérico solo sale si Garmin lo trae como número o si vienen
aguda y crónica reales.

## Puntuación de resistencia: zonas cualitativas

Garmin la presenta por zonas cualitativas (en el manual: Elite,
Superior, Expert, Well Trained, Trained, Intermediate…). Los umbrales
numéricos de esas zonas **no están verificados** en las fuentes
consultadas para este glosario: no se inventan. Se anotan solo cuando
el reloj / Garmin Connect las arroje, con su fecha. Es un dato de
largo plazo: no decide el entrenamiento de hoy.

## Regla central: no se pondera nada nuevo

- **No hay una ponderación propia de Entreno.** El Readiness ya es la
  ponderación de Garmin (sueño, HRV, estrés, carga aguda, recuperación).
  Fitness Lab no crea un segundo índice mezclando Readiness + Estado +
  Rendimiento + Resistencia: eso sería inventar una fórmula.
- **No mezclar con la Escala del día.** La Escala del día es un número
  propio de Fitness Lab, con fórmula fija en `GLOSARIO-ESCALA-DIA.md`
  (Readiness 30 + sueño 20 + Body Battery 20 + horas de sueño 10 +
  energía 10 + dolor invertido 10). El panel Entreno muestra los
  números de Garmin; la Escala muestra el nuestro. Son dos cosas
  distintas y no se promedian entre sí.
- **Cada campo con su fecha.** Readiness y Estado: fecha del día.
  Rendimiento y Última actividad: fecha de esa actividad. Resistencia:
  fecha de la última estimación del reloj.
- **Sin dato, sin tarjeta.** Si un campo no viene en la lectura, queda
  «sin dato» y no se pinta (ver `MODELOS-RELOJ.md`: un reloj que no
  mide un campo no muestra su tarjeta vacía).

## Uso para decidir el día

- **Readiness** es señal para el ajuste del día, cuyo único dueño es el check-in (ver `GLOSARIO-CHECKIN.md`):
  Moderada 50–74 → entrenar según el plan; Baja / Deficiente →
  recortar.
- **Estado de entrenamiento** es tendencia de semanas: no cambia la
  sesión de hoy por sí solo; se lee en el contraste semanal.
- **Rendimiento** solo vale para la actividad en la que se midió; no se
  usa como dato de la mañana siguiente.
- **Puntuación de resistencia** es capacidad de largo plazo; se sigue
  mes a mes, no día a día.

## Estado hoy (7 Dic 2026, Lenin, Fénix 8)

| Campo | Estado en la lectura de la repo |
|---|---|
| Readiness | Sí se lee: 56, Moderada (7 Dic 2026, 12:15) |
| Estado de entrenamiento | Parser anidado corregido 22 Dic 2026; se muestra solo con dato real de la corrida |
| Rendimiento | No se lee todavía (falta buscarlo en la API de Garmin) |
| Última actividad | No se lee todavía como campo (falta buscarlo en la API de Garmin) |
| Puntuación de resistencia | No se lee todavía, sin valor conocido (falta buscarlo en la API de Garmin) |

En la app se muestra como fila/tarjeta «Estado de entrenamiento /
Carga aguda» en Métricas del día y Contraste, solo con dato real.
