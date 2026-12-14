# Glosario: Contraste semanal — esperado vs obtenido

Lenin, 14 Dic 2026: al programar una semana se establecen objetivos
esperados; al final de la semana se contrasta lo esperado con lo
obtenido y de ahí sale la inteligencia para programar la siguiente.
El entrenamiento siempre entiende cómo fue la semana previa y está
actualizado al estado físico actual del atleta.

Fuente operativa: `skills/contraste_semanal_hyrox/SKILL.md`.
Relacionados, sin duplicar: `GLOSARIO-METRICAS-RELOJ.md` y
`skills/metricas_reloj_hyrox` (qué mide el reloj, lectura diaria),
`GLOSARIO-CHECKIN.md` (contraste diario go / ajuste / no-go),
`GLOSARIO-ACTUALIZACIONES.md` (misma prueba hoy vs hace un mes),
`GLOSARIO-TOMA-DECISIONES.md` (opciones y registro de la decisión),
`GLOSARIO-PROTOCOLO-PROGRAMACION-CICLO.md` (estructura del bloque y
trayectoria origen→posición→destino), `GLOSARIO-BLOQUES.md`
(estructura de sesión), `control-cuantitativo/` (reporte semanal de
métricas). Esta capa no sustituye a ninguna: es el razonamiento
semanal que las usa todas.

## Qué es

El contraste semanal es la comparación, bloque por bloque y métrica
por métrica, entre:

- **Lo esperado**, declarado al programar la semana, antes de
  entrenarla: tiempos, scores, sets, repeticiones, cargas/RPE, y
  objetivos del reloj, métricas a mantener dentro de rango.
- **Lo obtenido**, datos reales al cerrar la semana: scores de la
  Sheet del atleta y métricas del reloj.

Vacío = «sin dato». Nunca se inventa un resultado, una carga ni una
métrica para completar la tabla. Un bloque sin score no es un bloque
no hecho: es «sin dato» hasta que el atleta lo confirme (en
TrueCoach muchos entrenamientos figuraban no hechos y Lenin hizo
todos; falta de registro no es entrenamiento saltado).

## Objetivos esperados al programar la semana

Cada semana programada declara, junto con las sesiones:

| Familia | Objetivo esperado tipo |
|---|---|
| Principal / accesorios | Sets × reps a cumplir, carga o RPE objetivo, tempo si aplica; reps que caen con la misma carga son señal, no ruido |
| Potencia | Carga que se mueve rápido a RPE 7–8, nunca al fallo; si la velocidad cae, la dosis no se cumplió aunque las reps salgan |
| Workout / estaciones | Tiempo por estación, reps unbroken, distancia sin soltar, roxzone; avance contado hacia los objetivos de estación del bloque |
| Carrera | Ritmo o FC objetivo por intención: Z2 nasal, Z3 alta/intervalos con banda, comprometida con fatiga; superficie declarada (pista, corredora mecánica, cinta) |
| Reloj, a mantener | Readiness, HRV dentro de baseline, sueño score y horas, FC en reposo, Body Battery de la mañana, carga aguda 7d / ACWR en rango, FC en Z2/Z3 al ritmo dado |
| Subjetivo | Energía, dolor, motivación del check-in; discrepancia con el reloj se reporta tal cual, no se promedia |

Sin objetivo esperado declarado no hay contraste posible: se dice
«sin dato» en lo esperado y se declara desde la semana siguiente.
No se reconstruye un objetivo a posteriori para que el resultado
parezca cumplido.

## Cómo se lee el contraste

1. **Cumplido**: obtenido dentro de lo esperado. La dosis puede
   progresar la semana siguiente según la trayectoria.
2. **Superado**: obtenido por encima de lo esperado con recuperación
   sana. Progresión mayor o salto de escalón de movimiento, si el
   bloque lo pide.
