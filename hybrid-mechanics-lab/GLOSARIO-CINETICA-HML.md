# Glosario de cinética HML

La cinemática dice cómo se mueve. La cinética dice qué fuerzas y
momentos producen ese movimiento. Esta capa se agregó el 14 Dic 2026
por decisión de Lenin; antes era fase posterior al MVP.

## Regla de honestidad cinética

Un video no mide fuerzas. Sin plataforma de fuerza, la cinética HML
es **estimación por dinámica inversa** con supuestos declarados:

1. Masa y estatura del atleta, medidas, nunca supuestas.
2. Parámetros inerciales por segmento de tabla antropométrica
   poblacional (de Leva, 1996, Tabla 4 verificada 19 Dic 2026 contra
   el PDF en BIBLIOGRAFÍA). Son medias poblacionales: estiman, no miden.
3. Escala metros/píxel desde una referencia conocida en el plano del
   movimiento. Sin escala, no hay cinética en newtons: sin dato.
4. Fuerzas externas conocidas cuando existan: carga del trineo,
   mancuerna, kettlebell. Sin carga declarada, se asume cero y se dice.
5. La fuerza de reacción del suelo se estima desde la aceleración
   del centro de masa total: F = m·(a + g). Es estimación global,
   no medición por pie. Reparto (Lenin, 23 Dic 2026): en gestos
   simétricos, mitad por pie, etiquetado «supuesto simétrico»; en
   una pierna, completa; en alternados (lunge, sled, carrera), sin
   dato mientras no se sepa qué pie apoya.

Todo resultado cinético se etiqueta **estimado**, con sus supuestos.
Nunca se presenta como medición.

## Qué se calcula

- **Momento articular neto** (N·m y N·m/kg) en tobillo, rodilla y
  cadera, por dinámica inversa 2D sagital, de distal a proximal:
  pie → pierna → muslo → tronco.
- **Potencia articular** (W y W/kg): P = M · ω. Positiva genera,
  negativa absorbe.
- **Trabajo articular** por repetición (J): integral de la potencia.
- **Fuerza de reacción del suelo estimada** (N y múltiplos del peso
  corporal) desde el centro de masa.
- **Impulso** (N·s) en la fase de contacto o empuje.
- **Fuerza externa del implemento** cuando la carga se declara:
  en Sled Push, la fuerza horizontal contra el trineo se estima
  desde su masa y aceleración más fricción si se conoce el
  coeficiente; sin coeficiente, fricción sin dato.

## Cadena y raíz

Raíz en el pie en contacto para dinámica inversa de miembro
inferior, porque ahí entra la fuerza externa. La pelvis sigue
siendo raíz de la cadena cinemática general. Una raíz por cálculo,
declarada, como manda la cadena HML.

## Filtrado antes de derivar

La aceleración amplifica el ruido del landmark. Antes de derivar
dos veces se filtra la posición con Butterworth pasa-bajas de
cuarto orden, corte declarado en cada análisis. Decisión HML:
el filtro no es cita de Craig, Hall ni Tözeren.

Implementación (`scripts/calcular_cinetica.py`, 21 Dic 2026): el
corte se declara con `--corte-hz` (default 6 Hz; Butterworth 4.º
orden total sin desfase) y queda
reportado en cada fila. El apoyo se declara con
`--apoyo {sin-dato,simple,simetrico,doble}` (default sin-dato): en
simple entra toda la FRS estimada por el pie analizado; en simetrico,
la mitad; en doble o sin declarar, momentos y potencias son
sin dato y solo se reporta la FRS global. La carga declarada
(`--carga-kg`) se mueve con los hombros o las manos
(`--carga-en`); `frs_y_pesos` sigue contra
peso corporal. Sin dato (visibilidad baja) se propaga: nunca
se convierte a cero. Prueba: `scripts/prueba_cinetica.py`.

Corrección 23 Dic 2026: entre segmentos se aplica la tercera ley
(Winter 4.ª ed., pp. 115-116); la potencia usa ω distal − ω proximal,
de modo que positiva genera; y x se corrige por ancho/alto del video.
`--escala` son los metros que cubre el alto completo del cuadro. La
prueba compara los momentos con una solución independiente. Momentos
y potencias calculados antes de esta fecha no son válidos.

