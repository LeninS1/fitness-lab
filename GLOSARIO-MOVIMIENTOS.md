# Glosario de Movimientos — índice y estándar (Fitness Lab)

Este archivo es el **índice y el estándar** de los glosarios de
movimientos. Las entradas viven en un archivo por **familia según la
función del movimiento** (acordado con Lenin, 11–12 Dic 2026): no es
lo mismo un Snatch que un scap push up, y la estructura de la entrada
sigue a la función, no al número de movimientos. Los archivos de
familia existen completos desde ya, aunque algunos nazcan casi vacíos.

## Familias

| Familia | Archivo | Qué estructura manda | Entradas |
|---|---|---|---|
| Skill | `GLOSARIO-MOVIMIENTOS-SKILL.md` | Pasos de progresión y criterio de dominio; los niveles son pasos | 3 |
| Halterofilia | `GLOSARIO-MOVIMIENTOS-HALTEROFILIA.md` | Fases del levantamiento, posiciones de control, trayectoria de la barra, errores por fase | 11 |
| Fuerza | `GLOSARIO-MOVIMIENTOS-FUERZA.md` | Colocación, trayectoria, bracing, tempo | 25 |
| Accesorios | `GLOSARIO-MOVIMIENTOS-ACCESORIOS.md` | Músculo objetivo, sensación buscada, tensión continua, tempo excéntrico | 21 |
| Movilidad | `GLOSARIO-MOVIMIENTOS-MOVILIDAD.md` | Rango articular, posición final, respiración en el estiramiento, estiramiento vs dolor | 17 |
| Activación y core | `GLOSARIO-MOVIMIENTOS-ACTIVACION-CORE.md` | Qué activa o corrige, sensación buscada, control | 8 |
| HYROX y locomoción | `GLOSARIO-MOVIMIENTOS-HYROX.md` | Estándar de estación, ritmo, gestión de la fatiga | 15 |
| Saltos | `GLOSARIO-MOVIMIENTOS-SALTOS.md` | Aterrizaje, reactividad, seguridad | 0 |
| Pruebas | `GLOSARIO-PRUEBAS.md` | Protocolos de medición, fuera de los glosarios de movimientos | 3 protocolos |

Un movimiento pertenece a **una** familia: la de su función. Que un
movimiento aparezca en más de un lugar solo ocurre cuando cada lugar
guarda una cosa distinta (p. ej. Row 1,000 m y SkiErg: el movimiento
vive en HYROX y locomoción; su protocolo de medición vive en Pruebas
referenciando la entrada, sin duplicar la técnica). Principio de
Lenin (12 Dic 2026): **debe entenderse el enfoque en cada caso aunque
parezcan iguales, siempre.**

No confundir `GLOSARIO-MOVIMIENTOS-MOVILIDAD.md` (movimientos de la
familia Movilidad) con `GLOSARIO-MOVILIDAD.md` (el bloque Movilidad de
la sesión): uno guarda entradas de movimientos, el otro razona el
bloque.

## Estándar de entrada (molde común)

Toda entrada de movimiento sigue este molde. Las variaciones por
familia están en la tabla siguiente; lo que no varía es esto:

```markdown
## <Nombre exacto como se programa en Sheets> (<glosa en español>)

- **Alias:** <otras formas de escribirlo en Sheets, separadas por ;>
- **Complejidad:** Simple | Media | Técnica
- **Familia:** <familia>
- **Patrón:** <patrón de movimiento>
- **Equipo:** <equipo necesario>
- **Fuente:** <de dónde salió la entrada; trazabilidad, nunca se pinta en la app>
- **Jerarquía:** Abajo: <movimiento> · Arriba: <movimiento>
- **Sube cuando:** <criterio observable>
- **Baja cuando:** <criterio observable>

**Del entrenador:** <solo si Lenin dictó el texto; manda sobre el nivel>
- <bullet>

**Errores comunes (de más a menos frecuente):**
1. <lo que se ve, en presente> → <qué hacer>
2. <lo que se ve, en presente> → <qué hacer>

**Rep válida:** <solo donde el estándar es intrínseco; ver regla abajo>

**Primerizo:**
- <bullet imperativo>
- <bullet imperativo>
- <bullet imperativo>

**Principiante:**
- ...
```

