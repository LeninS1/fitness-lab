# Glosario — Bloques de entrenamiento (Fitness Lab HYROX)

Variable **Bloque**: cada parte de una sesión del día, con su propia
estructura. **La estructura se razona en función del contenido del
bloque, no es la misma para todos.** Un bloque de skill no se arma
como un bloque de workout, ni un workout como unos accesorios, ni
unos accesorios como el principal. Cada bloque lleva los campos que
su contenido exige, y nunca lleva los que su contenido no pide.

Regla de Lenin (9 Dic 2026): cada vez que se mencione un movimiento
nuevo, razonarlo con profundidad — qué es, qué bloque es, tempo,
posición, por qué va ahí, de qué es progresión — y Lenin lo revisa;
así se enriquece el glosario de movimientos. La estructura de los
bloques se razona igual: en función de su contenido.

## Regla SETS/REPS (Lenin, 9 Dic 2026) + `nxn` al inicio (14 Dic 2026)

En los stats **SETS y REPS solo va el número, nunca nada más**.
- **El `nxn` va al inicio del nombre del ejercicio (Lenin,
  14 Dic 2026):** el esquema sets x reps se escribe **antes**
  del nombre, nunca después. Correcto: `4x12 Chest Fly`.
  Incorrecto: `Chest Fly 4x12`. Aplica al texto de prescripción
  en Sheets, a los listados/calendarios y al texto del ejercicio
  en la web/app. Esto supersede la parte de la regla del 9 Dic
  que decía que el `3x` nunca iba en el título; lo que **no**
  cambia es el stat: en la tarjeta, **SETS y REPS siguen siendo
  solo el número** (`4` y `12`), sin texto. El peso con `@` va
  **después del nombre** (`3x6 Bench Press @185 lb`); el tempo y
  la colocación van en la instrucción, debajo del nombre, nunca
  en REPS ni pegados al `nxn`. En unilateral, las reps se
  escriben siempre **`n/n`** dentro del esquema inicial
  (`4x12/12 Patada de glúteo en polea` = 4 sets de 12 por lado;
  REPS en tarjeta: `12/12`; Lenin, 14 Dic 2026). Esto supersede
  `3x12/lado`: ya no se escribe `/lado`, y población lee filas
  viejas con `/lado` y las reescribe a `n/n` sin perder dosis.
  En superset,
  `3x Superset`, con las reps de cada movimiento en viñetas.
- **SETS**: solo el número de sets (3, 4).
- **REPS**: únicamente la cantidad de repeticiones. Lo máximo que
  puede haber es una barra diagonal con un valor que indica
  repeticiones por costado, porque es un ejercicio unilateral
  (ej. `12/12`, `10-12/10-12`). Fuera de eso, nada más.
- El **tempo** (ej. `5X1X`) y la **colocación** (ej. `@Sobre
  Paralelas/KB`) **nunca van en REPS**: van en la instrucción del
  movimiento, debajo del nombre. Ejemplo real: el bloque de
  Movilidad de Temo, Knee Push Ups, mostraba en REPS
  `6 (5X1X) @Sobre Paralelas/KB`; ahora REPS dice solo `6`, y el
  tempo y la colocación se leen en su instrucción:
  «Bajada en 5 s, subida explosiva, pausa de 1 s arriba. Manos
  sobre paralelas o KB, rodillas en el piso. Control total, sin
  rebotes, sin ir al fallo.» (Ese `(5X1X)` es anterior al
  estándar de tempo del 14 Dic 2026; ver «Tempo» abajo.)
- Excepción: EMOM/AMRAP/FOR TIME y skill por tiempo no llevan
  sets/reps sino Formato/Duración («1 bloque», «20 min»,
  «CAP 20 min»); ahí el stat renderizado es Formato o Duración,
  no Sets/Reps. El workout continuo de un solo movimiento
  (ej. Bike Erg Z2) lleva Reps en minutos («30 min») y sin
  descanso, según `GLOSARIO-REPS.md` y `GLOSARIO-DESCANSO.md`
  (Lenin, 22 Dic 2026). El superset mantiene «8 / 12» en REPS: son dos
  cantidades de repeticiones, una por movimiento, y sus viñetas
  van debajo.

## Tempo (Lenin, 14 Dic 2026)

**Tempo obligatorio donde aplique:** cuando la velocidad de
ejecución o la pausa son parte del estímulo — potencia, principal
o accesorio con pausa/control, movilidad de control — el tempo se
prescribe explícito, no se deja implícito. Donde no aplica o no
fue prescrito, no se inventa: sin tempo registrado, «sin dato».

- **Formato en la prescripción:** `nxn` al inicio, nombre, tempo
  entre paréntesis **después del nombre** y carga/colocación `@`
  después del tempo: `4x3 Push Press (X3X1)`,
  `4x6 Knee Push Ups (50X1) @Sobre Paralelas/KB`.
- **En la tarjeta:** SETS y REPS siguen solo con el número; el
  tempo **nunca va en REPS** ni pegado al `nxn`. La instrucción
  debajo del nombre lo deletrea en palabras (qué baja, cuánto se
  pausa en el fondo, qué sube), para que el atleta no tenga que
  descifrar el código de pie, antes de cargar.
- **Las 4 posiciones, en orden:** 1) **excéntrica** (bajada, el
  músculo se alarga), 2) **pausa abajo** (en el fondo),
  3) **concéntrica** (subida, el músculo se acorta),
  4) **pausa arriba**. Un número son **segundos** en esa fase
  (`0` = sin pausa); **`X`** = lo más rápido posible **con
  control** en una fase de movimiento, y sin pausa deliberada
  (transición inmediata) en una posición de pausa.
- **Ejemplo `(X3X1)`:** bajada lo más rápido posible con control,
  **3 segundos en el fondo**, subida lo más rápido posible con
  control, 1 segundo de pausa arriba.
- **Ejemplo histórico traducido:** el Knee Push Ups de Temo se
  escribió `(5X1X)` el 9 Dic 2026, antes de este estándar, con
  la ejecución registrada «bajada en 5 s, subida explosiva,
  pausa de 1 s arriba». En la notación estándar de 4 posiciones
  esa misma ejecución se escribe **`(50X1)`** (excéntrica 5,
  pausa abajo 0, concéntrica X, pausa arriba 1). Al reescribir
  una fila vieja se traduce la notación **sin cambiar la
  ejecución registrada**; no se reinterpreta en silencio.

