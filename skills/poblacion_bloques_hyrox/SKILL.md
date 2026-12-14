# Skill: poblacion_bloques_hyrox

Poblar los campos de cada bloque Fitness Lab HYROX razonando sobre
el texto de Sheets, caso por caso. Es un procedimiento de
**razonamiento**, no un parser rígido: Lenin aclaró (12 Dic 2026)
que el texto de Sheets es difícil de estandarizar, así que esta
skill usa el catálogo de formatos como referencias para decidir
qué significa cada texto, qué campos puebla y cuáles quedan
vacíos por naturaleza del formato.

Fuente de verdad: `GLOSARIO-POBLACION-BLOQUES.md` (repo) —
formatos, campos, vacíos estructurales, extracción de peso `@`,
validación de cordura y fronteras. Este archivo es el
procedimiento; el glosario es la referencia. No se duplica el
catálogo aquí.

**Población organiza lo ya escrito; no decide qué hará el
atleta.** No cambia movimientos ni escalones, no fija intensidad,
no inventa descanso de campo, no corrige prescripciones en
silencio. Orquesta e invoca a la skill dueña de cada campo.

## Fronteras explícitas

- **`bloques_hyrox`** clasifica qué bloque es por su contenido y
  su estructura. Población puebla los campos de ese bloque; si el
  formato contradice la clasificación (un superset tratado como
  workout), se reporta, no se reclasifica en silencio.
- **`sets_hyrox` / `reps_hyrox`** son dueños de las reglas de esos
  stats (solo el número; unilateral siempre `n/n`, nunca
  `/lado`; tempo y colocación
  nunca en Reps). Población extrae siguiendo esas reglas.
- **`descanso_hyrox`** decide el descanso de campo cuando Sheets
  no lo trae (accesorios 2 min siempre, movilidad con tempo
  3 min, principal 2–3 min…). Población extrae el descanso
  escrito sin pisarlo e invoca el default cuando falta; no
  recalcula otro valor.
- **`intensidad_hyrox`** decide el RPE del bloque desde su propio
  texto. Población lo invoca; nunca fija el RPE ni lo hereda de
  otro bloque. Un bloque en el hueco Workout no es 10/10 por
  posición: manda su texto (Prueba/`@Máximo esfuerzo` sí es
  10/10; una carrera RPE 7 tras el gym es 7).
- **`banners_hyrox`** decide banners de tipo (Técnica solo Skill,
  Movilidad solo Movilidad, Base Aeróbica solo ese bloque).
- **`instrucciones_hyrox`** decide si lleva texto, qué dice y el
  nivel según categoría. Población solo separa tempo/colocación
  hacia la instrucción; no redacta.
- **`asignacion_movimientos_hyrox`** decide movimiento y escalón.
  Si al poblar un movimiento no resuelve o el atleta no puede
  hacerlo, vuelve ahí o a Toma de decisiones; Población no
  sustituye.
- **`duracion_hyrox`** calcula la duración total de la sesión con
  su fórmula (transiciones, preparación, holgura, redondeo hacia
  arriba). Población entrega cada bloque con su duración de
  bloque estimada según el formato y no recomputa el total de
  otra manera.
- **Objetivo del bloque:** una palabra de Sheets
  (`GLOSARIO-OBJETIVO-SESION.md`). Población lo lee como enfoque
  del bloque; si la celda trae frase/fecha/músculo, banner «sin
  dato» y reporte, nunca recortar para adivinar.
- **Alias de llaves:** única fuente en `GLOSARIO-MOVIMIENTOS.md`
  («Llaves y alias»). Población la consulta, no la duplica.
- **Parser de `index.html`:** no se toca desde esta skill. Esto es
  razonamiento sobre el texto; el código de parseo vive aparte.

## Procedimiento

### Paso 1 — Leer el texto completo del bloque

Título, Volumen, Objetivo, Indicaciones, descanso del día
(columna L) y columnas N/O si existen. Solo el texto propio del
bloque manda para sus campos; el texto de otro bloque o del día
no se hereda (salvo el descanso del día en una sola duración, que
rellena los ejercicios sin descanso propio según
`descanso_hyrox`). Los cortes del Volumen no parten dentro de
paréntesis: las comas entre paréntesis pertenecen a ese bloque.

### Paso 2 — Identificar bloque, formato y enfoque

1. Bloque según `bloques_hyrox` (Principal, Accesorios, Superset
   dentro de Accesorios, Skill, Movilidad, Workout, Prueba, Base
   Aeróbica, Calentamiento).
