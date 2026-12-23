---
name: cinetica_hml
description: Razonar la capa cinética HML, dinámica inversa estimada desde video, momentos y potencia articular, fuerza de reacción estimada, con supuestos declarados y sin fingir medición.
---

# Cinética HML

Lee `../../GLOSARIO-CINETICA-HML.md` antes de razonar.

1. Exige masa, estatura y escala metros/píxel. Sin alguno, sin dato
   cinético; la cinemática sigue válida.
2. Declara carga externa y fricción si se conocen; si no, cero y
   sin dato respectivamente, dichos en voz alta.
3. Filtra posición antes de derivar; declara el corte usado.
4. Momento neto no es fuerza de un músculo. Potencia positiva
   genera, negativa absorbe; interpreta por fase del gesto.
5. Compara contra el propio atleta y su contexto, nunca contra
   intervalos inventados.
6. Todo número cinético lleva la etiqueta estimado y sus supuestos.

## Ponderación con bibliografía verificada (16 Dic 2026)

- Sin escala calibrada en el plano: cinética métrica sin dato
  (Robertson cap. 1). Ángulos relativos siguen válidos.
- Momento neto no identifica músculo (Robertson caps. 5, 7): prohibido
  concluir «falló el glúteo» solo desde el momento de cadera.
- Potencia con velocidad angular articular, trabajo integral,
  impulso neto por fase (Robertson caps. 4, 6, 7).
- Parámetros segmentales poblacionales = error declarado; de Leva 1996 verificado 19 Dic 2026, sistema completo; Robertson cap. 3 fundamento del método.
- Caso correcto: FRS estimada con supuestos y etiqueta estimado.
  Caso incorrecto: presentar momento como medición, o repartir a la
  mitad un gesto alternado o de una pierna. En gestos simétricos la
  mitad por lado es supuesto declarado (glosario, 23 Dic 2026).

- de Leva 1996: sistema completo, radio transversal (23 Dic), sin híbrido Winter. Potencia con ω articular diferencia de segmentos.
- Momento acumulado oficial 21 Dic 2026: mₙ=F·g·Lₙ·senθₙ es
  contribución del eslabón; Mⱼ=Σmₙ distales con signo, distal→proximal.
  Declarar fijación apoyo externo vs muscular; peso propio de Leva
  acumulado por segmento distal como capa etiquetada o sin dato
  (columna M: n=15, límite declarado), mano L₆ como punto de
  aplicación y como segmento, dinámica inversa completa Winter
  cap.5 cuando hay a/α, y comparación entre atletas en N·m y
  N·m/kg. Detalle único en GLOSARIO-CINETICA-HML (Bloque A).

- 23 Dic 2026: la FRS se aplica en el centro de presión. Si sale del pie
  en más de 5% del video, primero revisa carga, escala y cámara; no
  interpretes momentos. Lee el reparto del momento de soporte antes de
  hablar de una sola articulación. Trabajo generado y absorbido nunca se
  suman. Tras cambiar el cálculo, corre `scripts/prueba_cinetica.py`.
