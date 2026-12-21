# Skill: musculo_posicion_hml

Razonar qué músculo protagoniza según posición, recorrido y dirección
de los eslabones, en Hybrid Mechanics Lab.

Fuente de verdad: `hybrid-mechanics-lab/GLOSARIO-MUSCULO-POSICION-HML.md`
(Kapandji tomo 1). Complementa, no duplica: cadena_hml decide raíz y
geometría, cinetica_hml calcula fuerzas/momentos, esta skill lee el
protagonista muscular por tramo. Sin dato, se reporta «sin dato».

## Procedimiento

1. Declarar eslabones que se mueven, eslabones fijos a propósito con
   tipo de fijación (apoyo externo o muscular) y dirección de
   desplazamiento de la masa externa.
2. Dividir el recorrido en tramos donde cambia el protagonista
   (modelo Kapandji: fases 0-60/60-120/120-180 en hombro; eficacia
   flexores codo máxima 80-90°).
3. Por tramo: θ contra el vector fuerza, contribución
   mₙ=F·g·Lₙ·senθₙ por eslabón y momento articular acumulado
   Mⱼ=Σmₙ distales (oficial 21 Dic 2026; vector en muñeca: codo m₅,
   hombro m₄+m₅), articulación que paga, músculo protagonista según
   glosario, pareja que anula el componente indeseado.
4. Biarticulares se leen en sus dos articulaciones.
5. Declarar procedencia: Kapandji (capítulo/página), derivación
   geométrica, u observación de campo de Lenin sin EMG = hipótesis.

## Lo que no se hace

- Nombrar protagonista sin posición/recorrido declarados.
- Dar activación por grado como medición sin EMG.
- Intercambiar peso libre y polea/liga por ángulo: cambia el vector.
- Citar Kapandji muñeca/mano hasta leer caps. 4-5 a fondo.

## Dimensiones del atleta

6. Medir Lₙ reales del atleta (mecanismo completo L₀-L₅) y la razón
   entre eslabones vecinos (L₀/L₁, L₁/L₂, L₂/L₃, L₃/L₄, L₄/L₅)
   antes de juzgar técnica: la ejecución óptima es función de esas
   dimensiones. Percentiles Ávila Chaurand p5-p95 (población
   mexicana, ver glosario) son frontera de diseño de la calculadora,
   nunca el valor asignado a un atleta. Para escenarios usar las
   capas del Excel: barrido por eslabón, matrices de pares
   adyacentes, extremos p5/p50/p95 por cadena y escenario libre con
   las Lₙ reales; no enumerar la combinatoria completa por cm,
   es separable y redundante.
7. Declarar la definición de cada Lₙ (altura Ávila vs centro
   articular de Leva); no mezclar definiciones en una cadena.

8. Cuarta variable: longitud/velocidad/activación y brazo interno r(θ) (Neumann/Winter). EMG superficie no mide romboides selectivo: fine-wire o hipótesis (Konrad p.20).
