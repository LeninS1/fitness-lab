# Contraste: cómo decide

Cruza **cómo llega el atleta hoy** con **la sesión que le toca hoy** y propone un ajuste por bloque. Dos personas con los mismos números pueden recibir ajustes distintos, porque cada una se compara con lo suyo. La misma persona recibe ajustes distintos según la sesión.

| Archivo | Qué hace |
|---|---|
| `contraste-motor.js` | Reglas. No toca la pantalla ni la red; se puede probar solo |
| `contraste-vista.js` | Preguntas, resultado y gráficas |
| `contraste.css` | Estilo de Contraste, Escala del día y Tu registro de hoy |

Check-in y Contraste usan la misma puntuación.

## 1. Señales

Cada señal tiene una gravedad de 0 (bien) a 3 (muy mal). Un dato que falta no suma ni resta, y se avisa.

| Señal | De dónde sale | Cómo se califica |
|---|---|---|
| Sueño | Reloj o respuesta | Hasta 6 h: 2; menos de 5 h: 3; de 6 a 7 h: 1, salvo que sea lo normal de la persona. Tres noches con promedio menor de 6.3 h suman 0.5 |
| HRV | Reloj | Contra su rango: el del reloj o, si no hay, promedio ± 1 desviación de 7 a 28 días. Un solo día bajo pesa poco (1, o 1.5 si es muy bajo); si ayer también, o el promedio de la semana está debajo, suma 1.2 |
| FC en reposo | Reloj | Contra su promedio y su variación normal. Un solo día alto cuenta poco; dos seguidos cuentan completo |
| Readiness, Recovery y Body Battery | Reloj | Contra su propio historial: 1, 1.5 o 2 desviaciones debajo. Sin historial: menos de 40 o de 60. Nunca recortan solos |
| Carga de 7 días | Reloj | Se muestra como contexto, en gris. No suma ni resta |
| Energía, estrés | Respuesta | Ver `senales()` |
| Comida | Respuesta | Nada en 4 horas: 1.5; algo ligero: 0.5. Lo que comió ayer frente a su plan suma aparte. Pega completo en trabajo aeróbico si la sesión dura 60 min o más, y en pesas si dura 45 o más; en sesiones más cortas, 40 % |
| Hidratación | Respuesta | Amarillo claro y amarilla: 0, son normales. Amarillo oscuro sin sed: 0.7; con sed: 2. Café, rojiza o color cola: no es hidratación, es alarma; no se entrena y se pide atención médica |
| Dolor muscular | Respuesta con zona | Ligero: 0.4, no cambia nada. Fuerte: 2.5, y solo afecta los bloques que cargan esa zona |
| Molestia o lesión | Respuesta con zona | 3 a 5: mitad de la carga o variante sin dolor; 6 o más: se quita lo que carga esa zona |
| Salud | Respuesta | Resfriado de nariz o garganta: baja lo intenso y empieza con 10 a 20 min suaves. Fiebre, cuerpo cortado o tos de pecho: descanso; al volver, 10 a 20 min al 60 o 70 %. Dolor de pecho, mareo o falta de aire: no entrenar y atención médica |

Readiness y Body Battery ya resumen sueño y HRV, así que cuentan como una sola señal.

## 2. Puntuación

100 menos la gravedad por el peso de cada señal (`PESO`). Verde: 75 o más. Amarillo: 50 a 74. Rojo: menos de 50.

## 3. Ajuste por bloque

Cada señal pega distinto según el bloque (`EFECTO`): dormir poco, más a la técnica y a la fuerza-resistencia que a la potencia y la fuerza máxima; HRV baja, sobre todo a lo intenso; falta de agua, a lo que dura; comer poco, a las sesiones largas; estrés, al volumen, porque frena la recuperación. El resultado se multiplica por la exigencia del bloque: un simulador de 8 octavos pesa más que uno de 4.

Niveles: Como está, Con ajuste, Recortado y Cambiado. Primero se quita volumen y se conserva la carga. La prioridad del día, según el objetivo de la hoja, se protege.

Reglas:

