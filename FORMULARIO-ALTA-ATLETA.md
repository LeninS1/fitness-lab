# Formulario de alta de atleta — especificación para Google Forms

Especificación exacta del cuestionario que se le envía al atleta nuevo
para darlo de alta en Fitness Lab (decisión de Lenin, 21 Dic 2026:
formulario-primero, se le manda un enlace y él lo llena). El glosario
`GLOSARIO-ALTA-ATLETA.md` define qué es un alta completa y la skill
`skills/alta_atleta_hyrox/SKILL.md` procede paso a paso; este archivo
solo especifica el formulario: qué se pregunta y a dónde va cada
respuesta. Si cambia una pregunta, se toca este archivo nada más.

**Estado al 21 Dic 2026: creado y publicado.** Lenin conectó Google
Forms ese día; el formulario se creó tal cual esta especificación, se
publicó aceptando respuestas y se verificó abriendo el enlace de
respuesta sin sesión iniciada. Enlace vigente abajo. Primer caso:
Leonardo Valdéz, pendiente de llenarlo y del código que elija Lenin.
No se le crea carpeta, Sheet, usuario ni código antes de su respuesta
aprobada. Este archivo y el formulario real se mantienen alineados
pregunta por pregunta: si cambia uno, cambia el otro en el mismo
movimiento.

## Reglas del formulario

- Corto pero completo: lo obligatorio es lo mínimo para programar sin
  perseguir datos; todo lo demás es opcional y, si no lo sabe o no lo
  tiene, queda «sin dato», nunca inventado.
- Nunca se piden contraseñas ni credenciales de ninguna cuenta
  (reloj, correo, gimnasio). El acceso a Fitness Lab lo crea Lenin con
  un código de 4 dígitos; el formulario no crea usuario ni código.
- La FC máxima solo se pide si ya la conoce (medida en test o estimada
  por su reloj). Nunca se calcula como 220 − edad.
- Las respuestas son privadas: solo las usa Lenin para programar a ese
  atleta. Aislamiento total por atleta, igual que en el resto del
  sistema: nadie ve datos de otro.
- El atleta no necesita cuenta de Google para responder (no exigir
  inicio de sesión); por eso el correo se pregunta como campo.

## Configuración en Google Forms

- **Título:** Fitness Lab — Alta de atleta
- **Descripción para el atleta** (texto literal):

  > Bienvenido a Fitness Lab. Llena este formulario una sola vez para
  > crear tu perfil y programar tu entrenamiento con tus datos reales.
  > Te toma unos 5 minutos. Lo que no sepas o no tengas, déjalo en
  > blanco: queda como «sin dato» y no pasa nada. No te pedimos
  > ninguna contraseña. Tus respuestas solo las ve tu entrenador para
  > programarte.

- **Mensaje de confirmación al enviar** (texto deseado):

  > Listo, ya tenemos tus datos. Lenin revisa tu alta y te entrega tu
  > código de acceso a Fitness Lab. No necesitas hacer nada más por
  > ahora.

  La API de Forms no permite fijar este mensaje: el formulario real
  muestra por ahora el mensaje predeterminado de Google. Para poner el
  texto de arriba hay que pegarlo en la interfaz de Forms
  (Configuración > Presentación > Mensaje de confirmación); queda como
  paso opcional de Lenin, no bloquea el alta.
- Ajustes reales del formulario publicado: sin inicio de sesión
  obligatorio y sin recopilación automática de correo (el correo se
  pregunta como campo, pregunta 2); no se limita a una respuesta;
  las opcionales pueden ir en blanco. Las respuestas se leen con el
  conector de Google Forms; no hay hoja de cálculo vinculada (la API
  no la vincula; vincularla es opcional desde la interfaz de Forms y
  nunca se comparte con atletas). La notificación por correo al
  recibir respuesta tampoco se configura por API: queda sin dato si
  está activa en la cuenta.
- Sin validación de formato por API: correo, estatura, peso, años y FC
  máxima son respuesta corta con la ayuda indicando el formato; al
  leer la respuesta se revisa que el dato tenga sentido antes de
  volcarlo.

## Enlace vigente

- Enlace de respuesta (el que se le manda al atleta, publicado y
  aceptando respuestas desde el 21 Dic 2026):
  https://docs.google.com/forms/d/e/1FAIpQLSeu2cTigJWHpGq20ECH79J0O4cMumAbf5nHJ6eK0wF220mRGA/viewform
- Nunca se comparte el enlace de edición del formulario.

## Secciones y preguntas

