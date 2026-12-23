# LP-limpezas
Repositório para o protótipo da empresa de limpezas de sofás LP

## Desenvolvimento

Use Node.js 22.12+ e execute `npm ci` e `npm run dev`. Para gerar a versão de produção em dist, execute `npm run build`.

## WhatsApp

Defina `VITE_WHATSAPP` em .env.local ou no ambiente de build com o número completo (55, DDD e telefone, apenas dígitos). Reinicie o servidor ou gere o build novamente. Sem número, o formulário permite copiar o pedido para enviar manualmente.

## Instagram

O perfil padrão é @limpezas_jp. Para trocar de perfil, defina `VITE_INSTAGRAM` em `.env.local` ou no ambiente de build com o nome de usuário, sem o @. Reinicie o servidor ou gere o build novamente. O perfil deve ser público e permitir incorporações em sites. A seção usa fotos locais enquanto a prévia do Instagram não carrega.
