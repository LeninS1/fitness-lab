# Glosario — Población de bloques (Fitness Lab)

Catálogo de formatos de bloque como **referencias de razonamiento**
para poblar los campos de la app desde el texto de Sheets. No son
reglas rígidas de parseo: Lenin aclaró (12 Dic 2026) que es difícil
estandarizar el texto que vive en Sheets, así que la skill
`poblacion_bloques_hyrox` razona caso por caso usando este catálogo
como referencia de qué significa cada formato, qué campos pide y
cuáles deja vacíos. Si un texto real no encaja en ningún formato,
no se fuerza: se reporta a Lenin vía Toma de decisiones
(`GLOSARIO-TOMA-DECISIONES.md`, skill `toma_decisiones_hyrox`).

**Población organiza lo ya escrito; no decide qué hará el atleta.**
No cambia movimientos (eso es `asignacion_movimientos_hyrox`), no
fija la intensidad (eso es `intensidad_hyrox`), no inventa el
descanso de campo (eso es `descanso_hyrox`) ni reescribe la
prescripción. Orquesta: identifica el formato, puebla los campos
que el formato pide, invoca a la skill dueña de cada campo cuando
el texto no lo trae, y detecta lo que no tiene sentido para
reportarlo sin corregirlo en silencio.

## Campos y la diferencia que manda: vacío vs sin dato

Campos que un bloque puede llevar: **Título** (nombre del
movimiento o del formato), **Bloque** (Calentamiento, Movilidad,
Principal, Accesorios, Skill, Workout…), **Objetivo** (una
palabra, ver `GLOSARIO-OBJETIVO-SESION.md`), **Formato**,
**Duración**, **Sets**, **Reps**, **Descanso**, **Peso** (`@`),
**Lista por renglón**, **Instrucción** (tempo y colocación viven
aquí, nunca en Reps), **Banner RPE** y banners de tipo
(Técnica/Movilidad/Base Aeróbica), **Zona** (debajo del nombre,
nunca en un stat) y, en Prueba, **score** que va a la hoja Scores.

- **Vacío por naturaleza del formato:** el campo no aplica y **no
  se pinta, ni siquiera un guion**. Un AMRAP sin Sets no está
  incompleto: está bien. Vacío estructural no se reporta como
  error.
- **Sin dato:** el formato sí pide el campo pero Sheets no lo trae
  (un principal sin sets, un EMOM sin duración). Se deja «sin
  dato», se reporta a Lenin y no se inventa el valor. La única
  excepción son los defaults que ya son regla de Lenin en la skill
  dueña del campo (p. ej. descanso de accesorios 2 min siempre,
  movilidad con tempo 3 min, en `descanso_hyrox`): Población los
  invoca, no los recalcula ni pone otros.

Confundir los dos es el error central que este glosario evita:
rellenar un vacío estructural inventa prescripción; tratar un sin
dato como vacío esconde un hueco de Sheets.

## Extracciones que cruzan todos los formatos

### Peso con `@`

El `@` en Sheets es ambiguo y se razona por lo que sigue:

- `@155` = **155 lb**. Número solo tras `@` es peso en libras
  (ejemplo de Lenin, 12 Dic 2026). `@185-225 lb` es rango de peso;
  la unidad escrita manda si viene escrita.
- `@` con **equipo o colocación** no es peso: `@Sobre
  Paralelas/KB` va a la instrucción del movimiento.
- `@` con **zona** no es peso: `@Zona 2` es la zona del bloque
  Base Aeróbica, debajo del nombre.
- `@` con **esfuerzo** no es peso: `@Máximo esfuerzo` es señal de
  intensidad para `intensidad_hyrox` (banner 10/10 en Prueba).
- `@` con **lugar/equipo de la prueba** no es peso: `@Corredora
  mecánica` forma parte del nombre de la prueba.
- `@` con **porcentaje** (`@80%`) sin referencia declarada: no se
  convierte a libras inventando un 1RM. Peso queda «sin dato» y se
  reporta; si Lenin registra la referencia, se convierte desde
  ahí.
- El peso vive en su campo o en el renglón de la lista donde
  pertenece (`- Min 1: Power Clean max reps @185-225 lb`), nunca
  en Sets ni en Reps, y en la app se escribe siempre con `@`.

