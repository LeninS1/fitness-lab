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

## Jerarquía de los menús

- Se lee por la posición del texto en la hoja (`parse_menus`), no por
  renglones sueltos. Un renglón partido se une con el anterior.
- Lo que termina en dos puntos («Omelette:», «Elegir una verdura:»,
  «Tacos:») es un **grupo**, no un ingrediente: se muestra como título
  sin viñeta y sus elementos van adentro. El grupo cierra con otro
  título, con un renglón en blanco o al terminar sus guiones.
- Si cambia la forma del plan, se sube `LECTURA` (y `LECTURA_PLAN_` en
  la app). Al abrir Alimentación, la app relee sola un PDF nuevo o un
  plan guardado con una lectura anterior.

## Composición corporal: manda la medición, no la estimación

- El PDF trae peso, músculo y grasa por estimación (Drinkwater). Si el
  atleta tiene medición directa (InBody), **manda la medición** y el
  parser corrige el valor depositado, con la corrección documentada en
  el código. Orden de Lenin, 20 Dic 2026.
- Lenin: grasa **9.7% / 8.6 kg** (InBody 10 Dic 2026), no el
  12.3% / 10.8 kg Drinkwater del PDF.
- Sin medición registrada, se lee el valor del PDF tal cual
  (ej. Temo 19.9% / 18.6 kg). Vacío = «sin dato», nunca se inventa.
