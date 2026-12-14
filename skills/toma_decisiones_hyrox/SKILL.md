# Skill: toma_decisiones_hyrox

Presentar a Lenin los puntos que el sistema Fitness Lab HYROX no
puede resolver solo, con contexto, opciones y recomendación, y
registrar su elección para que el sistema la aplique en adelante
sin volver a preguntar ni adivinar.

Fuente de verdad: `GLOSARIO-TOMA-DECISIONES.md` (repo).
Glosarios relacionados: `GLOSARIO-OBJETIVO-SESION.md` (estándar y
control adheridos a Objetivo; la activación de la rep válida se
registra en Toma de decisiones), `GLOSARIO-PERFIL.md` (quién es el
atleta; esta skill no duplica la ficha), `GLOSARIO-MOVIMIENTOS.md`
y familias `GLOSARIO-MOVIMIENTOS-*.md` (estándar intrínseco en la
entrada), `GLOSARIO-INSTRUCCIONES.md` (nivel de instrucción por
categoría del atleta).

## Regla clave (Lenin, 11–12 Dic 2026)

**Sin decisión registrada, el sistema pregunta; no adivina.**

Toma de decisiones es la capa de controles que Lenin conserva: lo
que aquí queda registrado acota el comportamiento automático
futuro, y lo que no está registrado no se rellena con un default
silencioso ni con lo que «parece» razonable. Se registra lo que
acota el comportamiento futuro; lo de una sola vez se aplica y se
dice en la conversación, sin registrarlo como regla.

## Cuándo se activa

Al detectar un **punto no decidido** que acota automatización
futura, venga de donde venga:

- **Dato por atleta sin registrar**: categoría de nivel de
  instrucción, días de entrenamiento, activación de la rep válida
  como control (pendientes en `GLOSARIO-TOMA-DECISIONES.md`).
- **Conflicto de nombres en Sheets**: un nombre que vive en Sheets
  choca al asignar valores en la app (dos movimientos con el mismo
  nombre, un nombre con dosis que no resuelve por alias, un nombre
  que podría ser de dos familias). La llave limpia y los alias ya
  están decididos (decisión 11 del glosario); el conflicto concreto
  que no se resuelve con eso se presenta aquí.
- **Prescripción absurda detectada por Población**: la validación
  de cordura de Población de bloques reporta, no corrige en
  silencio (decisión 8). Lo absurdo llega aquí como propuesta: qué
  dice Sheets, por qué no cuadra y qué opciones hay.
- **Valor fuera de lista o ambiguo**: un Objetivo que no es una
  palabra de la lista cerrada y cuya normalización no es obvia
  (p. ej. el miércoles de Marc: propuesto `hipertrofia`, sin
  confirmar), una casa de movimiento dudosa (Devil Press / Burpees
  over the DB, hoy en HYROX por función), un escalón abajo/arriba
  sin criterio registrado.
- **Estructura nueva que se contrapone a la existente**: antes de
  crearla se avisa (decisión 12); el aviso se presenta como
  propuesta con opciones, no como hecho consumado.

No se activa para lo ya decidido ni para lo de una sola vez: el
ajuste de un día o la corrección de una sesión se aplican y se
dicen, sin pasar por registro.

## Procedimiento

### Paso 1 — Detectar y nombrar el punto no decidido

Nombrar el punto en una frase operativa: qué tendría que hacer el
sistema y qué criterio le falta. Separar el hecho (lo que dice
Sheets, la entrada o el perfil, tal cual) de la interpretación:
primero el dato, después el problema. Si el dato falta, es
`sin dato`; no se deduce de otro atleta, de otra sesión ni del
título.

### Paso 2 — Verificar si ya hay decisión registrada

Antes de proponer nada, buscar en `GLOSARIO-TOMA-DECISIONES.md` y
en el glosario dueño del tema (Objetivo, Movimientos e
Instrucciones, Perfil, la familia que corresponda):

- Si ya hay decisión y el caso cae **dentro de su alcance**: se
  aplica y se dice qué decisión la cubre. No se vuelve a preguntar.
- Si hay decisión pero el caso queda **fuera de su alcance**: eso
  es el punto no decidido; se presenta como extensión o excepción,
  no se estira la decisión vieja en silencio.
- Si solo hay un **default provisional** en otra capa (p. ej. nivel
  Intermedio sin categoría asignada): se declara que se está usando
  el provisional y el punto sigue pendiente de decisión.
- Si la propuesta nueva **se contrapone** a una decisión o
  estructura existente: se avisa antes de crear nada (lógica única,
  sin antinomias) y la contraposición entra en la propuesta.

### Paso 3 — Preparar la propuesta

Tres partes, cortas y en este orden:

1. **Contexto breve**: qué pasa, dónde (atleta, bloque, celda,
   movimiento), y qué queda bloqueado o `sin dato` mientras no se
   decida. Solo hechos verificados; lo no verificado se dice como
   no verificado.
2. **2–3 opciones razonables, con consecuencias**: cada opción dice
   qué haría el sistema en adelante si Lenin la elige y qué cuesta
   o qué deja fuera. Opciones reales, no una buena y dos de
   relleno. Incluir «dejarlo sin decidir por ahora» solo si de
   verdad es viable, diciendo qué queda bloqueado.
3. **Recomendación razonada**: una opción recomendada, con criterio
   general explícito (función del movimiento, estándar del bloque,
   lógica única de la repo, qué protege cada opción). Sin inventar
   citas: la bibliografía del Drive (Craig / Hall / Tözeren) es
   biomecánica, no programación; solo se cita si de verdad cubre el
   punto, y nunca una cita no verificada.

