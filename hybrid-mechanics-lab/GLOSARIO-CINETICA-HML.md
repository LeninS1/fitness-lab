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
