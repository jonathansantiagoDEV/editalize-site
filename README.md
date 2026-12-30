# Editalize — Página de vendas

Site da página de vendas do Editalize, em **Next.js 14 + React + TypeScript + Tailwind CSS**.
Rápido, responsivo e fluido — pronto para subir no GitHub e publicar na Vercel.

## Preço
- **Grátis:** como está hoje no app
- **Pro — R$ 50, pagamento único** (não é assinatura, não renova, não tem mensalidade)

## Como subir no GitHub
1. Crie um repositório novo no GitHub (ex.: `editalize-site`).
2. Suba todos os arquivos deste ZIP (não suba `node_modules` nem `.next` — eles não estão no ZIP).
3. Na Vercel, clique em **Add New → Project**, importe o repositório e clique em **Deploy**. Não precisa mudar nenhuma configuração.

## Rodar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000

## Trocar o link de compra
No arquivo `app/page.tsx`, procure por `KIWIFY_CHECKOUT_URL` e troque pelo link real do checkout da Kiwify (produto de pagamento único de R$ 50).
Enquanto não tiver o link, o botão leva para https://bancoiq.vercel.app/

## Estrutura
- `app/page.tsx` — toda a página de vendas
- `app/layout.tsx` — título, descrição e metadados
- `app/globals.css` — estilos, animações e rolagem suave
- `components/Reveal.tsx` — animação de entrada ao rolar a página
