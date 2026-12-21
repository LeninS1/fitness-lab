# Glosario — Perfil del atleta (Fitness Lab HYROX)

Variable **Perfil del atleta**: la ficha del atleta dentro de Fitness Lab.
Un perfil por atleta, no por día ni por ciclo.
No es el programa, no es el check-in, no es el historial de sesiones.
Es **quién es el atleta y qué mide su reloj**, para que el programa y los
ajustes se lean en su contexto.

## Por qué existe

El programa es el mismo tipo de trabajo para todos, pero no el mismo
atleta: la edad, el peso, la estatura, la disciplina y el foco cambian lo
que cada ejercicio significa para cada quien. El perfil guarda esos datos
en un solo lugar, y junto a ellos las métricas del reloj, para que al
abrir el perfil se vea al atleta completo sin buscar en varias fuentes.
Sin perfil, el programa no tiene a quién pertenece.

## Cómo se conforma

El perfil tiene dos partes, con reglas distintas. No se mezclan.

### Datos personales: los edita el atleta

| Campo | Qué es |
|---|---|
| Nombre | Nombre visible del atleta; lo edita él con «Guardar perfil» |
| Foto de perfil | Foto del atleta; se autoguarda al elegirla o quitarla (ver persistencia abajo) |
| Edad | Edad del atleta, en años |
| Peso | Peso corporal, en kg |
| Estatura | Estatura, en cm |
| Disciplina | Disciplina principal del atleta (por ejemplo, HYROX) |
| Sexo | Sexo del atleta (Femenino / Masculino) |
| Fecha de nacimiento | Fecha de nacimiento del atleta (no sustituye a la edad: la edad la sigue poniendo el atleta) |
| Categoría HYROX | Categoría en la que compite (por ejemplo, Open Men Solo, Pro Women Doubles) |
| Años entrenando | Años que lleva entrenando, en total |
| Objetivo principal | Objetivo principal del atleta (por ejemplo, bajar de 70 min en HYROX) |
| FC máxima (si se conoce) | Frecuencia cardiaca máxima, en ppm, solo si se conoce (medida en test o estimada por el reloj). Nunca se calcula como 220 − edad ni se pone un valor típico: si no se conoce, queda "sin dato" |
| Modelo de reloj | Modelo del reloj o banda que usa (por ejemplo, Garmin Forerunner 965). Es el dato que usa el catálogo por modelo (`MODELOS-RELOJ.md`): solo se buscan y muestran las métricas que ese modelo realmente arroja |
| Foco | En qué está enfocado el atleta en este ciclo (por ejemplo, ganar músculo, bajar tiempo de carrera) |

Estos datos los escribe y los actualiza el propio atleta, desde su
perfil. Cambian con el tiempo (el peso, el foco) y el atleta es quien
sabe cuándo cambiaron. Nadie más los edita por él. Los campos nuevos
(sexo, fecha de nacimiento, categoría HYROX, años entrenando, objetivo
principal, FC máxima, modelo de reloj) quedan vacíos — "sin dato" —
hasta que el atleta los llene; ningún valor se inventa, se deduce ni se
copia de otro atleta.

### Nombre y foto: persistencia (21 Dic 2026)

El nombre y la foto no viven solo en la memoria de la app. Regla
única, dueña este glosario:

- **Autoguardado de foto.** Elegir foto o quitarla guarda de
  inmediato, sin depender del botón «Guardar perfil»; el botón queda
  para el nombre y como reintento de sincronización. Si el campo
  nombre está vacío, la foto se guarda igual con el nombre actual
  del atleta.
- **Tope de tamaño garantizado.** La foto se comprime en la app
  (tamaño/calidad iterativos) hasta que el data URL mide máximo
  35,000 caracteres, para que siempre quepa en una celda de la hoja
  «Perfiles» y nunca entre a una ruta de archivo compartido con
  link. Si la imagen no se puede decodificar, error honesto; nunca
  se guarda el archivo crudo.
