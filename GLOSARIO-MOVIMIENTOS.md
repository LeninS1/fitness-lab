# Glosario de Movimientos — índice y estándar (Fitness Lab)

Este archivo es el **índice y el estándar** de los glosarios de
movimientos. Las entradas viven en un archivo por **familia según la
función del movimiento** (acordado con Lenin, 11–12 Dic 2026): no es
lo mismo un Snatch que un scap push up, y la estructura de la entrada
sigue a la función, no al número de movimientos. Los archivos de
familia existen completos desde ya, aunque algunos nazcan casi vacíos.

## Familias

| Familia | Archivo | Qué estructura manda | Oficiales hoy |
|---|---|---|---|
| Skill | `GLOSARIO-MOVIMIENTOS-SKILL.md` | Pasos de progresión y criterio de dominio; los niveles son pasos | 2 |
| Halterofilia | `GLOSARIO-MOVIMIENTOS-HALTEROFILIA.md` | Fases del levantamiento, posiciones de control, trayectoria de la barra, errores por fase | 1 |
| Fuerza | `GLOSARIO-MOVIMIENTOS-FUERZA.md` | Colocación, trayectoria, bracing, tempo | 15 |
| Accesorios | `GLOSARIO-MOVIMIENTOS-ACCESORIOS.md` | Músculo objetivo, sensación buscada, tensión continua, tempo excéntrico | 8 |
| Movilidad | `GLOSARIO-MOVIMIENTOS-MOVILIDAD.md` | Rango articular, posición final, respiración en el estiramiento, estiramiento vs dolor | 2 |
| Activación y core | `GLOSARIO-MOVIMIENTOS-ACTIVACION-CORE.md` | Qué activa o corrige, sensación buscada, control | 5 |
| HYROX y locomoción | `GLOSARIO-MOVIMIENTOS-HYROX.md` | Estándar de estación, ritmo, gestión de la fatiga | 10 |
| Saltos | `GLOSARIO-MOVIMIENTOS-SALTOS.md` | Aterrizaje, reactividad, seguridad | 0 (2 en borrador) |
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

- **Familia:** <familia>
- **Patrón:** <patrón de movimiento>
- **Equipo:** <equipo necesario>
- **Fuente:** <de dónde salió la entrada; trazabilidad, nunca se pinta en la app>
- **Jerarquía:** Abajo: <movimiento> · Arriba: <movimiento>
- **Sube cuando:** <criterio observable>
- **Baja cuando:** <criterio observable>

**Errores comunes (de más a menos frecuente):**
1. <error> → <cue de corrección>
2. <error> → <cue de corrección>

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

## Estado de migración (12 Dic 2026)

Las 46 entradas oficiales siguen debajo, en este archivo, con el
formato anterior, mientras Lenin revisa la reestructuración por
familia movimiento a movimiento (Fase 4). Los archivos de familia ya
existen con su introducción y molde; las entradas se mueven cuando él
apruebe esa revisión. Los 28 movimientos del borrador de Instagram
(`GLOSARIO-MOVIMIENTOS-INSTAGRAM-BORRADOR.md`) tampoco se fusionan
todavía: entran con la misma revisión.

---

# Entradas actuales (46, formato anterior, en migración)

Este glosario reúne las instrucciones de ejecución correcta de los movimientos del Programa Base de diciembre 2026. Cada movimiento se explica en 5 niveles de dominio, de menor a mayor exigencia técnica:

1. **Primerizo** — nunca lo ha hecho: qué es, paso a paso básico y seguridad.
2. **Principiante** — ya lo conoce: técnica básica y errores comunes.
3. **Intermedio** — domina la técnica: tempo, rango y respiración.
4. **Avanzado** — ejecución pulida: control, carga y progresión.
5. **Elite** — ejecución de competencia: detalle fino y eficiencia.

La skill `instrucciones_hyrox` elige el nivel según la categoría del atleta (Primerizo / Principiante / Intermedio / Avanzado / Elite). Si el atleta no tiene categoría asignada, el nivel por defecto es **Intermedio**.

---

## Bench Press

**Primerizo:**
- Acuéstate en el banco con los pies firmes en el suelo y la barra sobre el pecho, a la altura de los ojos.
- Baja la barra despacio hasta rozar el pecho y empújala hacia arriba hasta extender los brazos.
- Pide ayuda a un compañero para sacar y guardar la barra; nunca entrenes solo con carga.

**Principiante:**
- Apoya toda la espalda en el banco, junta las escápulas y mantén los codos a unos 45° del torso.
- No rebotes la barra en el pecho ni levantes la cadera del banco.
- Baja de forma controlada y empuja en línea recta, sin que la barra se desvíe hacia la cara o el abdomen.

**Intermedio:**
- Inspira al bajar en 2-3 segundos hasta tocar el pecho; espira al empujar con fuerza.
- Mantén las muñecas rectas, con la barra apoyada en la palma, no en los dedos.
- Haz una pausa breve en el pecho antes de empujar, sin perder la tensión de la espalda.

**Avanzado:**
- Crea un arco torácico estable con los pies anclados y el agarre firme, sin despegar los glúteos.
- Controla el tempo 3-1-1 y usa la pausa en el pecho para eliminar el rebote.
- Progresa la carga solo si mantienes la misma trayectoria en todas las repeticiones.

**Elite:**
- Optimiza el agarre y el arco dentro del reglamento para acortar el recorrido sin perder estabilidad.
- Empuja con máxima velocidad desde el pecho y bloquea los codos al final sin hiperextender.
- Sincroniza la respiración y la tensión corporal para que cada repetición sea idéntica a la anterior.

## Chest Fly

**Primerizo:**
- Acuéstate en el banco con una mancuerna en cada mano, brazos extendidos sobre el pecho y codos ligeramente flexionados.
- Abre los brazos despacio hacia los lados hasta sentir el estiramiento del pecho y vuelve a juntarlos.
- Usa poco peso: el objetivo es sentir el músculo, no mover carga.

**Principiante:**
- Mantén el codo con la misma flexión durante todo el recorrido; no lo estires ni lo dobles más.
- No bajes las mancuernas por debajo del nivel del banco ni arquees la espalda baja.
- Controla la bajada y no dejes caer los brazos por el peso.

**Intermedio:**
- Baja en 3 segundos hasta el estiramiento máximo cómodo y sube en 1-2 segundos.
- Inspira al abrir y espira al cerrar, juntando las mancuernas sin que choquen.
- Detén el movimiento justo antes de que la tensión del pecho se pierda arriba.

**Avanzado:**
- Mantén tensión continua: no descanses arriba ni abajo, y alarga la fase excéntrica.
- Alinea la trayectoria con las fibras del pecho, sin que los hombros tomen el trabajo.
- Usa el fly como trabajo accesorio con carga moderada y rango completo.

**Elite:**
- Ajusta el ángulo del banco y la trayectoria para aislar la zona del pecho que quieres trabajar.
- Controla la velocidad en todo el arco y evita cualquier balanceo del torso.
- Termina cada serie con el pecho totalmente congestionado, sin que el hombro se irrite.

## Strict Press

**Primerizo:**
- Párate con los pies a la altura de los hombros y la barra apoyada en la parte alta del pecho.
- Empuja la barra hacia arriba en línea recta hasta extender los brazos por encima de la cabeza.
- No uses las piernas: el empuje sale solo de los hombros y los brazos.

**Principiante:**
- Aprieta los glúteos y el abdomen antes de empujar para no arquear la espalda baja.
- Mantén los codos ligeramente por delante de la barra al inicio del empuje.
- Baja la barra de forma controlada hasta el pecho en cada repetición.

**Intermedio:**
- Inspira antes de empujar, contén el aire durante el empuje y espira arriba.
- Pasa la cabeza por delante de la barra al bloquear, con los brazos junto a las orejas.
- Mantén las muñecas rectas y los codos debajo de la barra al final del recorrido.

**Avanzado:**
- Crea una base rígida con pies, glúteos y abdomen; la barra sube en vertical, sin rodear la cara.
- Usa tempo controlado en la bajada y empuje explosivo desde el pecho.
- Progresa con microcargas y mantén la misma trayectoria en cada repetición.

**Elite:**
- Optimiza el agarre y la posición inicial para que el recorrido sea el más corto y vertical posible.
- Bloquea con los hombros activos y la barra exactamente sobre la línea media del cuerpo.
- Encadena repeticiones sin perder la rigidez del torso ni la velocidad del empuje.

## Hanging Leg Raise

