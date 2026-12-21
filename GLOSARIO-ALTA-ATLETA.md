# Glosario: dar de alta a un atleta en Fitness Lab

Dar de alta a un atleta no es solo crearle un usuario: es dejarlo
entero en todos los lugares donde Fitness Lab lo conoce — su carpeta y
sus Sheets en Drive, el archivo privado de Accesos y el código de
GitHub — y verificar que el servidor desplegado ya lo reconoce y que
en la app solo ve lo suyo. Si falta un lugar, el alta está incompleta:
o el atleta no entra, o entra a un perfil vacío, o ve datos de otro.

Desde el 21 Dic 2026 el alta es **formulario-primero** (decisión de
Lenin): se le manda al atleta el enlace del cuestionario de alta y él
lo llena; con su respuesta aprobada se crea todo lo demás. La
especificación exacta del formulario vive en
`FORMULARIO-ALTA-ATLETA.md` (qué se pregunta y a dónde va cada
respuesta) y el procedimiento paso a paso en la skill
`skills/alta_atleta_hyrox/SKILL.md`. Este glosario define qué es un
alta completa; no repite ni las preguntas ni los pasos.

## Qué conforma el perfil de un atleta completo

1. **Respuesta del formulario aprobada.** El formulario recoge
   identidad y contacto, disciplina, categoría y objetivo con fecha,
   fecha de nacimiento, sexo, estatura, peso, años entrenando y nivel,
   disponibilidad y equipo, limitaciones y dolor, reloj y si duerme
   con él, FC máxima solo si la conoce, marcas opcionales si las
   tiene, alimentación si ya tiene plan, y su consentimiento de uso
   de datos para su entrenamiento. El formulario **no crea usuario ni
   código**: la respuesta se le presenta a Lenin, él aprueba el alta y
   elige el código. Lo que el atleta no sepa queda «sin dato», nunca
   inventado, y nunca se le piden contraseñas ni credenciales.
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

## Datos del atleta: de dónde salen

Salen del formulario, no de preguntarle a Lenin de memoria ni de
copiar a otro atleta. Cada dato que falta queda en blanco, «sin dato»,
nunca inventado: ni disciplina, ni nivel, ni marcas, ni objetivo. La
FC máxima nunca se calcula como 220 − edad ni se pone un valor típico:
solo entra si el atleta ya la conoce. Las marcas son opcionales: si
no las tiene, se miden entrenando, no se estiman.

Si un atleta llega sin poder llenar el formulario (caso excepcional),
Lenin entrega los datos y se asienta así; el flujo normal es el
enlace.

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

El formulario está creado y publicado (21 Dic 2026), especificado en
`FORMULARIO-ALTA-ATLETA.md`. Enlace de respuesta para el atleta:
https://docs.google.com/forms/d/e/1FAIpQLSeu2cTigJWHpGq20ECH79J0O4cMumAbf5nHJ6eK0wF220mRGA/viewform
Primer caso: Leonardo Valdéz, pendiente de llenarlo y del código que
elija Lenin; no se le ha creado carpeta, Sheet, usuario ni código, y
su disciplina y datos quedan «sin dato» hasta su respuesta.
