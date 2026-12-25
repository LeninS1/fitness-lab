# Glosario de movimientos HML

166 técnicas ideales en `biblioteca-movimientos.js`, además de las 14 anteriores y los patrones. Las resuelve `motor-movimientos.js` con las medidas del atleta y las dibuja `dibujo-movimientos.js`.

## Cómo se define cada técnica

Un movimiento es un **guion**: fases con sus contactos (qué pie está fijo, altura de la cadera, recorrido de la barra) y su duración. Los ángulos salen de las medidas del atleta, no se copian.

| Método | Cuándo | Qué decide la postura |
|---|---|---|
| Menor esfuerzo (*) | Gesto lento o con posición crítica lenta | Menor momento articular, en equilibrio y dentro de los rangos |
| Física | Correr, saltos, tirón olímpico | Vuelo parabólico del CM y tiempos del gesto |
| Contactos | Máquinas, barra fija, suelo | El implemento y los apoyos |

En los olímpicos el menor esfuerzo fija solo la salida y la recepción; el tirón se define por posiciones y tiempos.

## Reglas del motor

- Pie de apoyo: no resbala. Al avanzar, la vista sigue al cuerpo y las marcas del suelo pasan por debajo.
- Correr: la fuerza vertical en apoyo es medio seno y compensa el peso de todo el paso; en el aire, caída libre. En vuelo sin contacto la única fuerza es el peso (Winter).
- Trineo: el apoyo medio cae donde se equilibran peso y empuje.
- Fuerza del implemento: nace en el contacto y va hacia donde sale la cuerda, la cadena o el cable (trineo, volante, polea). El dibujo y el cálculo usan el mismo punto. En el sled push la punta toca la mano, por donde entra la reacción.
- Barra en el rack o en la nuca: la carga entra por el hombro. En zercher, por el codo.
- Regreso en remo y SkiErg, o balón en el aire: sin fuerza en la mano. En sled pull la tensión sigue: mano sobre mano, una siempre sostiene.
- Trineo del sled pull: dibujado a 2.3 m, o a 1.8 m de la mano al caminar. Decisión HML; más lejos, la cuerda va más horizontal.
- Tobillo: si llega a su tope, el talón se levanta o la cadera va atrás.
- Momentos en gestos rápidos: la gráfica dice «sin dato». La tabla solo da valor donde el CM acelera menos de 0.15 g y hay equilibrio.
- Con video: cada cuadro se asigna a la fase de la ideal que más se le parece (más de 35° de diferencia media es otro gesto). El video mide una sola pierna; donde se usan las dos por separado no hay CM ni momentos de pierna reales.

## Cómo influye la carga (24 Dic 2026)

La carga entra al equilibrio y a los momentos, así que la postura ideal cambia con ella en los movimientos marcados con *. El % del 1RM solo cambia la velocidad de subida del back squat y el deadlift (abajo).

- **Tracción en los trineos:** lo horizontal no puede pasar del peso corporal (fricción 1.0, decisión HML). Con más, la postura se resuelve con ese máximo y el rótulo lo dice.
- **Rodilla suave en bisagras:** 15 a 25° en RDL, 15 a 30° en buenos días, remos y colgados con mancuerna (decisión HML). Sin ese marco, el menor esfuerzo convertía la bisagra en sentadilla con poco peso.
- **Tobillo:** el tope es la dorsiflexión medida del atleta; si falta, 20° (AAOS).
- **Límites que siguen siendo criterio, no cálculo:** cadera hasta el paralelo al salir del suelo, tronco sin irse hacia atrás en desplantes, manos entre 0.75 y 1.15 m en el sled push, inclinación máxima de 45° hacia atrás en el sled pull.
- **Comprobación:** con 20, 60 y 120 kg, una búsqueda aleatoria de 2 400 posturas por caso no halló ninguna más de 3% mejor.

## Columnas, 1RM y velocidad (24 Dic 2026, variables.js)

- **Columnas:** cada medida, el peso del cuerpo y la fuerza se arrastran. Los extremos de las medidas son los que acepta el perfil. La raya marca la medida inicial.
- **Escala de F:** la columna va de 0 a 10; la escala (1:1, 1:10, 1:100, 1:1000) dice cuántos newtons vale cada unidad.
- **BW/W:** los movimientos que de primera se hacen sin peso empiezan en BW, con el bloque de F cerrado; W lo abre y cada uno guarda su peso. El lastre declarado en el Panel los abre en W. Air squat (F es el cuerpo) y las máquinas sin resistencia calculada no llevan el botón.
- **1RM estimado:** promedio de Epley, w(1 + r/30), y Brzycki, w/(1.0278 − 0.0278 r). Solo de 1 a 10 repeticiones. En halterofilia solo se acepta el máximo con 1 repetición (decisión HML).
- **Velocidad de subida por % del 1RM:** back squat (Sánchez-Medina et al. 2017, PMC6226068) y deadlift (JSSM 19(3) 2020, PMC7429441), de 40 a 100 %, a máxima intención, medidas en hombres entrenados. Fuera de eso, sin dato.
- **Pendiente:** velocidad en los demás ejercicios y altura de la barra en halterofilia según el %.

