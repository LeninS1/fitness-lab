// Fitness Lab - Sync Sheets <-> App (Apps Script) — v2 BORRADOR PREPARADO 7 Dic 2026
// Pegar COMPLETO en Extensions > Apps Script del archivo Programa Base,
// luego Implementar > Nueva implementación (Execute as: Me, Access: Anyone with link).
// Novedad vs la versión de la repo: handlers que la app ya llama y que no existían en ningún script:
//   GET  ?action=updateMetrics&athlete=lenin[&code=...]  -> {ok:true, metrics:{...}} (última fila del control del atleta)
//   GET  ?action=profiles[&code=...]                     -> {profiles:{lenin:{name,photo}, ...}}
//   POST {action:"saveProfile", athlete, code, name, photo} -> {ok:true} (hoja "Perfiles" del archivo de Accesos)
//   POST {action:"saveCheckin", code, entry?, contraste?} -> {ok:true, checkin, contraste} (check-in al control del día; respuestas a la pestaña «Contraste»; ver GLOSARIO-CONTRASTE.md)
//   POST {action:"perfilAtleta", code} -> {ok:true, perfil:{...}} (datos personales de «Perfil y objetivos»; ver GLOSARIO-PERFIL.md)
//   POST {action:"depositMetrics", token, athlete, ...}  -> {ok:true} (para el workflow de Garmin: anexa/actualiza la fila de la fecha en el control)
//   GET  ?action=largoCodigo -> {ok:true, largo} (cuántos dígitos llevan los códigos)
//   GET  ?action=archivosReloj&code=... -> {ok:true, archivos:{csv, ultimas, bandeja}}
//   POST {action:"estadoReloj", token, athlete[, archivos]} -> guarda o devuelve esos archivos (workflow de Garmin)
//   POST {action:"saveScores", athlete, code, fecha, dia, scores:[{dia,bloque,ejercicio,score,estado}]} -> {ok:true, saved:true} (botón «Entrenamiento finalizado»: una fila por día en el control del atleta, detalle por bloque en Observaciones P; ver GLOSARIO-FINALIZAR-ENTRENAMIENTO.md)
// Seguridad (25 Dic 2026): ningún dato de un atleta sale ni entra sin código válido, y el código
// debe ser del atleta pedido (ver «Puerta»). Los procesos automáticos usan METRICS_TOKEN.
// Sin código solo quedan la búsqueda de videos, el largo de los códigos y las fotos de la portada de Mechanics Lab.
// depositMetrics exige el token guardado en Propiedades del script (METRICS_TOKEN), nunca en la repo ni en Sheets.
//
// Actualización 7 Dic 2026 — el botón «Actualizar métricas» de la app ya NO
// obliga a ir a GitHub Actions:
//   POST {action:"triggerWorkflow", athlete, code} -> dispara el workflow
//     «Actualizar metricas Garmin» en GitHub (workflow_dispatch) y devuelve
//     {ok:true, dispatched:true} o {ok:true, alreadyRunning:true}.
//   GET  ?action=workflowStatus[&code=...] -> último run de ese workflow
//     {status, conclusion, created_at, html_url}; la app lo consulta cada
//     10 s hasta que termina y solo entonces llama a updateMetrics.
//   El token de GitHub vive SOLO en Propiedades del script (GITHUB_TOKEN),
//   nunca en la repo, ni en Sheets, ni en el código de la app (la app es
//   estática y pública: cualquier secreto que lleve sería público).
//   LIMITACIÓN HONESTA: el workflow solo lee la cuenta de Garmin de Lenin
//   (Secrets GARMIN_EMAIL/GARMIN_PASSWORD son solo suyos). triggerWorkflow
//   rechaza a cualquier atleta que no sea lenin; para los demás atletas la
//   vía sigue siendo el archivo .FIT o su propio workflow con sus Secrets.

// Alimentación (14 Dic 2026): GET ?action=getNutritionPlan&athlete=<atleta>[&code=...]
//   Busca el PDF más reciente en la subcarpeta Drive «Plan de
//   alimentación» de ESE atleta (NUTRITION_FOLDERS), lo convierte a
//   Google Doc temporal vía Drive API para extraer texto, lo parsea
//   con el formato fijo de Luis Angel Villafranco y manda el Doc
//   temporal a la papelera. Si extracción/parseo fallan, devuelve
//   parsed:false o partial:true con nombre, fecha y enlace del PDF:
//   nunca finge un plan que no leyó. Lenin debe pegar este script
//   completo, redesplegar y autorizar Drive cuando Google lo pida.
//   SCOPES OBLIGATORIOS en appsscript.json (Configuración del proyecto
//   > Mostrar "appsscript.json"), sin quitar los de Sheets:
//     "https://www.googleapis.com/auth/spreadsheets",
//     "https://www.googleapis.com/auth/script.external_request",
//     "https://www.googleapis.com/auth/drive",
//     "https://www.googleapis.com/auth/documents"
//   Con solo drive.readonly la conversión PDF->Doc truena con 403
//   "Request had insufficient authentication scopes" (visto 14 Dic
//   2026 en la cuenta de Temo): subir el Doc temporal, mandarlo a
//   papelera y crear carpetas exigen drive completo, y leer el Doc
//   convertido con DocumentApp exige documents. Tras pegar script y
//   manifiesto, redesplegar NUEVA VERSIÓN conservando la URL y
//   autorizar los permisos nuevos; hasta autorizar, no funciona.
//   ACTUALIZACIÓN 14 Dic 2026 noche: aun con manifiesto correcto
//   (drive+documents), Drive API activada y redespliegue, la
//   conversión siguió dando 403 en la cuenta de Temo. La llamada
//   exacta es UrlFetchApp POST a googleapis.com/upload/drive/v3/files
//   (multipart, mimeType Google Doc) con ScriptApp.getOAuthToken():
//   el token que la webapp entrega no trae el scope drive de
//   escritura aunque el manifiesto lo declare (autorización vieja
//   cacheada / versión desplegada anterior). Encontrar el PDF solo
//   exige lectura y por eso sí aparecía. Ruta robusta, sin depender
//   de esa conversión: workflow GitHub «Actualizar alimentación»
//   (alimentacion/actualizar_alimentacion.py) pide aquí el PDF en
//   base64 (action=nutritionPdf, token METRICS_TOKEN, solo lectura),
//   extrae texto con pypdf, parsea y deposita el plan
//   (action=depositNutritionPlan) en la pestaña «Alimentación» del
//   control del atleta. getNutritionPlan sirve primero ese depósito
//   si corresponde al PDF más reciente; la conversión queda solo
//   como intento secundario. El botón de la app dispara el workflow
//   con action=triggerNutritionWorkflow, parecido a métricas.

// Columnas de cada pestaña «Programa Base …» (A:M): ... K Calentamiento, L Descanso, M Indicaciones
// Columnas Control diario (A:AL; A:Q originales intactas, R:AL métricas del reloj ampliadas 7 Dic 2026):
// Fecha, Sueño score, Sueño horas, FC reposo, HRV, Body Battery, Readiness, Carga aguda, Entrenamiento, Duración, RPE, Carga sesión, Energía, Dolor, Motivación, Observaciones, Ajuste

const PROGRAM_FILES = {
  lenin: '17bXYM_7SAScXnYY1tHROySGIAm1qHdWE_Cl0bwntMI8',
  sebastian: '1SEoehj7fRVpNIAelcB8xSi4fuDa67PA4ORBkCvDmuvw',
  temo: '18JXNWvmoTUNmVFyi8SxgN3vAuBcPjoo0Z90IaCJgIwY',
  ricardo: '1aUl2fLZ-tXISGlvJc9OCe_nYO-1S2IRmIrBTivM-qwg',
  marc: '18uPmZH8V-6n2EIgoHZdjHaCXihjf5KgNzsCqkDhrT5o'
};
const CONTROL_FILES = {
  lenin: '1C03yIE_KU6hMxDZW0RMe9PbAvelJjgECk1q_AIUbdjU',
  sebastian: '1rmcMUZB-itXG48siVDIj4z8-QM4NdiaxVv-2e4ClbhQ',
  temo: '1EiQXjmhvkZXZQ_MSMVws0LpjkmHY9_62k7FsAa76nW8',
  ricardo: '128wncsTz_rBfkhpVT9gdyss7JcOpBOG4mO7W5Sdc0Fw',
  marc: '10GxapPPoVyUzmRvCzohqjinT22aDivQ1TE_sfxWqfwk'
};
const ATHLETE_NAMES = { lenin: 'Lenin Santana', sebastian: 'Sebastián Santana', temo: 'Temo Girón', ricardo: 'Ricardo Madrid', marc: 'Marc Faucon' };
const TYPE_MAP = { 'Gym': 'gym', 'Carrera': 'run', 'Movilidad': 'mobility' };
const DAY_MAP = { 'Lunes': 1, 'Martes': 2, 'Miércoles': 3, 'Jueves': 4, 'Viernes': 5, 'Sábado': 6, 'Domingo': 0 };

const ACCESOS_ID = '1m7J8IiiHLzH0r_TivM-Y4ZmwdV9HRY5AQdEFjE82Df0';

