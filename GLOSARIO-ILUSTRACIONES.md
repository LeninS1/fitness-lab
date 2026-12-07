# Glosario — Ilustraciones de calentamiento (Fitness Lab HYROX)

Variable **Ilustración**: ayuda visual de un movimiento, en código SVG,
para que el atleta entienda cómo se hace sin salir de la app.
No es foto ni video. Es lenguaje visual tipo vector: figuras simples,
líneas limpias, flecha curva para indicar giro o rotación.

## Cuándo lleva ilustración

Un movimiento lleva ilustración cuando es **poco conocido, poco intuitivo
o con implemento**, y el atleta puede hacerlo mal si solo lee el nombre.

Señales de que sí lleva:
- Nombre poco común o con banda / implemento: "con banda elástica",
  "face pull", "goblet squat".
- Rotación o giro: "rotaciones", "gato-vaca", "rotaciones torácicas".
- Posición poco intuitiva: "movilidad cadera 90/90", "tobillo contra pared",
  "flexiones inclinadas suaves", "respiración diafragmática".
- Movimiento nuevo en el programa, aunque el nombre parezca simple.

Señales de que no lleva:
- Movimiento común y obvio: "cinta suave", "bici suave", "caminar",
  "trote suave", "saltos suaves".
- Movimiento ya ilustrado antes y que el atleta ya conoce, salvo que
  cambie la variante.

Regla: ante la duda, se ilustra. Es mejor una ilustración de más que un
movimiento mal hecho. Si no hay dato, se reporta "sin dato", no se inventa
la ilustración.

## Las tres vistas: los tres planos del cuerpo

Cada ilustración son **tres figuras**, una por plano del cuerpo, para dar
diferentes perspectivas del mismo movimiento:

| Plano | Vista | Qué muestra |
|---|---|---|
| Sagital | De lado | Adelante / atrás. Flexión, extensión, inclinación del tronco, profundidad de la sentadilla. |
| Frontal | De frente | Izquierda / derecha. Apertura de brazos, alineación de rodillas, simetría. |
| Transversal | Desde arriba | Rotación. Hacia dónde gira el tronco, la cadera o el hombro, y cuánto. |

Las tres vistas juntas forman una sola ilustración del movimiento, no tres
ilustraciones separadas. El atleta las ve juntas y entiende la posición
desde los tres lados.

## Lenguaje visual

- Figuras tipo vector, simples, en código SVG generado en función del
  nombre del movimiento. Sin imágenes importadas, sin fotos.
- Monigote de líneas: cabeza, tronco, brazos, piernas, en la postura del
  movimiento. Sin detalle anatómico.
- **Flecha curva** para indicar giro o rotación: dónde gira, en qué
  sentido y cuánto. Una flecha curva vale más que un párrafo.
- Banda elástica, banca o pared se dibujan como una línea o un rectángulo
  simple, solo para dar contexto, no como protagonista.
- El texto de la instrucción va aparte, en 2–3 renglones como máximo,
  no dentro del dibujo.

## Base de movimientos que requieren ilustración

La lista de movimientos que requieren ilustración vive en la repo de
GitHub, en `ilustraciones-calentamiento.json`. Es una base que crece con
el tiempo: conforme aparecen movimientos nuevos que requieren ilustración,
se agrega su nombre a esa base.

La skill lee esa base (el glosario) y en otro lado busca, en la paquetería
o código de ilustraciones SVG, la figura que corresponde a ese movimiento.
Si el movimiento está en la base pero no hay figura en la paquetería, se
reporta "figura pendiente" y no se inventa.

Lista inicial (en `ilustraciones-calentamiento.json`):
flexiones inclinadas suaves, apertura con banda elástica, rotaciones de
hombro con banda, face pull, gato-vaca, rotaciones torácicas, movilidad
cadera 90/90, tobillo contra pared, respiración diafragmática, goblet squat.

## Reglas generales

- La ilustración es ayuda, no sustituto de la instrucción escrita en
  2–3 renglones. Van juntas: texto corto + tres vistas.
- Los movimientos comunes no llevan superíndice ni ilustración, para no
  saturar la pantalla.
- La ilustración se genera con código en función del nombre del
  movimiento. No se importan imágenes ni se generan fotos por ejercicio.
- Si un movimiento cambia de variante (por ejemplo, otra posición de la
  banda), se revisa si la ilustración sigue sirviendo o hay que hacer otra.
