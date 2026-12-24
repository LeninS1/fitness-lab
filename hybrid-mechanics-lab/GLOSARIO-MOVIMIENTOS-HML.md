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

## Datos con fuente

- Tirón de snatch: rodilla 71° al salir, 147° al fin del primer tirón, 135° en la transición, 170° en la extensión; .546, .115, .133, .235 y .324 s por fase. Hombres élite de 69 kg, JSSM 11(1) 2012, PMC3737845.
- HYROX: estándares y pesos, reglamento individual 25/26.
- Rodilla en apoyo al correr: media de 39.6° de flexión máxima (PMC7872453). **El modelo da cerca de 65°**: respeta el tope AAOS de 20° de tobillo, medido sin carga.

## Decisiones HML (sin fuente medida)

Cadencias, velocidades, largos de paso y de salto; carga supuesta cuando falta (50% del peso corporal; 45% en sled push, 35% en sled pull); flexión de columna sumada a la cadera (25° en salidas del suelo, 45° en remo, burpee, abdominales y bicicleta); umbrales de 0.15 g y 35°.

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
