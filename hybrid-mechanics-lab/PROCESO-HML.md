# Proceso HML — Framework general (Punto 2)

Todo lo que conforma el framework general de Hybrid Mechanics Lab vive en
esta carpeta, para que cada análisis de un movimiento use el mismo
vocabulario, el mismo pipeline y las mismas reglas. Nada de eso vive solo
en local.

Regla común a todas las skills: el glosario explica qué significa cada
valor, su importancia y cómo se conforma; la skill razona y pondera en base
al glosario. Sin dato, se reporta "sin dato", nunca se inventa. Los
intervalos son personalizados y se definen por movimiento después (Punto
6); aquí no hay ningún número ideal, ningún ángulo de referencia y ningún
valor de corte. En la app solo va lo que Lenin dice explícitamente para el
atleta, lo esencial para entrenar.

**Decisión HML:** la regla «sin dato, nunca se inventa» es una regla del
proyecto, no una cita de libro.

## Punto 1 (cerrado, no se reabre aquí)

- **Proyecto:** Hybrid Mechanics Lab (HML). **Lado comercial:**
  FitnessLab, la app Fitness Lab de control de entrenamiento (Lenin,
  Sebastián, Temo, Ricardo).
- **Principio:** no hay técnica ideal única; la técnica se adapta a la
  antropometría y al contexto de cada atleta.
- **Sujetos piloto:** Lenin (1.87 m, 87 kg) y Temo.
- **Reporte en 2 vistas:** el atleta ve solo lo accionable y
  simplificado; el coach ve el análisis completo técnico.
- **Realidad física:** se analiza en el contexto real (superficie,
  fricción, fatiga), no en laboratorio ideal.
- **Éxito del MVP:** varias métricas, no solo tiempo: tiempo + métricas
  del reloj (FC, fatiga, recuperación), con lectura puntual y
  contextual, no estricta. A veces el éxito es hacer lo mismo saliendo
  con menos fatiga. El contraste con el reloj se hace cuando lo
  amerite.
- **Stack:** MATLAB para prototipo y validación matricial, Python para
  captura por video y producto. Los códigos se crean sobre la marcha,
  por módulos.

## Fuentes

- John J. Craig, *Introduction to Robotics: Mechanics and Control*,
  3.ª ed., Pearson, 2005, caps. 2, 3, 4 y 5 (descripciones espaciales,
  cinemática directa, cinemática inversa y Jacobiano; las aceleraciones
  se tratan en el cap. 6).
- Stephen J. Thomas, Joseph A. Zeni y David A. Winter, *Winter's
  Biomechanics and Motor Control of Human Movement*, 5.ª ed., Wiley,
  2023, cap. 4 «Anthropometry» y cap. 3 «Kinematics». Nota: el archivo
  proporcionado contiene solo portada, índice y cap. 1; el cuerpo de
  los caps. 3 y 4 no está incluido, así que sus citas se apoyan en el
  índice y quedan marcadas como no verificadas en contenido.
- Susan J. Hall, *Basic Biomechanics*, 6.ª ed., McGraw-Hill, 2012:
  cap. 2 (formas de movimiento y planos anatómicos), cap. 10
  (cinemática lineal), cap. 11 (cinemática angular), cap. 13 (centro
  de gravedad y método segmentario) y Apéndice D (parámetros
  antropométricos).
- Aydın Tözeren, *Human Body Dynamics: Classical Mechanics and Human
  Movement*, Springer, 2000: cap. 2 (posición, velocidad y
  aceleración), cap. 3 (centro de masa), cap. 4 (movimiento plano y
  velocidad angular) y Apéndice 2 (parámetros de segmento).
- Los archivos están en Drive, carpeta BIBLIOGRAFÍA.
- Auditoría de citas y de calidad del Punto 2 (7 Dic 2026):
  `AUDITORIA-CITAS-HML.md`. En ella están los veredictos por cita
  (correcta / corregir / no encontrada / no verificable), las
  correcciones aplicadas y los huecos cerrados.

## Pipeline completo

Video → análisis cinemático → calculadora matricial → métricas → focos
rojos y recomendaciones → simulación → re-grabación. Cada paso guarda su
salida antes de pasar al siguiente. El detalle vive en
`GLOSARIO-PIPELINE-HML.md` y la ejecución en la skill `pipeline_hml`.

