# Glosario de cinética HML

La cinemática dice cómo se mueve. La cinética dice qué fuerzas y
momentos producen ese movimiento. Esta capa se agregó el 14 Dic 2026
por decisión de Lenin; antes era fase posterior al MVP.

## Regla de honestidad cinética

Un video no mide fuerzas. Sin plataforma de fuerza, la cinética HML
es **estimación por dinámica inversa** con supuestos declarados:

1. Masa y estatura del atleta, medidas, nunca supuestas.
2. Parámetros inerciales por segmento de tabla antropométrica
   poblacional (de Leva, 1996, ajuste de Zatsiorsky; tabla por
   verificar contra el PDF en BIBLIOGRAFÍA antes de citarla como
   fuente cerrada). Son medias poblacionales: estiman, no miden.
3. Escala metros/píxel desde una referencia conocida en el plano del
   movimiento. Sin escala, no hay cinética en newtons: sin dato.
4. Fuerzas externas conocidas cuando existan: carga del trineo,
   mancuerna, kettlebell. Sin carga declarada, se asume cero y se dice.
5. La fuerza de reacción del suelo se estima desde la aceleración
   del centro de masa total: F = m·(a + g). Es estimación global,
   no medición por pie. En doble apoyo no se reparte entre pies
   sin dato: se declara sin dato el reparto.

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
  propio atleta. La tabla de de Leva 1996 sigue sin verificarse en
  Drive (el PDF chico de 16 Dic 2026 no era de Leva); mientras tanto
  la referencia verificada es Robertson cap. 3.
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
  ángulo fuerza-eslabón y con él sen de transmisión (Waldron §3.3).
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
