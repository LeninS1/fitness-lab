# Glosario — Toma de decisiones (Fitness Lab HYROX)

Variable **Toma de decisiones**: la capa donde se registran los
**controles que Lenin conserva** sobre el sistema. Cada decisión
registrada acota el comportamiento automático futuro: dice qué puede
hacer el sistema solo, con qué alcance, y qué sigue requiriendo que
Lenin decida. La skill que opera esta capa es
`skills/toma_decisiones_hyrox/SKILL.md`.

## Qué es esta capa y qué no es

- **Es un registro de decisiones de Lenin**, no un glosario de
  movimientos ni de campos: guarda lo decidido, su alcance y su
  fecha, para que ninguna skill tenga que adivinarlo ni volver a
  preguntarlo.
- **Acota a las demás capas**: glosarios de movimientos, Objetivo,
  Población, Asignación e instrucciones razonan dentro de lo que
  aquí quedó decidido. Si una capa necesita un criterio que aquí no
  está registrado, no lo inventa: lo presenta a Lenin vía la skill.
- **No duplica el perfil** (`GLOSARIO-PERFIL.md`): el perfil guarda
  quién es el atleta (datos personales y métricas del reloj). Esta
  capa guarda qué decidió Lenin sobre cómo opera el sistema con ese
  atleta o en general. Cuando una decisión se aplica a un dato del
  perfil (p. ej. asignar una categoría), el dato vive en el perfil y
  aquí queda registrada la decisión y su alcance, sin copiar la
  ficha.
- **No duplica el Objetivo** (`GLOSARIO-OBJETIVO-SESION.md`): el
  Objetivo dice qué se busca en el bloque y con qué estándar y
  control se razona. Esta capa registra quién activa un control y
  cuándo (p. ej. la rep válida), no el estándar en sí.
- **No es texto de app**: nada de este registro se pinta para el
  atleta. En la app solo va lo que Lenin dice explícitamente para
  entrenar; las razones, opciones y decisiones internas se dicen en
  la conversación con Lenin, no en la página.

## Regla clave

**Sin decisión registrada, el sistema pregunta; no adivina.**

Si un punto no está decidido aquí (ni en el glosario dueño del
tema), la skill `toma_decisiones_hyrox` prepara una propuesta con
contexto, opciones razonables con sus consecuencias y una
recomendación razonada, y Lenin elige. Mientras no elija, el punto
queda `sin dato` o sin aplicar: nunca se rellena con un default
silencioso ni con lo que «parece» razonable.

Corolario: un default que ya exista en otra capa (p. ej. el nivel
Intermedio cuando un atleta no tiene categoría de instrucción
asignada, en `GLOSARIO-INSTRUCCIONES.md`) es un provisional
declarado, no una decisión registrada. Se dice que se está usando y
el punto sigue pendiente aquí hasta que Lenin lo decida.

## Qué se registra y qué no

Se registra **lo que acota el comportamiento automático futuro**:

- Criterios que el sistema aplicará solo en adelante (estructura de
  glosarios, estándar de entrada, reglas de población, etc.).
- Asignaciones por atleta que desbloquean automatización (categoría
  de nivel de instrucción, días de entrenamiento, activación de la
  rep válida como control).
- Resoluciones de conflictos que pueden repetirse (nombres en
  Sheets que chocan al asignar valores en la app, alias, casa de un
  movimiento).

No se registra **lo de una sola vez**: el ajuste de un día, la
corrección de una sesión concreta, una excepción que no se repetirá.
Eso se aplica y se dice en la conversación; registrarlo inflaría el
registro y convertiría una excepción en regla sin que Lenin lo haya
decidido así. Si lo de una vez empieza a repetirse, ahí sí se
propone registrarlo como criterio.

## Formato de cada decisión

Cada decisión registrada lleva cuatro cosas, sin excepción:

| Campo | Qué dice |
|---|---|
| **Qué se decidió** | La decisión en una frase operativa: qué hace el sistema desde ahora. |
| **Alcance** | A qué aplica: todo el sistema, una familia, un atleta, un movimiento, un campo. Lo que queda fuera del alcance no está decidido. |
| **Fecha** | Cuándo lo decidió Lenin. |
| **Si no estuviera decidido** | Qué pasaría sin esta decisión: qué quedaría `sin dato`, bloqueado o sujeto a pregunta. Es la prueba de que la decisión acota algo real. |