// ---- Entrenamiento de hoy (tarea 1, 8 Dic 2026) ----
// La fecha y el entrenamiento de hoy salen de Sheets, nunca a mano:
// doGet incluye todayTraining en su respuesta y además existe la
// acción GET ?action=todayTraining. El "hoy" se calcula EN EL
// SERVIDOR en zona America/Mexico_City (Utilities.formatDate), no
// con la fecha UTC del dispositivo ni del servidor.
//   todayTraining = {fecha:"yyyy-MM-dd", dia:"<día de hoy>",
//     sesion, tipo ("gym"/"run"/...), tipo_label ("Gym"/...),
//     bloque, objetivo} o null si hoy no hay fila programada.
// Coincidencia: primero exacta contra la etiqueta del día
// (etiqueta día + número + mes); si no hay, respaldo por nombre de día de
// semana ("Martes"). Las filas con Estado "Cancelado" no cuentan.
// LIMITACIÓN HONESTA: el Apps Script DESPLEGADO en producción es
// una versión vieja sin todayTraining. Este archivo es un borrador:
// Lenin debe pegarlo completo y redesplegar (Implementar > Nueva
// implementación). Hasta entonces la app usa su respaldo: derivar
// el entrenamiento de hoy de la semana ya cargada.
var DIAS_SEMANA_ES_ = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
var MESES_CORTOS_ES_GS_ = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
function normDia_(s) {
  return String(s || '').toLowerCase()
    .replace(/[áàäâ]/g, 'a').replace(/[éèëê]/g, 'e').replace(/[íìïî]/g, 'i')
    .replace(/[óòöô]/g, 'o').replace(/[úùüû]/g, 'u').replace(/ñ/g, 'n')
    .replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
}
function todayPartsMx_() {
  var now = new Date();
  var iso = Utilities.formatDate(now, 'America/Mexico_City', 'yyyy-MM-dd');
  var dowNum = Number(Utilities.formatDate(now, 'America/Mexico_City', 'u')); // 1=Lun .. 7=Dom
  var weekday = DIAS_SEMANA_ES_[dowNum % 7];
  var p = iso.split('-');
  var label = weekday + ' ' + Number(p[2]) + ' ' + MESES_CORTOS_ES_GS_[Number(p[1]) - 1];
  return { fecha: iso, weekday: weekday, label: label };
}
// Pura sobre las filas crudas de "Programa Base Dic 2026" (A:M):
// misma lógica que usa el harness de pruebas en Node.
function todayTrainingFromRows_(rows, today) {
  if (!rows || !rows.length || !today) return null;
  var exact = null, byWeekday = null;
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[0] || !r[2]) continue;
    if (r[9] === 'Cancelado') continue;
    var dia = String(r[2]).trim();
    var first = dia.split(' ')[0];
    // Respaldo por día de semana SOLO si la celda no trae número de
    // día (p. ej. "Martes" a secas): si trae fecha ("Martes 15 Dic")
    // y no es hoy, no vale como respaldo — si no, un martes de otra
    // semana pasaría por hoy cuando la fila de hoy falta o está
    // cancelada.
    if (!byWeekday && !/\d/.test(dia) && normDia_(first) === normDia_(today.weekday)) byWeekday = r;
    if (normDia_(dia) === normDia_(today.label)) { exact = r; break; }
  }
  var r = exact || byWeekday;
  if (!r) return null;
  return {
    fecha: today.fecha,
    dia: String(r[2]).trim(),
    sesion: String(r[4] || '').trim(),
    tipo: TYPE_MAP[r[5]] || null,
    tipo_label: String(r[5] || '').trim(),
    bloque: String(r[3] || '').trim(),
    objetivo: String(r[6] || '').trim()
  };
}
// ---- Programa completo del atleta (25 Dic 2026) ----
// Antes se leía una sola pestaña fija, «Programa Base Dic 2026», y los
// bloques siguientes (B2, B3, B4…) nunca llegaban a la app. Ahora se leen
// todas las pestañas visibles cuyo nombre empiece con «Programa Base»:
// basta crear la pestaña nueva en la hoja, sin tocar código.
// Si una misma fecha está en dos pestañas manda la de más a la izquierda.
var MESES_NUM_ = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, oct: 10, nov: 11, dic: 12 };
function hojasPrograma_(ss) {
  return ss.getSheets().filter(function(h) {
    return /^\s*programa base/i.test(h.getName()) && !(h.isSheetHidden && h.isSheetHidden());
  });
}
// «Viernes 1 Ene» + ciclo «Diciembre 2026» → 2027-01-01 (el año sale del ciclo).
function fechaFila_(ciclo, dia) {
  var m = normDia_(dia).match(/(\d{1,2})\s+(?:de\s+)?([a-z]{3})/);
  var mes = m ? MESES_NUM_[m[2]] : 0;
  if (!mes) return '';
  var anio, mesCiclo;
  if (ciclo instanceof Date) { anio = ciclo.getFullYear(); mesCiclo = ciclo.getMonth() + 1; }
  else {
    var c = normDia_(ciclo), y = c.match(/20\d{2}/);
    if (!y) return '';
    anio = Number(y[0]); mesCiclo = MESES_NUM_[c.slice(0, 3)] || mes;
  }
  if (mes - mesCiclo > 6) anio--; else if (mesCiclo - mes > 6) anio++;
  return anio + '-' + ('0' + mes).slice(-2) + '-' + ('0' + m[1]).slice(-2);
}
function filasPrograma_(ss) {
  var header = null, filas = [], duenoFecha = {};
  hojasPrograma_(ss).forEach(function(h) {
    var rows = h.getDataRange().getValues();
    if (!rows.length) return;
    if (!header) header = rows[0];
    for (var i = 1; i < rows.length; i++) {
      var r = rows[i];
      if (!r[0] || !r[2] || r[9] === 'Cancelado') continue;
      if (!/^(lunes|martes|miercoles|jueves|viernes|sabado|domingo)/.test(normDia_(r[2]))) continue; // notas sueltas de la hoja
      var fecha = fechaFila_(r[0], r[2]), nombre = h.getName();
      if (fecha) {
        if (duenoFecha[fecha] === undefined) duenoFecha[fecha] = nombre;
        if (duenoFecha[fecha] !== nombre) continue;
      }
      filas.push({ r: r, header: rows[0], fecha: fecha });
    }
  });
  resuelveSimuladores_(ss, filas);
  return { header: header || [], filas: filas };
}
// Los sábados que dicen «Simulador según pestaña …» se llenan con los
// octavos de esa pestaña (Fecha, Bloque, Octavos, Combinación, Estación
// Pro, Notas), escritos igual que los simuladores de diciembre.
var ESTACIONES_ = ['', '1,000 m SkiErg', '50 m Sled Push', '50 m Sled Pull', '80 m Burpee Broad Jump', '1,000 m RowErg', "200 m Farmer's Carry", '100 m Walking Lunges', '100 Wall Balls'];
var SIN_CARGA_ = { 1: true, 4: true, 5: true };
// Pestaña del programa donde vive ese día: ahí se guardan sus scores.
function hojaDelDia_(ss, fecha, dia) {
  var hojas = hojasPrograma_(ss), porDia = null;
  for (var h = 0; h < hojas.length; h++) {
    var rows = hojas[h].getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (!rows[i][2] || rows[i][9] === 'Cancelado') continue;
      if (fecha && fechaFila_(rows[i][0], rows[i][2]) === fecha) return hojas[h];
      if (!porDia && dia && normDia_(rows[i][2]) === normDia_(dia)) porDia = hojas[h];
    }
  }
  return porDia;
}
function resuelveSimuladores_(ss, filas) {
  var pendientes = filas.filter(function(f) { return f.fecha && /simulador seg[uú]n pesta/i.test(String(f.r[7] || '')); });
  if (!pendientes.length) return;
  var porFecha = {};
  ss.getSheets().forEach(function(h) {
    if (!/^\s*simuladores/i.test(h.getName())) return;
    h.getDataRange().getValues().forEach(function(r) {
      var f = r[0] instanceof Date ? Utilities.formatDate(r[0], ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd') : String(r[0] || '').trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(f)) porFecha[f] = r;
    });
  });
  pendientes.forEach(function(f) {
    var s = porFecha[f.fecha];
    var m = s && String(s[3] || '').match(/est\.?\s*([\d\s\-–]+)/i);
    if (!m) return;
    var pro = normDia_(s[4]).replace(/\s*pro$/, '').replace(/s$/, '');
    var est = (m[1].match(/[1-8]/g) || []).map(Number);
    var r = f.r.slice();
    r[4] = 'Simulador HYROX ' + est.length + ' octavos';
    r[7] = 'Workout:\n' + est.map(function(n) {
      var esPro = pro && normDia_(ESTACIONES_[n]).indexOf(pro) >= 0;
      return '- Est. ' + n + ': 1 km Run + ' + ESTACIONES_[n] + (SIN_CARGA_[n] ? '' : (esPro ? ' carga Pro' : ' carga Open'));
    }).join('\n');
    if (s[5]) r[12] = String(r[12] || '') + ' • ' + String(s[5]).trim();
    f.r = r;
  });
}
function getTodayTraining_(e) {
  var code = e.parameter.code || '';
  var athlete = athleteFromCode(code);
  if (!athlete) athlete = String(e.parameter.athlete || 'lenin').trim();
  if (!PROGRAM_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(PROGRAM_FILES[athlete]);
  const p = filasPrograma_(ss);
  return json({ ok: true, athlete: athlete, todayTraining: todayTrainingFromRows_([p.header].concat(p.filas.map(function(f) { return f.r; })), todayPartsMx_()) });
}
// ---- Puerta (25 Dic 2026) ----
// Un código corto se adivina probando si no hay límite: tras 5 fallos
// en 15 minutos (Lenin, 25 Dic 2026), o 20 en 6 horas, no se valida ninguno hasta que pase el tiempo.
// Quien ya tenga su sesión guardada sigue viendo la app mientras tanto.
var AVISO_INTENTOS_ = 'Demasiados intentos. Espera unos minutos y vuelve a probar.';
var TOPES_FALLOS_ = [{ k: 'fallos15m', max: 5, seg: 900 }, { k: 'fallos6h', max: 20, seg: 21600 }];
var CODIGO_VISTO_ = {}; // una sola lectura de Accesos por petición
function intentosAgotados_() {
  var c = CacheService.getScriptCache();
  return TOPES_FALLOS_.some(function(t) { return Number(c.get(t.k) || 0) >= t.max; });
}
function cuentaFallo_() {
  var lock = LockService.getScriptLock(), mio = lock.tryLock(3000);
  try {
    var c = CacheService.getScriptCache();
    TOPES_FALLOS_.forEach(function(t) { c.put(t.k, String(Number(c.get(t.k) || 0) + 1), t.seg); });
  } finally { if (mio) lock.releaseLock(); }
}
var SIN_CODIGO_ = ['ytSearch', 'profiles', 'largoCodigo'];
var CON_TOKEN_ = ['nutritionPdf', 'depositMetrics', 'depositNutritionPlan', 'depositVerdict', 'estadoReloj'];
var VALIDA_SOLA_ = ['perfilVectorial', 'perfilAtleta', 'saveCheckin']; // responden su propio mensaje
// null = puede pasar; si no, el error que se devuelve. Deja en p.athlete al dueño del código.
function puerta_(action, p) {
  if (SIN_CODIGO_.indexOf(action) >= 0 || VALIDA_SOLA_.indexOf(action) >= 0) return null;
  if (CON_TOKEN_.indexOf(action) >= 0) return nutritionTokenOk_(p.token) ? null : { ok: false, error: 'Token no válido' };
  var dueno = athleteFromCode(p.code);
  if (!dueno) return { ok: false, error: 'Código no válido' };
  var pedido = String(p.athlete || '').trim();
  if (pedido && pedido !== dueno) return { ok: false, error: 'Código no válido para este atleta' };
  p.athlete = dueno;
  return null;
}
function conPuerta_(fn) {
  try { return fn(); }
  catch (err) {
    if (err && err.message === AVISO_INTENTOS_) return json({ ok: false, bloqueado: true, error: AVISO_INTENTOS_ });
    throw err;
  }
}
function athleteFromCode(code) {
  code = String(code || '').trim();
  if (!/^\d{4,8}$/.test(code)) return null;
  if (CODIGO_VISTO_.hasOwnProperty(code)) return CODIGO_VISTO_[code];
  // El mismo código equivocado cuenta una sola vez: un teléfono con el código
  // viejo guardado repite varias peticiones y dejaría fuera a todos.
  var memoria = CacheService.getScriptCache(), malo = 'malo' + code;
  if (memoria.get(malo)) { if (buscaCodigo_(code) === null) return (CODIGO_VISTO_[code] = null); memoria.remove(malo); }
  if (intentosAgotados_()) throw new Error(AVISO_INTENTOS_);
  var atleta = buscaCodigo_(code);
  if (!atleta) { cuentaFallo_(); memoria.put(malo, '1', 21600); }
  return (CODIGO_VISTO_[code] = atleta);
}
function buscaCodigo_(code) {
  const ss = SpreadsheetApp.openById(ACCESOS_ID);
  const rows = ss.getSheetByName('Accesos').getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).trim() === String(code).trim()) {
      const name = String(rows[i][0]).toLowerCase();
      if (name.includes('lenin')) return 'lenin';
      if (name.includes('sebastián') || name.includes('sebastian')) return 'sebastian';
      if (name.includes('temo')) return 'temo';
      if (name.includes('ricardo')) return 'ricardo';
      if (name.includes('marc')) return 'marc';
    }
  }
  return null;
}
// Cuántos dígitos llevan los códigos: la app dibuja esas casillas. Los códigos no salen.
function getLargoCodigo_() {
  var c = CacheService.getScriptCache(), n = Number(c.get('largoCodigo') || 0);
  if (!n) {
    n = 4;
    SpreadsheetApp.openById(ACCESOS_ID).getSheetByName('Accesos').getDataRange().getValues().slice(1).forEach(function(r) {
      var t = String(r[1]).trim();
      if (/^\d{4,8}$/.test(t)) n = Math.max(n, t.length);
    });
    c.put('largoCodigo', String(n), 300);
  }
  return json({ ok: true, largo: n });
}
// SE EJECUTA A MANO desde el editor (elegir codigosNuevos y «Ejecutar»): cambia cada
// código de menos de 6 dígitos de la hoja Accesos por uno nuevo de 6, al azar y sin
// repetir. Los que ya tienen 6 no se tocan, así que correrla dos veces no hace daño.
// Después hay que darle a cada atleta el suyo: con el anterior ya no entra.
function codigosNuevos() {
  var hoja = SpreadsheetApp.openById(ACCESOS_ID).getSheetByName('Accesos');
  var filas = hoja.getDataRange().getValues(), usados = {}, cambiados = [];
  filas.forEach(function(r) { usados[String(r[1]).trim()] = true; });
  for (var i = 1; i < filas.length; i++) {
    if (!String(filas[i][0]).trim() || !/^\d{4,5}$/.test(String(filas[i][1]).trim())) continue;
    var nuevo;
    do { nuevo = String(100000 + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000); }
    while (usados[nuevo] || /^(\d)\1+$/.test(nuevo) || '0123456789 9876543210'.indexOf(nuevo) >= 0);
    usados[nuevo] = true;
    hoja.getRange(i + 1, 2).setValue(Number(nuevo));
    cambiados.push(String(filas[i][0]).trim());
  }
  CacheService.getScriptCache().remove('largoCodigo');
  Logger.log(cambiados.length ? 'Código nuevo para: ' + cambiados.join(', ') + '. Están en la hoja Accesos.' : 'Todos tenían ya 6 dígitos. No se cambió nada.');
}
// Devuelve el atleta del código o null.
function checkedAthlete(code) {
  if (!code) return null;
  return athleteFromCode(code);
}

