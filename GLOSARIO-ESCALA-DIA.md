# Glosario — Escala del día (Fitness Lab HYROX)

Variable **Escala del día**: puntuación 0–100 del estado del atleta
para entrenar hoy. Un solo número por día y por atleta. No es RPE, no es
intensidad, no es la nota de la sesión.
Es la lectura combinada del check-in de hoy, en un solo número, para
decidir el ajuste del día de un vistazo.

## Qué significa

La escala del día responde: **¿qué tan listo está el atleta hoy, del 0
al 100?** 100 es el mejor día posible (descansado, cargado, sin dolor);
0 es el peor (agotado, sin dormir, con dolor). Es una síntesis, no una
medición nueva: se calcula solo desde los datos del check-in de hoy
(ver `GLOSARIO-CHECKIN.md`), no se estima a ojo ni se pone por sensación.

La escala no prescribe la sesión: la sesión ya está prescrita en el
programa, con su intensidad por bloque. La escala decide el **ajuste**:
sesión completa, sesión con ajuste, o no se entrena.

## Importancia

- **Decide de un vistazo**: un número y un color (verde / amarillo /
  rojo) bastan para saber si el día va completo, recortado o no va.
- **Hace comparable el día a día**: la misma fórmula todos los días, con
  los mismos pesos. Un 62 de hoy se compara con un 62 de la semana
  pasada; dos escalas con fórmulas distintas no se comparan.
- **Obliga a mirar los dos lados**: la fórmula mezcla dato del reloj y
  dato del atleta. Ningún lado solo define el día.
- **Frena a tiempo**: la zona roja existe para no entrenar fuerte un día
  que no lo aguanta. La escala es el freno, no un trámite.

## Cómo se conforma: puntuación ponderada

La escala es una suma ponderada de seis componentes, todos en escala
0–100. Los pesos suman 100. Son fijos: no cambian por atleta, por fase
ni por día.

| Componente | Fuente | Peso | Cómo se lleva a 0–100 |
|---|---|---|---|
| Readiness | Reloj | 30 | El valor del reloj, 0–100, tal cual. |
| Sueño score | Reloj | 20 | El score del reloj, 0–100, tal cual. |
| Body Battery | Reloj | 20 | El valor del reloj al despertar, 0–100, tal cual. |
| Horas de sueño | Atleta (percibidas) | 10 | Según la tabla de horas de abajo. |
| Energía | Atleta (0–10) | 10 | Energía × 10. |
| Dolor invertido | Atleta (0–10) | 10 | (10 − dolor) × 10. Sin dolor = 100; dolor máximo = 0. |

Fórmula:

```
Escala = 0,30 × Readiness + 0,20 × Sueño score + 0,20 × Body Battery
       + 0,10 × Horas de sueño (0–100) + 0,10 × (Energía × 10)
       + 0,10 × ((10 − Dolor) × 10)
```

### Tabla de horas de sueño (percibidas, a 0–100)

| Horas dormidas | Puntos |
|---|---|
| 8 o más | 100 |
| 7 a 7,9 | 85 |
| 6 a 6,9 | 65 |
| 5 a 5,9 | 40 |
| Menos de 5 | 15 |

Las horas son las percibidas por el atleta en el check-in. Si además
hay horas medidas por el reloj y difieren, se usa la percibida para este
componente y se reporta la diferencia; no se promedian las dos.

### Qué no entra en la fórmula

- **Motivación**: se registra en el check-in y se reporta, pero no
  puntúa. Las ganas no son capacidad: un atleta muy motivado con el
  cuerpo en rojo sigue en rojo.
- **FC en reposo, HRV, carga aguda 7d**: no puntúan en la fórmula, pero
  se miran al decidir el ajuste. Una FC en reposo claramente por encima
  de la base del atleta, o una carga aguda fuera de rango, refuerza un
  recorte aunque la escala no sea roja.
- **VO2máx**: no forma parte del check-in diario ni de la escala.

## Semáforo y su ajuste

| Zona | Escala | Color | Ajuste del día |
|---|---|---|---|
| Verde | 70–100 | Verde | **Sesión completa**: el programa se hace tal cual está prescrito, con su intensidad por bloque. |
| Amarillo | 40–69 | Amarillo | **Entrenar con ajuste**: se entrena, pero recortado. Recortar volumen antes que intensidad del principal: quitar series o rondas, acortar el workout, bajar la distancia de carrera. |
| Rojo | 0–39 | Rojo | **Bajar carga / no-go**: no se hace la sesión prescrita. Solo movilidad suave / recuperación si el entrenador lo autoriza. |

- La escala es por día, no por bloque. Un día tiene una sola escala,
  aunque tenga bloques de distinta intensidad.
- La intensidad prescrita del bloque no cambia con la escala. Lo que
  cambia es si la sesión se hace completa, recortada o no se hace.
- Un 69 y un 70 están a un punto, pero caen en zonas distintas. En el
  borde (68–72), el entrenador decide con el contraste del check-in
  (qué componente bajó la escala), no solo con el número.

## Señales duras: a zona roja aunque la escala diga otra cosa

Una señal dura manda el día a zona roja **aunque la puntuación
ponderada salga en amarillo o en verde**. La señal dura manda por encima
del número; no se promedia con él.

- Dolor agudo (8–10) o dolor que impide moverse o entrenar la zona.
- Fiebre o síntomas claros de enfermedad.
- Lesión nueva o dolor que apareció en la sesión anterior y no bajó.
- Sueño menor de 4 horas.
- Readiness menor de 30 o Body Battery menor de 25 al despertar.

Ejemplo de la regla: un día puede dar escala 74 (verde) con un dolor 9
en el hombro; la señal dura lo manda a rojo igualmente. El número no
cubre el dolor.

## Datos que faltan: sin dato

- Si falta un componente, no se inventa: se calcula la escala solo con
  los componentes presentes, reponderando sus pesos proporcionalmente
  para que sumen 100, y se anota qué componente faltó. Ejemplo: sin
  sueño score, los cinco componentes restantes se reponderan y se anota
  "sin sueño score".
- Si no hay datos suficientes para calcular (faltan los tres componentes
  del reloj — Readiness, sueño score y Body Battery — y no hay ningún
  dato subjetivo, o no hay check-in en absoluto), la escala queda
  **"sin dato"**. No se calcula, no se estima, no se copia la escala del
  día anterior.
- "Sin dato" no es verde ni amarillo ni rojo: es ausencia de escala. La
  sesión de ese día se decide sin escala (programa tal cual, salvo señal
  visible del entrenador) y se anota que no hubo escala.

## Reglas generales

- Una escala por día y por atleta, calculada desde el check-in de ese
  día, antes de entrenar.
- Pesos fijos, siempre los mismos. Si la fórmula cambia alguna vez, se
  anota la fecha del cambio: las escalas de antes y después del cambio no
  se comparan directamente.
- La escala se redondea al entero más cercano. Se guarda junto con sus
  seis componentes, para que se pueda revisar qué la bajó o la subió.
- Frontera (18 Dic 2026): la escala calcula la señal objetiva 0-100 y su zona; NO decide sola el ajuste final. El único dueño del ajuste del día (completa / recortada / no se hace) es el check-in (`GLOSARIO-CHECKIN.md`), que integra esta señal con el lado subjetivo y las señales duras. La intensidad prescrita y el programa no cambian.
- La discrepancia entre el reloj y la sensación no se borra con la
  escala: si Readiness y energía discrepan mucho, se reporta, aunque la
  escala ya combine los dos lados.
