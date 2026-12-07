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
   compensar en otra: interpretarlo así, no como errores separados.
6. Si a mitad del análisis hace falta cambiar de raíz, decirlo y volver
   a calcular desde el principio. Nunca mezclar ángulos de una raíz
   con posiciones de la otra.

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
