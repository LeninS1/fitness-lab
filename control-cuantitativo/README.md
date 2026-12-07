# Control cuantitativo HYROX — borrador listo para aprobar (6 Dic 2026)

Propuesta hibrida (no solo GitHub + skill, porque Garmin/Coros/TrueCoach
no tienen API publica simple para jalar datos solos):

1. **Google Sheets** en ENTORNO DE ENTRENAMIENTO / METRICAS = fuente de verdad,
   una fila por dia. Plantilla: `metricas.csv` (columnas ya definidas).
2. **Script Python** `reporte_semanal.py`: carga aguda/cronica, ACWR,
   monotonia/strain, promedios 7d y semaforo. Lee el CSV exportado.
3. **Skill** `SKILL.md`: como Muse corre el contraste cada semana,
   que umbrales usa y que ajuste recomienda.

Pendiente de Lenin: crear el repo en GitHub con estos archivos y la Sheet
en Drive. Nada de eso se creo todavia; esto es el borrador local verificado.

Intervalos: diario para decidir hoy, semanal para medir progreso
(ventana principal), bloque de 4 semanas para tendencia real.

## Actualizacion automatica de las metricas del reloj (7 Dic 2026)

Ya no es solo manual cada manana. La operacion vive en GitHub:

- **Workflow:** `.github/workflows/actualizar-metricas-garmin.yml`
  - Automatico cada dia a las 07:00 CDMX (cron `0 13 * * *` UTC).
  - Manual cuando Lenin lo pida: GitHub > Actions >
    "Actualizar metricas Garmin" > Run workflow (con fecha opcional).
- **Script:** `leer_metricas_garmin.py` — lee Garmin Connect con
  `python-garminconnect` (API no oficial, solo lectura) y actualiza
  `metricas.csv` (upsert por fecha, solo columnas del reloj) y
  `ultimas-metricas.json` (ultima lectura, con fecha y `sin_dato`).
  Lo que Garmin no midio queda sin dato, nunca se inventa.
- **Que actualiza:** FC reposo, HRV, sueno (score y horas),
  Body Battery de la manana, Readiness, VO2max (solo fecha, solo si
  hay GPS), carga aguda 7d.
- **Secrets (nunca en la repo):** en GitHub > Settings > Secrets and
  variables > Actions: `GARMIN_EMAIL` y `GARMIN_PASSWORD`
  (cuenta de Lenin, solo su cuenta; para otros atletas la via es el
  archivo .FIT, no este workflow).
- **Si falla:** si Garmin pide MFA / captcha o cambia endpoints, el
  login falla, el workflow falla sin escribir nada y queda visible en
  Actions. En ese caso, anotar la lectura matutina a mano en Sheets.
- **Probar sin red:** `python3 leer_metricas_garmin.py --self-test`.
