// Serverless Function (Vercel) — Clarus IA Real usando Google Gemini API
// Configure GEMINI_API_KEY nas variáveis de ambiente da Vercel.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY não configurada no servidor.' });
  }

  try {
    const { question, summary } = req.body || {};
    if (!question) {
      return res.status(400).json({ error: 'Pergunta vazia.' });
    }

    const prompt = [
      'Você é o Clarus IA, um assistente financeiro pessoal brasileiro direto, claro e prático.',
      'Responda em português do Brasil usando exclusivamente os números fornecidos no resumo abaixo.',
      'Não invente valores. Se faltar algum dado, diga o que precisa ser cadastrado.',
      `Resumo financeiro atual do usuário: ${JSON.stringify(summary || {})}`,
      `Pergunta: ${question}`
    ].join('\n\n');

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Erro ao consultar Gemini API' });
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Não consegui gerar uma resposta agora.';
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: 'Falha interna ao consultar a IA.' });
  }
}
