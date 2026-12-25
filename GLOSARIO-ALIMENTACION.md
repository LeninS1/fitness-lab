# Glosario — Alimentación

Dueño único de las reglas del plan de alimentación en la app.

## Fuente y depósito

- Cada atleta tiene su subcarpeta «Plan de alimentación» en Drive; el
  PDF más reciente se parsea
  (`alimentacion/actualizar_alimentacion.py`, espejo
  `parseNutritionText_` en `apps-script-sync.js`) y se deposita como
  JSON en la pestaña «Alimentación» de su Sheet de control. La app lee
  el depósito; aislamiento por atleta estricto.

## Nombre del nutriólogo

- Sale del PDF de cada atleta, nunca escrito a mano en la app. Lo busca
  `find_nutritionist` a partir del cargo (nutriólogo, nutricionista,
  dietista, asesor nutricional, L.N., Lic. en Nutrición): el nombre está
  en esa línea o en la de junto.
- Primero en el texto; si no está, en la imagen de la página (pie,
  membrete o firma) con lectura óptica. Se descarta el nombre del atleta.
- Si no aparece, la app dice «sin dato».

## Composición corporal: manda la medición, no la estimación

- El PDF trae peso, músculo y grasa por estimación (Drinkwater). Si el
  atleta tiene medición directa (InBody), **manda la medición** y el
  parser corrige el valor depositado, con la corrección documentada en
  el código. Orden de Lenin, 20 Dic 2026.
- Lenin: grasa **9.7% / 8.6 kg** (InBody 10 Dic 2026), no el
  12.3% / 10.8 kg Drinkwater del PDF.
- Sin medición registrada, se lee el valor del PDF tal cual
  (ej. Temo 19.9% / 18.6 kg). Vacío = «sin dato», nunca se inventa.