También 23 Dic 2026: (a) la FRS sale del CM corporal, con un conjunto
fijo de segmentos visibles que sume al menos 60% de la masa; antes solo
del tronco. (b) Radio de giro *transversal* de de Leva: el "sagittal r"
de la tabla es respecto al eje sagital, no al plano. (c) Tronco con
extremos hombros-caderas (CM 43.10% H / 37.82% M). (d) `panel.html` usa
la misma tabla, filtro y regla de apoyo que `calcular_cinetica.py`. Esto
sustituye los valores anteriores de tronco y radio en este glosario.

## Coherencia entre gráficas (Lenin, 23 Dic 2026)

Todas miden algo distinto del mismo movimiento: ninguna puede marcar
reposo donde otra marca movimiento.

- **Un solo filtro** para ángulos, velocidad, aceleración y fuerzas. En
  automático es el más fuerte que no cambia los ángulos más de 1.5% del
  mayor recorrido (Decisión HML, no cita). El corte por residuos sirve para
  posiciones; al derivar dos veces deja ruido (Winter §3.4).
- **Ángulo continuo:** pasar de 180° ya no rebota ni crea picos.
- **Prueba en Control de Calidad:** qué parte de la señal se repite entre
  repeticiones. En un video real de dips la aceleración del codo pasó de
  17% a cerca de 88%; el ángulo, de 98% a 99%.
- **Límite:** en golpes y aterrizajes este filtro baja el pico. Para eso
  usa 6 Hz fijo y video a 60 cuadros/s o más.
- **Fuera del Panel:** fricción, soporte y simetría. La fricción no incluía
  la resistencia del trineo; necesitará su propio cálculo.

## Dónde se apoya y dónde nace el peso (Lenin, 23 Dic 2026)

- **Apoyo:** pies, manos (dips, dominadas), pies y espalda (hip thrust),
  pies y manos (lagartija) o pelvis (V-up). Antes todo se calculaba desde
  los pies, y un dip salía colgado del suelo.
- **Origen del peso:** hombros (front y back squat), cadera (hip thrust,
  lastre en cinturón) o manos (deadlift, press).
- **Regla única (`apoyos.js`):** cada articulación carga lo que está de su
  lado libre, el que no pasa por el apoyo (cuerpo libre: Craig §5.9, Winter
  §5.1). Con dos apoyos, el peso se reparte por equilibrio con reacciones
  verticales; la fricción entre ambos no se conoce: es un supuesto.
- **Sin carga extra** en dips, dominadas y lagartijas, F = 0: el cuerpo ya
  es la carga.
- **Tramo medido:** solo cuenta mientras el apoyo está quieto. La llegada,
  subirse y bajarse de la barra no son repeticiones.
- **Lado visible:** se mide el que da a la cámara, sea izquierdo o derecho.
  Si el gesto es simétrico, el lado tapado toma la posición del visible.
- **Límite:** `calcular_cinetica.py` solo calcula apoyo en los pies.
- **Prueba:** nueve posturas quietas dan los mismos momentos en Panel y en
  Análisis Vectorial. Un video real de dips da 9 repeticiones y el CM a
  milímetros de la vertical del agarre. Falta plataforma de fuerza.

## Revisión contra la bibliografía completa (23 Dic 2026)

Errores corregidos en Python, MATLAB y Panel. Los momentos calculados
antes de esta revisión no son comparables con los nuevos.

- **Centro de presión.** La FRS se aplicaba en la punta del pie. Va en
  el centro de presión (Winter, §5.0.2 p. 109; ec. 5.9 p. 130). Con los
  datos de marcha del libro, el error era de 48 N·m rms en el tobillo.
  Sin plataforma se estima con el momento angular de todo el cuerpo; en
  reposo es la proyección del CM. No puede salir del pie: si sale, se usa
  el borde y Control de Calidad lo avisa, porque indica carga, escala o
  cámara mal declaradas.
- **Filtro.** Winter ec. 3.8, pp. 68-69: 2.º orden ida y vuelta con
  C = 0.802. Sin ese factor, declarar 6 Hz cortaba en 5.4 Hz.
- **Aceleración.** Tres puntos (Winter ec. 3.18c, p. 78).
- **Extremos de de Leva (Tabla 4, p. 1228).** Pie de talón a punta; mano
  de muñeca a nudillo (79.00% H, 74.74% M); CM de la cabeza en el oído
  (Winter Tabla 4.1, p. 86) o, si no se ve, a 0.4058 (H) o 0.4873 (M)
  largos de tronco sobre el hombro.