Tipos de Google Forms: respuesta corta, párrafo, opción múltiple,
casillas de verificación, desplegable, fecha. «Obligatoria» = sí/no.
El destino dice a dónde va cada respuesta al dar el alta: pestaña
«Perfil y objetivos» de su Programa Base, pestaña «CONSIDERACIONES»
(solo particularidades de ese atleta, nada general del sistema),
archivo privado de Accesos, o directamente a la programación (insumo
para programar, no se imprime en la app).

### Sección 1 — Identidad y contacto

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 1 | Nombre completo | Respuesta corta | Sí | Como quieres que aparezca en tu perfil | Accesos (Atleta), ATHLETES, carpeta y Sheets |
| 2 | Correo electrónico | Respuesta corta | Sí | El que revisas; ahí te llega lo de tu cuenta | Accesos (Correo) |
| 3 | WhatsApp (con lada) | Respuesta corta | No | Solo para coordinar tu entrenamiento | Perfil y objetivos (contacto) |
| 4 | Ciudad donde entrenas | Respuesta corta | No | Ciudad y, si quieres, tu gimnasio | Perfil y objetivos |

### Sección 2 — Disciplina y objetivo

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 5 | Disciplina principal | Opción múltiple | Sí | HYROX / Gym (fuerza e hipertrofia) / Halterofilia / Carrera / Otra | Perfil y objetivos, programación |
| 6 | Si compites en HYROX, ¿en qué categoría? | Respuesta corta | No | Ej. Open Men Solo, Pro Women Doubles. Si no compites, déjalo en blanco | Perfil y objetivos (categoría HYROX) |
| 7 | Objetivo principal | Párrafo | Sí | Qué quieres lograr, en tus palabras. Ej. bajar de 70 min en HYROX, ganar músculo, tu primer evento | Perfil y objetivos (objetivo principal) |
| 8 | ¿Tienes evento o fecha objetivo? | Respuesta corta | No | Nombre del evento y fecha, si ya la tienes. Si no, en blanco | Perfil y objetivos, programación (ciclo) |
| 9 | Foco de este ciclo | Respuesta corta | No | En qué quieres enfocarte ahora. Ej. pierna, capacidad aeróbica, técnica | Perfil y objetivos (foco) |

### Sección 3 — Datos físicos

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 10 | Fecha de nacimiento | Fecha | Sí | La edad se calcula sola desde esta fecha | Perfil y objetivos (edad por fórmula) |
| 11 | Sexo | Opción múltiple | Sí | Femenino / Masculino | Perfil y objetivos |
| 12 | Estatura (cm) | Respuesta corta | Sí | En centímetros. Ej. 187 | Perfil y objetivos |
| 13 | Peso actual (kg) | Respuesta corta | Sí | El de hoy, aproximado está bien | Perfil y objetivos |
| 14 | Años entrenando | Respuesta corta | Sí | Años en total, aunque no sean seguidos | Perfil y objetivos |
| 15 | Nivel actual | Opción múltiple | Sí | Principiante / Intermedio / Avanzado / Competidor. Sé honesto: de aquí sale tu carga inicial | Perfil y objetivos, programación |

### Sección 4 — Disponibilidad y equipo

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 16 | ¿Cuántos días por semana puedes entrenar? | Desplegable | Sí | 2 / 3 / 4 / 5 / 6 / 7 | CONSIDERACIONES, programación |
| 17 | ¿Qué días puedes entrenar? | Casillas | Sí | Lunes a Domingo; marca todos los que sí puedes | CONSIDERACIONES, programación |
| 18 | ¿Cuánto tiempo tienes por sesión? | Opción múltiple | Sí | 45 min / 60 min / 75 min / 90 min / 2 h o más | CONSIDERACIONES, programación |
| 19 | ¿Dónde entrenas? | Casillas | Sí | Gimnasio comercial / Box o gimnasio HYROX / Casa / Parque o pista / Otro | CONSIDERACIONES, programación |
| 20 | Equipo al que tienes acceso | Casillas | No | Barra y discos / Mancuernas / Rack o jaula / Poleas o máquinas / Trineo (sled) / SkiErg / RowErg / BikeErg / Wall ball / Kettlebells / Cinta o pista para correr / Otro | CONSIDERACIONES, programación |

### Sección 5 — Salud y limitaciones

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 21 | ¿Tienes alguna lesión o dolor actual? | Párrafo | Sí | Si no tienes, escribe «Ninguna». Si sí: qué, desde cuándo y qué movimientos te duelen | CONSIDERACIONES, programación |
| 22 | Limitaciones o movimientos que debes evitar | Párrafo | No | Cirugías, restricciones médicas, movimientos prohibidos o que no toleras | CONSIDERACIONES, programación |
| 23 | Algo de tu salud que debamos saber para programarte | Párrafo | No | Solo lo que afecte tu entrenamiento. Nada más | CONSIDERACIONES |

