# Formulario del atleta — alta en Mechanics Lab / Fitness Lab

Especificación exacta del cuestionario que se le envía al atleta nuevo
(decisión de Lenin, 21 Dic 2026: formulario-primero, se le manda un
enlace y él lo llena). Este formulario recoge **toda la información
que viene del atleta** para el proyecto completo, Mechanics Lab:
Fitness Lab (programación), HML (antropometría, video y análisis de
movimiento), alimentación y métricas del reloj. Lo que viene del
entrenador va en el otro formulario, especificado en
`FORMULARIO-ENTRENADOR-ATLETA.md`; los dos no se mezclan ni se pisan
(ver matriz de propiedad en `GLOSARIO-ALTA-ATLETA.md`). La skill
`skills/alta_atleta_hyrox/SKILL.md` procede el alta; este archivo solo
especifica el formulario del atleta. Si cambia una pregunta, se toca
este archivo y el formulario real en el mismo movimiento.

**Estado al 21 Dic 2026: creado, ampliado y publicado.** La primera
versión (37 preguntas) se amplió el mismo día por orden de Lenin
(«falta info, peso, altura, medida de tibia, fémur, etc (eslabones),
días que entrena actualmente por semana, etc, piensale»): peso y
altura ya estaban y quedaron visibles con unidades en «Datos
físicos», y se agregaron eslabones L0-L5 declarados, entrenamiento
actual, historial de lesiones, movilidad percibida, consentimiento
de video HML y demás huecos de Mechanics Lab. Como el ID interno de
la primera versión no quedó registrado y Drive no lo localiza, la
ampliación se hizo recreando el formulario completo: **el enlace
vigente es el de abajo y sustituye al primero** (Leonardo Valdéz aún
no respondía; si alguien llena el enlace viejo, su respuesta se lee
en la interfaz de Forms y se le pide que use el vigente). Primer
caso: Leonardo Valdéz, pendiente de llenarlo, de la aprobación de
Lenin y de su formulario de entrenador. No se le crea carpeta, Sheet,
usuario ni código antes de eso.

## Reglas del formulario

- Corto pero completo: obligatorias solo 21 de 64;
  todo lo demás es opcional y, si no lo sabe o no lo tiene, queda
  «sin dato», nunca inventado.
- Nunca se piden contraseñas ni credenciales (reloj, correo,
  gimnasio, apps). El acceso a Fitness Lab lo crea Lenin con un
  código de 6 dígitos; el formulario no crea usuario ni código.
- Peso (kg) y altura (cm) son obligatorios y van con unidades.
- Eslabones L0-L5, envergadura y composición son **medidas
  declaradas por el atleta**, opcionales, con instrucción de cómo
  medirse con cinta. Quedan etiquetadas como declaradas, pendientes
  de validación: las medidas validadas del formulario del entrenador
  mandan para HML sin borrar las declaradas.
- Días que entrena **actualmente** y días **disponibles** para el
  programa nuevo son preguntas distintas y coexisten.
- La FC máxima solo se pide si ya la conoce. Nunca 220 − edad.
- Consentimiento de video HML aparte del consentimiento general:
  sin su sí no se le graba ni se analiza su video.
- Respuestas privadas, aislamiento total por atleta. No necesita
  cuenta de Google; el correo se pregunta como campo y es la llave
  de enlace con el formulario del entrenador.

## Configuración en Google Forms

- **Título:** Fitness Lab — Alta de atleta
- **Descripción para el atleta** (texto literal):

  > Bienvenido a Mechanics Lab / Fitness Lab. Llena este formulario una sola vez para crear tu perfil completo y programar tu entrenamiento con tus datos reales. Te toma unos 8 minutos. Lo obligatorio es lo mínimo; lo demás, si no lo sabes o no lo tienes, déjalo en blanco: queda como «sin dato» y no pasa nada. No te pedimos ninguna contraseña. Tus respuestas solo las ve tu entrenador para programarte y analizar tu movimiento.

- **Enlace vigente de respuesta** (publicado y aceptando respuestas,
  verificado abriendo el enlace el 21 Dic 2026):
  https://docs.google.com/forms/d/e/1FAIpQLSdSqzhEmGWq_-fHFOnPIsRkPfY8e6TVp0ZCMoVKnyaFnaZGtg/viewform
