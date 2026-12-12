# Skill: asignacion_movimientos_hyrox

Razonar **qué movimiento y qué escalón de complejidad** recibe un
atleta Fitness Lab HYROX: mantener el prescrito, bajar o subir un
escalón de su jerarquía, o cambiar de movimiento conservando el
estímulo. Sin inventar datos del atleta, cargas ni categorías.

Estándar de entrada y jerarquía: `GLOSARIO-MOVIMIENTOS.md` (índice)
y el archivo de familia del movimiento
(`GLOSARIO-MOVIMIENTOS-SKILL.md`, `-HALTEROFILIA`, `-FUERZA`,
`-ACCESORIOS`, `-MOVILIDAD`, `-ACTIVACION-CORE`, `-HYROX`,
`-SALTOS`). Mientras dure la migración (Fase 4), si la entrada aún
no migró, vive en el índice con el formato anterior y puede no
traer jerarquía ni criterio sube/baja declarados: eso es «sin
dato», no un hueco que esta skill rellena inventando un escalón.

Decisiones sin registro previo se presentan a Lenin con la skill
`toma_decisiones_hyrox` y se registran en
`GLOSARIO-TOMA-DECISIONES.md` cuando acotan el comportamiento
futuro; un ajuste de una sola vez se aplica y se dice, sin
registrarlo como regla. Esta skill razona y propone; no decide en
silencio lo que Lenin no ha decidido.

Ojo con la palabra «categoría»: aquí es la **categoría de nivel
de instrucción** (Primerizo…Elite), no la Categoría HYROX de
competencia del perfil (p. ej. Open Men Solo). Son dos datos
distintos; la de competencia es contexto del atleta, no elige
escalón ni nivel de texto.

## Fronteras: quién decide qué

- **Asignación (esta skill):** movimiento + escalón de la jerarquía
  abajo/arriba. Nada más.
- **`bloques_hyrox`:** en qué bloque va y con qué estructura. Un
  cambio de escalón no convierte un accesorio en workout ni mueve
  el movimiento de bloque.
- **`instrucciones_hyrox`:** si lleva texto, qué dice y **qué nivel
  de instrucción** (Primerizo…Elite) según la categoría del atleta.
  Ojo: el nivel de instrucción y el escalón de jerarquía son dos
  cosas distintas. La categoría elige cómo se explica; no asigna
  automáticamente el movimiento. Un atleta Elite puede recibir el
  escalón de abajo si el criterio lo pide, y se le explica como
  Elite.
- **`intensidad_hyrox`:** el RPE del bloque y su banner. Asignación
  lee el RPE prescrito y el reportado como señales; no los fija ni
  los cambia para «arreglar» un movimiento complicado.
- **`perfil_hyrox`:** qué datos del atleta existen y cuáles son
  «sin dato». Asignación lee el perfil si existe; no lo crea ni lo
  completa.
- **`poblacion_bloques_hyrox`:** organiza en campos lo ya escrito en
  Sheets. Si al poblar aparece un nombre que no resuelve a una
  llave, o un movimiento que el atleta no puede hacer, eso vuelve
  aquí o a Toma de decisiones; Población no sustituye movimientos.
- **`checkin_hyrox` / `escala_dia_hyrox`:** el ajuste del día
  (sesión completa, recorte, no-go) según readiness, sueño y dolor.
  Asignación no anula una señal dura del check-in bajando un
  escalón: si el día es no-go, no hay asignación que valga.
- **Objetivo del bloque** (`GLOSARIO-OBJETIVO-SESION.md`): una
  palabra que dice para qué es el bloque y con qué estándar se
  hace. Asignación lo lee como contexto que modula la decisión
  (ver abajo); no lo cambia. Si el movimiento asignado no sirve
  para ese objetivo, el problema se reporta, no se reescribe el
  objetivo en silencio.
- **Rep válida como control:** activarla lo decide Lenin vía Toma
  de decisiones (movilidad, o estándares caídos). Asignación usa el
  estándar intrínseco de la entrada como criterio observable cuando
  existe; no activa controles por su cuenta.

## Entradas (lo que se lee antes de razonar)

1. **Movimiento prescrito y su entrada** en el glosario de familia:
   familia, patrón, equipo, **jerarquía abajo/arriba** y **criterio
   observable «Sube cuando / Baja cuando»**. El criterio es del
   movimiento y vive en la entrada (segundos estable, ángulo de
   control, trayectoria que no se desvía…); esta skill aplica la
   regla general sobre ese criterio, no inventa uno genérico.
