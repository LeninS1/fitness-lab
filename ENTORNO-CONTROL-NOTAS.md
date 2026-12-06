# Entorno de control HYROX - Notas de trabajo (NO presentar todavía)
Fecha: 6 Dic 2026. Estado: lluvia de ideas / deliberación conjunta, nada impuesto.
Lenin tiene la idea, Muse propone herramientas y procesos que Lenin no conoce. No se acepta nada a ciegas de ningún lado.

## Objetivo
León, 22-23 May 2027, Open Men Solo, sub-70. Récord Acapulco 2026 1:17:10.
Control numérico/cuantitativo del progreso para no subentrenarse ni sobreentrenarse.

## Principio base (Lenin)
Los entrenamientos nunca son absolutos. Se trabaja sobre una base, que se perfecciona cada día en función de las métricas del reloj de la noche anterior. El viernes no se fija el lunes, etc.

## Base histórica (ya no se usa hacia adelante)
TrueCoach, programa PHP TRAINING, Nov-Dic 2026. Coach anterior (1.5 años, total 3.5-4 años con entrenadores). TrueCoach YA NO se usará. Queda solo como base histórica archivada en TRUECOACH-NOV-DIC-2026.md. Tests: Row 1000 m 3:23.8, Ski 1000 m 3:35.6, Bike 20 min 9,485 m 173 W (9 Nov); 1 km 4:15 (10 Nov); 1 km prefatigado 4:40 (12 Nov, caída +0:25).

## Estructura propuesta (6 Dic, en deliberación)
- Gym 3x semana + Accesorios 2x semana = fuerza 5x semana, hipertrofia en diciembre.
- Carrera 4x semana: 1 intervalos cortos muy alta intensidad, 1 bloques medios alta intensidad, 1 long run comprometida, 1 run Zona 2.
- Workout 2x semana (comprometido HYROX).
- Movilidad 3-4x semana.
- Techo estimado: 9-11 h/semana sin movilidad, carga aguda 750-1,000, ACWR 0.8-1.3, no subir >10% semana a semana.
- Z2 total 2.5-3 h/semana: 1x corriendo + 2x en erg (bike/ski/row), para no erosionar fuerza con impacto.
- Tres superficies de carrera, según objetivo: Woodway mecánica (esfuerzo alto, no para ensayar velocidad), cinta eléctrica (ritmo preciso), pista/aire libre (especificidad, GPS, VO2).
- Zonas débiles a fortalecer con accesorios: pectoral superior / aducción, abdomen bajo / core bajo. No más deltoides anterior.

## Arquitectura propuesta (modelo de Lenin, a deliberar)
1. Google Sheets, en Drive ENTORNO DE ENTRENAMIENTO / MÉTRICAS (y SCORES / PROGRAMACION):
   - Viven los scores numéricos.
   - También viven observaciones / percepciones subjetivas: RPE, dolor/molestia, energía, calidad de sueño percibida, motivación, notas del día.
2. Python en GitHub:
   - Lee las métricas del reloj / banda (Garmin Fénix, HRM 600 ya pedida).
   - Fuentes: export de Garmin Connect (FIT/CSV, manual por ahora, sin API pública simple), Coros histórico (export FIT/TCX por Training Hub, aún sin acceso), Hyresults ya verificado.
   - Calcula: carga aguda 7d, crónica 28d, ACWR, monotonía, strain, promedios 7d de sueño/HRV/FC reposo/Body Battery/Readiness, km carrera, minutos Z2, volumen fuerza.
3. Skill (Muse / Claude):
   - Contrasta ambos lados: objetivo (reloj/banda) vs subjetivo (Sheets, percepciones de Lenin).
   - Si objetivo dice bien y subjetivo dice mal, o al revés, marca discrepancia y recomienda ajuste.
   - Intervalos: diario (go/no-go), semanal (contraste y progresión, mejor ventana), bloque 4 semanas (tendencia).

