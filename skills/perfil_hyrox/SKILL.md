# Skill: perfil_hyrox

Razonar el perfil de un atleta Fitness Lab HYROX a partir de sus datos,
decidiendo qué se muestra, qué es editable y qué es solo lectura, sin
inventar cargas ni perfil.

Fuente de verdad: `~/workspace/hyrox-training/GLOSARIO-PERFIL.md`.
Detalle de las métricas del reloj:
`~/workspace/hyrox-training/GLOSARIO-METRICAS-RELOJ.md`.
Perfil: un perfil por atleta. Lo personal lo edita el atleta; lo del
reloj es solo lectura.

## Procedimiento

1. Leer los datos del atleta: datos personales entregados por él y
   métricas del reloj (Garmin / Coros), cada una con su fecha y hora
   cuando aplica.
2. Separar las dos partes del perfil y aplicar la regla de cada una:
   - **Datos personales (edad, peso, estatura, disciplina, sexo, fecha
     de nacimiento, categoría HYROX, años entrenando, objetivo
     principal, FC máxima si se conoce, modelo de reloj, foco)**:
     los edita el atleta. Se muestran tal como él los entregó y se
     actualizan solo cuando él los cambia. Los campos que no entregó
     quedan "sin dato".
   - **Métricas del reloj (FC en reposo, VO2máx, altitud)**: solo
     lectura. Se muestran con su fecha (y hora cuando aplica) en texto
     pequeño, con menos contraste, alineada a la derecha del mismo
     renglón del valor. El atleta nunca las edita.
3. Aplicar el formato de fecha y hora por métrica:
   - **FC en reposo**: valor en ppm, con fecha y hora de la medición.
   - **VO2máx**: valor en ml/kg/min, únicamente con fecha, sin hora.
   - **Altitud**: metros, con fecha y hora de la sesión, y ubicación
     solo si el reloj la arrojó.
4. Si un campo no tiene información, dejar "sin dato" y reportarlo. No
   inventar, no aproximar, no copiar el dato de otro atleta:
   - Atleta sin datos personales entregados → perfil vacío, cada campo
     "sin dato".
   - Campo nuevo sin entregar (sexo, fecha de nacimiento, categoría
     HYROX, años entrenando, objetivo principal, FC máxima, modelo de
     reloj) → ese campo "sin dato"; el resto del perfil se muestra igual.
   - FC máxima sin test ni estimación del reloj → "sin dato". Nunca se
     calcula como 220 − edad ni se pone un valor típico.
   - Reloj sin sincronizar o métrica no medida → esa métrica "sin dato".
   - VO2máx sin carreras GPS al aire libre → "sin dato".
   - Altitud sin ubicación del reloj → ubicación "sin dato".
   - Disciplina o foco no definidos → "sin dato", no se deduce por el
     programa que sigue.
5. En el panel principal solo se muestra el bloque del atleta con su
   nombre y "Ver perfil y métricas". Las métricas no se muestran en el
   panel: se accede a ellas desde el perfil, al hacer clic en el nombre
   del atleta, con un botón para volver al panel.
6. El perfil no trae cargas ni pesos de trabajo. Si el programa de un
   atleta está en blanco porque su perfil no se entregó, no se rellena
   con cargas inventadas ni con las de otro atleta.

## Ejemplos

- **Atleta con perfil completo**: edad, peso, estatura, disciplina y
  foco entregados; FC en reposo con fecha y hora, VO2máx solo con fecha
  → se muestra todo en el perfil, cada parte con su regla.
- **Atleta sin perfil entregado** (ejemplo: perfil todavía no
  proporcionado): todos los campos "sin dato", programa en blanco, sin
  cargas inventadas. Se reporta al entrenador.
- **FC en reposo 43 ppm, con fecha y hora** (dato de la mañana, al
  despertar): se guarda con fecha y hora, se muestra a la derecha del
  valor en el perfil.
- **VO2máx sin estimación** (sin carreras GPS al aire libre): "sin
  dato", no se pone un número. Y sin hora: solo fecha cuando el dato
  existe.
- **Altitud con sesión, sin ubicación**: se muestra el valor con fecha y
  hora de la sesión; la ubicación queda "sin dato", no se deduce por el
  gimnasio ni por la ciudad del atleta.

## Lo que no se hace

- No inventar edad, peso, estatura, disciplina, sexo, fecha de
  nacimiento, categoría HYROX, años entrenando, objetivo principal, FC
  máxima, modelo de reloj ni foco si el atleta no los entregó.
- No calcular la FC máxima como 220 − edad ni poner un valor típico.
- No copiar el perfil ni las cargas de un atleta a otro.
- No dejar que el atleta edite las métricas del reloj.
- No poner fecha y hora a VO2máx: solo fecha.
- No deducir ubicación si el reloj no la arroja.
- No usar el dato del día anterior como si fuera el de hoy.
- No mostrar las métricas en el panel principal: solo en el perfil.
