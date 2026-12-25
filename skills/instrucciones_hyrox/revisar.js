/* Revisión de las instrucciones. Uso, desde la raíz de la repo:
     node skills/instrucciones_hyrox/revisar.js                 → valida los glosarios
     node skills/instrucciones_hyrox/revisar.js "Face Pull" …   → muestra qué saldría en la tarjeta */
const fs = require("fs"), path = require("path"), raiz = path.join(__dirname, "../..");
const I = require(path.join(raiz, "instrucciones.js"));
const L = [].concat(...I.FAMILIAS.map(f => I.leer(fs.readFileSync(path.join(raiz, `GLOSARIO-MOVIMIENTOS-${f}.md`), "utf8"), f)));
I.usar(L);
const fallas = [], visto = {};
const GENERICO = /^(controla el peso|mant[eé]n la t[eé]cnica|buena t[eé]cnica|usa (la )?t[eé]cnica|ten cuidado)/i;
L.forEach(e => {
  if (!e.alias.length) fallas.push(e.nombre + ": sin Alias");
  if (!/^(Simple|Media|T[eé]cnica)$/.test(e.complejidad)) fallas.push(e.nombre + ": Complejidad debe ser Simple, Media o Técnica");
  I.NIVELES.forEach(n => { if (!e.niveles[n]) fallas.push(e.nombre + ": falta nivel " + n); });
  [e.nombre, ...e.alias].forEach(a => { const k = a.toLowerCase(); if (visto[k] && visto[k] !== e) fallas.push(`Alias repetido: ${a}`); visto[k] = e; });
  [].concat(e.entrenador, ...Object.values(e.niveles)).forEach(b => { if (GENERICO.test(b)) fallas.push(`${e.nombre}: viñeta genérica «${b}»`); });
});
console.log(`${L.length} movimientos, ${fallas.length} fallas`);
fallas.forEach(f => console.log("  - " + f));
process.argv.slice(2).forEach(n => {
  const r = I.componer({ nombre: n, nota: (n.match(/\([^)]*\)/) || [""])[0] });
  console.log("\n" + n + (r.entrada ? ` → ${r.entrada.nombre}` : " → SIN ENTRADA"));
  r.vinetas.forEach(v => console.log("  • " + v));
});
process.exit(fallas.length ? 1 : 0);