## Dos objetivos: rendimiento y aislamiento (24 Dic 2026, objetivo.js)

- **Rendimiento:** cumplir el gesto con el menor esfuerzo. **Aislamiento:** que una zona haga la mayor parte del trabajo. El objetivo es de la intención: cada movimiento trae uno de inicio y se cambia en «Técnica óptima». Gestos rápidos, HYROX y halterofilia solo se juzgan por rendimiento.
- **Reparto del trabajo:** Σ|M·Δθ| de cada articulación en el ciclo, entre el de todas (trabajo mecánico, Winter §6.0). Sostener no es trabajo: en un curl el codo hace más de 90 %. Es cuasiestático (decisión HML).
- **Búsqueda al aislar:** la postura que da a la zona la mayor parte del trabajo, con el mismo equilibrio y rangos. Arranca también de la de menor esfuerzo, para no quedar peor que ella.
- **Contraste al aislar:** parte del trabajo que hace la zona contra la ideal, a dónde se va el resto y si cae en la serie. Avisa desde 8 puntos (decisión HML).
- **Zona = articulación, no músculo.** Sin dato donde los codos se abren hacia los lados (bench, press de hombro, face pull, jalón, dominadas): de perfil no se ve.

## Datos con fuente

- Tirón de snatch: rodilla 71° al salir, 147° al fin del primer tirón, 135° en la transición, 170° en la extensión; .546, .115, .133, .235 y .324 s por fase. Hombres élite de 69 kg, JSSM 11(1) 2012, PMC3737845.
- HYROX: estándares y pesos, reglamento individual 25/26.
- Rodilla en apoyo al correr: media de 39.6° de flexión máxima (PMC7872453). **El modelo da cerca de 65°**: respeta el tope AAOS de 20° de tobillo, medido sin carga.

## Decisiones HML (sin fuente medida)

Cadencias, velocidades, largos de paso y de salto; sin peso escrito, todo se calcula con el peso del cuerpo (BW); solo en trineo se supone un empuje de 45% del peso corporal y un jalón de 35%, porque sin fuerza no hay postura; flexión de columna sumada a la cadera (25° en salidas del suelo, 45° en remo, burpee, abdominales y bicicleta); umbrales de 0.15 g y 35°.

## Objetivo vertical: la carga no avanza (Lenin, 24 Dic 2026)

- **Principio:** si el objetivo es vertical (snatch, clean, jerk, press, sentadilla, peso muerto), la carga no debe avanzar, porque avanzar obliga a regresar y eso es gasto extra. Vale para barra, mancuerna, kettlebell y balón.
- **Qué fallaba:** la búsqueda minimiza el momento en posiciones quietas y no veía ese gasto; y en halterofilia se escribían los ángulos del cuerpo, así que la barra quedaba donde cayera: de 24 a 50 cm de lado a lado.
- **Ahora:** en halterofilia manda la trayectoria de la barra y el cuerpo se resuelve para llevarla. En los demás, la búsqueda cobra 8 N·m por cada centímetro de vaivén arriba de 2 (decisión HML).
- **No es cero:** los levantadores de élite la acercan de 3.6 a 7 cm para librar las rodillas, la regresan de 2 a 6 en la extensión y la reciben de 3.5 a 12 atrás (PMC3737845, PMC6628121). La ideal usa 5 cm.
- **No aplica** a swings, curls, elevaciones, remos con mancuerna, saltos, cable ni desplazamientos: ahí el arco o el avance es el gesto.
- **Alturas medidas** en esos estudios: desde la posición de salida, no desde el suelo.

## Vista de frente (24 Dic 2026, frente-base.js, frente-ideal.js, frente-real.js, frente-panel.js)

El video es 2D y el cuerpo se mueve en 3D: de perfil se mide cuánto se flexiona; de frente, hacia dónde se van rodillas, cadera, tronco, brazos y peso.

- **Técnica ideal de frente**: el mismo movimiento del perfil más la coordenada de lado, con cada eslabón de su largo real. No es otra técnica: cambiar una medida cambia las dos vistas.
- **Apertura**: cuánto se sale un eslabón de su plano de perfil, asin(Δz / largo). Se usa en vez del ángulo que se ve en pantalla, que engaña cuando el muslo apunta a la cámara.
- **Rodilla**: apertura de tibia menos la de fémur. + es hacia adentro (valgo). Con la pierna estirada es el ángulo de proyección frontal (FPPA).
- **Rodillas entre tobillos (KASR)**: distancia entre rodillas entre la de tobillos. Debajo de la ideal, las rodillas se meten.
- **Peso en cada lado**: del centro de masa entre los dos pies o las dos manos (equilibrio estático, Winter ec. 5.10).
- **Momentos de frente**: cadera, − lo sostienen los abductores y + los aductores (Winter §7.4.3); rodilla, − empuja a varo y + a valgo. Cuasiestáticos.
- **Izquierda y derecha** son las del atleta, también si se grabó de espaldas.

