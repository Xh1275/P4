#!/data/data/com.termux/files/usr/bin/bash
set -eu
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "未检测到 Node.js。请先运行：pkg install nodejs-lts"
  exit 1
fi

NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "当前 Node.js 版本过低：$(node --version)；本项目要求 Node.js 18 或更高版本。"
  exit 1
fi

echo "WeChat Printer 正在启动……"
echo "请在 Android 浏览器访问：http://127.0.0.1:${PORT:-4173}"
echo "按 Ctrl+C 停止服务。"
exec node server.js
