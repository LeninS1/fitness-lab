# Skill: bloques_hyrox

Determinar la estructura de cada bloque de entrenamiento Fitness Lab
HYROX en función de su contenido, no la misma estructura para todos.
Un bloque de skill no se arma como un bloque de workout, ni un
workout como unos accesorios, ni unos accesorios como el principal.
Cada bloque lleva los campos que su contenido exige, y nunca los que
su contenido no pide.

Fuente de verdad: `GLOSARIO-BLOQUES.md` (repo).
Glosarios relacionados: `GLOSARIO-INSTRUCCIONES.md` (instrucciones
por movimiento), `GLOSARIO-INTENSIDAD.md` (banner RPE),
`GLOSARIO-DESCANSO.md` (descanso por bloque),
`GLOSARIO-CRONOGRAMA.md` (orden de la sesión),
`GLOSARIO-BANNERS.md` (banners RPE y Técnica).

## Regla de Lenin (9 Dic 2026)

Cada vez que se mencione un movimiento nuevo, razonarlo con
profundidad — qué es, qué bloque es, tempo, posición, por qué va
ahí, de qué es progresión — y Lenin lo revisa; así se enriquece el
glosario de movimientos. La estructura de los bloques se razona
igual: en función de su contenido.

## Regla SETS/REPS (Lenin, 9 Dic 2026)

En los stats **SETS y REPS solo va el número, nunca nada más**.
SETS: solo el número de sets. REPS: únicamente la cantidad de
repeticiones; lo máximo que puede haber es una barra diagonal con
un valor de repeticiones por costado en un ejercicio unilateral
(ej. `12/12`, `10-12/10-12`). Unilateral siempre **`n/n`**
con el esquema al inicio: `4x12/12 Patada de glúteo en polea`
= 4 sets de 12 por lado, REPS en tarjeta `12/12` (Lenin,
14 Dic 2026); supersede `3x12/lado`, ya no se escribe
`/lado` y población reescribe filas viejas a `n/n`. El tempo (`5X1X`) y la colocación
(`@Sobre Paralelas/KB`) nunca van en REPS: van en la instrucción
del movimiento, debajo del nombre. Ejemplo real: Knee Push Ups de
Temo mostraba `6 (5X1X) @Sobre Paralelas/KB` en REPS; ahora REPS
dice solo `6` y el tempo/colocación se leen en su instrucción.
Excepción: workout/skill por tiempo llevan Formato/Duración
(«1 bloque», «20 min», «CAP 20 min»), no Sets/Reps.
**El `nxn` va al inicio del nombre del ejercicio (Lenin,
14 Dic 2026):** `4x12 Chest Fly`, nunca `Chest Fly 4x12`, en
Sheets, listados/calendarios y texto del ejercicio en web/app;
los stats SETS/REPS de la tarjeta siguen solo con el número.
Esto supersede la parte del 9 Dic que decía que el `3x` nunca
iba en el título. Peso `@` después del nombre
(`3x6 Bench Press @185 lb`); tempo/colocación en la instrucción.

## Estructura oficial de sesión — Bloque 1 (aprobada por Lenin, 14 Dic 2026)

Orden fijo: **instrucciones → calentamiento general →
movilidad por zona → potencia → skill/estrategia → principal
→ accesorios → core/extra → carrera/workout → vuelta a la
calma → video** (Lenin, 14 Dic 2026). **Una skill nunca va
después de los accesorios**: técnica con sistema nervioso
fresco, antes de principal/accesorios; con potencia ese día,
después de la potencia y antes del principal; sin potencia,
antes del principal. Calentamiento y
movilidad no se sustituyen (temperatura/FC vs articulación de la
zona); domingo la movilidad es la sesión, sábado calentamiento
más largo (Lenin, 14 Dic 2026).

