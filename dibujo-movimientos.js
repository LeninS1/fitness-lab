/* Dibujo de lo que rodea al mecanismo (23 Dic 2026): segunda pierna, pies
   inclinados, marcas del suelo que pasan al avanzar e implementos. Es
   esquema: ubica el contacto, no copia ningún aparato. Lo usan la técnica
   ideal y la real, con la misma escala. */
(function(){
"use strict";
const GRIS = "#c7d2e0", TENUE = "rgba(199,210,224,.45)", ORO = "#f5c518";
function pluma(g, X){
  const o = { linea(a, b, c, w){ a = X(a); b = X(b); g.strokeStyle = c || GRIS; g.lineWidth = w || 5; g.lineCap = "round"; g.setLineDash([]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); },
    esc:X({ x:1, y:0 }).x - X({ x:0, y:0 }).x,
    circulo(p, r, c, w, lleno){ const q = X(p); g.beginPath(); g.arc(q.x, q.y, Math.max(2, r * o.esc), 0, Math.PI * 2); if (lleno){ g.fillStyle = lleno; g.fill(); } g.strokeStyle = c || GRIS; g.lineWidth = w || 3; g.stroke(); },
    caja(x0, y0, x1, y1, c, borde){ const a = X({ x:x0, y:y1 }), b = X({ x:x1, y:y0 }); g.fillStyle = c || "rgba(199,210,224,.16)"; g.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); g.strokeStyle = borde || TENUE; g.lineWidth = 2; g.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y); },
    texto(t, p, al){ const q = X(p); g.fillStyle = "#c9d4e3"; g.font = "600 11px Inter,sans-serif"; g.textAlign = al || "center"; g.fillText(t, q.x, q.y); } };
  return o;
}
const lerp = (a, b, u) => ({ x:a.x + (b.x - a.x) * u, y:a.y + (b.y - a.y) * u });
/* Marcas del suelo: quietas en el mundo; si el cuerpo avanza, pasan. */
function suelo(g, X, W, cam){ const p = pluma(g, X), y = X({ x:0, y:0 }).y, ox = X({ x:0, y:0 }).x, paso = .5 * p.esc; if (!(paso > 4)) return; const d = ((ox - cam * p.esc) % paso + paso) % paso;
  g.strokeStyle = "rgba(139,152,169,.9)"; g.lineWidth = 2; for (let x = d; x < W - 6; x += paso){ if (x < 6) continue; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 9); g.stroke(); } }
