# Deploy no GitHub Pages

O site é publicado em `https://<usuario>.github.io/<repositorio>/`.

## Base path

Projetos no Pages vivem em um subcaminho, então o Vite precisa do `base` correto. O `vite.config.ts` lê a variável `BASE_PATH` (padrão `/`):

```bash
BASE_PATH=/projeto-pwa/ npm run build
```

Para site de usuário/organização ou domínio próprio, use `BASE_PATH=/`.

## Opção A — Manual (`npm run deploy`)

Usada quando o GitHub Actions está desativado.

```bash
npm run deploy
```

O script [`scripts/deploy-pages.sh`](../scripts/deploy-pages.sh):

1. descobre o nome do repositório pelo `remote origin`;
2. roda o build com `BASE_PATH=/<repo>/`;
3. copia `index.html` → `404.html` (fallback de SPA) e cria `.nojekyll`;
4. faz _force push_ do `dist/` para a branch **`gh-pages`**.

Configuração única: **Settings → Pages → Source: Deploy from a branch → `gh-pages` / `(root)`**.

## Opção B — GitHub Actions

O workflow [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) roda a cada push em `main`: `npm ci` → lint → formatação → tipos → build → publica via `actions/deploy-pages`.

Requisitos:

1. **Settings → Actions → General**: permitir workflows.
2. **Settings → Pages → Source: GitHub Actions**.

> Escolha **uma** opção por vez. Se o _Source_ for `gh-pages`, o workflow não publica; se for _GitHub Actions_, a branch `gh-pages` é ignorada.

## Roteamento SPA

A página usa âncoras (`#secao`), então não há rotas no servidor. O `404.html` é uma cópia do `index.html`, garantindo que URLs desconhecidas carreguem o app em vez do 404 do GitHub.

## Solução de problemas

| Sintoma                                | Causa provável / correção                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| Página em branco, 404 em `/assets/...` | Build sem `BASE_PATH`. Use `npm run deploy`.                                   |
| Versão antiga após o deploy            | Service worker em cache: recarregue com `Ctrl+Shift+R` ou clique em Atualizar. |
| Workflow não aparece                   | Actions desativado no repositório (use a Opção A).                             |
| `403` ao dar push                      | Credenciais do `gh`/git sem permissão de escrita no repositório.               |
