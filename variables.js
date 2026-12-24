/* Variables del mecanismo (24 Dic 2026, idea de Lenin): cada medida y la
   fuerza son una columna que se sube o baja con el mouse, y el mecanismo
   responde mientras se arrastra. El número de abajo también se escribe.

   Escala de la fuerza: la columna va siempre de 0 a 10 y la escala dice
   cuánto vale cada unidad. El 5 son 5 N en 1:1, 50 N en 1:10, 500 N en
   1:100 y 5000 N en 1:1000.

   También el 1RM estimado con peso y repeticiones, el % que representa F y,
   donde hay tabla publicada, la velocidad de subida que le toca. */
(function(){
"use strict";
const $ = id => document.getElementById(id);
/* Extremos de cada columna: los mismos que acepta el perfil (decisión HML). */
const R = PerfilAtleta.RANGO, LARGO = ["L0", "L1", "L2", "L3", "L4", "L5"].map(k => R[k]), MANO = [0, 20], MASA = R.masaKg, ESCALAS = [1, 10, 100, 1000];
let escala = 100, activa = null, pedido = 0;
const pintar = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; actualizar(); }); };
const redondo = (v, p) => +(Math.round(v / p) * p).toFixed(3);
const columnas = [];
/* o: nombre, color, min, max, paso, leer() → número o null, poner(v),
   base() → marca de la medida inicial, bloqueo() → motivo o "" */
function columna(o){
  const n = document.createElement("div"); n.className = "colv"; n.style.setProperty("--c", o.color); if (o.id) n.id = o.id;
  n.innerHTML = '<span class="colNombre">' + o.nombre + '</span><div class="colRiel" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + (o.aria || o.nombre) +
    '" aria-valuemin="' + o.min + '" aria-valuemax="' + o.max + '"><i class="colLleno"></i><i class="colMarca" hidden></i><i class="colTope"></i></div>' +
    '<span class="colMax">' + (o.rMax || o.max) + '</span><span class="colMin">' + (o.rMin || o.min) + '</span>';
  const riel = n.querySelector(".colRiel"), lleno = n.querySelector(".colLleno"), marca = n.querySelector(".colMarca"), tope = n.querySelector(".colTope");
  const parte = v => Math.max(0, Math.min(1, (v - o.min) / (o.max - o.min)));
  const mover = v => { if (o.bloqueo && o.bloqueo()) return; o.poner(Math.max(o.min, Math.min(o.max, redondo(v, o.paso)))); pintar(); };
  let desfase = 0;
  const valorEn = ev => { const r = riel.getBoundingClientRect(); return o.min + (r.bottom - ev.clientY - desfase) / r.height * (o.max - o.min); };
  riel.addEventListener("pointerdown", ev => { if (ev.button || (o.bloqueo && o.bloqueo())) return;
    const r = riel.getBoundingClientRect(), v = o.leer(), y = r.bottom - parte(v === null ? Math.max(0, o.min) : v) * r.height;
    desfase = Math.abs(ev.clientY - y) < 9 ? y - ev.clientY : 0; // si se toma del tope, no brinca
    riel.setPointerCapture(ev.pointerId); activa = riel; riel.focus({ preventScroll:true }); ev.preventDefault(); if (!desfase) mover(valorEn(ev)); });
  riel.addEventListener("pointermove", ev => { if (activa === riel) mover(valorEn(ev)); });
  for (const e of ["pointerup", "pointercancel", "lostpointercapture"]) riel.addEventListener(e, () => { activa = null; });
  riel.addEventListener("keydown", ev => { const v = o.leer() === null ? Math.max(0, o.min) : o.leer(), d = { ArrowUp:1, ArrowRight:1, ArrowDown:-1, ArrowLeft:-1, PageUp:10, PageDown:-10 }[ev.key];
    if (d) mover(v + d * o.paso); else if (ev.key === "Home") mover(o.min); else if (ev.key === "End") mover(o.max); else return; ev.preventDefault(); });
  columnas.push(() => { const v = o.leer(), cero = parte(Math.max(0, o.min)), p = v === null ? cero : parte(v), b = o.base ? o.base() : null, motivo = o.bloqueo ? o.bloqueo() : "";
    lleno.style.bottom = Math.min(p, cero) * 100 + "%"; lleno.style.height = Math.abs(p - cero) * 100 + "%"; tope.style.bottom = p * 100 + "%";
    marca.hidden = b === null || b === undefined; if (!marca.hidden) marca.style.bottom = parte(b) * 100 + "%";
    n.classList.toggle("sinValor", v === null); n.classList.toggle("bloqueada", !!motivo); riel.title = motivo; riel.setAttribute("aria-disabled", motivo ? "true" : "false");
    riel.setAttribute("aria-valuenow", v === null ? o.min : v); riel.setAttribute("aria-valuetext", v === null ? "sin dato" : String(+v.toFixed(2))); });
  return n;
}
const campo = (atributos, etiqueta) => '<input type="number" ' + atributos + ' aria-label="' + etiqueta + '">';
const candado = () => longitudesBloqueadas() ? "Medidas del atleta. Presiona «Simulación abierta» para moverlas." : "";
/* ---- Medidas del cuerpo ---- */
const zona = $("colsCuerpo");
ESLABONES.forEach((e, i) => { const n = columna({ nombre:e.nombre, aria:"Longitud " + e.nombre + " en cm", color:GraficasHML.sobreClaro(e.color), min:LARGO[i][0], max:LARGO[i][1], paso:.5,
    leer:() => e.len, poner:v => { e.len = v; }, base:() => estado.largosBase[i], bloqueo:candado });
  n.insertAdjacentHTML("beforeend", campo('min="1" step="0.5" data-len="' + i + '"', "Longitud " + e.id + (i === 5 ? " codo a muñeca" : "") + " en cm")); zona.append(n); });