## App para el celular (pregunta de Lenin, 6 Dic)
- Nombre: Fitness Lab.
- Colores: azul, negro, amarillo. Estilo deportivo, disciplina y estructura.
- Tipo: web app / Space de Muse, fullstack con estado guardado, se abre en el celular, en la barra lateral. Slug: hyrox-control-app.
- Una vez ejecutada la skill de ajuste, la app se puebla automáticamente con el programa base + correcciones/ajustes si son necesarios. Programa base se hace aparte, al inicio de cada mes/ciclo.
- Pendiente: renombrar a Fitness Lab cuando termine la construcción (el edit falló mientras el builder corría, 6 Dic 09:00).

## Atletas (6 Dic 2026)
- Tres atletas en Sheets: Lenin Santana, Sebastián Santana, Temo Girón.
- Sebastián Santana es nuevo en el sistema, sin perfil todavía (edad, peso, historial). Temo Girón es Temo, segundo sujeto de prueba, plan separado después de Lenin.
- Sheets: una tabla por atleta, con scores numéricos + percepciones subjetivas. Google Sheets NO está conectado todavía (6 Dic), hay que conectar para crearlas. Carpeta destino: ENTORNO DE ENTRENAMIENTO / MÉTRICAS.
- Flujo app: una vez ejecutada la skill de ajuste, la app del cel se puebla automáticamente con el programa base + correcciones/ajustes si son necesarios.
- Programa base: se hace aparte, al inicio de cada mes/ciclo.
- REGLA (Lenin, 6 Dic): un archivo por atleta SIEMPRE, a menos que esté justificado hacer uno para todos. El archivo combinado "Programa Base - Diciembre 2026" se mandó a papelera por violar esta regla.
- Vive en Sheets, en PROGRAMACION. Un archivo por atleta: "Programa Base - Lenin Santana - Diciembre 2026" id 17bXYM_7SAScXnYY1tHROySGIAm1qHdWE_Cl0bwntMI8, "Programa Base - Sebastián Santana - Diciembre 2026" id 1SEoehj7fRVpNIAelcB8xSi4fuDa67PA4ORBkCvDmuvw, "Programa Base - Temo Girón - Diciembre 2026" id 18JXNWvmoTUNmVFyi8SxgN3vAuBcPjoo0Z90IaCJgIwY. Solo estructura (Ciclo/Mes, Semana, Día, Bloque, Sesión, Tipo, Objetivo, Volumen, Intensidad, Estado), sin contenido todavía.
- Sync elegido (Lenin, 6 Dic): opción 1, la app lee directo Google Sheets con su conector, cada mañana / al abrirla, y sincroniza el programa base.
- Automatización (Lenin, 6 Dic): el contenido de la tabla de Sheets debe poblar el programa en la app por automatización, NO por razonamiento. Solo el contraste de scores/resultados con métricas de reloj/banda ocupa razonamiento.
- Implementación: sync determinista Sheets -> app (conector Google Sheets en la app, o script Python en GitHub que lee la Sheet y escribe JSON a la app). Mapeo fijo columna -> campo. Sin LLM en ese paso.

## Skills - dos, no una
- Skill 1 - Programa Base (mensual/ciclo): crea el programa base a partir de tests, objetivos, periodización. Se corre al inicio de cada mes/ciclo.
- Skill 2 - Ajuste Diario/Semanal: contrasta objetivo (reloj/banda) vs subjetivo (Sheets), calcula carga aguda/crónica, ACWR, y genera correcciones para la app.
- ¿Por qué dos? Entradas, salidas y momento distintos. Una sola skill mezclaría planear con ajustar, y se contaminan los criterios. Comparten la misma Sheet como fuente de verdad.

## GitHub
- Lenin va a crear cuenta de GitHub. Pendiente: nombre de usuario, nombre del repo.
- No crear repo todavía hasta que tenga cuenta. Preparar estructura local lista para subir: /data, /scripts, /skill, README con métricas y umbrales.

## Preguntas abiertas
- Nombre del repo y de la skill.
- Campos exactos del log diario en Sheets (qué scores numéricos + qué percepciones).
- Cómo entra el dato de Garmin: export manual diario/semanal, o revisión por navegador como hasta ahora.
- Qué hacer con Coros histórico: ¿exportar FIT/TCX y subirlo, o dejarlo solo como referencia?
- App: ¿qué debe hacer en el celular exactamente? ¿Solo registrar, o también ver semáforo verde/amarillo/rojo del día?
