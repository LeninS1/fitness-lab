# Proceso Fitness Lab — sistematizado en la repo

Todo lo que conforma el proceso vive en esta repo, para que cada actualización de programa sea de buena calidad. Cada actualización periódica lee: métricas, resultados, glosarios y skills de esta repo, y aplica esas reglas al programa nuevo. Nada de eso vive solo en local.

Regla común a todas las skills: el glosario explica qué significa cada valor, su importancia y cómo se conforma; la skill razona y pondera en base al glosario para que cada bloque tenga valores adecuados. Sin dato, se reporta "sin dato", nunca se inventa. Lo prescrito no cambia con el check-in; el check-in solo decide el ajuste del día. En la app solo va lo que Lenin dice explícitamente para el atleta, lo esencial para entrenar.

## Fuentes de verdad

- **Sesiones de Entrenamiento**: Google Sheets, un archivo por atleta, en Drive ENTORNO DE ENTRENAMIENTO / PROGRAMACION. La app lo lee vía Apps Script (`apps-script-sync.js`, que devuelve también descanso e indicaciones).
- **Control cuantitativo**: `control-cuantitativo/` — metricas.csv, reporte_semanal.py, SKILL.md, README.md. Lee las métricas del reloj (Garmin/Coros) y los scores del atleta.
- **Entorno de control**: `skills/hyrox_control_environment/SKILL.md` — cómo construir y poblar los archivos de control por atleta.
- **Resultados y deducciones**: `docs/` — notas, simulador Garmin, TrueCoach Nov-Dic 2026.
- **App**: `index.html` (Fitness Lab Compartida, GitHub Pages, puerta por código).
- **Base de ilustraciones**: `ilustraciones-calentamiento.json` — movimientos que requieren ilustración, creciente con el tiempo.

## Índice completo: lógica detrás de cada bloque