## Lectura de keywords (dueño único)

Parseo general, definido solo aquí (18 Dic 2026): se lee el texto propio del bloque (título, volumen, objetivo, indicaciones), nunca el de otro bloque ni el del día; la primera señal que aplique manda y, en conflicto, manda la más específica del bloque; el corte del Volumen no parte dentro de paréntesis; un RPE pegado al nombre se guarda en el campo de intensidad y se quita del título mostrado, sin borrarlo de Sheets. Cada glosario de tema (intensidad, descanso, cronograma, movilidad, instrucciones) declara solo sus señales y prioridades como aplicación de este parseo.

### Tempo y colocación

El tempo lo define `GLOSARIO-INSTRUCCIONES.md` §Tempo; aquí solo se extrae y se coloca según esa definición.


Nunca en Reps (regla SETS/REPS, `GLOSARIO-BLOQUES.md`): SETS y
REPS solo llevan el número (en unilateral, siempre `n/n`:
`4x12/12 Patada de glúteo en polea` = 4 sets de 12 por lado,
REPS en tarjeta `12/12`; Lenin, 14 Dic 2026). Esto supersede
`N/lado`: población reconoce filas viejas con `/lado`
(`3x12/lado Pallof Press`) y al reescribirlas las pasa a `n/n`
(`3x12/12 Pallof Press`) sin perder la dosis. El tempo (`5X1X`) y la colocación (`@Sobre
Paralelas/KB`) van en la instrucción del movimiento, debajo del
nombre, y el texto lo razona `instrucciones_hyrox`. Población
detecta y separa; no redacta la instrucción.

**El `nxn` va al inicio del texto del ejercicio (Lenin,
14 Dic 2026):** en Sheets, listados y web/app se escribe
`4x12 Chest Fly`, nunca `Chest Fly 4x12`. Población reconoce el
esquema al inicio, puebla Sets/Reps solo con el número en la
tarjeta y deja el peso `@` después del nombre
(`3x6 Bench Press @185 lb`). Filas viejas con el esquema
después del nombre se leen igual (alias/dosis rescatada) y al
reescribirse pasan al inicio; no se pierde la dosis.

### Llaves y alias

La llave del movimiento es el nombre exacto de Sheets **sin
dosis**. Las filas viejas con dosis dentro del nombre se resuelven
con la lista de alias de `GLOSARIO-MOVIMIENTOS.md` («Llaves y
alias»), que es la única fuente: este glosario la referencia, no
la duplica. La dosis que traía el alias no se pierde: sets y reps
van a sus campos, tempo y colocación a la instrucción, zona al
objetivo/intensidad del bloque.

**Conflicto de nombres → Toma de decisiones.** Cuando un nombre
que vive en Sheets cause conflicto para asignar los valores en la
app —el mismo nombre para dos movimientos, un nombre que no
resuelve a ninguna llave, una llave que obliga a adivinar a qué
tarjeta va un valor— el caso se presenta a Lenin vía
`toma_decisiones_hyrox` con las opciones y sus consecuencias. No
se resuelve en silencio ni se crea una llave nueva por cuenta
propia. Un movimiento genuinamente nuevo se razona con profundidad
(qué es, qué bloque, tempo, posición, de qué es progresión) y
Lenin lo revisa antes de que entre al glosario (regla de
`bloques_hyrox` / `instrucciones_hyrox`).

### Objetivo del bloque (el enfoque)

Población lee el objetivo para entender el enfoque del bloque
—qué estándar y control implica, según `GLOSARIO-OBJETIVO-SESION.md`—
pero no lo asigna ni lo corrige: es **una palabra** de la lista
cerrada y sale de Sheets. Si la celda trae una frase, fecha o
músculo, el banner queda «sin dato» y se reporta; la app nunca
recorta la frase para adivinar la palabra. El mismo formato con
distinto objetivo se puebla igual en campos, pero se valida
distinto (un AMRAP de `acondicionamiento` no se juzga como una
Prueba de `test`): debe entenderse el enfoque en cada caso aunque
parezcan iguales.

### Duración: estimación del bloque vs duración de la sesión

