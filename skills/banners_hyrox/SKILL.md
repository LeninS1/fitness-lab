# Skill: banners_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-BANNERS.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Elegir qué banner lleva cada bloque de entrenamiento Fitness Lab
HYROX, según la naturaleza del bloque, sin inventar datos.

Fuente de verdad: `GLOSARIO-BANNERS.md`.
Glosarios relacionados: `GLOSARIO-INTENSIDAD.md` (banner RPE),
`GLOSARIO-CRONOGRAMA.md` (orden y naturaleza de cada bloque).

## Qué es un banner

Una etiqueta corta arriba del bloque, de una línea, que dice de qué
va ese bloque de un vistazo. Un banner por bloque, no uno por día.
Todos los banners comparten la misma estructura (tipo, valor,
etiqueta, fuente, bloques que lo llevan). Ningún banner nuevo se
inventa fuera de esa estructura.

## Registro de banners (hoy)

Hay cinco tipos activos: **RPE**, **Técnica** (azul, solo bloques
Skill, activo 9 Dic 2026), **Movilidad** (azul, solo bloques
Movilidad, activo 9 Dic 2026), **Base Aeróbica** (azul más claro,
solo el bloque Base Aeróbica, activo 9 Dic 2026) y **Opcional**
(morado, bloques marcados «Opcional» en Sheets, activo 14 Dic 2026).

## Procedimiento

1. Leer el bloque: título, tipo (principal, accesorios, workout,
   movilidad, calentamiento), volumen, objetivo, indicaciones.
