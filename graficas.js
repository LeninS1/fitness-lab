/* Gráficas de Mechanics Lab — un solo dibujo para el Panel y Análisis
   Vectorial (23 Dic 2026). Instrumento de medición: rejilla tenue, marcas en
   números redondos, líneas finas y el valor de cada serie en la cabecera, no
   encima de los datos. El color nombra la parte del cuerpo y es el mismo en
   las dos páginas; los números van siempre en tinta de texto. */
(function(){
"use strict";
const COLOR = { tronco:"#dcdfe2", brazo:"#1aa6b7", antebrazo:"#5c80f2", femur:"#72b02f", tibia:"#dc3d55", pie:"#b36be0",
  hombro:"#dcdfe2", codo:"#1aa6b7", cadera:"#72b02f", rodilla:"#dc3d55", tobillo:"#b36be0",
  bien:"#1d4a80", mal:"#cf4f00", a:"#1d4a80", b:"#7a96b8", c:"#cf4f00", /* lo que no es parte del cuerpo */ neutro:"#dcdfe2" };
const T = { fondo:"#eef3f9", borde:"#b9cbdf", rejilla:"#d8e3ef", cero:"#8aa3bf", tinta:"#10233c", suave:"#435a73", tenue:"#5c7087" };
/* Las pantallas (gráficas y mecanismos) son claras. Cada color se declara una
   vez, en su tono para fondo oscuro (video, lecturas), y aquí se pasa al tono
   de la misma familia que se lee sobre claro. */
const TINTA = { "#dcdfe2":"#38495c", "#e8eaec":"#38495c", "#ffffff":"#1c3452", "#fff":"#1c3452", "#f2f3f4":"#1c3452", "#cfd3d7":"#33475f", "#a3a9af":"#6b7d90",
  "#c9cdd1":"#61768d", "#90979e":"#6b7d90", "#5a6168":"#7f93a8", "#141517":"#eef3f9", "#1aa6b7":"#00899c", "#7fcad4":"#5fb0bb", "#5c80f2":"#3f62dc", "#72b02f":"#4f8a10", "#a5cf7a":"#8fb868",
  "#dc3d55":"#c4204a", "#e98a97":"#e0808f", "#b36be0":"#9440cc", "#cfa3ec":"#bd8fdc", "#a78bfa":"#6d4fd0", "#2f9e6b":"#1f8757", "#22c55e":"#18a04a", "#f5c518":"#e3b000",
  "#ff2222":"#e01b24", "#ff5a5a":"#d92d3a", "#ff6b6b":"#c9202c", "#22d3ee":"#0a8fa8" };
const TINTA_RGB = [[[199,210,224],[58,82,110],1.25], [[139,152,169],[70,104,146],1.3], [[230,235,242],[58,82,110],1], [[255,255,255],[28,52,82],1], [[0,0,0],[255,255,255],1], [[245,197,24],[56,73,92],1], [[255,90,90],[201,32,44],1], [[255,34,34],[224,27,36],1]];
function sobreClaro(c){
  if (typeof c !== "string") return c; const k = c.toLowerCase(); if (TINTA[k]) return TINTA[k];
  const m = k.match(/^rgba\(([\d.]+),\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)\)$/); if (!m) return c;
  const r = TINTA_RGB.find(([a]) => a.every((v, i) => v === +m[i + 1])); return r ? "rgba(" + r[1].join(",") + "," + Math.min(1, m[4] * r[2]).toFixed(3) + ")" : c;
}
/* Deja un lienzo listo para pantalla clara: todo lo que se pinte en él pasa por sobreClaro. */
function pantallaClara(cv){
  const g = cv.getContext("2d"), P = CanvasRenderingContext2D.prototype; if (g.pantallaClara) return g; g.pantallaClara = true;
  for (const k of ["fillStyle", "strokeStyle"]){ const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(g, k, { get(){ return d.get.call(this); }, set(v){ d.set.call(this, sobreClaro(v)); } }); }
  return g;
}
const F = "Inter,system-ui,sans-serif", hay = x => x !== null && x !== undefined && isFinite(x);
/* Escala con pasos 1-2-2.5-5; en grados, 15-30-45-90. */
function escala(min, max, n, grados){
  // Casi plana es plana: con un rango del tamaño del redondeo, el paso no avanzaba y la página se trababa.
  if (!(max - min > 1e-6 * Math.max(1, Math.abs(min), Math.abs(max)))){ const m = (min + max) / 2; min = max = m; }
  if (!(max > min)){ const d = Math.abs(min) * .1 || 1; min -= d; max += d; }
  const bruto = (max - min) / n, p = Math.pow(10, Math.floor(Math.log10(bruto)));
  const paso = (grados ? [5,10,15,30,45,90,180].find(x => x >= bruto) : 0) || p * [1,2,2.5,5,10].find(x => x * p >= bruto - 1e-12);
  const a = Math.floor(min / paso + 1e-9) * paso, b = Math.ceil(max / paso - 1e-9) * paso, m = [];
  for (let x = a; x <= b + paso * 1e-6; x += paso) m.push(Math.abs(x) < paso * 1e-6 ? 0 : x);
  return { a, b, m, dec:Math.max(0, Math.min(3, -Math.floor(Math.log10(paso) + 1e-9) + (Math.abs(paso / p - 2.5) < 1e-9 ? 1 : 0))) };
}
const numero = (x, dec) => (Math.round(x * 10 ** dec) === 0 ? 0 : x).toFixed(dec).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ",");
/* o: { titulo, unidad, series:[{nombre, c, x:[], y:[], u, punteada}], x0, x1, grados, dominio:[a,b],
   ejeX, fx, pasoX, cursor, en:{indice} | marcas:[x], tramo, mensaje, libre }. Devuelve { X, inversa }. */
