/* Perfil del atleta por código — única lógica para Panel de análisis y
   Análisis Vectorial (23 Dic 2026). Solo trae y valida datos; cada
   página decide cómo pintarlos.

   Reglas:
   - El código no se guarda ni se muestra. Un código malo responde lo
     mismo exista o no el atleta.
   - El perfil cargado (sin código) se comparte entre las dos páginas en
     la pestaña abierta (sessionStorage). Se borra al cerrar el perfil,
     al cerrar la pestaña o a las 8 horas.
   - Aislamiento: cada carga devuelve un perfil completo y nuevo; lo que
     falta viene en null («sin dato»), nunca con el valor de otro atleta.
   - Un valor fuera de rango humano se descarta y se avisa.
   - Si algo falla se lanza un error y la página conserva lo que tenía.

   Servidor: la acción perfilVectorial solo existe tras redesplegar el
   Apps Script. Se detecta una vez con un código imposible (5 dígitos)
   para no mandar el bueno a una versión que no la conoce. Mientras
   tanto se usa la ruta vigente: validar código y peso del plan. */
(function(){
  "use strict";
  const URL_SYNC = "https://script.google.com/macros/s/AKfycbwQ2A8fWXuYQ7MF7IptD2lAboGyEgViRm8773OHwqc84KsQXrMwMSb4Q3hIQ4g68GAF-A/exec";
  const ESLABONES = ["L0","L1","L2","L3","L4","L5"];
  const NOMBRES = { L0:"pie", L1:"tibia", L2:"fémur", L3:"tronco", L4:"brazo", L5:"antebrazo" };
  const RANGO = { masaKg:[30,250], alturaCm:[120,230], L0:[15,40], L1:[25,60],
    L2:[25,65], L3:[35,80], L4:[20,50], L5:[15,45], capacidad:[0,200] };
  const ESPERA_MS = 25000;

  /* Longitud de segmento / estatura (Drillis y Contini, en Winter 4.ª ed.,
     Fig. 4.1, p. 83). Promedio de población: solo cuando falta la medida y
     siempre marcada como estimada. El Panel no la usa para la escala. */
  /* Mientras la hoja no traiga el sexo se usa Hombre (Lenin, 23 Dic 2026: por
     ahora todos los atletas lo son). Se decide aquí para que el Panel y
     Análisis Vectorial calculen con lo mismo; sigue contando como faltante. */
  const SEXO_VIGENTE = "hombre";
  const POR_ESTATURA = { L0:.152, L1:.246, L2:.245, L3:.288, L4:.186, L5:.146 };
  function falla(tipo, mensaje){ const e = new Error(mensaje); e.tipo = tipo; return e; }
  async function pedir(url, cuerpo){
    const corte = new AbortController(), reloj = setTimeout(() => corte.abort(), ESPERA_MS);
    try {
      const r = await fetch(url, Object.assign({ signal:corte.signal },
        cuerpo ? { method:"POST", headers:{ "Content-Type":"text/plain" }, body:JSON.stringify(cuerpo) } : {}));
      return JSON.parse(await r.text());
    } catch (e) {
      throw falla("red", e.name === "AbortError"
        ? "El servidor tardó demasiado. Intenta de nuevo."
        : "No se pudo contactar el servidor. Revisa tu conexión.");
    } finally { clearTimeout(reloj); }
  }
  let sonda = null;
  function preparar(){ // la página la llama al enfocar el campo: ahorra espera
    if (!sonda) sonda = pedir(URL_SYNC, { action:"perfilVectorial", code:"00000" })
      .then(r => r.ok === false && /no se pudo cargar/i.test(String(r.error || "")))
      .catch(e => { sonda = null; throw e; });
    return sonda;
  }
  const codigoMalo = () => falla("codigo", "No se pudo cargar el perfil. Revisa el código.");
  async function atletaDe(codigo){
    const r = await pedir(URL_SYNC + "?code=" + encodeURIComponent(codigo));
    if (!r.ok || !r.athlete) throw codigoMalo();
    return r.athlete;
  }
  function normalizar(clave, crudo, completo){
    const avisos = [];
    const num = (v, rango, nombre) => {
      if (v === null || v === undefined || v === "") return null;
      const n = Number(v);
      if (Number.isFinite(n) && n >= rango[0] && n <= rango[1]) return n;
      avisos.push(nombre + " descartado por estar fuera de rango (" + v + ")");
      return null;
    };
    const p = { clave, nombre:crudo.nombre || clave.charAt(0).toUpperCase() + clave.slice(1),
      masaKg:num(crudo.masaKg, RANGO.masaKg, "peso"),
      alturaCm:num(crudo.alturaCm, RANGO.alturaCm, "altura"),
      sexo:crudo.sexo === "hombre" || crudo.sexo === "mujer" ? crudo.sexo : null,
      eslabonesCm:{}, capacidadGrados:{}, fuente:crudo.fuente || "", notas:crudo.notas || "",
      avisos, completo };
    ESLABONES.forEach(id => {
      p.eslabonesCm[id] = num((crudo.eslabonesCm || {})[id], RANGO[id], NOMBRES[id]); });
    Object.keys(crudo.capacidadGrados || {}).forEach(k => {
      const v = num(crudo.capacidadGrados[k], RANGO.capacidad, k.replace("_", " "));
      if (v !== null) p.capacidadGrados[k] = v; });
    p.sexoSupuesto = p.sexo === null; if (p.sexoSupuesto) p.sexo = SEXO_VIGENTE;
    p.eslabonesEstimadosCm = {};
    if (p.alturaCm) ESLABONES.forEach(id => { if (p.eslabonesCm[id] === null)
      p.eslabonesEstimadosCm[id] = Math.round(p.alturaCm * POR_ESTATURA[id] * 10) / 10; });
    p.faltan = [["masaKg","peso"],["sexo","sexo"],["alturaCm","altura"]]
      .filter(([k]) => k === "sexo" ? p.sexoSupuesto : p[k] === null).map(([, n]) => n)
      .concat(ESLABONES.filter(id => p.eslabonesCm[id] === null).map(id => NOMBRES[id]));
    return p;
  }
  async function cargar(codigo){
    codigo = String(codigo || "").trim();
    if (!/^\d{4}$/.test(codigo)) throw falla("codigo", "Escribe el código de 4 dígitos.");
    if (await preparar()){
      const r = await pedir(URL_SYNC, { action:"perfilVectorial", code:codigo });
      if (!r.ok || !r.perfil) throw codigoMalo();
      return normalizar(r.perfil.atleta || await atletaDe(codigo), r.perfil, true);
    }
    const clave = await atletaDe(codigo);
    let masaKg = null, fuente = "";
    try {
      const n = await pedir(URL_SYNC + "?action=getNutritionPlan&athlete=" +
        encodeURIComponent(clave) + "&code=" + encodeURIComponent(codigo));
      const m = String(n.plan && n.plan.peso || "").replace(",", ".").match(/\d+(\.\d+)?/);
      if (m){ masaKg = parseFloat(m[0]);
        fuente = "peso: plan de alimentación" + (n.plan.fechaPlan ? " " + n.plan.fechaPlan : ""); }
    } catch (e) { /* sin plan legible: peso sin dato */ }
    return normalizar(clave, { masaKg, fuente }, false);
  }
  const VIGENCIA_MS = 8 * 3600e3;
  const sesion = {
    guardar(k, dato){ try { sessionStorage.setItem("hml-" + k, JSON.stringify({ en:Date.now(), dato })); return true; }
      catch (e) { return false; } },
    leer(k){ try { const x = JSON.parse(sessionStorage.getItem("hml-" + k));
        if (x && Date.now() - x.en < VIGENCIA_MS) return x.dato;
        sessionStorage.removeItem("hml-" + k); } catch (e) {} return null; },
    borrar(k){ try { sessionStorage.removeItem("hml-" + k); } catch (e) {} }
  };
  /* En pantalla solo va lo que hay que corregir. De dónde salió cada dato
     queda al pasar el cursor por el nombre (Lenin, 24 Dic 2026). */
  function resumen(p){
    return [p.avisos.join(". "),
      p.completo ? "" : "El servidor aún no envía altura, sexo ni eslabones: falta redesplegar el Apps Script."
    ].filter(Boolean).join(" · ");
  }
  const procedencia = p => [p.nombre, p.fuente, p.notas].filter(Boolean).join("\n");
  /* «Lenin S.»: nombre e inicial del apellido. Con cuatro palabras o más,
     las dos últimas son los apellidos; con menos, el apellido es la segunda. */
  function corto(nombre){
    const w = String(nombre || "").trim().split(/\s+/).filter(x => x && !/^(de|del|la|las|los|y)$/i.test(x));
    if (w.length < 2) return w[0] || "";
    return w[0] + " " + w[w.length > 3 ? w.length - 2 : 1][0].toUpperCase() + ".";
  }
  /* Conecta formulario, estado y botón. alCargar(perfil) solo se llama
     con un perfil válido y con la última petición hecha. */
  function conectar({ formulario, campo, boton, estado, alCargar }){
    let turno = 0;
    campo.addEventListener("focus", () => preparar().catch(() => {}));
    campo.addEventListener("input", () => { campo.value = campo.value.replace(/\D/g, "").slice(0, 4); });
    formulario.addEventListener("submit", async ev => {
      ev.preventDefault();
      const mio = ++turno, codigo = campo.value;
      boton.disabled = true; estado.textContent = "Cargando perfil…";
      try {
        const p = await cargar(codigo);
        if (mio !== turno) return;
        campo.value = ""; sesion.guardar("perfil", p); sesion.borrar("video"); sesion.borrar("manual");
        alCargar(p); estado.textContent = resumen(p);
      } catch (e) {
        if (mio !== turno) return;
        estado.textContent = (e.tipo ? e.message : "No se pudo leer el perfil.") + " No se cambió nada.";
        campo.select();
      } finally { if (mio === turno) boton.disabled = false; }
    });
    return {
      cancelar(){ turno++; boton.disabled = false; campo.value = ""; estado.textContent = "";
        sesion.borrar("perfil"); sesion.borrar("video"); sesion.borrar("manual"); },
      restaurar(){ const p = sesion.leer("perfil"); // el que se cargó en la otra página
        if (!p || !p.clave) return null;
        alCargar(p); estado.textContent = resumen(p); return p; }
    };
  }
  window.PerfilAtleta = { cargar, conectar, corto, procedencia, preparar, NOMBRES, RANGO, URL_SYNC, sesion };
})();
