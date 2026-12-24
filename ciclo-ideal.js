/* La técnica ideal para el Panel de análisis (24 Dic 2026). El Panel abre
   esta página oculta y le pide el movimiento: así hay un solo cálculo de la
   técnica ideal. Devuelve cuadros con los mismos puntos que da un video, y
   el Panel los grafica con las mismas fórmulas. */
(function(){
"use strict";
const FS = 60, LADO = 3, ORILLA = .3; // cuadros/s, metros que cubre la imagen, s de margen para el filtro
/* o: {mov, kg, en, perfil, masa, sexo, tibia} */
function ciclo(o){
  const mov = MOVIMIENTOS[o.mov]; if (!mov) return null;
  pausarMovimiento(); limpiarAjustesManuales();
  if (o.perfil) aplicarPerfil(o.perfil); else { aplicarPerfil({ eslabonesCm:{ L1:o.tibia > 0 ? o.tibia : null } }); estado.perfilCargado = false; pintarPerfil(null); }
  if (o.masa > 0) estado.masaKg = o.masa; if (o.sexo) estado.sexo = o.sexo;
  const sitio = { hombros:"hombro", cadera:"cadera", manos:"agarre" }[o.en];
  if (mov.origenes && mov.origenes.includes(sitio)) (estado.origenes = estado.origenes || {})[mov.resolver + mov.nombre] = sitio;
  estado.conPeso[o.mov] = o.kg > 0; elegirMovimiento(o.mov);
  if (!soloCuerpo()){ estado.modo = "peso"; estado.F = o.kg > 0 ? o.kg : null; } actualizar();
  const guion = mov.resolver === "guion", base = guion ? MotorHML.duracion(o.mov) : estadoMov.duracion, N = 600, T = [0];
  for (let k = 0; k < N; k++) T.push(T[k] + (VariablesHML.duracion((k + .5) / N) || base) / N / 1000);
  const dur = T[N], avance = guion ? (MotorHML.estadoEn(o.mov, 1).cam || 0) - (MotorHML.estadoEn(o.mov, 0).cam || 0) : 0;
  const fase = s => { let a = 0, b = N; while (b - a > 1){ const m = a + b >> 1; T[m] <= s ? a = m : b = m; } return (a + (s - T[a]) / (T[b] - T[a])) / N; };
  const veces = Math.max(3, Math.ceil(4 / dur)), frames = [], caja = { x0:0, x1:0, y1:1 };
  for (let i = -Math.round(ORILLA * FS), fin = Math.round((veces * dur + ORILLA) * FS); i <= fin; i++){
    const s = i / FS, vuelta = Math.floor(s / dur + 1e-9), t = Math.max(0, Math.min(1, fase(Math.max(0, s - vuelta * dur))));
    estadoMov.t = t; aplicarPoseMovimiento(); const q = Object.assign(puntos(), mov.etiquetaPie ? pieEnPuntas(puntos().pts) : null), e = estadoMotor(), P = q.pts, dx = vuelta * avance + (e && e.cam || 0), pts = {};
    const pon = (n, p) => { pts[n] = [.5 + (p.x + dx) / LADO, 1 - (p.y + .1) / LADO, 1]; };
    const lado = (l, rod, tob, talon, punta, cod, mun) => { const d = Math.hypot(mun.x - cod.x, mun.y - cod.y) || 1;
      pon(l + "SHOULDER", P[3]); pon(l + "HIP", P[2]); pon(l + "KNEE", rod); pon(l + "ANKLE", tob); pon(l + "HEEL", talon); pon(l + "FOOT_INDEX", punta); pon(l + "ELBOW", cod); pon(l + "WRIST", mun);
      pon(l + "INDEX", { x:mun.x + (mun.x - cod.x) / d * .08, y:mun.y + (mun.y - cod.y) / d * .08 }); };
    lado("LEFT_", P[1], P[0], q.talon, q.punta, P[4], P[5]); const z = e && e.otra, w = e && e.brazo2;
    lado("RIGHT_", z ? z.rod : P[1], z ? z.tob : P[0], z ? z.talon : q.talon, z ? z.punta : q.punta, w ? w.cod : P[4], w ? w.mun : P[5]);
    P.concat(q.talon, q.punta, z ? [z.rod, z.tob] : [], w ? [w.cod, w.mun] : []).forEach(p => { caja.x0 = Math.min(caja.x0, p.x); caja.x1 = Math.max(caja.x1, p.x); caja.y1 = Math.max(caja.y1, p.y); });
    frames.push({ t:s, pts, fase:t });
  }
  if (guion) DibujoHML.alcance(o.mov, mov).forEach(([x, y]) => { caja.x0 = Math.min(caja.x0, x); caja.x1 = Math.max(caja.x1, x); caja.y1 = Math.max(caja.y1, y); });
  if (!guion && mov.dibujo && !mov.cargaOpcional){ caja.x0 -= .15; caja.x1 += .15; }
  const clave = TecnicaIdeal.momentoClave(o.mov), sClave = T[Math.round(clave * N)];
  return { frames, dur, fin:veces * dur, lado:LADO, marcas:Array.from({ length:veces }, (_, k) => k * dur + sClave), caja, nombre:mov.nombre,
    nota:TecnicaIdeal.nota(o.mov), medidas:origenMedidas(), F:estado.F, sinFuerzas:mov.dirF ? "la fuerza del trineo o del cable no es un peso" : guion && MotorHML.rapido(o.mov) ? "gesto rápido, sus fuerzas se miden en video" : "", dirigida:!!mov.dirF, sinPeso:soloCuerpo() };
}
/* Dibuja el instante t (0-1) en un lienzo del Panel, con su implemento. */
function pintar(g, W, H, t, caja, dp){
  estadoMov.t = t; aplicarPoseMovimiento();
  const mov = movimientoActual(), q = Object.assign(puntos(), mov.etiquetaPie ? pieEnPuntas(puntos().pts) : null), e = estadoMotor(), P = q.pts, m = 26 * dp, cab = .34, esc = Math.min((W - 2 * m) / Math.max(.6, caja.x1 - caja.x0), (H - 2 * m) / (caja.y1 + cab));
  const ox = W / 2 - (caja.x0 + caja.x1) / 2 * esc, oy = H - m, X = p => ({ x:ox + p.x * esc, y:oy - p.y * esc }), col = ESLABONES.map(s => s.color);
  const linea = (a, b, c, w) => { const u = X(a), v = X(b); g.strokeStyle = c; g.lineWidth = w * dp; g.lineCap = "round"; g.beginPath(); g.moveTo(u.x, u.y); g.lineTo(v.x, v.y); g.stroke(); };
  g.save(); g.setLineDash([]);
  g.strokeStyle = "#5a6168"; g.lineWidth = 2 * dp; g.beginPath(); g.moveTo(0, oy); g.lineTo(W, oy); g.stroke();
  if (e){ DibujoHML.suelo(g, X, W, e.cam || 0); DibujoHML.implemento(g, X, P, e, mov, W); DibujoHML.detras(g, X, P, e, col); }
  else if (mov.dibujo) dibujarApoyoFijo(g, X, mov);
  if (e ? !e.sinPie : !mov.sinPieFirme) GraficasHML.pie(g, X(P[0]), X(q.talon), X(q.punta), col[0]);
  for (let i = 1; i < 6; i++) linea(P[i - 1], P[i], col[i], 6);
  if (!e && !soloCuerpo()){ const c = X(P[puntoAplicacion().punto] || P[5]); // disco de 45 cm o balón
    g.strokeStyle = "#90979e"; g.lineWidth = 4 * dp; g.beginPath(); g.arc(c.x, c.y, (/balon/i.test(mov.dibujo || "") ? .17 : .225) * esc, 0, 7); g.stroke(); }
  const d = Math.hypot(P[3].x - P[2].x, P[3].y - P[2].y) || 1, k = X({ x:P[3].x + (P[3].x - P[2].x) / d * .2, y:P[3].y + (P[3].y - P[2].y) / d * .2 });
  g.strokeStyle = col[3]; g.lineWidth = 2 * dp; g.beginPath(); g.arc(k.x, k.y, .095 * esc, 0, 7); g.stroke();
  P.slice(0, 6).forEach(p => { const c = X(p); g.beginPath(); g.arc(c.x, c.y, 4 * dp, 0, 7); g.fillStyle = "#141517"; g.fill(); g.strokeStyle = "#f2f3f4"; g.lineWidth = 1.6 * dp; g.stroke(); });
  g.restore(); return { X, esc };
}
/* La misma técnica vista de frente, en los cuadros de ciclo(). */
function frente(d){
  const S = FrenteIdeal.recorrer().S, N = S.length - 1, B = FrenteHML, t0 = estadoMov.t, l = FrenteIdeal.largos(), L = {}; for (const k in l) L[k] = l[k] * 100;
  const ap = S.map(q => { estadoMov.t = q.t; return FrenteIdeal.apoyoDe(); }); estadoMov.t = t0;
  const mez = (a, b, u) => a === null || b === null || a === undefined || b === undefined ? null : a + (b - a) * u, V = { ts:[], P:[], F:[], apoyo:[], L, espalda:false, motivo:FrenteIdeal.motivo().replace(/^Sin dato: /, "") };
  for (const f of d.frames){ const x = f.fase * N, i = Math.min(N - 1, Math.floor(x)), u = x - i, a = S[i], b = S[i + 1], P = { L:{}, R:{} };
    for (const s of B.LADOS) for (const n in a.P[s]) P[s][n] = { z:mez(a.P[s][n].z, b.P[s][n].z, u) * 100, y:mez(a.P[s][n].y, b.P[s][n].y, u) * 100 };
    const A = a.F, C = b.F, F = A && C && ap[i] === ap[i + 1] ? { reparto:mez(A.reparto, C.reparto, u), sinMasa:A.sinMasa, R:(u < .5 ? A : C).R, L:{}, R_:{} } : null; if (F && !F.sinMasa) for (const s of ["L", "R_"]) for (const n in A[s]) F[s][n] = mez(A[s][n], C[s][n], u);
    V.ts.push(f.t); V.P.push(P); V.F.push(F); V.apoyo.push(ap[u < .5 ? i : i + 1]); }
  return V;
}
function pintarFrente(g, W, H, t, dp){ estadoMov.t = t; aplicarPoseMovimiento(); const L = { g, W, H, dp }; FrentePantalla.pintarCuerpo(L, FrentePantalla.encuadre(W, H, dp), FrenteIdeal.ahora(), false); }
window.CicloIdeal = { ciclo, pintar, frente, pintarFrente };
})();
