/* Plano frontal: el cuerpo visto de frente (24 Dic 2026). Lo usan el Panel y
   Análisis Vectorial, con la técnica ideal y con el video, para que ambos
   midan igual.

   Postura P = { L:{hom,cod,mun,cad,rod,tob,talon,punta}, R:{…} }, cada punto
   {z, y} en metros (o en la unidad de los largos). z: + hacia la izquierda del
   atleta, que en pantalla queda a la derecha. y: + arriba.

   Apertura lateral de un eslabón: cuánto se sale hacia afuera de su plano de
   perfil, asin(Δz / largo). Se usa en vez del ángulo que se ve en la imagen
   porque en una sentadilla el muslo apunta a la cámara y ese ángulo engaña.
   Rodilla: apertura de la tibia menos la del fémur. Con la pierna estirada es
   el ángulo de proyección frontal (FPPA); + es rodilla hacia adentro (valgo).

   Fuerzas: cuasiestáticas. En la barra se toman verticales: lo medido en bench
   se aparta de la vertical menos de 9° (PMC10458411). En el piso, ver fuerzas().
   Fuentes: Winter 4.ª ed. ec. 5.10 y §7.4.3 (el momento abductor de cadera
   sostiene la pelvis cuando el peso queda hacia adentro del apoyo); masas y
   CM de de Leva 1996; rodillas/tobillos (KASR), PMC4890697; error de la
   rodilla en 2D, PMC4275194. */
