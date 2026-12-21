# Auditoría de citas — Punto 2, Hybrid Mechanics Lab

Fecha: 7 Dic 2026. Auditoría de las citas de los glosarios del Punto 2
contra el texto real de los libros de Drive, carpeta BIBLIOGRAFÍA, y
análisis de calidad de glosarios y skills.

Archivos auditados: `GLOSARIO-FRAMEWORK-HML.md`,
`GLOSARIO-CADENA-HML.md`, `GLOSARIO-PIPELINE-HML.md`, `PROCESO-HML.md`
y las 4 skills (`framework_hml`, `cadena_hml`, `pipeline_hml`,
`lectura_contextual_hml`), en su versión del commit
`fa8cb9eff7ea647ea58fbeac46c7164e22012b7e`.

Libros consultados (archivos descargados de Drive y extraídos con
`pdftotext`):
- John J. Craig, *Introduction to Robotics: Mechanics and Control*,
  3.ª ed., Pearson, 2005, 408 págs. Texto completo verificable.
  Convención de páginas: el PDF lleva 8 páginas de desfase respecto a
  la numeración impresa (cap. 1 empieza en PDF p. 9 = impresa p. 1).
  En este archivo las páginas citadas son las impresas.
- Stephen J. Thomas, Joseph A. Zeni y David A. Winter, *Winter's
  Biomechanics and Motor Control of Human Movement*, 5.ª ed., Wiley,
  2023. **El archivo proporcionado tiene solo 30 páginas: portada,
  créditos, índice completo y cap. 1 (pp. 1–6). El cuerpo de los caps.
  2–13 NO está en el archivo.** Todo lo de Winter que no sea ficha
  bibliográfica, índice o cap. 1 es no verificable con este archivo.
- Susan J. Hall, *Basic Biomechanics*, 6.ª ed., McGraw-Hill, 2012,
  557 págs. Texto completo verificable.
- Aydın Tözeren, *Human Body Dynamics: Classical Mechanics and Human
  Movement*, Springer, 2000, 336 págs. Texto completo verificable.

## 1. Craig — tabla de veredictos

| # | Cita en el glosario (versión auditada) | Lo que dice el libro | Veredicto | Corrección aplicada |
|---|---|---|---|---|
| A1 | "la cinemática es la ciencia del movimiento que trata el movimiento sin tener en cuenta las fuerzas que lo causan", atribuida a cap. 3 | Cap. 1, sec. 1.2, p. 4: "Kinematics is the science of motion that treats *motion* without regard to the forces which cause it". En cap. 3, sec. 3.1, p. 62, la frase dice "treats *the subject*", no "motion". | Corregir — capítulo equivocado | Cita reatribuida a cap. 1, sec. 1.2, p. 4. |
| A2 | "un manipulador es, en general, una cadena cinemática abierta", atribuida a cap. 3 | La frase no existe así. Cap. 1, sec. 1.2, p. 5: "because a manipulator is *usually* an open kinematic chain" (en el caso de los robots industriales típicos). Cap. 3, sec. 3.2, p. 63: "A manipulator may be thought of as a set of bodies connected in a chain by joints" y advierte de robots con estructuras cinemáticas cerradas. | Corregir — no es cita textual y el capítulo es equivocado | Paráfrasis, sin comillas de cita: "usualmente una cadena cinemática abierta, en el caso de los robots industriales típicos" (cap. 1, p. 5). La ramificación de la pelvis se marca como adaptación HML, no de Craig. |
| A3 | "el Jacobiano especifica un mapeo de velocidades en el espacio articular a velocidades en el espacio cartesiano", atribuida a cap. 5 | Cap. 1, sec. 1.2, p. 7: "The Jacobian specifies a mapping from velocities in joint space to velocities in Cartesian space". En cap. 5 esa frase no aparece; el cap. 5 desarrolla el Jacobiano como matriz de derivadas parciales (sec. 5.7, pp. 149–150). | Corregir — capítulo equivocado | Cita reatribuida a cap. 1, sec. 1.2, p. 7. |
| A4 | Matriz de rotación (cap. 2) | Cap. 2, sec. 2.2, pp. 21–22: las columnas son los vectores unitarios de {B} escritos en {A}; sec. 2.3, p. 25: columnas de magnitud unidad y ortogonales. Sec. 2.8, p. 40: determinante +1 (ortonormal propia). Inversa = transpuesta, ecs. 2.6–2.7, p. 22. | Correcta | Se añadió: determinante +1, nueve números y tres independientes, y la comprobación de propiedades como entrada propia. |
| A5 | Transformación homogénea (cap. 2) | Cap. 2, sec. 2.3, p. 28, ec. 2.19: matriz 4×4 con rotación 3×3, posición 3×1 y fila [0 0 0 1]; sec. 2.5, p. 34: tres interpretaciones. | Correcta | Se añadieron las tres interpretaciones y el método de inversión. |
| A6 | Fuentes: Craig "caps. 2, 3 y 5" | El pipeline usa también cinemática inversa (cap. 4, secs. 4.1–4.2, pp. 101–103) y las aceleraciones se tratan en el cap. 6. | Corregir — incompleta | Fuentes actualizadas a caps. 2, 3, 4 y 5, con nota del cap. 6. |
| A7 | Jacobiano "también [relaciona] las fuerzas del extremo con los torques articulares" | Cap. 5, sec. 5.10, p. 157: "The Jacobian transpose maps Cartesian forces acting at the hand into equivalent joint torques" (ecs. 5.96–5.97). Es la **transpuesta**, no el Jacobiano sin más. | Corregir — cita mal asignada, contenido correcto en sustancia | Precisado: en fuerzas, es la transpuesta del Jacobiano (cap. 5, sec. 5.10, p. 157). |

