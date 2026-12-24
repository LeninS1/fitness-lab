# Protocolo de grabación — Hybrid Mechanics Lab

> Texto vivo en la repo: fuente de verdad técnica. La versión para
> clientes es el Google Doc «Protocolo de Grabación», en la carpeta
> PROTOCOLOS del Drive. Si cambia una regla, se actualizan los dos.
> La versión para clientes no lleva fuentes, umbrales ni notas de
> análisis (Lenin, 24 Dic 2026): todo eso vive aquí.

## Objetivo

Que cada video sea medible y comparable entre sesiones, atletas y años.
Un video fuera de protocolo se analiza igual, pero sus métricas se
marcan como no comparables. Sin dato = no se inventa.

## Cámara

- **Fija** en la toma principal. Si la cámara se mueve, el suelo y el
  recorrido del centro de masa dejan de ser medición y pasan a ser
  referencia visual. La toma de seguimiento es complementaria: ver
  «Cámara que sigue al atleta».
- **Plano lateral** para movimientos sagitales (Sled Push, Lunges,
  Burpee Broad Jump): eje óptico perpendicular al plano del movimiento.
- **Altura**: H ÷ 2, donde H es el punto más alto que alcanza el
  movimiento con todo y carga. En sentadilla queda cerca de la cadera;
  en piso, 0.4 a 0.6 m; en dominada o dips, cerca de 1.2 m. Decisión HML:
  lleva al eje vertical la regla de apuntar al centro del plano
  (Bartlett, p. 126).
- **Comprobar 90°**: dos puntos a 1 m de cada lado del centro deben quedar
  a la misma medida del celular. Desvío y acortamiento horizontal
  (coseno): 10° 1.5%, 15° 3.4%, 20° 6%.
- **Lado**: cualquiera, de perfil; el panel detecta y calcula el lado visible.
- **Toma de frente** (24 Dic 2026): segundo video, aparte del de perfil.
  La cámara va justo enfrente o justo detrás, en la línea por donde pasa el
  centro del cuerpo, nivelada y a la misma altura H ÷ 2. Se deben ver los dos
  lados completos, incluidos los pies; si los discos o el rack tapan las
  manos, graba de espaldas. En bench, desde los pies o la cabeza, centrado
  con el banco. Umbral de ancho de hombros / tronco: ≥0.50 bien,
  0.35 a 0.50 diagonal, <0.35 es perfil (decisión HML).
- **Cuándo grabar de frente**: sentadillas, desplantes, una pierna, saltos y
  carrera (rodilla, cadera y pelvis); press, dominadas y dips (brazos y
  peso en cada lado); peso muerto (reparto entre lados).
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
  una medida conocida en el plano del movimiento. El protocolo del
  cliente pide una cinta de 1 m en el piso; el Panel todavía no la lee,
  es una comprobación manual (Bartlett, p. 127, pide además una escala
  vertical y una plomada). Sin referencia, las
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

Autorizado por Lenin, 24 Dic 2026. El atleta envía un registro con cada
video: nombre, movimiento y variante, carga, repeticiones y serie, RPE
(1-10), momento y descanso previo, ritmo, lado, cámara (distancia,
altura, fija o en movimiento), calzado y superficie, accesorios,
molestias, qué quiere revisar y autorización para publicar.

- **No se le pide** sexo, estatura, peso ni medidas: salen de su hoja con
  el código (`perfilVectorial`). El peso de la hoja debe estar al día.
- **BW** = sin carga externa: en el Panel se captura 0 kg. Vacío significa
  «sin declarar». BW con ayuda (banda o máquina) no se puede capturar: el
  Panel no acepta carga negativa.
- Mancuernas y kettlebells: total de las dos. Sled: trineo más discos.
- RPE, descanso, calzado, accesorios y molestias no tienen campo en el
  Panel; se quedan en el registro.

Lo que no se conoce se deja «sin dato».

### Archivo, envío y privacidad

- Nombre: iniciales, movimiento y fecha, `LS_wbs_24dic`; `_2` si hay otro
  del mismo movimiento ese día.
- Carpeta de Drive: «Revisiones - Nombre del atleta», con el registro.
- El atleta recibe lectura del video, puntos por trabajar y qué esperar en
  cierto tiempo (varía).
- Solo el coach Lenin ve los videos; el atleta puede eliminarlos en su
  carpeta. Publicar el análisis exige un «sí» en el registro; sin
  respuesta es «no».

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

### Qué cambia con la distancia

| Efecto | Al acercarse | Al alejarse | Fuente |
|---|---|---|---|
| Perspectiva | Aumenta: el miembro cercano se ve mayor y parece recorrer más | Disminuye | Bartlett, pp. 124 y 126; Robertson, p. 16 |
| Tamaño del cuerpo en la imagen | Mayor, con más exactitud | Menor | Winter, p. 54; Robertson, p. 13 |
| Detalle por píxel | Más fino | Más grueso | Knudson 2.ª ed., p. 292 |
| Vista lateral en las orillas | Se pierde antes | Se conserva más | Bartlett, p. 124 |
| Margen dentro del cuadro | Menor | Mayor | Robertson, p. 13 |
| Qué conviene observar | El detalle | El recorrido | Hall 6.ª ed., p. 45 |