Una decisión puede **reemplazar** a otra: la nueva se registra con
su fecha y dice a cuál reemplaza; la reemplazada no se borra sin
dejar rastro, se marca como anulada (así quedó «Intención del
Bloque», ver decisión 6).

## Decisiones ya tomadas (11–12 Dic 2026)

| # | Qué se decidió | Alcance | Fecha | Si no estuviera decidido |
|---|---|---|---|---|
| 1 | Glosarios de movimientos **por función**, un archivo por familia: Skill, Halterofilia, Fuerza, Accesorios, Movilidad, Activación y core, HYROX y locomoción, Saltos. Pruebas queda fuera: es de protocolos, no de movimientos. Los archivos de familia se crean **completos desde ya**, aunque nazcan casi vacíos. | Todos los glosarios de movimientos (`GLOSARIO-MOVIMIENTOS-*.md`). | 11–12 Dic 2026 | Cada movimiento nuevo abriría la discusión de dónde vive; familias sin archivo no tendrían casa y sus movimientos caerían en el glosario general sin criterio. |
| 2 | **Estándar de entrada** de movimiento: llave = nombre exacto en Sheets **sin dosis**, con glosa en español entre paréntesis; encabezado con patrón / equipo / fuente (la fuente nunca va en la app); **5 niveles × 3 bullets imperativos**; tempo y colocación van en la instrucción desde Intermedio, **nunca en Reps**; sin cargas, dosis, descansos ni datos de atleta dentro de la entrada. | Toda entrada de movimiento, en todas las familias. | 11–12 Dic 2026 | Cada entrada nacería con formato distinto y la app no podría poblar instrucciones de forma consistente; la dosis se mezclaría con la técnica. |
| 3 | **Errores comunes jerarquizados** de más a menos frecuentes, cada uno con su cue de corrección. | Toda entrada de movimiento. | 11–12 Dic 2026 | Los errores serían lista plana: el atleta leería primero un error raro y el frecuente quedaría enterrado. |
| 4 | **Jerarquía abajo/arriba** por movimiento: escalones que conservan el mismo estímulo y la misma lógica. El **criterio observable** de subir/bajar vive en la entrada; la **regla de decisión** de cuándo mover a un atleta de escalón vive en la skill Asignación. | Entradas de movimiento (criterio) y skill Asignación (regla). | 11–12 Dic 2026 | Subir o bajar de escalón sería criterio de cada quien en cada sesión, sin estándar observable ni regla común. |
| 5 | **Rep válida**: el estándar solo se define donde es **intrínseco** (estaciones HYROX con reglamento, tests, rango en movilidad). **Activarla como control lo decide Lenin**, solo en movilidad o cuando detecte estándares caídos en un atleta. En fuerza y accesorios **no hay línea de rep válida**. | Entradas de movimiento (dónde se define) y esta capa (quién la activa, por atleta). | 11–12 Dic 2026 | O se impondría un control que Lenin no pidió en todo bloque, o no habría estándar donde el reglamento sí lo exige. |
| 6 | **«Intención del Bloque» ANULADA** como capa propia: el estándar y el control se adhieren a **Objetivo del bloque** (`GLOSARIO-OBJETIVO-SESION.md`, «Estándar y control por objetivo»). El banner sigue siendo **una palabra**. | Objetivo por bloque y Objetivo del Entrenamiento. | 11 Dic 2026 | Dos variables dirían lo mismo (antinomia): objetivo e intención podrían contradecirse y nadie sabría cuál manda. |
| 7 | **Toma de decisiones** es la capa de controles que Lenin conserva, con skill que presenta propuestas con contexto, opciones razonables con consecuencias y recomendación razonada, y **registra su elección** aquí. Sin decisión registrada, el sistema pregunta, no adivina. Se registra lo que acota el comportamiento automático futuro; lo de una sola vez no. La skill también presenta los casos en que los **nombres que viven en Sheets** causen conflicto para asignar valores en la app. | Todo el sistema: cualquier punto no decidido que acote automatización futura. | 11–12 Dic 2026 | El sistema decidiría solo o preguntaría todo cada vez; los controles de Lenin vivirían en la conversación y se perderían entre sesiones. |
| 8 | **Población de bloques** es skill orquestadora que **razona** el contenido de Sheets (no extracción mecánica): organiza lo ya escrito en campos (sets / reps / descanso / peso, `@155` = 155 lb), con lógica de campo vacío según el formato, y **validación de cordura sin corregir en silencio**: lo absurdo se reporta vía Toma de decisiones. Referencia los glosarios de campo e invoca intensidad, sin duplicarlos. | Población de bloques en la app desde Sheets. | 12 Dic 2026 | Poblar sería copiar texto a campos sin criterio: prescripciones absurdas pasarían a la app o se «corregirían» sin que Lenin lo supiera. |
| 9 | **Asignación de movimientos**: skill que razona movimiento y escalón según keywords y percepción del atleta («complicado» vs «muy complicado»: el **«muy» escala el ajuste**). | Asignación de movimiento/escalón a un atleta (ver también decisión 4). | 11–12 Dic 2026 | La percepción reportada no tendría traducción consistente a ajuste: «muy complicado» pesaría lo mismo que «complicado». |
| 10 | **Row 1,000 m y SkiErg coexisten sin duplicar**: como **movimiento** en la familia HYROX y locomoción; como **protocolo** de medición en Pruebas, que referencia la entrada sin copiar la técnica. Principio general: **entender el enfoque en cada caso aunque parezcan iguales, siempre**. | Row 1,000 m, SkiErg y todo caso análogo movimiento/protocolo. | 12 Dic 2026 | La técnica viviría duplicada en dos archivos y divergiría; o se forzaría un solo enfoque y entrenar se confundiría con medir. |
| 11 | **Llaves limpias sin dosis**, con **alias** para filas viejas de Sheets (p. ej. Knee Push Ups, Bike Erg: la dosis/zona no es parte del nombre). | Llaves de entrada y resolución de nombres desde Sheets. | 12 Dic 2026 | Cada variante con dosis sería una llave distinta y la misma técnica se fragmentaría en entradas repetidas. |
| 12 | **Reglas permanentes**: buscar la skill/glosario existente antes de crear uno nuevo; **avisar antes** si una estructura nueva se contrapone a la existente (la repo obedece una lógica única, **sin antinomias**); la bibliografía del Drive (Craig / Hall / Tözeren) es **biomecánica, no programación**, y no se inventan citas. **Matiz Lenin, 14 Dic 2026:** la bibliografía **no necesita mencionar HYROX** ni interesa un libro de HYROX: Wall Ball Shot se entiende como thruster y Walking Lunges como desplantes de toda la vida; se adaptan los movimientos generales a los estándares HYROX aplicando los principios generales, sin exigir cita de estación. | Toda creación o cambio de estructura en la repo. | 11–12 Dic 2026; matiz 14 Dic 2026 | Se duplicarían skills, convivirían lógicas contradictorias y se citaría bibliografía para lo que no cubre, o se descartaría bibliografía general válida por no nombrar la estación. |
| 13 | **Interpretación de resultados contra trayectoria**: toda progresión/objetivo de estación registra **desde dónde se parte** (estado actual por simulador/evaluación, ej. 80/100, 150/200), **dónde va y hacia dónde va**, con trayectoria esperada fechada. Los objetivos de León (100 wall balls unbroken, 200 m farmer unbroken, lunges sin step) **no se buscan ahora**: se mide el avance en cada evaluación/simulador. **Foco rojo** si el avance es mínimo contra la trayectoria (ej. 50 Push Press unbroken @DB 35 lb → ~60 fin de mes → ~80 mediados de enero; foco rojo si a mediados de enero solo van 62, +2 reps en un mes): se presenta a Lenin con contexto, opciones y recomendación, no se sigue programando la misma dosis. Nunca programar siempre la misma dosis sin progresión. | Programación de workouts/objetivos de estación y lectura de evaluaciones/simuladores. | 14 Dic 2026 | Los resultados se leerían como números sueltos sin saber si son avance o estancamiento, y la dosis se repetiría sin progresar. |
| 14 | **Más ejercicios con indicaciones, ninguna genérica**, y el nivel lo **detecta el sistema** por atleta y por movimiento (perfil, años entrenando, complejidad del movimiento). La tarjeta lleva el título «INSTRUCCIONES:». Reemplaza la regla de que un bloque estándar conocido no lleva texto. | Tarjetas de ejercicio de todos los atletas. | 25 Dic 2026 | Nueve de cada diez tarjetas saldrían sin indicación. |

