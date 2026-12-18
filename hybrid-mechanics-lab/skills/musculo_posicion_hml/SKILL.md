# Skill: musculo_posicion_hml

Razonar qué músculo protagoniza según posición, recorrido y dirección
de los eslabones, en Hybrid Mechanics Lab.

Fuente de verdad: `hybrid-mechanics-lab/GLOSARIO-MUSCULO-POSICION-HML.md`
(Kapandji tomo 1). Complementa, no duplica: cadena_hml decide raíz y
geometría, cinetica_hml calcula fuerzas/momentos, esta skill lee el
protagonista muscular por tramo. Sin dato, se reporta «sin dato».

## Procedimiento

1. Declarar eslabones que se mueven, eslabones fijos a propósito y
   dirección de desplazamiento de la masa externa.
2. Dividir el recorrido en tramos donde cambia el protagonista
   (modelo Kapandji: fases 0-60/60-120/120-180 en hombro; eficacia
   flexores codo máxima 80-90°).
3. Por tramo: θ contra el vector fuerza, momento externo
   Mₙ=F·g·Lₙ·senθₙ, articulación que paga, músculo protagonista según
   glosario, pareja que anula el componente indeseado.
4. Biarticulares se leen en sus dos articulaciones.
5. Declarar procedencia: Kapandji (capítulo/página), derivación
   geométrica, u observación de campo de Lenin sin EMG = hipótesis.

## Lo que no se hace

- Nombrar protagonista sin posición/recorrido declarados.
- Dar activación por grado como medición sin EMG.
- Intercambiar peso libre y polea/liga por ángulo: cambia el vector.
- Citar Kapandji muñeca/mano hasta leer caps. 4-5 a fondo.
