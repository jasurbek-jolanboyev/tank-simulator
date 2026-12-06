#!/usr/bin/env bash
set -e

# Freebuff T-14 Armata simulator — one-command launcher
cd "$(dirname "$0")"

# Install dependencies if needed
if [ ! -d node_modules ]; then
  if command -v bun >/dev/null 2>&1; then
    bun install
  else
    npm install
  fi
fi

PORT="${PORT:-5173}"

# Build for production (Render / onrender.com)
if [ "${NODE_ENV}" = "production" ]; then
  if command -v bun >/dev/null 2>&1; then
    bun run build
    bun run preview --host 0.0.0.0 --port "${PORT}"
  else
    npm run build
    npm run preview -- --host 0.0.0.0 --port "${PORT}"
  fi
else
  # Local dev
  if command -v bun >/dev/null 2>&1; then
    bun run dev -- --host 127.0.0.1 --port "${PORT}"
  else
    npm run dev -- --host 127.0.0.1 --port "${PORT}"
  fi
fi
