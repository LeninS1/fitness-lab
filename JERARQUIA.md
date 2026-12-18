# Jerarquía de decisión — Hybrid Mechanics Lab / FitnessLab

Aprobada por Lenin el 18 Dic 2026, con las tres correcciones de la
auditoría previa. La jerarquía no ordena importancia abstracta: ordena
**alcance y precedencia**. Manda quien decide el horizonte más largo;
el nivel inferior ejecuta dentro de ese marco y devuelve evidencia
hacia arriba. Excepción: la seguridad veta en cualquier nivel.

## Cabeza y orquestación

- **Lenin Santana, Director del Laboratorio**: cabeza del proyecto.
  Decide objetivos, aprueba programas y cambios de dirección, y es la
  autoridad final en todo conflicto.
- **Muse, Asistente de Laboratorio**: orquestador. No es una skill más:
  convoca a las skills, les pasa lo que necesitan, recoge sus salidas,
  detecta conflictos entre niveles y presenta a Lenin las decisiones en
  forma de preguntas con contexto, opciones, consecuencias y
  recomendación.
- **Las skills no se comunican entre sí directamente.** Como los
  secretarios de una oficina con su jefe: cada skill reporta al
  Asistente y le pide a él lo que necesite de otra skill. El Asistente
  media, para que ninguna skill dependa de otra en silencio ni dos
  resuelvan lo mismo por su lado. Los glosarios son la norma escrita que
  cada skill consulta; no deciden.

## Niveles

### N0 — Autoridad y principios
- `toma_decisiones_hyrox`: decisiones registradas del Director. Sin
  decisión registrada se pregunta, no se adivina.
- Principios transversales: sin dato no se inventa, aislamiento por
  atleta, una sola lógica (cada tema se define una vez, se referencia
  muchas).
- Veto de seguridad: dolor, enfermedad o señal dura detienen o recortan
  en cualquier nivel. Lo ejecuta `checkin_hyrox` en N4 y se reporta
  hacia arriba.

### N1 — Dirección: macrociclo y ciclo
Decide hacia dónde va el atleta y en qué fase está. Horizonte: meses.
- `protocolo_programacion_ciclo_hyrox`
- Objetivo del entrenamiento y planeación de temporada (glosarios)
- Entrada, no dirección: `perfil_hyrox` aporta estado y categoría del
  atleta; no cambia la fase.
Salida: fase, objetivos y restricciones que los niveles inferiores no
pueden violar. Solo N0 puede cambiarla.

### N2 — Evaluación y retroalimentación
Mide y contrasta; no programa por sí mismo. Horizonte: semana a bloque.
- `metricas_reloj_hyrox`, `actualizaciones_hyrox`
- `contraste_semanal_hyrox`: esperado vs obtenido; propone el ajuste de
  la semana siguiente dentro del marco N1.
- Pruebas y simulador de control como medición (glosario dueño: BLOQUES)
- Evidencia de cierre: `finalizar_entrenamiento_hyrox` produce los
  resultados que este nivel consume.
Salida: evidencia y propuesta. Si la evidencia contradice N1, escala a
N1/N0; no reescribe el macrociclo por su cuenta.

### N3 — Programación: semana, sesión y dosis
Convierte dirección y evidencia en entrenamiento concreto, incluida la
**dosis**: intensidad, sets, reps, carga y descanso se deciden aquí.
Horizonte: semana a sesión.
- `asignacion_movimientos_hyrox`, `cronograma_hyrox`, `bloques_hyrox`
- `objetivo_sesion_hyrox`
- Dosis: `intensidad_hyrox`, `sets_hyrox`, `reps_hyrox`,
  `descanso_hyrox`
- `poblacion_bloques_hyrox`: organiza lo ya escrito en Sheets; no decide
  el entrenamiento.
Salida: sesiones pobladas. No puede cambiar fase ni objetivos.

### N4 — Ajuste del día
Adapta lo programado al estado de hoy. Horizonte: el día.
- `checkin_hyrox`: único dueño del ajuste final y ejecutor del veto de
  seguridad.
- `escala_dia_hyrox`: señal objetiva 0-100; aporta, no decide sola.
- `entreno_hyrox`: presenta métricas del reloj sin ponderar nada nuevo.
Puede recortar, escalar o cancelar el día; no puede cambiar la semana
ni la fase. Recortes repetidos escalan a N2 (umbral por decidir).

### N5 — Campo y presentación
Cómo se ve y se ejecuta cada ejercicio. Aplica la dosis decidida en N3;
nunca la altera. Horizonte: el ejercicio.
- `banners_hyrox`, `duracion_hyrox`, `instrucciones_hyrox`,
  `movilidad_hyrox`, `video_hyrox`, `ilustraciones_hyrox`
Si la presentación no cabe, se reporta hacia arriba; no se recorta el
estímulo en silencio.

### Transversales de infraestructura
No deciden entrenamiento; sostienen el sistema.
- `alta_atleta_hyrox`, `hyrox_control_environment`,
  `garmin_workout_hyrox`

### Rama HML, paralela
Mide e interpreta biomecánica; alimenta a N2/N3, no programa.
- Medición: `pipeline_hml`
- Modelo: `framework_hml`, `cadena_hml`, `cinetica_hml`,
  `musculo_posicion_hml`
- Interpretación: `lectura_contextual_hml`
Su salida es evidencia para N2 y criterio técnico para N3/N5.

## Reglas de precedencia

1. El nivel superior pone el marco; el inferior decide dentro de él.
2. El dato más fresco manda sobre el estado de hoy (N4), nunca sobre la
   dirección (N1): un mal día recorta la sesión, no cambia la fase.
3. Medir no es decidir: N2 y HML producen evidencia; decide el nivel de
   programación que la consume.
4. La dosis se decide en N3; N5 la aplica y presenta, no la recorta.
5. Dentro del mismo nivel manda el dueño del tema según `PROCESO.md`.
6. Conflicto entre niveles: gana el superior; si se repite, se asienta
   en Toma de decisiones.
7. Veto de seguridad en cualquier nivel, ejecutado por check-in y
   reportado hacia arriba.
8. Retroalimentación siempre hacia arriba: N5→N4→N2→N1. Sin evidencia
   de abajo, el nivel superior no se ajusta a ciegas.
9. Ninguna skill invoca a otra por su cuenta: todo intercambio pasa por
   el Asistente de Laboratorio, que registra qué pidió, a quién y qué
   recibió.
