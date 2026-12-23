# Glosario — Cadena cinemática (Hybrid Mechanics Lab)

Para qué sirve este glosario: decidir cómo se modela el cuerpo antes de
calcular nada. La cadena es la primera decisión de cada análisis, y si se
elige mal, todos los ángulos salen con otra referencia y no se pueden
comparar. Aquí no se fija una cadena única para siempre: se explican las
dos raíces, cuándo conviene cada una, y se deja la elección por movimiento
para el Punto 6.

Fuentes: John J. Craig, *Introduction to Robotics: Mechanics and Control*,
3.ª ed., Pearson, 2005, cap. 1, sec. 1.2, p. 5 (un manipulador es
usualmente una cadena cinemática abierta, en el caso de los robots
industriales típicos), cap. 3, sec. 3.2, p. 63 (un manipulador puede
pensarse como un conjunto de cuerpos conectados en cadena por
articulaciones; algunos robots tienen estructuras cinemáticas cerradas)
y cap. 2 (marcos de referencia y transformaciones). David A. Winter, *Biomechanics and Motor Control of Human Movement*,
4.ª ed., Wiley, 2009, ISBN 978-0-470-39818-0, 383 pp., archivo completo
verificado 19 Dic 2026 en Drive BIBLIOGRAFÍA: cap. 3 (ángulos, pp. 76-77),
cap. 4 (antropometría, Tabla 4.1 p. 86), cap. 5 (cinética, pp. 107-116).
La 5.ª ed. 2023 (Thomas, Zeni y Winter) solo se conoce por índice y
cap. 1 en el archivo anterior: no se cita su contenido; toda cita a
Winter en HML es a la 4.ª ed. completa salvo nota histórica expresa. Susan J. Hall,
*Basic Biomechanics*, 6.ª ed., McGraw-Hill, 2012, cap. 13, método
segmentario, pp. 436–437. Aydın Tözeren, *Human Body Dynamics*, Springer,
2000, cap. 3, sec. 3.3, pp. 58–59.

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

## Raíz pelvis (por defecto en HML)

- **Qué significa:** tomar la pelvis como origen de la cadena. Desde la
  pelvis, la cadena se ramifica: una rama a cada pierna (muslo →
  pierna → pie) y una rama a cada brazo (brazo → antebrazo → mano),
  más el tronco hacia arriba.
- **Por qué importa:** la pelvis está cerca del centro de masa del
  cuerpo, así que describe la postura completa del cuerpo desde su
  centro. El cálculo del centro de masa de un sistema multisegmento se
  describe en Winter (2009, 4.ª ed., cap. 4, sec. 4.1.4, p. 88), en
  Hall (2012, cap. 13, método segmentario, pp. 436–437)
  y en Tözeren (2000, cap. 3, sec. 3.3, pp. 58–59). **Decisión HML:**
  que la pelvis sea la raíz por defecto es una decisión del proyecto;
  la justificación por el centro de masa sí viene de los libros. Que
  la pelvis sea «la raíz estándar en biomecánica humana» no se
  verificó en ninguno de los archivos proporcionados: es una decisión
  de HML, no una afirmación citada.
- **Cómo se conforma:** la pelvis es el nodo central; cada rama es una
  cadena abierta en el sentido de Craig (2005, cap. 1, sec. 1.2,
  p. 5). La ramificación (pelvis con varias ramas) no está en Craig:
  su manipulador es una sola cadena serie (cap. 3, sec. 3.2, p. 63).
  La ramificación es una adaptación HML/biomeánica, no una cita de
  Craig. Sirve para describir la postura completa del cuerpo y para
  comparar el gesto entre atletas, porque la referencia es el propio
  cuerpo y no el suelo.
- **Cuándo usarla:** cuando la pregunta es sobre la postura y la
  coordinación general del cuerpo, o cuando se comparan dos atletas
  entre sí. Es la raíz por defecto del framework.

## Centro de masa del mecanismo (23 Dic 2026)

