# Clarus Finance — Kit Full-Stack Gratuito

Este pacote reúne o site **Clarus** pronto para publicar na internet com estrutura real para:
- **Login + Banco de dados na nuvem** (`supabase/schema.sql` — Supabase gratuito, com Row Level Security).
- **IA real no backend** (`api/chat.js` — Google Gemini API gratuita, sem expor sua chave no navegador).
- **Open Finance real** (`api/pluggy-token.js` e `api/pluggy-sync.js` — Pluggy Sandbox gratuito).

## Passo a passo para colocar no ar (100% gratuito)

### 1. Subir no GitHub e Vercel
1. Crie um repositório gratuito no GitHub e envie os arquivos desta pasta.
2. Acesse [vercel.com](https://vercel.com), conecte sua conta do GitHub e importe o repositório.
3. Antes de finalizar, adicione as variáveis de ambiente listadas em `.env.example`.

### 2. Criar o banco e login no Supabase (gratuito)
1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. Abra **SQL Editor**, cole o conteúdo de `supabase/schema.sql` e clique em **Run**.
3. Em **Project Settings > API**, copie `Project URL` e `anon public key` para suas variáveis de ambiente.

### 3. Ativar a IA real (Google Gemini — gratuito)
1. Gere uma chave gratuita em [aistudio.google.com](https://aistudio.google.com).
2. Na Vercel, adicione `GEMINI_API_KEY` com essa chave.

### 4. Ativar o Open Finance (Pluggy — sandbox gratuito)
1. Crie uma conta de desenvolvedor em [dashboard.pluggy.ai](https://dashboard.pluggy.ai).
2. Copie `PLUGGY_CLIENT_ID` e `PLUGGY_CLIENT_SECRET` para a Vercel.
3. No frontend, use o widget oficial `Pluggy Connect` recebendo o token de `POST /api/pluggy-token`, e depois envie o `itemId` para `POST /api/pluggy-sync`.

### 5. Aparecer nas buscas do Google
1. Depois de publicado na Vercel (com ou sem domínio próprio), acesse o **Google Search Console**.
2. Cadastre a URL do seu site e solicite a indexação.

> **Importante de segurança:** nunca coloque `GEMINI_API_KEY` ou `PLUGGY_CLIENT_SECRET` dentro do `index.html`. Eles devem existir somente nas variáveis de ambiente da Vercel (usadas pela pasta `api/`).
