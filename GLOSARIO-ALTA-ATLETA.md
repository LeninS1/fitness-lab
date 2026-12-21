# Glosario: dar de alta a un atleta en Fitness Lab

Dar de alta a un atleta no es solo crearle un usuario: es dejarlo
entero en todos los lugares donde Fitness Lab lo conoce — su carpeta y
sus Sheets en Drive, el archivo privado de Accesos y el código de
GitHub — y verificar que el servidor desplegado ya lo reconoce y que
en la app solo ve lo suyo. Si falta un lugar, el alta está incompleta:
o el atleta no entra, o entra a un perfil vacío, o ve datos de otro.

Desde el 21 Dic 2026 el alta es **formulario-primero con dos
formularios y dos dueños** (decisión de Lenin): en el cuestionario
del atleta se le pregunta toda la información que se necesita en
Mechanics Lab completo (Fitness Lab + HML + alimentación + métricas)
y que viene de él —incluidos peso, altura y medidas de eslabones
L0-L5 declaradas—; la información que viene del entrenador la pone
Lenin, también mediante un Google Forms propio. Los dos formularios
no se mezclan ni se pisan. Especificaciones exactas:
`FORMULARIO-ALTA-ATLETA.md` (atleta) y
`FORMULARIO-ENTRENADOR-ATLETA.md` (entrenador, sin su enlace: es
privado y no va en la repo pública). El procedimiento paso a paso
vive en la skill `skills/alta_atleta_hyrox/SKILL.md`. Este glosario
define qué es un alta completa y cómo se vinculan las fuentes; no
repite ni las preguntas ni los pasos.

## Qué conforma el perfil de un atleta completo

1. **Dos respuestas enlazadas y aprobadas.** El formulario del
   atleta recoge lo que viene de él: identidad y contacto,
   disciplina, categoría, objetivo declarado con fecha, nacimiento,
   sexo, altura y peso con unidades, años entrenando, nivel,
   envergadura, composición si la tiene, eslabones L0-L5 declarados
   con instrucción de medición, entrenamiento actual (días, qué
   entrena hoy, duración, desde cuándo) aparte de su disponibilidad
   futura, equipo, historial de lesiones, movilidad percibida,
   reloj, banda de pecho y apps, consentimiento de video HML y
   movimientos a analizar, marcas declaradas, alimentación y
   consentimientos. El formulario del entrenador recoge lo que viene
   de Lenin: aprobación, código, disciplina/categoría/nivel
   confirmados, objetivo aprobado, estructura semanal,
   consideraciones particulares, benchmarks, antropometría validada,
   capacidad articular en reposo, calibración HML, alimentación,
   ruta de métricas y notas. Ningún formulario **crea usuario ni
   código solo**: la respuesta del atleta se le presenta a Lenin, él
   aprueba en su formulario y con ambas se crea todo lo demás. Lo
   que no se sepa o no se haya medido queda «sin dato», nunca
   inventado, y nunca se piden contraseñas ni credenciales.
2. **Carpeta personal en Drive**, dentro de ENTORNO DE ENTRENAMIENTO /
   PROGRAMACION, como la de los demás atletas. Ahí vive lo suyo y solo
   lo suyo.
3. **Programa Base** (su Sheet principal), con la estructura vigente
   copiada de un atleta de referencia y los datos vacíos:
   - Pestaña del programa (columnas vigentes al momento del alta,
     verificadas contra el atleta de referencia; no se fijan aquí
     porque la estructura evoluciona, ej. columnas de indicaciones
     Skill).
   - Pestaña «Perfil y objetivos»: los datos del formulario que son
     del atleta (disciplina, categoría, objetivo y fecha, foco,
     estatura, peso, años entrenando, nivel, reloj, FC máxima si la
     conoce, marcas si las tiene). La edad va **por fórmula desde la
     fecha de nacimiento**, nunca escrita a mano.
   - Pestaña «CONSIDERACIONES»: **solo particularidades de ese
     atleta** (disponibilidad, equipo, limitaciones, dolor,
     restricciones). Nada general del sistema: eso vive en skills y
     glosarios (corrección de Lenin, 20 Dic 2026).
