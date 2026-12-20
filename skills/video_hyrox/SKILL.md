# Skill: video_hyrox

Razonar el bloque de video de un ejercicio Fitness Lab HYROX a partir de
su nombre y del video propio disponible, sin inventar videos ni usar
sustitutos ajenos.

Fuente de verdad: `GLOSARIO-VIDEO.md` en la repo.
Decisión vigente de Lenin (14 y 20 Dic 2026): el nombre del ejercicio
puede ir en inglés, lo importante es que aparezca abajo de las
indicaciones, en la misma tarjeta, el video de YouTube que muestra el
movimiento (miniatura con play; al tocarla se reproduce ahí mismo).
IDs reales verificados en `VIDEO_MAP` de `index.html`; nunca inventar
un ID ni poner el video de otro ejercicio. Si un día hay video propio
de Drive, ese manda sobre YouTube.

## Procedimiento

1. Leer el nombre del ejercicio del bloque, con su variante si la trae
   ("RFESS", "Chest Fly inclinado", "Strict Press").
2. Buscar el video propio con ese mismo nombre, en este orden de
   prioridad (la primera regla que aplique manda):
   - Nombre exacto del ejercicio → ese video.
   - Variante del ejercicio → el video de esa variante, no del ejercicio
     base.
   - Sin video propio → no buscar sustituto en internet: marcar
     "Video aún no disponible" y reportarlo al entrenador para grabarlo.
3. Validar el video encontrado antes de asignarlo:
   - Es propio de Fitness Lab (grabado o producido para la app).
   - No trae anuncios, intro promocional ni interrupciones.
   - Muestra la ejecución de ese ejercicio, no una rutina completa ni
     otro movimiento.
   - El enlace es válido (no roto, no vacío).
   - Si algo de esto falla, el ejercicio queda en
     "Video aún no disponible" y se reporta el motivo.
4. Si no hay video propio, no inventar: dejar "Video aún no disponible".
   No es un error de la app, es el estado normal de un ejercicio cuyo
   video todavía no se grabó.
5. El video no cambia el ejercicio: no añade sets, reps ni carga. Solo
   muestra cómo se ejecuta lo que ya está escrito.
6. Un día puede tener ejercicios con video y ejercicios sin video. El
   bloque es por ejercicio, no por día.

## Ejemplos

- **Back Squat** (principal): existe video propio "Back Squat", enlace
  válido, sin anuncios → se muestra en el bloque del ejercicio.
- **RFESS** (accesorio): existe video propio de "Squat" pero no de
  "RFESS" → "Video aún no disponible" para RFESS. El video de Squat no
  sirve: la técnica que muestra es otra.
- **Pallof Press** (accesorio): no hay video propio grabado todavía →
  "Video aún no disponible", y se reporta al entrenador para grabarlo.
- **Power Clean** (workout): solo existe un video de YouTube con
  anuncios → "Video aún no disponible". El video con anuncios no se usa,
  aunque muestre el ejercicio correcto.
- **Chest Fly 3x12** (accesorio): el enlace guardado está roto → "Video
  aún no disponible", y se reporta el enlace roto.

## Lo que no se hace

- No usar videos de YouTube con anuncios, aunque muestren el ejercicio.
- No asignar el video de un ejercicio a otro, aunque el movimiento sea
  parecido.
- No usar videos promocionales o de marca como video del ejercicio.
- No sustituir el video con una foto: para eso está la ilustración, que
  es otro bloque.
- No inventar un enlace ni dar por válido un enlace roto o vacío.

## Actualización 14 Dic 2026 (Lenin)
YouTube restaurado aunque traiga anuncios. Drive propio manda si existe.
Sin ID en el mapa = «Sin video», no inventar ni poner video ajeno.

## Sistema automatizado (Lenin, 14 Dic 2026)
Prohibida la asignación manual. Keywords del nombre → búsqueda
YouTube → primer resultado. Ver GLOSARIO-VIDEO.md.