## 2. Winter — tabla de veredictos

| # | Cita en el glosario (versión auditada) | Lo que dice el libro | Veredicto | Corrección aplicada |
|---|---|---|---|---|
| W1 | "*Biomechanics and Motor Control of Human Movement*, 5.ª ed., Wiley, 2023" | Créditos: "This fifth edition first published 2023 © 2023 John Wiley & Sons, Inc."; historial 1.ª 1980, 2.ª 1990, 3.ª 2004, 4.ª 2009. | Correcta | Sin cambio. |
| W2 | Autores: "David A. Winter y cols." | Portada: Stephen J. Thomas, Joseph A. Zeni y David A. Winter (deceased). Winter es el tercer autor y fallecido, no el primer autor. | Corregir | Autores corregidos a "Stephen J. Thomas, Joseph A. Zeni y David A. Winter" en todos los archivos. |
| W3 | Cap. 4, secs. 4.1.3 "Segment Mass and Center of Mass" y 4.1.4 "Center of Mass of a Multisegment System" | El índice trae literalmente "4.1.3 Segment Mass and Center of Mass, 69" y "4.1.4 Center of Mass of a Multisegment System, 72", cap. 4 «Anthropometry», pp. 67–87. El cuerpo del cap. 4 **no está en el archivo**. | Títulos correctos según índice; contenido no verificable con el archivo proporcionado | Se mantiene la cita con el calificador explícito "según índice — cuerpo del capítulo no incluido en el archivo proporcionado". |
| W4 | "La pelvis es la raíz estándar en biomecánica humana porque está cerca del centro de masa… Winter (2023, cap. 4) dedica el análisis… a esa idea" | `grep pelvis` en el texto de Winter: 0 resultados. El índice del cap. 4 no menciona la pelvis; 4.1.4 trata el *cálculo* del COM multisegmento, no prescribe la pelvis como raíz. Tampoco Hall ni Tözeren prescriben la pelvis como raíz. | No verificable con el archivo proporcionado | Reescrito: la pelvis se usa como raíz por defecto **por decisión de HML**; el cálculo del COM se cita a Winter (según índice), Hall y Tözeren. Título cambiado a "Raíz pelvis (por defecto en HML)". |
| W5 | Cap. 3, filtrado/suavizado y velocidades/aceleraciones (implícito en "derivar amplifica el ruido") | Índice, cap. 3 «Kinematics»: 3.5.1 "Nature of Unprocessed Image Data", 52; 3.5.2 "Signal Versus Noise in Kinematic Data", 53; 3.5.3 "Problems of Calculating Velocities and Accelerations", 54; 3.5.4 "Smoothing and Curve Fitting of Data", 54; 3.5.5 "Comparison of Some Smoothing Techniques", 60. Cuerpo del cap. 3 **ausente** del archivo. | Títulos correctos según índice; contenido no verificable | La entrada de filtrado cita las secciones según índice, con calificador, y advierte que ningún filtro concreto se verificó. |
| W6 | Filtro de Butterworth atribuible a Winter | `grep -i butterworth` en los tres textos: 0 resultados. Ninguno de los tres libros lo menciona. | No encontrada | No se cita Butterworth a ningún libro. Queda como decisión pendiente del Punto 3. |

