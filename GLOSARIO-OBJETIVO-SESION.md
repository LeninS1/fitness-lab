# Glosario — Objetivo del Entrenamiento y Objetivo por bloque (Fitness Lab HYROX)

Variable **Objetivo del Entrenamiento**: qué se busca con la sesión
de hoy, enlistado **sin duplicar** a partir de los objetivos de sus
bloques. Y variable **Objetivo por bloque**: qué se busca con ese
bloque, en **una sola palabra**, de la lista cerrada de este
glosario. El banner es una palabra y nada más; el **estándar y el
control** que cada objetivo implica son dato de razonamiento de este
glosario (ver «Estándar y control por objetivo»), nunca texto de app.

- En Sheets se escribe en minúscula: `hipertrofia`.
- En la app se muestra con primera mayúscula: `Hipertrofia`.
- El campo vive en Sheets, columna `Objetivo` (columna G de la hoja
  PROGRAMACION; `apps-script-sync.js`, `objetivo:
  String(r[6] || '').trim()`), una fila por día o una fila por
  bloque, y se pinta en el detalle del día (`index.html`, bloque
  `Objetivo del Entrenamiento`, `id="d-objetivo"`, y banner
  `objetivo-banner` en el encabezado de cada bloque).

## Dos niveles: bloque y entrenamiento

1. **Objetivo por bloque.** Cada bloque de la sesión
   (Calentamiento, Movilidad, Principal, Accesorios, Skill,
   Workout) tiene su propio banner pequeño de Objetivo, como el
   banner de intensidad «RPE»: una palabra de la lista cerrada. El
   valor sale de la fila/bloque en Sheets, nunca inventado. Si un
   bloque no trae objetivo, su banner dice `sin dato`.
2. **Objetivo del Entrenamiento.** No es un texto copiado de
   Sheets: se calcula en la app como la lista deduplicada, en orden
   de aparición del cronograma, de los objetivos de los bloques de
   ese día (ver «Regla de deduplicación»).

Antes se llamaba «Objetivo de la Sesión» (9 Dic 2026, corrección de
Lenin): ahora es **Objetivo del Entrenamiento**.

## Regla central: una palabra por bloque, nada más

El banner de Objetivo de cada bloque solo dice una palabra. Sin
fechas, sin mes, sin ciclo, sin grupos musculares, sin frases, sin
descripción de la sesión.

- Correcto: `Hipertrofia`
- Incorrecto: `hipertrofia. Diciembre...`
- Incorrecto: `Hipertrofia diciembre, pectoral superior`
- Incorrecto: `Espalda, jalones y remos`
- Incorrecto: `Pecho y deltoide anterior, con trabajo de core / oblicuos.`
- Incorrecto: `Movilidad y recuperación. Si la escala de la semana viene en zona roja...`
- Incorrecto: `Diciembre 2026 · Hipertrofia`

Si el valor trae más de una palabra, o trae fecha, mes, músculo o
frase, está mal escrito y hay que normalizarlo a una palabra de la
lista cerrada. No se muestra tal cual: la app lo marca inválido y
el banner queda `sin dato` hasta que Sheets traiga la palabra sola.
La app nunca recorta una frase para adivinar la palabra: «Hipertrofia
diciembre, pectoral superior» no se convierte sola en `hipertrofia`,
porque la frase trae tres cosas mezcladas y solo Lenin decide cuál
es el objetivo.

## Regla de deduplicación: el Objetivo del Entrenamiento

El Objetivo del Entrenamiento es la unión sin duplicar, en orden de
aparición del cronograma, de los objetivos de los bloques presentes
ese día: Calentamiento → Movilidad → Principal → Accesorios →
Skill → Workout. Cada valor se imprime una sola vez, aunque aparezca
en varios bloques.

- Principal `hipertrofia` + Accesorios `hipertrofia` →
  Objetivo del Entrenamiento: `Hipertrofia` (una vez, no dos).
