# Proceso Fitness Lab — índice del sistema

Todo el proceso vive en esta repo. Este archivo es **índice, no segunda
copia**: apunta al dueño de cada tema y no re-cuenta valores, umbrales ni
fórmulas. Si un valor aparece aquí y en un glosario, manda el glosario y
este índice se corrige.

## Regla de lógica única (Lenin, 18 Dic 2026)

Cada tema se define una vez, se referencia muchas, se aplica donde haga
falta y se resume solo como derivado declarado. Prueba: si mañana cambia
una regla, un solo archivo se toca. Repetición sana: referencia, interfaz
(qué lee/entrega cada skill), aplicación en contexto, ejemplo, advertencia
transversal y resumen operativo derivado declarado. Duplicación dañina:
definir dos veces, copiar valores, decidir la misma pregunta en dos
procesos, o un índice que re-cuenta contenido.

Reglas transversales, definidas una sola vez aquí y aplicadas en cada
glosario/skill sin redefinirlas: el glosario explica qué significa cada
valor, su importancia y cómo se conforma; la skill razona y pondera desde
el glosario. Sin dato se reporta «sin dato», nunca se inventa. En la app
solo va lo que Lenin dice explícitamente para el atleta, lo esencial para
entrenar; la lógica interna se dice en conversación.

## Fuentes de verdad

- Sesiones: Google Sheets, un archivo por atleta; la app lee vía Apps Script.
- App: `index.html` en GitHub Pages, puerta por código.
- Control cuantitativo: `control-cuantitativo/` (métricas y reporte).
- Entorno de control: `skills/hyrox_control_environment/SKILL.md`.
- Ilustraciones: `ilustraciones-calentamiento.json`.
- Panel HML: `panel.html` y `hybrid-mechanics-lab/`.

## Dueños únicos transversales

| Tema | Dueño | Los demás |
|---|---|---|
| Parseo de keywords del bloque | `GLOSARIO-POBLACION-BLOQUES.md` | declaran solo sus señales |
| Tempo (definición y formato) | `GLOSARIO-INSTRUCCIONES.md` | REPS guarda la prohibición en su campo |
| Sets / Reps / nxn | `GLOSARIO-SETS.md` / `GLOSARIO-REPS.md` | BLOQUES referencia |
| Descanso por bloque | `GLOSARIO-DESCANSO.md` | BLOQUES/OBJETIVO referencian sin valores |
| Rangos de RPE | `GLOSARIO-INTENSIDAD.md` | BANNERS es dueño de la presentación |
| Orden de sesión y semana | `GLOSARIO-CRONOGRAMA.md` | BLOQUES referencia |
| Duración estimada | `GLOSARIO-DURACION.md` | POBLACION extrae, no recalcula |
| Ajuste final del día | `GLOSARIO-CHECKIN.md` + `checkin_hyrox` | ESCALA aporta señal objetiva; ENTRENO presenta Garmin |
| Métricas: qué miden / cómo se leen | `GLOSARIO-METRICAS.md` / `GLOSARIO-METRICAS-RELOJ.md` | PERFIL/CHECKIN consumen |
| Simulador sábado 50% y pruebas | `GLOSARIO-BLOQUES.md` | INTENSIDAD/OBJETIVO/PRUEBAS referencian |
| Cadena y ángulo vs gravedad HML | `hybrid-mechanics-lab/GLOSARIO-CADENA-HML.md` | FRAMEWORK vocabulario; CINETICA fuerzas |

## Mapa tema → glosario dueño → skill que razona