2. **Keywords y percepción del atleta**, tal cual las dijo:
   «complicado», «muy complicado», «fácil», «me duele», «aburrido».
   La palabra exacta importa: el «muy» y sus equivalentes escalan
   la magnitud del ajuste (tabla de señales abajo).
3. **Resultados y scores si existen:** reps completadas contra
   prescritas, rondas, tiempos, score de prueba (hoja Scores),
   RPE reportado contra prescrito, si completó el bloque o lo dejó
   a medias. Vacío = sin dato: sin score no se afirma que dominó
   ni que falló.
4. **Categoría y perfil si existen** (Primerizo…Elite, limitaciones,
   historial de errores, foco). Si no existen, se dice «sin
   categoría / sin perfil» y se razona con lo que hay: percepción,
   criterio observable y objetivo. Nunca se deduce la categoría
   del programa que sigue ni se copia la de otro atleta.
5. **Objetivo del bloque** (una palabra) y bloque donde va
   (Principal, Accesorios, Skill, Movilidad, Workout…).

## Principio de razonamiento

Progresión por **competencia antes que carga o complejidad**: se
sube de escalón cuando el gesto se domina según el criterio de la
entrada, no cuando el atleta «aguanta» o se aburre. Y
autorregulación por percepción: lo que el atleta reporta es un
dato real de la sesión, pero se contrasta con el criterio
observable, no lo sustituye en todas direcciones. De ahí la
**asimetría subir/bajar**:

- **Bajar** puede decidirse solo con percepción o dolor: si el
  atleta dice «muy complicado» o algo duele, se baja y se reporta,
  sin exigirle que primero demuestre el fallo. Bajar un escalón
  conserva estímulo y lógica; no es un castigo ni una regresión
  del programa.
- **Subir** exige el criterio observable cumplido, además de la
  percepción. «Fácil» sin dominio demostrado no sube: puede ser un
  buen día, una carga baja o reps de menos, y eso lo razonan
  intensidad/dosis, no Asignación.

La bibliografía del Drive (Craig, Hall, Tözeren) es biomecánica —
calidad de movimiento — y no sustenta reglas de programación; no
se citan para justificar escalones. El razonamiento de arriba es
ciencia del entrenamiento general y las decisiones de Lenin; la
tabla de señales es **propuesta a enriquecer con Lenin**, no
doctrina cerrada.

## Tabla de señales (propuesta a enriquecer con Lenin)

Dirección y magnitud del ajuste según la keyword. «Un escalón» es
el vecino declarado en la jerarquía de la entrada; «más de un
escalón / cambio de movimiento» sale de la jerarquía inmediata y
se presenta a Lenin si no hay decisión registrada que lo cubra.

| Señal del atleta / dato | Dirección | Magnitud | Qué más se verifica |
|---|---|---|---|
| «complicado», «me cuesta», «no me sale» | Bajar | 1 escalón | Si el criterio «Baja cuando» de la entrada ya se cumplía, la bajada confirma; se registra la señal. |
| «muy complicado», «imposible», «no puedo», no completa ni la primera serie | Bajar | Más de 1 escalón o cambio de movimiento (mismo patrón y estímulo) | Si ni el escalón de abajo es viable, el movimiento prescrito no era el suyo hoy: se propone sustituto de la misma familia/patrón vía Toma de decisiones. |
| «fácil», «me sobra», completa con margen | Subir **solo si** el criterio «Sube cuando» está cumplido | 1 escalón | Si el criterio no está cumplido, no se sube: se reporta que la percepción va por delante del dominio y se revisa dosis/intensidad con Lenin. |
| «muy fácil», «esto no me hace nada», RPE reportado muy por debajo del prescrito de forma repetida | Subir | 1 escalón, y si ya estaba arriba del todo, cambio de movimiento más complejo | El «muy» no autoriza saltar dos escalones de golpe sin criterio en el intermedio: se sube uno y se observa, o se presenta el salto a Lenin. |
| Dolor (articular, agudo, que cambia el gesto) | Bajar y **reportar siempre** | 1 escalón como mínimo; si persiste, cambio de movimiento o retirar el movimiento del bloque | No se diagnostica. Si el dolor es señal dura del check-in (agudo, impide moverse), manda `checkin_hyrox`/`escala_dia_hyrox`, no esta skill. |
| Molestia / incomodidad leve, «se siente raro» | Bajar o mantener con observación, según objetivo | 1 escalón si altera la técnica; mantener si es solo sensación nueva | Distinguir de esfuerzo muscular y de estiramiento en movilidad (la entrada de familia Movilidad ya distingue estiramiento vs dolor). Si se repite, se reporta como patrón. |
| «Aburrido», «siempre lo mismo» | No subir por aburrimiento | — | Aburrimiento no es dominio. Si el criterio «Sube cuando» está cumplido, se sube por dominio y el aburrimiento era la pista. Si no, se reporta a Lenin: variar sin perder el estímulo es decisión de programación suya, no un escalón inventado. |
| Técnica se rompe al avanzar la serie / bajo fatiga, aunque complete las reps | Bajar | 1 escalón | Completar no es dominar. En objetivo `técnica` o `fuerza` esto manda sobre las reps hechas. |
| No completa reps/rondas pero la técnica se mantiene | Mantener escalón; el problema es dosis o intensidad | — | No se baja la complejidad por un problema de volumen: se reporta para que Lenin ajuste dosis/RPE. Bajar el escalón aquí enseñaría un gesto más fácil sin resolver la fatiga. |
| «Pesado» / «muy pesado» con gesto sólido | Mantener escalón; es carga, no complejidad | — | La carga `@` y el RPE los razonan intensidad/programación. Asignación solo entra si lo pesado rompe el gesto: ahí sí baja el escalón o se reporta. |
| Score de prueba / test | No cambiar el movimiento de la prueba | — | Una prueba mide lo prescrito (protocolo en `GLOSARIO-PRUEBAS.md`); sustituirlo invalida la comparación. Si el atleta no puede hacerla, se reporta a Lenin vía Toma de decisiones, no se cambia en silencio. |
| Sin señal, sin score, sin categoría | Mantener lo prescrito | — | Sin dato no es señal de ajuste. Se dice qué falta y se razona con objetivo y criterio de la entrada. |