function doGet(e) { return conPuerta_(function() { return atiendeGet_(e); }); }
function atiendeGet_(e) {
  const action = (e.parameter.action || '').trim();
  const alto = puerta_(action, e.parameter);
  if (alto) return json(alto);
  if (action === 'profiles') return getProfiles(e);
  if (action === 'largoCodigo') return getLargoCodigo_();
  if (action === 'archivosReloj') return getArchivosReloj_(e);
  if (action === 'updateMetrics') return getUpdateMetrics(e);
  if (action === 'metricsHistory') return getMetricsHistory(e);
  if (action === 'workflowStatus') return getWorkflowStatus(e);
  if (action === 'todayTraining') return getTodayTraining_(e);
  if (action === 'ytSearch') return getYtSearch_(e);
  if (action === 'getNutritionPlan') return getNutritionPlan_(e);
  if (action === 'getStreak') return getStreak_(e);
  if (action === 'getScores') return getScores_(e);
  if (action === 'nutritionPdf') return getNutritionPdf_(e);

  const athlete = athleteFromCode(e.parameter.code || '');
  if (!athlete) return json({ ok: false, error: 'Código no válido' });
  const id = PROGRAM_FILES[athlete];
  if (!id) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(id);
  const p = filasPrograma_(ss);
  const rows = [p.header].concat(p.filas.map(function(f) { return f.r; }));
  const sessions = [];
  for (let i = 0; i < p.filas.length; i++) {
    const r = p.filas[i].r, header = p.filas[i].header;
    const dayName = String(r[2]).split(' ')[0];
    sessions.push({
      date: p.filas[i].fecha, cycle: r[0], week: r[1], day: r[2], weekday: DAY_MAP[dayName] ?? null,
      block: r[3], session: r[4], type: TYPE_MAP[r[5]] || null, type_label: r[5],
      goal: r[6], volume: r[7], intensity: r[8], status: r[9], warmup: r[10] || '',
      descanso: r[11] || '', indicaciones: r[12] || '',
      // N y O hoy son «Resultados» y «ScoresJSON»: solo valen si el encabezado dice indicaciones.
      IndicacionesAccesorios: /indicaciones/i.test(String(header[13] || '')) ? (r[13] || '') : '',
      IndicacionesSkill: /indicaciones/i.test(String(header[14] || '')) ? (r[14] || '') : ''
    });
  }
  // Entrenamiento de hoy (tarea 1): calculado en el servidor en
  // America/Mexico_City. null si hoy no hay fila programada.
  const todayTraining = todayTrainingFromRows_(rows, todayPartsMx_());
  return json({ ok: true, athlete: athlete, header: p.header, sessions: sessions, todayTraining: todayTraining });
}

function doPost(e) { return conPuerta_(function() { return atiendePost_(e); }); }
function atiendePost_(e) {
  const body = JSON.parse(e.postData.contents);
  const action = (body.action || '').trim();
  const alto = puerta_(action, body);
  if (alto) return json(alto);
  if (action === 'saveProfile') return postSaveProfile(body);
  if (action === 'saveScores') return postSaveScores(body);
  if (action === 'saveCheckin') return postSaveCheckin_(body);
  if (action === 'depositVerdict') return postDepositVerdict(body);
  if (action === 'uploadAttachment') return postUploadAttachment(body);
  if (action === 'depositMetrics') return postDepositMetrics(body);
  if (action === 'estadoReloj') return postEstadoReloj_(body);
  if (action === 'triggerWorkflow') return postTriggerWorkflow(body);
  if (action === 'depositNutritionPlan') return postDepositNutritionPlan(body);
  if (action === 'triggerNutritionWorkflow') return postTriggerNutritionWorkflow(body);
  if (action === 'perfilVectorial') return postPerfilVectorial(body);
  if (action === 'perfilAtleta') return postPerfilAtleta_(body);
  /* Acción desconocida: error honesto, nunca caer al check-in.
     Sin esto, una versión vieja desplegada respondía {ok:true} a
     triggerNutritionWorkflow sin disparar el workflow y la app se
     quedaba en «Procesándolo…» (14 Dic 2026). El check-in no manda
     action, así que no se afecta. */
  if (action) return json({ ok: false, error: 'Acción no conocida en esta versión del Apps Script: ' + action + '. Pega el script nuevo completo y redespliega en Nueva versión.' });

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
  // Sin código (portada pública de Mechanics Lab) solo sale la foto, nunca el nombre.
  const code = e.parameter.code || '';
  if (code && !checkedAthlete(code)) return json({ ok: false, error: 'Código no válido' });
  const sheet = perfilesSheet_();
  const rows = sheet.getDataRange().getValues();
  const profiles = {};
  for (let i = 1; i < rows.length; i++) {
    const key = String(rows[i][0] || '').trim();
    if (!key) continue;
    profiles[key] = code ? { name: String(rows[i][1] || ''), photo: String(rows[i][2] || '') } : { photo: String(rows[i][2] || '') };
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

// ---- Scores del botón «Entrenamiento finalizado» ----
// Contrato (index.html, finishWorkout): POST {action:"saveScores", athlete,
// code, fecha, dia, scores:[{dia, bloque, ejercicio, score, estado}]}.
// Destino (GLOSARIO-FINALIZAR-ENTRENAMIENTO.md): archivo de control diario
// del atleta, pestaña con su nombre, UNA fila por día (columna A = fecha);
// el detalle por bloque va en Observaciones (P), con formato
// "Ejercicio: score 8; Ejercicio 2: sin dato". Un score vacío es
// "sin dato", nunca cero ni valor inventado. Si ya existe fila de esa
// fecha (check-in o depósito del reloj), se actualiza solo P y se
// conserva todo lo demás; nunca se anexa una segunda fila del día.
// Sin al menos un score con valor no se guarda nada y se responde
// ok:false, para que la app no muestre el ✓ de guardado.
function postSaveScores(body) {
  const athlete = String(body.athlete || '').trim();
  const code = body.code || '';
  if (code) {
    const checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const scores = Array.isArray(body.scores) ? body.scores : [];
  const conScore = scores.filter(function(s) { return String((s && s.score) || '').trim() !== '' || String((s && s.splits) || '').trim() !== '' || String((s && s.quiebres) || '').trim() !== ''; });
  if (!conScore.length) return json({ ok: false, error: 'Sin scores con valor: no se guarda nada' });
  const fecha = String(body.fecha || '').trim();
  if (!fecha) return json({ ok: false, error: 'Sin fecha' });
  const detalle = scores.map(function(s) {
    const ej = String((s && s.ejercicio) || '').trim() || 'Sin ejercicio';
    const sc = String((s && s.score) || '').trim();
    // Mecanismos diarios (22 Dic 2026): splits/quiebres estructurados
    // junto al score; vacíos no se imprimen, nunca se inventan.
    const extras = [];
    if (String((s && s.splits) || '').trim()) extras.push('splits ' + String(s.splits).trim());
    if (String((s && s.splitPostTrineo) || '').trim()) extras.push('post trineo ' + String(s.splitPostTrineo).trim());
    if (String((s && s.quiebres) || '').trim()) extras.push('quiebres ' + String(s.quiebres).trim());
    const base = sc ? (ej + ': score ' + sc) : (ej + ': sin dato');
    return extras.length ? base + ' (' + extras.join(', ') + ')' : base;
  }).join('; ');
  // Resultados en la Sheet del PROGRAMA (decisión Lenin 14 Dic 2026):
  // columna N «Resultados» de la fila del día, con los scores y los
  // links de adjuntos (los archivos viven en Drive, no en Sheets).
  var detallePrograma = detalle;
  var adj = Array.isArray(body.adjuntos) ? body.adjuntos : [];
  if (adj.length) {
    detallePrograma += ' | Adjuntos: ' + adj.map(function(a) {
      return String((a && a.ejercicio) || 'archivo') + ' ' + String((a && a.url) || '');
    }).join('; ');
  }
  try {
    var ssProg = SpreadsheetApp.openById(PROGRAM_FILES[athlete]);
    var shProg = hojaDelDia_(ssProg, fecha, body.dia);
    if (shProg) {
      if (!String(shProg.getRange(1, 14).getValue() || '').trim()) shProg.getRange(1, 14).setValue('Resultados');
      var rowsProg = shProg.getDataRange().getValues();
      var diaBuscado = normDia_(body.dia || '');
      var filaProg = -1;
      for (var pi = 1; pi < rowsProg.length; pi++) {
        if (normDia_(rowsProg[pi][2]) === diaBuscado && diaBuscado) {
          if (filaProg < 0) filaProg = pi;
          if (JSON.stringify(rowsProg[pi]).indexOf(fecha) >= 0) { filaProg = pi; break; }
        }
      }
      if (filaProg >= 0) {
        shProg.getRange(filaProg + 1, 14).setValue(detallePrograma);
        // Columna O: scores estructurados JSON para que la app los
        // lea de vuelta tal cual al recargar (16 Dic 2026: antes
        // solo se guardaban y nunca se leían, desaparecían).
        if (!String(shProg.getRange(1, 15).getValue() || '').trim()) shProg.getRange(1, 15).setValue('ScoresJSON');
        shProg.getRange(filaProg + 1, 15).setValue(JSON.stringify({ fecha: fecha, dia: body.dia || '', scores: scores }));
      }
    }
  } catch (eProg) { /* el control sigue siendo el registro principal */ }
  const ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]);
  const sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const cell = rows[i][0] instanceof Date ? Utilities.formatDate(rows[i][0], Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(rows[i][0] || '').trim();
    if (cell === fecha) {
      const nota = String(rows[i][15] || '').match(/^Nota: [^|]*/); // la nota del atleta no se pierde
      sheet.getRange(i + 1, 16).setValue((nota ? nota[0].trim() + ' | ' : '') + detalle);
      return json({ ok: true, saved: true, athlete: athlete, row: i + 1, scores: conScore.length });
    }
  }
  const row = new Array(17).fill('');
  row[0] = fecha;
  row[15] = detalle;
  sheet.appendRow(row);
  return json({ ok: true, saved: true, athlete: athlete, row: sheet.getLastRow(), scores: conScore.length });
}

// ---- Lectura de scores guardados (16 Dic 2026) ----
// La app guardaba con saveScores pero nunca leía de vuelta:
// blockScores vivía solo en memoria y al recargar desaparecían.
// getScores devuelve los scores de una fecha: primero el JSON
// estructurado de Programa col O, si no, parsea Observaciones P
// del control ("Ejercicio: score X; Ejercicio 2: sin dato").
function getScores_(e) {
  const athlete = String(e.parameter.athlete || '').trim();
  const code = e.parameter.code || '';
  if (code) { const c = checkedAthlete(code); if (!c || c !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' }); }
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const fecha = String(e.parameter.fecha || '').trim();
  const dia = normDia_(e.parameter.dia || '');
  try {
    const hojas = hojasPrograma_(SpreadsheetApp.openById(PROGRAM_FILES[athlete]));
    for (let k = 0; k < hojas.length; k++) { const shP = hojas[k]; const rp = shP.getDataRange().getValues();
      for (let i = 1; i < rp.length; i++) {
        const raw = String(rp[i][14] || '').trim(); if (!raw) continue;
        try { const j = JSON.parse(raw);
          if ((fecha && j.fecha === fecha) || (!fecha && dia && normDia_(j.dia) === dia))
            return json({ ok: true, athlete: athlete, fecha: j.fecha, dia: j.dia, scores: j.scores || [], source: 'programa-json' });
        } catch (eJ) {}
      } }
  } catch (eP) {}
  const sheet = SpreadsheetApp.openById(CONTROL_FILES[athlete]).getSheetByName(ATHLETE_NAMES[athlete]);
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const cell = rows[i][0] instanceof Date ? Utilities.formatDate(rows[i][0], Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(rows[i][0] || '').trim();
    if (fecha && cell !== fecha) continue;
    const obs = String(rows[i][15] || '').trim(); if (!obs) continue;
    const scores = obs.split(';').map(function(part) {
      const m = part.trim().match(/^(.*?):\s*score\s+(.+)$/i);
      if (m) return { ejercicio: m[1].trim(), score: m[2].trim(), estado: 'registrado' };
      const m2 = part.trim().match(/^(.*?):\s*sin dato$/i);
      return m2 ? { ejercicio: m2[1].trim(), score: '', estado: 'sin score' } : null;
    }).filter(Boolean);
    if (scores.length) return json({ ok: true, athlete: athlete, fecha: cell, scores: scores, source: 'control-observaciones' });
  }
  return json({ ok: true, athlete: athlete, fecha: fecha, scores: [], source: 'sin-dato' });
}

// ---- Métricas del reloj ----
// Columnas del control (A:AL, ampliadas 7 Dic 2026; A:Q intactas):
// A Fecha, B Sueño score, C Sueño horas, D FC reposo, E HRV, F Body Battery,
// G Readiness, H Carga aguda, I:Q check-in del atleta (Entrenamiento...Ajuste),
// R HRV semanal, S HRV baseline bajo, T HRV baseline alto, U BB cargado,
// V BB drenado, W BB máx, X BB mín, Y Estrés promedio, Z Estrés máx,
// AA SpO2 promedio, AB Respiración promedio, AC Pasos, AD Distancia,
// AE Kcal totales, AF Minutos intensidad, AG Sueño profundo, AH Sueño REM,
// AI Sueño ligero, AJ VO2máx, AK BB actual, AL hora del BB actual
// ("7 dic · 12:11", texto; el encabezado de AK/AL hay que ponerlo en
// Sheets, el depósito escribe por posición aunque no haya encabezado).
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
  // Formato de fecha para la app: "7 dic 2026". Solo dia, mes corto
  // en espanol y ano. NUNCA segundos ni zona horaria: un Date de
  // Sheets stringificado ("Sun Dec 06 2026 18:00:00 GMT-0600...")
  // llegaba tal cual a la app y se veia mal. La hora NO se inventa:
  // Sheets solo guarda la fecha, asi que fcReposoAt/vo2At llevan la
  // fecha, sin hora. Se formatea en UTC porque el deposito guarda la
  // fecha como medianoche UTC y en hora de Mexico seria el dia anterior.
  const fecha = fmtFechaCorta_(last[0]);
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
      bbActual: v(36), bbActualHora: v(37),
      estresPromedio: v(24), estresMax: v(25),
      spo2Promedio: v(26), respiracionPromedio: v(27),
      pasos: v(28), distanciaKm: v(29), kcalTotales: v(30),
      minutosIntensidad: v(31),
      suenoProfundoH: v(32), suenoRemH: v(33), suenoLigeroH: v(34)
    }
  });
}
// Historial de métricas del control de UN atleta (aislamiento: cada
// perfil lee solo su archivo; el historial del reloj de «archivosReloj» es solo Lenin).
function getMetricsHistory(e) {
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
  const out = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r[0]) continue;
    const iso = (r[0] instanceof Date)
      ? Utilities.formatDate(r[0], 'UTC', 'yyyy-MM-dd')
      : String(r[0]).slice(0, 10);
    const v = function(j) { return (r[j] === undefined || r[j] === null) ? '' : r[j]; };
    out.push({
      fecha: iso, sueno_score: v(1), sueno_h: v(2), fc_reposo: v(3),
      hrv_ms: v(4), body_battery_manana: v(5), readiness: v(6),
      hrv_semanal: v(17), estres_promedio: v(24)
    });
  }
  return json({ ok: true, athlete: athlete, rows: out });
}

