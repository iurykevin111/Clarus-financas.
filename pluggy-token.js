// Serverless Function (Vercel) — Gera Connect Token da Pluggy (Open Finance Brasil)
// Configure PLUGGY_CLIENT_ID e PLUGGY_CLIENT_SECRET nas variáveis de ambiente da Vercel.

const PLUGGY_API = 'https://api.pluggy.ai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const clientId = process.env.PLUGGY_CLIENT_ID;
  const clientSecret = process.env.PLUGGY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return res.status(500).json({ error: 'Credenciais da Pluggy não configuradas.' });
  }

  try {
    const authRes = await fetch(`${PLUGGY_API}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId, clientSecret })
    });
    const authData = await authRes.json();
    if (!authRes.ok || !authData.apiKey) {
      return res.status(401).json({ error: 'Falha ao autenticar na Pluggy.' });
    }

    const tokenRes = await fetch(`${PLUGGY_API}/connect_token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': authData.apiKey
      },
      body: JSON.stringify({})
    });
    const tokenData = await tokenRes.json();
    if (!tokenRes.ok) {
      return res.status(tokenRes.status).json({ error: tokenData.message || 'Erro ao gerar connectToken' });
    }

    return res.status(200).json({ connectToken: tokenData.accessToken });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno na integração Open Finance.' });
  }
}
