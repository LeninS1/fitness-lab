# Formulario del entrenador — alta de atleta en Mechanics Lab

Especificación del cuestionario que llena **Lenin** para dar de alta
o completar el expediente de un atleta (decisión de Lenin, 21 Dic
2026: la información que viene del entrenador también va por Google
Forms). Recoge toda la información que viene del entrenador para
Mechanics Lab completo: aprobación y código, disciplina y objetivo
aprobado, estructura semanal, consideraciones particulares,
benchmarks, antropometría validada y capacidad articular para HML,
alimentación, ruta de métricas y notas de programación. Lo que viene
del atleta va en su formulario (`FORMULARIO-ALTA-ATLETA.md`); los dos
no se mezclan ni se pisan (matriz de propiedad en
`GLOSARIO-ALTA-ATLETA.md`). La skill `skills/alta_atleta_hyrox/SKILL.md`
procede el alta; este archivo solo especifica el formulario.

**Estado al 21 Dic 2026: creado y publicado, enlace privado.** El
enlace de respuesta **no va en esta repo pública**: cualquiera con el
enlace podría enviar datos como si fuera el entrenador. Lenin lo
tiene en el chat y el ID interno vive en archivo privado local fuera
de la repo. No compartirlo con atletas.

## Reglas del formulario

- Todo opcional salvo la llave de enlace (nombre + correo) y aprobar
  el alta: mucho se mide después y queda «sin dato», nunca inventado.
- **Lenin no escribe al atleta en este formulario** (decisión suya,
  21 Dic 2026: «Prellénalo tú, yo no escribo al atleta»). Los datos
  del atleta se piden en el formulario del atleta; aquí nombre y
  correo son solo la llave de enlace entre las dos respuestas y
  **llegan prellenados**: Muse genera el enlace de este formulario
  con nombre + correo tomados de la respuesta del atleta y se lo
  entrega a Lenin listo para aprobar y llenar lo del entrenador.
  Los identificadores de prellenado y la plantilla del enlace viven
  en archivo privado local, nunca en esta repo.
- El código de 4 dígitos puede venir aquí; se verifica que esté
  libre en Accesos antes de asignarlo y nunca se reproduce en la
  repo.
- Medidas validadas y capacidad articular en reposo son del
  entrenador: mandan para HML sin borrar lo declarado por el atleta.
  La capacidad articular es límite duro (ninguna técnica se sugiere
  para superarla); lo no medido queda «sin dato».
- Objetivo aprobado, marcas validadas y eslabones validados
  coexisten etiquetados con los declarados por el atleta.
- CONSIDERACIONES solo lleva particularidades de ese atleta, nada
  general del sistema.

## Configuración en Google Forms

- **Título:** Mechanics Lab — Alta de atleta (entrenador)
- **Descripción** (texto literal):

  > Formulario del entrenador (Lenin) para dar de alta o completar el expediente de un atleta en Mechanics Lab / Fitness Lab. Se llena después de leer la respuesta del atleta; el enlace con su formulario es nombre + correo. Todo es opcional salvo identificar al atleta y aprobar: lo que aún no se mide queda «sin dato» y se completa después. Este enlace es privado: no se comparte con atletas ni va en la repo pública.

- Publicado y aceptando respuestas, verificado abriendo el enlace el
  21 Dic 2026. Enlace solo para Lenin, fuera de la repo.
- Sin hoja de cálculo vinculada (la API no la vincula); respuestas
  leídas con el conector y depositadas en Sheets por Muse tras la
  aprobación. Nada se crea solo al enviar.
- Se puede llenar más de una vez por atleta (alta primero, medidas
  validadas después): cada envío se enlaza por nombre + correo y la
  respuesta más reciente manda en lo que el entrenador actualice,
  sin borrar el historial de respuestas.

## Secciones y preguntas

### Sección 1 — Identificación y aprobación

La llave de enlace con el formulario del atleta es nombre + correo.
No los escribe Lenin: llegan prellenados en el enlace que Muse le
entrega, tomados tal cual de la respuesta del atleta.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 1 | Nombre completo del atleta | Respuesta corta | Sí | Igual que en su formulario (llega prellenado por Muse; Lenin no lo escribe) | Llave de enlace con el formulario del atleta |
| 2 | Correo del atleta | Respuesta corta | Sí | La llave de enlace entre los dos formularios (llega prellenado por Muse; Lenin no lo escribe) | Llave de enlace con el formulario del atleta |
| 3 | ¿Apruebas el alta? | Opción múltiple | Sí | Sí, dar de alta / No / Pendiente de datos | Registro del alta (sin aprobación no se crea nada) |
| 4 | Código de acceso elegido (4 dígitos) | Respuesta corta | No | Se verifica que esté libre en Accesos antes de asignarlo. Nunca va en la repo | Accesos (Código), tras verificar que esté libre; nunca a la repo |
| 5 | Fecha de alta | Fecha | No |  | Perfil y objetivos (fecha de alta) |