var MESES_ES_ = ['ene', 'feb', 'mar', 'abr', 'may', 'jun',
                 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function fmtFechaCorta_(val) {
  if (!val) return '';
  if (val instanceof Date) {
    var iso = Utilities.formatDate(val, 'UTC', 'yyyy-MM-dd');
    var p = iso.split('-');
    return Number(p[2]) + ' ' + MESES_ES_[Number(p[1]) - 1] + ' ' + p[0];
  }
  var m = String(val).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return Number(m[3]) + ' ' + MESES_ES_[Number(m[2]) - 1] + ' ' + m[1];
  var d = new Date(val);
  if (isNaN(d.getTime())) return String(val);
  return fmtFechaCorta_(d);
}

// Depósito para el workflow de Garmin (GitHub Actions): anexa o actualiza la fila de la fecha.
// Exige token en Propiedades del script: METRICS_TOKEN. Campos aceptados:
// fecha, sueno_score, sueno_horas, fc_reposo, hrv, body_battery, readiness, carga_aguda
// (A:H) y los ampliados R:AL (hrv_semanal, hrv_baseline_bajo/alto, bb_cargado,
// bb_drenado, bb_max, bb_min, estres_promedio, estres_max, spo2_promedio,
// respiracion_promedio, pasos, distancia_km, kcal_totales, minutos_intensidad,
// sueno_profundo_h, sueno_rem_h, sueno_ligero_h, vo2max, bb_actual,
// bb_actual_hora). AK = BB actual, AL = hora del BB actual.
// Al actualizar una fila existente NUNCA toca I:Q (datos del check-in del atleta).
function postDepositMetrics(body) {
  try { return postDepositMetrics_(body); } catch (e) { return json({ ok: false, error: 'Excepción en depósito: ' + e.message }); }
}
function postDepositMetrics_(body) {
  const expected = PropertiesService.getScriptProperties().getProperty('METRICS_TOKEN');
  if (!expected || String(body.token || '') !== expected) return json({ ok: false, error: 'Token no válido' });
  const athlete = String(body.athlete || 'lenin').trim();
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]);
  const sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  const fecha = String(body.fecha || '');
  const g = function(k) { return body[k] ?? ''; };
  const watch = [fecha, g('sueno_score'), g('sueno_horas'), g('fc_reposo'), g('hrv'), g('body_battery'), g('readiness'), g('carga_aguda')];
  const extra = [g('hrv_semanal'), g('hrv_baseline_bajo'), g('hrv_baseline_alto'), g('bb_cargado'), g('bb_drenado'), g('bb_max'), g('bb_min'), g('estres_promedio'), g('estres_max'), g('spo2_promedio'), g('respiracion_promedio'), g('pasos'), g('distancia_km'), g('kcal_totales'), g('minutos_intensidad'), g('sueno_profundo_h'), g('sueno_rem_h'), g('sueno_ligero_h'), g('vo2max'), g('bb_actual'), g('bb_actual_hora')];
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

// ---- Archivos del reloj, privados (25 Dic 2026) ----
// El historial, la última lectura y el estatus de Bandeja ya no se publican con la
// página: viven en la pestaña oculta «Reloj» del control del atleta. El workflow de
// Garmin los guarda y los recupera con METRICS_TOKEN (estadoReloj); la app los lee
// con el código del atleta (archivosReloj).
var ARCHIVOS_RELOJ_ = ['csv', 'ultimas', 'bandeja'];
function leeReloj_(athlete) {
  var h = SpreadsheetApp.openById(CONTROL_FILES[athlete]).getSheetByName('Reloj');
  if (!h) return null;
  // Cada celda guarda un trozo del texto, con «|» delante para que Sheets no lo interprete.
  var t = h.getDataRange().getValues().map(function(r) { return String(r[0]); })
    .filter(function(x) { return x.charAt(0) === '|'; }).map(function(x) { return x.slice(1); }).join('');
  return t ? JSON.parse(t) : null;
}
function renglones_(csv) { return String(csv || '').split('\n').filter(function(l) { return l.trim(); }).length; }
function getArchivosReloj_(e) {
  var athlete = e.parameter.athlete, a = CONTROL_FILES[athlete] ? leeReloj_(athlete) : null; // la puerta ya comprobó el código
  return json(a ? { ok: true, athlete: athlete, archivos: a } : { ok: false, athlete: athlete, error: 'Sin archivos del reloj' });
}
function postEstadoReloj_(body) {
  if (!nutritionTokenOk_(body.token)) return json({ ok: false, error: 'Token no válido' });
  var athlete = String(body.athlete || '').trim();
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  if (!body.archivos) return json({ ok: true, athlete: athlete, archivos: leeReloj_(athlete) });
  var nuevo = {}, falta = ARCHIVOS_RELOJ_.filter(function(k) { nuevo[k] = String(body.archivos[k] || ''); return !nuevo[k]; });
  if (falta.length) return json({ ok: false, error: 'Falta: ' + falta.join(', ') });
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var antes = leeReloj_(athlete);
    if (antes && renglones_(nuevo.csv) < renglones_(antes.csv)) return json({ ok: false, error: 'El historial nuevo trae menos días que el guardado; no se reemplazó' });
    var texto = JSON.stringify(nuevo), trozos = [];
    for (var i = 0; i < texto.length; i += 45000) trozos.push(['|' + texto.slice(i, i + 45000)]);
    var ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]), h = ss.getSheetByName('Reloj');
    if (!h) { h = ss.insertSheet('Reloj', ss.getNumSheets()); h.hideSheet(); }
    while (trozos.length < h.getLastRow()) trozos.push(['']);
    if (trozos.length > h.getMaxRows()) h.insertRowsAfter(h.getMaxRows(), trozos.length - h.getMaxRows());
    h.getRange(1, 1, trozos.length, 1).setNumberFormat('@').setValues(trozos);
    SpreadsheetApp.flush();
    // Se vuelve a leer: el workflow solo borra la copia pública si esto coincide.
    if (JSON.stringify(leeReloj_(athlete)) !== texto) return json({ ok: false, error: 'Lo guardado no coincide con lo enviado' });
  } finally { lock.releaseLock(); }
  return json({ ok: true, saved: true, athlete: athlete, dias: renglones_(nuevo.csv) - 1 });
}

// ---- Disparar el workflow de Garmin desde el botón de la app ----
// La app es estática (GitHub Pages) y pública: NO puede guardar un token
// de GitHub, porque cualquiera lo leería en el código. Por eso el botón
// no llama a GitHub directo: llama aquí, al Apps Script, y es el script
// (que corre como Lenin) el que llama a la API de GitHub con el token
// guardado en Propiedades del script (GITHUB_TOKEN). El token nunca sale
// del servidor de Google: ni la app ni la repo ni Sheets lo ven.
//
// API de GitHub (verificada contra la documentación pública):
//   POST /repos/{owner}/{repo}/actions/workflows/{workflow}/dispatches
//     body {ref:"main", inputs:{fecha:""}} -> 204 No Content, SIN run id.
//     Por eso no se puede devolver el run al instante: la app consulta
//     getWorkflowStatus() cada 10 s hasta que el run termina.
//   GET  /repos/{owner}/{repo}/actions/workflows/{workflow}/runs?per_page=1
//     -> último run {status, conclusion, created_at, html_url}.
// Permiso que necesita el token: «Actions: Read and write» (fine-grained,
// solo para este repo) o scope «workflow» (classic PAT). Sin ese permiso
// GitHub responde 403 y aquí se devuelve el error tal cual, sin inventar.
const GITHUB_OWNER = 'LeninS1';
const GITHUB_REPO = 'fitness-lab';
const GITHUB_WORKFLOW_FILE = 'actualizar-metricas-garmin.yml';
const GITHUB_API = 'https://api.github.com';

