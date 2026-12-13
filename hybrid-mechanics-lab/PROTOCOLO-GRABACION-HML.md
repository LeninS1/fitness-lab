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