- Movilidad `movilidad` + Principal `hipertrofia` + Accesorios
  `hipertrofia` → `Movilidad, Hipertrofia`.
- Principal `fuerza` + Accesorios `hipertrofia` →
  `Fuerza, Hipertrofia`.
- Ningún bloque con objetivo válido → `sin dato` (no se deduce del
  título ni de los ejercicios).

El orden es el del cronograma, no el orden alfabético ni el de la
hoja.

## De dónde sale el objetivo de cada bloque: modelo de datos

Sheets, hoja PROGRAMACION (A:M), columna G Objetivo. Hay dos
modelos, y la app soporta los dos:

1. **Una fila por bloque (modelo futuro).** Cada fila trae su
   `Bloque del día` (columna D: Calentamiento, Movilidad,
   Principal, Accesorios, Skill, Workout) y su propio Objetivo
   (columna G). La app fusiona las filas del mismo día
   (`mergeDays`) y cada bloque conserva SU objetivo: el primero no
   vacío por bloque manda. El Apps Script ya sube cada fila con su
   bloque y su objetivo (`block: r[3]`, `goal: r[6]`), así que para
   este modelo no hace falta cambiar `apps-script-sync.js`.
2. **Una fila por día (modelo actual).** La fila trae `Bloque del
   día = Gym` y un solo Objetivo para todo el día. Esa fila ES el
   bloque Gym: su Volumen se reparte en Principal y Accesorios, así
   que su objetivo es el objetivo de esos dos bloques. Calentamiento,
   Movilidad, Skill y Workout no tienen fila propia en este modelo:
   sus banners quedan `sin dato` hasta que Sheets traiga una fila
   por bloque. No se les inventa un objetivo ni heredan el del día.

El bloque «Para tu reloj» (.FIT), el cierre («Entrenamiento
finalizado») y «Ejemplos en video» no son bloques de entrenamiento
y no llevan banner de Objetivo.

## Lista cerrada: 13 valores

Lista cerrada y corta. Solo estos 13 valores pueden ir en el bloque.
Ningún otro. Si una sesión parece necesitar otro objetivo, no se
inventa uno nuevo: se revisa cuál de los 13 es, y si de verdad
ninguno encaja, se marca para que Lenin lo decida y, solo si él lo
aprueba, se amplía la lista en este glosario y en la skill.