function githubToken_() {
  return PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN') || '';
}
function githubFetch_(path, method, payload) {
  const token = githubToken_();
  if (!token) return { ok: false, error: 'Falta configurar GITHUB_TOKEN en Propiedades del script' };
  const options = {
    method: method,
    muteHttpExceptions: true,
    headers: {
      'Authorization': 'Bearer ' + token,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }
  };
  if (payload !== undefined) {
    options.contentType = 'application/json';
    options.payload = JSON.stringify(payload);
  }
  try {
    const res = UrlFetchApp.fetch(GITHUB_API + path, options);
    const code = res.getResponseCode();
    const text = res.getContentText() || '';
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
    return { ok: code >= 200 && code < 300, code: code, data: data, text: text };
  } catch (e) {
    return { ok: false, error: 'No se pudo contactar a GitHub: ' + e };
  }
}
function latestWorkflowRun_() {
  const res = githubFetch_('/repos/' + GITHUB_OWNER + '/' + GITHUB_REPO + '/actions/workflows/' + GITHUB_WORKFLOW_FILE + '/runs?per_page=1');
  if (!res.ok) return { error: res.error || ('GitHub respondió ' + res.code), code: res.code };
  const runs = (res.data && res.data.workflow_runs) || [];
  if (!runs.length) return { run: null };
  const r = runs[0];
  return { run: { status: r.status, conclusion: r.conclusion, created_at: r.created_at, html_url: r.html_url, run_number: r.run_number, name: r.name } };
}
function getWorkflowStatus(e) {
  const code = e.parameter.code || '';
  if (code && !checkedAthlete(code)) return json({ ok: false, error: 'Código no válido' });
  const latest = latestWorkflowRun_();
  if (latest.error) return json({ ok: false, error: latest.error });
  return json({ ok: true, run: latest.run });
}
function postTriggerWorkflow(body) {
  const athlete = String(body.athlete || '').trim();
  const code = body.code || '';
  if (code) {
    const checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!ATHLETE_NAMES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  // LIMITACIÓN HONESTA: el workflow lee SOLO la cuenta de Garmin de Lenin.
  // Para otro atleta dispararlo escribiría las métricas de Lenin en su
  // control (o fallaría), así que se rechaza de frente.
  if (athlete !== 'lenin') {
    return json({ ok: false, error: 'La lectura automática del reloj solo está disponible para Lenin. Para los demás atletas la vía es el archivo .FIT.' });
  }
  if (!githubToken_()) {
    return json({ ok: false, error: 'Falta configurar GITHUB_TOKEN en Propiedades del script', needsSetup: true });
  }
  // Si ya hay un run en curso, no se dispara otro: se devuelve el actual.
  const latest = latestWorkflowRun_();
  if (latest.error) return json({ ok: false, error: latest.error });
  if (latest.run && ['queued', 'in_progress', 'waiting', 'pending', 'requested'].indexOf(latest.run.status) >= 0) {
    return json({ ok: true, alreadyRunning: true, run: latest.run });
  }
  const fecha = String(body.fecha || '').trim();
  const res = githubFetch_(
    '/repos/' + GITHUB_OWNER + '/' + GITHUB_REPO + '/actions/workflows/' + GITHUB_WORKFLOW_FILE + '/dispatches',
    'post',
    { ref: 'main', inputs: { fecha: fecha } }
  );
  if (!res.ok) {
    const detail = (res.data && res.data.message) ? res.data.message : '';
    return json({ ok: false, error: 'GitHub no aceptó el disparo (código ' + res.code + ')' + (detail ? ': ' + detail : '. Revisa que el token tenga permiso Actions y que el workflow tenga workflow_dispatch.') });
  }
  // 204 No Content: disparado, sin run id. La app lo sigue con workflowStatus.
  return json({ ok: true, dispatched: true });
}

// ---- Alimentación: plan del nutriólogo desde Drive (14 Dic 2026) ----
// Botón «Actualizar alimentación», parecido a «Actualizar métricas»:
// la app estática no puede leer Drive, este script es el backend.
// Cada atleta tiene SU subcarpeta «Plan de alimentación»; el código
// del atleta manda: Temo solo lee la de Temo, Lenin solo la de Lenin.
const NUTRITION_FOLDERS = {
  lenin: '1h0q8MCAuRh2WVjOSBLFl-K998_qsJDoD',
  sebastian: '124ePusS--YBQQLEuzepkf_drXO9ASqy2',
  temo: '1GpbSJ7dAx1Y4txcEQTiyiK91y4n9L6Xw',
  ricardo: '1P7XnBm3bOTVoc0cDsyKEQPJW2Po0ZvwO',
  marc: '1A1Ie0prn8eUZy_hzPiMWf_KlLNPk_Nv1'
};
// Siempre el PDF MÁS RECIENTE de la subcarpeta: se pueden ir
// acumulando varios PDF, se ordenan por fecha de modificación
// descendente, se toma el primero y los viejos se ignoran. La
// respuesta lleva nombre y fecha del PDF plasmado para mostrarlos.
function latestNutritionPdf_(athlete) {
  var folder = DriveApp.getFolderById(NUTRITION_FOLDERS[athlete]);
  var it = folder.getFilesByType(MimeType.PDF);
  var files = [];
  while (it.hasNext()) files.push(it.next());
  files.sort(function(a, b) { return b.getLastUpdated() - a.getLastUpdated(); });
  return files.length ? files[0] : null;
}
// Extracción de texto: DriveApp no convierte PDF. Se sube una copia
// convertida a Google Doc vía Drive API (multipart) con el token del
// propio script, se lee el texto y el Doc temporal va a papelera.
// Si el script no tiene permiso Drive suficiente, esto truena y el
// llamador lo reporta tal cual, con enlace al PDF.
function extractPdfText_(file) {
  var boundary = 'fitnesslab' + new Date().getTime();
  var meta = { name: 'tmp-plan-' + file.getId(), mimeType: 'application/vnd.google-apps.document' };
  var head = Utilities.newBlob('--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(meta) + '\r\n--' + boundary + '\r\nContent-Type: application/pdf\r\n\r\n').getBytes();
  var tail = Utilities.newBlob('\r\n--' + boundary + '--').getBytes();
  var payload = head.concat(file.getBlob().getBytes()).concat(tail);
  var res = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'post', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    contentType: 'multipart/related; boundary=' + boundary,
    payload: payload
  });
  var code = res.getResponseCode();
  var data = null;
  try { data = JSON.parse(res.getContentText() || '{}'); } catch (e) { data = {}; }
  if (code < 200 || code >= 300 || !data.id) {
    throw new Error('Drive no convirtió el PDF (código ' + code + ')' +
      (data.error && data.error.message ? ': ' + data.error.message : ''));
  }
  try {
    return DocumentApp.openById(data.id).getBody().getText();
  } finally {
    try { DriveApp.getFileById(data.id).setTrashed(true); } catch (e2) {}
  }
}
// Parser del formato fijo de Luis Angel Villafranco, verificado
// contra los PDF de Lenin (11/12/26) y Temo (05/12/26): encabezado
// con fecha, peso, músculo/grasa, "NNNNkcal recomendado",
// "CH:NNNgr(...) P:NNNgr(...) L:NNgr(...)", Menú 1 y Menú 2 en dos
// columnas con Desayuno/Colación/Comida/Colación/Cena, y al final
// suplementos, "Evitar ..." y "N.NL de agua al día mínimo".
// Las columnas se separan por tabulador o 2+ espacios (así sale el
// texto convertido); una línea de una sola columna va al menú que
// esté abierto. Lo que no se encuentre queda vacío y se reporta en
// missing: vacío = sin dato, nunca se inventa.
// Corrección de composición (20 Dic 2026, orden de Lenin): el PDF de
// Villafranco trae su grasa por estimación Drinkwater (12.3% / 10.8 kg);
// manda su InBody del 10 Dic 2026: 9.7% / 8.6 kg. Solo Lenin.
var GRASA_CORREGIDA_ = { lenin: '9.7% / 8.6kg' };
function parseNutritionText_(text, athlete) {
  var raw = String(text || '').replace(/\r/g, '');
  var lines = raw.split('\n');
  var flat = raw.replace(/\s+/g, ' ');
  function grab(re) { var m = flat.match(re); return m ? m[1].trim() : ''; }
  var fechaM = flat.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  var fechaPlan = '';
  if (fechaM) {
    var yy = fechaM[3].length === 2 ? '20' + fechaM[3] : fechaM[3];
    fechaPlan = yy + '-' + ('0' + fechaM[2]).slice(-2) + '-' + ('0' + fechaM[1]).slice(-2);
  }
  var plan = {
    fechaPlan: fechaPlan,
    peso: grab(/Peso\s*([\d.,]+\s*kg)/i),
    altura: grab(/(?:Altura|Estatura|Talla)\s*([\d.,]+\s*(?:cm|m)\b)/i),
    musculo: grab(/Musculo\s*([\d.,]+%\s*\/\s*[\d.,]+\s*kg)/i),
    grasa: grab(/Grasa\s*([\d.,]+%\s*\/\s*[\d.,]+\s*kg)/i),
    kcal: grab(/([\d.,]+)\s*kcal\s*recomendado/i),
    carbos: grab(/CH:\s*([\d.,]+)\s*gr/i),
    proteina: grab(/\bP:\s*([\d.,]+)\s*gr/i),
    grasas: grab(/\bL:\s*([\d.,]+)\s*gr/i),
    agua: grab(/([\d.,]+)\s*L de agua[^.]*\.?/i),
    suplementos: (lines.filter(function(l) { return /creatina|proteína en polvo/i.test(l); })[0] || '').trim(),
    evitar: grab(/Evitar\s+([^.]+)\./i),
    menus: [{ nombre: 'Menú 1', comidas: [] }, { nombre: 'Menú 2', comidas: [] }]
  };
  var MEALS = ['Desayuno', 'Colación', 'Comida', 'Cena'];
  var current = [null, null];
  var inMenus = false;
  function mealFor(menuIdx, name) {
    var meal = { nombre: name, items: [] };
    plan.menus[menuIdx].comidas.push(meal);
    current[menuIdx] = meal;
    return meal;
  }
  function addSegment(menuIdx, seg) {
    seg = String(seg || '').trim();
    if (!seg || /^Menú\s*[12]$/i.test(seg)) return;
    if (MEALS.indexOf(seg) >= 0) { mealFor(menuIdx, seg); return; }
    if (!current[menuIdx]) mealFor(menuIdx, 'Comida');
    current[menuIdx].items.push(seg);
  }
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (/Menú\s*1/.test(line) && /Menú\s*2/.test(line)) { inMenus = true; continue; }
    if (!inMenus && /^\s*Menú\s*1\s*$/.test(line)) { inMenus = true; continue; }
    if (!inMenus) continue;
    if (/MODELO DE 4 COMPONENTES|Somatocarta/i.test(line)) break;
    if (/creatina|proteína en polvo|Evitar\s|agua al día/i.test(line) && current[0] && current[1]) break;
    if (!line.trim()) continue;
    var indent = (line.match(/^\s*/) || [''])[0].length;
    var segs = line.split(/\t+|\s{2,}/).map(function(s) { return s.trim(); }).filter(String);
    if (segs.length >= 2) {
      addSegment(0, segs[0]);
      addSegment(1, segs.slice(1).join(' '));
    } else if (segs.length === 1) {
      // Una sola columna en la línea: si venía muy indentada en el
      // texto convertido, es la columna derecha (Menú 2).
      addSegment(indent >= 24 ? 1 : 0, segs[0]);
    }
  }
  if (GRASA_CORREGIDA_[athlete]) plan.grasa = GRASA_CORREGIDA_[athlete];
  plan.menus = plan.menus.filter(function(m) { return m.comidas.length; });
  var missing = [];
  ['kcal', 'carbos', 'proteina', 'grasas', 'agua', 'evitar'].forEach(function(k) {
    if (!plan[k]) missing.push(k);
  });
  if (!plan.menus.length) missing.push('menus');
  else if (plan.menus.length < 2) missing.push('menu2');
  plan.missing = missing;
  plan.parsed = !!(plan.kcal && plan.menus.length);
  plan.partial = plan.parsed && missing.length > 0;
  return plan;
}
function getNutritionPlan_(e) {
  var athlete = String(e.parameter.athlete || '').trim();
  var code = e.parameter.code || '';
  if (code) {
    var checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!NUTRITION_FOLDERS[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  var file;
  try { file = latestNutritionPdf_(athlete); }
  catch (err) {
    return json({ ok: false, athlete: athlete,
      error: 'No se pudo abrir la subcarpeta Plan de alimentación de este atleta: ' + err.message });
  }
  if (!file) {
    return json({ ok: true, athlete: athlete, parsed: false, plan: null, file: null,
      error: 'Sin PDF todavía en la subcarpeta Plan de alimentación de este atleta.' });
  }
  var info = {
    name: file.getName(),
    updated: Utilities.formatDate(file.getLastUpdated(), 'America/Mexico_City', 'yyyy-MM-dd HH:mm'),
    url: file.getUrl()
  };
  // PRIMERO el depósito del workflow (14 Dic 2026): el workflow ya
  // corrió en verde y depositó el plan de Temo en la pestaña
  // «Alimentación» de su control, pero esta función nunca lo leía
  // (readDepositedNutrition_ existía sin usarse): reintentaba la
  // conversión PDF->Doc que da 403, devolvía plan:null y la app se
  // quedaba en «Procesándolo…» aunque el plan ya estaba depositado.
  // Si el depósito corresponde al PDF más reciente (mismo nombre y
  // misma fecha de modificación), se sirve directo, sin convertir.
  var deposited = readDepositedNutrition_(athlete);
  if (deposited && deposited.plan && deposited.plan.parsed &&
      deposited.file && deposited.file.name === info.name &&
      deposited.file.updated === info.updated) {
    return json({
      ok: true, athlete: athlete, file: info,
      parsed: true, partial: !!deposited.plan.partial,
      plan: deposited.plan, source: 'deposito',
      depositedAt: deposited.depositedAt || '', error: ''
    });
  }
  var cache = CacheService.getScriptCache();
  var cacheKey = 'nutrition2:' + athlete + ':' + file.getId() + ':' + file.getLastUpdated().getTime();
  var hit = cache.get(cacheKey);
  if (hit) {
    try { var cached = JSON.parse(hit); cached.cache = true; return json(cached); } catch (e3) {}
  }
  var plan = null, extractError = '';
  try {
    plan = parseNutritionText_(extractPdfText_(file), athlete);
  } catch (err2) {
    extractError = err2.message;
  }
  var out = {
    ok: true, athlete: athlete, file: info,
    parsed: !!(plan && plan.parsed),
    partial: !!(plan && plan.partial),
    plan: (plan && plan.parsed) ? plan : null,
    error: extractError ||
      (plan && !plan.parsed ? 'Se leyó el PDF pero no se reconoció el formato del plan.' : '')
  };
  // Solo se cachea un plan leído bien. Cachear el error (ej. 403 de
  // permisos) lo dejaba pegado 6 horas aunque ya se autorizara.
  if (out.parsed) {
    try {
      var serialized = JSON.stringify(out);
      if (serialized.length < 90000) cache.put(cacheKey, serialized, 21600);
    } catch (e4) {}
  }
  return json(out);
}


// ---- Alimentación vía workflow (sin conversión PDF->Doc) ----
// El workflow solo necesita LEER el PDF (eso sí funciona) y depositar
// el plan ya parseado. Ambos extremos exigen METRICS_TOKEN, el mismo
// token del depósito de métricas, guardado en Propiedades del script.
function nutritionTokenOk_(token) {
  var expected = PropertiesService.getScriptProperties().getProperty('METRICS_TOKEN');
  return !!expected && String(token || '') === expected;
}
function nutritionSheet_(athlete) {
  var ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]);
  var sheet = ss.getSheetByName('Alimentación');
  if (!sheet) {
    sheet = ss.insertSheet('Alimentación');
    sheet.getRange(1, 1).setValue('plan_json');
  }
  return sheet;
}
function readDepositedNutrition_(athlete) {
  try {
    var v = nutritionSheet_(athlete).getRange(2, 1).getValue();
    return v ? JSON.parse(v) : null;
  } catch (e) { return null; }
}
function getNutritionPdf_(e) {
  if (!nutritionTokenOk_(e.parameter.token)) return json({ ok: false, error: 'Token no válido' });
  var athlete = String(e.parameter.athlete || '').trim();
  if (!NUTRITION_FOLDERS[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  var file = latestNutritionPdf_(athlete);
  if (!file) return json({ ok: false, athlete: athlete, error: 'Sin PDF todavía en la subcarpeta Plan de alimentación de este atleta.' });
  return json({ ok: true, athlete: athlete,
    file: { name: file.getName(),
      updated: Utilities.formatDate(file.getLastUpdated(), 'America/Mexico_City', 'yyyy-MM-dd HH:mm'),
      url: file.getUrl() },
    base64: Utilities.base64Encode(file.getBlob().getBytes()) });
}
function postDepositNutritionPlan(body) {
  if (!nutritionTokenOk_(body.token)) return json({ ok: false, error: 'Token no válido' });
  var athlete = String(body.athlete || '').trim();
  if (!CONTROL_FILES[athlete] || !body.plan || !body.file) {
    return json({ ok: false, error: 'Atleta no conocido o depósito incompleto' });
  }
  var payload = JSON.stringify({ file: body.file, plan: body.plan,
    depositedAt: Utilities.formatDate(new Date(), 'America/Mexico_City', 'yyyy-MM-dd HH:mm') });
  if (payload.length > 49000) return json({ ok: false, error: 'Plan demasiado grande para una celda' });
  nutritionSheet_(athlete).getRange(2, 1).setValue(payload);
  return json({ ok: true, saved: true, athlete: athlete });
}
function postTriggerNutritionWorkflow(body) {
  var athlete = String(body.athlete || '').trim();
  var code = body.code || '';
  if (code) {
    var checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!NUTRITION_FOLDERS[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  if (!githubToken_()) {
    return json({ ok: false, error: 'Falta configurar GITHUB_TOKEN en Propiedades del script', needsSetup: true });
  }
  var res = githubFetch_(
    '/repos/' + GITHUB_OWNER + '/' + GITHUB_REPO +
    '/actions/workflows/actualizar-alimentacion.yml/dispatches',
    'post', { ref: 'main', inputs: { athlete: athlete } });
  if (!res.ok) {
    var detail = (res.data && res.data.message) ? res.data.message : '';
    return json({ ok: false, error: 'GitHub no aceptó el disparo (código ' + res.code + ')' +
      (detail ? ': ' + detail : '. Revisa que el workflow actualizar-alimentacion.yml exista en .github/workflows.') });
  }
  return json({ ok: true, dispatched: true, athlete: athlete });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Prueba de permisos para GitHub (solo para autorizar UrlFetchApp):
// Ejecutar esta función en el editor pide los permisos externos.
// Después de autorizar, se puede borrar.
function probarGitHub() {
  return latestWorkflowRun_();
}

// Autorización y prueba de Alimentación: ejecutar ESTA función en el
// editor (no doGet). Al correrla, Google pide autorizar los scopes
// nuevos del manifiesto (drive + documents completos). Si autoriza,
// convierte el PDF más reciente de Temo y deja en el registro nombre,
// fecha y kcal leídas: prueba de punta a punta sin pasar por la app.
// No hace falta activar Drive API en Servicios: la conversión usa
// UrlFetchApp con el token del script, no el servicio avanzado Drive.
function autorizarAlimentacion() {
  var file = latestNutritionPdf_('temo');
  if (!file) { Logger.log('Sin PDF en la subcarpeta de Temo'); return; }
  var plan = parseNutritionText_(extractPdfText_(file), 'temo');
  Logger.log('PDF: ' + file.getName() + ' | actualizado: ' + file.getLastUpdated());
  Logger.log('parsed=' + plan.parsed + ' kcal=' + plan.kcal +
    ' CH=' + plan.carbos + ' P=' + plan.proteina + ' L=' + plan.grasas +
    ' menus=' + plan.menus.length + ' missing=' + plan.missing.join(','));
}

// ---- Adjuntos de atletas a Drive (14 Dic 2026) ----
// Carpeta «videos atletas» / carpeta por atleta. El archivo NO va a
// Sheets; a Sheets solo llega el link, dentro de Resultados.
const VIDEOS_ATLETAS_FOLDER_ID = '1OPJgjQZfbZ7Bm4g7lQHvVz_E4gUXE1Z6';
function carpetaAtleta_(athlete) {
  var nombre = ATHLETE_NAMES[athlete];
  var raiz = DriveApp.getFolderById(VIDEOS_ATLETAS_FOLDER_ID);
  var it = raiz.getFoldersByName(nombre);
  return it.hasNext() ? it.next() : raiz.createFolder(nombre);
}
function postUploadAttachment(body) {
  const athlete = String(body.athlete || '').trim();
  const code = body.code || '';
  if (code) {
    const checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!ATHLETE_NAMES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  if (!body.base64) return json({ ok: false, error: 'Sin archivo' });
  var bytes = Utilities.base64Decode(body.base64);
  var nombre = [body.fecha || '', body.ejercicio || '', body.nombre || 'archivo'].filter(String).join(' - ');
  var blob = Utilities.newBlob(bytes, body.tipo || 'application/octet-stream', nombre);
  var file = carpetaAtleta_(athlete).createFile(blob);
  return json({ ok: true, saved: true, athlete: athlete, url: file.getUrl(), name: nombre });
}

// ---- Búsqueda automática de video en YouTube (14 Dic 2026) ----
// Nada de asignación manual: la app manda las keywords del nombre del
// ejercicio y aquí se busca en YouTube; se devuelve el primer video
// que coincide. Cache de 6 horas por búsqueda.
function getYtSearch_(e) {
  var q = String(e.parameter.q || '').trim();
  if (!q) return json({ ok: false, error: 'Sin búsqueda' });
  var cache = CacheService.getScriptCache();
  var key = 'yt3:' + q.toLowerCase();
  var hit = cache.get(key);
  if (hit) return json({ ok: true, q: q, videoId: hit, cache: true });
  var headers = { 'Accept-Language': 'es-MX,es;q=0.9', 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' };
  // YouTube y DuckDuckGo bloquean al servidor; Bing sí devuelve
  // videos de YouTube que coinciden con las keywords. Primer
  // resultado = el que se muestra. Cada vía con try/catch.
  var vias = [
    'https://www.bing.com/search?q=' + encodeURIComponent('site:youtube.com ' + q + ' ejercicio'),
    'https://html.duckduckgo.com/html/?q=' + encodeURIComponent('site:youtube.com ' + q + ' ejercicio'),
    'https://www.youtube.com/results?search_query=' + encodeURIComponent(q + ' ejercicio técnica')
  ];
  for (var i = 0; i < vias.length; i++) {
    try {
      var html = UrlFetchApp.fetch(vias[i], { muteHttpExceptions: true, headers: headers }).getContentText();
      var m = html.match(/youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})/) || html.match(/"videoId":"([A-Za-z0-9_-]{11})"/);
      if (m) { cache.put(key, m[1], 21600); return json({ ok: true, q: q, videoId: m[1] }); }
    } catch (err) { /* siguiente vía */ }
  }
  return json({ ok: false, error: 'Sin resultados', q: q });
}

// ---- Racha tipo Duolingo (Lenin, 14 Dic 2026) ----
// Racha de días CUMPLIENDO el plan, no de entrenar sin criterio:
// descanso programado y domingo de movilidad cuentan como día
// cumplido y no rompen la racha. 1 congelamiento por semana
// calendario (Lun-Dom): un día no cumplido no rompe la racha,
// consume el congelamiento y se marca distinto; el segundo fallo
// en la misma semana sí la rompe. Sin dato NO cuenta como hecho:
// la evidencia real es check-in guardado (columna I Entrenamiento
// con valor, incluido Descanso/Movilidad) o scores guardados
// (Observaciones P con «score»). Una fila solo de métricas del
// reloj (depósito Garmin A:H/R:AL) NO es check-in y no suma.
// El récord se calcula sobre todo el historial del control, así
// que queda guardado en los datos mismos, por atleta.
function streakDayMs_(iso) {
  var p = String(iso).split('-');
  return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}
function streakIso_(ms) {
  var d = new Date(ms);
  var m = String(d.getUTCMonth() + 1); if (m.length < 2) m = '0' + m;
  var dd = String(d.getUTCDate()); if (dd.length < 2) dd = '0' + dd;
  return d.getUTCFullYear() + '-' + m + '-' + dd;
}
function streakWeekKey_(ms) {
  // Lunes de la semana calendario de ese día (UTC, solo fechas).
  var dow = new Date(ms).getUTCDay(); // 0=Dom .. 6=Sáb
  var back = (dow + 6) % 7;
  return streakIso_(ms - back * 86400000);
}
// Pura y testeable: evidence = { 'yyyy-MM-dd': 'done'|'rest' },
// todayIso en America/Mexico_City. Simula hacia adelante desde el
// primer día con evidencia; hoy sin evidencia queda «pending» y
// no rompe ni congela (el día aún no termina).
function streakFromEvidence_(evidence, todayIso) {
  var dates = Object.keys(evidence || {}).sort();
  var todayMs = streakDayMs_(todayIso);
  var status = {}; // iso -> done|rest|frozen|missed|pending|future
  var streak = 0, record = 0, freezeUsed = {};
  if (dates.length) {
    var startMs = streakDayMs_(dates[0]);
    for (var ms = startMs; ms <= todayMs; ms += 86400000) {
      var iso = streakIso_(ms);
      var ev = evidence[iso];
      if (ev) {
        streak += 1;
        if (streak > record) record = streak;
        status[iso] = ev === 'rest' ? 'rest' : 'done';
      } else if (ms === todayMs) {
        status[iso] = 'pending';
      } else if (streak > 0 && !freezeUsed[streakWeekKey_(ms)]) {
        freezeUsed[streakWeekKey_(ms)] = iso;
        status[iso] = 'frozen'; // preserva, no suma
      } else {
        streak = 0;
        status[iso] = 'missed';
      }
    }
  } else {
    status[todayIso] = 'pending';
  }
  // Semana visual Lun-Dom de hoy.
  var mondayMs = streakDayMs_(streakWeekKey_(todayMs));
  var week = [];
  for (var i = 0; i < 7; i++) {
    var wms = mondayMs + i * 86400000;
    var wiso = streakIso_(wms);
    var st = status[wiso] || (wms > todayMs ? 'future' : 'missed');
    if (wms < todayMs && !dates.length) st = 'missed';
    if (dates.length && wms < streakDayMs_(dates[0])) st = 'missed';
    week.push({ fecha: wiso, estado: st, hoy: wms === todayMs });
  }
  return {
    racha: streak, record: record, hoy: status[todayIso] || 'pending',
    congelamientoSemanaUsado: !!freezeUsed[streakWeekKey_(todayMs)],
    semana: week
  };
}
function getStreak_(e) {
  var athlete = String(e.parameter.athlete || '').trim();
  var code = e.parameter.code || '';
  if (code) {
    var checked = checkedAthlete(code);
    if (!checked || checked !== athlete) return json({ ok: false, error: 'Código no válido para este atleta' });
  }
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  var ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]);
  var sheet = ss.getSheetByName(ATHLETE_NAMES[athlete]);
  var rows = sheet.getDataRange().getValues();
  var evidence = {};
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[0]) continue;
    var fecha = r[0] instanceof Date
      ? Utilities.formatDate(r[0], 'UTC', 'yyyy-MM-dd')
      : String(r[0]).trim().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) continue;
    var tipo = String(r[8] || '').trim();       // I Entrenamiento (check-in)
    var obs = String(r[15] || '');              // P Observaciones (scores)
    var hasScores = /score/i.test(obs);
    if (!tipo && !hasScores) continue;          // sin dato / solo reloj: no suma
    var norm = normDia_(tipo);
    evidence[fecha] = (norm === 'descanso' || norm === 'movilidad') ? 'rest' : 'done';
  }
  var todayIso = todayPartsMx_().fecha;
  var s = streakFromEvidence_(evidence, todayIso);
  return json({ ok: true, athlete: athlete, fecha: todayIso,
    racha: s.racha, record: s.record, hoy: s.hoy,
    congelamientoSemanaUsado: s.congelamientoSemanaUsado, semana: s.semana });
}