- Nunca se comparte el enlace de edición. El ID interno del
  formulario se guarda fuera de la repo, en archivo privado local,
  para poder editarlo y leer respuestas con el conector.
- Sin inicio de sesión obligatorio ni recopilación automática de
  correo; no se limita a una respuesta. Sin hoja de cálculo
  vinculada: la API de Forms no la vincula (vincularla es opcional
  desde la interfaz y nunca se comparte con atletas); las respuestas
  se leen con el conector de Google Forms y el depósito en Sheets lo
  hace Muse tras la aprobación de Lenin, no es automático al enviar.
- Mensaje de confirmación: la API no lo fija; queda el
  predeterminado de Google salvo que Lenin pegue el texto deseado en
  Configuración > Presentación («Listo, ya tenemos tus datos. Lenin
  revisa tu alta y te entrega tu código de acceso a Fitness Lab.»).
- Sin validación de formato por API: la ayuda indica formato y
  unidades; al leer la respuesta se revisa que el dato tenga sentido
  antes de volcarlo.

## Secciones y preguntas

Tipos: respuesta corta, párrafo, opción múltiple, casillas,
desplegable, fecha. El destino dice a dónde va cada respuesta:
«Perfil y objetivos» y «CONSIDERACIONES» de su Programa Base, archivo
privado de Accesos, Datos del atleta HML (expediente biomecánico),
Scores, programación (insumo, no se imprime en la app) o registro
del alta.

### Sección 1 — Identidad y contacto

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 1 | Nombre completo | Respuesta corta | Sí | Como quieres que aparezca en tu perfil | Accesos (Atleta), ATHLETES, carpeta y Sheets |
| 2 | ¿Cómo quieres que te llamemos? | Respuesta corta | No | Nombre corto o apodo para tu perfil. Ej. Leo | ATHLETES (`short`), Perfil y objetivos |
| 3 | Correo electrónico | Respuesta corta | Sí | El que revisas; ahí te llega lo de tu cuenta. Es la llave que enlaza tu formulario con el de tu entrenador | Accesos (Correo); llave de enlace con el formulario del entrenador |
| 4 | WhatsApp (con lada) | Respuesta corta | No | Solo para coordinar tu entrenamiento | Perfil y objetivos (contacto) |
| 5 | Ciudad donde entrenas | Respuesta corta | No | Ciudad y, si quieres, tu gimnasio | Perfil y objetivos |

### Sección 2 — Disciplina y objetivo

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 6 | Disciplina principal | Opción múltiple | Sí | HYROX / Gym (fuerza e hipertrofia) / Halterofilia / Carrera / Otra | Perfil y objetivos, programación |
| 7 | Si compites en HYROX, ¿en qué categoría? | Respuesta corta | No | Ej. Open Men Solo, Pro Women Doubles. Si no compites, déjalo en blanco | Perfil y objetivos (categoría declarada) |
| 8 | Objetivo principal | Párrafo | Sí | Qué quieres lograr, en tus palabras. Ej. bajar de 70 min en HYROX, ganar músculo, tu primer evento | Perfil y objetivos (objetivo declarado por el atleta) |
| 9 | ¿Tienes evento o fecha objetivo? | Respuesta corta | No | Nombre del evento y fecha, si ya la tienes. Si no, en blanco | Perfil y objetivos, programación (ciclo) |
| 10 | Otros eventos o viajes próximos que afecten tu entrenamiento | Párrafo | No | Competencias, viajes o fechas en las que no podrás entrenar igual | CONSIDERACIONES, programación (ciclo) |
| 11 | Foco de este ciclo | Respuesta corta | No | En qué quieres enfocarte ahora. Ej. pierna, capacidad aeróbica, técnica | Perfil y objetivos (foco declarado) |

### Sección 3 — Datos físicos

