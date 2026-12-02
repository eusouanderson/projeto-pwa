#!/usr/bin/env bash
# Publica o build na branch gh-pages (usado quando o GitHub Actions está desativado).
set -euo pipefail

REPO_URL="$(git config --get remote.origin.url)"
REPO_NAME="$(basename -s .git "$REPO_URL")"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

BASE_PATH="/${REPO_NAME}/" npm run build
cp dist/index.html dist/404.html   # fallback de SPA no GitHub Pages
touch dist/.nojekyll               # desativa o processamento Jekyll
cp -r dist/. "$TMP_DIR"

cd "$TMP_DIR"
git init -q -b gh-pages
git add -A
git commit -qm "deploy: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push -f "$REPO_URL" gh-pages
echo "Publicado: https://$(git config --get user.name 2>/dev/null || echo '<usuario>').github.io/${REPO_NAME}/"
