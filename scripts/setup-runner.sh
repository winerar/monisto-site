#!/usr/bin/env bash
# Registers a GitHub Actions runner for monisto-site on the owner's laptop (WSL2 Ubuntu, next to the co-shell runner).
# A personal account's runner serves one repository, so co-shell's runner cannot take monisto-site jobs: this adds a
# second one, label `laptop` (what checks.yml and deploy.yml run on). The site needs little: git, curl, tar;
# Node comes from actions/setup-node. Safe to run again.
# Usage (inside Ubuntu, as a normal user):  bash setup-runner.sh <registration-token>
# Token: github.com/winerar/monisto-site → Settings → Actions → Runners → New self-hosted runner (valid 1 hour).
set -euo pipefail

TOKEN="${1:-}"
REPO_URL="https://github.com/winerar/monisto-site"
DIR="$HOME/actions-runner-monisto"
NAME="$(hostname)-monisto"

[ -n "$TOKEN" ] || { echo "Нужен токен: bash setup-runner.sh <токен> (Settings → Actions → Runners → New self-hosted runner)"; exit 1; }
[ "$(id -u)" -ne 0 ] || { echo "Запустите от обычного пользователя (не root): раннер не работает от root."; exit 1; }
[ -d /run/systemd/system ] || { echo "В WSL выключен systemd — см. co-shell docs/setup/runner.md, шаг 1.3."; exit 1; }
if [ -f "$DIR/.runner" ]; then echo "Раннер $NAME уже настроен — на странице Runners он «Idle»."; exit 0; fi

sudo apt-get install -y -qq git curl tar jq ca-certificates >/dev/null
VERSION=$(curl -fsSL https://api.github.com/repos/actions/runner/releases/latest | jq -r .tag_name | sed 's/^v//')
echo "== Раннер $NAME (actions/runner $VERSION) → $DIR"
mkdir -p "$DIR" && cd "$DIR"
curl -fsSL "https://github.com/actions/runner/releases/download/v$VERSION/actions-runner-linux-x64-$VERSION.tar.gz" | tar xz
echo "LANG=C.UTF-8" > .env
./config.sh --unattended --url "$REPO_URL" --token "$TOKEN" --name "$NAME" --labels laptop --replace
sudo ./svc.sh install "$USER" >/dev/null
sudo ./svc.sh start >/dev/null
echo "Готово: github.com/winerar/monisto-site → Settings → Actions → Runners — «$NAME» зелёный «Idle»."