Ninguna de las obras consultadas da una distancia máxima ni un tramo útil
en metros. Referencias de ruido: 1-1.5 mm a 4 m (Winter, p. 58) y 1.8 mm
a 5 m con imagen de 2 × 3 m (p. 73); son de cine digitalizado a mano,
orden de magnitud y no el error del Panel.

**Tramo útil horizontal** (Decisión HML): 2.5 m a 3 m de distancia, 3 a 4,
4 a 5 y 5 a 6. Límite de unos 3° de inclinación falsa, suponiendo 5 cm de
diferencia de profundidad entre los extremos de una tibia de 40 cm:
atan(0.05·x / D / 0.40), con x medido desde el centro.

### Discos que tapan articulaciones

Decisión HML por geometría de la toma; **falta comprobarla con video real**.
No se gira la cámara para esquivar el disco.

- Sentadilla con barra: puede tapar hombro y codo. Discos de menor
  diámetro si la carga lo permite.
- Hip thrust: puede tapar la cadera. Discos pequeños o mancuerna.
- Desde el piso: se conserva el diámetro, porque fija la altura de salida;
  el tobillo tapado al inicio no es confiable.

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

## Cámara que sigue al atleta (sugerencia, 24 Dic 2026)

Idea de Lenin para recorridos que no caben en una toma fija: una persona
camina en paralelo, a la misma distancia y paso, con el celular siempre en
la misma dirección. Es complementaria a la toma fija, no la sustituye.

- Sirve para ángulos, postura, ritmo y conteo. **No** para distancia,
  velocidad, centro de masa, aceleración, impulso ni fuerzas: el Panel
  toma como fijo el fondo y sumaría el movimiento de la cámara al del
  atleta. Bartlett, p. 126, pide cámara sin paneo para medir en 2D, y
  p. 52 contempla cámaras que siguen el movimiento en análisis cualitativo.
- Seguir girando desde un punto no sirve: se pierden los 90°.
- **En el Panel:** elegir «Cámara: En movimiento». Se conservan ángulos,
  velocidad y aceleración angular, ritmo y repeticiones; centro de masa,
  equilibrio, impulso, fuerzas, momentos, potencia y trabajo quedan como
  «No aplica». El Panel no detecta solo que la cámara se movió: hay que
  declararlo.

### Estabilizador (DJI Osmo Mobile)

Qué dice el fabricante, consultado el 24 Dic 2026:

- Modo Lock: el teléfono no sigue los movimientos del mango; se mantiene
  presionado el gatillo ([manual Osmo Mobile 8P](https://dl.djicdn.com/downloads/Osmo_Mobile_8P/20260414/DJI_Osmo_Mobile_8P_User_Manual_v1.0_en.pdf), pp. 14 y 20-21).
- ActiveTrack: persona a 0.5-8 m; evitar contraluz y poca luz (pp. 27-28).
- Tripié integrado: solo superficie estable, plana y sin viento (p. 7).
- Osmo Mobile 8: teléfono de 170-300 g y hasta 10 mm de grosor con funda;
  rosca de 1/4" para tripié; calibración horizontal en DJI Mimo
  ([preguntas frecuentes](https://www.dji.com/my/osmo-mobile-8/faq)).

Decisión HML: Lock sí, para conservar la dirección; ActiveTrack no, porque
gira el teléfono para seguir a la persona y se pierde el perfil. El
estabilizador corrige giros, no todo el sube y baja de los pasos. DJI no
publica datos de su efecto en mediciones biomecánicas: sin dato.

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
- Enfocar con la persona quieta al centro y bloquear (Robertson, p. 14).
- Grabar antes y después del movimiento: el suavizado pierde exactitud en
  los extremos (Robertson, p. 13). HML pide 3 s quieto.
- Obturador de 1/500 s o más rápido si la cámara lo permite (Robertson,
  p. 14).
- Prueba previa (Bartlett, p. 51) y acostumbrarse a la cámara (Bartlett,
  p. 128; Hall, p. 47). Consentimiento por escrito (Bartlett, p. 128).
- HML pide 1× aunque Bartlett y Robertson prefieren teleobjetivo: el Panel
  supone ese lente al calcular la escala por distancia.
- De 5 a 20 repeticiones; diez suele bastar, porque no existe una
  repetición «representativa» (Bartlett, p. 53).
- Por tipo de serie (Decisión HML, 24 Dic 2026): fuerza pesada y
  halterofilia 1-5 repeticiones; técnica, carga ligera o BW 5-10;
  isométricos 10-20 s; desplazamiento 3-5 pasadas, un video por pasada.
  Con menos de 5 repeticiones la variabilidad entre reps se lee con
  cautela.
- Sin trípode: apoyo firme a H ÷ 2, celular derecho y nivelado, lejos de
  donde caen las barras. Nunca en el piso apuntando hacia arriba.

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