- **Qué significa:** el promedio de las posiciones de los segmentos,
  ponderado por su masa: r_CM = Σ mᵢ·rᵢ / Σ mᵢ (Winter 2009, §4.1.4,
  p. 88; Tözeren 2000, §3.3). Masas y CM de segmento: de Leva 1996.
- **Por qué importa:** cada longitud y cada ángulo mueve toda la cadena
  que está después, así que el CM cambia en cada posición. Mover un
  eslabón cercano al suelo desplaza más masa que mover el antebrazo.
- **Cómo se conforma:** Análisis Vectorial lo calcula en vivo: CM del
  cuerpo, CM de cuerpo + carga (exige peso del atleta), recorrido en el
  ciclo, proyección sobre la base de apoyo y último cambio en mm.
- **Supuestos:** dos piernas y dos brazos iguales sobre el perfil;
  cabeza en línea con el tronco, a 0.4058 (H) o 0.4873 (M) largos de
  tronco sobre el hombro (de Leva, Tabla 4); mano sin L₆ en la
  muñeca; sin sexo en el perfil, tabla de hombre, declarado.
- **Límites:** la proyección dentro de la base es equilibrio estático;
  en gestos rápidos no basta. En desplante es sin dato: la pierna de
  atrás no está en el esquema.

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
  el gesto a la vez. Es una cadena abierta con base fija en ese apoyo:
  el pie está fijo al suelo y el cuerpo se mueve sobre él, con el
  extremo superior libre. Solo es cadena cerrada si además el otro
  extremo está fijo (por ejemplo, pie apoyado y manos empujando algo
  fijo); ese caso se declara por tramo, no se presume por usar la
  raíz pie.
- **Cuándo usarla:** cuando la pregunta es sobre la transmisión de
  fuerza desde el suelo o sobre un apoyo concreto, por ejemplo en un
  paso con carga.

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
  raíz principal y, si hace falta, la raíz secundaria para un tramo
  concreto. La regla es: una raíz por tramo y por cálculo, declarada
  por escrito. Un mismo análisis puede tener dos raíces en tramos
  distintos, pero nunca mezcladas en el mismo cálculo: si se cambia
  de raíz, se dice, se declara el tramo en el que aplica la nueva raíz
  y se vuelve a calcular ese tramo desde el principio. Nunca se
  mezclan ángulos de una raíz con posiciones de la otra.
  **Decisión HML:** admitir dos raíces en tramos distintos de un mismo
  análisis es una decisión del proyecto.

## Cadena abierta vs cadena cerrada

- **Qué significa:** una cadena abierta tiene un extremo libre (por
  ejemplo, la mano en el aire o el pie en el aire durante un paso).
  Una cadena cerrada tiene los dos extremos fijos (por ejemplo, el
  pie apoyado en el suelo mientras las manos empujan algo fijo).
  Craig solo menciona las «closed kinematic structures» como excepción
  a la cadena simple (cap. 3, sec. 3.2, p. 63); la definición de
  cadena cerrada como pie fijo al suelo es propia de HML, no una cita
  de Craig.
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
  como cero: se reporta "sin dato". La tabla por articulación se
  define en el Punto 6; aquí queda fijado el principio, no la tabla.

## Cadena, ángulos y ROM (Hamill, Knutzen y Derrick, 4.ª ed.)

- **Ángulo relativo vs absoluto (cap. 1 y cap. 9):** relativo es entre
  dos segmentos adyacentes (la articulación); absoluto es de un
  segmento respecto a una referencia fija (inclinación del eslabón).
  Mezclarlos en una misma gráfica o comparación es error frecuente.
  HML grafica ambos por separado y los nombra distinto.
- **Cadena abierta/cerrada (caps. 5–7, anatomía funcional):** con el
  extremo libre el movimiento de una articulación es más independiente;
  con el extremo fijo (pie en suelo, mano en trineo) el movimiento de
  una articulación obliga a las demás: ahí nace el efecto en cadena
  que lee la skill de lectura.
- **ROM (caps. 2, 5–7):** rango disponible por articulación según
  estructura y tejidos; el ROM usado en el gesto puede caer por fatiga
  antes de que caiga el tiempo total. Se lee por repetición y tendencia,
  no como un solo máximo.