| Valor (Sheets) | Qué significa en una línea | Qué tipo de sesión es |
|---|---|---|
| `hipertrofia` | Ganar masa muscular: acumular volumen con técnica controlada. | Gym, principal + accesorios, RPE 7–8 en el principal (ver `GLOSARIO-INTENSIDAD.md`), descanso 2 min en accesorios (regla Lenin 9 Dic 2026), 2–3 min en el principal (ver `GLOSARIO-DESCANSO.md`). |
| `fuerza` | Mover más carga con técnica: series cortas, carga alta. | Gym, principal compuesto fresco, intensidad 7–8, descanso 2–3 min entre series. |
| `potencia` | Mover una carga rápido: velocidad de ejecución bajo carga. | Gym, Power Clean, salto, lanzamiento; intensidad 7–8, descanso 2–3 min, porque lo que se recupera es el sistema nervioso. |
| `fuerza-resistencia` | Sostener fuerza bajo fatiga: técnica que aguanta cuando cansa. | Gym + HYROX, accesorios y trabajo con carga repetida; intensidad 4–6, descanso 60–90 seg. |
| `resistencia` | Base aeróbica: sostener esfuerzo largo a ritmo controlado. | Carrera Z2, Long Run suave, trabajo continuo; intensidad 3–4, descanso 30–60 seg o continuo. |
| `técnica` | Aprender o pulir el gesto: calidad antes que carga o tiempo. | Skill, HSW, transiciones, patrón de movimiento; intensidad 1–3, descanso 60–90 seg. |
| `velocidad` | Ir más rápido: desplazamiento, sprint, ritmo de carrera. | Carrera, intervalos, 1 km; intensidad 8–9 en intervalos, descanso 2–3 min si es potencia/velocidad bajo carga, continuo si es carrera. |
| `movilidad` | Ganar o mantener rango: preparar la articulación que el principal exige. | Sesión propia o bloque de apertura; intensidad 1–3, descanso 3 min si es bloque de técnica con tempo (regla Lenin 9 Dic 2026), 30–60 seg si es movilidad suave sin tempo. |
| `recuperación` | Recuperar: día suave, sin estímulo nuevo, para bajar fatiga. | Sesión corta y suave, movilidad ligera, trote suave; intensidad 1–3, descanso 30–60 seg o continuo. |
| `descarga` | Descargar: misma estructura, con carga y volumen reducidos a propósito dentro del ciclo. | Semana de descarga (p. ej. semana 4); intensidad baja un nivel respecto a la semana normal, descansos sin cambio salvo que Sheets diga lo contrario. |
| `test` | Medir el rendimiento máximo en una prueba definida. | Test fresco o prefatigado (1 km carrera, Row 1.000 m, SkiErg 1.000 m); intensidad 9–10, el formato del test marca el descanso, sin extra. No confundir con un test que mide rango (tobillo, knee-to-wall): eso es medición de control, intensidad 2, y su objetivo es `técnica` o `movilidad`, no `test` (ver `GLOSARIO-INTENSIDAD.md`). |
| `simulador` | Practicar la carrera tal como es: estaciones + carrera, con fatiga real. | Medio simulador o simulador HYROX; intensidad 8–10 según el formato, descanso lo marca el formato (EMOM por minuto, sin extra). |
| `acondicionamiento` | Condición metabólica: trabajo intenso por tiempo o por rondas, sin ser simulador ni test. | EMOM, WOD, AMRAP, FOR TIME; intensidad 8–9, descanso lo marca el formato. |

### Cómo manda el objetivo en intensidad y descanso

El Objetivo del Entrenamiento manda en la sesión, no en un solo
bloque: los bloques de ese día se razonan con ese objetivo como
contexto, pero la intensidad y el descanso de cada bloque se siguen
razonando desde su propio texto (ver `GLOSARIO-INTENSIDAD.md` y
`GLOSARIO-DESCANSO.md`). El objetivo no cambia el rango de un bloque
por sí solo: un accesorio en un día de `fuerza` sigue a 4–6 y a
2 min, y un principal en un día de `hipertrofia` sigue a 7–8 y
a 2–3 min. Lo que cambia es qué se prioriza si hay conflicto entre
bloques: el objetivo del entrenamiento es el que se protege.

No se inventan números nuevos en este glosario. Los rangos de
intensidad y descanso son los que ya existen en
`GLOSARIO-INTENSIDAD.md` y `GLOSARIO-DESCANSO.md`; aquí solo se
remite a ellos.

## Estándar y control por objetivo

«Intención del Bloque» quedó **anulada** como capa propia (Lenin, 11
Dic 2026): lo que aportaba —con qué estándar y control se hace el
bloque— se adhiere aquí, a Objetivo. Dos variables diciendo lo mismo
sería una antinomia; una sola variable con su estándar razonado no.
El banner sigue siendo una palabra; esta sección es para razonar, no
se pinta en la app.

La rep válida depende del propósito del bloque: el mismo movimiento
tiene estándar distinto según el objetivo (sentadilla en `movilidad`
busca rango; en un workout de `acondicionamiento` manda completar el
formato con técnica segura). El estándar intrínseco vive en la
entrada del movimiento o en el protocolo (`GLOSARIO-MOVIMIENTOS.md`,
`GLOSARIO-PRUEBAS.md`); **activarlo como control lo decide Lenin** y
se registra en `GLOSARIO-TOMA-DECISIONES.md`, en dos casos: bloques
de movilidad, o cuando detecte estándares caídos en un atleta.

