/* Instrucciones por movimiento (25 Dic 2026).
   Dueños: GLOSARIO-INSTRUCCIONES.md (qué se dice y cuándo) y los
   GLOSARIO-MOVIMIENTOS-<FAMILIA>.md (qué dice cada movimiento).
   Este archivo NO guarda textos: lee los glosarios y razona cuál toca.

   Orden de las viñetas de una tarjeta:
     1. Lo que el entrenador escribió en la hoja para ese ejercicio.
     2. Lo que las indicaciones del día digan de ese movimiento.
     3. El tempo, en palabras.
     4. «Del entrenador» en el glosario.
     5. El nivel del atleta para ese movimiento.
     6. El error más común, con su corrección.
   Un movimiento sin entrada se queda sin texto: no se rellena. */
(function(raiz){
  "use strict";
  var FAMILIAS = ["SKILL","HALTEROFILIA","FUERZA","ACCESORIOS","MOVILIDAD","ACTIVACION-CORE","HYROX","SALTOS"];
  var NIVELES = ["Primerizo","Principiante","Intermedio","Avanzado","Elite"];
  var entradas = [], alias = [];

  function norm(t){
    return String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/farmer'?s/g, "farmer").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function mayus(t){ t = String(t).trim().replace(/(\d) (s|min|cm|m)(?![a-záéíóú])/g, "$1\u00a0$2"); return t.charAt(0).toUpperCase() + t.slice(1); }

  function leer(md, familia){
    var salida = [], e = null, zona = "";
    String(md).split(/\r?\n/).forEach(function(l){
      var m;
      if((m = l.match(/^## (.+)$/))){
        e = { nombre: m[1].trim(), familia: familia, alias: [], complejidad: "", entrenador: [], errores: [], niveles: {} };
        zona = ""; salida.push(e); return;
      }
      if(!e) return;
      if((m = l.match(/^- \*\*Alias:\*\*\s*(.+)$/))){ e.alias = m[1].split(";").map(function(a){ return a.trim(); }).filter(Boolean); return; }
      if((m = l.match(/^- \*\*Complejidad:\*\*\s*(\S+)/))){ e.complejidad = m[1]; return; }
      if((m = l.match(/^\*\*(.+?):?\*\*:?\s*$/))){ zona = m[1].replace(/\s*\(.*$/, ""); return; }
      if((m = l.match(/^\d+\.\s*(.+?)\s*→\s*(.+)$/)) && /^Errores/.test(zona)){ e.errores.push([m[1], m[2]]); return; }
      if((m = l.match(/^- (.+)$/))){
        if(zona === "Del entrenador") e.entrenador.push(m[1]);
        else zona.split("/").forEach(function(n){
          n = n.trim();
          if(NIVELES.indexOf(n) >= 0) (e.niveles[n] = e.niveles[n] || []).push(m[1]);
        });
      }
    });
    /* Solo son movimientos las secciones con niveles; las demás son texto del glosario. */
    return salida.filter(function(x){ return Object.keys(x.niveles).length; });
  }
  function usar(lista){
    entradas = lista; alias = [];
    lista.forEach(function(e){
      [e.nombre].concat(e.alias).forEach(function(a){ var k = norm(a); if(k) alias.push([k, e]); });
    });
    alias.sort(function(a, b){ return b[0].length - a[0].length; });
  }
  /* El alias más largo que aparezca completo en el nombre. */
  function buscar(nombre){
    var n = " " + norm(String(nombre || "").replace(/@.*$/, "")) + " ";
    if(/^ (test|prueba|medio simulador|simulador|workout|amrap|emom|for time|superset|despues del gym) /.test(n)) return null;
    for(var i = 0; i < alias.length; i++) if(n.indexOf(" " + alias[i][0] + " ") >= 0) return alias[i][1];
    return null;
  }

  /* Nivel del atleta PARA ese movimiento. Manda «Nivel» del perfil; si
     no hay, los años entrenando; si tampoco, Intermedio. Un rango
     («Intermedio/avanzado») usa el bajo en lo técnico y el alto en lo
     demás. Los años generales no garantizan técnica: en lo técnico
     bajan un nivel. */
  function nivelDe(perfil, e){
    perfil = perfil || {};
    var tecnico = !!e && /^t[eé]cnica/i.test(e.complejidad), txt = norm(perfil.nivel);
    var dichos = NIVELES.map(function(n, i){ return new RegExp("\\b" + norm(n) + "\\b").test(txt) ? i : -1; }).filter(function(i){ return i >= 0; });
    if(dichos.length) return { i: tecnico ? dichos[0] : dichos[dichos.length - 1], fuente: "perfil" };
    var a = parseFloat(String(perfil.anosEntrenando || "").replace(",", "."));
    if(isFinite(a)){
      var i = a < 0.5 ? 0 : a < 1.5 ? 1 : a < 4 ? 2 : a < 8 ? 3 : 4;
      return { i: tecnico ? Math.max(0, i - 1) : i, fuente: "años entrenando" };
    }
    return { i: 2, fuente: "sin dato" };
  }
  function textoNivel(e, i){
    for(var d = 0; d < NIVELES.length; d++){
      var t = e.niveles[NIVELES[i - d]] || e.niveles[NIVELES[i + d]];
      if(t) return t;
    }
    return [];
  }

  /* (X3X1) = bajada, pausa abajo, subida, pausa arriba. */
  function tempo(texto){
    var m = String(texto || "").match(/\(\s*([0-9xX])\s*([0-9xX])\s*([0-9xX])\s*([0-9xX])\s*\)/);
    if(!m) return "";
    var x = function(c){ return /x/i.test(c); }, p = [];
    p.push(x(m[1]) ? "baja rápido con control" : "baja en " + m[1] + " s");
    p.push(x(m[2]) || m[2] === "0" ? "sin pausa abajo" : m[2] + " s en el fondo");
    p.push(x(m[3]) ? "sube rápido" : "sube en " + m[3] + " s");
    if(!x(m[4]) && m[4] !== "0") p.push(m[4] + " s arriba");
    return mayus(p.join(", "));
  }
  function partir(texto){
    var t = String(texto || "").trim();
    if(!t) return [];
    var p = t.split(/\r?\n|•|;/).map(function(s){ return s.trim(); }).filter(Boolean);
    if(p.length <= 1) p = t.split(/\.\s+/);
    return p.map(function(s){ return s.replace(/^\s*[-–•]\s*/, "").replace(/\.\s*$/, "").trim(); }).filter(Boolean);
  }
  /* «Jefferson Curl ligero, cadera fija, muy lento» en las indicaciones
     del día es para Jefferson Curl: va en su tarjeta. */
  function delDia(texto, e){
    if(!/•|\n/.test(String(texto || ""))) return [];
    var claves = alias.filter(function(a){ return a[1] === e; }).map(function(a){ return a[0]; });
    var sal = [];
    String(texto).split(/•|\n/).forEach(function(b){
      b = b.trim().replace(/\.$/, "");
      var n = norm(b) + " ", k = claves.filter(function(c){ return n.indexOf(c + " ") === 0; })[0];
      if(!k) return;
      var palabras = b.split(/\s+/), pre = "", i = 0;
      while(i < palabras.length && norm(pre).length < k.length) pre += " " + palabras[i++];
      var resto = palabras.slice(i).join(" ").replace(/^(muy\s+)?(liger[oa]|pesad[oa]|asistid[oa]|explosivas)\b/i, "").replace(/^[\s,:;°.-]+/, "")
        .replace(/^peso \w+,\s*/i, "").replace(/^con (?=pausa|bajada)/i, "");
      if(resto.split(/\s+/).length >= 2) sal.push(mayus(resto));
    });
    return sal;
  }

  /* Dos viñetas dicen lo mismo si comparten la mayoría de sus palabras. */
  function claves(t){ return norm(t).split(" ").filter(function(w){ return w.length > 3; }).map(function(w){ return w.replace(/(os|as|es|s)$/, ""); }); }
  function repite(x, lista){
    var a = claves(x);
    return lista.some(function(y){
      var b = claves(y), menor = a.length < b.length ? a : b, otra = menor === a ? b : a;
      return menor.length > 1 && menor.filter(function(w){ return otra.indexOf(w) >= 0; }).length / menor.length >= 0.6;
    });
  }
  function componer(o){
    var nota = String(o.nota || ""), t = tempo(nota) || tempo(o.nombre);
    var hoja = partir(nota.replace(/(?:tempo\s*)?\(\s*[0-9xX]\s*[0-9xX]\s*[0-9xX]\s*[0-9xX]\s*\)\.?/gi, " "));
    var partes = String(o.nombre || "").split(/\s+\+\s+/).map(buscar).filter(Boolean);
    var sal = hoja.slice(), vistos = {};
    var e = partes[0] || null, tope;
    if(partes.length > 1 && partes[0] !== partes[1]){
      /* Complejo: una clave de cada levantamiento. */
      if(t) sal.push(t);
      partes.forEach(function(p){ sal.push(p.nombre + ": " + (textoNivel(p, nivelDe(o.perfil, p).i)[0] || "").replace(/^./, function(c){ return c.toLowerCase(); })); });
      if(e.errores[0]) sal.push("Si " + e.errores[0][0] + ", " + e.errores[0][1]);
    } else if(e){
      var niv = nivelDe(o.perfil, e).i, tecnico = /^t[eé]cnica/i.test(e.complejidad), aprox = /aproximaci[oó]n/i.test(o.nombre);
      /* La aproximación repasa la técnica; la serie de trabajo la exige. */
      if(aprox) niv = Math.min(niv, 1);
      sal = hoja.filter(function(h){ return norm(h) !== "superficie " + norm(e.nombre); }).concat(delDia(o.dia, e));
      /* Si Lenin ya dictó el tempo en palabras, no se repite el código. */
      if(/\bbaja(da)?\b.*\d\s*s/i.test(e.entrenador.join(" "))) t = "";
      if(t) sal.push(t);
      tope = Math.max(tecnico ? 4 : (/^simple/i.test(e.complejidad) && niv >= 3 ? 2 : 3), hoja.length ? hoja.length + 2 : 0);
      var err = e.errores[0] ? "Si " + e.errores[0][0] + ", " + e.errores[0][1] : "";
      var mas = (aprox ? [] : e.entrenador).concat(textoNivel(e, niv), niv ? textoNivel(e, niv - 1) : []);
      /* Con tempo prescrito no caben otros segundos que lo contradigan. */
      if(t) mas = mas.filter(function(x){ return !/\d\s*s\b|sin pausa/.test(x); });
      mas.forEach(function(x){ if(sal.length < tope - (err ? 1 : 0) && !repite(x, sal) && !(err && repite(x, [err]))) sal.push(x); });
      /* La corrección del error más común siempre cabe. */
      if(err && !repite(err, sal)) sal.push(err);
    } else if(t) sal.push(t);
    sal = sal.map(mayus).filter(function(s){ var k = norm(s); if(!k || vistos[k]) return false; vistos[k] = 1; return true; });
    return { vinetas: sal, entrada: e };
  }

  function cargar(base){
    return Promise.all(FAMILIAS.map(function(f){
      return fetch((base || "") + "GLOSARIO-MOVIMIENTOS-" + f + ".md", { cache: "no-cache" })
        .then(function(r){ return r.ok ? r.text() : ""; })
        .then(function(md){ return leer(md, f); })
        .catch(function(){ return []; });
    })).then(function(l){ usar([].concat.apply([], l)); return entradas.length; });
  }
  var api = { FAMILIAS: FAMILIAS, NIVELES: NIVELES, leer: leer, usar: usar, cargar: cargar, buscar: buscar, nivelDe: nivelDe, tempo: tempo, componer: componer,
    entradas: function(){ return entradas; },
    delEntrenador: function(n){ var e = buscar(n); return e ? e.entrenador.join("; ") : ""; } };
  raiz.InstruccionesFL = api;
  if(typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
