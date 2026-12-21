# Skill: alta_atleta_hyrox — Dar de alta a un atleta

Dar de alta a un atleta nuevo en Fitness Lab, paso a paso, sin
inventar datos. Desde el 21 Dic 2026 el flujo es **formulario-primero**
(decisión de Lenin): se le envía el enlace del cuestionario de alta,
él lo llena, y con su respuesta aprobada por Lenin se crea todo lo
demás. Un alta no está terminada hasta que el atleta entra con su
código en la página renderizada y solo ve lo suyo.

Fuente de verdad de qué es un alta completa:
`GLOSARIO-ALTA-ATLETA.md`. Especificación del formulario (preguntas,
tipos y destino de cada respuesta): `FORMULARIO-ALTA-ATLETA.md`. Esta
skill solo procede; no redefine ni repite las preguntas.
Regla central: los usuarios NO se crean solos, ni desde Google Sheets
ni desde el formulario. Hay que tocar Drive/Sheets, Accesos y código
de GitHub, redesplegar el Apps Script y verificar. Si falta un paso,
el alta está incompleta.

## Estado al 21 Dic 2026

- El formulario está creado y publicado (21 Dic 2026), aceptando
  respuestas, verificado abriendo el enlace sin sesión. Enlace de
  respuesta: https://docs.google.com/forms/d/e/1FAIpQLSeu2cTigJWHpGq20ECH79J0O4cMumAbf5nHJ6eK0wF220mRGA/viewform
  Especificación y enlace vigente viven en `FORMULARIO-ALTA-ATLETA.md`;
  si el formulario cambia, se actualiza ese archivo en el mismo
  movimiento.
- Primer caso: **Leonardo Valdéz**. Pendiente de que llene el
  formulario y del código que elija Lenin. No crearle carpeta, Sheet,
  usuario ni código antes de su respuesta aprobada; su disciplina y
  datos son «sin dato» hasta que responda. (No confundir con la
  transferencia de Mercado Pago a su nombre pendiente de confirmar:
  es otro asunto, no forma parte del alta.)

## Procedimiento

### 1. Enviar el enlace del formulario

- Mandarle al atleta el enlace vigente de `FORMULARIO-ALTA-ATLETA.md`.
  Él lo llena una vez; no necesita cuenta de Google ni se le pide
  ninguna contraseña. Nunca el enlace de edición.
- No improvisar preguntas sueltas por chat como sustituto silencioso
  del formulario.

### 2. Leer la respuesta y presentarla a Lenin para aprobación

- Leer la respuesta con el conector de Google Forms y presentársela
  a Lenin tal cual: datos que trae y «sin dato» en lo que venga en
  blanco. Sin rellenar huecos, sin estimar marcas, sin calcular FC
  máxima (solo vale si él ya la conoce).
- El formulario NO crea usuario ni código solo. Nada se crea hasta que
  Lenin aprueba el alta con esa respuesta.

### 3. Código de acceso: lo elige Lenin, verificar que esté libre

- Código de 4 dígitos, elegido por Lenin tras aprobar.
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
- En su Programa Base, dejar listas y pobladas desde el formulario:
  - «Perfil y objetivos»: disciplina, categoría, objetivo y fecha
    objetivo, foco, fecha de nacimiento con **edad por fórmula**,
    sexo, estatura, peso, años entrenando, nivel, reloj y si duerme
    con él, FC máxima solo si la conoce, marcas solo si las trajo.
    Lo que falte, «sin dato».
  - «CONSIDERACIONES»: solo particularidades de este atleta
    (disponibilidad de días y horas, equipo, limitaciones, dolor,
    restricciones). Nada general del sistema: eso vive en skills y
    glosarios.
- Subcarpeta de alimentación propia solo si aplica (tiene plan o se
  le va a dar uno); visible solo para él.
- Anotar los IDs nuevos de sus archivos.

### 5. Accesos y GitHub: la llave y la app

- Accesos, pestaña «Accesos»: agregar su fila nombre + código +
  correo del formulario. Verificar por relectura que quedó.
- `index.html`, objeto `ATHLETES`: entrada nueva con clave en
  minúsculas sin acentos, `name`, `short`, `ini`, `role: "Atleta"`,
  `profile` con los datos del formulario (lo que falte, vacío) y
  `week: null`. El programa real llega desde Sheets, no se escribe a
  mano en el código.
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
  del formulario aprobada por Lenin.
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
