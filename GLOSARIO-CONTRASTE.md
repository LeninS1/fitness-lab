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
| HRV | Reloj | Contra su rango: el del reloj o, si no hay, promedio ± 1 desviación de 7 a 28 días |
| FC en reposo | Reloj | Contra su promedio: +3 latidos: 1; +5: 2; +7: 3 |
| Readiness o Recovery | Reloj | Menos de 65: 1; menos de 50: 1.5; menos de 40: 2.5 |
| Body Battery al despertar | Reloj | Menos de 65: 1; menos de 50: 2.5 |
| Carga de 7 días | Reloj | Aguda entre crónica: más de 1.3: 1; más de 1.5: 2. Es contexto, no predice lesiones |
| Energía, comida, plan de ayer, hidratación, estrés | Respuesta | Ver `senales()` |
| Dolor muscular | Respuesta con zona | Solo afecta los bloques que cargan esa zona |
| Molestia o lesión | Respuesta con zona | 3 a 5: mitad de la carga o variante sin dolor; 6 o más: se quita lo que carga esa zona |
| Salud | Respuesta | Resfriado ligero: baja lo intenso. Fiebre: descanso. Dolor de pecho, mareo o falta de aire: no entrenar y atención médica |

Readiness y Body Battery ya resumen sueño y HRV, así que cuentan como una sola señal.

## 2. Puntuación

100 menos la gravedad por el peso de cada señal (`PESO`). Verde: 75 o más. Amarillo: 50 a 74. Rojo: menos de 50.

## 3. Ajuste por bloque

Cada señal pega distinto según el bloque (`EFECTO`): dormir poco, más a la técnica y al esfuerzo largo que a la fuerza; HRV baja, sobre todo a lo intenso; comer poco, a lo que gasta más. El resultado se multiplica por la exigencia del bloque: un simulador de 8 octavos pesa más que uno de 4.

Niveles: Como está, Con ajuste, Recortado y Cambiado. Primero se quita volumen y se conserva la carga. La prioridad del día, según el objetivo de la hoja, se protege.

Reglas fijas:

- Readiness menor de 40 o Body Battery menor de 50: lo intenso y los accesorios se recortan (regla de Lenin).
- HRV debajo del rango propio: Z3 o intervalos pasan a Z2.
- Bloque opcional: manda el piso de Readiness escrito en la hoja.
- Si el tiempo no alcanza, entra primero la prioridad del día.

La última palabra es del coach. Los pesos y puntos de corte (`PESO`, `EFECTO`, niveles) son criterio propio, apoyado en las fuentes; hay que afinarlos con los registros de los atletas.

## 4. Fuentes

- Sueño por tipo de esfuerzo: Craven et al. 2022, Sports Medicine. Técnica −20.9 %, fuerza-resistencia −9.9 %, potencia −6.3 %, intervalos −6.2 %, resistencia −5.6 %, fuerza −2.9 %; empeora con las horas despierto.
- HRV contra el rango propio: Vesterinen et al. 2016, Med Sci Sports Exerc.
- Lo que siente el atleta refleja la carga mejor que muchas medidas objetivas: Saw et al. 2016, Br J Sports Med.
- Quitar volumen y conservar intensidad: Bosquet et al. 2007, Med Sci Sports Exerc (estudio de puesta a punto, aplicado aquí por analogía).
- Exigencia de HYROX: Brandt et al. 2025, Frontiers in Physiology.
- Límites de la razón aguda/crónica: Impellizzeri et al. 2020 y 2021.
- Carbohidratos antes de entrenar, 1 a 4 g/kg de 1 a 4 horas antes: postura ACSM, Academy y Dietitians of Canada 2016.
- Dolor en escala de 0 a 10: modelo de Thomeé y Silbernagel, 2007.
- FC en reposo, HRV y sesiones de menor carga: Bompa y Buzzichelli 2015 (Drive).
