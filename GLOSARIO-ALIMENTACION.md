# Glosario — Alimentación

Dueño único de las reglas del plan de alimentación en la app.

## Fuente y depósito

- Cada atleta tiene su subcarpeta «Plan de alimentación» en Drive; el
  PDF más reciente de Villafranco se parsea
  (`alimentacion/actualizar_alimentacion.py`, espejo
  `parseNutritionText_` en `apps-script-sync.js`) y se deposita como
  JSON en la pestaña «Alimentación» de su Sheet de control. La app lee
  el depósito; aislamiento por atleta estricto.

## Composición corporal: manda la medición, no la estimación

- El PDF trae peso, músculo y grasa por estimación (Drinkwater). Si el
  atleta tiene medición directa (InBody), **manda la medición** y el
  parser corrige el valor depositado, con la corrección documentada en
  el código. Orden de Lenin, 20 Dic 2026.
- Lenin: grasa **9.7% / 8.6 kg** (InBody 10 Dic 2026), no el
  12.3% / 10.8 kg Drinkwater del PDF.
- Sin medición registrada, se lee el valor del PDF tal cual
  (ej. Temo 19.9% / 18.6 kg). Vacío = «sin dato», nunca se inventa.
