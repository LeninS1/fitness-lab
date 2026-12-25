/* Técnica real — segundo panel de Análisis Vectorial (23 Dic 2026).
   Muestra la ejecución del atleta medida en su video, junto a la técnica
   ideal del movimiento elegido, y las compara articulación por
   articulación.

   - Los dos mecanismos usan las MISMAS longitudes (perfil del atleta).
     Del video solo salen los ángulos y la altura del apoyo; por eso la
     diferencia es de técnica, no de proporciones ni de cámara.
   - Se comparan en la misma FASE, no en el mismo segundo: inicio, punto
     clave (fondo o extensión) y fin de la repetición coinciden. La
     articulación guía es la que más se mueve en el movimiento elegido.
   - Lo que no se ve en el video es «sin dato». La diferencia describe;
     no se juzga contra un corte inventado.
   - Aislamiento: el video se quita al cerrar o cambiar de atleta.
   Usa las funciones de analisis-vectorial.html y lector-video.js. */
(function(){
"use strict";
const ARTS = ARTICULACIONES; // tobillo, rodilla, cadera, hombro, codo
const lienzo = $("mecReal"), g = lienzo.getContext("2d");
const real = { dato:null, reps:[], sel:0, guia:null, firma:"" };
const vuelta = a => a - 360 * Math.round(a / 360);

/* Ejecuta fn con otra postura puesta en el mecanismo y restaura todo.
   Así la real usa exactamente las mismas fórmulas que la ideal. */
function conPose(pose, raiz, fn){
  const phi = ESLABONES.map(e => e.phi), mano = estado.mano.phi, raizY = estadoMov.raizY, forzada = raizForzada;
  try {
    ESLABONES.forEach((e, i) => { if (i > 0) e.phi = pose[i - 1] === null ? 0 : pose[i - 1]; });
    if (manoDeclarada() && !estado.mano.fijo) estado.mano.phi = ESLABONES[5].phi + estado.mano.offset;
    raizForzada = raiz;
    return fn();
  } finally {
    ESLABONES.forEach((e, i) => { e.phi = phi[i]; });
    estado.mano.phi = mano; estadoMov.raizY = raizY; raizForzada = forzada;
  }
}
const idealEn = t => ({ pose:poseConTopes(poseMovimiento(estadoMov.nombre, t)), raiz:raizDeMovimiento(estadoMov.nombre, t) });
/* Ángulos con la convención de la página; null donde falta un eslabón o
   el plano sagital no sostiene la articulación en este movimiento. */
function angulos(pose, raiz){
  const mov = movimientoActual(), a = conPose(pose, raiz, angulosArticulares);
  const usa = { tobillo:[0], rodilla:[0,1], cadera:[1,2], hombro:[2,3], codo:[3,4] };
  const fuera = { tobillo:mov.tobilloSinDato, hombro:mov.hombroSinDato, codo:mov.codoFueraPlano };
  if (raiz && raiz.real && raiz.sinPie) fuera.tobillo = true; // el pie no se vio: no hay ángulo de tobillo
  ARTS.forEach(n => { a[n] = fuera[n] || usa[n].some(i => pose[i] === null) ? null : vuelta(a[n]); });
  return a;
}
/* ---- Repeticiones y fase ---- */
/* Gestos de varias fases (tirón olímpico, burpee, correr): un solo sube y
   baja no los describe. Se sigue el gesto entero: cada cuadro del video se
   asigna a la fase de la ideal que más se le parece, sin retroceder y sin
   saltar más de tres pasos (camino de costo mínimo). Los cuadros que no se
   parecen a ninguna fase quedan fuera. Parecido: diferencia media de ángulos
   vistos; más de 35° por cuadro es «otra cosa». Umbral: decisión HML. */
const AJENO = 35;
function seguirGesto(D, util, soloTobillo){
  const usa = soloTobillo ? ["tobillo"] : ["rodilla","cadera","hombro","codo"],
    raiz = i => !soloTobillo ? 0 : { guion:estadoMov.nombre, real:true, apoyo:"pies", fb:1, cam:0, tob:{ x:0, y:0 }, pie:D.piso && D.piso[i] !== null ? D.piso[i] : 0, sinPie:!D.piso || D.piso[i] === null }, dt = D.ts[1] - D.ts[0], salto = Math.max(1, Math.round(1 / 30 / dt)), dur = MotorHML.duracion(estadoMov.nombre) / 1000, M = Math.max(24, Math.min(240, Math.round(dur / dt / salto)));
  const I = Array.from({ length:M }, (_, j) => { const q = idealEn(j / (M - 1)), a = angulos(q.pose, q.raiz); return usa.map(n => a[n]); });
  const F = []; for (let i = util ? util[0] : 0; i <= (util ? util[1] : D.ts.length - 1); i += salto) F.push(i);
  const V = F.map(i => { const a = angulos(D.poses[i], raiz(i)); return usa.map(n => a[n]); }), n = F.length, S = M + 1, desde = new Int16Array(n * S);
  let ant = new Float64Array(S).fill(0), act = new Float64Array(S);
  const costo = (v, j) => { let s = 0, c = 0; for (let k = 0; k < usa.length; k++) if (v[k] !== null && I[j][k] !== null){ s += Math.abs(vuelta(v[k] - I[j][k])); c++; } return c > 1 || soloTobillo && c ? s / c : AJENO; };
  for (let i = 0; i < n; i++){
    for (let j = 0; j < M; j++){ let b = ant[j] + 1.5, d = j; // quedarse o correr cuesta un poco: evita vaivenes
      if (i) for (let p = 1; p <= 3; p++){ const o = (j - p + M) % M, z = ant[o] + (p - 1) * 1.5; if (z < b){ b = z; d = o; } } else { b = 0; }
      if (i && j === 0 && ant[M] + AJENO < b){ b = ant[M] + AJENO; d = M; }
      act[j] = b + costo(V[i], j); desde[i * S + j] = d; }
    let b = ant[M], d = M; if (i) for (let j = 0; j < M; j++){ const z = ant[j] + (j >= M - 3 ? 0 : AJENO * 2); if (z < b){ b = z; d = j; } }
    act[M] = b + AJENO; desde[i * S + M] = d; [ant, act] = [act, ant]; }
  let e = 0; for (let j = 1; j < S; j++) if (ant[j] < ant[e]) e = j;
  const est = new Array(n); for (let i = n - 1; i >= 0; i--){ est[i] = e; e = desde[i * S + e]; }
  const reps = []; let ini = -1; const cierra = fin => { if (ini < 0) return; const a = est[ini], z = est[fin]; if (z - a >= .5 * M && fin - ini > 4){
      const x = [], y = []; for (let i = ini; i <= fin; i++){ if (x.length && est[i] === x[x.length - 1]){ y[y.length - 1].push(D.ts[F[i]]); } else { x.push(est[i]); y.push([D.ts[F[i]]]); } }
      const pr = y.map(q => (q[0] + q[q.length - 1]) / 2), T = Array.from({ length:41 }, (_, k) => { const j = k / 40 * (M - 1); if (j <= x[0]) return y[0][0]; if (j >= x[x.length - 1]) return y[y.length - 1][y[y.length - 1].length - 1]; let h = 0; while (x[h + 1] < j) h++; return pr[h] + (pr[h + 1] - pr[h]) * (j - x[h]) / (x[h + 1] - x[h]); });
      reps.push({ a:T[0], b:T[40], mapa:T, entera:z - a >= .9 * M }); } ini = -1; };
  for (let i = 0; i < n; i++){ if (est[i] === M){ cierra(i - 1); continue; } if (ini >= 0 && est[i] < est[i - 1]) cierra(i - 1); if (ini < 0) ini = i; } cierra(n - 1);
  return reps;
}
const enMapa = (q, t) => { const x = Math.max(0, Math.min(1, t)) * 40, i = Math.min(39, Math.floor(x)); return q.mapa[i] + (q.mapa[i + 1] - q.mapa[i]) * (x - i); };
function preparar(){
  const firma = estadoMov.nombre + TecnicaIdeal.clave() + (real.dato ? real.dato.id : "");
  if (firma === real.firma) return;
  real.firma = firma; real.marco = null; real.guia = null; real.reps = [];
  if (!real.dato){ pintarReps(); return; }
  // Articulación guía: la de mayor recorrido en la técnica ideal.
  const N = 40, ideal = [];
  for (let k = 0; k <= N; k++){ const q = idealEn(k / N); ideal.push(angulos(q.pose, q.raiz)); }
  let mejor = null;
  const motor = movimientoActual().resolver === "guion";
  ARTS.forEach(n => { const x = ideal.map(a => a[n]); if (x[0] === null || motor && n === "tobillo") return;
    const rom = Math.max(...x) - Math.min(...x); if (!mejor || rom > mejor.rom) mejor = { n, rom, x }; });
  const lejos = mejor.x.map(v => Math.abs(v - mejor.x[0])), tope = Math.max(...lejos);
  // Punto clave: centro del tramo más alejado del inicio.
  const cerca = lejos.map((v, k) => v >= tope - 0.5 ? k : -1).filter(k => k >= 0);
  const kM = cerca[cerca.length >> 1];
  const guia = real.guia = { art:mejor.n, tM:Math.min(0.9, Math.max(0.1, kM / N)), signo:Math.sign(mejor.x[kM] - mejor.x[0]) || 1 };
  /* La repetición del video empieza cuando la guía ya se movió 4% (borde); la
     ideal llega a ese 4% un poco después de su inicio. Se empatan esos dos
     instantes: si no, una ejecución idéntica salía con varios grados de error. */
  { const u = .04 * tope, cruce = (i, j) => { const a = lejos[i], b = lejos[j]; return (i + (j - i) * Math.max(0, Math.min(1, (u - a) / ((b - a) || 1)))) / N; };
    let i = 0; while (i < N && lejos[i + 1] < u) i++; let j = N; while (j > 0 && lejos[j - 1] < u) j--;
    guia.tA = Math.min(guia.tM * .5, Math.max(0, cruce(i, i + 1))); guia.tB = lejos[N] > u ? 1 : Math.max(1 - (1 - guia.tM) * .5, Math.min(1, cruce(j, j - 1)));
    // Punto clave: el mismo instante con que se decide la técnica ideal, el más exigente (en deadlift, la salida; no ya de pie).
    guia.tC = Math.max(guia.tA, Math.min(guia.tB, TecnicaIdeal.momentoClave(estadoMov.nombre))); }
  const D = real.dato, s = D.poses.map(p => { const v = angulos(p, 0)[guia.art]; return v === null ? null : guia.signo * v; });
  // Solo cuenta mientras el apoyo del movimiento está quieto.
const mA = movimientoActual(), apoyo = motor ? [mA.soporteBase === "manos" ? "manos" : "libre"] : ApoyosHML.soportesDe(mA), lugar = apoyo.includes("pies") ? D.pie : apoyo.includes("manos") ? D.mano : null;
  // En la biblioteca el pie puede moverse dentro del gesto: ahí separa el propio parecido, no el pie quieto.
  const util = motor && !lugar ? null : D.tramo && D.mov === estadoMov.nombre ? D.tramo : lugar && LectorVideo.tramoApoyado(lugar, 1 / (D.ts[1] - D.ts[0])); real.util = util;
  if (util) for (let i = 0; i < s.length; i++) if (i < util[0] || i > util[1]) s[i] = null;
  const vistos = s.filter(v => v !== null), n = s.length;
  const min = Math.min(...vistos), rom = Math.max(...vistos) - min;
  guia.rom = vistos.length ? rom : null;
  const xT = motor ? ideal.map(a => a.tobillo) : [], soloTobillo = motor && mejor.rom < 12 && xT[0] !== null && Math.max(...xT) - Math.min(...xT) > 20; // elevación de talones
  if (motor && mejor.rom < 8 && !soloTobillo && vistos.length) real.reps.push({ a:D.ts[util ? util[0] : 0], m:(D.ts[util ? util[0] : 0] + D.ts[util ? util[1] : n - 1]) / 2, b:D.ts[util ? util[1] : n - 1], entera:true, fija:true }); // postura sostenida
  // El Panel ya las contó con este mismo movimiento y esta misma técnica ideal: no se repite la cuenta.
  else if (D.conteo && D.conteo.mov === estadoMov.nombre && D.conteo.clave === TecnicaIdeal.clave()) real.reps = D.conteo.reps.map(q => Object.assign({}, q));
  else if (motor) real.reps = seguirGesto(D, util, soloTobillo).filter(q => q.entera).map(q => Object.assign(q, { m:enMapa(q, guia.tM) }));
  // Al menos 25° y un tercio del recorrido ideal: si no, es otro movimiento.
  else if (vistos.length && rom >= Math.max(25, mejor.rom * .35)){
    // Histéresis: sube de 65% del recorrido y vuelve a bajar de 35%.
    let pico = -1, arriba = false; const picos = [];
    for (let i = 0; i < n; i++){ if (s[i] === null) continue;
      if (!arriba && s[i] >= min + .65 * rom){ arriba = true; pico = i; }
      if (arriba && s[i] > s[pico]) pico = i;
      if (arriba && s[i] < min + .35 * rom){ picos.push(pico); arriba = false; } }
    if (arriba) picos.push(pico);
    picos.forEach((m, k) => {
      const borde = paso => { // último cuadro quieto antes (o después) del punto clave
        const fin = paso < 0 ? (k ? picos[k - 1] : 0) : (k < picos.length - 1 ? picos[k + 1] : n - 1);
        let bajo = Infinity; for (let i = m; paso < 0 ? i >= fin : i <= fin; i += paso) if (s[i] !== null) bajo = Math.min(bajo, s[i]);
        for (let i = m; paso < 0 ? i >= fin : i <= fin; i += paso) if (s[i] !== null && s[i] <= bajo + .04 * rom) return { i, bajo, ok:bajo < min + .35 * rom };
        return { i:fin, bajo, ok:false }; };
      const a = borde(-1), b = borde(1);
      if (m - a.i >= 2 && b.i - m >= 2) real.reps.push({ a:D.ts[a.i], m:D.ts[m], b:D.ts[b.i], base:guia.signo * a.bajo, entera:a.ok && b.ok });
    });
  }
  // Subirse o bajarse de la barra no es una repetición: sale cortada.
  if (real.reps.filter(q => q.entera).length > 1) real.reps = real.reps.filter(q => q.entera);
  if (!real.reps.length){ const i = D.ts[util ? util[0] : 0], f = D.ts[util ? util[1] : n - 1]; real.reps.push({ a:i, m:i + (f - i) * guia.tM, b:f, clip:true }); }
  real.sel = Math.max(0, real.reps.findIndex(q => q.entera));
  pintarReps();
}
const rep = () => real.reps[real.sel];
function segundo(t){ const q = rep(), M = real.guia.tM; if (q.mapa) return enMapa(q, t);
  if (q.clip || q.fija) return t <= M ? q.a + (q.m - q.a) * t / M : q.m + (q.b - q.m) * (t - M) / (1 - M);
  const { tA, tB } = real.guia, T = real.dato.ts; // fuera de los bordes sigue al mismo ritmo, sin salirse del video
  return Math.max(T[0], Math.min(T[T.length - 1], t <= M ? q.m - (q.m - q.a) * (M - t) / (M - tA) : q.m + (q.b - q.m) * (t - M) / (tB - M))); }
function medidaEn(t){ // postura del video en la fase t, interpolada entre cuadros
  const D = real.dato, seg = segundo(t), dt = D.ts[1] - D.ts[0];
  const x = Math.max(0, Math.min(D.ts.length - 1, (seg - D.ts[0]) / dt)), i = Math.floor(x), j = Math.min(D.ts.length - 1, i + 1), u = x - i;
  const mez = (a, b, giro) => a === null || b === null ? null : a + (giro ? vuelta(b - a) : b - a) * u;
  const base = D.alto[Math.max(0, Math.min(D.ts.length - 1, Math.round((rep().a - D.ts[0]) / dt)))], h = mez(D.alto[i], D.alto[j]);
  // Altura del apoyo: arranca igual que la ideal y sube o baja lo medido.
  const sube = h === null || base === null || base === undefined ? 0 : (h - base) * ESLABONES[1].len / 100;
  const pose = D.poses[i].map((a, k) => mez(a, D.poses[j][k], true));
  if (movimientoActual().resolver === "guion") return { seg, pose, raiz:MotorHML.raizReal(estadoMov.nombre, t, pose, sube, D.piso ? mez(D.piso[i], D.piso[j], true) : null) };
  return { seg, pose, raiz:raizDeMovimiento(estadoMov.nombre, 0) + sube };
}
/* ---- Encuadre común ---- */
function encuadre(){
  preparar();
  const firma = real.firma + "|" + real.sel + "|" + (estado.mano.lenCm || "");
  if (real.marco && real.marco.firma === firma) return real.marco;
  const xs = [0], ys = [0.3], motor = movimientoActual().resolver === "guion", pasos = motor ? 48 : 16;
  if (motor){ xs.length = 0; DibujoHML.alcance(estadoMov.nombre, movimientoActual()).forEach(q => { xs.push(q[0]); ys.push(q[1]); });
    for (let k = 0; k <= pasos; k++){ const o = MotorHML.estadoEn(estadoMov.nombre, k / pasos).otra; if (o) [o.talon, o.punta, o.rod].forEach(p => { xs.push(p.x); ys.push(p.y); }); } }
  if (!motor && !movimientoActual().sinPieFirme && !movimientoActual().etiquetaPie) xs.push(-.3 * ESLABONES[0].len / 100, .7 * ESLABONES[0].len / 100); // el pie completo, no solo el tobillo
  const suma = (pose, raiz) => conPose(pose, raiz, puntos).pts.forEach((p, i) => {
    if (i > 0 && pose[Math.min(4, i - 1)] === null) return; xs.push(p.x); ys.push(p.y);
    if (i === 3 && pose[2] !== null) ys.push(p.y + .3 * Math.cos(pose[2] * Math.PI / 180)); }); // hasta arriba de la cabeza
  for (let k = 0; k <= pasos; k++){ const q = idealEn(k / pasos); suma(q.pose, q.raiz);
    if (real.dato){ const m = medidaEn(k / pasos); suma(m.pose, m.raiz); } }
  return real.marco = { firma, x0:Math.min(...xs), x1:Math.max(...xs), y0:0, y1:Math.max(...ys) + .1 };
}
/* ---- Dibujo ---- */
function dibujarReal(){
  preparar();
  const mov = movimientoActual();
  $("rotuloIdeal").textContent = mov.nombre.split(" · ")[0] + " · " + TecnicaIdeal.nota(estadoMov.nombre) + " · " + origenMedidas();
  const dpr = window.devicePixelRatio || 1, caja = lienzo.getBoundingClientRect(), W = Math.max(50, caja.width), H = Math.max(50, caja.height);
  if (lienzo.width !== Math.round(W * dpr) || lienzo.height !== Math.round(H * dpr)){ lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = "#141517"; g.fillRect(0, 0, W, H);
  if (!real.dato || !vista) return;
  const X = vista.X, linea = (a, b, color, ancho, guion) => { g.strokeStyle = color; g.lineWidth = ancho; g.lineCap = "round"; g.setLineDash(guion || []);
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]); };
  const suelo = X({ x:0, y:0 }).y; linea({ x:6, y:suelo }, { x:W - 6, y:suelo }, "#90979e", 2);
  const eReal = m0 => m0.raiz && m0.raiz.guion ? m0.raiz : null;
  if (mov.resolver !== "guion" && movimientoActual().carpeta !== "patrones" || mov.dibujo === "barraFija") dibujarApoyoFijo(g, X, mov);
  // Silueta de la ideal, tenue, para ver la diferencia de un vistazo
  const pI = puntos().pts; for (let i = 1; i <= 5; i++) linea(X(pI[i - 1]), X(pI[i]), "rgba(255,255,255,.28)", 3, [4, 6]);
  const m = medidaEn(estadoMov.t), falta = m.pose.findIndex(p => p === null), hasta = falta < 0 ? 5 : falta;
  const P = conPose(m.pose, m.raiz, puntos), completo = falta < 0;
  const motor = eReal(m);
  if (motor){ DibujoHML.suelo(g, X, W, motor.cam || 0); if (hasta === 5) DibujoHML.implemento(g, X, P.pts, Object.assign({ pose:m.pose, otra:MotorHML.estadoEn(estadoMov.nombre, estadoMov.t).otra }, motor), mov, W); if (!motor.sinPie) DibujoHML.pie(g, X, P.pts, P.talon, P.punta, ESLABONES[0].color); }
  else if (!mov.sinPieFirme && !mov.etiquetaPie) GraficasHML.pie(g, X(P.pts[0]), X(P.talon), X(P.punta), ESLABONES[0].color);
  for (let i = 1; i <= hasta; i++) linea(X(P.pts[i - 1]), X(P.pts[i]), ESLABONES[i].color, 7);
  if (hasta > 2) dibujarCabeza(g, X, P.pts, ESLABONES[3].color);
  if (cmVisible && completo && !(mov.resolver === "desplante") && !(motor && motor.falta2)){
    // Recorrido del CM en la repetición
    const clave = real.marco.firma + "|" + estado.sexo;
    if (!real.cm || real.cm.clave !== clave){ real.cm = { clave, r:[] };
      for (let k = 0; k <= 50; k++){ const q = medidaEn(k / 50); if (q.pose.every(p => p !== null)) real.cm.r.push(conPose(q.pose, q.raiz, centroMasa).cuerpo); } }
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2; g.beginPath();
    real.cm.r.forEach((q, i) => { const s = X(q); i ? g.lineTo(s.x, s.y) : g.moveTo(s.x, s.y); }); g.stroke();
    const c = conPose(m.pose, m.raiz, centroMasa), manda = c.total || c.cuerpo;
    if (c.base){ const ok = manda.x >= c.base[0] && manda.x <= c.base[1], col = ok ? "#22c55e" : "#ff5a5a", q = X(manda);
      linea({ x:X({ x:c.base[0], y:0 }).x, y:suelo + 4 }, { x:X({ x:c.base[1], y:0 }).x, y:suelo + 4 }, col, 4); linea(q, { x:q.x, y:suelo + 4 }, col, 1.5, [4, 4]); }
    if (c.colgado){ const a = X(c.colgado), q = X(manda); linea(a, { x:a.x, y:Math.max(a.y, q.y) + 30 }, "#22c55e", 1.5, [4, 4]); }
    [[c.cuerpo, "#fff"], [c.total, "#cf4f00"]].forEach(([p, col]) => { if (!p) return; const q = X(p);
      g.beginPath(); g.arc(q.x, q.y, 9, 0, 7); g.fillStyle = "#141517"; g.fill(); g.fillStyle = col;
      [0, 2].forEach(k => { g.beginPath(); g.moveTo(q.x, q.y); g.arc(q.x, q.y, 9, k * Math.PI / 2, (k + 1) * Math.PI / 2); g.fill(); });
      g.beginPath(); g.arc(q.x, q.y, 9, 0, 7); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); });
  }
  const aR = angulos(m.pose, m.raiz), q0 = ESLABONES.slice(1).map(e => e.phi), aI = angulos(q0, null);
  for (let i = 0; i <= hasta; i++){ const q = X(P.pts[i]), art = ARTS[i];
    g.beginPath(); g.arc(q.x, q.y, 6, 0, 7); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#141517"; g.lineWidth = 2; g.stroke();
    if (!art || aR[art] === null || aI[art] === null) continue;
    const d = Math.round(vuelta(aR[art] - aI[art])); if (Math.abs(d) < 5) continue;
    g.font = "600 11.5px Inter,sans-serif"; g.textAlign = "left"; g.lineWidth = 3.5; g.strokeStyle = "rgba(0,0,0,.9)";
    const t = (d > 0 ? "+" : "−") + Math.abs(d) + "°"; g.strokeText(t, q.x + 10, q.y - 8); g.fillStyle = "#7a4600"; g.fillText(t, q.x + 10, q.y - 8); }
  if (!completo){ g.font = "600 11px Inter,sans-serif"; g.textAlign = "center"; g.fillStyle = "#cfd3d7";
    g.fillText(hasta ? "Sin dato arriba de " + ["", "la rodilla", "la cadera", "el hombro", "el codo"][hasta] + " en este cuadro" : "Sin dato en este cuadro", W / 2, H - 10); }
  $("rotuloReal").textContent = (real.reps.length > 1 ? "Rep " + (real.sel + 1) + " · " : "") + m.seg.toFixed(2) + " s del video";
  pintarTabla(aI, aR, m, completo);
}
/* ---- Coordinación cadera-rodilla ----
   Diagrama ángulo-ángulo (Bartlett, pp. 99-105): cada punto es un
   instante. Una línea recta es que cadera y rodilla se mueven a la par;
   un tramo casi horizontal o vertical, que solo una lo hace. */