Reglas del molde:

- **La llave es el nombre exacto como se programa en Sheets.** Es lo
  que conecta programa, glosario y app. La glosa en español va entre
  paréntesis y es solo glosa: no es una segunda llave. La llave no
  lleva dosis (sets, reps, tempo, zona): la dosis vive en los campos
  del bloque. Llaves limpias con alias para filas viejas: ver «Llaves
  y alias» abajo.
- **Alias y Complejidad son obligatorios** (25 Dic 2026): el alias es lo
  que conecta el nombre de Sheets con la entrada; la complejidad decide
  qué nivel se le habla al atleta (ver `GLOSARIO-INSTRUCCIONES.md`).
  Patrón, equipo, jerarquía y fuente se agregan cuando existan.
- **El error se escribe como se ve** («la barra se aleja del cuerpo →
  baja la carga»), porque la app lo pinta «Si …, …» y porque es la llave
  para que el análisis de video, cuando esté conectado, elija la
  corrección que ese atleta necesita.
- **Niveles vecinos pueden compartir texto** (`**Primerizo /
  Principiante:**`) si no hay una diferencia real que decir. Mejor eso
  que inventar una para llenar los cinco.
- **Nada genérico:** si la viñeta sirve igual para otro ejercicio
  («controla el peso», «mantén la técnica»), no va. Tiene que decir una
  posición, un punto del recorrido, un tiempo o algo que se vea.
- **Encabezado con patrón y equipo**, para razonar programación y
  sustituciones sin leer toda la entrada. La **fuente** se conserva en
  el glosario por trazabilidad y **nunca se pinta en la app**.
- **5 niveles × 3 bullets imperativos fijos**: Primerizo (qué es,
  paso a paso básico, seguridad), Principiante (técnica básica y
  errores comunes), Intermedio (tempo, rango, respiración), Avanzado
  (control, carga, progresión), Elite (detalle fino y eficiencia). La
  skill `instrucciones_hyrox` elige el nivel según la categoría del
  atleta; sin categoría asignada, el default es **Intermedio** y se
  dice.
- **Tempo y colocación van en la instrucción desde Intermedio**,
  nunca en Reps (ver `GLOSARIO-BLOQUES.md`, regla SETS/REPS).
- **Sin cargas, dosis, descansos ni datos de atleta en la entrada.**
  Eso vive en los bloques y en sus glosarios. Vacío = sin dato, nunca
  cero ni un valor inventado.
- **Errores comunes jerarquizados de más a menos frecuentes**, cada
  uno con su cue de corrección. El orden es parte del dato: el primer
  error es el que más se ve y el primero que se corrige.
- **Jerarquía abajo/arriba**: mismo estímulo y misma lógica, un
  escalón menos complejo y uno más complejo. Si el ejercicio asignado
  queda demasiado complicado se baja un escalón; si el atleta puede
  más, se sube. `—` cuando no hay escalón declarado todavía; no se
  inventa uno para rellenar.
- **Sube cuando / Baja cuando**: el criterio observable es del
  movimiento y vive en la entrada (en HSW son segundos estable, en
  curl nórdico el ángulo de control, en Bench Press que la
  trayectoria no se desvíe). La regla de decisión —keywords,
  percepción del atleta, cuántos escalones— vive en la skill
  `asignacion_movimientos_hyrox`, que lee este criterio y aplica su
  regla general.

## Variaciones por familia