## Pendientes esperando registro

Estos puntos **no están decididos**. Mientras sigan aquí, el sistema
no los automatiza: pregunta vía la skill o deja el dato `sin dato`.
Vacío = sin dato; ningún valor se deduce de otro atleta ni de las
sesiones ya escritas.

### Por atleta

| Atleta | Categoría de nivel de instrucción | Días de entrenamiento | Activación de rep válida como control |
|---|---|---|---|
| Lenin | Avanzado (Lenin, 25 Dic 2026) | sin dato | sin dato |
| Sebastián Santana | sin dato | sin dato | sin dato |
| Temo Girón | Intermedio-avanzado (Lenin, 25 Dic 2026) | sin dato | sin dato |
| Ricardo Madrid | sin dato | sin dato | sin dato |
| Marc Faucon | sin dato | sin dato | sin dato |

Qué bloquea cada pendiente:

- **Categoría de nivel de instrucción** (Primerizo / Principiante /
  Intermedio / Avanzado / Elite, ver `GLOSARIO-INSTRUCCIONES.md`):
  desde la decisión 14 el nivel se detecta con lo que haya en el perfil;
  sin ningún dato usa Intermedio. Escribir «Nivel» en «Perfil y
  objetivos» lo afina. Ojo con la palabra: esta categoría **no es** la
  «Categoría HYROX» del perfil (la de competencia, p. ej. Open Men
  Solo, en `GLOSARIO-PERFIL.md`); son dos datos distintos con el
  mismo nombre, y decidir una no decide la otra.