function curvas(){
  const firma = encuadre().firma; if (real.curvas && real.curvas.firma === firma) return real.curvas;
  const c = real.curvas = { firma, ideal:[], real:[] };
  for (let k = 0; k <= 60; k++){ const q = idealEn(k / 60); c.ideal.push(angulos(q.pose, q.raiz));
    if (real.dato){ const m = medidaEn(k / 60); c.real.push(angulos(m.pose, m.raiz)); } }
  return c;
}
function dibujarCoordinacion(cv){
  const c = curvas(), k = Math.round(estadoMov.t * 60), curva = (nombre, color, q) => { const p = q[k];
    return { nombre, c:color, x:q.map(a => a.rodilla), y:q.map(a => a.cadera), punto:p && [p.rodilla, p.cadera], lectura:p ? p.cadera : null, dec:0 }; };
  const S = [curva("Ideal", "#8aa3bf", c.ideal)]; if (c.real.length) S.push(curva("Real", "#12315a", c.real));
  const x = S.flatMap(s => s.x).filter(v => v !== null), m = Math.max(5, (Math.max(...x) - Math.min(...x)) * .05);
  GraficasHML.dibujar(cv, { titulo:"Coordinación cadera–rodilla", unidad:"cadera, °", libre:true, grados:true, x0:Math.min(...x) - m, x1:Math.max(...x) + m, ejeX:"Flexión de rodilla (°)", series:S });
}
/* La articulación que más se mueve, ideal y real en la misma fase. */
function dibujarGuia(cv){
  const c = curvas(), rom = n => { const x = c.ideal.map(a => a[n]).filter(v => v !== null); return x.length ? Math.max(...x) - Math.min(...x) : -1; }, art = real.guia ? real.guia.art : ARTS.reduce((a, n) => rom(n) > rom(a) ? n : a, "rodilla"), x = c.ideal.map((_, k) => k / 60 * 100), s = [{ nombre:"Ideal", c:"#8aa3bf", x, y:c.ideal.map(a => a[art]) }];
  if (c.real.length) s.push({ nombre:"Real", c:"#12315a", x, y:c.real.map(a => a[art]) });
  GraficasHML.dibujar(cv, { titulo:"Flexión de " + art + (c.real.length ? ": ideal y real" : ": ideal"), unidad:"grados", grados:true, x0:0, x1:100, cursor:estadoMov.t * 100, fx:v => v + "%", ejeX:"Ciclo del movimiento", series:s });
}
/* Quién sostiene: parte de cada articulación en el momento de soporte
   Ms = Mk − Ma − Mh (Winter §11.1), con carga y peso propio. */
