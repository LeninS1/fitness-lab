# Skill: objetivo_sesion_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-OBJETIVO-SESION.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Razonar el Objetivo del Entrenamiento y el Objetivo por bloque de
Fitness Lab HYROX a partir de sus valores en Sheets, sin inventar
datos.

Fuente de verdad: `GLOSARIO-OBJETIVO-SESION.md`.
Variable Objetivo por bloque: una sola palabra, de la lista cerrada
de 13 valores. Variable Objetivo del Entrenamiento: la lista
deduplicada, en orden del cronograma, de los objetivos de los
bloques. Nada más.

## Lista cerrada

`hipertrofia`, `fuerza`, `potencia`, `fuerza-resistencia`,
`resistencia`, `técnica`, `velocidad`, `movilidad`, `recuperación`,
`descarga`, `test`, `simulador`, `acondicionamiento`.

En Sheets en minúscula; en la app con primera mayúscula.

## Procedimiento

1. Leer el Objetivo de cada bloque de la sesión: columna `Objetivo`
   de Sheets (columna G), campo `objetivo` en
   `apps-script-sync.js`, `objetivosPorBloque` en `index.html`
   (banner `objetivo-banner` en el encabezado de cada bloque). Solo
   cuenta ese campo: nunca el título, el volumen, las indicaciones
   ni el Foco del perfil.
2. Validar cada bloque por separado que sea una sola palabra de la
   lista cerrada:
   - Una palabra: sin espacios, sin punto, sin coma, sin fecha.
   - En la lista: uno de los 13 valores, sin variantes de ortografía
     ni sinónimos.
   - `fuerza-resistencia` es el único valor con guion y cuenta como
     una sola palabra.
   - Una frase fuera de lista NO se recorta para adivinar la
     palabra: «Hipertrofia diciembre, pectoral superior» queda
     inválida y ese bloque queda `sin dato` hasta que Sheets traiga
     la palabra sola.
3. Calcular el Objetivo del Entrenamiento: unión sin duplicar, en
   orden del cronograma (Calentamiento → Movilidad → Principal →
   Accesorios → Skill → Workout), de los objetivos válidos de los
   bloques. Si Principal y Accesorios comparten `hipertrofia`, se
   imprime una sola vez. Sin ningún objetivo válido, `sin dato`.
4. Modelo de datos: si Sheets trae una fila por bloque, cada fila
   trae su Bloque del día y su Objetivo, y cada bloque conserva el
   suyo. Si trae una fila por día (Bloque del día = Gym), esa fila
   es el bloque Gym y su objetivo es el de Principal y Accesorios;
   Calentamiento, Movilidad, Skill y Workout quedan `sin dato`
   hasta que tengan fila propia. Nunca se le inventa un objetivo a
   un bloque ni se le hereda el del día, salvo Principal y
   Accesorios en el modelo de una fila por día, que son el contenido
   de esa fila Gym.
5. Si un bloque es válido, usarlo como contexto de ese bloque y del
   entrenamiento: qué se protege si hay conflicto entre bloques
   (ver paso 6). No cambia por sí solo el rango de intensidad ni de
   descanso de ningún bloque: esos se siguen razonando desde el
   texto propio de cada bloque, según
   `skills/intensidad_hyrox/SKILL.md` y
   `skills/descanso_hyrox/SKILL.md`.
6. Si un bloque no es válido, no mostrarlo tal cual y no inventar
   otro: explicar por qué está mal y proponer el valor correcto de
   la lista (ver "Valores fuera de lista" abajo). La corrección la
   confirma Lenin en Sheets; mientras tanto el banner de ese bloque
   queda `sin dato`.