**Regla de la zona del día:** todo bloque obedece a la(s) zona(s)
que se busca trabajar ese día; nada de movilidad de pierna el
día de pecho. Un bloque entra solo si sirve a la zona del día o
al objetivo HYROX, no roba al siguiente bloque y el
readiness/HRV/sueño lo aguanta.

- Movilidad **diario por zona**: Lun/Jue hombro/torácica/escápula
  (Jue suma tobillo/cadera antes de correr), Mar torácica/
  dorsal/hombro 15 min, Mié cadera/tobillo/torácica, Vie dorsal/
  hombro/torácica, Sáb cadera/tobillo/hombro 8 min, Dom
  principal 25–40 min. Antes de potencia, activa 8–12 min.
- Potencia **Lun/Jue empuje ambos planos con prioridad
  alternada** (Lun vertical principal + horizontal microdosis
  2x3; Jue horizontal principal + vertical microdosis 2x3),
  **Mié pierna, Vie tirón**, **12–15 min: aproximación 2x3 ligero subiendo
  carga + trabajo 4x3 RPE 7–8, descanso 2–3 min cronometrado,
  nunca al fallo** (Lenin, 14 Dic 2026). Despierta la zona, no
  la fatiga; el principal carga. La demanda sube con
  tiempo/aproximación/carga, no con reps.
- **Tempo obligatorio donde aplique** (velocidad/pausa =
  estímulo: potencia, pausa/control, movilidad de control):
  `nxn` + nombre + tempo entre paréntesis, ej.
  `4x3 Push Press (X3X1)`. 4 posiciones: excéntrica / pausa
  abajo (fondo) / concéntrica / pausa arriba; número =
  segundos, `X` = lo más rápido posible con control (en pausa:
  sin pausa deliberada). `(X3X1)` = bajada rápida con control,
  3 s en el fondo, subida rápida con control, 1 s arriba.
  Nunca en REPS ni pegado al `nxn`; la instrucción debajo del
  nombre lo deletrea en palabras. Donde no aplica, no se
  inventa. Histórico `(5X1X)` Knee Push Ups (9 Dic, antes del
  estándar) = `(50X1)` hoy, misma ejecución.
- **Objetivos de estación León 2027 (Lenin, 14 Dic 2026):**
  100 Wall Ball Shots unbroken, 200 m Farmer's Carry unbroken,
  Walking Lunges continuos sin step (el pie de atrás no se
  junta con el de adelante, pasa directo a la siguiente rep).
- **Workout en Bloque 1 (hipertrofia):** no tanto workout con
  carrera —la carrera se construye por aparte—; atiende los
  otros aspectos HYROX y la stamina de repetir un movimiento
  muchas veces, con más peso, mediante sustitutos de mayor
  demanda por repetición: DB Hang Clean and Jerk simula Wall
  Ball Shots; Push Press ahora (~80% brazos) → Thruster en
  semanas/un mes (incluye piernas, más cerca del Wall Ball
  Shot); Burpee Over the Box en vez de tanto Burpee Broad
  Jump (más demanda por brinco, menos reps). Define la
  composición del workout, no una frecuencia nueva ni otro
  workout a fondo entre semana.
- **Principios del workout (Lenin, 14 Dic 2026):** la
  bibliografía no necesita mencionar HYROX (Wall Ball Shot =
  thruster, Walking Lunges = desplantes; se adaptan
  movimientos generales a estándares HYROX, sin libro de
  HYROX ni citas inventadas). El workout **sigue al día y a
  sus grupos musculares**: cambia el movimiento, no el
  estímulo, de lo menos a lo más articulado (Lun/Jue empuje:
  Strict Press → Push Press → Thruster; pierna/lunges:
  lunges con peso alternados con step ups sin peso → step
  ups DB altura baja / altura alta una DB → buena altura con
  DBs). Programar con **origen, posición y destino**: estado
  actual por simulador/evaluación, trayectoria esperada y
  foco rojo si el avance es mínimo (50 Push Press unbroken
  @DB 35 lb → ~60 fin de mes → ~80 mediados de enero; foco
  rojo 62 a mediados de enero); nunca la misma dosis siempre.
  Objetivos de estación no se buscan ahora, se mide el avance
  en cada evaluación. Demanda moderada al inicio del bloque,
  mayor al final en carga, volumen y velocidad. **Bloque 1
  escalera ascendente** (sencillo→complejo); **Bloque 2
  bajada** (complejo→particular/específico, ej. dejar salto
  sobre caja y hacer solo Burpee Broad Jump). Sábado alterna
  control con carrera y stamina, midiendo avance.