- HRV debajo del rango propio: Z3 o intervalos pasan a Z2.
- El reloj solo no recorta: otra señal (HRV, sueño o energía) tiene que decir lo mismo.
- Bloque opcional: se decide por lo que cuesta y cómo llega el atleta. El piso de Readiness de la hoja es referencia; si no coincide, la app lo dice.
- Si el tiempo no alcanza, entra primero la prioridad del día.

Aprende de la persona: al terminar, el atleta dice si le salió más fácil, igual o más difícil. Con 3 respuestas o más, los ajustes bajan o suben hasta 25 o 30 % (`sensible()`).

La última palabra es del coach. Los pesos y puntos de corte (`PESO`, `EFECTO`, niveles) son criterio propio, apoyado en las fuentes; hay que afinarlos con los registros de los atletas.

## 4. Qué llega al coach

Con el código del atleta, `saveCheckin` guarda en su archivo de control:

- **Fila del día:** entrenamiento, duración, RPE, carga, energía, dolor, motivación, observaciones y ajuste. Solo escribe lo que trae valor.
- **Pestaña «Contraste»:** sesión, puntuación, ajuste sugerido, respuestas y cómo salió. Una fila por día; se crea sola.

Sin conexión, queda en el celular y se envía la próxima vez que entra ese atleta.

## 5. Ninguna regla es ley

Una regla se cambia cuando hay mejor evidencia o cuando los registros de los atletas la contradicen. Cambios del 25 dic 2026:

| Antes | Ahora | Por qué | Respaldo |
|---|---|---|---|
| Z2 opcional solo con Readiness mayor de 70 | Se decide por costo; corta si el día viene flojo o mañana hay algo fuerte | Lo suave casi no altera la recuperación, y es lo que los estudios indican cuando la HRV baja | Bueno |
| Readiness menor de 40 o Body Battery menor de 50: recortar 30 a 40 % | Contra lo propio, y con otra señal que lo confirme | Son fórmulas no publicadas que repiten sueño y HRV | Bueno |
| Dormir menos de 6 h: rojo automático | Suma según el tipo de esfuerzo | Pega mucho a la técnica y poco a la fuerza | Bueno |
| FC en reposo: +3, +5 y +7 latidos para todos | Contra su variación y con dos días seguidos | Cambia mucho de un día a otro | Medio |
| Aguda/crónica de 0.8 a 1.3 como zona segura | Solo contexto | No hay evidencia para usarla así | Bueno |
| Pesos y cortes de color | Siguen | No hay estudio que los fije | Criterio propio |

### Revisión de parámetros, 25 dic 2026 (tarde)

Pedida por Lenin: «la orina amarilla directamente no es un mal indicio».

| Parámetro | Antes | Ahora | Por qué | Respaldo |
|---|---|---|---|---|
| Orina amarilla | Restaba puntos («te falta tomar agua») | Normal, no resta | La deshidratación se asocia con color 5 o más en la escala de 8 | Bueno |
| Orina oscura | Falta de agua, siempre | Solo si también hay sed | Un indicador solo no basta; dos juntos, sí | Bueno |
| Orina café o rojiza | No se preguntaba | Alarma | Puede ser daño muscular serio (rabdomiólisis) o sangre | Bueno |
| Agua antes de entrenar | 500 ml en 2 h, «que se vea clara» | 5 a 10 ml/kg, de 2 a 4 h antes, hasta amarillo claro | Recomendación ACSM 2016 | Bueno |
| No haber comido | Igual en toda sesión | Depende de la duración | Comer antes mejora lo aeróbico largo y las pesas de más de 45 min; en lo corto no cambia | Bueno |
| Plan de ayer | «¿Seguiste tu plan?» | «¿Comiste todo lo de tu plan?» | Lo que afecta es comer de menos, no salirse del menú | Criterio propio |
| Dolor muscular ligero | Restaba y salía en amarillo | Casi no cuenta | El dolor no refleja cuánto daño hay | Bueno |
| HRV de un día | Un día bajo mandaba las series a Z2 | Pesa cuando se sostiene | El promedio semanal representa mejor el estado que un día suelto | Bueno |
| Carga de 7 días sobre 28 | Sumaba arriba de 1.5 | Solo contexto | No hay evidencia para decidir con esa razón | Bueno |
| Sueño por bloque | Potencia pesaba más que accesorios | Al revés | Fuerza-resistencia −9.9 %, potencia −6.3 %, fuerza −2.9 % | Bueno |
| Estrés | Igual en principal y accesorios | Más en accesorios | Frena la recuperación hasta 4 días, así que conviene quitar volumen | Medio |
| Volver tras fiebre | Un día sin síntomas | Sin síntomas, y 10 a 20 min al 60 o 70 % | El consenso COI 2022 no fija días; pide volver por etapas | Bueno |
| Molestia de 3 a 5 | Para si pasa de 5 | También revisar cómo amanece | El modelo pide volver al nivel previo a la mañana siguiente | Bueno |

