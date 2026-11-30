# Handoff técnico — Site PARH Aposentadoria

Documento de entrega para o programador externo que assume o código do site institucional da **PARH Aposentadoria** (consultoria previdenciária). Escrito em 27/11/2026, com base no código real do repositório — nada aqui é especulativo salvo onde marcado como pendência.

---

## 1. Visão geral

- **Tipo**: site institucional multi-página, versão **demonstração** (formulário simulado, sem backend).
- **Empresa**: PARH Aposentadoria — consultoria previdenciária em Guarulhos/SP.
- **Stack**:
  - React 19 + TypeScript
  - Vite (build estático)
  - Tailwind CSS 3 (com `tailwindcss-animate` e `@tailwindcss/typography`)
  - shadcn/ui (kit completo em `src/components/ui/`) sobre Radix UI
  - `react-router-dom` 7 — SPA com `BrowserRouter`
  - `react-hook-form` + `zod` (validação do formulário demonstrativo)
  - `lucide-react` (ícones), `embla-carousel-react` (carrossel de depoimentos)
- **Idioma**: todo o conteúdo está em português do Brasil (`<html lang="pt-BR">`).
- **Não há**: backend, banco de dados, autenticação, analytics, cookies de rastreamento nem testes automatizados (`npm test` é um no-op).

## 2. Como rodar localmente

Requisitos: Node.js (recomendado 20+) e npm. Nenhuma dependência da plataforma Skip é necessária para desenvolver.

```bash
git clone <url-do-repositorio>
cd <pasta-do-projeto>
npm install
npm run dev        # servidor de desenvolvimento em http://localhost:8080
```

Outros scripts úteis (`package.json`):

```bash
npm run build      # build de produção -> pasta dist/
npm run preview    # serve o build localmente para conferência
npm run lint       # oxlint
npm run format     # oxfmt
```

> **Atenção**: `index.html` carrega o script `https://goskip.dev/skip.js` com a marcação `@skip-protected`. Ao publicar fora da plataforma, avalie com o cliente manter ou remover esse script e valide o site depois da mudança.

## 3. Estrutura de pastas, rotas e componentes

### Rotas (definidas em `src/App.tsx`, todas dentro do `Layout`)

| Rota                       | Página (`src/pages/`)      | Conteúdo                                                                     |
| -------------------------- | -------------------------- | ---------------------------------------------------------------------------- |
| `/`                        | `Index.tsx`                | Home: hero, serviços destacados, credibilidade, sobre, FAQ, depoimentos, CTA |
| `/servicos`                | `Services.tsx`             | Lista de todos os serviços                                                   |
| `/servicos/:slug`          | `ServiceDetail.tsx`        | Detalhe de cada serviço (conteúdo em `src/data/services.ts`)                 |
| `/aposentadorias`          | `Retirements.tsx`          | Lista filtrada só dos serviços marcados `retirement: true`                   |
| `/quem-somos`              | `About.tsx`                | Missão, visão, valores, história (1994 / "há 30 anos")                       |
| `/contato`                 | `Contact.tsx`              | Canais oficiais + **formulário de pré-atendimento (simulado)**               |
| `/area-do-colaborador`     | `CollaboratorArea.tsx`     | Redirecionamento ao sistema interno — **URL pendente**                       |
| `/area-do-cliente`         | `ClientArea.tsx`           | Página conceitual da futura área do cliente (sem login)                      |
| `/seguranca`               | `Security.tsx`             | Orientações sobre golpes (prova de vida falsa, PIX, links falsos)            |
| `/politica-de-privacidade` | `LegalPage type="privacy"` | Minuta pendente de revisão jurídica                                          |
| `/termos-de-uso`           | `LegalPage type="terms"`   | Minuta pendente de revisão jurídica                                          |
| `*`                        | `NotFound.tsx`             | Página 404                                                                   |

### Estrutura de pastas

```
src/
  App.tsx               # rotas (BrowserRouter)
  main.tsx / main.css   # entrada e design system global (cores, fontes, animações)
  config/site.ts        # FONTE ÚNICA dos dados da empresa (ver seção 4)
  data/services.ts      # conteúdo dos 12 serviços (slug, texto, requisitos, ícone)
  components/
    Layout.tsx          # header (faixa de contato + faixa azul + menu/links), footer, WhatsApp flutuante
    BrandLogo.tsx       # logotipo oficial recriado em SVG inline (variantes "split" e "mono")
    PageHeader.tsx      # cabeçalho de página com breadcrumb (usado por quase todas as páginas)
    ServiceCard.tsx / ServiceIcon.tsx
    SectionHeading.tsx
    PendingInfo.tsx     # selo "A confirmar" / "Informação pendente de confirmação"
    TestimonialsCarousel.tsx  # placeholders — nenhum depoimento real publicado
    WhatsAppAction.tsx  # botão/botão flutuante do WhatsApp
    ui/                 # kit shadcn/ui padrão (button, card, form, dialog, carousel, ...)
  hooks/
    use-page-meta.ts    # título + meta description/og por página
    use-toast.ts        # toasts (usado no formulário de contato)
    use-mobile.tsx
  lib/
    safe-url.ts         # sanitizeção de URLs externas (tel:, mailto:, https, wa.me)
    masks.ts            # máscaras do formulário (telefone etc.)
    utils.ts            # cn()
public/
  favicon.ico / favicon.svg   # favicon
  og-image.png                # imagem de compartilhamento (Open Graph)
  robots.txt / sitemap.xml    # SEO básico
  placeholder.svg / skip.png  # assets da plataforma — revisar no handoff de publicação
```