La recomendación es deliberación, no dictación: si el criterio de
Lenin apunta a otra opción, se razona con él y manda su elección.

### Paso 4 — Presentarla a Lenin

Presentar la propuesta en la conversación, corta y accionable:
contexto, opciones con consecuencias, recomendación. Nada de esto
va a la app: en la página solo va lo que Lenin dice explícitamente
para el atleta; las razones y opciones internas se quedan en la
conversación.

Si hay varios puntos pendientes, se presentan agrupados por tema
(p. ej. los tres datos por atleta de un mismo atleta juntos), no
como goteo de preguntas sueltas. Un punto que bloquea el trabajo en
curso se presenta en el momento; uno que no bloquea puede esperar
al cierre de la entrega, pero no se pierde: queda en pendientes del
glosario.

### Paso 5 — Registrar la elección

Con la elección de Lenin, registrarla en
`GLOSARIO-TOMA-DECISIONES.md` con el formato del glosario: **qué se
decidió, alcance, fecha y qué pasaría si no estuviera decidido**.
Si es por atleta, sustituir el `sin dato` de la tabla de pendientes
por el valor y su fecha. Si reemplaza una decisión anterior, la
nueva dice a cuál reemplaza y la anterior se marca anulada, sin
borrarla.

El dato en sí vive en su capa dueña (perfil, Sheets, entrada del
movimiento): aquí queda registrada la decisión y su alcance, sin
duplicar la ficha ni el contenido.

### Paso 6 — Aplicar y verificar

Aplicar la decisión donde corresponda (glosario, skill, Sheets o
app, según el alcance) y verificar el resultado en el lugar donde
se ve: si es un arreglo visual o de datos, la verificación es en la
página renderizada tras cerrar y recargar, no solo en el código.
Reportar a Lenin qué quedó decidido, dónde quedó registrado y qué
se desbloqueó.

## Ejemplos

- **Categoría de nivel de instrucción de un atleta:** contexto —
  sin categoría registrada no hay selección automática de nivel; hoy
  instrucciones usa Intermedio como default provisional declarado.
  Opciones — asignar la categoría que Lenin indique (desbloquea la
  selección automática) o mantener el provisional (el nivel no se
  adapta al atleta). Recomendación — asignarla: es el dato que la
  capa de instrucciones necesita y hoy falta para los cinco
  atletas. Ojo: no confundir con la «Categoría HYROX» de
  competencia del perfil; son dos datos con el mismo nombre.
- **Conflicto de nombre en Sheets:** llega un nombre con dosis que
  ningún alias resuelve. Contexto — la llave limpia sin dosis ya
  está decidida; falta decidir si es alias nuevo de una entrada
  existente o movimiento nuevo (y de qué familia). Opciones con
  consecuencia: alias (una sola entrada, técnica compartida) o
  entrada nueva (técnica propia, hay que razonarla y Lenin la
  revisa). No se crea la entrada ni el alias sin su elección.
- **Prescripción absurda de Población:** Población detecta una
  dosis que no cuadra con el formato del bloque. No la corrige en
  silencio ni la puebla tal cual sin decirlo: llega aquí con lo que
  dice Sheets, por qué no cuadra y las opciones (corregir en Sheets
  a X, poblar tal cual asumiendo Y, dejar el campo `sin dato` hasta
  corregir). Lenin elige; si el patrón puede repetirse, la
  resolución se registra como criterio de cordura.
- **Foco rojo de trayectoria (Lenin, 14 Dic 2026):** una
  evaluación/simulador muestra avance mínimo contra la
  trayectoria registrada desde el estado actual (ej. 50 Push
  Press unbroken @DB 35 lb → esperado ~80 a mediados de enero,
  real 62). Contexto — origen, posición, destino y fechas;
  opciones — subir dosis/volumen, cambiar estímulo/movimiento
  articulado, revisar recuperación/nutrición, o aceptar
  trayectoria más lenta; recomendación razonada. No se sigue
  programando la misma dosis en silencio. Los objetivos de
  estación de León no se buscan ahora: se mide avance en cada
  evaluación contra el estado actual (ej. 80/100, 150/200).
- **Objetivo del miércoles de Marc:** `Espalda, jalones y remos` no
  trae palabra de objetivo. Propuesto `hipertrofia`, sin confirmar.
  Hasta que Lenin confirme, el bloque queda `sin dato`: la propuesta
  no se aplica sola aunque parezca obvia.

## Lo que no se hace

- No decidir por Lenin: la skill propone y recomienda; la elección
  es suya y se registra con sus palabras.
- No adivinar lo no registrado ni rellenarlo con un default
  silencioso: provisional declarado o `sin dato`, y se pregunta.
- No registrar lo de una sola vez como si fuera regla: el ajuste de
  un día se aplica y se dice; solo se registra lo que acota el
  comportamiento automático futuro.
- No duplicar el perfil ni el Objetivo: el dato vive en su capa
  dueña; aquí solo queda la decisión y su alcance.
- No inventar datos de atletas, categorías, días, cargas ni citas:
  vacío = `sin dato`, y la bibliografía del Drive no se cita para
  lo que no cubre. Tampoco se descarta por no mencionar HYROX
  (Lenin, 14 Dic 2026): Wall Ball Shot = thruster, Walking
  Lunges = desplantes; se adaptan movimientos generales a los
  estándares HYROX sin exigir libro de HYROX.
- No crear una estructura que se contraponga a la existente sin
  avisar antes: lógica única, sin antinomias. Antes de crear una
  skill o glosario, buscar el existente que ya cubra el trabajo.
- No publicar en la app razones, opciones ni mensajes de sistema:
  la deliberación vive en la conversación con Lenin.