function ponerMano(v){ if (!(v > 0)){ estado.mano.lenCm = null; return; }
  if (!manoDeclarada()){ estado.mano.phi = ESLABONES[5].phi; estado.mano.offset = 0; } // al declarar, mano alineada al antebrazo
  estado.mano.lenCm = v; }
{ const n = columna({ nombre:"Mano", aria:"Longitud de muñeca a agarre en cm", color:"#6b7d90", min:MANO[0], max:MANO[1], paso:.5, leer:() => manoDeclarada() ? estado.mano.lenCm : null, poner:ponerMano });
  n.insertAdjacentHTML("beforeend", campo('min="0" step="0.5" data-len6="1" placeholder="—"', "Longitud L6 muñeca a agarre en cm")); zona.append(n); }
function ponerMasa(v){ estado.masaKg = v > 0 ? v : null; if (estado.masaKg && !estado.sexo) estado.sexo = "hombre"; }
{ const n = columna({ nombre:"Cuerpo kg", aria:"Masa del cuerpo en kg", color:"#51606f", min:MASA[0], max:MASA[1], paso:1, leer:() => estado.masaKg > 0 ? estado.masaKg : null, poner:ponerMasa, base:() => estado.masaBase, bloqueo:candado });
  n.classList.add("colMasa"); n.insertAdjacentHTML("beforeend", campo('min="0" step="1" id="masaSim" placeholder="kg"', "Masa del cuerpo en kg")); zona.append(n); }
zona.addEventListener("input", ev => { const t = ev.target, v = parseFloat(t.value);
  if (t.dataset.len !== undefined){ if (longitudesBloqueadas()) t.value = ESLABONES[+t.dataset.len].len; else if (v > 0) ESLABONES[+t.dataset.len].len = v; }
  else if (t.dataset.len6 !== undefined) ponerMano(v);
  else if (t.id === "masaSim"){ if (longitudesBloqueadas()) t.value = estado.masaKg || ""; else ponerMasa(v); }
  actualizar(); });