## Orden de la sesión

**Instrucciones → Calentamiento general → Movilidad por zona →
Potencia → Skill/estrategia → Principal → Accesorios →
Core/extra → Carrera/Workout → Vuelta a la calma → Video**
(Lenin, 14 Dic 2026). Las instrucciones de cada movimiento
viven dentro de su tarjeta, debajo del nombre. La Base
Aeróbica va después del workout/prueba o tras el gym, como
cierre aeróbico del día, donde encaje sin robar al siguiente
bloque. **Una skill nunca va después de los accesorios**: es
práctica técnica y necesita el sistema nervioso fresco, así
que va antes del principal y de los accesorios; si el mismo
día hay potencia, va después de la potencia y antes del
principal, y en días sin potencia, antes del principal.

## Estructura oficial de sesión — Bloque 1 de Lenin (aprobada 14 Dic 2026)

Proceso retroalimentativo: lo deliberado sin estructura el 14 Dic
2026 se vuelve estructura estándar. Si surge algo, se ajusta y el
ajuste se registra aquí, no se improvisa por día.

**Regla de la zona del día (Lenin, 14 Dic 2026): todo bloque del
día obedece a la(s) zona(s) que se busca trabajar ese día.** Nada
de movilidad de pierna el día de pecho, nada de core pesado antes
de sentadilla, nada de grip al fallo antes de espalda. Un bloque
entra solo si cumple las tres: 1) sirve a la zona del día o al
objetivo HYROX, 2) no roba al bloque siguiente, 3) el
readiness/HRV/sueño de anoche lo aguanta. Si una es no, fuera.
Entrenar lo máximo que el cuerpo sea apto = más estímulos que
sumen sin interferir, no más horas ni más fatiga.

Orden fijo: **instrucciones → calentamiento general 5 min,
separado de la movilidad → movilidad por zona del día →
potencia Lun/Mié/Jue/Vie → skill/estrategia → principal →
accesorios → core/extra que encaje → carrera/workout →
vuelta a la calma → video** (Lenin, 14 Dic 2026).

- **Calentamiento general 5 min, separado de la movilidad
  (Lenin, 14 Dic 2026):** sube temperatura, FC y flujo (bici,
  remo o caminadora suave, respiración nasal). La movilidad por
  zona prepara la articulación específica del día; una no hace
  de la otra: movilidad sin calentamiento = articulación suelta
  con el cuerpo frío antes de la potencia; calentamiento sin
  movilidad = cuerpo caliente con la zona rígida. Excepciones:
  **domingo la movilidad es la sesión** (25–40 min, sin bloque
  de calentamiento aparte) y **sábado calentamiento más largo**,
  porque el workout comprometido lo exige.

- **Movilidad diario por zona:** Lun/Jue hombro, torácica,
  escápula (Jue suma tobillo/cadera cortos antes de correr);
  Mar torácica, dorsal, hombro, 15 min sin potencia; Mié cadera,
  tobillo (izquierdo énfasis) y torácica; Vie dorsal, hombro,
  torácica; Sáb cadera, tobillo, hombro, 8 min; Dom movilidad
  principal 25–40 min cuerpo completo correctivo, es la sesión.
  **Bloque de preparación: 2-3 movimientos máximo, nunca 4+
  (Lenin, 21 Dic 2026)**, rotando entre días de la misma zona;
  si la movilidad es la sesión, no se recorta a 3. Regla y
  alcance en `GLOSARIO-MOVILIDAD.md`.
  Antes de potencia es activa y específica (8–12 min); el
  estiramiento largo pasivo antes de esfuerzo explosivo baja la
  potencia. Diario corto gana a semanal largo para ROM limitado.
- **Potencia Lun/Mié/Jue/Vie, 12–15 min (Lenin, 14 Dic 2026;
  ajuste 21 Dic 2026):** Mié pierna, Vie tirón, y **ambos días
  de empuje llevan los dos planos con prioridad alternada
  (Lenin, 21 Dic 2026): Lun vertical principal (Push Press
  4x3) + horizontal microdosis (Kneeling-to-Squat Medicine
  Ball Chest Pass 2x3 balón ligero); Jue horizontal principal
  (Kneeling-to-Squat Medicine Ball Chest Pass 4x3 balón
  ligero) + vertical microdosis (Push Press 2x3 ligero)**.
  **El eje horizontal de ambos días es el Kneeling-to-Squat
  por decisión de Lenin (21 Dic 2026)**, con nota honesta de
  función: es skill de movilidad-coordinación con empuje; el
  jueves ocupa el bloque principal con ese componente y
  potencia horizontal medible menor que el Medicine Ball
  Chest Pass normal, no equivalente en potencia. Definición
  única en `GLOSARIO-MOVIMIENTOS.md`.
  Volumen bajo total, no dos bloques completos: la microdosis
  va tras el plano principal, sin aproximación extra, con
  descanso completo, y **se corta si cae la velocidad de
  ejecución**.
  Fresca, tras calentamiento y movilidad. Plano principal:
  **aproximación 2x3** ligero subiendo carga + **trabajo 4x3,
  RPE 7–8, nunca al fallo**, descanso **2–3 min cronometrado**
  entre series. La
  demanda sube con tiempo, aproximación y carga progresiva, no
  con más reps: es neural, más volumen es fatiga que roba al
  principal. **La potencia despierta la zona, no la fatiga; el
  principal es el que carga** (ej. lunes Push Press despierta el
  empuje sin fatigar el pectoral del Bench Press). Con tempo
  obligatorio donde aplique (ej. `4x3 Push Press (X3X1)`).
- **Skill/estrategia:** bloque corto de técnica a baja fatiga
  (sled técnica, wall balls ritmo, transiciones roxzone,
  estrategia por km). **Nunca después de los accesorios**
  (Lenin, 14 Dic 2026): va antes del principal y de los
  accesorios, con el sistema nervioso fresco; si hay potencia
  ese día, después de la potencia y antes del principal, y
  sin potencia, antes del principal. La técnica fresca se
  aprende; cansado se refuerza el error. Banner Técnica.