4. **HYROX Control** (su Sheet de control diario y métricas del
   reloj), estructura copiada, datos vacíos.
5. **Hoja «Scores - \<nombre\>»** en su carpeta de PROGRAMACION, para
   sus scores.
6. **Subcarpeta de alimentación propia**, solo si aplica (tiene plan o
   se le va a dar uno). Cada atleta ve únicamente la suya.
7. **Archivo privado de Accesos** («Fitness Lab - Accesos (Privado -
   Solo Lenin)», pestaña «Accesos», columnas Atleta / Código / Correo):
   su fila con nombre, código de 4 dígitos y el correo del formulario.
   El Apps Script busca ahí el código que el atleta teclea y decide
   quién es. Sin fila ahí, el código no existe.
8. **Código de GitHub (la app):**
   - `index.html`, objeto `ATHLETES`: una entrada por atleta, con
     clave en minúsculas sin acentos, `name`, `short`, `ini`,
     `role: "Atleta"`, `profile` con los datos entregados (lo que
     falte, vacío) y `week: null`. El programa real llega desde
     Sheets, no se escribe a mano en el código.
   - `apps-script-sync.js`: `PROGRAM_FILES`, `CONTROL_FILES` y
     `ATHLETE_NAMES` con los IDs de sus archivos, y `athleteFromCode`
     reconociendo su nombre.
9. **Bandeja de entrada**: no se crea nada aparte; la app la arma con
   los avisos del sistema de ese atleta (métricas nuevas, sesión de
   hoy, plan de alimentación). En el alta se verifica que su bandeja
   no traiga avisos de otro atleta.
10. **Redespliegue del Apps Script y verificación** (abajo). Sin esto,
    todo lo anterior existe pero el atleta no entra.

En los Sheets se copia la **estructura** (pestañas y encabezados) de
otro atleta, nunca sus datos, su programa ni sus cargas. El programa
del atleta nuevo queda vacío hasta que Lenin le dé el suyo.

## Vinculación: Forms → Sheets → Fitness Lab

Orden de la vinculación: el atleta llena su formulario → Muse lee la
respuesta, se la presenta a Lenin y le entrega el formulario del
entrenador **prellenado** con nombre + correo tomados de esa
respuesta → Lenin aprueba y llena lo que viene del entrenador →
con ambas respuestas se ejecuta el alta según la skill → cada
respuesta se deposita en su destino de Sheets/Drive/Accesos → la
app lee de ahí. Las dos respuestas se enlazan por **nombre +
correo**, pero Lenin no los escribe en su formulario (decisión suya,
21 Dic 2026: «Prellénalo tú, yo no escribo al atleta»): los datos
del atleta se piden en el formulario del atleta; en el del
entrenador nombre y correo son solo la llave de enlace y llegan
prellenados por Muse. La plantilla de prellenado vive en archivo
privado local, nunca en la repo.

Límites reales, sin maquillar: la API de Google Forms **no vincula
una hoja de respuestas ni crea el usuario** al enviar. Las respuestas
se leen con el conector de Forms y el depósito en Sheets lo hace
Muse con los conectores tras la aprobación de Lenin; no es
automático. Vincular una Sheet de respuestas desde la interfaz de
Forms es opcional y esa hoja nunca se comparte con atletas.

Hueco de vinculación conocido (21 Dic 2026): el perfil que muestra
la app hoy vive en el objeto `ATHLETES` de `index.html` (código), no
lee la pestaña «Perfil y objetivos» de Sheets. En el alta, el perfil
de la app se puebla desde las respuestas igual que la pestaña, y la
pestaña queda como fuente de verdad del expediente; la ruta
propuesta para cerrar el hueco es que el Apps Script sirva el perfil
desde «Perfil y objetivos» (acción nueva + redespliegue Nueva
versión), para que actualizar la Sheet actualice la app sin tocar
código. No se hizo en esta tarea: hay un redespliegue pendiente y
otro trabajo en el panel.