| Familia | Qué cambia en la entrada |
|---|---|
| Skill | Los 5 niveles son pasos de progresión; cada paso trae su criterio de dominio. Sube cuando domina el paso, no cuando «aguanta más». |
| Halterofilia | Los bullets se organizan por fases del levantamiento (salida, tirón, recepción) con posiciones de control y trayectoria de la barra; los errores se jerarquizan por fase. Los niveles van de posiciones parciales al levantamiento completo. |
| Fuerza | Colocación, trayectoria, bracing y tempo. El molde común aplica tal cual. |
| Accesorios | Encabezado añade músculo objetivo; los bullets buscan sensación y tensión continua, con tempo excéntrico explícito desde Intermedio. |
| Movilidad | Rango articular y posición final; respiración en el estiramiento; distinguir estiramiento de dolor. La rep válida es el rango (intrínseca). |
| Activación y core | Encabezado dice qué activa o corrige; los bullets buscan sensación y control, no carga. |
| HYROX y locomoción | Estándar de estación, ritmo y gestión de la fatiga. Rep válida intrínseca donde hay reglamento. |
| Saltos | Aterrizaje primero que altura; reactividad y seguridad en cada nivel. |

## Rep válida: dónde se define y quién la activa

La rep válida **depende del propósito del bloque** (una sentadilla en
movilidad busca rango; en un workout no tiene el mismo estándar), así
que no es una línea fija en cada entrada. La regla acordada:

- El estándar se define en la entrada **solo donde es intrínseco**:
  estaciones HYROX con reglamento (Wall Balls al target, burpee pecho
  al suelo), tests (protocolo en `GLOSARIO-PRUEBAS.md`) y rango en
  movilidad. Si ese dato no viviera en ningún lado, el control de
  Lenin no tendría contra qué controlar.
- En fuerza y accesorios **no hay línea de rep válida**: ahí manda la
  técnica de los niveles.
- **Dato disponible no es control impuesto.** Activar la rep válida
  como control lo decide Lenin y se registra en
  `GLOSARIO-TOMA-DECISIONES.md`, en dos casos: bloques de movilidad, o
  cuando detecte que un atleta no está cumpliendo estándares. El
  estándar que aplica según el objetivo del bloque se razona en
  `GLOSARIO-OBJETIVO-SESION.md` («Estándar y control por objetivo»).

## Llaves y alias

La llave limpia no lleva dosis. Las filas viejas de Sheets que traen
la dosis dentro del nombre se resuelven con esta lista de alias (única
fuente; `GLOSARIO-POBLACION-BLOQUES.md` la referencia, no la duplica):

| Alias en Sheets (filas viejas) | Llave limpia |
|---|---|
| `Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB` | `Knee Push Ups` |
| `Bike Erg @Zona 2` | `Bike Erg` |

La dosis que traía el alias no se pierde: sets y reps van a sus
campos, el tempo y la colocación a la instrucción del movimiento, la
zona al objetivo/intensidad del bloque. Cuando un nombre que vive en
Sheets cause conflicto para asignar los valores en la app, el caso se
presenta a Lenin vía la skill `toma_decisiones_hyrox`; no se resuelve
en silencio.

## Estado (25 Dic 2026)

La migración por familia quedó completa: 100 movimientos en su
archivo de familia. La app los lee directo de ahí con
`instrucciones.js`; ya no hay textos copiados en `index.html`.

- Se escribieron de nuevo los movimientos que están en los programas
  vigentes y los de los ciclos ya planeados. Son técnica general,
  redactada para la tarjeta; Lenin los corrige directo en el archivo.
- Conservan su texto anterior los que hoy no se programan como tarjeta:
  Row, SkiErg, Long Run, Sled Push, Burpee Broad Jump, Wall Balls,
  Devil Press, Burpees over the DB y HSW.
- Para saber qué ejercicio de un programa se queda sin indicación:
  `node skills/instrucciones_hyrox/revisar.js`.

---

# Pruebas (3, sin tarjeta de instrucciones)

Siguen aquí hasta que pasen a `GLOSARIO-PRUEBAS.md`.

## Test 1 km carrera

**Primerizo:**
- Calienta 10 minutos con trote suave y movilidad antes de empezar el test.
- Corre el kilómetro a un ritmo fuerte pero sostenible, sin esprintar al inicio.
- Anota tu tiempo al terminar y camina 5 minutos para recuperarte.