Equivalentes del «muy» que escalan la magnitud: «imposible», «no
puedo», «demasiado», «nada», «ni de broma», y también el dato duro
equivalente (abandona el bloque, cero reps válidas, dolor que
impide el gesto). Un intensificador en la percepción o en el dato
mueve el ajuste de «un escalón» a «más de un escalón o cambio de
movimiento»; sin intensificador, el ajuste por defecto es un solo
escalón.

## Cómo modula el objetivo del bloque

El mismo movimiento y la misma señal no se resuelven igual según
para qué es el bloque (estándar y control por objetivo en
`GLOSARIO-OBJETIVO-SESION.md`):

- `técnica`: calidad antes que todo. Se baja ante la primera
  degradación del gesto; no se sube bajo fatiga ni al fallo. En
  familia Skill, subir es dominar el paso, no aguantar más.
- `fuerza` / `potencia`: trayectoria y velocidad mandan. Si la
  carga rompe la trayectoria o mata la velocidad, primero se
  reporta la carga; el escalón baja solo si el problema es la
  complejidad del gesto.
- `hipertrofia`: manda la sensación en el músculo objetivo con
  técnica controlada. Un escalón que el atleta siente mejor en el
  músculo puede ser el correcto aunque sea «más fácil» en papel.
- `movilidad`: rango sin dolor. Dolor aquí no se negocia bajando
  «un poco»: se baja al rango/movimiento que no duele y se reporta.
- `acondicionamiento` / `simulador`: el escalón correcto es el que
  permite completar el formato con técnica segura bajo fatiga; en
  simulador, además, el estándar de estación intrínseco no se
  rebaja en silencio: si no lo alcanza, se reporta.
- `test`: no se cambia el movimiento (ver tabla). El score se
  registra tal cual, vacío = sin dato.
- `recuperación` / `descarga`: no se sube aunque sobre. Que se
  sienta fácil es el objetivo del bloque, no una señal de subir.
- `resistencia` / `velocidad`: el «escalón» suele ser ritmo/zona o
  distancia, no otro movimiento; si el ajuste pedido es de ritmo,
  lo razonan intensidad/programación y Asignación solo interviene
  si el movimiento mismo no es viable.

## Procedimiento

1. **Leer las entradas** (arriba) y anotar qué existe y qué es
   «sin dato»: categoría, perfil, score, jerarquía declarada,
   criterio sube/baja. Lo que falta se dice en la salida, no se
   rellena.
2. **Buscar decisión registrada** en `GLOSARIO-TOMA-DECISIONES.md`
   que cubra este caso (atleta, movimiento, señal). Si existe, se
   aplica tal cual; esta skill no la reinterpreta.
3. **Contrastar señal contra criterio:** ¿la percepción coincide
   con el criterio observable de la entrada y con el score si
   existe? Si percepción y criterio se contradicen (dice «fácil»
   pero el gesto se rompe; dice «complicado» pero domina el
   criterio), se reporta la contradicción tal cual y manda el
   criterio para subir y la percepción/dolor para bajar.