- **Ángulos** desde coordenadas filtradas, no ángulos filtrados.
- **Trabajo.** Generado y absorbido por separado (Winter §6.0.4-6.0.7).

Bloques nuevos:

- **Ruido y corte automático.** Análisis de residuos (Winter §3.4.4.3,
  pp. 70-73; Bartlett p. 137): da el ruido en mm y el corte que pide el
  video. Bartlett (p. 136) pide al menos 4 cuadros/s por cada Hz de corte.
- **Momento de soporte.** Ms = Mk − Ma − Mh (Winter §11.1, p. 282): la
  extensión total de la pierna y qué parte pone cada articulación.
- **Por repetición.** Trabajo absorbido y generado, potencia pico y
  reparto en el fondo, en el veredicto.

Validación (`scripts/prueba_cinetica.py`): reproduce la marcha real
del Apéndice A de Winter y compara Python con `cinetica-hml.js`, cuadro a
cuadro. Falta contrastar con un video real y una plataforma de fuerza.

## Dos piernas y dos brazos (Lenin, 23 Dic 2026)

La simulación muestra un lado, pero la persona tiene dos. En gestos
simétricos:

- **Se divide entre 2:** carga externa y FRS en tibia, fémur, brazo,
  antebrazo y mano; peso de tronco y cabeza que llega a cada cadera.
- **No se divide:** la masa de cada miembro (de Leva ya es de un lado),
  ángulos, longitudes, velocidades, ni la carga sobre el tronco.
- Mⱼ de tobillo a muñeca se reporta **por lado**. El total bilateral es
  el doble. Los ejemplos de este glosario y de CADENA con F=20 kg
  corresponden a 20 kg en una sola mano; con 20 kg entre dos manos,
  codo y hombro pagan la mitad.
- No aplica a gestos de una pierna, un brazo o alternados.

`calcular_cinetica.py`: `--apoyo simetrico`. `panel.html`: «Dos pies,
simétrico». `analisis-vectorial.html`: todos sus movimientos con carga
son simétricos y usan esta regla.

## Qué no hace esta capa

- No inventa intervalos de momento ni de potencia. Los intervalos
  siguen siendo personalizados y posteriores.
- No estima fuerza muscular individual: el momento neto es la suma
  de todo lo que cruza la articulación.
- No sustituye plataforma de fuerza para decisiones clínicas.

## Fundamento verificado (Robertson et al. 2014, caps. 3–7)

- **Parámetros segmentales (cap. 3):** masa, centro de masa y momento
  de inercia por segmento se estiman por métodos poblacionales o
  computacionales 2D/3D. Son estimaciones con error propio, mayor en
  atletas atípicos; por eso HML etiqueta estimado y compara contra el
  propio atleta. La tabla vigente es de Leva 1996 verificada 19 Dic 2026 (ver actualización abajo); Robertson cap. 3 es el fundamento del método.
- **Dinámica inversa 2D (cap. 5):** desde cinemática, parámetros
  segmentales y fuerzas externas conocidas se calculan fuerzas y
  momentos netos articulares de distal a proximal. Sin fuerza externa
  medida (plataforma), la FRS estimada desde el COM es el eslabón
  débil y se declara.
- **Momento neto (caps. 5 y 7):** es el efecto neto de todos los
  músculos, ligamentos y contactos sobre la articulación; no es la
  fuerza de un músculo ni prueba qué músculo falló. Interpretarlo
  exige fase del gesto y contexto (cap. 7, Interpretation of Net
  Joint Moments; Sources of Error).
- **Potencia y trabajo (caps. 6 y 7):** potencia articular = momento
  neto por velocidad angular articular; positiva genera, negativa
  absorbe; trabajo es su integral en el tiempo. Usar velocidad del
  segmento en vez de la articular es error de formación, no de redondeo.
- **Impulso (cap. 4):** integral de la fuerza en el tiempo; el neto
  por fase/repetición informa cambio de momento lineal. El acumulado
  bruto creciente no es lectura de rendimiento.
