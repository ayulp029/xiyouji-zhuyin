#!/usr/bin/env bash
# 依序跑全部 e2e 測試（不要並行，會互相拖慢造成逾時）。每支測試自己用 port 0（系統自動挑沒被占用的 port）起本機伺服器。
# 用法：tests/run-all.sh [名稱...]   例：tests/run-all.sh level2 map-v4    （不給名稱＝全部）
# 環境變數：SHOT_DIR（截圖目錄，預設 /tmp/xiyouji-tests）、PLAYWRIGHT_MODULE（playwright 路徑）
cd "$(dirname "$0")/.."
export SHOT_DIR="${SHOT_DIR:-/tmp/xiyouji-tests}"; mkdir -p "$SHOT_DIR"
ALL="e level2 level3 level4 level5 level6 level7 level8 level9 level10 cave map-v4"
NAMES="${*:-$ALL}"; pass=0; fail=0; rows=""
for n in $NAMES; do
  f="tests/e2e-$n.mjs"; [ "$n" = e ] && f="tests/e2e.mjs"
  s=$(date +%s); SHOT_DIR="$SHOT_DIR/$n" timeout 900 node "$f" > "$SHOT_DIR/$n.log" 2>&1; rc=$?; t=$(( $(date +%s)-s ))
  if [ $rc -eq 0 ]; then r=PASS; pass=$((pass+1)); else r=FAIL; fail=$((fail+1)); fi
  echo "$r  $n  (${t}s, exit $rc)  log: $SHOT_DIR/$n.log"; rows="$rows$r $n ${t}s\n"
done
echo "== PASS $pass / FAIL $fail =="; printf "$rows" > "$SHOT_DIR/summary.txt"
[ $fail -eq 0 ]