- **Base aeróbica:** Z2 20–30 min tras el gym (ej. Vie) o tras
  workout/prueba; suma motor sin daño muscular. En bloque de
  hipertrofia es apoyo; su suficiencia se juzga por volumen
  aeróbico semanal y FC/ritmo, no por una sesión (ver Protocolo).
- **Grip:** al final del día de espalda (Mar/Vie), colgado o
  farmer carry corto. Encaja donde el tirón ya cargó el agarre.
- **Microdosis pantorrilla/tibial:** aparte de los accesorios de
  pierna del miércoles, 2–3 series cortas al final de Mié y Sáb
  (Sáb solo si el workout no las destruyó). Responde a
  frecuencia, no a una sesión destruida.
- **Respiración por tarea:** no se respira igual corriendo, en
  fuerza, en sled push ni recuperando. Correr: ritmo
  respiración-zancada, nasal en Z2, boca en Z3 alta. Fuerza:
  brace, inhalar, apretar tronco, exhalar en el esfuerzo. Sled
  push: exhalación corta y forzada por paso, tronco inclinado y
  comprimido. Roxzone/vuelta a la calma: exhalación larga nasal
  para bajar FC. Se practica en la tarea, no teoría suelta; la
  instrucción va en el movimiento, por nivel del atleta.
- **Vuelta a la calma:** 5 min diario, bajar FC, movilidad suave
  de la zona trabajada; ayuda al sueño, donde crece el músculo.
- **Objetivos de estación HYROX León 2027 (Lenin, 14 Dic
  2026):** 100 Wall Ball Shots **unbroken**; 200 m Farmer's
  Carry **unbroken**; Walking Lunges **continuos sin step**:
  al terminar una repetición, el pie de atrás **no** se junta
  con el de adelante, pasa directo a iniciar la siguiente
  repetición. Son objetivos de ejecución de estación, además
  del sub-70; el workout y el skill del bloque se razonan
  también contra ellos, no solo contra el tiempo total.
  **No se buscan ahora (Lenin, 14 Dic 2026):** primero se conoce
  el estado actual con simulador/evaluación —ej. 80 de 100 wall
  balls, 150 de 200 m de farmer, lunges todavía no todos sin
  step— y en cada evaluación/simulador se mide el avance hacia
  el objetivo. Sin estado actual registrado, el objetivo es
  meta, no dosis.
- **Enfoque del workout en Bloque 1 (hipertrofia; Lenin,
  14 Dic 2026):** no tanto workout con carrera, porque la
  carrera se está construyendo por aparte en sus sesiones
  (Z2, Z3 alta, comprometida); el workout atiende los **otros
  aspectos HYROX**, sobre todo la **stamina de repetir un
  movimiento muchas veces** bajo fatiga, con **más peso** que
  la estación cuando el sustituto lo permite. Sustitutos que
  simulan la estación subiendo la demanda por repetición, para
  no necesitar tantas reps como la estación misma:
  DB Hang Clean and Jerk como fatiga extra que simula los
  Wall Ball Shots; progresión de hombro **Push Press ahora →
  Thruster en un par de semanas o un mes** (el Push Press es
  ~80% brazos; el thruster incluye las piernas, sentadilla +
  empuje en un solo gesto, y se acerca más al Wall Ball Shot);
  **Burpee Over the Box** en vez de tanto Burpee Broad Jump
  (al aumentar la demanda del brinco, menos reps simulan el
  BBJ). Esto no agrega otro workout a fondo entre semana ni
  borra el sábado comprometido que mide nivel: define **de qué
  se compone** el workout del bloque, no una frecuencia nueva.
- **Principios de programación del workout (Lenin, 14 Dic
  2026), de lo particular a lo general:**
  1. **La bibliografía no necesita mencionar HYROX.** El Wall
     Ball Shot se entiende como un thruster y los Walking
     Lunges como desplantes de toda la vida: se adaptan los
     movimientos generales a los estándares HYROX. No interesa
     un libro de HYROX; los principios generales (Bompa &
     Buzzichelli, *Periodization Training for Sports*, 3ª ed.,
     Human Kinetics, 2015 — el archivo en Drive BIBLIOGRAFÍA,
     verificado 21 Dic 2026; no es *Periodization: Theory and
     Methodology of Training* 6ª ed. 2019, que no está en Drive y
     no se cita: fases y plan anual cap. 6, pp. impresas 87-90;
     progresión general→específico, subfases preparación general/
     específica p.90 y conversión a fuerza específica cap. 14,
     p.265; reserva de fuerza p.29; resistencia muscular de
     duración media/larga p.301; Hall/Tözeren: gesto y cargas) se
     aplican al gesto de competencia, sin inventar citas de
     estación. Qué fase/dosis toca a cada atleta HYROX sigue siendo
     decisión de programación HML, no cita de Bompa.
  2. **El workout sigue al día y a sus grupos musculares.**
     Según el día de entrenamiento y los grupos que se
     trabajan van los movimientos del workout: cambia el
     movimiento, **no el estímulo**. Lun/Jue empuje: Strict
     Press → Push Press → Thruster. Día de pierna/lunges:
     alternar lunges con peso y step ups en caja sin peso →
     step ups con DB a altura baja, o altura más alta con una
     DB → step ups a buena altura con DBs. De lo menos a lo
     más articulado, siempre considerando el grupo muscular
     del día.
  3. **Progresión con origen, posición y destino.** La
     programación y la skill deben entender **desde dónde se
     parte, dónde se va y hacia dónde se va** para interpretar
     resultados y progresar la dosis. Nunca programar siempre
     la misma dosis: si hoy son 50 Push Press unbroken con DB
     de 35 lb, la trayectoria esperada es ~60 a fin de mes y
     ~80 a mediados de enero; **foco rojo** si a mediados de
     enero solo son 62, un avance de 2 reps en un mes: no es
     progreso suficiente, se revisa dosis, recuperación o
     estímulo y se presenta a Lenin (ver Toma de decisiones).
  4. **Demanda creciente dentro del bloque.** Al inicio el
     workout tiene demanda moderada; al final del bloque es
     más demandante no solo en carga, también en **volumen y
     velocidad**.
  5. **Escalera ascendente y bajada.** Bloque 1 es la
     **escalera ascendente**: de lo sencillo a lo complejo,
     construir capacidades con sustitutos articulados. La
     fase/bloque 2 es la **bajada de la escalera**: de lo
     complejo a lo particular/específico, dejar el sustituto
     (ej. salto sobre la caja) y hacer cada vez más solo el
     gesto exacto de competencia (ej. Burpee Broad Jump), ya
     con la máquina y las capacidades, para generar el
     expertise en la forma en que debe hacerse ese día.
  6. **Sábado con estas consideraciones presentes:** alternar
     control con carrera y stamina de estaciones, midiendo en
     cada evaluación el avance hacia los objetivos de
     estación contra el estado actual registrado.