**Primerizo:**
- Cuélgate de la barra con las manos a la altura de los hombros y el cuerpo quieto.
- Sube las rodillas flexionadas hacia el pecho y baja despacio sin balancearte.
- Si no puedes colgarte, apoya los antebrazos en un soporte y haz el mismo movimiento.

**Principiante:**
- Mantén los hombros activos, lejos de las orejas, durante todo el ejercicio.
- No uses impulso: si te balanceas, detente y reinicia el movimiento.
- Sube hasta que las rodillas superen la altura de la cadera.

**Intermedio:**
- Inspira abajo y espira al subir, contrayendo el abdomen al final del recorrido.
- Sube las piernas extendidas hasta la horizontal y baja en 2-3 segundos.
- Mantén la pelvis en retroversión ligera para que el trabajo sea abdominal, no de flexores de cadera.

**Avanzado:**
- Sube las piernas rectas hasta tocar la barra con los pies, sin balanceo ni impulso.
- Controla la bajada en 3 segundos y no permitas que la pelvis se incline hacia delante.
- Mantén los hombros deprimidos y la escápula estable en cada repetición.

**Elite:**
- Ejecuta el toes-to-bar con un kipping mínimo y controlado, si el contexto lo exige, o estricto según la tarea.
- Coordina la respiración con el balanceo para no perder la posición de los hombros.
- Mantén la misma altura y velocidad en la primera y en la última repetición de la serie.

## Pallof Press

**Primerizo:**
- Párate de lado a una polea o banda a la altura del pecho y agarra el mango con ambas manos.
- Lleva las manos al centro del pecho y extiende los brazos al frente, sin girar el torso.
- Mantén los pies firmes y el abdomen apretado durante todo el ejercicio.

**Principiante:**
- No permitas que la banda te gire: resiste la rotación con el abdomen y los glúteos.
- Mantén las caderas mirando al frente y los hombros nivelados.
- Extiende los brazos despacio y vuelve al pecho sin perder la postura.

**Intermedio:**
- Inspira al extender y espira al recoger, manteniendo la presión abdominal constante.
- Haz una pausa de 2 segundos con los brazos extendidos antes de volver.
- Mantén las rodillas ligeramente flexionadas y el peso repartido en ambos pies.

**Avanzado:**
- Aumenta la resistencia solo si puedes mantener el torso inmóvil en todo el recorrido.
- Varía la altura de la polea (pecho, alta, baja) para trabajar distintos ángulos anti-rotación.
- Mantén la respiración controlada sin soltar la tensión del tronco en ningún punto.

**Elite:**
- Ejecuta el press con el torso perfectamente quieto y la mirada al frente, sin compensaciones.
- Combina la pausa extendida con la respiración diafragmática bajo carga anti-rotación.
- Usa el ejercicio como activación previa o como trabajo de estabilidad con control total del tiempo bajo tensión.

## Kneeling-to-Squat Medicine Ball Chest Pass (transición de hincado a sentadilla profunda con pase de pecho)

- **Familia:** Skill
- **Patrón:** transición hincado → fondo de sentadilla + empuje horizontal
- **Equipo:** balón medicinal ligero; pared o espacio libre al frente
- **Fuente:** propuesto por Lenin, 21 Dic 2026; por decisión suya sustituye el eje horizontal en ambos días de empuje del Bloque 1 (lunes microdosis 2x3, jueves bloque principal 2x3 aproximación + 4x3)
- **Función real:** skill de movilidad-coordinación con empuje. El jueves ocupa el bloque principal del eje horizontal por decisión de Lenin, con componente skill/movilidad y **potencia horizontal medible menor que el Medicine Ball Chest Pass normal, no equivalente en potencia**: al llegar abajo los brazos ya van extendidos, el recorrido para acelerar la pelota es corto y la transición técnica hace la salida no medible limpio.
- **Jerarquía:** Abajo: transición hincado → sentadilla sin pelota · Arriba: Medicine Ball Chest Pass normal, si se busca potencia horizontal medible
- **Sube cuando:** la pelota no se mueve de lugar en la transición y el empuje sale máximo sin descomponer el fondo de sentadilla.
- **Baja cuando:** la pelota se desplaza durante la transición, se pierde el fondo o cae la velocidad del empuje: se corta la serie.

**Errores comunes (de más a menos frecuente):**
1. Mover la pelota para acomodarse en la transición → la pelota manda: fija en el espacio, el cuerpo se mueve alrededor de ella.
2. Llegar a media sentadilla y empujar desde ahí → fondo completo antes de empujar.
3. Empujar suave por cuidar la transición → transición controlada, empuje máximo.
4. Encadenar reps sin reiniciar → cada rep empieza desde hincado.

**Primerizo:**
- Empieza hincado con la medball en las manos, a la altura del pecho.
- Pasa al fondo de la sentadilla sin que la pelota se mueva de lugar.
- Al llegar abajo, empuja la pelota hacia adelante con todas tus fuerzas.

**Principiante:**
- Mantén la pelota fija en el espacio: los brazos se extienden solos al bajar el cuerpo.
- Llega al fondo completo con talones apoyados antes de empujar.
- Reinicia cada repetición desde hincado, sin encadenar.

**Intermedio:**
- Haz la transición fluida, sin pausas ni acomodos de la pelota.
- Empuja máximo en cuanto llegas abajo, sin cargar peso atrás.
- Corta la serie si la transición se descompone o cae la velocidad.

**Avanzado:**
- Transición y empuje en un solo gesto continuo, sin perder el fondo.
- Balón ligero siempre: manda la velocidad, no la carga.
- Misma calidad en las 3 reps de cada serie.

**Elite:**
- La pelota parece clavada en el aire durante toda la transición.
- Empuje máximo desde el fondo sin que el tronco se desplome.
- Control total de cadera, tobillo y hombro en cada repetición.

## Barbell Row

**Primerizo:**
- Párate con los pies a la altura de los hombros, toma la barra con las manos un poco más abiertas que los hombros.
- Inclina el torso hacia delante con la espalda recta y tira de la barra hacia el abdomen.
- Mantén las rodillas ligeramente flexionadas y la espalda plana en todo momento.

**Principiante:**
- No redondees la espalda baja ni uses impulso con las piernas para subir la barra.
- Aprieta las escápulas al final de cada tirón y baja la barra de forma controlada.
- Mantén la cabeza alineada con la columna, mirando al suelo a un metro delante de ti.

**Intermedio:**
- Inspira al bajar la barra y espira al tirar, con el torso fijo en unos 45°.
- Tira con los codos pegados al cuerpo, llevando la barra al ombligo.
- Haz una pausa breve con la barra en el abdomen antes de bajarla.

**Avanzado:**
- Mantén el torso inmóvil: si el torso se mueve, la carga es excesiva.
- Controla el tempo 2-1-2 y usa el rango completo, con los brazos extendidos abajo.
- Progresa la carga solo si la espalda baja se mantiene neutra en todas las repeticiones.

**Elite:**
- Optimiza el ángulo del torso y el agarre para el objetivo (dorsal o espalda alta) sin perder la posición.
- Tira con máxima velocidad controlada y bloquea la contracción de la escápula en cada repetición.
- Mantén la misma técnica en la primera y en la última repetición, con el torso como una tabla.

## Back Squat

**Primerizo:**
- Coloca la barra sobre la parte alta de la espalda, no sobre el cuello, y agárrala con ambas manos.
- Baja flexionando caderas y rodillas a la vez, con el pecho arriba, y vuelve a subir empujando el suelo.
- Empieza sin peso o con la barra vacía hasta dominar el movimiento.

**Principiante:**
- Mantén los pies a la altura de los hombros, con las puntas ligeramente hacia fuera.
- No dejes que las rodillas se junten hacia dentro ni que los talones se levanten del suelo.
- Baja hasta que los muslos queden paralelos al suelo y sube sin arquear la espalda baja.

**Intermedio:**
- Inspira y aprieta el abdomen antes de bajar; espira al subir o al pasar el punto más difícil.
- Baja en 2-3 segundos, con las rodillas siguiendo la dirección de las puntas de los pies.
- Mantén la barra sobre la línea media del pie durante todo el recorrido.

**Avanzado:**
- Controla el tempo y haz una pausa en el fondo sin perder la tensión ni la posición.
- Crea tensión con los pies en el suelo y empuja el suelo hacia fuera, como si lo abrieras.
- Progresa la carga con técnica idéntica; si la forma se rompe, baja el peso.

