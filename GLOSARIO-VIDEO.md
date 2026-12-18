# Glosario — Video (Fitness Lab HYROX)

Variable **Video**: bloque de apoyo del ejercicio. Un video por ejercicio,
no por día. Muestra cómo se ejecuta ese ejercicio concreto para que el
atleta vea la técnica sin salir de la app. Política vigente: decisión de
Lenin del 14 Dic 2026, que sustituye la del 6 Dic (solo video propio).

## Por qué existe

El texto del ejercicio dice qué hacer (sets, reps, carga, descanso), pero
no muestra cómo se mueve el cuerpo. El video cubre ese hueco: el atleta
lo ve antes de ejecutar y corrige la técnica en el momento. Sin video, el
ejercicio depende solo de que el atleta ya conozca el movimiento; con
video, un movimiento poco conocido se entiende sin preguntar.

## Prioridad de fuentes (14 Dic 2026)

La primera capa que dé un video válido manda:

1. **Video propio de Drive.** Grabado o producido para Fitness Lab, sin
   anuncios. Cuando existe, manda sobre cualquier otra fuente.
2. **YouTube del mapa restaurado.** IDs reales recuperados del historial
   de la repo. YouTube con anuncios es válido desde el 14 Dic 2026; el
   propio sin anuncios sigue mandando cuando existe.
3. **Búsqueda automática por keywords.** Nada de asignación manual: del
   nombre del ejercicio se extraen las keywords (sin nxn, sin tempo, sin
   palabras vacías: «2x8/8 Rotación torácica en cuadrupedia» →
   «rotación torácica cuadrupedia») y se busca en YouTube vía Apps Script
   `action=ytSearch`, con cache de 6 h en servidor y cache en navegador;
   se muestra el primer resultado que coincide. El mapa restaurado es
   solo atajo inicial frente a esta búsqueda.
4. **«Sin video».** Si ninguna capa da un video del ejercicio, el bloque
   queda «Sin video». Nunca se pone el video de otro ejercicio:
   «ajeno» prohíbe asignar a mano el video de otro movimiento; la
   búsqueda automática por keywords es la vía autorizada, no una
   asignación manual.

## Cómo se conforma

- **Un video por ejercicio.** Cada ejercicio tiene su propio video: el de
  Back Squat muestra Back Squat, no una rutina completa. Un video que
  muestra varios ejercicios no corresponde a ninguno en concreto. Si el
  ejercicio trae variante («RFESS», «Chest Fly inclinado»), el video debe
  ser de esa variante, no del ejercicio base.
- **Duración corta.** El video muestra la ejecución, no una clase. Dura lo
  que dura ver el movimiento bien hecho unas pocas veces: en general,
  menos de un minuto.
- **Enlace, no archivo incrustado en Sheets.** En el control se guarda el
  enlace; la app reproduce desde ahí. Un enlace roto o vacío es lo mismo
  que no tener video: se cae a la siguiente capa de prioridad y se
  reporta.

## Qué NO debe ser

- **Video de otro ejercicio** asignado a mano, aunque el movimiento se
  parezca: la técnica que muestra es otra.
- **Video promocional o de marca** como video propio. En YouTube se
  acepta el anuncio de la plataforma, no un video que vende algo.
- **Captura de pantalla o foto.** El bloque de video es video; la foto
  del ejercicio es la ilustración, otro bloque.

## Reglas generales

- Sin video en ninguna capa, no se inventa uno: «Sin video» y se
  reporta. Que un ejercicio sea conocido no quita que lleve su video
  cuando se grabe; que sea poco conocido no autoriza asignar uno ajeno.
- El video no cambia el ejercicio: no añade sets, reps ni carga. Solo
  muestra cómo se ejecuta lo que ya está escrito.
- Un día puede tener ejercicios con video y ejercicios sin video. El
  bloque es por ejercicio, no por día.
