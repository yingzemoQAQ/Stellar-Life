#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

# 定位 Node.js：PATH → 常见安装位置 → 用户目录下的便携版
NODE=""
if command -v node >/dev/null 2>&1; then
  NODE="$(command -v node)"
else
  for c in "/c/Program Files/nodejs/node.exe" "$HOME/.local"/node-v*-win-x64/node.exe; do
    if [ -x "$c" ]; then NODE="$c"; break; fi
  done
fi
if [ -n "$NODE" ]; then
  export PATH="$(dirname "$NODE"):$PATH"
fi

if [ ! -f dist/stellar.js ]; then
  if [ -z "$NODE" ]; then
    echo "[STELLAR] 缺少构建产物 dist/stellar.js，且未找到 Node.js。" >&2
    echo "[STELLAR] 请安装 Node.js 18 或更高版本：https://nodejs.org/" >&2
    exit 1
  fi
  echo "[STELLAR] 未找到构建产物，正在安装依赖并构建..."
  npm install
  npm run build
fi

PORT="${1:-5173}"
if [ -z "$NODE" ]; then
  echo "[STELLAR] 未找到 Node.js，直接打开本地页面（无需服务器）。"
  if command -v xdg-open >/dev/null 2>&1; then xdg-open index.html; elif command -v open >/dev/null 2>&1; then open index.html; else echo "请手动打开 index.html"; fi
  exit 0
fi

echo "[STELLAR] 正在启动本地服务 http://127.0.0.1:${PORT}/ ，浏览器将自动打开。"
node tools/serve.mjs "$PORT" --open