zona.addEventListener("change", () => actualizar());
$("medidasBase").addEventListener("click", () => { ESLABONES.forEach((e, i) => { e.len = estado.largosBase[i]; }); estado.mano.lenCm = null; estado.masaKg = estado.masaBase; actualizar(); });
/* ---- Fuerza ---- */
const sinFuerza = () => fuerzaAnulada() ? "Este patrón se muestra sin fuerza." : !soloCuerpo() ? "" : MAQUINA_BW.includes(movimientoActual().impl) ? "La resistencia de esta máquina todavía no se calcula."
  : admiteBW() ? "Con el peso del cuerpo. Presiona W para agregar peso externo."
  : "Con el peso del cuerpo. Para agregar peso, elige goblet, front o back squat.", N = v => +v.toFixed(3);
/* En BW se ve, atenuado, el peso que quedó puesto en W. */
const fuerzaVista = () => soloCuerpo() && admiteBW() ? (estado.cajas[estadoMov.nombre] || { F:null }).F : estado.F;
const rieles = $("colsFuerza");
rieles.append(
  columna({ id:"colF", nombre:"F", aria:"Fuerza, de 0 a 10 por la escala", color:"#d92d20", min:0, max:10, paso:.1, leer:() => fuerzaVista() === null ? null : fuerzaVista() * G / escala, poner:v => { estado.F = v * escala / G; }, bloqueo:sinFuerza }),
  columna({ id:"colFx", nombre:"Fx", aria:"Fuerza horizontal por la escala", color:"#d92d20", min:-10, max:10, rMin:"−10", paso:.1, leer:() => estado.Fx / escala, poner:v => { estado.Fx = N(v * escala); }, bloqueo:sinFuerza }),
  columna({ id:"colFy", nombre:"Fy", aria:"Fuerza vertical por la escala", color:"#d92d20", min:-10, max:10, rMin:"−10", paso:.1, leer:() => estado.Fy / escala, poner:v => { estado.Fy = N(v * escala); }, bloqueo:sinFuerza }));
$("escalaF").innerHTML = ESCALAS.map(e => '<button type="button" data-escala="' + e + '" title="Cada unidad de la columna vale ' + e + ' N">1:' + e + "</button>").join("");
$("escalaF").addEventListener("click", ev => { const b = ev.target.closest("[data-escala]"); if (!b) return; const q = +b.dataset.escala / escala; escala *= q; // la columna se queda donde está y cambia lo que vale
  if (!fuerzaAnulada()){ if (estado.modo === "peso"){ if (estado.F !== null) estado.F *= q; } else { estado.Fx = N(estado.Fx * q); estado.Fy = N(estado.Fy * q); } }
  actualizar(); });
$("fuerzaN").addEventListener("input", () => { const v = parseFloat($("fuerzaN").value); estado.F = isNaN(v) || v < 0 ? null : v / G; actualizar(); });
$("bwW").addEventListener("click", ev => { const b = ev.target.closest("[data-bw]"); if (b){ estado.conPeso[estadoMov.nombre] = !b.dataset.bw; actualizar(); } });
/* ---- 1RM estimado ---- */
const LENTOS = ["sentadillas", "desplantes", "traccion", "press", "cadera"], OLIMPICOS = ["snatch", "clean", "jerk"], REPS_MAX = 10;
/* Velocidad media de subida (m/s) por % del 1RM, de 40 a 100 de 5 en 5, a
   máxima intención. Solo para el ejercicio en que se midió. */
const VELOCIDAD = {
  backSquat:{ v:[1.19, 1.14, 1.08, 1.02, .95, .89, .82, .74, .67, .59, .50, .42, .32], punto:"hombro", fuente:"Sánchez-Medina et al. 2017, PMC6226068: sentadilla profunda, 80 hombres" },
  deadlift:{ v:[1.02, .97, .91, .85, .80, .74, .68, .62, .57, .51, .45, .39, .33], punto:"mano", fuente:"JSSM 19(3) 2020, PMC7429441: peso muerto, 50 hombres" } };