Cada formato abajo dice cómo se estima **la duración del bloque**
para poblar su campo Duración y para la validación de cordura. La
**duración total de la sesión** (calentamiento + bloques +
transiciones de 2 min por cambio + preparación del workout +
holgura, redondeo hacia arriba a bloques de 5 min) la calcula
`duracion_hyrox` con su fórmula; Población le entrega los bloques
ya poblados y no recomputa el total de otra manera. Si falta un
componente necesario, la duración es «sin dato» y se dice qué
falta, nunca se aprieta la estimación.

## Catálogo de formatos

### 1. AMRAP

- **Se reconoce:** la palabra `AMRAP` con un tiempo (`AMRAP 20`,
  `AMRAP 15 min`) y lista de movimientos con reps por renglón.
  Ejemplo de Lenin: `AMRAP 20 / -10 Air squat / -20 push ups`.
- **Puebla:** Título/Formato `AMRAP`, Duración `20 min`, Lista por
  renglón con las reps de cada movimiento, Peso en el renglón si
  viene `@`. Objetivo y banner según Sheets e `intensidad_hyrox`.
- **Vacío por naturaleza:** **Descanso, Sets y Reps** (stat).
  Trabajo continuo: las reps viven en la lista, no en un stat
  Reps; no hay series ni pausa que pintar, ni siquiera un guion.
- **Descanso:** ninguno. Si el texto trae un descanso escrito
  dentro del AMRAP, ya no es AMRAP continuo: se reporta la
  contradicción o se trata como AMRAP con sets (formato 2), según
  lo que el texto diga; no se pinta un Descanso «por si acaso».
- **Duración estimada:** el tiempo del AMRAP, tal cual.
- **Cordura:** reps por ronda imposibles de sostener en el tiempo
  dado no se «arreglan» bajando reps: se reporta. Si el número
  tras AMRAP pudiera ser rondas y no minutos, es ambiguo → Toma
  de decisiones.

### 2. AMRAP con sets

- **Se reconoce:** sets declarados sobre el AMRAP. Ejemplo de
  Lenin: `3 SETS / AMRAP 5 / ...` (tres AMRAP de 5 min).
- **Puebla:** **Sets sí** (`3`), Formato `AMRAP`, Duración por set
  (`5 min`) y total estimado, Lista por renglón, Peso por renglón
  si viene.
- **Vacío por naturaleza:** Reps (stat); las reps van en la lista.
- **Descanso:** solo si Sheets lo escribe entre sets (`Rest 1 min
  x set` o equivalente); ese valor puebla Descanso. Si no viene
  escrito, Descanso queda vacío —no se inventa una pausa entre
  AMRAP— y se señala como posible sin dato si el total de la
  sesión no cuadra sin pausa.
- **Duración estimada:** sets × tiempo del AMRAP + descansos
  **entre** sets (sets − 1) si están escritos. Si el texto dice
  «x set» y no aclara si hay descanso tras el último, la
  estimación usa entre-sets y se anota la ambigüedad.
- **Cordura (ejemplo obligado de Lenin):** `3 sets de AMRAP 20`
  = **60 min** solo de ese bloque: locura probable. **Nunca se
  corrige en silencio** (ni a AMRAP 5 ni a 1 set): se reporta a
  Lenin vía Toma de decisiones con el total calculado y las
  lecturas posibles (¿era 3 rondas?, ¿AMRAP 20 total repartido?,
  ¿error de dedo?).

### 3. FOR TIME

- **Se reconoce:** `FOR TIME` con o sin número, lista de
  movimientos con reps/distancias, a veces rondas (`5 SETS`,
  `4 rondas`) y a veces ventana (`CAP 20 min`). Ejemplo de Lenin:
  `FOR TIME 40 / 5 SETS / -10 DB Devil press / -100 DU / Rest
  1 min x set`.
- **Puebla:** Título/Formato `FOR TIME`, Duración = la ventana o
  cap si viene (`40` tras FOR TIME es la ventana en minutos, no
  reps), Lista por renglón, Peso por renglón si viene. Las rondas
  (`5 SETS`) van en el Formato/lista como rondas del circuito, no
  en el stat Sets de un ejercicio (ver `sets_hyrox`).
- **Vacío por naturaleza:** Sets y Reps como stats de ejercicio;
  las reps viven en la lista.
