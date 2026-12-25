# Glosario — Finalizar entrenamiento (Fitness Lab HYROX)

Variable **Entrenamiento finalizado**: el cierre de la sesión del día.
No es un bloque de entrenamiento, no es un ejercicio, no es el check-in
de la mañana. Es el acto con el que el atleta dice "esta sesión ya se
hizo" y deja guardados los scores que puso en sus bloques.

## Qué significa

El botón píldora "Entrenamiento finalizado" aparece al final del
entrenamiento del día, después del último bloque (accesorios o workout),
antes de los videos. Los videos ya no forman parte del entrenamiento:
son ejemplos en video, material de apoyo, y por eso van después del
cierre, sin número de bloque.

Finalizar responde una sola pregunta: **¿qué hizo hoy el atleta en cada
bloque de la sesión prescrita?** La respuesta son los scores que el
atleta depositó bloque por bloque durante la sesión, ni más ni menos.

## Qué es un score de bloque

Cada bloque de entrenamiento lleva en su esquina superior derecha un
ícono de estado, que es la cara visible del score:

| Estado del ícono | Qué significa | Qué se guarda |
|---|---|---|
| Vacío | El bloque aún no tiene score. No se ha registrado nada. | Nada todavía. |
| Palomita | El atleta puso su score en el bloque. El bloque está hecho. | El score tal cual lo puso el atleta. |
| Tacha | El atleta registró la actividad con el score vacío. | "Sin dato": se hizo el registro, pero sin score. No es un cero. |

El score es del atleta y solo del atleta. Ni el entrenador ni el
sistema lo corrigen, lo completan ni lo promedian para que "cuadre"
con lo prescrito.

## Dónde se guarda

Los scores finalizados se guardan en el archivo de control diario del
atleta (MÉTRICAS, un archivo por atleta, siempre), en la pestaña con
su nombre, columnas A:Q:

| Columna | Campo | Qué se escribe al finalizar |
|---|---|---|
| A | Fecha | Fecha del día de la sesión. |
| B | Sueño score | Solo si viene del check-in / reloj. No se inventa. |
| C | Sueño horas | Solo si viene del check-in / reloj. No se inventa. |
| D | FC reposo | Solo si viene del reloj. No se inventa. |
| E | HRV | Solo si viene del reloj. No se inventa. |
| F | Body Battery | Solo si viene del reloj. No se inventa. |
| G | Readiness | Solo si viene del reloj. No se inventa. |
| H | Carga aguda 7d | Solo si hay dato. No se inventa. |
| I | Entrenamiento | Nombre de la sesión del día (por ejemplo, el bloque del día de Sheets). |
| J | Duración | Duración real de la sesión, solo si se midió o se registró. |
| K | RPE | RPE del día, solo si el atleta lo puso. No se deduce del banner RPE prescrito. |
| L | Carga sesión | Solo si hay dato. No se inventa. |
| M | Energía | Solo si viene del check-in del atleta. |
| N | Dolor / molestia | Solo si viene del check-in del atleta. |
| O | Motivación | Solo si viene del check-in del atleta. |
| P | Observaciones | El detalle por bloque: "Bench Press 3x6: score 8; Chest Fly 3x12: sin dato". Un bloque por renglón o separado por ";". |
| Q | Ajuste | Ajuste aplicado ese día, solo si lo hubo (ver `GLOSARIO-CHECKIN.md`). |

El detalle por bloque vive en Observaciones (P) porque la tabla de
control es un registro por día y por atleta, no una tabla por ejercicio.
Un día = una fila. Los scores por bloque no se reparten en columnas
que no les corresponden ni se inventa una columna nueva sin avisar.

## Qué nunca se inventa

- Un score vacío no es un cero, no es un valor neutro, no es "no hizo
  el bloque". Es "sin dato": se registró la actividad, pero sin score.
- No se copia el score del día anterior, ni de otro bloque, ni de otro
  atleta.
- No se deduce un score desde la intensidad prescrita (el banner RPE
  es lo prescrito, no lo hecho), ni desde la duración, ni desde el
  check-in.
- No se pone un 0 o un valor neutro para rellenar un campo vacío: vacío
  es "sin dato".
- No se convierte una percepción ("me sentí bien") en un score
  numérico.

## Reglas generales

- Un entrenamiento finalizado por día y por atleta. Si ese día ya se
  finalizó, no se guarda una segunda fila duplicada: se avisa que ya
  está finalizado y se muestra lo guardado.
- Para finalizar hace falta al menos un score en alguno de los bloques
  del día. Si todos los bloques están vacíos, el botón no guarda nada:
  avisa que falta al menos un score.
- Finalizar no cambia lo prescrito: ni la intensidad del bloque, ni el
  volumen, ni el programa. Solo registra lo hecho.
- Finalizar es por atleta: cada atleta finaliza su propio día. No se
  usa el registro de un atleta para cerrar el día de otro.
- El guardado se confirma: el atleta ve que sus scores quedaron
  guardados (o qué falló, si falló). Un finalizar sin confirmación no
  se da por hecho.
- Los videos quedan fuera del cierre: finalizar no depende de haber
  visto un video, y ver un video no finaliza el entrenamiento.

## Sin señal

Regla (25 Dic 2026): ningún score se pierde por falta de internet.

- Cada score se guarda primero en el celular y de ahí se envía a la
  tabla. Sin señal queda "por enviar" y la app lo dice arriba, en todas
  las pestañas.
- Sale solo al volver la señal con la app abierta, al regresar a la app
  o la próxima vez que ese atleta entre en ese celular. Con la app
  cerrada no sale nada: el código del atleta no se guarda para eso.
- El ✓ sigue significando una sola cosa: la tabla confirmó. "Guardado en
  este celular" no lleva ✓.
- Si otro celular registró algo de ese día mientras tanto, se juntan los
  dos: gana lo que el atleta tocó en este; lo demás se respeta.
- Imágenes y videos suben después de los scores y nunca los detienen.
  Máximo 35 MB por archivo. Tras 4 intentos fallidos la app deja de
  gastar datos y espera a que el atleta toque "Enviar ahora" o "Quitar".
- Un día enviado tarde va a su propio renglón, el de su fecha.
- Cerrar sesión no borra lo que falta por enviar; otro atleta que entre
  en ese celular no lo ve ni lo envía.
