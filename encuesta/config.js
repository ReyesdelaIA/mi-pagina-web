(function(){
  const m = location.pathname.match(/\/encuesta\/([a-z0-9-]+?)(?:\/pantalla)?\/?$/);
  const ev = m && !["pantalla","index","pantalla.html","index.html"].includes(m[1]) ? m[1] : null;
  window.ENCUESTA = { url: "https://adtyiqpcddxjnxfxrkod.supabase.co", key: "sb_publishable_hXqTGlHInw5H6TFumQeHWg_U9PA7E08",
    id: ev || "pucobre-2026", ruta: ev ? "/" + ev : "" };
})();
