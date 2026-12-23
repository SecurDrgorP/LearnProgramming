#!/bin/sh
# Opens the course in your browser, on Linux or macOS: sh start.sh
cd "$(dirname "$0")" || exit 1
if command -v xdg-open >/dev/null 2>&1; then xdg-open index.html
elif command -v open >/dev/null 2>&1; then open index.html
else echo "Open this file in your browser: $(pwd)/index.html"; fi
