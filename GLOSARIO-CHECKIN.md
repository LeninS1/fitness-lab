# Glosario — Check-in (Fitness Lab HYROX)

Variable **Check-in**: registro diario del estado del atleta antes de
entrenar, hecho la mañana del día de la sesión. Un solo check-in por día
y por atleta. No es un test, no es la sesión, no es una nota libre.
Es la foto del estado del atleta **ese día**, con la que se decide el
ajuste de la sesión prescrita.

## Qué significa

El check-in responde una sola pregunta: **¿cómo llega el atleta hoy a
la sesión que ya está prescrita?** No cambia lo prescrito (la intensidad
deseada del bloque sigue siendo la del programa); decide **cómo se
ejecuta hoy**: sesión completa, sesión con ajuste (recorte), o no se
entrena.

Se hace antes de entrenar, no después. Un check-in hecho después de la
sesión no sirve para ajustar ese día; se guarda como registro, no como
decisión.

## Importancia

- **Protege de entrenar en rojo**: un cuerpo con sueño corto, Readiness
  bajo o dolor agudo no rinde igual y se lesiona más fácil. El check-in
  es lo que frena a tiempo.
- **Evita decidir por sensación sola**: la sensación del atleta importa,
  pero también el dato del reloj. Cuando los dos discrepan, se ve, no se
  esconde.
- **Hace comparable el día a día**: mismo formato todos los días, mismas
  escalas. Sin eso, no se puede contrastar una semana con otra ni ver si
  la carga se está acumulando.
- **Alimenta la escala del día**: la escala del día 0–100 se calcula
  desde los datos del check-in (ver `GLOSARIO-ESCALA-DIA.md`). Sin
  check-in, no hay escala.

## Cómo se conforma: dos lados

El check-in tiene dos lados que **no se mezclan**. Uno es objetivo y
viene del reloj; el otro es subjetivo y lo pone el atleta. Los dos se
guardan juntos, pero cada uno con su fuente.

| Lado | Fuente | El atleta lo edita | Qué trae |
|---|---|---|---|
| Objetivo | Reloj / banda (Garmin / Coros) | No, nunca. Solo lectura. | Readiness, Body Battery, sueño score y horas, FC en reposo, HRV, carga aguda 7d |
| Subjetivo | Atleta, en la app | Sí, es suyo | Horas de sueño percibidas, energía, dolor / molestia, motivación, observaciones |

### Lado objetivo (reloj, no manipulable)

Dato que viene del reloj o la banda, no del atleta. Se lee y se guarda
con su fecha, igual que en el glosario de métricas del reloj
(`GLOSARIO-METRICAS-RELOJ.md`).

| Métrica | Unidad | Qué dice en el check-in |
|---|---|---|
| Readiness | 0–100 | Qué tan listo está el cuerpo para entrenar hoy. |
| Body Battery | 0–100 | Energía disponible al despertar. |
| Sueño (score) | 0–100 | Calidad del sueño de la noche anterior. |
| Sueño (horas) | horas | Duración medida del sueño de la noche anterior. |
| FC en reposo | ppm | Latidos por minuto en reposo, al despertar. |
| HRV (VFC) | ms | Variabilidad nocturna. Baja con estrés / fatiga. |
| Carga aguda 7d | puntos | Suma de carga de los últimos 7 días. |

- El atleta **nunca** edita estos valores, aunque no le gusten.
- Si el reloj no midió, no estimó o no sincronizó, la métrica queda
  "sin dato". No se pone el valor del día anterior ni un número
  aproximado.
- La FC en reposo se guarda con fecha y hora; el VO2máx no forma parte
  del check-in diario (es una estimación lenta, solo con fecha, y solo
  existe con carreras GPS al aire libre).

### Lado subjetivo (atleta)

Lo que el atleta reporta de sí mismo, en la app, con escalas fijas.
Estas escalas son siempre las mismas para todos los atletas y todos los
días; no se cambian por atleta ni por fase.

| Campo | Escala | Qué significa |
|---|---|---|
| Horas de sueño (percibidas) | horas, con decimales si las hay | Cuánto cree el atleta que durmió. Puede diferir de las horas medidas por el reloj; esa diferencia se reporta, no se corrige. |
| Energía | 0–10 | 0 = agotado, sin energía para nada; 10 = energía plena. Es energía general al despertar, no ganas de entrenar. |
| Dolor / molestia | 0–10 | 0 = sin dolor ni molestia; 10 = dolor máximo. Se anota la zona en observaciones. Un dolor agudo que impide moverse es una señal dura (ver abajo). |
| Motivación | 0–10 | 0 = ninguna gana de entrenar; 10 = ganas plenas. Es ganas, no capacidad: motivación alta no compensa un Readiness bajo. |
| Observaciones | texto libre, corto | Lo que el dato no dice: dónde duele, si está enfermo, si durmió mal por algo concreto, si algo cambió. Sin texto de ejemplo ni residuos de instrucciones. |

- Los scores subjetivos son del atleta y solo del atleta. Ni el
  entrenador ni el sistema los corrigen para que "cuadren" con el reloj.
- La motivación **no** entra en la escala del día: es información para
  el entrenador, no un componente de la puntuación. Un atleta muy
  motivado con el cuerpo en rojo sigue en rojo.

## Formato: tarjetas compactas, como «Métricas del día»