**Elite:**
- Optimiza la profundidad, la velocidad de salida del fondo y la posición de la barra para tu estructura.
- Sube con máxima intención de velocidad desde el fondo sin perder la rigidez del torso.
- Repite el mismo patrón de movimiento bajo fatiga, sin que las rodillas o la cadera compensen.

## RFESS (Rear Foot Elevated Split Squat)

**Primerizo:**
- Párate frente a un banco, apoya el empeine de un pie detrás de ti sobre el banco.
- Baja la rodilla trasera hacia el suelo, con el torso recto, y sube empujando con la pierna delantera.
- Apóyate en una pared o barra al inicio hasta ganar equilibrio.

**Principiante:**
- Coloca el pie delantero lo bastante lejos para que la rodilla no supere mucho la punta del pie al bajar.
- Mantén la cadera nivelada y el torso erguido; no te inclines hacia delante.
- Baja de forma controlada hasta que la rodilla trasera casi toque el suelo.

**Intermedio:**
- Inspira al bajar en 2-3 segundos y espira al subir, con el peso en el talón delantero.
- Mantén la rodilla delantera alineada con el pie, sin que se desvíe hacia dentro.
- Haz todas las repeticiones de un lado antes de cambiar de pierna.

**Avanzado:**
- Añade carga con mancuernas o barra solo si el equilibrio y la profundidad son estables.
- Controla la fase excéntrica y haz una pausa breve abajo sin apoyar la rodilla trasera.
- Ajusta la distancia del pie delantero según el objetivo: más cerca para cuádriceps, más lejos para glúteo.

**Elite:**
- Ejecuta cada repetición con la misma profundidad y velocidad, sin oscilación lateral de la cadera.
- Usa la pausa en el fondo para eliminar el rebote y salir con fuerza desde el talón.
- Mantén la técnica perfecta bajo carga alta y fatiga, sin compensar con la espalda.

## Hip Thrust

**Primerizo:**
- Apoya la parte alta de la espalda en un banco, con los pies en el suelo y una barra o mancuerna sobre la cadera.
- Empuja la cadera hacia arriba hasta alinear rodillas, cadera y hombros, y baja despacio.
- Usa una almohadilla sobre la barra para proteger la cadera.

**Principiante:**
- Mantén la barbilla ligeramente pegada al pecho y las costillas abajo, sin arquear la espalda.
- No hiperextiendas la zona lumbar arriba: el movimiento termina cuando la cadera está alineada.
- Empuja con los talones y mantén las rodillas alineadas con los pies.

**Intermedio:**
- Inspira abajo y espira al subir, contrayendo los glúteos 1-2 segundos arriba.
- Baja en 2-3 segundos y sube con fuerza, sin rebotar en el fondo.
- Mantén los pies en el mismo lugar durante toda la serie.

**Avanzado:**
- Crea tensión total antes de empujar: abdomen apretado, glúteos activos y pies anclados.
- Controla el tempo 2-1-2 y aumenta la carga solo si el bloqueo arriba es completo y sin lumbar.
- Varía el rango y la pausa según el objetivo, sin perder la alineación.

**Elite:**
- Optimiza la altura del banco y la posición de los pies para maximizar la activación del glúteo.
- Empuja con máxima velocidad desde abajo y bloquea con contracción total en cada repetición.
- Mantén la misma calidad de contracción en la primera y en la última repetición de la serie.

## Tibial Raises

**Primerizo:**
- Párate con la espalda apoyada en una pared y los pies adelantados, talones en el suelo.
- Levanta las puntas de los pies hacia las espinillas y baja despacio.
- Haz el movimiento despacio y sin dolor; para si aparece molestia en la espinilla.

**Principiante:**
- Mantén los talones siempre en contacto con el suelo y las piernas extendidas.
- Sube hasta el máximo rango cómodo y baja en 2 segundos, sin dejar caer los pies.
- No uses impulso con las rodillas ni con la cadera.

**Intermedio:**
- Inspira al bajar y espira al subir, con el tobillo en rango completo.
- Haz una pausa breve arriba y controla la bajada para trabajar la fase excéntrica.
- Mantén la misma altura en ambas piernas y el mismo ritmo en cada repetición.

**Avanzado:**
- Añade carga (mancuerna sobre los pies o máquina de tibiales) solo si el rango completo se mantiene.
- Controla el tempo 2-1-2 y aumenta las repeticiones antes que la carga.
- Trabaja el tibial como parte del calentamiento o del trabajo de tobillo, con técnica constante.

**Elite:**
- Ejecuta el rango completo con control total, sin compensar con la rodilla o la cadera.
- Usa la pausa arriba y la bajada lenta para maximizar el tiempo bajo tensión.
- Integra el trabajo de tibiales con la movilidad del tobillo y la técnica de carrera.

## Carrera en cinta

**Primerizo:**
- Camina primero a ritmo cómodo para conocer la cinta y su botón de parada.
- Empieza a trotar despacio, con pasos cortos, y agarra las barandillas solo si pierdes el equilibrio.
- Baja la velocidad de forma gradual antes de bajarte de la cinta.

**Principiante:**
- Corre con el torso erguido, los brazos a 90° y la mirada al frente, sin agarrarte.
- Aterriza con el pie debajo de la cadera, no por delante del cuerpo.
- Mantén una cadencia cómoda y respira de forma regular, sin contener el aire.

**Intermedio:**
- Aterriza con el mediopié, con pasos cortos y rápidos, y mantén el tronco estable.
- Respira en ritmo con los pasos (por ejemplo, 3 pasos inspirando y 2 espirando).
- Controla la inclinación y la velocidad según el objetivo de la sesión, sin cambiar la técnica.

**Avanzado:**
- Mantén la cadencia alta y el tiempo de contacto con la cinta corto, con el pie aterrizando bajo el centro de masa.
- Relaja los hombros y las manos, y mantén la zancada eficiente sin sobrezancada.
- Ajusta la velocidad y la inclinación sin perder la postura ni el ritmo respiratorio.

**Elite:**
- Corre con la técnica exacta de tu ritmo objetivo: cadencia, contacto y oscilación vertical optimizados.
- Mantén la eficiencia mecánica bajo fatiga, sin que la zancada se alargue ni el torso se desplome.
- Usa la cinta como herramienta de ritmo: cambios de velocidad precisos y transiciones limpias.

## Row 1,000 m

**Primerizo:**
- Siéntate en el remo con los pies fijos, agarra el manillar con ambas manos y la espalda recta.
- Empuja con las piernas, luego inclina el torso y por último tira del manillar hacia el pecho.
- Vuelve en orden inverso: brazos, torso y piernas, despacio y sin tirones.

**Principiante:**
- No tires con los brazos antes de extender las piernas: la fuerza sale de las piernas.
- Mantén la espalda recta y no te encorves al final del tirón.
- Respira de forma regular: espira al tirar y inspira al volver.

**Intermedio:**
- Coordina la secuencia piernas-torso-brazos con un ritmo constante y una frecuencia de palada estable.
- Mantén el manillar en línea recta hacia el esternón, con los codos pegados al cuerpo.
- Controla la vuelta en 2 tiempos: brazos y torso primero, piernas después.

**Avanzado:**
- Ajusta el damper y la frecuencia de palada según el objetivo de los 1,000 m.
- Mantén la potencia por palada constante, sin picos al inicio ni caída al final.
- Gestiona el ritmo por 500 m: salida controlada, tramo central estable y cierre fuerte.

**Elite:**
- Optimiza la longitud de palada y la frecuencia para tu potencia: cada palada con máxima eficiencia.
- Mantén la técnica idéntica bajo fatiga, con la espalda neutra y la secuencia limpia.
- Ejecuta el plan de ritmo con precisión: parciales por 500 m controlados y sprint final medido.

## SkiErg (500 m y 1,000 m)

**Primerizo:**
- Párate frente al SkiErg, agarra las empuñaduras con ambas manos y los brazos extendidos arriba.
- Tira hacia abajo flexionando la cadera y doblando los brazos, y vuelve a subir despacio.
- Empieza con tirones suaves para aprender el recorrido antes de buscar velocidad.

**Principiante:**
- Inicia el tirón con la cadera y el torso, no solo con los brazos.
- Mantén la espalda recta y no te encorves al final del tirón.
- Vuelve arriba de forma controlada, sin dejar que las empuñaduras te arrastren.

**Intermedio:**
- Coordina el tirón con una flexión de cadera y una ligera flexión de rodillas.
- Espira al tirar y inspira al subir, con un ritmo constante por distancia.
- Mantén los codos cerca del cuerpo al final del tirón y las manos a la altura de las caderas.

