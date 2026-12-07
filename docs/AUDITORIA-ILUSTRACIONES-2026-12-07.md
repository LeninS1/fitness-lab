# Auditoría profunda — Ilustraciones de calentamiento (Fitness Lab)
Fecha: 7 Dic 2026. Fuente: `fitness-lab-compartida.html`, función `warmupFigureSVG(kind)` (líneas ~1220–1340), base `ilustraciones-calentamiento.json` (10 movimientos, 11 figuras en código: + `mobility` genérica). Captura de Lenin: Flexiones inclinadas suaves y Apertura con banda elástica.

## 0. Resumen del hallazgo (la causa raíz)

No hay un modelo único del movimiento que se proyecte en tres planos. Hay tres dibujos independientes, con tres niveles de detalle distintos:

| Plano | Cómo se construye hoy | Consecuencia |
|---|---|---|
| **Sagital** | Rama `if/else` por `kind`: un dibujo hecho a mano por movimiento. | Es el único plano que a veces está bien (incline, ankle, shoulder-rotation). |
| **Frontal** | Una plantilla genérica: siempre cabeza en (60,13), tronco vertical x=60, piernas en V. Solo cambian los brazos (`frontArms`). | Casi todos los movimientos se ven de pie y de frente, sea cual sea su postura real (incline de pie, cat-cow de pie, thoracic de pie). El objeto (banca, pared) casi nunca aparece. |
| **Transversal** | Un dibujo **idéntico para los 11 movimientos**: círculo punteado, línea central, piernas abajo, círculo de cabeza en el centro, `curvedArrow(60,36,32)` siempre. Solo cambian un poco los brazos (`topArms`). | No hay secuencia ni información nueva: es el mismo dibujo con otra etiqueta. Nunca aparece ningún objeto (banca, banda, pared, peso). |

Dos errores de código que lo confirman:
- `isRotation` se define (línea ~1231) y **nunca se usa**: la flecha curva se pinta siempre, también en movimientos sin giro (incline, goblet, face-pull, ankle, breathing).
- El transversal dibuja las piernas en posición de vista lateral (y 44→62, debajo del tronco) dentro de una vista que se supone cenital: mezcla dos vistas en una.

**Regla que se viola:** si un objeto aparece en un plano, debe aparecer en los tres, en su proyección correcta. Hoy la banca aparece solo en el sagital de incline; la banda aparece en sagital/frontal de band-open pero no en transversal; la pared solo en el sagital de ankle.

## 1. Auditoría por movimiento

Leyenda: ✓ correcto · ~ parcial / confuso · ✗ incorrecto.

### 1.1 `incline` — Flexiones inclinadas suaves (captura de Lenin: CORRECTA la queja)
- **Sagital ✓** — El único sagital bien hecho: cabeza a la izquierda, tronco en diagonal, manos en la banca, banca como rectángulo x82–108. Es lo que se ve en la captura.
- **Frontal ✗** — Monigote de pie, tronco vertical, brazos en diagonal hacia abajo (34,40)/(86,40). Sin banca, sin diagonal, sin manos apoyadas. No se entiende que es el mismo ejercicio.
- **Transversal ✗** — El genérico de siempre. Sin banca. En vista cenital la banca debería ser un rectángulo (su huella) y el cuerpo una línea diagonal sobre ella; no hay nada de eso.
- **Secuencia:** no hay. S = flexión inclinada; F = persona de pie; T = diagrama abstracto.

### 1.2 `band-open` — Apertura con banda elástica (captura de Lenin: CORRECTA la queja)
- **Sagital ✗** — Es una vista **frontal disfrazada de sagital**: cabeza centrada (60,14), tronco vertical, brazos simétricos a izquierda y derecha (22,24)/(98,24), banda en U. De perfil no se ven los dos brazos simétricos.
- **Frontal ✓ (pero redundante)** — Brazos abiertos + banda en U: correcto de frente, pero es **básicamente el mismo dibujo que el sagital**. No aporta una perspectiva distinta.
- **Transversal ✗** — Genérico. La banda debería verse como una línea tensa entre las manos, con el pecho en el centro; no hay banda.
- **Secuencia:** S = F, T = genérico. Dos perspectivas reales en vez de tres.

