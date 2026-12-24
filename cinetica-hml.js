/* Cinética HML — dinámica inversa 2D para el Panel (23 Dic 2026).
   Mismo cálculo que hybrid-mechanics-lab/scripts/calcular_cinetica.py,
   validado ahí contra Winter 4.ª ed., Apéndice A. Si cambia uno, cambia el
   otro: la prueba compara ambos.

   Fuentes: Winter 2009 (filtro ec. 3.8, aceleración ec. 3.18c, cuerpo libre
   ec. 5.1-5.3, centro de presión ec. 5.9, trabajo §6.0, soporte §11.1);
   de Leva 1996, Tabla 4 (masas, CM y radios de giro transversales).
   Convención: + x al frente, + antihorario con el frente a la derecha. El
   momento es el que actúa sobre el segmento distal. null = sin dato. */
(function(){
"use strict";
const G=9.81, PRESENCIA=.8, MASA_MINIMA=.6, MARGEN_CP=.03;
// [fracción de masa, CM desde proximal, radio de giro]. Extremos: tronco
// hombros-caderas, mano muñeca-nudillo (MET3), pie talón-punta.
const DE_LEVA={
  hombre:{cabeza:.0694,tronco:[.4346,.4310,.358],brazo:[.0271,.5772,.269],antebrazo:[.0162,.4574,.265],
    mano:[.0061,.7900,.513],muslo:[.1416,.4095,.329],pierna:[.0433,.4459,.249],pie:[.0137,.4415,.245]},
  mujer:{cabeza:.0668,tronco:[.4257,.3782,.361],brazo:[.0255,.5754,.260],antebrazo:[.0138,.4559,.257],
    mano:[.0056,.7474,.454],muslo:[.1478,.3612,.364],pierna:[.0481,.4416,.267],pie:[.0129,.4014,.279]}};
/* CM de la cabeza sobre el hombro, en largos de tronco: (CERV sobre MIDS +
   CM sobre CERV) / tronco MIDS-MIDH, de Leva Tabla 4. */
const CABEZA_SOBRE_HOMBRO={hombre:.4058,mujer:.4873};
// Eslabón de la cadena (apoyos.js) según su punto distal
const NIVEL={FOOT_INDEX:-.5,ANKLE:.5,KNEE:1.5,HIP:2.5,ELBOW:3.5,WRIST:4.5,INDEX:5.5};
const hay=(...xs)=>xs.every(x=>x!==null&&x!==undefined&&isFinite(x));
/* Oído = CM de cabeza y cuello (Winter Tabla 4.1, p. 86); si no se ve en
   el video, sobre la línea del tronco. */
function segmentos(sexo,frames){
  const T=DE_LEVA[sexo], S=[], oidos=["LEFT_EAR","RIGHT_EAR"].filter(o=>frames.filter(f=>f.pts[o]).length>=PRESENCIA*frames.length);
  if(oidos.length) S.push([oidos[0],oidos[oidos.length-1],T.cabeza,.5,0]);
  else for(const l of ["LEFT_","RIGHT_"]) S.push([l+"SHOULDER",l+"HIP",T.cabeza/2,-CABEZA_SOBRE_HOMBRO[sexo],0]);
  for(const l of ["LEFT_","RIGHT_"]){
    S.push([l+"SHOULDER",l+"HIP",T.tronco[0]/2,T.tronco[1],T.tronco[2]]);
    for(const [s,a,b] of [["brazo","SHOULDER","ELBOW"],["antebrazo","ELBOW","WRIST"],["mano","WRIST","INDEX"],
      ["muslo","HIP","KNEE"],["pierna","KNEE","ANKLE"],["pie","HEEL","FOOT_INDEX"]]) S.push([l+a,l+b,...T[s]]);
  }
  return S;
}
function derivada(v,dt){ const n=v.length;
  return v.map((_,i)=>{ const a=Math.max(0,i-1), b=Math.min(n-1,i+1); return b>a&&hay(v[a],v[b])?(v[b]-v[a])/((b-a)*dt):null; }); }
/* Tres puntos (Winter ec. 3.18c). Derivar dos veces con diferencia central
   quitaba hasta 20% del pico a 30 cuadros/s. */
function segunda(v,dt){ const n=v.length; if(n<3) return v.map(()=>null);
  const o=v.map((x,i)=>i>0&&i<n-1&&hay(v[i-1],x,v[i+1])?(v[i+1]-2*x+v[i-1])/(dt*dt):null);
  o[0]=o[1]; o[n-1]=o[n-2]; return o; }
function desenvolver(a,vuelta=2*Math.PI){ let previo=null,off=0;
  return a.map(x=>{ if(x===null){previo=null;off=0;return null;}
    if(previo!==null){while(x+off-previo>vuelta/2)off-=vuelta; while(x+off-previo<-vuelta/2)off+=vuelta;}
    return previo=x+off; }); }
function cinematica(A,B,c,dt){
  const par=fn=>A.map((a,i)=>a&&B[i]?fn(a,B[i]):null);
  const cm=par((a,b)=>[a[0]+(b[0]-a[0])*c,a[1]+(b[1]-a[1])*c]), ang=desenvolver(par((a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])));
  return {cm,largo:LectorVideo.mediana(par((a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]))),omega:derivada(ang,dt),alfa:segunda(ang,dt),
    ax:segunda(cm.map(q=>q&&q[0]),dt),ay:segunda(cm.map(q=>q&&q[1]),dt)};
}
/* Un segmento (Winter ec. 5.1-5.3). f y mDist actúan SOBRE él en distal. */
function proximal(m,I,c,i,prox,dist,f,mDist){
  const q=c.cm[i]; if(!q||!prox||!dist||!f||!hay(mDist,I,c.ax[i],c.ay[i],c.alfa[i])) return null;
  const fx=m*c.ax[i]-f[0], fy=m*(c.ay[i]+G)-f[1];
  return {f:[fx,fy],m:I*c.alfa[i]-mDist-((dist[0]-q[0])*f[1]-(dist[1]-q[1])*f[0])-((prox[0]-q[0])*fy-(prox[1]-q[1])*fx)};
}
/* De perfil, el cuerpo tapa el otro brazo o la otra pierna. En un gesto
   declarado simétrico se le asigna la posición del lado visible; si no,
   faltaría su masa. */
