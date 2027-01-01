#!/usr/bin/env bash
set -euo pipefail
PORT="${MCP3D_PORT:-8080}"
DIR="$(cd "$(dirname "$0")" && pwd)"

echo "MCP 3D — http://localhost:${PORT}"
echo "Notion Embed: http://localhost:${PORT}/embed?project=growbox"

if command -v python3 >/dev/null 2>&1; then
  cd "$DIR"
  exec python3 -m http.server "$PORT" --bind 0.0.0.0
fi

if command -v npx >/dev/null 2>&1; then
  cd "$DIR"
  exec npx -y serve -l "$PORT" .
fi

echo "Instale python3 ou node/npx para iniciar o servidor local." >&2
exit 1