**Avanzado:**
- Ajusta la frecuencia y la potencia por tirón según la distancia (500 m o 1,000 m).
- Mantén la potencia constante en cada tirón, con el torso trabajando como palanca.
- Gestiona el ritmo: salida controlada en 1,000 m, más agresiva en 500 m.

**Elite:**
- Optimiza la longitud del tirón y la frecuencia para tu potencia máxima sostenida.
- Mantén la técnica y la potencia bajo fatiga, sin acortar el recorrido.
- Ejecuta el plan de ritmo con parciales controlados y un cierre medido según la distancia.

## Long Run

**Primerizo:**
- Corre a un ritmo en el que puedas hablar en frases completas sin ahogarte.
- Empieza con trote suave y caminatas si hace falta; el objetivo es completar el tiempo, no la velocidad.
- Lleva agua y avisa tu ruta antes de salir.

**Principiante:**
- Mantén una zancada corta y cómoda, con el torso erguido y los brazos relajados.
- Respira de forma regular y no aceleres en los primeros kilómetros.
- Termina con 5 minutos de caminata suave para bajar las pulsaciones.

**Intermedio:**
- Corre a ritmo conversacional constante, con la respiración en ritmo con los pasos.
- Mantén la técnica estable durante toda la sesión: pie bajo la cadera y cadencia regular.
- Hidrátate y, si la sesión es larga, planifica la ingesta según la duración.

**Avanzado:**
- Gestiona el ritmo por bloques: salida suave, tramo central estable y final controlado.
- Mantén la cadencia y la postura bajo fatiga, sin que la zancada se alargue.
- Ajusta el ritmo según el terreno y el calor, sin forzar la frecuencia cardiaca objetivo.

**Elite:**
- Ejecuta el long run al ritmo exacto planificado, con parciales controlados por kilómetro.
- Mantén la eficiencia mecánica durante toda la sesión, incluso en los últimos kilómetros.
- Usa la sesión para practicar la estrategia de carrera: ritmo, hidratación y gestión del esfuerzo.

## Sled Push

**Primerizo:**
- Colócate detrás del trineo con las manos en las barras, los brazos extendidos y el torso inclinado.
- Empuja con pasos cortos y constantes, manteniendo la espalda recta.
- Empieza con poca carga hasta dominar la postura y el paso.

**Principiante:**
- Mantén la cadera baja y el torso en línea recta, sin arquear la espalda.
- Empuja con todo el pie y da pasos cortos y rápidos, sin cruzar las piernas.
- No levantes la cabeza: mira al suelo a un metro delante del trineo.

**Intermedio:**
- Inspira y espira en ritmo con los pasos, manteniendo la presión en las manos.
- Mantén la misma inclinación del torso durante todo el empuje, sin subir la cadera.
- Acelera de forma gradual: no arranques con un tirón brusco.

**Avanzado:**
- Optimiza la posición de las manos (alta o baja) según la carga y la distancia.
- Mantén la potencia constante en cada paso, con el pie empujando el suelo hacia atrás.
- Gestiona el ritmo por tramos: salida fuerte, tramo central estable y cierre sin perder la postura.

**Elite:**
- Ejecuta el empuje con la inclinación exacta y la cadencia de pasos óptima para la carga.
- Mantén la técnica bajo fatiga máxima, sin que la cadera suba ni el torso se desplome.
- Cambia de dirección o de agarre sin perder velocidad ni romper el ritmo del empuje.

## Burpee Broad Jump

**Primerizo:**
- Agáchate, apoya las manos en el suelo y salta hacia atrás hasta la plancha.
- Vuelve a saltar hacia delante, ponte de pie y salta hacia delante lo que puedas.
- Haz cada fase por separado y despacio hasta aprender la secuencia.

**Principiante:**
- Mantén el abdomen apretado en la plancha y no dejes caer la cadera.
- Aterriza con las rodillas flexionadas y el pecho arriba en cada salto.
- No hagas el salto hacia delante si no has aterrizado estable: primero estabilidad, luego distancia.

**Intermedio:**
- Encadena el burpee y el salto amplio en un flujo continuo, con respiración regular.
- Salta hacia delante con los brazos impulsando y aterriza con ambos pies a la vez.
- Mantén la misma distancia de salto en cada repetición.

**Avanzado:**
- Minimiza el tiempo en el suelo: manos, pies y salto en una secuencia rápida y fluida.
- Aterriza suave y reacciona de inmediato al siguiente burpee, sin pausas largas.
- Mantén la técnica del salto amplio bajo fatiga: cadera atrás, impulso de brazos y aterrizaje estable.

**Elite:**
- Optimiza la transición entre el burpee y el salto para no perder velocidad ni distancia.
- Mantén la misma distancia y el mismo tiempo por repetición en toda la serie.
- Respira en ritmo con el ciclo y no permitas que la plancha se desplome en las últimas repeticiones.

## Wall Balls

**Primerizo:**
- Párate frente a la pared con un balón medicinal a la altura del pecho.
- Haz una sentadilla y al subir lanza el balón hacia el objetivo de la pared.
- Atrapa el balón con ambas manos y baja de inmediato a la siguiente sentadilla.

**Principiante:**
- Mantén los pies a la altura de los hombros y las rodillas alineadas con los pies.
- No lances solo con los brazos: la fuerza sale de las piernas y la cadera.
- Aterriza el balón en las manos, no en el pecho, y no lo dejes caer.

**Intermedio:**
- Inspira al bajar a la sentadilla y espira al lanzar, con un ritmo constante.
- Lanza el balón en línea recta hacia el objetivo, sin desviarlo a los lados.
- Mantén la profundidad de la sentadilla en cada repetición, sin acortarla.

**Avanzado:**
- Mantén el balón cerca del cuerpo en la recepción y encadena la siguiente sentadilla sin pausa.
- Controla la altura del lanzamiento y la velocidad de la sentadilla para mantener el ritmo.
- Ajusta la distancia a la pared para que la recepción sea cómoda y el lanzamiento vertical.

**Elite:**
- Ejecuta cada repetición con la misma profundidad, altura y tiempo, sin variación.
- Mantén la respiración y el ritmo bajo fatiga, sin que la sentadilla se acorte.
- Optimiza la trayectoria del balón para que la recepción sea suave y la siguiente repetición inmediata.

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

## Elevación talón a una pierna

**Primerizo:**
- Párate en un pie, agarrándote de una pared o barra para mantener el equilibrio.
- Sube sobre la punta del pie lo más alto que puedas y baja despacio.
- Haz el movimiento despacio y sin dolor; para si aparece molestia en el tobillo o el talón.

**Principiante:**
- Mantén la rodilla de la pierna de apoyo ligeramente flexionada y el torso erguido.
- Sube hasta el máximo rango y baja en 2 segundos, sin dejar caer el talón de golpe.
- No uses impulso ni te balancees con el torso para subir.

**Intermedio:**
- Inspira al bajar y espira al subir, con el tobillo en rango completo.
- Haz una pausa breve arriba y controla la bajada para trabajar la fase excéntrica.
- Mantén el equilibrio sin agarrarte y el mismo rango en ambas piernas.

**Avanzado:**
- Añade carga (mancuerna o mochila) solo si el rango completo y el equilibrio se mantienen.
- Controla el tempo 2-1-2 y aumenta las repeticiones antes que la carga.
- Trabaja en un escalón para aumentar el rango de bajada, con el talón por debajo del nivel del pie.

**Elite:**
- Ejecuta el rango completo con control total, sin compensar con la rodilla o la cadera.
- Usa la pausa arriba y la bajada lenta para maximizar el tiempo bajo tensión.
- Mantén la misma altura y velocidad en ambas piernas, incluso bajo fatiga.

---

# Movimientos de Temo Girón (además de los de Lenin)


---

## Seated Straight Leg Over Kettlebell

**Primerizo**
- Siéntate en el piso con las piernas extendidas y una kettlebell pequeña frente a ti.
- Pasa una pierna extendida por encima de la kettlebell, sin doblar la rodilla.
- Vuelve a la posición inicial con control y alterna de pierna.

**Principiante**
- Mantén el tronco erguido y el abdomen firme durante todo el recorrido.
- No dejes que la cadera se levante del piso al pasar la pierna.
- Respira de forma pareja; exhala al pasar por encima de la kettlebell.

**Intermedio**
- Controla la velocidad: sube la pierna en 2 segundos y bájala en 2 segundos.
- Mantén la punta del pie hacia arriba y la rodilla bloqueada.
- Busca el mismo rango y la misma altura con ambas piernas.