### Sección 6 — Reloj y métricas

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 24 | ¿Usas reloj o banda para entrenar? | Opción múltiple | Sí | Sí / No | Perfil y objetivos |
| 25 | Marca y modelo del reloj | Respuesta corta | No | Ej. Garmin Fénix 8, COROS Vertix 2, Apple Watch. Solo si usas | Perfil y objetivos (modelo de reloj) |
| 26 | ¿Duermes con el reloj puesto? | Opción múltiple | No | Sí / A veces / No. De ahí salen sueño, HRV y readiness | Perfil y objetivos, programación (métricas) |
| 27 | FC máxima, solo si ya la conoces | Respuesta corta | No | En ppm, solo si la mediste en un test o tu reloj la estima. Si no la sabes, déjalo en blanco: no se calcula | Perfil y objetivos (FC máxima) |

### Sección 7 — Marcas actuales (opcional)

Ayuda de sección para el atleta: «Solo lo que ya tengas medido. Si no
tienes una marca, déjala en blanco: la medimos entrenando. Nada de
estimar.»

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 28 | Carrera: mejor tiempo reciente y distancia | Respuesta corta | No | Ej. 5 km en 24:30, 1 km en 3:50. Con fecha si la recuerdas | Perfil y objetivos (marcas), programación |
| 29 | RowErg 1,000 m / SkiErg 1,000 m | Respuesta corta | No | El que tengas, o los dos. Ej. Row 3:45, Ski 4:10 | Perfil y objetivos (marcas), programación |
| 30 | Fuerza: sentadilla, peso muerto, press banca (1RM o serie pesada) | Respuesta corta | No | Solo si los conoces. Ej. Sentadilla 140 kg, banca 100 kg × 5 | Perfil y objetivos (marcas), programación |
| 31 | Halterofilia: arranque y envión, si los practicas | Respuesta corta | No | Ej. Arranque 70 kg, envión 90 kg | Perfil y objetivos (marcas), programación |
| 32 | HYROX previo: tiempo y categoría, si ya competiste | Respuesta corta | No | Ej. 1:17:10 Open Men Solo, Acapulco 2026 | Perfil y objetivos (marcas), programación |

### Sección 8 — Alimentación

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 33 | ¿Ya tienes plan de alimentación? | Opción múltiple | Sí | Sí, con nutriólogo / Sí, por mi cuenta / No | Perfil y objetivos; si sí, subcarpeta de alimentación propia |
| 34 | ¿De quién es tu plan? | Respuesta corta | No | Nombre del nutriólogo, solo si tienes plan | Perfil y objetivos |
| 35 | Alergias o restricciones alimentarias | Respuesta corta | No | Solo si aplica | CONSIDERACIONES |

### Sección 9 — Cierre

| # | Pregunta | Tipo | Obligatoria | Opciones / ayuda | Destino |
|---|---|---|---|---|---|
| 36 | Algo más que Lenin deba saber de ti | Párrafo | No | Horarios imposibles, viajes próximos, lo que sea que afecte tu entrenamiento | CONSIDERACIONES, programación |
| 37 | Consentimiento | Casillas (una opción, obligatoria) | Sí | «Acepto que mis respuestas se usen solo para crear mi perfil y programar mi entrenamiento en Fitness Lab» | Registro del alta (no va a la app) |

Total: 9 secciones, 37 preguntas (18 obligatorias, 19 opcionales).

## Qué pasa con la respuesta

1. La respuesta llega al formulario y se lee con el conector de
   Google Forms. Nada se crea solo: ni usuario, ni código, ni
   carpeta.
2. Muse lee la respuesta y se la presenta a Lenin tal cual, marcando
   «sin dato» lo que venga en blanco. Lenin aprueba el alta y elige el
   código de 4 dígitos.
3. Con la aprobación, se ejecuta el alta completa según la skill
   `alta_atleta_hyrox`, volcando cada respuesta a su destino de las
   tablas de arriba.
4. Al atleta se le entrega su código y el enlace directo de la app,
   https://lenins1.github.io/fitness-lab/ , solo cuando Lenin lo
   autorice. Nunca el enlace de la repo.

## Lo que el formulario no hace

- No crea el usuario ni el código: eso lo decide Lenin tras revisar la
  respuesta.
- No pide contraseñas, tokens ni acceso a cuentas del atleta (reloj,
  correo, gimnasio). La conexión de métricas del reloj, si aplica, es
  otro paso posterior y con su autorización.
- No sustituye la verificación del alta: el alta termina cuando el
  atleta entra con su código en la página renderizada, no cuando envía
  el formulario.
