/* Análisis de frente en el Panel (24 Dic 2026): lo que muestran las gráficas,
   las lecturas, el Control de Calidad y el veredicto cuando el video está
   grabado de frente o de espaldas. Las fórmulas están en frente-base.js y son
   las mismas de Análisis Vectorial. */
(function(){
"use strict";
const B = FrenteHML, C = GraficasHML.COLOR, ESQUEMA = { femur:42, tibia:45, brazo:30, ante:26 }, ID = { femur:"L2", tibia:"L1", brazo:"L4", ante:"L5" };
const CLARO = { cadera:"#a9cf7f", rodilla:"#e98a97", hombro:"#a3a9af", codo:"#7fcad4", brazo:"#7fcad4", ante:"#5c80f2" };
const med = a => B.cuantil(a, .5), lados = f => ({ L:f("L"), R:f("R") });
/* Medidas del atleta; lo que falte sale de su estatura o de la tibia. */
function largos(perfil, tibia){
  const m = perfil && perfil.eslabonesCm || {}, e = perfil && perfil.eslabonesEstimadosCm || {}, t = m.L1 > 0 ? m.L1 : tibia > 0 ? tibia : e.L1 > 0 ? e.L1 : null, k = t ? t / ESQUEMA.tibia : 1, L = {};
  for (const q in ESQUEMA) L[q] = q === "tibia" && t ? t : m[ID[q]] > 0 ? m[ID[q]] : e[ID[q]] > 0 ? e[ID[q]] : ESQUEMA[q] * k;
  return { L, real:!!t };
}
/* V: posturas en cm. o: {factor (cm reales por cm de V; null sin escala), masa,
   sexo, F, en, una, dirigida}. Sin aceleración: donde el cuerpo sube o frena a
   más de 0.3 g, o cae de lado sobre un pie que no está debajo (más de 8 cm), el
   momento estático no vale y queda sin dato (decisión HML). */
function analizar(V, o){
  const n = V.P.length, dt = V.ts[1] - V.ts[0], k = (o.factor || 1) / 100, L = {}; for (const q in V.L) L[q] = V.L[q] * k;
  const P = V.P.map(p => lados(s => { const r = {}; for (const j in p[s]) r[j] = p[s][j] ? { z:p[s][j].z * k, y:p[s][j].y * k } : null; return r; })), A = P.map(p => B.angulos(p, L));
  let porque = !(o.factor > 0) ? "falta la escala: tibia o distancia" : !(o.masa > 0) || !o.sexo ? "falta masa o sexo" : o.dirigida ? "la fuerza del trineo o cable va al frente, no de lado" : o.una && !V.F && o.F > 0 ? "la carga va en una mano" : "";
  const cms = P.map(p => B.centroMasa(p, o.sexo || "hombre")), ay = CineticaHML.segunda(cms.map(c => c && c.y), dt), base = P.map((p, i) => { const a = V.apoyo[i], m = a === "pieL" ? B.centroPie(p.L) : a === "pieR" ? B.centroPie(p.R) : a === "manos" ? B.medio(p.L.mun, p.R.mun) : B.medio(B.centroPie(p.L), B.centroPie(p.R)); return m; });
  let rapidos = 0; const F = P.map((p, i) => { if (V.F) return V.F[i]; const a = V.apoyo[i]; if (!a || a === "vuelo") return null; if (ay[i] !== null && Math.abs(ay[i]) > .3 * 9.81){ rapidos++; return null; }
    if ((a === "pieL" || a === "pieR") && cms[i]){ const c = B.centroPie(p[a === "pieL" ? "L" : "R"]); if (!c || Math.abs(cms[i].z - c.z) > .08){ rapidos++; return null; } } const con = !porque && a !== "manosPies"; return B.fuerzas(p, { sexo:o.sexo || "hombre", masa:con ? o.masa : 0, F:con ? o.F : 0, en:o.en, una:o.una, apoyo:a }); });
  if (!porque && V.apoyo.includes("manosPies") && !V.F) porque = "con manos y pies en el piso, el video no dice cuánto carga cada uno";
  if (V.F && !V.F.some(f => f && !f.sinMasa)) porque = V.motivo || porque || "sin fuerzas"; else if (V.F) porque = "";
  const ang = a => lados(s => A.map(q => q[s][a])), mom = a => lados(s => F.map(f => f && !f.sinMasa ? f[s === "L" ? "L" : "R_"][a] : null)), corr = cms.map((c, i) => c && base[i] ? (c.z - base[i].z) * 100 : null);
  return { V, P, A, F, cm:cms, porque, rapidos:rapidos / n, escala:!!o.factor, ang:{ cadera:ang("cadera"), rodilla:ang("rodilla"), hombro:ang("hombro"), codo:ang("codo") }, M:{ cadera:mom("cadera"), rodilla:mom("rodilla"), hombro:mom("hombro"), codo:mom("codo") },
    tronco:A.map(q => q.tronco), pelvis:A.map(q => q.pelvis), hombros:A.map(q => q.hombros), kasr:A.map(q => q.kasr), pies:A.map(q => q.pies === null ? null : q.pies * 100), manos:A.map(q => q.manos === null ? null : q.manos * 100), reparto:F.map(f => f && f.reparto !== null && f.reparto !== undefined ? f.reparto * 100 : null), corr:o.factor ? corr : corr.map(() => null) };
}
/* ---- Gráficas: las mismas 11 casillas del perfil ---- */
const par = (q, c) => q.L.every((x, i) => x === null ? q.R[i] === null : q.R[i] !== null && Math.abs(x - q.R[i]) < .6) ? [{ nombre:"Cada lado", c:C[c], vals:q.L }] : [{ nombre:"Izquierda", c:C[c] || c, vals:q.L }, { nombre:"Derecha", c:CLARO[c], vals:q.R }], M = (t, a) => ({ grupo:"Momento", titulo:t, unidad:"N·m", series:R => par(R.M[a], a), color:a });
C.cadera = C.cadera || C.femur; C.rodilla = C.rodilla || C.tibia; C.hombro = C.hombro || C.tronco; C.codo = C.codo || C.brazo;
const G = (t, a) => ({ grupo:"Ángulos", titulo:t, unidad:"°", series:R => par(R.ang[a], a), color:a });
const SERIES = [G("Apertura de cadera", "cadera"), G("Rodilla, + hacia adentro", "rodilla"), G("Apertura de brazo", "hombro"), G("Apertura de antebrazo", "codo"),
  { grupo:"Ángulos", titulo:"Inclinación, + a su izquierda", unidad:"°", series:R => [{ nombre:"Tronco", c:C.tronco, vals:R.tronco }, { nombre:"Pelvis", c:C.femur, vals:R.pelvis }, { nombre:"Hombros", c:C.brazo, vals:R.hombros }] },
  { grupo:"Rodillas", titulo:"Distancia entre rodillas / tobillos", unidad:"", series:R => [{ nombre:"Razón", c:C.tibia, vals:R.kasr }] },
  { grupo:"Reparto", titulo:"Peso en cada lado", unidad:"%", series:R => [{ nombre:"Izquierda", c:C.a || C.brazo, vals:R.reparto }, { nombre:"Derecha", c:"#7fcad4", vals:R.reparto.map(x => x === null ? null : 100 - x) }] },
  { grupo:"Equilibrio", titulo:"Centro de masa de lado a lado", unidad:"cm", series:R => R.escala ? [{ nombre:"CM", c:"#ffffff", vals:R.corr }] : null, falta:"falta la escala: tibia o distancia" }, M("Momento de cadera, de frente", "cadera"), M("Momento de rodilla, de frente", "rodilla"), M("Momento de hombro, de frente", "hombro")];
const VACIO = SERIES.map(s => s.color ? [["Izquierda", C[s.color]], ["Derecha", CLARO[s.color]]] : s.grupo === "Reparto" ? [["Izquierda", C.brazo], ["Derecha", "#7fcad4"]] : s.grupo === "Ángulos" ? [["Tronco", C.tronco], ["Pelvis", C.femur], ["Hombros", C.brazo]] : s.grupo === "Rodillas" ? [["Razón", C.tibia]] : [["CM", "#ffffff"]]);
/* ---- Lecturas del cuadro ---- */
function lecturas(R, i){
  const v = (x, u, d) => x === null || x === undefined || !isFinite(x) ? "sin dato" : x.toFixed(d || 0).replace(/^-(0(\.0+)?)$/, "$1").replace("-", "−") + (u || ""), li = a => a.map(([t, n]) => '<div class="num"><b>' + t + "</b><span>" + n + "</span></div>").join(""), at = q => q ? q[i] : null, r = at(R.reparto), N = [["izq", "L"], ["der", "R"]];
  return { cinematica:li([[v(at(R.tronco), "°"), "Tronco"], [v(at(R.pelvis), "°"), "Pelvis"], [v(at(R.hombros), "°"), "Hombros"], [v(at(R.kasr), "", 2), "Rodillas entre tobillos"], [R.escala ? v(at(R.pies), " cm") : "sin escala", "Entre tobillos"], [R.escala ? v(at(R.manos), " cm") : "sin escala", "Entre manos"], [R.escala ? v(at(R.corr), " cm", 1) : "sin escala", "CM de lado"]]),
    angulos:li([["Rodilla", "rodilla"], ["Cadera", "cadera"], ["Brazo", "hombro"], ["Antebrazo", "codo"]].flatMap(([t, a]) => N.map(([n, s]) => [v(at(R.ang[a][s]), "°"), t + " " + n]))),
    cinetica:li([[v(r, " %"), "Peso, lado izq"], [v(r === null ? null : 100 - r, " %"), "Peso, lado der"]].concat(R.porque ? [["sin dato", R.porque]] : ["cadera", "rodilla", "hombro", "codo"].flatMap(a => N.map(([n, s]) => [v(at(R.M[a][s]), " N·m"), "Momento " + a + " " + n])))) };
}
/* ---- Repeticiones ---- */
function reps(R, alterna){ const r = B.repeticiones(R.V.P, alterna); return r && (R.V.F || r.recorrido > 12) ? r.reps : []; }
const NOM = { cadera:"cadera", rodilla:"rodilla", hombro:"brazo", codo:"antebrazo" }, prom = a => { const v = a.filter(x => x !== null && x !== undefined && isFinite(x)); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : null; }, e = x => x === null || x === undefined ? "sin dato" : String(Math.round(x) || 0).replace("-", "−") + "°", dos = x => x === null ? "sin dato" : x.toFixed(2);
function veredicto(R, lista, o){
  const T = R.V.ts, en = (q, r) => { const w = Math.max(1, Math.round(.05 / (T[1] - T[0]))); return prom(q.slice(Math.max(0, r.m - w), r.m + w + 1)); }, tramo = (q, r) => prom(q.slice(r.a, r.b + 1)), t = [];
  if (o.movimiento) t.push("Movimiento: " + o.movimiento + ", grabado de " + (R.V.espalda ? "espaldas" : "frente") + "."); else t.push("Video grabado de " + (R.V.espalda ? "espaldas" : "frente") + ".");
  t.push("Reps detectadas: " + lista.length + ", en " + T.length + " cuadros analizados.");
  lista.forEach((r, i) => t.push("  " + (i + 1) + ") punto clave en " + T[r.m].toFixed(2) + " s · rodilla izq " + e(en(R.ang.rodilla.L, r)) + ", der " + e(en(R.ang.rodilla.R, r)) + " · rodillas entre tobillos " + dos(en(R.kasr, r)) + " · tronco " + e(en(R.tronco, r)) + (tramo(R.reparto, r) === null ? "" : " · peso izq " + Math.round(tramo(R.reparto, r)) + "%, der " + Math.round(100 - tramo(R.reparto, r)) + "%")));
  const L = lista.length ? lista : null, lec = []; if (L){
    if (!o.alterna) for (const a in NOM){ const d = L.map(r => { const x = en(R.ang[a].L, r), y = en(R.ang[a].R, r); return x === null || y === null ? null : x - y; }), p = prom(d), v = d.filter(x => x !== null); if (p !== null && Math.abs(p) >= B.AVISO && Math.min(...v) * Math.max(...v) > 0) lec.push(NOM[a] + " distinta entre lados: " + Math.round(Math.abs(p)) + "° más " + (a === "rodilla" ? "adentro" : "abierta") + " la " + (p > 0 ? "izquierda" : "derecha")); }
    const w = prom(L.map(r => tramo(R.reparto, r))); if (w !== null && !o.alterna) lec.push(Math.abs(w - 50) < 5 ? "peso repartido parejo" : "carga más el lado " + (w > 50 ? "izquierdo" : "derecho") + ", " + Math.round(Math.max(w, 100 - w)) + "%");
    if (L.length >= 3){ const k = L.map(r => en(R.kasr, r)), n = Math.max(1, Math.floor(L.length / 3)), a = prom(k.slice(0, n)), b = prom(k.slice(-n)); if (a !== null && b !== null) lec.push("rodillas entre tobillos " + dos(a) + " al inicio y " + dos(b) + " al final" + (b < a - .1 ? ": se van metiendo" : "")); } }
  if (lec.length) t.push("Lectura mecánica: " + lec.join("; ") + ".");
  const pico = (a, s) => { const v = R.M[a][s].filter(x => x !== null); return v.length ? v.reduce((p, x) => Math.abs(x) > Math.abs(p) ? x : p, 0) : null; }; if (R.porque) t.push("Momentos de frente: sin dato, " + R.porque + "."); else { const v = ["cadera", "rodilla", "hombro"].map(a => [a, pico(a, "L"), pico(a, "R")]).filter(q => q[1] !== null || q[2] !== null); if (v.length) t.push("Momento máximo de frente, izq y der: " + v.map(q => q[0] + " " + q.slice(1).map(x => x === null ? "sin dato" : Math.round(x)).join(" y ")).join(" · ") + " N·m."); }
  t.push(...o.pie, "Lectura: de frente se ve hacia dónde se van rodillas, cadera, tronco y peso. La flexión no se mide aquí; para eso va el video de perfil. La rodilla en 2D tiene unos 4° de error entre sesiones y no separa lo que gira la cadera. Los momentos son estimados, sin acelerar y sin plataforma de fuerza."); return t.join("\n");
}
/* ---- Control de Calidad propio de esta vista ---- */
function calidad(add, frames, asp, R, tramo, escala){
  const [i0, i1] = tramo || [0, frames.length - 1], N = { SHOULDER:"hombro", HIP:"cadera", KNEE:"rodilla", ANKLE:"tobillo", ELBOW:"codo", WRIST:"muñeca" }, malos = [];
  for (const k in N) for (const [l, t] of [["LEFT_", "izquierd"], ["RIGHT_", "derech"]]){ let f = 0; for (let i = i0; i <= i1; i++) if (!frames[i].pts[l + k]) f++; f /= i1 - i0 + 1; if (f > .02) malos.push([f, N[k] + " " + t + (k === "SHOULDER" || k === "ELBOW" || k === "ANKLE" ? "o" : "a")]); }
  malos.sort((a, b) => b[0] - a[0]); if (!malos.length) add("ok", "Los dos lados se ven completos en todo el movimiento"); malos.slice(0, 3).forEach(([f, n]) => add(f > .1 ? "falla" : "aviso", "No se ve " + n + " en " + Math.round(f * 100) + "% del movimiento: graba el cuerpo completo, sin nada enfrente"));
  const q = B.esDeFrente(frames, asp); add(q === null ? "sd" : q >= .5 ? "ok" : q >= .35 ? "aviso" : "falla", q === null ? "Vista: sin dato, no se ven hombros y cadera" : q >= .5 ? "Vista de " + (R.V.espalda ? "espaldas" : "frente") : q >= .35 ? "Está en diagonal: las aperturas salen deformadas" : "Parece de perfil: cambia «Vista del video»");
  { const v = med(R.hombros.slice(0, Math.max(5, Math.round(R.hombros.length * .1)))), p = med(R.pelvis.slice(0, Math.max(5, Math.round(R.pelvis.length * .1)))); if (v !== null && p !== null && Math.abs(v) > 3 && Math.abs(p) > 3 && v * p > 0) add("aviso", "Al inicio todo el cuerpo se ve inclinado " + Math.round(Math.abs((v + p) / 2)) + "°: revisa que la cámara esté nivelada"); }
  if (R.rapidos > .05) add("aviso", "En " + Math.round(R.rapidos * 100) + "% del video el cuerpo acelera o cae hacia un pie: ahí no hay momentos"); if (R.porque) add("sd", "Momentos de frente sin dato: " + R.porque); if (!escala) add("sd", "Escala sin dato: declara distancia o tibia. Los ángulos sí valen");
}
/* ---- Envío a Análisis Vectorial ---- */
const ORDEN = ["hom", "cod", "mun", "cad", "rod", "tob", "talon", "punta"], plano = (V, k) => V.P.map(p => B.LADOS.flatMap(s => ORDEN.flatMap(n => p[s][n] ? [Math.round(p[s][n].z * k * 10) / 10, Math.round(p[s][n].y * k * 10) / 10] : [null, null])));
const r3 = x => x === null || x === undefined ? null : Math.round(x * 1e3) / 1e3, fuerza = (f, k) => f && f.cm && f.R ? [r3(f.cm.z * k), r3(f.cm.y * k), r3(f.R.pie.L), r3(f.R.pie.R), r3(f.R.mano.L), r3(f.R.mano.R), r3(f.reparto)] : null;
const paraVectorial = (R, [i0, i1], k, reps) => { const V = R.V; const L = {}; for (const q in V.L) L[q] = V.L[q] * k; return { ts:V.ts.slice(i0, i1 + 1), P:plano(V, k).slice(i0, i1 + 1), L, F:R.F.slice(i0, i1 + 1).map(f => fuerza(f, 100)), reps:reps.map(r => ({ a:Math.max(0, r.a - i0), m:r.m - i0, b:Math.min(i1, r.b) - i0 })), espalda:V.espalda }; };
/* Sobre el video y en el mecanismo */
function mecanismo(g, W, H, R, i, dp){
  const P = R.P[i]; let z = .4, y0 = Infinity, y1 = -Infinity, z0 = 0; const T = R.caja || (R.caja = (() => { const q = R.P.flatMap(p => B.LADOS.flatMap(s => ORDEN.map(n => p[s][n]).filter(Boolean))); return q.length ? { a:B.cuantil(q.map(p => p.z), .005), b:B.cuantil(q.map(p => p.z), .995), c:B.cuantil(q.map(p => p.y), .01), d:B.cuantil(q.map(p => p.y), .995) } : null; })()); if (!T) return;
  z = Math.max(.3, (T.b - T.a) / 2 + .1); z0 = (T.a + T.b) / 2; y0 = T.c; y1 = T.d + .3; const esc = Math.max(0, Math.min((W - 16 * dp) / 2 / z, (H - 60 * dp) / (y1 - y0))), X = p => ({ x:W / 2 + (p.z - z0) * esc, y:H - 34 * dp - (p.y - y0) * esc }); X.esc = esc;
  const yp = X({ z:0, y:y0 }).y; g.strokeStyle = "#5a6168"; g.lineWidth = 2 * dp; g.beginPath(); g.moveTo(0, yp); g.lineTo(W, yp); g.stroke(); B.cuerpo(g, X, P, dp, { pie:C.pie });
  const f = R.F[i], c = R.cm[i]; if (c){ const u = X(c); g.strokeStyle = "#22c55e"; g.lineWidth = 1.3 * dp; g.setLineDash([4 * dp, 4 * dp]); g.beginPath(); g.moveTo(u.x, u.y); g.lineTo(u.x, yp); g.stroke(); g.setLineDash([]); GraficasHML.simboloCM(g, u.x, u.y, 7 * dp, "#fff"); }
  g.font = "600 " + 11 * dp + "px Inter,sans-serif"; g.fillStyle = "#1aa6b7"; g.textAlign = "center"; if (f && f.R) for (const s of B.LADOS){ const mano = f.R.mano[s] > f.R.pie[s], w = mano ? f.R.mano[s] : f.R.pie[s], q = mano ? P[s].mun : B.centroPie(P[s]); if (w > .01 && q) g.fillText(Math.round(w * 100) + " %", X(q).x, mano ? X(q).y - 10 * dp : yp + 15 * dp); }
  g.fillStyle = "#cfd3d7"; g.font = "500 " + 10.5 * dp + "px Inter,sans-serif"; g.textAlign = "left"; g.fillText("Derecha", 6 * dp, H - 5 * dp); g.textAlign = "right"; g.fillText("Izquierda", W - 6 * dp, H - 5 * dp);
}
window.FrentePanel = { largos, analizar, SERIES, VACIO, lecturas, reps, veredicto, calidad, paraVectorial, mecanismo };
})();