### Sección 2 — Disciplina y objetivo aprobado

El objetivo declarado por el atleta y el aprobado aquí coexisten etiquetados: este no borra el suyo.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 6 | Disciplina confirmada | Opción múltiple | No | HYROX / Gym (fuerza e hipertrofia) / Halterofilia / Carrera / Otra | Perfil y objetivos (disciplina confirmada) |
| 7 | Categoría confirmada | Respuesta corta | No | Ej. Open Men Solo | Perfil y objetivos (categoría confirmada) |
| 8 | Nivel de instrucción | Opción múltiple | No | Principiante / Intermedio / Avanzado / Competidor | Perfil y objetivos (nivel de instrucción), programación |
| 9 | Objetivo aprobado | Párrafo | No | El que manda para programar, con su métrica si aplica | Perfil y objetivos (objetivo aprobado; coexiste con el declarado) |
| 10 | Fecha objetivo | Fecha | No | Evento o fecha del objetivo aprobado | Perfil y objetivos, programación (ciclo) |
| 11 | Foco del ciclo | Respuesta corta | No |  | Perfil y objetivos (foco del ciclo) |
| 12 | Fecha de inicio del ciclo | Fecha | No |  | Programación (ciclo) |

### Sección 3 — Estructura semanal y consideraciones

Solo particularidades de este atleta: nada general del sistema.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 13 | Días asignados | Casillas | No | Lunes / Martes / Miércoles / Jueves / Viernes / Sábado / Domingo | CONSIDERACIONES, programación |
| 14 | Estructura semanal asignada | Párrafo | No | Qué va cada día. Ej. lun arranque+pierna, mar espalda+workout, mié Z2... | Programación (estructura semanal) |
| 15 | Duración de sesión asignada | Respuesta corta | No | Ej. 75 min | CONSIDERACIONES, programación |
| 16 | Consideraciones particulares del atleta | Párrafo | No | Lo particular de él que debe vivir en su pestaña CONSIDERACIONES | CONSIDERACIONES |
| 17 | Movilidad particular | Párrafo | No | Qué movilidad lleva siempre, cuántos ejercicios, zonas | CONSIDERACIONES |
| 18 | Limitaciones interpretadas / movimientos a evitar | Párrafo | No | Tu lectura de su historial: qué se evita, qué se adapta y hasta cuándo | CONSIDERACIONES, programación |

### Sección 4 — Benchmarks y marcas validadas

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 19 | Pruebas control / benchmarks a calendarizar | Párrafo | No | Qué pruebas, con qué requisitos y cada cuánto | Scores, programación (pruebas control calendarizadas) |
| 20 | Fecha de próxima evaluación | Fecha | No |  | Scores, programación |
| 21 | Marcas validadas por el entrenador | Párrafo | No | Las que ya mediste o verificaste, con fecha. Mandan sobre las declaradas sin borrarlas | Scores (marcas validadas; mandan sobre las declaradas sin borrarlas) |

### Sección 5 — HML: antropometría validada

Medidas validadas o corregidas por el entrenador: mandan para el análisis HML sin borrar las declaradas por el atleta. Todo en cm, lo que no se midió queda «sin dato».

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 22 | Estatura validada (cm) | Respuesta corta | No |  | Datos del atleta HML (validada) |
| 23 | Peso validado (kg) | Respuesta corta | No |  | Datos del atleta HML (validado) |
| 24 | Pie L0 validado (cm) | Respuesta corta | No | Talón a punta del dedo más largo | Datos del atleta HML (validado) |
| 25 | Tibia L1 validada (cm) | Respuesta corta | No | Centro de rodilla a tobillo | Datos del atleta HML (validado) |
| 26 | Fémur L2 validado (cm) | Respuesta corta | No | Cadera a centro de rodilla | Datos del atleta HML (validado) |
| 27 | Tronco L3 validado (cm) | Respuesta corta | No | Cadera a punta del hombro | Datos del atleta HML (validado) |
| 28 | Brazo L4 validado (cm) | Respuesta corta | No | Punta del hombro a centro del codo | Datos del atleta HML (validado) |
| 29 | Antebrazo + mano L5 validado (cm) | Respuesta corta | No | Centro del codo a punta del dedo medio | Datos del atleta HML (validado) |
| 30 | Envergadura validada (cm) | Respuesta corta | No |  | Datos del atleta HML (validada) |
| 31 | Método de medición | Respuesta corta | No | Ej. cinta métrica, de pie, medido por Lenin | Datos del atleta HML (método) |
| 32 | Fecha de medición | Fecha | No |  | Datos del atleta HML (fecha) |

