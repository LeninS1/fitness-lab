# Skill: alta_atleta_hyrox

Dar de alta a un atleta nuevo en Fitness Lab, paso a paso, sin inventar
datos. Un alta no está terminada hasta que el atleta entra con su código
en GitHub Pages.

Fuente de verdad: `GLOSARIO-ALTA-ATLETA.md`.
Regla central: los usuarios NO se crean solos desde Google Sheets. Hay
que tocar tres lugares — Sheets, Accesos y código de GitHub — y después
redesplegar el Apps Script. Si falta uno, el alta está incompleta.

## Procedimiento

### 0. Pedir los datos a Lenin antes de empezar

Nombre completo, disciplina (HYROX / Gym / etc.), estatura, peso, edad,
sexo, fecha de nacimiento, categoría HYROX, años entrenando, objetivo
principal, FC máxima solo si se conoce, modelo de reloj.

Si falta un dato, queda en blanco, «Sin dato», nunca inventado. La FC
máxima nunca se calcula como 220 − edad ni se pone un valor típico. No
se copia el perfil ni las cargas de otro atleta. Se puede dar de alta
con el perfil en blanco y pedir los datos después, pero se reporta así.

### 1. Código de acceso: verificar que esté libre, antes de asignarlo

- El código lo elige Lenin: 4 dígitos.
- Antes de asignarlo, leer el archivo privado de Accesos
  («Fitness Lab - Accesos (Privado - Solo Lenin)», pestaña «Accesos»)
  y comprobar que **ningún otro atleta tenga ya ese código**.
- Si está usado, no se asigna: se corrige y se vuelve a verificar.
- Ejemplo real, 9 Dic 2026 (Marc Faucon): se propuso primero el 1000,
  pero el 1000 ya era el de Ricardo Madrid. Se corrigió a 0011, que
  estaba libre.
- Los códigos no se reproducen en la repo ni en el chat salvo necesidad
  operativa ya autorizada.

### 2. Google Sheets: sus dos archivos, estructura copiada, datos vacíos

- Crear «Programa Base — [Nombre]» y «HYROX Control — [Nombre]»,
  copiando la estructura de otro atleta: Programa Base, pestaña
  «Programa Base Dic 2026», columnas A:M; Control diario, columnas
  A:AJ (A:Q control diario y R:AJ métricas ampliadas del reloj).
- Solo encabezados: **sin copiar los datos ni el programa de otro
  atleta**. El programa queda vacío hasta que Lenin le dé el suyo.
- Anotar los dos IDs nuevos de los archivos.

### 3. Accesos: agregar la fila

- En el archivo privado de Accesos, pestaña «Accesos», agregar una
  fila: nombre completo + código (4 dígitos).
- Verificar por relectura que la fila quedó.

### 4. GitHub: agregar al atleta en el código

- `index.html`, objeto `ATHLETES`: una entrada nueva con clave en
  minúsculas sin acentos (ej. `marc`), `name`, `short`, `ini`,
  `role: "Atleta"`, `profile` con los datos entregados (lo que falte,
  vacío) y `week: null`. El programa real llega desde Sheets, no se
  escribe a mano en el código.
- `apps-script-sync.js`: agregar la clave a `PROGRAM_FILES`,
  `CONTROL_FILES` y `ATHLETE_NAMES` con los IDs nuevos, y que
  `athleteFromCode` reconozca su nombre.
- Subir con `push-files` (owner LeninS1, repo fitness-lab) y verificar
  en raw que la entrada y los IDs están.

### 5. Redespliegue OBLIGATORIO del Apps Script (lo hace Lenin)

- Pegar el `apps-script-sync.js` completo en Extensions > Apps Script
  y hacer Implementar > Nueva implementación.
- Si la nueva implementación cambia la URL `/exec`, actualizar
  `SYNC_URL` en la app.
- Sin este paso el alta NO funciona: el endpoint desplegado es una
  versión vieja sin el atleta nuevo y devuelve
  `{"ok":false,"error":"Código no válido"}` aunque Sheets, Accesos y
  GitHub ya estén bien. Eso pasó con Marc Faucon el 9 Dic 2026.

### 6. Verificación final

- Con `curl`, llamar al endpoint con `?code=XXXX`: ya no debe dar
  «Código no válido».
- Entrar con el código en GitHub Pages: el perfil debe abrirse en
  blanco («Sin dato» donde falte) y el programa vacío hasta que Lenin
  le dé su programa.
- Reportar: IDs de los dos Sheets nuevos, commit de GitHub y si el
  redespliegue ya quedó o sigue pendiente.

## Lo que no se hace

- No dar de alta solo en Sheets: la app no sabría que el atleta existe.
- No asignar un código sin verificar en Accesos que esté libre.
- No inventar edad, peso, estatura, disciplina, sexo, fecha de
  nacimiento, categoría HYROX, años entrenando, objetivo principal, FC
  máxima, modelo de reloj ni foco si no se entregaron.
- No calcular la FC máxima como 220 − edad ni poner un valor típico.
- No copiar el perfil, el programa ni las cargas de otro atleta.
- No dar el alta por terminada sin el redespliegue del Apps Script ni
  sin la verificación con el código en GitHub Pages.
- No reproducir códigos de acceso en la repo.