| Objetivo | Estándar del bloque | Control (qué se vigila o registra) |
|---|---|---|
| `hipertrofia` | Técnica controlada con tensión en el músculo objetivo; cercanía al fallo según el RPE del bloque. | Volumen completado y RPE reportado. Sin rep válida como control, salvo activación de Lenin. |
| `fuerza` | Técnica con carga alta: colocación, bracing y trayectoria estables en cada repetición. | Carga `@` y repeticiones completadas sin degradar la trayectoria. |
| `potencia` | Velocidad de ejecución bajo carga; si la velocidad cae, la serie se corta aunque queden repeticiones. | Calidad y velocidad del gesto, no fatiga acumulada. |
| `fuerza-resistencia` | Técnica que aguanta bajo fatiga: el gesto no se desarma cuando cansa. | Degradación técnica a lo largo del bloque. |
| `resistencia` | Ritmo y zona controlados durante todo el esfuerzo largo. | Zona/FC y tiempo sostenido; no convertirlo en intervalos. |
| `técnica` | Calidad antes que carga o tiempo; nunca al fallo. Aprender o pulir el gesto. | Criterio de dominio del paso (familia Skill) o del patrón trabajado. |
| `velocidad` | Ritmo máximo con recuperación completa entre esfuerzos. | Tiempos por intervalo; si el ritmo cae por fatiga, ya no es velocidad. |
| `movilidad` | Rango: posición final alcanzada sin compensación, estiramiento sin dolor. | Rep válida = rango, definida en la entrada; es uno de los dos casos donde Lenin puede activar el control. |
| `recuperación` | Sin estímulo nuevo: bajar fatiga. | Que el bloque no se convierta en sesión; intensidad y volumen se quedan bajos. |
| `descarga` | Misma estructura con carga y volumen reducidos a propósito. | No compensar la descarga subiendo intensidad en otro bloque. |
| `test` | **Medir**: protocolo de `GLOSARIO-PRUEBAS.md`, estándar estricto e intrínseco, un esfuerzo. | Score registrado en la hoja Scores del atleta. Intensidad 10/10, salvo medición de rango, que no es `test` (es `técnica` o `movilidad`). |
| `simulador` | Estándar de carrera: estaciones con su reglamento y carrera entre ellas, con fatiga real. | Rep válida intrínseca de cada estación; tiempos por estación y total. |
| `acondicionamiento` | El formato manda (AMRAP, FOR TIME, EMOM): completar el trabajo con técnica segura bajo fatiga. | Rondas, repeticiones o tiempo según el formato; estándar de estación donde aplique. |

Dónde el objetivo cambia el control de verdad: `fuerza` puede ser
construir (bloque de entrenamiento, se protege la trayectoria) o
demostrar (eso ya es `test`, se protege la medición); `técnica` puede
ser aprender (fresco, sin fatiga) o pulir bajo fatiga (eso se acerca
a `simulador`). Si el estándar que se quiere no es el del objetivo
escrito, el problema es el objetivo del bloque, no una capa nueva:
se corrige la palabra en Sheets.

## Qué NO es el Objetivo (ni por bloque ni del Entrenamiento)