**Principiante:**
- Sal a un ritmo controlado en los primeros 200 m; no salgas más rápido de lo que puedes mantener.
- Mantén la técnica de carrera estable: torso erguido y pasos cortos.
- Acelera solo en los últimos 200 m, si aún tienes reserva.

**Intermedio:**
- Divide el kilómetro en parciales y mantén el ritmo objetivo en cada tramo.
- Respira en ritmo con los pasos y mantén la cadencia constante.
- Gestiona el esfuerzo: el test se corre con sensación de esfuerzo alto pero controlado.

**Avanzado:**
- Ejecuta el plan de parciales con precisión: salida, tramo central y cierre definidos.
- Mantén la técnica bajo fatiga, sin que la zancada se alargue ni el torso se desplome.
- Usa el test como referencia: mismo recorrido, mismo calentamiento y mismas condiciones cada vez.

**Elite:**
- Corre el kilómetro con el plan de ritmo exacto y parciales controlados cada 200 m.
- Mantén la eficiencia mecánica máxima en el cierre, con la cadencia y la postura intactas.
- Reproduce las condiciones del test para que el resultado sea comparable entre sesiones.


## Test tobillo knee-to-wall

**Primerizo:**
- Párate frente a una pared, con un pie delante y la rodilla apuntando a la pared.
- Acerca la rodilla a la pared sin levantar el talón del suelo.
- Mide la distancia del pie a la pared cuando la rodilla toca sin levantar el talón.

**Principiante:**
- Mantén el talón en contacto con el suelo en todo momento; si se levanta, el intento no vale.
- Mantén la rodilla alineada con el pie, sin que se desvíe hacia dentro.
- Repite la medición 2-3 veces por pie y quédate con el mejor intento válido.

**Intermedio:**
- Coloca el pie a la distancia inicial estándar y avanza en incrementos pequeños y controlados.
- Mantén el torso erguido y el pie trasero estable durante la medición.
- Anota la distancia en centímetros para cada pie, por separado.

**Avanzado:**
- Estandariza la posición del pie y la pared para que la medición sea repetible.
- Controla la velocidad del movimiento: acerca la rodilla despacio, sin impulso.
- Compara ambos pies y registra la diferencia; repite el test en las mismas condiciones.

**Elite:**
- Ejecuta la medición con el protocolo exacto: misma distancia inicial, mismo calzado o descalzo, mismo orden.
- Mantén el talón pegado y la rodilla en línea con el segundo dedo del pie en cada intento.
- Usa el resultado como referencia de movilidad: repite el test periódicamente en condiciones idénticas.


## Prueba 1 Km Run @Corredora mecánica

**Primerizo:**
- Es una prueba de 1 km corriendo en corredora mecánica, a tu mejor ritmo sostenible.
- Calienta 5-10 minutos a ritmo suave antes de empezar la prueba.
- Empieza a un ritmo que puedas sostener; no salgas a toda velocidad.

**Principiante:**
- Mantén una zancada corta y una cadencia constante en la corredora mecánica.
- No te agarres de los costados salvo para un apoyo breve de seguridad.
- Respira de forma rítmica y no contengas el aire.

**Intermedio:**
- Divide el kilómetro en parciales y mantén el ritmo parejo en cada uno.
- Acelera solo en los últimos 200 m si aún tienes reserva.
- Mantén la postura erguida, con los brazos relajados a 90°.

**Avanzado:**
- Planifica el ritmo por parciales antes de empezar y ajústate a él.
- Controla la respiración para sostener el esfuerzo sin ahogarte en la mitad.
- Corre con la misma técnica al final que al principio, sin desarmar la zancada.

**Elite:**
- Ejecuta la prueba con parciales negativos: segunda mitad igual o más rápida que la primera.
- Mantén la eficiencia de zancada y la cadencia bajo fatiga máxima.
- Cierra fuerte sin perder la postura ni el control de la respiración.