- **Descanso:** por defecto ninguno, trabajo continuo. **Pero el
  descanso escrito manda:** en el ejemplo, `Rest 1 min x set`
  puebla **Descanso = 1 min**. La regla «FOR TIME no lleva
  descanso» de `bloques_hyrox`/`descanso_hyrox` es el default del
  formato continuo, no una orden de borrar un descanso prescrito.
- **Duración estimada:** la ventana/cap si viene; si no, sin dato
  (el tiempo real es el score del atleta, no se estima un tiempo
  de finalización inventado). Con rondas y descanso escrito, el
  descanso total entre rondas entra en la estimación de cordura.
- **Cordura:** ventana menor que el trabajo estimado de las
  rondas, o descanso escrito que ya se come la ventana → se
  reporta, no se ajusta la ventana en silencio.

### 4. EMOM / E2MOM

- **Se reconoce:** `EMOM` (cada minuto) o `E2MOM` (cada 2 min) con
  duración total y lista por minuto (`Min 1: … / Min 2: …`).
  Ejemplo real: `EMOM 20 min, Min 1 Power Clean max reps
  @185-225 lb, Min 2 200 m carrera`.
- **Puebla:** Formato `EMOM`/`E2MOM`, Duración total (`20 min`),
  Lista por renglón (un renglón por minuto o estación), Peso en
  su renglón (`@185-225 lb`).
- **Vacío por naturaleza:** Sets, Reps (stat) y Descanso. El
  descanso es el resto del minuto tras completar el trabajo: es
  parte del formato, no un stat. `max reps` va en el renglón, no
  en Reps.
- **Duración estimada:** la que marca el formato; en E2MOM, el
  número de estaciones × 2 min debe cuadrar con el total escrito.
- **Cordura:** trabajo por minuto que no cabe en el minuto (o en
  los 2 min del E2MOM), minutos de la lista que no cuadran con la
  duración total, o `max reps` sin tope en un objetivo que no es
  de acondicionamiento → se reporta. La preparación del workout
  (5 min) va antes y la suma `duracion_hyrox`, no este bloque.

### 5. TABATA (si aplica)

- **Estado:** formato **no registrado todavía** en el sistema: no
  hay ejemplo real en Sheets ni decisión de Lenin sobre su
  estructura. Esta entrada es referencia provisional.
- **Se reconoce:** solo si Sheets lo nombra `TABATA`/`Tabata`. No
  se deduce un tabata de un texto de intervalos genérico.
- **Puebla:** Formato `TABATA`, Lista por renglón con el
  movimiento, y el esquema trabajo/descanso **solo si viene
  escrito** (`20 seg / 10 seg x 8` o el que traiga).
- **Vacío / sin dato:** si solo dice `TABATA` sin esquema, el
  esquema clásico no se rellena en silencio: Duración y descanso
  quedan «sin dato» y se presenta a Lenin vía Toma de decisiones
  para que confirme si en Fitness Lab TABATA significa el esquema
  clásico u otro. Sets/Reps como stats quedan vacíos; las rondas
  van en el formato.
- **Duración estimada:** solo desde el esquema escrito (rondas ×
  (trabajo + descanso)); sin esquema, sin dato.

### 6. Sets × reps clásico (Principal, Accesorios, Movilidad, Skill por esquema)

- **Se reconoce:** esquema `NxM` **al inicio del texto del ejercicio, antes del nombre** (Lenin, 14 Dic 2026; filas viejas con el esquema después del nombre se leen y se reescriben al inicio) (`3x6 Bench Press`, `3x12 Chest Fly`, `4x6 Knee Push Ups (5X1X) @Sobre
  Paralelas/KB`). Qué bloque es lo clasifica `bloques_hyrox` por
  contenido, no este formato.
- **Puebla:** texto visible con el `nxn` al inicio
  (`4x12 Chest Fly`); llave interna limpia sin dosis para
  resolver el movimiento; Sets = primer número y Reps = segundo
  número, solo el número en los stats (unilateral siempre
  `n/n`: `12/12` o rango `10-12/10-12`; fila vieja con `/lado`
  se reconoce y se reescribe a `n/n` sin perder dosis); Peso `@` después del nombre si viene
  numérico; Instrucción con tempo/colocación si vienen.