- **Lo que no se agrega** aunque haya ganas de entrenar más:
  otro workout a fondo entre semana, pierna extra, carrera
  intensa el día antes del sábado comprometido, o cualquier
  bloque de otra zona. Roba al principal y al sábado, que miden
  el nivel.

Calendario semanal Bloque 1 (14 Dic 2026–31 Ene 2027): Lun
pectoral/hombros/core-flexores + potencia empuje vertical
principal/horizontal microdosis + Z2 30–40 min; Mar espalda
completa/brazos + grip + skill; Mié pierna completa +
microdosis; Jue igual Lun con prioridad invertida (horizontal
principal/vertical microdosis) + Z3 alta/intervalos con HRM 600; Vie
igual Mar + potencia tirón + base aeróbica opcional; Sáb workout
largo HYROX comprometido (segunda pierna, sin gym extra); Dom
descanso/movilidad principal, Z2 corta solo si readiness alto.

### Parámetros de medición del bloque

Una vez listo el bloque se establecen parámetros para medir qué
tan bien está haciendo, no sensaciones:

1. **Composición:** InBody inicio vs cierre (Bloque 1: 10 Dic
   2026, 88.3 kg, músculo 46.2 kg, grasa 8.6 kg/9.7% → meta
   1 Feb 2027: 87–89 kg, músculo 46.5–47.5 kg, grasa 9–11%).
   Si sube grasa y no músculo, se recorta el superávit.
2. **Rendimiento gym:** reps y carga en principal por zona,
   semana a semana. Reps que caen dos semanas con el volumen
   aplicado = sobrecarga, no progreso.
3. **Carrera:** FC en Z2 al mismo ritmo, ritmo en Z3 alta a
   misma FC con banda, 1 km de control cada 2–3 semanas.
4. **HYROX:** tiempo y FC por estación en el sábado
   comprometido, roxzone incluida; ahí se ve la fuerza bajo
   fatiga, el limitante de Lenin. Incluye el avance hacia los
   objetivos de estación León 2027 (Lenin, 14 Dic 2026):
   reps unbroken de Wall Ball Shots hacia 100, metros
   unbroken de Farmer's Carry hacia 200 m y Walking Lunges
   continuos sin step, contados como número, no sensación.
5. **Recuperación:** readiness, HRV, sueño y FC en reposo,
   tendencia de 7 días. Readiness <50 dos días o HRV
   desbalanceada → recortar volumen esa semana.
6. **Movilidad:** ROM tobillo izquierdo knee-to-wall cada
   2 semanas, en cm. Número, no sensación.

## Tabla general: qué lleva cada bloque

| Bloque | Para qué | Título | Sets | Reps | Descanso | Instrucciones | Banner |
|---|---|---|---|---|---|---|---|
| Principal | Fuerza compuesta, fresco | Nombre del ejercicio | Sí, el esquema (3x6) | Sí | Sí, 2–3 min (máxima 3–5 min) | Solo si el movimiento es poco conocido o tiene ejecución específica | RPE |
| Accesorios | Volumen complementario | Nombre del ejercicio | Sí | Sí | Sí, en su stat; nunca inventado | Si la ejecución es específica (control, rango, tempo) | RPE |
| Superset (dentro de Accesorios) | Dos movimientos seguidos, sin pausa entre ellos | «3x Superset» (`nxn` al inicio, 14 Dic 2026) | Sí, solo el número (`3`) | «8 / 12», y viñetas «8 Bar dips» / «12 Bench dips» debajo | Sí, en su stat | Las del superset, si las trae | RPE |
| Workout | Prueba máxima | Nombre del formato (EMOM, AMRAP, FOR TIME) | Formato, no sets | Duración o lista por renglón | No en AMRAP ni FOR TIME: trabajo continuo | La lista misma es la instrucción (Min 1 / Min 2) | RPE 10/10 |
| Prueba (dentro de Workout) | Medición de rendimiento, un solo esfuerzo | Nombre de la prueba («Prueba 1 Km Run @Corredora mecánica») | «1 set» (Formato) | «1 esfuerzo» (Duración) | **No lleva: ni stat de Descanso, ni siquiera un guion** | La distancia va en el nombre, no en Reps | RPE 10/10 |
| Prueba (dentro de Workout) | Medición de rendimiento, no entrenamiento para cansar | «Prueba 1 Km Run» | **1 (un solo esfuerzo)** | Duración o el tiempo medido | **No: 1 set, sin descanso** | Su score va a la hoja de Scores del atleta | RPE 10/10 |
| Carrera | Correr con intención y zona FC prescritas | Nombre con dosis al inicio si aplica («1x30 min Carrera suave») | Sí, sets («1», «3») | Duración total o distancia, y tiempo/distancia por set en la nota | Solo si se prescribe entre sets | Superficie, intención y banda debajo del nombre | **Carrera (verde)** + RPE razonado del propio bloque |
| Base Aeróbica | Trabajo continuo en Zona 2, cierre aeróbico | Nombre del equipo/movimiento (Bike Erg) | «1» | Duración («20 min») | No: trabajo continuo | Superficie/equipo, intención y banda debajo del nombre | **Base Aeróbica (azul claro)** + RPE 3 (Zona 2) |
| Skill | Práctica técnica | Nombre del movimiento | Sí, el esquema (4x6) o «1 bloque» | Sí, reps o duración (10–15 min) | No: es práctica, no series con pausa | **Siempre**, debajo del nombre, en viñetas cortas, con tempo, posición y control | **Técnica (azul)** + RPE si trae intensidad prescrita |
| Movilidad | Preparar rango/articulación, diario por zona del día | Nombre del movimiento | Sí | Sí | Sí, **3 min** | Si el movimiento es poco conocido | **Movilidad (azul)** + RPE si trae intensidad prescrita |
| Calentamiento | General, 5 min, separado de movilidad (sábado más largo; domingo no, movilidad es la sesión) | Nombre del movimiento | Sí | Sí | No lleva stat propio | Poco conocido: superíndice + instrucción 2–3 renglones + ilustración | Sin banner |
| Potencia | Fuerza rápida, neural, fresca Lun/Mié/Jue/Vie, 12–15 min; empuje Lun/Jue ambos planos, prioridad alternada | Nombre del movimiento, tempo entre paréntesis si aplica | Sí, 2x3 aproximación + 4x3 trabajo plano principal; microdosis 2x3 plano contrario en empuje | Sí, 3 | Sí, 2–3 min cronometrado | Tempo deletreado en palabras; intención máxima, nunca al fallo, RPE 7–8 | RPE |
| Skill/estrategia | Técnica HYROX a baja fatiga | Nombre de la práctica | «1 bloque» o esquema | Duración o reps | No: es práctica | **Siempre**, viñetas cortas | **Técnica (azul)** + RPE si trae intensidad |
| Grip | Agarre, al final de espalda | Nombre (colgado, farmer carry) | Sí | Tiempo o distancia | Sí, 2 min | Solo si ejecución específica | RPE |
| Microdosis pantorrilla/tibial | Frecuencia, aparte de accesorios de pierna | Nombre del movimiento | Sí, 2–3 | Sí | Sí, 2 min | Si poco conocido | RPE |
| Respiración / vuelta a la calma | Bajar FC, educar respiración por tarea | Nombre de la práctica | «1 bloque» | Duración («5 min») | No: trabajo continuo | La práctica misma, viñetas cortas | Sin banner o RPE bajo |

