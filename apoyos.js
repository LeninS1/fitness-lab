/* Apoyos y cargas — regla general del mecanismo (23 Dic 2026, Lenin).
   El cuerpo puede apoyarse en los pies, las manos, la pelvis o en dos
   lugares a la vez, y el peso puede nacer en los hombros, la cadera o las
   manos. El momento en una articulación es el de todo lo que está del lado
   LIBRE, el que no pasa por el apoyo (cuerpo libre: Craig §5.9; Winter
   §5.1). Con el apoyo fijo en los pies da lo mismo que siempre.

   Cadena: 0 tobillo, 1 rodilla, 2 cadera, 3 hombro, 4 codo, 5 muñeca,
   6 agarre. Una carga en el eslabón i va en k = i − 0.5; en la
   articulación j, en k = j. Dos apoyos (hip thrust, lagartija): se
   reparten el peso por equilibrio, con reacciones verticales; la fricción
   entre ambos no se conoce y se declara como supuesto.
   Signo: + antihorario, momento de lo distal (hacia la mano), por lado. */
(function(){
"use strict";
const LUGAR = { pies:0, pelvis:2, espalda:3, manos:5 };
const TEXTO = { pies:"pies", pelvis:"pelvis", espalda:"espalda alta", manos:"manos" };
const ORIGEN = {
  hombro:{ punto:3, texto:"Hombros" }, cadera:{ punto:2, texto:"Cadera" },
  agarre:{ punto:5, texto:"Manos" }, codo:{ punto:4, texto:"Codos" } };
const cruz = (c, o) => (c.p.x - o.x) * c.fy - (c.p.y - o.y) * c.fx + (c.mz || 0); // mz: inercia de giro, si la hay
/* cargas: [{k, p:{x,y}, fx, fy}]. Devuelve momento total en 0..5. */
function momentos(pts, cargas, soportes){
  const n = Math.min(6, pts.length), S = soportes.map(s => LUGAR[s]).sort((a, b) => a - b);
  const suma = (o, lado) => cargas.reduce((m, c) => lado(c.k) ? m + cruz(c, o) : m, 0);
  if (S.length === 1){
    const s = S[0];
    return pts.slice(0, n).map((o, j) => j >= s && !(j === s && s === 5) ? suma(o, k => k > j) : -suma(o, k => k < j));
  }
  const [a, b] = S, d = pts[b].x - pts[a].x; if (Math.abs(d) < 0.05) return null;
  const Rb = -suma(pts[a], () => true) / d;
  return pts.slice(0, n).map((o, j) => suma(o, k => k > j) + (b > j ? (pts[b].x - o.x) * Rb : 0));
}
/* Parte del peso total que cae en el segundo apoyo. */
function reparto(pts, cargas, soportes){
  if (soportes.length < 2) return null;
  const S = soportes.slice().sort((a, b) => LUGAR[a] - LUGAR[b]), A = pts[LUGAR[S[0]]], B = pts[LUGAR[S[1]]], d = B.x - A.x;
  const W = -cargas.reduce((m, c) => m + c.fy, 0); if (Math.abs(d) < 0.05 || !(W > 0)) return null;
  const b = -cargas.reduce((m, c) => m + cruz(c, A), 0) / d / W;
  return { [S[0]]:1 - b, [S[1]]:b };
}
/* ¿Pasa la carga puesta en el punto p por el eslabón i? */
function transmite(i, p, soportes){
  if (soportes.length > 1) return false; // se reparte entre los dos: no hay un solo camino
  const s = LUGAR[soportes[0]];
  return i > Math.min(s, p) && i <= Math.max(s, p);
}
const soportesDe = mov => !mov ? ["pies"] : mov.soportes || (mov.resolver === "core" ? ["pelvis"] : ["pies"]);
window.ApoyosHML = { LUGAR, TEXTO, ORIGEN, momentos, reparto, transmite, soportesDe };
})();
