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

## Banner RPE (el único activo)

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

## Reglas generales

- Un bloque lleva, como mucho, un banner de cada tipo, y solo los
  tipos activos. Hoy, como mucho un banner: el RPE.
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