## Principal

- Fuerza compuesta, fresco, el ejercicio que manda en la sesión
  (3x6 Bench Press, 3x6 Back Squat, 3x8 Barbell Row).
- Lleva: título, Sets, Reps, Descanso (2–3 min; fuerza máxima
  3–5 min), banner RPE (7–8).
- No lleva instrucciones salvo que el movimiento sea poco conocido
  o tenga una ejecución específica que los números no digan. Un
  3x6 Bench Press no lleva texto: los números ya lo dicen todo.
- El RPE nunca va en el título: para eso está el banner.

## Accesorios

- Volumen complementario después del principal (Chest Fly,
  Strict Press, Pullover, core/tibial). Presentación: carrusel
  si son más de 2 ejercicios, cuadrícula/apilado si son ≤2
  (Lenin, 14 Dic 2026).
- Cada tarjeta lleva: título, Sets, Reps, Descanso en su stat.
- El descanso es el de Sheets; **nunca inventado**. Si Sheets dice
  2 min, la tarjeta dice 2 min, no 60–90 seg (corrección 9 Dic 2026,
  lunes de Marc: el código eliminaba los «descanso 2 min» repetidos
  antes de plegarlos y solo el primer accesorio heredaba los 2 min).
- Llevan instrucciones cuando la ejecución es específica (control,
  rango, tempo), desde la base del glosario de instrucciones,
  razonada, no copiada tal cual.
- Banner RPE (5–7, típico 6).

### Superset: un accesorio, no un workout

- Un superset NO es un workout. Es el 4.º accesorio de la
  cuadrícula 2x2.
- Su título es «3x Superset»: el esquema va al inicio del
  nombre (Lenin, 14 Dic 2026) y el stat Sets lleva solo `3`.
- Sus reps van como viñetas debajo del nombre: «8 Bar dips» y
  debajo «12 Bench dips» (como el workout de Temo, que tampoco
  forma parte del título).
- Su descanso va en el bloque de Descanso (2 min en el lunes de
  Marc), nunca 60–90 seg inventado.
- Ejemplo real: lunes de Marc Faucon, 14 Dic 2026 — 3x Superset:
  8 Bar dips, 12 Bench dips, descanso 2 min.

## Workout

- Una prueba es máxima intensidad: **10/10 full**.
- Formato lista por renglón, nunca línea corrida: EMOM «Min 1 /
  Min 2», AMRAP con su escalera de reps, FOR TIME con su CAP.
- Las reps, tiempos y movimientos van en la lista, no en el título.
- **AMRAP no lleva descansos**: trabajo continuo, la tarjeta no
  muestra ningún stat de Descanso, ni siquiera un guion. FOR TIME
  tampoco.
- Lleva: título del formato, stat Formato, stat Duración, lista,
  banner RPE 10/10. **Salvo la Prueba, que no lleva lista: es un
  solo esfuerzo (ver abajo).**
- No lleva instrucciones aparte: la lista misma es la instrucción.
- Ejemplos reales: EMOM 20 de Temo (Min 1 Power Clean max reps
  @185-225 lb, Min 2 200 m carrera); AMRAP 15 min (Devil Press
  10-8-6-4-2 @70 lb, Burpees over the DB 10-8-6-4-2, sin descansos);
  FOR TIME 4 SETS / CAP 20 (20 m HSW, 400 m Run @Carrera
  comprometida).
- Dentro de workout hay n variables (EMOM, AMRAP, FOR TIME, test,
  simulador, intervalos): cada formato se razona por separado y la
  skill se enriquece formato por formato, sin generalizar.

## Prueba (dentro de Workout)

- Entra como workout, pero es una **medición de rendimiento**, no
  un entrenamiento para cansar. Se detecta por la palabra
  «Prueba» en el título («Prueba 1 Km Run @Corredora mecánica»).
- Es **un solo esfuerzo: formato «1 set / 1 esfuerzo»**.
  **No lleva descanso: ni stat de Descanso, ni siquiera un guion**
  (corrección de Lenin, 9 Dic 2026). Tampoco lleva sets múltiples
  ni lista de movimientos: la distancia de la prueba va en el
  nombre, no en Reps.