### Matriz de propiedad por campo

Cada campo tiene un dueño. Una fuente nunca sobrescribe a la otra:
cuando ambas hablan de lo mismo, coexisten etiquetadas y manda la
del entrenador para programar y analizar.

| Campo | Dueño | Destino | Regla |
|---|---|---|---|
| Identidad, contacto, cómo llamarlo | Atleta | Accesos, ATHLETES, Perfil y objetivos | Llave de enlace: nombre + correo; en el formulario del entrenador llegan prellenados por Muse, Lenin no los escribe |
| Objetivo, foco, categoría | Atleta declara / Entrenador aprueba | Perfil y objetivos (declarado y aprobado) | Manda el aprobado; el declarado no se borra |
| Altura, peso, envergadura, eslabones L0-L5, composición | Atleta declara / Entrenador valida | Datos del atleta HML, Perfil y objetivos | Manda lo validado para HML; lo declarado queda etiquetado |
| Capacidad articular en reposo | Entrenador mide | Datos del atleta HML / capacidad articular | Límite duro; sin medir = «sin dato» |
| Entrenamiento actual, disponibilidad, equipo, trabajo/horarios | Atleta | Perfil y objetivos, CONSIDERACIONES | Actual y disponible coexisten, son cosas distintas |
| Lesiones, historial, movilidad percibida, movimientos que cuestan | Atleta declara / Entrenador interpreta | CONSIDERACIONES, Datos del atleta HML | La interpretación del entrenador no borra lo declarado |
| Estructura semanal, consideraciones, movilidad particular | Entrenador | Programación, CONSIDERACIONES | Solo particularidades de ese atleta |
| Marcas | Atleta declara / Entrenador valida | Perfil y objetivos (declaradas), Scores (validadas) | Mandan las validadas; las declaradas no se borran |
| Benchmarks / pruebas control | Entrenador | Scores, programación | Calendarizadas con requisitos |
| Video HML: consentimiento y movimientos deseados | Atleta | Registro del alta, Datos del atleta HML | Sin su sí no se graba ni se analiza |
| Video HML: movimientos a analizar, calibración | Entrenador | Datos del atleta HML | Sin calibrar, cinética estimada/«sin dato» |
| Alimentación: plan y nutriólogo | Atleta declara / Entrenador confirma | Perfil y objetivos, subcarpeta propia | Kcal/macros los pone el entrenador desde el plan |
| Reloj, banda, apps, FC máxima conocida | Atleta | Perfil y objetivos (métricas) | FC máxima nunca se calcula |
| Ruta y revisión de métricas | Entrenador | HYROX Control, programación | Las métricas mismas son del reloj, solo lectura |
| Métricas del reloj (sueño, HRV, readiness, FC reposo) | Reloj | HYROX Control, app | Nadie las edita; sin medición = «sin dato» |
| Código de acceso, aprobación del alta | Entrenador (Lenin) | Accesos, registro del alta | Verificar libre antes de asignar; nunca en la repo |
| Programa, scores de sesión, check-in | Sistema / atleta en la app | Programa Base, Scores, HYROX Control | Fuera de los formularios de alta |

## Datos del atleta: de dónde salen

Salen de los dos formularios, cada dato de su dueño, no de memoria ni
de copiar a otro atleta. Cada dato que falta queda en blanco, «sin
dato», nunca inventado: ni disciplina, ni nivel, ni marcas, ni
objetivo, ni medidas. La FC máxima nunca se calcula como 220 − edad
ni se pone un valor típico: solo entra si el atleta ya la conoce. Las
marcas declaradas son opcionales: si no las tiene, se miden
entrenando, no se estiman.