/* Lo que va detrás del cuerpo: la otra pierna y el otro brazo. */
function detras(g, X, pts, e, colores){
  const p = pluma(g, X), o = e.otra, b = e.brazo2; g.save(); g.globalAlpha = .42;
  if (b){ p.linea(pts[3], b.cod, colores[4], 6); p.linea(b.cod, b.mun, colores[5], 6); }
  if (o){ p.linea(pts[2], o.rod, colores[2], 6); p.linea(o.rod, o.tob, colores[1], 6); p.linea(o.talon, o.punta, colores[0], 6); p.linea(o.tob, lerp(o.talon, o.punta, .3), colores[0], 5); }
  g.restore();
}
function pie(g, X, pts, talon, punta, color){ const p = pluma(g, X); p.linea(talon, punta, color, 6); p.linea(pts[0], lerp(talon, punta, .3), color, 5); }
/* ---- Implementos ---- */
function dir(a, b){ const d = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x:(b.x - a.x) / d, y:(b.y - a.y) / d }; }
function implemento(g, X, pts, e, mov, W){
  const p = pluma(g, X), c = MotorHML.medidas(), G = MotorHML.listo(e.guion).gui, cam = e.cam || 0, m = pts[5], u = dir(pts[4], m), h = pts[3], cad = pts[2], punta = { x:m.x + u.x * .09, y:m.y + u.y * .09 }, tipo = mov.impl; if (!tipo) return;
  const barra = (q, r) => { p.linea({ x:q.x - .05, y:q.y }, { x:q.x + .05, y:q.y }, GRIS, 5); p.circulo(q, r === undefined ? .225 : r, "#8b98a9", 3); p.circulo(q, .03, GRIS, 3, GRIS); };
  const mancuerna = q => { p.linea({ x:q.x - .10, y:q.y }, { x:q.x + .10, y:q.y }, GRIS, 4); [-.11, .11].forEach(d => p.linea({ x:q.x + d, y:q.y - .06 }, { x:q.x + d, y:q.y + .06 }, GRIS, 8)); };
  const pesa = q => { p.circulo({ x:q.x + u.x * .12, y:q.y + u.y * .12 }, .10, GRIS, 3, "rgba(199,210,224,.25)"); p.circulo({ x:q.x + u.x * .02, y:q.y + u.y * .02 }, .05, GRIS, 3); };
  const doblado = Math.abs(Math.hypot(m.x - h.x, m.y - h.y)) < .30 && m.y > h.y - .16; // en el rack la barra descansa en el hombro
  switch (tipo){
    case "barra": barra(doblado && mov.puntoTipo !== "hombro" && e.pose[4] > 190 ? { x:h.x + .07, y:h.y + .04 } : e.pose[4] > 100 && e.pose[3] < 0 && doblado ? { x:h.x - .04, y:h.y + .05 } : punta); break;
    case "barraHombro": barra(e.pose[3] > 60 ? { x:h.x + .07, y:h.y + .04 } : { x:h.x - .04, y:h.y + .05 }); break;
    case "barraHombroCajon": barra({ x:h.x - .04, y:h.y + .05 }); { const b = MotorHML.estadoEn(e.guion, .45), P = MotorHML.cadena(c, b.tob, b.pose, 1), t = P[2].y - .09; p.caja(P[2].x - .36, 0, P[2].x + .14, t); } break;
    case "barraCodo": barra(pts[4]); break;
    case "barraCadera": barra({ x:cad.x, y:cad.y + .10 }); break;
    case "mancuerna": mancuerna(punta); break;
    case "kb": pesa(m); break;
    case "kbLado": pesa(m); if (mov.dos) pesa(m); break;
    case "kbPecho": pesa(punta); break;
    case "saco": g.save(); { const q = X({ x:h.x, y:h.y + .07 }); g.translate(q.x, q.y); g.rotate(e.pose[2] * Math.PI / 180); g.beginPath(); g.ellipse(0, 0, .24 * p.esc, .10 * p.esc, 0, 0, 7); g.fillStyle = "rgba(245,197,24,.18)"; g.fill(); g.strokeStyle = ORO; g.lineWidth = 3; g.stroke(); } g.restore(); break;
    case "trineoEmpuje": { const x = m.x + .06; p.linea({ x, y:.12 }, { x, y:m.y + .20 }, GRIS, 7); p.linea({ x:x + .62, y:.12 }, { x:x + .62, y:m.y + .20 }, TENUE, 6); p.linea({ x:x - .10, y:.05 }, { x:x + .85, y:.05 }, GRIS, 8); p.caja(x + .10, .10, x + .52, .34, "rgba(199,210,224,.25)"); } break;
    case "cuerdaTrineo": { const x = mov.desplaza ? m.x + .75 : 1.3; p.linea(punta, { x, y:.22 }, ORO, 3); p.linea({ x, y:.05 }, { x:x + .5, y:.05 }, GRIS, 8); p.caja(x + .05, .08, x + .45, .36, "rgba(199,210,224,.25)"); } break;
    case "ski": { const a = { x:.62, y:2.15 }; p.linea({ x:.72, y:0 }, { x:.72, y:2.2 }, GRIS, 7); p.circulo({ x:.72, y:1.95 }, .17, TENUE, 3); p.linea(a, punta, ORO, 2.5); p.linea({ x:-.25, y:-.01 }, { x:.8, y:-.01 }, GRIS, 5); } break;
    case "remo": { const y = .24; p.linea({ x:-1.25, y:.29 }, { x:.25, y }, TENUE, 7); p.linea({ x:-1.15, y:.28 }, { x:-1.15, y:0 }, TENUE, 5); p.circulo({ x:.62, y:.36 }, .27, GRIS, 4, "rgba(199,210,224,.12)"); p.linea({ x:.62, y:.09 }, { x:.62, y:0 }, TENUE, 5); p.linea(punta, { x:.55, y:.60 }, ORO, 2.5); p.linea({ x:cad.x - .14, y:cad.y - .11 }, { x:cad.x + .12, y:cad.y - .11 }, GRIS, 8); p.linea({ x:.02, y:.14 }, { x:.24, y:.40 }, TENUE, 6); } break;
    case "balonPared": { const o = G.objeto, P = MotorHML.listo(e.guion), dur = P.dur, a = P.ts[o.suelta], b = P.ts[o.coge], x = m.x + .55; const xp = objetoPared(e.guion), t = e.t; let q = { x:m.x + .10 * Math.max(0, u.x) + .03, y:m.y + .11 * (u.y > 0 ? 1 : .6) };
        if (!e.real && t > a && t < b){ const A = balonEn(e.guion, a), B = balonEn(e.guion, b), T = (b - a) * dur, s = (t - a) * dur, tm = T / 2; const v = (B.y - A.y) / T + 9.81 * T / 2; q = { x:s < tm ? A.x + (xp - .15 - A.x) * s / tm : xp - .15 + (B.x - xp + .15) * (s - tm) / tm, y:A.y + v * s - 4.905 * s * s }; }
        p.linea({ x:xp, y:0 }, { x:xp, y:o.meta + .35 }, TENUE, 6); p.linea({ x:xp - .03, y:o.meta - .15 }, { x:xp - .03, y:o.meta + .15 }, ORO, 5); p.texto(o.meta.toFixed(2) + " m", { x:xp - .08, y:o.meta }, "right"); p.circulo(q, .15, ORO, 3, "rgba(245,197,24,.20)"); } break;
    case "barraFija": { const a = G.ancla(c, 0); p.linea({ x:-.36, y:a.y + .05 }, { x:.36, y:a.y + .05 }, GRIS, 6); } break;
    case "barraAlta": { const x = G.xb - cam, y = G.yb + .05; p.linea({ x:x - .3, y }, { x:x + .3, y }, GRIS, 6); } break;
    case "anillas": { const a = G.ancla(c, 0); p.circulo({ x:0, y:a.y }, .09, GRIS, 4); p.linea({ x:0, y:a.y + .09 }, { x:0, y:a.y + 1.1 }, TENUE, 3); } break;
    case "anillasX": { const k = G.claves[0].mano; p.circulo({ x:k.x - cam, y:k.y }, .09, GRIS, 4); p.linea({ x:k.x - cam, y:k.y + .09 }, { x:k.x - cam + .05, y:k.y + 1 }, TENUE, 3); } break;
    case "paralelas": { const a = G.ancla(c, 0); p.linea({ x:-.2, y:a.y - .05 }, { x:.24, y:a.y - .05 }, GRIS, 6); p.linea({ x:.24, y:a.y - .05 }, { x:.24, y:0 }, TENUE, 5); } break;
    case "tacos": { const x = G.claves[0].mano.x - cam; p.caja(x - .10, 0, x + .10, .10); } break;
    case "paredMano": p.linea({ x:.26, y:0 }, { x:.26, y:c.cuerpo + c.brazo + .3 }, TENUE, 6); break;
    case "paredAtras": p.linea({ x:cad.x - .13, y:0 }, { x:cad.x - .13, y:c.cuerpo + .2 }, TENUE, 6); break;
    case "bancaBarra": case "bancaMancuerna": { const t = e.pose[2] * Math.PI / 180, n = { x:Math.cos(t), y:-Math.sin(t) }, z = .11, a = { x:cad.x - n.x * z * (Math.cos(t) < .3 ? 0 : 1), y:cad.y - z }, b = { x:h.x - Math.cos(t) * z, y:h.y + Math.sin(t) * z }; const fin = { x:b.x + (b.x - a.x) * .35, y:b.y + (b.y - a.y) * .35 }; p.linea({ x:cad.x + .12, y:cad.y - z }, a, GRIS, 9); p.linea(a, fin, GRIS, 9); p.linea({ x:cad.x, y:cad.y - z }, { x:cad.x, y:0 }, TENUE, 6); p.linea({ x:fin.x + .06, y:fin.y }, { x:fin.x + .06, y:0 }, TENUE, 6); tipo === "bancaBarra" ? barra(punta) : mancuerna(punta); } break;
    case "bancoAtras": { const k = G.claves[0].otra; p.caja(k.x - .32 - cam, 0, k.x + .16 - cam, k.y - .06); pesa(m); } break;
    case "bancoManos": { const k = G.claves[0].mano; p.caja(k.x - .42 - cam, 0, k.x + .03 - cam, k.y - .06); } break;
    case "cajon": { const q = mov.caja(c), x = q.x - cam; for (const d of (G.D && mov.desplaza ? [0] : [0])) p.caja(x + d, 0, x + d + .61, q.h); } break;
    case "comba": { const n = G.vueltas, P = MotorHML.listo(e.guion), t0 = P.ts[3], a = 2 * Math.PI * n * (e.t - t0) + Math.PI, cen = m, r = m.y - .02 + .05, q = { x:cen.x + r * Math.sin(-a) * .55, y:cen.y + r * Math.cos(a) }; const s = X(cen), z = X(q); g.strokeStyle = ORO; g.lineWidth = 2.5; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(z.x, z.y); g.stroke(); p.circulo(q, .025, ORO, 2, ORO); } break;
    case "ghd": case "ghdAtras": { const s = tipo === "ghd" ? 1 : -1, y = .97; p.circulo({ x:0, y:y - .02 }, .11, GRIS, 4, "rgba(199,210,224,.2)"); p.linea({ x:0, y:y - .13 }, { x:0, y:0 }, TENUE, 6); const t = pts[0]; p.circulo({ x:t.x - s * .02, y:t.y + .10 }, .05, GRIS, 3); p.circulo({ x:t.x, y:t.y - .10 }, .05, GRIS, 3); p.linea({ x:t.x, y:t.y - .14 }, { x:t.x, y:0 }, TENUE, 6); } break;
    case "poleaAlta": { const y = h.y + .55; p.circulo({ x:m.x, y }, .06, GRIS, 3); p.linea({ x:m.x, y:y - .06 }, punta, ORO, 2.5); } break;
    case "poleaFrente": { const x = h.x + 1.15, y = h.y; p.circulo({ x, y }, .06, GRIS, 3); p.linea({ x:x - .06, y }, punta, ORO, 2.5); } break;
    case "poleaAsiento": case "asiento": p.linea({ x:cad.x - .20, y:cad.y - .11 }, { x:cad.x + .28, y:cad.y - .11 }, GRIS, 9); p.linea({ x:cad.x, y:cad.y - .13 }, { x:cad.x, y:0 }, TENUE, 6); if (tipo === "poleaAsiento"){ const y = h.y + c.brazo + .35; p.circulo({ x:m.x, y }, .06, GRIS, 3); p.linea({ x:m.x, y:y - .06 }, punta, ORO, 2.5); } break;
    case "poleaRemo": p.linea({ x:cad.x - .25, y:cad.y - .11 }, { x:cad.x + .55, y:cad.y - .11 }, GRIS, 9); p.linea({ x:cad.x + .1, y:cad.y - .13 }, { x:cad.x + .1, y:0 }, TENUE, 6); { const x = 1.35; p.circulo({ x, y:m.y }, .06, GRIS, 3); p.linea({ x:x - .06, y:m.y }, punta, ORO, 2.5); } break;
    case "bici": { const z = G.centro, r = .17; p.circulo({ x:z.x + .55, y:.40 }, .32, GRIS, 4, "rgba(199,210,224,.08)"); p.linea({ x:cad.x, y:cad.y - .10 }, { x:z.x, y:z.y }, TENUE, 7); p.linea(z, { x:z.x + .55, y:.40 }, TENUE, 7); p.linea({ x:cad.x - .14, y:cad.y - .10 }, { x:cad.x + .10, y:cad.y - .10 }, GRIS, 9); p.linea({ x:z.x + .45, y:.45 }, { x:m.x + .02, y:m.y - .02 }, TENUE, 6); p.circulo(z, r, TENUE, 2); const l = lerp(e.otra.talon, e.otra.punta, .62); const k = MotorHML.puntaDe(c, pts[0], e.pie || 0); p.linea({ x:k.x - .05 * c.l0, y:k.y + .02 }, z, GRIS, 4); p.linea({ x:e.otra.punta.x - .05 * c.l0, y:e.otra.punta.y + .02 }, z, TENUE, 4); } break;
  }
}
function balonEn(n, t){ const c = MotorHML.medidas(), e = MotorHML.estadoEn(n, t), P = MotorHML.cadena(c, e.tob, e.pose, e.fb), u = dir(P[4], P[5]); return { x:P[5].x + .10 * Math.max(0, u.x) + .03, y:P[5].y + .11 * (u.y > 0 ? 1 : .6) }; }
function objetoPared(n){ const P = MotorHML.listo(n); if (P.xPared === undefined){ let x = 0; for (let k = 0; k <= 40; k++) x = Math.max(x, balonEn(n, k / 40).x); P.xPared = x + .32; } return P.xPared; }
/* Puntos que el encuadre debe incluir, además del cuerpo. */
function alcance(nombre, mov){ const c = MotorHML.medidas(), L = MotorHML.listo(nombre), G = L.gui;
  switch (mov.impl){ case "ski": return [[.85, 2.25]]; case "remo": return [[.9, .1], [-1.25, .1]]; case "balonPared": return [[objetoPared(nombre), G.objeto.meta + .4]]; case "trineoEmpuje": return [[1.75, .1]]; case "cuerdaTrineo": return [[mov.desplaza ? 1.6 : 1.85, .1]]; case "barraFija": return [[.36, G.ancla(c, 0).y + .1], [-.36, 1]]; case "anillas": return [[.1, G.ancla(c, 0).y + .5]]; case "bici": return [[1.0, .1]]; case "poleaRemo": return [[1.45, .5]]; case "poleaFrente": return [[1.2, 1]]; case "poleaAsiento": return [[0, 1.9]]; case "bancaBarra": return [[-1.3, .3]]; case "barraAlta": return [[0, G.yb + .1]];
    case "cajon": if (mov.desplaza) return [[1, .6]]; { const q = mov.caja(c); return [[q.x + .65, q.h]]; } case "bancoAtras": return [[G.claves[0].otra.x - .34, .3]]; case "bancoManos": return [[-.45, .3]]; case "paredMano": return [[.35, 1]]; case "barra": return [[.4, .3], [-.3, .3]]; }
  return []; }
window.DibujoHML = { suelo, detras, pie, implemento, alcance };
})();