function postDepositVerdict(body){
  try{
    var ss=SpreadsheetApp.openById(CONTROL_FILES[body.athlete||'lenin']);
    var sh=ss.getSheetByName('Veredictos HML')||ss.insertSheet('Veredictos HML');
    if(sh.getLastRow()===0) sh.appendRow(['Fecha','Veredicto']);
    sh.appendRow([new Date(), String(body.veredicto||'')]);
    return json({ok:true});
  }catch(err){ return json({ok:false,error:String(err)}); }
}

// ---- Perfil para Análisis Vectorial (21 Dic 2026) ----
// POST {action:"perfilVectorial", code:"####"} -> {ok:true, perfil:
// {nombre, masaKg, alturaCm, eslabonesCm:{L0..L5},
//  capacidadGrados:{articulacion_movimiento: grados}, fuente}}.
// Capacidad articular en reposo (límite duro HML): solo etiquetas
// inequívocas articulación + movimiento (ej. «Tobillo:
// dorsiflexión en reposo (grados)», FORMULARIO-ENTRENADOR-ATLETA
// Sección 6). Una etiqueta que junta flexión/extensión o
// rotaciones en un solo valor es ambigua: no se asigna a ningún
// movimiento y queda sin dato, no se fuerza el formato.
// Sin lista y sin nombres en la página pública: el código se valida
// contra Accesos (athleteFromCode) y solo se devuelve lo de ESE
// atleta, leído de su Programa Base, pestañas «Perfil y objetivos»
// y «Datos del atleta HML» si existen. Lo que no exista va null
// («sin dato» en la página), nunca inventado. Código inválido o de
// otro formato: el mismo mensaje neutro, sin revelar si existe.
// Eslabones: manda lo validado por el entrenador sobre lo declarado
// (matriz de propiedad, GLOSARIO-ALTA-ATLETA.md). Decisión de Lenin
// (21 Dic 2026): L5 termina en la muñeca (codo->muñeca), coherente
// con que el vector se aplica en la muñeca. Una medida declarada
// codo->punta del dedo medio (antebrazo + mano) NO es L5: no lo
// llena ni se recorta en silencio; L5 queda null («sin dato») con
// nota que declara la medida disponible y que falta codo->muñeca.
// Solo una fuente que declara codo->muñeca (o la etiqueta genérica
// L5/antebrazo del sistema, sin punta de dedos) llena L5.
// Esta acción solo vive tras redesplegar el Apps Script en Nueva
// versión conservando la URL; el cliente lo detecta y mientras usa
// la ruta vigente (validar código + peso del plan de alimentación).
function numeroPerfil_(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return isFinite(v) ? v : null;
  var m = String(v).replace(',', '.').match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
function cmPerfil_(v) {
  var n = numeroPerfil_(v);
  if (n === null || n <= 0) return null;
  return n < 3 ? Math.round(n * 1000) / 10 : n; // metros -> cm
}
// Fuente LAF primero (Lenin, 21 Dic 2026): los valores del atleta
// se intentan obtener primero del PDF de Luis Angel Villafranco en
// SU subcarpeta «Plan de alimentación» de Drive (la misma ruta de
// getNutritionPlan_: depósito del workflow si corresponde al PDF
// más reciente, si no extracción del PDF), y solo después de
// Sheets/formulario. Qué trae realmente ese PDF según el parser
// verificado: peso, músculo/grasa, kcal y macros; altura solo si
// el texto la declara (InBody). Eslabones L0-L5 NO vienen en el
// PDF: salen del perfil/formulario o quedan sin dato.
function perfilDesdeLaf_(athlete) {
  if (!NUTRITION_FOLDERS[athlete]) return null;
  var file = null;
  try { file = latestNutritionPdf_(athlete); } catch (e) { file = null; }
  if (!file) return null;
  var info = {
    name: file.getName(),
    updated: Utilities.formatDate(file.getLastUpdated(), 'America/Mexico_City', 'yyyy-MM-dd HH:mm')
  };
  var deposited = readDepositedNutrition_(athlete);
  if (deposited && deposited.plan && deposited.file &&
      deposited.file.name === info.name && deposited.file.updated === info.updated) {
    return { plan: deposited.plan,
      fuente: 'PDF del nutriólogo' + (deposited.plan.fechaPlan ? ' ' + deposited.plan.fechaPlan : '') };
  }
  try {
    var plan = parseNutritionText_(extractPdfText_(file), athlete);
    if (plan && (plan.peso || plan.altura)) {
      return { plan: plan,
        fuente: 'PDF del nutriólogo' + (plan.fechaPlan ? ' ' + plan.fechaPlan : '') };
    }
  } catch (e2) { /* extracción no disponible: cae al depósito */ }
  if (deposited && deposited.plan && deposited.plan.peso) {
    return { plan: deposited.plan,
      fuente: 'PDF del nutriólogo (depósito' +
        (deposited.plan.fechaPlan ? ' ' + deposited.plan.fechaPlan : '') + ')' };
  }
  return null;
}
function postPerfilVectorial(body) {
  var neutro = { ok: false, error: 'No se pudo cargar el perfil. Revisa el código.' };
  var code = String((body && body.code) || '').trim();
  if (!/^\d{4,8}$/.test(code)) return json(neutro);
  var athlete = athleteFromCode(code);
  if (!athlete || !PROGRAM_FILES[athlete]) return json(neutro);
  return json({ ok: true, perfil: leerPerfilVectorial_(athlete) });
}
function leerPerfilVectorial_(athlete) {
  var perfil = {
    atleta: athlete, // clave interna: a quién se deposita el veredicto
    nombre: ATHLETE_NAMES[athlete] || athlete,
    masaKg: null, alturaCm: null,
    eslabonesCm: { L0: null, L1: null, L2: null, L3: null, L4: null, L5: null },
    capacidadGrados: {},
    sexo: null, composicion: null,
    fuente: '', notas: ''
  };
  var fuentes = [];
  var laf = null;
  try { laf = perfilDesdeLaf_(athlete); } catch (eLaf) { laf = null; }
  try {
    var ss = SpreadsheetApp.openById(PROGRAM_FILES[athlete]);
    var pestanas = ['Datos del atleta HML', 'Perfil y objetivos'];
    var candidatos = {}; // campo -> {valor, prioridad, fuente}
    var l5PuntaDedos = null; // medida codo->punta de dedos: no es L5
    function ofrece(campo, valor, prioridad, fuente) {
      if (valor === null || valor === undefined) return;
      if (!candidatos[campo] || prioridad > candidatos[campo].prioridad)
        candidatos[campo] = { valor: valor, prioridad: prioridad, fuente: fuente };
    }
    // LAF manda en masa/altura (prioridad 4, sobre validado Sheets).
    if (laf && laf.plan) {
      ofrece('masaKg', numeroPerfil_(laf.plan.peso), 4, laf.fuente);
      ofrece('alturaCm', cmPerfil_(laf.plan.altura), 4, laf.fuente);
      if (laf.plan.musculo || laf.plan.grasa) {
        perfil.composicion = { musculo: laf.plan.musculo || null,
          grasa: laf.plan.grasa || null };
      }
    }
    pestanas.forEach(function(nombrePestana) {
      var sh = ss.getSheetByName(nombrePestana);
      if (!sh) return;
      var rows = sh.getDataRange().getValues();
      for (var i = 0; i < rows.length; i++) {
        for (var j = 0; j < rows[i].length; j++) {
          var etiqueta = normDia_(rows[i][j]);
          if (!etiqueta || etiqueta.length > 80) continue;
          var valorCelda = j + 1 < rows[i].length ? rows[i][j + 1] : null;
          var prioridad = /valid/.test(etiqueta) ? 3 : (/declar/.test(etiqueta) ? 1 : 2);
          var fuente = nombrePestana + (prioridad === 3 ? ' (validado)' : prioridad === 1 ? ' (declarado)' : '');
          if (/^(peso|masa)\b/.test(etiqueta) && !/muscular|grasa|magra/.test(etiqueta))
            ofrece('masaKg', numeroPerfil_(valorCelda), prioridad, fuente);
          if (/altura|estatura/.test(etiqueta))
            ofrece('alturaCm', cmPerfil_(valorCelda), prioridad, fuente);
          if (/^(sexo|genero)\b/.test(etiqueta)) {
            var vSexo = normDia_(valorCelda);
            if (/hombre|masculino|^h$/.test(vSexo)) ofrece('sexo', 'hombre', prioridad, fuente);
            else if (/mujer|femenino|^f$/.test(vSexo)) ofrece('sexo', 'mujer', prioridad, fuente);
          }
          var mL = etiqueta.match(/\bl\s*([0-5])\b/);
          var porNombre = { pie:'L0', tibia:'L1', femur:'L2', tronco:'L3', brazo:'L4', antebrazo:'L5' };
          var campo = mL ? 'L' + mL[1] : null;
          if (!campo) {
            for (var nombre in porNombre)
              if (etiqueta.indexOf(nombre) >= 0) { campo = porNombre[nombre]; break; }
          }
          // Capacidad articular en reposo, solo inequívoca.
          var artsCap = ['tobillo','rodilla','cadera','hombro','codo'];
          for (var aCap = 0; aCap < artsCap.length; aCap++) {
            var artCap = artsCap[aCap];
            if (etiqueta.indexOf(artCap) < 0) continue;
            if (!/reposo|capacidad|grados|rango/.test(etiqueta)) break;
            if (/rotacion|notas/.test(etiqueta)) break;
            var movCap = null;
            if (artCap === 'tobillo') {
              if (/dorsiflexion/.test(etiqueta)) movCap = 'dorsiflexion';
              else if (/flexion plantar|plantar/.test(etiqueta)) movCap = 'flexion_plantar';
            } else if (/flexion/.test(etiqueta) !== /extension/.test(etiqueta)) {
              movCap = /flexion/.test(etiqueta) ? 'flexion' : 'extension';
            }
            if (movCap) {
              var vCap = numeroPerfil_(valorCelda);
              if (vCap !== null && vCap >= 0 && vCap <= 200)
                ofrece('cap_' + artCap + '_' + movCap, vCap, prioridad, fuente);
            }
            break;
          }
          if (campo && /cm|longitud|medida|eslabon|l\s*[0-5]|pie|tibia|femur|tronco|brazo|antebrazo/.test(etiqueta)) {
            // L5 = codo->muñeca (Lenin, 21 Dic 2026). Punta de dedos
            // (antebrazo + mano) no llena L5 ni se recorta: se anota.
            var esPuntaDedos = campo === 'L5' &&
              /punta.*dedo|dedo medio|antebrazo\s*\+\s*mano|con mano|incluye.*mano/.test(etiqueta) &&
              !/muneca/.test(etiqueta);
            if (esPuntaDedos) {
              var vPunta = cmPerfil_(valorCelda);
              if (vPunta !== null && (!l5PuntaDedos || prioridad > l5PuntaDedos.prioridad))
                l5PuntaDedos = { valor: vPunta, prioridad: prioridad, fuente: fuente };
            } else {
              ofrece(campo, cmPerfil_(valorCelda), prioridad, fuente);
            }
          }
        }
      }
    });
    if (candidatos.masaKg) { perfil.masaKg = candidatos.masaKg.valor; fuentes.push('masa: ' + candidatos.masaKg.fuente); }
    if (candidatos.alturaCm) { perfil.alturaCm = candidatos.alturaCm.valor; fuentes.push('altura: ' + candidatos.alturaCm.fuente); }
    if (candidatos.sexo) { perfil.sexo = candidatos.sexo.valor; fuentes.push('sexo: ' + candidatos.sexo.fuente); }
    if (perfil.composicion) fuentes.push('composición: ' + (laf ? laf.fuente : 'PDF del nutriólogo'));
    ['L0','L1','L2','L3','L4','L5'].forEach(function(id) {
      if (candidatos[id]) {
        perfil.eslabonesCm[id] = candidatos[id].valor;
        fuentes.push(id + ': ' + candidatos[id].fuente);
      }
    });
    Object.keys(candidatos).forEach(function(clave) {
      if (clave.indexOf('cap_') === 0) {
        perfil.capacidadGrados[clave.slice(4)] = candidatos[clave].valor;
        fuentes.push(clave.slice(4).replace('_', ' ') + ': ' + candidatos[clave].fuente);
      }
    });
    if (!candidatos.L5 && l5PuntaDedos) {
      perfil.notas = 'L5 sin dato: la medida disponible es codo→punta del dedo medio ' +
        '(antebrazo + mano) en ' + l5PuntaDedos.fuente + '; falta codo→muñeca';
      fuentes.push(perfil.notas);
    }
    perfil.fuente = fuentes.join('; ');
  } catch (err) {
    // Sin pestañas legibles el perfil vuelve con sin dato, no se inventa.
    perfil.fuente = '';
  }
  return perfil;
}

// ---- Perfil de la app (25 Dic 2026) ----
// POST {action:"perfilAtleta", code:"####"} -> {ok:true, perfil:{disciplina,
// sexo, fechaNacimiento, edad, peso, estatura, categoriaHyrox,
// anosEntrenando, objetivo, foco, fcMax, modeloReloj}}.
// Los datos personales viven en Google Sheets, en la pestaña «Perfil y
// objetivos» del Programa Base de cada atleta (Campo | Valor | Fuente |
// Uso). La app solo los muestra: nadie los escribe ahí. Siempre exige el
// código y solo devuelve lo de ESE atleta. La edad se calcula aquí desde
// la fecha de nacimiento. Peso, estatura y sexo salen de la misma lectura
// que usa Mechanics Lab, para que las dos partes digan lo mismo.
// Si a la pestaña le falta un renglón, se agrega solo, con «Sin dato»:
// nunca se cambia un valor que ya exista.
var CAMPOS_PERFIL_ = [
  { k: 'fechaNacimiento', campo: 'Fecha de nacimiento', re: /^fecha de nacimiento/, uso: 'La edad se calcula desde esta fecha' },
  { k: 'sexo', campo: 'Sexo', re: /^(sexo|genero)\b/, uso: 'Perfil y cálculos de Mechanics Lab' },
  { k: 'peso', campo: 'Peso', re: /^(peso|masa)( corporal| actual)?( \(kg\))?$/, uso: 'En kg. Si hay plan de alimentación con peso, manda ese' },
  { k: 'estatura', campo: 'Altura', re: /^(altura|estatura)/, uso: 'En cm' },
  { k: 'disciplina', campo: 'Disciplina', re: /^disciplina/, uso: 'Encabezado del perfil' },
  { k: 'categoriaHyrox', campo: 'Categoría HYROX', re: /^categoria/, uso: 'Ej. Open Men Solo' },
  { k: 'nivel', campo: 'Nivel', re: /^nivel( de entrenamiento)?$/, uso: 'Primerizo, Principiante, Intermedio, Avanzado o Elite. Decide cómo se le explican los movimientos' },
  { k: 'anosEntrenando', campo: 'Años entrenando', re: /^anos entrenando/, uso: 'Años en total' },
  { k: 'objetivo', campo: 'Objetivo principal', re: /^objetivo( principal| declarado| \d+)?$/, uso: 'Qué quiere lograr el atleta' },
  { k: 'foco', campo: 'Foco del ciclo', re: /^foco/, uso: 'En qué se enfoca este ciclo' },
  { k: 'fcMax', campo: 'FC máxima', re: /^(fc|frecuencia cardiaca) max/, uso: 'En ppm, solo si se conoce. Nunca 220 − edad' },
  { k: 'modeloReloj', campo: 'Modelo de reloj', re: /^(modelo de(l)? )?reloj/, uso: 'Decide qué métricas se piden' }
];
// Lo que la app ya mostraba escrito en su código: pasa a la hoja al crear el renglón.
var PERFIL_INICIAL_ = {
  lenin: { nivel: 'Avanzado', disciplina: 'HYROX · Atleta híbrido', foco: 'Diciembre 2026 · Hipertrofia' },
  sebastian: { disciplina: 'HYROX' },
  temo: { nivel: 'Intermedio-avanzado', disciplina: 'HYROX' },
  ricardo: { disciplina: 'HYROX' },
  marc: { disciplina: 'Gym' }
};
var MESES_LARGOS_ = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function fechaPerfil_(v, zona) { // -> 'aaaa-mm-dd' o ''
  if (Object.prototype.toString.call(v) === '[object Date]') return isNaN(v) ? '' : Utilities.formatDate(v, zona, 'yyyy-MM-dd');
  var t = normDia_(v), m, a, me, d;
  if ((m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) { a = +m[1]; me = +m[2]; d = +m[3]; }
  else if ((m = t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/))) { d = +m[1]; me = +m[2]; a = +m[3]; }
  else if ((m = t.match(/(\d{1,2})\s*(?:de\s+)?([a-z]{3,})\.?\s*(?:del?\s+)?(\d{4})/))) {
    d = +m[1]; a = +m[3]; me = 0;
    for (var i = 0; i < 12; i++) if (MESES_LARGOS_[i].slice(0, 3) === m[2].slice(0, 3)) me = i + 1;
    if (m[2] === 'setiembre') me = 9;
  } else return '';
  if (a < 1900 || me < 1 || me > 12 || d < 1 || d > new Date(a, me, 0).getDate()) return '';
  return a + '-' + ('0' + me).slice(-2) + '-' + ('0' + d).slice(-2);
}
function edadDesde_(iso) {
  if (!iso) return null;
  var h = Utilities.formatDate(new Date(), 'America/Mexico_City', 'yyyy-MM-dd').split('-').map(Number), n = iso.split('-').map(Number);
  var e = h[0] - n[0] - (h[1] < n[1] || (h[1] === n[1] && h[2] < n[2]) ? 1 : 0);
  return e >= 0 && e < 120 ? e : null;
}
function campoPerfil_(etiqueta) {
  var t = normDia_(etiqueta);
  for (var i = 0; i < CAMPOS_PERFIL_.length; i++) if (t && CAMPOS_PERFIL_[i].re.test(t)) return CAMPOS_PERFIL_[i].k;
  return null;
}
function hojaPerfil_(athlete) {
  var ss = SpreadsheetApp.openById(PROGRAM_FILES[athlete]);
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(8000);
    var sh = ss.getSheetByName('Perfil y objetivos');
    if (!sh) {
      sh = ss.insertSheet('Perfil y objetivos');
      sh.getRange(1, 1, 2, 4).setValues([['Campo', 'Valor', 'Fuente / fecha', 'Uso en la programación'], ['Nombre', ATHLETE_NAMES[athlete], 'Accesos', 'Identidad del atleta']]);
    }
    var rows = sh.getDataRange().getValues(), hay = {}, ultima = 1;
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][0]).trim()) ultima = i + 1;
      var k = campoPerfil_(rows[i][0]); if (k) hay[k] = true;
    }
    var ini = PERFIL_INICIAL_[athlete] || {};
    var nuevas = CAMPOS_PERFIL_.filter(function(c) { return !hay[c.k]; }).map(function(c) {
      return [c.campo, ini[c.k] || 'Sin dato', ini[c.k] ? 'Valor que ya mostraba la app' : 'Por capturar', c.uso];
    });
    if (nuevas.length) {
      if (ultima + nuevas.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), ultima + nuevas.length - sh.getMaxRows());
      var destino = sh.getRange(ultima + 1, 1, nuevas.length, 4);
      if (ultima > 1) sh.getRange(2, 1, 1, 4).copyTo(destino, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
      destino.setValues(nuevas);
      SpreadsheetApp.flush();
    }
  } catch (e) { /* sin permiso o en uso: se lee lo que haya */ }
  finally { try { lock.releaseLock(); } catch (e2) {} }
  return ss;
}
function postPerfilAtleta_(body) {
  var code = String((body && body.code) || '').trim();
  var athlete = /^\d{4,8}$/.test(code) ? athleteFromCode(code) : null;
  if (!athlete || !PROGRAM_FILES[athlete]) return json({ ok: false, error: 'No se pudo cargar el perfil. Revisa el código.' });
  var p = {}, objetivos = [];
  CAMPOS_PERFIL_.forEach(function(c) { p[c.k] = ''; });
  p.edad = null;
  var ss = hojaPerfil_(athlete), sh = ss.getSheetByName('Perfil y objetivos');
  if (sh) sh.getDataRange().getValues().forEach(function(r) {
    var k = campoPerfil_(r[0]), v = r[1];
    if (!k || v === null || v === undefined || v === '' || /^sin dato/.test(normDia_(v))) return;
    if (k === 'fechaNacimiento') { p[k] = p[k] || fechaPerfil_(v, ss.getSpreadsheetTimeZone()); return; }
    if (k === 'objetivo') { objetivos.push(String(v).trim()); return; }
    if (!p[k]) p[k] = typeof v === 'number' ? v : String(v).trim();
  });
  p.objetivo = objetivos.join(' · ');
  p.edad = edadDesde_(p.fechaNacimiento);
  var hml = leerPerfilVectorial_(athlete);
  p.peso = hml.masaKg; p.estatura = hml.alturaCm; p.sexo = hml.sexo || '';
  return json({ ok: true, perfil: p });
}