- **Fuentes de error que se declaran:** escala sin calibrar, parámetros
  poblacionales, filtrado, plano no sagital puro, reparto en doble
  apoyo sin dato, carga externa no declarada.

## Vector de fuerza: peso libre vs poleas y ligas

- **Peso libre:** el vector siempre es Y negativa, magnitud = masa × g,
  constante en todo el recorrido. Lo único que el atleta controla es
  la geometría: θ de cada eslabón respecto a la gravedad (ver
  GLOSARIO-CADENA-HML, ángulo respecto a la gravedad). La curva de
  resistencia resultante es senθ: nula alineado, máxima perpendicular.
- **Polea:** la dirección del vector la fija el cable hacia la polea;
  se puede alinear la resistencia con el ángulo donde se quiere el
  momento máximo, cosa imposible con peso libre. Magnitud casi
  constante (placa), dirección elegida por el montaje.
- **Liga:** dirección hacia el anclaje y magnitud creciente con el
  estiramiento; vector y magnitud cambian a la vez. Sin curva
  tensión-elongación declarada, la magnitud es sin dato.
- **Consecuencia para selección de ejercicio:** con peso libre se
  elige postura para crear el θ buscado; con polea/liga se elige
  anclaje para crear el vector buscado. Mismo músculo protagonista
  puede lograrse por geometría del atleta o por geometría del vector,
  y la prescripción debe declarar cuál de las dos se está usando.
- **Error frecuente:** copiar el ángulo de banca o de tronco entre
  peso libre y polea como si fueran equivalentes; el vector cambió,
  el momento por grado ya no es el mismo.

## Actualización 19 Dic 2026 — de Leva verificado, Winter, vector formal

- **de Leva 1996 ya verificado en Drive** (8 pp., 1223-1230, Tabla 4):
  parámetros ajustados a centros articulares desde escaneo gamma en
  vivos jóvenes (100 H / 15 M). Tabla usada en
  `scripts/calcular_cinetica.py` con extremos de Leva y radio sagital;
  corrección: pierna rg 0.302→0.255 (hombre). Sistema completo de
  Leva o sistema Winter/Dempster, nunca híbrido: muslo masa 14.16%
  de Leva vs 10.0% Winter y tronco 43.46% vs 49.7% son definiciones
  distintas de segmento, no error de redondeo (Winter Tabla 4.1 p.86).
- **Dinámica inversa (Winter cap.5):** momento neto = suma de toda la
  actividad muscular, pasivos y cocontracción no separables; reacción
  articular ≠ fuerza hueso-hueso. Método flecha FRS × distancia
  perpendicular subestima sobre todo cadera: prohibido como momento
  completo. FRS sin sensor = estimación desde Σm_i(a_i+g), etiquetada.
- **Potencia/trabajo (Winter cap.6):** P=M·ω articular, ω diferencia
  de segmentos (corregido en código); trabajo positivo y negativo por
  separado; interno vs externo sobre carga.
- **Fricción:** μ_req=|F_paralela|/F_normal es derivación de la
  definición (Winter Ap.B); μ disponible exige medir el par
  superficie-calzado/trineo. Sin medición, sin dato; Winter no da
  valores para sled/suelo.
- **Vector polea/liga formal:** momento = F × brazo perpendicular a
  la línea de acción elegida; en liga magnitud crece con elongación y
  sin curva tensión-elongación es sin dato. Cambiar anclaje cambia el
  ángulo fuerza-eslabón (adaptación HML, no el η de Waldron: ver
  GLOSARIO-CADENA-HML, corrección de cita 21 Dic 2026) y con él su sen.
- **Momento acumulado oficial (Lenin, 21 Dic 2026):** mₙ =
  F·g·Lₙ·senθₙ es contribución del eslabón; el momento articular
  Mⱼ = Σ mₙ de todos los eslabones distales, con signo, dinámica
  inversa distal→proximal. Vector en muñeca: codo m₅, hombro m₄+m₅.
  Ejemplo: 20 kg, brazo vertical L₄=0.31, antebrazo horizontal
  L₅=0.25 → codo y hombro 49.1 N·m en equilibrio. Peso propio de Leva
  capa etiquetada; sin masa, sin dato. Fijación se declara apoyo
  externo (reacción paga, acumulación se corta/reduce; sin reacción
  medida reparto proximal sin dato) o muscular (atleta paga todo).
  Definición completa en GLOSARIO-CADENA-HML.

