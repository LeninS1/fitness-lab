# Glosario — Actualizaciones (Fitness Lab HYROX)

Variable **Actualizaciones**: el bloque que muestra el progreso del atleta
contrastando **la misma prueba hoy frente a hace un mes**.
No es un récord absoluto, no es una comparación entre pruebas distintas,
no es una opinión sobre el rendimiento.
Es el contraste de **un resultado guardado hoy** contra **el resultado
guardado de la misma prueba hace un mes**.

## Qué es

El bloque Actualizaciones responde una sola pregunta: **¿mejoré respecto a
la última vez que hice esta misma prueba?**

Se conforma de un par comparable:

- **Resultado de hoy**: el resultado guardado de una prueba realizada hoy
  (carrera, test 1 km, Row/Ski 1,000 m, u otra prueba registrada).
- **Resultado de hace un mes**: el resultado guardado de **la misma prueba**,
  en **el mismo formato**, registrado hace aproximadamente un mes.

Solo se compara la misma prueba con la misma prueba. Sin par comparable,
no hay actualización: se reporta "sin dato".

## Pruebas comparables

Parámetros generales, no de un momento puntual. La prueba concreta que se
compara depende de lo que el atleta haya registrado; lo que no cambia es la
regla: misma prueba, mismo formato.

- **Carrera**: mismo test de carrera (misma distancia, mismo formato).
  Por ejemplo, test 1 km.
- **Test 1 km fresco**: 1 km de carrera en estado fresco. Solo se compara
  con otro test 1 km fresco.
- **Test 1 km prefatigado**: 1 km de carrera después de fatiga acumulada
  (por ejemplo, tras el trabajo previo del simulador). Solo se compara con
  otro test 1 km prefatigado. Fresco y prefatigado **nunca** se comparan
  entre sí: son pruebas distintas.
- **Row / Ski 1,000 m**: misma máquina, misma distancia. Row 1,000 m solo
  con Row 1,000 m; Ski 1,000 m solo con Ski 1,000 m.
- **Otras pruebas registradas**: cualquier prueba con resultado guardado
  (reps, carga, tiempo) se compara solo consigo misma, en el mismo formato.

## Qué es "mejor resultado"

"Mejor" depende de lo que mide la prueba, no de una regla única:

- **Pruebas de tiempo** (carrera 1 km, Row/Ski 1,000 m): mejor es **menos
  tiempo**. Hoy 4:10 frente a hace un mes 4:25 es mejora.
- **Pruebas de repeticiones o carga** (max reps, carga `@`): mejor es
  **más repeticiones o más carga** a igualdad de formato.
- **Pruebas de distancia en tiempo fijo**: mejor es **más distancia**.

La diferencia se reporta con su magnitud y su dirección (por ejemplo,
"−15 seg" o "+3 reps"), nunca solo como "mejoró" sin número.

## Cuándo NO se puede afirmar mejora

- **No hay par comparable**: solo existe el resultado de hoy, o solo el de
  hace un mes. Un solo dato no es progreso, es un registro.
- **Prueba distinta**: hoy es 1 km fresco y hace un mes fue 1 km
  prefatigado (o viceversa). No se comparan.
- **Formato distinto**: cambió la distancia, la máquina, el número de
  series o las condiciones del test.
- **Dato incompleto**: el resultado de hoy o el de hace un mes está
  incompleto o no quedó guardado.
- **Empate o diferencia sin magnitud**: si los dos resultados son iguales,
  se reporta empate, no mejora.

En todos estos casos no se inventa mejora: se reporta "sin dato" o
"sin comparación posible" y se explica el motivo.

## Relación con "Tu registro de hoy"

"Tu registro de hoy" se muestra solo si tiene valor. Si no lo tiene, el
bloque Actualizaciones lo reemplaza: en lugar del registro del día, el
atleta ve el contraste de su progreso. Son dos bloques distintos con
reglas distintas: el registro muestra el día; Actualizaciones muestra
el progreso contra hace un mes.

## Reglas generales

- La comparación es por prueba, no por día. Un día puede tener una
  actualización de carrera y "sin dato" en Row: cada prueba se compara
  por separado.
- La ventana de comparación es **hace un mes** (aproximadamente). Si el
  registro anterior de la misma prueba es mucho más viejo o mucho más
  reciente, se indica la fecha real del registro anterior, no se finge
  que es de hace un mes.
- El resultado guardado en Sheets es la fuente. Si no está guardado,
  no existe para el bloque: no se reconstruye de memoria ni de un
  mensaje.
- La mejora no cambia el programa del día. Actualizaciones es
  información de progreso para el atleta y el entrenador, no un ajuste
  de la sesión.
- Un resultado mejor hoy no garantiza que la siguiente prueba también
  mejore: el bloque reporta lo que pasó, no promete lo que vendrá.