## 3. Hall y Human Body Dynamics — tabla de veredictos

| # | Tema | Veredicto | Evidencia |
|---|---|---|---|
| H1 | Hall: cinemática lineal y angular, velocidad y aceleración | Correcta (no citada antes) | Cap. 10, pp. 319–346 (velocidad p. 322, aceleración p. 326, medias/instantáneas p. 329); cap. 11, pp. 355–379 (velocidad angular p. 363, aceleración angular p. 368, relaciones lineal-angular pp. 370–372). |
| H2 | Hall: cinemática 2D y planos anatómicos | Correcta (no citada antes) | Cap. 2, pp. 30–35 (formas de movimiento; planos sagital, frontal y transverso; ejes; los tres planos se cortan en el centro de masa). |
| H3 | Hall: centro de masa y método segmentario | Correcta (no citada antes) | Cap. 3, p. 64 (definición); cap. 13, pp. 435–439 (método segmentario: productos masa×posición sumados y divididos por la masa total). |
| H4 | Hall: filtrado/suavizado y derivación numérica | No encontrada | `grep` de filter/Butterworth/smoothing/low-pass en Hall: 0 resultados. Hall no sostiene el filtrado. |
| H5 | Hall: antropometría | Correcta (no citada antes) | Apéndice D, pp. 514–515: longitudes (% estatura), pesos (% peso corporal), localizaciones del CG segmentario y radios de giro, hombres y mujeres. Fuente: Plagenhoef, Evans y Abdelnour, 1983. Advertencia: medias de un número limitado de personas. |
| B1 | HBD citado solo como "como apoyo", sin autor ni año | Corregir (cita incompleta) | Aydın Tözeren, *Human Body Dynamics*, Springer, © 2000, 336 págs. Citado ahora con capítulos y páginas. |
| B2 | HBD: centro de masa | Correcta (no citada antes) | Cap. 3, sec. 3.3, pp. 58–63: (Σmᵢ)r꜀ = Σmᵢrᵢ; r꜀, v꜀ y a꜀ como medias ponderadas por masa. |
| B3 | HBD: velocidad y aceleración lineal y angular | Correcta (no citada antes) | Cap. 2, sec. 2.4, pp. 40–42 (v = dr/dt, a = dv/dt); cap. 4, sec. 4.3, pp. 88–91 (ω = dφ/dt). |
| B4 | HBD: antropometría | Correcta (no citada antes; es apéndice, no capítulo) | Apéndice 2, pp. 302–303: Tabla A.2.2 (Dempster 1955) y Tabla A.2.3 (de Leva 1996). |
| B5 | HBD: filtrado o Butterworth; pelvis como raíz estándar en Hall o HBD | No encontrada | `grep` de butterworth/smoothing/low-pass en HBD: 0. Ninguno prescribe la pelvis como raíz. |

Datos antropométricos concretos: aparecen en Hall Apéndice D (pp. 514–515)
y en HBD Apéndice 2 (pp. 302–303). No se reproducen valores numéricos en
los glosarios (regla HML: sin intervalos numéricos; son medias
poblacionales, no datos del atleta). Para verificar Winter cap. 4 hace
falta el archivo completo; su índice anuncia la sec. 4.1.7 "Use of
Anthropometric Tables and Kinematic Data", p. 75.

## 4. Análisis de calidad — hallazgos y correcciones

### 4.1 Huecos cerrados (18 entradas nuevas)

Conceptos que el pipeline o las skills usaban sin definir, ahora definidos
en los glosarios (formato Qué significa / Por qué importa / Cómo se
conforma; marcados "Definición HML" cuando no son cita de libro):