### 1.3 `shoulder-rotation` — Rotaciones de hombro con banda
- **Sagital ~✓** — El mejor de todos: perfil, codo a 90°, antebrazo hacia adelante, flecha curva en el codo. Se entiende.
- **Frontal ~** — Un brazo baja, el otro sube doblado a 90° con flecha. Se intuye el giro, pero el codo no está pegado al cuerpo como dice el texto, y no se ve la banda.
- **Transversal ✗** — Genérico. Aquí el transversal sí importaría (el antebrazo gira en el plano horizontal), pero no dibuja el codo ni la banda.
- **Secuencia:** S se entiende, F y T no confirman nada.

### 1.4 `face-pull`
- **Sagital ✗** — Otra frontal disfrazada: tronco vertical centrado, brazos simétricos hacia arriba a ambos lados, banda en V hacia los ojos. De perfil se vería un solo brazo y la banda yendo hacia atrás.
- **Frontal ~** — Brazos hacia la cara, correcto en intención, pero sin banda, sin punto de anclaje, sin codos altos abiertos.
- **Transversal ✗** — Genérico, sin banda ni anclaje.

### 1.5 `cat-cow` — Gato-vaca
- **Sagital ~✓** — Cuadrupedia de perfil, lomo arqueado, flecha arriba. Bien en intención; la flecha está en el centro-arriba y no marca claramente flexión vs. extensión (son dos posiciones, debería haber dos fases o una flecha de ida y vuelta).
- **Frontal ✗** — Monigote de pie, brazos hacia el suelo. Un gato-vaca de frente se ve como hombros anchos sobre manos apoyadas, con la columna horizontal; de pie no tiene sentido.
- **Transversal ✗** — Genérico. Desde arriba debería verse la columna (línea) arqueándose, con cabeza y cadera en los extremos.

### 1.6 `thoracic` — Rotaciones torácicas
- **Sagital ~** — Cuadrupedia de perfil con un brazo en diagonal hacia arriba: se entiende la apertura, pero no se ve la mano tras la nuca.
- **Frontal ✗** — De pie, brazos asimétricos. No es cuadrupedia.
- **Transversal ✗** — **El peor caso**: este es el movimiento donde el transversal es el plano que explica el giro (hombros que rotan sobre cadera fija), y es exactamente el dibujo genérico, sin hombros, sin cadera, sin giro relativo.

### 1.7 `hip` — Movilidad cadera 90/90
- **Sagital ✗** — Tronco vertical de pie, piernas como dos caminos doblados. Debería ser sentado de perfil: una pierna adelante a 90°, otra atrás a 90°.
- **Frontal ~** — Piernas dobladas a ambos lados, se intuye, pero el tronco sigue de pie; sentado no se distingue.
- **Transversal ✗** — Genérico. Desde arriba las piernas en 90/90 forman una L clara a cada lado de la cadera; es la vista que más explica la posición y no está dibujada.

### 1.8 `ankle` — Tobillo contra pared
- **Sagital ✓** — Pared vertical x98, pie hacia la pared, rodilla adelantada, flecha hacia la pared. Correcto; es el otro sagital bien hecho.
- **Frontal ✗** — De pie, sin pared, sin alineación rodilla–pie. No se ve el test.
- **Transversal ✗** — Genérico. Desde arriba debería verse la línea de la pared y el pie perpendicular a ella, con la distancia pie–pared.

### 1.9 `breathing` — Respiración diafragmática
- **Sagital ✗** — Cabeza en (20,52), cuerpo como línea horizontal, mano como círculo, flecha hacia arriba. No se distingue tumbado vs. de pie, ni dónde está el abdomen.
- **Frontal ~** — De pie con un círculo en el pecho: se ve la mano en el abdomen, pero la postura contradice el sagital (tumbado vs. de pie).
- **Transversal ✗** — Genérico. Desde arriba debería verse el abdomen subiendo/bajando (círculo que crece) con la mano encima.

### 1.10 `goblet` — Goblet squat
- **Sagital ✗** — De pie, tronco vertical, peso como rectángulo en el pecho, piernas apenas dobladas (rodilla a y54). No se ve la profundidad de la sentadilla, que es lo que el sagital debe mostrar.
- **Frontal ~** — Peso al pecho, brazos dentro: correcto en intención, pero es el mismo dibujo que el sagital; no hay profundidad.
- **Transversal ✗** — Genérico, sin peso.

### 1.11 `mobility` — Movilidad genérica (cuello / hombro / cadera y hombro)
- **Los tres ✗** — Cae en la rama `else` genérica en los tres planos: monigote de pie con una flecha curva que implica rotación aunque el movimiento sea, por ejemplo, círculos de cuello. No hay figura propia; debería reportarse "figura pendiente" en vez de dibujar una genérica.