- **Planos y grados de libertad (cap. 1):** el análisis 2D sagital solo
  ve un plano; rotaciones fuera de plano se declaran sin dato, no se
  infieren desde la vista lateral.

## Estándar HML de rango: capacidad contra uso

Decisión HML — no es cita de libro: no hay estándar universal por niveles
en la bibliografía leída (Hamill/Hall dan marco anatómico; Robertson
empuja intervalo personalizado). La referencia HML es doble y del propio
atleta: (1) capacidad, rotación que la articulación permite en reposo o
en prueba controlada; (2) uso, ángulo realmente trabajado en el
movimiento bajo carga, fatiga y contexto. La lectura es la brecha
capacidad-uso: ej. tobillo que cierra a 25° en reposo y trabaja a 32-35°
en sled push habla de limitante de movilidad o de estrategia, no de un
ideal universal incumplido. El ángulo en video es relativo en imagen, no
dorsiflexión clínica; no comparar contra estándar clínico sin calibrar.

## Ángulo respecto a la gravedad (idea de Lenin, 17 Dic 2026)

El peso libre siempre actúa en Y negativa. El eje inclinado no lo crea
la carga: lo crea el atleta al posicionar sus eslabones respecto al
vector de fuerza. Según ese ángulo relativo cambia qué articulación
paga el momento y qué musculatura protagoniza. Es derivación geométrica
sobre ángulo absoluto (Hamill: inclinación del eslabón respecto a
referencia fija), no cita de una tabla de activación: ningún libro en
Drive da activación muscular por grado; eso sería EMG, sin dato aquí.

- **Inclinación del tronco vs vertical:** ángulo absoluto del tronco
  contra la línea de gravedad. 0° de pie, 90° tronco horizontal.
- **Ángulo del eslabón que carga vs línea de gravedad (θ):** el que
  manda. La carga externa normalmente entra por las manos, pero el
  mismo razonamiento aplica a cualquier eslabón con masa propia.
- **Brazo de momento externo de un eslabón:** proyección horizontal
  del eslabón = L·senθ, con L su longitud. Su **contribución** al
  momento es m = W·L·senθ. Ojo: contribución del eslabón, no momento
  total de la articulación proximal (ver momento acumulado abajo).
- **Componente axial:** W·cosθ, compresión a lo largo del eslabón.
  A θ=0 todo es compresión y el momento es cero; a θ=90° todo es
  momento y la compresión es cero. Entre ambos, mezcla continua:
  el involucramiento no es binario, es senθ.
- **Involucramiento relativo:** senθ normalizado 0–1. Tabla por grado
  en `scripts/angulo_gravedad.csv`, generada por
  `scripts/angulo_gravedad.py` (revisable en Excel/Python). Ejemplo
  carga 20 kg, eslabón 0.40 m: 20° → 0.34, 26.8 N·m; 30° → 0.50,
  39.2 N·m; 45° → 0.71, 55.5 N·m; 90° → 1.00, 78.5 N·m.
- **El suelo como eslabón:** eje horizontal X, perpendicular al vector
  peso Y negativa. Esa perpendicularidad obliga a las interacciones
  entre eslabones: la reacción del suelo entra por el pie y cada
  articulación paga según su θ respecto a esa línea.
- **Pie como eslabón firme:** contacto bien sentado = base fija de la
  cadena. Si el pie no es firme, la raíz pie deja de ser raíz y todo
  el reparto de momentos de arriba se lee mal (causa antes que efecto).
- **Posición particular y relativa:** el momento en una articulación
  depende del θ de cada eslabón distal y de su posición relativa a
  los demás, no de un ángulo aislado. Ejemplo de Lenin: pierna
  extendida, cadera a 90°, tronco perpendicular al peso: θ tronco
  ≈90°, brazo máximo, momento grande en cadera aunque la carga no
  cambie.

### Casos por posición (derivación HML, no EMG)

- **Pecho en banca inclinada, high pull:** a ~20° de banca el vector
  favorece trapecio; a 30–45° favorece romboides (observación de
  Lenin, 17 Dic 2026). Mismo peso, distinto θ tronco/brazo, distinto
  protagonista. Sin EMG propio se declara observación, no medición.