**Avanzado**
- Aumenta la altura de la kettlebell solo si mantienes la pierna recta y la cadera quieta.
- Haz el movimiento sin apoyar las manos en el piso.
- Mantén la tensión del cuádriceps durante todo el recorrido.

**Elite**
- Ejecuta el pase con fluidez, sin pausas ni compensaciones de tronco.
- Mantén la cadera perfectamente simétrica en ambos lados.
- Usa el movimiento como control fino de cadera y flexores antes de la sesión.

---

## Power Clean

**Primerizo**
- Aprende primero el peso muerto: barra pegada a las piernas, espalda recta.
- Practica el movimiento con una barra vacía o un palo, sin carga.
- Recibe la barra sobre los hombros con los codos altos y las rodillas flexionadas.

**Principiante**
- Sal del piso empujando con las piernas, no tirando con los brazos.
- Mantén la barra cerca del cuerpo en toda la subida.
- Gira los codos rápido por debajo de la barra al recibirla.

**Intermedio**
- Extiende cadera y rodillas con potencia antes de meterte bajo la barra.
- Recibe en cuarto de sentadilla, con el pecho alto y los pies firmes.
- Exhala al extender y respira antes de cada repetición.

**Avanzado**
- Ajusta el primer tirón: lento del piso a la rodilla, explosivo de la rodilla a la cadera.
- Recibe la barra sin que los codos caigan ni la barra te jale hacia adelante.
- Encadena repeticiones reseteando la posición en el piso en cada una.

**Elite**
- Maximiza la velocidad de la segunda fase sin perder la trayectoria vertical de la barra.
- Recibe lo más bajo posible sin que sea una sentadilla completa.
- Mantén la misma técnica repetición tras repetición bajo fatiga.

---

## Devil Press

**Primerizo**
- Es un burpee con mancuernas que termina en un press por encima de la cabeza.
- Empieza con mancuernas ligeras y practica cada parte por separado.
- Baja las mancuernas al piso con la espalda recta, no redondeada.

**Principiante**
- Salta o camina los pies hacia atrás hasta plancha, con el pecho tocando el piso.
- Vuelve los pies hacia las manos y levanta las mancuernas con la cadera.
- Termina con un press firme, brazos extendidos y glúteos apretados.

**Intermedio**
- Mantén las mancuernas pegadas al cuerpo al subirlas del piso.
- Usa la cadera para impulsar el press, no solo los hombros.
- Respira: exhala al presionar arriba, inhala al bajar.

**Avanzado**
- Haz la transición piso–press sin pausas, en un solo flujo.
- Aterriza con los pies planos y listos para el siguiente tirón.
- Mantén la espalda neutra al recoger las mancuernas en cada repetición.

**Elite**
- Ejecuta cada repetición al mismo ritmo, sin que la técnica se degrade.
- Minimiza el tiempo en el piso: pecho toca y sale.
- Controla la respiración para sostener el esfuerzo en series largas.

---

## Burpees over the DB

**Primerizo**
- Es un burpee con un salto lateral por encima de una mancuerna.
- Practica el burpee sin salto lateral hasta dominar la plancha y el regreso.
- Salta la mancuerna con los dos pies juntos, aterrizando suave.

**Principiante**
- Baja el pecho al piso con control en cada repetición.
- Salta hacia adelante con los pies cerca de las manos.
- Mira la mancuerna antes de saltarla para no tropezar.

**Intermedio**
- Salta lateral de forma pareja, sin girar el cuerpo.
- Aterriza con las rodillas flexionadas y el peso repartido.
- Mantén un ritmo constante; no corras las primeras repeticiones.

**Avanzado**
- Reduce el tiempo en el piso: el pecho toca y los pies ya vuelven.
- Salta la mancuerna sin detenerte a acomodarte antes del salto.
- Respira en un patrón fijo: exhala al saltar, inhala al bajar.

**Elite**
- Mantén la misma altura y distancia de salto en cada repetición.
- Aterriza ya orientado para el siguiente burpee, sin pasos extra.
- Sostén la velocidad sin que la plancha pierda la línea recta del cuerpo.

---

## Romanian Deadlift

**Primerizo**
- Sostén la barra o las mancuernas frente a los muslos, con las rodillas apenas flexionadas.
- Empuja la cadera hacia atrás y baja el peso por las piernas, con la espalda recta.
- Baja solo hasta donde la espalda se mantiene neutra y sube apretando los glúteos.

**Principiante**
- Mantén la barra pegada a las piernas durante todo el recorrido.
- No dobles más las rodillas al bajar; el movimiento sale de la cadera.
- Mira al frente y abajo, con el cuello en línea con la columna.

**Intermedio**
- Baja en 3 segundos y sube en 1-2 segundos, con control total.
- Siente el estiramiento en los isquiotibiales antes de subir.
- Exhala al subir y mantén el abdomen firme en todo el recorrido.

**Avanzado**
- Aumenta la carga solo si el rango y la espalda neutra se mantienen.
- Detén el descenso justo antes de perder la posición lumbar.
- Aprieta los glúteos al final de la subida, sin hiperextender la cadera.

**Elite**
- Controla la excentricidad completa sin que la barra se separe de las piernas.
- Mantén la misma velocidad y rango en la última repetición que en la primera.
- Usa el movimiento como patrón de bisagra puro, sin ayuda de la espalda baja.

---

## Calf raises

**Primerizo**
- Ponte de pie con los pies a lo ancho de la cadera y sube sobre las puntas.
- Sube hasta arriba, haz una pausa breve y baja con control.
- Apóyate en una pared o barra si pierdes el equilibrio.

**Principiante**
- Baja hasta que el talón quede por debajo del nivel del pie si usas un escalón.
- No rebotes en la parte baja; el movimiento es continuo y controlado.
- Mantén las rodillas extendidas y el peso repartido en ambos pies.

**Intermedio**
- Sube en 2 segundos, pausa 1 segundo arriba y baja en 3 segundos.
- Aprieta el gemelo en la parte alta de cada repetición.
- Respira de forma pareja; exhala al subir.

**Avanzado**
- Hazlo a una pierna si el peso corporal ya no representa reto con las dos.
- Mantén el tobillo alineado, sin que el pie se vaya hacia adentro o afuera.
- Controla el descenso completo sin dejar caer el talón.

**Elite**
- Mantén el rango completo y el tempo en todas las repeticiones de la serie.
- Siente la diferencia entre el trabajo del gemelo y el del sóleo según la rodilla.
- Termina la serie sin acortar el rango ni acelerar el descenso.

---

## Seated banded tibial curl

**Primerizo**
- Siéntate en el piso en forma de L, con 90° en la cadera y las rodillas extendidas.
- Coloca la banda al frente, pasando por el empeine del pie.
- Tira del empeine hacia ti, flexionando el tobillo, y vuelve con control.

**Principiante**
- Mantén la pierna extendida y la cadera quieta durante todo el movimiento.
- No dejes que el talón se despegue del piso.
- Haz el recorrido completo del tobillo, sin recortar el final.

**Intermedio**
- Sube en 2 segundos y baja en 3 segundos, sin soltar la tensión de la banda.
- Aprieta el tibial en la parte alta y controla el regreso.
- Mantén la misma tensión de banda en ambas piernas.

**Avanzado**
- Aumenta la resistencia de la banda solo si mantienes el tempo 2 s arriba y 3 s abajo.
- Evita que la rodilla se flexione para ayudar al movimiento.
- Haz todas las repeticiones sin pausas entre ellas, salvo el control del descenso.

**Elite**
- Mantén el tempo exacto y el rango completo hasta la última repetición.
- Aísla el tibial: ni cadera ni rodilla participan en el movimiento.
- Usa el ejercicio como trabajo de control fino del tobillo, no de fuerza bruta.

---

## Handstand Hold

**Primerizo**
- Es sostener el cuerpo boca abajo apoyado solo en las manos.
- Practica contra la pared: sube de a poco, con alguien cerca o con colchoneta.
- Mantén los brazos extendidos y bloqueados, con los hombros pegados a las orejas.

**Principiante**
- Entra a la pared con una patada controlada, sin aventar las piernas con fuerza.
- Aprieta el abdomen y los glúteos para mantener el cuerpo en línea recta.
- Respira con calma; no aguantes la respiración.

**Intermedio**
- Progresión en pared: despega una pierna de la pared y sostén, luego despega las dos.
- Mantén los dedos de las manos abiertos y el peso repartido en toda la palma.
- Corrige el equilibrio con la punta de los dedos, no con los hombros.