Peso y altura van aquí, con unidades. Sin estos dos no se puede programar carga ni analizar tu movimiento.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 12 | Fecha de nacimiento | Fecha | Sí | La edad se calcula sola desde esta fecha | Perfil y objetivos (edad por fórmula) |
| 13 | Sexo | Opción múltiple | Sí | Femenino / Masculino | Perfil y objetivos |
| 14 | Altura / estatura (cm) | Respuesta corta | Sí | En centímetros, descalzo. Ej. 187 | Perfil y objetivos y Datos del atleta HML (declarada) |
| 15 | Peso actual (kg) | Respuesta corta | Sí | En kilogramos, el de hoy. Aproximado está bien. Ej. 88.5 | Perfil y objetivos y Datos del atleta HML (declarado) |
| 16 | Años entrenando | Respuesta corta | Sí | Años en total, aunque no sean seguidos | Perfil y objetivos |
| 17 | Nivel actual | Opción múltiple | Sí | Sé honesto: de aquí sale tu carga inicial — Principiante / Intermedio / Avanzado / Competidor | Perfil y objetivos (nivel declarado), programación |
| 18 | Lado dominante | Opción múltiple | No | Derecho / Izquierdo / Ambidiestro | Datos del atleta HML, CONSIDERACIONES |
| 19 | Envergadura (cm) | Respuesta corta | No | De punta a punta de los dedos con los brazos abiertos en cruz, en cm. Si no puedes medirla, en blanco | Datos del atleta HML (declarada) |
| 20 | Talla de calzado (MX) | Respuesta corta | No | La que usas para entrenar. Ej. 28.5 | Perfil y objetivos |
| 21 | Composición corporal, solo si ya tienes una medición | Párrafo | No | Fecha, % de grasa, masa muscular y método (InBody, DEXA, pliegues). Si no tienes, en blanco: no se estima | Perfil y objetivos, Datos del atleta HML (declarada, con fecha) |

### Sección 4 — Antropometría: medidas de eslabones (HML)

Estas medidas alimentan el análisis biomecánico de Mechanics Lab. Mídete con cinta métrica, de pie, sin ropa gruesa, entre los puntos que dice cada pregunta; si alguien te puede ayudar, mejor. Todo en centímetros y todo opcional: la que no puedas medir, déjala en blanco («sin dato»). Son medidas declaradas por ti; tu entrenador las valida después.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 22 | Pie L0 (cm) | Respuesta corta | No | Del talón a la punta del dedo más largo, apoyado en el suelo | Datos del atleta HML (declarado, pendiente de validación) |
| 23 | Tibia L1 (cm) | Respuesta corta | No | Del centro de la rodilla al tobillo (huesito lateral del tobillo) | Datos del atleta HML (declarado, pendiente de validación) |
| 24 | Fémur L2 (cm) | Respuesta corta | No | De la cadera (hueso lateral de la cadera) al centro de la rodilla | Datos del atleta HML (declarado, pendiente de validación) |
| 25 | Tronco L3 (cm) | Respuesta corta | No | De la cadera (hueso lateral) al hombro (punta del hombro) | Datos del atleta HML (declarado, pendiente de validación) |
| 26 | Brazo L4 (cm) | Respuesta corta | No | De la punta del hombro al centro del codo, brazo relajado | Datos del atleta HML (declarado, pendiente de validación) |
| 27 | Antebrazo + mano L5 (cm) | Respuesta corta | No | Del centro del codo a la punta del dedo medio, mano extendida | Datos del atleta HML (declarado, pendiente de validación) |

### Sección 5 — Entrenamiento actual y disponibilidad

Primero cómo entrenas hoy; después qué días podrías entrenar con tu programa nuevo. Son cosas distintas.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 28 | ¿Cuántos días entrenas actualmente por semana? | Desplegable | Sí | Tu frecuencia real de hoy, no la que quisieras — 0 / 1 / 2 / 3 / 4 / 5 / 6 / 7 | Perfil y objetivos (entrenamiento actual), programación (carga de partida) |
| 29 | ¿Qué entrenas hoy? | Párrafo | Sí | Disciplinas y sesiones tipo de tu semana actual. Ej. lun pierna, mar espalda, mié carrera 5 km, jue pierna, vie torso | Perfil y objetivos (entrenamiento actual), programación |
| 30 | ¿Cuánto dura tu sesión actual típica? | Opción múltiple | No | 45 min / 60 min / 75 min / 90 min / 2 h o más | Perfil y objetivos (entrenamiento actual) |
| 31 | ¿Desde cuándo sostienes esa rutina? | Respuesta corta | No | Ej. 3 meses, 2 años. Si acabas de retomarla, dilo | Perfil y objetivos (entrenamiento actual) |
| 32 | ¿Cuántos días por semana puedes entrenar con tu programa nuevo? | Desplegable | Sí | 2 / 3 / 4 / 5 / 6 / 7 | CONSIDERACIONES, programación |
| 33 | ¿Qué días puedes entrenar? | Casillas | Sí | Marca todos los que sí puedes — Lunes / Martes / Miércoles / Jueves / Viernes / Sábado / Domingo | CONSIDERACIONES, programación |
| 34 | ¿Cuánto tiempo tienes por sesión? | Opción múltiple | Sí | 45 min / 60 min / 75 min / 90 min / 2 h o más | CONSIDERACIONES, programación |
| 35 | ¿Dónde entrenas? | Casillas | Sí | Gimnasio comercial / Box o gimnasio HYROX / Casa / Parque o pista / Otro | CONSIDERACIONES, programación |
| 36 | Equipo al que tienes acceso | Casillas | No | Barra y discos / Mancuernas / Rack o jaula / Poleas o máquinas / Trineo (sled) / SkiErg / RowErg / BikeErg / Wall ball / Kettlebells / Cinta o pista para correr / Otro | CONSIDERACIONES, programación |
| 37 | Trabajo, estudio u horarios que afecten tu recuperación | Párrafo | No | Trabajo físico, turnos, desvelos, horarios imposibles. Solo lo que afecte entrenar y recuperarte | CONSIDERACIONES |

