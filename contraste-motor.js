/* Contraste (25 Dic 2026): cruza cómo llega el atleta hoy con el
   entrenamiento que le toca hoy y propone ajustes por bloque.
   Reglas, umbrales y fuentes: GLOSARIO-CONTRASTE.md.
   Sin DOM y sin red: entra un objeto, sale otro. Dato que falta no se
   inventa: no suma, no resta y se avisa. */
(function(g){
"use strict";
var esNum = function(v){ return typeof v === "number" && isFinite(v); };
var r1 = function(v){ return Math.round(v * 10) / 10; };
function media(a){ return a.reduce(function(s, v){ return s + v; }, 0) / a.length; }
function desv(a){ var m = media(a); return Math.sqrt(a.reduce(function(s, v){ return s + (v - m) * (v - m); }, 0) / Math.max(1, a.length - 1)); }
function sinAcentos(s){ return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
var MIN_DIAS = 7;
/* Cuánto se aleja hoy de lo normal de la persona, en desviaciones.
   Ningún corte es ley: valor, fuente y grado de respaldo de cada regla
   están en GLOSARIO-CONTRASTE.md, y se cambian aquí. */
function lejos(b, v, minDe){ return (v - b.media) / Math.max(b.de || 0, minDe); }
function porZ(z){ return z >= 2 ? 2.2 : z >= 1.5 ? 1.5 : z >= 1 ? 1 : 0; }

/* ---------- 1. Lo tuyo: cada quien se compara consigo mismo ---------- */
function base(historial, fecha, campo){
  var v = (historial || []).filter(function(f){ return f.fecha < fecha && esNum(f[campo]); }).slice(-28).map(function(f){ return f[campo]; });
  return { n: v.length, listo: v.length >= MIN_DIAS, media: v.length ? media(v) : null, de: v.length > 1 ? desv(v) : null };
}
function rangoHrv(ctx){
  var h = ctx.hoy || {};
  if(esNum(h.hrvBajo) && esNum(h.hrvAlto)) return { bajo: h.hrvBajo, alto: h.hrvAlto, origen: "reloj" };
  var b = base(ctx.historial, ctx.fecha, "hrv");
  if(!b.listo) return null;
  var a = Math.max(b.de, b.media * .05);
  return { bajo: Math.round(b.media - a), alto: Math.round(b.media + a), origen: "propio" };
}

/* ---------- 2. Señales: gravedad de 0 (bien) a 3 (muy mal) ---------- */
/* Lo que siente el atleta pesa tanto como el reloj (Saw 2016); el índice de
   la marca pesa poco, porque repite sueño y HRV con fórmula no publicada. */
var PESO = { salud: 14, dolor: 5, sueno: 9, hrv: 8, fc: 5, reloj: 3, energia: 8, comida: 4, agua: 3, agujetas: 4, estres: 3 };
function senales(ctx){
  var h = ctx.hoy || {}, m = ctx.manual || {}, S = [], b;
  function mas(clave, grupo, nombre, valor, ref, grav, porque){ S.push({ clave: clave, grupo: grupo, nombre: nombre, valor: valor, ref: ref || "", grav: grav, porque: porque || "" }); }
  if(esNum(h.suenoH)){
    b = base(ctx.historial, ctx.fecha, "suenoH");
    var s = h.suenoH, gs = s < 5 ? 3 : s <= 6 ? 2 : s < 7 ? 1 : 0;
    if(b.listo && gs === 1 && s >= 6.5 && s >= b.media - .3) gs = 0;
    if(b.listo && gs < 1 && s < b.media - 1.5) gs = 1;
    if(esNum(h.suenoS) && h.suenoS < 60) gs = Math.max(gs, 1);
    var prev = (ctx.historial || []).filter(function(f){ return f.fecha < ctx.fecha && esNum(f.suenoH); }).slice(-2).map(function(f){ return f.suenoH; });
    if(prev.length === 2 && media(prev.concat(s)) < 6.3) gs = Math.min(3, gs + .5);
    mas("sueno", "Descanso", "Sueño", r1(s) + " h", b.listo ? "lo tuyo: " + r1(b.media) + " h" : "", gs, "dormiste " + r1(s) + " h");
  }
  if(esNum(h.hrv)){
    var rg = rangoHrv(ctx);
    if(rg){
      /* Un día bajo es ruido común; pesa cuando se sostiene: ayer también, o el promedio de la semana. */
      var hv = (ctx.historial || []).filter(function(f){ return f.fecha < ctx.fecha && esNum(f.hrv); }).slice(-6).map(function(f){ return f.hrv; });
      var sem = esNum(h.hrvSem) ? h.hrvSem : hv.length >= 3 ? media(hv.concat(h.hrv)) : null, semBaja = sem !== null && sem < rg.bajo, ayBaja = hv.length > 0 && hv[hv.length - 1] < rg.bajo;
      var gh = h.hrv >= rg.bajo ? (semBaja ? 1.5 : 0) : (h.hrv >= rg.bajo * .9 ? 1 : 1.5) + (semBaja || ayBaja ? 1.2 : 0);
      mas("hrv", "Descanso", "HRV", Math.round(h.hrv) + " ms", "tu rango: " + Math.round(rg.bajo) + " a " + Math.round(rg.alto), gh, h.hrv >= rg.bajo ? "tu HRV de la semana está debajo de tu rango" : semBaja || ayBaja ? "tu HRV lleva días debajo de tu rango" : "tu HRV amaneció debajo de tu rango");
    } else mas("hrv", "Descanso", "HRV", Math.round(h.hrv) + " ms", "aprendiendo tu rango", null);
  }
  if(esNum(h.fc)){
    b = base(ctx.historial, ctx.fecha, "fc");
    if(b.listo){
      var d = h.fc - b.media, zf = lejos(b, h.fc, 2), ay = (ctx.historial || []).filter(function(f){ return f.fecha < ctx.fecha && esNum(f.fc); }).pop();
      /* Un solo día alto es ruido común; dos o tres seguidos ya dicen algo. */
      var sigue = ay && lejos(b, ay.fc, 2) >= 1;
      mas("fc", "Descanso", "FC en reposo", Math.round(h.fc) + " ppm", "lo tuyo: " + Math.round(b.media), sigue ? porZ(zf) + (zf >= 1 ? .5 : 0) : Math.min(1, porZ(zf)), "tu FC en reposo está " + Math.round(d) + " latidos arriba de lo tuyo");
    } else mas("fc", "Descanso", "FC en reposo", Math.round(h.fc) + " ppm", "aprendiendo lo tuyo", null);
  }
  var coros = h.marca === "coros", nr = coros ? "Recovery" : "Readiness";
  /* Contra lo tuyo; el número suelto solo se usa mientras no hay historial. */
  var br = base(ctx.historial, ctx.fecha, "read"), bb = base(ctx.historial, ctx.fecha, "bb");
  function indice(b, v){ return !esNum(v) ? null : b.listo ? porZ(-lejos(b, v, 6)) : v < 40 ? 1.5 : v < 60 ? 1 : 0; }
  var gr = indice(br, h.read), gb = indice(bb, h.bb);
  if(gr !== null) mas("read", "Descanso", nr, String(Math.round(h.read)), br.listo ? "lo tuyo: " + Math.round(br.media) : "de 100", gr, "tu " + nr + (br.listo ? " está debajo de lo tuyo" : " está en " + Math.round(h.read)));
  if(gb !== null) mas("bb", "Descanso", "Body Battery", String(Math.round(h.bb)), bb.listo ? "lo tuyo: " + Math.round(bb.media) : "de 100, al despertar", gb, "tu Body Battery amaneció en " + Math.round(h.bb));
  if(esNum(h.acwr)) mas("carga", "Carga", "Carga de 7 días", esNum(h.aguda) ? String(Math.round(h.aguda)) : r1(h.acwr) + " veces lo tuyo", (esNum(h.cronica) ? "lo tuyo: " + Math.round(h.cronica) : "") + (h.acwr > 1.5 ? (esNum(h.cronica) ? "; " : "") + "subió mucho, coméntalo con tu coach" : ""), null); /* contexto: esta razón no sirve para decidir */
  if(esNum(m.energia)) mas("energia", "Tú", "Energía", m.energia + " de 10", "", m.energia <= 3 ? 2.5 : m.energia <= 5 ? 1.2 : 0, "te sientes con poca energía");
  if(m.comida || m.plan){
    var gc = { nada: 1.5, ligero: .5, completo: 0 }[m.comida] || 0, gp = { no: 1.5, medias: .5, si: 0 }[m.plan] || 0;
    mas("comida", "Tú", "Comida", { nada: "Sin comer", ligero: "Algo ligero", completo: "Comida completa" }[m.comida] || "Sin dato de hoy", { no: "ayer comiste mucho menos de tu plan", medias: "ayer comiste un poco menos", si: "ayer comiste completo" }[m.plan] || "", Math.min(3, gc + gp * .7), m.comida === "nada" ? "no has comido en las últimas 4 horas" : m.plan === "no" ? "ayer comiste mucho menos de tu plan" : "comiste poco antes de entrenar");
  }
  /* Amarilla es normal. Oscura sola no alcanza para decir que falta agua: hace falta también la sed.
     Café, rojiza o color cola no es hidratación: es señal de alarma (ver analiza). */
  if(m.agua) mas("agua", "Tú", "Hidratación", { clara: "Orina amarillo claro", amarilla: "Orina amarilla", oscura: "Orina amarillo oscuro", cafe: "Orina café o rojiza" }[m.agua], { clara: "bien", amarilla: "normal", oscura: m.sed === "si" ? "con sed" : m.sed === "no" ? "sin sed" : "", cafe: "necesita revisión" }[m.agua], { clara: 0, amarilla: 0, oscura: m.sed === "si" ? 2 : .7, cafe: 3 }[m.agua], m.agua === "cafe" ? "tu orina salió café o rojiza" : m.sed === "si" ? "te falta tomar agua" : "tu orina salió amarillo oscuro");
  if(m.agujetas) mas("agujetas", "Tú", "Dolor muscular", { nada: "Nada", ligero: "Ligero", fuerte: "Fuerte" }[m.agujetas], nombres(m.zonasMusculo), { nada: 0, ligero: .4, fuerte: 2.5 }[m.agujetas], "tienes dolor muscular " + ({ ligero: "ligero", fuerte: "fuerte" }[m.agujetas] || "") + de(m.zonasMusculo));
  if(esNum(m.dolor)) mas("dolor", "Tú", "Molestia o lesión", m.dolor === 0 ? "Ninguna" : m.dolor + " de 10", nombres(m.zonasDolor), m.dolor >= 6 ? 3 : m.dolor >= 3 ? 1.5 : m.dolor ? .5 : 0, "tienes una molestia de " + m.dolor + " de 10" + de(m.zonasDolor));
  if(m.estres) mas("estres", "Tú", "Estrés del día", { bajo: "Bajo", medio: "Medio", alto: "Alto" }[m.estres], "", { bajo: 0, medio: .5, alto: 2 }[m.estres], "traes mucho estrés");
  if(m.salud) mas("salud", "Tú", "Salud", { bien: "Bien", resfriado: "Resfriado ligero", fiebre: "Fiebre, cuerpo cortado o tos de pecho", alarma: "Señal de alarma" }[m.salud], "", { bien: 0, resfriado: 1.5, fiebre: 3, alarma: 3 }[m.salud], { resfriado: "tienes un resfriado ligero", fiebre: "tienes fiebre, el cuerpo cortado o tos de pecho", alarma: "tienes una señal de alarma" }[m.salud]);
  return S;
}
var ZONAS = { pierna: "pierna", espalda: "espalda", empuje: "pecho y hombro", brazos: "brazos", core: "abdomen", hombro: "hombro", codo: "codo o muñeca", lumbar: "espalda baja", cadera: "cadera", rodilla: "rodilla", tobillo: "tobillo o pie" };
function lista(a){ return a.length < 2 ? (a[0] || "") : a.slice(0, -1).join(", ") + (/^h?i/.test(sinAcentos(a[a.length - 1])) ? " e " : " y ") + a[a.length - 1]; }
function nombres(z){ return lista((z || []).map(function(k){ return ZONAS[k] || k; })); }
function de(z){ return z && z.length ? " en " + nombres(z) : ""; }

/* ---------- 3. Puntuación del día (0 a 100), la misma en Check-in ---------- */
function estado(ctx){
  var S = senales(ctx), v = {}, usadas = 0, resta = 0;
  S.forEach(function(s){ if(s.grav !== null){ v[s.clave] = s.grav; usadas++; } });
  if(!usadas) return { score: null, nivel: "", titulo: "", texto: "", senales: S };
  /* Readiness y Body Battery ya resumen sueño y HRV: cuentan como una sola. */
  if("read" in v || "bb" in v) v.reloj = Math.max(v.read || 0, v.bb || 0);
  Object.keys(PESO).forEach(function(k){ if(v[k]) resta += v[k] * PESO[k] * (k === "reloj" && !("sueno" in v) && !("hrv" in v) ? 3 : 1); });
  var score = Math.max(5, Math.round(100 - resta));
  if(v.salud >= 3 || v.agua >= 3) score = Math.min(score, 20);
  if(v.dolor >= 3) score = Math.min(score, 70);
  var nivel = score >= 75 ? "verde" : score >= 50 ? "ambar" : "rojo";
  return { score: score, nivel: nivel, senales: S, grav: v,
    titulo: { verde: "Listo para entrenar", ambar: "Entrena con ajustes", rojo: "Día para recuperar" }[nivel],
    texto: frase(S) };
}
function peso(s){ var k = s.clave === "read" || s.clave === "bb" ? "reloj" : s.clave; return (s.grav || 0) * (PESO[k] || 0); }
function orden(S){ return S.filter(function(s){ return s.grav > .6; }).sort(function(a, b){ return peso(b) - peso(a); }); }
function frase(S){
  var o = orden(S), reloj = false;
  o = o.filter(function(s){ if(s.clave !== "read" && s.clave !== "bb") return true; if(reloj) return false; return reloj = true; }).slice(0, 2);
  return o.length ? "Lo que más pesa: " + lista(o.map(function(s){ return s.porque; })) + "." : "Tus señales están dentro de lo normal para ti.";
}

/* ---------- 4. Qué carga cada ejercicio ---------- */
var CARGA = [
  [/leg raise|core|pallof|plank|crunch|copenhagen|hollow|sit ?up|abdom/, ["core"]],
  [/calf|tibial|pantorrilla/, ["pierna", "tobillo"]],
  [/nordic|femoral|leg curl/, ["pierna", "rodilla"]],
  [/jefferson|good morning|hiperext/, ["espalda", "lumbar"]],
  [/deadlift|peso muerto|\brdl\b/, ["pierna", "espalda", "lumbar", "cadera"]],
  [/hip thrust|puente|glute/, ["pierna", "cadera"]],
  [/clean|snatch|jerk|arranque|envion|cargada|devil|thruster/, ["pierna", "espalda", "hombro", "codo", "lumbar", "cadera", "rodilla"]],
  [/wall ?ball/, ["pierna", "empuje", "hombro", "rodilla", "cadera"]],
  [/overhead squat/, ["pierna", "hombro", "rodilla", "cadera", "lumbar"]],
  [/chest pass/, ["empuje", "hombro", "codo"]],
  [/squat|sentadilla|bulgar|lunge|desplante|leg press|step ?up|prensa/, ["pierna", "rodilla", "cadera"]],
  [/sled push/, ["pierna", "rodilla", "tobillo"]],
  [/sled pull/, ["pierna", "espalda", "lumbar"]],
  [/burpee/, ["pierna", "empuje", "hombro", "rodilla", "tobillo"]],
  [/ski/, ["espalda", "hombro", "codo", "lumbar"]],
  [/row ?erg|remo erg|ergometro/, ["espalda", "pierna", "lumbar"]],
  [/farmer/, ["espalda", "brazos", "codo", "lumbar"]],
  [/bike|bici/, ["pierna", "rodilla"]],
  [/\brun\b|carrera|correr|trote|cinta/, ["pierna", "rodilla", "tobillo", "cadera"]],
  [/tricep|curl|pushdown/, ["brazos", "codo"]],
  [/hspu|handstand|\bhsw\b|push press|strict press|lateral raise|shoulder|hombro/, ["empuje", "hombro", "codo"]],
  [/bench|chest fly|cable fly|\bfly\b|push ?up|\bdips?\b|fondos|\bpress\b|pecho plano/, ["empuje", "hombro", "codo"]],
  [/row|remo|pull|jalon|\blat\b|face|rear delt|encogimiento|shrug|hang|dorsal/, ["espalda", "hombro", "codo"]]
];
function zonasDe(n){ n = sinAcentos(n); for(var i = 0; i < CARGA.length; i++) if(CARGA[i][0].test(n)) return CARGA[i][1]; return []; }
function toca(n, z){ var c = zonasDe(n); return (z || []).some(function(k){ return c.indexOf(k) >= 0; }); }

/* ---------- 5. Cuánto le pega cada señal a cada tipo de bloque ----------
   Dormir poco pega más a la técnica y a la fuerza-resistencia que a la
   potencia y la fuerza máxima; la HRV baja, sobre todo a lo intenso; la
   falta de agua, a lo que dura; el estrés frena la recuperación, así que
   pega al volumen. Comer poco depende de la duración: ver comidaPega(). */
var EFECTO = {
  skill:      { sueno: 1,   hrv: .3, fc: .3, reloj: .5, energia: .6, comida: .2, agua: .3, estres: .6 },
  potencia:   { sueno: .45, hrv: .4, fc: .4, reloj: .6, energia: .7, comida: .3, agua: .3, estres: .4 },
  principal:  { sueno: .3,  hrv: .4, fc: .4, reloj: .5, energia: .5, comida: .3, agua: .25, estres: .3 },
  accesorios: { sueno: .6,  hrv: .6, fc: .5, reloj: .6, energia: .6, comida: .6, agua: .5, estres: .5 },
  workout:    { sueno: .75, hrv: .9, fc: .9, reloj: .8, energia: .8, comida: .9, agua: .8, estres: .4 },
  simulador:  { sueno: .8,  hrv: 1,  fc: 1,  reloj: .9, energia: .9, comida: 1.1, agua: 1, estres: .5 },
  calidad:    { sueno: .7,  hrv: 1,  fc: 1,  reloj: .8, energia: .7, comida: .9, agua: .8, estres: .4 },
  suave:      { sueno: .25, hrv: .25, fc: .3, reloj: .3, energia: .3, comida: .35, agua: .4, estres: .1 },
  movilidad:  {}
};
/* Comer antes mejora lo aeróbico largo (más de 60 min) y las pesas de más de
   45 min; en sesiones cortas casi no cambia el rendimiento. */
function comidaPega(tipo, total){ return total >= ({ principal: 45, accesorios: 45, potencia: 45, skill: 45 }[tipo] || 60) ? 1 : .4; }
var NIVEL = ["Como está", "Con ajuste", "Recortado", "Cambiado"];
var NOMBRE = { movilidad: "Movilidad", potencia: "Potencia", skill: "Skill", principal: "Principal", accesorios: "Accesorios", workout: "Workout", carrera: "Carrera", baseAerobica: "Base aeróbica" };

function limpia(s){ return String(s || "").replace(/\\n/g, "\n"); }
function estaciones(b){
  var t = limpia(b.ejercicios.map(function(e){ return e.name + "\n" + (e.list || []).join("\n"); }).join("\n"));
  return t.split("\n").map(function(l){ return l.replace(/^[-•\s]+/, "").trim(); }).filter(function(l){ return /^est\.?\s*\d/i.test(l); })
    .map(function(l){ var m = l.match(/^est\.?\s*(\d+)\s*:?\s*(.*)$/i), p = m[2].split("+"); return { n: +m[1], texto: (p[1] || p[0]).trim() }; });
}
function tipoDe(b, sesion){
  if(b.clave === "workout") return estaciones(b).length >= 2 || (/simulador/i.test(sesion.titulo || "") && b.ejercicios.length) ? "simulador" : "workout";
  if(b.clave === "carrera") return /z[345]\b|interval|umbral|tempo|series|calidad|fartlek/i.test(textoDe(b)) ? "calidad" : "suave";
  if(b.clave === "baseAerobica") return "suave";
  return b.clave;
}
function textoDe(b){ return b.ejercicios.map(function(e){ return [e.name, e.reps, e.nota, (e.list || []).join(" ")].join(" "); }).join(" "); }
function rpeDe(t){ var m = String(t || "").match(/rpe\s*(\d+(?:[.,]\d)?)(?:\s*[-–a]\s*(\d+(?:[.,]\d)?))?/i); return m ? parseFloat((m[2] || m[1]).replace(",", ".")) : null; }
function demanda(tipo, b, sesion){
  var rpe = rpeDe(b.intensidad) || rpeDe(sesion.intensidad);
  if(tipo === "simulador") return .9 + .06 * (estaciones(b).length || 4);
  if(tipo === "suave") return minutos(b, tipo) >= 60 ? 1.1 : .8;
  return rpe >= 8 ? 1.12 : rpe && rpe <= 6 ? .9 : 1;
}
function minutos(b, tipo){ return tipo === "simulador" ? 9 * (estaciones(b).length || 4) : Math.round(b.min || 0); }

/* La prioridad del día se protege: primero se recorta lo demás. */
function prioridad(B, sesion){
  var o = sinAcentos(sesion.objetivo), tengo = function(k){ return B.some(function(b){ return b.clave === k; }); };
  var pide = /resist|simul|acondic|test/.test(o) ? ["workout", "carrera", "principal"] : /tecnic/.test(o) ? ["skill", "principal"] : /potenc|veloc/.test(o) ? ["potencia", "principal"] : ["principal", "workout", "carrera"];
  return pide.filter(tengo)[0] || (B[0] && B[0].clave) || "";
}

/* ---------- 6. Ajuste concreto, con los números de la sesión ---------- */
function nSets(e){ var m = String(e.sets || "").match(/\d+/); return m ? +m[0] : 0; }
function dosis(e, s){ var n = limpia(e.name).split("\n")[0].replace(/^[-•\s]+/, "").replace(/^\d+x\d+-\s*/, ""); s = s || nSets(e); return (s && e.reps && !/min/i.test(e.reps) ? s + "×" + e.reps + " " : "") + n; }
function plural(n, uno, varios){ return n + " " + (n === 1 ? uno : varios); }
function aprox(e){ return /aproximaci/i.test(e.name); }
function prescribe(b, tipo, nv, info){
  var E = b.ejercicios, rpe = info.rpe, tope = rpe ? "RPE máximo " + Math.max(4, Math.ceil(rpe) - 1) : "deja 3 repeticiones de reserva";
  var quita = info.quita, quedan = E.filter(function(e){ return quita.indexOf(e) < 0; }), e = quedan.filter(function(x){ return !aprox(x); })[0] || quedan[0];
  if(!quedan.length) return { hoy: "No se hace hoy", nota: info.prioridad ? "Pídele a tu coach un cambio que no cargue " + nombres(info.zonaDolor) + "." : "" };
  var s, min = minutos(b, tipo), mm = function(f){ return Math.max(10, Math.round((min >= 15 ? min : 35) * f / 5) * 5) + " min"; };
  if(tipo === "movilidad") return { hoy: "Completa", nota: info.peor >= 3 ? "Hoy es lo que más te conviene: hazla sin prisa." : "" };
  if(tipo === "potencia"){
    s = nSets(e);
    if(nv === 0) return { hoy: "Completa", nota: "" };
    if(nv === 3) return { hoy: "No se hace hoy", nota: "Sin velocidad no hay potencia. Se retoma en la próxima sesión." };
    return { hoy: dosis(e, nv === 1 ? Math.max(2, s - 1) : Math.max(2, Math.round(s / 2))), nota: (nv === 2 ? "Con carga ligera. " : "") + "Descansa completo y termina si baja la velocidad." };
  }
  if(tipo === "skill"){
    if(nv === 0) return { hoy: "Completo", nota: "" };
    if(nv === 3) return { hoy: "No se hace hoy", nota: "Cansado se aprende mal y sube el riesgo de caída." };
    return { hoy: nv === 1 ? "La mitad del tiempo" : "Solo la progresión más fácil", nota: "Hazlo primero, en fresco y con apoyo." };
  }
  if(tipo === "principal"){
    s = nSets(e);
    if(nv === 0) return { hoy: dosis(e), nota: "" };
    if(nv === 1) return { hoy: dosis(e, s > 3 ? s - 1 : s), nota: s > 3 ? "Misma carga: se quita volumen, no peso." : "Mismas series, " + tope + "." };
    if(nv === 2) return { hoy: dosis(e, Math.max(2, Math.round(s * .6))), nota: tope + "." };
    return { hoy: dosis(e, 2), nota: "Ligero y solo por técnica, RPE 5." };
  }
  if(tipo === "accesorios"){
    if(nv === 3) return { hoy: "No se hacen hoy", nota: "Es lo primero que se puede dejar sin perder el objetivo del día." };
    var deja = nv === 2 ? quedan.slice(0, Math.max(1, Math.ceil(quedan.length * .6))) : quedan;
    var menos = nv >= 1 && deja.some(function(x){ return nSets(x) > 2; });
    var fuera = quedan.length - deja.length;
    if(nv === 0) return { hoy: E.length === deja.length ? "Completos" : plural(deja.length, "ejercicio", "ejercicios"), nota: "" };
    return { hoy: (menos ? "1 serie menos en cada uno" : "RPE máximo 7") + (fuera ? ", y solo los primeros " + deja.length : ""), nota: fuera ? "Quedan: " + lista(deja.map(function(x){ return x.name; })) + "." : "Mismas cargas." };
  }
  if(tipo === "simulador"){
    var est = estaciones(b), n = est.length;
    if(!n) return { hoy: ["Completo", "Completo, " + tope, "60 % del volumen, " + tope, "20 a 30 min en Z2"][nv], nota: nv === 3 ? "El simulador se mueve de día: acuérdalo con tu coach." : "" };
    if(nv === 0) return { hoy: plural(n, "octavo", "octavos") + ", completo", nota: "" };
    if(nv === 1) return { hoy: plural(n, "octavo", "octavos") + ", " + tope, nota: "Empieza las primeras carreras controlado; hoy no busques marca." };
    if(nv === 3) return { hoy: "20 a 30 min en Z2, sin simulador", nota: "Así no te daría una medición útil. Muévelo de día: acuérdalo con tu coach." };
    var m = Math.max(2, Math.ceil(n * .6)), z = info.zonas;
    var o = est.map(function(x, i){ return { x: x, p: (toca(x.texto, z) ? 100 : 0) + i }; }).sort(function(a, c){ return a.p - c.p; }).slice(0, m).map(function(q){ return q.x; }).sort(function(a, c){ return a.n - c.n; });
    return { hoy: m + " de " + n + " octavos, " + tope, nota: "Quedan las estaciones " + lista(o.map(function(x){ return String(x.n); })) + ": " + lista(o.map(function(x){ return x.texto.replace(/\s*carga\s+open.*$/i, ""); })) + "." };
  }
  if(tipo === "workout"){
    var t = limpia(e.name).split("\n")[0], dur = (t + " " + (e.reps || "")).match(/(\d+)\s*min/i) || (t + " " + (e.reps || "")).match(/cap\s*(\d+)/i);
    if(nv === 0) return { hoy: "Completo", nota: "" };
    if(nv === 1) return { hoy: "Completo, " + tope, nota: "Ritmo que puedas sostener hasta el final; hoy no busques marca." };
    if(nv === 2) return { hoy: dur ? Math.max(6, Math.round(dur[1] * .65)) + " min en vez de " + dur[1] : "60 % de las rondas", nota: tope + "." };
    return { hoy: "15 a 20 min en Z2, en bici o remo", nota: "Cambia el esfuerzo fuerte por circulación." };
  }
  if(tipo === "calidad"){
    if(nv === 0) return { hoy: "Completa", nota: "" };
    if(nv === 1) return { hoy: "20 % menos de tiempo en la parte fuerte", nota: "Misma intensidad; termina si no sostienes el ritmo." };
    if(nv === 2) return { hoy: mm(.8) + " en Z2", nota: "La parte fuerte pasa a otro día, cuando te recuperes." };
    return { hoy: "15 a 20 min muy suave, o nada", nota: "" };
  }
  if(nv === 0) return { hoy: "Completa", nota: "" };
  if(nv === 1) return { hoy: "Completa, en Z2 baja", nota: "Tienes que poder platicar todo el tiempo." };
  return { hoy: mm(nv === 2 ? .7 : .5) + " muy suave", nota: "" };
}

/* Aprende de la persona: si las sesiones ajustadas le salen más fáciles de lo
   esperado, ajusta menos; si le salen más difíciles, ajusta más. */
function sensible(ctx){
  var r = (ctx.resultados || []).slice(-10); if(r.length < 3) return 1;
  return Math.max(.75, Math.min(1.3, 1 + .06 * r.reduce(function(s, x){ return s + (x === "dificil" ? 1 : x === "facil" ? -1 : 0); }, 0)));
}

/* ---------- 7. Contraste completo ---------- */
var FACTOR = [1, .85, .65, .25];
function analiza(ctx){
  var E = estado(ctx), v = E.grav || {}, m = ctx.manual || {}, h = ctx.hoy || {}, ses = ctx.sesion, S = E.senales || [];
  var out = { estado: E, senales: S, bloques: [], antes: [], faltan: faltan(ctx), manana: "", titulo: "", texto: E.texto, sesion: ses ? ses.titulo : "", alerta: "" };
  if(m.salud === "alarma"){
    out.titulo = "Hoy no entrenes"; out.nivel = "rojo";
    out.alerta = "Dolor en el pecho, mareo o falta de aire sin esfuerzo necesitan atención médica. Si lo sientes ahora, llama a emergencias.";
    out.texto = "Avísale a tu coach y no retomes hasta que te revise un médico."; return out;
  }
  if(m.agua === "cafe"){
    out.titulo = "Hoy no entrenes"; out.nivel = "rojo";
    out.alerta = "La orina café, rojiza o color cola necesita atención médica hoy. Después de un esfuerzo fuerte puede ser daño muscular serio, sobre todo con mucho dolor, músculos hinchados o debilidad.";
    out.texto = "Avísale a tu coach. A veces es por betabel o por una medicina, pero eso lo confirma un médico con un análisis."; return out;
  }
  if(m.salud === "fiebre"){
    out.titulo = "Hoy descansa"; out.nivel = "rojo";
    out.texto = "Con fiebre, el cuerpo cortado o tos de pecho no se entrena, ni suave. Toma líquidos y duerme. Cuando ya no tengas síntomas, vuelve con 10 a 20 min al 60 o 70 % de lo normal; si te sientes bien durante y después, sube poco a poco. Si no mejoras, consulta a un médico."; return out;
  }
  var B = ses ? ses.bloques.filter(function(b){ return b.ejercicios && b.ejercicios.length; }) : [];
  if(!B.length || /descanso total/i.test(ses.titulo || "")){
    out.nivel = E.nivel; out.titulo = ses ? "Hoy toca descanso" : "Hoy no tienes sesión programada";
    out.texto = E.nivel === "verde" ? "Llegas bien. Usa el día para dormir y comer completo." : E.texto + " El descanso es justo lo que necesitas."; out.antes = antes(ctx, [], v); return out;
  }
  var pr = prioridad(B, ses), zMus = v.agujetas ? m.zonasMusculo || [] : [], zDol = v.dolor ? m.zonasDolor || [] : [];
  var man = ctx.manana && ctx.manana.bloques ? ctx.manana.bloques.map(function(b){ return tipoDe(b, ctx.manana); }) : [];
  var total = B.reduce(function(t, b){ return t + minutos(b, tipoDe(b, ses)); }, 0);
  var fuerteManana = man.indexOf("simulador") >= 0 ? "simulador" : man.indexOf("workout") >= 0 ? "workout" : man.indexOf("calidad") >= 0 ? "carrera de calidad" : "";
  B.forEach(function(b){
    var tipo = tipoDe(b, ses), w = EFECTO[tipo] || EFECTO.accesorios, porque = [], s = 0, dem = demanda(tipo, b, ses), aporta = [], cp = comidaPega(tipo, total);
    Object.keys(w).forEach(function(k){ if(v[k]){ var a = v[k] * w[k] * (k === "reloj" && ("sueno" in v || "hrv" in v) ? .5 : 1) * (k === "comida" ? cp : 1); s += a; aporta.push([k, a]); } });
    s *= dem * sensible(ctx); if(m.salud === "resfriado") s += { simulador: 4.2, workout: 3.6, calidad: 4.2, potencia: 1, principal: 1, accesorios: 1.6 }[tipo] || 0;
    if(b.clave === pr) s -= .35;
    var nv = tipo === "movilidad" ? 0 : s < 1.3 ? 0 : s < 3.2 ? 1 : s < 5.5 ? 2 : 3;
    /* El reloj solo no recorta: hace falta que otra señal diga lo mismo. */
    if(v.reloj >= 2 && ((v.hrv || 0) >= 1.5 || (v.sueno || 0) >= 2 || (v.energia || 0) >= 2)) nv = Math.max(nv, { simulador: 2, workout: 2, calidad: 2, accesorios: 2 }[tipo] || 1);
    /* HRV debajo del rango propio: lo intenso pasa a suave. */
    if(v.hrv >= 1.5 && tipo === "calidad") nv = Math.max(nv, 2);
    /* Zonas: solo se toca lo que carga esa zona. */
    var quita = [], cuida = [], dolidos = [];
    if(tipo !== "simulador") b.ejercicios.forEach(function(e){
      var n = e.name + " " + (e.list || []).join(" ") + (b.clave === "carrera" && !/bike|bici|erg/i.test(textoDe(b)) ? " carrera" : "");
      if(tipo !== "movilidad" && toca(n, zDol)){ if(v.dolor >= 3) quita.push(e); else if(v.dolor >= 1.5) cuida.push(e); }
      else if(tipo !== "movilidad" && toca(n, zMus)) dolidos.push(e);
    });
    else {
      var est = estaciones(b), choca = est.filter(function(x){ return toca(x.texto, zDol); }), corre = toca("carrera", zDol);
      if(v.dolor >= 3 && (corre || choca.length > est.length / 2)){ nv = 3; porque.push("la molestia" + de(zDol)); }
      else if(v.dolor >= 1.5 && (corre || choca.length)){ nv = Math.max(nv, 2); porque.push("la molestia" + de(zDol)); }
      if(v.agujetas >= 2.5 && (toca("carrera", zMus) || est.some(function(x){ return toca(x.texto, zMus); }))){ nv = Math.max(nv, 2); porque.push("el dolor muscular" + de(zMus)); }
    }
    if(dolidos.length && v.agujetas >= 2.5 && dolidos.length >= b.ejercicios.length / 2){ nv = Math.max(nv, tipo === "accesorios" ? 2 : 1); porque.push("el dolor muscular" + de(zMus)); }
    if(quita.length) porque.push("la molestia" + de(zDol));
    if(cuida.length){ nv = Math.max(nv, 1); if(!quita.length) porque.push("la molestia" + de(zDol)); }
    /* Mañana hay algo fuerte: hoy no se gasta de más en lo secundario. */
    if(fuerteManana && b.clave !== pr && tipo === "accesorios" && nv === 0 && E.nivel !== "verde"){ nv = 1; porque.push("mañana toca " + fuerteManana); }
    aporta.sort(function(a, c){ return c[1] - a[1]; });
    aporta.slice(0, 2).forEach(function(a){ if(nv && a[1] >= .45) porque.push({ sueno: "el sueño", hrv: "la HRV", fc: "la FC en reposo", reloj: (h.marca === "coros" ? "tu Recovery" : "tu Readiness"), energia: "la energía", comida: "la comida", agua: "la hidratación", estres: "el estrés" }[a[0]]); });
    if(m.salud === "resfriado" && nv) porque.unshift("el resfriado");
    var info = { prioridad: b.clave === pr, zonaDolor: zDol, rpe: rpeDe(b.intensidad) || rpeDe(ses.intensidad), quita: quita, peor: E.nivel === "rojo" ? 3 : E.nivel === "ambar" ? 2 : 0, zonas: zDol.concat(zMus) };
    var P = prescribe(b, tipo, nv, info), notas = P.nota ? [P.nota] : [];
    if(quita.length && quita.length < b.ejercicios.length) notas.push("Quita hoy: " + lista(quita.map(function(e){ return e.name; })) + ".");
    cuida = cuida.filter(function(e){ return !aprox(e); });
    if(cuida.length){
      var para = " Si la molestia pasa de 5 de 10, para. Mañana al despertar debe estar igual que hoy; si amanece peor, baja la carga.";
      if(tipo === "calidad" || tipo === "suave") P = { hoy: "Cámbiala por bici, o la mitad del tiempo en Z2", nota: "" }, notas = [para.trim()];
      else if(tipo === "potencia" || tipo === "principal") P = { hoy: P.hoy + ", con la mitad de la carga", nota: "" }, notas = ["También puedes usar una variante sin dolor." + para];
      else if(tipo === "workout") notas.push("Cambia el movimiento que cargue " + nombres(zDol) + " por uno sin dolor." + para);
      else notas = notas.filter(function(x){ return x !== "Mismas cargas."; }), notas.push("Con la mitad de la carga: " + lista(cuida.map(function(e){ return e.name; })) + "." + para);
    }
    if(quita.length === b.ejercicios.length) nv = 3; else if(quita.length) nv = Math.max(nv, 1);
    /* Opcionales: se decide por lo que cuesta el bloque y cómo llega el
       atleta. El piso escrito en la hoja es referencia, no ley. */
    var op = b.ejercicios.filter(function(e){ return e.opcional; })[0], quitado = false;
    if(op){
      var mp = String(op.nota || "").match(/superior a\s*(\d+)/i), piso = mp ? +mp[1] : null, suave = tipo === "suave";
      var va = suave ? nv < 3 && !(v.dolor >= 3 && quita.length) && (v.salud || 0) < 1.5 : nv < 2;
      if(!va){ nv = 3; P = { hoy: "No se hace hoy", nota: "" }; quitado = true; notas = ["Es opcional y hoy cuesta más de lo que aporta."]; }
      else if(suave && !cuida.length){
        var corto = fuerteManana || E.nivel !== "verde", mn = minutos(b, tipo), tope2 = Math.min(mn, corto ? 20 : mn);
        P.hoy = tope2 < mn ? "Sí, " + tope2 + " min muy suave" : corto ? "Sí, " + mn + " min muy suave" : "Sí, completa";
        notas = [corto ? "A este ritmo casi no cansa. Que puedas platicar todo el tiempo; si te cuesta, termina." : "Que puedas platicar todo el tiempo."];
        if(corto){ nv = Math.max(nv, 1); if(!porque.length && fuerteManana) porque.push("lo que toca mañana"); }
      }
      if(piso !== null && esNum(h.read) && va !== (h.read > piso)) notas.push("La hoja pide " + (h.marca === "coros" ? "Recovery" : "Readiness") + " de " + piso + ", pero ese número solo no decide.");
    }
    out.bloques.push({ clave: b.clave, tipo: tipo, nombre: tipo === "simulador" ? "Simulador" : NOMBRE[b.clave] || b.nombre, prioridad: b.clave === pr, opcional: !!op, nv: nv, etiqueta: quitado || /^No se hace/.test(P.hoy) ? "Hoy no" : NIVEL[nv], programado: programado(b, tipo), hoy: P.hoy, notas: notas, porque: porque.filter(function(x, i, a){ return a.indexOf(x) === i; }).slice(0, 3), min: minutos(b, tipo), fuera: quitado || /^No se hace/.test(P.hoy) });
  });
  out.bloques.sort(function(a, b){ return (b.tipo === "simulador") - (a.tipo === "simulador"); });
  /* Si lo fuerte ya se cambió por Z2, la base aeróbica sería repetirlo. */
  if(out.bloques.some(function(b){ return b.nv === 3 && !b.fuera && /Z2/.test(b.hoy); })) out.bloques.forEach(function(b){ if(b.clave === "baseAerobica"){ b.nv = 3; b.fuera = true; b.etiqueta = "Hoy no"; b.hoy = "No se hace hoy"; b.notas = ["Ya la cubre el Z2 de esta sesión."]; b.porque = []; } });
  tiempo(out, m, ses);
  var P0 = out.bloques.filter(function(b){ return b.prioridad; })[0], act = out.bloques.filter(function(b){ return b.tipo !== "movilidad" && !b.opcional; });
  var peor = Math.max.apply(null, act.map(function(b){ return b.nv; }).concat(0)), np = P0 ? P0.nv : peor;
  out.nivel = np >= 3 ? "rojo" : peor >= 1 ? "ambar" : "verde";
  out.titulo = np >= 3 ? "Hoy cambia la parte fuerte" : np === 2 ? "Haz la sesión recortada" : peor >= 2 ? "Cuida lo principal y recorta lo demás" : peor === 1 ? "Haz la sesión con ajustes ligeros" : "Haz la sesión completa";
  if(np === 0 && peor === 0 && E.nivel === "ambar") out.texto = E.texto + " Esta sesión lo aguanta sin cambios.";
  if(out.bloques.some(function(b){ return b.porque[0] === "el tiempo que tienes"; })) out.texto += " Va ordenada para que quepa en " + m.tiempo + " min.";
  if(fuerteManana) out.manana = "Mañana toca " + (fuerteManana === "simulador" ? "simulador" : fuerteManana) + (ctx.manana.titulo && fuerteManana === "simulador" ? " (" + ctx.manana.titulo.replace(/^simulador\s*/i, "") + ")" : "") + ": " + (E.nivel === "verde" ? "cena completo y duerme bien." : "hoy no agregues nada fuerte, cena completo y duerme temprano.");
  out.antes = antes(ctx, out.bloques, v);
  return out;
}
function programado(b, tipo){
  var E = b.ejercicios;
  if(tipo === "simulador"){ var n = estaciones(b); return n.length ? plural(n.length, "octavo", "octavos") + ": estaciones " + lista(n.map(function(x){ return String(x.n); })) : "Simulador"; }
  if(tipo === "workout") return limpia(E[0].name).split("\n")[0].trim();
  if(E.length === 1) return dosis(E[0]) + (/min/i.test(E[0].reps || "") ? ", " + E[0].reps : "");
  var p = E.filter(function(e){ return !aprox(e); }); if(tipo === "potencia" || tipo === "principal") return lista(p.slice(0, 2).map(function(e){ return dosis(e); })) + (p.length > 2 ? " y más" : "");
  return plural(E.length, "ejercicio", "ejercicios");
}
/* Tiempo disponible: entra primero la prioridad; lo que no cabe, sale. */
function tiempo(out, m, ses){
  if(!esNum(m.tiempo)) return;
  var cal = Math.round(ses.minCalentamiento || 8), libre = m.tiempo - cal, dur = function(b){ return b.fuera ? 0 : b.min * FACTOR[b.nv] + 2; };
  if(out.bloques.reduce(function(s, b){ return s + dur(b); }, 0) <= libre + 5) return;
  var va = { potencia: 1, skill: 2, principal: 3, simulador: 3, workout: 4, calidad: 4, accesorios: 5, suave: 6, movilidad: 7 };
  out.bloques.slice().sort(function(a, b){ return (b.prioridad - a.prioridad) || va[a.tipo] - va[b.tipo]; }).forEach(function(b){
    if(b.fuera) return; var d = dur(b);
    if(d <= libre){ libre -= d; return; }
    if(b.tipo === "movilidad"){ b.hoy = "Solo 5 min, dentro del calentamiento"; b.nv = 2; b.etiqueta = NIVEL[2]; b.notas = []; b.porque = ["el tiempo que tienes"]; return; }
    if((b.prioridad || ["accesorios", "suave"].indexOf(b.tipo) >= 0) && libre >= 10){ b.hoy = "Solo " + Math.floor(libre / 5) * 5 + " min" + (b.tipo === "accesorios" ? ": los primeros ejercicios" : ""); b.nv = Math.max(b.nv, 2); b.etiqueta = NIVEL[b.nv]; b.notas = []; libre = 0; }
    else { b.hoy = "No se hace hoy"; b.nv = 3; b.etiqueta = "Hoy no"; b.fuera = true; b.notas = []; }
    b.porque = ["el tiempo que tienes"];
  });
}
function antes(ctx, B, v){
  var m = ctx.manual || {}, t = [], fuerte = B.some(function(b){ return ["simulador", "workout", "calidad"].indexOf(b.tipo) >= 0 && b.nv < 3; }), kg = ctx.pesoKg;
  if(m.comida === "nada" || m.comida === "ligero" && fuerte) t.push(esNum(kg) && kg > 35 && kg < 200 ? "Come algo con carbohidratos 1 a 2 horas antes: cerca de " + Math.round(kg / 5) * 5 + " g, como pan, arroz, avena o plátano." : "Come algo con carbohidratos 1 a 2 horas antes: pan, arroz, avena o plátano.");
  if(m.comida === "nada" && esNum(m.energia) && m.energia <= 3) t.push("La poca energía puede ser por no haber comido: come y vuelve a contestar en una hora.");
  if(v.agua) t.push((esNum(kg) && kg > 35 && kg < 200 ? "Toma de " + Math.round(kg * 5 / 50) * 50 + " a " + Math.round(kg * 10 / 50) * 50 + " ml de agua" : "Toma de 350 a 700 ml de agua") + " en las 2 a 4 horas antes, a sorbos. Basta con que la orina quede amarillo claro.");
  if(m.salud === "resfriado" && B.length) t.push("Empieza con 10 a 20 min suaves. Si te falta el aire, te mareas o te sientes peor, termina.");
  if(v.agujetas >= 2.5) t.push("Si el dolor muscular es mucho mayor de lo esperado, el músculo está hinchado o la orina sale café, no entrenes y ve al médico.");
  if(v.sueno >= 2 && B.length) t.push("Entrena lo más temprano que puedas: el efecto de dormir poco crece con las horas despierto. Alarga el calentamiento 5 min.");
  if(v.sueno >= 2) t.push("Si puedes, toma una siesta de 20 a 30 min.");
  if(v.dolor >= 3) t.push("Una molestia de 6 o más no se entrena. Si sigue mañana, que la revise un fisioterapeuta o un médico.");
  if(v.estres >= 2) t.push("Empieza con 3 min de respiración lenta por la nariz.");
  return t;
}
function faltan(ctx){
  var h = ctx.hoy || {}, m = ctx.manual || {}, f = [];
  if(!esNum(h.suenoH)) f.push("horas de sueño");
  if(!esNum(h.hrv)) f.push("HRV"); else if(!rangoHrv(ctx)) f.push("7 días de HRV para saber tu rango");
  if(!esNum(h.fc)) f.push("FC en reposo"); else if(!base(ctx.historial, ctx.fecha, "fc").listo) f.push("7 días de FC en reposo");
  if(!esNum(h.read)) f.push(h.marca === "coros" ? "Recovery" : "Readiness");
  if(!esNum(h.acwr)) f.push("carga de la semana");
  if(!m.salud) f.push("tus respuestas");
  return f;
}
/* Una línea para el registro del día («Ajuste aplicado»). */
function resumen(R){
  if(!R || !R.titulo) return "";
  var b = R.bloques.filter(function(x){ return x.nv > 0; }).map(function(x){ return x.nombre + ": " + x.hoy; });
  return R.titulo + (b.length ? ". " + b.join("; ") : "") + ".";
}
var API = { sensible: sensible, estado: estado, analiza: analiza, resumen: resumen, base: base, rangoHrv: rangoHrv, zonasDe: zonasDe, ZONAS: ZONAS };
if(typeof module !== "undefined" && module.exports) module.exports = API; else g.Contraste = API;
})(typeof window !== "undefined" ? window : this);