## Actualización 21 Dic 2026 — Bloque A: Winter completo, de Leva, mano

### Dinámica inversa completa con fuerza en la muñeca/agarre (Winter 4ª ed. cap. 5)

Winter (2009, §5.1, pp. 112-116) resuelve cada segmento con tres
ecuaciones planas, de distal a proximal, conociendo cinemática,
antropometría y la reacción/momento del extremo distal:

1. ΣFx = m·ax,  2. ΣFy = m·ay (con −m·g en y),  3. ΣM_CM = I·α
   (ecs. 5.1-5.3). Primero se despejan las reacciones proximales
   Rxp, Ryp y después el momento neto proximal Mp; el momento no se
   calcula antes que las reacciones.

Aplicación HML al miembro superior con carga: el «extremo distal»
no es libre: entra la fuerza del implemento en el punto de agarre
(L₆, ver GLOSARIO-CADENA-HML) o, si se declara así, en la muñeca.
Orden obligatorio: mano (L₆) → antebrazo (L₅) → brazo (L₄) → tronco.
En cada segmento entran: fuerza distal conocida (reacción anterior
con signo contrario, tercera ley), peso propio del segmento en su CM
(de Leva), m·a del CM e I·α. El momento acumulado estático
Mⱼ = Σmₙ es el caso particular con a = 0, α = 0 y sin peso propio;
fuera de ese caso, Σmₙ solo es la parte gravitatoria/externa y no se
presenta como momento neto completo. Sin aceleraciones filtradas y
declaradas (Winter cap. 3: derivar amplifica ruido), el término
inercial es sin dato y el resultado se etiqueta cuasiestático.
Reacción articular ≠ fuerza hueso-hueso (§5.0.3, pp. 110-112): la
compresión real incluye músculos y ligamentos; la dinámica inversa
da el neto, no el reparto muscular (indeterminación §5.3.1).

τ = JᵀF (Craig cap. 5 §5.10; principio de trabajo virtual Waldron
§14.10) es la forma compacta del caso estático de extremo único y
coincide con Σmₙ para fuerza vertical; no sustituye a las tres
ecuaciones cuando hay inercia, peso propio o lazo cerrado.

### Normalización N·m/kg (Winter 4ª ed.)

Winter divide el momento articular entre la masa corporal para
comparar entre sujetos: unidades N·m/kg, y reporta que eso redujo la
variabilidad entre sujetos ~50% en sus curvas de marcha
(cap. 2, Fig. 2.20, p. 42; ver también cap. 7). Regla HML: todo
momento que se compare entre atletas o contra otra sesión se reporta
en N·m y en N·m/kg (masa corporal medida de esa fecha; sin masa,
N·m/kg = sin dato). Normalizar no borra la carga externa: dos atletas
con igual N·m/kg y distinta carga en la mano no hicieron lo mismo;
se declara F junto al valor normalizado. La calculadora Excel trae
columna N·m/kg en «Escenario libre» desde 21 Dic 2026.

### Peso propio acumulado (de Leva 1996, Tabla 4)

El peso propio no es un término único: cada segmento distal aporta
su peso actuando en su CM, y se acumula igual que la carga externa.
Para la articulación j, en el caso estático sagital:

Mⱼ(peso propio) = Σ_distales m_seg·g·(desplazamiento horizontal
del CM del segmento respecto a j), con signo según la convención
firmada de GLOSARIO-CADENA-HML.

Con la cadena serial y θₙ por eslabón, el desplazamiento del CM de
un segmento respecto a una articulación proximal suma los Δx de los
eslabones intermedios completos más la fracción CM del propio
eslabón (de Leva: CM % desde proximal). Ejemplo de verificación
(antebrazo+mano horizontales hacia anterior, θ=+90°, hombre de
88.3 kg, L₅=0.25 m, L₆ agarre a 0.08 m de la muñeca): masa
antebrazo 1.62% = 1.43 kg con CM a 45.74% de L₅ (0.114 m del codo)
aporta 1.60 N·m; mano 0.61% = 0.54 kg con CM de Leva a 36.24% de la
longitud muñeca-dactilion III, aprox. 0.30 m del codo en este
ejemplo declarado, aporta ~1.59 N·m; peso propio en codo ≈ 3.2 N·m
antes de contar la carga externa. No es despreciable frente a cargas
ligeras y crece hacia proximal (brazo, tronco). En la calculadora
Excel es capa separada y etiquetada («Peso propio de Leva» en
«Escenario libre»): sin masa corporal o sin sexo declarado para la
tabla, sin dato; nunca se suma en silencio a la carga externa.

