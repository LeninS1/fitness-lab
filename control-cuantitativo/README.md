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
