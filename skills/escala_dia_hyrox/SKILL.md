# Skill: escala_dia_hyrox

> Tablas/valores en esta skill: resumen operativo derivado de `GLOSARIO-ESCALA-DIA.md` (dueño único). Si difieren, manda el glosario y se corrige esta skill.

Calcular la escala del día 0–100 de Fitness Lab HYROX desde los datos
del check-in del atleta, sin inventar datos, y reportar su zona
(verde / amarillo / rojo) con el ajuste que le corresponde.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-ESCALA-DIA.md`.
Glosarios relacionados: `GLOSARIO-CHECKIN.md` (de dónde salen los
datos), `GLOSARIO-METRICAS-RELOJ.md` (lado objetivo),
`GLOSARIO-INTENSIDAD.md` (la intensidad prescrita no cambia con la
escala).

## Qué es la escala del día

Un solo número 0–100 por día y por atleta, suma ponderada de seis
componentes del check-in de hoy, con pesos fijos. Decide el ajuste del
día (sesión completa / con ajuste / no-go), no la intensidad prescrita.

## Fórmula (pesos fijos, suman 100)

```
Escala = 0,30 × Readiness + 0,20 × Sueño score + 0,20 × Body Battery
       + 0,10 × Horas de sueño (0–100) + 0,10 × (Energía × 10)
       + 0,10 × ((10 − Dolor) × 10)
```

- Readiness, sueño score y Body Battery: valores del reloj, 0–100, tal
  cual.
- Horas de sueño (percibidas por el atleta): 8 o más → 100; 7–7,9 →
  85; 6–6,9 → 65; 5–5,9 → 40; menos de 5 → 15.
- Energía (0–10) → × 10. Dolor (0–10) → (10 − dolor) × 10.
- La motivación no puntúa. La FC en reposo, la HRV y la carga aguda 7d
  tampoco puntúan, pero se miran al decidir el ajuste.

## Semáforo

- **70–100 verde**: sesión completa, programa tal cual.
- **40–69 amarillo**: entrenar con ajuste (recortar volumen antes que
  intensidad del principal).
- **0–39 rojo**: bajar carga / no-go (solo movilidad suave /
  recuperación si el entrenador lo autoriza).

## Procedimiento

1. Leer el check-in del día: los seis componentes (Readiness, sueño
   score, Body Battery, horas de sueño percibidas, energía, dolor) con
   su fecha. Anotar cuáles vienen y cuáles quedan "sin dato".
2. Revisar señales duras primero. Cualquiera manda a zona roja aunque
   la puntuación salga en amarillo o en verde:
   - Dolor agudo (8–10) o dolor que impide moverse o entrenar la zona.
   - Fiebre o síntomas claros de enfermedad.
   - Lesión nueva o dolor de la sesión anterior que no bajó.
   - Sueño menor de 4 horas.
   - Readiness menor de 30 o Body Battery menor de 25 al despertar.
   Si hay señal dura: zona **roja** por señal dura, no por número.
   Anotarla y reportarla al entrenador.
3. Si no hay señal dura, calcular la escala con la fórmula. Redondear al
   entero más cercano. Guardar la escala junto con sus seis componentes,
   para que se pueda revisar qué la bajó o la subió.
4. Si falta un componente, no inventarlo: calcular solo con los
   presentes, reponderando sus pesos proporcionalmente para que sumen
   100, y anotar qué componente faltó. Si no hay datos suficientes
   (faltan los tres componentes del reloj y no hay ningún dato
   subjetivo, o no hay check-in en absoluto), la escala queda
   **"sin dato"**: no se calcula, no se estima, no se copia la del día
   anterior.
5. Asignar la zona por la escala (o por la señal dura, si la hubo) y el
   ajuste que le corresponde. En el borde (68–72), decidir con el
   entrenador mirando qué componente bajó la escala, no solo con el
   número.
6. Mirar lo que no puntúa pero ajusta: FC en reposo claramente por
   encima de la base del atleta, o carga aguda 7d fuera de rango,
   refuerzan un recorte aunque la escala no sea roja. Reportarlo.
7. Reportar al entrenador: escala (o "sin dato"), zona, ajuste, los seis
   componentes, qué faltó si faltó algo, y la discrepancia reloj–
   sensación si la hubo. Corto y con los números a la vista.

## Ejemplos

- **Readiness 82, sueño score 78, Body Battery 80, 7,5 h, energía 8,
  dolor 0** (ejemplo genérico): 0,30×82 + 0,20×78 + 0,20×80 + 0,10×85
  + 0,10×80 + 0,10×100 = 24,6 + 15,6 + 16 + 8,5 + 8 + 10 = **83,
  verde**. Sesión completa.
- **Readiness 52, sueño score 55, Body Battery 48, 5,5 h, energía 4,
  dolor 2** (ejemplo genérico): 15,6 + 11 + 9,6 + 4 + 4 + 8 = **52,
  amarillo**. Entrenar con ajuste: recortar volumen.
- **Readiness 35, sueño score 40, Body Battery 30, 5 h, energía 3,
  dolor 3** (ejemplo genérico): 10,5 + 8 + 6 + 4 + 3 + 7 = **39, rojo**.
  Bajar carga / no-go.
- **Escala 74 pero dolor 9 en el hombro** (ejemplo genérico): la señal
  dura manda por encima del número → **rojo por señal dura**, aunque la
  puntuación sea verde.
- **Sin sueño score, resto presente** (ejemplo genérico): se calcula
  con los cinco componentes restantes, reponderando sus pesos
  proporcionalmente, y se anota "sin sueño score".
- **Sin check-in** (ejemplo genérico): no hay datos suficientes → escala
  **"sin dato"**. No se calcula ni se copia la del día anterior. La
  sesión se decide sin escala y se anota.

## Lo que no se hace

- No inventar un componente que falta, ni estimar la escala a ojo o por
  sensación.
- No copiar la escala del día anterior.
- No cambiar los pesos de la fórmula por atleta, por fase ni por día.
- No meter la motivación en la fórmula ni usarla para subir la escala.
- No promediar las horas de sueño del reloj con las percibidas: para el
  componente se usa la percibida y se reporta la diferencia si la hay.
- No dejar que una escala verde tape una señal dura: la señal dura manda
  a rojo aunque el número sea verde.
- No cambiar la intensidad prescrita del bloque por la escala: la escala
  aporta la señal objetiva; el ajuste final (completa / recortada / no se hace) lo decide solo el check-in, no la intensidad
  deseada.
