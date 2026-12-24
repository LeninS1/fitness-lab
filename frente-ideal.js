/* Técnica ideal vista de frente (24 Dic 2026). No es otro movimiento: es el
   mismo del perfil, con lo que el perfil no ve. El perfil da el avance (x) y
   la altura (y); aquí se agrega la posición lateral (z) de cada articulación
   y los eslabones conservan su largo en tres dimensiones.

   Lo que decide la vista de frente:
   - separación de pies, punta hacia afuera y ancho de agarre (GESTO);
   - la rodilla avanza hacia donde apunta el pie (PMC6050697);
   - el codo: «bajo» busca el antebrazo vertical, debajo de la mano, donde la
     carga no lo dobla de lado; «pegado» queda en el plano del hombro;
   - con un solo pie, el cuerpo se recorre hasta quedar sobre él y la pelvis
     va nivelada (Winter §7.4.3).
   Las separaciones son decisión HML salvo donde se cita fuente. */
(function(){
"use strict";
const B = FrenteHML, $ = id => document.getElementById(id), rad = Math.PI / 180;
/* Centros de cadera: 17 cm (biacetabular 17.4 ± 0.6, PMC4356512; 14 % hacia
   adentro de cada espina ilíaca, Seidel 1995). Centros de hombro: decisión HML,
   unos 4 cm menos que el ancho entre acromiones. */
const cuerpoBase = () => ({ caderas:17, hombros:estado.sexo === "mujer" ? 32 : 36 });
const f = estado.frente = Object.assign({ caderas:null, hombros:null, puesto:{} }, estado.frente);
const ancho = k => (f[k] || cuerpoBase()[k]) / 100;
/* pies: separación entre tobillos en anchos de hombro (acromiones). Sentadilla:
   107 % es la postura angosta de Escamilla 2001 y ~20° de punta con pies al
   ancho de hombros, PMC6050697. manos: en anchos de hombro; 1.5 es el agarre
   medio de los estudios de bench (Front. Physiol. 2024, 1393235). */
const G0 = { pies:.55, punta:8, manos:1, codo:"pegado" };
const FAMILIA = { sentadillas:{ pies:1.07, punta:20 }, desplantes:{ pies:.5, punta:0 }, traccion:{ pies:.6, punta:8, manos:1.15 }, press:{ pies:.7, punta:10, manos:1.25, codo:"bajo" }, snatch:{ pies:.6, punta:10, llega:1.1, puntaFin:20 }, clean:{ pies:.6, punta:10, manos:1.15, llega:1.1, puntaFin:20 },
  jerk:{ pies:.7, punta:12, manos:1.2, llega:1.05, puntaFin:18 }, kb:{ pies:1.0, punta:15, manos:.9 }, manos:{ pies:.3, punta:0, manos:1.25, codo:"bajo" }, saltos:{ pies:.6, punta:5, manos:1 }, core:{ pies:.35, punta:0, manos:1 }, cadera:{ pies:.95, punta:15, manos:1.3 }, brazos:{ pies:.6, punta:8, manos:1 }, cardio:{ pies:.25, punta:5, manos:1 }, hyrox:{ pies:.3, punta:5, manos:1 } };
const GESTO = {
  backSquat:{ manos:1.6 }, boxSquat:{ manos:1.6 }, pauseSquat:{ manos:1.6 }, frontSquat:{ manos:1.1 }, overheadSquat:{ manos:2.1 }, wallSit:{ pies:.7, punta:5 }, zercherSquat:{ manos:.8 }, sandbagSquat:{ manos:.6 },
  gobletSquat:{ pies:1.07, punta:20, manos:.25 }, kbFrontSquat:{ pies:1.07, punta:20, manos:.6 }, dbSquat:{ pies:1.0, punta:15, manos:1.3 }, dbThruster:{ pies:1.07, punta:20, manos:1.1, codo:"bajo" }, kbSwing:{ pies:1.1, punta:15, manos:.2 }, kbSwingAmerican:{ pies:1.1, punta:15, manos:.2 }, kbDeadlift:{ pies:1.1, punta:15, manos:.2 },
  thruster:{ pies:1.07, punta:20, llega:null }, cluster:{ llega:1.07 }, snatchBalance:{ pies:.8, llega:1.1 }, sdhp:{ pies:1.6, punta:35, manos:.6, codo:"abierto" }, mbClean:{ pies:1.07, punta:20, manos:.55 },
  snatchGripDeadlift:{ pies:.6 }, trapBarDeadlift:{ pies:.6, manos:1.45 }, rdl:{ pies:.55 }, goodMorning:{ pies:.7, manos:1.6 }, singleLegRdl:{ pies:.3, punta:0, manos:.9 }, dbRow:{ pies:.6, manos:1.05 },
  pistolSquat:{ pies:.35, punta:5 }, stepUp:{ pies:.5, punta:0 }, benchPress:{ manos:1.5, pies:1.3, punta:20 }, inclineBenchPress:{ manos:1.5, pies:1.3, punta:20 }, dbBenchPress:{ manos:1.5, pies:1.3, punta:20 },
  splitJerk:{ llega:.75, puntaFin:0 }, behindNeckJerk:{ manos:1.4 },
  pullUp:{ manos:1.35 }, chestToBar:{ manos:1.35 }, chinUp:{ manos:1, codo:"pegado" }, barDips:{ manos:1.15, codo:"pegado" }, ringDip:{ manos:1.05, codo:"pegado" }, benchDip:{ manos:1.1, codo:"pegado", pies:.5 }, ringRow:{ manos:1, codo:"pegado", pies:.5 }, pushUp:{ manos:1.35, codo:"bajo", pies:.35 }, handReleasePushUp:{ manos:1.35, pies:.35 }, deficitPushUp:{ manos:1.35, pies:.35 }, hspu:{ manos:1.4 }, kippingHspu:{ manos:1.4 }, handstandHold:{ manos:1.15, codo:"pegado" },
  sledPush:{ pies:.5, manos:1.1 }, sledPull:{ pies:.9, punta:10, manos:.3 }, sledPullPaso:{ pies:.5, manos:.3 }, wallBall:{ pies:1.07, punta:20, manos:.55 }, sandbagLunge:{ pies:.5, manos:1.2 }, farmersCarry:{ manos:1.35 }, rowErg:{ pies:.5, manos:.9 }, skiErg:{ pies:.8, manos:.8 }, burpeeBroadJump:{ pies:.6, manos:1.2 }, running:{ pies:.2, manos:.9 }, sprint:{ pies:.15, manos:.9 }, walking:{ pies:.25, manos:1 },
  overheadCarry:{ manos:1.6 }, frontRackCarry:{ manos:.7 }, sandbagCarry:{ manos:.6 }, tricepsPushdown:{ manos:.5 }, overheadTriceps:{ manos:.35 }, facePull:{ manos:.9, codo:"abierto" }, latPulldown:{ manos:1.5, codo:"bajo" }, seatedRow:{ manos:.5 }, dbShoulderPress:{ manos:1.35 }, dbPushPress:{ manos:1.25 }, sotsPress:{ pies:1.07, punta:20, manos:1.4 }, lSit:{ manos:1.15, codo:"pegado", pies:.25 },
  hipThrust:{ manos:1.6, codo:"pegado" }, gluteBridge:{ manos:1.6 }, calfRaise:{ pies:.6, punta:5, manos:1.6 }, elbowPlank:{ manos:1 }, plank:{ manos:1.1 }, mountainClimber:{ manos:1.1 } };
const UNA = B.UNA; // una sola mano con la carga
const gesto = k => { const m = MOVIMIENTOS[k] || {}, pat = m.carpeta === "patrones" ? { patSentadilla:FAMILIA.sentadillas, patDesplante:FAMILIA.desplantes }[k] : null; return Object.assign({}, G0, FAMILIA[m.familia], pat, GESTO[k]); };
/* Lo que está puesto ahora: gesto y, encima, lo que se movió con las columnas. */
function postura(k){ const q = gesto(k), acr = ancho("hombros") + .04, p = f.puesto[k] || {}, r = { pies:q.pies * acr, punta:q.punta, manos:q.manos * acr, codo:q.codo, llega:q.llega ? q.llega * acr : null, puntaFin:q.puntaFin === undefined ? q.punta : q.puntaFin };
  // Agarre de snatch: el perfil ya acorta el brazo; de ahí sale el ancho.
  const m = MOVIMIENTOS[k]; if (m && m.resolver === "guion"){ const fb = MotorHML.estadoEn(k, 0).fb || 1; if (fb < .99) r.manos = ancho("hombros") + 2 * (ESLABONES[4].len + ESLABONES[5].len) / 100 * Math.sqrt(1 - fb * fb); }
  r.base = { pies:r.pies, punta:r.punta, manos:r.manos }; if (p.pies !== undefined){ if (r.llega) r.llega *= p.pies / r.pies; r.pies = p.pies; } if (p.punta !== undefined){ r.punta = p.punta; r.puntaFin = p.punta; } if (p.manos !== undefined) r.manos = p.manos; return r; }
/* ---- Tres dimensiones ---- */
const v3 = (x, y, z) => [x, y, z], menos = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mas = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], pun = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cru = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], lar = a => Math.hypot(a[0], a[1], a[2]), uni = a => { const l = lar(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/* Articulación media entre A y C con largos la y lc. ref: dónde queda en el
   perfil; giro: cuánto se abre hacia afuera alrededor de la línea A-C. */
function media(A, C, la, lc, ref, giro, s){
  let e = menos(C, A), d = lar(e); const tope = (la + lc) * .9998, piso = Math.abs(la - lc) * 1.001 + 1e-4; if (d > tope || d < piso){ const k = Math.max(piso, Math.min(tope, d)); C = mas(A, uni(e), k); e = menos(C, A); d = k; }
  const n = uni(e), a = (la * la - lc * lc + d * d) / (2 * d), h = Math.sqrt(Math.max(0, la * la - a * a)), M = mas(A, n, a);
  let u = menos([ref.x, ref.y, M[2]], M); u = mas(u, n, -pun(u, n)); if (lar(u) < 1e-3){ u = [1, 0, 0]; u = mas(u, n, -pun(u, n)); if (lar(u) < 1e-3) u = mas([0, -1, 0], n, n[1]); } u = uni(u);
  let v = cru(n, u); if (v[2] * s < 0) v = mas([0, 0, 0], v, -1); const en = g => mas(mas(M, u, h * Math.cos(g * rad)), v, h * Math.sin(g * rad)); return { C, h, en:typeof giro === "function" ? giro(en, h) : en(giro) };
}
/* Codo «bajo»: el giro que deja el antebrazo más vertical visto de frente. */
const codoBajo = (W, s) => (en, h) => { if (h < .01) return en(0); let g = 0, z = Infinity; for (let k = -30; k <= 150; k += 3){ const q = en(k), c = Math.abs(q[2] - W[2]) + .0004 * Math.abs(k); if (c < z){ z = c; g = k; } } for (let p = 1.5; p > .1; p /= 2) for (const k of [g - p, g + p]){ const q = en(k), c = Math.abs(q[2] - W[2]) + .0004 * Math.abs(k); if (c < z){ z = c; g = k; } } return en(g); };
const puro = k => MOVIMIENTOS[k].resolver === "guion" && MotorHML.rapido(k);
let cacheLado = { k:"" };
/* Cuánto se recorre el cuerpo hacia el pie que sostiene: −1 a 1, suavizado. */
function ladoDe(k, t){ const m = MOVIMIENTOS[k]; if (m.resolver !== "guion") return 0; const clave = k + TecnicaIdeal.clave();
  if (cacheLado.k !== clave){ const N = 60, v = Array.from({ length:N }, (_, i) => { const a = MotorHML.estadoEn(k, i / N).apoyo; return a === "pie" ? 1 : a === "otra" ? -1 : 0; }); cacheLado = { k:clave, v:v.map((_, i) => { let q = 0; for (let j = -4; j <= 4; j++) q += v[(i + j + N) % N]; return q / 9; }) }; }
  const v = cacheLado.v, x = t * v.length, i = Math.floor(x) % v.length, u = x - Math.floor(x); return v[i] * (1 - u) + v[(i + 1) % v.length] * u; }
/* Pies que se reacomodan en el aire (halterofilia): de «pies» a «llega». */
function pasoLateral(k, t, q){ if (!q.llega || MOVIMIENTOS[k].resolver !== "guion") return { ancho:q.pies, punta:q.punta }; const V = MotorHML.listo(k).vuelos, w = V && V[0]; if (!w) return { ancho:q.pies, punta:q.punta };
  const u = t < w.a ? 0 : t < w.b ? (t - w.a) / (w.b - w.a) : t > .93 ? (1 - t) / .07 : 1; return { ancho:q.pies + (q.llega - q.pies) * u, punta:q.punta + (q.puntaFin - q.punta) * u }; }
/* Postura de frente en el instante vigente. pts, e: los del perfil. */
function postura3(){
  const k = estadoMov.nombre, mov = MOVIMIENTOS[k], q0 = mov.etiquetaPie ? pieEnPuntas(puntos().pts) : mov.resolver !== "guion" && mov.sinPieFirme ? pieColgando(puntos().pts[0]) : null, q = Object.assign(puntos(), q0), e = estadoMotor(), P = q.pts, w = postura(k), pl = pasoLateral(k, estadoMov.t, w), L = ESLABONES.map(s => s.len / 100);
  const bc = ancho("caderas") / 2, bh = ancho("hombros") / 2, otra = e && e.otra, br = e && e.brazo2, sop = soportes(), enPies = sop.includes("pies"), so = ladoDe(k, estadoMov.t), th = pl.punta * rad;
  const armar = corr => {
    const zb = corr, o = { L:{}, R:{} }; let baja = 0; const pata = {};
    for (const s of B.LADOS){ const g = B.SG[s], rod = s === "R" && otra ? otra.rod : P[1], tob = s === "R" && otra ? otra.tob : P[0], tal = s === "R" && otra ? otra.talon : q.talon, pun_ = s === "R" && otra ? otra.punta : q.punta; pata[s] = { g, rod, tob, tal, pun:pun_, A:v3(tob.x, tob.y, g * pl.ancho / 2) };
      if (enPies){ const dx = P[2].x - tob.x, dz = zb + g * bc - g * pl.ancho / 2, m = (L[1] + L[2]) * .9995, dy = P[2].y - tob.y, lim = Math.sqrt(Math.max(0, m * m - dx * dx - dz * dz)); if (dy > lim) baja = Math.max(baja, dy - lim); } }
    for (const s of B.LADOS){ const c = pata[s], g = c.g, H = v3(P[2].x, P[2].y - baja, zb + g * bc), r = media(H, c.A, L[2], L[1], c.rod, pl.punta, g), A = r.C, dz = A[2], pt = p => ({ z:p[2], y:p[1], x:p[0] });
      const largo = Math.hypot(c.pun.x - c.tal.x, 0), eje = c.tob.x, giraPie = p => ({ x:p.x, y:p.y, z:dz + g * (p.x - eje) * Math.sin(th) });
      o[s].cad = pt(H); o[s].rod = pt(r.en); o[s].tob = pt(A); o[s].talon = giraPie(c.tal); o[s].punta = giraPie(c.pun);
      const S = v3(P[3].x, P[3].y - baja, zb + g * bh), dos = s === "R" && br, cod = dos ? br.cod : P[4], mun = dos ? br.mun : P[5], W = v3(mun.x, mun.y - (sop.includes("manos") ? 0 : baja), (manosFijas(mov) ? 0 : zb) + g * w.manos / 2);
      const giro = w.codo === "bajo" ? codoBajo(W, g) : w.codo === "abierto" ? 65 : 0, b = media(S, W, L[4], L[5], cod, giro, g); o[s].hom = pt(S); o[s].cod = pt(b.en); o[s].mun = pt(b.C); }
    return o; };
  let zb = 0, o = armar(0); if (Math.abs(so) > .01 && enPies){ if (puro(k)) zb = so * pl.ancho * .25; else for (let i = 0; i < 2; i++){ const cm = B.centroMasa(o, estado.sexo), c = B.centroPie(o[so > 0 ? "L" : "R"]); zb += Math.abs(so) * (c.z - cm.z); o = armar(zb); } o = armar(zb); }
  return o;
}
/* Pie suelto: la punta cae. */
const pieColgando = t => { const l = ESLABONES[0].len / 100; return { talon:{ x:t.x - .22 * l, y:t.y - .34 * l }, punta:{ x:t.x + .45 * l, y:t.y - .68 * l } }; };
const manosFijas = mov => ["barraFija", "barraAlta", "paralelas", "anillas", "anillasX", "paredMano", "bancoManos"].includes(mov.impl) || !!mov.ancla;
/* Cómo se apoya, en términos de esta vista. */
function apoyoDe(){ const e = estadoMotor(), a = e ? e.apoyo : null, s = soportes(); if (a === "vuelo") return "vuelo"; if (a === "pie") return "pieL"; if (a === "otra") return "pieR";
  if (s.includes("manos") && s.includes("pies")) return "manosPies"; if (s.includes("manos")) return "manos"; if (s.length === 1 && s[0] === "pies") return "pies"; return "sinPies"; }
const EN = { hombro:"hom", cadera:"cad", codo:"cod", agarre:"mun" };
function fuerzasDe(P, t){
  const k = estadoMov.nombre, mov = MOVIMIENTOS[k], ap = apoyoDe(); if (fuerzaAnulada() || ap === "vuelo") return null; if (mov.dirF) return null;
  const peso = estado.modo === "peso" && estado.F > 0 && mov.puntoTipo !== "com" && !(estadoMotor() && MotorHML.suelta(k, t)) ? estado.F : 0; let manos;
  if (ap === "manosPies"){ const q = puntos().pts, S = B.segmentos(P, estado.sexo); if (S){ const T = B.LEVA[estado.sexo] || B.LEVA.hombre, m = mov.resolver === "guion" ? MotorHML.promedio(MotorHML.segmentos(q, estadoMotor())) : centroMasa().cuerpo; const x0 = mov.etiquetaPie ? .03 : puntos().punta.x, d = q[5].x - x0; manos = m && Math.abs(d) > .1 ? Math.max(0, Math.min(1, (m.x - x0) / d)) : undefined; } }
  return B.fuerzas(P, { sexo:estado.sexo, masa:estado.masaKg, F:peso, en:EN[origenCarga(mov)] || "mun", una:UNA[k], apoyo:ap, manos }); }
const motivo = () => { const m = movimientoActual(); return fuerzaAnulada() ? "Sin dato: patrón sin fuerza" : m.dirF ? "Sin dato: la fuerza del cable o trineo va al frente, no de lado" : MotorHML.rapido(estadoMov.nombre) ? "Sin dato: gesto rápido, el momento estático no vale" : !(estado.masaKg > 0) ? "Sin dato: falta el peso del cuerpo" : apoyoDe() === "vuelo" ? "En el aire" : "Sin dato"; };
const largos = () => ({ femur:ESLABONES[2].len / 100, tibia:ESLABONES[1].len / 100, brazo:ESLABONES[4].len / 100, ante:ESLABONES[5].len / 100 });
/* Todo el ciclo, para la gráfica, el encuadre y el contraste. */
let ciclo = { k:"" };
const firma = () => estadoMov.nombre + TecnicaIdeal.clave() + JSON.stringify(f) + estado.modo + (estado.mano.lenCm || "") + estadoMov.offsets.join();
function recorrer(){
  const k = firma(); if (ciclo.k === k) return ciclo; const t0 = estadoMov.t, N = 40, S = [], valido = !puro(estadoMov.nombre);
  try { for (let i = 0; i <= N; i++){ estadoMov.t = i / N; aplicarPoseMovimiento(); const P = postura3(), quieto = valido || MotorHML.estatico(estadoMov.nombre, i / N); S.push({ t:i / N, P, a:B.angulos(P, largos()), F:quieto ? fuerzasDe(P, i / N) : null }); } }
  finally { estadoMov.t = t0; aplicarPoseMovimiento(); }
  ciclo = { k, S }; return ciclo;
}
function ahora(){ const P = postura3(), v = !puro(estadoMov.nombre) || MotorHML.estatico(estadoMov.nombre, estadoMov.t); return { P, a:B.angulos(P, largos()), F:v ? fuerzasDe(P, estadoMov.t) : null }; }
window.FrenteIdeal = { postura, gesto, postura3, ahora, recorrer, fuerzasDe, apoyoDe, motivo, largos, ancho, cuerpoBase, datos:f, una:k => UNA[k] || "", manosFijas };
})();
