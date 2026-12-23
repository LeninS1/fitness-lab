# Protocolo de grabación — Hybrid Mechanics Lab

> Texto vivo en la repo: fuente de verdad técnica. La versión para
> clientes es el Google Doc «Protocolo de Grabación», en la carpeta
> PROTOCOLOS del Drive. Si cambia una regla, se actualizan los dos.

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
- **Lado**: cualquiera, de perfil; el panel detecta y calcula el lado visible.
- **Lente**: 1×. Nunca gran angular (0.5×): deforma la imagen y crea
  movimientos falsos (Robertson cap. 1, p. 15). Sin zoom durante la toma.
- **Distancia**: de 2 a 6 m, según la tabla de Control de Calidad.
  Cuerpo completo en cuadro durante todo el movimiento, con margen.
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

## Gráficas sin huecos

Cada línea necesita ver su articulación en todos los cuadros. Una
articulación quieta da una línea recta; una que no se ve la corta.

- Graba del lado libre: barras, discos o personas no deben tapar hombro,
  codo, muñeca, cadera, rodilla ni tobillo del lado de la cámara.
- Brazos incluidos en el cuadro, también arriba de la cabeza.
- El Panel recupera pérdidas de hasta 0.3 s con las posiciones de antes y
  después. Una más larga queda cortada, y Control de Calidad dice qué
  articulación fue, en qué segundos y qué corregir.
- Recorta el video al ejercicio antes de analizarlo.

## Registro de contexto

Cada análisis registra, cuando se conozca:

- Atleta, movimiento, fecha.
- Carga real (kg), superficie, calzado.
- Momento de la sesión y fatiga acumulada.
- Cámara: fija o móvil, plano, fps.

Lo que no se conoce se deja «sin dato».

## Control de Calidad

Lenin, 23 Dic 2026. El panel lo aplica al terminar cada análisis y
escribe el resultado en el veredicto: **Apto**, **Apto con avisos** o
**No comparable**.

### Distancia según el movimiento

| Movimiento | Distancia | Celular | Ejemplos |
|---|---|---|---|
| Aislado | 2-3 m | Vertical | curl, elevación de talón, extensión de rodilla |
| Compuesto en el lugar | 3-4 m | Vertical | sentadilla, peso muerto, press, clean, wall ball |
| Con desplazamiento | 5-6 m | Horizontal | lunges, broad jump, sled, carrera |

1 m no se usa: el cuerpo no cabe y el error de perspectiva es el mayor.

Cobertura aproximada (Decisión HML: lente 1× ≈ 26 mm equivalentes,
video 16:9; cada celular recorta distinto):

| Distancia | Vertical: alto × ancho | Horizontal: alto × ancho | Error cercano-lejano* | Error de escala solo por distancia** |
|---|---|---|---|---|
| 2 m | 2.7 × 1.5 m | no cabe de pie | ±10% | ±35% |
| 3 m | 4.0 × 2.2 m | 2.2 × 4.0 m | ±7% | ±27% |
| 4 m | 5.3 × 3.0 m | 3.0 × 5.3 m | ±5% | ±23% |
| 5 m | 6.7 × 3.7 m | 3.7 × 6.7 m | ±4% | ±20% |
| 6 m | 8.0 × 4.5 m | 4.5 × 8.0 m | ±3% | ±18% |

\* Miembro a 20 cm del plano central. \** Redondeo a 1 m (0.5/D) más
10% por lente desconocida.

### Escala

Manda la **tibia medida** (eje de rodilla a maléolo lateral). La
distancia sola da una escala aproximada y se avisa. Si ambas difieren
más que la tolerancia de la última columna, el video es no comparable.

### Qué revisa el panel (umbrales: Decisión HML)

| Criterio | Bien | Aviso | Falla |
|---|---|---|---|
| Cuerpo detectado | ≥80% de cuadros | | <80% |
| Lado visible completo en cuadro | ≥80% | | <80% |
| Perfil: ancho de hombros / tronco | ≤0.35 | >0.35 | |
| Cuadros por segundo | ≥50 | 28-49 | <28 |
| Resolución, lado menor | ≥1080 px | menor | |
| Hombro a tobillo en imagen | ≥300 px | menor | |
| Distancia según tipo | en rango | fuera | |
| Tibia contra distancia | en tolerancia | | fuera |

Cámara fija, zoom y lente no se pueden confirmar desde el video: se
piden en el protocolo.

### Criterios generales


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

## Fundamento de la toma (Bartlett, Robertson, Winter)

- Trípode rígido apuntando al centro del plano, sin paneo ni
  inclinación; cámara lo más lejos posible y acercar con óptica, no
  caminando (Bartlett, *Introduction to Sports Biomechanics*, p. 126).
  HML limita a 6 m porque con lente 1× el cuerpo pierde píxeles.
- Imagen del atleta lo más grande posible (Winter 4.ª ed., p. 54).
- Eje óptico horizontal y a 90° del plano; escalas dentro del plano;
  enfoque fijo; fondo liso y sin reflejos (Bartlett, p. 127).
- Ropa mínima que no altere el gesto y luz natural de preferencia;
  frecuencia de al menos el doble de la máxima de la señal (p. 128).
- Obturación mínima: 1/100 salto vertical, 1/100-1/200 trote,
  1/200-1/500 sprint (Bartlett, Tabla 2.1, p. 53).
- De 5 a 20 repeticiones; diez suele bastar, porque no existe una
  repetición «representativa» (Bartlett, p. 53).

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