- **Bisagra de cadera:** al bajar el tronco hacia horizontal, senθ
  crece y el momento en cadera crece con el mismo peso; por eso la
  bisagra se programa por ángulo alcanzado, no solo por kilos.
- **Sentadilla:** tronco más vertical = menor brazo en cadera, mayor
  reparto a rodilla según posición relativa de fémur y tibia; tronco
  inclinado invierte el reparto. El suelo y el pie firme fijan la base.
- **Press:** brazo alineado con la gravedad arriba = compresión,
  momento bajo en hombro; al bajar a la altura del hombro θ crece y
  el deltoides paga el momento máximo cerca de 90°.
- **Remo con barra:** tronco inclinado sostiene momento en cadera y
  espalda mientras el brazo tira; cambiar inclinación cambia ambos.
- **Curl:** antebrazo vertical abajo = momento ~0 en codo; a 90° de
  flexión momento máximo; arriba vuelve a bajar. La curva de
  resistencia del peso libre es senθ, no constante.
- **Elevaciones laterales:** brazo pegado al cuerpo momento bajo,
  a la horizontal momento máximo en hombro; por eso el tramo final
  es el que limita la carga.

## Tabla de cálculo en función de F

Los vértices donde se unen eslabones son las **articulaciones** (cadera,
rodilla, tobillo, hombro, codo, muñeca); en ellas suceden los momentos
que generan los desplazamientos, y los eslabones transmiten fuerzas a
raíz de esos momentos. Tabla en `scripts/angulo_gravedad_F.csv`:
contribución del eslabón mₙ = F·g·Lₙ·senθₙ y fuerza axial
en eslabón = F·g·cosθₙ, por grado 0-90 cada 5°. Ejemplo con F=20 kg
incluido; para un caso particular se cambia F y se recalcula.

Notación HML: longitud de cada eslabón como L subíndice n, numerado desde
el suelo: tibia L₁, fémur L₂, tronco L₃, brazo L₄, antebrazo L₅, pie L₀
(eslabón firme de contacto). Sin Lₙ medida del atleta, momento
numérico sin dato.

### Momento articular acumulado — oficial (Lenin, 21 Dic 2026)

mₙ = F·g·Lₙ·senθₙ es solo la **contribución del eslabón n**. El
momento de una articulación es la suma, con signo según el lado de la
vertical, de las contribuciones de **todos los eslabones distales** a
ella: Mⱼ = Σ mₙ (dinámica inversa de distal a proximal, Winter
cap. 5). En Análisis Vectorial el vector se aplica solo en la muñeca:
codo paga m₅; hombro paga m₄+m₅; y así hacia proximal en la cadena
serial declarada. La fuerza axial/transversal sí va por eslabón
(F·g·cosθₙ, F·g·senθₙ): la fuerza se transmite, el momento se acumula.

Ejemplo validado por Lenin (21 Dic 2026): F=20 kg, L₄=0.31 m brazo
vertical (θ₄=0°), L₅=0.25 m antebrazo a 90° (θ₅=90°). Equilibrio de
momentos: ni codo ni hombro se mueven y ambos pagan 49.1 N·m
(codo m₅; hombro m₄+m₅ = 0+49.1). La fórmula simple leída como momento
articular daría hombro 0, falso. Con brazo y antebrazo horizontales:
hombro 109.9 N·m, no 60.8.

Peso propio de segmentos distales (de Leva) se suma como capa
etiquetada aparte; sin masa del atleta, ese término es «sin dato» y
solo se reporta momento por carga externa, etiquetado así.

### Fijación: apoyo externo vs muscular (21 Dic 2026)

Fijo/móvil no basta: se declara por eslabón el tipo de fijación.
**Apoyo externo** (banca, suelo, máquina): el apoyo aporta reacción y
paga parte o todo el momento; la acumulación hacia proximal se corta
o se reduce según esa reacción, y sin reacción medida el reparto
proximal es sin dato. **Fijación muscular:** el atleta paga el momento
acumulado completo. Mismo dibujo, distinto reparto: sin declarar
fijación no se lee quién paga.