### Sección 6 — HML: capacidad articular en reposo

Rango natural medido en reposo, en grados. Es el límite duro: ninguna técnica se sugiere para superarlo. Lo no medido queda «sin dato».

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 33 | Tobillo: dorsiflexión en reposo (grados) | Respuesta corta | No |  | Datos del atleta HML / capacidad articular (límite duro) |
| 34 | Rodilla: flexión / extensión en reposo (grados) | Respuesta corta | No |  | Datos del atleta HML / capacidad articular |
| 35 | Cadera: flexión / rotaciones en reposo (grados) | Respuesta corta | No |  | Datos del atleta HML / capacidad articular |
| 36 | Codo: flexión / extensión en reposo (grados) | Respuesta corta | No |  | Datos del atleta HML / capacidad articular |
| 37 | Hombro: flexión / rotaciones en reposo (grados) | Respuesta corta | No |  | Datos del atleta HML / capacidad articular |
| 38 | Notas de capacidad articular | Párrafo | No | Lado, método (goniómetro, knee-to-wall...), asimetrías | Datos del atleta HML / capacidad articular |

### Sección 7 — HML: análisis de movimiento

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 39 | Movimientos a analizar | Párrafo | No | Prioridad de análisis en el panel HML | Datos del atleta HML, programación |
| 40 | Calibración del video | Opción múltiple | No | Sin calibrar, la cinética métrica es estimada / «sin dato»; los ángulos sí valen — Desde la estatura del atleta / Con objeto de referencia medido / Sin calibrar todavía | Datos del atleta HML (calibración) |
| 41 | Notas de calibración | Párrafo | No | Escala, distancia de cámara, plano de grabación | Datos del atleta HML |
| 42 | Prioridad / orden de análisis | Respuesta corta | No |  | Datos del atleta HML, programación |

### Sección 8 — Alimentación

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 43 | ¿Tiene plan de alimentación? | Opción múltiple | No | Sí, con nutriólogo / Sí, por su cuenta / No / Se le va a dar | Perfil y objetivos, subcarpeta de alimentación |
| 44 | Nutriólogo | Respuesta corta | No |  | Perfil y objetivos |
| 45 | Kcal del plan | Respuesta corta | No | Solo si aplica | Pestaña Alimentación |
| 46 | Macros del plan | Párrafo | No | Carbohidratos, proteína, lípidos, suplementos si aplica | Pestaña Alimentación |
| 47 | Notas de alimentación | Párrafo | No |  | CONSIDERACIONES, pestaña Alimentación |

### Sección 9 — Métricas del reloj

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 48 | Ruta de métricas | Opción múltiple | No | Garmin / COROS / Apple Watch / Otro reloj / Sin reloj | HYROX Control, programación (ruta de métricas) |
| 49 | Banda de FC en el pecho | Respuesta corta | No | Modelo y cuándo la usa, si aplica | HYROX Control, programación |
| 50 | Qué métricas se revisan y cada cuánto | Párrafo | No | Sueño, HRV, readiness, FC reposo... y cadencia de revisión | Programación (contraste de métricas) |
| 51 | Notas de métricas | Párrafo | No |  | HYROX Control |

### Sección 10 — Cierre

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 52 | Notas de programación | Párrafo | No | Criterio para programarle este ciclo | CONSIDERACIONES, programación |
| 53 | Pendientes / datos faltantes | Párrafo | No | Lo que queda «sin dato» y hay que medir o pedir después | Expediente del atleta (pendientes «sin dato») |

Total: 10 secciones, 53 preguntas
(3 obligatorias, 50 opcionales).

## Qué pasa con la respuesta

1. Antes de que Lenin lo abra, Muse le entrega el enlace de este
   formulario **prellenado** con nombre + correo de la respuesta del
   atleta. Lenin no escribe al atleta: solo aprueba y llena lo que
   viene del entrenador.
2. Se lee con el conector y se enlaza con la del atleta por
   nombre + correo.
3. Con aprobación y código, se ejecuta el alta según la skill:
   carpeta, Programa Base («Perfil y objetivos»,
   «CONSIDERACIONES»), HYROX Control, Scores, alimentación si
   aplica, Accesos, GitHub, redespliegue y verificación.
4. Lo que quede «sin dato» (medidas, capacidad articular, marcas)
   se completa con envíos posteriores de este mismo formulario,
   cada vez con el enlace prellenado por Muse.
