# Protocolo de grabación — Hybrid Mechanics Lab

> Texto vivo en la repo. El panel web y MATLAB muestran su resumen;
> este documento es la fuente de verdad del protocolo.

## Objetivo

Que cada video sea medible y comparable entre sesiones, atletas y años.
Un video fuera de protocolo se analiza igual, pero sus métricas se
marcan como no comparables. Sin dato = no se inventa.

## Cámara

- **Fija**, sin seguir al atleta. Si la cámara se mueve, el suelo y el
  recorrido del centro de masa dejan de ser medición y pasan a ser
  referencia visual.
- **Plano lateral** para movimientos sagitales (Sled Push, Lunges,
  Burpee Broad Jump): eje óptico perpendicular al plano del movimiento.
- **Altura**: aproximadamente a la altura de la cadera del atleta.
- **Distancia**: cuerpo completo en cuadro durante todo el movimiento,
  con margen arriba y abajo. Ningún segmento debe salir del cuadro.
- **Resolución y fps**: mínimo 1080p, 30 fps. Preferir 60 fps para
  fases rápidas (salto, aterrizaje).
- **Formato**: H.264 preferido. HEVC puede no abrir en algunos
  navegadores; convertir antes de subir al panel.

## Escena

- Buena luz, sin contraluz fuerte.
- Fondo lo más limpio posible; evitar otras personas cruzando.
- Ropa que contraste con el fondo y deje ver articulaciones.
- **Referencia de calibración** en el cuadro cuando se quieran metros:
  una medida conocida en el plano del movimiento (por ejemplo, la
  longitud del sled o una cinta en el suelo). Sin referencia, las
  distancias se reportan en pixeles, nunca en metros inventados.

## Registro de contexto

Cada análisis registra, cuando se conozca:

- Atleta, movimiento, fecha.
- Carga real (kg), superficie, calzado.
- Momento de la sesión y fatiga acumulada.
- Cámara: fija o móvil, plano, fps.

Lo que no se conoce se deja «sin dato».

## Criterios de calidad del video

- Detección de pose en la mayoría de los cuadros.
- Lado analizado visible; oclusión prolongada del lado de interés
  invalida simetría y ángulos de ese lado.
- Sin cortes dentro de la serie.

## Formato de visualización HML

- **Panel web**: se ve la cabeza real del participante; no se grafica
  cabeza estandarizada ni puntos faciales. Recorrido del centro de
  masa sobre el video.
- **MATLAB**: cabeza circular blanca con sonrisa, rotando con el
  tronco, sin estimaciones faciales del video. Sin recorrido del
  centro de masa dibujado.
- Gráfica general con todos los eslabones y gráfica particular por
  eslabón. Rejilla cada 10 grados, etiquetas legibles.
- Velocidades de reproducción: 1×, 0.5× y 0.25× en ambos paneles.

## Fundamento y error de medición (Robertson et al. 2014, cap. 1)

- **Calibración:** para cualquier sistema de recolección cinemática se
  requiere un medio adecuado de calibración que transforme coordenadas
  de imagen a unidades reales (cap. 1, Calibration of Imaging Systems).
  En 2D con una cámara, la distorsión por desalineación del eje óptico
  respecto al plano de movimiento es error de perspectiva y debe
  corregirse o declararse. Traducción HML: referencia conocida en el
  plano del atleta + eje óptico perpendicular; sin eso, metros = sin dato.
- **Error de perspectiva:** si el atleta se mueve fuera del plano
  calibrado (hacia/desde la cámara), la escala cambia y las distancias
  se sesgan aunque los ángulos relativos se conserven mejor. Por eso
  las condiciones de rep por ángulos relativos (±10–15°) son más
  robustas que umbrales en píxeles. Decisión HML — no es cita de libro:
  el rango ±15° vigente.
- **Muestreo:** la frecuencia debe superar el doble de la componente
  más rápida del gesto (teorema de muestreo, Robertson cap. 12;
  Oppenheim cap. 4). 30 fps puede aliasar aterrizajes e impactos;
  60 fps preferido en fases rápidas. Decisión HML: el mínimo 1080p/30
  y preferencia 60 ya vigentes.
- **Errores frecuentes:** cámara en mano o siguiendo al atleta, plano
  no lateral, referencia fuera del plano, recorte de segmentos,
  contraluz, ropa sin contraste, cambiar distancia entre sesiones y
  comparar como si nada. Cada uno se marca no comparable, no se corrige
  inventando.
- **Validez antes que precisión:** un número con muchos decimales de un
  video fuera de protocolo es falso rigor. Se reporta sin dato o no
  comparable, con el motivo.
