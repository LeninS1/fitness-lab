# Skill: checkin_hyrox

> Frontera: esta skill es la única dueña del ajuste final del día; escala_dia aporta la señal objetiva y entreno presenta Garmin sin ponderar.

Razonar el ajuste del día de entrenamiento Fitness Lab HYROX a partir
del check-in del atleta, contrastando el dato objetivo del reloj con el
dato subjetivo del atleta, sin inventar datos.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-CHECKIN.md`.
Glosarios relacionados: `GLOSARIO-METRICAS-RELOJ.md` (lado objetivo),
`GLOSARIO-ESCALA-DIA.md` (puntuación 0–100 del día),
`GLOSARIO-INTENSIDAD.md` (la intensidad prescrita no cambia con el
check-in).

## Qué es el check-in

Un registro por día y por atleta, hecho antes de entrenar, con dos lados
que no se mezclan: objetivo (reloj, solo lectura, el atleta no lo edita)
y subjetivo (atleta: horas de sueño percibidas, energía 0–10, dolor /
molestia 0–10, motivación 0–10, observaciones). El check-in decide el
**ajuste** del día, no la intensidad prescrita.

Formato: todos los campos del check-in son tarjetas compactas, en la
misma rejilla de 4 columnas y con el mismo estilo que «Métricas del
día» y el perfil (misma tarjeta, color por valor, barra inferior con la
longitud del valor en su escala, símbolo propio centrado a la derecha).
Los campos subjetivos siguen siendo editables en la tarjeta misma;
observaciones sigue a lo ancho, en tarjeta compacta. No se elimina
ninguna métrica ni campo.

## Procedimiento

1. Leer el check-in del día: fecha, lado objetivo (Readiness, Body
   Battery, sueño score y horas, FC en reposo, HRV, carga aguda 7d) y
   lado subjetivo (horas de sueño percibidas, energía, dolor, motivación,
   observaciones). Anotar qué campos vienen y cuáles quedan "sin dato".
2. Revisar señales duras primero. Cualquiera de estas manda el día a
   zona roja, aunque el resto se vea bien:
   - Dolor agudo (8–10) o dolor que impide moverse o entrenar la zona.
   - Fiebre o síntomas claros de enfermedad.
   - Lesión nueva o dolor que apareció en la sesión anterior y no bajó.
   - Sueño menor de 4 horas.
   - Readiness menor de 30 o Body Battery menor de 25 al despertar.
   Si hay señal dura: decisión **no-go** (no se hace la sesión
   prescrita; solo movilidad suave / recuperación si el entrenador lo
   autoriza). Anotarla en observaciones y reportarla al entrenador.
3. Si no hay señal dura, contrastar objetivo contra subjetivo, lado a
   lado, sin promediar ni corregir:
   - Readiness / Body Battery / sueño del reloj contra energía y horas
     de sueño percibidas del atleta.
   - FC en reposo y HRV contra su base habitual, si la hay; una FC en
     reposo claramente por encima de la base refuerza un recorte.
   - Carga aguda 7d: si está fuera de rango, refuerza un recorte de
     volumen aunque el día se vea bien.
   - Si discrepan (por ejemplo, Readiness bajo y energía alta, o
     Readiness alto y energía baja), reportar la discrepancia tal cual.
     No promediar los dos lados en un solo número ni corregir el dato
     del reloj para que coincida con la sensación.
4. Decidir el ajuste del día con la escala del día (ver skill
   `escala_dia_hyrox`) o, si no hay escala, con el contraste directo:
   - **Verde — go, sesión completa**: el programa se hace tal cual está
     prescrito, con su intensidad por bloque.
   - **Amarillo — go con ajuste (recorte)**: se entrena, pero recortado.
     Recortar volumen antes que intensidad del principal: quitar series
     o rondas, acortar el workout, bajar la distancia de carrera. No
     convertir un test en un día suave ni subir la intensidad para
     "compensar".
   - **Rojo — no-go**: no se hace la sesión prescrita. Solo movilidad
     suave / recuperación si el entrenador lo autoriza.
   La intensidad prescrita del bloque no cambia: el ajuste es cuánto se
   hace, no a qué intensidad deseada se prescribe.
5. Si falta un lado entero (sin reloj o sin check-in del atleta), decidir
   solo con el lado que hay y anotar qué faltó. No inventar el lado que
   falta. Si no hay check-in en absoluto, la sesión se decide sin él
   (programa tal cual, salvo señal visible del entrenador) y se anota
   que no hubo check-in.
6. Reportar al entrenador: decisión (go / go con ajuste / no-go), qué la
   motivó (señal dura, escala, o discrepancia concreta), qué campos
   quedaron "sin dato" y cuál fue la discrepancia objetivo–subjetivo si
   la hubo. Corto y con los números a la vista.

## Ejemplos

- **Readiness 82, Body Battery 78, sueño 7,5 h, energía 8, dolor 0,
  motivación 8** (ejemplo genérico): los dos lados coinciden en verde.
  Decisión: **go, sesión completa**.
- **Readiness 52, Body Battery 48, sueño 5,5 h, energía 4, dolor 2**
  (ejemplo genérico): los dos lados coinciden en amarillo. Decisión:
  **go con ajuste**: recortar volumen (quitar una serie del principal o
  acortar el workout), mantener la intensidad prescrita de lo que se hace.
- **Readiness 68, energía 9, dolor 1** (ejemplo genérico): discrepancia
  objetivo–subjetivo (reloj medio, sensación alta). Se reporta tal cual:
  "reloj medio, sensación alta". Decisión: **go con ajuste leve**,
  sin subir la intensidad por la sensación alta; la energía alta no
  compensa el Readiness medio.
- **Dolor 9 en el hombro, Readiness 75, energía 7** (ejemplo genérico):
  señal dura por dolor agudo, aunque el reloj se vea bien. Decisión:
  **no-go** para la sesión prescrita; reportar al entrenador.
- **Reloj sin sincronizar, energía 3, dolor 4, sueño percibido 5 h**
  (ejemplo genérico): solo hay lado subjetivo. Decisión con ese lado y
  anotando "reloj sin dato": **go con ajuste**, y reportar que falta el
  reloj.
- **Sin check-in del atleta** (ejemplo genérico): el día queda sin
  check-in. No se inventa uno. La sesión se decide sin él y se anota.

## Lo que no se hace

- No inventar un check-in, un Readiness, un sueño score ni ningún score
  que no se reportó. Vacío es "sin dato".
- No copiar el dato del día anterior como si fuera el de hoy.
- No promediar el dato del reloj con el dato subjetivo ni corregir el
  dato del reloj para que coincida con la sensación del atleta.
- No usar la motivación alta como justificación para entrenar en rojo,
  ni la motivación baja como única razón para no entrenar si el cuerpo
  está en verde (se reporta, no se decide solo por ella).
- No cambiar la intensidad prescrita del bloque por el check-in: el
  check-in decide el ajuste (completa / recortada / no se hace), no la
  intensidad deseada.
- No usar el check-in de un atleta para decidir el día de otro.
