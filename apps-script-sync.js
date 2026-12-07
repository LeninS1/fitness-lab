// Fitness Lab - Sync Sheets <-> App (Apps Script)
// Pegar en Extensions > Apps Script del archivo Programa Base, desplegar como Web App (Execute as: Me, Access: Anyone with link)
// Regla de formato (Lenin, 6 Dic): primera letra en mayúscula siempre. Tipo solo Gym / Carrera / Movilidad. Estado solo Programado.
// Columnas Programa Base Dic 2026 (A:M):
// A Ciclo/Mes, B Semana, C Día, D Bloque del día, E Sesión, F Tipo, G Objetivo, H Volumen objetivo, I Intensidad objetivo, J Estado, K Calentamiento, L Descanso, M Indicaciones
// Columnas Control diario (A:Q):
// A Fecha, B Sueño score, C Sueño horas, D FC reposo, E HRV, F Body Battery, G Readiness, H Carga aguda, I Entrenamiento, J Duración, K RPE, L Carga sesión, M Energía, N Dolor, O Motivación, P Observaciones, Q Ajuste
//
// CONTRATO CON LA APP (lo que la app ya llama; si el servidor no lo tiene, la app lo dice con honestidad):
// - GET ?code=XXXX .................... sesiones del atleta + metrics (última fila de su control).
// - GET ?code=XXXX&action=profiles ..... { ok, athlete, profile, profiles } — nombre y foto guardados de ESE atleta.
// - GET ?code=XXXX&action=updateMetrics { ok, athlete, fecha, metrics, metrics_detalle, sin_dato } — solo lee la última fila
//   no vacía del control del atleta; no inventa ni copia el día anterior. Si no hay fila, todo es "sin dato".
// - POST {action:'saveProfile', code, name, photo} .. guarda nombre y foto del atleta (ver PERFILES abajo).
// - POST {code, fecha, sueno_score, ...} ............ check-in: anexa una fila A:Q al control del atleta.
// La foto que manda la app es un data URL JPEG máx. 320 px (profilePhotoFromFile), nunca un blob: local.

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
const ATHLETE_NAMES = { lenin: 'Lenin Santana', sebastian: 'Sebastián Santana', temo: 'Temo Girón', ricardo: 'Ricardo Madrid' };
const TYPE_MAP = { 'Gym': 'gym', 'Carrera': 'run', 'Movilidad': 'mobility' };
const DAY_MAP = { 'Lunes': 1, 'Martes': 2, 'Miércoles': 3, 'Jueves': 4, 'Viernes': 5, 'Sábado': 6, 'Domingo': 0 };
const TZ = 'America/Mexico_City';

// ACCESO PERSONAL (Lenin, 6 Dic): cada atleta entra con un código de 4 dígitos que Lenin le da.
// El código NO vive en la app (el link público expondría la lista). Vive solo en el archivo privado
// "Fitness Lab - Accesos (Privado - Solo Lenin)" id 1m7J8IiiHLzH0r_TivM-Y4ZmwdV9HRY5AQdEFjE82Df0, que NO se comparte con los atletas.
// El Apps Script, que corre como Lenin, lee ese archivo, valida el código y devuelve SOLO ese atleta.
// Si se le olvida, Lenin lo busca ahí y se lo vuelve a dar. Cuando seamos más, se migra a login con correo de Google.
const ACCESOS_ID = '1m7J8IiiHLzH0r_TivM-Y4ZmwdV9HRY5AQdEFjE82Df0';

// PERFILES (persistencia entre dispositivos): pestaña "Perfiles" en ese mismo archivo privado.
// A Atleta (lenin/sebastian/temo/ricardo), B Nombre, C Foto, D Actualizado,
// E Edad, F Peso, G Estatura, H Disciplina, I Foco.
// La foto se guarda como data URL JPEG (si cabe en la celda, < 40.000 caracteres) o como URL de Drive
// (carpeta "Fitness Lab - Fotos de perfil", acceso con enlace) si es más grande. En ambos casos el
// valor devuelto sirve directamente como src de <img>. NUNCA se guardan códigos aquí ni se devuelven
// perfiles de otros atletas: cada código solo ve su propio perfil.
const PERFILES_SHEET = 'Perfiles';
const PHOTO_CELL_LIMIT = 40000;
const PHOTO_FOLDER = 'Fitness Lab - Fotos de perfil';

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