Decisiones HML, sin fuente medida: separación de pies y manos y punta del pie por movimiento, editables en las columnas de «Frente»; empuje de lado del piso, el que menos carga cadera y rodilla con tope de la mitad de lo vertical; aviso desde 8° (el error entre sesiones ronda 4°).

Queda sin dato: momentos con aceleración mayor a 0.3 g, al caer de lado sobre un pie, con trineo o cable, con la carga en una sola mano, o con manos y pies en el piso; inclinación del tronco si apunta a la cámara; reparto hombro-codo con barra, porque depende del empuje lateral.

## Fuera del plano de perfil, no incluidos

Elevación lateral, Turkish get-up, Cossack, burpee lateral, rope climb, wall walk, giros. El balanceo de agarre ancho y los codos hacia afuera se ven solo proyectados.

## Lista

**HYROX** (10): Running, Sled push*, Sled pull*, Sled pull*, Burpee broad jump, Rowing, SkiErg, Farmers carry, Sandbag lunges*, Wall balls*.

**Halterofilia · snatch** (21): Snatch*, Power snatch*, Muscle snatch*, Split snatch*, Low hang squat snatch*, Low hang power snatch*, Low hang muscle snatch*, Low hang split snatch*, Hang squat snatch*, Hang power snatch*, Hang muscle snatch*, Hang split snatch*, High hang squat snatch*, High hang power snatch*, High hang muscle snatch, High hang split snatch, Snatch pull*, Hang snatch pull*, Snatch high pull*, Hang snatch high pull*, Snatch balance*.

**Halterofilia · clean** (20): Clean*, Power clean*, Muscle clean*, Split clean*, Low hang squat clean*, Low hang power clean*, Low hang muscle clean*, Low hang split clean*, Hang squat clean*, Hang power clean*, Hang muscle clean*, Hang split clean*, High hang squat clean*, High hang power clean*, High hang muscle clean, High hang split clean, Clean pull*, Hang clean pull*, Clean high pull*, Hang clean high pull*.

**Halterofilia · jerk y complejos** (7): Clean & jerk*, Power clean & push jerk*, Split jerk, Squat jerk*, Behind-the-neck split jerk, Thruster*, Cluster*.

**Kettlebell y mancuerna** (15): Dumbbell thruster*, Goblet squat*, Kettlebell front squat*, Dumbbell squat*, Kettlebell deadlift*, Kettlebell swing*, Kettlebell swing*, Dumbbell snatch*, Dumbbell hang snatch*, Dumbbell clean*, Dumbbell hang clean*, Dumbbell clean & jerk*, Dumbbell hang clean & jerk*, Kettlebell snatch*, Kettlebell clean*.

**Sentadillas** (5): Zercher squat*, Sandbag squat*, Box squat*, Pause back squat*, Wall sit.

**Desplantes y una pierna** (11): Walking lunge*, Front rack lunge*, Back rack lunge*, Overhead walking lunge*, Dumbbell walking lunge*, Reverse lunge*, Split squat*, Bulgarian split squat*, Pistol squat*, Single-leg RDL*, Step-up.

**Tracción y bisagra** (7): Snatch-grip deadlift*, Trap bar deadlift*, Romanian deadlift*, Good morning*, Bent-over row*, Pendlay row*, Dumbbell row*.

**Press** (6): Dumbbell shoulder press, Dumbbell push press, Sots press*, Bench press, Dumbbell bench press, Incline bench press.

**Barra, anillas y apoyo en manos** (23): Chin-up, Chest-to-bar pull-up, Kipping pull-up, Kipping chest-to-bar, Dead hang, Kip swing, Toes-to-bar, Kipping toes-to-bar, Knees-to-elbows, Hanging knee raise, Hanging leg raise, Bar muscle-up, Strict bar muscle-up, Ring muscle-up, Strict ring muscle-up, Ring dip, Ring row, Handstand push-up, Kipping handstand push-up, Handstand hold, Hand-release push-up, Deficit push-up, Bench dip.

**Core** (9): L-sit, Plank alto, Plank en codos, Mountain climber, Sit-up, GHD sit-up, Back extension, Hollow hold, Superman.

**Saltos y burpees** (14): Vertical jump, Squat jump, Tuck jump, Broad jump, Box jump, Box jump over, Single-under, Double-under, Burpee, Burpee sin flexión, Burpee box jump over, Burpee box jump, Devil press, Burpee pull-up.

**Cadera** (2): Glute bridge, Calf raise.

**Brazos y espalda** (9): Biceps curl, Hammer curl, Front raise, Overhead triceps extension, Triceps pushdown, Face pull, Lat pulldown, Seated cable row, Leg extension.

**Carrera, marcha y máquinas** (7): Sprint, Walking, Overhead carry, Front rack carry, Sandbag carry, Assault bike, BikeErg.

Para agregar uno: una entrada `M(clave, nombre, familia, alias, guion)` en la biblioteca. Aparece solo en las dos páginas y en el buscador.
