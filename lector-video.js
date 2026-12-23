/* Lectura de video — única lógica para Panel de análisis y Análisis
   Vectorial (23 Dic 2026). Mide puntos del cuerpo cuadro a cuadro y arma
   el mecanismo L1-L5. El video no sale del navegador ni se guarda. */
(function(){
"use strict";
const NOMBRES = ["NOSE","LEFT_EYE_INNER","LEFT_EYE","LEFT_EYE_OUTER","RIGHT_EYE_INNER","RIGHT_EYE","RIGHT_EYE_OUTER","LEFT_EAR","RIGHT_EAR","MOUTH_LEFT","MOUTH_RIGHT","LEFT_SHOULDER","RIGHT_SHOULDER","LEFT_ELBOW","RIGHT_ELBOW","LEFT_WRIST","RIGHT_WRIST","LEFT_PINKY","RIGHT_PINKY","LEFT_INDEX","RIGHT_INDEX","LEFT_THUMB","RIGHT_THUMB","LEFT_HIP","RIGHT_HIP","LEFT_KNEE","RIGHT_KNEE","LEFT_ANKLE","RIGHT_ANKLE","LEFT_HEEL","RIGHT_HEEL","LEFT_FOOT_INDEX","RIGHT_FOOT_INDEX"];
const MP="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
const CORTE_HZ=6, MIN_TRAMO=13; // igual que calcular_cinetica.py
const mediana=a=>{a=a.filter(x=>x!==null&&isFinite(x)).sort((x,y)=>x-y);
  const q=a.length>>1; return a.length?(a.length%2?a[q]:(a[q-1]+a[q])/2):null;};
/* Filtro de Winter (4.ª ed. ec. 3.8, p. 68-69): Butterworth de 2.º orden ida
   y vuelta = 4.º orden sin desfase. C = 0.802 corrige la doble pasada para
   que el corte real sea el declarado; sin ella, pedir 6 Hz cortaba en 5.4.
   null = sin dato: no se rellena; los tramos con menos de MIN_TRAMO
   muestras quedan sin dato. */
const C_DOBLE=.802;
function butterworth(serie,fs,corte=CORTE_HZ){
  const out=serie.map(()=>null); if(!(corte<fs/2)) return out;
  const w=Math.tan(Math.PI*corte/fs)/C_DOBLE, k1=Math.SQRT2*w, k2=w*w, a0=k2/(1+k1+k2), a1=2*(k2-1)/(1+k1+k2), a2=(1-k1+k2)/(1+k1+k2);
  const pasada=s=>{ let x1=s[0],x2=s[0],y1=s[0],y2=s[0];
    return s.map(x=>{const y=a0*(x+2*x1+x2)-a1*y1-a2*y2; x2=x1;x1=x;y2=y1;y1=y;return y;}); };
  for(let i=0;i<serie.length;){
    if(serie[i]===null){i++;continue;}
    let j=i; while(j<serie.length&&serie[j]!==null) j++;
    const n=j-i;
    if(n>=MIN_TRAMO){
      const t=serie.slice(i,j), pad=Math.min(n-1,12), ext=[];
      for(let k=pad;k>0;k--) ext.push(2*t[0]-t[k]);
      ext.push(...t);
      for(let k=1;k<=pad;k++) ext.push(2*t[n-1]-t[n-1-k]);
      const r=pasada(pasada(ext).reverse()).reverse();
      for(let k=0;k<n;k++) out[i+k]=r[pad+k];
    }
    i=j;
  }
  return out;
}
/* Análisis de residuos (Winter §3.4.4.3, p. 70-73; Bartlett p. 137): cuánto
   ruido trae un punto y qué corte iguala ruido y distorsión. */
function residuos(serie,fs){
  if(serie.filter(x=>x!==null).length<4*MIN_TRAMO) return null;
  const nyq=fs/2, R=[]; for(let k=2;k*.5<=nyq*.92;k++){ const fc=k*.5, y=butterworth(serie,fs,fc); let s=0,m=0;
    serie.forEach((x,i)=>{ if(x!==null&&y[i]!==null){ s+=(x-y[i])**2; m++; } }); R.push([fc,Math.sqrt(s/m)]); }
  const c=R.filter(q=>q[0]>=.55*nyq); if(c.length<4) return null;
  const mf=c.reduce((t,q)=>t+q[0],0)/c.length, mr=c.reduce((t,q)=>t+q[1],0)/c.length;
  const b=c.reduce((t,q)=>t+(q[0]-mf)*(q[1]-mr),0)/c.reduce((t,q)=>t+(q[0]-mf)**2,0), ruido=mr-b*mf;
  if(!(ruido>0)) return null;
  for(let i=1;i<R.length;i++){ const [f0,r0]=R[i-1],[f1,r1]=R[i]; if(r0>=ruido&&ruido>=r1) return {corte:f0+(f1-f0)*(r0-ruido)/((r0-r1)||1),ruido}; }
  return {corte:R[0][0],ruido};
}
/* Corte para todo el video: el mayor que pide algún punto de la cadena,
   entre 4 Hz y fs/4 (Bartlett p. 136). ruido en alturas de cuadro. */
function corteAutomatico(cuadros,asp,lado="LEFT_"){
  const fs=1/(cuadros[1].t-cuadros[0].t), r=["ANKLE","KNEE","HIP","SHOULDER"].flatMap(k=>[0,1].map(e=>residuos(cuadros.map(f=>{const p=f.pts[lado+k];return p?p[e]*(e?1:asp):null;}),fs))).filter(Boolean);
  return r.length?{corte:Math.min(Math.max(4,...r.map(q=>q.corte)),fs/4),ruido:mediana(r.map(q=>q.ruido))}:null;
}
/* Los mismos cuadros con las coordenadas filtradas. Los ángulos salen de
   posiciones filtradas, no al revés (Winter §3.4). */
function filtrar(cuadros,corte){
  const fs=1/(cuadros[1].t-cuadros[0].t), puntos=[...new Set(cuadros.flatMap(f=>Object.keys(f.pts)))], F={};
  for(const k of puntos) F[k]=[0,1].map(e=>butterworth(cuadros.map(f=>f.pts[k]?f.pts[k][e]:null),fs,corte));
  return cuadros.map((f,i)=>{ const pts={}; for(const k of puntos) if(F[k][0][i]!==null) pts[k]=[F[k][0][i],F[k][1][i],f.pts[k][2]]; return {t:f.t,pts}; });
}
let landmarker=null;
async function cargarModelo(estado){
  if(landmarker) return landmarker;
  estado("Cargando el detector de postura…");
  const {FilesetResolver,PoseLandmarker}=await import(MP);
  const vision=await FilesetResolver.forVisionTasks(MP+"/wasm");
  landmarker=await PoseLandmarker.createFromOptions(vision,{
    baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task"},
    runningMode:"VIDEO", numPoses:1});
  return landmarker;
}
/* Cuadros/s reales del archivo: mediana baja del tiempo de medio entre
   cuadros presentados. null si el navegador no lo permite. */
async function medirPaso(v){
  if(!v.requestVideoFrameCallback) return null;
  const ts=[]; let vivo=true;
  const lote=new Promise(r=>{
    const cb=(_,m)=>{ if(!vivo) return; ts.push([m.mediaTime,m.presentedFrames]);
      ts.length>=30?r():v.requestVideoFrameCallback(cb); };
    v.requestVideoFrameCallback(cb); });
  const previa=v.playbackRate;
  v.currentTime=0; v.playbackRate=0.5;
  try{ await v.play(); await Promise.race([lote,new Promise(r=>setTimeout(r,5000))]); }catch(e){}
  vivo=false; v.pause(); v.playbackRate=previa;
  /* Con la pestaña atrás, Chrome avisa de pocos cuadros: se divide entre los
     que de verdad pasaron. Un paso mayor a 1/20 s no es de una cámara: se
     toma como no medido. */
  const d=ts.slice(1).map(([t,n],i)=>(t-ts[i][0])/Math.max(1,n-ts[i][1])).filter(x=>x>0.002).sort((a,b)=>a-b);
  const paso=d.length>=5?d[Math.floor(d.length*0.4)]:null;
  return paso&&paso<=.05?paso:null;
}
/* Recorre el video y devuelve {cuadros:[{t,pts}],paso,medido}. Un punto
   con visibilidad < 0.5 no existe: no se rellena. seguir() corta. */
async function leer(v,{estado=()=>{},progreso=()=>{},seguir=()=>true}={}){
  const lm=await cargarModelo(estado);
  await new Promise(r=>{ if(v.readyState>=1) r(); else v.addEventListener("loadedmetadata",r,{once:true}); });
  estado("Midiendo los cuadros por segundo del video…");
  const medido=await medirPaso(v), paso=medido||1/30, dur=v.duration, cuadros=[];
  const total=Math.max(1,Math.round(dur/paso)); v.pause();
  for(let k=0;k<total;k++){
    if(!seguir()) return null;
    const t=k*paso, centro=Math.min(dur-1e-3,t+paso/2); // mitad del cuadro: evita repetir o saltar
    await new Promise(r=>{ const to=setTimeout(r,2500);
      v.onseeked=()=>{clearTimeout(to);r();}; v.currentTime=centro; });
    const res=lm.detectForVideo(v, performance.now()), pts={};
    if(res.landmarks && res.landmarks[0])
      res.landmarks[0].forEach((p,i)=>{ if((p.visibility??1)>=0.5) pts[NOMBRES[i]]=[p.x,p.y,p.visibility??1]; });
    cuadros.push({t,pts}); progreso(t/dur); estado(`Analizando… ${Math.round(t/dur*100)}%`);
  }
  v.onseeked=null;
  return {cuadros,paso,medido:!!medido};
}
/* Hacia dónde está el frente en la imagen: +1 derecha, -1 izquierda,
   null sin dato. De pie, de talón a punta. Acostado o en plancha el pie
   no lo dice: manda de tobillo a hombro. */
function frente(cuadros,asp,lado="LEFT_"){
  const dif=(a,b)=>{const d=cuadros.map(f=>{const p=f.pts[lado+a],q=f.pts[lado+b];return p&&q?[(q[0]-p[0])*asp,q[1]-p[1]]:null;}).filter(Boolean);
    return d.length?[mediana(d.map(x=>x[0])),mediana(d.map(x=>x[1]))]:null;};
  const c=dif("ANKLE","SHOULDER"), p=dif("HEEL","FOOT_INDEX");
  const d=c&&Math.abs(c[0])>Math.abs(c[1])?c[0]:p?p[0]:0;
  return d?Math.sign(d):null;
}
/* Del cuerpo al mecanismo: θ1..θ5 por cuadro con la convención de
   Análisis Vectorial (contra la vertical, + al frente; brazo y antebrazo
   desde abajo) y altura del tobillo en tibias. Usa el lado mejor visto.
   Posiciones filtradas; lo que no se ve es null. */
const sitio=(p,u)=>p[0].map((x,i)=>x===null||p[1][i]===null||!u?null:[Math.round(x/u*1e3)/1e3,Math.round(p[1][i]/u*1e3)/1e3]);
/* Lado que da a la cámara: el que muestra más puntos de la cadena, brazo
   incluido. El otro queda tapado por el cuerpo. */
function ladoVisible(cuadros){
  const c=l=>cuadros.reduce((t,f)=>t+["ANKLE","KNEE","HIP","SHOULDER","ELBOW","WRIST"].filter(k=>f.pts[l+k]).length,0);
  return c("LEFT_")>=c("RIGHT_")?"LEFT_":"RIGHT_";
}
/* Los mismos cuadros con el lado visible puesto como LEFT_, que es el que
   miden el Panel y la cinética. */
const cambiarLado=cuadros=>cuadros.map(f=>({t:f.t,pts:Object.fromEntries(Object.entries(f.pts).map(([k,p])=>
  [k.startsWith("LEFT_")?"RIGHT_"+k.slice(5):k.startsWith("RIGHT_")?"LEFT_"+k.slice(6):k,p]))}));
/* Tramo en que el apoyo está quieto: el gesto. Fuera quedan la llegada, el
   acomodo y la salida, que antes contaban como movimiento. lugar en largos
   de tibia. Devuelve [primero, último] o null. */
function tramoApoyado(lugar,fs,radio=.35){
  const n=lugar.length, paso=Math.max(1,Math.round(fs/6)); let mejor=null;
  for(let i=0;i<n;i+=paso){ if(!lugar[i]) continue; let c=0;
    for(let k=0;k<n;k+=paso) if(lugar[k]&&Math.hypot(lugar[k][0]-lugar[i][0],lugar[k][1]-lugar[i][1])<radio) c++;
    if(!mejor||c>mejor.c) mejor={c,p:lugar[i]}; }
  if(!mejor) return null;
  let a=-1,u=-1,r=null; const hueco=.5*fs;
  for(let i=0;i<=n;i++){ const ok=i<n&&lugar[i]&&Math.hypot(lugar[i][0]-mejor.p[0],lugar[i][1]-mejor.p[1])<radio;
    if(ok){ if(a<0) a=i; u=i; } else if(a>=0&&(i===n||i-u>hueco)){ if(!r||u-a>r[1]-r[0]) r=[a,u]; a=-1; } }
  return r&&r[1]-r[0]>=fs?r:null;
}
function mecanismo(cuadros,W,H){
  const CADENA=["ANKLE","KNEE","HIP","SHOULDER","ELBOW","WRIST"], asp=W/H, n=cuadros.length;
  const visto=l=>cuadros.filter(f=>CADENA.slice(0,4).every(k=>f.pts[l+k])).length;
  const lado=ladoVisible(cuadros);
  if(n<MIN_TRAMO||visto(lado)<.5*n) return null;
  const s=frente(cuadros,asp,lado), signo=s||1, fs=1/(cuadros[1].t-cuadros[0].t);
  const P=CADENA.map(k=>[0,1].map(e=>butterworth(cuadros.map(f=>{const p=f.pts[lado+k];
    return p?(e?-p[1]:signo*p[0]*asp):null;}),fs)));
  const cerca=(a,ref)=>a-360*Math.round((a-ref)/360), r1=x=>Math.round(x*10)/10;
  const poses=cuadros.map((_,i)=>{ const phi=[];
    for(let k=0;k<5;k++){ const x0=P[k][0][i],x1=P[k+1][0][i];
      if(x0===null||x1===null){phi.push(null);continue;}
      const dx=x1-x0, dy=P[k+1][1][i]-P[k][1][i]; phi.push(Math.atan2(dx,k<3?dy:-dy)*180/Math.PI); }
    // Vuelta más cercana a una flexión humana de la articulación anterior
    const ref=[()=>0,()=>(phi[0]??0)-60,()=>(phi[1]??0)+60,()=>60-(phi[2]??0),()=>(phi[3]??0)+70];
    for(let k=0;k<5;k++) if(phi[k]!==null) phi[k]=r1(cerca(phi[k],ref[k]()));
    return phi; });
  const tibia=mediana(cuadros.map((_,i)=>P[0][0][i]===null||P[1][0][i]===null?null:Math.hypot(P[1][0][i]-P[0][0][i],P[1][1][i]-P[0][1][i])));
  return {lado:lado==="LEFT_"?"izquierdo":"derecho", frenteVisto:s!==null, ts:cuadros.map(f=>Math.round(f.t*1e4)/1e4), poses,
    // Muñeca y tobillo en largos de tibia, para saber cuándo están apoyados
    mano:sitio(P[5],tibia), pie:sitio(P[0],tibia),
    alto:P[0][1].map(y=>y===null||!tibia?null:Math.round(y/tibia*1e3)/1e3)};
}
window.LectorVideo={NOMBRES,CORTE_HZ,mediana,butterworth,residuos,corteAutomatico,filtrar,leer,frente,mecanismo,sitio,tramoApoyado,ladoVisible,cambiarLado};
})();
