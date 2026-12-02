# PWA

Implementado com `vite-plugin-pwa` (Workbox, estratégia `generateSW`).

## Instalabilidade

- **Manifest**: [`src/infrastructure/pwa/manifest.ts`](../src/infrastructure/pwa/manifest.ts), validado por [`manifest.schema.ts`](../src/infrastructure/pwa/manifest.schema.ts) (Zod). Um manifest inválido quebra o build.
- **Ícones**: `public/icons/` — 192, 512 e _maskable_ 512 (PNG), `icon.svg`, `apple-touch-icon.png` e `favicon.ico`.
- `start_url`, `scope` e `id` seguem o `base` do Vite, então funcionam em subcaminhos (`/projeto-pwa/`).
- `display: standalone`, `theme_color` e `background_color` alinhados ao fundo `#0a0a0d`.

## Cache e offline

| Recurso                                | Estratégia                                     |
| -------------------------------------- | ---------------------------------------------- |
| JS, CSS, HTML, SVG, PNG, ICO, manifest | _Precache_ no build (revisionado)              |
| Navegações                             | `navigateFallback` → `index.html` (app shell)  |
| Imagens                                | `CacheFirst`, até 60 itens, 30 dias            |
| Fontes                                 | `CacheFirst`, até 20 itens, 1 ano              |
| `offline.html`                         | Pré-carregada como página offline independente |

Como o app shell é pré-carregado, a landing page abre normalmente sem rede após a primeira visita. `cleanupOutdatedCaches` remove caches antigos a cada versão.

## Atualização

`registerType: 'prompt'`: ao detectar nova versão, `PwaProvider` mostra um `BaseBanner` com **Atualizar** (`updateSW(true)` recarrega com a versão nova). Ao ficar pronto para offline, mostra um aviso de sucesso. `OfflineIndicator` avisa quando a conexão cai.

## Como testar

```bash
npm run build && npm run preview
```

1. Abra `http://localhost:4173` e use o ícone de instalar na barra de endereço.
2. DevTools → **Application → Manifest / Service Workers** para inspecionar.
3. Marque **Offline** e recarregue: a página deve continuar funcionando.
4. Lighthouse → categoria **PWA** / _Installable_.

> O service worker fica desativado em `npm run dev` (`devOptions.enabled: false`).

## Limitações conhecidas

- Não há botão próprio de "Instalar app" (usa o prompt nativo do navegador).
- Em atualizações de versão, usuários com a aba aberta só veem a nova versão após clicar em **Atualizar** ou fechar todas as abas.