- Skill/estrategia **antes de principal/accesorios, nunca
  después de accesorios**; base aeróbica, grip (final de espalda),
  microdosis pantorrilla/tibial (aparte de accesorios de pierna,
  Mié/Sáb) y respiración por tarea (correr, fuerza, sled push,
  recuperación) solo donde encajan sin robar al siguiente bloque.
- Parámetros de medición del bloque: composición InBody inicio
  vs cierre, rendimiento gym por zona, carrera FC/ritmo y
  1 km cada 2–3 semanas, HYROX sábado tiempo/FC por estación y
  roxzone, recuperación readiness/HRV/sueño tendencia 7 días,
  ROM tobillo knee-to-wall en cm cada 2 semanas. Detalle en
  `GLOSARIO-BLOQUES.md`.

## Cómo se articulan los valores en el sitio web / app

El texto del ejercicio empieza con el `nxn` (`4x12 Chest Fly`,
Lenin, 14 Dic 2026), el tempo va entre paréntesis después del
nombre donde aplique (`4x3 Push Press (X3X1)`, nunca en REPS,
deletreado en la instrucción) y el peso `@` después del tempo.
Calentamiento general 5 min es tarjeta propia, separada de la
movilidad por zona (domingo movilidad es la sesión; sábado
calentamiento más largo). Cada
bloque, tarjeta propia en orden de cronograma; sets solo
número, reps solo número en los stats; descanso dentro del bloque (accesorios
2 min, movilidad 3 min, principal/potencia 2–3 min; AMRAP,
prueba, base aeróbica, skill y calentamiento sin stat de
descanso); peso con `@`; RPE solo en banner, razonado desde el
texto del propio bloque; banners juntos a la izquierda (RPE,
Técnica, Movilidad azul, Base Aeróbica azul claro); instrucciones
debajo del nombre según nivel del atleta; workout lista por
renglón; prueba contorno rojo sin descanso; base aeróbica banner
azul claro; skill banner Técnica. En la app solo lo esencial
para el atleta, sin lógica interna. Verificación en página
renderizada, no solo en código.

## Procedimiento

### Paso 1 — ¿Qué bloque es, por su contenido?

Leer la sesión de Sheets (título, volumen, objetivo, indicaciones,
columnas N/O) y clasificar cada parte por lo que ES, no por dónde
aparece en el texto:

- **Principal**: fuerza compuesta, fresco, el ejercicio que manda
  (3x6 Bench Press, 3x6 Back Squat, 3x8 Barbell Row). Un solo
  ejercicio, el primero del gym.
- **Accesorios**: volumen complementario después del principal
  (Chest Fly, Strict Press, Pullover, core, tibial).
- **Superset**: dos movimientos seguidos sin pausa entre ellos.
  Es un accesorio, **nunca un workout**, aunque venga tras `|`.
- **Workout**: prueba máxima, con formato propio (EMOM, AMRAP,
  FOR TIME, test, simulador). Va tras `Workout:`.
- **Skill**: práctica técnica, fresco, sin ir al fallo. Va tras
  `Skill:`, **antes del principal y de los accesorios, nunca
  después de los accesorios** (tras la potencia si la hay).
- **Movilidad**: prepara rango/articulación para el principal,
  diario por zona del día.