const quien = () => estado.perfilCargado ? $("perfilAtleta").title || "atleta" : "simulación";
let maximos = PerfilAtleta.sesion.leer("maximos") || {};
const llave = () => quien() + "|" + estadoMov.nombre;
function tipoRM(){ const m = movimientoActual(); if (!m || fuerzaAnulada() || estado.modo !== "peso" || m.cargaOpcional || m.dirF || m.puntoTipo === "com") return null;
  return LENTOS.includes(m.familia) ? "lento" : OLIMPICOS.includes(m.familia) ? "olimpico" : null; }
/* Epley: w(1 + r/30). Brzycki: w/(1.0278 − 0.0278 r). Se usa el promedio. */
function estimar(w, r){ if (!(w > 0) || !(r >= 1) || r > REPS_MAX) return null; if (r === 1) return { rm:w, min:w, max:w };
  const a = w * (1 + r / 30), b = w / (1.0278 - .0278 * r); return { rm:(a + b) / 2, min:Math.min(a, b), max:Math.max(a, b) }; }
function maximo(){ const t = tipoRM(), d = maximos[llave()]; return !t || !d || (t === "olimpico" && d.reps !== 1) ? null : estimar(d.peso, d.reps); }
const porcentaje = () => { const m = maximo(); return m && estado.F > 0 ? estado.F / m.rm * 100 : null; };
let cacheSubida = { k:"" };
function subida(){ const q = VELOCIDAD[estadoMov.nombre], p = porcentaje(); if (!q || p === null || p < 40 || p > 100) return null;
  const x = (p - 40) / 5, i = Math.min(q.v.length - 2, Math.floor(x)), v = q.v[i] + (q.v[i + 1] - q.v[i]) * (x - i), k = estadoMov.nombre + TecnicaIdeal.clave();
  if (cacheSubida.k !== k){ const S = [], n = 60, c = a => Math.cos(a * Math.PI / 180), L = ESLABONES.map(e => e.len / 100);
    for (let j = 0; j <= n; j++){ const f = poseCodigoEn(j / n); let y = L[1] * c(f[0]) + L[2] * c(f[1]) + L[3] * c(f[2]); if (q.punto === "mano") y -= L[4] * c(f[3]) + L[5] * c(f[4]); S.push(y); }
    let dy = 0, dt = 0; const sube = []; for (let j = 0; j < n; j++){ const d = S[j + 1] - S[j]; sube.push(d > 5e-4); if (d > 5e-4){ dy += d; dt += 1 / n; } }
    cacheSubida = { k, dy, dt, sube, n }; }
  return { v, seg:cacheSubida.dy / v, m:cacheSubida, fuente:q.fuente }; }
/* Duración del ciclo (ms) que corresponde al instante t: la subida al ritmo de la carga. */
function duracion(t){ const s = subida(); return s && s.m.dt && s.m.sube[Math.min(s.m.n - 1, Math.floor(t * s.m.n))] ? 1000 * s.seg / s.m.dt : null; }
for (const id of ["rmPeso", "rmReps"]) $(id).addEventListener("input", () => { const peso = parseFloat($("rmPeso").value), reps = parseInt($("rmReps").value, 10);
  if (peso > 0 || reps > 0) maximos[llave()] = { peso, reps }; else delete maximos[llave()]; ObjetivoHML.compartir("maximos", maximos); actualizar(); });
