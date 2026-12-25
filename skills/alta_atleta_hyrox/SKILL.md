# Skill: alta_atleta_hyrox — Dar de alta a un atleta

Dar de alta a un atleta nuevo en Mechanics Lab / Fitness Lab, paso a
paso, sin inventar datos. Desde el 21 Dic 2026 el flujo es
**formulario-primero con dos formularios y dos dueños** (decisión de
Lenin): al atleta se le envía su cuestionario —toda la información
que se necesita en Mechanics Lab completo y que viene de él,
incluidos peso, altura y eslabones L0-L5 declarados— y la
información que viene del entrenador la pone Lenin en su propio
Google Forms. Con ambas respuestas enlazadas (nombre + correo) y el
alta aprobada se crea todo lo demás. Un alta no está terminada hasta
que el atleta entra con su código en la página renderizada y solo ve
lo suyo.

Fuente de verdad de qué es un alta completa y de la vinculación
Forms → Sheets → Fitness Lab (matriz de propiedad por campo):
`GLOSARIO-ALTA-ATLETA.md`. Especificaciones de los formularios
(preguntas, tipos y destino de cada respuesta):
`FORMULARIO-ALTA-ATLETA.md` y `FORMULARIO-ENTRENADOR-ATLETA.md` (este
sin enlace: el del entrenador es privado y no va en la repo). Esta
skill solo procede; no redefine ni repite las preguntas.
Regla central: los usuarios NO se crean solos, ni desde Google Sheets
ni desde el formulario. Hay que tocar Drive/Sheets, Accesos y código
de GitHub, redesplegar el Apps Script y verificar. Si falta un paso,
el alta está incompleta.

## Estado al 21 Dic 2026

- Los dos formularios están creados y publicados (21 Dic 2026),
  aceptando respuestas, verificados abriendo los enlaces. El del
  atleta se amplió ese día a Mechanics Lab completo (64 preguntas) y
  su enlace vigente, que sustituye al de la primera versión, es:
  https://docs.google.com/forms/d/e/1FAIpQLSdSqzhEmGWq_-fHFOnPIsRkPfY8e6TVp0ZCMoVKnyaFnaZGtg/viewform
  Especificación y enlace vigente viven en `FORMULARIO-ALTA-ATLETA.md`;
  si el formulario cambia, se actualiza ese archivo en el mismo
  movimiento. El formulario del entrenador (53 preguntas) tiene
  enlace privado solo para Lenin, fuera de la repo; los ID internos
  de ambos viven en archivo privado local para editarlos y leer
  respuestas con el conector.
- Primer caso: **Leonardo Valdéz**. Pendiente de que llene su
  formulario y de que Lenin apruebe y elija código en el formulario
  del entrenador. No crearle carpeta, Sheet, usuario ni código antes
  de eso; su disciplina y datos son «sin dato» hasta que responda.
  (No confundir con la transferencia de Mercado Pago a su nombre
  pendiente de confirmar: es otro asunto, no forma parte del alta.)

## Procedimiento

### 1. Enviar el enlace del formulario del atleta

- Mandarle al atleta el enlace vigente de `FORMULARIO-ALTA-ATLETA.md`.
  Él lo llena una vez; no necesita cuenta de Google ni se le pide
  ninguna contraseña. Nunca el enlace de edición, y nunca el enlace
  del formulario del entrenador.
- No improvisar preguntas sueltas por chat como sustituto silencioso
  del formulario.

### 2. Leer su respuesta y presentarla a Lenin

- Leer la respuesta con el conector de Google Forms y presentársela
  a Lenin tal cual: datos que trae y «sin dato» en lo que venga en
  blanco. Sin rellenar huecos, sin estimar marcas ni medidas, sin
  calcular FC máxima (solo vale si él ya la conoce).
- Junto con la respuesta, entregarle a Lenin el enlace del
  formulario del entrenador **prellenado** con nombre + correo
  tomados de la respuesta del atleta (decisión de Lenin, 21 Dic
  2026: «Prellénalo tú, yo no escribo al atleta»). Los datos del
  atleta se piden en su formulario; en el del entrenador nombre y
  correo son solo la llave de enlace. La plantilla de prellenado
  vive en el archivo privado local de formularios, nunca en la repo.
- Ningún formulario crea usuario ni código solo. Nada se crea hasta
  que Lenin aprueba el alta en su formulario.