(function(){
"use strict";
const g0 = 9.81, GR = 180 / Math.PI;
const LEVA = { hombre:{ pie:[.0137, .4415], tibia:[.0433, .4459], femur:[.1416, .4095], tronco:[.4346, .4310], brazo:[.0271, .5772], ante:[.0162, .4574], mano:[.0061, .79], cabeza:[.0694, .4058] },
  mujer:{ pie:[.0129, .4014], tibia:[.0481, .4416], femur:[.1478, .3612], tronco:[.4257, .3782], brazo:[.0255, .5754], ante:[.0138, .4559], mano:[.0056, .7474], cabeza:[.0668, .4873] } };
for (const s in LEVA) LEVA[s].antebrazo = LEVA[s].ante;
/* Rangos pasivos: cadera, Neumann p. 404; hombro, AAOS. */
const RANGO = { cadera:[-25, 40], hombro:[-30, 180] };
const LADOS = ["L", "R"], SG = { L:1, R:-1 }, NOMBRE = { L:"izquierda", R:"derecha" };
const AVISO = 8; // °: por encima del error del video 2D entre sesiones (SEM ~4°, PMC4275194). Decisión HML.
const hay = (...q) => q.every(p => p && isFinite(p.z) && isFinite(p.y));
const lat = (a, b, largo, s) => !hay(a, b) || !(largo > 0) ? null : Math.asin(Math.max(-1, Math.min(1, s * (b.z - a.z) / largo))) * GR;
const medio = (a, b) => hay(a, b) ? { z:(a.z + b.z) / 2, y:(a.y + b.y) / 2 } : null;
/* L: {femur, tibia, brazo, ante} */
function angulos(P, L){
  /* Acostado o muy inclinado, el tronco apunta a la cámara: su inclinación no se ve. */
  const pelvis = hay(P.L.cad, P.R.cad) ? Math.atan2(P.L.cad.y - P.R.cad.y, P.L.cad.z - P.R.cad.z) * GR : null, hombros = hay(P.L.hom, P.R.hom) ? Math.atan2(P.L.hom.y - P.R.hom.y, P.L.hom.z - P.R.hom.z) * GR : null;
  const c = medio(P.L.cad, P.R.cad), h = medio(P.L.hom, P.R.hom), alto = c && h ? Math.hypot(h.z - c.z, h.y - c.y) : 0;
  const o = { pelvis, hombros, tronco:c && h && alto > 0 && alto > .45 * L.femur && Math.abs(h.y - c.y) > .3 * alto ? Math.atan2(h.z - c.z, Math.abs(h.y - c.y)) * GR : null, L:{}, R:{} };
  for (const k of LADOS){ const p = P[k], s = SG[k], f = lat(p.cad, p.rod, L.femur, s), t = lat(p.rod, p.tob, L.tibia, s);
    o[k] = { femur:f, tibia:t, cadera:f === null ? null : f - s * (pelvis || 0), rodilla:f === null || t === null ? null : t - f, hombro:lat(p.hom, p.cod, L.brazo, s), codo:lat(p.cod, p.mun, L.ante, s) }; }
  const dT = hay(P.L.tob, P.R.tob) ? P.L.tob.z - P.R.tob.z : null, dR = hay(P.L.rod, P.R.rod) ? P.L.rod.z - P.R.rod.z : null, dM = hay(P.L.mun, P.R.mun) ? P.L.mun.z - P.R.mun.z : null;
  o.kasr = dT !== null && dR !== null && dT > .08 * (L.femur + L.tibia) ? dR / dT : null; o.pies = dT; o.manos = dM; return o;
}
/* Masas con su posición. cadena: hasta qué eslabón pertenece, para cuerpo libre. */
function segmentos(P, sexo){
  const T = LEVA[sexo] || LEVA.hombre, en = (a, b, f) => ({ z:a.z + (b.z - a.z) * f, y:a.y + (b.y - a.y) * f }), S = [], h = medio(P.L.hom, P.R.hom), c = medio(P.L.cad, P.R.cad); if (!h || !c) return null;
  S.push({ n:"tronco", m:T.tronco[0], p:en(h, c, T.tronco[1]) }, { n:"cabeza", m:T.cabeza[0], p:en(h, c, -T.cabeza[1]) });
  for (const k of LADOS){ const p = P[k]; if (hay(p.cad, p.rod, p.tob)) S.push({ n:"femur", k, m:T.femur[0], p:en(p.cad, p.rod, T.femur[1]) }, { n:"tibia", k, m:T.tibia[0], p:en(p.rod, p.tob, T.tibia[1]) }, { n:"pie", k, m:T.pie[0], p:centroPie(p) });
    if (hay(p.hom, p.cod, p.mun)) S.push({ n:"brazo", k, m:T.brazo[0], p:en(p.hom, p.cod, T.brazo[1]) }, { n:"ante", k, m:T.ante[0], p:en(p.cod, p.mun, T.ante[1]) }, { n:"mano", k, m:T.mano[0], p:p.mun }); }
  return S;
}
/* Mediopié: 0.2 del largo del pie por delante del tobillo; de frente solo se mueve si la punta abre. */
const centroPie = p => hay(p.punta, p.talon) ? { z:p.talon.z + (p.punta.z - p.talon.z) * .5, y:Math.min(p.talon.y, p.punta.y) } : p.tob;
function centroMasa(P, sexo){ const S = segmentos(P, sexo); if (!S) return null; let m = 0, z = 0, y = 0; S.forEach(s => { m += s.m; z += s.m * s.p.z; y += s.m * s.p.y; }); return m > .6 ? { z:z / m, y:y / m } : null; }
/* o: {sexo, masa, F (kg), en:"mun"|"hom"|"cad"|"cod", una:lado o "", apoyo, manos:0-1 (parte del peso en las manos), ay}
   apoyo: pies | pieL | pieR | manos | manosPies | sinPies (banco, asiento) */
function fuerzas(P, o){
  const S = segmentos(P, o.sexo); if (!S) return null;
  const F = o.F > 0 ? o.F : 0, M = o.masa > 0 ? o.masa : 0, cargas = !F ? [] : (o.una ? [o.una] : LADOS).map((k, _, a) => ({ n:o.en, k, m:F / a.length, p:P[k][o.en] })).filter(c => hay(c.p));
  if (F && !cargas.length) return null;
  const Q = S.map(s => ({ ...s, m:s.m * (M || 1) })).concat(M ? cargas : []), W = Q.reduce((t, q) => t + q.m, 0), cm = { z:Q.reduce((t, q) => t + q.m * q.p.z, 0) / W, y:Q.reduce((t, q) => t + q.m * q.p.y, 0) / W };
  const g = g0 + (o.ay || 0), R = { pie:{ L:0, R:0 }, mano:{ L:0, R:0 } }, r = { cm, reparto:null, R, L:{}, R_:{} };
  const dividir = (a, b, parte, donde) => { const d = a.z - b.z; if (!(Math.abs(d) > .03)){ donde.L = donde.R = parte / 2; return null; } const u = Math.max(0, Math.min(1, (cm.z - b.z) / d)); donde.L = u * parte; donde.R = (1 - u) * parte; return u; };
  const cp = { L:centroPie(P.L), R:centroPie(P.R) }, pm = o.apoyo === "manos" ? 1 : o.apoyo === "manosPies" ? (o.manos === undefined ? .65 : o.manos) : 0, pp = o.apoyo === "sinPies" ? 0 : 1 - pm;
  if (o.apoyo === "pieL") R.pie.L = 1; else if (o.apoyo === "pieR") R.pie.R = 1; else if (pp > 0){ if (!hay(cp.L, cp.R)) return null; r.reparto = dividir(cp.L, cp.R, pp, R.pie); }
  if (pm > 0){ if (!hay(P.L.mun, P.R.mun)) return null; const u = dividir(P.L.mun, P.R.mun, pm, R.mano); if (o.apoyo === "manos") r.reparto = u; }
  if (o.apoyo === "pieL") r.reparto = 1; else if (o.apoyo === "pieR") r.reparto = 0;
  if (!M) return Object.assign(r, { sinMasa:true });
  /* Momento de lo que está del lado de la mano o del pie sobre cada
     articulación: + si tira hacia afuera (abre), − si hacia adentro. */
  for (const k of LADOS){ const p = P[k], s = SG[k], out = {}, suma = (j, seg, reac, en) => !hay(j) || reac && !hay(en) ? null : s * ((reac ? reac * W * (en.z - j.z) : 0) - Q.filter(q => q.k === k && seg.includes(q.n)).reduce((t, q) => t + q.m * (q.p.z - j.z), 0)) * g;
    const fp = R.pie[k], libre = o.apoyo !== "sinPies"; out.rodilla = libre ? suma(p.rod, ["pie", "tibia"], fp, cp[k]) : null; out.cadera = libre ? suma(p.cad, ["pie", "tibia", "femur"], fp, cp[k]) : null;
    const fm = R.mano[k]; out.codo = suma(p.cod, ["ante", "mano", "mun"], fm, p.mun); out.hombro = suma(p.hom, ["brazo", "ante", "mano", "mun", "cod"], fm, p.mun);
    r[k === "L" ? "L" : "R_"] = out; }
  /* Con los dos pies apoyados el piso también empuja de lado, igual y opuesto
     en cada pie. El video no lo mide: se toma el que menos carga cadera y
     rodilla, hasta la mitad de lo vertical (decisión HML). De pie con los pies
     abiertos la fuerza queda casi a lo largo de la pierna, como debe. */
  if (o.apoyo === "pies" && R.pie.L > .05 && R.pie.R > .05){ let ab = 0, bb = 0; const T = []; for (const k of LADOS) for (const [a, n] of [["cadera", "cad"], ["rodilla", "rod"]]){ const q = r[k === "L" ? "L" : "R_"], b = P[k][n] ? P[k][n].y - cp[k].y : null; if (q[a] === null || b === null) continue; ab += q[a] * b; bb += b * b; T.push([q, a, b]); }
    const tope = .5 * Math.min(R.pie.L, R.pie.R) * W * g, H = bb > 0 ? Math.max(-tope, Math.min(tope, ab / bb)) : 0; T.forEach(([q, a, b]) => { q[a] -= H * b; }); r.lateral = H; }
  return r;
}
/* Quién sostiene, en palabras. Pierna: la reacción que cae por dentro la
   detienen los abductores (Winter §7.4.3). */
const quien = (art, M) => M === null || Math.abs(M) < 3 ? "" : art === "cadera" ? (M < 0 ? "abductores" : "aductores") : art === "rodilla" ? (M < 0 ? "empuja a varo" : "empuja a valgo") : "";
/* ---- Dibujo ---- */
function colores(){ const C = GraficasHML.COLOR; return { tronco:C.tronco, femur:C.femur, tibia:C.tibia, brazo:C.brazo, ante:C.antebrazo, pie:C.pie || "#e8eaec" }; }
function pieDeFrente(g, X, p, c, dp){
  if (!hay(p.tob, p.punta, p.talon)) return; const t = X(p.tob), a = X(p.talon), b = X(p.punta), w = Math.max(5 * dp, X.esc * .042), baja = Math.max(a.y, b.y), s = Math.sign(b.x - a.x) || 0;
  g.fillStyle = c; g.strokeStyle = c; g.lineWidth = 1.5 * dp; g.beginPath(); g.moveTo(t.x - w * .6, t.y); g.quadraticCurveTo(Math.min(a.x, b.x) - w * 1.05, baja - w * .7, Math.min(a.x, b.x) - w, baja);
  g.lineTo(Math.max(a.x, b.x) + w, baja); g.quadraticCurveTo(Math.max(a.x, b.x) + w * 1.05, baja - w * .7, t.x + w * .6, t.y); g.closePath(); g.fill(); g.stroke();
}
/* X: {z,y} → px, con X.esc = px por metro. extra: {tenue, dash, puntos} */
function cuerpo(g, X, P, dp, extra){
  extra = extra || {}; const C = colores(), li = (a, b, c, w) => { if (!hay(a, b)) return; const u = X(a), v = X(b); g.strokeStyle = extra.color || c; g.lineWidth = (extra.grueso || w) * dp; g.lineCap = "round"; g.setLineDash([]); g.beginPath(); g.moveTo(u.x, u.y); g.lineTo(v.x, v.y); g.stroke(); };
  g.save(); if (extra.tenue) g.globalAlpha = extra.tenue; const h = medio(P.L.hom, P.R.hom), c = medio(P.L.cad, P.R.cad);
  li(P.L.cad, P.R.cad, C.tronco, 6); li(P.L.hom, P.R.hom, C.tronco, 6); li(h, c, C.tronco, 6);
  for (const k of LADOS){ const p = P[k]; if (!extra.color) pieDeFrente(g, X, p, extra.pie || C.pie, dp); li(p.cad, p.rod, C.femur, 6); li(p.rod, p.tob, C.tibia, 6); }
  for (const k of LADOS){ const p = P[k]; li(p.hom, p.cod, C.brazo, 6); li(p.cod, p.mun, C.ante, 6); }
  if (h && c && !extra.color){ const d = Math.hypot(h.z - c.z, h.y - c.y) || 1, T = extra.tronco || d, q = X(d > .4 * T ? { z:h.z + (h.z - c.z) / d * T * .4, y:h.y + (h.y - c.y) / d * T * .4 } : { z:h.z, y:h.y }); g.strokeStyle = C.tronco; g.lineWidth = 2 * dp; g.beginPath(); g.arc(q.x, q.y, .19 * T * X.esc, 0, 7); g.stroke(); }
  if (!extra.color) for (const k of LADOS) for (const n of ["hom", "cod", "mun", "cad", "rod", "tob"]) if (hay(P[k][n])){ const q = X(P[k][n]); g.beginPath(); g.arc(q.x, q.y, 4 * dp, 0, 7); g.fillStyle = "#141517"; g.fill(); g.strokeStyle = "#f2f3f4"; g.lineWidth = 1.6 * dp; g.stroke(); }
  g.restore();
}
/* ---- Video de frente ----
   cuadros: los de LectorVideo, con los dos lados. largosCm: medidas del
   atleta o del esquema. Devuelve posturas en «cm del cuerpo»: la unidad sale
   del eslabón que mejor se ve de frente, el que más se acerca a su largo. */
const PUNTOS = { hom:"SHOULDER", cod:"ELBOW", mun:"WRIST", cad:"HIP", rod:"KNEE", tob:"ANKLE", talon:"HEEL", punta:"FOOT_INDEX" };
const cuantil = (a, q) => { const v = a.filter(x => x !== null && isFinite(x)).sort((x, y) => x - y); return v.length ? v[Math.min(v.length - 1, Math.floor(q * v.length))] : null; };
function deVideo(cuadros, asp, largosCm, corte){
  const n = cuadros.length; if (n < 13) return null; const fs = 1 / (cuadros[1].t - cuadros[0].t), J = { L:"LEFT_", R:"RIGHT_" };
  const dif = cuadros.map(c => { const v = ["SHOULDER", "HIP"].map(k => c.pts["LEFT_" + k] && c.pts["RIGHT_" + k] ? c.pts["LEFT_" + k][0] - c.pts["RIGHT_" + k][0] : null).filter(x => x !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; }), m = cuantil(dif, .5); if (m === null) return null;
  const s = m >= 0 ? 1 : -1, C = {}; // de espaldas, izquierda y derecha cambian de lado en la imagen
  for (const k of LADOS){ C[k] = {}; for (const q in PUNTOS){ const X = [0, 1].map(e => LectorVideo.butterworth(cuadros.map(c => { const p = c.pts[J[k] + PUNTOS[q]]; return p ? e ? -p[1] : s * p[0] * asp : null; }), fs, corte)); C[k][q] = X[0].map((z, i) => z === null || X[1][i] === null ? null : { z, y:X[1][i] }); } }
  const seg = { femur:["cad", "rod"], tibia:["rod", "tob"], brazo:["hom", "cod"], ante:["cod", "mun"] }, u = Math.max(...Object.entries(seg).map(([q, [a, b]]) => { const d = LADOS.flatMap(k => C[k][a].map((p, i) => hay(p, C[k][b][i]) ? Math.hypot(p.z - C[k][b][i].z, p.y - C[k][b][i].y) : null)); return (cuantil(d, .95) || 0) / largosCm[q]; }));
  if (!(u > 0)) return null; const P = cuadros.map((_, i) => { const o = { L:{}, R:{} }; for (const k of LADOS) for (const q in PUNTOS){ const p = C[k][q][i]; o[k][q] = p ? { z:p.z / u, y:p.y / u } : null; } return o; });
  return { ts:cuadros.map(c => c.t), P, L:largosCm, unidad:u, espalda:s < 0, centro:cuantil(P.map(p => { const q = medio(p.L.cad, p.R.cad); return q && q.z; }), .5) || 0 };
}
/* ¿Está de frente? Hombros anchos contra el tronco: de perfil quedan encimados. */
function esDeFrente(cuadros, asp){ const v = cuadros.map(c => { const a = c.pts.LEFT_SHOULDER, b = c.pts.RIGHT_SHOULDER, h = c.pts.LEFT_HIP, j = c.pts.RIGHT_HIP; if (!a || !b || !h || !j) return null; const t = Math.hypot(((a[0] + b[0]) - (h[0] + j[0])) / 2 * asp, ((a[1] + b[1]) - (h[1] + j[1])) / 2); return t > 0 ? Math.abs(a[0] - b[0]) * asp / t : null; }), m = cuantil(v, .5); return m === null ? null : m; }
/* Qué pie sostiene en cada cuadro: el otro va al menos 6 cm más arriba. */
function apoyos(V, base){ const piso = cuantil(V.P.flatMap(p => LADOS.map(k => p[k].tob ? p[k].tob.y : null)), .05); return V.P.map(p => { if (base !== "pies") return base; const a = p.L.tob, b = p.R.tob; if (!a || !b || piso === null) return null; const l = a.y - piso, r = b.y - piso; return l > 9 && r > 9 ? "vuelo" : l - r > 6 ? "pieR" : r - l > 6 ? "pieL" : "pies"; }); }
/* Repeticiones por la altura: la señal que más sube y baja. alterna: pasos. */
const SENAL = { cadera:p => dif2(medio(p.L.cad, p.R.cad), medio(p.L.tob, p.R.tob)), manos:p => dif2(medio(p.L.mun, p.R.mun), medio(p.L.hom, p.R.hom)), paso:p => dif2(p.L.tob, p.R.tob) }, dif2 = (a, b) => a && b ? a.y - b.y : null;
function repeticiones(P, alterna){
  let mejor = null; for (const k of alterna ? ["paso"] : ["cadera", "manos"]){ const s = P.map(SENAL[k]), lo = cuantil(s, .03), hi = cuantil(s, .97); if (lo !== null && (!mejor || hi - lo > mejor.r)) mejor = { k, s, lo, hi, r:hi - lo }; }
  if (!mejor) return null; const { s, lo, hi, r } = mejor, i0 = s.findIndex(x => x !== null), abajo = alterna ? false : Math.abs(s[i0] - hi) <= Math.abs(s[i0] - lo), x = s.map(v => v === null ? null : (abajo ? hi - v : v - lo) / (r || 1)), reps = [], picos = []; let alto = false, pico = -1;
  x.forEach((v, i) => { if (v === null) return; if (!alto && v >= .65){ alto = true; pico = i; } if (alto && v > x[pico]) pico = i; if (alto && v < .35){ picos.push(pico); alto = false; } }); if (alto) picos.push(pico);
  picos.forEach((m, k) => { const borde = d => { const fin = d < 0 ? (k ? picos[k - 1] : 0) : (k < picos.length - 1 ? picos[k + 1] : x.length - 1); let b = Infinity; for (let i = m; d < 0 ? i >= fin : i <= fin; i += d) if (x[i] !== null) b = Math.min(b, x[i]); for (let i = m; d < 0 ? i >= fin : i <= fin; i += d) if (x[i] !== null && x[i] <= b + .05) return { i, ok:b < .35 }; return { i:fin, ok:false }; }, a = borde(-1), b = borde(1); if (m - a.i >= 2 && b.i - m >= 2 && a.ok && b.ok) reps.push({ a:a.i, m, b:b.i }); });
  return { senal:mejor.k, recorrido:r, reps, clave:x.reduce((a, v, i) => v !== null && (a < 0 || v > x[a]) ? i : a, -1) };
}
/* Movimientos con la carga en una sola mano. */
const UNA = { dbSnatch:"L", dbHangSnatch:"L", kbSnatch:"L", kbClean:"L", dbRow:"L" };
window.FrenteHML = { UNA, deVideo, esDeFrente, apoyos, repeticiones, cuantil, PUNTOS, LADOS, SG, NOMBRE, RANGO, AVISO, LEVA, hay, medio, angulos, segmentos, centroPie, centroMasa, fuerzas, quien, cuerpo };
})();
