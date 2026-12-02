# Intelligent Web Development

Landing page PWA premium, _mobile-first_, bilíngue (EN/PT), construída com **Vue 3 · TypeScript (strict) · Vite · Zod**.

🔗 **Online:** https://eusouanderson.github.io/projeto-pwa/

## Destaques

- **PWA completo** — instalável, funciona offline, avisa quando há nova versão.
- **Bilíngue** — alternância EN/PT com persistência e detecção do idioma do navegador.
- **Design system próprio** — tokens CSS centralizados e componentes no estilo [Astryx](docs/COMPONENTS.md).
- **Paleta de comandos** — `Ctrl/⌘ + K` para navegar entre seções e trocar o idioma.
- **Conteúdo validado em runtime** com Zod; tipos sempre inferidos (`z.infer`).
- **Acessível** — HTML semântico, navegação por teclado, foco visível, `prefers-reduced-motion`.

## Começando

Requisitos: Node.js 20+ (testado com 22) e npm.

```bash
npm install
npm run dev        # servidor de desenvolvimento
```

> O service worker fica **desativado** no `npm run dev`. Para testar o PWA use `npm run build && npm run preview`.

## Scripts

| Comando                | O que faz                                                               |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento (Vite)                                      |
| `npm run build`        | Checagem de tipos (`vue-tsc`) + build de produção                       |
| `npm run preview`      | Serve o build localmente, com PWA ativo                                 |
| `npm run typecheck`    | `vue-tsc` (app) + `tsc` (arquivos de configuração)                      |
| `npm run lint`         | ESLint (flat config, TypeScript, Vue, compatível com Prettier)          |
| `npm run format`       | Formata o projeto com Prettier                                          |
| `npm run format:check` | Verifica a formatação sem alterar arquivos                              |
| `npm run deploy`       | Build + publicação na branch `gh-pages` (veja [Deploy](docs/DEPLOY.md)) |

## Estrutura

```
src/
├── app/              Raiz da aplicação: App.vue, main.ts, providers globais (PWA)
├── domains/landing/  Tudo que é específico da landing page
│   ├── components/   Uma pasta por seção + SectionHeading e LanguageSwitcher
│   ├── composables/  Comportamento da landing (conteúdo, scroll-spy, menu, paleta)
│   ├── constants/    Conteúdo EN/PT, ids de seção, idiomas
│   ├── schemas/      Schemas Zod do conteúdo
│   ├── types/        Tipos inferidos dos schemas
│   └── views/        Composição da página (LandingView)
├── shared/           Blocos genéricos — nunca importam de domains/
├── infrastructure/   Integrações técnicas (manifest e service worker)
└── styles/           CSS global: tokens, reset, tipografia, utilitários
```

Detalhes e regras de dependência em [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Documentação

| Documento                              | Conteúdo                                                       |
| -------------------------------------- | -------------------------------------------------------------- |
| [Arquitetura](docs/ARCHITECTURE.md)    | Camadas, regras de dependência, decisões e fluxo de dados      |
| [Design System](docs/DESIGN-SYSTEM.md) | Tokens, tipografia, espaçamento, movimento, acessibilidade     |
| [Componentes](docs/COMPONENTS.md)      | Catálogo de componentes compartilhados e da landing, com props |
| [Internacionalização](docs/I18N.md)    | Como funciona a tradução e como adicionar textos/idiomas       |
| [PWA](docs/PWA.md)                     | Manifest, service worker, cache, offline e atualização         |
| [Deploy](docs/DEPLOY.md)               | GitHub Pages: manual (`npm run deploy`) e via Actions          |

## Qualidade

- TypeScript em modo `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes`.
- `any` é proibido pelo ESLint (`@typescript-eslint/no-explicit-any`).
- Imports de tipos obrigatoriamente com `import type`.
- O workflow de CI (`.github/workflows/deploy.yml`) roda lint, formatação, tipos e build antes de publicar.

## Dependências e justificativas

| Pacote                         | Por quê                                                |
| ------------------------------ | ------------------------------------------------------ |
| `vue`                          | Framework de UI (Composition API)                      |
| `zod`                          | Validação em runtime do conteúdo e do manifest + tipos |
| `vite`, `@vitejs/plugin-vue`   | Build e dev server                                     |
| `vite-plugin-pwa`              | Manifest, service worker (Workbox) e registro          |
| `typescript`, `vue-tsc`        | Tipagem estrita, inclusive dentro dos `.vue`           |
| `eslint` + plugins, `prettier` | Qualidade e formatação                                 |

Sem Vue Router (página única com âncoras) e sem `vue-i18n` (tradução simples e tipada, ver [I18N](docs/I18N.md)).
