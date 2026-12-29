#!/data/data/com.termux/files/usr/bin/bash
set -eu
cd "$(dirname "$0")"

echo "[1/2] 检查 JavaScript 语法……"
for file in ./*.js; do
  [ -f "$file" ] || continue
  node --check "$file"
done
echo "JavaScript 语法检查通过。"

echo "[2/2] 运行项目测试……"
for test_file in ./*.test.js; do
  [ -f "$test_file" ] || continue
  echo "--- $test_file"
  node "$test_file"
done
echo "全部检查通过。"