Ver también GLOSARIO-MUSCULO-POSICION-HML.md (Kapandji tomo 1, 18 Dic
2026): recorrido/dirección de cada eslabón, eslabones fijos a propósito
vs móviles, protagonista por tramo y ley de inversión de acciones
musculares según posición.

## Actualización 19 Dic 2026 — bibliografía completa

### Convención angular declarada (Winter 4ª ed. 2009, cap. 3)
Ángulo absoluto de segmento contra referencia espacial fija;
articular relativo = resta de absolutos adyacentes. Las convenciones
varían entre investigadores y deben declararse (Winter p.76): eje de
referencia, cero, signo, lado visto. Sin eso un «20°» no es comparable
entre videos ni atletas. HML declara: θ contra vertical/gravedad para
momento externo; ángulo articular relativo con 0 en extensión/neutro
salvo declaración contraria por movimiento.

### Rangos naturales: marco normativo y límite duro (Norkin & White 5ª ed. 2016; Neumann)
Apéndice A de Norkin (pp.537-541, AAOS 1965, sistema neutral cero):
hombro complejo flexión/abducción 180°, extensión 60°, rot. int. 70°,
ext. 90°; codo flexión 150° extensión 0°; antebrazo prono/supina 80°;
muñeca flexión 80° extensión 70°; cadera flexión 120° extensión 20°
rotaciones 45°; rodilla flexión 135°; tobillo dorsiflexión 20°
flexión plantar 50°. La propia fuente advierte (p.13): guía general,
no límite anatómico universal; complejo de hombro ≠ glenohumeral
aislada. Neumann da rangos pasivos medios y tejido limitante
(cadera flexión 80° rodilla extendida / 120° flexionada; rodilla
130-140°; tobillo dorsiflexión media 26°).
Regla HML (Lenin): límite duro en código y en sugerencia = capacidad
medida del atleta en reposo; normativo = marco de plausibilidad.
Ángulo fuera de límite = probable error de detección o compensación,
nunca objetivo; ninguna técnica se sugiere para superar el intervalo
natural. Implementado en `scripts/rangos_articulares.py`
(prueba: `scripts/prueba_rangos_articulares.py`).

Conversión y signo (21 Dic 2026): el ángulo articular con signo es
la resta de φ absolutos adyacentes (tobillo φL1−φL0, rodilla
φL1−φL2, cadera φL3−φL2, hombro φL4−φL3, codo φL5−φL4), 0 en
neutro/extensión, positivo hacia flexión (tobillo: dorsiflexión);
el rango con signo se deriva del marco (p. ej. tobillo −50..+20°).
La capacidad medida entra como input por movimiento
(`--capacidad tobillo_dorsiflexion=25`); sin ella es sin dato y
manda solo el marco, etiquetado. Muñeca y pronosupinación no salen
de φ sagital L0-L5 (L5 termina en la muñeca; la pronosupinación es
axial): sin φ de mano o medición directa con signo (+ pronación,
− supinación) son sin dato, aunque su marco exista. φ ausente
nunca se asume 0.

### Mecanismo: movilidad, inversión, transmisión (Waldron et al. 3ª ed. 2016)

Verificado 21 Dic 2026 contra el PDF completo en Drive (1,137 pp.).

**Movilidad planar (Waldron §1.7-1.8, ec. 1.1, pp. 61-62):**
M = 3(n−j−1) + Σfᵢ, con n eslabones incluido el fijo (suelo/marco),
j pares y fᵢ conectividad de cada par. M es el mínimo de coordenadas
que especifican todas las posiciones respecto al eslabón fijo.
Aplicación HML a la cadena sagital L₀-L₅ (adaptación: el cuerpo no es
un mecanismo de pares ideales; articulaciones con más de 1 grado,
tejidos blandos y contacto pie/mano no son pares revolutos perfectos):