function dibujar(cv, o){
  const g = cv.getContext("2d"), caja = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = Math.max(160, caja.width), H = Math.max(80, caja.height);
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)){ cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = "alphabetic"; g.setLineDash([]);
  g.fillStyle = T.fondo; g.beginPath(); g.roundRect(.5, .5, W - 1, H - 1, 2); g.fill(); g.strokeStyle = T.borde; g.lineWidth = 1; g.stroke();
  const M = 12, letra = (peso, t) => { g.font = peso + " " + t + "px " + F; }, ajustar = (peso, t, txt, ancho) => { letra(peso, t); const w = g.measureText(txt).width; if (w > ancho) letra(peso, t * ancho / w); };
  letra(500, 10.5); g.fillStyle = T.suave; g.textAlign = "right"; if (o.unidad) g.fillText(o.unidad, W - M, 20);
  const wU = o.unidad ? g.measureText(o.unidad).width + 10 : 0;
  g.textAlign = "left"; g.fillStyle = T.tinta; ajustar(600, 12.5, o.titulo, W - 2 * M - wU); g.fillText(o.titulo, M, 20);
  const aviso = t => { g.textAlign = "center"; g.fillStyle = T.tenue; ajustar(500, 11.5, t, W - 2 * M); g.fillText(t, W / 2, H / 2 + 8); g.textAlign = "left"; return null; };
  // Sin video: qué se va a medir y con qué color, sin inventar datos
  if (o.vacio){ const n = o.vacio.length, col = Math.min(78, (W - 2 * M) / n), top = 82, b = H - 20;
    letra(500, 10); const tn = Math.max(7.5, 10 * Math.min(1, (col - 5) / Math.max(...o.vacio.map(s => g.measureText(s[0]).width))));
    o.vacio.forEach(([t, c], i) => { const x = M + i * col; g.strokeStyle = sobreClaro(c); g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, 32.5); g.lineTo(x + 14, 32.5); g.stroke();
      letra(500, tn); g.fillStyle = T.suave; g.fillText(t, x, 46); g.fillStyle = T.tenue; letra(600, 12.5); g.fillText("—", x, 61); });
    g.lineWidth = 1; for (let i = 0; i < 5; i++){ g.strokeStyle = i === 4 ? T.cero : T.rejilla; const v = Math.round(top + (b - top) * i / 4) + .5; g.beginPath(); g.moveTo(M, v); g.lineTo(W - M, v); g.stroke(); }
    return null; }
  if (o.mensaje !== undefined) return o.mensaje ? aviso(o.mensaje) : null;
  const S = o.series, y = S.flatMap(s => s.y.filter(hay)); if (!y.length) return aviso("Sin dato");
  // Cabecera de lectura: color, nombre y valor en el cursor
  const bajo = H < 150, n = S.length, col = Math.min(bajo ? 84 : 78, (W - 2 * M) / n), alto = bajo ? 30 : 34;
  let lo = Math.min(...y), hi = Math.max(...y); if (o.dominio){ lo = Math.min(lo, o.dominio[0]); hi = Math.max(hi, o.dominio[1]); }
  const top = 30 + alto + 18, bot = 22 + (o.ejeX ? 13 : 0), E = escala(lo, hi, H - top - bot > 170 ? 5 : H - top - bot > 90 ? 4 : 2, o.grados);
  const lee = (s, u) => { if (s.lectura !== undefined) return s.lectura; if (u === null || u === undefined) return null; let k = o.libre ? -1 : 0, d = Infinity;
    if (!o.libre) for (let i = 0; i < s.x.length; i++){ const q = Math.abs(s.x[i] - u); if (q < d){ d = q; k = i; } } return k < 0 || !hay(s.y[k]) ? null : s.y[k]; };
  letra(500, 10); const tn = Math.max(7.5, 10 * Math.min(1, (col - 5) / Math.max(...S.map(s => g.measureText(s.nombre).width)))); // un solo tamaño
  S.forEach((s, i) => { const x = M + i * col, v = lee(s, o.cursor), a = s.y.filter(hay), dec = !a.length ? 0 : s.dec !== undefined ? s.dec : Math.max(E.dec, hi - lo < 20 ? (hi - lo < 2 ? 2 : 1) : 0);
    g.strokeStyle = sobreClaro(s.c); g.lineWidth = 2.5; g.lineCap = "butt"; g.beginPath(); g.moveTo(x, 32.5); g.lineTo(x + 14, 32.5); g.stroke();
    g.fillStyle = T.suave; letra(500, tn); g.fillText(s.nombre, x, 46);
    g.fillStyle = v === null ? T.tenue : T.tinta; const t = v === null ? (a.length ? "—" : "sin dato") : numero(v, dec); ajustar(600, v === null && !a.length ? 10 : 12.5, t, col - 6); g.fillText(t, x, 61); });
  // Ejes
  letra(500, 10); const et = E.m.map(v => numero(v, E.dec)), P = M + Math.max(...et.map(t => g.measureText(t).width)) + 8, R = W - M;
  const X = u => P + (u - o.x0) / ((o.x1 - o.x0) || 1) * (R - P), Y = v => H - bot - (v - E.a) / (E.b - E.a) * (H - bot - top), px = v => Math.round(v) + .5;
  E.m.forEach((v, i) => { g.strokeStyle = v === 0 ? T.cero : T.rejilla; g.lineWidth = 1; g.beginPath(); g.moveTo(P, px(Y(v))); g.lineTo(R, px(Y(v))); g.stroke();
    g.textAlign = "right"; g.fillStyle = T.suave; g.fillText(et[i], P - 6, Y(v) + 3.5); });
  const cuantos = Math.max(2, Math.floor((R - P) / 34) + 1), ex = escala(o.x0, o.x1, cuantos, o.libre), fx = o.fx || (v => numero(v, ex.dec));
  let libreX = -Infinity; g.textAlign = "center"; ex.m.filter(v => v >= o.x0 - 1e-9 && v <= o.x1 + 1e-9).forEach(v => { const x = X(v);
    g.strokeStyle = T.cero; g.beginPath(); g.moveTo(px(x), H - bot); g.lineTo(px(x), H - bot + 4); g.stroke(); g.fillStyle = T.suave;
    const t = fx(v), w = g.measureText(t).width / 2; const c = Math.max(P + w - 4, Math.min(R - w, x)); if (c - w < libreX + 5) return; libreX = c + w; g.fillText(t, c, H - bot + 15); });
  if (o.ejeX){ g.fillStyle = T.tenue; g.fillText(o.ejeX, (P + R) / 2, H - 7); }
  // Repeticiones: guía tenue y su número
  if (o.marcas && o.marcas.length){ const junto = (R - P) / o.marcas.length < 11; letra(500, 9);
    o.marcas.forEach((m, i) => { const x = X(m); if (x < P - 1 || x > R + 1) return; g.strokeStyle = "rgba(74,96,120,.16)"; g.beginPath(); g.moveTo(px(x), top - 2); g.lineTo(px(x), H - bot); g.stroke();
      if (!junto || i % 5 === 4 || !i){ g.fillStyle = T.tenue; g.textAlign = "center"; g.fillText(String(i + 1), x, top - 5); } }); }
  // Series: donde no hubo medida queda el hueco
  g.save(); g.beginPath(); g.rect(P - 1, top - 3, R - P + 2, H - bot - top + 6); g.clip();
  // La de mayor recorrido va al fondo: así no tapa a las que se mueven menos.
  const alcance = s => { const q = s.y.filter(hay).sort((a, b) => a - b), n = q.length - 1; return n < 0 ? 0 : q[Math.floor(.95 * n)] - q[Math.floor(.05 * n)]; };
  (o.libre || S.length < 2 ? S : S.map(s => [alcance(s), s]).sort((a, b) => b[0] - a[0]).map(q => q[1])).forEach(s => { const N = s.y.length, denso = N > 3 * (R - P); g.strokeStyle = sobreClaro(s.c); g.lineWidth = denso ? 1.25 : 1.75; g.lineJoin = "round"; g.lineCap = "round"; g.beginPath(); let abierta = false;
    for (let i = 0; i < N; i++){ if (!hay(s.y[i]) || !hay(s.x[i])){ abierta = false; continue; } const x = X(s.x[i]), v = Y(s.y[i]); abierta ? g.lineTo(x, v) : g.moveTo(x, v); abierta = true; }
    g.stroke(); });
  g.restore();
  // Cursor
  const punto = (x, v, c) => { g.beginPath(); g.arc(x, v, 3.5, 0, 7); g.fillStyle = sobreClaro(c); g.fill(); g.strokeStyle = T.fondo; g.lineWidth = 1.5; g.stroke(); };
  if (o.libre) S.forEach(s => { if (s.punto && hay(s.punto[0]) && hay(s.punto[1])) punto(X(s.punto[0]), Y(s.punto[1]), s.c); });
  else if (hay(o.cursor)){ const u = Math.max(o.x0, Math.min(o.x1, o.cursor)), x = X(u); g.strokeStyle = "rgba(18,41,74,.65)"; g.lineWidth = 1; g.beginPath(); g.moveTo(px(x), top - 2); g.lineTo(px(x), H - bot); g.stroke();
    S.forEach(s => { const v = lee(s, u); if (v !== null) punto(x, Y(v), s.c); }); }
  g.textAlign = "left";
  return { P, R, valor:x => Math.max(o.x0, Math.min(o.x1, o.x0 + (x - P) / (R - P) * (o.x1 - o.x0))) };
}
/* Centro de masa: símbolo técnico de círculo en cuadrantes. */
function simboloCM(g, x, y, r, c){ g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = "#141517"; g.fill(); g.fillStyle = c;
  [0, 2].forEach(k => { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, k * Math.PI / 2, (k + 1) * Math.PI / 2); g.fill(); });
  g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = c; g.lineWidth = 1.5; g.stroke(); g.restore(); }
