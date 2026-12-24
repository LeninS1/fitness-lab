/* Movimientos que comparten el Panel de Análisis y Análisis Vectorial
   (23 Dic 2026). El Panel elige aquí qué se grabó; con eso sabe dónde se
   apoya el cuerpo y dónde nace el peso, y Análisis Vectorial abre con la
   técnica ideal de ese mismo movimiento. Las claves son las de MOVIMIENTOS
   en analisis-vectorial.html: al agregar uno allá, agrégalo aquí. */
window.MovimientosHML = {
  backSquat:     { nombre:"Back squat",              soporte:"pies",         carga:"hombros" },
  frontSquat:    { nombre:"Front squat",             soporte:"pies",         carga:"hombros" },
  overheadSquat: { nombre:"Overhead squat",          soporte:"pies",         carga:"manos" },
  airSquat:      { nombre:"Air squat",               soporte:"pies",         carga:"hombros", sinPeso:true },
  deadlift:      { nombre:"Deadlift",                soporte:"pies",         carga:"manos" },
  sdhp:          { nombre:"Sumo deadlift high pull", soporte:"pies",         carga:"manos" },
  mbClean:       { nombre:"Medicine-ball clean",     soporte:"pies",         carga:"manos" },
  hipThrust:     { nombre:"Hip thrust",              soporte:"pies,espalda", carga:"cadera" },
  shoulderPress: { nombre:"Shoulder press",          soporte:"pies",         carga:"manos" },
  pushPress:     { nombre:"Push press",              soporte:"pies",         carga:"manos" },
  pushJerk:      { nombre:"Push jerk",               soporte:"pies",         carga:"manos" },
  barDips:       { nombre:"Bar dips",                soporte:"manos",        carga:"cadera" },
  pullUp:        { nombre:"Pull-up",                 soporte:"manos",        carga:"cadera" },
  pushUp:        { nombre:"Push-up",                 soporte:"pies,manos",   carga:"hombros" }
};
/* Cómo se graba cada movimiento: es la tabla del Protocolo de Grabación. Los
   aislados caben más cerca; saltar en el lugar, el burpee y el remo piden
   4 m; lo que avanza, de 5 a 6 m. */
const AISLADOS = ["bicepsCurl", "hammerCurl", "frontRaise", "overheadTriceps", "tricepsPushdown", "legExtension", "calfRaise"];
const DISTANCIA = { aislado:[2, 3], compuesto:[3, 4], desplazamiento:[5, 6] };
window.GrabacionHML = { DISTANCIA,
  tipo(k){ const m = MovimientosHML[k]; return !m ? "" : AISLADOS.includes(k) ? "aislado" : m.desplaza || m.familia === "saltos" ? "desplazamiento" : "compuesto"; },
  distancia(k, tipo){ const m = MovimientosHML[k]; return m && !m.desplaza && (m.familia === "saltos" || /burpee|devilPress|rowErg/i.test(k)) ? [4, 4] : DISTANCIA[tipo] || null; } };
/* Aviso entre las dos pestañas abiertas en este navegador. No guarda nada. */
window.EnlaceHML = (() => {
  let canal = null; try { canal = new BroadcastChannel("hml-enlace"); } catch (e) {}
  return { enviar(x){ if (!canal) return false; canal.postMessage(x); return true; },
    recibir(fn){ if (canal) canal.addEventListener("message", e => fn(e.data)); } };
})();
/* Una pestaña abierta desde antes sigue con el código viejo y sus errores.
   Al volver a ella se compara con la publicada; recargar lo decide quien la
   usa, porque se pierde el análisis en pantalla. */
(() => {
  if (!location.protocol.startsWith("http")) return;
  const mia = Date.parse(document.lastModified); let visto = 0, barra = null;
  const revisar = async () => {
    if (barra || document.hidden || Date.now() - visto < 60000) return; visto = Date.now();
    try {
      const r = await fetch(location.pathname + "?v=" + visto, { method:"HEAD", cache:"no-store" }), h = r.headers.get("last-modified");
      if (!r.ok || !h || !(Date.parse(h) > mia + 5000) || barra) return;
      barra = document.createElement("div"); barra.setAttribute("role", "status");
      barra.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:95;display:flex;gap:12px;align-items:center;padding:10px 14px;border-radius:3px;border:1px solid #8ea9c6;background:#12315a;color:#fff;font:600 13px Inter,sans-serif;box-shadow:0 4px 16px rgba(16,35,60,.35)";
      barra.textContent = "Hay una versión nueva de esta página.";
      const b = document.createElement("button"); b.type = "button"; b.textContent = "Recargar";
      b.addEventListener("click", () => { location.href = location.pathname + "?v=" + Date.now(); });
      barra.appendChild(b); document.body.appendChild(barra);
    } catch (e) {}
  };
  document.addEventListener("visibilitychange", revisar); window.addEventListener("focus", revisar); setInterval(revisar, 180000);
  window.addEventListener("load", revisar);
})();
