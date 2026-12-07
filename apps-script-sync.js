// Fitness Lab - Sync Sheets <-> App (Apps Script)
// Pegar en Extensions > Apps Script del archivo Programa Base, desplegar como Web App (Execute as: Me, Access: Anyone with link)
// Regla de formato (Lenin, 6 Dic): primera letra en mayúscula siempre. Tipo solo Gym / Carrera / Movilidad. Estado solo Programado.
// Columnas Programa Base Dic 2026 (A:K):
// A Ciclo/Mes, B Semana, C Día, D Bloque del día, E Sesión, F Tipo, G Objetivo, H Volumen objetivo, I Intensidad objetivo, J Estado, K Calentamiento
// Columnas Control diario (A:Q):
// Fecha, Sueño score, Sueño horas, FC reposo, HRV, Body Battery, Readiness, Carga aguda, Entrenamiento, Duración, RPE, Carga sesión, Energía, Dolor, Motivación, Observaciones, Ajuste

const PROGRAM_FILES = {
  // id de cada archivo Programa Base, uno por atleta, siempre
  lenin: '17bXYM_7SAScXnYY1tHROySGIAm1qHdWE_Cl0bwntMI8',
  sebastian: '1SEoehj7fRVpNIAelcB8xSi4fuDa67PA4ORBkCvDmuvw',
  temo: '18JXNWvmoTUNmVFyi8SxgN3vAuBcPjoo0Z90IaCJgIwY',
  ricardo: '1aUl2fLZ-tXISGlvJc9OCe_nYO-1S2IRmIrBTivM-qwg'
};
const CONTROL_FILES = {
  lenin: '1C03yIE_KU6hMxDZW0RMe9PbAvelJjgECk1q_AIUbdjU',
  sebastian: '1rmcMUZB-itXG48siVDIj4z8-QM4NdiaxVv-2e4ClbhQ',
  temo: '1EiQXjmhvkZXZQ_MSMVws0LpjkmHY9_62k7FsAa76nW8',
  ricardo: '128wncsTz_rBfkhpVT9gdyss7JcOpBOG4mO7W5Sdc0Fw'
};
const TYPE_MAP = { 'Gym': 'gym', 'Carrera': 'run', 'Movilidad': 'mobility' };
const DAY_MAP = { 'Lunes': 1, 'Martes': 2, 'Miércoles': 3, 'Jueves': 4, 'Viernes': 5, 'Sábado': 6, 'Domingo': 0 };

// ACCESO PERSONAL (Lenin, 6 Dic): cada atleta entra con un código de 4 dígitos que Lenin le da.
// El código NO vive en la app (el link público expondría la lista). Vive solo en el archivo privado
// "Fitness Lab - Accesos (Privado - Solo Lenin)" id 1m7J8IiiHLzH0r_TivM-Y4ZmwdV9HRY5AQdEFjE82Df0, que NO se comparte con los atletas.
// El Apps Script, que corre como Lenin, lee ese archivo, valida el código y devuelve SOLO ese atleta.
// Si se le olvida, Lenin lo busca ahí y se lo vuelve a dar. Cuando seamos más, se migra a login con correo de Google.
const ACCESOS_ID = '1m7J8IiiHLzH0r_TivM-Y4ZmwdV9HRY5AQdEFjE82Df0';
function athleteFromCode(code) {
  const ss = SpreadsheetApp.openById(ACCESOS_ID);
  const rows = ss.getSheetByName('Accesos').getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).trim() === String(code).trim()) {
      const name = String(rows[i][0]).toLowerCase();
      if (name.includes('lenin')) return 'lenin';
      if (name.includes('sebastián') || name.includes('sebastian')) return 'sebastian';
      if (name.includes('temo')) return 'temo';
      if (name.includes('ricardo')) return 'ricardo';
    }
  }
  return null;
}

function doGet(e) {
  const athlete = athleteFromCode(e.parameter.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const id = PROGRAM_FILES[athlete];
  if (!id) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(id);
  const sheet = ss.getSheetByName('Programa Base Dic 2026');
  const rows = sheet.getDataRange().getValues();
  const header = rows[0];
  const sessions = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r[0] || !r[2]) continue; // sin ciclo o sin día, se omite
    if (r[9] === 'Cancelado') continue; // Estado Cancelado no se importa
    const dayName = String(r[2]).split(' ')[0];
    sessions.push({
      cycle: r[0], week: r[1], day: r[2], weekday: DAY_MAP[dayName] ?? null,
      block: r[3], session: r[4], type: TYPE_MAP[r[5]] || null, type_label: r[5],
      goal: r[6], volume: r[7], intensity: r[8], status: r[9], warmup: r[10] || '',
      descanso: r[11] || '', indicaciones: r[12] || ''
    });
  }
  return json({ ok: true, athlete: athlete, header: header, sessions: sessions });
}

function doPost(e) {
  // Recibe JSON con scores del check-in y los anexa al archivo de control del atleta, en el orden exacto A:Q
  const body = JSON.parse(e.postData.contents);
  const athlete = athleteFromCode(body.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const id = CONTROL_FILES[athlete];
  if (!id) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(id);
  const names = { lenin: 'Lenin Santana', sebastian: 'Sebastián Santana', temo: 'Temo Girón', ricardo: 'Ricardo Madrid' };
  const sheet = ss.getSheetByName(names[athlete]);
  const row = [body.fecha, body.sueno_score, body.sueno_horas, body.fc_reposo, body.hrv, body.body_battery, body.readiness, body.carga_aguda, body.entrenamiento, body.duracion, body.rpe, body.carga_sesion, body.energia, body.dolor, body.motivacion, body.observaciones, body.ajuste];
  sheet.appendRow(row);
  return json({ ok: true, athlete: athlete, row: sheet.getLastRow() });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
