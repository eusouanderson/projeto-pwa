# Intelligent Web Development

A premium, mobile-first PWA landing experience built with **Vue 3 (Composition API) · TypeScript (strict) · Vite · Zod**.

## Scripts

| Command             | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Start the dev server                            |
| `npm run build`     | Type-check (`vue-tsc`) and build for production |
| `npm run preview`   | Preview the production build (PWA active)       |
| `npm run lint`      | ESLint (flat config, typed, Vue, Prettier-safe) |
| `npm run typecheck` | `vue-tsc` + `tsc` for tooling files             |
| `npm run format`    | Prettier                                        |

## Architecture

```
src/
├── app/             Composition root: App.vue, main.ts, app-wide providers (PWA lifecycle UI)
├── domains/
│   └── landing/     Everything specific to the landing page
│       ├── components/  One folder per section (Hero, Navigation, Philosophy, Capabilities, Technology, Process, Footer)
│       ├── composables/ Landing-specific behavior (scroll-spy, mobile menu, card sheen)
│       ├── schemas/     Zod schemas — runtime contract for all structured content
│       ├── types/       Types inferred from schemas via z.infer
│       ├── constants/   Content & config, validated through schemas at load time
│       └── views/       Page composition (LandingView)
├── shared/          Domain-agnostic building blocks. Never imports from domains/
│   ├── components/  ui/ (Button, Icon, SectionHeader, RevealBlock) · layout/ (Container) · feedback/ (OfflineIndicator)
│   ├── composables/ Generic behavior (useInView, useReducedMotion, usePointerParallax, …)
│   ├── constants/   Icon path data
│   ├── types/       Shared types (IconName)
│   └── utils/       Pure helpers
├── infrastructure/  Technical integrations
│   ├── pwa/         Manifest (Zod-validated) and service worker registration
│   └── configuration/  (reserved for environment/runtime config)
└── styles/          Global CSS: abstracts/tokens.css (design tokens), base/, components/, utilities/
public/              Static assets: icons, favicon, offline.html
.github/workflows/   GitHub Pages deployment
```

Dependency direction: `app → domains → shared`, `app → infrastructure`. `shared` depends on nothing in the app.

### Decisions

- **No Vue Router.** The page is a single scroll experience with anchor navigation; a router would add weight without value. Add it under `app/router/` if multi-page routing is introduced.
- **Zod** validates the content collections, navigation integrity (unique ids, valid anchors, valid icon names) and the PWA manifest. Types are always inferred (`z.infer`).
- **No font downloads.** A refined system font stack keeps the page fast and fully offline-capable.
- **Design tokens** live in `src/styles/abstracts/tokens.css`; components consume only tokens.
- **Motion** respects `prefers-reduced-motion`; parallax is pointer/scroll-driven through CSS variables, rAF-throttled.

## PWA

`vite-plugin-pwa` (Workbox `generateSW`) precaches the app shell, serves `index.html` for navigations, uses cache-first with expiration for images and fonts, and prompts the user when an update is available. `public/offline.html` is precached as a standalone offline page. The manifest provides `any` and `maskable` icons for installability.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` lints, type-checks, builds with `BASE_PATH=/<repo>/` and deploys on every push to `main`. `404.html` is a copy of `index.html` so unknown paths load the app shell. In repository settings, set **Pages → Source → GitHub Actions**. For a user/org site or custom domain, set `BASE_PATH=/`.
