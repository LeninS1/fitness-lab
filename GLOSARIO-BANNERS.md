# Glosario — Banners (Fitness Lab HYROX)

Variable **Banner**: la etiqueta corta que va arriba de un bloque de
entrenamiento y dice, de un vistazo, de qué va ese bloque. Un banner
por bloque, no uno por día: un mismo día puede tener bloques con
banners distintos (principal, accesorios, workout).

## Qué significa

El banner responde una sola pregunta: **¿qué tipo de información
necesita el atleta ver de este bloque antes de hacerlo?** No es el
título del bloque, no es el objetivo, no es el score. Es una etiqueta
corta, de una línea, que se lee sin abrir el bloque.

## Estructura común a todos los banners

Todos los banners, los que existen y los futuros, comparten esta
estructura. Ningún banner nuevo se inventa fuera de ella.

| Campo | Qué es |
|---|---|
| Tipo | El tipo de banner (por ejemplo, RPE). Un solo tipo por banner. |
| Valor | El dato del banner (por ejemplo, "6 de 10"). Corto, sin texto largo. |
| Etiqueta | La palabra que nombra el tipo (por ejemplo, "RPE"). |
| Fuente | De dónde sale el valor: lo prescrito en Sheets, lo razonado por una skill, o lo medido. Nunca inventado. |
| Bloques que lo llevan | Qué bloques lo llevan y cuáles no. |

## Registro de banners

| Tipo | Estado | Qué dice | Fuente |
|---|---|---|---|
| RPE | Activo, es el único que existe hoy | "RPE N de 10" (por ejemplo, "RPE 6 de 10") | Intensidad prescrita del bloque (ver `GLOSARIO-INTENSIDAD.md`) |
| Técnica | Activo (9 Dic 2026) | "Técnica" en azul | Bloque Skill, por su naturaleza técnica (ver `GLOSARIO-BLOQUES.md`) |
| Movilidad | Activo (9 Dic 2026) | "Movilidad" en azul | Bloque Movilidad (ver `GLOSARIO-BLOQUES.md`) |
| Base Aeróbica | Activo (9 Dic 2026) | "Base Aeróbica" en azul, más claro que Movilidad | Bloque Base Aeróbica (ver `GLOSARIO-BLOQUES.md`) |
| Opcional | Activo (14 Dic 2026) | "Opcional" en morado | Bloque marcado «Opcional» en Sheets, con piso de readiness prescrito |

## Banner RPE (activo)

Frontera: BANNERS es dueño de la presentación del banner; los rangos de RPE por bloque los define `GLOSARIO-INTENSIDAD.md`. Aquí no se copian rangos.

- Es el banner de intensidad: dice a qué intensidad deseada se
  prescribe el bloque, en escala 1–10.
- Se muestra como "RPE N de 10", con N el número del bloque.
- Su lógica es la de intensidad (`GLOSARIO-INTENSIDAD.md` y skill
  `intensidad_hyrox`): por bloque, por keywords, con rangos
  1–3 baja, 4–6 media, 7–8 alta, 9–10 muy alta.
- Si el bloque no trae keywords, no se inventa intensidad: el bloque
  queda sin banner RPE y se reporta "sin dato".
- La intensidad prescrita no cambia con el check-in del atleta; el
  check-in decide el ajuste del día, no la intensidad.
- Un workout es una prueba y una prueba es máxima intensidad: 10/10
  full, no 9/10. Los accesorios van un poco más intensos que antes
  (5–7, en app 6 para un accesorio típico como Chest Fly 3x12).
- El banner RPE no se toca en esta entrega: sigue como está, solo se
  registra aquí como primer banner del glosario interno.

## Banner Técnica (activo, 9 Dic 2026)

- Tipo activo para los bloques Skill, que privilegian la técnica:
  dice «Técnica», en azul, junto al banner RPE cuando el Skill
  trae intensidad prescrita.
- Solo lo llevan los bloques Skill. Ningún otro bloque lo lleva.
- Su lógica es la de bloques (`GLOSARIO-BLOQUES.md` y skill
  `bloques_hyrox`): en Skill se practica la ejecución, por eso el
  banner marca técnica y el bloque siempre lleva instrucciones
  debajo del nombre, en viñetas cortas, con tempo, posición y
  control.
- Ejemplo: Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB, Temo,
  jueves 10 Dic 2026.

## Banner Movilidad (activo, 9 Dic 2026)