| Lo que llega | Dónde va en realidad |
|---|---|
| `Diciembre`, `Diciembre 2026`, `Diciembre 2026 · Hipertrofia` | **Foco del ciclo**, en el perfil del atleta (`foco`), no en la sesión. Es el ciclo, no el día. |
| `Pecho`, `Espalda`, `Pierna`, `core`, `oblicuos`, `romboides` | **Sesión / Título** (`Sesion` en Sheets, `title` en la app): qué se entrena hoy, no qué se busca. |
| `Pecho y deltoide anterior, con trabajo de core / oblicuos.` | **Descripción de la sesión** (`desc` en la app). Es una frase, no un objetivo. |
| `Gym`, `HYROX`, `Carrera` | **Tipo / Disciplina**: dónde o en qué se entrena, no el objetivo. |
| `Volumen`, `3x12`, `RPE 7` | **Volumen / Intensidad**: cómo se dosea, no qué se busca. |
| `Mejora`, `Rendimiento`, `Entrenamiento` | Demasiado vago: no dice qué se busca. Se normaliza al valor concreto de la lista. |
| `Fuerza máxima` | Dos palabras. Si es mover carga máxima con técnica, `fuerza`; si es una prueba máxima medida, `test`. |
| `Cardio` | `resistencia` si es base aeróbica larga y controlada, `acondicionamiento` si es trabajo intenso por tiempo. |
| `Skill` | `técnica`. |

## Qué trae Marc en Sheets (verificado 9 Dic 2026)

Fuente real: endpoint del Apps Script con código 0011, archivo
«Programa Base - Marc Faucon - Diciembre 2026»
(`18uPmZH8V-6n2EIgoHZdjHaCXihjf5KgNzsCqkDhrT5o`, hoja
«Programa Base Dic 2026»). Marc tiene **una sola fila por día**,
las tres con `Bloque del día = Gym`. No hay una fila por bloque:
por eso el viernes 18 mostraba una sola frase en el bloque de la
sesión. Lo que trae cada fila en columna G Objetivo:

| Fila | Día | Sesión | Objetivo (columna G, tal cual) |
|---|---|---|---|
| 2 | Lunes 14 Dic | Pecho + deltoide anterior | `Hipertrofia diciembre, pectoral superior` |
| 3 | Miércoles 16 Dic | Espalda | `Espalda, jalones y remos` |
| 4 | Viernes 18 Dic | Pecho + deltoide anterior | `Hipertrofia diciembre, pectoral superior` |

Las tres están mal: la del lunes y la del viernes mezclan objetivo
(`Hipertrofia`), ciclo (`diciembre`) y músculo (`pectoral
superior`); la del miércoles ni siquiera trae objetivo, trae la
descripción de la sesión. El valor viejo `hipertrofia. Diciembre...`
que citaba la versión anterior de este glosario ya no es lo que trae
la hoja: la hoja trae lo de la tabla de arriba, verificado contra el
endpoint.

## Corrección exacta en Sheets (pendiente de aplicar)

No se pudo escribir en Sheets desde este trabajo: el endpoint del
Apps Script solo lee el programa (doGet), no escribe filas. La
corrección la aplica Lenin (o quien tenga la hoja abierta) en la
columna G Objetivo, hoja «Programa Base Dic 2026»:

| Celda | Valor actual | Valor correcto |
|---|---|---|
| G2 (Lunes 14 Dic) | `Hipertrofia diciembre, pectoral superior` | `hipertrofia` |
| G4 (Viernes 18 Dic) | `Hipertrofia diciembre, pectoral superior` | `hipertrofia` |
| G3 (Miércoles 16 Dic) | `Espalda, jalones y remos` | `hipertrofia` — PROPUESTO, confirmar con Lenin: la celda no trae ninguna palabra de objetivo; la propuesta se apoya en que es Gym de diciembre, fase de hipertrofia, esquema 3x12 a RPE 7, igual que lunes y viernes. Si Lenin dice otro valor, va ese. |

El `diciembre` va en el Foco del ciclo del perfil de Marc (hoy
vacío: hay que poner `Diciembre 2026 · Hipertrofia` si Lenin lo
confirma) y el `pectoral superior` ya está en el Título de la
sesión. Mientras G2/G3/G4 no se corrijan, la app muestra `sin dato`
en el Objetivo del Entrenamiento y en los banners de Principal y
Accesorios: no muestra la frase vieja.

## El ejemplo de Marc, corregido

Viernes 18 Dic, «Pecho + deltoide anterior», con G4 ya en
`hipertrofia` (modelo actual, una fila por día):