## 2. Lógica corregida (para la edición de la app)

### 2.1 Principio: un solo modelo, tres proyecciones

Cada movimiento se define UNA vez como modelo, y cada plano es una proyección de ese mismo modelo. Nunca más tres dibujos independientes.

```
FIGURA = {
  nombre, figura_svg,
  cuerpo:  { cabeza, tronco, brazos:[izq, der], piernas:[izq, der] }  // en 3 ejes: ancho (x), alto (y), profundidad (z)
  objetos: [ { tipo: "banca"|"banda"|"pared"|"peso", ... } ],          // con posición en los 3 ejes
  giro:    { eje: "transversal"|"sagital"|null, sentido, donde },      // null si no hay giro
  mira:    { sagital: "…", frontal: "…", transversal: "…" }            // qué mirar en cada plano, 3-5 palabras
}
Sagital     = proyectar(x = profundidad z, y = alto)        // de perfil: se ve UN brazo/pierna principal, el otro atenuado
Frontal     = proyectar(x = ancho,       y = alto)          // de frente: simetría izquierda/derecha
Transversal = proyectar(x = ancho,       y = profundidad z) // desde arriba: cabeza arriba, pies abajo
```

### 2.2 Reglas obligatorias (verificables en código)

1. **El objeto aparece en los tres planos, siempre, en su proyección correcta.** Si la proyección es una línea o un punto, se dibuja la línea o el punto; nunca se omite.
   - Banca: sagital = rectángulo de perfil; frontal = rectángulo ancho (o línea superior, es la cara de la banca); transversal = rectángulo (huella, vista desde arriba).
   - Banda: sagital = línea de anclaje a mano (profundidad); frontal = U entre las manos; transversal = línea tensa entre las manos.
   - Pared: sagital = línea vertical; frontal = rectángulo ancho / línea vertical a un lado; transversal = línea horizontal (la pared vista desde arriba).
   - Peso (goblet): sagital = rectángulo al pecho, de perfil; frontal = rectángulo centrado; transversal = círculo pequeño al pecho.
2. **Sagital = perfil, de verdad.** Tronco en diagonal o de lado, UN brazo visible (el otro, si acaso, atenuado con `opacity:.35` y desplazado), cabeza en un extremo. Si el dibujo sagital es simétrico izquierda–derecha, está mal: eso es un frontal.
3. **Frontal = simetría.** Si el ejercicio es asimétrico (rotación de hombro, rotación torácica), el frontal debe mostrar la asimetría, no un monigote simétrico de pie.
4. **Transversal = desde arriba, sin piernas de vista lateral.** Cabeza arriba, pies abajo, sin línea de suelo (`ground` no existe en transversal). Es un diagrama cenital: cabeza = círculo, hombros = línea horizontal, cadera = línea horizontal, pies = dos marcas. Nada de piernas colgando hacia abajo como en el sagital.
5. **Flecha curva solo donde hay giro, y solo en el eje que gira.** `curvedArrow` solo si `giro != null`. Incline, goblet, face-pull, ankle y breathing NO llevan flecha. Thoracic y shoulder-rotation la llevan en transversal (y en el plano del giro); cat-cow lleva flecha de doble sentido (flexión ↔ extensión), no una sola.
6. **Sin figura genérica.** Si un movimiento no tiene figura propia en la paquetería, se muestra "figura pendiente", no el monigote genérico de pie. Esto aplica a `mobility`: necesita sus propias figuras (cuello, hombro) o queda pendiente.
7. **Cada plano lleva su micro-etiqueta de qué mirar** (además de Sagital/Frontal/Transversal), por ejemplo incline: sagital "mira la diagonal", frontal "mira las manos en la banca", transversal "mira la banca desde arriba". Es lo que da la secuencia lógica: los tres planos se leen en orden y cada uno aporta algo distinto.

### 2.3 Especificación por movimiento (qué debe dibujar cada plano)

