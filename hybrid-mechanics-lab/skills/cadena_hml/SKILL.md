# Skill: cadena_hml

Elegir y declarar la cadena cinemática de un análisis de Hybrid Mechanics
Lab, sin inventar datos.

Fuente de verdad: `hybrid-mechanics-lab/GLOSARIO-CADENA-HML.md`.
Regla común: el glosario explica qué significa cada valor, su importancia
y cómo se conforma; esta skill razona y pondera en base al glosario. Sin
dato, se reporta "sin dato", nunca se inventa.

## Para qué sirve

Antes de calcular un solo ángulo, esta skill decide la raíz de la cadena
y la declara por escrito. Cambiar de raíz a mitad del análisis cambia
todos los ángulos, así que la decisión se toma al principio y no se
improvisa después.

## Procedimiento

1. Leer la pregunta del análisis: ¿se pregunta por la postura y la
   coordinación general del cuerpo, o por la transmisión de fuerza
   desde el suelo en un apoyo concreto?
2. Si la pregunta es de postura y coordinación general, o de comparación
   entre atletas, usar la raíz pelvis (estándar): la pelvis como nodo
   central, con ramas a piernas y brazos. Es la raíz por defecto.
3. Si la pregunta es de transmisión de fuerza desde el suelo en un
   apoyo concreto, usar la raíz pie para ese tramo: el pie de apoyo
   como origen, subiendo por pierna, muslo y tronco. Declarar en qué
   tramo aplica y cuándo cambia el pie de apoyo.
4. Declarar por escrito, en el análisis: raíz elegida, lista de
   segmentos, articulaciones y grados de libertad que se miden. Un
   grado que no se mide se reporta "sin dato", nunca como cero.
5. Declarar si cada tramo es cadena abierta (extremo libre) o cadena
   cerrada (extremos fijos, por ejemplo pie apoyado y manos en algo
   fijo). En cadena cerrada, un cambio en una articulación obliga a
   compensar en otra: interpretarlo así, no como errores separados. La
   raíz pie por sí sola no hace cerrada la cadena: sin el segundo
   extremo fijo, es abierta con base fija (ver `GLOSARIO-CADENA-HML.md`).
6. Si a mitad del análisis hace falta cambiar de raíz, decirlo, declarar
   en qué tramo aplica la nueva raíz y volver a calcular ese tramo desde
   el principio. Nunca mezclar ángulos de una raíz con posiciones de la
   otra en el mismo cálculo.

## Ejemplos

- Análisis de la postura general de un gesto: raíz pelvis, ramas a
  piernas y brazos. La referencia es el propio cuerpo.
- Análisis de un paso con carga, tramo de apoyo: raíz pie en ese apoyo,
  para ver cómo se transmite la fuerza desde el suelo. Al cambiar el
  pie de apoyo, cambia la raíz y se declara.
- Un análisis trae ángulos calculados sin decir la raíz: no se usan.
  Se pide la cadena declarada antes de interpretar nada.

## Lo que no se hace

- No declarar la raíz pelvis como única y correcta en general: es la
  estándar, no la única.
- No declarar la raíz pie como única y correcta en general: es la
  adecuada para apoyos, no para todo.
- No mezclar raíces en un mismo cálculo.
- No reportar como cero un grado de libertad que no se midió.

## Criterios de ponderación

Cuando la pregunta del análisis no encaja limpia en un solo caso, decide
así (de `GLOSARIO-CADENA-HML.md`: Raíz pelvis, Raíz pie, Cadena abierta
vs cerrada; y de las entradas nuevas Ángulo articular y Sin dato):

1. **Pregunta mixta (postura y apoyo a la vez).** Se usa la raíz pelvis
   como raíz principal para la postura general y la raíz pie como raíz
   secundaria solo para el tramo de apoyo concreto, declarando en qué
   cuadros aplica cada una. Nunca se mezclan en el mismo cálculo.
2. **Cambio de pie de apoyo.** Cada apoyo es un tramo con su propia raíz
   pie. Al cambiar el pie, cambia la raíz: se declara el cuadro del
   cambio y se vuelve a calcular ese tramo desde el principio. No se
   arrastra la raíz del apoyo anterior.