- **Potencia**: fuerza rápida neural, fresca Lun/Mié/Jue/Vie,
  12–15 min (2x3 aproximación + 4x3 trabajo del plano
  principal; empuje Lun/Jue ambos planos con prioridad
  alternada y microdosis 2x3 del plano contrario, regla en
  GLOSARIO-BLOQUES.md, RPE 7–8, descanso 2–3 min
  cronometrado), nunca al fallo; la microdosis se corta si
  cae la velocidad.
- **Skill/estrategia**: técnica HYROX a baja fatiga.
- **Grip**: agarre al final del día de espalda.
- **Microdosis pantorrilla/tibial**: dosis corta frecuente,
  aparte de los accesorios de pierna.
- **Respiración/vuelta a la calma**: respiración por tarea y
  bajar FC al final.
- **Calentamiento**: activación, pasos numerados.

Si una parte no encaja en ningún bloque, no se fuerza en uno: se
reporta a Lenin y se decide con él.

### Paso 2 — Armar la estructura de ese bloque

Aplicar la tabla del glosario. Por bloque:

**Principal**
- Título, Sets, Reps, Descanso (2–3 min; máxima 3–5 min),
  banner RPE (7–8).
- Instrucciones solo si el movimiento es poco conocido o tiene
  ejecución específica. Un 3x6 Bench Press no lleva texto.
- RPE nunca en el título.

**Accesorios**
- Presentación (Lenin, 14 Dic 2026), regla final: bloque con
  >2 ejercicios = carrusel horizontal deslizable, una sola
  tarjeta visible a la vez, centrada, al 100% del ancho útil,
  sin asomar la siguiente; indicador 1 / 4 y puntos centrados
  en amarillo. Exactamente 2 = mismo renglón, mitad y mitad,
  nunca apilado ni carrusel (ej. potencia: Push Press
  aproximación y al lado Push Press trabajo); en móvil cada
  mitad ajusta banners, sets/reps/descanso e instrucciones
  adentro sin encimarse. 1 = ancho completo. Aplica a
  movilidad, accesorios, workout y todo bloque.
- Cada tarjeta: título, Sets, Reps, Descanso en
  su stat, banner RPE (5–7, típico 6).
- Descanso el de Sheets, **nunca inventado**. Si Sheets dice
  2 min, la tarjeta dice 2 min, no 60–90 seg.
- Instrucciones cuando la ejecución es específica (control, rango,
  tempo), desde la base del glosario, razonada, no copiada.

**Superset (dentro de Accesorios)**
- 4.º accesorio de la cuadrícula. El texto es «3x Superset»
  (`nxn` al inicio, Lenin, 14 Dic 2026) y el stat Sets lleva
  solo `3`. Las reps van como viñetas
  debajo: «8 Bar dips» / «12 Bench dips». El descanso va en su
  stat (2 min en el lunes de Marc).
- Ejemplo: lunes de Marc Faucon, 14 Dic 2026.

**Workout**
- Prueba máxima: **10/10 full**. Título del formato, stat
  Formato, stat Duración, lista por renglón (EMOM Min 1 / Min 2),
  banner RPE 10/10.
- **AMRAP no lleva descansos**: trabajo continuo, sin stat de
  Descanso, ni siquiera un guion. FOR TIME tampoco.
- Las reps, tiempos y movimientos van en la lista, no en el
  título. La lista misma es la instrucción: no lleva instrucciones
  aparte.
- Dentro de workout hay n variables (EMOM, AMRAP, FOR TIME, test,
  simulador, intervalos): cada formato se razona por separado y
  esta skill se enriquece formato por formato, sin generalizar.

**Prueba (dentro de Workout)**
- Entra como workout, pero es una **medición de rendimiento**, no
  un entrenamiento para cansar. Se detecta por la palabra
  «Prueba» en el título («Prueba 1 Km Run @Corredora mecánica»).