3. **No cumplido por fatiga**: reps/tiempos caen y el reloj lo
   confirma (readiness bajo, HRV desbalanceada, sueño corto, FC en
   reposo alta). No es falta de voluntad: es dosis o recuperación.
4. **No cumplido sin señal de fatiga**: el reloj está bien y el
   resultado no salió. Revisar técnica, carga mal elegida, objetivo
   mal puesto o registro incompleto, en ese orden, antes de subir
   intensidad.
5. **Sin dato**: no se concluye. Se pregunta o se espera el dato;
   la semana siguiente no se programa sobre una suposición.

## Inteligencia para la siguiente semana

Del contraste sale el ajuste, nunca la repetición automática:

- **Progresión de dosis según trayectoria** origen→posición→destino:
  cada objetivo de estación o de fuerza tiene punto de partida
  medido, posición actual y meta con fecha. La dosis de la semana
  siguiente se calcula desde la posición real, no desde la planeada.
  Nunca programar siempre la misma dosis sin progresión.
- **Foco rojo**: avance frenado contra la trayectoria. Ejemplo de
  Lenin: 50 push press unbroken con DB 35 lb hoy, ~60 a fin de mes,
  ~80 a mediados de enero; si a mediados de enero solo van 62, el
  avance de 2 reps en un mes es foco rojo y se investiga causa
  (dosis, recuperación, técnica, nutrición) antes de seguir igual.
- **Reglas de recorte**: readiness <50 dos días seguidos, HRV
  desbalanceada fuera de baseline, o reps que caen con la misma
  carga → recortar volumen/intensidad la semana siguiente y decirlo.
  Un día suelto malo no recorta la semana; la tendencia de 7 días sí.
- **Subir intensidad** solo con contraste cumplido y recuperación
  sana: más carga, más volumen o más velocidad, una variable a la
  vez para saber qué funcionó.
- **Estado físico actual**: la semana nueva se programa para el
  atleta de hoy (composición, readiness tendencia, molestias,
  disponibilidad), no para el de cuando se planeó el bloque. Si el
  estado cambió, el plan se actualiza y se dice qué cambió y por qué.

## Salida del contraste

1. Resumen esperado vs obtenido, bloque por bloque y métrica por
   métrica, con «sin dato» donde falte.
2. Qué se cumplió, qué no, y por qué, separando dato de inferencia.
3. Decisión de ajuste con opciones y consecuencias, y recomendación
   razonada, vía `toma_decisiones_hyrox`. Sin decisión registrada
   se pregunta, no se adivina.
4. Qué cambia en la siguiente semana en la Sheet, solo tras
   aprobación de Lenin. En la app solo va lo esencial para entrenar;
   el contraste vive en conversación y en la repo, no en la página.

## Ejemplo: Bloque 1 Lenin, semana 14–20 Dic 2026, reactivación

Semana 1 tras extracción de muelas, 6 días sin entrenar, readiness
78 el 14 Dic. Objetivos esperados tipo, no máximos:

- Gym: completar principal y accesorios a RPE 6–7, reps completas
  sin llegar al fallo; potencia 4x3 rápida con tempo (X3X1).
- Carrera: lunes Z2 30–40 min nasal en cinta; jueves Z3 alta
  controlada en pista con HRM 600, sin test máximo.
- Sábado: workout de control en reactivación RPE 7, tiempo y FC por
  estación registrados como punto de partida, no como marca a batir.
- Reloj a mantener: readiness sin caer bajo 50 dos días, HRV dentro
  de baseline, sueño y FC en reposo en su tendencia habitual.
- Opcionales solo con su piso: skill martes readiness >60, base
  aeróbica viernes y Z2 domingo readiness >70. Si no se hicieron por
  readiness, eso es contraste cumplido, no incumplimiento.

Al cerrar esa semana, el contraste decide si la semana 2 sube a
volumen completo con el +20%, se mantiene en reactivación o recorta,
según reps, tiempos y tendencia del reloj, no según el calendario.