3. **Causa antes que efecto.** En cadena cerrada —o en cadena abierta con
   base fija (raíz pie)— un error en el extremo fijo (pie, tobillo) se
   lee como causa y lo de arriba (cadera, tronco) como efecto, no como
   dos errores separados. La recomendación, si la hay, va primero a la
   causa.
4. **Un grado no medido no es cero.** En 2D se mide un grado por
   articulación en el plano sagital. Un grado que no se mide se reporta
   «sin dato», nunca como cero y nunca como «no se mueve».

## Qué hacer cuando falta un dato

| Dato que falta | Se reporta | Se detiene | Sigue |
|---|---|---|---|
| Raíz no declarada | «sin raíz declarada» | Todo cálculo de ángulos | Nada: se pide la raíz antes de calcular |
| Longitud o masa de un segmento | «sin dato» en ese segmento | El ángulo que depende de ese segmento y su intervalo personalizado | Los segmentos que sí tienen dato |
| Grado de libertad no medido | «sin dato» en ese grado | La interpretación de esa articulación en ese plano | Los grados que sí se midieron |
| Tramo abierto/cerrado no declarado | «sin declarar» en ese tramo | La lectura de compensaciones en ese tramo (no se puede decir si un ángulo está forzado o es libre) | La descripción de posiciones y ángulos, sin interpretar compensaciones |
| Cuadro de cambio de pie de apoyo no visible | «sin dato» en el cambio de apoyo | La raíz pie del tramo siguiente (no se sabe desde qué cuadro aplica) | El tramo anterior, con su raíz declarada |

## Ejemplos (añadidos)

- **Correcto.** Un análisis de un paso con carga usa raíz pelvis para la
  postura general y raíz pie solo en el tramo de apoyo del pie derecho,
  declarando los cuadros del apoyo y el cuadro del cambio al pie
  izquierdo. Es correcto: dos raíces en tramos distintos, ningún cálculo
  mezclado.
- **Incorrecto.** Un análisis calcula los ángulos de todo el gesto con
  raíz pie, incluido el tramo en que el pie está en el aire. Es
  incorrecto: la raíz pie solo tiene sentido tramo a tramo, en cada
  apoyo; fuera del apoyo, la raíz es «sin dato» y no se calcula con
  ella.
- **Correcto.** En un apoyo con el pie fijo, el tobillo colapsa y la
  cadera compensa; el informe lo lee como un solo problema con causa en
  el tobillo, no como dos focos rojos independientes. Es correcto: en
  cadena con base fija, el error de abajo se hereda arriba.
- **Incorrecto.** Un análisis trae la rotación de cadera fuera del plano
  sagital reportada como cero «porque en 2D no se mide». Es incorrecto:
  lo no medido es «sin dato», nunca cero; un cero inventado haría creer
  que la cadera no rotó.

## Ángulo respecto a la gravedad: cómo ponderar

1. Declarar θ de tronco y del eslabón que carga contra la vertical,
   no solo ángulos relativos entre eslabones.
2. Estimar involucramiento con senθ y contribución del eslabón
   mₙ=F·g·Lₙ·senθₙ (`scripts/angulo_gravedad.py`); el momento
   articular es el acumulado Mⱼ=Σmₙ de los eslabones distales
   (oficial 21 Dic 2026), nunca mₙ solo. Declarar carga, longitudes
   y fijación por eslabón: apoyo externo o muscular.
3. Pie firme primero: sin base firme no se interpreta el reparto.
4. Al cambiar ángulo de banca/tronco, declarar qué protagonista se
   busca; sin EMG, activación por grado es observación, no medición.
5. Peso libre y polea/liga no se intercambian por ángulo: cambia el
   vector, cambia la lectura.

6. Declarar convención angular completa (Winter 4ª ed. cap.3; θ firmado
   HML + distal anterior). Rangos: límite duro = capacidad medida; Norkin
   marco normativo (`scripts/rangos_articulares.py`). Waldron: movilidad
   M=3(n−j−1)+Σfᵢ con cierre declarado (lazo cerrado L₀-L₅ M=3, no 1),
   inversión al cambiar eslabón fijo, ángulo fuerza-eslabón como
   adaptación HML (no el η acoplador-salida de Waldron) y τ=JᵀF como
   caso estático equivalente a Σmₙ. Mano distal = L₆ muñeca→agarre.
   Detalle único en GLOSARIO-CADENA-HML (Bloque A 21 Dic 2026).