### Sección 6 — Salud, lesiones y movilidad

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 38 | ¿Tienes alguna lesión o dolor actual? | Párrafo | Sí | Si no tienes, escribe «Ninguna». Si sí: qué, desde cuándo y qué movimientos te duelen | CONSIDERACIONES, programación |
| 39 | Historial de lesiones o cirugías | Párrafo | No | Lesiones pasadas, cirugías y si quedaron secuelas, aunque hoy no duelan | CONSIDERACIONES, programación |
| 40 | Limitaciones o movimientos que debes evitar | Párrafo | No | Restricciones médicas, movimientos prohibidos o que no toleras | CONSIDERACIONES, programación |
| 41 | Movilidad que sientes limitada | Casillas | No | Donde sientas que no llegas o te cuesta moverte — Tobillo / Rodilla / Cadera / Columna / Hombro / Codo / muñeca / Ninguna / Otra | CONSIDERACIONES, Datos del atleta HML (percibida) |
| 42 | Movimientos que te cuestan o errores que notas | Párrafo | No | Ej. se me van las rodillas en sentadilla, no llego a sentadilla profunda, pierdo la espalda en peso muerto | CONSIDERACIONES, Datos del atleta HML |
| 43 | Algo de tu salud que debamos saber para programarte | Párrafo | No | Solo lo que afecte tu entrenamiento. Nada más | CONSIDERACIONES |

### Sección 7 — Reloj, banda y métricas

Nunca te pedimos contraseñas de tus cuentas.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 44 | ¿Usas reloj o banda para entrenar? | Opción múltiple | Sí | Sí / No | Perfil y objetivos (reloj) |
| 45 | Marca y modelo del reloj | Respuesta corta | No | Ej. Garmin Fénix 8, COROS Vertix 2, Apple Watch. Solo si usas | Perfil y objetivos (modelo de reloj) |
| 46 | ¿Duermes con el reloj puesto? | Opción múltiple | No | De ahí salen sueño, HRV y readiness — Sí / A veces / No | Perfil y objetivos, programación (métricas) |
| 47 | ¿Usas banda de frecuencia cardiaca en el pecho? | Opción múltiple | No | Sí / No | Perfil y objetivos (métricas) |
| 48 | Marca y modelo de la banda de pecho | Respuesta corta | No | Solo si usas. Ej. Garmin HRM 600 | Perfil y objetivos (métricas) |
| 49 | Apps que ya usas para entrenar | Casillas | No | Solo nombres, nunca contraseñas — Garmin Connect / COROS / Apple Salud / Fitness / Strava / TrainingPeaks / Otra / Ninguna | Perfil y objetivos (métricas) |
| 50 | FC máxima, solo si ya la conoces | Respuesta corta | No | En ppm, solo si la mediste en un test o tu reloj la estima. Si no la sabes, déjalo en blanco: no se calcula | Perfil y objetivos (FC máxima) |

### Sección 8 — Video y análisis de movimiento (HML)

