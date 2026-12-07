# Glosario — Cadena cinemática (Hybrid Mechanics Lab)

Para qué sirve este glosario: decidir cómo se modela el cuerpo antes de
calcular nada. La cadena es la primera decisión de cada análisis, y si se
elige mal, todos los ángulos salen con otra referencia y no se pueden
comparar. Aquí no se fija una cadena única para siempre: se explican las
dos raíces, cuándo conviene cada una, y se deja la elección por movimiento
para el Punto 6.

Fuentes: John J. Craig, *Introduction to Robotics: Mechanics and Control*,
3.ª ed., Pearson, 2005, cap. 3 (cinemática de manipuladores: un
manipulador es, en general, una cadena cinemática abierta) y cap. 2
(marcos de referencia y transformaciones). David A. Winter y cols.,
*Biomechanics and Motor Control of Human Movement*, 5.ª ed., Wiley, 2023,
cap. 4 (masa de segmento y centro de masa de un sistema multisegmento).

## Cadena cinemática

- **Qué significa:** el cuerpo modelado como segmentos rígidos unidos por
  articulaciones en un orden. La posición de cada punto depende de
  todas las articulaciones que hay entre la raíz y ese punto.
- **Por qué importa:** sin cadena no hay cálculo matricial: solo habría
  puntos sueltos del video sin relación entre ellos.
- **Cómo se conforma:** por una raíz, una lista ordenada de segmentos y
  las articulaciones que los unen. La raíz es el punto que se toma
  como fijo para el cálculo; todo lo demás se mide respecto a ella.

## Raíz

- **Qué significa:** el origen del cálculo, el punto de la cadena que se
  considera fijo mientras se calcula todo lo demás.
- **Por qué importa:** cambiar la raíz cambia la referencia de todos los
  ángulos y posiciones. Dos análisis con raíces distintas no son
  comparables aunque midan el mismo gesto.
- **Cómo se conforma:** se declara explícitamente en cada análisis. En
  HML hay dos raíces posibles, que se explican abajo. No hay una raíz
  "correcta" en general: hay una raíz adecuada para cada pregunta.

## Raíz pelvis (estándar)

- **Qué significa:** tomar la pelvis como origen de la cadena. Desde la
  pelvis, la cadena se ramifica: una rama a cada pierna (muslo →
  pierna → pie) y una rama a cada brazo (brazo → antebrazo → mano),
  más el tronco hacia arriba.
- **Por qué importa:** es la raíz estándar en biomecánica humana porque
  la pelvis está cerca del centro de masa del cuerpo. Winter y cols.
  (2023, cap. 4) dedican el análisis del centro de masa del cuerpo y
  de un sistema multisegmento a esa idea: el movimiento del cuerpo
  se entiende mejor desde su centro de masa que desde un extremo.
- **Cómo se conforma:** la pelvis es el nodo central; cada rama es una
  cadena abierta en el sentido de Craig (2005, cap. 3). Sirve para
  describir la postura completa del cuerpo y para comparar el gesto
  entre atletas, porque la referencia es el propio cuerpo y no el
  suelo.
- **Cuándo usarla:** cuando la pregunta es sobre la postura y la
  coordinación general del cuerpo, o cuando se comparan dos atletas
  entre sí. Es la raíz por defecto del framework.

## Raíz pie (cadena desde el suelo)

- **Qué significa:** tomar el pie de apoyo como origen y subir por la
  cadena: pie → pierna → muslo → tronco → brazo → antebrazo. La
  fuerza entra por el pie y se transmite hacia arriba.
- **Por qué importa:** en gestos con el pie apoyado y cargado, lo que
  pasa arriba se explica por lo que pasa abajo. Si el pie se mueve
  o el tobillo colapsa, toda la cadena de arriba hereda ese error.
  Con raíz pelvis, ese efecto se ve como un cambio de postura; con
  raíz pie, se ve como su causa.
- **Cómo se conforma:** el pie de apoyo es el origen fijo durante ese
  apoyo; cuando cambia el pie de apoyo, cambia la raíz. Por eso esta
  raíz solo tiene sentido tramo a tramo, en cada apoyo, no para todo
  el gesto a la vez.
- **Cuándo usarla:** cuando la pregunta es sobre la transmisión de
  fuerza desde el suelo o sobre un apoyo concreto, por ejemplo en un
  paso con carga. Es una cadena cerrada en ese apoyo: el pie está
  fijo al suelo y el cuerpo se mueve sobre él.

## Pelvis vs pie: no son lo mismo

- **Qué significa:** son dos formas distintas de mirar el mismo cuerpo.
  La raíz pelvis mira el cuerpo desde su centro; la raíz pie mira el
  cuerpo desde el suelo. Ninguna de las dos está equivocada y ninguna
  es la única.
- **Por qué importa:** Lenin había pensado la cadena desde el pie
  (pie, tibia, fémur, tronco, brazo, antebrazo) y la propuesta
  inicial era desde la pelvis. Ambas son válidas y responden a
  lógicas distintas: la de pelvis obedece al centro de masa y a la
  ramificación del cuerpo; la de pie obedece al contacto con el suelo
  y a la transmisión de fuerza. Confundirlas es mezclar dos
  referencias.
- **Cómo se decide:** en el Punto 6, por movimiento, se declara la
  raíz principal y, si hace falta, la raíz secundaria para un tramo.
  La regla es: una raíz por análisis, declarada por escrito, y si se
  cambia de raíz a mitad del análisis, se dice y se vuelve a calcular
  desde el principio. Nunca se mezclan ángulos de una raíz con
  posiciones de la otra.

## Cadena abierta vs cadena cerrada

- **Qué significa:** una cadena abierta tiene un extremo libre (por
  ejemplo, la mano en el aire o el pie en el aire durante un paso).
  Una cadena cerrada tiene los dos extremos fijos (por ejemplo, el
  pie apoyado en el suelo mientras las manos empujan algo fijo).
- **Por qué importa:** en cadena cerrada, mover una articulación obliga
  a mover las demás: no se puede cambiar un ángulo sin compensar en
  otro lado. Eso explica por qué un error en el tobillo aparece como
  un cambio en la cadera.
- **Cómo se conforma:** se declara por tramo del gesto, no por
  movimiento entero: un mismo gesto puede tener tramos abiertos y
  tramos cerrados. Si no se declara, no se sabe si un ángulo es
  libre o está forzado por el apoyo.

## Segmentos de la cadena

- **Qué significa:** las piezas rígidas del modelo: pelvis, tronco,
  muslo, pierna, pie, brazo, antebrazo, mano.
- **Por qué importa:** cada segmento tiene una longitud y una masa que
  son datos del atleta. Sin esos datos, el modelo no sabe cuánto
  mide ni cuánto pesa lo que mueve.
- **Cómo se conforma:** por sus dos articulaciones extremas y por sus
  datos antropométricos. Si un dato falta, se reporta "sin dato";
  nunca se usa la longitud o la masa de otro atleta como si fuera
  la de este.

## Grados de libertad

- **Qué significa:** el número de movimientos independientes que puede
  hacer una articulación (por ejemplo, flexionar y extender es un
  grado; además rotar es otro).
- **Por qué importa:** define cuántos números hacen falta para describir
  la postura. En el análisis 2D inicial se trabaja con un grado por
  articulación en el plano sagital; los demás grados no se inventan,
  se añaden después cuando haya captura que los sostenga.
- **Cómo se conforma:** se declara por articulación en la cadena de
  cada movimiento (Punto 6). Un grado que no se mide no se reporta
  como cero: se reporta "sin dato".