| Bloque | Lógica detrás | Glosario | Skill |
|---|---|---|---|
| Instrucciones | Texto explícito para el atleta: qué hacer, en qué orden, cómo; 1–3 renglones; sin residuos internos ni razones | `GLOSARIO-INSTRUCCIONES.md` | `skills/instrucciones_hyrox/SKILL.md` |
| Calentamiento | Movimientos de activación; los poco conocidos llevan superíndice formal con instrucción en 2–3 renglones e ilustración vectorial en 3 planos (sagital, frontal, transversal) con flecha curva | `GLOSARIO-ILUSTRACIONES.md` | `skills/ilustraciones_hyrox/SKILL.md` |
| Movilidad | Prepara la articulación/rango que el principal del día exige; intensidad 1–3; antes de fuerza si prepara el principal, o sesión propia de domingo | `GLOSARIO-MOVILIDAD.md` | `skills/movilidad_hyrox/SKILL.md` |
| Principal | Fuerza compuesta, fresco; intensidad 7–8; descanso 2–3 min (fuerza máxima 3–5 min) | `GLOSARIO-INTENSIDAD.md`, `GLOSARIO-DESCANSO.md`, `GLOSARIO-CRONOGRAMA.md` | `skills/intensidad_hyrox/SKILL.md`, `skills/descanso_hyrox/SKILL.md`, `skills/cronograma_hyrox/SKILL.md` |
| Accesorios | Volumen complementario; intensidad 5–7; descanso 60–90 seg, dentro del bloque, nunca como bloque aparte | `GLOSARIO-INTENSIDAD.md`, `GLOSARIO-DESCANSO.md`, `GLOSARIO-CRONOGRAMA.md` | `skills/intensidad_hyrox/SKILL.md`, `skills/descanso_hyrox/SKILL.md`, `skills/cronograma_hyrox/SKILL.md` |
| Workout | Una prueba es máxima intensidad: 10/10 full; descanso lo marca el formato (EMOM por minuto, sin extra) | `GLOSARIO-INTENSIDAD.md`, `GLOSARIO-DESCANSO.md`, `GLOSARIO-CRONOGRAMA.md` | `skills/intensidad_hyrox/SKILL.md`, `skills/descanso_hyrox/SKILL.md`, `skills/cronograma_hyrox/SKILL.md` |
| Video | Apoyo visual por ejercicio; video propio sin comerciales; si no hay, "Video aún no disponible" | `GLOSARIO-VIDEO.md` | `skills/video_hyrox/SKILL.md` |
| Perfil del atleta | Datos personales editables (edad, peso, estatura, disciplina, sexo, fecha de nacimiento, categoría HYROX, años entrenando, objetivo principal, FC máxima solo si se conoce, modelo de reloj, foco); métricas del reloj solo lectura (FC en reposo con fecha y hora, VO2máx solo fecha, altitud con ubicación si el reloj la arroja) | `GLOSARIO-PERFIL.md`, `GLOSARIO-METRICAS-RELOJ.md` | `skills/perfil_hyrox/SKILL.md`, `skills/metricas_reloj_hyrox/SKILL.md` |
| Check-in | Dos lados sin mezclar: objetivo del reloj (no manipulable) y subjetivo del atleta; contraste go / go con ajuste / no-go, con señales duras primero; campos en tarjetas compactas como «Métricas del día», sin eliminar ninguna métrica | `GLOSARIO-CHECKIN.md`, `GLOSARIO-METRICAS-RELOJ.md` | `skills/checkin_hyrox/SKILL.md`, `skills/metricas_reloj_hyrox/SKILL.md` |
| Escala del día | Un número 0–100, fórmula ponderada fija (Readiness 30 + sueño 20 + Body Battery 20 + horas de sueño 10 + energía 10 + dolor invertido 10); semáforo verde/amarillo/rojo | `GLOSARIO-ESCALA-DIA.md` | `skills/escala_dia_hyrox/SKILL.md` |
| Actualizaciones | Contraste de la misma prueba hoy frente a hace un mes, mismo formato; solo se afirma mejora con par comparable | `GLOSARIO-ACTUALIZACIONES.md` | `skills/actualizaciones_hyrox/SKILL.md` |
| Duración estimada | Calculadora: calentamiento + movilidad + fuerza/accesorios con descansos en extremo alto + preparación del workout + workout + transiciones + estiramiento + holgura, redondeo a 5 min hacia arriba | `GLOSARIO-DURACION.md`, `GLOSARIO-DESCANSO.md` | `skills/duracion_hyrox/SKILL.md`, `skills/descanso_hyrox/SKILL.md` |
| Finalizar entrenamiento | Botón píldora "Entrenamiento finalizado" al final del entrenamiento, después del último bloque, antes de los videos; registra los scores del día en el control del atleta (A:Q), un día = una fila, sin duplicar; score vacío es "sin dato", nunca cero | `GLOSARIO-FINALIZAR-ENTRENAMIENTO.md` | `skills/finalizar_entrenamiento_hyrox/SKILL.md` |
| Banners | Etiqueta corta por bloque según su naturaleza; hoy solo existe el banner RPE ("RPE N de 10", sin cambiarlo); técnica pendiente, a priorizar después, sin contenido inventado | `GLOSARIO-BANNERS.md`, `GLOSARIO-INTENSIDAD.md` | `skills/banners_hyrox/SKILL.md`, `skills/intensidad_hyrox/SKILL.md` |
| Entreno | Panel del reloj, no una métrica sola: Readiness (zonas de Garmin), Estado de entrenamiento, Rendimiento (−20 a +20, solo durante la actividad), Última actividad y Puntuación de resistencia; Garmin ya pondera el Readiness, no se crea una ponderación nueva; sin dato, no se estima | `GLOSARIO-ENTRENO.md`, `MODELOS-RELOJ.md` | `skills/entreno_hyrox/SKILL.md` |
| Modelos de reloj | Catálogo por modelo: solo se buscan y muestran las métricas que ese modelo realmente arroja; un reloj sencillo no muestra tarjetas vacías; el modelo vive en el perfil del atleta | `MODELOS-RELOJ.md` | `skills/entreno_hyrox/SKILL.md` |
| Alta de atleta | Dar de alta a un atleta nuevo: pedir sus datos antes de empezar; verificar que el código de 4 dígitos esté libre en Accesos; crear sus dos Sheets (estructura copiada, datos vacíos); agregar su fila en Accesos; agregarlo en `ATHLETES`, `PROGRAM_FILES`, `CONTROL_FILES`, `ATHLETE_NAMES` y `athleteFromCode`; subir a GitHub y redesplegar el Apps Script, sin lo cual el endpoint devuelve «Código no válido» | `GLOSARIO-ALTA-ATLETA.md` | `skills/alta_atleta_hyrox/SKILL.md` |
| Orden de la sesión (transversal) | Cronograma razonado: Instrucciones → Calentamiento → Movilidad → Principal → Accesorios → Workout → Video | `GLOSARIO-CRONOGRAMA.md` | `skills/cronograma_hyrox/SKILL.md` |

Ningún bloque quedó sin lógica detrás: los 12 bloques de la app tienen su glosario y su skill. Los bloques Principal, Accesorios y Workout comparten intensidad, descanso y cronograma, porque su lógica es la misma y solo cambia el valor que razona cada uno.
