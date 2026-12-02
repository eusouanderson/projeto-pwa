# Catálogo de componentes

Os componentes de `shared/components/ui` seguem os padrões do design system **Astryx** (Meta), recriados em Vue 3 sobre os tokens do projeto. O Astryx oficial é React; aqui o objetivo é a mesma linguagem de componentes, sem trazer React ao bundle.

## Compartilhados (`src/shared/components`)

### ui/

| Componente           | Equivalente Astryx  | Props principais                                                                  | Uso                                            |
| -------------------- | ------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------- |
| `BaseButton`         | Button              | `variant` (`primary`/`secondary`/`ghost`), `size`, `href`, `icon`                 | CTAs; renderiza `<a>` se houver `href`         |
| `BaseBadge`          | Badge               | `tone` (`neutral`/`accent`), `mono`, `dot`                                        | Selo do hero, destaques, tags                  |
| `BaseCard`           | Card                | `tag`, `interactive`                                                              | Cards de capacidades (brilho segue o ponteiro) |
| `BaseBanner`         | Banner              | `tone` (`info`/`success`); slot `actions`                                         | Avisos de offline/atualização                  |
| `BaseToggleGroup`    | Toggle Button Group | `modelValue`, `options`, `label`                                                  | Seletor de idioma; setas do teclado            |
| `BaseCollapsible`    | Collapsible         | `title`, `defaultOpen`                                                            | FAQ                                            |
| `BaseBlockquote`     | Blockquote          | `cite`                                                                            | Manifesto na Filosofia                         |
| `BaseCodeBlock`      | Code Block          | `code`, `filename`, `copyLabel`, `copiedLabel`                                    | Exemplo de schema na Tecnologia                |
| `BaseCommandPalette` | Command Palette     | `open`, `title`, `placeholder`, `emptyLabel`, `groups`; eventos `close`, `select` | `Ctrl/⌘ + K`                                   |
| `BaseIcon`           | —                   | `name` (`IconName`), `size`                                                       | Ícones SVG                                     |
| `SectionHeader`      | —                   | `eyebrow`, `headingId`, `description`                                             | Cabeçalho de seção                             |
| `RevealBlock`        | —                   | `tag`, `delay`                                                                    | Animação de entrada no scroll                  |

### layout/ e feedback/

- `BaseContainer` — largura máxima e _gutter_ responsivo (`size`: `md`/`lg`).
- `OfflineIndicator` — mostra um `BaseBanner` quando o navegador fica offline (`message`).

## Landing (`src/domains/landing/components`)

| Pasta                  | Componentes                                                         |
| ---------------------- | ------------------------------------------------------------------- |
| `Navigation/`          | `NavigationBar`, `NavigationMobileMenu`, `NavigationCommandPalette` |
| `HeroSection/`         | `HeroSection`, `HeroBackdrop` (grade, orbes e anéis orbitais)       |
| `PhilosophySection/`   | `PhilosophySection`                                                 |
| `CapabilitiesSection/` | `CapabilitiesSection`, `CapabilityCard`                             |
| `TechnologySection/`   | `TechnologySection`, `TechnologyItem`                               |
| `ProcessSection/`      | `ProcessSection`                                                    |
| `FaqSection/`          | `FaqSection`                                                        |
| `Footer/`              | `SiteFooter`                                                        |
| `SectionHeading/`      | Cabeçalho de seção alimentado pelo conteúdo localizado              |
| `LanguageSwitcher/`    | `BaseToggleGroup` ligado ao `useLocale`                             |

## Composables

| Composable           | Local   | Função                                             |
| -------------------- | ------- | -------------------------------------------------- |
| `useLocale`          | shared  | Idioma ativo, persistência e `<html lang>`         |
| `useInView`          | shared  | Visibilidade de um elemento (IntersectionObserver) |
| `useScrollThreshold` | shared  | `true` após rolar N px (throttle com rAF)          |
| `usePointerParallax` | shared  | Escreve variáveis CSS de parallax                  |
| `useReducedMotion`   | shared  | Reage a `prefers-reduced-motion`                   |
| `useOnlineStatus`    | shared  | Estado online/offline                              |
| `usePointerSheen`    | shared  | Posição do ponteiro para o brilho dos cards        |
| `useLandingContent`  | landing | Conteúdo validado do idioma ativo                  |
| `useActiveSection`   | landing | Scroll-spy para destacar o link ativo              |
| `useMobileMenu`      | landing | Abrir/fechar, `Esc` e bloqueio de scroll           |
| `useCommandPalette`  | landing | Estado da paleta e atalho `Ctrl/⌘ + K`             |
