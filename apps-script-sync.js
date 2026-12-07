// Fitness Lab - Sync Sheets <-> App (Apps Script) — v2 BORRADOR PREPARADO 7 Dic 2026
// Pegar COMPLETO en Extensions > Apps Script del archivo Programa Base,
// luego Implementar > Nueva implementación (Execute as: Me, Access: Anyone with link).
// Novedad vs la versión de la repo: handlers que la app ya llama y que no existían en ningún script:
//   GET  ?action=updateMetrics&athlete=lenin[&code=...]  -> {ok:true, metrics:{...}} (última fila del control del atleta)
//   GET  ?action=profiles[&code=...]                     -> {profiles:{lenin:{name,photo}, ...}}
//   POST {action:"saveProfile", athlete, code, name, photo} -> {ok:true} (hoja "Perfiles" del archivo de Accesos)
//   POST {action:"depositMetrics", token, athlete, ...}  -> {ok:true} (para el workflow de Garmin: anexa/actualiza la fila de la fecha en el control)
// Seguridad: si llega code, se valida contra Accesos y debe coincidir con el atleta pedido.
// Sin code se sirve igual SOLO porque la puerta está desactivada temporalmente; al reactivarla, exigir código siempre.
// depositMetrics exige el token guardado en Propiedades del script (METRICS_TOKEN), nunca en la repo ni en Sheets.

// Columnas Programa Base Dic 2026 (A:M): ... K Calentamiento, L Descanso, M Indicaciones
// Columnas Control diario (A:AJ; A:Q originales intactas, R:AJ métricas del reloj ampliadas 7 Dic 2026):
// Fecha, Sueño score, Sueño horas, FC reposo, HRV, Body Battery, Readiness, Carga aguda, Entrenamiento, Duración, RPE, Carga sesión, Energía, Dolor, Motivación, Observaciones, Ajuste