Los campos del check-in se muestran como tarjetas compactas, en la
misma rejilla de 4 columnas y con el mismo estilo que las tarjetas de
«Métricas del día» y del perfil: misma tarjeta, mismo color por valor,
misma barra inferior con la longitud del valor en su escala y mismo
símbolo pequeño propio de cada campo, centrado verticalmente a la
derecha. Los campos subjetivos siguen siendo editables — el atleta los
llena en la tarjeta misma — y las métricas del reloj del formulario
siguen como campos ocultos (la lógica de semáforo, guardado y CSV las
sigue leyendo por id).

No se elimina ninguna métrica ni campo en el cambio de formato: fecha,
entrenamiento de hoy, sueño (horas), energía, dolor / molestia,
motivación, duración, RPE, carga y observaciones siguen todos, con los
mismos ids y la misma lógica de guardado. Observaciones sigue a lo
ancho (ocupa toda la fila) pero en tarjeta compacta. Los campos
subjetivos no llevan fecha ni hora debajo: son los valores de hoy y la
fecha es la tarjeta de Fecha del propio check-in.

## El contraste: objetivo contra subjetivo

El valor del check-in está en poner los dos lados frente a frente, no en
quedarse con uno solo.

- **Coinciden**: Readiness bajo + energía baja + sueño corto → el cuerpo
  y la sensación dicen lo mismo. Ajuste claro: recortar o no entrenar.
- **Discrepan**: Readiness bajo + energía alta, o Readiness alto +
  energía baja. Se reporta la discrepancia tal cual, no se promedia ni
  se corrige el dato del reloj para que coincida con la sensación, ni se
  descarta la sensación porque el reloj diga otra cosa. La discrepancia
  misma es información (por ejemplo, energía alta con Readiness bajo
  suele ser adrenalina o un buen despertar que no dura toda la sesión).
- **Solo hay un lado**: si falta el reloj (sin sincronizar) o falta el
  atleta (no hizo check-in), se decide solo con el lado que hay y se
  anota qué faltó. No se inventa el lado que falta.

## Qué nunca se inventa

- No se copia el dato del día anterior como si fuera el de hoy, ni del
  reloj ni del atleta.
- No se estima un Readiness, un Body Battery ni un sueño score que el
  reloj no dio.
- No se convierte una percepción en métrica: "me siento bien" no es un
  Readiness 80, y "dormí mal" no es un sueño score 40.
- No se pone un 0 o un valor neutro para rellenar un campo vacío: vacío
  es "sin dato".
- No se deduce la ubicación, la altitud ni ninguna métrica que el reloj
  no arrojó.

## Qué queda "sin dato"

- Una métrica del reloj que no se midió, no se estimó o no se sincronizó.
- Un campo subjetivo que el atleta no llenó.
- Un check-in entero, si el atleta no lo hizo ese día: el día queda sin
  check-in, no con un check-in inventado. La sesión de ese día se decide
  sin check-in (con el programa tal cual, salvo señal visible del
  entrenador) y se anota que no hubo check-in.
- La escala del día no se calcula si no hay datos suficientes para
  calcularla (ver `GLOSARIO-ESCALA-DIA.md`).

## Señales duras

Una señal dura manda el día a zona roja aunque el resto del check-in se
vea bien. No se negocia con la escala: la señal dura manda por encima
del número.

- Dolor agudo (8–10) o dolor que impide moverse o entrenar la zona.
- Fiebre, síntomas claros de enfermedad (garganta, gripe, malestar
  general fuerte).
- Lesión nueva o dolor que apareció durante la sesión anterior y no bajó.
- Sueño menor de 4 horas.
- Readiness menor de 30 o Body Battery menor de 25 al despertar.

Ante una señal dura, la decisión es no entrenar la sesión prescrita
(solo movilidad suave / recuperación, si el entrenador lo autoriza) y
reportarlo al entrenador. La señal dura se anota en observaciones.

## Reglas generales

- Un check-in por día y por atleta, hecho antes de entrenar, con fecha
  del día al que corresponde.
- Las escalas subjetivas (0–10) son fijas y las mismas siempre.
- El check-in decide el **ajuste** del día, no la intensidad prescrita.
  La intensidad deseada del bloque no cambia; lo que cambia es si se
  hace completa, recortada o no se hace.
- El dato del reloj nunca se promedia con el dato subjetivo ni se corrige
  para que coincida con él. Los dos lados se guardan y se muestran
  separados.
- El check-in es por atleta: cada atleta hace el suyo. No se usa el
  check-in de un atleta para decidir el día de otro.

## Mecanismos diarios (22 Dic 2026)
- Veredicto diario conectado a la sesión: la Escala del día muestra el
  ajuste de hoy (sin ajuste / −20–30% RPE máx 7 / bajar carga) y al
  guardar el check-in queda registrado por atleta con RPE y duración.
- En workout/simulador, junto al score: splits por octavo/tramo, split
  post trineo y quiebres de la serie objetivo, guardados con los scores
  y persistentes tras cerrar/reabrir. Vacío = sin dato.
- Carga propia Fitness Lab = RPE × duración; aguda 7 días y crónica
  promedio semanal de 28 días en Contraste, solo con registros reales.
  Sin RPE o sin duración no hay carga y no se imprime. Estado de
  entrenamiento / Carga aguda de Garmin se lee del anidamiento
  mostRecentTrainingStatus.latestTrainingStatusData.{deviceId}
  (verificado 22 Dic 2026) y solo se imprime con dato real; sin dato
  no hay fila vacía. ACWR numérico solo si Garmin lo trae como número
  o si vienen carga aguda y crónica reales.
- Domingo: aviso de contraste de la semana en Bandeja si hay datos del
  atleta; sin dato no hay aviso.
