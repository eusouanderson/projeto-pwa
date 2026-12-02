# Design System

Todos os valores visuais estão em [`src/styles/abstracts/tokens.css`](../src/styles/abstracts/tokens.css). Componentes consomem **apenas tokens** — nunca valores soltos quando existe token equivalente.

## Direção visual

Carvão profundo, texto off-white, acentos índigo → violeta, bordas delicadas, gradientes controlados, muito espaço negativo e tipografia editorial (sans de alto contraste + serifa itálica para ênfase).

## Tokens

| Categoria   | Tokens                                                                           |
| ----------- | -------------------------------------------------------------------------------- |
| Superfícies | `--color-surface-0…3`                                                            |
| Texto       | `--color-text-primary / secondary / tertiary`                                    |
| Acentos     | `--color-accent-400/500/600`, `--color-violet-400`, `--gradient-accent`          |
| Bordas      | `--color-border-subtle / default / strong`                                       |
| Tipografia  | `--font-sans / serif / mono`, `--text-xs … --text-display` (fluidas com `clamp`) |
| Espaçamento | `--space-1 … --space-10` (base de 4px; `--space-10` é fluido)                    |
| Raio        | `--radius-sm / md / lg / pill`                                                   |
| Elevação    | `--shadow-sm / md / lg / glow`                                                   |
| Layout      | `--container-sm/md/lg`, `--gutter`, `--nav-height`                               |
| Movimento   | `--duration-fast/base/slow/reveal`, `--ease-out`, `--ease-in-out`                |
| Camadas     | `--z-backdrop / content / nav / overlay`                                         |

### Breakpoints

CSS não permite variáveis em `@media`, então os valores são convenção: `sm 40rem · md 48rem · nav 56rem · lg 64rem · xl 80rem`.

## Tipografia

- Títulos de seção: `--text-4xl`, `letter-spacing: var(--tracking-display)`.
- Hero e filosofia: `--text-display`.
- Ênfase editorial: classe `.text-serif` (itálico) combinada com `.text-accent` (gradiente).
- Rótulos (`eyebrow`): mono, caixa alta, `--tracking-eyebrow`.

## Movimento

- Revelação no scroll via `RevealBlock` (IntersectionObserver, executa uma vez).
- Parallax do hero via variáveis CSS (`--parallax-x/y`, `--scroll-progress`) escritas com `requestAnimationFrame`.
- **`prefers-reduced-motion`**: reset global em `base/reset.css`, estados finais imediatos em `RevealBlock`, e parallax desligado em `usePointerParallax`.

## Acessibilidade

- Link "pular para o conteúdo" (`.skip-link`).
- Foco visível global (`:focus-visible`).
- `aria-current`, `aria-expanded`, `aria-controls`, `role=radiogroup/dialog/combobox/listbox` nos componentes interativos.
- Idioma do documento (`<html lang>`) atualizado ao trocar de idioma.

## Camadas de CSS

- `base/` reset e tipografia global.
- `components/section.css` ritmo compartilhado entre seções (`.section`, `.section__eyebrow`).
- `utilities/` utilitários de acessibilidade.
- Estilos específicos ficam **dentro** do componente (`<style scoped>`).
