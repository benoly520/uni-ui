#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
PORT=5181

trap 'printf "启动 H5 playground 失败（第 %s 行）。请检查上方错误信息。\n" "$LINENO" >&2' ERR

for command in pnpm lsof; do
  if ! command -v "$command" >/dev/null 2>&1; then
    printf '缺少必要命令：%s，请先安装。\n' "$command" >&2
    exit 1
  fi
done

# 仅停止监听目标 TCP 端口的进程，不影响连接该端口的客户端。
pids="$(lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN || true)"
if [[ -n "$pids" ]]; then
  mapfile -t processes <<< "$pids"
  printf '端口 %s 已被占用，正在停止进程：%s\n' "$PORT" "${processes[*]}"
  kill -TERM "${processes[@]}"

  for ((attempt = 0; attempt < 30; attempt++)); do
    if ! lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
      break
    fi
    sleep 0.1
  done

  pids="$(lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN || true)"
  if [[ -n "$pids" ]]; then
    mapfile -t processes <<< "$pids"
    printf '端口仍被占用，强制停止进程：%s\n' "${processes[*]}"
    kill -KILL "${processes[@]}"
    sleep 0.2
  fi
fi

cd -- "$ROOT_DIR/h5/playground"
printf '启动 H5 playground：http://localhost:%s/\n' "$PORT"
pnpm dev --port "$PORT" --strictPort
