// api/sheets.js — Vercel Serverless Function
// Proxy entre o React e o Google Apps Script
// Resolve o problema de CORS: a chamada sai do servidor, não do browser

export default async function handler(req, res) {
  // CORS — permite chamadas do frontend
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const APPS_URL = process.env.APPS_SCRIPT_URL;
  if (!APPS_URL) {
    return res.status(500).json({ error: 'APPS_SCRIPT_URL não configurada.' });
  }

  // Extrai action e data da query ou body
  const action = req.query.action || (req.body && req.body.action);
  const data   = req.query.data   || (req.body && req.body.data ? JSON.stringify(req.body.data) : undefined);

  if (!action) return res.status(400).json({ error: 'action é obrigatório.' });

  try {
    let url = `${APPS_URL}?action=${action}`;
    if (data) url += `&data=${encodeURIComponent(typeof data === 'string' ? data : JSON.stringify(data))}`;

    const response = await fetch(url);
    const text     = await response.text();

    // Apps Script pode retornar redirect — tenta parsear mesmo assim
    let json;
    try { json = JSON.parse(text); }
    catch { return res.status(502).json({ error: 'Resposta inválida do Apps Script', raw: text }); }

    return res.status(200).json(json);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}