#!/usr/bin/env bash
set -euo pipefail
PORT="${MCP3D_PORT:-8080}"
HOST="${MCP3D_HOST:-127.0.0.1}"
DIR="$(cd "$(dirname "$0")" && pwd)"

echo "MCP 3D — http://${HOST}:${PORT}"
echo "Notion Embed: http://${HOST}:${PORT}/embed?project=growbox"

if command -v python3 >/dev/null 2>&1; then
  cd "$DIR"
  exec python3 -m http.server "$PORT" --bind "$HOST"
fi

if command -v npx >/dev/null 2>&1; then
  cd "$DIR"
  exec npx -y serve -l "tcp://${HOST}:${PORT}" .
fi

echo "Instale python3 ou node/npx para iniciar o servidor local." >&2
exit 1