| # | Concepto | Dónde quedó |
|---|---|---|
| H1 | Filtrado | GLOSARIO-PIPELINE (fusionado con "Filtrado y suavizado de datos cinemáticos", con cita a Winter según índice) |
| H2 | Ruido | GLOSARIO-PIPELINE, entrada propia |
| H3 | Derivación numérica | GLOSARIO-PIPELINE, entrada propia |
| H4 | Sistema de referencia | GLOSARIO-FRAMEWORK, fusionado con "Marco de referencia" (Craig cap. 2) |
| H5 | Visibilidad (umbral 0.5, sincronizado con `scripts/leer_video.py`) | GLOSARIO-PIPELINE, entrada propia |
| H6 | Oclusión | GLOSARIO-PIPELINE, entrada propia |
| H7 | Calibración / escala (píxeles a metros) | GLOSARIO-PIPELINE, entrada propia |
| H8 | Frecuencia de muestreo / fps | GLOSARIO-PIPELINE, entrada propia |
| H9 | Ángulo articular | GLOSARIO-FRAMEWORK, entrada propia |
| H10 | Velocidad y aceleración (articular y del extremo) | GLOSARIO-FRAMEWORK, cubierto por las entradas de velocidad lineal y angular (Hall/Tözeren) |
| H11 | Simetría izquierda–derecha | GLOSARIO-FRAMEWORK, entrada propia |
| H12 | Repetición | GLOSARIO-FRAMEWORK, entrada propia |
| H13 | Instante y ventana de una métrica | GLOSARIO-FRAMEWORK, entrada propia |
| H14 | Objetivo de sesión | GLOSARIO-FRAMEWORK, entrada propia |
| H15 | «Sin dato» | GLOSARIO-FRAMEWORK, primera entrada |
| H16 | Antropometría (datos del atleta) | GLOSARIO-FRAMEWORK, fusionado con "Antropometría y proporciones de segmento" |
| H17 | Ficha de contexto | GLOSARIO-PIPELINE, entrada propia |
| H18 | Observación | GLOSARIO-FRAMEWORK, entrada propia |

Verificado como NO hueco: grados de libertad en 2D y cadena
abierta/cerrada sí estaban definidos; su problema era la contradicción
de C2 (abajo), no la ausencia. "Centro de masa" se cubre con la entrada
de centro de masa multisegmento; "fatiga", "carga" y "superficie" quedan
como campos de la ficha de contexto.

### 4.2 Contradicciones y vaguedades corregidas

| # | Hallazgo | Corrección |
|---|---|---|
| C1 | Paso 7 decía "se repiten los pasos 1 a 5" con un pipeline de 7 pasos; la simulación quedaba fuera del loop | Paso 7 y skill `pipeline_hml`: "se repiten los pasos 1 a 6" |
| C2 | Raíz pie descrita como cadena cerrada, pero pie → … → mano libre tiene un solo extremo fijo: por la propia definición del glosario es abierta con base fija | Reescrito: "cadena abierta con base fija en ese apoyo"; cerrada solo si además el otro extremo está fijo |
| C3 | "Una raíz por análisis" vs "raíz principal y secundaria" en el mismo párrafo | Reescrito: "una raíz por tramo y por cálculo"; dos raíces en tramos distintos, nunca mezcladas en el mismo cálculo |
| C4 | Foco rojo definido de tres formas distintas (Framework: fuera = foco rojo; Pipeline/lectura: fuera = candidato; ejemplo de lectura: caso aislado "no es foco rojo") | Definición unificada: fuera + confirmación (≥2 repeticiones, mismo sentido, sentido con contexto) = foco rojo; si no, candidato y luego observación |
| C5 | Métrica: "un número que resume" sin decir con qué operación se resume | Añadido: la definición exacta exige la operación de resumen (valor en un instante, media, máximo, mínimo o rango) |
| C6 | Jacobiano en el Paso 3 sin distinguir uso cinemático (MVP) de uso dinámico (posterior) | Paso 3 precisado: Jacobiano solo en su uso cinemático; fuerzas/torques, fase posterior |
| C7 | Lista de segmentos: Framework omitía la pelvis; Cadena la incluía como segmento y como raíz sin decirlo | Añadido: la pelvis es segmento o raíz según el papel que tenga en cada análisis, y se declara |
| C8 | "Nunca más de unas pocas recomendaciones" sin número | Tope fijado: máximo 3 por análisis, preferiblemente 1–2; marcado como Decisión HML |
| C9 | "Cuando lo amerite" (contraste con el reloj) con lista ejemplificativa, no cerrada | Criterio cerrado en la skill: solo (a) costo/fatiga o (b) recuperación entre estaciones; si no, "contraste no ameritado: [motivo]" |
| C10 | Cadena cinemática definida dos veces con matices distintos | La entrada de Framework remite a la definición canónica en GLOSARIO-CADENA |
| C11 | Visibilidad "baja" sin umbral, mientras el código ya tenía 0.5 | Entrada Visibilidad con umbral vigente 0.5, sincronizado con `leer_video.py` |
| C12 | Las 4 skills parafraseaban el glosario como checklist, sin criterios de ponderación | Añadidos a cada skill: criterios de ponderación, tabla "Qué hacer cuando falta un dato" y 2 ejemplos nuevos (correcto/incorrecto) |
| C13 | Intervalo personalizado: "se calcula" sin método, responsable ni actualización | Añadido: el procedimiento se define en el Punto 6; sin procedimiento declarado, el intervalo no existe |
| C14 | Referencia a `GLOSARIO-METRICAS-RELOJ.md` sin ruta (vive en la raíz de la repo, no en `hybrid-mechanics-lab/`) | Ruta corregida a `../GLOSARIO-METRICAS-RELOJ.md` (FitnessLab, fuera de esta carpeta) |

