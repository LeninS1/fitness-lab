# Glosario — Video (Fitness Lab HYROX)

> **Decisión vigente (Lenin, 14 y 20 Dic 2026):** se restauraron los
> videos de YouTube aunque traigan anuncios, y van **abajo de las
> indicaciones en la misma tarjeta del ejercicio**: miniatura con
> play que al tocarla reproduce ahí mismo. El nombre puede ir en
> inglés; lo importante es que el video muestre el movimiento. IDs
> reales verificados en `VIDEO_MAP` (`index.html`), nunca inventados
> ni de otro ejercicio. Video propio de Drive, si existe, manda sobre
> YouTube. Lo de abajo queda como registro de la regla anterior
> (6 Dic 2026).

> **Vigente (25 Dic 2026):** el video va dentro de la tarjeta de cada
> ejercicio, a un costado del nombre. El bloque «Ejemplos en video» se
> quitó porque repetía lo mismo. Orden: video del coach en Drive,
> `VIDEO_MAP`, y si no hay ninguno la app lo busca sola con el día
> abierto, una tarjeta a la vez. Si no encuentra, la tarjeta queda sin
> video y no se anuncia nada.

Variable **Video**: bloque de apoyo del ejercicio. Un video por ejercicio,
no por día.
No es un tutorial genérico, no es un video de YouTube, no es material
promocional. Es el video **propio** que muestra cómo se ejecuta ese
ejercicio concreto, para que el atleta vea la técnica sin salir de la app.

## Por qué existe

El texto del ejercicio dice qué hacer (sets, reps, carga, descanso), pero
no muestra cómo se mueve el cuerpo. El video cubre ese hueco: el atleta
lo ve antes de ejecutar y corrige la técnica en el momento. Sin video, el
ejercicio depende solo de que el atleta ya conozca el movimiento; con
video, un movimiento poco conocido se entiende sin preguntar.

## Cómo se conforma

- **Video propio, sin comerciales.** El video es grabado o producido para
  Fitness Lab. No lleva anuncios, no lleva intro promocional, no
  interrumpe a mitad. Si un video trae anuncios, no es válido para el
  bloque, aunque muestre el ejercicio correcto.
- **Un video por ejercicio.** Cada ejercicio tiene su propio video: el de
  Back Squat muestra Back Squat, no una rutina completa. Un video que
  muestra varios ejercicios no corresponde a ninguno en concreto.
- **Duración corta.** El video muestra la ejecución, no una clase. Dura lo
  que dura ver el movimiento bien hecho unas pocas veces: en general,
  menos de un minuto. Si el video es largo, se revisa: probablemente trae
  contenido que no es la ejecución.
- **Enlace al video, no el video incrustado en Sheets.** En el control
  (Sheets) se guarda el enlace al video propio. La app lo reproduce desde
  ahí. Un enlace roto o vacío es lo mismo que no tener video.

## Cuándo lleva video y cuándo "Video aún no disponible"

| Situación | Qué se muestra |
|---|---|
| Hay video propio del ejercicio, enlace válido | El video, en el bloque del ejercicio |
| No hay video propio grabado todavía | "Video aún no disponible" |
| El enlace existe pero está roto o vacío | "Video aún no disponible" (y se reporta) |
| Solo existe un video de YouTube con anuncios | "Video aún no disponible" (no se usa el de YouTube) |
| El video existe pero es de otro ejercicio | "Video aún no disponible" para este ejercicio |

"Video aún no disponible" no es un error de la app: es el estado normal
de un ejercicio cuyo video propio todavía no se grabó. No se esconde el
bloque ni se pone un video sustituto.

## Qué NO debe ser

- **YouTube con anuncios.** Un video de YouTube, aunque muestre el
  ejercicio, trae anuncios, recomendaciones y distracciones. No se usa.
  La regla es simple: si tiene anuncios, no va.
- **Video de otro ejercicio.** El video debe corresponder al ejercicio del
  bloque. Un video de un movimiento parecido no sirve: la técnica que
  muestra es otra.
- **Video promocional o de marca.** Si el video vende algo (una marca, un
  gimnasio, un suplemento), no es el video del ejercicio.
- **Captura de pantalla o foto.** El bloque de video es video. Una foto
  del ejercicio no lo sustituye; para eso está la ilustración, que es
  otro bloque.

## Cómo se elige el video que corresponde a cada ejercicio

Leer el nombre del ejercicio del bloque y buscar el video propio con ese
mismo nombre, en este orden de prioridad. La primera regla que aplique
manda.

1. **Nombre exacto.** El video se llama igual que el ejercicio
   ("Back Squat", "Power Clean", "Pallof Press"). Si existe, ese es.
2. **Variante del ejercicio.** Si el ejercicio trae variante ("RFESS",
   "Chest Fly inclinado", "Strict Press"), el video debe ser de esa
   variante, no del ejercicio base. Un video de Squat no sirve para RFESS.
3. **Sin video propio.** Si no hay video con ese nombre ni de esa
   variante, no se busca un sustituto en internet: se marca
   "Video aún no disponible" y se reporta al entrenador para grabarlo.

## Reglas generales

- Si no hay video propio, no se inventa uno: se deja
  "Video aún no disponible" y se reporta.
- El video no cambia el ejercicio: no añade sets, reps ni carga. Solo
  muestra cómo se ejecuta lo que ya está escrito.
- Un día puede tener ejercicios con video y ejercicios sin video. El
  bloque es por ejercicio, no por día.
- El video propio es el único válido. Que un ejercicio sea conocido no
  quita que lleve su video cuando se grabe; que sea poco conocido no
  autoriza usar un video ajeno.

## Actualización 14 Dic 2026 (Lenin)
Se restauran los videos de YouTube aunque traigan anuncios, con los IDs
reales recuperados del historial de la repo (commit b3f107c8). Si un
ejercicio tiene video propio de Drive, ese manda sobre YouTube. Ejercicio
sin video en el mapa queda «Sin video», nunca se pone uno ajeno.

## Sistema automatizado (Lenin, 14 Dic 2026)
Nada de asignación manual de videos. Del nombre del ejercicio se
extraen las keywords (sin nxn, sin tempo, sin palabras vacías: «2x8/8
Rotación torácica en cuadrupedia» → «rotación torácica cuadrupedia»)
y se busca en YouTube; se muestra el primer resultado que coincide.
El mapa restaurado es solo atajo inicial. Búsqueda vía Apps Script
action=ytSearch, cache 6 h servidor y cache en navegador.