## Índice completo: lógica detrás de cada bloque

| Bloque | Lógica detrás | Glosario | Skill |
|---|---|---|---|
| Framework general | Vocabulario común de todo el proyecto: movimiento, repetición, cadena, vector, sistema de referencia, matriz, métrica, intervalo personalizado, foco rojo, observación, recomendación, lectura puntual, realidad física, vista atleta vs coach | `GLOSARIO-FRAMEWORK-HML.md` | `skills/framework_hml/SKILL.md` |
| Cadena cinemática | Cómo se modela el cuerpo antes de calcular: raíz pelvis (por defecto en HML, cerca del centro de masa) vs raíz pie (desde el suelo, útil en apoyo cerrado). Dos raíces distintas para lo mismo; una raíz por tramo y por cálculo | `GLOSARIO-CADENA-HML.md` | `skills/cadena_hml/SKILL.md` |
| Pipeline | Recorrido completo de un análisis, con entrada, salida y software por paso (Python para video, MATLAB/Python para cálculo); incluye ruido, filtrado, derivación, visibilidad, oclusión, calibración y fps | `GLOSARIO-PIPELINE-HML.md` | `skills/pipeline_hml/SKILL.md` |
| Lectura contextual | Interpretar cada métrica según el objetivo del momento y el contexto real; contrastar con las métricas del reloj solo cuando lo amerite, sin inventar | `GLOSARIO-FRAMEWORK-HML.md`, `../GLOSARIO-METRICAS-RELOJ.md` (FitnessLab, fuera de esta carpeta) | `skills/lectura_contextual_hml/SKILL.md` |
| Scripts | Códigos por módulos, creados sobre la marcha: leer el video a CSV, calcular ángulos con matrices | `scripts/README.md` | — |

## Archivos de esta entrega (Punto 2, con auditoría y enriquecimiento del 7 Dic 2026)

- `README.md` — entrada al laboratorio.
- `PROCESO-HML.md` — este índice.
- `AUDITORIA-CITAS-HML.md` — veredictos de citas, correcciones y huecos cerrados.
- `GLOSARIO-FRAMEWORK-HML.md`
- `GLOSARIO-CADENA-HML.md`
- `GLOSARIO-PIPELINE-HML.md`
- `skills/framework_hml/SKILL.md`
- `skills/cadena_hml/SKILL.md`
- `skills/pipeline_hml/SKILL.md`
- `skills/lectura_contextual_hml/SKILL.md`
- `scripts/leer_video.py`
- `scripts/calcular_angulos.m`
- `scripts/requirements.txt`
- `scripts/README.md`

## Qué quedó pendiente para el Punto 3

- Punto 3 (según la estructura acordada): herramientas y stack en
  detalle — confirmar versiones, instalar dependencias de
  `leer_video.py` en el equipo de Lenin y probar el script con un
  video real.
- Probar `leer_video.py` con un video real de Lenin o de Temo y revisar
  el CSV: qué puntos se detectan y cuáles quedan sin dato.
- Correr `calcular_angulos.m` en MATLAB con los puntos medidos (los del
  ejemplo son genéricos, no datos reales).
- Definir el filtrado de posiciones antes de derivar velocidad y
  aceleración (registrar qué filtro y con qué parámetros; el filtro de
  Butterworth no aparece en ninguno de los libros verificados, así que
  si se prescribe necesita otra fuente o una decisión explícita).
- Conseguir el archivo completo de Winter (caps. 3 y 4) para verificar
  en contenido las citas que hoy quedan como "según índice, no
  verificado".
- Después, Punto 6: métricas e intervalos personalizados por movimiento,
  empezando por Sled Push y Lunges como ejemplos. Eso no se hace aquí.

## Qué necesita Lenin

- Probar `leer_video.py` con un video real (cámara fija, cuerpo
  completo, buena luz, plano lateral).
- Confirmar que tiene MATLAB disponible para correr
  `calcular_angulos.m`, o decir si el prototipo pasa directo a Python.
- Conseguir el Winter completo (caps. 3 y 4) si quiere que las citas a
  Winter queden verificadas en contenido y no solo según índice.
