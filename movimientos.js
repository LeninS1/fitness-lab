/* Movimientos que comparten el Panel de Análisis y Análisis Vectorial
   (23 Dic 2026). El Panel elige aquí qué se grabó; con eso sabe dónde se
   apoya el cuerpo y dónde nace el peso, y Análisis Vectorial abre con la
   técnica ideal de ese mismo movimiento. Las claves son las de MOVIMIENTOS
   en analisis-vectorial.html: al agregar uno allá, agrégalo aquí. */
window.MovimientosHML = {
  backSquat:     { nombre:"Back squat",              soporte:"pies",         carga:"hombros" },
  frontSquat:    { nombre:"Front squat",             soporte:"pies",         carga:"hombros" },
  overheadSquat: { nombre:"Overhead squat",          soporte:"pies",         carga:"manos" },
  airSquat:      { nombre:"Air squat",               soporte:"pies",         carga:"hombros" },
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
/* Aviso entre las dos pestañas abiertas en este navegador. No guarda nada. */
window.EnlaceHML = (() => {
  let canal = null; try { canal = new BroadcastChannel("hml-enlace"); } catch (e) {}
  return { enviar(x){ if (!canal) return false; canal.postMessage(x); return true; },
    recibir(fn){ if (canal) canal.addEventListener("message", e => fn(e.data)); } };
})();