EnlaceHML.recibir(m => { if (m && m.tipo === "ajuste" && m.k === "maximos"){ maximos = m.dato || {}; PerfilAtleta.sesion.guardar("maximos", maximos); actualizar(); } });
const f0 = v => String(Math.round(v)), f1 = v => (Math.round(v * 10) / 10).toString();
function sincronizarRM(){ const t = tipoRM(); $("rmZona").hidden = !t; if (!t) return;
  const d = maximos[llave()] || {}, m = maximo(), p = porcentaje(), s = subida(), L = [];
  if (document.activeElement !== $("rmPeso")) $("rmPeso").value = d.peso > 0 ? d.peso : ""; if (document.activeElement !== $("rmReps")) $("rmReps").value = d.reps > 0 ? d.reps : "";
  $("rmValor").textContent = m ? f0(m.rm) + " kg" : "—"; $("rmPct").textContent = p === null ? "—" : f0(p) + " %";
  if (t === "olimpico" && d.reps > 1) L.push("En halterofilia las repeticiones no estiman bien el máximo. Pon tu mejor peso con 1 repetición.");
  else if (d.reps > REPS_MAX) L.push("Usa una serie de 10 repeticiones o menos: con más, la estimación falla.");
  else if (!m) L.push(t === "olimpico" ? "Pon tu mejor peso con 1 repetición." : "Pon una serie llevada cerca del fallo: peso y repeticiones, de 1 a 10.");
  else { if (m.max - m.min >= 1) L.push("Entre " + f0(m.min) + " y " + f0(m.max) + " kg según la fórmula (Brzycki, Epley).");
    if (p > 100) L.push("F pasa del máximo estimado."); else if (s) L.push("Subida a " + s.v.toFixed(2) + " m/s: " + f1(s.seg) + " s."); else if (VELOCIDAD[estadoMov.nombre] && p !== null) L.push("Velocidad sin dato por debajo de 40 %."); }
  $("rmNota").textContent = L.join(" "); $("rmNota").title = s ? "Velocidad a máxima intención. " + s.fuente : ""; }
/* ---- Todo a la vista ---- */
function movidas(){ return ESLABONES.some((e, i) => Math.abs(e.len - estado.largosBase[i]) > .01); }
function sincronizar(){
  if (!activa){ const mayor = (estado.modo === "peso" ? (estado.F || 0) * G : Math.max(Math.abs(estado.Fx), Math.abs(estado.Fy))) / 10;
    if (mayor > escala * 1.0001) escala = ESCALAS.find(e => e >= mayor) || 1000; } // un valor escrito que no cabe sube la escala
  const peso = estado.modo === "peso", nada = fuerzaAnulada() || soloCuerpo();
  $("colF").hidden = !peso; $("colFx").hidden = $("colFy").hidden = peso; $("numPeso").hidden = !peso; $("numMaquina").hidden = peso;
  // Sin fuerza externa el bloque sigue a la vista, cerrado.
  $("fuerzaBloque").inert = nada; $("fuerzaBloque").parentNode.classList.toggle("cerrada", nada); $("fuerzaBloque").parentNode.title = sinFuerza();
  $("bwW").querySelectorAll("button").forEach(b => { const on = !!b.dataset.bw === nada; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.disabled = !admiteBW(); });
  columnas.forEach(f => f());
  const poner = (id, v) => { if (document.activeElement !== $(id)) $(id).value = v; };
  ESLABONES.forEach((e, i) => { const n = zona.querySelector('[data-len="' + i + '"]'); if (document.activeElement !== n) n.value = e.len; });
  const n6 = zona.querySelector("[data-len6]"); if (document.activeElement !== n6) n6.value = manoDeclarada() ? estado.mano.lenCm : "";
  poner("masaSim", estado.masaKg > 0 ? estado.masaKg : ""); $("masaSim").readOnly = longitudesBloqueadas();
  { const F = fuerzaVista(); poner("fuerzaN", peso && F !== null ? f1(F * G) : ""); if (peso) poner("fuerza", F !== null ? fmt1(F) : ""); } $("fuerzaN").disabled = $("fuerza").disabled = nada || !peso; $("fx").disabled = $("fy").disabled = nada || peso;
  $("escalaF").querySelectorAll("button").forEach(b => { const on = +b.dataset.escala === escala; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $("medidasBase").disabled = !!candado() || !(movidas() || manoDeclarada() || estado.masaKg !== estado.masaBase);
  $("consolaNota").textContent = candado() || (nada && !admiteBW() ? sinFuerza() : !nada && estado.F > 0 && peso && !(estado.masaKg > 0) ? "Sube también la columna «Cuerpo»: sin ese peso, la carga no cambia la postura en todos los movimientos." : "");
  sincronizarRM();
}
window.VariablesHML = { columna, sincronizar, movidas, duracion, estimar, subida, escala:() => escala };
})();