7. Cómo manda el objetivo en intensidad y descanso:
   - `hipertrofia` → se protege el volumen con técnica controlada:
     principal 7–8, accesorios 4–6, descanso 2–3 min en principal,
     2 min en accesorios (regla Lenin 9 Dic 2026).
   - `fuerza` → se protege la carga con técnica: principal 7–8,
     descanso 2–3 min entre series.
   - `potencia` → se protege la velocidad de ejecución: descanso
     2–3 min, porque lo que se recupera es el sistema nervioso.
   - `fuerza-resistencia` → se protege la técnica bajo fatiga:
     intensidad 4–6, descanso 60–90 seg.
   - `resistencia` → se protege el ritmo controlado: intensidad
     3–4, descanso 30–60 seg o continuo.
   - `técnica` → se protege la calidad del gesto: intensidad 1–3,
     descanso 60–90 seg. Nunca se falla.
   - `velocidad` → se protege el ritmo: intervalos 8–9, descanso
     según sea bajo carga (2–3 min) o carrera (continuo).
   - `movilidad` → se protege el rango: intensidad 1–3, descanso
     3 min si es bloque de técnica con tempo (regla Lenin 9 Dic
     2026), 30–60 seg si es movilidad suave sin tempo.
   - `recuperación` → se protege bajar la fatiga: intensidad 1–3,
     sin estímulo nuevo.
   - `descarga` → se protege la descarga: misma estructura, carga y
     volumen reducidos; la intensidad baja un nivel respecto a la
     semana normal.
   - `test` → se protege la medición: intensidad 9–10, el formato
     del test marca el descanso, sin extra.
   - `simulador` → se protege la práctica de carrera: intensidad
     8–10 según el formato, descanso lo marca el formato.
   - `acondicionamiento` → se protege el trabajo por tiempo:
     intensidad 8–9, descanso lo marca el formato.
   Los rangos son los que ya existen en `GLOSARIO-INTENSIDAD.md` y
   `GLOSARIO-DESCANSO.md`; esta skill no inventa números nuevos.
8. Estándar y control del bloque (lo que era «Intención», anulada
   como capa propia el 11 Dic 2026 y adherida a Objetivo): cada
   objetivo implica un estándar y un control, razonados en
   `GLOSARIO-OBJETIVO-SESION.md` («Estándar y control por
   objetivo»). Al razonar un bloque, aplicar el estándar de su
   objetivo: `test` = medir (protocolo de `GLOSARIO-PRUEBAS.md`,
   estándar estricto, score a Scores); `movilidad` = rango (rep
   válida definida en la entrada del movimiento); `técnica` =
   calidad antes que carga, nunca al fallo; `simulador` = estándar
   de estación con reglamento. La rep válida depende del propósito
   del bloque y solo se activa como control cuando Lenin lo decide
   y queda registrado en `GLOSARIO-TOMA-DECISIONES.md` (movilidad o
   estándares caídos). El banner sigue siendo una palabra: el
   estándar es razonamiento, no texto de app. Si el estándar buscado
   no es el del objetivo escrito (p. ej. demostrar fuerza), el
   problema es la palabra del bloque: se propone corregirla en
   Sheets, no se inventa otra capa.
9. Si ningún bloque trae objetivo declarado, no deducirlo del título
   ni de los ejercicios: el Objetivo del Entrenamiento queda
   "sin dato" y se reporta a Lenin.

## Valores fuera de lista