function reparto(){
  if (soportes().join() !== "pies" || movimientoActual().resolver === "guion") return null; // solo tiene sentido con los pies firmes
  const T = momentosTotales(), M = T && T.slice(1, 4); if (!M || M.some(x => x === null)) return null;
  const S = M[1] - M[0] - M[2]; return S > 10 ? [-M[0] / S, M[1] / S, -M[2] / S] : null;
}
/* ---- Tabla ---- */
function resumenRep(){ // punto clave y diferencia media en toda la repetición
  if (real.media && real.media.firma === real.marco.firma) return real.media;
  const suma = {}, cuenta = {}, r = { firma:real.marco.firma, media:{}, clave:{}, ideal:{} };
  for (let k = 0; k <= 40; k++){ const t = k / 40, q = idealEn(t), m = medidaEn(t), a = angulos(q.pose, q.raiz), b = angulos(m.pose, m.raiz);
    ARTS.forEach(n => { if (a[n] === null || b[n] === null) return; suma[n] = (suma[n] || 0) + Math.abs(vuelta(b[n] - a[n])); cuenta[n] = (cuenta[n] || 0) + 1; }); }
  const q = idealEn(real.guia.tC), m = medidaEn(real.guia.tC), a = angulos(q.pose, q.raiz), b = angulos(m.pose, m.raiz);
  ARTS.forEach(n => { r.ideal[n] = a[n]; r.media[n] = cuenta[n] >= 21 ? suma[n] / cuenta[n] : null; r.clave[n] = a[n] === null || b[n] === null ? null : vuelta(b[n] - a[n]); });
  return real.media = r;
}
// Colgado de las manos, las piernas van libres: se miden, pero no son error de técnica.
const seJuzga = n => soportes().join() !== "manos" || CARGAN.manos.includes(n);
let filas = null;
function pintarTabla(aI, aR, m, completo){
  const res = resumenRep(), con = v => v === null || v === undefined ? "—" : String(Math.round(v) || 0).replace("-", "−"), sig = v => { if (v === null) return "—"; const r = Math.round(v); return (r > 0 ? "+" : r < 0 ? "−" : "") + Math.abs(r); };
  const dif = {}; ARTS.forEach(n => { dif[n] = aI[n] === null || aR[n] === null ? null : vuelta(aR[n] - aI[n]); });
  const tabla = [["Ideal", ARTS.map(n => con(aI[n]))], ["Real", ARTS.map(n => con(aR[n] === null || aI[n] === null ? aR[n] : aI[n] + dif[n]))],
    ["Diferencia", ARTS.map(n => sig(dif[n])), "dif"], ["Media en la rep", ARTS.map(n => con(res.media[n]))]];
  if (vectorFuerza()){ const mI = momentosTotales(), mR = completo ? conPose(m.pose, m.raiz, momentosTotales) : [];
    // Los N·m del video están en el Panel; aquí, cuánto se apartan de la ideal.
    const mas = i => { const a = mI[i + 1], b = mR[i + 1]; return a === null || b === null || a === undefined || b === undefined || Math.abs(a) < 10 ? "—" : sig((Math.abs(b) / Math.abs(a) - 1) * 100) + "%"; };
    tabla.push(["Momento, dif.", ARTS.map((_, i) => mas(i))]);
    const qI = reparto(), qR = completo ? conPose(m.pose, m.raiz, reparto) : null, pts = ARTS.map((_, i) => qI && qR && i < 3 ? sig((qR[i] - qI[i]) * 100) : "—");
    if (qI && qR) tabla.push(["Sostiene, dif. pts", pts]); }
  pintarEficacia();
  const mayor = ARTS.reduce((a, n) => dif[n] !== null && seJuzga(n) && (a === null || Math.abs(dif[n]) > Math.abs(dif[a])) ? n : a, null);
  const cuerpo = $("cmpCuerpo");
  if (!filas || filas.length !== tabla.length){ cuerpo.textContent = ""; filas = tabla.map(() => { const tr = document.createElement("tr"); for (let i = 0; i < 6; i++) tr.appendChild(document.createElement("td")); cuerpo.appendChild(tr); return tr; }); }
  tabla.forEach(([n, v, clase], f) => { filas[f].className = clase || ""; [n, ...v].forEach((x, i) => { const td = filas[f].children[i]; if (td.textContent !== x) td.textContent = x;
    td.classList.toggle("mayor", clase === "dif" && i > 0 && ARTS[i - 1] === mayor && Math.abs(dif[mayor]) >= 5); }); });
  const D = real.dato, q = rep(), top = ARTS.filter(n => seJuzga(n) && res.clave[n] !== null && Math.abs(res.clave[n]) >= 5).sort((a, b) => Math.abs(res.clave[b]) - Math.abs(res.clave[a])).slice(0, 3);
  const nota = [
    q.clip ? "No se reconoció una repetición de este movimiento" + (real.guia.rom === null ? ": no se ve " + real.guia.art : ": " + real.guia.art + " se mueve " + Math.round(real.guia.rom) + "°") + ". Revisa que el movimiento elegido sea el del video; se muestra el video completo."
      : (q.entera ? "" : "Repetición cortada. ") + "En el punto clave: " +
        (top.length ? top.map(n => n + " " + Math.abs(Math.round(res.clave[n])) + "° " + (res.ideal[n] < -5 ? (res.clave[n] < 0 ? "más" : "menos") + " de extensión" : (res.clave[n] > 0 ? "más" : "menos") + " de flexión") + " que la ideal").join("; ") : "menos de 5° de diferencia") + ".",
    !q.clip && top.length && Math.abs(res.clave[top[0]]) >= 90 ? "La diferencia es tan grande que quizá el movimiento elegido no es el del video." : "",
    D.frenteVisto ? "" : "No se distingue hacia dónde mira: la postura puede salir en espejo.",
    1 / (D.ts[1] - D.ts[0]) < 28 ? "Video a menos de 30 cuadros/s." : "",
    estado.perfilCargado ? "" : "Sin perfil: longitudes de esquema, no del atleta."].filter(Boolean).join(" ");
  if ($("cmpNota").textContent !== nota) $("cmpNota").textContent = nota;
}
function pintarReps(){
  const s = $("realRep"); s.textContent = "";
  real.reps.forEach((q, i) => { const o = document.createElement("option"); o.value = i;
    o.textContent = q.clip ? "video completo" : (i + 1) + " de " + real.reps.length + " · " + q.a.toFixed(1) + "–" + q.b.toFixed(1) + " s" + (q.entera ? "" : " · cortada"); s.appendChild(o); });
  s.value = real.sel; $("cmp").hidden = !real.dato; $("realVacio").hidden = !!real.dato;
}
/* ---- Carga y retiro ---- */
/* El video se analiza en el Panel; aquí solo llega la ejecución medida, con
   su movimiento, su carga y dónde nace el peso. */