function completarLado(frames){
  const n=frames.length, visto=k=>frames.filter(f=>f.pts[k]).length>=PRESENCIA*n;
  const faltan=["ELBOW","WRIST","INDEX","KNEE","ANKLE","HEEL","FOOT_INDEX"].filter(k=>visto("LEFT_"+k)&&!visto("RIGHT_"+k));
  return !faltan.length?frames:frames.map(f=>{ const pts={...f.pts}; for(const k of faltan){ if(f.pts["LEFT_"+k]) pts["RIGHT_"+k]=f.pts["LEFT_"+k]; else delete pts["RIGHT_"+k]; } return {t:f.t,pts}; });
}
/* p: {frames, asp (ancho/alto), escala (m que cubre el alto), masa, sexo,
   signoX, corte, apoyo, carga, cargaEn, mu} */
function calcular(p){
  if(p.apoyo==="simetrico") p={...p,frames:completarLado(p.frames)};
  const {frames,asp,escala,masa,sexo,signoX}=p, n=frames.length, dt=n>1?(frames[n-1].t-frames[0].t)/(n-1):.1, fs=1/dt;
  const S=segmentos(sexo,frames), pos={};
  const poner=k=>{ if(pos[k]) return; const F=[0,1].map(e=>LectorVideo.butterworth(frames.map(f=>f.pts[k]?(e?-f.pts[k][1]*escala:signoX*f.pts[k][0]*asp*escala):null),fs,p.corte));
    pos[k]=F[0].map((x,i)=>x===null||F[1][i]===null?null:[x,F[1][i]]); };
  S.forEach(s=>{poner(s[0]);poner(s[1]);}); ["ANKLE","KNEE","HIP","SHOULDER","ELBOW","WRIST"].forEach(k=>{poner("LEFT_"+k);poner("RIGHT_"+k);});
  const leg={}; for(const [s,a,b] of [["pie","HEEL","FOOT_INDEX"],["pierna","KNEE","ANKLE"],["muslo","HIP","KNEE"],["tronco","SHOULDER","HIP"],["brazo","SHOULDER","ELBOW"],["antebrazo","ELBOW","WRIST"]]){
    const [fr,c,rg]=DE_LEVA[sexo][s], k=cinematica(pos["LEFT_"+a],pos["LEFT_"+b],c,dt), m=fr*masa;
    leg[s]=Object.assign(k,{m,I:k.largo===null?null:m*(rg*k.largo)**2}); }
  // CM con un conjunto fijo de segmentos: perder un punto no inventa aceleración.
  const usados=S.filter(([a,b])=>frames.filter((_,i)=>pos[a][i]&&pos[b][i]).length>=PRESENCIA*n), mCom=usados.reduce((t,s)=>t+s[2],0);
  const com=frames.map((_,i)=>mCom<MASA_MINIMA||usados.some(([a,b])=>!pos[a][i]||!pos[b][i])?null:
    [0,1].map(k=>usados.reduce((t,[a,b,m,c])=>t+m*(pos[a][i][k]+c*(pos[b][i][k]-pos[a][i][k])),0)/mCom));
  const vCom=[0,1].map(k=>derivada(com.map(c=>c&&c[k]),dt)), aCom=[0,1].map(k=>segunda(com.map(c=>c&&c[k]),dt));
  const partes=usados.map(([a,b,fr,c,rg])=>{const k=cinematica(pos[a],pos[b],c,dt), m=fr*masa/mCom; return {m,I:rg?m*(rg*k.largo)**2:0,k,nivel:NIVEL[b.replace(/^(LEFT|RIGHT)_/,"")]??2.5};});
  let cc=null, faltaCarga=false;
  if(p.carga>0){ const base={manos:"WRIST",codos:"ELBOW",cadera:"HIP"}[p.cargaEn]||"SHOULDER", v=["LEFT_","RIGHT_"].map(l=>l+base).filter(k=>pos[k].filter(Boolean).length>=PRESENCIA*n);
    if(v.length){ cc=cinematica(pos[v[0]],pos[v[v.length-1]],.5,dt); partes.push({m:p.carga,I:0,k:cc,nivel:{manos:5,codos:4,cadera:2}[p.cargaEn]||3}); } else faltaCarga=true; }
  const bajos=["LEFT_HEEL","RIGHT_HEEL","LEFT_FOOT_INDEX","RIGHT_FOOT_INDEX"].flatMap(k=>frames.filter(f=>f.pts[k]).map(f=>-f.pts[k][1]*escala)).sort((a,b)=>a-b);
  const piso=bajos.length?bajos[Math.floor(bajos.length*.02)]:null;
  /* Con las manos, la espalda o dos apoyos, el camino pie → cadera ya no
     sirve: cada articulación carga lo que está de su lado libre, con su
     peso y su inercia (apoyos.js). */
  const soportes=p.soportes&&p.soportes.length?p.soportes:["pies"], soloPies=soportes.join()==="pies",
    sinApoyo=soportes.includes("variable"); // asiento, cuerda, trineo, burpee: falta una fuerza que el video no muestra
  const CAD=["ANKLE","KNEE","HIP","SHOULDER","ELBOW","WRIST"].map(k=>pos["LEFT_"+k]);
  const giro={tobillo:["pie","pierna"],rodilla:["pierna","muslo"],cadera:["muslo","tronco"],hombro:["tronco","brazo"],codo:["brazo","antebrazo"]};
  const o={frsX:[],frsY:[],cpX:[],cpImg:[],friccionReq:[],friccionDisp:[],tobillo:[],rodilla:[],cadera:[],soporte:[],potTobillo:[],potRodilla:[],potCadera:[],
    hombro:[],codo:[],potHombro:[],potCodo:[],soportes,
    comX:[],comY:[],velComX:vCom[0],velComY:vCom[1],acelCom:[],dt,masa,cpFuera:0,cpCuadros:0,faltaCarga,masaVista:mCom};
  const reparto={simple:1,simetrico:.5}[p.apoyo]||null; o.piernas=reparto===.5?2:1;
  for(let i=0;i<n;i++){
    const ax=aCom[0][i], ay=aCom[1][i], ok=hay(ax,ay)&&!faltaCarga&&!sinApoyo&&(!cc||hay(cc.ax[i],cc.ay[i]));
    const X=ok?masa*ax+(cc?p.carga*cc.ax[i]:0):null, Y=ok?masa*(ay+G)+(cc?p.carga*(cc.ay[i]+G):0):null, vuelo=ok&&Y<.05*masa*G;
    o.frsX.push(X); o.frsY.push(Y); o.acelCom.push(hay(ax,ay)?Math.hypot(ax,ay):null);
    o.friccionReq.push(ok&&Y>0?Math.abs(X):null); o.friccionDisp.push(ok&&p.mu>0?p.mu*Math.max(0,Y):null);
    /* Centro de presión sin plataforma: balance de momento angular de todo
       respecto al suelo. En reposo es la proyección del CM. No puede salir
       del pie: si sale, se usa el borde y se cuenta como aviso. */
    if(!soloPies){ otrosApoyos(i,ok&&!vuelo); continue; }
    let cp=null, cpU=null; const h=pos.LEFT_HEEL[i], q=pos.LEFT_FOOT_INDEX[i], tob=pos.LEFT_ANKLE[i];
    if(ok&&!vuelo&&piso!==null&&partes.every(({k})=>k.cm[i]&&hay(k.ax[i],k.ay[i]))){
      let F=0,M=0; for(const {m,I,k} of partes){ const [x,y]=k.cm[i]; F+=m*(k.ay[i]+G); M+=m*x*(k.ay[i]+G)-m*(y-piso)*k.ax[i]+(I&&hay(k.alfa[i])?I*k.alfa[i]:0); }
      cp=M/F; if(h&&q){ cpU=Math.min(Math.max(cp,Math.min(h[0],q[0])),Math.max(h[0],q[0])); o.cpCuadros++; if(Math.abs(cp-cpU)>MARGEN_CP) o.cpFuera++; } }
    o.cpX.push(cp!==null&&tob?cp-tob[0]:null); o.cpImg.push(cpU===null?null:[signoX*cpU/(asp*escala),-piso/escala]);
    let f=reparto&&ok?(vuelo?[0,0]:[X*reparto,Y*reparto]):null, punto=vuelo?tob:cpU===null?null:[cpU,piso], mD=0; const M={};
    for(const [s,j] of [["pie","ANKLE"],["pierna","KNEE"],["muslo","HIP"]]){
      const prox=pos["LEFT_"+j][i], r=f&&punto?proximal(leg[s].m,leg[s].I,leg[s],i,prox,punto,f,mD):null;
      M[s]=r?r.m:null; f=r?[-r.f[0],-r.f[1]]:null; mD=r?-r.m:0; punto=prox; }
    o.tobillo.push(M.pie); o.rodilla.push(M.pierna); o.cadera.push(M.muslo);
    o.soporte.push(hay(M.pie,M.pierna,M.muslo)?M.pierna-M.pie-M.muslo:null); // Winter p. 282
    const pot=(m,d,x)=>hay(m,leg[d].omega[i],leg[x].omega[i])?m*(leg[d].omega[i]-leg[x].omega[i]):null;
    o.potTobillo.push(pot(M.pie,"pie","pierna")); o.potRodilla.push(pot(M.pierna,"pierna","muslo")); o.potCadera.push(pot(M.muslo,"muslo","tronco"));
    o.comX.push(com[i]&&tob?com[i][0]-tob[0]:null); o.comY.push(com[i]&&piso!==null?com[i][1]-piso:null);
  }
  return o;
  function otrosApoyos(i,vale){
    const pts=CAD.map(k=>k[i]&&{x:k[i][0],y:k[i][1]}), tob=pos.LEFT_ANKLE[i], iA=ApoyosHML.LUGAR[soportes[0]], iB=soportes[1]&&ApoyosHML.LUGAR[soportes[1]];
    const listo=vale&&partes.every(({k})=>k.cm[i]&&hay(k.ax[i],k.ay[i]))&&[iA,iB].every(k=>k===undefined||pts[k]);
    let M=null, cp=null;
    if(listo){
      const cargas=partes.map(({m,I,k,nivel})=>({k:nivel,p:{x:k.cm[i][0],y:k.cm[i][1]},fx:-m*k.ax[i],fy:-m*(k.ay[i]+G),mz:I&&hay(k.alfa[i])?-I*k.alfa[i]:0}));
      // Un punto sin ver deja sin dato a su articulación, no a las demás.
      M=ApoyosHML.momentos(pts.map(q=>q||{x:NaN,y:NaN}),cargas,soportes);
      // Punto donde el suelo o la barra equilibran al cuerpo: debe caer en el apoyo.
      const y0=pts[iA].y; let F=0,T=0; for(const c of cargas){ F-=c.fy; T-=(c.p.x*c.fy-(c.p.y-y0)*c.fx+c.mz); } cp=T/F;
      const a=pts[iA].x, b=iB===undefined?a:pts[iB].x; o.cpCuadros++;
      if(cp<Math.min(a,b)-.10||cp>Math.max(a,b)+.10) o.cpFuera++;
      o.cpImg.push([signoX*cp/(asp*escala),-y0/escala]);
    } else o.cpImg.push(null);
    o.cpX.push(cp!==null&&tob?cp-tob[0]:null); o.soporte.push(null);
    ["tobillo","rodilla","cadera","hombro","codo"].forEach((n,j)=>{ const m=M&&reparto===.5&&hay(M[j])?M[j]*.5:null, [d,x]=giro[n]; o[n].push(m);
      o["pot"+n[0].toUpperCase()+n.slice(1)].push(hay(m,leg[d].omega[i],leg[x].omega[i])?m*(leg[d].omega[i]-leg[x].omega[i]):null); });
    o.comX.push(com[i]&&tob?com[i][0]-tob[0]:null); o.comY.push(com[i]&&piso!==null?com[i][1]-piso:null);
  }
}
/* Trabajo por articulación entre dos cuadros, generado (+, concéntrico) y
   absorbido (-, excéntrico) por separado: sumarlos en valor absoluto o
   netos esconde uno de los dos (Winter §6.0.4-6.0.7). Todas las piernas. */
function trabajo(c,i0,i1){ const r={};
  for(const [n,k] of [["tobillo","potTobillo"],["rodilla","potRodilla"],["cadera","potCadera"],["hombro","potHombro"],["codo","potCodo"]]){
    let g=0,a=0,v=0; for(let i=i0;i<=i1;i++){ const x=c[k][i]; if(!hay(x)) continue; v++; x>0?g+=x*c.dt:a+=x*c.dt; }
    r[n]=v>.8*(i1-i0+1)?{gen:g*c.piernas,abs:a*c.piernas}:null; }
  return r; }
window.CineticaHML={calcular,trabajo,segmentos,derivada,segunda,desenvolver,DE_LEVA,CABEZA_SOBRE_HOMBRO,G};
})();