**Avanzado**
- Sostén el handstand libre unos segundos antes de volver a la pared.
- Mantén la línea corporal sin arquear la espalda baja.
- Sal del handstand con control: baja una pierna a la vez.

**Elite**
- Sostén la posición con el cuerpo perfectamente alineado, sin oscilaciones.
- Corrige desviaciones mínimas con los dedos, sin mover los hombros.
- Mantén la respiración regular durante todo el hold.

---

## HSW (Handstand Walk)

**Primerizo**
- Es caminar sobre las manos en posición de handstand.
- Domina primero el handstand hold contra la pared antes de intentar caminar.
- Practica en un espacio libre, con colchonetas y sin obstáculos.

**Principiante**
- Empieza con caminatas cortas pegado a la pared, de un lado a otro.
- Da pasos cortos y controlados, sin apresurar el avance.
- Mantén los brazos bloqueados y la mirada entre las manos.

**Intermedio**
- Camina en línea recta, con pasos parejos y el cuerpo alineado.
- Corrige el desvío con los dedos y los hombros, sin bajar los pies.
- Respira de forma constante mientras avanzas.

**Avanzado**
- Aumenta la distancia sin perder la línea ni la velocidad de los pasos.
- Gira con control cambiando la dirección de los pasos, sin bajar.
- Mantén el ritmo de pasos parejo incluso al final del recorrido.

**Elite**
- Camina con pasos eficientes y mínimos, sin oscilaciones laterales.
- Mantén la velocidad constante en tramos largos y bajo fatiga.
- Entra y sale del handstand walk sin pasos extra ni caídas.

---

## Remo apoyado en banco a 45° (agarre prono)

**Primerizo**
- Apoya el pecho en un banco inclinado a 45° y toma la barra o mancuernas con agarre prono.
- Deja colgar los brazos y tira de los codos hacia atrás, juntando las escápulas.
- Baja el peso con control hasta extender los brazos por completo.

**Principiante**
- Mantén el pecho apoyado en el banco en todo el movimiento; no te levantes.
- Tira con los codos, no con las manos, y no encojas los hombros.
- No balancees el cuerpo para ayudar al tirón.

**Intermedio**
- Tira en 1-2 segundos, pausa 1 segundo arriba y baja en 2-3 segundos.
- Aprieta la espalda en la parte alta sin arquear la zona lumbar.
- Exhala al tirar y mantén el cuello neutro.

**Avanzado**
- Aumenta la carga solo si el pecho sigue apoyado y el rango es completo.
- Controla el descenso sin dejar caer el peso.
- Mantén las escápulas estables al inicio de cada repetición.

**Elite**
- Mantén la misma trayectoria y el mismo tempo en la última repetición que en la primera.
- Siente el trabajo en la espalda media, sin que el bíceps domine el tirón.
- Termina cada serie con el rango completo, sin recortar la extensión.

---

## Remo sentado con agarre cerrado @Air Rhino

**Primerizo**
- Siéntate frente a la máquina Air Rhino, toma el agarre cerrado con ambas manos.
- Mantén la espalda recta, las rodillas semiflexionadas y los pies firmes.
- Tira del agarre hacia el abdomen, con los codos pegados al cuerpo.

**Principiante**
- No te balancees hacia atrás para tirar; el torso se mantiene casi fijo.
- Aprieta las escápulas al final del tirón y extiende los brazos con control.
- Mantén los hombros abajo y lejos de las orejas.

**Intermedio**
- Tira en 1-2 segundos, pausa breve con el agarre en el abdomen y baja en 2-3 segundos.
- Siente el estiramiento de la espalda al extender los brazos, sin redondear la columna.
- Exhala al tirar, inhala al extender.

**Avanzado**
- Aumenta la resistencia solo si el torso no se mueve y el rango es completo.
- Mantén la tensión en la espalda durante todo el recorrido, sin soltar el agarre.
- Controla el regreso sin que el peso te jale hacia adelante.

**Elite**
- Mantén la misma velocidad y el mismo rango en cada repetición de la serie.
- Aísla el dorsal: el tirón sale de la espalda, no del impulso del torso.
- Termina la serie sin acortar el recorrido ni perder la postura.

---

## Rear delt con liga

**Primerizo**
- Toma la liga con ambas manos frente a ti, con los brazos extendidos a la altura de los hombros.
- Abre los brazos hacia los lados, juntando las escápulas.
- Vuelve con control, sin soltar la tensión de la liga.

**Principiante**
- Mantén los codos apenas flexionados y los hombros abajo durante todo el movimiento.
- No arquees la espalda baja al abrir; el movimiento sale de la parte posterior del hombro.
- Haz el recorrido completo en ambos sentidos.

**Intermedio**
- Abre en 2 segundos, pausa 1 segundo atrás y vuelve en 2-3 segundos.
- Aprieta la parte posterior del hombro al final de la apertura.
- Respira parejo; exhala al abrir.

**Avanzado**
- Aumenta la tensión de la liga solo si mantienes los hombros abajo y el tempo.
- Evita que el trapecio superior se encoja y robe el trabajo.
- Mantén los brazos a la misma altura en la ida y en el regreso.

**Elite**
- Mantén el tempo y el rango exactos en todas las repeticiones.
- Aísla el deltoides posterior sin compensar con la espalda ni el cuello.
- Usa el ejercicio como trabajo de control y salud del hombro, no de carga máxima.

---

## Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB

**Primerizo**
- Es una lagartija con las rodillas en el piso y las manos sobre paralelas o kettlebells.
- Coloca las manos sobre las paralelas o los KB, con las rodillas apoyadas y el cuerpo en línea recta de rodillas a cabeza.
- Baja el pecho con control y empuja para subir, sin dejar caer la cadera.

**Principiante**
- Mantén el abdomen firme y la espalda recta en todo el recorrido.
- No dejes que los codos se abran demasiado hacia los lados.
- No vayas al fallo: detén la serie con técnica intacta.

**Intermedio**
- Respeta el tempo 5X1X: baja en 5 segundos, sube explosivo, pausa 1 segundo arriba.
- Baja hasta que el pecho casi toque el piso, sin perder la línea del cuerpo.
- Respira: inhala al bajar, exhala al empujar.

**Avanzado**
- Mantén el tempo 5X1X exacto en las 6 repeticiones de cada una de las 4 series.
- Controla el descenso de 5 segundos sin acelerar en la parte baja.
- Sube explosivo sin perder la alineación de hombros, cadera y rodillas.

**Elite**
- Sostén el tempo y el rango completo en las 4 series sin degradar la técnica.
- Haz la pausa de 1 segundo arriba con el cuerpo perfectamente alineado.
- Termina cada serie lejos del fallo, con la misma calidad que la primera repetición.

---

## Prueba 1 Km Run @Corredora mecánica

**Primerizo**
- Es una prueba de 1 km corriendo en corredora mecánica, a tu mejor ritmo sostenible.
- Calienta 5-10 minutos a ritmo suave antes de empezar la prueba.
- Empieza a un ritmo que puedas sostener; no salgas a toda velocidad.

**Principiante**
- Mantén una zancada corta y una cadencia constante en la corredora mecánica.
- No te agarres de los costados salvo para un apoyo breve de seguridad.
- Respira de forma rítmica y no contengas el aire.

**Intermedio**
- Divide el kilómetro en parciales y mantén el ritmo parejo en cada uno.
- Acelera solo en los últimos 200 m si aún tienes reserva.
- Mantén la postura erguida, con los brazos relajados a 90°.

**Avanzado**
- Planifica el ritmo por parciales antes de empezar y ajústate a él.
- Controla la respiración para sostener el esfuerzo sin ahogarte en la mitad.
- Corre con la misma técnica al final que al principio, sin desarmar la zancada.

**Elite**
- Ejecuta la prueba con parciales negativos: segunda mitad igual o más rápida que la primera.
- Mantén la eficiencia de zancada y la cadencia bajo fatiga máxima.
- Cierra fuerte sin perder la postura ni el control de la respiración.

---

## Bike Erg @Zona 2

**Primerizo**
- Es pedaleo sostenido en la Bike Erg a intensidad Zona 2: esfuerzo suave, puedes hablar.
- Ajusta el asiento para que la rodilla quede apenas flexionada abajo.
- Pedalea a ritmo constante, sin acelerones.

**Principiante**
- Mantén una cadencia pareja y una resistencia moderada.
- Respira por la nariz si puedes; el esfuerzo debe sentirse cómodo.
- No te encorves sobre el manubrio; mantén el pecho abierto.