- **Banner Principal:** `Hipertrofia`
- **Banner Accesorios:** `Hipertrofia`
- **Banner Calentamiento / Movilidad / Skill / Workout:** `sin dato`
  (Marc no trae esos bloques ese día, o no tienen fila propia)
- **Objetivo del Entrenamiento:** `Hipertrofia` — una sola vez,
  aunque Principal y Accesorios compartan el objetivo.
- **Foco del ciclo (perfil):** `Diciembre 2026 · Hipertrofia`
- **Sesión / Título:** `Pecho + deltoide anterior`

## Valores viejos que hay que normalizar en Sheets

La plantilla de `index.html` (respaldo cuando Sheets no responde)
ya trae Lun–Vie de Lenin en `hipertrofia` (diciembre 2026 es fase
de hipertrofia, RPE 7). Quedan pendientes:

| Valor viejo | Normalización propuesta |
|---|---|
| `Workout del ciclo o carrera larga, según la semana (7–13, 14–20, 21–27, 28–31).` (sábado, Lenin) | Depende de la semana: `simulador` si es simulador, `resistencia` si es carrera larga, `test` si es test. No hay una sola palabra válida para las cuatro semanas: hay que poner una por semana. Mientras tanto, el sábado queda `sin dato`. |
| `Movilidad y recuperación. Si la escala de la semana viene en zona roja, este día no se negocia.` (domingo, Lenin) | `movilidad` si la sesión es de movilidad, `recuperación` si es día de recuperar. Son dos objetivos distintos: hay que elegir uno por día, no mezclarlos. Mientras tanto, el domingo queda `sin dato`. |
| `Hipertrofia diciembre, pectoral superior` (Marc, Lun 14 y Vie 18) | `hipertrofia` (ver tabla de corrección exacta arriba). |
| `Espalda, jalones y remos` (Marc, Mié 16) | `hipertrofia`, propuesto, confirmar con Lenin. |

Estas normalizaciones son propuestas de este glosario: las confirma
Lenin al tocar cada sesión en Sheets. Mientras no se normalice, el
bloque muestra `sin dato` y la skill lo marca como fuera de lista.

## Reglas generales

- **Sin dato, no se inventa:** si un bloque no trae objetivo
  declarado en Sheets, su banner queda `sin dato` y se reporta a
  Lenin. Nunca se deduce el objetivo del título ni de los ejercicios.
- **Valor fuera de la lista:** no se muestra tal cual. Se marca para
  que Lenin lo normalice a un valor de la lista (ver skill
  `skills/objetivo_sesion_hyrox/SKILL.md`). No se añade un valor
  nuevo a la lista sin su aprobación.
- **Una palabra, un guion como mucho:** `fuerza-resistencia` es el
  único valor con guion y cuenta como una sola palabra. Ningún otro
  valor lleva guion, espacio ni punto.
- **No confundir con el perfil:** el campo `objetivo` del perfil
  (`Objetivo principal`, editable en la app) es el objetivo del
  atleta a largo plazo, no el de la sesión de hoy. Este glosario
  solo cubre el Objetivo por bloque y el Objetivo del Entrenamiento.
- **En la app solo va lo que Lenin dice para el atleta:** el bloque
  muestra el valor de Sheets tal como quedó normalizado, sin añadir
  explicaciones, razones ni texto de ejemplo.

## Glosarios y skills que leen este campo

`GLOSARIO-INTENSIDAD.md`, `GLOSARIO-DESCANSO.md`,
`GLOSARIO-CRONOGRAMA.md` y `GLOSARIO-INSTRUCCIONES.md` leen título,
volumen, objetivo e indicaciones para razonar cada bloque. Este
glosario no cambia lo que esos glosarios razonan: solo fija que el
objetivo que leen sea una sola palabra de la lista cerrada, para que
no tengan que interpretar frases ni fechas.
