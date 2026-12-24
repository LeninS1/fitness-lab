/* Pantalla «Frente» de Análisis Vectorial (24 Dic 2026): mecanismo ideal y
   real vistos de frente, tabla, columnas y gráfica. El cálculo está en
   frente-ideal.js y frente-base.js. */
(function(){
"use strict";
const B = FrenteHML, I = FrenteIdeal, $ = id => document.getElementById(id), f = I.datos, G9 = 9.81;
let plano = "dos", numeros = "perfil"; // qué pantallas se ven y de cuál son los números
try { const x = PerfilAtleta.sesion.leer("plano"); if (["perfil", "frente", "dos"].includes(x)) plano = x; if (new URLSearchParams(location.search).get("plano") === "frente") plano = numeros = "frente"; } catch (e) {}
for (const id of ["frenteIdeal", "frenteReal"]) GraficasHML.pantallaClara($(id));
/* ---- Qué se ve ---- */
function ver(p, guardar){ plano = p; if (p !== "dos") numeros = p; if (guardar) PerfilAtleta.sesion.guardar("plano", p); colocar(); actualizar(); }
function colocar(){ $("paneles").dataset.plano = plano; (plano === "frente" ? $("frenteIdeal") : $("mecanismo")).parentNode.append(document.querySelector(".escenaBotones"));
  document.querySelectorAll("[data-plano-vista]").forEach(b => { const on = b.dataset.planoVista === plano; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  document.querySelectorAll("[data-numeros]").forEach(b => { const on = b.dataset.numeros === numeros; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); document.body.classList.toggle("numFrente", numeros === "frente");
  document.querySelector('[data-grafica="coord"]').textContent = numeros === "frente" ? "Ángulos" : "Cadera–rodilla"; }
document.querySelectorAll("[data-plano-vista]").forEach(b => b.addEventListener("click", () => ver(b.dataset.planoVista, true)));
document.querySelectorAll("[data-numeros]").forEach(b => b.addEventListener("click", () => { numeros = b.dataset.numeros; if (plano !== "dos") plano = numeros; colocar(); actualizar(); }));
/* ---- Dibujo ---- */
function lienzo(cv){ const r = cv.getBoundingClientRect(), dp = window.devicePixelRatio || 1, W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (W < 40 || H < 40) return null; if (cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; } const g = cv.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = "#141517"; g.fillRect(0, 0, W, H); return { g, W, H, dp }; }
const mitadBarra = P => Math.max(Math.abs(P.L.mun.z), Math.abs(P.R.mun.z), .3) + .26;
function encuadre(W, H, dp, extra){ let z = .42, y1 = .4, y0 = 0; const T = ESLABONES[3].len / 100; I.recorrer().S.forEach(q => { for (const k of B.LADOS) for (const n in q.P[k]){ const p = q.P[k][n]; if (!p || !isFinite(p.y)) continue; z = Math.max(z, Math.abs(p.z) + .08); y1 = Math.max(y1, p.y + (n === "hom" ? T * .62 : .06)); } if (conBarra()){ z = Math.max(z, mitadBarra(q.P) + .05); const n = EN[origenCarga(movimientoActual())] || "mun"; y1 = Math.max(y1, q.P.L[n].y + .26); } });
  if (extra) extra.forEach(p => { z = Math.max(z, Math.abs(p.z) + .08); y1 = Math.max(y1, p.y + .06); });
  const esc = Math.min((W - 24 * dp) / (2 * z), (H - 58 * dp - 44 * dp) / (y1 - y0)), oy = H - 44 * dp - Math.max(0, (H - 102 * dp - (y1 - y0) * esc) / 2) * .6, X = p => ({ x:W / 2 + p.z * esc, y:oy - p.y * esc }); X.esc = esc; return X; }
const tipo = () => { const m = movimientoActual(), i = m.impl || m.dibujo || ""; return i; };
const conBarra = () => !fuerzaAnulada() && !soloCuerpo() && /^(barra|barraHombro|barraCadera|barraCodo|bancaBarra|bancoAtrasBarra|barraAgarre|banco)$/.test(tipo());
const EN = { hombro:"hom", cadera:"cad", codo:"cod" };
function implemento(L, X, P){
  const { g, dp } = L, t = tipo(), li = (a, b, c, w) => { a = X(a); b = X(b); g.strokeStyle = c; g.lineWidth = w * dp; g.lineCap = "round"; g.setLineDash([]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }, ci = (p, r) => { const q = X(p); g.beginPath(); g.arc(q.x, q.y, r * X.esc, 0, 7); g.fillStyle = "rgba(199,210,224,.35)"; g.fill(); g.strokeStyle = "#90979e"; g.lineWidth = 3 * dp; g.stroke(); };
  if (/^barra(Fija|Alta)$/.test(t)){ const y = (P.L.mun.y + P.R.mun.y) / 2, z = Math.max(Math.abs(P.L.mun.z), Math.abs(P.R.mun.z)) + .22; li({ z:-z, y }, { z, y }, "#c9cdd1", 6); return; }
  if (t === "paralelas" || t === "bancoManos") for (const k of B.LADOS) li(P[k].mun, { z:P[k].mun.z, y:0 }, "rgba(199,210,224,.7)", 5);
  if (/^anillas/.test(t)) for (const k of B.LADOS) ci(P[k].mun, .1);
  if (fuerzaAnulada() || soloCuerpo()) return;
  if (conBarra()){ const n = EN[origenCarga(movimientoActual())] || "mun", y = (P.L[n].y + P.R[n].y) / 2, z = mitadBarra(P); li({ z:-z, y }, { z, y }, "#c9cdd1", 4); for (const s of [-1, 1]) li({ z:s * (z - .07), y:y - .225 }, { z:s * (z - .07), y:y + .225 }, "#90979e", 9); return; }
  const una = I.una(estadoMov.nombre), manos = una ? [una] : B.LADOS, centro = { z:(P.L.mun.z + P.R.mun.z) / 2, y:(P.L.mun.y + P.R.mun.y) / 2 };
  if (/^(mancuerna|kbLado|bancaMancuerna)$/.test(t) || una && /^kb/.test(t)) manos.forEach(k => ci(P[k].mun, .075)); else if (/^kb/.test(t)) ci({ z:centro.z, y:centro.y - .08 }, .11); else if (/balon/i.test(t)) ci(centro, .17); else if (t === "saco") li({ z:-.33, y:P.L.hom.y - .12 }, { z:.33, y:P.L.hom.y - .12 }, "#90979e", 22);
}
const letra = (g, dp, peso, t) => { g.font = peso + " " + t * dp + "px Inter,sans-serif"; };
function rotulo(L, t, x, y, c, al){ const { g, dp } = L; letra(g, dp, 600, 11); g.textAlign = al || "left"; g.lineJoin = "round"; g.lineWidth = 3 * dp; g.strokeStyle = "#141517"; g.strokeText(t, x, y); g.fillStyle = c || "#dcdfe2"; g.fillText(t, x, y); }
function flecha(L, a, b, c){ const { g, dp } = L, an = Math.atan2(b.y - a.y, b.x - a.x), k = 9 * dp; g.strokeStyle = g.fillStyle = c; g.lineWidth = 3 * dp; g.setLineDash([]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x - Math.cos(an) * k * .8, b.y - Math.sin(an) * k * .8); g.stroke(); g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x - k * Math.cos(an - .45), b.y - k * Math.sin(an - .45)); g.lineTo(b.x - k * Math.cos(an + .45), b.y - k * Math.sin(an + .45)); g.closePath(); g.fill(); }
function piso(L, X){ const { g, W, dp } = L, y = X({ z:0, y:0 }).y; g.strokeStyle = "#8b98a9"; g.lineWidth = 1.5 * dp; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.strokeStyle = "rgba(139,152,169,.12)"; g.lineWidth = dp; for (let z = Math.ceil(-W / 2 / X.esc / .25) * .25; z < W / 2 / X.esc; z += .25){ const x = X({ z, y:0 }).x; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y); g.stroke(); } for (let v = .25; X({ z:0, y:v }).y > 0; v += .25){ const q = X({ z:0, y:v }).y; g.beginPath(); g.moveTo(0, q); g.lineTo(W, q); g.stroke(); } return y; }
function pintarCuerpo(L, X, q, real){
  const { g, dp, H } = L, y0 = piso(L, X), P = q.P; if (!real) implemento(L, X, P);
  B.cuerpo(g, X, P, dp, { tronco:ESLABONES[3].len / 100, pie:ESLABONES[0].color });
  const puestos = []; if (!real && H > 300 * dp) for (const [n, t] of [["hom", "hombro"], ["cod", "codo"], ["rod", "rodilla"], ["cad", "cadera"], ["tob", "tobillo"]]) if (P.L[n]){ const u = X(P.L[n]); if (puestos.some(v => Math.abs(v.x - u.x) < 50 * dp && Math.abs(v.y - u.y) < 13 * dp)) continue; puestos.push(u); rotulo(L, t, Math.min(u.x + 9 * dp, L.W - 44 * dp), u.y - 6 * dp); }
  const F = q.F, r = F && F.reparto; if (F){ if (cmVisible){ const c = X(F.cm); g.strokeStyle = "#22c55e"; g.lineWidth = 1.4 * dp; g.setLineDash([4 * dp, 4 * dp]); g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(c.x, y0); g.stroke(); g.setLineDash([]); GraficasHML.simboloCM(g, c.x, c.y, 8 * dp, "#fff"); }
    if (r !== null && r !== undefined && F.R) for (const k of B.LADOS){ const enMano = F.R.mano.L + F.R.mano.R > F.R.pie.L + F.R.pie.R, w = enMano ? F.R.mano[k] : F.R.pie[k], c = enMano ? P[k].mun : B.centroPie(P[k]); if (!(w > .01) || !c) continue; const u = X(c), l = (18 + 40 * w) * dp; if (enMano) flecha(L, { x:u.x, y:u.y }, { x:u.x, y:u.y - l }, "#1aa6b7"); else flecha(L, { x:u.x, y:y0 + 24 * dp }, { x:u.x, y:y0 + 3 * dp }, "#1aa6b7"); rotulo(L, Math.round(w * 100) + " %", u.x, enMano ? u.y - l - 5 * dp : y0 + 38 * dp, "#1aa6b7", "center"); } }
  if (!real && !soloCuerpo() && !fuerzaAnulada() && estado.modo === "peso" && estado.F > 0 && !movimientoActual().dirF){ const n = EN[origenCarga(movimientoActual())] || "mun", una = I.una(estadoMov.nombre), junta = !una && n === "mun" && Math.abs(P.L.mun.z - P.R.mun.z) < .2, uno = una || junta, en = junta ? [B.medio(P.L.mun, P.R.mun)] : (una ? [una] : B.LADOS).map(k => P[k][n]); for (const p of en){ const u = X(p); flecha(L, u, { x:u.x, y:u.y + 46 * dp }, "#ff2222"); } const u = X(en[en.length - 1]); if (uno) rotulo(L, fmt1(estado.F) + " kg", Math.min(u.x + 8 * dp, L.W - 88 * dp), u.y + 44 * dp, "#ff6b6b"); else rotulo(L, fmt1(estado.F / 2) + " kg por lado", Math.max(u.x + 4 * dp, 92 * dp), u.y + 62 * dp, "#ff6b6b", "right"); }
  letra(g, dp, 600, 10.5); g.fillStyle = "#cfd3d7"; g.textAlign = "left"; g.fillText("Derecha", 8 * dp, H - 7 * dp); g.textAlign = "right"; g.fillText("Izquierda", L.W - 8 * dp, H - 7 * dp);
}
function dibujar(){
  if (plano === "perfil") return; const L = lienzo($("frenteIdeal")); if (L){ const X = encuadre(L.W, L.H, L.dp); pintarCuerpo(L, X, I.ahora(), false); }
  const w = I.postura(estadoMov.nombre); $("rotuloFrente").textContent = "pies a " + Math.round(w.pies * 100) + " cm, punta " + Math.round(w.punta) + "°, manos a " + Math.round(w.manos * 100) + " cm"; if (window.FrenteReal) FrenteReal.dibujar();
}
/* ---- Tabla de frente ---- */
const FILAS = [["hombros", "Hombros, inclinación", "tronco"], ["tronco", "Tronco, inclinación", "tronco"], ["pelvis", "Pelvis, inclinación", "tronco"], ["hombro", "Brazo, apertura", "brazo", "hombro"], ["codo", "Antebrazo, apertura", "antebrazo", "codo"], ["cadera", "Cadera, apertura", "femur", "cadera"], ["rodilla", "Rodilla, + adentro", "tibia", "rodilla"]];
const caja = (v, u) => { const s = v === null || v === undefined; return '<span class="valBox' + (s ? " sinValor" : "") + '">' + (s ? "—" : v) + "</span>"; }, ent = v => v === null || v === undefined || !isFinite(v) ? null : String(Math.round(v) || 0).replace("-", "−");
$("tablaFrenteCuerpo").innerHTML = FILAS.map(([k, t, c]) => '<tr data-fila="' + k + '"><td><span class="punto" style="background:' + GraficasHML.sobreClaro(GraficasHML.COLOR[c]) + '"></span>' + t + "</td>" + "<td></td>".repeat(5) + "</tr>").join("");
function tabla(q){
  for (const [k, , , art] of FILAS){ const tr = $("tablaFrenteCuerpo").querySelector('[data-fila="' + k + '"]'), td = tr.children; let v; if (art){ const a = q.a.L[art], b = q.a.R[art], M = q.F && !q.F.sinMasa, ml = M ? q.F.L[art] : null, mr = M ? q.F.R_[art] : null; v = [ent(a), ent(b), a === null || b === null ? null : ent(a - b), ent(ml), ent(mr)]; tr.title = art === "cadera" && M ? "Momento: − lo sostienen los abductores, + los aductores" : art === "rodilla" ? "Ángulo: + rodilla hacia adentro (valgo). Momento: − empuja a varo, + a valgo" : ""; }
    else v = [ent(q.a[k]), null, null, null, null]; v.forEach((x, i) => { const h = !art && i ? "" : caja(x); if (td[i + 1].innerHTML !== h) td[i + 1].innerHTML = h; }); }
  const r = q.F && q.F.reparto; $("frenteResumen").innerHTML = "<span>Peso en cada lado <b>" + (r === null || r === undefined ? "—" : "izq " + Math.round(r * 100) + " % · der " + Math.round(100 - r * 100) + " %") + "</b></span><span>Rodillas entre tobillos <b>" + (q.a.kasr === null ? "—" : q.a.kasr.toFixed(2)) + "</b></span>";
  const M = q.F && !q.F.sinMasa; $("frenteNota").textContent = M ? "Momento de cadera: − lo sostienen los abductores, + los aductores. El empuje de lado del piso no se ve en video: se toma el que menos carga la pierna." : q.F && q.F.sinMasa ? "Sin momentos: falta el peso del cuerpo." : I.motivo() + ".";
}
/* ---- Columnas de frente ---- */
const zona = $("colsFrente"), candado = () => longitudesBloqueadas() ? "Medidas del atleta. Presiona «Simulación abierta» para moverlas." : "", C = GraficasHML.sobreClaro, K = GraficasHML.COLOR;
const mueve = k => v => { const n = estadoMov.nombre; f.puesto[n] = Object.assign({}, f.puesto[n], { [k]:v }); }, cm = k => () => { const w = I.postura(estadoMov.nombre); return k === "punta" ? w.punta : w[k] * 100; }, cb = k => () => { const w = I.postura(estadoMov.nombre).base; return k === "punta" ? w.punta : w[k] * 100; };
const COLS = [["caderas", "Caderas", 12, 24, .5, K.femur, () => I.ancho("caderas") * 100, v => { f.caderas = v; }, () => I.cuerpoBase().caderas, candado, "Distancia entre centros de cadera en cm"], ["hombros", "Hombros", 26, 50, .5, K.tronco, () => I.ancho("hombros") * 100, v => { f.hombros = v; }, () => I.cuerpoBase().hombros, candado, "Distancia entre centros de hombro en cm"],
  ["pies", "Pies", 0, 120, 1, K.pie, cm("pies"), v => mueve("pies")(v / 100), cb("pies"), null, "Separación entre tobillos en cm"], ["punta", "Punta °", 0, 50, 1, K.pie, cm("punta"), mueve("punta"), cb("punta"), null, "Punta del pie hacia afuera en grados"], ["manos", "Manos", 0, 120, 1, K.antebrazo, cm("manos"), v => mueve("manos")(v / 100), cb("manos"), null, "Separación entre manos en cm"],
  ["masaF", "Cuerpo kg", 30, 200, 1, "#51606f", () => estado.masaKg > 0 ? estado.masaKg : null, v => { estado.masaKg = v; if (!estado.sexo) estado.sexo = "hombre"; }, () => estado.masaBase, candado, "Masa del cuerpo en kg"]];
COLS.forEach(([k, nombre, min, max, paso, color, leer, poner, base, bloqueo, aria]) => { const n = VariablesHML.columna({ nombre, aria, color:C(color), min, max, paso, leer, poner, base, bloqueo }); n.insertAdjacentHTML("beforeend", '<input type="number" step="' + paso + '" data-frente="' + k + '" aria-label="' + aria + '">'); zona.append(n); });
zona.addEventListener("input", ev => { const c = COLS.find(q => q[0] === ev.target.dataset.frente), v = parseFloat(ev.target.value); if (!c || c[9] && c[9]() || !isFinite(v) || v < 0) return; c[7](v); actualizar(); });
const movido = () => f.caderas !== null || f.hombros !== null || !!f.puesto[estadoMov.nombre];
$("medidasBase").addEventListener("click", () => { f.caderas = f.hombros = null; delete f.puesto[estadoMov.nombre]; actualizar(); });
/* ---- Gráfica ---- */
function grafica(cv, vista){
  const S = I.recorrer().S, x = S.map(q => q.t * 100), o = { x0:0, x1:100, cursor:estadoMov.t * 100, fx:v => v + "%", ejeX:"Ciclo del movimiento" }, C4 = [["cadera", "Cadera"], ["rodilla", "Rodilla"], ["hombro", "Hombro"], ["codo", "Codo"]], simetrico = S.every(q => ["cadera", "rodilla"].every(a => Math.abs((q.a.L[a] || 0) - (q.a.R[a] || 0)) < 1) && (!q.F || q.F.reparto === null || Math.abs(q.F.reparto - .5) < .02));
  const series = val => (simetrico ? C4.map(([a, n]) => ({ nombre:n, c:K[a], x, y:S.map(q => val(q, "L", a)) })) : [["cadera", "L", "Cad. izq", K.cadera], ["cadera", "R", "Cad. der", "#dfb765"], ["rodilla", "L", "Rod. izq", K.rodilla], ["rodilla", "R", "Rod. der", "#e98a97"]].map(([a, k, n, c]) => ({ nombre:n, c, x, y:S.map(q => val(q, k, a)) })));
  if (vista === "coord") return GraficasHML.dibujar(cv, { ...o, titulo:"Aperturas de frente" + (simetrico ? ", cada lado" : ""), unidad:"grados", series:series((q, k, a) => q.a[k][a]) });
  if (!S.some(q => q.F && !q.F.sinMasa)) return GraficasHML.dibujar(cv, { titulo:"Momento de frente", unidad:"N·m", mensaje:I.motivo() });
  GraficasHML.dibujar(cv, { ...o, titulo:"Momento de frente" + (simetrico ? ", por lado" : ""), unidad:"N·m", series:series((q, k, a) => q.F && !q.F.sinMasa ? q.F[k === "L" ? "L" : "R_"][a] : null) });
}
function sincronizar(){
  if (window.FrenteReal) FrenteReal.sincronizar(); if (numeros === "frente") tabla(I.ahora()); COLS.forEach(c => { const n = zona.querySelector('[data-frente="' + c[0] + '"]'), v = c[6](); if (document.activeElement !== n) n.value = v === null ? "" : Math.round(v * 10) / 10; n.readOnly = !!(c[9] && c[9]()); });
  if (movido()) $("medidasBase").disabled = !!candado() && f.caderas === null && !f.puesto[estadoMov.nombre];
}
colocar();
window.FrentePantalla = { dibujar, sincronizar, grafica, ver, encuadre, lienzo, pintarCuerpo, rotulo, numeros:() => numeros, plano:() => plano };
})();