- **Caché local por atleta.** Nombre/foto quedan en localStorage
  bajo clave de ese atleta, validada contra su dueño antes de
  pintar: sobreviven recargar/cerrar en ese dispositivo, incluido
  quitar la foto (iniciales, sin resucitar). La caché de un atleta
  nunca se aplica a otro.
- **El servidor manda al entrar.** Se pinta primero la caché del
  atleta en sesión; después, si el servidor trae fila de ese
  atleta, es autoritativa (foto vacía = quitada) y actualiza la
  caché. Si no trae fila y la caché quedó pendiente de sincronizar,
  se reintenta el guardado al entrar.
- **✓ solo verificado.** El aviso de guardado y sincronizado solo
  aparece tras releer los perfiles del servidor y confirmar que la
  fila del atleta trae lo enviado. Si el servidor responde error,
  se muestra su texto; si no hay respuesta, se dice que quedó en
  este dispositivo y pendiente de sincronizar.

### Métricas del reloj: solo lectura

| Métrica | Qué se muestra | Fecha / hora |
|---|---|---|
| FC en reposo | Latidos por minuto en reposo | Fecha y hora de la medición, en texto pequeño y difuminado a la derecha del valor |
| VO2máx | Capacidad aeróbica estimada por el reloj | Solo fecha, sin hora |
| Altitud | Altitud a la que se entrenó | Fecha y hora de la sesión, y ubicación si el reloj la arroja |

Estas métricas vienen del reloj o la banda (Garmin / Coros). El atleta
no las edita: se leen, se guardan con su fecha (y hora cuando aplica) y
se muestran. El detalle de cada métrica está en el glosario de métricas
del reloj (`GLOSARIO-METRICAS-RELOJ.md`).

En el panel principal no se muestran las métricas: solo se ve el bloque
del atleta con su nombre y "Ver perfil y métricas". Al hacer clic en su
nombre se abre el perfil, con un botón para volver al panel.

## Qué campo nunca se inventa

- **El perfil entero.** Si el atleta todavía no entregó sus datos
  personales, el perfil queda vacío: no se pone una edad, un peso ni una
  estatura aproximados, ni se copia el perfil de otro atleta.
- **Las cargas del programa.** El perfil no trae cargas, pesos de trabajo
  ni marcas. Si el programa de un atleta está en blanco porque su perfil
  no se entregó, no se rellena con cargas inventadas ni con las de otro
  atleta.
- **Las métricas del reloj.** Si el reloj no midió o no estimó, la
  métrica queda "sin dato". No se pone el dato del día anterior ni un
  valor típico.

## Qué queda "sin dato" si no hay perfil

| Situación | Qué se muestra |
|---|---|
| Atleta sin datos personales entregados | Perfil vacío; cada campo "sin dato" |
| Sexo, fecha de nacimiento, categoría HYROX, años entrenando, objetivo principal, FC máxima o modelo de reloj sin entregar | Ese campo "sin dato"; el resto del perfil se muestra igual |
| FC máxima sin test ni estimación del reloj | "sin dato" (nunca 220 − edad ni un valor típico) |
| Atleta sin reloj sincronizado | Métricas "sin dato" |
| VO2máx sin carreras GPS al aire libre | "sin dato" (el reloj no lo estima solo con cinta) |
| Altitud sin ubicación del reloj | Valor con fecha y hora, ubicación "sin dato" |
| Disciplina o foco no definidos | "sin dato" (no se deduce por el programa que sigue) |

"Sin dato" no es un error: es el estado normal de un campo que todavía
no tiene información. No se esconde el perfil ni se rellena con
suposiciones.

## Reglas generales

- Sin perfil, no se inventa perfil: los campos quedan "sin dato" y se
  reporta al entrenador.
- Lo editable lo edita el atleta; lo del reloj es solo lectura. Nunca al
  revés.
- El perfil no decide el programa: el programa se construye por ciclo y
  se ajusta día a día con las métricas y el check-in. El perfil da el
  contexto, no las cargas.
- Un atleta, un perfil. Los datos de un atleta nunca se usan para
  rellenar el perfil de otro.
