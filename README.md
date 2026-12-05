# Alerta Cidadão — site institucional

Landing page informativa do Alerta Cidadão: o que é, como funciona, os três aplicativos
(cidadão, guarda e painel dos órgãos), IA, proteção à mulher, privacidade e dúvidas.

Feita em **React 19 + Vite + TypeScript**, a mesma base do painel admin. Sem biblioteca de UI:
o visual está todo em CSS próprio, separado por seção.

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/ (site estático)
npm run preview    # serve o dist/ localmente
npm run typecheck
npm run format     # prettier em src/
```

O `dist/` é estático: dá para publicar em qualquer hospedagem de arquivos (Vercel, Netlify,
Cloudflare Pages, S3, Nginx).

## Estrutura

```
index.html                  HTML base, fontes do Google e a classe .js (antes do primeiro paint)
public/favicon.svg          logo
src/
  main.tsx, App.tsx         entrada e ordem das seções
  components/               uma seção por arquivo
    Nav, Hero, RouterSection ("Para onde vai"), HowItWorks (O que é + Como funciona),
    Apps, Situations, Trust (confiança, validação, lixo), AI, Protection, Privacy,
    Faq, Cta, Footer, icons (setas e o rótulo "// SEÇÃO")
  data/content.ts           textos e dados de exemplo: cenas do hero, regras de destino,
                            etapas, situações, FAQ, formato de protocolo
  hooks/useReveal.ts        animação de entrada dos elementos com classe .rv
  hooks/useReducedMotion.ts respeita "reduzir movimento" do sistema
  styles/                   CSS por seção; index.css importa na ordem; responsive.css por último
  assets/img/               fotos de exemplo + credits.json com fonte e licença
prototipo/index.html        protótipo original em HTML único (referência visual)
```

## Identidade visual

Tokens em `src/styles/base.css` (`:root`):

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#0a0a0a` | fundo escuro |
| `--red` | `#ea1a23` | vermelho da marca (botões, segunda linha dos títulos) |
| `--red-deep` | `#d31920` | vermelho sobre fundo claro |
| `--paper` | `#f7f5f0` | seções claras |
| `--ink` | `#1c1917` | texto sobre fundo claro |

Fontes: **Archivo Black** (títulos) e **Schibsted Grotesk** (texto). Títulos sempre em duas
linhas, a segunda em vermelho e terminando com ponto.

## Pontos para o desenvolvedor

- **Fotos de exemplo.** As quatro fotos são de outras cidades (Wikimedia Commons, créditos no
  rodapé e em `src/assets/img/credits.json`). Trocar por fotos oficiais e, se mudar, atualizar
  os créditos. Hoje cada foto tem ~600 KB: vale gerar versões WebP/AVIF menores.
- **Dados ilustrativos.** Destinos dos chamados, protocolos, horários, números do painel e da
  semana no celular são exemplos (`src/data/content.ts` e componentes `Apps`, `HowItWorks`).
- **Links pendentes.** Lojas (Google Play / App Store) apontam para `#baixar`; `/termos`,
  `/privacidade` e `/conta/excluir` precisam das URLs reais.
- **Consulta de protocolo** (rodapé) só valida o formato `CHM-ANO-NÚMERO` e manda para o app.
  Ligar à API pública, se houver.
- **SEO/compartilhamento.** Falta imagem Open Graph, `og:*`/`twitter:*` e `sitemap`.
- **Animações.** Os elementos com `.rv` são revelados pelo `useReveal` (adiciona a classe `in`
  fora do React). Não deixe o React controlar a `className` de um elemento `.rv`, senão a
  classe `in` some num novo render.
- **Conteúdo jurídico.** O texto foi escrito a partir da descrição funcional para o jurídico.
  Ficaram de fora, de propósito: pessoas observadas, fornecedores de infraestrutura, o nome
  discreto da tela de proteção e detalhes de retenção/biometria de terceiros.
