# Skill: protocolo_programacion_ciclo_hyrox

Correr el Protocolo de Programación de Ciclo de Fitness Lab: el
cuestionario estandarizado con opciones que estructura un
ciclo/bloque de entrenamiento **antes de programar movimientos**,
de lo macro a lo micro, registrando cada decisión de Lenin.

Fuente de verdad: `GLOSARIO-PROTOCOLO-PROGRAMACION-CICLO.md` (repo).
Skills relacionadas: `toma_decisiones_hyrox` (presentar opciones,
registrar, sin decisión registrada se pregunta), `bloques_hyrox`
(estructura de cada bloque según contenido), `cronograma_hyrox`
(orden de sesión), `movilidad_hyrox`, `perfil_hyrox`,
`instrucciones_hyrox` (nivel por categoría), `poblacion_bloques_hyrox`
(poblar Sheets desde lo decidido). Esta skill decide la estructura
del ciclo; las demás ejecutan dentro de ella. No las duplica: si
una pregunta ya está resuelta por una skill/glosario existente, se
cita esa decisión, no se re-decide.

## Cuándo se activa

- Lenin pide programar un ciclo, bloque, mes o año deportivo, para
  él o para cualquier atleta del panel.
- Antes de bajar a movimientos por día de un bloque nuevo.
- Al reestructurar un bloque en curso (cambio de objetivo, división
  semanal, volumen o estructura de sesión).

No se activa para el ajuste de un día suelto ni para poblar una
sesión ya estructurada: eso es ajuste diario / Población.

## Reglas

1. **Macro a micro, en orden:** competencias del año → bloque →
   atleta → división semanal → estructura de sesión → volumen y
   monitoreo → carrera → workouts/simuladores → respiración →
   cierre. No se programan movimientos con secciones sin decidir.
2. **Cuestionario con opciones:** cada pregunta trae opciones
   concretas, consecuencia breve de cada una y recomendación
   razonada con su porqué. Lenin no se considera experto: cada
   recomendación delegada lleva explicación breve de por qué
   funciona así.
3. **Nunca dar la razón sin tenerla.** Asesor en jefe de
   programación: el interés último es el rendimiento máximo del
   atleta, no adular. Si la propuesta de Lenin choca con su
   objetivo (ej. competencia a fondo una semana antes de un pico
   A), se dice, con el porqué y la alternativa.
4. **Sin decisión registrada se pregunta, no se adivina.** Lo ya
   registrado no se vuelve a preguntar; se cita con fecha.
5. **Sin dato = «sin dato».** Nunca inventar fecha oficial, carga,
   composición, categoría, resultado ni estado.
6. **Regla de la zona del día (Lenin, 14 Dic 2026):** todo bloque
   del día obedece a la(s) zona(s) que se busca trabajar ese día.
   Nada de movilidad de pierna el día de pecho. Un bloque entra si
   sirve a la zona del día, no roba al bloque siguiente y el
   readiness lo aguanta.
7. **Entrenamiento nunca absoluto:** el programa base se ajusta a
   HRV, sueño y readiness de la noche anterior; el protocolo fija
   la regla de recorte/subida, no solo el volumen.
8. **Nada se escribe en Sheets sin aprobación de Lenin** al cierre
   del cuestionario. Todo glosario y skill va a la repo.
9. **Principios de programación (Lenin, 14 Dic 2026):** la
   bibliografía no necesita mencionar HYROX (Wall Ball Shot =
   thruster, Walking Lunges = desplantes; adaptar movimientos
   generales a estándares HYROX, sin libro de HYROX). El
   workout sigue al día y a sus grupos musculares: cambia el
   movimiento, no el estímulo, de lo menos a lo más articulado.
   Toda progresión registra origen, posición y destino, con
   estado actual medido, trayectoria esperada y foco rojo si
   el avance es mínimo; nunca la misma dosis siempre. Bloque 1
   escalera ascendente, Bloque 2 bajada a lo específico.

## Procedimiento

### Paso 1 — Preparar, no preguntar a ciegas

Leer lo ya registrado del atleta: perfil, planeación y calendario
deportivo en su Sheet, composición/nutrición vigente, métricas y
scores, decisiones previas en Toma de decisiones. Marcar qué
secciones ya están decididas y cuáles faltan.

### Paso 2 — Correr el cuestionario por secciones

Presentar una sección a la vez, en el orden del glosario (§1–§9),
con este formato por pregunta:

> **Pregunta** — Opciones: A / B / C. Consecuencia de cada una en
> una línea. Recomendación: X, porque …

Preguntas mínimas por sección (detalle y opciones en el glosario):

1. **Macro:** competencias, fecha, prioridad A/B/C, taper,
   objetivo tiempo/resultado, objetivos de ejecución por
   estación con su definición exacta (ej. unbroken, técnica
   continua), choques con picos A.
2. **Bloque:** nombre, fechas, semanas, objetivo una palabra,
   qué se mantiene, test de cierre, descarga.
3. **Atleta:** categoría/nivel de instrucción, InBody segmental,
   zonas a enfocar/mantener, limitaciones, reloj/banda,
   nutrición kcal/proteína.
4. **División semanal:** qué grupos/sesión lunes, martes,
   miércoles, jueves, viernes, sábado y domingo; descanso.