- **Vacío por naturaleza:** Formato y Duración como stats (salvo
  Skill/Movilidad por tiempo, formatos 10–11); Lista por renglón
  no aplica a un solo movimiento.
- **Descanso:** se extrae el escrito en Sheets (el de la fila, el
  del día en columna L, o el pegado al ejercicio, que pertenece a
  ese ejercicio). Si no viene escrito, lo decide `descanso_hyrox`
  con sus reglas (accesorios 2 min siempre; movilidad con tempo
  3 min; principal 2–3 min): Población invoca esa decisión y la
  puebla, no calcula otro valor. Un descanso escrito nunca se
  pisa con el default.
- **Duración estimada:** sets × (trabajo por serie + descanso en
  extremo alto), como insumo para `duracion_hyrox`; el total de
  sesión, transiciones y holgura son de esa skill.
- **Cordura:** esquema absurdo para el objetivo (p. ej. principal
  de `fuerza` a 3x30, accesorio a 10x2 sin explicación), reps sin
  sets o sets sin reps → sin dato en el campo que falta y reporte;
  la excepción de «solo reps, se asume el esquema del día» de
  `sets_hyrox`/`reps_hyrox` se confirma con Lenin, no se asume en
  silencio desde Población.

### 7. Superset (dentro de Accesorios)

- **Se reconoce:** `3x Superset:` (filas viejas `Superset:`) con dos movimientos seguidos sin
  pausa entre ellos, típicamente tras `|` en el Volumen. **Es un
  accesorio, nunca un workout** (corrección de Lenin, 9 Dic 2026).
- **Puebla:** texto `3x Superset` (`nxn` al inicio, Lenin,
  14 Dic 2026), Sets = solo `3`, Reps = `8 / 12` (una cantidad por movimiento) con
  viñetas debajo (`8 Bar dips` / `12 Bench dips`), Peso en su
  viñeta si viene, Descanso en su stat.
- **Vacío por naturaleza:** Formato/Duración de workout; no lleva
  lista tipo EMOM ni banner de workout.
- **Descanso:** el escrito (2 min en el lunes de Marc); sin
  escrito, el de accesorios según `descanso_hyrox`. La pausa es
  entre rondas del superset, no entre los dos movimientos: si el
  texto trae pausa entre movimientos, ya no es superset y se
  reporta la contradicción.
- **Duración estimada:** sets × (trabajo de ambos movimientos +
  descanso), insumo para `duracion_hyrox`.

### 8. Prueba / test

- **Se reconoce:** la palabra `Prueba` (o test de rendimiento con
  protocolo en `GLOSARIO-PRUEBAS.md`): `Prueba 1 Km Run @Corredora
  mecánica`, `1 Km Run @Máximo esfuerzo`. Entra como estructura
  Workout con contorno rojo, pero es **medición**, no
  entrenamiento para cansar.
- **Puebla:** Título = nombre de la prueba (la distancia va en el
  nombre), Formato `1 set`, Duración `1 esfuerzo`, Objetivo
  `test`, score destinado a la hoja Scores del atleta.
- **Vacío por naturaleza:** **Sets, Reps y Descanso** como stats:
  un solo esfuerzo, sin segundo set, ni siquiera un guion. (El
  «1 set» vive en Formato; no se pinta además un stat Sets = 1.)
- **Intensidad:** banner **10/10** vía `intensidad_hyrox`
  (`@Máximo esfuerzo` es la señal; Población no fija el RPE, lo
  invoca). Excepción que manda antes: un test que mide rango
  (tobillo, knee-to-wall) no es prueba máxima: intensidad 2,
  objetivo `técnica`/`movilidad`, y no se puebla como Prueba.
- **Duración estimada:** no se estima un tiempo de marca; el
  tiempo medido es el score. Para la sesión, `duracion_hyrox`
  cuenta preparación y el esfuerzo sin inventar la marca.
- **Cordura:** Prueba con sets múltiples, descanso o reps
  prescritas contradice el protocolo → se reporta vía Toma de
  decisiones; no se convierte en workout en silencio. Cambiar el
  movimiento de la prueba tampoco es población: invalida la
  medición (ver `asignacion_movimientos_hyrox`).

### 9. Base Aeróbica continua