2. Decidir qué tipos de banner le corresponden, en este orden:
   - **RPE**: lo llevan los bloques de esfuerzo prescrito (principal,
     accesorios, workout, carrera). No lo llevan la movilidad suave
     ni el calentamiento genérico, salvo que traigan intensidad
     prescrita explícita. Su valor se razona con la skill
     `intensidad_hyrox` (keywords, rangos 1–3 / 4–6 / 7–8 / 9–10).
     Se muestra como "RPE N de 10".
   - **Técnica**: lo llevan solo los bloques Skill, que privilegian
     la técnica (ver skill `bloques_hyrox`). Se muestra como
     «Técnica» en azul, junto al banner RPE cuando el Skill trae
     intensidad prescrita. Ningún otro bloque lo lleva.
   - **Movilidad**: lo llevan solo los bloques Movilidad. Se muestra
     como «Movilidad» en azul (`--blue`), junto al banner RPE cuando
     el bloque trae intensidad prescrita. Ningún otro bloque lo lleva.
     Ejemplo: Knee Push Ups 4x6 (5X1X) @Sobre Paralelas/KB, Temo,
     jueves 10 Dic 2026.
   - **Base Aeróbica**: lo lleva solo el bloque Base Aeróbica. Se
     muestra como «Base Aeróbica» en azul, pero más claro que el de
     Movilidad (fondo #bfdbfe, texto #1e3a8a). Ejemplo: 20 min Bike
     Erg @Zona 2, Temo, jueves 10 Dic 2026.
   - **Opcional**: lo llevan solo los bloques marcados «Opcional»
     en Sheets, con piso de readiness prescrito en el prefijo del
     segmento (`Base Aeróbica Opcional (readiness superior a 70): …`,
     `Skill Opcional (readiness superior a 60): …`). Se muestra
     como «Opcional» en morado (#9333ea), mismo tamaño que el RPE,
     junto a los demás banners a la izquierda, uno por tarjeta sin
     duplicar con nombre ni foco. En la tarjeta va solo la
     instrucción esencial: «Este bloque únicamente se hará si el
     readiness del día es superior a N.» Pisos Bloque 1 Lenin:
     base aeróbica/Z2 superior a 70, skill técnico baja fatiga
     superior a 60; el piso lo prescribe Sheets, no se inventa.
3. Si un bloque no tiene dato para un tipo de banner, ese bloque queda
   sin ese banner y se reporta "sin dato". No se inventa el valor, no
   se hereda el banner de otro bloque del día, no se promedia.
4. Un bloque lleva, como mucho, un banner de cada tipo activo. Un bloque Skill lleva el banner Técnica y, si trae intensidad
   prescrita, también el RPE. Nunca se mezclan dos tipos en una
   sola etiqueta.
5. **Los banners van juntos (corrección Lenin, 9 Dic 2026):** todos
   los banners de una tarjeta van en un solo grupo
   (`.excard-banners`), a la izquierda, en fila, en el orden RPE,
   Técnica, Movilidad, Base Aeróbica, Opcional. Ningún banner va alineado a
   la derecha, y la píldora de foco va justo después del grupo,
   también a la izquierda. No usar `margin-left:auto` en ningún
   banner ni en la píldora de foco.
6. **Sin duplicados y mismo tamaño (corrección Lenin, 14 Dic
   2026):** un banner por tipo por tarjeta, nunca duplicado. La
   píldora de foco no es un banner: si el foco es solo el tipo del
   bloque («Movilidad», «Skill», «Base Aeróbica», «Workout»,
   «Principal», «Accesorio», «Potencia», «Superset», «Opcional»), no se pinta,
   porque duplicaba el banner de ese tipo (dos banners de
   Movilidad, 14 Dic 2026). Solo foco muscular real. Todos los
   banners mismo tamaño: altura 22 px, padding 2px 7px, etiqueta
   10.5px; el RPE es la referencia, Movilidad azul, Base Aeróbica
   azul claro, Técnica azul, Opcional morado, ninguno de otro tamaño.
7. El banner no cambia con el check-in ni con el score del atleta:
   lo prescrito es lo prescrito; lo hecho se registra aparte (ver
   skill `finalizar_entrenamiento_hyrox`).

## Cómo añadir un banner nuevo (para después)

Cuando Lenin priorice un tipo nuevo (por ejemplo, un banner de
objetivo de bloque), se hace
en este orden, sin saltarse pasos:

1. Definir su entrada en `GLOSARIO-BANNERS.md`: qué dice, qué
   bloques lo llevan, de dónde sale su valor.
2. Definir su skill propia (o ampliar esta) con sus keywords y
   reglas, como `intensidad_hyrox` lo hace para el RPE.
3. Probarla con ejemplos reales de bloques antes de ponerla en la
   app. Sin ejemplos, no se publica.
4. Solo entonces se pinta en la app.

## Ejemplos

- **Chest Fly 3x12** (accesorio, ejemplo de diciembre 2026): lleva
  banner RPE. Intensidad razonada 6. Banner: "RPE 6 de 10". No lleva
  banner de técnica (pendiente).
- **Bench Press 3x6** (principal): lleva banner RPE. Intensidad
  razonada 7. Banner: "RPE 7 de 10".
- **EMOM 20 min, Power Clean max reps** (workout, Temo): lleva
  banner RPE. Una prueba es máxima intensidad: 10/10. Banner:
  "RPE 10 de 10".
- **Movilidad 10-15 min** (domingo): lleva banner RPE 2 si trae
  intensidad prescrita explícita; si no la trae, queda sin banner y
  se reporta "sin dato". No lleva banner de técnica.
- **Bloque sin keywords de intensidad** (ejemplo genérico): queda sin
  banner RPE. No se inventa, no se hereda el del bloque anterior.

## Lo que no se hace

- No inventar el contenido del banner de técnica ni asignarlo antes
  de que Lenin lo priorice y se defina.
- No cambiar el banner RPE actual: sigue como está, "RPE N de 10",
  razonado por `intensidad_hyrox`.
- No inventar un banner si el bloque no trae dato para ese tipo.
- No heredar el banner de un bloque a otro del mismo día.
- No mezclar dos tipos de banner en una sola etiqueta.
- No duplicar un banner con la píldora de foco genérica del bloque.
- No dar a un banner otro tamaño que el del RPE.
- No cambiar el banner por el check-in ni por el score del atleta.
