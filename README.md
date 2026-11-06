# Ler Bem — site (método de 30 dias)

Landing page, checkout e biblioteca do infoproduto "Ler Bem — 30 dias para entender e lembrar o que você lê",
na direção visual aprovada **A — Marginália** ("o livro anotado"). Mesmo molde e stack do `fit-bodys-pro`,
`motor-page`, `test-drive-hub` e `ler-amanha`.
Fonte do design: as telas exportadas em `figma/` (00 capa, 01 Overview, 02 Research, 03 Brand, 04 Sitemap,
05 Visual Direction, 06 Website Design, 07 Design System, 08 Development & Delivery, 09 Approval).

Copy do site em **pt-BR** (exceção do cluster "ler", como o ler-amanha), preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5198
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Literata 400/400 itálico/600, Public Sans 400/600, Kalam 400 — as 3 famílias do 07).

## Telas

| Rota | Tela do Figma (06) | Estados |
| --- | --- | --- |
| `/` | Home — desktop 1440 / mobile 390 | hero anotado, método em 4 semanas, pacote, página anotada, para quem é, autor, preço com círculo a lápis, FAQ, sticky bar (mobile), banner de pagamento recusado (`?checkout=failed`) |
| `/checkout` | Checkout 2thx | resumo → "Abrindo o checkout seguro…" (bloqueia duplo clique) → página hospedada · sem conexão |
| `/thanks` | /thanks — D + M | `?ref=` → "Pronto. Seu dia 1 começa hoje." + nº do pedido · sem `ref` → "Não achamos esse pedido." |
| `/access` | /access — deslogado / biblioteca / vazia | e-mail → link enviado (mensagem genérica) → biblioteca; link expirado; arquivos a caminho |
| `/termos` `/privacidade` `/reembolso` | Legais (sitemap) | |
| qualquer outra | 404 | "Essa página não está no índice." + "?" a lápis, `noindex` |

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?order=pending`, `/access?download=fail`,
`/thanks?ref=LB-DEMO`, `/?checkout=failed`.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todo o texto do site | `src/shared/content.ts` |
| Cores, tipos, grid e régua de margem | `src/styles.css` (`@theme`, `margin-rule`) |
| Tokens de motion e storyboard do hero | `src/shared/motion/tokens.ts` |
| Anotações a lápis (Underline, Bracket, Circle, Note) e a página anotada | `src/shared/design-system/components/Annotation.tsx`, `SamplePage.tsx` |

## Motion — "O lápis que lê junto" (Framer Motion)

Tokens do 07: `fast 160`, `stroke 400`, `draw 600`, `note 700`, `stagger 180 ms`; easing pencil `(.65,0,.35,1)`,
settle `(.33,1,.68,1)`, write `steps(14, end)`.

- **Hero (storyboard do 05):** o texto e o CTA não animam. Aos 250 ms o sublinhado se desenha sob "quase nada" (600 ms),
  aos 750 ms o colchete abre na margem (400 ms) e aos 1,1 s a nota "dia 1: ler com uma pergunta" se escreve (700 ms em 14 saltos).
  Depois disso, a página de amostra ao lado recebe as próprias marcas.
- **Scroll:** cada seção recebe a sua anotação ao entrar 40% na tela (a palavra de cada semana é sublinhada em sequência,
  com stagger de 180 ms); o preço ganha um círculo a lápis (500 ms).
- **Botões:** no hover/foco um traço de lápis carmim se desenha sob o rótulo. FAQ abre em 160 ms.
- **Reduced motion:** todas as marcas aparecem já desenhadas, sem stagger; a barra fixa aparece sem deslizar; o spinner do
  checkout fica parado e o texto "Abrindo o checkout seguro…" continua visível.
- No mobile as notas de margem viram notas abaixo do parágrafo, e a régua de margem fica a 24 px.

## Conteúdo fictício

Itens marcados como HIPÓTESE / A CONFIRMAR / PROPOSTO no Figma (preço US$ 57, título, autora "Helena Prado", e-mail
`contato@lerbem.com`, reembolso de 14 dias, data da versão, nota do pacote e textos legais) estão com **valores fictícios
de tom final**. Procure por `FICTÍCIO` em `src/shared/content.ts` antes de publicar. Sem números de resultado, depoimentos
ou alunos (regra do tom de voz). O texto da amostra é de Machado de Assis, "Dom Casmurro" (1899), em domínio público.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: a pessoa clica **Pagar US$ 57.00** → `POST /api/checkout` com `{ product: 'metodo', ref }` (ref `LB-…`).
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "Não achamos esse pedido".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca (`/access`) entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`, `metodo: 57`), não no cliente: o preço enviado pelo
browser é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/ler-bem.conf`) e o processo roda sob
systemd/supervisor.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages com ≤ 30 KB de JS próprio; aqui seguimos o molde dos outros sites
  (React + Framer Motion, nginx + endpoint Node), ~142 KB gzip no total.
- O 06 desenha o checkout 2thx com campos de cartão (mock da página hospedada). Como o cartão é digitado na página do
  provedor, o `/checkout` daqui mostra só o resumo e o botão Pagar; recusado e erro de rede acontecem lá, e o retorno
  recusado cai no banner da home.
- Sublinhado e colchete são revelados por `clip-path` (e não por `pathLength`): com o SVG esticado e o traço não
  escalável, o dash do `pathLength` sai errado. O círculo do preço usa `pathLength`.
- `/amostra` (capítulo 1 em troca de e-mail) e o deck digital do baralho ficaram de fora: ambos estão A CONFIRMAR no 09.
