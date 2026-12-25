/* Técnica ideal — postura de menor esfuerzo para las medidas del atleta
   (23 Dic 2026). Cubre sentadillas (solo cuerpo, air, front, overhead) y
   salidas del suelo (deadlift, sumo high pull, balón). Los demás
   movimientos siguen resueltos por geometría.

   No copia la postura de nadie: busca, para ESTAS longitudes, ESTA
   capacidad y ESTA carga, entre las posturas que
   1. cumplen el movimiento: cadera bajo la rodilla, o manos a la altura
      del implemento con brazos rectos;
   2. no pasan de la capacidad medida ni del marco Norkin;
   3. dejan el centro de masa de cuerpo + carga sobre el mediopié
      (equilibrio: Craig §5.9; Knudson cap. 7; Winter cap. 4);
   la de menor costo de momentos en tobillo, rodilla y cadera, con el
   objetivo elegido en «Técnica óptima».
   Si no se puede cumplir completo, cede en este orden y lo dice: primero
   sube el rango (menos profundidad o implemento elevado) y dentro de él
   acerca el equilibrio lo más posible al mediopié.

   Es estática: no incluye velocidad ni fuerza muscular r(θ). Sin peso en
   el perfil la carga no entra al equilibrio (proporción desconocida). */
(function(){
"use strict";
const MARGEN_BASE = 0.02;   // m que el CM guarda del borde del pie
const PASO_EQUILIBRIO = 0.02; // m: diferencias menores se deciden por esfuerzo
const FEMUR_FONDO = 92;     // ° contra la vertical: cadera apenas bajo la rodilla
const DISCO = 0.225, AGARRE = 0.09, BALON = 0.17, MANO_BALON = 0.07; // m
const PIERNA_FRENTE = 0.04; // m del eje de la tibia a la barra
const DESVIO = 0.03;        // m que el implemento puede salir al frente del mediopié
const grados = r => r * 180 / Math.PI;
const cache = new Map();
/* Todo lo que cambia la respuesta. */
function clave(){
  return JSON.stringify([ESLABONES.map(e => e.len), estado.capacidad, estado.masaKg, estado.sexo,
    estado.modo === "peso" ? estado.F : null, estadoOpt.objetivo, estado.origenes, ObjetivoHML.firma()]);
}
function guardado(nombre, calcular){
  const k = nombre + clave();
  if (!cache.has(k)){ if (cache.size > 60) cache.clear(); cache.set(k, calcular()); }
  return cache.get(k);
}
function contexto(nombre){
  const mov = MOVIMIENTOS[nombre], L = largosM();
  const conCarga = mov.carpeta !== "patrones" && mov.puntoTipo !== "com" && estado.modo === "peso" && estado.F > 0 && estado.masaKg > 0;
  return { mov, L, tobY:Math.max(0.05, L[0] * 0.33), mediopie:L[0] * 0.20,
    base:[-0.30 * L[0] + MARGEN_BASE, 0.70 * L[0] - MARGEN_BASE],
    masa:{ masaKg:estado.masaKg || 1, sexo:estado.sexo || "hombre", F:conCarga ? estado.F : 0 } };
}
const evaluar = (nombre, pose, c) => momentosPose(nombre, pose, c.masa);
/* Brazos de cada sentadilla; s = profundidad 0-1. */
const brazosDe = {
  sentadilla:() => [-20, 115],                              // barra atrás o manos libres
  compAirSquat:(p3, s) => [5 + 77 * s, 11 + 77 * s],        // contrapeso al frente
  compFrontSquat:p3 => [100 + p3 * 0.4, 245 + p3 * 0.4],    // rack
  compMbClean:p3 => [100 + p3 * 0.4, 245 + p3 * 0.4],
  compOverheadSquat:() => [179, 183]              // brazo vertical: la barra no se va al frente al bajar
};
/* Tronco que deja el CM del sistema en xObjetivo. Inclinar el tronco
   siempre lo lleva al frente: basta bisección. */
function troncoEnEquilibrio(nombre, p1, p2, s, x, c){
  const brazos = brazosDe[c.mov.resolver], cm = p3 => evaluar(nombre, [p1, p2, p3, ...brazos(p3, s)], c).comX;
  let a = -15, b = 85;
  if (cm(a) >= x) return a; if (cm(b) <= x) return b;
  for (let i = 0; i < 18; i++){ const m = (a + b) / 2; cm(m) < x ? a = m : b = m; }
  return (a + b) / 2;
}
const topeDe = (art, mov) => { const k = estado.capacidad[art + "_" + mov]; return k > 0 ? k : RANGOS_NORKIN[art][mov]; };
/* Entre candidatas: equilibrio por escalones y luego menor costo. */
function elegir(lista, c){
  if (!lista.length) return null;
  const escalon = q => Math.floor(Math.abs(q.comX - c.mediopie) / PASO_EQUILIBRIO), e = Math.min(...lista.map(escalon));
  const parejas = lista.filter(q => escalon(q) === e).sort((a, b) => a.costo - b.costo);
  const banda = parejas[0].costo * 0.05;
  return Object.assign({ banda, cerca:parejas.filter(q => q.costo <= parejas[0].costo + banda), candidatas:lista.length }, parejas[0]);
}
function fondoSentadilla(nombre){ return guardado("s" + nombre, () => {
  const c = contexto(nombre), brazos = brazosDe[c.mov.resolver], capT = topeDe("tobillo", "dorsiflexion"), capC = topeDe("cadera", "flexion");
  let n = 0;
  for (let prof = 1; prof >= 0.3; prof -= 0.02){
    const lista = [], p2 = -FEMUR_FONDO * prof;
    for (let p1 = 0; p1 <= capT + 1e-9; p1 += 1){ n++;
      const p3 = Math.min(troncoEnEquilibrio(nombre, p1, p2, 1, c.mediopie, c), capC + p2);
      const pose = [p1, p2, p3, ...brazos(p3, 1)]; if (poseViola(c.mov, pose)) continue;
      const r = evaluar(nombre, pose, c); if (r.comX < c.base[0] || r.comX > c.base[1]) continue;
      lista.push({ pose, Mj:r.Mj, comX:r.comX, hipY:r.hipY, costo:costoPose(ObjetivoHML.vigente(nombre), r.Mj) });
    }
    const m = elegir(lista, c); if (m) return Object.assign(m, { rango:prof, combinaciones:n });
  }
  return null; }); }
/* Ciclo de la sentadilla: tibia y fémur avanzan juntos y el tronco
   mantiene el equilibrio, que pasa de la postura de pie al fondo. */
function sentadilla(nombre, s){
  const f = fondoSentadilla(nombre); if (!f) return null;
  const c = contexto(nombre), brazos = brazosDe[c.mov.resolver], N = 40;
  const T = guardado("t" + nombre, () => {
    const dePie = evaluar(nombre, [0, 0, 0, ...brazos(0, 0)], c).comX, t = [];
    for (let k = 0; k <= N; k++){ const u = k / N; t.push(k === 0 ? 0 : k === N ? f.pose[2]
      : troncoEnEquilibrio(nombre, u * f.pose[0], u * f.pose[1], u, dePie + (f.comX - dePie) * u, c)); }
    return t; });
  const x = Math.max(0, Math.min(1, s)) * N, i = Math.min(N - 1, Math.floor(x)), p3 = T[i] + (T[i + 1] - T[i]) * (x - i);
  return { pose:[s * f.pose[0], s * f.pose[1], p3, ...brazos(p3, s)], rango:f.rango };
}
/* Salida del suelo: brazos rectos al implemento, tibia sin estorbar. */
function salidaSuelo(nombre){ return guardado("d" + nombre, () => {
  const c = contexto(nombre), [, l1, l2, l3, l4, l5] = c.L, brazo = (l4 + l5) * 0.999, esBalon = c.mov.dibujo === "balon";
  const centro = esBalon ? BALON : DISCO, manoY = esBalon ? MANO_BALON : AGARRE;
  const capT = topeDe("tobillo", "dorsiflexion"), sin = a => Math.sin(rad(a)), cos = a => Math.cos(rad(a));
  let n = 0;
  for (let alto = 0; alto <= 0.6; alto += 0.02){
    const lista = [], yB = centro + alto, y = yB + manoY;
    for (let p1 = 0; p1 <= capT + 1e-9; p1 += 1){
      const rod = { x:l1 * sin(p1), y:c.tobY + l1 * cos(p1) };
      // La barra va sobre el mediopié, o pegada a la tibia si esta lo pasa.
      const x = Math.max(c.mediopie, yB < rod.y ? (yB - c.tobY) * Math.tan(rad(p1)) + PIERNA_FRENTE : 0);
      if (x > c.mediopie + DESVIO) continue; // más tibia sacaría la barra del mediopié
      for (let p2 = -20; p2 >= -105; p2 -= 1){ n++;
        const cad = { x:rod.x + l2 * sin(p2), y:rod.y + l2 * cos(p2) }, dx = x - cad.x, dy = y - cad.y, d = Math.hypot(dx, dy);
        if (d >= l3 + brazo || d <= Math.abs(l3 - brazo)) continue;
        // Hombro: cruce de tronco y brazo recto, del lado de arriba.
        const p3 = grados(Math.atan2(dx, dy) - Math.acos((l3 * l3 + d * d - brazo * brazo) / (2 * l3 * d)));
        if (p3 < 0 || p3 > 85) continue;
        const h = { x:cad.x + l3 * sin(p3), y:cad.y + l3 * cos(p3) }, [a4, a5] = ikBrazo(x - h.x, y - h.y, l4, l5), pose = [p1, p2, p3, a4, a5];
        // Hombro sobre la barra o apenas delante; nunca detrás: el brazo recto la separaría de la pierna.
        if (h.x < x - 0.01 || h.x > x + 0.10 || h.y < cad.y || poseViola(c.mov, pose)) continue;
        const r = evaluar(nombre, pose, c); if (r.comX < c.base[0] || r.comX > c.base[1]) continue;
        lista.push({ pose, Mj:r.Mj, comX:r.comX, hipY:r.hipY, barraX:x, elevado:alto, costo:costoPose(ObjetivoHML.vigente(nombre), r.Mj) });
      }
    }
    const m = elegir(lista, c); if (m) return Object.assign(m, { combinaciones:n });
  }
  return null; }); }
/* Dips: la muñeca está fija y el CM de cuerpo + lastre queda en su
   vertical; si no, el cuerpo se balancearía. Fondo: brazo paralelo al
   suelo. Se busca la inclinación del cuerpo con menos momento en hombro y
   codo que respete la extensión de hombro del atleta. */
function antebrazoEnEquilibrio(nombre, th, p4, c){
  const dif = p5 => { const r = evaluar(nombre, [th, th, th, p4, p5], c); return r.comX - r.pts[5].x; };
  let a = p4, b = p4 + 150; if (dif(a) * dif(b) > 0) return null;
  const signo = Math.sign(dif(a));
  for (let i = 0; i < 20; i++){ const m = (a + b) / 2; Math.sign(dif(m)) === signo ? a = m : b = m; }
  return (a + b) / 2;
}
function fondoDips(nombre){ return guardado("p" + nombre, () => {
  const c = contexto(nombre); let n = 0;
  for (let prof = 1; prof >= 0.3; prof -= 0.02){ const lista = [];
    for (let th = 0; th <= 60; th += 1){ n++;
      const p4 = -90 * prof, p5 = antebrazoEnEquilibrio(nombre, th, p4, c); if (p5 === null) continue;
      const pose = [th, th, th, p4, p5]; if (poseViola(c.mov, pose)) continue;
      const r = evaluar(nombre, pose, c), H = Math.abs(r.Mj.hombro), K = Math.abs(r.Mj.codo);
      lista.push({ pose, Mj:r.Mj, comX:r.comX, hipY:r.hipY, costo:ObjetivoHML.aisla(nombre) ? costoPose(ObjetivoHML.vigente(nombre), { hombro:H, codo:K }) : Math.max(H, K) + 0.1 * (H + K) }); }
    if (lista.length){ lista.sort((a, b) => a.costo - b.costo); const banda = lista[0].costo * 0.05;
      return Object.assign({ banda, cerca:lista.filter(q => q.costo <= lista[0].costo + banda), candidatas:lista.length, rango:prof, combinaciones:n }, lista[0]); }
  }
  return null; }); }
function dips(nombre, s){
  const f = fondoDips(nombre); if (!f) return null;
  const c = contexto(nombre), N = 40, T = guardado("pt" + nombre, () => Array.from({ length:N + 1 }, (_, k) => {
    const u = k / N; return antebrazoEnEquilibrio(nombre, u * f.pose[0], u * f.pose[3], c) ?? u * f.pose[4]; }));
  const x = Math.max(0, Math.min(1, s)) * N, i = Math.min(N - 1, Math.floor(x)), th = s * f.pose[0];
  return { pose:[th, th, th, s * f.pose[3], T[i] + (T[i + 1] - T[i]) * (x - i)], rango:f.rango };
}
const SENTADILLAS = ["sentadilla", "compAirSquat", "compFrontSquat", "compOverheadSquat"], SUELO = ["compDeadlift", "compSdhp", "compMbClean"];
const tipo = nombre => { const r = MOVIMIENTOS[nombre] && MOVIMIENTOS[nombre].resolver; return SENTADILLAS.includes(r) ? "sentadilla" : SUELO.includes(r) ? "suelo" : r === "dips" ? "dips" : null; };
const optima = nombre => tipo(nombre) === "sentadilla" ? fondoSentadilla(nombre) : tipo(nombre) === "suelo" ? salidaSuelo(nombre) : tipo(nombre) === "dips" ? fondoDips(nombre) : null;
/* Una línea para el panel: cómo salió y qué tuvo que ceder. */
function nota(nombre){
  if (MOVIMIENTOS[nombre].resolver === "guion") return MotorHML.nota(nombre);
  const o = optima(nombre); if (!tipo(nombre)) return "por geometría" + (ObjetivoHML.aisla(nombre) ? " · aísla " + ObjetivoHML.zona(nombre) : "");
  if (!o) return "sin postura válida";
  const cede = o.rango < 0.995 ? "profundidad " + Math.round(o.rango * 100) + "%" : o.elevado > 0.005 ? "sale " + Math.round(o.elevado * 100) + " cm arriba del suelo" : "";
  return (tipo(nombre) === "dips" && !ObjetivoHML.aisla(nombre) ? "menor esfuerzo" : ObjetivoHML.rotulo(nombre)) + (cede ? " · " + cede : "");
}
window.TecnicaIdeal = { sentadilla, dips, fondoSentadilla, salidaSuelo, optima, tipo, nota, clave,
  momentoClave:nombre => MOVIMIENTOS[nombre] && MOVIMIENTOS[nombre].resolver === "guion" ? MotorHML.fase(nombre) : tipo(nombre) === "suelo" ? 0 : 0.5 };
})();