### 3. Formulario del entrenador: aprobación, código y expediente

- Lenin abre el enlace prellenado que le entregó Muse (nombre +
  correo ya puestos desde la respuesta del atleta; él no escribe al
  atleta) y llena lo que viene del entrenador: aprobación, código,
  disciplina/categoría/nivel confirmados, objetivo aprobado,
  estructura semanal, consideraciones particulares, benchmarks,
  antropometría validada, capacidad articular en reposo,
  calibración HML, alimentación, ruta de métricas y notas. Lo que
  aún no se mide queda «sin dato» y se completa con envíos
  posteriores del mismo formulario.
- Código de 6 dígitos, elegido por Lenin al aprobar.
- Antes de asignarlo, leer el archivo privado de Accesos («Fitness
  Lab - Accesos (Privado - Solo Lenin)», pestaña «Accesos») y
  comprobar que **ningún otro atleta tenga ya ese código**. Si está
  usado, no se asigna: se corrige y se vuelve a verificar. (Pasó el
  9 Dic 2026 con Marc Faucon: el primer código propuesto ya era de
  otro atleta.)
- Los códigos no se reproducen en la repo ni en el chat salvo
  necesidad operativa ya autorizada.

### 4. Drive y Sheets: carpeta, archivos y pestañas del atleta

- Crear su carpeta personal en ENTORNO DE ENTRENAMIENTO /
  PROGRAMACION, como la de los demás atletas, compartida solo con él
  si se comparte (nada de acceso heredado a carpetas de otros).
- Crear «Programa Base — [Nombre]» y «HYROX Control — [Nombre]»
  copiando la **estructura vigente** de un atleta de referencia
  (pestañas y encabezados verificados en vivo al momento del alta,
  incluidas las columnas actuales del programa), con los datos
  vacíos: sin copiar datos, programa ni cargas de otro atleta. El
  programa queda vacío hasta que Lenin le dé el suyo.
- Crear la hoja «Scores - [Nombre]» en su carpeta.
- En su Programa Base, dejar listas y pobladas desde los dos
  formularios, cada dato de su dueño y etiquetado (declarado por el
  atleta / aprobado o validado por el entrenador):
  - «Perfil y objetivos»: disciplina y categoría (declarada y
    confirmada), objetivo declarado y aprobado con fecha, foco,
    fecha de nacimiento con **edad por fórmula**, sexo, altura y
    peso, años entrenando, nivel, entrenamiento actual, reloj,
    banda y apps, FC máxima solo si la conoce, marcas declaradas.
    Lo que falte, «sin dato».
  - «CONSIDERACIONES»: solo particularidades de este atleta
    (disponibilidad, equipo, trabajo/horarios, historial y
    limitaciones interpretadas, movilidad particular, estructura
    asignada). Nada general del sistema: eso vive en skills y
    glosarios.
  - Datos del atleta HML (expediente biomecánico): eslabones L0-L5 y
    envergadura declarados y validados, composición, lado dominante,
    movilidad percibida, capacidad articular en reposo medida,
    consentimiento de video, movimientos a analizar y calibración.
    Sin capacidad medida o sin calibración, «sin dato».
- Subcarpeta de alimentación propia solo si aplica (tiene plan o se
  le va a dar uno); visible solo para él.
- Anotar los IDs nuevos de sus archivos.

### 5. Accesos y GitHub: la llave y la app

- Accesos, pestaña «Accesos»: agregar su fila nombre + código +
  correo del formulario. Verificar por relectura que quedó.
- `index.html`, objeto `ATHLETES`: entrada nueva con clave en
  minúsculas sin acentos, `name`, `short` (cómo quiere que lo
  llamen), `ini`, `role: "Atleta"`, `profile` con los datos de los
  formularios (lo que falte, vacío) y `week: null`. El programa real
  llega desde Sheets, no se escribe a mano en el código. Hueco
  conocido: el perfil de la app hoy vive en `ATHLETES` y no lee
  «Perfil y objetivos» de Sheets; hasta cerrar esa vinculación
  (Apps Script sirviendo el perfil desde la pestaña, ver glosario),
  ambos se pueblan desde las mismas respuestas y la pestaña manda
  como expediente.
