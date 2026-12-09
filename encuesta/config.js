(function(){
  const m = location.pathname.match(/\/encuesta\/([a-z0-9-]+?)(?:\/pantalla)?\/?$/);
  const ev = m && !["pantalla","index","pantalla.html","index.html"].includes(m[1]) ? m[1] : null;
  window.ENCUESTA = { url: "https://bjsdqixmzoxqakwlubss.supabase.co", key: "sb_publishable_fVQXl5cm5BfWnPQUjsnuOg_msBrWiQo",
    id: ev || "pucobre-2026", ruta: ev ? "/" + ev : "" };
})();
