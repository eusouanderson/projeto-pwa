# Arquitetura

## Princípios

1. Cada componente tem **uma responsabilidade**.
2. Lógica reutilizável vive em **composables**; apresentação vive nos componentes.
3. Conteúdo estruturado é **validado por schemas Zod** do próprio domínio.
4. Componentes compartilhados **não conhecem** a landing page.
5. Valores visuais vêm de **tokens**; strings visíveis vêm do **conteúdo localizado**.
6. Sem barrel files, sem `any`, sem dependências circulares.

## Camadas e regra de dependência

```mermaid
flowchart TD
  app --> domains
  app --> infrastructure
  domains --> shared
  infrastructure --> shared
  shared -. nunca importa .-> domains
```

| Camada            | Responsabilidade                                                                  |
| ----------------- | --------------------------------------------------------------------------------- |
| `app/`            | Composição: monta a view e os providers globais (`PwaProvider`).                  |
| `domains/landing` | Seções, conteúdo, schemas e composables da landing.                               |
| `shared/`         | UI genérica (`ui/`, `layout/`, `feedback/`), composables, utilitários, tipos.     |
| `infrastructure/` | Manifest (validado com Zod) e registro do service worker.                         |
| `styles/`         | Tokens (`abstracts/`), reset e tipografia (`base/`), `components/`, `utilities/`. |

## Fluxo de dados do conteúdo

```mermaid
flowchart LR
  en[content/en.ts] --> parse
  pt[content/pt.ts] --> parse
  schema[content.schema.ts] --> parse{{"landingContentSchema.parse"}}
  parse --> map[landingContentByLocale]
  locale[useLocale] --> hook
  map --> hook[useLandingContent]
  hook --> sections[Seções e componentes]
```

- `useLocale` (em `shared/`) guarda o idioma ativo — estado de módulo, único para toda a app.
- `useLandingContent` devolve o conteúdo do idioma ativo como `computed`.
- Se qualquer tradução não respeitar o schema, **a página falha ao carregar** (erro cedo, não em produção silenciosa).

## Decisões

| Decisão                            | Motivo                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Sem Vue Router                     | Página única com âncoras; roteador adicionaria peso sem valor. Criar `app/router/` se surgirem páginas. |
| Sem `vue-i18n`                     | Duas línguas, textos estáticos e tipados; um composable pequeno resolve com tipos mais fortes.          |
| Sem fontes baixadas                | Pilha de fontes do sistema: mais rápido e 100% funcional offline.                                       |
| Ids de seção em `SECTION_ID`       | Fonte única para âncoras, scroll-spy, paleta de comandos e rodapé.                                      |
| Ícones em SVG inline               | Sem requisição extra, herdam `currentColor`; caminhos em `shared/constants/icon-paths.ts`.              |
| Componentes "estilo Astryx" em Vue | O Astryx é React; recriamos os padrões em Vue sobre os tokens do projeto.                               |

## Convenções

- Componentes: `PascalCase.vue`, uma pasta por seção (`HeroSection/HeroSection.vue`).
- Composables: `useXxx.ts`; recebem o alvo (`Ref<HTMLElement | null>`) em vez de buscar o DOM.
- Constantes de tempo/escala nomeadas (`NAV_SCROLL_THRESHOLD`, `REVEAL_STAGGER_MS`) — sem números mágicos.
- Alias `@/` aponta para `src/`.

## Como adicionar uma nova seção

1. Adicione o id em `constants/section-ids.ts`.
2. Inclua os textos nos schemas (`schemas/content.schema.ts`) e em **`en.ts` e `pt.ts`**.
3. Crie `components/NovaSecao/NovaSecao.vue` usando `useLandingContent()`, `BaseContainer`, `RevealBlock` e `SectionHeading`.
4. Adicione a seção em `views/LandingView.vue` e o link em `navigation.links` (ambos idiomas).
