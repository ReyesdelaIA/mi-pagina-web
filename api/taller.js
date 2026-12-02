// Sirve /taller/<token> con el título y la vista previa (WhatsApp, LinkedIn, etc.)
// del cliente correcto. Los robots de vista previa no ejecutan JavaScript, así que
// el <title> y las etiquetas og: tienen que venir escritas desde el servidor.
// El resto de la página (progreso en vivo) lo sigue armando afiche-demo.html en el navegador.

const SUPABASE_URL = 'https://lzrhpmwrbcrprsnpuadh.supabase.co';

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

module.exports = async (req, res) => {
  const token = (req.query.c || req.query.t || '').toString().trim();
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'reyesia.com';
  const origin = `https://${host}`;

  try {
    const pageRes = await fetch(`${origin}/panel-clientes/afiche-demo.html`);
    let html = await pageRes.text();

    let cliente = null, n = null;
    const key = process.env.REYES_FINANCE_SERVICE_KEY;
    if (token && key) {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/programas_clientes?share_token=eq.${encodeURIComponent(token)}` +
        `&select=cliente,total_sesiones&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
      if (r.ok) {
        const p = (await r.json())[0];
        if (p) { cliente = p.cliente; n = p.total_sesiones; }
      }
    }

    const titulo = cliente ? `Programa de IA · ${cliente}` : 'Programa de IA · Reyes IA';
    const unidad = n && n <= 3 ? 'talleres' : 'sesiones';
    const desc = cliente
      ? `${n ? n + ' ' + unidad + ' en vivo' : 'Programa en vivo'} con Felipe Reyes · Reyes IA. Fechas, temario y avance del equipo de ${cliente}.`
      : 'Fechas, temario y avance del programa con Felipe Reyes · Reyes IA.';
    const url = `${origin}/taller/${encodeURIComponent(token)}`;

    const meta = `<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Reyes IA">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${origin}/panel-clientes/og-programa.jpg?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`;

    html = html.replace(/<title>[\s\S]*?<\/title>/, meta);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).send(html);
  } catch (e) {
    res.setHeader('Location', `/panel-clientes/afiche-demo.html?c=${encodeURIComponent(token)}`);
    return res.status(302).end();
  }
};