**Intermedio**
- Sostén la Zona 2 por el tiempo programado sin salirte a Zona 3.
- Controla el esfuerzo por sensación y respiración, no solo por la pantalla.
- Mantén la cadencia estable en subidas de resistencia.

**Avanzado**
- Mantén la potencia y la cadencia constantes durante toda la sesión.
- Relaja hombros y manos; el trabajo es de las piernas, no del tren superior.
- Hidrátate y mantén la postura erguida en sesiones largas.

**Elite**
- Sostén la Zona 2 alta con la misma eficiencia de pedaleo del inicio al final.
- Mantén la respiración controlada y conversacional durante todo el bloque.
- Termina la sesión con la misma técnica y cadencia que al empezar.

---

# Movimientos de Marc Faucon


## DB Bench Press

### 1. Primerizo
- Acuéstate en el banco con los pies firmes en el piso y la espalda apoyada.
- Sostén una mancuerna en cada mano a la altura del pecho, palmas hacia adelante.
- Empuja hacia arriba hasta extender los brazos sin bloquear los codos y baja despacio.

### 2. Principiante
- Mantén las muñecas rectas y alineadas con los antebrazos en todo el recorrido.
- Baja las mancuernas hasta sentir un estiramiento cómodo en el pecho, sin rebotar.
- No dejes que los codos se abran demasiado hacia los lados ni que se peguen al cuerpo.

### 3. Intermedio
- Baja en 2-3 segundos y empuja en 1 segundo, con pausa breve abajo.
- Mantén los omóplatos juntos y apoyados en el banco durante toda la serie.
- Exhala al empujar e inhala al bajar, sin aguantar la respiración.

### 4. Avanzado
- Controla la fase excéntrica hasta casi tocar el pecho sin perder tensión.
- Ajusta el ángulo de los codos (45-60°) según donde sientas más el pecho.
- Progresa subiendo peso solo cuando completes todas las repeticiones con la misma técnica.

### 5. Elite
- Sincroniza la presión de los pies con el empuje para generar fuerza desde el piso.
- Mantén la barra de las mancuernas en la misma trayectoria en cada repetición.
- Usa pausas isométricas abajo para eliminar el rebote y medir la fuerza real.

## DB Chest Fly

### 1. Primerizo
- Acuéstate en el banco con una mancuerna ligera en cada mano, brazos extendidos sobre el pecho.
- Abre los brazos hacia los lados en un arco amplio, con los codos ligeramente flexionados.
- Cierra el arco juntando las mancuernas sobre el pecho sin chocarlas.

### 2. Principiante
- Mantén la misma flexión de codo durante todo el movimiento; no lo conviertas en press.
- Baja hasta sentir el estiramiento del pecho, sin que los hombros se levanten del banco.
- No uses impulso ni balanceo para cerrar el arco.

### 3. Intermedio
- Baja en 3 segundos y sube en 2, con pausa de 1 segundo en el estiramiento.
- Imagina que abrazas un árbol grande para mantener el arco constante.
- Exhala al cerrar e inhala al abrir, con el pecho alto en todo momento.

### 4. Avanzado
- Detén el movimiento justo antes de perder tensión en el pecho, sin llegar al descanso.
- Varía el ángulo del banco (plano/inclinado) para enfatizar distintas fibras del pecho.
- Controla la apertura hasta el punto máximo sin dolor en el hombro.

### 5. Elite
- Mantén tensión continua sin bloquear arriba ni descansar abajo.
- Ajusta la trayectoria milimétricamente para aislar el pecho y sacar el tríceps del movimiento.
- Usa el fly como trabajo de bombeo tras el press, con cargas moderadas y técnica perfecta.

## DB/Bumper Pullover

### 1. Primerizo
- Acuéstate en el banco sosteniendo una mancuerna o disco con ambas manos sobre el pecho.
- Baja el peso por detrás de la cabeza en un arco, con los codos ligeramente flexionados.
- Regresa el peso sobre el pecho empujando con el dorsal y el pecho, sin arquear la espalda.

### 2. Principiante
- Mantén las caderas apoyadas y el abdomen firme; no dejes que la zona lumbar se arquee.
- Baja solo hasta donde puedas sin dolor en los hombros.
- No flexiones demasiado los codos: el movimiento es un arco, no un press.

### 3. Intermedio
- Baja en 3 segundos, siente el estiramiento del dorsal y sube en 2 segundos.
- Exhala al subir el peso e inhala al bajarlo por detrás de la cabeza.
- Mantén la cabeza apoyada y la mirada fija durante toda la serie.

### 4. Avanzado
- Enfatiza el estiramiento final con una pausa de 1 segundo antes de regresar.
- Cambia entre mancuerna y bumper según la carga y el agarre que te resulte más cómodo.
- Siente el trabajo en el dorsal; si lo sientes solo en los brazos, baja el peso.

### 5. Elite
- Usa el pullover como puente entre pecho y espalda, con tensión continua en ambos.
- Controla el arco completo sin perder la posición de las costillas.
- Integra respiración diafragmática profunda en la fase de estiramiento.

## DB Strict Press

### 1. Primerizo
- Ponte de pie con una mancuerna en cada mano a la altura de los hombros, palmas hacia adelante.
- Aprieta el abdomen y los glúteos para mantener el tronco firme.
- Empuja las mancuernas hacia arriba hasta extender los brazos y baja despacio.

### 2. Principiante
- No uses impulso de las piernas ni arquees la espalda para subir el peso.
- Mantén los codos ligeramente por delante del cuerpo al inicio.
- Baja las mancuernas de forma controlada hasta los hombros en cada repetición.

### 3. Intermedio
- Empuja en 1 segundo, baja en 2-3 segundos, con pausa breve arriba.
- Exhala al empujar e inhala al bajar, sin perder la rigidez del tronco.
- Mantén las muñecas rectas y las mancuernas sobre los codos.

### 4. Avanzado
- Lleva las mancuernas hasta la extensión completa sin perder el control del tronco.
- Ajusta el agarre y la trayectoria para no pinzar el hombro.
- Progresa con microcargas cuando el salto de peso rompa la técnica estricta.

### 5. Elite
- Mantén el tronco como un bloque rígido; cualquier balanceo es fuerza perdida.
- Sincroniza la respiración con cada repetición sin pausas innecesarias entre ellas.
- Usa el strict press para medir fuerza real de hombro, sin trampa de piernas.

## Bar dips

### 1. Primerizo
- Agárrate de las barras paralelas con los brazos extendidos y el cuerpo suspendido.
- Baja flexionando los codos hasta donde puedas controlar, sin dolor en el hombro.
- Empuja hacia arriba hasta extender los brazos y repite.

### 2. Principiante
- Mantén el pecho ligeramente inclinado hacia adelante para cargar más el pecho.
- No dejes que los hombros se suban hacia las orejas; mantenlos bajos y estables.
- Baja hasta que los brazos formen unos 90° y sube sin balancear las piernas.

### 3. Intermedio
- Baja en 2-3 segundos y sube en 1 segundo, con pausa breve abajo.
- Mantén las piernas juntas y ligeramente flexionadas, sin impulso.
- Exhala al empujar e inhala al bajar.

### 4. Avanzado
- Aumenta el rango hasta sentir el estiramiento del pecho sin perder el control del hombro.
- Añade lastre solo cuando completes el rango completo con el peso corporal.
- Varía la inclinación del tronco para enfatizar pecho o tríceps según el objetivo.

### 5. Elite
- Mantén la trayectoria vertical y el tronco estable en cada repetición, sin balanceo.
- Usa tempo lento en la bajada para acumular tensión sin perder potencia en la subida.
- Mide la progresión por repeticiones limpias con lastre, no por repeticiones con impulso.

## Bench dips

### 1. Primerizo
- Siéntate en el borde de un banco con las manos apoyadas a los lados de las caderas.
- Estira las piernas al frente y apoya los talones en el piso.
- Baja el cuerpo flexionando los codos y empuja hacia arriba hasta extenderlos.

### 2. Principiante
- Mantén los codos apuntando hacia atrás, pegados al cuerpo.
- Baja hasta que los brazos formen unos 90°, sin dejar caer los hombros.
- No dejes que las caderas se alejen demasiado del banco.

### 3. Intermedio
- Baja en 2 segundos y sube en 1, con pausa breve abajo.
- Mantén el pecho abierto y los hombros bajos durante toda la serie.
- Exhala al empujar e inhala al bajar.

### 4. Avanzado
- Eleva los pies sobre otro banco para aumentar la dificultad sin perder la técnica.
- Añade un disco sobre las piernas solo si el rango completo sigue siendo limpio.
- Siente el trabajo en el tríceps; si duele el hombro, reduce el rango.