- Es **un solo esfuerzo: Formato «1 set», Duración «1 esfuerzo»**.
  **No lleva descanso: ni stat de Descanso, ni siquiera un guion**
  (corrección de Lenin, 9 Dic 2026). Tampoco lleva sets múltiples
  ni lista: la distancia va en el nombre, no en Reps.
- Se pinta con **contorno rojo** para distinguirla del workout
  normal (contorno amarillo). Banner RPE 10/10, sin descanso.
- **Su score va a la hoja de Scores del atleta** (una hoja por
  atleta, en su carpeta personal dentro de PROGRAMACION).
- Ejemplo: jueves 10 Dic 2026, Temo, Prueba 1 Km Run en corredora
  mecánica, después de los accesorios.

**Carrera** (Lenin, 14 Dic 2026)
- Bloque propio con variables: **duración total, sets,
  distancia/tiempo por set, zona Z2/Z3/Z4, superficie** (pista,
  corredora mecánica, cinta eléctrica), **intención** (zona 2,
  intervalos alta intensidad, comprometida), **descanso entre
  sets** solo si se prescribe y **banda HRM sí/no** (HRM 600 en
  Z3 alta/intervalos/comprometida, sin banda en Z2 suave).
- En Sheets: `| Carrera: 1x30 min Carrera suave @Cinta eléctrica
  Z2 intención zona 2 sin banda`; intervalos con segmentos tras
  «:» («3 sets Carrera intervalos @Pista Z3 intención intervalos
  alta intensidad HRM 600 descanso continuo: 5 min suave Z2, 15
  min Z3 alta, 5 min suave Z2»). Con varias zonas, la del stat es
  la mayor.
- Tarjeta: stats **Sets, Duración/Distancia y Z FC** — etiqueta
  «Z FC», debajo el valor (Z2) y debajo en letras más pequeñas el
  intervalo. Superficie, intención y banda en la instrucción
  debajo del nombre. Banner **Carrera verde**, mismo tamaño,
  sin duplicados.
- **Intervalo FC sin inventar bpm:** sin FC máxima verificada se
  muestra % de FC máxima como referencia general a confirmar con
  test (Z2 60-70%, Z3 70-80%, Z4 80-90% FCmáx); bpm sin dato
  hasta fijar zonas con HRM 600/test.

**Base Aeróbica**
- Trabajo continuo en **Zona 2**, **después del workout/prueba**,
  como cierre aeróbico del día. No compite con la fuerza ni con
  la prueba. Comparte variables y stat **Z FC** del bloque de
  Carrera (Lenin, 14 Dic 2026).
- Lleva: título (Bike Erg), Sets «1», Duración («20 min») y
  Z FC («Z2» + «60-70% FCmáx» en letra pequeña). Sin descanso.
  Banner azul claro + RPE 3 (Zona 2).
- En Sheets: `| Base Aeróbica: 1x20 min Bike Erg Z2 intención
  zona 2 sin banda` al final del Volumen. Ejemplo: jueves 10 Dic
  2026, Temo.

**Skill**
- Se privilegia la **técnica**: banner **Técnica color azul**,
  junto al RPE si trae intensidad prescrita.
- **Siempre lleva instrucciones** debajo del nombre, **mínimo 2
  viñetas** de indicaciones/tips/correcciones (Lenin, 20 Dic 2026;
  detalle en `instrucciones_hyrox`), en viñetas cortas, con tempo,
  posición y control. En Skill las instrucciones son obligatorias
  aunque el movimiento parezca conocido: lo que se practica es la
  ejecución. Nunca Skill sin instrucciones ni con una sola viñeta.
- Lleva: título, Sets (el esquema, 4x6, o «1 bloque» si es
  práctica por tiempo), Reps o duración (10–15 min).
- **No lleva stat de Descanso**: es práctica técnica, no series
  con pausa.
- Se hace fresco, antes del principal o antes del workout, sin ir
  al fallo.
