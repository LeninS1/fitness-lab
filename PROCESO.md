# Proceso Fitness Lab — sistematizado en la repo

Todo lo que conforma el proceso vive en esta repo, para que cada actualización de programa sea de buena calidad.

- **Programa base**: Google Sheets, un archivo por atleta, en Drive ENTORNO DE ENTRENAMIENTO / PROGRAMACION. La app lo lee vía Apps Script (`apps-script-sync.js`).
- **Control cuantitativo**: `control-cuantitativo/` — metricas.csv, reporte_semanal.py, SKILL.md, README.md. Lee las métricas del reloj (Garmin/Coros) y los scores del atleta.
- **Intensidad**: `GLOSARIO-INTENSIDAD.md` y `skills/intensidad_hyrox/SKILL.md` — semáforo 1-10 por bloque, por keywords.
- **Entorno de control**: `skills/hyrox_control_environment/SKILL.md` — cómo construir y poblar los archivos de control por atleta.
- **Resultados y deducciones**: `docs/` — notas, simulador Garmin, TrueCoach Nov-Dic 2026.
- **App**: `index.html` (Fitness Lab Compartida, GitHub Pages, puerta por código).

Cada actualización periódica lee: métricas, resultados, glosario y skills de esta repo, y aplica esas reglas al programa nuevo. Nada de eso vive solo en local.