### 5. Elite
- Mantén tensión continua en el tríceps sin bloquear arriba ni descansar abajo.
- Controla la bajada hasta el límite del rango útil y empuja con potencia.
- Usa el bench dip como remate de tríceps tras el trabajo pesado, con técnica impecable.

## Leg raises en diagonal acostado

### 1. Primerizo
- Acuéstate boca arriba con las piernas extendidas y los brazos a los lados.
- Levanta las piernas en diagonal con la fuerza del abdomen, sin impulso.
- Baja despacio y repite, manteniendo la zona lumbar pegada al piso.

### 2. Principiante
- Levanta las piernas hasta que los pies queden a la altura de las rodillas.
- No dejes que la espalda baja se arquee al bajar las piernas.
- Respira de forma constante; exhala al subir e inhala al bajar.

### 3. Intermedio
- Sube en 1-2 segundos y regresa lento y consciente en 3 segundos.
- Mantén las piernas rectas o con una ligera flexión de rodilla, sin balanceo.
- Detén el movimiento si sientes el trabajo en la espalda baja en lugar del abdomen.

### 4. Avanzado
- Aumenta el rango de la diagonal sin perder el contacto lumbar con el piso.
- Añade pausa de 1 segundo arriba, con el abdomen contraído al máximo.
- Controla la bajada hasta casi tocar el piso sin apoyar las piernas.

### 5. Elite
- Mantén tensión continua en el abdomen en todo el recorrido, sin descanso abajo.
- Sincroniza la respiración con el tempo para no perder la presión intraabdominal.
- Usa la diagonal para cargar el abdomen de forma asimétrica con control total.

## Remo en polea al abdomen

### 1. Primerizo
- Siéntate frente a la polea baja con las rodillas ligeramente flexionadas y la espalda recta.
- Agarra el asa con agarre cerrado, con ambas manos juntas.
- Tira del asa hacia el abdomen, llevando los codos pegados al cuerpo, y regresa despacio.

### 2. Principiante
- Mantén el tronco firme y erguido; no te balancees hacia adelante y atrás para tirar.
- Aprieta los omóplatos al final del tirón y siente la espalda trabajando.
- Extiende los brazos por completo al regresar sin perder la tensión.

### 3. Intermedio
- Tira en 1 segundo, con pausa de 1 segundo apretando la espalda, y regresa en 2-3 segundos.
- Mantén los codos pegados al cuerpo durante todo el recorrido.
- Exhala al tirar e inhala al regresar, sin encoger los hombros.

### 4. Avanzado
- Controla la fase excéntrica hasta el estiramiento completo del dorsal.
- Ajusta la posición del asiento y el agarre cerrado para mantener la trayectoria recta.
- Progresa subiendo peso solo si el tronco sigue inmóvil y el tirón sigue siendo de espalda.

### 5. Elite
- Mantén la conexión mente-músculo en el dorsal en cada repetición, sin que el bíceps tome el trabajo.
- Usa pausas isométricas en la contracción para medir la fuerza real de la espalda.
- Sincroniza respiración, postura y tirón para que cada repetición sea idéntica.

## Remo en polea alta al pecho

### 1. Primerizo
- Siéntate frente a la polea alta con las rodillas fijas bajo el soporte y la espalda recta.
- Agarra la barra con las manos separadas y los brazos extendidos arriba.
- Tira de la barra hacia el pecho, llevando los codos hacia adelante, y regresa despacio.

### 2. Principiante
- Mantén el pecho abierto y los hombros bajos; no te encorves al tirar.
- Estira los brazos en la medida en que se sienta la espalda y no los brazos.
- No uses impulso del tronco para bajar la barra.

### 3. Intermedio
- Tira en 1 segundo, con pausa breve apretando la espalda, y sube en 2-3 segundos.
- Mantén los codos hacia adelante durante todo el recorrido.
- Exhala al tirar e inhala al subir, con el tronco estable.

### 4. Avanzado
- Controla la subida hasta el estiramiento completo sin perder la tensión en la espalda.
- Ajusta el agarre para sentir el dorsal y no el bíceps en el tirón.
- Progresa con peso solo si el rango completo sigue siendo de espalda.

### 5. Elite
- Mantén la trayectoria de la barra idéntica en cada repetición.
- Usa la pausa en la contracción para verificar que la espalda, no los brazos, hace el trabajo.
- Integra el remo alto como medidor de fuerza de tracción vertical con técnica perfecta.

## DB Remo al pecho con agarre prono

### 1. Primerizo
- Inclina el tronco hacia adelante con la espalda recta y una mancuerna en cada mano.
- Deja los brazos colgando con las palmas hacia atrás (agarre prono).
- Tira de las mancuernas hacia el pecho, llevando los codos hacia atrás, y baja despacio.

### 2. Principiante
- Mantén la espalda recta y el abdomen firme; no redondees la zona lumbar.
- No balancees el tronco para subir el peso.
- Aprieta los omóplatos al final de cada tirón.

### 3. Intermedio
- Tira en 1 segundo, con pausa de 1 segundo arriba, y baja en 2-3 segundos.
- Mantén los codos cerca del cuerpo y la trayectoria recta.
- Exhala al tirar e inhala al bajar.

### 4. Avanzado
- Controla la bajada hasta el estiramiento completo del dorsal sin perder la postura.
- Ajusta el ángulo del tronco para enfatizar la espalda alta o el dorsal.
- Progresa subiendo peso solo si el tronco sigue inmóvil.

### 5. Elite
- Mantén tensión continua en la espalda sin que el impulso tome el trabajo.
- Sincroniza el tirón de ambos brazos para que sea simétrico en cada repetición.
- Usa el agarre prono para cargar la espalda alta con control total del recorrido.

## Jefferson curl

### 1. Primerizo
- Ponte de pie sobre una superficie elevada, con un peso ligero en las manos.
- Baja vértebra por vértebra, dejando que la cabeza y los brazos cuelguen relajados.
- Regresa subiendo despacio, vértebra por vértebra, hasta quedar erguido.

### 2. Principiante
- Haz el movimiento muy lento y controlado en todo el recorrido.
- Mantén la cadera fija; no la muevas hacia adelante o atrás.
- Elige un peso que no provoque hacer fuerza con la espalda alta o los brazos.

### 3. Intermedio
- Baja en 4-5 segundos y sube en 4-5 segundos, sin pausas bruscas.
- Mantén las piernas extendidas o con una flexión mínima y constante.
- Respira de forma constante; no aguantes la respiración en el punto más bajo.

### 4. Avanzado
- Controla cada segmento de la columna al bajar y al subir, sin saltarte ninguno.
- Aumenta el peso solo si la cadera sigue fija y el movimiento sigue siendo lento.
- Detén el descenso en el punto donde pierdas el control segmentario.

### 5. Elite
- Mantén el control segmentario completo con cargas progresivas y tempo lento.
- Usa el Jefferson curl como trabajo de movilidad y fuerza de la cadena posterior.
- Siente cada vértebra en el recorrido; si el movimiento se vuelve global, baja el peso.

---

## Índice

- Bench Press
- Chest Fly
- Strict Press
- Hanging Leg Raise
- Pallof Press
- Kneeling-to-Squat Medicine Ball Chest Pass
- Barbell Row
- Back Squat
- RFESS (Rear Foot Elevated Split Squat)
- Hip Thrust
- Tibial Raises
- Carrera en cinta
- Row 1,000 m
- SkiErg (500 m y 1,000 m)
- Long Run
- Sled Push
- Burpee Broad Jump
- Wall Balls
- Test 1 km carrera
- Test tobillo knee-to-wall
- Elevación talón a una pierna
- Seated Straight Leg Over Kettlebell
- Power Clean
- Devil Press
- Burpees over the DB
- Romanian Deadlift
- Calf raises
- Seated banded tibial curl
- Handstand Hold
- HSW (Handstand Walk)
- Remo apoyado en banco a 45° (agarre prono)
- Remo sentado con agarre cerrado @Air Rhino
- Rear delt con liga
- Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB
- Prueba 1 Km Run @Corredora mecánica
- Bike Erg @Zona 2
- DB Bench Press
- DB Chest Fly
- DB/Bumper Pullover
- DB Strict Press
- Bar dips
- Bench dips
- Leg raises en diagonal acostado
- Remo en polea al abdomen
- Remo en polea alta al pecho
- DB Remo al pecho con agarre prono
- Jefferson curl

Total: 47 movimientos.
