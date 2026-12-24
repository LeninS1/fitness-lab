/* Objetivo del movimiento (24 Dic 2026, idea de Lenin). Hay dos lógicas:

   Rendimiento: cumplir el gesto con el menor esfuerzo.
   Aislamiento: que una zona haga la mayor parte del trabajo. Gastar ahí es
   lo que se busca; lo que está mal es repartirlo o acortar el recorrido.

   El objetivo es de la intención, no solo del movimiento: cada uno trae uno
   de inicio y se puede cambiar. Los gestos rápidos, HYROX y la halterofilia
   solo son de rendimiento.

   Zona = articulación. El modelo no separa músculos: dice cuánto hace la
   cadera, no cuánto el glúteo.

   Reparto: trabajo mecánico de cada articulación, Σ|M·Δθ| del ciclo, entre el
   de todas (Winter §6.0). Quien solo sostiene no hace trabajo: en un curl la
   espalda carga, pero lo hace el codo. Es cuasiestático. Decisión HML. */
(function(){
"use strict";
const ARTS = ["tobillo", "rodilla", "cadera", "hombro", "codo"], N = 24;
const FAMILIAS = ["sentadillas", "desplantes", "traccion", "press", "cadera", "brazos", "manos", "kb", "core"];
const SOLO_RENDIR = ["sdhp", "mbClean", "pushPress", "pushJerk", "dbPushPress", "dbThruster"];
const AISLA = { bicepsCurl:"codo", hammerCurl:"codo", overheadTriceps:"codo", tricepsPushdown:"codo", frontRaise:"hombro", facePull:"hombro", legExtension:"rodilla", calfRaise:"tobillo",
  hipThrust:"cadera", gluteBridge:"cadera", rdl:"cadera", goodMorning:"cadera", singleLegRdl:"cadera", bulgarianSquat:"cadera",
  bentRow:"hombro", pendlayRow:"hombro", dbRow:"hombro", seatedRow:"hombro", latPulldown:"hombro", benchPress:"hombro", dbBenchPress:"hombro", inclineBenchPress:"hombro", backExtension:"cadera" };
const DE_FAMILIA = { sentadillas:"rodilla", desplantes:"cadera", traccion:"cadera", press:"hombro", cadera:"cadera", brazos:"codo", manos:"hombro", kb:"rodilla", core:"cadera" };
/* Codos que se abren hacia los lados: de perfil ese giro no se ve. De
   frente sí, pero el reparto entre hombro y codo depende de cuánto se empuja la
   barra de lado, y eso no lo da un video (PMC10458411): sigue sin dato. */
const FUERA_DE_PLANO = ["benchPress", "dbBenchPress", "inclineBenchPress", "facePull", "latPulldown", "pullUp", "chestToBar", "strictBarMuscleUp", "strictRingMuscleUp", "hspu", "shoulderPress", "dbShoulderPress", "sotsPress"];
const puesto = PerfilAtleta.sesion.leer("objetivos") || {};
const mv = k => MOVIMIENTOS[k];
function puede(k){ const m = mv(k); return !!(m && m.carpeta !== "patrones" && FAMILIAS.includes(m.familia) && !SOLO_RENDIR.includes(k) && !m.balistico && !m.desplaza && !MotorHML.rapido(k)); }
const modo = k => !puede(k) ? "rendimiento" : puesto[k] && puesto[k].modo || (AISLA[k] ? "aislamiento" : "rendimiento");
const zona = k => puesto[k] && puesto[k].zona || AISLA[k] || DE_FAMILIA[(mv(k) || {}).familia] || "cadera";
const aisla = k => modo(k) === "aislamiento" ? zona(k) : null;
/* Lo que recibe la búsqueda de postura: «aislar:zona» o lo elegido en Técnica óptima. */
let rendir = false; // la búsqueda al aislar arranca también de la postura de menor esfuerzo
const vigente = k => rendir ? "equilibrado" : aisla(k) ? "aislar:" + zona(k) : estadoOpt.objetivo;
function poner(k, x){ if (!puede(k)) return; puesto[k] = Object.assign({}, puesto[k], x); compartir("objetivos", puesto); }
/* Lo que cambia la técnica ideal vale también para el Panel, que la reproduce:
   se guarda en la sesión y se avisa a la otra pestaña. */
function compartir(k, dato){ PerfilAtleta.sesion.guardar(k, dato); EnlaceHML.enviar({ tipo:"ajuste", k, dato }); }
EnlaceHML.recibir(m => { if (!m || m.tipo !== "ajuste" || !["objetivos", "protege"].includes(m.k)) return; PerfilAtleta.sesion.guardar(m.k, m.dato);
  if (m.k === "objetivos"){ Object.keys(puesto).forEach(k => delete puesto[k]); Object.assign(puesto, m.dato); }
  else if (["equilibrado", "cadera", "rodilla"].includes(m.dato)) estadoOpt.objetivo = m.dato;
  if (estadoOpt.resultado) pintarOptimizador(optimizarTecnica(estadoMov.nombre)); actualizar(); });
/* Cómo se nombra la técnica ideal vigente, igual en las dos páginas. */
const rotulo = k => aisla(k) ? "aísla " + zona(k) : "menor esfuerzo" + (estadoOpt.objetivo === "equilibrado" || modo(k) === "aislamiento" ? "" : ", protege " + estadoOpt.objetivo);
/* Costo de una postura al aislar: lo que NO cae en la zona, de 0 a 200. */
const costo = (zonaM, resto) => { const t = Math.abs(zonaM) + resto.reduce((s, x) => s + Math.abs(x), 0); return t > 1 ? 200 * (1 - Math.abs(zonaM) / t) : 200; };
const vuelta = a => a - 360 * Math.round(a / 360);
/* muestras: [{a:{tobillo..codo}, M:[_, tobillo..codo]}]. Devuelve la parte de cada una, 0-1, o null. */
function repartir(muestras){
  const W = {}; let total = 0;
  ARTS.forEach((n, j) => { let w = 0, hay = 0; for (let i = 1; i < muestras.length; i++){ const p = muestras[i - 1], q = muestras[i]; if (!p.M || !q.M) continue; const m0 = p.M[j + 1], m1 = q.M[j + 1], a0 = p.a[n], a1 = q.a[n];
      if ([m0, m1, a0, a1].some(x => x === null || x === undefined || !isFinite(x))) continue; hay++; w += Math.abs((m0 + m1) / 2 * vuelta(a1 - a0) * Math.PI / 180); }
    W[n] = hay > muestras.length / 2 ? w : null; if (W[n] !== null) total += w; });
  if (!(total > 1)) return null; ARTS.forEach(n => { if (W[n] !== null) W[n] /= total; }); return W;
}
let cache = { k:"" };
/* Reparto de la técnica ideal vigente. */
function reparto(){
  const k = estadoMov.nombre, m = mv(k); if (!m || m.carpeta === "patrones" || MotorHML.rapido(k) || FUERA_DE_PLANO.includes(k) || !pesoPropioMj()) return null;
  const firma = k + TecnicaIdeal.clave() + (estado.mano.lenCm || ""); if (cache.k === firma) return cache.r;
  const t = estadoMov.t, o = estadoMov.offsets, S = []; estadoMov.offsets = [0, 0, 0, 0, 0, 0];
  try { for (let i = 0; i <= N; i++){ estadoMov.t = i / N; aplicarPoseMovimiento(); S.push({ a:sinDato(angulosArticulares()), M:momentosTotales() }); } }
  finally { estadoMov.t = t; estadoMov.offsets = o; aplicarPoseMovimiento(); }
  cache = { k:firma, r:repartir(S) }; return cache.r;
}
const sinDato = a => { const m = movimientoActual(), b = Object.assign({}, a); if (m.tobilloSinDato) b.tobillo = null; if (m.hombroSinDato) b.hombro = null; return b; };
/* Por qué no hay reparto, en palabras. */
const motivo = k => fuerzaAnulada() ? "Sin dato en patrones." : MotorHML.rapido(k) ? "Sin dato en gestos rápidos." : FUERA_DE_PLANO.includes(k) ? "Sin dato: entre hombro y codo depende de cuánto empujas la barra de lado, y eso no se ve en video."
  : !(estado.masaKg > 0) ? "Sin dato: falta el peso del cuerpo." : mv(k).dirF && !(estado.F > 0) ? "Sin dato: falta la fuerza." : "Sin dato: aquí no hay recorrido, solo se sostiene.";
window.ObjetivoHML = { compartir, rotulo, comoRendimiento(fn){ rendir = true; try { return fn(); } finally { rendir = false; } }, motivo, fuera:k => FUERA_DE_PLANO.includes(k), ARTS, N, puede, modo, zona, aisla, vigente, poner, costo, repartir, reparto, firma:() => JSON.stringify(puesto) };
})();
