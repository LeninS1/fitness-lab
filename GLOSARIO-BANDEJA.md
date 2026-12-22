# Glosario — Bandeja de entrada (Fitness Lab HYROX)

Variable **Bandeja de entrada**: la sección de la app (pestaña con icono
de sobre y contador de no leídos) que reúne los **avisos del sistema**
del atleta en sesión. Decisión de Lenin, 20 Dic 2026: contenido =
avisos del sistema (actualizaciones, métricas y veredictos), no
mensajes entre personas.

## Qué avisa

Solo datos reales que la app ya cargó de **ese** atleta:

- **Estatus del día** (22 Dic 2026): revisión diaria calendarizada
  en la repo, 07:00 America/Mexico_City. Para Lenin la genera
  `control-cuantitativo/generar_estatus_bandeja.py` en
  `estatus-bandeja.json` desde Garmin (Readiness, HRV, sueño, FC
  reposo, Body Battery, Estado de entrenamiento/carga aguda,
  crónica y ACWR si hay dato real) con veredicto y ajuste; la app
  lo enriquece con sesión de hoy y scores/RPE/duración/check-in
  de ayer de ese atleta. Otros atletas lo arman solo desde sus
  datos cargados; el archivo de Lenin nunca se les muestra.
- **Contraste de la semana** (22 Dic 2026): revisión profunda
  cada domingo 18:00 America/Mexico_City, mismo generador:
  promedios/tendencia 7 días, ACWR Garmin y decisión
  subir/mantener/repetir/recortar; la app agrega esperado vs
  obtenido, scores, splits, quiebres/escalón y carga propia
  RPE×duración del atleta en sesión.
- **Métricas nuevas**: la última lectura del reloj del atleta
  (etiqueta real de fecha/hora de la lectura, nunca la hora de
  apertura), con los valores que existan (Readiness, HRV, sueño,
  Body Battery, FC en reposo). Sin lectura cargada, no hay aviso.
  Si ya hay estatus del día, no se duplica con métricas/sesión.
- **Tu sesión de hoy**: el título de la sesión de hoy de la semana
  cargada, solo si la semana en memoria pertenece al atleta en
  sesión (dueño registrado al renderizar la semana).
- **Plan de alimentación**: el plan cargado del atleta (kcal y
  proteína si existen), con la fecha real del archivo o del plan.

Sin dato no hay aviso. Nunca se inventan avisos, fechas ni estados;
la bandeja vacía lo dice plainamente.

## Aislamiento por atleta

Cada aviso se arma leyendo únicamente las llaves del atleta en
sesión (caché de métricas y de alimentación llaveadas por atleta,
semana con dueño). Al cambiar de atleta la bandeja se reconstruye;
al cerrar sesión se limpia. Ningún perfil ve avisos de otro (bug de
métricas de Lenin en cuenta ajena, 14 Dic 2026: no repetirlo). El
HTML inicial de la sección va vacío a propósito: ningún aviso va
hardcodeado en la página.

## Leído / no leído

- El contador de la pestaña es el número de avisos sin leer del
  atleta en sesión; en cero, el contador desaparece.
- Tocar un aviso lo marca leído; «Marcar todo como leído» marca
  todos los visibles.
- El estado persiste en `localStorage` por atleta
  (`fitnessLab.inbox.<atleta>`), sin redespliegue de Apps Script.
- El id de cada aviso lleva su fecha/etiqueta real: una lectura
  nueva de métricas o la sesión de otro día es un aviso nuevo,
  no el mismo ya leído.

## Vigencia: 30 días

Orden de Lenin, 22 Dic 2026: cada mensaje/aviso se borra al mes.
Sustituye la vigencia de 10 días del 20 Dic para toda la Bandeja,
incluidos avisos diarios, semanales y previos: no conviven dos
vigencias. Un aviso de hace 11-30 días que antes ya no aparecía
puede volver a verse hasta cumplir el mes si su fuente sigue
generándolo; al pasar 30 días sale igual.

- Un aviso cuya **fecha real** tenga más de 30 días ya no aparece
  en la bandeja y no cuenta en el contador, esté leído o no
  leído. Aplica a todos los avisos. El generador de estatus poda
  su historial a 30 días y la app filtra igual al pintar.
- La fecha real de cada aviso sale de su fuente, nunca de la hora
  de apertura: métricas, la fecha de la última lectura; sesión de
  hoy, el día de hoy; plan de alimentación, la fecha del archivo
  o del plan.
- **Sin fecha real confiable** (p. ej. el plan solo trae nombre de
  archivo) no se inventa una: el aviso cuenta desde la primera
  vez que se vio en ese dispositivo, registrada en el estado por
  atleta (`seen` junto a `read` en `fitnessLab.inbox.<atleta>`), y
  a los 30 días sale igual que los demás. El registro de primera
  vez visto se conserva aunque el aviso ya haya salido, para que
  no resucite mientras la fuente siga generando el mismo aviso;
  si la fuente trae un aviso nuevo (otro id), entra con su propio
  conteo.

## Pendiente (sin fuente legible desde la app)

- **Veredictos HML**: el panel deposita en la hoja «Veredictos HML»,
  pero la app aún no tiene una acción del Apps Script para leerlos.
  Se conectan cuando exista esa acción y Lenin redespliegue.
- **Actualizaciones** (contraste de la misma prueba hoy vs hace un
  mes, ver `GLOSARIO-ACTUALIZACIONES.md`): sin resultados guardados
  legibles desde la app todavía; sin par comparable no hay aviso.

## Reglas generales

- En la bandeja solo va texto esencial para el atleta: título, dato
  y fecha real. Sin lógica interna ni mensajes sobre el sistema.
- La bandeja informa; no cambia el programa del día ni ajusta la
  sesión. El ajuste del día sigue siendo del check-in.
