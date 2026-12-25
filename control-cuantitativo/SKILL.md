# Skill borrador: control cuantitativo semanal HYROX

Cuando Lenin pida el contraste semanal (o cada domingo), Muse:
1. Lee el export de `metricas.csv` (fuente de verdad: Google Sheets
   ENTORNO DE ENTRENAMIENTO / METRICAS, una fila por dia).
2. Corre `reporte_semanal.py` y reporta en 3 niveles:
   - Diario: ultimo sueno, HRV, FC reposo, Body Battery, Readiness.
   - Semanal: carga aguda 7d, cronica 28d, ACWR, monotonia/strain,
     promedios 7d, totales (km, Z2 carrera+erg, sesiones).
   - Bloque 4 semanas: tendencia de ritmo, fuerza y tests.
3. Umbrales (6 Dic 2026): aguda 750-1000 verde; ACWR 0.8-1.3 verde,
   <0.8 subentrenar, >1.5 rojo; Readiness <40 o Body Battery <50 ->
   recortar hoy 30-40%. Nunca mas de +10% de carga semana a semana.
4. Fuentes manuales, sin API: Garmin se anota/exporta a mano, Coros
   exporta FIT/TCX por correo, TrueCoach se anota a mano.
   Sesion sin anotar en TrueCoach NO significa sesion saltada.
   El ajuste por sesión lo decide la pestaña Contraste de la app con
   reglas personales; ver `GLOSARIO-CONTRASTE.md`, que manda si difieren.
5. Nunca inventar datos faltantes: reportar "sin dato".
   Ajuste diario con Garmin de la manana anterior, nunca plan fijo absoluto.
