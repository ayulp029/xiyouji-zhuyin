#!/usr/bin/env python3
"""第 4 關（高老莊）占位圖卡：例詞 8、拼音 6（圓角色塊＋大字）。沿用 tools-l3 的 card()，檔名即正式檔名，正式圖覆蓋即可。
用法：python3 tools-l4/make_placeholders.py   （需要 playwright 的 chromium）"""
import re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools-l3'))
import make_placeholders as m3

jobs = []
for i, w in enumerate(['狗狗', '鴿子', '恐龍', '褲子', '蝴蝶', '火車', '雞蛋', '橘子']):
    jobs.append((f'ex-{w}.png', m3.card(w, m3.PASTEL[i // 2])))
for ch in '呼鼓雞卡哈哭':
    jobs.append((f'blend-{ch}.png', m3.card(ch, m3.PASTEL[ord(ch) % 4])))
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, s in jobs:
        w, h = [int(v) for v in re.search(r'viewBox="0 0 (\d+) (\d+)"', s).groups()]
        pg = b.new_page(viewport={'width': w, 'height': h})
        pg.set_content(f'<html><body style="margin:0;background:transparent">{s}</body></html>')
        pg.screenshot(path=str(m3.IMG / name), omit_background=True); pg.close(); print('✓', name)
    b.close()