- Se pinta con **contorno rojo** para distinguirla del workout
  normal (contorno amarillo). Banner RPE 10/10.
- **Su score va a la hoja de Scores del atleta** (una hoja por
  atleta, en su carpeta personal dentro de PROGRAMACION).
- Ejemplo real: jueves 10 Dic 2026, Temo, Prueba 1 Km Run en
  corredora mecánica, después de los accesorios, antes de la Base
  Aeróbica.

## Prueba: un workout que se mide, con contorno rojo

- Una **Prueba** entra como workout, pero **no es un workout
  normal**: es una medición de rendimiento. No se hace para cansar,
  se hace para medir, y **su score va a la hoja de Scores del
  atleta** (una hoja por atleta, en su carpeta personal dentro de
  PROGRAMACION).
- Se detecta por la palabra **«Prueba»** en el título del workout
  («Prueba 1 Km Run @Corredora mecánica»). Se pinta con
  **contorno rojo** (`is-prueba`, borde 2 px rojo) para distinguirla
  del workout normal, que lleva contorno amarillo.
- Lleva: título de la prueba, stat Formato, stat Duración, banner
  RPE 10/10 (una prueba de rendimiento se da full, como un workout).
  **Es 1 set, un solo esfuerzo, sin descanso**: no hay segundo set
  ni stat de Descanso.
- Ejemplo real: jueves 10 Dic 2026, Temo — «Prueba 1 Km Run
  @Corredora mecánica», después de los accesorios, antes de la Base
  Aeróbica. Su tiempo va a «Scores - Temo Girón».
- No confundir con un test de medición (tobillo, knee-to-wall,
  talón): ese es una medición de control, de intensidad baja (2),
  no una prueba de rendimiento.

## Carrera

Bloque propio (Lenin, 14 Dic 2026), con variables que lo definen
como a accesorios o workout los suyos:

- **Duración total** («30 min», «25 min») o **distancia total**.
- **Sets** («1», «3») y **tiempo o distancia por set**
  («5 min suave Z2 · 15 min Z3 alta · 5 min suave Z2»).
- **Zona de trabajo** Z2, Z3 o Z4. Con varias zonas en la sesión,
  la del stat es la mayor, la que manda el estímulo.
- **Superficie**: pista, corredora mecánica o cinta eléctrica.
  No son intercambiables: pista ritmo real/GPS, corredora
  mecánica empuje, cinta ritmo controlado.
- **Intención**: zona 2, intervalos alta intensidad o
  comprometida.
- **Descanso entre sets**, solo si se prescribe; continuo no
  lleva stat de descanso inventado.
- **Banda HRM sí/no** (HRM 600 en Z3 alta, intervalos, tests,
  simuladores y comprometida; sin banda en Z2 suave).

En Sheets, segmento propio tras `|` con prefijo `Carrera:` y las
variables en el texto, dosis al inicio si aplica:
`| Carrera: 1x30 min Carrera suave @Cinta eléctrica Z2 intención
zona 2 sin banda`;
`| Carrera: 3 sets Carrera intervalos @Pista Z3 intención
intervalos alta intensidad HRM 600 descanso continuo: 5 min suave
Z2, 15 min Z3 alta, 5 min suave Z2`.

En la tarjeta web: stats **Sets**, **Duración** (o **Distancia**)
y **Z FC**. El stat Z FC lleva etiqueta «Z FC», debajo el valor
(«Z2») y debajo, en letras más pequeñas, el intervalo de FC al
que debe ir. Superficie, intención y banda van en la instrucción
debajo del nombre. Banner **Carrera verde**, mismo tamaño que los
demás, un banner por tipo sin duplicados; opcional suma su banner
morado si trae piso de readiness.

**Intervalo FC:** sin FC máxima verificada del atleta no se
inventan bpm como suyos. Se muestra el intervalo como **% de FC
máxima, referencia general a confirmar con test**: Z2 60-70%
FCmáx, Z3 70-80% FCmáx, Z4 80-90% FCmáx. Bpm = **sin dato** hasta
fijar zonas con HRM 600/test. Al fijarlas, el intervalo en bpm
reemplaza al % en el mismo stat.

## Base Aeróbica

- Trabajo **continuo en Zona 2**, como cierre aeróbico del día,
  **después del workout/prueba**. No compite con la fuerza ni con
  la prueba: es recuperación activa y volumen aeróbico.
- Comparte las variables del bloque de Carrera (duración, sets,
  zona, superficie/equipo, intención, banda) y su stat **Z FC**
  con valor e intervalo en letra pequeña debajo (Lenin, 14 Dic
  2026: la carrera Z2 suave del bloque de base aeróbica se ve con
  su Z FC, no con la zona escondida en la nota).
- Lleva: título del equipo/movimiento (Bike Erg), stat Sets
  («1»), stat Duración («20 min») y stat Z FC («Z2» +
  «60-70% FCmáx»). Sin descanso: es trabajo continuo.
- En Sheets se escribe al final del Volumen, con el prefijo
  `Base Aeróbica:`: `| Base Aeróbica: 1x20 min Bike Erg Z2
  intención zona 2 sin banda`.
- Ejemplo real: jueves 10 Dic 2026, Temo — 20 min Bike Erg @Zona 2,
  después de la Prueba 1 Km Run.

## Skill

- **Se privilegia la técnica.** Es práctica, no fuerza: se hace
  fresco, **antes del principal y de los accesorios, nunca
  después de los accesorios** (Lenin, 14 Dic 2026), porque
  necesita el sistema nervioso fresco. Si el mismo día hay
  potencia, va después de la potencia y antes del principal;
  en días sin potencia, antes del principal. Sin ir al fallo.
- Lleva: título, Sets (el esquema, 4x6, o «1 bloque» si es
  práctica por tiempo), Reps o duración (10–15 min), banner
  **Técnica color azul**, y **siempre instrucciones** debajo del
  nombre, en viñetas cortas, con tempo, posición y control.
- **No lleva stat de Descanso**: es práctica técnica, no series
  con pausa.
