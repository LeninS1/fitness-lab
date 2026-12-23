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
const real = { dato:null, reps:[], sel:0, guia:null, firma:"", leyendo:0 };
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
  ARTS.forEach(n => { a[n] = fuera[n] || usa[n].some(i => pose[i] === null) ? null : vuelta(a[n]); });
  return a;
}
/* ---- Repeticiones y fase ---- */
function preparar(){
  const firma = estadoMov.nombre + TecnicaIdeal.clave() + (real.dato ? real.dato.id : "");
  if (firma === real.firma) return;
  real.firma = firma; real.marco = null; real.guia = null; real.reps = [];
  if (!real.dato){ pintarReps(); return; }
  // Articulación guía: la de mayor recorrido en la técnica ideal.
  const N = 40, ideal = [];
  for (let k = 0; k <= N; k++){ const q = idealEn(k / N); ideal.push(angulos(q.pose, q.raiz)); }
  let mejor = null;
  ARTS.forEach(n => { const x = ideal.map(a => a[n]); if (x[0] === null) return;
    const rom = Math.max(...x) - Math.min(...x); if (!mejor || rom > mejor.rom) mejor = { n, rom, x }; });
  const lejos = mejor.x.map(v => Math.abs(v - mejor.x[0])), tope = Math.max(...lejos);
  // Punto clave: centro del tramo más alejado del inicio.
  const cerca = lejos.map((v, k) => v >= tope - 0.5 ? k : -1).filter(k => k >= 0);
  const kM = cerca[cerca.length >> 1];
  const guia = real.guia = { art:mejor.n, tM:Math.min(0.9, Math.max(0.1, kM / N)), signo:Math.sign(mejor.x[kM] - mejor.x[0]) || 1 };
  const D = real.dato, s = D.poses.map(p => { const v = angulos(p, 0)[guia.art]; return v === null ? null : guia.signo * v; });
  const vistos = s.filter(v => v !== null), n = s.length;
  const min = Math.min(...vistos), rom = Math.max(...vistos) - min;
  guia.rom = vistos.length ? rom : null;
  // Al menos 25° y un tercio del recorrido ideal: si no, es otro movimiento.
  if (vistos.length && rom >= Math.max(25, mejor.rom * .35)){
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
        for (let i = m; paso < 0 ? i >= fin : i <= fin; i += paso) if (s[i] !== null && s[i] <= bajo + .04 * rom) return { i, ok:bajo < min + .35 * rom };
        return { i:fin, ok:false }; };
      const a = borde(-1), b = borde(1);
      if (m - a.i >= 2 && b.i - m >= 2) real.reps.push({ a:D.ts[a.i], m:D.ts[m], b:D.ts[b.i], entera:a.ok && b.ok });
    });
  }
  if (!real.reps.length){ const f = D.ts[n - 1]; real.reps.push({ a:0, m:f * guia.tM, b:f, clip:true }); }
  real.sel = Math.max(0, real.reps.findIndex(q => q.entera));
  pintarReps();
}
const rep = () => real.reps[real.sel];
function segundo(t){ const q = rep(), M = real.guia.tM;
  return t <= M ? q.a + (q.m - q.a) * t / M : q.m + (q.b - q.m) * (t - M) / (1 - M); }