### Logo e favicon

- O **logo do cabeçalho e do rodapé é SVG inline** em `src/components/BrandLogo.tsx` — não é um arquivo de imagem. Foi recriado a partir da arte oficial enviada pelo cliente (apenas "parh APOSENTADORIA", sem o bloco de horários). Variantes: `split` (cabeçalho, divisão azul/branco passando no meio de "parh") e `mono` (rodapé, tudo branco). Alterar o logo = alterar esse componente.
- O **favicon** fica em `public/favicon.svg` (+ `favicon.ico`), referenciado em `index.html`.
- **Não alterar o logo, o cabeçalho nem nenhum visual sem autorização do cliente** — o logotipo foi aprovado após várias iterações.

## 4. Configuração centralizada — `src/config/site.ts`

**Toda** informação empresarial do site vem de `src/config/site.ts`. Para mudar qualquer dado da empresa, edite **apenas esse arquivo**; os componentes leem dele:

- `name`, `shortName`, `tagline`
- `legalName` (razão social) e `cnpj`
- `address` (endereço completo)
- `phones` (lista de 4 fixos) e `phone` (principal, usado na faixa preta do header)
- `whatsappNumber` (exibição) e `whatsappDigits` (`5511963358027` — usado para gerar `wa.me`)
- `email`
- `businessHours` (horários de atendimento)
- `mission`, `vision`, `values`, `foundingYear` (1994), `yearsOfExperience` (30)
- `collaboratorPortalUrl` — **atualmente `null`** (ver pendências)
- `freeCountingNotice` — aviso "a contagem é gratuita / não garante concessão"
- `socialLinks` (instagram/facebook/youtube — todos `null`; a seção de redes não aparece)
- `images.hero` e `images.office` — **fotos provisórias de banco de imagens** (ver pendências)

Consumidores diretos: `Layout.tsx`, `WhatsAppAction.tsx`, `About.tsx`, `ClientArea.tsx`, `CollaboratorArea.tsx`, `Contact.tsx`, `Index.tsx`, `ServiceDetail.tsx`, `Services.tsx`. URLs externas (WhatsApp, telefone, e-mail, portal) passam sempre por `src/lib/safe-url.ts` (`toSafeUrl`, `getWhatsAppUrl`, `getPhoneUrl`, `getEmailUrl`), que só aceita protocolos `https/http/mailto/tel`.

> O e-mail está grafado `parrhassesssoria@gmail.com` conforme informado pelo cliente (com "rr" e três "s"). **Não "corrigir" a grafia sem confirmar com o cliente.**

## 5. O que está simulado

- **Formulário de pré-atendimento (`/contato`)**: coleta nome, telefone, e-mail, serviço de interesse, mensagem e aceite de privacidade, com validação `zod` — mas o envio é **puramente local**: nenhum dado é armazenado, transmitido ou persistido. A tela de sucesso diz isso explicitamente ("Envio simulado. Nenhum dado foi armazenado ou transmitido."). Não há backend conectado.
- **Depoimentos**: o carrossel da home exibe apenas placeholders ("Depoimentos reais em breve / aguardando autorização") — ver `src/components/TestimonialsCarousel.tsx`.
- **Área do Cliente**: página conceitual; sem login, autenticação, acompanhamento ou upload.
- **Área do Colaborador**: sem sistema de autenticação próprio; quando `collaboratorPortalUrl` for configurada, apenas redireciona (em nova aba) para o sistema interno da PARH.
- **Para receber contatos reais** será necessário um **backend seguro adequado à LGPD** (armazenamento com consentimento, base legal definida, política de privacidade revisada e canal para exercício de direitos). Até lá, o formulário não deve ser ligado a nenhum serviço de envio de e-mail/CRM sem passar por essa revisão.

## 6. Pendências conhecidas