| Movimiento | Sagital (perfil) | Frontal (de frente) | Transversal (desde arriba) | Flecha |
|---|---|---|---|---|
| Flexiones inclinadas | Cuerpo en diagonal, manos en banca, banca rectángulo de perfil | Manos apoyadas en la banca, banca ancha, brazos extendidos | Banca rectángulo (huella), cuerpo línea diagonal sobre ella | No |
| Apertura con banda | Un brazo al frente, banda del pecho hacia atrás, tronco de perfil | Brazos abiertos simétricos, banda en U entre manos | Banda línea tensa entre manos, pecho en centro | No (o flecha de apertura en transversal) |
| Rotaciones hombro con banda | Codo 90° pegado al cuerpo, antebrazo adelante, banda | Codo pegado, antebrazo a 90° visible, asimetría izq/der | Codo en centro, antebrazo girando, banda | Sí, en transversal y sagital, en el codo |
| Face pull | Un brazo hacia la cara, banda hacia atrás/anclaje | Ambos brazos hacia la frente, codos altos abiertos, banda | Banda en V desde anclaje a las manos | No |
| Gato-vaca | Cuadrupedia perfil, lomo arqueado → redondeado | Hombros anchos sobre manos, columna horizontal | Columna como línea, cabeza y cadera en extremos | Sí, doble sentido, en sagital |
| Rotaciones torácicas | Cuadrupedia perfil, brazo abierto hacia el techo | Cadera fija, hombros asimétricos (uno alto) | **Plano clave:** hombros rotados vs. cadera fija, ángulo marcado | Sí, en transversal |
| Cadera 90/90 | Sentado de perfil, una pierna adelante 90°, otra atrás 90° | Piernas dobladas a ambos lados, pelvis sentada | **Plano clave:** piernas en L a cada lado de la cadera | Sí, giro de cadera en transversal |
| Tobillo contra pared | Pared vertical, pie a distancia, rodilla hacia pared | Rodilla alineada sobre el pie, pared a un lado | Pared como línea, pie perpendicular, distancia marcada | No (flecha recta hacia la pared) |
| Respiración diafragmática | Tumbado de perfil, mano en abdomen, abdomen sube | Mano en abdomen, abdomen como círculo | Abdomen círculo que crece, mano encima | No (flecha recta arriba/abajo) |
| Goblet squat | Sentadilla de perfil, peso al pecho, rodillas flexionadas, profundidad visible | Peso centrado al pecho, rodillas alineadas, codos dentro | Peso círculo al pecho, pies separados | No |
| Movilidad (cuello/hombro) | Figura propia por articulación, o "figura pendiente" | Figura propia por articulación, o "figura pendiente" | Figura propia por articulación, o "figura pendiente" | Solo si hay giro real |

### 2.4 Estructura de código propuesta (reemplaza `warmupFigureSVG`)

No más `if/else` por plano con plantillas genéricas. Una tabla por figura, con sus tres SVGs explícitos:

```js
var WARMUP_FIGURES = {
  "incline": {
    props: ["banca"],
    sagital:    /* banca rectángulo de perfil + cuerpo en diagonal */,
    frontal:    /* manos en banca ancha + brazos extendidos */,
    transversal:/* banca rectángulo huella + cuerpo diagonal */
  },
  "band-open": { /* sagital de perfil con un brazo, frontal simétrico, transversal con banda */ },
  /* ... una entrada por figura_svg de ilustraciones-calentamiento.json ... */
};
function warmupFigureSVG(kind){
  var f = WARMUP_FIGURES[kind];
  if(!f) return null;              // "figura pendiente", nunca genérica
  return '<div class="warmup-planes">'
    + plane("Sagital", "mira la diagonal", f.sagital)
    + plane("Frontal", "mira las manos", f.frontal)
    + plane("Transversal", "mira desde arriba", f.transversal)
    + '</div>';
}
```

Y una prueba de aceptación por figura, antes de darla por hecha: (a) el objeto aparece en los tres planos; (b) el sagital no es simétrico; (c) el transversal no contiene línea de suelo ni piernas de vista lateral; (d) la flecha curva solo existe si hay giro; (e) los tres planos juntos cuentan el movimiento sin leer el texto.

## 3. Qué hay que cambiar en los archivos de proceso

- `GLOSARIO-ILUSTRACIONES.md`: añadir la regla "el objeto aparece en los tres planos" y "sagital simétrico = error", y la tabla de proyecciones de la sección 2.1.
- `ilustraciones-calentamiento.json`: añadir por movimiento el campo `objetos` (banca/banda/pared/peso/none) y `giro` (eje o null), para que la skill pueda verificar la figura contra la base.
- `SKILL.md` (`ilustraciones_hyrox`): añadir el paso de verificación 4b — comprobar objeto en tres planos, sagital no simétrico, transversal sin suelo, flecha solo con giro — y reportar "figura pendiente" si la figura no pasa la verificación, en vez de mostrarla.
