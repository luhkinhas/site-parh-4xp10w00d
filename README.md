# PARH Aposentadoria — site institucional

Primeira versão navegável do site institucional da PARH Aposentadoria, criada com React, Vite, TypeScript, Tailwind CSS e componentes shadcn/ui.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar e gerar a versão de produção:

```bash
npm run lint
npm run build
npm run preview
```

## Configuração centralizada

Todos os dados empresariais usados pelo cabeçalho, rodapé, página de contato e ações de WhatsApp ficam em:

```text
src/config/site.ts
```

Preencha somente informações confirmadas:

- `legalName`: razão social;
- `cnpj`;
- `address`;
- `phone`;
- `whatsappNumber`: número com código do país e DDD, apenas dígitos ou em formato legível;
- `email`;
- `businessHours`;
- `foundingYear`;
- `socialLinks`;
- `collaboratorPortalUrl`: URL HTTPS do sistema interno já existente.

Campos `null` aparecem no site como **A confirmar**. Não substitua campos pendentes por dados fictícios.

### Área do Colaborador

`collaboratorPortalUrl` começa como `null`. Nesse estado, o botão abre a página de integração pendente. Ao receber a URL oficial, defina-a em `site.ts`; o mesmo botão passará a abrir o sistema externo em uma nova aba. Este projeto não contém autenticação nem acesso ao banco do sistema administrativo.

## Substituir imagens e textos provisórios

As imagens provisórias ficam configuradas em `siteConfig.images`. Para usar arquivos próprios:

1. copie a imagem otimizada (WebP/JPEG) para `src/assets/` ou `public/`;
2. importe o arquivo em `site.ts` quando estiver em `src/assets/`, ou use `/nome-do-arquivo.webp` quando estiver em `public/`;
3. mantenha as proporções e revise o texto alternativo no componente que exibe a foto.

Os textos provisórios estão claramente identificados nas páginas `src/pages/About.tsx` e `src/pages/Index.tsx`. Substitua apenas por conteúdo institucional confirmado. Depoimentos reais só devem ser adicionados com autorização expressa dos clientes. Estatísticas não confirmadas devem continuar usando `PendingInfo`.

## Serviços

Os 12 serviços e seus textos estão em `src/data/services.ts`. Esse catálogo alimenta:

- a página `/servicos`;
- as 12 rotas de detalhes;
- a página `/aposentadorias`;
- o seletor do formulário;
- os destaques da página inicial.

Editar esse arquivo atualiza todas essas áreas de forma consistente.

## Formulário demonstrativo

O formulário de `/contato` valida os campos apenas no navegador. Ele **não realiza `fetch`, não grava em banco, não usa armazenamento local e não transmite dados**. A tela de sucesso declara explicitamente que o envio foi simulado. Uma integração futura exigirá definição de backend, política de privacidade revisada e controles de segurança adequados.

## SEO e domínio

- títulos e descrições são atualizados por página;
- `public/robots.txt` e `public/sitemap.xml` usam um domínio provisório claramente identificado;
- antes da publicação oficial, substitua esse domínio nos dois arquivos e revise as minutas legais;
- este projeto não altera domínio, DNS ou serviços externos.

## Publicação

Execute `npm run build` e publique a pasta `dist/` em um serviço compatível com aplicações SPA. Configure o host para redirecionar rotas desconhecidas para `index.html`, preservando o roteamento client-side. A conexão com GitHub e a configuração do domínio devem ser feitas separadamente na plataforma de hospedagem, após aprovação da empresa.
