# Glosario: alta de un atleta nuevo en Fitness Lab

Dar de alta a un atleta nuevo no es solo crearle un usuario: es dejarlo
entero en los tres lugares donde Fitness Lab lo conoce — Google Sheets,
el archivo privado de Accesos y el código de GitHub — y verificar que el
servidor desplegado ya lo reconoce. Si falta uno de los tres, el atleta
no entra, aunque los otros dos estén bien.

## Los tres lugares (ninguno basta solo)

1. **Google Sheets (los datos):** un archivo por atleta, siempre.
   - Programa Base: pestaña «Programa Base Dic 2026», columnas A:M
     (Ciclo/Mes, Semana, Día, Bloque del día, Sesión, Tipo, Objetivo,
     Volumen objetivo, Intensidad objetivo, Estado, Calentamiento,
     Descanso entre sets, Indicaciones por bloque).
   - Control diario: columnas A:AJ (A:Q control diario — Fecha, Sueño
     score, Sueño horas, FC reposo, HRV, Body Battery, Readiness, Carga
     aguda, Entrenamiento, Duración, RPE, Carga sesión, Energía, Dolor,
     Motivación, Observaciones, Ajuste — y R:AJ métricas ampliadas del
     reloj).
   - Se copia la **estructura** (pestañas y encabezados) de otro atleta,
     nunca sus datos ni su programa.
2. **Archivo privado de Accesos (la llave):** «Fitness Lab - Accesos
   (Privado - Solo Lenin)», pestaña «Accesos», columnas Atleta / Código
   (4 dígitos) / Correo. El Apps Script busca ahí el código que el
   atleta teclea y decide quién es. Sin fila ahí, el código no existe.
3. **Código de GitHub (la app):**
   - `index.html`, objeto `ATHLETES`: una entrada por atleta, con
     `name`, `short`, `ini`, `role: "Atleta"`, `profile` y `week: null`
     (el programa real llega desde Sheets, no se escribe a mano).
   - `apps-script-sync.js`: `PROGRAM_FILES`, `CONTROL_FILES` y
     `ATHLETE_NAMES` con los IDs de sus dos archivos, y
     `athleteFromCode` reconociendo su nombre.

## Datos del atleta (se piden antes de empezar)

Nombre completo, disciplina (HYROX / Gym / etc.), estatura, peso, edad,
sexo, fecha de nacimiento, categoría HYROX, años entrenando, objetivo
principal, FC máxima solo si se conoce, modelo de reloj. Cada dato que
falta queda en blanco, «Sin dato», nunca inventado. La FC máxima nunca
se calcula como 220 − edad ni se pone un valor típico. No se copia el
perfil ni las cargas de otro atleta.

## Código de acceso

Cuatro dígitos, elegido por Lenin. Antes de asignarlo se verifica en el
archivo privado de Accesos que **ningún otro atleta lo tenga ya**. Los
códigos no se reproducen en la repo ni en el chat salvo necesidad
operativa ya autorizada.

Ejemplo real, 9 Dic 2026: para Marc Faucon se propuso primero el 1000,
pero el 1000 ya era el de Ricardo Madrid, así que no se pudo usar. Se
corrigió a 0011, que estaba libre.

## Redespliegue obligatorio

El Apps Script **desplegado** es el que manda, no el archivo de la repo.
Después de agregar al atleta en la repo hay que pegar el
`apps-script-sync.js` completo en Extensions > Apps Script y hacer
Implementar > Nueva implementación. Si la nueva implementación cambia
la URL `/exec`, hay que actualizar `SYNC_URL` en la app. Sin
redespliegue, el endpoint devuelve `{"ok":false,"error":"Código no
válido"}` aunque los Sheets, Accesos y GitHub ya estén bien — eso fue
exactamente lo que pasó con Marc Faucon el 9 Dic 2026: todo estaba
creado y el código 0011 seguía sin entrar hasta redesplegar.

## Verificación final

Entrar con el código en GitHub Pages: el perfil debe abrirse en blanco
(«Sin dato» donde falte) y el programa vacío hasta que Lenin le dé su
programa. El programa de un atleta nuevo no se rellena con el de otro.