function medidaEn(t){ // postura del video en la fase t, interpolada entre cuadros
  const D = real.dato, seg = segundo(t), dt = D.ts[1] - D.ts[0];
  const x = Math.max(0, Math.min(D.ts.length - 1, (seg - D.ts[0]) / dt)), i = Math.floor(x), j = Math.min(D.ts.length - 1, i + 1), u = x - i;
  const mez = (a, b, giro) => a === null || b === null ? null : a + (giro ? vuelta(b - a) : b - a) * u;
  const base = D.alto[Math.max(0, Math.min(D.ts.length - 1, Math.round((rep().a - D.ts[0]) / dt)))], h = mez(D.alto[i], D.alto[j]);
  // Altura del apoyo: arranca igual que la ideal y sube o baja lo medido.
  const sube = h === null || base === null || base === undefined ? 0 : (h - base) * ESLABONES[1].len / 100;
  return { seg, pose:D.poses[i].map((a, k) => mez(a, D.poses[j][k], true)), raiz:raizDeMovimiento(estadoMov.nombre, 0) + sube };
}
/* ---- Encuadre común ---- */
function encuadre(){
  preparar();
  const firma = real.firma + "|" + real.sel + "|" + (estado.mano.lenCm || "");
  if (real.marco && real.marco.firma === firma) return real.marco;
  const xs = [0], ys = [0.3];
  const suma = (pose, raiz) => conPose(pose, raiz, puntos).pts.forEach((p, i) => {
    if (i > 0 && pose[Math.min(4, i - 1)] === null) return; xs.push(p.x); ys.push(p.y); });
  for (let k = 0; k <= 16; k++){ const q = idealEn(k / 16); suma(q.pose, q.raiz);
    if (real.dato){ const m = medidaEn(k / 16); suma(m.pose, m.raiz); } }
  return real.marco = { firma, x0:Math.min(...xs), x1:Math.max(...xs), y0:0, y1:Math.max(...ys) + .1 };
}
/* ---- Dibujo ---- */
function dibujarReal(){
  preparar();
  const mov = movimientoActual();
  $("rotuloIdeal").textContent = mov.nombre.split(" · ")[0] + " · " + TecnicaIdeal.nota(estadoMov.nombre) + " · " + (estado.perfilCargado ? estado.origenLargos : "medidas de esquema");
  const dpr = window.devicePixelRatio || 1, caja = lienzo.getBoundingClientRect(), W = Math.max(50, caja.width), H = Math.max(50, caja.height);
  if (lienzo.width !== Math.round(W * dpr) || lienzo.height !== Math.round(H * dpr)){ lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = "#05070a"; g.fillRect(0, 0, W, H);
  if (!real.dato || !vista) return;
  const X = vista.X, linea = (a, b, color, ancho, guion) => { g.strokeStyle = color; g.lineWidth = ancho; g.lineCap = "round"; g.setLineDash(guion || []);
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]); };
  const suelo = X({ x:0, y:0 }).y; linea({ x:6, y:suelo }, { x:W - 6, y:suelo }, "#8b98a9", 2);
  // Silueta de la ideal, tenue, para ver la diferencia de un vistazo
  const pI = puntos().pts; for (let i = 1; i <= 5; i++) linea(X(pI[i - 1]), X(pI[i]), "rgba(255,255,255,.28)", 3, [4, 6]);
  const m = medidaEn(estadoMov.t), falta = m.pose.findIndex(p => p === null), hasta = falta < 0 ? 5 : falta;
  const P = conPose(m.pose, m.raiz, puntos), completo = falta < 0;
  if (!mov.sinPieFirme && !mov.etiquetaPie) linea(X(P.talon), X(P.punta), ESLABONES[0].color, 8);
  for (let i = 1; i <= hasta; i++) linea(X(P.pts[i - 1]), X(P.pts[i]), ESLABONES[i].color, 9);
  if (cmVisible && completo && !(mov.resolver === "desplante")){
    // Recorrido del CM en la repetición
    const clave = real.marco.firma + "|" + estado.sexo;
    if (!real.cm || real.cm.clave !== clave){ real.cm = { clave, r:[] };
      for (let k = 0; k <= 50; k++){ const q = medidaEn(k / 50); if (q.pose.every(p => p !== null)) real.cm.r.push(conPose(q.pose, q.raiz, centroMasa).cuerpo); } }
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2; g.beginPath();
    real.cm.r.forEach((q, i) => { const s = X(q); i ? g.lineTo(s.x, s.y) : g.moveTo(s.x, s.y); }); g.stroke();
    const c = conPose(m.pose, m.raiz, centroMasa), manda = c.total || c.cuerpo;
    if (c.base){ const ok = manda.x >= c.base[0] && manda.x <= c.base[1], col = ok ? "#22c55e" : "#ff5a5a", q = X(manda);
      linea({ x:X({ x:c.base[0], y:0 }).x, y:suelo + 4 }, { x:X({ x:c.base[1], y:0 }).x, y:suelo + 4 }, col, 4); linea(q, { x:q.x, y:suelo + 4 }, col, 1.5, [4, 4]); }
    [[c.cuerpo, "#fff"], [c.total, "#f5c518"]].forEach(([p, col]) => { if (!p) return; const q = X(p);
      g.beginPath(); g.arc(q.x, q.y, 9, 0, 7); g.fillStyle = "#05070a"; g.fill(); g.fillStyle = col;
      [0, 2].forEach(k => { g.beginPath(); g.moveTo(q.x, q.y); g.arc(q.x, q.y, 9, k * Math.PI / 2, (k + 1) * Math.PI / 2); g.fill(); });
      g.beginPath(); g.arc(q.x, q.y, 9, 0, 7); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); });
  }
  const aR = angulos(m.pose, m.raiz), q0 = ESLABONES.slice(1).map(e => e.phi), aI = angulos(q0, null);
  for (let i = 0; i <= hasta; i++){ const q = X(P.pts[i]), art = ARTS[i];
    g.beginPath(); g.arc(q.x, q.y, 6, 0, 7); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#05070a"; g.lineWidth = 2; g.stroke();
    if (!art || aR[art] === null || aI[art] === null) continue;
    const d = Math.round(vuelta(aR[art] - aI[art])); if (Math.abs(d) < 5) continue;
    g.font = "800 12px Inter,sans-serif"; g.textAlign = "left"; g.lineWidth = 3.5; g.strokeStyle = "rgba(0,0,0,.9)";
    const t = (d > 0 ? "+" : "−") + Math.abs(d) + "°"; g.strokeText(t, q.x + 10, q.y - 8); g.fillStyle = "#f5c518"; g.fillText(t, q.x + 10, q.y - 8); }
  if (!completo){ g.font = "600 11px Inter,sans-serif"; g.textAlign = "center"; g.fillStyle = "#c9d4e3";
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
function dibujarCoordinacion(g, W, H){
  const c = curvas(), todo = c.ideal.concat(c.real).filter(a => a.cadera !== null && a.rodilla !== null);
  const lim = n => { const x = todo.map(a => a[n]), a = Math.min(...x), b = Math.max(...x), m = Math.max(8, (b - a) * .08); return [a - m, b + m]; };
  const [r0, r1] = lim("rodilla"), [c0, c1] = lim("cadera"), L = 34, B = 18, T = 20;
  const X = a => L + (a.rodilla - r0) / (r1 - r0) * (W - L - 10), Y = a => H - B - (a.cadera - c0) / (c1 - c0) * (H - B - T);
  g.strokeStyle = "#26334a"; g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, H - B); g.lineTo(W - 10, H - B); g.stroke();
  const traza = (curva, color) => { let abierta = false; g.strokeStyle = color; g.lineWidth = 2; g.beginPath();
    curva.forEach(a => { if (a.cadera === null || a.rodilla === null){ abierta = false; return; } abierta ? g.lineTo(X(a), Y(a)) : g.moveTo(X(a), Y(a)); abierta = true; }); g.stroke();
    const p = curva[Math.round(estadoMov.t * 60)]; if (p && p.cadera !== null && p.rodilla !== null){ g.beginPath(); g.arc(X(p), Y(p), 4.5, 0, 7); g.fillStyle = color; g.fill(); } };
  traza(c.ideal, "#ffffff"); if (c.real.length) traza(c.real, "#f5c518");
  g.font = "600 10px Inter,sans-serif"; g.textAlign = "left"; g.fillStyle = "#c9d4e3";
  g.fillText("Flexión de cadera (°)", 4, 12);
  g.textAlign = "right"; g.fillStyle = "#ffffff"; g.fillText("Ideal", W - (c.real.length ? 44 : 10), 12); if (c.real.length){ g.fillStyle = "#f5c518"; g.fillText("Real", W - 10, 12); }
  g.fillStyle = "#c9d4e3"; g.fillText(Math.round(c1), L - 4, T + 8); g.fillText(Math.round(c0), L - 4, H - B);
  g.fillText(Math.round(r1), W - 10, H - 5); g.textAlign = "left"; g.fillText(Math.round(r0), L, H - 5); g.textAlign = "center"; g.fillText("Flexión de rodilla (°)", (W + L) / 2, H - 5);
}
/* Quién sostiene: parte de cada articulación en el momento de soporte
   Ms = Mk − Ma − Mh (Winter §11.1), con carga y peso propio. */