- **Se reconoce:** `Base Aeróbica: 20 min Bike Erg @Zona 2` al
  final del Volumen, trabajo continuo en Zona 2 como cierre del
  día, después del workout/prueba.
- **Puebla:** Título = equipo/movimiento (`Bike Erg`, llave limpia
  vía alias si la fila vieja traía la zona en el nombre), Formato
  `1 bloque`, Duración `20 min`, Zona `Zona 2` debajo del nombre.
- **Vacío por naturaleza:** Sets, Reps, Descanso y Peso (`@Zona 2`
  no es peso). Sin stat de zona.
- **Intensidad/banners:** banner RPE 3 (Zona 2) vía
  `intensidad_hyrox` y banner Base Aeróbica vía `banners_hyrox`;
  Población no los fija.
- **Duración estimada:** el tiempo continuo escrito, tal cual.
- **Cordura:** Base Aeróbica con intervalos, sets o zona alta ya
  no es base: se reporta la contradicción con el objetivo
  `resistencia`; no se repuebla como intervalos en silencio.

### 10. Skill por tiempo

- **Se reconoce:** bloque Skill con práctica por tiempo
  (`handstand hold 10–15 min`), fresco, sin ir al fallo. Si el
  Skill trae esquema `4x6`, se puebla como sets × reps clásico
  (formato 6) dentro del bloque Skill.
- **Puebla:** Título = movimiento, Formato `1 bloque`, Duración
  (`10–15 min`), Instrucción **siempre** (en Skill las
  instrucciones son obligatorias; texto y nivel de
  `instrucciones_hyrox`), banner Técnica vía `banners_hyrox`
  junto al RPE si trae intensidad prescrita.
- **Vacío por naturaleza:** Sets/Reps como stats y Descanso: es
  práctica técnica, no series con pausa. No confundir con
  Movilidad (Knee Push Ups de Temo es Movilidad, no Skill; el
  banner Técnica es solo para Skill real).
- **Duración estimada:** el rango escrito, extremo alto para
  cordura de sesión vía `duracion_hyrox`.
- **Cordura:** Skill por tiempo con «al fallo» o RPE máximo
  contradice el objetivo `técnica` → se reporta; no se baja la
  intensidad en silencio (eso es de `intensidad_hyrox`/Lenin).

### 11. Bloque de movilidad

- **Se reconoce:** `Movilidad: …` al inicio del Volumen o sesión
  propia de movilidad; prepara el rango que el principal exige.
  Ejemplo: `Movilidad: 4x6 Knee Push Ups (5X1X) @Sobre
  Paralelas/KB`. No confundir el bloque con la familia de
  movimientos Movilidad (`GLOSARIO-MOVIMIENTOS-MOVILIDAD.md`): uno
  razona el bloque, el otro guarda entradas.
- **Puebla:** texto con el `nxn` al inicio y llave interna limpia, Sets/Reps solo el número si trae esquema
  (formato 6), Instrucción con tempo y colocación, banner
  Movilidad vía `banners_hyrox`. Si es movilidad por tiempo
  (`Movilidad 10-15 min`), Formato `1 bloque` y Duración, sin
  Sets/Reps.
- **Descanso:** el que traiga escrito; sin escrito, lo decide
  `descanso_hyrox` (con tempo 3 min, trabajo neural; suave sin
  tempo 30–60 seg). Nunca 60–90 seg inventado sobre un valor
  escrito.
- **Estándar:** la rep válida en movilidad es el rango (intrínseca
  en la entrada); activarla como control lo decide Lenin vía Toma
  de decisiones. Población no añade texto de control a la tarjeta
  por su cuenta.
- **Cordura:** movilidad con carga máxima o al fallo contradice el
  objetivo `movilidad`/`recuperación` → se reporta.

### Calentamiento (frontera)

Pasos numerados, sin banner ni stat de descanso propio; su
estructura la razona `bloques_hyrox` y las instrucciones de
movimientos poco conocidos, `instrucciones_hyrox`. Población solo
verifica que no se le pinten Sets/Reps/Descanso de otro formato.

## Validación de cordura (transversal)

Antes de dar un bloque por poblado, contrastar:

1. **Duración del bloque contra la sesión:** un solo bloque que se
   come la sesión (3 × AMRAP 20 = 60 min) o que no cabe con los
   demás bloques según `duracion_hyrox`.