- `apps-script-sync.js`: agregar la clave a `PROGRAM_FILES`,
  `CONTROL_FILES` y `ATHLETE_NAMES` con los IDs nuevos, y que
  `athleteFromCode` reconozca su nombre.
- Subir con `push-files` (owner LeninS1, repo fitness-lab), solo los
  archivos del alta, y verificar releyendo el remoto.

### 6. Redespliegue OBLIGATORIO del Apps Script (lo hace Lenin)

- Pegar el `apps-script-sync.js` completo en Extensions > Apps Script
  y redesplegar como **Nueva versión de la implementación existente,
  conservando la misma URL `/exec`** (Implementar > Gestionar
  implementaciones > editar > Nueva versión). No «Nueva
  implementación» salvo que se quiera cambiar la URL a propósito; si
  cambia, actualizar `SYNC_URL` en la app y reverificar.
- Sin este paso el alta NO funciona: el endpoint desplegado es una
  versión vieja sin el atleta nuevo y devuelve
  `{"ok":false,"error":"Código no válido"}` aunque Sheets, Accesos y
  GitHub ya estén bien. Eso pasó con Marc Faucon el 9 Dic 2026.

### 7. Verificación final: endpoint, página renderizada y aislamiento

- Endpoint con su código: ya no debe dar «Código no válido» y debe
  devolver solo datos de este atleta.
- Entrar con su código en https://lenins1.github.io/fitness-lab/
  tras recargar (página renderizada, no solo código): perfil con sus
  datos y «sin dato» donde falte, programa vacío hasta que Lenin le
  dé el suyo, bandeja de entrada sin avisos de otro atleta.
- Aislamiento: cambiar a otro atleta y volver, y confirmar que no se
  filtran métricas, programa, alimentación ni avisos entre perfiles.
- Si algo se ve mal en pantalla, no se da por resuelto con código:
  se corrige y se vuelve a verificar en la página renderizada o en el
  teléfono tras recargar.

### 8. Entrega

- A Lenin: resumen del alta (qué se creó, IDs de sus Sheets, commit
  de GitHub, si el redespliegue ya quedó o sigue pendiente) y el
  enlace directo https://lenins1.github.io/fitness-lab/ , nunca el de
  la repo.
- Al atleta: su código y ese mismo enlace, **solo cuando Lenin lo
  autorice**. El enlace del formulario se le entrega a Lenin para que
  lo reenvíe a quien él decida, o se manda al atleta si Lenin lo pide.

## Lo que no se hace

- No crear carpeta, Sheet, usuario ni código antes de la respuesta
  del atleta y la aprobación de Lenin en su formulario.
- No mezclar dueños: lo del atleta no se inventa en el formulario
  del entrenador ni al revés, y una fuente nunca sobrescribe a la
  otra (objetivo, marcas y eslabones declarados coexisten con los
  aprobados/validados).
- No compartir el enlace del formulario del entrenador con atletas
  ni ponerlo en la repo pública, y no pedirle a Lenin que escriba
  nombre o correo del atleta en ese formulario: llegan prellenados
  por Muse desde la respuesta del atleta.
- No dar de alta solo en Sheets ni solo con el formulario: la app no
  sabría que el atleta existe.
- No asignar un código sin verificar en Accesos que esté libre, ni
  elegirlo por Lenin.
- No inventar disciplina, categoría, objetivo, fecha de nacimiento,
  sexo, estatura, peso, años entrenando, nivel, disponibilidad,
  equipo, limitaciones, reloj, FC máxima ni marcas si no vinieron en
  la respuesta: quedan «sin dato».
- No calcular la FC máxima como 220 − edad ni poner un valor típico.
- No pedir contraseñas ni credenciales en el formulario ni en el alta.
- No copiar el perfil, el programa ni las cargas de otro atleta.
- No meter reglas generales del sistema en su «CONSIDERACIONES»: solo
  particularidades de ese atleta.
- No compartir con el atleta carpetas de otros ni acceso heredado a
  todo PROGRAMACION.
- No dar el alta por terminada sin el redespliegue del Apps Script
  (Nueva versión, misma URL) ni sin la verificación con su código en
  la página renderizada y el aislamiento comprobado.
- No reproducir códigos de acceso en la repo.
- No entregar al atleta su código sin autorización de Lenin, ni
  entregar el enlace de la repo en lugar del de la app.