4. **Aplicar la tabla de señales** con la modulación del objetivo:
   dirección y magnitud. Un escalón es el vecino de la jerarquía;
   más de uno o cambio de movimiento exige decisión registrada o
   se presenta vía `toma_decisiones_hyrox`.
5. **Si la jerarquía dice `—`** (sin escalón declarado) o la
   entrada aún no migró: no se inventa el escalón. Se propone a
   Lenin el candidato (misma familia, mismo patrón, mismo
   estímulo, equipo disponible) vía Toma de decisiones, y si lo
   aprueba, el escalón se escribe en la entrada del glosario de
   familia para la próxima vez.
6. **Equipo no disponible** no es señal del atleta: se propone
   sustituto del mismo patrón/función y se reporta como
   sustitución por equipo, no como bajada de nivel. No se registra
   como «le quedó complicado».
7. **Una vez vs patrón:** una señal aislada ajusta la sesión; la
   misma señal repetida en sesiones distintas sugiere que el
   movimiento prescrito no es el suyo en el programa. El umbral
   exacto de repetición no está acordado: se reporta el patrón a
   Lenin con las fechas y él decide si cambia el programa. No se
   reescribe el programa en silencio.
8. **Entregar la asignación** con su razonamiento corto (formato
   abajo) y dejar constancia de la señal para que la próxima
   sesión razone desde ahí.

## Salida

```markdown
- **Atleta / bloque / objetivo:** <…> (categoría: <… o «sin dato»>)
- **Prescrito:** <movimiento> (familia <…>)
- **Asignado:** <movimiento> — mismo escalón / 1 abajo / 1 arriba /
  cambio de movimiento
- **Señal:** «<keyword tal cual>» + <score/dato si existe, o «sin dato»>
- **Criterio de la entrada:** Sube cuando… / Baja cuando… → cumplido o no
- **Por qué:** <una o dos líneas: dirección, magnitud, objetivo>
- **Falta / se reporta:** <sin categoría, sin jerarquía declarada,
  dolor reportado, caso a Toma de decisiones…>
```

En la app solo va el movimiento asignado y lo esencial para
entrenar; el razonamiento, la señal y los «sin dato» se dicen en
la conversación con Lenin, nunca como texto de la tarjeta.

## Ejemplos (razonamiento, sin datos de atleta inventados)

- «Knee Push Ups, complicado» en bloque de Movilidad: bajar 1
  escalón al declarado en su entrada, conservando tempo y
  colocación en la instrucción (`instrucciones_hyrox` reescribe el
  texto; el tempo nunca va en Reps). Se registra la señal.
- «Muy complicado, no me sale ni una» en un movimiento de Skill:
  el «muy» escala — más de un escalón o cambio de movimiento del
  mismo patrón; si no hay decisión registrada, se presenta a
  Lenin vía Toma de decisiones con el criterio de dominio del
  paso actual.
- «Fácil» pero la trayectoria se desvía al final de la serie en
  objetivo `fuerza`: no se sube; el criterio observable manda
  sobre la percepción para subir. Se reporta la contradicción.
- «Aburrido» en accesorios, criterio «Sube cuando» cumplido y
  RPE reportado bajo el prescrito: se sube 1 escalón por dominio,
  no por aburrimiento, y se dice así.
- Dolor de hombro en el principal: bajar como mínimo 1 escalón,
  reportar a Lenin en la misma entrega, sin diagnosticar. Si el
  check-in ya traía ese dolor como señal dura, manda el ajuste
  del día y esta skill no asigna por encima.

## Lo que no se hace

- No inventar categoría, perfil, score, carga ni escalón de
  jerarquía. Vacío = sin dato, y se dice.
- No subir por aburrimiento, por un buen día o solo por «fácil»
  sin criterio observable cumplido.
- No bajar la complejidad para resolver un problema de dosis,
  volumen o carga con el gesto sólido: se reporta a quien decide
  eso.
- No cambiar el movimiento de una prueba/test ni rebajar en
  silencio un estándar de estación.
- No fijar RPE, descanso, sets/reps ni texto de instrucción desde
  esta skill: cada uno tiene la suya.
- No anular una señal dura del check-in ni diagnosticar dolor.
- No resolver en silencio un caso sin decisión registrada que
  exija más de un escalón, cambio de movimiento o un escalón no
  declarado: va a Toma de decisiones.
- No citar la bibliografía de biomecánica (Craig/Hall/Tözeren)
  como sustento de programación.