En Mechanics Lab analizamos tu técnica en video. Esto es para saber si podemos grabarte y qué quieres que veamos.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 51 | ¿Aceptas que se graben y analicen videos de tu entrenamiento? | Opción múltiple | Sí | Solo para tu análisis de movimiento en Mechanics Lab; no se publican sin tu permiso — Sí / No | Registro del alta, Datos del atleta HML (consentimiento de video) |
| 52 | Movimientos que quieres que analicemos | Párrafo | No | Ej. sentadilla, sled push, lunges, arranque. Los que sientas que fallan o quieres mejorar | Datos del atleta HML, programación (prioridad de análisis declarada) |
| 53 | ¿Puedes grabarte de cuerpo completo? | Opción múltiple | No | Sí, tengo espacio y dónde apoyar el celular / Sí, con ayuda de alguien / No por ahora | CONSIDERACIONES (grabación HML) |
| 54 | Equipo y espacio para grabarte | Casillas | No | Celular con cámara / Trípode o apoyo firme / Espacio libre de 3-4 m / Pared o fondo despejado / Otro | CONSIDERACIONES (grabación HML) |

### Sección 9 — Marcas actuales (opcional)

Solo lo que ya tengas medido. Si no tienes una marca, déjala en blanco: la medimos entrenando. Nada de estimar.

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 55 | Carrera: mejor tiempo reciente y distancia | Respuesta corta | No | Ej. 5 km en 24:30, 1 km en 3:50. Con fecha si la recuerdas | Perfil y objetivos (marcas declaradas), programación |
| 56 | RowErg 1,000 m / SkiErg 1,000 m | Respuesta corta | No | El que tengas, o los dos. Ej. Row 3:45, Ski 4:10 | Perfil y objetivos (marcas declaradas), programación |
| 57 | Fuerza: sentadilla, peso muerto, press banca (1RM o serie pesada) | Respuesta corta | No | Solo si los conoces. Ej. Sentadilla 140 kg, banca 100 kg × 5 | Perfil y objetivos (marcas declaradas), programación |
| 58 | Halterofilia: arranque y envión, si los practicas | Respuesta corta | No | Ej. Arranque 70 kg, envión 90 kg | Perfil y objetivos (marcas declaradas), programación |
| 59 | HYROX previo: tiempo y categoría, si ya competiste | Respuesta corta | No | Ej. 1:17:10 Open Men Solo, Acapulco 2026 | Perfil y objetivos (marcas declaradas), programación |

### Sección 10 — Alimentación

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 60 | ¿Ya tienes plan de alimentación? | Opción múltiple | Sí | Sí, con nutriólogo / Sí, por mi cuenta / No | Perfil y objetivos; si sí, subcarpeta de alimentación propia |
| 61 | ¿De quién es tu plan? | Respuesta corta | No | Nombre del nutriólogo, solo si tienes plan | Perfil y objetivos |
| 62 | Alergias o restricciones alimentarias | Respuesta corta | No | Solo si aplica | CONSIDERACIONES |

### Sección 11 — Cierre

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 63 | Algo más que Lenin deba saber de ti | Párrafo | No | Lo que sea que afecte tu entrenamiento y no haya salido arriba | CONSIDERACIONES, programación |
| 64 | Consentimiento | Casillas | Sí | Acepto que mis respuestas se usen solo para crear mi perfil y programar mi entrenamiento en Mechanics Lab / Fitness Lab | Registro del alta (no va a la app) |

Total: 11 secciones, 64 preguntas
(21 obligatorias, 43 opcionales).

## Qué pasa con la respuesta

1. Llega al formulario y se lee con el conector. Nada se crea solo.
2. Muse se la presenta a Lenin tal cual, con «sin dato» en lo que
   venga en blanco.
3. Lenin llena el formulario del entrenador (aprobación, código,
   objetivo aprobado, medidas validadas, capacidad articular...).
4. Con ambas respuestas se ejecuta el alta según la skill, volcando
   cada respuesta a su destino. Una fuente nunca sobrescribe a la
   otra: objetivo declarado y aprobado, marcas declaradas y
   validadas, eslabones declarados y validados coexisten etiquetados.
5. Al atleta se le entrega su código y
   https://lenins1.github.io/fitness-lab/ solo con autorización de
   Lenin. Nunca el enlace de la repo.

## Lo que el formulario no hace

- No crea usuario, código, carpeta ni Sheets: eso se hace tras la
  aprobación de Lenin con los dos formularios.
- No pide contraseñas, tokens ni acceso a cuentas.
- No sustituye la medición del entrenador: capacidad articular en
  reposo y medidas validadas van en su formulario, no en este.
- No sustituye la verificación del alta en la página renderizada.