/* Pie de perfil: talón redondo, planta, punta y empeine que sube al tobillo.
   Los tres puntos van en píxeles; nada sobresale detrás del talón. */
function pie(g, tob, talon, punta, color){
  const L = Math.hypot(punta.x - talon.x, punta.y - talon.y); if (!(L > 4)) return;
  const ux = (punta.x - talon.x) / L, uy = (punta.y - talon.y) / L, s = (tob.x - talon.x) * -uy + (tob.y - talon.y) * ux < 0 ? -1 : 1, nx = -uy * s, ny = ux * s;
  const a = Math.max(.12, Math.min(.5, ((tob.x - talon.x) * ux + (tob.y - talon.y) * uy) / L)), h = Math.max(.2, Math.min(.5, ((tob.x - talon.x) * nx + (tob.y - talon.y) * ny) / L));
  const q = (x, y) => [talon.x + (ux * x + nx * y) * L, talon.y + (uy * x + ny * y) * L];
  g.save(); g.setLineDash([]); g.lineJoin = "round"; g.beginPath(); g.moveTo(...q(a - .1, h + .02));
  g.bezierCurveTo(...q(a - .1, h * .72), ...q(0, h * .72), ...q(0, h * .34)); g.quadraticCurveTo(...q(0, 0), ...q(.1, 0)); // tendón y talón
  g.lineTo(...q(.92, 0)); g.quadraticCurveTo(...q(1, 0), ...q(1, .06)); g.quadraticCurveTo(...q(.99, .12), ...q(.88, .14)); // planta y punta
  g.bezierCurveTo(...q(.66, .19), ...q(a + .2, h * .72), ...q(a + .12, h + .02)); g.quadraticCurveTo(...q(a, h + .1), ...q(a - .1, h + .02)); g.closePath(); // empeine
  g.fillStyle = color; g.fill(); g.strokeStyle = color; g.lineWidth = 1.5; g.stroke(); g.restore();
}
window.GraficasHML = { pie, COLOR, sobreClaro, pantallaClara, dibujar, escala, numero, simboloCM };
})();