2. Formato según el catálogo de `GLOSARIO-POBLACION-BLOQUES.md`:
   AMRAP, AMRAP con sets, FOR TIME, EMOM/E2MOM, TABATA (solo si
   Sheets lo nombra), sets × reps clásico, superset, Prueba/test,
   Base Aeróbica continua, Skill por tiempo, bloque de movilidad.
   Razonar el texto real contra la referencia: la keyword
   (`AMRAP`, `FOR TIME`, `EMOM`, `Prueba`, `Base Aeróbica`,
   `Superset:`) orienta, pero manda lo que el texto prescribe.
3. Enfoque: objetivo del bloque (una palabra) y qué estándar
   implica. El mismo formato con distinto objetivo se puebla
   igual en campos y se valida distinto; debe entenderse el
   enfoque en cada caso aunque parezcan iguales.
4. Si el texto no encaja en ningún formato o encaja en dos con
   campos distintos, no se fuerza: se presenta a Lenin vía
   `toma_decisiones_hyrox` con las lecturas posibles.

### Paso 3 — Resolver llaves de movimiento

- Llave limpia sin dosis: sets, reps, tempo, colocación y zona
  salen del nombre hacia sus campos (tempo/colocación a la
  instrucción, zona debajo del nombre en Base Aeróbica).
- Fila vieja con dosis en el nombre → alias de
  `GLOSARIO-MOVIMIENTOS.md`; la dosis rescatada puebla sus campos,
  no se pierde.
- **Conflicto de nombres** (mismo nombre para dos movimientos,
  nombre que no resuelve a ninguna llave, valor que no se sabe a
  qué tarjeta va) → Toma de decisiones con opciones y
  consecuencias. No se crea llave nueva ni se asigna a ojo.
- Movimiento genuinamente nuevo → razonarlo con profundidad y
  Lenin lo revisa antes de entrar al glosario (regla de
  `bloques_hyrox`); mientras tanto no se inventa su entrada.

### Paso 4 — Poblar campos según el formato

Aplicar la entrada del formato en el glosario: qué puebla, qué
queda **vacío por naturaleza** (no se pinta, ni guion) y qué es
**sin dato** si Sheets no lo trae (se reporta, no se inventa).
Extracciones transversales:

- **Peso `@`:** `@155` = 155 lb; `@185-225 lb` rango. `@` con
  equipo/colocación (`@Sobre Paralelas/KB`), zona (`@Zona 2`),
  esfuerzo (`@Máximo esfuerzo`) o lugar (`@Corredora mecánica`)
  **no es peso**: va a instrucción, zona, intensidad o nombre de
  la prueba. `@80%` sin referencia declarada no se convierte a
  libras inventando un 1RM: peso «sin dato» y reporte.
- **Sets/Reps:** solo el número; en unilateral REPS siempre
  `n/n` (`4x12/12 Patada de glúteo en polea` = 4 sets de 12
  por lado, REPS en tarjeta `12/12`; Lenin, 14 Dic 2026).
  Supersede `N/lado`: se reconocen filas viejas con `/lado`
  (`3x12/lado Pallof Press`) y al reescribirlas pasan a `n/n`
  (`3x12/12 Pallof Press`) sin perder la dosis.
  Tempo (`5X1X`) y colocación nunca en Reps: a la instrucción.
  El esquema `nxn` se reconoce y se escribe **al inicio del
  texto del ejercicio, antes del nombre** (Lenin, 14 Dic 2026):
  `4x12 Chest Fly`, nunca `Chest Fly 4x12`, en Sheets, listados
  y web/app; la tarjeta puebla Sets/Reps solo con el número y
  el peso `@` queda después del nombre. Fila vieja con el
  esquema después del nombre se lee igual y al reescribirse
  pasa al inicio, sin perder la dosis.
- **Lista por renglón** en workouts (EMOM Min 1 / Min 2, rondas
  de AMRAP/FOR TIME): las reps viven en la lista, no en un stat.
- **Descanso:** extraer el escrito (del ejercicio, del día en
  columna L, o `Rest 1 min x set` en el formato). El escrito
  manda incluso en formatos continuos por defecto: en
  `FOR TIME 40 / 5 SETS / -10 DB Devil press / -100 DU / Rest
  1 min x set`, **Descanso = 1 min**. Si no viene escrito y el
  formato pide descanso de campo, invocar `descanso_hyrox`; si
  el formato es continuo (AMRAP, EMOM, Prueba, Base Aeróbica,
  Skill por tiempo), Descanso queda vacío estructural.
