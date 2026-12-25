/* Técnica real de frente (24 Dic 2026): el video que se analizó en el Panel
   con «Vista: de frente», contra la ideal en el mismo instante. Aquí solo se
   compara: repeticiones, peso por lado, diferencias entre lados y cambios en la
   serie los mide y los dice el Panel. */
(function(){
"use strict";
const B = FrenteHML, I = FrenteIdeal, V = FrentePantalla, $ = id => document.getElementById(id), ORDEN = ["hom", "cod", "mun", "cad", "rod", "tob", "talon", "punta"];
let D = null, reps = [], sel = 0, tM = .5, listoPara = "", cache = null;
const quien = () => { const p = PerfilAtleta.sesion.leer("perfil"); return p ? p.clave : null; };
const alterna = () => { const m = movimientoActual(); return m.resolver === "guion" && !!MotorHML.listo(estadoMov.nombre).gui.alterna; };
/* Coloca el cuerpo en el mismo piso (o barra) que la ideal y centrado. */
function poner(d){
  const P = d.P.map(f => { const o = { L:{}, R:{} }; B.LADOS.forEach((k, i) => ORDEN.forEach((n, j) => { const z = f[(i * 8 + j) * 2], y = f[(i * 8 + j) * 2 + 1]; o[k][n] = z === null || y === null ? null : { z:z / 100, y:y / 100 }; })); return o; });
  D = { ...d, P, manos:d.soporte === "manos" }; const q = B.cuantil, piso = q(P.flatMap(p => B.LADOS.flatMap(k => ["talon", "punta"].map(n => p[k][n] && p[k][n].y))), .04);
  D.dy = D.manos ? null : piso === null ? 0 : -piso; D.manosY = q(P.map(p => { const m = B.medio(p.L.mun, p.R.mun); return m && m.y; }), .5); D.cz = q(P.map(p => { const m = D.manos ? B.medio(p.L.mun, p.R.mun) : B.medio(p.L.tob, p.R.tob); return m && m.z; }), .5) || 0; listoPara = ""; cache = null; }
const mover = p => { const S = I.recorrer().S[0].P, dy = D.dy !== null ? D.dy : (S.L.mun.y + S.R.mun.y) / 2 - (D.manosY || 0), o = { L:{}, R:{} }; for (const k of B.LADOS) for (const n of ORDEN) o[k][n] = p[k][n] ? { z:p[k][n].z - D.cz, y:p[k][n].y + dy } : null; return o; };
const largos = () => { const l = D.L; return { femur:l.femur / 100, tibia:l.tibia / 100, brazo:l.brazo / 100, ante:l.ante / 100 }; };
/* Un video de frente solo se compara con el movimiento que se declaró en el Panel. */
const hayVideo = () => !!D && (!D.mov || D.mov === estadoMov.nombre);
/* Las repeticiones y las fuerzas del video vienen contadas y calculadas del Panel. */
function preparar(){ const k = estadoMov.nombre + TecnicaIdeal.clave() + JSON.stringify(I.datos); if (listoPara === k) return; listoPara = k; cache = null; const ideal = B.repeticiones(I.recorrer().S.map(q => q.P), alterna()); tM = ideal && ideal.clave > 0 ? Math.max(.1, Math.min(.9, ideal.clave / 40)) : .5;
  reps = Array.isArray(D.reps) ? D.reps : []; if (!reps.length){ const n = D.P.length - 1; reps = [{ a:0, m:Math.round(n * tM), b:n, clip:true }]; } sel = Math.min(sel, reps.length - 1);
  $("frenteRep").innerHTML = reps.map((q, i) => '<option value="' + i + '">' + (q.clip ? "Video completo" : (i + 1) + " de " + reps.length + " · " + D.ts[q.a].toFixed(1) + "–" + D.ts[q.b].toFixed(1) + " s") + "</option>").join(""); $("frenteRep").value = sel; }
const cuadro = (t, q) => { const x = t <= tM ? q.a + (q.m - q.a) * t / tM : q.m + (q.b - q.m) * (t - tM) / (1 - tM); return Math.max(0, Math.min(D.P.length - 1, Math.round(x))); };
function medida(t, q){ const i = cuadro(t, q), P = mover(D.P[i]), f = D.F && D.F[i], F = f ? { cm:mover({ L:{ cad:{ z:f[0] / 100, y:f[1] / 100 } }, R:{} }).L.cad, R:{ pie:{ L:f[2], R:f[3] }, mano:{ L:f[4], R:f[5] } }, reparto:f[6] } : null; return { P, a:B.angulos(P, largos()), F }; }
function dibujar(){ const hay = hayVideo(); if (!hay) $("rotuloFrenteReal").textContent = ""; $("frenteVacio").hidden = hay; if (!hay || V.plano() === "perfil") return; const L = V.lienzo($("frenteReal")); if (!L) return; preparar(); const q = medida(estadoMov.t, reps[sel]), X = V.encuadre(L.W, L.H, L.dp, B.LADOS.flatMap(k => ORDEN.map(n => q.P[k][n]).filter(Boolean)));
  B.cuerpo(L.g, X, I.ahora().P, L.dp, { color:"rgba(255,255,255,.35)", grueso:3 }); V.pintarCuerpo(L, X, q, true);
  const a = I.ahora().a, puestos = []; for (const k of B.LADOS) for (const [n, art] of [["rod", "rodilla"], ["cad", "cadera"], ["cod", "hombro"]]){ const d = q.a[k][art] === null || a[k][art] === null ? null : Math.round(q.a[k][art] - a[k][art]); if (d === null || Math.abs(d) < B.AVISO || !q.P[k][n]) continue; const u = X(q.P[k][n]); while (puestos.some(p => Math.abs(p.x - u.x) < 40 * L.dp && Math.abs(p.y - u.y) < 13 * L.dp)) u.y += 14 * L.dp; puestos.push({ x:u.x, y:u.y }); V.rotulo(L, (d > 0 ? "+" : "−") + Math.abs(d) + "°", u.x + (k === "L" ? 9 : -9) * L.dp, u.y + 4 * L.dp, "#f5c518", k === "L" ? "left" : "right"); }
  $("rotuloFrenteReal").textContent = (reps[sel].clip ? "Video completo" : "Rep " + (sel + 1)) + " · " + D.ts[cuadro(estadoMov.t, reps[sel])].toFixed(2) + " s" + (D.espalda ? " · grabado de espaldas" : ""); }
const ART = [["hombro", "brazo"], ["codo", "antebrazo"], ["cadera", "cadera"], ["rodilla", "rodilla"]], r0 = v => v === null || v === undefined ? "—" : String(Math.round(v) || 0).replace("-", "−"), sg = v => v === null ? "—" : (v = Math.round(v) || 0, (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v)), res = (x, y) => x === null || y === null ? null : x - y;
/* En el punto clave de cada repetición, contra la ideal. */
function contraste(){ preparar(); return cache || (cache = { ideal:I.recorrer().S[Math.round(tM * 40)], reps:reps.map(q => medida(tM, q)) }); }
/* Un ángulo del video en las 41 fases de la ideal, para la gráfica. */
function curva(art){ if (!hayVideo() || $("paneles").classList.contains("solo")) return null; preparar(); const o = { L:[], R:[] }; for (let i = 0; i <= 40; i++){ const a = medida(i / 40, reps[sel]).a; o.L.push(a.L[art]); o.R.push(a.R[art]); } return o; }
function sincronizar(){ if (D && D.clave && D.clave !== quien()) D = null; const ver = hayVideo() && !$("paneles").classList.contains("solo") && V.plano() !== "perfil"; $("cmpFrente").hidden = !ver; $("frenteVacio").hidden = hayVideo(); if (!ver) return; preparar(); const a = I.ahora().a, q = medida(estadoMov.t, reps[sel]), b = q.a, fila = (n, v, c) => '<tr class="' + (c || "") + '"><td>' + n + "</td>" + v.map(x => "<td>" + x + "</td>").join("") + "</tr>", de = (o, k) => ART.map(([x]) => o[k][x]);
  $("cmpFrenteCuerpo").innerHTML = fila("Ideal", [...de(a, "L").map(r0), r0(a.tronco), r0(a.pelvis)]) + fila("Real izq.", [...de(b, "L").map(r0), r0(b.tronco), r0(b.pelvis)]) + fila("Real der.", [...de(b, "R").map(r0), "", ""]) + fila("Dif. izq.", [...ART.map(([x]) => sg(res(b.L[x], a.L[x]))), sg(res(b.tronco, a.tronco)), sg(res(b.pelvis, a.pelvis))], "dif") + fila("Dif. der.", [...ART.map(([x]) => sg(res(b.R[x], a.R[x]))), "", ""], "dif");
  const cm = x => x === null ? "—" : Math.round(x * 100) + " cm", par = (id, r, i, f, t) => { $(id).textContent = r === null ? "—" : f(r); $(id + "Txt").textContent = t + (i === null ? "" : ", ideal " + f(i)); };
  par("frKasr", b.kasr, a.kasr, x => x.toFixed(2), "Rodillas entre tobillos"); par("frPies", b.pies, a.pies, cm, "Entre pies"); par("frManos", b.manos, a.manos, cm, "Entre manos");
  $("cmpFrenteNota").textContent = "En amarillo, lo que se aparta 8° o más. Menos que eso cabe en el error de un video."; }
const prom = x => { const v = x.filter(q => q !== null && q !== undefined && isFinite(q)); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
function texto(){ if (!hayVideo()) return null; const c = contraste(), n = c.reps.length, L = ["Contraste de frente con la técnica ideal · " + movimientoActual().nombre.split(" · ")[0] + " · " + (reps[0].clip ? "video completo" : n + (n === 1 ? " repetición" : " repeticiones")) + "."], A = c.ideal.a, nom = { hombro:"brazo", codo:"antebrazo", cadera:"cadera", rodilla:"rodilla" };
  const k = prom(c.reps.map(r => r.a.kasr)); if (k !== null && A.kasr !== null) L.push("Rodillas entre tobillos: " + k.toFixed(2) + "; en la ideal, " + A.kasr.toFixed(2) + (k < A.kasr - .15 ? ". Las rodillas se meten." : k > A.kasr + .2 ? ". Las rodillas se abren de más." : "."));
  const p = prom(c.reps.map(r => r.a.pies)), pi = A.pies, m = prom(c.reps.map(r => r.a.manos)), mi = A.manos; if (p !== null && pi !== null && Math.abs(p - pi) > .06) L.push("Pies a " + Math.round(p * 100) + " cm; la ideal usa " + Math.round(pi * 100) + "."); if (m !== null && mi !== null && Math.abs(m - mi) > .08) L.push("Manos a " + Math.round(m * 100) + " cm; la ideal usa " + Math.round(mi * 100) + ".");
  const d = []; for (const [x] of ART) for (const s of B.LADOS){ const v = c.reps.map(r => res(r.a[s][x], A[s][x])).filter(q => q !== null), q = prom(v); if (q !== null && Math.abs(q) >= B.AVISO && Math.min(...v) * Math.max(...v) > 0) d.push([Math.abs(q), "· " + nom[x] + " " + B.NOMBRE[s] + ": " + Math.round(Math.abs(q)) + "° más hacia " + (x === "rodilla" ? (q > 0 ? "adentro" : "afuera") : q > 0 ? "afuera" : "adentro") + "."]); }
  for (const [x, t] of [["tronco", "tronco"], ["pelvis", "pelvis"]]){ const v = c.reps.map(r => res(r.a[x], A[x])).filter(q => q !== null), q = prom(v); if (q !== null && Math.abs(q) >= (x === "pelvis" ? 5 : B.AVISO) && Math.min(...v) * Math.max(...v) > 0) d.push([Math.abs(q), "· " + t + ": " + Math.round(Math.abs(q)) + "° de inclinación" + (x === "tronco" ? " hacia su " + (q > 0 ? "izquierda" : "derecha") : ", más alta la " + (q > 0 ? "izquierda" : "derecha")) + "."]); }
  d.sort((a, b) => b[0] - a[0]); L.push(d.length ? "Qué corregir (se repite en todas):" : "Nada se aparta de la ideal más que el error del video."); d.slice(0, 5).forEach(q => L.push(q[1])); L.push("Medido en 2D: la rodilla tiene unos 4° de error entre sesiones; lo que gira hacia la cámara no se ve."); return L.join("\n"); }
$("frenteRep").addEventListener("change", () => { sel = +$("frenteRep").value; actualizar(); });
$("frenteQuitar").addEventListener("click", () => { D = null; PerfilAtleta.sesion.borrar("videoFrente"); actualizar(); });
$("frenteEnviar").addEventListener("click", () => { const b = $("frenteEnviar"), t = texto(); b.textContent = t && D.id && EnlaceHML.enviar({ tipo:"contraste", id:D.id, texto:t }) ? "Enviado: míralo en «Ver veredicto»" : "No se pudo enviar"; setTimeout(() => { b.textContent = "Enviar contraste al Panel"; }, 3500); });
window.FrenteReal = { curva, dibujar, sincronizar, texto, contraste, poner, estado:() => ({ hay:!!D, reps, tM }) };
/* Llegada desde el Panel. */
const pide = new URLSearchParams(location.search), d = pide.get("ideal") === null ? PerfilAtleta.sesion.leer("videoFrente") : null;
if (d && Array.isArray(d.P) && d.P.length > 12 && Array.isArray(d.P[0]) && d.P[0].length === 32 && (d.clave === null || d.clave === quien())){
  poner(d); const llega = pide.get("real") === "frente";
  if (llega){ if (d.mov && MOVIMIENTOS[d.mov] && d.mov !== estadoMov.nombre){ estado.conPeso[d.mov] = d.cargaKg > 0; elegirMovimiento(d.mov); }
    if (d.cargaKg > 0 && !soloCuerpo()){ estado.modo = "peso"; estado.F = d.cargaKg; } if (!d.clave && d.masa > 0 && !(estado.masaKg > 0)){ estado.masaKg = d.masa; estado.sexo = d.sexo || estado.sexo; }
    preparar(); estadoMov.t = tM; aplicarPoseMovimiento(); document.querySelector('[data-vista="ambas"]').click(); V.ver("frente"); } else actualizar(); }
})();
