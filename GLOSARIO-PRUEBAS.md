# Glosario — Pruebas (Fitness Lab)

Las **Pruebas** viven fuera de los glosarios de movimientos: una
prueba no se instruye en 5 niveles, se **protocoliza**. Aquí vive cómo
se mide; la técnica del movimiento vive en su familia. Estándar
general e índice: `GLOSARIO-MOVIMIENTOS.md`. El objetivo del bloque
que declara una medición es `test` (ver `GLOSARIO-OBJETIVO-SESION.md`,
«Estándar y control por objetivo»): test = medir, con protocolo y
estándar estricto.

## Molde de protocolo

```markdown
## <Nombre de la prueba>

- **Qué mide:** <cualidad y para qué se usa el dato>
- **Movimiento:** <referencia a la entrada de su familia, si aplica>
- **Preparación:** <calentamiento, condiciones, equipo y ajustes>
- **Ejecución:** <protocolo paso a paso>
- **Estándar:** <qué cuenta como intento válido; rep válida intrínseca>
- **Score que se registra:** <valor y dónde va: hoja Scores del atleta>
- **Objetivo del bloque:** `test` (o `técnica`/`movilidad` si mide rango)
```

Reglas:

- **Sin duplicar técnica.** Si la prueba usa un movimiento con
  entrada propia (Row, SkiErg), el protocolo la referencia; la
  técnica se corrige en un solo lugar. Mismo ergómetro, enfoque
  distinto: entrenar no es medir, aunque parezcan iguales.
- **Un esfuerzo, sin descanso de bloque.** La prueba entra como
  estructura Workout con contorno rojo, RPE 10/10 y sin stat de
  descanso (ver `GLOSARIO-BLOQUES.md` e `GLOSARIO-INTENSIDAD.md`),
  salvo medición de rango, que no es esfuerzo máximo.
- **Medir rango no es `test`.** Una prueba de rango (tobillo
  knee-to-wall) es medición de control: su objetivo es `técnica` o
  `movilidad`, intensidad baja, y su estándar es el rango. No se
  mezcla con los tests de rendimiento.
- El score va a la hoja **Scores** del atleta. Vacío = sin dato,
  nunca cero.

## Protocolos asignados (mapa 12 Dic 2026)

De los 46 oficiales salen del glosario de movimientos (3): Test 1 km
carrera, Test tobillo knee-to-wall, Prueba 1 Km Run @Corredora
mecánica.

Protocolos que referencian movimiento HYROX (2): Row 1,000 m y SkiErg
(500 m y 1,000 m) como test; el movimiento vive en
`GLOSARIO-MOVIMIENTOS-HYROX.md`.

## Estado

Archivo creado el 12 Dic 2026 con introducción y molde. Los
protocolos se escriben en la reestructuración (Fase 4) y entran tras
la revisión de Lenin; mientras tanto las entradas actuales viven en
`GLOSARIO-MOVIMIENTOS.md`.