Límites de la tabla (de Leva 1996, pp. 1223-1224): ajuste de
Zatsiorsky-Seluyanov, escaneo gamma en vivos jóvenes caucásicos
universitarios/de educación física: 100 hombres (media 24 años,
73.0 kg, 1.741 m) y solo 15 mujeres (media 19 años, 61.9 kg,
1.735 m). El n femenino de 15 es el límite más débil: los parámetros
de mujer son medias de una muestra muy pequeña y su error al
generalizar a una atleta concreta es mayor que el masculino; se
declara siempre que se use la columna M. Tampoco es población
mexicana ni atleta HYROX: estimación poblacional, no medición.
Extremos de Tabla 4 (centros articulares y referencias declaradas
por segmento) no se mezclan con extremos Winter/Dempster (Tabla 4.1
de Winter, p. 86): sistema completo de una fuente o de la otra.

### Mano distal en cinética

La mano entra dos veces y no se duplica: (1) como punto de
aplicación de la fuerza externa (L₆ muñeca→agarre, geometría medida
del agarre) y (2) como segmento con masa propia de Leva (H 0.61%,
M 0.56% de la masa corporal; CM H 36.24% / M 34.27% de
muñeca-dactilion III; radio sagital H 28.8% / M 24.4%). Si el agarre
es rígido contra barra/trineo, mano+implemento pueden modelarse como
un solo extremo con fuerza conocida solo si la fuerza se conoce o se
declara supuesta; si no, la fuerza de agarre es sin dato y no se
inventa desde la masa del implemento en movimiento. Fuerza de
prensión (apretar) no es la fuerza neta del implemento: Ávila mide
diámetro de empuñadura, no fuerza de agarre (ver
GLOSARIO-MUSCULO-POSICION-HML).

### Híbrido corregido en panel_mecanismo.m (21 Dic 2026)

`scripts/panel_mecanismo.m` mezclaba masas de Leva hombre con
posiciones de CM tipo Winter/Dempster (brazo 0.436, antebrazo 0.430,
muslo/pierna 0.433, pie 0.429; Winter Tabla 4.1) y omitía las manos
(sumaba 98.78%). Corregido a sistema completo de Leva hombre
(masas y CM de Tabla 4, manos incluidas, suma 100.00%) con la misma
advertencia de extremos: los landmarks de video (hombro/cadera) son
aproximación de los centros articulares de Leva, declarado en el
código. `calcular_cinetica.py` ya era sistema completo de Leva.

## Signo y frente (23 Dic 2026)

- **Qué significa:** en `panel.html` y `calcular_cinetica.py`, + en x es
  siempre hacia el frente del atleta. El frente sale del pie: de talón a
  punta, mediana de todo el video.
- **Por qué importa:** de perfil izquierdo el atleta mira a la izquierda
  de la imagen. Sin esta corrección, la FRS horizontal, los momentos y
  la inclinación salían con el signo contrario según hacia dónde mirara.
- **Cómo se lee:** momento + antihorario, visto con el frente a la
  derecha. Panel y Análisis Vectorial usan **el mismo signo**: tobillo −
  (flexión plantar), rodilla + (extensión), cadera − (extensión) cuando
  el atleta sostiene la carga. Comprobado con la misma postura quieta en
  las dos páginas: menos de 2 N·m de diferencia, que es el peso de la
  mano. (Corrige la frase anterior, que decía que eran opuestos.)
- **Límite:** si no se ve el pie, el signo no es confiable y se avisa.
- **Carga externa:** se declara en kg en el Panel, y si va apoyada en
  hombros o en manos. Se mueve con ese punto, no con el tronco.

### Detección del apoyo en el video (23 Dic 2026)

El apoyo es el punto que no se mueve: se busca el rato más largo en que la
muñeca o el tobillo se queda dentro de 0.3 tibias. En dips y dominada se
quita además el rato con los pies en la base. Umbrales: Decisión HML,
probados con un video real (bar dips) y con los demás movimientos simulados.