let turno = 0;
function poner(serie, clave, extra){
  real.dato = Object.assign({ id:++turno, clave }, serie, extra);
  const m = extra.mov && MOVIMIENTOS[extra.mov] && extra.mov;
  if (m){ pausarMovimiento(); limpiarAjustesManuales(); estadoMov.nombre = m; estadoMov.t = TecnicaIdeal.momentoClave(m);
    const mov = MOVIMIENTOS[m], o = { hombros:"hombro", cadera:"cadera", codos:"codo", manos:"agarre" }[extra.cargaEn];
    if (mov.origenes && mov.origenes.includes(o)) (estado.origenes = estado.origenes || {})[mov.resolver + mov.nombre] = o; }
  estadoMov.elegido = !!m; if (m) estado.conPeso[m] = extra.cargaKg > 0; // BW o W, según lo declarado en el Panel
  ajustarCarga(); if (extra.cargaKg > 0){ estado.modo = "peso"; estado.F = extra.cargaKg; }
  mostrar(true); aplicarPoseMovimiento(); preparar();
  if (extra.t > 0 && real.reps.length > 1){ // la repetición que se estaba viendo
    const k = real.reps.findIndex(q => extra.t >= q.a && extra.t <= q.b); if (k >= 0){ real.sel = k; pintarReps(); } }
  if (m) estadoMov.t = real.guia.tC;
  aplicarPoseMovimiento(); actualizar();
}
/* Cuenta las repeticiones de un video con el patrón del movimiento ya puesto.
   Lo pide el Panel (ciclo-ideal.js): es la única cuenta. */