// ---- Check-in diario (22 Dic 2026, preparado para redespliegue) ----
// POST {action:"saveCheckin", athlete, code, entry:{fecha, suenoH, suenoS,
// fc, hrv, bb, read, carga, tipo, dur, rpe, energia, dolor, motiv, obs,
// ajuste}}: una fila por fecha en el control del atleta; actualiza solo
// las columnas del check-in (I:Q) y ajuste (Q) sin pisar métricas del
// reloj. Hasta redesplegar, la app guarda el check-in por atleta en el
// dispositivo y la carga propia se calcula desde ahí.
// Check-in y Contraste (25 Dic 2026). El check-in va a la fila del día del
// control (solo se escribe lo que trae valor, nada se borra). Las respuestas
// de Contraste van a la pestaña «Contraste» del mismo control, una fila por
// día; si la pestaña no existe, se crea. Exige el código del atleta.
var CONTRASTE_COLS_ = [['Fecha', 'fecha'], ['Hora', 'hora'], ['Sesión', 'sesion'], ['Puntuación', 'puntuacion'], ['Veredicto', 'veredicto'],
  ['Ajuste sugerido', 'ajuste'], ['Salud', 'salud'], ['Energía (1-10)', 'energia'], ['Comida', 'comida'], ['Plan de ayer', 'plan'],
  ['Hidratación', 'agua'], ['Estrés', 'estres'], ['Dolor muscular', 'agujetas'], ['Dónde duele el músculo', 'zonasMusculo'],
  ['Molestia (0-10)', 'dolor'], ['Dónde está la molestia', 'zonasDolor'], ['Tiempo disponible', 'tiempo'], ['Horas de sueño', 'sueno'],
  ['Cómo salió', 'salio'], ['Observaciones', 'obs']];