2. **Trabajo contra ventana:** rondas/reps que no caben en el cap
   del FOR TIME o en el minuto del EMOM.
3. **Formato contra objetivo:** Prueba con descanso, Base Aeróbica
   con intervalos, Skill al fallo, movilidad con carga máxima.
4. **Campos que se contradicen:** descanso escrito en un formato
   continuo sin sets, sets en una Prueba, tempo en Reps, peso que
   en realidad es colocación/zona/esfuerzo.
5. **Nombres:** llave que no resuelve, alias no registrado, mismo
   nombre para dos movimientos → Toma de decisiones.
6. **Dosis absurda para el bloque/objetivo** sin explicación en el
   texto (esquemas extremos, AMRAP con sets desmedidos).

Regla única ante cualquier fallo de cordura: **nunca corregir en
silencio**. Se puebla lo que el texto dice (o se deja sin dato el
campo en conflicto), se calcula la consecuencia (el total, la
ventana que no cabe) y se presenta a Lenin vía
`toma_decisiones_hyrox` con las lecturas posibles. La
prescripción absurda puede ser un error de dedo o una intención
que no entendimos; solo Lenin sabe cuál.

## Fronteras: quién decide qué

| Pregunta | Dueño | Población hace |
|---|---|---|
| ¿Qué bloque es y con qué estructura? | `bloques_hyrox` / `GLOSARIO-BLOQUES.md` | Lee la clasificación; si el formato contradice el bloque, reporta. |
| ¿Qué formato es y qué campos puebla? | **Población** (este glosario) | Identifica, puebla, deja vacíos estructurales, marca sin dato. |
| ¿Cuántos sets / reps? | Texto de Sheets; reglas en `sets_hyrox` / `reps_hyrox` | Extrae el número limpio; tempo/colocación fuera de Reps. |
| ¿Qué descanso de campo? | Texto escrito; si falta, `descanso_hyrox` | Extrae el escrito sin pisarlo; invoca el default de la skill dueña. No recalcula otro. |
| ¿Qué RPE / banner de intensidad? | `intensidad_hyrox` | Invoca; nunca fija ni hereda el RPE de otro bloque. Un Workout no es 10/10 por posición: manda su propio texto. |
| ¿Qué banners de tipo? | `banners_hyrox` | Invoca según el bloque (Técnica solo Skill, Movilidad solo Movilidad, Base Aeróbica solo ese bloque). |
| ¿Objetivo del bloque? | Sheets, una palabra; `GLOSARIO-OBJETIVO-SESION.md` | Lo lee como enfoque; frase inválida → sin dato y reporte. |
| ¿Texto y nivel de instrucción? | `instrucciones_hyrox` | Separa tempo/colocación hacia la instrucción; no redacta. |
| ¿Qué movimiento / escalón recibe el atleta? | `asignacion_movimientos_hyrox` | No sustituye movimientos al poblar. |
| ¿Duración total de la sesión? | `duracion_hyrox` | Entrega bloques poblados con su duración de bloque. |
| ¿Conflicto de nombres o prescripción absurda? | Lenin vía `toma_decisiones_hyrox` | Detecta, calcula la consecuencia, presenta. No corrige en silencio. |
| ¿Parseo en código? | `index.html` (parser) | No se toca desde aquí: este glosario es razonamiento, no el parser. |

## Lo que no se hace

- No tratar este catálogo como reglas rígidas de parseo: es
  referencia para razonar caso por caso.
- No rellenar vacíos estructurales (Sets en un AMRAP, Descanso en
  una Prueba) ni pintar guiones donde el formato no pide campo.
- No inventar valores sin dato ni pisar un valor escrito con un
  default.
- No corregir en silencio una prescripción absurda, un conflicto
  de nombres o una contradicción formato/objetivo.
- No decidir movimiento, escalón, RPE, descanso de campo, objetivo
  ni texto de instrucción desde Población.
- No duplicar la tabla de alias: vive en `GLOSARIO-MOVIMIENTOS.md`.
- No publicar residuos internos en la app: razones, etiquetas de
  lógica y «sin dato» de razonamiento se dicen a Lenin en la
  conversación; en la tarjeta solo va lo esencial para entrenar.