Si un atleta llega sin poder llenar su formulario (caso excepcional),
Lenin entrega los datos en el formulario del entrenador y se asienta
así; el flujo normal es el enlace.

## Código de acceso

Cuatro dígitos, elegido por Lenin después de aprobar la respuesta.
Antes de asignarlo se verifica en el archivo privado de Accesos que
**ningún otro atleta lo tenga ya**; si está usado, no se asigna, se
corrige y se vuelve a verificar. Ejemplo real, 9 Dic 2026: el primer
código propuesto para Marc Faucon ya era de otro atleta y hubo que
cambiarlo por uno libre. Los códigos no se reproducen en la repo ni
en el chat salvo necesidad operativa ya autorizada, y al atleta se le
entrega el suyo solo cuando Lenin lo autorice.

## Aislamiento por atleta

Cada atleta ve solo lo suyo: su carpeta, su programa, su control, sus
scores, su alimentación, sus métricas y su bandeja. En el alta se
comparte con él únicamente lo suyo (nunca carpetas de otros ni la
carpeta madre con acceso heredado a todos), y la verificación final
incluye cambiar de atleta en la app y confirmar que no se filtra nada
del anterior (bug de métricas ajenas en perfil de otro, 20 Dic 2026:
no repetirlo).

## Redespliegue obligatorio

El Apps Script **desplegado** es el que manda, no el archivo de la
repo. Después de agregar al atleta en la repo, Lenin pega el
`apps-script-sync.js` completo en Extensions > Apps Script y
redespliega como **Nueva versión de la implementación existente,
conservando la misma URL `/exec`** (Implementar > Gestionar
implementaciones > editar > Nueva versión). No se crea una
implementación nueva salvo que se quiera cambiar la URL a propósito;
si la URL cambia, hay que actualizar `SYNC_URL` en la app y volver a
verificar. Sin redespliegue, el endpoint devuelve
`{"ok":false,"error":"Código no válido"}` aunque Sheets, Accesos y
GitHub ya estén bien: eso pasó con Marc Faucon el 9 Dic 2026, todo
estaba creado y el código seguía sin entrar hasta redesplegar.

## Verificación final

Un alta no está terminada con el código subido: está terminada cuando
se comprueba en la página renderizada. Endpoint respondiendo con su
código (ya no «Código no válido»), entrada con su código en
https://lenins1.github.io/fitness-lab/ tras recargar, perfil con sus
datos del formulario y «sin dato» donde falte, programa vacío hasta
que Lenin le dé el suyo, bandeja sin avisos ajenos, y aislamiento
confirmado cambiando de atleta y volviendo. Si algo se ve mal en
pantalla, no se da por resuelto con código: se verifica en la página
renderizada o en el teléfono tras recargar.

Al entregar el alta se le da a Lenin el enlace directo de la app,
https://lenins1.github.io/fitness-lab/ , nunca el de la repo; y al
atleta, su código y ese mismo enlace, solo con autorización de Lenin.

## Estado al 21 Dic 2026

Los dos formularios están creados y publicados (21 Dic 2026). El del
atleta se amplió ese día a Mechanics Lab completo (64 preguntas:
peso y altura con unidades, eslabones L0-L5 declarados,
entrenamiento actual, historial, movilidad percibida, video HML) y
su enlace vigente, que sustituye al de la primera versión de 37
preguntas, es:
https://docs.google.com/forms/d/e/1FAIpQLSdSqzhEmGWq_-fHFOnPIsRkPfY8e6TVp0ZCMoVKnyaFnaZGtg/viewform
El del entrenador (53 preguntas) está publicado con enlace privado,
solo para Lenin, fuera de esta repo. Primer caso: Leonardo Valdéz,
pendiente de llenar el suyo, de la aprobación y código de Lenin en
el formulario del entrenador; no se le ha creado carpeta, Sheet,
usuario ni código, y su disciplina y datos quedan «sin dato» hasta
su respuesta.