function reparto(){
  const Fv = vectorFuerza(); if (!Fv) return null;
  const e = momentosAcumulados(Fv), p = pesoPropioMj(), M = [1, 2, 3].map(i => e[i] === null || e[i] === undefined ? null : e[i] + (p && p[i] !== null ? p[i] : 0));
  if (M.some(x => x === null)) return null;
  const S = M[1] - M[0] - M[2]; return S > 10 ? [-M[0] / S, M[1] / S, -M[2] / S] : null;
}
/* ---- Tabla ---- */
function resumenRep(){ // punto clave y diferencia media en toda la repetición
  if (real.media && real.media.firma === real.marco.firma) return real.media;
  const suma = {}, cuenta = {}, r = { firma:real.marco.firma, media:{}, clave:{} };
  for (let k = 0; k <= 40; k++){ const t = k / 40, q = idealEn(t), m = medidaEn(t), a = angulos(q.pose, q.raiz), b = angulos(m.pose, m.raiz);
    ARTS.forEach(n => { if (a[n] === null || b[n] === null) return; suma[n] = (suma[n] || 0) + Math.abs(vuelta(b[n] - a[n])); cuenta[n] = (cuenta[n] || 0) + 1; }); }
  const q = idealEn(real.guia.tM), m = medidaEn(real.guia.tM), a = angulos(q.pose, q.raiz), b = angulos(m.pose, m.raiz);
  ARTS.forEach(n => { r.media[n] = cuenta[n] >= 21 ? suma[n] / cuenta[n] : null; r.clave[n] = a[n] === null || b[n] === null ? null : vuelta(b[n] - a[n]); });
  return real.media = r;
}
let filas = null;
function pintarTabla(aI, aR, m, completo){
  const res = resumenRep(), con = v => v === null || v === undefined ? "—" : String(Math.round(v)), sig = v => v === null ? "—" : (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(Math.round(v));
  const dif = {}; ARTS.forEach(n => { dif[n] = aI[n] === null || aR[n] === null ? null : vuelta(aR[n] - aI[n]); });
  const tabla = [["Ideal", ARTS.map(n => con(aI[n]))], ["Real", ARTS.map(n => con(aR[n] === null || aI[n] === null ? aR[n] : aI[n] + dif[n]))],
    ["Diferencia", ARTS.map(n => sig(dif[n])), "dif"], ["Media en la rep", ARTS.map(n => con(res.media[n]))]];
  const Fv = vectorFuerza();
  if (Fv){ const mI = momentosAcumulados(Fv), mR = completo ? conPose(m.pose, m.raiz, () => momentosAcumulados(Fv)) : [];
    const abs = x => x === null || x === undefined ? "—" : String(Math.round(Math.abs(x)));
    tabla.push(["|Mⱼ| ideal N·m", ARTS.map((_, i) => abs(mI[i + 1]))], ["|Mⱼ| real N·m", ARTS.map((_, i) => abs(mR[i + 1]))]);
    const qI = reparto(), qR = completo ? conPose(m.pose, m.raiz, reparto) : null, pct = q => ARTS.map((_, i) => q && i < 3 ? Math.round(q[i] * 100) + "%" : "—");
    if (qI || qR) tabla.push(["Sostiene ideal", pct(qI)], ["Sostiene real", pct(qR)]); }
  const mayor = ARTS.reduce((a, n) => dif[n] !== null && (a === null || Math.abs(dif[n]) > Math.abs(dif[a])) ? n : a, null);
  const cuerpo = $("cmpCuerpo");
  if (!filas || filas.length !== tabla.length){ cuerpo.textContent = ""; filas = tabla.map(() => { const tr = document.createElement("tr"); for (let i = 0; i < 6; i++) tr.appendChild(document.createElement("td")); cuerpo.appendChild(tr); return tr; }); }
  tabla.forEach(([n, v, clase], f) => { filas[f].className = clase || ""; [n, ...v].forEach((x, i) => { const td = filas[f].children[i]; if (td.textContent !== x) td.textContent = x;
    td.classList.toggle("mayor", clase === "dif" && i > 0 && ARTS[i - 1] === mayor && Math.abs(dif[mayor]) >= 5); }); });
  const D = real.dato, q = rep(), top = ARTS.filter(n => res.clave[n] !== null && Math.abs(res.clave[n]) >= 5).sort((a, b) => Math.abs(res.clave[b]) - Math.abs(res.clave[a])).slice(0, 3);
  const nota = [
    q.clip ? "No se reconoció una repetición de este movimiento" + (real.guia.rom === null ? ": no se ve " + real.guia.art : ": " + real.guia.art + " se mueve " + Math.round(real.guia.rom) + "°") + ". Revisa que el movimiento elegido sea el del video; se muestra el video completo."
      : "Ida " + (q.m - q.a).toFixed(2) + " s, vuelta " + (q.b - q.m).toFixed(2) + " s" + (q.entera ? "" : " (repetición cortada)") + ". En el punto clave: " +
        (top.length ? top.map(n => n + " " + Math.abs(Math.round(res.clave[n])) + "° " + (res.clave[n] > 0 ? "más" : "menos") + " de flexión que la ideal").join("; ") : "menos de 5° de diferencia") + ".",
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
let turno = 0;
const AVISO = $("realAviso").textContent, avisar = t => { $("realAviso").textContent = t; };
function poner(serie, clave, cargaKg){
  real.dato = Object.assign({ id:++turno, clave, cargaKg:cargaKg || null }, serie);
  if (cargaKg > 0) estado.F = cargaKg;
  actualizar();
}
function quitar(mensaje){
  turno++; real.leyendo = 0;
  if (real.dato && real.dato.cargaKg && estado.F === real.dato.cargaKg) estado.F = null; // venía con el video
  real.dato = null; real.cm = real.media = null; $("rotuloReal").textContent = "";
  const v = $("realVideo"); if (v.src){ URL.revokeObjectURL(v.src); v.removeAttribute("src"); v.load(); }
  $("realProg").hidden = true; $("realSubir").disabled = false; avisar(mensaje || AVISO);
  PerfilAtleta.sesion.borrar("video");
}
let atleta = perfilRestaurado ? perfilRestaurado.clave : null;
async function subir(f){
  pausarMovimiento(); quitar(); actualizar();
  const mio = turno, v = $("realVideo"), sigue = () => mio === turno;
  $("realSubir").disabled = true; $("realProg").hidden = false; $("realProg").value = 0; avisar("Cargando el video…");
  try {
    v.src = URL.createObjectURL(f);
    await new Promise((ok, mal) => { v.onloadedmetadata = ok; v.onerror = () => mal(new Error("El navegador no puede leer este video. Si es HEVC (iPhone), conviértelo a MP4 H.264.")); });
    const r = await LectorVideo.leer(v, { seguir:sigue, estado:t => { if (sigue()) avisar(t); }, progreso:x => { if (sigue()) $("realProg").value = x; } });
    if (!r || !sigue()) return;
    const serie = LectorVideo.mecanismo(r.cuadros, v.videoWidth, v.videoHeight);
    if (!serie) throw new Error("No se ve lo suficiente de la pierna y el tronco. Graba de perfil, con el cuerpo completo dentro del cuadro.");
    $("realProg").hidden = true; $("realSubir").disabled = false; avisar(AVISO);
    real.firma = ""; poner(serie, atleta, null);
  } catch (e) { if (sigue()){ quitar(e.message || "No se pudo analizar el video."); actualizar(); } }
}
$("realSubir").addEventListener("click", () => $("realArchivo").click());
$("realCambiar").addEventListener("click", () => $("realArchivo").click());
$("realArchivo").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (f) subir(f); });
$("realQuitar").addEventListener("click", () => { pausarMovimiento(); quitar(); actualizar(); });
$("realRep").addEventListener("change", () => { real.sel = +$("realRep").value; actualizar(); });

window.TecnicaReal = {
  encuadre, dibujar:dibujarReal, dibujarCoordinacion,
  duracion: t => { if (!real.dato || !real.guia) return null; const q = rep(), M = real.guia.tM;
    return 1000 * Math.max(.1, t < M ? (q.m - q.a) / M : (q.b - q.m) / (1 - M)); },
  poseEn: t => { if (!real.dato) return null; preparar(); const p = medidaEn(t).pose; return p.every(x => x !== null) ? p : null; },
  // Un video sin dueño se queda con el primer perfil que se carga; el de
  // otro atleta se quita.
  cambiarPerfil: p => { const clave = p ? p.clave : null;
    if (real.dato && real.dato.clave === null && clave) real.dato.clave = clave;
    else if (clave !== atleta || !p) quitar();
    atleta = clave; },
  estado: () => ({ hay:!!real.dato, guia:real.guia, reps:real.reps, sel:real.sel, resumen:real.dato ? resumenRep() : null })
};
// Ejecución enviada desde el Panel, solo si es del mismo atleta.
const c = PerfilAtleta.sesion.leer("video");
if (c && (c.clave === null || c.clave === atleta) && Array.isArray(c.poses) && Array.isArray(c.ts) && Array.isArray(c.alto) && c.ts.length > 12 && c.poses.length === c.ts.length)
  poner({ ts:c.ts, poses:c.poses, alto:c.alto, lado:c.lado, frenteVisto:c.frenteVisto }, atleta, c.cargaKg);
else actualizar();
})();
