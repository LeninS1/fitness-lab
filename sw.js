/* Fitness Lab instalada y sin conexión (25 Dic 2026).
   Solo atiende a la app (index.html); las páginas de Mechanics Lab pasan de largo.
   - La página: siempre la versión publicada; si no hay red o tarda, la última guardada.
   - Estilos, scripts, imágenes y letras: la copia guardada, y se renueva por detrás.
   - Historial del reloj (control-cuantitativo/): primero la red; sin ella, la última copia.
     La app la borra al cerrar sesión.
   - Lo que entrega el Apps Script nunca pasa por aquí ni se guarda en esta caché. */
"use strict";
const CACHE = "fitness-lab-1", BASE = new URL("./", self.location).pathname, ESPERA = 4000;
const IGUAL = { ignoreVary:true }; // Google Fonts varía por encabezados que aquí no cambian nada
const esApp = p => p === BASE || p === BASE + "index.html";

async function guarda(req, res){
  if(!res || !(res.ok || res.type === "opaque")) return;
  const c = await caches.open(CACHE), u = new URL(req.url || req, self.location);
  if(u.search && u.origin === self.location.origin) // una sola versión de cada archivo
    for(const k of await c.keys()){ const v = new URL(k.url); if(v.origin === u.origin && v.pathname === u.pathname && v.search !== u.search) await c.delete(k); }
  await c.put(req, res);
}
self.addEventListener("install", e => e.waitUntil((async () => {
  const res = await fetch(BASE, { cache:"no-cache" }), html = await res.clone().text();
  await guarda(BASE, res);
  const partes = new Set(["manifest.webmanifest"]);
  for(const m of html.matchAll(/(?:src|href)="((?!https?:|data:|#)[^"]+\.(?:js|css|svg|png)(?:\?[^"]*)?)"/g)) partes.add(m[1]);
  await Promise.all([...partes].map(p => fetch(p).then(r => guarda(new URL(p, self.location).href, r)).catch(() => {})));
  self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for(const k of await caches.keys()) if(k.startsWith("fitness-lab-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
/* La app avisa qué usó en la primera visita (fondo de su pantalla, letras). */
self.addEventListener("message", e => {
  const l = e.data && e.data.guarda;
  if(Array.isArray(l)) e.waitUntil(Promise.all(l.slice(0, 60).map(async u => {
    if(await caches.match(u, IGUAL)) return;
    return fetch(u).then(r => guarda(u, r)).catch(() => {}); // con CORS: una letra guardada sin él no se puede usar
  })));
});
async function pagina(req){
  const red = fetch(req, { cache:"no-cache" }).then(async r => { if(r.ok) await guarda(BASE, r.clone()); return r; });
  red.catch(() => {});
  try{ return await Promise.race([red, new Promise((_, no) => setTimeout(() => no(new Error("lenta")), ESPERA))]); }
  catch(err){ return (await caches.match(BASE, IGUAL)) || red; }
}
async function pieza(req, fija){
  const hay = await caches.match(req, IGUAL);
  if(hay && fija) return hay;
  const red = fetch(req).then(async r => { await guarda(req, r.clone()); return r; });
  if(hay){ red.catch(() => {}); return hay; }
  return red;
}
async function historial(req){
  try{
    const r = await fetch(req);
    if(r.status === 404) await (await caches.open(CACHE)).delete(req, IGUAL); // ya no se publica: ahora sale con código
    await guarda(req, r.clone()); return r;
  }
  catch(err){ const hay = await caches.match(req, IGUAL); if(hay) return hay; throw err; }
}
self.addEventListener("fetch", e => {
  const r = e.request;
  if(r.method !== "GET") return;
  const u = new URL(r.url);
  if(u.hostname === "fonts.gstatic.com"){ e.respondWith(pieza(r, true)); return; }
  if(u.hostname === "fonts.googleapis.com"){ e.respondWith(pieza(r, false)); return; }
  if(u.origin !== self.location.origin) return;
  if(r.mode === "navigate"){ if(esApp(u.pathname)) e.respondWith(pagina(r)); return; }
  let de = ""; try{ de = new URL(r.referrer).pathname; }catch(err){}
  if(esApp(de) && u.pathname.startsWith(BASE + "control-cuantitativo/")){ e.respondWith(historial(r)); return; }
  if(!["script", "style", "image", "font", "manifest"].includes(r.destination)) return;
  if(esApp(de) || (de.endsWith(".css") && r.destination !== "script")) e.respondWith(pieza(r, u.search.includes("v=")));
});