- Tipo activo para los bloques Movilidad: dice «Movilidad», en azul
  (`--blue`, #3b82f6, fondo azul con texto blanco), junto al banner
  RPE cuando el bloque trae intensidad prescrita.
- Solo lo llevan los bloques Movilidad. Ningún otro bloque lo lleva.
- Ejemplo: Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB, Temo,
  jueves 10 Dic 2026 (bloque Movilidad al inicio, antes del
  principal).

## Banner Base Aeróbica (activo, 9 Dic 2026)

- Tipo activo para el bloque Base Aeróbica: dice «Base Aeróbica»,
  en azul pero más claro que el de Movilidad (fondo #bfdbfe, texto
  azul oscuro #1e3a8a, borde #93c5fd).
- Solo lo lleva el bloque Base Aeróbica. Ningún otro bloque lo lleva.
- Ejemplo: 20 min Bike Erg @Zona 2, Temo, jueves 10 Dic 2026,
  después de la prueba.

## Banner Opcional (activo, 14 Dic 2026, Lenin)

- Tipo activo para bloques que solo se hacen si el readiness del
  día supera el piso prescrito: dice «Opcional», en morado
  (fondo #9333ea, borde #a855f7, texto blanco), distinto de
  Movilidad/Técnica azul, Base Aeróbica azul claro y RPE. Mismo
  estilo y mismo tamaño estandarizado que los demás banners
  (altura 22 px, padding 2px 7px, etiqueta 10.5px), juntos a la
  izquierda, un banner por tipo por tarjeta, sin duplicados.
- En Sheets se marca en el prefijo del segmento del Volumen, con
  el piso: `Base Aeróbica Opcional (readiness superior a 70): …`,
  `Skill Opcional (readiness superior a 60): …`,
  `Carrera Opcional (readiness superior a 70): Z2 corta …`. La app
  consume la marca, pinta el banner y deja en la tarjeta solo la
  instrucción esencial: «Este bloque únicamente se hará si el
  readiness del día es superior a N.» Sin lógica interna en la app.
- Pisos de referencia Bloque 1 Lenin: base aeróbica/Z2 opcional
  superior a 70; skill técnico de baja fatiga superior a 60. El
  piso lo prescribe Sheets, nunca lo inventa la app.
- Cambio del 25 Dic 2026: el piso es referencia, no ley. Contraste
  decide el opcional por lo que cuesta el bloque y cómo llega el
  atleta: la Z2 corta y suave cabe aunque el readiness sea bajo; el
  skill se quita si la recuperación viene mal. Si la hoja y la app
  difieren, la app lo dice. Ver `GLOSARIO-CONTRASTE.md`.
- Ejemplos: viernes base aeróbica opcional, martes skill opcional,
  domingo Z2 corta opcional (Semana 1 Bloque 1, 14–20 Dic 2026).

## Los banners van juntos (corrección Lenin, 9 Dic 2026)

- Todos los banners de una tarjeta van juntos, en un solo grupo
  (`.excard-banners`), a la izquierda, en fila: RPE, Técnica,
  Movilidad, Base Aeróbica, Opcional, en ese orden. Ningún banner va alineado
  a la derecha, y la píldora de foco va justo después del grupo,
  también a la izquierda.
- Antes, la píldora de foco (`.ex-focus`) y el banner de objetivo
  (`.objetivo-banner`) usaban `margin-left:auto` y se iban a la
  derecha, separando el grupo. Eso quedó quitado.

## Sin duplicados y mismo tamaño (corrección Lenin, 14 Dic 2026)

- **Un banner por tipo por tarjeta, nunca duplicado.** La píldora de
  foco (`.ex-focus`) no es un banner: si el foco es solo el tipo del
  bloque («Movilidad», «Skill», «Base Aeróbica», «Workout»,
  «Principal», «Accesorio», «Potencia», «Superset», «Opcional»), no se pinta,
  porque duplicaba el banner de ese tipo (dos banners de Movilidad
  en la misma tarjeta, 14 Dic 2026). Solo se pinta foco muscular
  real (pectoral, core, romboides…).
- **Todos los banners comparten el mismo tamaño:** misma altura
  (22 px, `min-height` con `box-sizing:border-box`), mismo padding
  (2px 7px) y misma tipografía de etiqueta (10.5px, 800,
  mayúsculas). El banner de RPE es la referencia de tamaño;
  Movilidad se queda azul, Base Aeróbica azul claro, Técnica azul y Opcional morado,
  pero ninguno más alto ni más bajo que el RPE. La píldora de foco
  y el banner de Objetivo usan el mismo tamaño.

## Reglas generales

- Un bloque lleva, como mucho, un banner de cada tipo, y solo los
  tipos activos.
- Un banner nunca mezcla dos tipos ("RPE y técnica" en una sola
  etiqueta no existe).
- Un banner nunca inventa su valor: si no hay dato, el bloque queda
  sin ese banner y se reporta "sin dato".
- Un banner nunca cambia por el check-in ni por el score del atleta:
  lo prescrito es lo prescrito; lo hecho se registra aparte (ver
  `GLOSARIO-FINALIZAR-ENTRENAMIENTO.md`).
- El banner es corto: una etiqueta y un valor, sin explicaciones, sin
  razones internas, sin texto de ejemplo. En la app solo va lo
  esencial para entrenar.
