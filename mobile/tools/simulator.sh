#!/bin/bash
# 使い方: simulator.sh <App.app> <出力フォルダ>。selftest.js の合図を見ながら画面を撮り、全部合格なら0で終わる
set -u
APP="$1"; OUT="$2"; mkdir -p "$OUT"
ID=$(/usr/libexec/PlistBuddy -c 'Print CFBundleIdentifier' "$APP/Info.plist")
# いちばん新しいiOSの、標準サイズのiPhoneを1台選ぶ
DEV=$(xcrun simctl list devices available -j | python3 -c '
import json,sys,re
d=json.load(sys.stdin)["devices"]; c=[]
for rt,ds in d.items():
    m=re.search(r"iOS-(\d+)-(\d+)",rt)
    if m:
        for x in ds:
            n=re.fullmatch(r"iPhone (\d+)",x["name"])
            if n: c.append((int(m[1]),int(m[2]),int(n[1]),x["udid"],x["name"]))
c.sort(); print(c[-1][3]); print(c[-1][4],"iOS",c[-1][0],c[-1][1],file=sys.stderr)')
xcrun simctl boot "$DEV"; xcrun simctl bootstatus "$DEV" -b > /dev/null
xcrun simctl status_bar "$DEV" override --time 9:41 --batteryState charged --batteryLevel 100 2>/dev/null
xcrun simctl install "$DEV" "$APP" || exit 1
LOG="$OUT/log.txt"; : > "$LOG"
xcrun simctl launch --console-pty --terminate-running-process "$DEV" "$ID" > "$LOG" 2>&1 &
PID=$!
done_=""; n=0
for _ in $(seq 1 500); do
  s=$(grep -a -o 'SELFTEST-SHOT [^"[:space:]]*' "$LOG" | sed -n "$((n+1))p" | cut -d' ' -f2)
  if [ -n "$s" ]; then xcrun simctl io "$DEV" screenshot "$OUT/$s.png" > /dev/null 2>&1; n=$((n+1)); continue; fi
  if grep -a -q 'SELFTEST-END' "$LOG"; then done_=1; break; fi
  sleep 0.5
done
[ -z "$done_" ] && xcrun simctl io "$DEV" screenshot "$OUT/99_止まった画面.png"
kill "$PID" 2>/dev/null
grep -a -E 'SELFTEST-(STEP|RESULT|END)' "$LOG"
grep -a -q 'SELFTEST-END PASS' "$LOG"