1. **`collaboratorPortalUrl` está `null`** em `src/config/site.ts` — a página `/area-do-colaborador` mostra o aviso "Integração pendente". Basta preencher a URL real (sistema interno da PARH) quando o cliente fornecer.
2. **Fotos reais do escritório** — as imagens de hero e "sobre" são provisórias (serviço de banco de imagens, com legenda "Imagem provisória"). Substituir em `siteConfig.images` e retirar a legenda provisória em `src/pages/Index.tsx`.
3. **Depoimentos reais de clientes** — nenhum publicado; aguardando autorização dos clientes.
4. **Número de atendimentos realizados** — o bloco de credibilidade da home mostra o selo "A confirmar" (`PendingInfo`) em vez de uma estatística inventada.
5. **Minutas legais** (`/politica-de-privacidade`, `/termos-de-uso`) marcadas como pendentes de revisão jurídica.
6. **Domínio oficial** ainda não definido (ver seção 8).

## 7. Restrições de compliance (não negociáveis)

- **Não inventar estatísticas** (número de atendimentos, aprovações, anos além dos 30 confirmados), **depoimentos** ou **promessas de aprovação de benefício**. O site diz repetidamente que a análise "não garante a concessão".
- **Não solicitar CPF, RG, senha do Meu INSS, senha do gov.br, dados bancários ou documentos** no formulário. A página `/contato` e a página `/seguranca` comunicam ativamente ao público que a PARH **não pede** esses dados — manter esse discurso.
- O site é **institucional e independente do sistema administrativo atual da PARH**: nenhuma integração além do redirecionamento da Área do Colaborador.
- Qualquer alteração de conteúdo previdenciário (requisitos de benefícios etc. em `src/data/services.ts`) deve preservar o tom cauteloso e, idealmente, revisão pela equipe da PARH.

## 8. Publicação

- `npm run build` gera um **build 100% estático na pasta `dist/`** — pode ser publicado em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3...) **sem servidor Node e sem banco de dados**.
- É uma **SPA com `BrowserRouter`**: configure a hospedagem para reescrever todas as rotas para `index.html` (ex.: `_redirects` no Netlify com `/* /index.html 200`; `vercel.json` rewrite; equivalente no servidor). Sem isso, deep links como `/servicos` dão 404 ao abrir direto ou dar refresh.
- `public/robots.txt` e `public/sitemap.xml` já existem — atualizá-los com o domínio definitivo quando existir.
- **Domínio oficial ainda não definido. Não alterar domínio, URLs ou e-mails de contato sem autorização expressa do cliente.**
- Antes de publicar, revisar os comentários `@skip-protected` em `index.html` e `src/main.tsx` (marcados como necessários para a plataforma Skip; validar o site após qualquer remoção).

## 9. Acessibilidade

O público-alvo é majoritariamente **50+**; o projeto segue como referência **WCAG 2.2 nível AA**. O que já está implementado:

- **Tipografia grande**: corpo com `1.125rem` e `line-height 1.6` (`src/main.css`), textos de apoio em `text-base`/`text-lg`.
- **Áreas de toque grandes**: botões e links com `min-h-11`/`min-h-12` (≥44 px).
- **Foco visível** em todos os controles (`focus-visible:ring-2` com a cor dourada `#E8C46D`/`#8A651E`) e `scroll-padding-top` para âncoras sob o header fixo.
- **Navegação por teclado e leitor de tela**: `<nav aria-label>`, `aria-expanded`/`aria-controls` no menu mobile, `role="status"`/`role="note"` nos avisos, e o `<main id="conteudo" tabIndex={-1}>` **recebe foco a cada troca de rota** (funciona como destino de "pular para o conteúdo" ao navegar por teclado). Não há ainda um link visual "Pular para o conteúdo" no topo — se acrescentar um, mantenha o padrão de foco existente.
- **Movimento reduzido**: `prefers-reduced-motion` desativa animações/transições globalmente (`src/main.css`); classes `motion-safe:` nas animações de entrada e no carrossel (que pausa automaticamente com movimento reduzido).
- **Imagens** com `alt` descritivo (ou indicado como decorativo), `width`/`height` e `loading="lazy"` onde cabe.
- **Contraste**: paleta azul-marinho `#0E2647`/`#14335C` sobre branco e dourado `#E8C46D` sobre azul-marinho.
- Ao modificar qualquer tela, preserve esses padrões (rótulos em formulários, `aria-label` em botões só-ícone, foco visível).

---

### Checklist rápido para o próximo desenvolvedor

- [ ] Rodar `npm install` + `npm run dev` e navegar por todas as rotas.
- [ ] Confirmar com o cliente: URL do sistema interno (`collaboratorPortalUrl`), fotos do escritório, depoimentos autorizados, número de atendimentos e domínio.
- [ ] Definir estratégia de publicação (estático + rewrites de SPA).
- [ ] Antes de ativar o formulário real: projetar backend conforme LGPD (seção 5).
