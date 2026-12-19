// Serverless Function (Vercel) — Busca contas e transações reais de um itemId da Pluggy

const PLUGGY_API = 'https://api.pluggy.ai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { itemId } = req.body || {};
  if (!itemId) {
    return res.status(400).json({ error: 'itemId obrigatório.' });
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
    const { apiKey } = await authRes.json();
    if (!apiKey) return res.status(401).json({ error: 'Falha na autenticação Pluggy.' });

    const accRes = await fetch(`${PLUGGY_API}/accounts?itemId=${encodeURIComponent(itemId)}`, {
      headers: { 'X-API-KEY': apiKey }
    });
    const accData = await accRes.json();
    const accounts = accData.results || [];

    const allTransactions = [];
    for (const acc of accounts) {
      const txRes = await fetch(`${PLUGGY_API}/transactions?accountId=${encodeURIComponent(acc.id)}&pageSize=100`, {
        headers: { 'X-API-KEY': apiKey }
      });
      if (txRes.ok) {
        const txData = await txRes.json();
        allTransactions.push(...(txData.results || []));
      }
    }

    return res.status(200).json({ accounts, transactions: allTransactions });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao sincronizar dados Open Finance.' });
  }
}
