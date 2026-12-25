/* Contraste (25 Dic 2026): pantalla. Reúne los datos que la app ya tiene,
   pregunta lo que el reloj no sabe y pinta lo que decide contraste-motor.js.
   Las respuestas se guardan por atleta y día, solo en este dispositivo. */
(function(){
"use strict";
var hist = {}, extra = {}, cambia = false;
function clave(a){ return "fitnessLab.contraste." + a; }
function lee(){ try{ var d = JSON.parse(localStorage.getItem(clave(current)) || "null"); if(d && d.fecha === localDateISO_(new Date())) return d; }catch(e){} return { fecha: localDateISO_(new Date()), manual: {}, listo: false }; }
function guarda(d){ try{ localStorage.setItem(clave(current), JSON.stringify(d)); }catch(e){} mem = d; }
var mem = null, memDe = "";
function datos(){ var hoy = localDateISO_(new Date()); if(!mem || memDe !== current || mem.fecha !== hoy){ mem = lee(); memDe = current; } return mem; }

/* Cómo le salieron las sesiones: afina los ajustes de esa persona. */
function salidas(){ try{ var d = JSON.parse(localStorage.getItem(clave(current) + ".salidas") || "{}"); return d && typeof d === "object" ? d : {}; }catch(e){ return {}; } }
function comoSalio(){
  var v = salidas()[localDateISO_(new Date())], O = [["facil", "Más fácil"], ["igual", "Como esperaba"], ["dificil", "Más difícil"]];
  return '<div class="card ct-salio"><h2>Al terminar</h2><p class="sub">¿Cómo te salió la sesión? Con tus respuestas, los siguientes ajustes se acercan más a ti.</p><div class="ct-op" role="group" aria-label="¿Cómo te salió la sesión?" style="--n:3">' + O.map(function(o){ return '<button type="button" data-salio="' + o[0] + '" aria-pressed="' + (v === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</div></div>";
}
function sesionDe(d){
  if(!d) return null;
  var t = dayDetail(d), B = [];
  ["movilidad", "potencia", "skill", "principal", "accesorios", "workout", "carrera", "baseAerobica"].forEach(function(k){
    var E = t[k] || []; if(!E.length) return;
    B.push({ clave: k, min: E.reduce(function(s, e){ return s + (exerciseMinutes(e, k === "workout") || 0); }, 0),
      intensidad: E.map(function(e){ return e.intensidad || ""; }).join(" "),
      ejercicios: E.map(function(e){ return { name: String(e.name || ""), sets: e.sets, reps: e.reps, nota: e.nota, list: e.list, opcional: !!e.opcional }; }) });
  });
  return { titulo: String(d.title || ""), objetivo: t.objetivo || "", intensidad: t.intensidad || "", bloques: B, minCalentamiento: warmupMinutes(t.calentamiento) };
}
function diaDe(suma){
  if(typeof weekOwner_ !== "undefined" && weekOwner_ && weekOwner_ !== current) return null;
  var f = new Date(); f.setDate(f.getDate() + suma);
  return (currentWeek || []).filter(function(d){ var x = fechaSesion_(d); return x && x.toDateString() === f.toDateString(); })[0] || null;
}
function campo(id){ var v = num(id); return v === null || isNaN(v) ? undefined : v; }
function arma(){
  var a = ATHLETES[current] || {}, x = a.extraMetrics || {}, ex = extra[current] || {}, hoy = localDateISO_(new Date());
  function n(v){ var k = parseMetricNum(v); return isNaN(k) ? undefined : k; }
  var fila = (hist[current] || []).filter(function(f){ return f.fecha === hoy; })[0] || {};
  var m = {}, r = datos().manual; Object.keys(r).forEach(function(k){ m[k] = r[k]; });
  if(campo("f-energia") !== undefined) m.energia = campo("f-energia");
  if(campo("f-dolor") !== undefined) m.dolor = campo("f-dolor");
  var sl = salidas(); return { fecha: hoy, resultados: Object.keys(sl).sort().filter(function(k){ return k < hoy; }).map(function(k){ return sl[k]; }), historial: hist[current] || [], manual: m, pesoKg: n((a.profile || {}).peso),
    hoy: { suenoH: campo("f-sueno-h"), suenoS: campo("f-sueno-s"), hrv: campo("f-hrv"), fc: campo("f-fc"), read: campo("f-read"),
      bb: fila.bb !== undefined ? fila.bb : campo("f-bb"),
      hrvSem: n(x.hrvWeekly), hrvBajo: n(x.hrvBaselineLow), hrvAlto: n(x.hrvBaselineHigh),
      acwr: ex.acwr, aguda: ex.aguda, cronica: ex.cronica, marca: watchBrand((a.profile || {}).modeloReloj, current) },
    sesion: sesionDe(diaDe(0)), manana: sesionDe(diaDe(1)) };
}

/* ---------- Envío a las hojas del coach ----------
   Lo que no se pudo enviar queda pendiente en este dispositivo y sale la
   próxima vez que entra ese mismo atleta. */
function cola(a, q){ var k = clave(a) + ".pendiente"; try{ if(q === undefined) return JSON.parse(localStorage.getItem(k) || "{}") || {}; if(Object.keys(q).length) localStorage.setItem(k, JSON.stringify(q)); else localStorage.removeItem(k); }catch(e){} return q || {}; }
function dicho(q, v){ var o = q.o.filter(function(x){ return String(x[0]) === String(v); })[0]; return o ? o[1] : v; }
function hojaDe(R, c){
  var m = c.manual, h = new Date(), z = function(k){ return (m[k] || []).map(function(x){ return Contraste.ZONAS[x] || x; }).join(", "); }, o = { fecha: c.fecha, sesion: c.sesion ? c.sesion.titulo : "", puntuacion: R.estado.score, veredicto: R.titulo, ajuste: Contraste.resumen(R), zonasMusculo: z("zonasMusculo"), zonasDolor: z("zonasDolor") };
  o.hora = String(h.getHours()).padStart(2, "0") + ":" + String(h.getMinutes()).padStart(2, "0");
  P.forEach(function(q){ if(m[q.k] !== undefined) o[q.k] = q.campo ? m[q.k] : dicho(q, m[q.k]); });
  if(o.agua && m.sed) o.agua += m.sed === "si" ? ", con sed" : ", sin sed";
  if(c.hoy.suenoH !== undefined) o.sueno = c.hoy.suenoH;
  return o;
}
function envia(dato){
  var a = current, code = sessionCode || "", q = cola(a);
  if(dato){ var f = (dato.entry || dato.contraste).fecha, p = q[f] || {}; if(dato.entry) p.entry = dato.entry; if(dato.contraste) p.contraste = Object.assign(p.contraste || {}, dato.contraste); p.v = Date.now(); q[f] = p; cola(a, q); }
  if(!syncUrl || !code) return Promise.resolve(false);
  return Object.keys(q).sort().reduce(function(pr, f){
    return pr.then(function(ok){
      var p = q[f];
      return syncFetchJson(syncUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "saveCheckin", athlete: a, code: code, entry: p.entry, contraste: p.contraste }) }).then(function(r){
        /* Un script viejo contesta ok sin guardar Contraste: no cuenta. */
        if(!r || r.ok !== true || (p.contraste && r.contraste !== true)) return false;
        var n = cola(a); if(n[f] && n[f].v === p.v){ delete n[f]; cola(a, n); } return ok;
      }).catch(function(){ return false; });
    });
  }, Promise.resolve(true));
}
window.contrasteEnvia_ = envia;
function enviaContraste(mas){ var c = arma(), R = Contraste.analiza(c); return envia({ contraste: Object.assign(hojaDe(R, c), mas || {}) }); }

/* ---------- Preguntas ---------- */
var P = [
  { k: "salud", t: "¿Cómo está tu salud?", o: [["bien", "Bien"], ["resfriado", "Resfriado de nariz o garganta"], ["fiebre", "Fiebre, cuerpo cortado o tos de pecho"], ["alarma", "Dolor de pecho, mareo o falta de aire"]], largo: 1 },
  { k: "energia", t: "¿Cuánta energía tienes?", o: [[3, "Poca"], [5, "Regular"], [7, "Buena"], [9, "Mucha"]], campo: "f-energia" },
  { k: "comida", t: "¿Qué comiste en las últimas 4 horas?", o: [["nada", "Nada"], ["ligero", "Algo ligero"], ["completo", "Comida completa"]] },
  { k: "plan", t: "Ayer, ¿comiste todo lo de tu plan?", o: [["no", "Mucho menos"], ["medias", "Un poco menos"], ["si", "Completo"]] },
  { k: "agua", t: "¿De qué color es tu orina?", o: [["clara", "Amarillo claro"], ["amarilla", "Amarilla"], ["oscura", "Amarillo oscuro"], ["cafe", "Café o rojiza"]], tono: { clara: "#f8f0a4", amarilla: "#f0d23c", oscura: "#c58a12", cafe: "#7b3a1c" }, largo: 1,
    nota: "Amarilla es normal. Fíjate en el chorro: el agua de la taza la aclara, y algunas vitaminas la pintan más.", extra: { k: "sed", si: "oscura", t: "¿También tienes sed?", o: [["si", "Sí"], ["no", "No"]] } },
  { k: "estres", t: "¿Cuánto estrés traes hoy?", o: [["bajo", "Bajo"], ["medio", "Medio"], ["alto", "Alto"]] },
  { k: "agujetas", t: "¿Tienes dolor muscular por entrenar?", o: [["nada", "No"], ["ligero", "Ligero"], ["fuerte", "Fuerte"]], zonas: "zonasMusculo", z: ["pierna", "espalda", "empuje", "brazos", "core"], sin: "nada" },
  { k: "dolor", t: "¿Tienes alguna molestia o lesión?", o: [[0, "No"], [2, "Leve"], [4, "Media"], [7, "Fuerte"]], campo: "f-dolor", zonas: "zonasDolor", z: ["hombro", "codo", "lumbar", "cadera", "rodilla", "tobillo"], sin: 0 },
  { k: "tiempo", t: "¿Cuánto tiempo tienes?", o: [["todo", "El que haga falta"], [60, "60 min"], [45, "45 min"], [30, "30 min"]] }
];
function cerca(q, v){ var c = q.o[0][0]; q.o.forEach(function(o){ if(Math.abs(o[0] - v) < Math.abs(c - v)) c = o[0]; }); return v > 0 && c === 0 ? q.o[1][0] : c; }
function valor(q){ var v = datos().manual[q.k]; if(q.campo && campo(q.campo) !== undefined) v = cerca(q, campo(q.campo)); return v; }
function chips(q, z){ return '<div class="ct-zonas" role="group" aria-label="¿Dónde?"><span>¿Dónde?</span>' + q.z.map(function(k){ var n = Contraste.ZONAS[k]; return '<button type="button" data-zona="' + k + '" data-de="' + q.zonas + '" aria-pressed="' + (z.indexOf(k) >= 0) + '">' + n.charAt(0).toUpperCase() + n.slice(1) + "</button>"; }).join("") + "</div>"; }
function pregunta(q){
  var v = valor(q);
  return '<div class="ct-q' + (q.largo ? " largo" : "") + '"><p id="ct-' + q.k + '">' + q.t + '</p><div class="ct-op" role="group" aria-labelledby="ct-' + q.k + '" style="--n:' + q.o.length + '">' + q.o.map(function(o){ return '<button type="button" data-q="' + q.k + '" data-v="' + o[0] + '" aria-pressed="' + (String(v) === String(o[0])) + '">' + (q.tono ? '<i style="background:' + q.tono[o[0]] + '"></i>' : "") + o[1] + "</button>"; }).join("") + "</div>" + (q.nota ? '<p class="ct-nota">' + q.nota + "</p>" : "") +
    (q.extra && v === q.extra.si ? '<div class="ct-zonas" role="group" aria-label="' + q.extra.t + '"><span>' + q.extra.t + "</span>" + q.extra.o.map(function(o){ return '<button type="button" data-extra="' + q.extra.k + '" data-v="' + o[0] + '" aria-pressed="' + (datos().manual[q.extra.k] === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</div>" : "") +
    (q.zonas && v !== undefined && String(v) !== String(q.sin) ? chips(q, datos().manual[q.zonas] || []) : "") + "</div>";
}
function formulario(){
  var sin = campo("f-sueno-h") === undefined || datos().manual.suenoPropio;
  return '<div class="card ct-form"><h2>¿Cómo llegas hoy?</h2><p class="sub">Lo que tu reloj no sabe. Toma menos de un minuto y tu coach verá tus respuestas.</p><div class="ct-qs">' + P.map(pregunta).join("") +
    (sin ? '<div class="ct-q"><p id="ct-sueno">¿Cuántas horas dormiste?</p><input class="ct-num" id="ctSueno" type="number" inputmode="decimal" min="0" max="16" step="0.5" aria-labelledby="ct-sueno" value="' + esc(datos().manual.suenoPropio || "") + '"></div>' : "") +
    '</div><button type="button" class="btn btn-blue ct-ir" id="ctAnaliza">Analizar mi entrenamiento</button></div>';
}

/* ---------- Resultado ---------- */
var COLOR = { verde: "#4ade80", ambar: "#fbbf24", rojo: "#fb7185" };
function arco(e){
  var s = e.score, L = 188.5, c = COLOR[e.nivel] || "#93a9cd";
  return '<div class="ct-arco" role="img" aria-label="Puntuación del día: ' + (s === null ? "sin dato" : s + " de 100") + '"><svg viewBox="0 0 140 84"><path d="M10 74A60 60 0 0 1 130 74" class="pista"/>' + (s === null ? "" : '<path d="M10 74A60 60 0 0 1 130 74" stroke="' + c + '" stroke-dasharray="' + (L * s / 100).toFixed(1) + ' 400"/>') + '</svg><b>' + (s === null ? "—" : s) + "</b><span>de 100</span></div>";
}
function veredicto(R){
  return '<div class="card ct-ver' + (R.alerta ? " alerta" : "") + '">' + arco(R.estado) + '<div class="ct-dice">' + (R.sesion ? '<p class="ct-ses">' + esc(R.sesion) + "</p>" : "") + "<h2>" + esc(R.titulo) + "</h2>" + (R.alerta ? '<p class="ct-alerta" role="alert">' + esc(R.alerta) + "</p>" : "") + "<p>" + esc(R.texto) + "</p></div></div>";
}
function bloque(b){
  var ig = b.nv === 0 && !b.notas.length, hoy = b.nv === 0 && !b.opcional ? "Igual a lo programado" : b.hoy;
  return '<li class="ct-b n' + (b.fuera ? 4 : b.nv) + '"><div class="ct-bq"><b>' + esc(b.nombre) + "</b>" + (b.prioridad ? "<i>Prioridad de hoy</i>" : b.opcional ? "<i>Opcional</i>" : "") + '</div><div class="ct-bp"><small>Programado</small><span>' + esc(b.programado) + '</span></div><div class="ct-bh"><small>Hoy</small><strong>' + esc(hoy) + "</strong>" + b.notas.map(function(n){ return "<p>" + esc(n) + "</p>"; }).join("") + (b.porque.length ? '<p class="pq">Por ' + esc(b.porque.length > 1 ? b.porque.slice(0, -1).join(", ") + " y " + b.porque[b.porque.length - 1] : b.porque[0]) + "</p>" : "") + '</div><span class="ct-et">' + esc(b.etiqueta) + "</span></li>";
}
function senal(s){
  var t = s.grav === null ? "g" : s.grav >= 2 ? "r" : s.grav > .6 ? "a" : "v";
  return '<div class="ct-s ' + t + '"><dt>' + esc(s.nombre) + "</dt><dd><b>" + esc(s.valor) + "</b>" + (s.ref ? "<span>" + esc(s.ref) + "</span>" : "") + "</dd></div>";
}
function razones(R, corto){
  var g = { Descanso: "Tu descanso", Carga: "Tu carga", "Tú": "Lo que respondiste" };
  var grupos = Object.keys(g).map(function(k){ var S = R.senales.filter(function(s){ return s.grupo === k; }); return S.length ? '<div class="ct-g"><h3>' + g[k] + "</h3><dl>" + S.map(senal).join("") + "</dl></div>" : ""; }).join("");
  var f = R.faltan.filter(function(x){ return !(corto && x === "tus respuestas"); });
  return '<div class="card ct-raz"><h2>' + (corto ? "Lo que ya sabemos" : "En qué se basa") + "</h2>" + (grupos ? '<div class="ct-gs">' + grupos + "</div>" : '<p class="sub">Todavía no hay métricas de hoy.</p>') + '<p class="ct-pie">Tus métricas se comparan con lo que es normal para ti.' + (f.length ? " Falta: " + esc(f.join(", ")) + "." : "") + "</p></div>";
}
function pinta(){
  var host = $("contrasteHoy"); if(!host || !window.Contraste) return;
  var d = datos(), R = Contraste.analiza(arma());
  if(!d.listo || cambia){
    host.innerHTML = '<div class="card ct-ver">' + arco(R.estado) + '<div class="ct-dice">' + (R.sesion ? '<p class="ct-ses">' + esc(R.sesion) + "</p>" : "") + "<h2>" + (R.estado.titulo || "Cuéntanos cómo llegas") + "</h2><p>" + esc(R.estado.texto || "") + " Responde y te decimos qué ajustar en la sesión de hoy.</p></div></div>" + formulario() + (cambia ? "" : razones(R, true));
    return;
  }
  host.innerHTML = veredicto(R) +
    (R.bloques.length ? '<div class="card ct-ses-b"><h2>Tu entrenamiento de hoy</h2><ul class="ct-bs">' + R.bloques.map(bloque).join("") + '</ul><button type="button" class="btn btn-ghost" id="ctVerSesion">Ver la sesión completa</button></div>' : "") +
    (R.antes.length || R.manana ? '<div class="card ct-antes"><h2>' + (R.bloques.length ? "Antes de entrenar" : "Para recuperarte") + "</h2>" + (R.antes.length ? "<ul>" + R.antes.map(function(a){ return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "") + (R.manana ? '<p class="ct-man">' + esc(R.manana) + "</p>" : "") + "</div>" : "") +
    (R.bloques.length ? comoSalio() : "") + razones(R) + '<div class="ct-cambia"><button type="button" class="btn btn-ghost" id="ctCambia">Cambiar mis respuestas</button><p>Es una sugerencia para hoy. La última palabra es de tu coach.</p></div>';
}
/* Llegó un dato nuevo: se repinta, salvo que el atleta esté escribiendo. */
function refresca(){ var h = $("contrasteHoy"); if(h && !h.contains(document.activeElement)) pinta(); }

document.addEventListener("click", function(ev){
  var b = ev.target.closest && ev.target.closest("#contrasteHoy button"); if(!b) return;
  var d = datos(), y = null;
  if(b.dataset.salio){ var sl = salidas(); sl[localDateISO_(new Date())] = b.dataset.salio; envia({ contraste: { fecha: localDateISO_(new Date()), salio: b.textContent } }); try{ localStorage.setItem(clave(current) + ".salidas", JSON.stringify(sl)); }catch(e){} b.parentNode.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); }); return; }
  if(b.dataset.q){
    var q = P.filter(function(x){ return x.k === b.dataset.q; })[0], v = q.o.filter(function(o){ return String(o[0]) === b.dataset.v; })[0][0];
    d.manual[q.k] = v; if(q.campo){ $(q.campo).value = v; refreshCheckinMetrics(); }
    if(q.zonas && String(v) === String(q.sin)) delete d.manual[q.zonas];
    if(q.extra && v !== q.extra.si) delete d.manual[q.extra.k];
    guarda(d); y = '[data-q="' + q.k + '"][data-v="' + v + '"]';
    var caja = b.closest(".ct-q"); caja.outerHTML = pregunta(q); updateRow(); var f = document.querySelector("#contrasteHoy " + y); if(f) f.focus({ preventScroll: true });
    return;
  }
  if(b.dataset.extra){
    d.manual[b.dataset.extra] = b.dataset.v; guarda(d); updateRow();
    b.parentNode.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); }); return;
  }
  if(b.dataset.zona){
    var z = d.manual[b.dataset.de] || []; z = z.indexOf(b.dataset.zona) >= 0 ? z.filter(function(k){ return k !== b.dataset.zona; }) : z.concat(b.dataset.zona);
    d.manual[b.dataset.de] = z; guarda(d); b.setAttribute("aria-pressed", String(z.indexOf(b.dataset.zona) >= 0)); return;
  }
  if(b.id === "ctAnaliza"){
    var s = $("ctSueno"), h = s ? parseFloat(s.value) : NaN; if(h > 0 && h <= 16){ d.manual.suenoPropio = h; $("f-sueno-h").value = h; refreshCheckinMetrics(); }
    d.listo = true; cambia = false; guarda(d); updateRow(); pinta(); enviaContraste(); window.scrollTo({ top: Math.max(0, $("contrasteHoy").getBoundingClientRect().top + scrollY - 130), behavior: "smooth" });
  }
  if(b.id === "ctCambia"){ cambia = true; pinta(); window.scrollTo({ top: Math.max(0, document.querySelector(".ct-form").getBoundingClientRect().top + scrollY - 90), behavior: "smooth" }); }
  if(b.id === "ctVerSesion") switchTab("programa");
});

/* ---------- Últimos 7 días ---------- */
function mini(titulo, F, k, u, rango, alza){
  var X = F.map(function(f){ return f[k]; }), H = X.filter(function(v){ return v !== undefined; }); if(!H.length) return "";
  var lo = Math.min.apply(null, H.concat(rango ? rango[0] : [])), hi = Math.max.apply(null, H.concat(rango ? rango[1] : [])), g = (hi - lo) * .15 || 1; lo -= g; hi += g;
  var W = 260, A = 76, px = function(i){ return 8 + i * (W - 16) / Math.max(1, F.length - 1); }, py = function(v){ return A - 6 - (v - lo) / (hi - lo) * (A - 12); };
  var d = "", sub = true; X.forEach(function(v, i){ if(v === undefined){ sub = true; return; } d += (sub ? "M" : "L") + px(i).toFixed(1) + " " + py(v).toFixed(1); sub = false; });
  var u7 = H[H.length - 1], iu = X.lastIndexOf(u7), m = H.reduce(function(a, b){ return a + b; }, 0) / H.length, r = k === "suenoH" ? 1 : 0;
  return '<div class="ct-m"><div class="ct-mt"><span>' + titulo + "</span><b>" + u7.toFixed(r) + "<small>" + u + "</small></b></div>" +
    '<svg viewBox="0 0 ' + W + " " + A + '" role="img" aria-label="' + titulo + ", últimos días: " + H.map(function(v){ return v.toFixed(r); }).join(", ") + '">' + (rango ? '<rect x="0" width="' + W + '" y="' + py(rango[1]).toFixed(1) + '" height="' + (py(rango[0]) - py(rango[1])).toFixed(1) + '" rx="4" class="banda"/>' : "") + '<path d="' + d + '"/>' + X.map(function(v, i){ return v === undefined ? "" : '<circle cx="' + px(i).toFixed(1) + '" cy="' + py(v).toFixed(1) + '" r="' + (i === iu ? 4.5 : 2.4) + '"' + (i === iu ? ' class="hoy"' : "") + "/>"; }).join("") + "</svg><p>Promedio " + m.toFixed(r) + u + "</p></div>";
}
window.contrasteTendencia_ = function(filas, garmin){
  hist[current] = filas.map(function(r){ var o = { fecha: r.fecha }, c = { suenoH: "sueno_h", hrv: "hrv_ms", fc: "fc_reposo", read: "readiness", bb: "body_battery_manana" }; Object.keys(c).forEach(function(k){ var v = weekNum(r[c[k]]); if(v !== null) o[k] = v; }); return o; });
  var por = {}; hist[current].forEach(function(o){ por[o.fecha] = Object.assign(por[o.fecha] || {}, o); }); /* una fila por día: vale la última */
  hist[current] = Object.keys(por).sort().map(function(k){ return por[k]; });
  var u = filas[filas.length - 1] || {}, t = garmin || {}, n = function(v){ v = weekNum(v); return v === null ? undefined : v; };
  extra[current] = { acwr: n(t.acwr != null ? t.acwr : u.acwr), aguda: n(t.carga_aguda_7d != null ? t.carga_aguda_7d : u.carga_aguda_7d), cronica: n(t.carga_cronica_28d != null ? t.carga_cronica_28d : u.carga_cronica_28d) };
  updateRow(); refresca();
  var F = hist[current].slice(-7), c = arma(), rh = Contraste.rangoHrv(c), bs = Contraste.base(c.historial, c.fecha, "suenoH"), bf = Contraste.base(c.historial, c.fecha, "fc"), banda = function(b, min){ return b.listo ? [b.media - Math.max(b.de, min), b.media + Math.max(b.de, min)] : null; };
  return mini("Sueño", F, "suenoH", " h", banda(bs, .5)) + mini("HRV", F, "hrv", " ms", rh ? [rh.bajo, rh.alto] : null) + mini("FC en reposo", F, "fc", " ppm", banda(bf, 1.5)) + mini(c.hoy.marca === "coros" ? "Recovery" : "Readiness", F, "read", "", null);
};
window.contrastePinta_ = pinta;
window.contrasteRefresca_ = refresca;
window.contrasteEstado_ = function(){
  var d = datos(), c = arma();
  if(!window.Contraste) return null;
  if(!d.listo) return { estado: Contraste.estado(c), ajuste: "" };
  var R = Contraste.analiza(c); return { estado: R.estado, ajuste: Contraste.resumen(R) };
};
/* Las respuestas de hoy vuelven al formulario al abrir la app. */
window.contrasteRepone_ = function(){ var m = datos().manual; if(m.energia !== undefined && campo("f-energia") === undefined) $("f-energia").value = m.energia; if(m.dolor !== undefined && campo("f-dolor") === undefined) $("f-dolor").value = m.dolor; if(m.suenoPropio && campo("f-sueno-h") === undefined) $("f-sueno-h").value = m.suenoPropio; cambia = false; var a = current; setTimeout(function(){ if(current === a && sessionCode) envia(); }, 4000); };
})();