| Tema | Glosario | Skill |
|---|---|---|
| Actualizaciones | `GLOSARIO-ACTUALIZACIONES.md` | `actualizaciones_hyrox` |
| Alta de atleta | `GLOSARIO-ALTA-ATLETA.md` | `alta_atleta_hyrox` |
| Asignación de movimientos | `GLOSARIO-MOVIMIENTOS.md` + familias | `asignacion_movimientos_hyrox` |
| Banners | `GLOSARIO-BANNERS.md` | `banners_hyrox` |
| Bloques | `GLOSARIO-BLOQUES.md` | `bloques_hyrox` |
| Check-in y ajuste del día | `GLOSARIO-CHECKIN.md` | `checkin_hyrox` |
| Contraste semanal | `GLOSARIO-CONTRASTE-SEMANAL.md` | `contraste_semanal_hyrox` |
| Cronograma | `GLOSARIO-CRONOGRAMA.md` | `cronograma_hyrox` |
| Descanso | `GLOSARIO-DESCANSO.md` | `descanso_hyrox` |
| Duración | `GLOSARIO-DURACION.md` | `duracion_hyrox` |
| Entreno (panel Garmin) | `GLOSARIO-ENTRENO.md` | `entreno_hyrox` |
| Escala del día | `GLOSARIO-ESCALA-DIA.md` | `escala_dia_hyrox` |
| Finalizar entrenamiento | `GLOSARIO-FINALIZAR-ENTRENAMIENTO.md` | `finalizar_entrenamiento_hyrox` |
| Garmin workout | `GLOSARIO-GARMIN-WORKOUT.md` | `garmin_workout_hyrox` |
| Ilustraciones | `GLOSARIO-ILUSTRACIONES.md` | `ilustraciones_hyrox` |
| Instrucciones | `GLOSARIO-INSTRUCCIONES.md` | `instrucciones_hyrox` |
| Intensidad | `GLOSARIO-INTENSIDAD.md` | `intensidad_hyrox` |
| Métricas (definición) | `GLOSARIO-METRICAS.md` | consume `metricas_reloj_hyrox`/`entreno_hyrox` |
| Métricas del reloj (lectura) | `GLOSARIO-METRICAS-RELOJ.md` | `metricas_reloj_hyrox` |
| Movilidad (bloque) | `GLOSARIO-MOVILIDAD.md` | `movilidad_hyrox` |
| Movimientos y familias | `GLOSARIO-MOVIMIENTOS*.md` (9) | `asignacion_movimientos_hyrox` |
| Objetivo de sesión | `GLOSARIO-OBJETIVO-SESION.md` | `objetivo_sesion_hyrox` |
| Perfil | `GLOSARIO-PERFIL.md` | `perfil_hyrox` |
| Población de bloques | `GLOSARIO-POBLACION-BLOQUES.md` | `poblacion_bloques_hyrox` |
| Protocolo de ciclo | `GLOSARIO-PROTOCOLO-PROGRAMACION-CICLO.md` | `protocolo_programacion_ciclo_hyrox` |
| Pruebas | `GLOSARIO-PRUEBAS.md` | sin skill homónima; la aplica `bloques_hyrox` |
| Reps | `GLOSARIO-REPS.md` | `reps_hyrox` |
| Sets | `GLOSARIO-SETS.md` | `sets_hyrox` |
| Toma de decisiones | `GLOSARIO-TOMA-DECISIONES.md` | `toma_decisiones_hyrox` |
| Video | `GLOSARIO-VIDEO.md` | `video_hyrox` |
| Entorno de control | sin glosario; esta fila es su índice | `hyrox_control_environment` |
| HML framework | `hybrid-mechanics-lab/GLOSARIO-FRAMEWORK-HML.md` | `framework_hml` |
| HML cadena | `hybrid-mechanics-lab/GLOSARIO-CADENA-HML.md` | `cadena_hml` |
| HML cinética | `hybrid-mechanics-lab/GLOSARIO-CINETICA-HML.md` | `cinetica_hml` |
| HML músculo y posición | `hybrid-mechanics-lab/GLOSARIO-MUSCULO-POSICION-HML.md` | `musculo_posicion_hml` |
| HML pipeline | `hybrid-mechanics-lab/GLOSARIO-PIPELINE-HML.md` | `pipeline_hml` |
| HML lectura contextual | sin glosario homónimo a propósito: interpreta, no define | `lectura_contextual_hml` |

Principal, Accesorios y Workout comparten intensidad, descanso y
cronograma porque su lógica es la misma y solo cambia el valor razonado:
una skill puede atender varios glosarios si razona desde ellos sin
redefinirlos.

## Pendientes de decisión de Lenin (no decididos aquí)

- Renombre de «categoría» (competencia HYROX vs nivel de instrucción) y
  default Intermedio vs bloqueo sin categoría: ver
  `GLOSARIO-TOMA-DECISIONES.md`.
- Fase 4 de movimientos: casa definitiva de las entradas (familias) tras
  revisión movimiento a movimiento.

## Jerarquía de decisión

La precedencia entre skills, la cabeza del laboratorio y la orquestación viven en `JERARQUIA.md`. Este índice solo apunta; no re-cuenta sus reglas.