- Las instrucciones son obligatorias en Skill, **mínimo 2 viñetas**
  de indicaciones/tips/correcciones siempre (Lenin, 20 Dic 2026;
  detalle en `GLOSARIO-INSTRUCCIONES.md`), aunque el movimiento
  parezca conocido: lo que se practica es la ejecución, y la
  ejecución hay que escribirla (tempo, posición, control, qué no
  hacer).
- Ejemplo real: práctica de handstand hold 10–15 min,
  Temo, miércoles 9 Dic 2026 — «Inicia en la pared y ve despegando
  poco a poco una pierna y luego las dos. Después practica el hold
  sin pared.»
- **No confundir con Movilidad:** 4x6 Knee Push Ups (50X1)
  @Sobre Paralelas/KB, Temo, jueves 10 Dic 2026, se guardó primero
  como Skill y Lenin lo corrigió el 9 Dic 2026: **es Movilidad, no
  Skill**, y va al inicio del día. El banner Técnica es solo para
  Skill real.

## Movilidad

- Prepara la articulación o el rango que el principal del día
  exige (tobillo, cadera, torácica).
- Lleva: título, Sets, Reps, Descanso el que traiga, instrucciones
  solo si el movimiento es poco conocido.
- Va antes de la fuerza si prepara el principal, o como sesión
  propia (domingo, recuperación).
- Va al inicio del día (orden 2 del cronograma), antes del
  principal. **No lleva banner Técnica**: ese es solo para Skill
  real.
- Ejemplo real: 4x6 Knee Push Ups (50X1) @Sobre Paralelas/KB,
  Temo, jueves 10 Dic 2026, antes del Bench Press. Es Movilidad,
  no Skill (corrección de Lenin, 9 Dic 2026): técnica y control,
  fresco, sin ir al fallo. Tempo (50X1) en la notación estándar
  del 14 Dic 2026 — se escribió (5X1X) el 9 Dic, antes del
  estándar, misma ejecución —: bajada en 5 s, sin pausa abajo,
  subida explosiva, pausa de 1 s arriba. Manos sobre paralelas o
  KB, rodillas en el piso. Control total, sin rebotes, sin ir al
  fallo. Progresión del handstand hold del miércoles. En Sheets se
  escribe «Movilidad: 4x6 Knee Push Ups (50X1) @Sobre
  Paralelas/KB» al inicio del Volumen.

## Calentamiento

- **General, 5 min, bloque separado de la movilidad por zona
  (Lenin, 14 Dic 2026):** sube temperatura, FC y flujo (bici,
  remo o caminadora suave). No prepara la articulación
  específica — eso es la movilidad que sigue — ni la movilidad
  lo sustituye. Sábado más largo (workout comprometido);
  domingo no lleva bloque aparte: la movilidad es la sesión.
- Activación, pasos numerados, movimientos en orden.
- Los movimientos poco conocidos llevan superíndice formal que
  abre una instrucción de 2–3 renglones y una ilustración vectorial
  en 3 planos (sagital, frontal, transversal) con flecha de giro.
- No lleva banner ni stat de descanso propio.

## Cómo se escribe en Sheets

- **Volumen (columna H)**: el gym va corrido, separado por comas;
  los segmentos tras el gym se separan con `|`:
  `Skill: ... | Principal, Accesorios | Workout: ...`
  (skill antes de principal/accesorios, nunca después).
- `Skill:` abre el bloque Skill; `Workout:` abre el workout;
  `Superset:` tras `|` NO es workout, es un accesorio más.
- `Prueba` en el título de un workout lo marca como bloque de
  Prueba: contorno rojo, su score va a la hoja de Scores.
- `Carrera:` abre el bloque Carrera con sus variables (duración,
  sets, distancia/tiempo por set, zona Z2/Z3/Z4, superficie,
  intención, descanso entre sets, banda HRM):
  `| Carrera: 1x30 min Carrera suave @Cinta eléctrica Z2 intención
  zona 2 sin banda`.
- `Base Aeróbica:` abre el bloque Base Aeróbica, siempre al final
  del Volumen: `| Base Aeróbica: 1x20 min Bike Erg Z2 intención
  zona 2 sin banda`.
- **Columna L (Descanso entre sets)**: el descanso del día; si
  trae una sola duración («2 min»), rellena los ejercicios sin
  descanso propio.
- **Columna M (Indicaciones por bloque)**: instrucción de la
  sesión, no por ejercicio.
- **Columna N (IndicacionesAccesorios)**: indicaciones por
  accesorio, en orden, separadas por `;`.
- **Columna O (IndicacionesSkill)**: indicaciones del Skill.
  Las columnas N y O solo llegan a la app tras el redespliegue del
  Apps Script; mientras tanto, la indicación por ejercicio vive en
  `INSTRUCCIONES_BASE` en `index.html` (ver
  `GLOSARIO-INSTRUCCIONES.md`).

## Cómo se articulan los valores en el sitio web / app

Conocimiento retroalimentativo de cómo cada bloque decidido se
pinta en la app (Fitness Lab, GitHub Pages). La estructura se
decide en este glosario y en el Protocolo; el parseo vive en
`index.html`, pero estos valores son el contrato entre ambos:

- **Cada bloque se pinta como tarjeta propia**, en orden de
  cronograma de la sesión (instrucciones → calentamiento
  general → movilidad por zona → potencia → skill/estrategia
  → principal → accesorios → core/extra → carrera/workout →
  vuelta a la calma → video). Sin bloque en Sheets no
  se pinta tarjeta vacía.
- **Presentación de subbloques según cantidad** (Lenin, 14 Dic
  2026), regla final: bloque con **>2 ejercicios** (ej.
  movilidad del lunes con 4, accesorios, workout) se presenta
  como **carrusel horizontal deslizable**, **una sola tarjeta
  visible a la vez, centrada, al 100% del ancho útil, sin
  asomar la siguiente ni ver la mitad de otra**; al deslizar se
  ve la siguiente, una por una. Indicador y puntos **centrados,
  en amarillo** Fitness Lab (1 / 4, 2 / 4). Bloque con
  **exactamente 2 ejercicios** (ej. potencia: Push Press
  aproximación y al lado Push Press trabajo) va en el **mismo
  renglón, mitad y mitad**, nunca apilado uno sobre otro ni
  como carrusel; en móvil cada mitad ajusta su texto adentro
  (banners, sets/reps/descanso e instrucciones sin encimarse).
  Bloque con **1 ejercicio** va a **ancho completo**. En móvil
  el carrusel se desliza con el dedo sin atrapar el scroll
  vertical. La tarjeta no cambia por dentro: banners,
  sets/reps/descanso, instrucciones, score y video quedan
  igual.
