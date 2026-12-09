# Alerta Cidadão — site institucional

Landing page informativa do Alerta Cidadão: o que é, como funciona, os três aplicativos
(cidadão, guarda e painel dos órgãos), IA, proteção à mulher, privacidade e dúvidas.

Feita em **React 19 + Vite + TypeScript**, a mesma base do painel admin. Sem biblioteca de UI:
o visual está todo em CSS próprio, separado por seção.

## Apresentação (`/apresentacao/`)

O botão **Apresentação** no topo do site (e no menu do celular) abre a proposta de
**reconhecimento facial e de placas** para a Guarda Civil Metropolitana de João Pessoa, em 8 slides
nas cores e fontes do site: abertura, do celular à central da Guarda, rosto no vídeo da orla,
comparação de rostos, leitura de placa, conferência da placa, o que a equipe recebe e o convite
para testar os dois casos. Todas as imagens e dados são fictícios.

- **Navegar:** seta → / ←, Page Down / Page Up (passador de slides), espaço, Home/End, os botões
  ← → do rodapé ou deslizar para os lados no celular.
- **Cena automática:** "Do celular à central" toca sozinha (celular → IA → fila de revisão).
- **Reduzir movimento:** com a opção ativada no sistema, tudo aparece sem animação.
- **PDF:** `/apresentacao/guarda-municipal-jp.pdf` (um slide por página, 16:9).

É um HTML único e autocontido (`apresentacao/index.html`, com as imagens embutidas): abre direto
no navegador, sem build, e o Vite só o copia para `dist/apresentacao/`. Ele tem modo de impressão
próprio, então para gerar o PDF de novo depois de mudar o HTML:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --window-size=1600,900 --no-pdf-header-footer --virtual-time-budget=15000 \
  --print-to-pdf="$PWD/public/apresentacao/guarda-municipal-jp.pdf" \
  "file://$PWD/apresentacao/index.html"
```

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/ (site estático)
npm run preview    # serve o dist/ localmente
npm run typecheck
npm test           # testes unitários (Vitest + Testing Library)
npm run test:watch # testes em modo observação
npm run test:coverage
npm run check      # typecheck + testes + build (rode antes de publicar)
npm run format     # prettier em src/
```

Node 22.12 ou mais novo (`.node-version`).

## Testes

Vitest com jsdom e Testing Library. Os testes ficam ao lado do código (`*.test.ts(x)`):

| Arquivo | O que cobre |
| --- | --- |
| `src/data/content.test.ts` | formato e validação de protocolo, consistência dos dados (regras, cenas, FAQ, menu) |
| `src/hooks/hooks.test.tsx` | `useReducedMotion` e `useReveal` (revelação, cascata de 70 ms, rolagem, limpeza) |
| `src/components/Nav.test.tsx` | menu do celular (abrir, fechar por link/Esc, travar rolagem), fundo ao rolar, botão Apresentação |
| `src/components/Hero.test.tsx` | troca automática das cenas, protocolo, pausa ao clicar, "reduzir movimento" |
| `src/components/RouterSection.test.tsx` | "Para onde vai o meu chamado?": destino, selo de emergência, cliques rápidos |
| `src/components/interactive.test.tsx` | Como funciona, Dúvidas, Proteção (animação do anel) e consulta de protocolo |
| `src/App.test.tsx` | página inteira: ordem das seções, âncoras válidas, ids únicos, h1, alt, botões |

`src/test/setup.ts` simula o que o jsdom não tem (`matchMedia`, `IntersectionObserver`,
`Element.animate`, canvas). O GitHub Actions (`.github/workflows/ci.yml`) roda typecheck, testes e build
em todo push e pull request.

## Publicar

O `dist/` é estático. Já há configuração para as duas opções:

**Vercel** (`vercel.json`): importe o repositório em vercel.com/new. Framework, build
(`npm run build`) e saída (`dist`) já vêm do arquivo, com cache longo em `/assets/*` e
cabeçalhos de segurança.

**Cloudflare Pages** (`public/_headers`): em Workers & Pages → Create → Pages → conecte o
repositório. Build command `npm run build`, output `dist`. Os cabeçalhos vêm do `_headers`.

**Cloudflare Workers** (`wrangler.jsonc`): `npm run build` e `npx wrangler deploy`.

Use só o `package-lock.json` (npm). Não suba um `yarn.lock` junto: as hospedagens escolhem o
gerenciador pelo arquivo de lock.

## Estrutura

```
index.html                  HTML base, fontes do Google e a classe .js (antes do primeiro paint)
apresentacao/index.html     apresentação em slides (HTML único, imagens embutidas)
public/apresentacao/        PDF da apresentação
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
  test/setup.ts             ambiente dos testes (simula APIs do navegador)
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
  os créditos. O site usa versões `.webp` de 1600 px (~200 KB cada); os `.jpg` são os originais.
- **Dados ilustrativos.** Destinos dos chamados, protocolos, horários, números do painel e da
  semana no celular são exemplos (`src/data/content.ts` e componentes `Apps`, `HowItWorks`).
- **Links pendentes.** Lojas (Google Play / App Store) apontam para `#baixar`; `/termos`,
  `/privacidade` e `/conta/excluir` precisam das URLs reais.
- **Consulta de protocolo** (rodapé) só valida o formato `CHM-ANO-NÚMERO` e manda para o app.
  Ligar à API pública, se houver.
- **SEO/compartilhamento.** `og:*` e `twitter:*` básicos estão no `index.html`. Com o domínio
  definido, falta `og:url`, `og:image` (1200×630, URL absoluta) e `sitemap`.
- **Menu.** A partir de 1400 px os links ficam na barra; abaixo, no botão de menu (painel de tela
  cheia). A lista de links está em `navLinks` (`src/data/content.ts`).
- **Animações.** Os elementos com `.rv` são revelados pelo `useReveal` (adiciona a classe `in`
  fora do React). Não deixe o React controlar a `className` de um elemento `.rv`, senão a
  classe `in` some num novo render.
- **Conteúdo jurídico.** O texto foi escrito a partir da descrição funcional para o jurídico.
  Ficaram de fora, de propósito: pessoas observadas, fornecedores de infraestrutura, o nome
  discreto da tela de proteção e detalhes de retenção/biometria de terceiros.