| Caso declarado | n | j (fᵢ=1) | M | Lectura |
|---|---|---|---|---|
| Mano libre, pie fijo (L₀ fundido con suelo; móviles L₁-L₅; pares tobillo, rodilla, cadera, hombro, codo) | 6 | 5 | 5 | Cadena abierta: 5 ángulos especifican la postura; muñeca libre no añade par. |
| Lazo cerrado pie+mano fijos (se suma par muñeca-mano contra implemento/suelo fijo) | 6 | 6 | 3 | Cerrar el lazo quita 2 grados efectivos, no deja M=1 como un cuatro barras: quedan 3 coordenadas independientes y las demás posiciones las impone el cierre. |
| Solo miembro inferior, pie fijo, tronco libre (móviles L₁-L₃) | 4 | 3 | 3 | Sentadilla/bisagra sagital simplificada. |
| Solo brazo, hombro fijo, mano libre (móviles L₄-L₅) | 3 | 2 | 2 | Curl/press simplificado; con mano agarrada a barra fija, j=3 y M=0 en ese submodelo: el movimiento exige mover el hombro/tronco, no solo el codo. |

Consecuencia: en lazo cerrado (sled push con manos en el trineo,
dominada, remo con pecho apoyado y pies fijos) la geometría sola no
reparte fuerzas entre articulaciones: con M=3 y más actuadores que
coordenadas, el reparto es redundante/indeterminado sin dinámica,
reacciones medidas o un criterio de optimización declarado. Sin eso,
reparto proximal = sin dato (coherente con fijación por apoyo externo).
Contar M sin declarar qué está fijo es error: el mismo gesto cambia de
M al soltar la mano o despegar el pie, por tramo.

**Inversión (§1.12):** cambiar el eslabón fijo cambia trayectorias y
fuerzas aunque los ángulos relativos sean iguales (dominada vs jalón;
pie fijo vs pierna libre).

**Ángulo de transmisión — corrección de cita (21 Dic 2026):** en
Waldron el ángulo de transmisión η NO es, en general, el ángulo entre
la fuerza externa y el eslabón. Es el ángulo interno entre el
acoplador y el eslabón de salida de un cuatro barras (cap. 3,
«Transmission Angle», pp. 186-187; §14.6, pp. 931-932): η=90° da
torque de salida máximo para una fuerza del acoplador dada, η=0° o
180° da torque cero y la fuerza del acoplador crece de forma no lineal
(ec. 14.10). El rango 30-150° es recomendación de maquinaria
(rodamientos, desgaste, bloqueo), NO norma corporal: no se importa.
**Adaptación HML — no cita literal de Waldron:** el ángulo
fuerza-eslabón de HML (entre el vector de fuerza aplicado y el eje del
eslabón que lo recibe) hereda solo la geometría sen: componente útil
transversal ∝ sen del ángulo entre fuerza y eslabón, máxima a 90°,
cero alineada. Es la misma trigonometría del producto cruz
M = r × F, no la definición η de Waldron. En los glosarios y la
calculadora se nombra «ángulo fuerza-eslabón (adaptación HML)» y nunca
«ángulo de transmisión de Waldron» a secas.

**τ = JᵀF (trabajo virtual):** Waldron §14.10 (pp. 960-962) da el
principio de trabajo virtual: en equilibrio, el trabajo virtual total
de las fuerzas externas es cero para desplazamientos compatibles, y
eso evita calcular fuerzas internas si solo interesa la relación
entrada-salida. La forma matricial τ = JᵀF (torques articulares =
transpuesta del Jacobiano por fuerza cartesiana en el extremo) es de
Craig (2005, cap. 5, sec. 5.10, p. 157; ver GLOSARIO-FRAMEWORK-HML,
Jacobiano), no una fórmula literal de Waldron: se cita así, sin
atribuirla a Waldron. Derivación: δx = J·δq y δW = F·δx − τ·δq = 0
para todo δq ⇒ τ = JᵀF. En el caso sagital con fuerza vertical en la
muñeca, JᵀF se reduce exactamente al momento acumulado oficial
Mⱼ = Σ mₙ distales: cada columna de J aporta el brazo horizontal
desde la articulación hasta el punto de aplicación. No son dos
modelos: mₙ = F·g·Lₙ·senθₙ es la descomposición por eslabón de JᵀF
para ese caso. Con fuerza de máquina/polea en dirección libre,
τ = JᵀF generaliza sin cambiar de lógica (componentes Fx, Fy).
Límites: τ = JᵀF es estático/cuasistático y de extremo único; con
aceleraciones, peso propio e inercia manda la dinámica inversa
completa (Winter cap. 5, GLOSARIO-CINETICA-HML), y en lazo cerrado
J deja de ser la de una cadena abierta: hay que declarar el cierre.