function contar(serie, extra){
  const antes = real.dato; real.dato = Object.assign({ id:++turno }, serie, extra); real.firma = "";
  try { preparar(); return real.reps.some(q => q.clip) ? null : { mov:estadoMov.nombre, clave:TecnicaIdeal.clave(), art:real.guia.art, reps:real.reps.map(q => Object.assign({}, q)) }; }
  finally { real.dato = antes; real.firma = ""; real.guia = null; real.reps = []; real.cm = real.media = real.contra = null; }
}
/* ---- Solo ideal, o ideal y real ----
   En «Solo ideal» el video queda guardado aparte: la ideal va a su propio
   ritmo y ninguna gráfica lo mezcla. Al volver, regresa como estaba. */
let guardado = null;
function mostrar(ambas){
  if (ambas && guardado){ const s = guardado; guardado = null; real.dato = s.dato;
    if (s.mov !== estadoMov.nombre && MOVIMIENTOS[s.mov]){ pausarMovimiento(); limpiarAjustesManuales(); estadoMov.nombre = s.mov; estadoMov.t = 0; } // el video es de este movimiento
    aplicarPoseMovimiento(); preparar(); if (real.reps[s.sel]){ real.sel = s.sel; pintarReps(); } }
  else if (!ambas && real.dato){ preparar(); guardado = { dato:real.dato, sel:real.sel, mov:estadoMov.nombre }; real.dato = null; real.cm = real.media = real.contra = null; $("rotuloReal").textContent = ""; }
  $("paneles").classList.toggle("solo", !ambas);
  document.querySelectorAll("[data-vista]").forEach(b => { const on = (b.dataset.vista === "ambas") === ambas; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
}
document.querySelectorAll("[data-vista]").forEach(b => b.addEventListener("click", () => { mostrar(b.dataset.vista === "ambas"); actualizar(); }));
function quitar(){
  turno++;
  if (guardado){ real.dato = guardado.dato; guardado = null; }
  if (real.dato && real.dato.cargaKg && estado.F === real.dato.cargaKg) estado.F = null; // venía con el video
  real.dato = null; real.cm = real.media = real.contra = null; $("rotuloReal").textContent = "";
  PerfilAtleta.sesion.borrar("video");
}
let atleta = perfilRestaurado ? perfilRestaurado.clave : null;
$("realQuitar").addEventListener("click", () => { pausarMovimiento(); quitar(); mostrar(false); actualizar(); });
$("realRep").addEventListener("change", () => { real.sel = +$("realRep").value; actualizar(); });
/* ---- Contraste: eficacia y eficiencia ----
   Eficacia: ¿cumple el movimiento? Recorrido de la articulación guía contra
   el de la ideal. Eficiencia: ¿cuánto le cuesta? Momento en las
   articulaciones que cargan, en el punto clave, contra la ideal con el mismo
   cuerpo y la misma carga (0% = igual de barato). Se leen juntas: con menos
   recorrido cuesta menos, y eso no es mejor técnica. Es estático: no incluye
   velocidad. */
const CARGAN = { pies:["tobillo","rodilla","cadera"], manos:["hombro","codo"], "pies,espalda":["rodilla","cadera"], "pies,manos":["hombro","codo"], pelvis:["cadera"] };
function contraste(){
  const firma = encuadre().firma.split("|").slice(0, -2).join("|") + estado.masaKg + estado.sexo + estado.F + ObjetivoHML.firma();
  if (real.contra && real.contra.firma === firma) return real.contra;
  const c = real.contra = { firma, reps:[], zona:ObjetivoHML.aisla(estadoMov.nombre) }, tM = real.guia.tM, tC = real.guia.tC, g = real.guia.art, cargan = CARGAN[(movimientoActual().resolver === "guion" ? MotorHML.soportes(MotorHML.estadoEn(estadoMov.nombre, tC)) : soportes()).join()] || CARGAN.pies;
  const q = idealEn(tC), a0 = idealEn(0), aM = angulos(idealEn(tM).pose, idealEn(tM).raiz)[g], medir = p => ({ a:angulos(p.pose, p.raiz), M:p.pose.every(x => x !== null) && pesoPropioMj() ? conPose(p.pose, p.raiz, momentosTotales) : null });
  const costo = M => { const x = M && cargan.map(n => Math.abs(M[ARTS.indexOf(n) + 1])); return !x || x.some(v => !isFinite(v)) || cargan.some(n => M[ARTS.indexOf(n) + 1] === null) ? null : Math.max(...x) + .1 * x.reduce((s, v) => s + v, 0); };
  const I = c.ideal = medir(q), inicio = angulos(a0.pose, a0.raiz)[g], rango = Math.abs(aM - inicio), cI = costo(I.M), sel = real.sel;
  c.cargan = cargan;
  // Aislamiento: qué parte del trabajo hace la zona en cada repetición.
  const reparte = fn => ObjetivoHML.repartir(Array.from({ length:ObjetivoHML.N + 1 }, (_, i) => medir(fn(i / ObjetivoHML.N))));
  const reparteSi = c.zona && !ObjetivoHML.fuera(estadoMov.nombre);
  if (reparteSi) c.ideal.R = reparte(idealEn);
  if (!rep().clip) real.reps.forEach((_, k) => { real.sel = k; const m = medir(medidaEn(tC)), mM = angulos(medidaEn(tM).pose, medidaEn(tM).raiz)[g], m0 = rep().base !== undefined ? rep().base : angulos(medidaEn(0).pose, 0)[g], cR = costo(m.M);
    c.reps.push({ a:m.a, M:m.M, R:reparteSi ? reparte(medidaEn) : null, eficacia:mM === null || m0 === null || !(rango > 5) ? null : Math.abs(mM - m0) / rango * 100, extra:movimientoActual().balistico || cR === null || !(cI > 10) ? null : (cR / cI - 1) * 100 }); });
  real.sel = sel;
  return c;
}
const prom = x => { const v = x.filter(q => q !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
const firmado = (x, u) => { if (x === null) return "—"; const r = Math.round(x); return (r > 0 ? "+" : r < 0 ? "−" : "") + Math.abs(r) + u; };
function pintarEficacia(){
  const c = contraste(), r = c.reps[real.sel], n = c.reps.length;
  $("efRango").textContent = !r || r.eficacia === null ? "—" : Math.round(r.eficacia) + "%";
  const z = c.zona, parte = q => q && q.R && q.R[z] !== null ? Math.round(q.R[z] * 100) : null, pc = x => x === null ? "—" : x + "%";
  $("efCostoTxt").textContent = z ? "Aislamiento · trabajo de " + z + (parte(c.ideal) === null ? "" : ", ideal " + pc(parte(c.ideal))) : "Eficiencia · esfuerzo contra la ideal";
  if (z){ const I = parte(c.ideal), dp = q => parte(q) === null || I === null ? null : parte(q) - I; $("efCosto").textContent = firmado(r ? dp(r) : null, " pts"); $("efReps").textContent = n < 2 || dp(c.reps[0]) === null || dp(c.reps[n - 1]) === null ? "—" : firmado(dp(c.reps[0]), "") + " → " + firmado(dp(c.reps[n - 1]), " pts"); return; }
  $("efCosto").textContent = !r ? "—" : firmado(r.extra, "%");
  $("efReps").textContent = n < 2 || c.reps[0].extra === null || c.reps[n - 1].extra === null ? "—" : firmado(c.reps[0].extra, "%") + " → " + firmado(c.reps[n - 1].extra, "%");
}
/* Aislamiento: gastar en la zona es lo que se busca; se avisa cuando el
   trabajo se va a otra articulación o cuando la serie lo va repartiendo.
   Diferencias de 8 puntos o más: decisión HML. */
function textoAislamiento(c, L){
  const z = c.zona, I = c.ideal.R, V = c.reps.map(r => r.R).filter(r => r && r[z] !== null), n = V.length, p = x => Math.round(x * 100); L.push("Objetivo: aislar " + z + ".");
  if (!n || !I || I[z] === null) return void L.push(ObjetivoHML.fuera(estadoMov.nombre) ? "Aislamiento: sin dato; los codos se abren hacia los lados y de perfil no se mide." : "Aislamiento: sin dato; faltan masa, sexo, carga o ver alguna articulación.");
  const m = a => prom(V.map(r => r[a])); L.push("Aislamiento: " + "la parte del trabajo que hace " + z + " queda a " + firmado((m(z) - I[z]) * 100, " puntos") + " de la ideal (" + p(I[z]) + "%)" + (n > 1 ? "; de la primera a la última, " + firmado((V[0][z] - I[z]) * 100, "") + " a " + firmado((V[n - 1][z] - I[z]) * 100, "") : "") + ".");
  const d = ObjetivoHML.ARTS.filter(a => a !== z && m(a) !== null).map(a => [a, m(a) - (I[a] || 0)]).filter(q => q[1] >= .08).sort((a, b) => b[1] - a[1]);
  if (d.length) L.push("Compensa con " + d.slice(0, 2).map(q => q[0] + " (+" + p(q[1]) + " puntos)").join(" y ") + ".");
  if (n > 2 && V[0][z] - V[n - 1][z] >= .08) L.push("Conforme avanza la serie, la zona trabaja menos: el esfuerzo se va a otro lado.");
}
/* Texto que regresa al Panel: qué tan lejos queda de la ideal en todas las
   repeticiones y qué corregir, de mayor a menor diferencia. */
function textoContraste(){
  const c = contraste(), n = c.reps.length, mov = movimientoActual().nombre; if (!n) return null;
  const ef = prom(c.reps.map(r => r.eficacia)), ex = prom(c.reps.map(r => r.extra)), L = ["Contraste con la técnica ideal · " + mov + " · " + n + (n === 1 ? " repetición" : " repeticiones") + "."];
  L.push("Ideal: " + TecnicaIdeal.nota(estadoMov.nombre) + ", con " + origenMedidas() + ".");
  if (ef !== null) L.push("Eficacia: logra " + Math.round(ef) + "% del recorrido de " + real.guia.art + " de la ideal.");
  if (c.zona) textoAislamiento(c, L); else L.push(movimientoActual().balistico ? "Eficiencia: sin dato; en un gesto rápido el momento estático no la mide." : ex === null ? "Eficiencia: sin dato; " + (!(estado.masaKg > 0) ? "falta el peso del atleta." : medidaEn(real.guia.tC).raiz.falta2 ? "el video de perfil solo mide una pierna." : c.ideal.M ? "aquí casi no carga ninguna articulación o no se ve alguna." : "falta la carga.") : "Eficiencia: en el punto clave el esfuerzo es " + firmado(ex, "%") + " contra la ideal" + (n > 1 ? "; de la primera a la última, " + firmado(c.reps[0].extra, "%") + " a " + firmado(c.reps[n - 1].extra, "%") : "") + ".");
  if (!c.zona && ex !== null && ex < -5 && ef !== null && ef < 90) L.push("Cuesta menos porque recorre menos, no por mejor técnica.");
  const d = ARTS.filter(seJuzga).map(a => { const x = c.reps.map(r => r.a[a] === null || c.ideal.a[a] === null ? null : vuelta(r.a[a] - c.ideal.a[a])), m = prom(x), v = x.filter(q => q !== null);
    return { a, m, min:Math.min(...v), max:Math.max(...v), I:c.ideal.a[a] }; }).filter(x => x.m !== null && Math.abs(x.m) >= 8 && x.min * x.max > 0).sort((x, y) => Math.abs(y.m) - Math.abs(x.m)).slice(0, 3);
  if (c.ideal.M) L.push("El esfuerzo se compara sin inercia; los N·m del video están en las gráficas del Panel.");
  L.push(d.length ? "Qué corregir (se repite en todas):" : "Ninguna articulación se aparta más de 8° de la ideal de forma constante.");
  d.forEach(x => { const i = ARTS.indexOf(x.a) + 1, MR = prom(c.reps.map(r => r.M && r.M[i] !== null ? Math.abs(r.M[i]) : null)), MI = c.ideal.M && c.ideal.M[i] !== null ? Math.abs(c.ideal.M[i]) : null;
    const mas = x.m > 0, ext = x.I < -5; L.push("· " + x.a + ": " + (mas !== ext ? "sobran " : "faltan ") + Math.round(Math.abs(x.m)) + "° de " + (ext ? "extensión" : "flexión") + (c.cargan.includes(x.a) && MR !== null && MI !== null && MI > 10 ? "; " + firmado((MR / MI - 1) * 100, "%") + " de momento" : c.cargan.includes(x.a) ? "" : "; secundaria, casi no carga aquí") + "."); });
  return L.join("\n");
}
$("realEnviar").addEventListener("click", () => { const t = textoContraste(), b = $("realEnviar"), dice = b.textContent;
  b.textContent = !t ? "Sin repetición que contrastar" : real.dato.envio && EnlaceHML.enviar({ tipo:"contraste", id:real.dato.envio, texto:t }) ? "Enviado: míralo en «Ver veredicto»" : "No se pudo enviar";
  setTimeout(() => { b.textContent = dice; }, 3500); });

window.TecnicaReal = {
  encuadre, dibujar:dibujarReal, dibujarCoordinacion, dibujarGuia, contar,
  duracion: t => { if (!real.dato || !real.guia) return null; const q = rep(), M = real.guia.tM; if (q.mapa){ const u = Math.min(.95, t); return 1000 * Math.max(.1, (enMapa(q, u + .05) - enMapa(q, u)) / .05); }
    const l = q.clip || q.fija; return 1000 * Math.max(.1, t < M ? (q.m - q.a) / (M - (l ? 0 : real.guia.tA)) : (q.b - q.m) / ((l ? 1 : real.guia.tB) - M)); },
  poseEn: t => { if (!real.dato) return null; preparar(); const p = medidaEn(t).pose; return p.every(x => x !== null) ? p : null; },
  // Un video sin dueño se queda con el primer perfil que se carga; el de
  // otro atleta se quita.
  cambiarPerfil: p => { const clave = p ? p.clave : null;
    const d = real.dato || guardado && guardado.dato;
    if (d && d.clave === null && clave) d.clave = clave;
    else if (clave !== atleta || !p){ quitar(); mostrar(false); }
    atleta = clave; },
  estado: () => ({ hay:!!real.dato, guia:real.guia, reps:real.reps, sel:real.sel, resumen:real.dato ? resumenRep() : null, contraste:real.dato ? contraste() : null, texto:real.dato ? textoContraste() : null })
};
// Ejecución enviada desde el Panel, solo si es del mismo atleta.
// Con ?ideal=<movimiento> se abre solo la técnica ideal, sin video.
const pide = new URLSearchParams(location.search), soloMov = pide.get("ideal");
const c = soloMov === null ? PerfilAtleta.sesion.leer("video") : null;
if (soloMov !== null){
  const kg = parseFloat(pide.get("kg")), hayKg = kg > 0 && kg <= 500;
  if (Object.prototype.hasOwnProperty.call(MOVIMIENTOS, soloMov)){
    const mov = MOVIMIENTOS[soloMov], o = { hombros:"hombro", cadera:"cadera", codos:"codo", manos:"agarre" }[pide.get("en")];
    if (mov.origenes && mov.origenes.includes(o)) (estado.origenes = estado.origenes || {})[mov.resolver + mov.nombre] = o;
    estado.conPeso[soloMov] = hayKg; elegirMovimiento(soloMov); estadoMov.elegido = true; if (hayKg && !soloCuerpo()){ estado.F = kg; actualizar(); } $("movPlay").click(); }
  else actualizar();
} else if (c && (c.clave === null || c.clave === atleta) && Array.isArray(c.poses) && Array.isArray(c.ts) && Array.isArray(c.alto) && c.ts.length > 12 && c.poses.length === c.ts.length)
  poner({ ts:c.ts, poses:c.poses, alto:c.alto, mano:c.mano, pie:c.pie, lado:c.lado, frenteVisto:c.frenteVisto }, atleta,
    { cargaKg:c.cargaKg || null, mov:c.mov, tramo:Array.isArray(c.tramo) ? c.tramo : null, piso:Array.isArray(c.piso) ? c.piso : null, cargaEn:c.cargaEn, t:c.t, envio:c.id, conteo:c.conteo && Array.isArray(c.conteo.reps) && c.conteo.reps.length && c.conteo.reps.every(q => q && [q.a, q.m, q.b].every(Number.isFinite)) ? c.conteo : null });
else if (window === window.top){ // lo que se dejó elegido en el Panel
  const s = PerfilAtleta.sesion.leer("seleccion");
  if (s && Object.prototype.hasOwnProperty.call(MOVIMIENTOS, s.mov) && MOVIMIENTOS[s.mov].carpeta !== "patrones"){
    const mov = MOVIMIENTOS[s.mov], sitio = { hombros:"hombro", cadera:"cadera", codos:"codo", manos:"agarre" }[s.en];
    if (mov.origenes && mov.origenes.includes(sitio)) (estado.origenes = estado.origenes || {})[mov.resolver + mov.nombre] = sitio;
    estado.conPeso[s.mov] = s.kg > 0; elegirMovimiento(s.mov); estadoMov.elegido = true; if (s.kg > 0 && !soloCuerpo()) estado.F = s.kg; }
  actualizar();
} else actualizar();
/* Las gráficas viven en el Panel: se abre con esta misma técnica ideal. */
let graficar = false;
$("graficasPanel").addEventListener("click", () => { graficar = true; guardarSeleccion(); pausarMovimiento(); const u = "panel.html?ver=ideal"; if (!window.open(u, "_blank")) location.href = u; });
/* Al salir, el Panel abre con el mismo movimiento, peso y lugar de la carga.
   Solo si alguien lo eligió: el que sale de inicio no cuenta. */
const guardarSeleccion = () => { const m = movimientoActual(); if (!estadoMov.elegido && !graficar || !m || m.carpeta === "patrones") return;
  PerfilAtleta.sesion.guardar("seleccion", { mov:estadoMov.nombre, kg:!soloCuerpo() && estado.modo === "peso" && estado.F > 0 ? Math.round(estado.F * 10) / 10 : null, en:{ hombro:"hombros", cadera:"cadera", codo:"codos", agarre:"manos" }[origenCarga(m)] || null }); };
if (window === window.top) window.addEventListener("pagehide", guardarSeleccion);
})();
