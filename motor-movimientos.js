/* Motor de movimientos (23 Dic 2026) — ejecuta los guiones de
   biblioteca-movimientos.js con las medidas del atleta.

   Un guion no trae ángulos copiados: dice qué hace el cuerpo contra el
   mundo (qué pie está fijo, a qué altura va la cadera, por dónde pasa la
   barra) y el motor resuelve los ángulos. Otro cuerpo da otros ángulos con
   los mismos contactos.

   Agrega a la página lo que el mecanismo de una pierna no podía:
   - segunda pierna (correr, trineo, lunges, split);
   - avance: el pie de apoyo queda fijo en el suelo y la vista sigue al
     cuerpo;
   - vuelo: en el aire el centro de masa sigue una parábola (Winter §5.1:
     sin contacto la única fuerza es el peso);
   - apoyo que cambia durante el gesto;
   - técnica de menor esfuerzo donde el gesto es lento: busca los
     parámetros libres que bajan el momento articular sin perder el
     equilibrio ni pasar de los rangos.

   Convención: + x al frente, + y arriba, metros. Ángulos como en
   analisis-vectorial.html. Tiempo real en segundos: 1× es la velocidad de
   ejecución. */
(function(){
"use strict";
const g0 = 9.81, sen = a => Math.sin(a * Math.PI / 180), cs = a => Math.cos(a * Math.PI / 180), gr = r => r * 180 / Math.PI;
const mez = (a, b, u) => a + (b - a) * u;
/* ---- Contexto: medidas del atleta en metros ---- */
function medidas(){
  const L = ESLABONES.map(e => e.len / 100), hT = Math.max(.05, L[0] * .33), mujer = estado.sexo === "mujer";
  return { L, l0:L[0], l1:L[1], l2:L[2], l3:L[3], l4:L[4], l5:L[5], hT, pierna:L[1] + L[2], brazo:L[4] + L[5], cuerpo:hT + L[1] + L[2] + L[3], mujer,
    medio:L[0] * .20, F:estado.modo === "peso" && estado.F > 0 ? estado.F : 0, masa:estado.masaKg > 0 ? estado.masaKg : 0 };
}
/* ---- Pie: punta fija y giro a (+ levanta el talón) ---- */
const tobDe = (c, p) => ({ x:p.x - .7 * c.l0 * cs(p.a) + c.hT * sen(p.a), y:p.y + .7 * c.l0 * sen(p.a) + c.hT * cs(p.a) });
const puntaDe = (c, t, a) => ({ x:t.x + .7 * c.l0 * cs(a) - c.hT * sen(a), y:t.y - .7 * c.l0 * sen(a) - c.hT * cs(a), a });
const talonDe = (c, t, a) => ({ x:t.x - .3 * c.l0 * cs(a) - c.hT * sen(a), y:t.y + .3 * c.l0 * sen(a) - c.hT * cs(a) });
/* ---- Curvas: cúbica monótona por tramos (sin rebases ni rebotes) ---- */
function curva(ts, vs){
  const n = ts.length; if (n < 2) return () => vs[0];
  const h = [], d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++){ h[i] = ts[i + 1] - ts[i] || 1e-9; d[i] = (vs[i + 1] - vs[i]) / h[i]; }
  m[0] = 0; m[n - 1] = 0;
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (() => { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; return (a + b) / (a / d[i - 1] + b / d[i]); })();
  return t => { let i = 0; while (i < n - 2 && t > ts[i + 1]) i++; const u = Math.max(0, Math.min(1, (t - ts[i]) / h[i])), a = u * u, b = a * u;
    return (2 * b - 3 * a + 1) * vs[i] + (b - 2 * a + u) * h[i] * m[i] + (3 * a - 2 * b) * vs[i + 1] + (b - a) * h[i] * m[i + 1]; };
}
/* Curva de un ciclo que se repite, con avance D por ciclo. */
function curvaCiclo(ts, vs, D){ const n = ts.length, T = [], V = [];
  for (let k = -1; k <= 1; k++) for (let i = 0; i < n; i++){ if (T.length && ts[i] + k <= T[T.length - 1] + 1e-9) continue; T.push(ts[i] + k); V.push(vs[i] + k * (D || 0)); }
  return curva(T, V); }
/* Brazo con largos proyectados (agarre ancho de snatch: el brazo abierto
   se ve más corto de perfil). */
function brazoA(c, hom, m, fb){ return ikBrazo(m.x - hom.x, m.y - hom.y, c.l4 * fb, c.l5 * fb); }
/* Brazo hasta el centro de la barra: la mano sigue al antebrazo. */
const MANO = .09, brazoBarra = (c, hom, b, fb) => ikBrazo(b.x - hom.x, b.y - hom.y, c.l4 * fb, c.l5 * fb + MANO);
const hombroDe = (c, cad, tr) => ({ x:cad.x + c.l3 * sen(tr), y:cad.y + c.l3 * cs(tr) });
/* Vuelta anatómica del brazo: el hombro se lee entre −120° y 240° de
   flexión, así que de arriba a abajo siempre pasa por el frente. */
const vueltaHombro = (b4, tr) => 360 * Math.floor((b4 + tr + 120) / 360);
/* ---- Prepara un guion: convierte cada clave en canales numéricos ---- */
function preparar(gui, c){
  if (gui.canales){ const A = Object.assign({ prop:() => 0, b4:() => 0, b5:() => 6, tr:() => 0 }, gui.canales), r = { ap:gui.ap || "pies" };
    return { gui, c, ts:[0, 1], R:[r, r], A, dur:gui.T, fb:gui.fb || 1, D:gui.D || 0 }; }
  const K = gui.claves, fb = gui.fb || 1, n = K.length;
  let s = 0; const ts = K.map((k, i) => { if (i) s += k.s; return s; }), dur = s || 1; for (let i = 0; i < n; i++) ts[i] /= dur;
  const pie0 = { x:.7 * c.l0, y:0, a:0 }; let ant = null;
  const R = K.map(k => { const r = { ap:k.ap || (ant && ant.ap) || "pies" };
    if (k.ang){ r.ang = k.ang.slice(); r.pieA = k.pieA === undefined ? (ant ? ant.pieA : 40) : k.pieA; if (k.rel) r.rel = k.rel; }
    else {
      r.pie = Object.assign({}, pie0, ant && ant.pie, k.pie); const t = tobDe(c, r.pie);
      if (k.pier) r.cad = { x:t.x + c.l1 * sen(k.pier[0]) + c.l2 * sen(k.pier[1]), y:t.y + c.l1 * cs(k.pier[0]) + c.l2 * cs(k.pier[1]) };
      else r.cad = Object.assign({}, ant && ant.cad, k.cad);
      r.tr = k.tr === undefined ? (ant ? ant.tr : 0) : k.tr;
      if (gui.dos){ r.otra = Object.assign({}, r.pie, k.otra ? {} : ant && ant.otra, k.otra);
        if (k.otraPier){ const q = { x:r.cad.x - c.l1 * sen(k.otraPier[0]) - c.l2 * sen(k.otraPier[1]), y:r.cad.y - c.l1 * cs(k.otraPier[0]) - c.l2 * cs(k.otraPier[1]) }; r.otra = puntaDe(c, q, k.otraPier[2] || 0); } }
      const hom = hombroDe(c, r.cad, r.tr);
      r.fija = !!k.fija; r.recto = !!k.recto;
      // bar: centro de la barra, dado por su trayectoria. pega: las manos la siguen.
      const f = r.fb = k.fb || fb; r.pega = !!k.pega; if (k.bar) r.bar = k.bar; else if (ant && ant.bar) r.bar = ant.bar;
      if (k.recto){ // brazo recto a la vertical x pedida
        const x = k.barCad !== undefined ? r.cad.x + k.barCad : k.barX === undefined ? hom.x : k.barX, p = gr(Math.asin(Math.max(-1, Math.min(1, (x - hom.x) / (c.brazo * fb))))); r.br = [p, p + (k.dobla || 2)]; }
      else if (k.pega) r.br = brazoBarra(c, hom, r.bar, f);
      else if (k.mano){ r.br = brazoA(c, hom, k.mano, fb); }
      else if (k.rel) r.br = brazoA(c, hom, { x:hom.x + k.rel[0], y:hom.y + k.rel[1] }, fb);
      else r.br = k.br ? k.br.slice() : ant ? ant.br.slice() : [0, 6];
      const z = vueltaHombro(r.br[0], r.tr); r.br[0] -= z; r.br[1] -= z;
      r.mano = { x:hom.x + f * (c.l4 * sen(r.br[0]) + c.l5 * sen(r.br[1])), y:hom.y - f * (c.l4 * cs(r.br[0]) + c.l5 * cs(r.br[1])) };
    }
    r.prop = k.prop === undefined ? (ant ? ant.prop : 0) : k.prop;
    return ant = r; });
  const D = gui.D || 0, cv = (f, d) => gui.ciclo ? curvaCiclo(ts, R.map(f), d) : curva(ts, R.map(f)), A = {};
  if (R[0].ang){ A.ang = [0, 1, 2, 3, 4].map(j => cv(r => r.ang[j])); A.pieA = cv(r => r.pieA); }
  else {
    A.px = cv(r => r.pie.x, D); A.py = cv(r => r.pie.y); A.pa = cv(r => r.pie.a); A.cx = cv(r => r.cad.x, D); A.cy = gui.cadY || cv(r => r.cad.y); A.tr = cv(r => r.tr);
    A.b4 = cv(r => r.br[0]); A.b5 = cv(r => r.br[1]); A.mx = cv(r => r.mano.x, D); A.my = cv(r => r.mano.y);
    if (R[0].bar){ A.bx = cv(r => r.bar.x); A.by = cv(r => r.bar.y); A.fb = cv(r => r.fb); }
    if (gui.dos && !gui.alterna){ A.ox = cv(r => r.otra.x, D); A.oy = cv(r => r.otra.y); A.oa = cv(r => r.otra.a); }
  }
  A.prop = cv(r => r.prop);
  return { gui, c, ts, R, A, dur, fb, D };
}
/* ---- Pose cruda en t, en coordenadas del mundo ---- */
function cruda(P, t, dtr){
  const { gui, c, A, R, ts, D } = P, fb = A.fb ? A.fb(t) : P.fb; let i = 0; while (i < ts.length - 2 && t >= ts[i + 1] - 1e-9) i++;
  const r = R[i], q = R[Math.min(R.length - 1, i + 1)], o = { apoyo:r.ap, prop:A.prop(t), fb };
  if (A.ang){ // todo por ángulos, con un punto fijo
    const p = A.ang.map(f => f(t)); o.pose = p; o.pie = A.pieA(t); o.tob = { x:0, y:0 };
    const h = gui.ancla(c, t), pts = cadena(c, o.tob, p, fb), k = pts[h.punto === undefined ? 5 : h.punto]; o.tob = { x:h.x - k.x, y:h.y - k.y };
    return o; }
  const cad = { x:A.cx(t), y:A.cy(t) }, tr = A.tr(t) + (dtr || 0), pie = { x:A.px(t), y:A.py(t), a:A.pa(t) }, L = piernaA(c, cad, pie, !gui.alterna), tob = L.tob, p1 = L.p1, p2 = L.p2;
  pie.a = L.a; const rod = { x:tob.x + c.l1 * sen(p1), y:tob.y + c.l1 * cs(p1) };
  const cr = { x:rod.x + c.l2 * sen(p2), y:rod.y + c.l2 * cs(p2) }; // cadera alcanzada de verdad
  let b4 = A.b4(t), b5 = A.b5(t);
  if (r.fija && q.fija){ const h = hombroDe(c, cr, tr), b = brazoA(c, h, { x:A.mx(t), y:A.my(t) }, fb), z = vueltaHombro(b[0], tr); b4 = b[0] - z; b5 = b[1] - z; }
  if (A.bx){ o.barra = { x:A.bx(t), y:A.by(t) }; if (r.pega && q.pega){ const b = brazoBarra(c, hombroDe(c, cr, tr), o.barra, fb), z = vueltaHombro(b[0], tr); b4 = b[0] - z; b5 = b[1] - z; } }
  o.pose = [p1, p2, tr, b4, Math.max(b4, b5)]; o.tob = tob; o.pie = pie.a; o.cad = cr;
  if (gui.dos){
    const u = (t + .5) % 1, salto = t + .5 >= 1 ? D : 0;
    const op = gui.alterna ? { x:A.px(u) + salto - D / 2, y:A.py(u), a:A.pa(u) } : { x:A.ox(t), y:A.oy(t), a:A.oa(t) };
    o.otra = piernaOtra(c, cr, op); if (gui.apoyoEn) o.apoyo = gui.apoyoEn(t); }
  if (gui.brazos){ const b = gui.brazos(t, o); o.pose[3] = b[0]; o.pose[4] = b[1];
    if (b[2] !== undefined){ const h = hombroDe(c, cr, tr), cod = { x:h.x + c.l4 * sen(b[2]), y:h.y - c.l4 * cs(b[2]) }; o.brazo2 = { cod, mun:{ x:cod.x + c.l5 * sen(b[3]), y:cod.y - c.l5 * cs(b[3]) } }; } }
  return o;
}
/* Pierna del pie a la cadera, con el tobillo dentro de su tope. Si el talón
   ya va arriba, gira más sobre la punta; con el pie plano, la tibia se
   detiene y la cadera se va atrás a la misma altura. */
function piernaA(c, cad, pie, plano){
  const T = topeTobillo() - .5; let a = pie.a, tob = tobDe(c, pie), q = ikPierna(cad.x - tob.x, cad.y - tob.y, c.l1, c.l2);
  if (q[0] - a > T && a > 5) for (let i = 0; i < 16 && a < 100; i++){ a += .7 * (q[0] - T - a); a = Math.max(pie.a, a); tob = tobDe(c, { x:pie.x, y:pie.y, a }); q = ikPierna(cad.x - tob.x, cad.y - tob.y, c.l1, c.l2); }
  else if (q[0] - a > T && plano){ const p1 = a + T, z = (cad.y - tob.y - c.l1 * cs(p1)) / c.l2; if (Math.abs(z) <= 1) q = [p1, -gr(Math.acos(z))]; }
  return { tob, a, p1:q[0], p2:q[1] };
}
/* La otra pierna cuelga de la misma cadera hasta su pie. */
function piernaOtra(c, cad, pie){
  const { p1, p2, a } = piernaA(c, cad, pie, false); pie = { x:pie.x, y:pie.y, a };
  const rod = { x:cad.x - c.l2 * sen(p2), y:cad.y - c.l2 * cs(p2) }, tob = { x:rod.x - c.l1 * sen(p1), y:rod.y - c.l1 * cs(p1) };
  return { rod, tob, pie:pie.a, talon:talonDe(c, tob, pie.a), punta:puntaDe(c, tob, pie.a) };
}
function cadena(c, tob, p, fb){ const pts = [{ x:tob.x, y:tob.y }], l = [0, c.l1, c.l2, c.l3, c.l4 * fb, c.l5 * fb];
  for (let i = 1; i <= 5; i++) pts.push({ x:pts[i - 1].x + l[i] * sen(p[i - 1]), y:pts[i - 1].y + (i < 4 ? 1 : -1) * l[i] * cs(p[i - 1]) }); return pts; }
/* ---- Masas: con dos piernas dibujadas, cada una lleva la suya ---- */
function segmentos(pts, e, sexo){
  const c = medidas(), T = DE_LEVA[sexo || estado.sexo] || DE_LEVA.hombre, en = (a, b, f) => ({ x:a.x + (b.x - a.x) * f, y:a.y + (b.y - a.y) * f });
  const [tob, rod, cad, hom, cod, mun] = pts, agarre = pts[6], m = e.otra ? 1 : 2, pie = en(talonDe(c, tob, e.pie || 0), puntaDe(c, tob, e.pie || 0), T.pie[1]);
  const S = [{ nombre:"pie", k:-.5, m:m * T.pie[0], p:pie }, { nombre:"tibia", k:.5, m:m * T.tibia[0], p:en(rod, tob, T.tibia[1]) }, { nombre:"fémur", k:1.5, m:m * T.femur[0], p:en(cad, rod, T.femur[1]) },
    { nombre:"tronco", k:2.5, m:T.tronco[0], p:en(hom, cad, T.tronco[1]) }, { nombre:"cabeza", k:2.5, m:T.cabeza[0], p:en(hom, cad, -T.cabeza[1]) },
    { nombre:"brazo", k:3.5, m:2 * T.brazo[0], p:en(hom, cod, T.brazo[1]) }, { nombre:"antebrazo", k:4.5, m:2 * T.antebrazo[0], p:en(cod, mun, T.antebrazo[1]) },
    { nombre:"mano", k:5.5, m:2 * T.mano[0], p:agarre ? en(mun, agarre, T.mano[1]) : mun }];
  if (e.brazo2){ S[5].m /= 2; S[6].m /= 2; S[7].m /= 2; const q = e.brazo2;
    S.push({ nombre:"otro brazo", k:2.6, m:T.brazo[0], p:en(hom, q.cod, T.brazo[1]) }, { nombre:"otro antebrazo", k:2.6, m:T.antebrazo[0], p:en(q.cod, q.mun, T.antebrazo[1]) }, { nombre:"otra mano", k:2.6, m:T.mano[0], p:q.mun }); }
  if (e.otra) S.push({ nombre:"otro pie", k:2.2, m:T.pie[0], p:en(e.otra.talon, e.otra.punta, T.pie[1]) }, { nombre:"otra tibia", k:2.2, m:T.tibia[0], p:en(e.otra.rod, e.otra.tob, T.tibia[1]) },
    { nombre:"otro fémur", k:2.2, m:T.femur[0], p:en(cad, e.otra.rod, T.femur[1]) });
  return S;
}
const promedio = S => { let m = 0, x = 0, y = 0; S.forEach(s => { m += s.m; x += s.m * s.p.x; y += s.m * s.p.y; }); return { x:x / m, y:y / m }; };
/* ---- Momento por lado en cada articulación, según el apoyo del instante ----
   pies: los dos juntos · pie / otra: una sola pierna · ambos: piernas
   separadas, se reparte por palanca · manos, pelvis, espalda, manosPies ·
   vuelo: cero (todo cae a la vez) · suelo: acostado, sin dato. */
const cruz = (q, o) => (q.p.x - o.x) * q.fy - (q.p.y - o.y) * q.fx;
function contacto(c, tob, a){ const t = talonDe(c, tob, a), p = puntaDe(c, tob, a); return a > 12 ? [p.x - .06, p.x] : a < -12 ? [t.x, t.x + .05] : [Math.min(t.x, p.x), Math.max(t.x, p.x)]; }
/* Reparto entre dos pies: palanca de la resultante de TODAS las cargas. Se
   calcula una vez para que carga y peso propio, por separado, sumen el total. */
function repartoPies(pts, cargas, e){
  const c = medidas(), A = contacto(c, pts[0], e.pie || 0), B = contacto(c, e.otra.tob, e.otra.pie), W = -cargas.reduce((m, q) => m + q.fy, 0);
  if (!(W > 0)) return { parte:.5, xa:(A[0] + A[1]) / 2 };
  const x = -cargas.reduce((m, q) => m + cruz(q, { x:0, y:0 }), 0) / W, a = (A[0] + A[1]) / 2, b = (B[0] + B[1]) / 2;
  if (Math.abs(b - a) < .10) return { parte:.5, xa:Math.max(A[0], Math.min(A[1], x)) };
  return { parte:Math.max(0, Math.min(1, (x - b) / (a - b))), xa:a };
}
function momentos(pts, cargas, e, todas){
  const c = medidas(), n = Math.min(6, pts.length), S = (o, f) => cargas.reduce((m, q) => f(q.k) ? m + cruz(q, o) : m, 0), arriba = j => S(pts[j], k => k > j), abajo = j => -S(pts[j], k => k < j);
  const dos = !!e.otra, lado = j => j > 2 ? (e.brazo2 ? 1 : .5) : dos ? 1 : .5, J = [...Array(n).keys()], F = f => -cargas.reduce((m, q) => m + q[f], 0);
  if (e.falta2) return J.map(j => j > 2 ? arriba(j) * .5 : null); // el video solo midió una pierna: sin la otra no hay reparto
  switch (e.apoyo){
    case "vuelo": return J.map(() => 0);
    case "suelo": return null;
    case "pies": case "pie": if (!dos || e.apoyo === "pie") return J.map(j => arriba(j) * lado(j)); // sigue a «ambos» si hay dos piernas dibujadas
    case "ambos": { const q = repartoPies(pts, todas || cargas, e), Ra = { k:-1, p:{ x:q.xa, y:pts[0].y - c.hT > .1 ? pts[0].y - c.hT : 0 }, fx:F("fx") * q.parte, fy:F("fy") * q.parte };
      return J.map(j => j > 2 ? arriba(j) * lado(j) : abajo(j) - cruz(Ra, pts[j])); }
    case "otra": return J.map(j => j > 2 ? arriba(j) * lado(j) : abajo(j));
    // Sentado: el asiento carga el peso y los pies solo empujan lo horizontal.
    case "asiento": { const A = puntaDe(c, pts[0], e.pie || 0), B = talonDe(c, pts[0], e.pie || 0), Ra = { p:{ x:(A.x + B.x) / 2, y:(A.y + B.y) / 2 }, fx:F("fx"), fy:0 }; return J.map(j => (j > 2 ? arriba(j) : abajo(j) - cruz(Ra, pts[j])) * lado(j)); }
    case "manosPies": if (dos){ // alternan: el pie que sostiene es el de atrás; el que viene al frente va en el aire
      const b = pts[5].x, d0 = Math.abs(b - pts[0].x), d1 = Math.abs(b - e.otra.tob.x), s = Math.abs(d0 - d1) < .05 ? .5 : d0 > d1 ? 1 : 0, a = s ? pts[0] : e.otra.tob;
      if (Math.abs(b - a.x) < .05) return null; const Rb = -cargas.reduce((m, q) => m + cruz(q, a), 0) / (b - a.x), Ra = { p:pts[0], fx:0, fy:(F("fy") - Rb) * s };
      return J.map(j => j > 2 ? (arriba(j) + (b - pts[j].x) * Rb) * lado(j) : abajo(j) - cruz(Ra, pts[j])); }
    { const M = ApoyosHML.momentos(pts, cargas, ["pies", "manos"]); return M && M.map((x, j) => x * lado(j)); }
    case "espaldaPies": { const M = ApoyosHML.momentos(pts, cargas, ["pies", "espalda"]); return M && M.map(x => x * .5); }
    default: { const M = ApoyosHML.momentos(pts, cargas, [e.apoyo]); return M && M.map((x, j) => x * lado(j)); }
  }
}
const LISTA = { pies:["pies"], pie:["pies"], otra:["pies"], ambos:["pies"], vuelo:["pies"], suelo:["pelvis"], manos:["manos"], pelvis:["pelvis"], espalda:["espalda"], asiento:["pelvis"], manosPies:["pies","manos"], espaldaPies:["pies","espalda"] };
const soportes = e => LISTA[e && e.apoyo] || ["pies"];
/* Base de apoyo para el equilibrio; null si no aplica. */
function base(e, pts){ const c = medidas();
  if (["pies", "pie", "ambos", "otra"].includes(e.apoyo)){ const A = contacto(c, pts[0], e.pie || 0), B = e.otra ? contacto(c, e.otra.tob, e.otra.pie) : A, U = e.apoyo === "pie" ? [A] : e.apoyo === "otra" ? [B] : [A, B];
    return [Math.min(...U.map(q => q[0])), Math.max(...U.map(q => q[1]))]; }
  if (e.apoyo === "manosPies") return [Math.min(puntaDe(c, pts[0], e.pie || 0).x, pts[5].x), Math.max(puntaDe(c, pts[0], e.pie || 0).x, pts[5].x)];
  if (e.apoyo === "espaldaPies") return [Math.min(pts[3].x, pts[0].x), Math.max(pts[3].x, pts[0].x)];
  return null; }
/* ---- Menor esfuerzo: parámetros libres del guion ---- */
const cache = new Map();
function clave(nombre){ return nombre + TecnicaIdeal.clave(); }
/* Tracción: con el pie apoyado en fricción, lo horizontal no puede pasar del
   peso. Coeficiente 1.0: decisión HML (tenis en alfombra, sin medir). */
const FRICCION = 1.0;
const agarra = (mov, F, M) => mov.arrastra ? Math.min(F, FRICCION * M) : F;
/* Dónde toca la carga. Barra en el rack o en la nuca: descansa en el
   hombro, no cuelga de la muñeca. */
const enRack = (mov, P) => { if (mov.impl !== "barra") return false; const h = P[3], c = P[4], m = P[5]; if (Math.hypot(m.x - h.x, m.y - h.y) > .30 || m.y < h.y - .16 || m.y < c.y) return false;
  return m.x < c.x - .03 && c.x > h.x && mov.familia !== "snatch" ? "frente" : c.x < h.x - .02 && m.x < h.x + .06 ? "nuca" : false; };
const puntoCarga = (mov, P) => { const o = origenCarga(mov); return { hombro:3, cadera:2, codo:4 }[o] || (enRack(mov, P) ? 3 : P.length > 6 ? 6 : 5); };
/* Instantes sin carga en la mano: balón en el aire o cuerda de regreso (se
   acerca a su salida, va floja). */
function suelta(nombre, t){
  const mov = MOVIMIENTOS[nombre]; if (mov.resolver !== "guion") return false; const P = listo(nombre), o = P.gui.objeto; if (o) return t > P.ts[o.suelta] && t < P.ts[o.coge];
  if (!mov.soloTiron) return false; const d = u => { const e = estadoEn(nombre, Math.max(0, Math.min(1, u))), q = cadena(P.c, e.tob, e.pose, e.fb), a = mov.cable(q); return Math.hypot(a.x - q[5].x, a.y - q[5].y); };
  return d(t + .01) - d(t - .01) < -.02 * .02 * P.dur; // regresa a más de 2 cm/s
}
function cargasDe(mov, pts, S, c){ const M = c.masa || 75, Q = S.map(s => ({ k:s.k, p:s.p, fx:0, fy:-s.m * M * g0 })), d = typeof mov.dirF === "function" ? mov.dirF(pts) : mov.dirF || [0, -1], F = agarra(mov, c.F || (mov.Fsup ? mov.Fsup * M : 0), M), i = puntoCarga(mov, pts);
  if (F && mov.puntoTipo !== "com") Q.push({ k:i, p:pts[i], fx:d[0] * F * g0, fy:d[1] * F * g0 }); return Q; }
/* Metros que la carga se va hacia un lado y regresa al subir y bajar (Lenin,
   24 Dic 2026): si el objetivo es vertical, avanzar obliga a volver y eso es
   gasto extra. El momento en posiciones quietas no lo ve. Cuesta 8 N·m por
   centímetro a partir de 2 cm, lo que pide librar rodillas y conservar el
   equilibrio; decisión HML. No aplica si el gesto avanza, gira o jala de cable. */
function vaiven(P, mov){
  if (mov.desplaza || mov.dirF || mov.cable || mov.soporteBase || mov.arco || mov.puntoTipo === "com" || P.D) return 0;
  const n = 14, X = []; let lo = 0, hi = 0, ymin = 9, ymax = -9;
  for (let i = 0; i < n; i++){ const e = cruda(P, i / n), q = cadena(P.c, e.tob, e.pose, e.fb), b = e.barra || q[puntoCarga(mov, q)]; X.push(b); if (b.y > ymax){ ymax = b.y; hi = i; } if (b.y < ymin){ ymin = b.y; lo = i; } }
  if (ymax - ymin < .2) return 0; let peor = 0;
  for (const [a, b] of [[lo, hi], [hi, lo]]){ let s = 0, i = a; while (i !== b){ const j = (i + 1) % n; s += Math.abs(X[j].x - X[i].x); i = j; } peor = Math.max(peor, (s - Math.abs(X[b].x - X[a].x)) / 2); }
  return peor;
}
function evaluar(mov, c, p){
  const P = preparar(mov.guion(c, p), c); let total = P.gui.castigo || 0; if (total > 1e5) return total;
  for (const en of mov.busca.en){ const t = Number.isInteger(en) && P.ts.length > 2 ? P.ts[en] : en; // entero = clave del guion; fracción = fase
    const e = cruda(P, t), pts = cadena(c, e.tob, e.pose, e.fb), S = segmentos(pts, e), Q = cargasDe(mov, pts, S, c), M = momentos(pts, Q, e); if (!M) return Infinity;
    const x = (mov.busca.art || [0, 1, 2]).map(j => Math.abs(M[j])), obj = ObjetivoHML.vigente(estadoOpt.buscando), z = obj.startsWith("aislar:") ? ObjetivoHML.ARTS.indexOf(obj.slice(7)) : -1; let k;
    if (z >= 0) k = .05 * Math.max(...x.filter((_, j) => (mov.busca.art || [0, 1, 2])[j] !== z)); // al aislar manda el reparto del trabajo (abajo); esto solo desempata
    else if (!mov.busca.art && obj === "cadera") k = x[2] + .25 * Math.max(x[0], x[1]); else if (!mov.busca.art && obj === "rodilla") k = x[1] + .25 * Math.max(x[0], x[2]); else k = Math.max(...x) + (mov.busca.suma || .1) * x.reduce((a, b) => a + b, 0);
    // Rangos: cada grado de más cuesta; el equilibrio, también.
    k += 40 * exceso(e, mov);
    const b = base(e, pts); if (b && !mov.busca.sinEquilibrio){ let W = 0, m = 0; const o = { x:0, y:0 }; Q.forEach(q => { W -= q.fy; m -= cruz(q, o); }); const x0 = m / W, lejos = Math.max(b[0] + .02 - x0, x0 - b[1] + .02, 0); k += 25000 * lejos + 150 * Math.abs(x0 - (b[0] + b[1]) / 2); }
    total += k; }
  total += 800 * Math.max(0, vaiven(P, mov) - .02);
  // Aislar: en todo el ciclo, que la zona haga la mayor parte del trabajo.
  const obj = ObjetivoHML.vigente(estadoOpt.buscando); if (!obj.startsWith("aislar:")) return total;
  const S = [], n = 12;
  for (let i = 0; i <= n; i++){ const e = cruda(P, Math.min(i / n, 1 - 1e-6)), pts = cadena(c, e.tob, e.pose, e.fb), M = momentos(pts, cargasDe(mov, pts, segmentos(pts, e), c), e); if (!M) return Infinity; S.push({ a:angulos(e), M:[0, ...M] }); }
  const R = ObjetivoHML.repartir(S), parte = R && R[obj.slice(7)]; return total + 800 * (1 - (parte || 0));
}
function excesoDe(ang, mov){ let s = 0; for (const a in ang){ if (a === "tobillo" && mov.tobilloSinDato || a === "codo" && mov.codoFueraPlano) continue; const v = ang[a], m = a === "tobillo" ? (v >= 0 ? "dorsiflexion" : "flexion_plantar") : v >= 0 ? "flexion" : "extension";
    const cap = estado.capacidad[a + "_" + m], tope = (cap > 0 ? cap : RANGOS_NORKIN[a][m]) + (a === "cadera" && v >= 0 && mov.columna || 0) + (a === "hombro" && v >= 0 && mov.hombroAncho || 0); s += Math.max(0, Math.abs(v) - tope); } return s; }
const angulos = e => { const p = e.pose; return { tobillo:p[0] - (e.pie || 0), rodilla:p[0] - p[1], cadera:p[2] - p[1], hombro:p[3] + p[2], codo:p[4] - p[3] }; };
const exceso = (e, mov) => excesoDe(angulos(e), mov);
function optimos(nombre){
  const mov = MOVIMIENTOS[nombre], B = mov.busca; if (!B) return {};
  const k = "o" + clave(nombre); if (cache.has(k)) return cache.get(k);
  const p = buscar(nombre, mov, B, medidas()); cache.set(k, p); return p;
}
function buscar(nombre, mov, B, c){
  estadoOpt.buscando = nombre; const p = {}, N = Object.keys(B.libres); N.forEach(n => { p[n] = B.libres[n][2]; });
  // Nelder-Mead acotado: varios arranques y, desde el mejor, dos repasos cortos.
  // El costo tiene picos (gana la articulación más exigida); un solo intento puede quedarse a medias.
  const tob = topeTobillo(), R = N.map(n => n === "a" || n === "ra" ? [B.libres[n][0], Math.max(B.libres[n][1], B.libres[n][1] >= 16 ? tob : 0), B.libres[n][2]] : B.libres[n]), n = N.length, topa = v => v.map((x, i) => Math.max(R[i][0], Math.min(R[i][1], x)));
  let evals = 0; const f = v => { evals++; const q = {}; N.forEach((m, i) => { q[m] = v[i]; }); const z = evaluar(mov, c, q); return isFinite(z) ? z : 1e9; };
  const aislar = ObjetivoHML.vigente(nombre).startsWith("aislar:"), base0 = aislar ? ObjetivoHML.comoRendimiento(() => { const x = buscar(nombre, mov, B, c); return N.map(m => x[m]); }) : null; estadoOpt.buscando = nombre;
  let gana = null;
  for (const u of [...(aislar ? ["b"] : []), 0, .35, -.35, .7, -.7, "r", "r"]){ const repaso = u === "r", paso = repaso ? .06 : .18;
    const v0 = u === "b" ? topa(base0) : repaso ? gana.v : topa(R.map((r, i) => r[2] + (i % 2 ? -u : u) * (r[1] - r[0]) * .5)); let S = [v0].concat(N.map((_, i) => topa(v0.map((x, j) => j === i ? x + (x > (R[i][0] + R[i][1]) / 2 ? -paso : paso) * (R[i][1] - R[i][0]) : x)))).map(v => ({ v, z:f(v) }));
    for (let it = 0; it < 70 * n; it++){ S.sort((a, b) => a.z - b.z); if (S[n].z - S[0].z < 1e-4 * (1 + Math.abs(S[0].z)) && it > 20) break;
      const cen = R.map((_, j) => S.slice(0, n).reduce((m, q) => m + q.v[j], 0) / n), va = w => { const v = topa(cen.map((x, j) => x + w * (S[n].v[j] - x))); return { v, z:f(v) }; };
      const r = va(-1); if (r.z < S[0].z){ const e = va(-2); S[n] = e.z < r.z ? e : r; } else if (r.z < S[n - 1].z) S[n] = r; else { const q = va(r.z < S[n].z ? -.5 : .5); if (q.z < Math.min(r.z, S[n].z)) S[n] = q; else S = S.map((q, i) => i ? (v => ({ v, z:f(v) }))(q.v.map((x, j) => (x + S[0].v[j]) / 2)) : q); } }
    S.sort((a, b) => a.z - b.z); if (!gana || S[0].z < gana.z) gana = S[0]; }
  N.forEach((m, i) => { p[m] = gana.v[i]; });
  p._evals = evals; return p;
}
/* En los gestos lentos el equilibrio no solo se cumple en el fondo: entre
   fase y fase el tronco se ajusta para que el CM (cuerpo y carga) pase de
   una posición de equilibrio a la otra sin salirse. */
function cmX(P, mov, t, d){ const e = cruda(P, t, d), pts = cadena(P.c, e.tob, e.pose, e.fb), Q = cargasDe(mov, pts, segmentos(pts, e), P.c); let W = 0, m = 0; Q.forEach(q => { W += q.fy; m += q.fy * q.p.x; }); return m / W; }
function equilibrar(P, mov){
  const meta = curva(P.ts, P.ts.map(t => cmX(P, mov, t, 0))), N = 48, T = [], D = [];
  for (let k = 0; k <= N; k++){ const t = k / N, z = meta(t); let d = 0; for (let i = 0; i < 4; i++){ const x = cmX(P, mov, t, d), m = (cmX(P, mov, t, d + 1) - x); if (Math.abs(m) < 1e-5) break; d = Math.max(-25, Math.min(25, d + (z - x) / m)); } T.push(t); D.push(d); }
  P.giro = curva(T, D);
}
/* ---- Movimiento listo: guion + parámetros óptimos + física del vuelo ---- */
function listo(nombre){
  const k = "g" + clave(nombre); if (cache.has(k)) return cache.get(k);
  if (cache.size > 80) cache.clear();
  const c = medidas(), mov = MOVIMIENTOS[nombre], gui = mov.guion(c, optimos(nombre)), P = preparar(gui, c);
  P.vuelos = []; if (gui.equilibra) equilibrar(P, mov);
  P.R.forEach((r, i) => { if (r.ap !== "vuelo" || (i && P.R[i - 1].ap === "vuelo") || gui.alterna) return; let j = i; while (j < P.R.length - 1 && P.R[j].ap === "vuelo") j++;
    const cm = t => { const e = cruda(P, t); return promedio(segmentos(cadena(c, e.tob, e.pose, e.fb), e)); }, a = P.ts[i], b = P.ts[j], tf = (b - a) * P.dur, A = cm(a), B = cm(b);
    if (gui.colgado) return; P.vuelos.push({ a, b, tf, A, B, vy:(B.y - A.y) / tf + g0 * tf / 2, vx:(B.x - A.x) / tf }); });
  if (P.D || gui.sigue){ // la vista sigue al cuerpo: cadera promediada
    P.cam = t => { if (gui.alterna) return P.D * t; let s = 0; const n = 12, w = gui.ventana || .12; for (let k = -n; k <= n; k++){ const u = t + w * k / n, v = Math.floor(u); s += P.A.cx(u - v) + v * P.D; } return s / (2 * n + 1) - P.A.cx(0) * 0; };
    P.cam0 = P.cam(0); }
  cache.set(k, P); return P;
}
function estadoEn(nombre, t){
  t = Math.max(0, Math.min(1, t)); const P = listo(nombre), k = Math.round(t * 1e6); if (P.ult && P.ult.k === k) return P.ult.e;
  const e = cruda(P, t >= 1 ? 1 - 1e-9 : t, P.giro ? P.giro(t) : 0), mover = (dx, dy) => { const w = e.brazo2; if (w) e.brazo2 = { cod:{ x:w.cod.x + dx, y:w.cod.y + dy }, mun:{ x:w.mun.x + dx, y:w.mun.y + dy } }; e.tob = { x:e.tob.x + dx, y:e.tob.y + dy }; if (e.barra) e.barra = { x:e.barra.x + dx, y:e.barra.y + dy }; const o = e.otra; if (o) e.otra = { rod:{ x:o.rod.x + dx, y:o.rod.y + dy }, tob:{ x:o.tob.x + dx, y:o.tob.y + dy }, pie:o.pie, talon:{ x:o.talon.x + dx, y:o.talon.y + dy }, punta:{ x:o.punta.x + dx, y:o.punta.y + dy } }; };
  const v = P.vuelos.find(q => t >= q.a && t < q.b);
  if (v){ const cm = promedio(segmentos(cadena(P.c, e.tob, e.pose, e.fb), e)), s = (t - v.a) * P.dur; mover(v.A.x + v.vx * s - cm.x, v.A.y + v.vy * s - g0 * s * s / 2 - cm.y); }
  e.cam = 0; if (P.cam){ e.cam = P.cam(t) - P.cam0; mover(-e.cam, 0); }
  e.guion = nombre; e.t = t; P.ult = { k, e }; return e;
}
const poseEn = (nombre, t) => { const e = estadoEn(nombre, t); return { pose:e.pose, raizY:e, escala:1 }; };
/* Puntos del mecanismo para analisis-vectorial.html. */
function puntos(e){
  const c = medidas(), fb = e.fb || 1, pts = [{ x:e.tob.x, y:e.tob.y, nombre:"tobillo" }];
  for (let i = 1; i < ESLABONES.length; i++){ const s = ESLABONES[i], d = dirEslabon(s), f = i > 3 ? fb : 1, q = pts[i - 1]; pts.push({ x:q.x + d.x * s.len / 100 * f, y:q.y + d.y * s.len / 100 * f, nombre:s.distal }); }
  const an = e.ancla; if (an){ const k = pts[an.punto], dx = an.x - k.x, dy = an.y - k.y; pts.forEach(p => { p.x += dx; p.y += dy; }); }
  return { pts, talon:talonDe(c, pts[0], e.pie || 0), punta:puntaDe(c, pts[0], e.pie || 0) };
}
/* Dónde va la ejecución del video: mismo ancla que la ideal; si no la hay,
   la cadera a la misma vertical y el pie a la altura medida. */
function raizReal(nombre, t, pose, sube, pieA){
  const P = listo(nombre), c = P.c, g = P.gui, r0 = estadoEn(nombre, 0), e = estadoEn(nombre, t), r = { apoyo:e.apoyo, pie:pieA === null || pieA === undefined ? 0 : pieA, fb:e.fb, cam:e.cam, guion:nombre, t, real:true, falta2:!!g.dos, sinPie:pieA === null || pieA === undefined, tob:{ x:0, y:r0.tob.y + sube } };
  if (g.ancla){ const h = g.ancla(c, t); r.ancla = { punto:h.punto === undefined ? 5 : h.punto, x:h.x - e.cam, y:h.y }; }
  else { const ideal = cadena(c, e.tob, e.pose, e.fb), real = cadena(c, r.tob, pose.map(p => p === null ? 0 : p), e.fb); r.tob.x = ideal[2].x - real[2].x; }
  return r;
}
function nota(nombre){ const m = MOVIMIENTOS[nombre], o = m.busca ? optimos(nombre) : {}, L = m.busca && m.busca.libres, f = L && (L.rm && L.rm[0] <= -97 ? o.rm : L.m && L.m[0] <= -97 ? o.m : null);
  const z = ObjetivoHML.aisla(nombre);
  return m.busca ? ObjetivoHML.rotulo(nombre) + (m.arrastra && medidas().F > FRICCION * (medidas().masa || 75) ? " · con esa fuerza el pie resbalaría: se resuelve con tu peso corporal" : "") + (f !== null && f > -88 ? " · tus medidas no dejan bajar del paralelo sin perder equilibrio" : "") + (m.Fsup && !medidas().F ? " (supone " + Math.round(m.Fsup * 100) + "% de tu peso)" : "") : (m.metodo || "por contactos") + (z ? " · aísla " + z : ""); }
/* ¿Vale el momento estático en t? Solo si el CM del conjunto casi no
   acelera (menos de 0.15 g) y el peso y las fuerzas se equilibran dentro
   del apoyo. Fuera de eso el número sería falso: sin dato. Umbral:
   decisión HML. */
/* Gesto rápido: su técnica no se decide por momento estático. */
const rapido = nombre => { const m = MOVIMIENTOS[nombre]; return m.resolver === "guion" && !!(m.balistico || m.desplaza && !m.busca); };
function estatico(nombre, t){
  if (!rapido(nombre)) return true; // los lentos son cuasiestáticos de principio a fin
  const P = listo(nombre), mov = MOVIMIENTOS[nombre], N = 100;
  if (!P.quieto){ const X = [], q = [];
    for (let k = 0; k <= N; k++){ const e = estadoEn(nombre, k / N), pts = cadena(P.c, e.tob, e.pose, e.fb), Q = cargasDe(mov, pts, segmentos(pts, e), P.c); let W = 0, m = 0, w = 0, x = 0, y = 0;
      Q.forEach(c => { m += cruz(c, { x:0, y:0 }); W -= c.fy; if (!c.fx){ w -= c.fy; x -= c.fy * c.p.x; y -= c.fy * c.p.y; } });
      const b = base(e, pts), z = -m / W; X.push([x / w + e.cam, y / w]); q.push(e.apoyo !== "vuelo" && (!b || z >= b[0] - .04 && z <= b[1] + .04)); }
    const h = P.dur / N; P.quieto = q.map((ok, k) => { if (!ok) return false; const i = Math.max(3, Math.min(N - 3, k)), a = j => (X[i - 3][j] - 2 * X[i][j] + X[i + 3][j]) / (9 * h * h); return Math.hypot(a(0), a(1)) < .15 * g0; }); }
  return P.quieto[Math.round(Math.max(0, Math.min(1, t)) * N)];
}
/* Instante que define la técnica: el más exigente que se buscó, o medio ciclo. */
function fase(nombre){ const B = MOVIMIENTOS[nombre].busca, P = listo(nombre); if (!B) return .5; const x = B.en[B.en.length - 1]; return Number.isInteger(x) && P.ts.length > 2 ? Math.min(.98, P.ts[x] + .001) : x; }
function explica(nombre){ const m = MOVIMIENTOS[nombre], a = angulos(estadoEn(nombre, fase(nombre))), t = "rodilla " + Math.round(a.rodilla) + "°, cadera " + Math.round(a.cadera) + "°, hombro " + Math.round(a.hombro) + "°";
  return m.busca ? (ObjetivoHML.aisla(nombre) ? "Técnica que más carga " + ObjetivoHML.zona(nombre) : "Técnica de menor esfuerzo") + " para tus medidas, ya aplicada en «Técnica ideal». En la posición que más exige: " + t + "." : "Técnica " + nota(nombre) + ": aquí el momento estático no decide qué es más eficiente."; }
function topeTobillo(){ const k = estado.capacidad.tobillo_dorsiflexion; return k > 0 ? k : RANGOS_NORKIN.tobillo.dorsiflexion; }
window.MotorHML = { vaiven:nombre => vaiven(listo(nombre), MOVIMIENTOS[nombre]), FRICCION, agarra, evaluar, suelta, enRack, puntoCarga, rapido, estatico, topeTobillo, fase, explica, preparar, cruda, curva, curvaCiclo, repartoPies, ik:(dx, dy, a, b) => ikPierna(dx, dy, a, b), medidas, estadoEn, poseEn, puntos, segmentos, promedio, momentos, soportes, base, optimos, listo, raizReal, nota, angulos, excesoDe, cadena, tobDe, puntaDe, talonDe, piernaOtra, ikBrazo:brazoA, hombroDe, g0,
  duracion:n => listo(n).dur * 1000 };
})();