const PROGRAM_FILES = {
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
const ATHLETE_NAMES = { lenin: 'Lenin Santana', sebastian: 'Sebastián Santana', temo: 'Temo Girón', ricardo: 'Ricardo Madrid' };
const TYPE_MAP = { 'Gym': 'gym', 'Carrera': 'run', 'Movilidad': 'mobility' };
const DAY_MAP = { 'Lunes': 1, 'Martes': 2, 'Miércoles': 3, 'Jueves': 4, 'Viernes': 5, 'Sábado': 6, 'Domingo': 0 };

const ACCESOS_ID = '1m7J8IiiHLzH0r_TivM-Y4ZmwdV9HRY5AQdEFjE82Df0';
function athleteFromCode(code) {
  if (!code) return null;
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
// Valida el código si viene; si no viene, permite (puerta desactivada temporalmente).
// Devuelve el atleta del código o null; el llamador decide.
function checkedAthlete(code) {
  if (!code) return null;
  return athleteFromCode(code);
}

function doGet(e) {
  const action = (e.parameter.action || '').trim();
  if (action === 'profiles') return getProfiles(e);
  if (action === 'updateMetrics') return getUpdateMetrics(e);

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
    if (!r[0] || !r[2]) continue;
    if (r[9] === 'Cancelado') continue;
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
  const body = JSON.parse(e.postData.contents);
  const action = (body.action || '').trim();
  if (action === 'saveProfile') return postSaveProfile(body);
  if (action === 'depositMetrics') return postDepositMetrics(body);

  const athlete = athleteFromCode(body.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const id = CONTROL_FILES[athlete];
  if (!id) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(id);
  const sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  const row = [body.fecha, body.sueno_score, body.sueno_horas, body.fc_reposo, body.hrv, body.body_battery, body.readiness, body.carga_aguda, body.entrenamiento, body.duracion, body.rpe, body.carga_sesion, body.energia, body.dolor, body.motivacion, body.observaciones, body.ajuste];
  sheet.appendRow(row);
  return json({ ok: true, athlete: athlete, row: sheet.getLastRow() });
}

// ---- Perfiles sincronizados (nombre y foto entre dispositivos) ----
// Hoja "Perfiles" en el archivo de Accesos: A athlete, B name, C photo.
// La foto viaja como data URL reducido por la app; si es muy larga para una celda
// (límite 50,000 caracteres), se guarda el archivo en Drive y se guarda la URL.
function perfilesSheet_() {
  const ss = SpreadsheetApp.openById(ACCESOS_ID);
  let sheet = ss.getSheetByName('Perfiles');
  if (!sheet) {
    sheet = ss.insertSheet('Perfiles');
    sheet.appendRow(['athlete', 'name', 'photo']);
  }
  return sheet;
}
function photoToStore_(athlete, photo) {
  if (!photo) return '';
  if (photo.indexOf('data:image') !== 0) return photo; // ya es URL
  if (photo.length <= 40000) return photo;
  const parts = photo.split(',');
  const mime = (parts[0].match(/data:(.*?);/) || [])[1] || 'image/jpeg';
  const blob = Utilities.newBlob(Utilities.base64Decode(parts[1] || ''), mime, 'perfil-' + athlete + '.jpg');
  const folderName = 'Fitness Lab - Perfiles';
  let folder;
  const found = DriveApp.getFoldersByName(folderName);
  folder = found.hasNext() ? found.next() : DriveApp.createFolder(folderName);
  const existing = folder.getFilesByName('perfil-' + athlete + '.jpg');
  let file;
  if (existing.hasNext()) { file = existing.next(); file.setContent(blob); }
  else { file = folder.createFile(blob); }
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return file.getUrl();
}
function getProfiles(e) {
  const code = e.parameter.code || '';
  if (code && !checkedAthlete(code)) return json({ ok: false, error: 'Código no válido' });
  const sheet = perfilesSheet_();
  const rows = sheet.getDataRange().getValues();
  const profiles = {};
  for (let i = 1; i < rows.length; i++) {
    const key = String(rows[i][0] || '').trim();
    if (!key) continue;
    profiles[key] = { name: String(rows[i][1] || ''), photo: String(rows[i][2] || '') };
  }
  return json({ ok: true, profiles: profiles });
}
function postSaveProfile(body) {
  const athlete = String(body.athlete || '').trim();
  const code = body.code || '';
  if (code) {
    const checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!ATHLETE_NAMES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const name = String(body.name || '');
  const photo = photoToStore_(athlete, String(body.photo || ''));
  const sheet = perfilesSheet_();
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === athlete) {
      sheet.getRange(i + 1, 2).setValue(name);
      sheet.getRange(i + 1, 3).setValue(photo);
      return json({ ok: true, saved: true, athlete: athlete });
    }
  }
  sheet.appendRow([athlete, name, photo]);
  return json({ ok: true, saved: true, athlete: athlete });
}

// ---- Métricas del reloj ----
// Columnas del control (A:AJ, ampliadas 7 Dic 2026; A:Q intactas):
// A Fecha, B Sueño score, C Sueño horas, D FC reposo, E HRV, F Body Battery,
// G Readiness, H Carga aguda, I:Q check-in del atleta (Entrenamiento...Ajuste),
// R HRV semanal, S HRV baseline bajo, T HRV baseline alto, U BB cargado,
// V BB drenado, W BB máx, X BB mín, Y Estrés promedio, Z Estrés máx,
// AA SpO2 promedio, AB Respiración promedio, AC Pasos, AD Distancia,
// AE Kcal totales, AF Minutos intensidad, AG Sueño profundo, AH Sueño REM,
// AI Sueño ligero, AJ VO2máx.
// Lee la última fila con datos del control del atleta y la devuelve en los nombres que la app acepta.
function getUpdateMetrics(e) {
  const athlete = String(e.parameter.athlete || '').trim();
  const code = e.parameter.code || '';
  if (code) {
    const checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]);
  const sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  const rows = sheet.getDataRange().getValues();
  let last = null;
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (r[0] || r[1] || r[3] || r[4] || r[5] || r[6]) last = r;
  }
  if (!last) return json({ ok: false, error: 'Sin datos todavía en el control de este atleta' });
  const fecha = last[0] instanceof Date ? Utilities.formatDate(last[0], Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(last[0] || '');
  const v = function(i) { return (last[i] === undefined || last[i] === null) ? '' : last[i]; };
  return json({
    ok: true, athlete: athlete, fecha: fecha,
    metrics: {
      fcReposo: last[3], fcReposoAt: fecha,
      hrv: last[4], bodyBattery: last[5], readiness: last[6],
      sleepScore: last[1], sleepHours: last[2],
      vo2: v(35), vo2At: v(35) === '' ? '' : fecha, altitud: '', altitudLugar: '',
      hrvSemanal: v(17), hrvBaselineBajo: v(18), hrvBaselineAlto: v(19),
      bbCargado: v(20), bbDrenado: v(21), bbMax: v(22), bbMin: v(23),
      estresPromedio: v(24), estresMax: v(25),
      spo2Promedio: v(26), respiracionPromedio: v(27),
      pasos: v(28), distanciaKm: v(29), kcalTotales: v(30),
      minutosIntensidad: v(31),
      suenoProfundoH: v(32), suenoRemH: v(33), suenoLigeroH: v(34)
    }
  });
}
// Depósito para el workflow de Garmin (GitHub Actions): anexa o actualiza la fila de la fecha.
// Exige token en Propiedades del script: METRICS_TOKEN. Campos aceptados:
// fecha, sueno_score, sueno_horas, fc_reposo, hrv, body_battery, readiness, carga_aguda
// (A:H) y los ampliados R:AJ (hrv_semanal, hrv_baseline_bajo/alto, bb_cargado,
// bb_drenado, bb_max, bb_min, estres_promedio, estres_max, spo2_promedio,
// respiracion_promedio, pasos, distancia_km, kcal_totales, minutos_intensidad,
// sueno_profundo_h, sueno_rem_h, sueno_ligero_h, vo2max).
// Al actualizar una fila existente NUNCA toca I:Q (datos del check-in del atleta).
function postDepositMetrics(body) {
  const expected = PropertiesService.getScriptProperties().getProperty('METRICS_TOKEN');
  if (!expected || String(body.token || '') !== expected) return json({ ok: false, error: 'Token no válido' });
  const athlete = String(body.athlete || 'lenin').trim();
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]);
  const sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  const fecha = String(body.fecha || '');
  const g = function(k) { return body[k] ?? ''; };
  const watch = [fecha, g('sueno_score'), g('sueno_horas'), g('fc_reposo'), g('hrv'), g('body_battery'), g('readiness'), g('carga_aguda')];
  const extra = [g('hrv_semanal'), g('hrv_baseline_bajo'), g('hrv_baseline_alto'), g('bb_cargado'), g('bb_drenado'), g('bb_max'), g('bb_min'), g('estres_promedio'), g('estres_max'), g('spo2_promedio'), g('respiracion_promedio'), g('pasos'), g('distancia_km'), g('kcal_totales'), g('minutos_intensidad'), g('sueno_profundo_h'), g('sueno_rem_h'), g('sueno_ligero_h'), g('vo2max')];
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const cell = rows[i][0] instanceof Date ? Utilities.formatDate(rows[i][0], Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(rows[i][0] || '');
    if (cell === fecha) {
      const keep = rows[i].slice(8, 17);
      while (keep.length < 9) keep.push('');
      const full = watch.concat(keep, extra);
      sheet.getRange(i + 1, 1, 1, full.length).setValues([full]);
      return json({ ok: true, saved: true, athlete: athlete, row: i + 1 });
    }
  }
  const row = watch.concat(['', '', '', '', '', '', '', '', ''], extra);
  sheet.appendRow(row);
  return json({ ok: true, saved: true, athlete: athlete, row: sheet.getLastRow() });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
