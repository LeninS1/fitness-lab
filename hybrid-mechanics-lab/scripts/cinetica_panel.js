#!/usr/bin/env node
/* Corre el motor de la página (cinetica-hml.js) sobre un CSV de
   leer_video.py, para compararlo con calcular_cinetica.py.
   Uso: node cinetica_panel.js landmarks.csv '{"masa":80,"escala":2,...}'
   Escribe un JSON con las series. Lo usa prueba_cinetica.py. */
const fs=require("fs"), vm=require("vm"), path=require("path"), raiz=path.join(__dirname,"..","..");
global.window=global; global.document={createElement:()=>({})};
for(const f of ["lector-video.js","apoyos.js","cinetica-hml.js"])
  vm.runInThisContext(fs.readFileSync(path.join(raiz,f),"utf8").replace(/\bimport\(/g,"noImportar("),{filename:f});
const [cab,...filas]=fs.readFileSync(process.argv[2],"utf8").trim().split(/\r?\n/).map(l=>l.split(","));
const col=n=>cab.indexOf(n), F=new Map(); let dims;
for(const r of filas){ const k=+r[col("frame")]; if(!F.has(k)) F.set(k,{t:+r[col("tiempo_s")],pts:{}});
  dims=[+r[col("ancho_px")],+r[col("alto_px")]];
  if(+r[col("visibilidad")]>=.5) F.get(k).pts[r[col("landmark")]]=[+r[col("x")],+r[col("y")],+r[col("visibilidad")]]; }
const frames=[...F.keys()].sort((a,b)=>a-b).map(k=>F.get(k)), o=JSON.parse(process.argv[3]||"{}"), asp=dims[0]/dims[1];
const corte=o.corte==="auto"?LectorVideo.corteAutomatico(frames,asp).corte:+(o.corte||6);
const r=CineticaHML.calcular({frames,asp,sexo:"hombre",apoyo:"simetrico",carga:0,cargaEn:"hombros",signoX:LectorVideo.frente(frames,asp)||1,...o,corte});
console.log(JSON.stringify({...r,corte}));