Las proporciones entre eslabones, no solo la longitud absoluta,
deciden trayectoria y esfuerzo: respaldo formal a la calculadora
antropométrica.

### Signo de θ y del momento (Winter 4ª ed. cap. 3 + convención HML)

Winter (2009, pp. 76-77, Fig. 3.23): ángulo absoluto de segmento
contra la horizontal, positivo antihorario en el plano; ángulo
articular relativo = resta de absolutos adyacentes, con convención
propia por articulación que debe declararse. HML no usa ese cero para
la calculadora: θₙ se mide contra la vertical (línea de gravedad).
Convención HML firmada (21 Dic 2026, decisión HML declarada):

- Ejes sagitales: x anterior, y vertical hacia arriba; se declara el
  lado visto (derecho/izquierdo) porque espejar la vista invierte el
  signo aparente.
- θₙ firmado: senθₙ = Δxₙ/Lₙ, donde Δxₙ es el desplazamiento
  horizontal del extremo distal del eslabón respecto a su extremo
  proximal en la cadena serial declarada. θₙ > 0 si el extremo distal
  está anterior al proximal; θₙ < 0 si está posterior. |θₙ| es la
  inclinación contra la vertical; θₙ = 0 alineado con la gravedad.
- Contribución firmada a la demanda: con fuerza vertical hacia abajo
  en el extremo, Mⱼ(demanda) = −F·g·(x_extremo − x_articulación)
  = Σ (−F·g·Lₙ·senθₙ) sobre eslabones distales. El signo negativo con
  carga anterior al eje indica demanda en sentido horario en la vista
  x-anterior/y-arriba; el momento muscular neto que equilibra lleva
  signo contrario. La calculadora reporta magnitud y firmado por
  separado para no mezclar demanda con momento muscular.
- Ejemplo: antebrazo horizontal hacia anterior (θ₅=+90°), F=20 kg:
  demanda en codo = −49.1 N·m firmada, magnitud 49.1 N·m; si el
  antebrazo apunta posterior (θ₅=−90°), demanda = +49.1 N·m. Mismo
  |senθ|, protagonista y sentido opuestos: por eso θ sin signo no
  basta para nombrar músculo.
- Conversión a Winter: ángulo absoluto φ contra horizontal
  antihorario se obtiene de la geometría del segmento, no de |θ|:
  declarar φ o θ firmado, nunca mezclar ambos en una columna.

### Mano distal a la muñeca: L₆ (Ávila + de Leva, 21 Dic 2026)

L₅ termina en la muñeca (codo→muñeca, decisión de Lenin 21 Dic 2026)
y no se renumera. La mano es un eslabón distal adicional, **L₆ mano**
(muñeca→punto de agarre), que solo entra cuando el punto de
aplicación de la fuerza no es la muñeca: barra, mancuerna, trineo,
remo. Sin L₆, el modelo supone la fuerza aplicada en la muñeca y
subestima el momento en codo/hombro en F·g·(desplazamiento horizontal
muñeca→agarre). Con L₆ declarado, la acumulación se extiende:
M_codo = m₅ + m₆, M_hombro = m₄ + m₅ + m₆, con m₆ = F·g·L₆·senθ₆
(magnitud; firmado según convención de arriba). El centro de agarre
se mide en el atleta/implemento; sin esa medida, L₆ = sin dato y el
momento se etiqueta «con vector en muñeca». Detalle antropométrico de
mano/agarre en GLOSARIO-MUSCULO-POSICION-HML y peso propio de la mano
en GLOSARIO-CINETICA-HML.
