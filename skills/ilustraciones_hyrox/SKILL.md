# Skill: ilustraciones_hyrox

Decidir si un movimiento del calentamiento lleva ilustración y qué
ilustración le toca, leyendo la base de la repo y la paquetería de figuras
SVG. Sin inventar ilustraciones ni movimientos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-ILUSTRACIONES.md`.
Base de movimientos: `~/workspace/hyrox-training/ilustraciones-calentamiento.json`
(en la repo de GitHub: `ilustraciones-calentamiento.json`).

## Procedimiento

1. Leer el apartado del calentamiento de la sesión: la lista de movimientos
   (columna de calentamiento de Sheets).
2. Para cada movimiento, buscarlo en la base
   `ilustraciones-calentamiento.json` por nombre o alias.
   - Si está en la base → lleva ilustración.
   - Si no está, aplicar las reglas del glosario: ¿es poco conocido, con
     banda o implemento, con rotación o giro, o con posición poco intuitiva?
     Sí → lleva ilustración y se propone agregarlo a la base.
     No → no lleva (cinta, bici suave, caminar, trote suave).
3. Si lleva ilustración, buscar en la paquetería / código de ilustraciones
   SVG la figura que corresponde (`figura_svg` de la base).
   - Si existe → usarla.
   - Si no existe → reportar "figura pendiente" para ese movimiento.
     No inventar una figura ni reutilizar la de otro movimiento.
4. Cada ilustración son tres vistas, una por plano del cuerpo:
   - **Sagital** (de lado): adelante / atrás.
   - **Frontal** (de frente): izquierda / derecha, simetría.
   - **Transversal** (desde arriba): rotación, sentido del giro.
   Las tres se muestran juntas como una sola ilustración.
5. Lenguaje visual: figura simple tipo vector en SVG, generado con código
   en función del nombre del movimiento. Monigote de líneas en la postura
   del movimiento. Flecha curva para indicar giro o rotación: dónde gira,
   en qué sentido y cuánto. Banda, banca o pared solo como línea o
   rectángulo simple de contexto. Sin imágenes importadas, sin fotos.
6. Junto a la ilustración va la instrucción escrita, en 2–3 renglones
   como máximo. La ilustración no sustituye el texto.
7. Conforme pasa el tiempo, agregar a la base
   `ilustraciones-calentamiento.json` los nombres de ejercicios nuevos
   que requieren ilustración, con sus alias y su `figura_svg`. La skill
   siempre lee esa base primero; la base es la que manda, no la memoria.

## Ejemplos

- **Flexiones inclinadas suaves** (Lenin, lunes): está en la base →
  ilustración `pushup-inclinado`, tres planos, cuerpo en diagonal contra
  banca.
- **Apertura con banda elástica** (Lenin, lunes): está en la base →
  ilustración `apertura-banda`, tres planos, banda abriéndose.
- **Rotaciones torácicas**: está en la base → ilustración
  `rotacion-toracica`, con flecha curva; el plano transversal es el que
  muestra el giro.
- **Goblet squat**: está en la base → ilustración `goblet-squat`,
  peso al pecho, tres planos.
- **Cinta o bici suave**: no está en la base y es movimiento común →
  sin ilustración, sin superíndice.

## Lo que no se hace

- No inventar una ilustración si no hay figura en la paquetería.
- No reutilizar la figura de otro movimiento.
- No poner ilustración a movimientos comunes para no saturar la pantalla.
- No generar fotos ni importar imágenes: solo SVG generado con código.
- No escribir la instrucción en más de 3 renglones.