| Lo que llega | Por qué está mal | Valor propuesto de la lista |
|---|---|---|
| `Hipertrofia diciembre, pectoral superior` (Marc, Lun 14 y Vie 18, G2/G4) | Mezcla objetivo, ciclo y músculo en un solo campo. | `hipertrofia` en G2 y G4; `Diciembre 2026 · Hipertrofia` va en el Foco del perfil y `pectoral superior` ya está en el Título. |
| `Espalda, jalones y remos` (Marc, Mié 16, G3) | Es descripción de sesión, no trae ninguna palabra de objetivo. | `hipertrofia`, propuesto, confirmar con Lenin (Gym de diciembre, 3x12 a RPE 7, igual que lunes y viernes). |
| `hipertrofia. Diciembre...` (valor viejo de Marc) | Mezcla objetivo y ciclo; trae punto y fecha. | `hipertrofia`; `Diciembre 2026 · Hipertrofia` va en el Foco del perfil. |
| `Pecho y deltoide anterior, con trabajo de core / oblicuos.` | Es descripción de sesión y grupos musculares, no objetivo. | `hipertrofia` (fase diciembre 2026); el pecho es el título. |
| `Espalda, con énfasis en romboides, trapecios y erectores espinales.` | Igual: descripción + músculos. | `hipertrofia`. |
| `Pierna completa, con énfasis en flexores...` | Igual: descripción + músculos. | `hipertrofia`. |
| `Workout del ciclo o carrera larga, según la semana...` | Frase con cuatro sesiones distintas en una. | Una por semana: `simulador`, `resistencia` o `test`, según lo que sea esa semana. |
| `Movilidad y recuperación...` | Dos objetivos en uno. | `movilidad` o `recuperación`, uno por día, según lo que sea la sesión. |
| `Diciembre`, `Diciembre 2026`, `Diciembre 2026 · Hipertrofia` | Es el ciclo, no el día. | Va en el Foco del perfil; el objetivo de la sesión es `hipertrofia` (o el que toque ese día). |
| `Fuerza máxima` | Dos palabras. | `fuerza` si es mover carga máxima con técnica; `test` si es una prueba máxima medida. |
| `Cardio` | Vago. | `resistencia` si es base aeróbica larga; `acondicionamiento` si es trabajo intenso por tiempo. |
| `Skill` | Es el nombre del bloque, no el objetivo. | `técnica`. |
| `Gym`, `HYROX`, `Carrera` | Es tipo / disciplina, no objetivo. | El valor que toque ese día según lo que se busca. |

## Ejemplos

- **Marc, viernes 18 Dic (dato real, endpoint código 0011):**
  G4 = `Hipertrofia diciembre, pectoral superior` → fuera de
  lista, mezcla objetivo, ciclo y músculo. Con G4 en `hipertrofia`:
  banner Principal `Hipertrofia`, banner Accesorios `Hipertrofia`,
  demás bloques `sin dato`, Objetivo del Entrenamiento `Hipertrofia`
  (una sola vez). Mientras G4 no se corrija, todo queda `sin dato`.
- **Marc, miércoles 16 Dic:** G3 = `Espalda, jalones y remos` →
  fuera de lista, descripción sin objetivo. Propuesto `hipertrofia`,
  confirmar con Lenin.
- **Deduplicación:** Principal `fuerza` + Accesorios `hipertrofia`
  → Objetivo del Entrenamiento `Fuerza, Hipertrofia`. Principal
  `hipertrofia` + Accesorios `hipertrofia` → `Hipertrofia`, una vez.
- **Lenin, lunes:** `Pecho y deltoide anterior, con trabajo de core /
  oblicuos.` → fuera de lista, descripción. Correcto: `hipertrofia`.
- **Lenin, sábado:** `Workout del ciclo o carrera larga, según la
  semana (7–13, 14–20, 21–27, 28–31).` → fuera de lista, cuatro
  sesiones en una. Correcto: una palabra por semana, p. ej.
  `simulador` la semana de simulador y `test` la semana de test.
- **Lenin, domingo:** `Movilidad y recuperación...` → fuera de
  lista, dos objetivos. Correcto: `movilidad` si la sesión es de
  movilidad, `recuperación` si es día de recuperar.
- **Sesión sin objetivo en Sheets:** no deducirlo del título.
  Queda `sin dato` y se reporta a Lenin.

## Lo que no se hace

- No inventar un objetivo si un bloque no trae uno.
- No deducir el objetivo del título, del volumen ni de los ejercicios.
- No recortar una frase para adivinar la palabra: un valor fuera de
  lista queda `sin dato` hasta que Sheets traiga la palabra sola.
- No duplicar un objetivo en el Objetivo del Entrenamiento: cada
  valor se imprime una sola vez, aunque aparezca en varios bloques.
- No añadir un valor nuevo a la lista sin la aprobación de Lenin.
- No mostrar un valor fuera de lista tal cual, con su frase o su fecha.
- No confundir el Objetivo del Entrenamiento con el Foco del ciclo ni con
  el Objetivo principal del perfil del atleta.
- No cambiar la intensidad ni el descanso prescritos de un bloque
  solo por el objetivo de la sesión: el objetivo manda como contexto
  de la sesión, cada bloque se razona desde su propio texto.