### 4.3 Decisiones HML marcadas (no son citas de libro)

A partir de ahora todas llevan la marca literal buscable
`**Decisión HML — no es cita de libro:**`: foco rojo, recomendación,
lectura puntual/contextual, vista atleta vs coach, realidad física /
contexto, intervalo personalizado, regla «sin dato, nunca se inventa»,
dos raíces en tramos distintos, pipeline en 7 pasos y su software,
simulación cinemática 2D primero, raíz pelvis como raíz por defecto, y
los criterios de confirmación y prioridad (2 repeticiones, tope de 3,
objetivo > causa > frecuencia, a validar en el Punto 6).

### 4.4 Conocimiento nuevo añadido (resumen)

De Craig (caps. 2, 3, 4 y 5): marco de referencia y sus tres lecturas,
propiedades comprobables de la matriz de rotación, cinemática directa vs
inversa, parámetros Denavit-Hartenberg, singularidad del Jacobiano,
matriz de rotación como matriz ortonormal propia, Jacobiano como matriz
de derivadas parciales y su transpuesta en fuerzas.

De Winter (según índice, contenido no verificado): estructura del
cap. 4 de antropometría y del cap. 3 de cinemática (ruido, suavizado,
velocidades y aceleraciones).

De Hall (caps. 2, 10, 11, 13 y Ap. D): planos anatómicos y ejes,
velocidad y aceleración lineal y angular (con distinción media /
instantánea y relativo / absoluto), centro de masa y método segmentario,
tablas antropométricas.

De Tözeren (caps. 2, 3, 4 y Ap. 2): posición/velocidad/aceleración
(v = dr/dt, a = dv/dt), centro de masa multisegmento (ecs. 3.7–3.9),
velocidad angular, tablas de parámetros de segmento (Dempster, de Leva).

## 5. Pendientes que quedan

- Conseguir el archivo completo de Winter (caps. 3 y 4) para verificar
  en contenido las citas W3 y W5; hasta entonces quedan como "según
  índice, no verificado".
- Definir en el Punto 3: filtro concreto y sus parámetros, método de
  derivación, calibración concreta y versiones de dependencias de
  `leer_video.py`; probar el script con un video real.
- Definir en el Punto 6: procedimiento de cálculo del intervalo
  personalizado, tabla de grados de libertad por articulación, y
  métricas e intervalos de Sled Push y Lunges.
- El filtro de Butterworth no aparece en ninguno de los tres libros
  verificados: si HML quiere prescribirlo, necesita otra fuente o una
  decisión explícita de Lenin.

## Actualización 16 Dic 2026 — nueva bibliografía

- Robertson 2.ª ed. 2014, Hamill 4.ª ed. y Oppenheim & Schafer 3.ª ed.:
  archivos completos y extraíbles en Drive; detalle de qué se leyó en
  BIBLIOGRAFIA-HML.md. Robertson está duplicado en Drive, sin borrar.
- PDF chico 263 KB: verificado, es guía comercial de McGinnis, no de
  Leva ni el libro. No citable. de Leva 1996 y Winter completo siguen
  sin verificar; McGinnis real tampoco está.

## Actualización 21 Dic 2026 — superado

- Winter 4ª ed. 2009 completo y de Leva 1996 verificados 19 Dic 2026 en BIBLIOGRAFÍA; las notas anteriores de «sin verificar» son histórico, no estado vigente. Citas a Winter 5ª ed. 2023 según índice quedan sustituidas por la 4ª completa donde aplique.