Se revisaron y siguen igual: horas de sueño (6 h o menos es el corte de los estudios), FC en reposo contra lo propio, índices del reloj, energía, y los cortes de la molestia.

La Bandeja usa este mismo motor (`generar_estatus_bandeja.py`). Pendiente de alinear: las hojas, `GLOSARIO-BLOQUES.md`, `GLOSARIO-PROTOCOLO-PROGRAMACION-CICLO.md` y `reporte_semanal.py` todavía usan los números anteriores.

## 6. Fuentes

- Sueño por tipo de esfuerzo: Craven et al. 2022, Sports Medicine. Técnica −20.9 %, fuerza-resistencia −9.9 %, potencia −6.3 %, intervalos −6.2 %, resistencia −5.6 %, fuerza −2.9 %; empeora con las horas despierto.
- HRV contra el rango propio: Vesterinen et al. 2016, Med Sci Sports Exerc.
- Lo que siente el atleta refleja la carga mejor que muchas medidas objetivas: Saw et al. 2016, Br J Sports Med.
- Quitar volumen y conservar intensidad: Bosquet et al. 2007, Med Sci Sports Exerc (estudio de puesta a punto, aplicado aquí por analogía).
- Exigencia de HYROX: Brandt et al. 2025, Frontiers in Physiology.
- Índices de los relojes (Readiness, Body Battery): Doherty et al. 2025, Translational Exercise Biomedicine.
- HRV baja: intensidad baja o descanso: Kiviniemi et al. 2007, Eur J Appl Physiol.
- Lo suave y la recuperación: Seiler et al. 2007, Med Sci Sports Exerc.
- FC en reposo, error y cambio mínimo: Buchheit 2014, Frontiers in Physiology.
- Límites de la razón aguda/crónica: Impellizzeri et al. 2020 y 2021.
- Orina y deshidratación: McKenzie et al. 2015, J Athl Train (color 5 o más: 88.9 % de sensibilidad, 84.8 % de especificidad para 2 % de peso perdido, en calor). Revisión: Kostelnik et al. 2021, J Am Coll Nutr.
- Peso, orina y sed juntos (WUT): Cheuvront y Kenefick; validación 2022 en Sports Health y 2024 en J Nutr Sci.
- Orina color té o cola, dolor mayor de lo esperado y debilidad: CDC/NIOSH, rabdomiólisis.
- Qué más cambia el color (vitaminas, betabel, medicinas): Mayo Clinic. Cómo observarla: McDermott et al. 2017, NATA, J Athl Train.
- Falta de agua por tipo de esfuerzo: Savoie et al. 2015 y Judelson et al. 2007, Sports Medicine.
- Comer antes, aeróbico: Aird et al. 2018, Scand J Med Sci Sports. Pesas: King et al. 2022, Sports Medicine.
- Dolor muscular y daño: Nosaka et al. 2002, Scand J Med Sci Sports.
- HRV semanal contra un día: Plews 2013 y guía del Australian Institute of Sport.
- Estrés y recuperación de la fuerza a 96 h: Stults-Kolehmainen et al. 2014, J Strength Cond Res.
- Enfermedad respiratoria: consenso COI, Schwellnus et al. 2022, Br J Sports Med.
- Sueño del atleta: consenso Walsh et al. 2021, Br J Sports Med.
- Carbohidratos antes de entrenar, 1 a 4 g/kg de 1 a 4 horas antes: postura ACSM, Academy y Dietitians of Canada 2016.
- Dolor en escala de 0 a 10: modelo de Thomeé y Silbernagel, 2007.
- FC en reposo, HRV y sesiones de menor carga: Bompa y Buzzichelli 2015 (Drive).