function fechaCelda_(v, tz) { return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v || '').trim().slice(0, 10); }
function conValor_(v) { return v !== undefined && v !== null && String(v).trim() !== ''; }
// Un texto que empieza con =, +, - o @ se guarda como texto, nunca como fórmula.
function celdaSegura_(v) { return typeof v === 'number' ? v : String(v).slice(0, 900).replace(/^([=+\-@])/, "'$1"); }
function postSaveCheckin_(body) {
  const athlete = checkedAthlete(String(body.code || ''));
  if (!athlete || (body.athlete && String(body.athlete).trim() !== athlete)) return json({ ok: false, error: 'Código no válido para este atleta' });
  if (!CONTROL_FILES[athlete]) return json({ ok: false, error: 'Atleta no conocido' });
  const e = body.entry || null, c = body.contraste || null;
  const fecha = String((e && e.fecha) || (c && c.fecha) || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return json({ ok: false, error: 'Sin fecha' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.openById(CONTROL_FILES[athlete]), tz = ss.getSpreadsheetTimeZone();
    if (e) guardaCheckin_(ss.getSheetByName(ATHLETE_NAMES[athlete]), e, fecha, tz);
    if (c) guardaContraste_(ss, c, fecha, tz);
    SpreadsheetApp.flush();
    return json({ ok: true, saved: true, athlete: athlete, checkin: !!e, contraste: !!c });
  } finally { lock.releaseLock(); }
}
function guardaCheckin_(sheet, e, fecha, tz) {
  const rows = sheet.getDataRange().getValues();
  // La app usa 1 a 10; el encabezado decía 1 a 5.
  [13, 15].forEach(function(k) { const t = String((rows[0] || [])[k - 1] || ''); if (/\(1-5\)/.test(t)) sheet.getRange(1, k).setValue(t.replace('(1-5)', '(1-10)')); });
  let fila = -1;
  for (let i = 1; i < rows.length && fila < 0; i++) if (fechaCelda_(rows[i][0], tz) === fecha) fila = i;
  const vals = [e.tipo, e.dur, e.rpe, e.carga, e.energia, e.dolor, e.motiv, '', e.ajuste];
  // Observaciones (P) también guarda los scores del día: la nota se suma, no los borra.
  const antes = fila > 0 ? String(rows[fila][15] || '') : '';
  if (conValor_(e.obs)) vals[7] = 'Nota: ' + String(e.obs).replace(/\s*\|\s*/g, ' / ') + (antes.replace(/^Nota: [^|]*(\| )?/, '') ? ' | ' + antes.replace(/^Nota: [^|]*(\| )?/, '') : '');
  if (fila < 0) {
    const row = new Array(17).fill('');
    row[0] = fecha;
    vals.forEach(function(v, j) { if (conValor_(v)) row[8 + j] = celdaSegura_(v); });
    sheet.appendRow(row);
    return;
  }
  const nueva = vals.map(function(v, j) { return conValor_(v) ? celdaSegura_(v) : (rows[fila][8 + j] === undefined ? '' : rows[fila][8 + j]); });
  sheet.getRange(fila + 1, 9, 1, 9).setValues([nueva]);
}
function guardaContraste_(ss, c, fecha, tz) {
  let sheet = ss.getSheetByName('Contraste');
  if (!sheet) {
    sheet = ss.insertSheet('Contraste');
    sheet.getRange(1, 1, 1, CONTRASTE_COLS_.length).setValues([CONTRASTE_COLS_.map(function(k) { return k[0]; })]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  const rows = sheet.getDataRange().getValues(), cab = rows[0].map(String);
  let fila = -1;
  for (let i = 1; i < rows.length; i++) if (fechaCelda_(rows[i][0], tz) === fecha) fila = i;
  const vieja = fila > 0 ? rows[fila] : new Array(cab.length).fill('');
  // Por nombre de columna: se pueden mover o agregar columnas en la hoja.
  CONTRASTE_COLS_.forEach(function(k) {
    const j = cab.indexOf(k[0]);
    if (j >= 0 && c[k[1]] !== undefined && c[k[1]] !== null) vieja[j] = celdaSegura_(c[k[1]]);
  });
  vieja[cab.indexOf('Fecha')] = fecha;
  if (fila > 0) sheet.getRange(fila + 1, 1, 1, vieja.length).setValues([vieja]); else sheet.appendRow(vieja);
}