- **`nxn` al inicio del nombre** (`4x12 Chest Fly`, nunca
  `Chest Fly 4x12`; Lenin, 14 Dic 2026), también en Sheets y
  en listados. **Sets solo número, reps solo número** en los
  stats de la tarjeta. Unilateral siempre `n/n` en REPS
  (`12/12` en `4x12/12 Patada de glúteo en polea` = 12 por
  lado), nunca `/lado` (Lenin, 14 Dic 2026).
  Peso con `@` después del nombre; tempo entre paréntesis
  después del nombre en la prescripción (`4x3 Push Press
  (X3X1)`; Lenin, 14 Dic 2026), deletreado en palabras en la
  instrucción debajo del nombre, nunca en los stats ni en REPS.
  Orden de tarjeta: calentamiento general 5 min como bloque
  propio, separado de la tarjeta de movilidad por zona.
- **Descanso dentro del bloque**, en su stat, nunca como bloque
  aparte ni inventado: accesorios **2 min siempre**, movilidad
  **3 min**, principal/potencia **2–3 min** (máxima 3–5 min).
  AMRAP, FOR TIME, prueba, base aeróbica y vuelta a la calma no
  llevan stat de descanso, ni siquiera un guion. Skill y
  calentamiento tampoco llevan stat de descanso.
- **Peso siempre con `@`** (ej. `@185-225 lb`, `@Zona 2` en la
  nota de base aeróbica); la app no duplica el `@` ni toca
  distancias/reps ya escritas.
- **RPE solo en banner**, nunca en el título ni repetido en
  indicaciones. La intensidad se razona desde el texto del
  propio bloque; un workout no es 10/10 por posición, solo si su
  propio texto lo dice (workout/prueba/EMOM/max reps/máximo).
- **Banners juntos a la izquierda**, en contenedor flex con
  separación, orden RPE, Técnica, Movilidad, Base Aeróbica;
  nunca alineados a la derecha. **Movilidad banner azul, base
  aeróbica banner azul claro, skill banner Técnica azul.**
- **Instrucciones debajo del nombre del movimiento**, viñetas
  cortas, según el nivel del atleta (Primerizo a Elite, ver
  `GLOSARIO-INSTRUCCIONES.md` / `GLOSARIO-MOVIMIENTOS.md`); en
  Skill/estrategia siempre, en principal solo si poco conocido
  o ejecución específica.
- **Workout lista por renglón** (`- Min 1` / `- Min 2`), nunca
  línea corrida; reps y tiempos en la lista, no en el título.
- **Prueba contorno rojo, sin descanso**, formato «1 set /
  1 esfuerzo», distancia en el nombre, score a la hoja de
  Scores del atleta.
- **Carrera banner verde y base aeróbica banner azul claro**,
  mismo tamaño que RPE, sin duplicados. Stats Sets, Duración o
  Distancia y **Z FC**: etiqueta «Z FC», debajo el valor (Z2) y
  debajo en letras más pequeñas el intervalo (60-70% FCmáx; bpm
  sin dato hasta fijar zonas con HRM 600/test). Superficie,
  intención y banda en la instrucción debajo del nombre.
- **En la app solo va lo esencial para el atleta**, lo que Lenin
  dice explícitamente para entrenar: sin lógica interna, razones,
  etiquetas internas, ejemplos ni mensajes de sistema. Lo que
  Lenin debe saber se dice en la conversación, no en la página.
- Un arreglo visual o de datos no se da por resuelto con
  evidencia de código: la verificación es en la página
  renderizada / teléfono de Lenin tras cerrar y recargar.

## Qué nunca lleva un bloque

- Nunca texto de lógica interna, razones por las que va cada cosa,
  etiquetas internas, textos de ejemplo ni mensajes de sistema.
- Nunca un descanso inventado: si Sheets no trae descanso, el
  bloque queda sin dato o con el razonado por la skill de descanso,
  nunca con un valor que nadie prescribió.
- Nunca el RPE en el título: para eso está el banner.
- Nunca un bloque vacío: sin skill en Sheets, no se muestra ningún
  bloque Skill vacío; sin workout, no se muestra workout vacío.

## División brazo/hombro por función (aprobado por Lenin, 16 Dic 2026)

- **Jalón (espalda/brazos):** bíceps directo y deltoide posterior
  (Rear Delt), que va con remos y espalda alta. Sin tríceps directo.
- **Empuje (pectoral/hombros):** tríceps directo y deltoide lateral
  (Lateral Raise), que ya vienen trabajando en press y fondos.
  Sin deltoide posterior.
- El brazo se divide siguiendo al músculo grande del día, no un día
  brazo y otro hombro. Misma división en todas las sesiones de la
  semana, consistente entre primer y segundo empuje/jalón.

## Sábado simulador 50% siempre, sin pruebas separadas (Lenin, 18 Dic 2026)

- Sábado = simulador 50% del formato siempre: 4 de 8 estaciones a mitad de
  volumen, carrera comprometida antes de cada estación (500 m en enero,
  600 m desde febrero). Combinaciones rotando: A empuje (Ski, Sled Push,
  Burpee Broad Jump, Wall Balls) y B jalón/agarre (Row, Sled Pull, Farmer
  Carry, Walking Lunges).
- Sin pruebas separadas: no hay control 3 estaciones recurrente ni
  simuladores 80/100% como prueba aparte. El control del 17 Dic 2026
  (13:54, FC 172/181) queda como referencia histórica.
- Una intención por sábado: ritmo de carrera, roxzone rápido o estación
  débil. RPE 7-8 normal, técnico 6-7 al inicio y en taper. Readiness/HRV
  manda: si amanece bajo, baja a técnico o Z2.
- Registrar splits, roxzone, FC media/máx con HRM 600, RPE, quiebres y
  readiness/HRV/sueño de la noche anterior.