// ---------- Métricas del reloj: última fila no vacía del control ----------
// La fila A:Q es lo que deposita el proceso de Garmin (GitHub Action cada mañana 07:00 CDMX)
// o el check-in del atleta. Este handler SOLO LEE esa fila: no llama a Garmin Connect (el Apps
// Script no tiene credenciales ni API oficial de Garmin) y no inventa nada. Si el control está
// vacío (0 filas, estado al 7 Dic 2026), todo vuelve como "sin dato" y la app lo muestra así.
// VO2 máx y altitud NO viven en el control A:Q (no hay columna para ellos): vuelven siempre
// como sin dato hasta que el proceso de Garmin los deposite en alguna hoja que este script lea.
function readLastMetrics(athlete) {
  const id = CONTROL_FILES[athlete];
  if (!id) return null;
  const ss = SpreadsheetApp.openById(id);
  const sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  if (!sheet) return null;
  const rows = sheet.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) {
    const r = rows[i];
    if (!r[0] && !r[1] && !r[3]) continue; // fila vacía: sin fecha, sin sueño y sin FC
    const fecha = fmtDate(r[0]);
    const val = function (idx) { return (r[idx] === '' || r[idx] === null) ? null : r[idx]; };
    const flat = {
      sueno_score: numOrNull(val(1)), sueno_horas: numOrNull(val(2)),
      fc_reposo: numOrNull(val(3)), hrv: numOrNull(val(4)),
      body_battery: numOrNull(val(5)), readiness: numOrNull(val(6)),
      carga_aguda: numOrNull(val(7)),
      vo2: null, altitud: null
    };
    const detalle = {};
    const sinDato = [];
    Object.keys(flat).forEach(function (k) {
      detalle[k] = { value: flat[k], fecha: fecha };
      if (flat[k] === null) sinDato.push(k);
    });
    return { fecha: fecha, metrics: flat, metrics_detalle: detalle, sin_dato: sinDato };
  }
  return null; // solo encabezado, 0 filas con datos
}

function handleUpdateMetrics(e) {
  const athlete = athleteFromCode(e.parameter.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const m = readLastMetrics(athlete);
  if (!m) {
    return json({
      ok: true, athlete: athlete, action: 'updateMetrics', fecha: null, metrics: null,
      metrics_detalle: null,
      sin_dato: ['sueno_score', 'sueno_horas', 'fc_reposo', 'hrv', 'body_battery', 'readiness', 'carga_aguda', 'vo2', 'altitud'],
      resumen: 'Sin dato: todavía no hay ninguna fila de métricas en tu control.'
    });
  }
  return json({
    ok: true, athlete: athlete, action: 'updateMetrics', fecha: m.fecha,
    metrics: m.metrics, metrics_detalle: m.metrics_detalle, sin_dato: m.sin_dato,
    resumen: 'Métricas del ' + (m.fecha || 'sin fecha') + (m.sin_dato.length ? '. Sin dato: ' + m.sin_dato.join(', ') + '.' : '.')
  });
}

// ---------- Perfiles ----------
function getPerfilesSheet(create) {
  const ss = SpreadsheetApp.openById(ACCESOS_ID);
  let sheet = ss.getSheetByName(PERFILES_SHEET);
  if (!sheet && create) {
    sheet = ss.insertSheet(PERFILES_SHEET);
    sheet.appendRow(['Atleta', 'Nombre', 'Foto', 'Actualizado', 'Edad', 'Peso', 'Estatura', 'Disciplina', 'Foco']);
  }
  return sheet;
}

function readProfile(athlete) {
  const sheet = getPerfilesSheet(false);
  if (!sheet) return null;
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === athlete) {
      return {
        name: rows[i][1] || ATHLETE_NAMES[athlete],
        photo: rows[i][2] || '',
        updated: rows[i][3] ? String(rows[i][3]) : '',
        edad: rows[i][4] || '', peso: rows[i][5] || '', estatura: rows[i][6] || '',
        disciplina: rows[i][7] || '', foco: rows[i][8] || ''
      };
    }
  }
  return null;
}

