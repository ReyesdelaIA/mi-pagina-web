(function(){
  const C = window.ENCUESTA, demo = !C.url;
  const FK = ["nunca","a_veces","casi_todos","todos_los_dias"], UK = ["investigar","redactar","archivos","planillas","resumir","imagenes","automatizar"];
  async function rpc(fn, args){
    const r = await fetch(C.url + "/rest/v1/rpc/" + fn, {method:"POST",
      headers:{apikey:C.key, "Content-Type":"application/json"}, body: JSON.stringify(args||{})});
    if(!r.ok) throw new Error("Error " + r.status);
    return r.status === 204 ? null : r.json();
  }
  const K = "encuesta_demo", leer = () => JSON.parse(localStorage.getItem(K) || "[]");
  function resumen(rows){
    const f = {}, us = {}, u = Array(5).fill(0); let s = 0;
    FK.forEach(k => f[k] = 0); UK.forEach(k => us[k] = 0);
    rows.forEach(r => { f[r.f]++; u[r.u-1]++; s += r.u; r.x.forEach(k => us[k]++); });
    return {total: rows.length, frecuencia: f, utilidad: u, promedio: rows.length ? s/rows.length : null, usos: us};
  }
  window.api = { demo,
    responder(f, u, x){
      if(demo){ const a = leer(); a.push({f,u,x}); localStorage.setItem(K, JSON.stringify(a)); return Promise.resolve(); }
      return rpc("encuesta_responder", {p_encuesta:C.id, p_frecuencia:f, p_utilidad:u, p_usos:x});
    },
    resultados(acum){ return demo ? Promise.resolve(resumen(leer())) : rpc("encuesta_resultados", {p_encuesta:C.id, p_acumulado:!!acum}); },
    reiniciar(clave, todo){
      if(demo){ localStorage.removeItem(K); return Promise.resolve(true); }
      return rpc("encuesta_reiniciar", {p_encuesta:C.id, p_clave:clave, p_todo:!!todo});
    },
    sembrar(n){ const a = leer(), w = [1,3,3,4];
      for(let i=0;i<n;i++){ let j = Math.random()*11; const fi = j<1?0:j<4?1:j<7?2:3;
        a.push({f:FK[fi], u:Math.min(5, 2+(Math.random()*4|0)), x: fi ? UK.filter((_,q) => Math.random() < [.7,.8,.45,.35,.6,.25,.3][q]) : []}); }
      localStorage.setItem(K, JSON.stringify(a)); }
  };
})();