- **Duración de bloque:** la que marca el formato (AMRAP 20 →
  20 min; AMRAP con sets → sets × tiempo + descansos entre sets
  si están escritos; EMOM → su total; sets × reps → sets ×
  (trabajo + descanso en extremo alto) como insumo para
  `duracion_hyrox`; Prueba → `1 esfuerzo`, sin estimar la marca).

Ejemplos de Lenin que fijan el criterio:

- `AMRAP 20 / -10 Air squat / -20 push ups` → Formato AMRAP,
  Duración 20 min, lista con reps; **Descanso, Sets y Reps
  vacíos**.
- `3 SETS / AMRAP 5 / ...` → **Sets sí** (`3`), AMRAP de 5 min
  por set; Reps vacío, Descanso solo si viene escrito.
- `FOR TIME 40 / 5 SETS / ... / Rest 1 min x set` → ventana
  40 min, rondas en el formato, **Descanso = 1 min** porque está
  prescrito.
- Prueba `1 Km Run @Máximo esfuerzo` → Formato `1 set`, Duración
  `1 esfuerzo`, **sin Sets, Descanso ni Reps**; banner 10/10 vía
  `intensidad_hyrox`; score a la hoja Scores.

### Paso 5 — Invocar a las skills dueñas

Con los campos poblados: RPE con `intensidad_hyrox`, banners de
tipo con `banners_hyrox`, texto/nivel de instrucción con
`instrucciones_hyrox`, descanso de campo faltante con
`descanso_hyrox`, y al cerrar la sesión, duración total con
`duracion_hyrox`. Población no recalcula ninguno de esos valores
por otra vía; si una skill dueña devuelve «sin dato», el campo
queda «sin dato» y se reporta.

### Paso 6 — Validar cordura antes de darlo por poblado

Contrastar (detalle en el glosario): duración del bloque contra
la sesión, trabajo contra ventana (cap de FOR TIME, minuto del
EMOM), formato contra objetivo (Prueba con descanso, Base
Aeróbica con intervalos, Skill al fallo), campos que se
contradicen, nombres que no resuelven, dosis absurda para el
bloque.

Ejemplo obligado: `3 sets de AMRAP 20` = **60 min** de un solo
bloque. Es una prescripción probablemente absurda y **nunca se
corrige en silencio**: se calcula la consecuencia, se puebla lo
que el texto dice (o se deja en conflicto el campo dudoso) y se
presenta a Lenin vía `toma_decisiones_hyrox` con las lecturas
posibles. Lo mismo con cualquier prescripción absurda o
conflicto de nombres: detectar y presentar, no arreglar.

### Paso 7 — Entregar y retroalimentar

Salida por bloque:

```markdown
- **Bloque / formato / objetivo:** <…>
- **Campos poblados:** Título…, Formato…, Duración…, Sets…,
  Reps…, Descanso…, Peso…, Lista…
- **Vacíos por naturaleza:** <campos que el formato no pide>
- **Sin dato:** <campos que el formato pide y Sheets no trae>
- **Invocado:** RPE <intensidad_hyrox>, banners <…>, instrucción <…>
- **Alertas a Toma de decisiones:** <conflicto de nombres,
  prescripción absurda con su cálculo, contradicción formato/objetivo>
```

En la app solo va lo esencial para entrenar; vacíos, sin dato,
razones y alertas se dicen a Lenin en la conversación, nunca como
texto de la tarjeta ni guiones donde el formato no pide campo.

Si el caso real enseña algo nuevo (un formato no catalogado, una
lectura que Lenin confirma, un alias nuevo aprobado), se registra
en `GLOSARIO-POBLACION-BLOQUES.md` —o el alias en
`GLOSARIO-MOVIMIENTOS.md`, su única fuente— para que la próxima
vez se razone desde esa base. Un alias o formato nuevo lo aprueba
Lenin; esta skill no lo da por hecho.

## Lo que no se hace

- No aplicar el catálogo como parseo rígido: referencias para
  razonar caso por caso.
- No decidir qué hará el atleta: ni movimiento, ni escalón, ni
  dosis nueva. Organizar lo escrito.
- No rellenar vacíos estructurales ni esconder un sin dato
  tratándolo como vacío.
- No inventar peso, descanso, RPE, objetivo ni duración; no pisar
  un valor escrito con un default.
- No corregir en silencio prescripciones absurdas, conflictos de
  nombres ni contradicciones formato/objetivo: van a Toma de
  decisiones con la consecuencia calculada.
- No duplicar la tabla de alias ni el catálogo de formatos en
  otros archivos.
- No tocar el parser de `index.html` desde esta skill.