function handleProfiles(e) {
  const athlete = athleteFromCode(e.parameter.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const profile = readProfile(athlete);
  const profiles = {};
  if (profile) profiles[athlete] = profile;
  return json({ ok: true, athlete: athlete, profile: profile, profiles: profiles });
}

function storePhoto(athlete, photo, oldPhoto) {
  // photo: data URL JPEG de la app, URL http(s) ya guardada, o '' para quitarla.
  if (!photo) { trashOldPhoto(oldPhoto); return ''; }
  if (photo.indexOf('http') === 0) return photo; // ya es URL de Drive
  if (photo.length < PHOTO_CELL_LIMIT) { trashOldPhoto(oldPhoto); return photo; }
  // No cabe en la celda (límite 50.000 caracteres): subir a Drive y guardar la URL.
  const m = photo.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/);
  if (!m) return photo; // no es data URL reconocible: se guarda tal cual
  const blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], 'perfil-' + athlete + '.jpg');
  let folder = null;
  const folders = DriveApp.getFoldersByName(PHOTO_FOLDER);
  folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(PHOTO_FOLDER);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  trashOldPhoto(oldPhoto);
  return 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w320';
}

function trashOldPhoto(oldPhoto) {
  try {
    if (!oldPhoto || oldPhoto.indexOf('drive.google.com') === -1) return;
    const m = oldPhoto.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (m) DriveApp.getFileById(m[1]).setTrashed(true);
  } catch (err) { /* la foto vieja queda en Drive; no bloquea el guardado */ }
}

function handleSaveProfile(body) {
  const athlete = athleteFromCode(body.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const name = String(body.name || '').trim().replace(/\s+/g, ' ');
  if (!name) return json({ ok: false, error: 'Escribe un nombre para guardar.' });
  const old = readProfile(athlete);
  const photo = storePhoto(athlete, String(body.photo || ''), old ? old.photo : '');
  const now = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
  const row = [
    athlete, name, photo, now,
    body.edad || (old ? old.edad : ''), body.peso || (old ? old.peso : ''),
    body.estatura || (old ? old.estatura : ''), body.disciplina || (old ? old.disciplina : ''),
    body.foco || (old ? old.foco : '')
  ];
  const sheet = getPerfilesSheet(true);
  const rows = sheet.getDataRange().getValues();
  let found = -1;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === athlete) { found = i + 1; break; }
  }
  if (found > 0) sheet.getRange(found, 1, 1, row.length).setValues([row]);
  else sheet.appendRow(row);
  const profile = readProfile(athlete);
  return json({ ok: true, athlete: athlete, sincronizado: true, profile: profile, profiles: (function (o) { o[athlete] = profile; return o; })({}) });
}

// ---------- Principal ----------
function doGet(e) {
  const p = e.parameter || {};
  if (p.action === 'profiles') return handleProfiles(e);
  if (p.action === 'updateMetrics') return handleUpdateMetrics(e);
  const athlete = athleteFromCode(p.code || '');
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
  const m = readLastMetrics(athlete);
  return json({
    ok: true, athlete: athlete, header: header, sessions: sessions,
    metrics: m ? m.metrics : null, metrics_fecha: m ? m.fecha : null,
    metrics_detalle: m ? m.metrics_detalle : null, sin_dato: m ? m.sin_dato : null
  });
}

function doPost(e) {
  // Recibe JSON con scores del check-in y los anexa al archivo de control del atleta, en el orden exacto A:Q.
  // También recibe {action:'saveProfile', ...} para guardar nombre y foto del perfil.
  const body = JSON.parse(e.postData.contents);
  if (body.action === 'saveProfile') return handleSaveProfile(body);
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

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function fmtDate(v) {
  if (!v) return null;
  if (Object.prototype.toString.call(v) === '[object Date]') return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return String(v);
}

function numOrNull(v) {
  if (v === null || v === '' || v === undefined) return null;
  const n = Number(v);
  return isNaN(n) ? null : n;
}
