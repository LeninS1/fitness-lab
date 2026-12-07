# Skill: finalizar_entrenamiento_hyrox

Registrar el cierre de la sesión del día en Fitness Lab HYROX: al
pulsar el botón píldora "Entrenamiento finalizado", guardar en la
tabla de control del atleta los scores que depositó en los bloques
del día, sin inventar datos.

Fuente de verdad: `GLOSARIO-FINALIZAR-ENTRENAMIENTO.md`.
Glosarios relacionados: `GLOSARIO-CHECKIN.md` (el check-in es de la
mañana, antes de entrenar; el cierre es después), `GLOSARIO-INTENSIDAD.md`
(el banner RPE es lo prescrito, no lo hecho), `GLOSARIO-CRONOGRAMA.md`
(orden de la sesión).

## Dónde va el botón

- Botón píldora "Entrenamiento finalizado", al final del entrenamiento
  del día, después del último bloque (accesorios o workout).
- Antes de los videos. Los videos ya no forman parte del entrenamiento:
  son ejemplos en video, material de apoyo, y van después del cierre,
  sin número de bloque.
- El botón no es un bloque de entrenamiento: no lleva número, no lleva
  banner de intensidad, no lleva sets/reps/descanso.

## Procedimiento

1. Leer los bloques del día de hoy, en el orden de la sesión
   (Instrucciones → Calentamiento → Movilidad → Principal →
   Accesorios → Workout), y anotar el score de cada bloque tal cual
   lo puso el atleta, con su estado:
   - Palomita: hay score. Guardar el valor tal cual.
   - Tacha: se registró la actividad con el score vacío. Guardar
     "sin dato", no un cero.
   - Vacío: sin registro todavía. Guardar "sin dato" para ese bloque,
     sin inventar nada.
2. Validar que hay al menos un score (al menos una palomita) en alguno
   de los bloques del día. Si todos están vacíos o con tacha sin
   score, no guardar nada y avisar: "Falta al menos un score para
   finalizar". No inventar un score para poder guardar.
3. Comprobar que ese día y ese atleta no se hayan finalizado ya:
   buscar en el archivo de control del atleta (MÉTRICAS, pestaña con
   su nombre) una fila con la misma Fecha (columna A) y el mismo
   Entrenamiento (columna I). Si ya existe, no duplicar: avisar que
   ese día ya está finalizado y mostrar lo guardado.
4. Armar la fila A:Q del archivo de control del atleta, un día = una
   fila, con el mapeo del glosario:
   - A Fecha: fecha del día de la sesión.
   - I Entrenamiento: nombre de la sesión del día.
   - J Duración: solo si se midió o se registró.
   - K RPE: RPE del día, solo si el atleta lo puso. Nunca deducirlo
     del banner RPE prescrito.
   - P Observaciones: el detalle por bloque, un bloque por renglón
     o separado por ";", por ejemplo: "Bench Press 3x6: score 8;
     Chest Fly 3x12: sin dato; Strict Press 3x8: score 7".
   - B–H y L–O y Q: solo si hay dato real (reloj o check-in del día).
     Vacío es "sin dato", nunca un 0 ni un valor copiado de otro día.
5. Guardar por la vía del Apps Script (`doPost`, acción de finalizar,
   con el código del atleta): el script valida el código, abre el
   archivo de control de ese atleta y anexa la fila. La app espera
   la confirmación del servidor antes de dar el cierre por hecho.
6. Confirmar al atleta que sus scores quedaron guardados (qué bloques
   con score, cuáles sin dato). Si el guardado falla, avisar qué falló
   y no marcar el día como finalizado. Un finalizar sin confirmación
   no se da por hecho.

## Ejemplos

- **Lunes, Lenin, principal Bench Press 3x6 score 8, Chest Fly 3x12
  score 7, resto sin score** (ejemplo genérico): hay al menos un
  score, se guarda. Observaciones: "Bench Press 3x6: score 8;
  Chest Fly 3x12: score 7; Strict Press 3x8: sin dato; Hanging Leg
  Raise 3x10-12: sin dato; Pallof Press 3x12/lado: sin dato".
- **Día con todos los bloques vacíos** (ejemplo genérico): no se
  guarda nada. Aviso: "Falta al menos un score para finalizar".
- **Bloque con tacha (registro con score vacío)** (ejemplo genérico):
  se guarda "sin dato" para ese bloque, no un 0. El día se puede
  finalizar si otro bloque sí tiene score.
- **Día ya finalizado, se pulsa el botón de nuevo** (ejemplo
  genérico): no se duplica la fila. Aviso: "Este día ya está
  finalizado", y se muestra lo guardado.
- **Workout EMOM de Temo con score, resto sin dato** (ejemplo
  genérico): se guarda el score del workout y "sin dato" en el resto.
  El workout no se convierte en score de los bloques de fuerza.

## Lo que no se hace

- No inventar un score vacío como cero, ni como valor neutro.
- No copiar el score del día anterior, de otro bloque ni de otro
  atleta.
- No deducir el RPE del día (columna K) desde el banner RPE
  prescrito: lo prescrito no es lo hecho.
- No guardar una segunda fila si el día ya se finalizó.
- No guardar si no hay al menos un score.
- No dar el cierre por hecho sin confirmación del servidor.
- No usar el cierre de un atleta para cerrar el día de otro.
- No contar los videos como bloque: ver un video no finaliza el
  entrenamiento, y finalizar no depende de haber visto un video.

## Pendiente de implementación (no de la skill)

La app y el Apps Script desplegado aún no implementan la acción de
finalizar: el `doPost` actual solo anexa check-in. Para que esta
skill corra de verdad, el Apps Script debe añadir una acción de
finalizar que reciba el código del atleta, la fecha, la sesión y el
detalle por bloque, compruebe duplicado por Fecha + Entrenamiento y
anexe la fila A:Q. Hasta que eso se despliegue, la skill es la
especificación, no un proceso que ya corra.