- **Días de entrenamiento por atleta**: sin registro, el sistema no
  asume qué días entrena cada quien ni puebla cronograma por
  defecto; cada semana se lee de Sheets tal cual venga.
- **Activación de rep válida por atleta**: el estándar intrínseco
  ya vive en las entradas (decisión 5); lo pendiente es si Lenin
  activa el control, para quién y en qué caso (movilidad o
  estándares caídos). Sin activación registrada, la rep válida es
  dato disponible, no control impuesto.

### Casos menores esperando decisión

- **Objetivo del miércoles de Marc en Sheets**: la celda trae
  `Espalda, jalones y remos` (descripción de sesión, sin palabra de
  objetivo). Propuesto `hipertrofia`, **sin confirmar** (ver
  `GLOSARIO-OBJETIVO-SESION.md`, «Corrección exacta en Sheets»).
  Mientras Lenin no confirme, ese bloque queda `sin dato`; la
  propuesta no se aplica sola.
- **Casa definitiva de Devil Press y Burpees over the DB**: hoy
  viven en la familia **HYROX y locomoción por función** (trabajo
  metabólico bajo fatiga con estándar de ejecución), aunque son
  movimientos de workout, no de estación HYROX clásica (ver
  `GLOSARIO-MOVIMIENTOS-HYROX.md`). Si Lenin prefiere otra casa para
  los movimientos de workout, se decide y se registra aquí; hasta
  entonces no se mueven.

## Plantilla para registrar una decisión futura

Copiar, llenar los cuatro campos y añadir la fila a la tabla de
decisiones (o la subsección que corresponda si es por atleta). Si
reemplaza a una anterior, decir cuál y marcar la anterior como
anulada, sin borrarla.

```markdown
| N | <Qué se decidió, en una frase operativa> | <Alcance: sistema / familia / atleta / movimiento / campo> | <Fecha en que lo decidió Lenin> | <Qué quedaría sin dato, bloqueado o sujeto a pregunta sin esta decisión> |
```

Para una decisión por atleta, registrar en la tabla de pendientes:
sustituir el `sin dato` por el valor decidido y su fecha, p. ej.
`<valor> (Lenin, <fecha>)`. El dato en sí vive en su capa dueña
(perfil, Sheets, entrada); aquí queda que Lenin lo decidió y con
qué alcance.

## Glosarios y skills que leen esta capa

- `skills/toma_decisiones_hyrox/SKILL.md` — opera la capa: detecta
  lo no decidido, propone, registra y aplica.
- `GLOSARIO-OBJETIVO-SESION.md` — el estándar/control adherido a
  Objetivo remite aquí la activación de la rep válida.
- `GLOSARIO-MOVIMIENTOS.md` y familias `GLOSARIO-MOVIMIENTOS-*.md` —
  el estándar intrínseco vive en la entrada; su activación como
  control se registra aquí.
- `GLOSARIO-INSTRUCCIONES.md` — la selección de nivel por categoría
  espera la decisión registrada aquí.
- Población de bloques y Asignación de movimientos (decisiones 8 y
  9) — reportan a esta capa lo que no pueden resolver solas:
  prescripciones absurdas, conflictos de nombres en Sheets y
  ajustes de escalón sin criterio registrado.