- Ejemplo: handstand hold 10–15 min, Temo, miércoles 9 Dic
  2026.
- **No confundir con Movilidad:** 4x6 Knee Push Ups (50X1)
  @Sobre Paralelas/KB, Temo, jueves 10 Dic 2026, se guardó primero
  como Skill y Lenin lo corrigió el 9 Dic 2026: **es Movilidad, no
  Skill**, y va al inicio del día. El banner Técnica es solo para
  Skill real.

**Movilidad**
- Título, Sets, Reps, Descanso **3 min**, instrucciones solo
  si el movimiento es poco conocido. Diario por zona del día,
  antes de potencia/principal; domingo sesión principal.
- Va al inicio del día, antes de potencia/principal. Banner
  **Movilidad azul**, junto al RPE si trae intensidad. **No lleva
  banner Técnica** (solo Skill real).
- Ejemplo: 4x6 Knee Push Ups (50X1) @Sobre Paralelas/KB, Temo,
  jueves 10 Dic 2026 — bajada 5 s, sin pausa abajo, subida
  explosiva, pausa 1 s
  arriba, manos sobre paralelas o KB, rodillas en el piso, control
  total, sin rebotes, sin ir al fallo. Progresión del handstand
  hold del miércoles. En Sheets: «Movilidad: 4x6 Knee Push Ups
  (50X1) @Sobre Paralelas/KB» al inicio del Volumen. (Se
  escribió (5X1X) el 9 Dic, antes del estándar de tempo.)

**Calentamiento**
- Pasos numerados. Poco conocido: superíndice + instrucción
  2–3 renglones + ilustración en 3 planos. Sin banner ni stat de
  descanso propio.

### Paso 3 — Escribirlo en Sheets así

- Volumen (columna H): gym corrido por comas; segmentos tras el
  gym con `|`: `Skill: ... | Principal, Accesorios |
  Workout: ...` (skill antes de principal/accesorios). `Skill:` abre Skill; `Workout:` abre workout;
  `Superset:` tras `|` es un accesorio más.
- Columna L: descanso del día; una sola duración («2 min»)
  rellena los ejercicios sin descanso propio.
- Columna M: instrucción de la sesión, no por ejercicio.
- Columna N: indicaciones por accesorio, en orden, separadas
  por `;`. Columna O: indicaciones del Skill. N y O solo llegan a
  la app tras el redespliegue del Apps Script; mientras tanto, la
  indicación por ejercicio vive en `INSTRUCCIONES_BASE` en
  `index.html`.

### Paso 4 — Retroalimentación: guardar en el glosario

Después de trabajar un bloque, meter su estructura razonada en
`GLOSARIO-BLOQUES.md`. Cada formato de workout nuevo, cada
movimiento nuevo y cada corrección de estructura (como el superset
de Marc o el 60–90 inventado) quedan registrados ahí, para que la
próxima vez la skill razone desde esa base.

## Lo que no se hace

- No armar todos los bloques con la misma estructura.
- No clasificar un superset como workout.
- No inventar descansos, intensidades ni instrucciones.
- No poner el RPE en el título de ningún bloque.
- No poner tempo, colocación (`@...`) ni nada que no sea el número
  en los stats SETS y REPS: REPS es solo la cantidad de
  repeticiones (unilateral siempre `n/n`, ej. `12/12`, nunca
  `/lado`); el
  tempo y la colocación van en la instrucción del movimiento.
- No mostrar bloques vacíos: sin skill en Sheets, no hay bloque
  Skill; sin workout, no hay workout.
- No publicar residuos internos: razones, etiquetas de lógica,
  mensajes de sistema o textos de ejemplo. En la app solo va lo
  que Lenin dice explícitamente para el atleta, lo esencial para
  entrenar.
- No tocar el parser de volumen desde esta skill: la estructura
  se decide aquí, el parseo vive en `index.html`.