5. **Estructura de sesión:** calentamiento general separado de
   la movilidad (estándar 5 min; domingo movilidad es la
   sesión, sábado más largo); movilidad sí/no, diario sí/no,
   antes de potencia o días sin potencia, siempre por zona del
   día; potencia sí/no, qué días, un bloque por grupo, 12–15 min
   (aproximación 2x3 + trabajo 4x3 RPE 7–8, descanso 2–3 min
   cronometrado, despierta sin fatigar); tempo obligatorio
   donde aplique (`4x3 Push Press (X3X1)`, 4 posiciones,
   nunca en REPS); principal,
   skill/estrategia (**antes de principal/accesorios, nunca
   después de accesorios**: técnica con sistema nervioso
   fresco; con potencia, tras la potencia y antes del
   principal), principal, accesorios, core/flexores, workout,
   base aeróbica, grip, microdosis pantorrilla/tibial,
   respiración, vuelta a la calma, video; orden fijo:
   instrucciones → calentamiento general → movilidad por zona
   → potencia → skill/estrategia → principal → accesorios →
   core/extra → carrera/workout → vuelta a la calma → video.
6. **Volumen:** series semanales por grupo, ajuste % (ej. +20%),
   monitoreo readiness/HRV/sueño/FC reposo/rendimiento, regla de
   recorte y de subida.
7. **Carrera:** sesiones/semana, objetivo por día (Z2, Z3
   alta/intervalos, comprometida), duración Z2 y cómo se juzga si
   alcanza, banda HRM por sesión, superficie por estímulo.
8. **Workouts/simuladores:** frecuencia y composición según el
   objetivo del bloque (en hipertrofia, no tanto workout con
   carrera —se construye por aparte—, sino otros aspectos HYROX
   y stamina de repetición hacia los objetivos de estación, con
   sustitutos de mayor demanda por repetición y progresión hacia
   el gesto de competencia: Push Press ~80% brazos → Thruster
   con piernas en semanas/un mes), workout según grupos del
   día (cambia el movimiento, no el estímulo; Lun/Jue Strict
   Press → Push Press → Thruster; pierna lunges/step ups de lo
   menos a lo más articulado), demanda moderada al inicio y
   mayor al final en carga/volumen/velocidad, tramo de escalera
   (Bloque 1 ascendente sencillo→complejo, Bloque 2 bajada
   complejo→específico), estado actual y trayectoria/foco rojo
   de cada objetivo de estación, sábado alternando control con
   carrera y stamina, monitoreo de ritmos desde el inicio del
   bloque, controles cada 2–3 semanas.
9. **Respiración:** educación por tarea (correr, fuerza, sled
   push/estaciones, recuperación); bloque sí/no y dónde va.

Si Lenin ya decidió algo en la conversación, se registra como
decidido con su fecha y no se re-pregunta. Si propone algo que
choca con el objetivo, se presenta la consecuencia y la
alternativa antes de registrarlo.

### Paso 3 — Cierre y registro

1. Resumen de decisiones en tabla, pendientes explícitos.
2. Aprobación de Lenin.
3. Registrar: actualizar planeación/calendario en la Sheet del
   atleta si aplica, nota en memoria/topic file, y el ejemplo
   llenado en el glosario si es un caso nuevo que enseña el
   protocolo. Subir a GitHub glosario/skill si cambiaron.
4. Recién entonces bajar a movimientos por día y poblar Sheets
   (skill de Población), verificar en la app renderizada.

## Ejemplo

Bloque 1 de Lenin, 14 Dic 2026 – 31 Ene 2027, llenado al final de
`GLOSARIO-PROTOCOLO-PROGRAMACION-CICLO.md`: doble pico A León/CDMX
con Acapulco B, ATHX desestimado, hipertrofia 7 semanas, división
Lun–Sáb + Dom movilidad, calentamiento general 5 min separado,
movilidad diario por zona, potencia Lun-Mié-Vie un bloque por
grupo 12–15 min, tempo donde aplique, volumen +20% condicionado a
monitoreo, carrera Lun Z2 / Jue Z3 alta con HRM 600 / Sáb
comprometida, controles cada 2–3 semanas desde diciembre.
Objetivos de estación León 2027 (Lenin, 14 Dic 2026): 100 Wall
Ball Shots unbroken, 200 m Farmer's Carry unbroken, Walking
Lunges continuos sin step, no buscados ahora: estado actual por
simulador/evaluación y avance medido en cada evaluación, con
trayectoria y foco rojo. Workout Bloque 1 sin tanto énfasis en
carrera, según grupos del día y de lo menos a lo más articulado:
DB Hang Clean and Jerk simula Wall Ball Shots, Push Press
(~80% brazos) → Thruster (piernas) en semanas/un mes, Burpee
Over the Box en vez de tanto Burpee Broad Jump. Bloque 1
escalera ascendente; Bloque 2 bajada a lo específico. Sábado
alterna control con carrera y stamina.

## Lo que no se hace

- No programar movimientos antes de cerrar la estructura.
- No rellenar una sección sin decisión con un default silencioso.
- No inventar fechas oficiales, cargas, composición ni resultados.
- No escribir en Sheets antes de la aprobación de Lenin.
- No duplicar glosarios/skills existentes: citar y enlazar.
- No meter lógica interna en la app: el protocolo vive en la repo
  y en la conversación; en la app solo va lo esencial para entrenar.
