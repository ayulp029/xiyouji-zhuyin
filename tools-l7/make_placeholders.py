#!/usr/bin/env python3
"""第 7 關（白虎嶺）占位美術：PIL 色塊＋大字，檔名就是正式檔名，正式圖覆蓋同名檔即可。
用法：python3 tools-l7/make_placeholders.py   （只寫入 img/ 的第 7 關檔名；不讀 img/incoming，不使用 style-samples）"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools-l5'))
from make_placeholders import IMG, INK, tile, bg
from PIL import Image, ImageDraw
FLUFF = (252, 252, 248)
def bian(face):  # 變變：圓圓白色棉球（占位，不畫骷髏），四表情，寬度不同、高度 512
    w = {'normal': 460, 'laugh': 480, 'cheeky': 470, 'tame': 450}[face]
    im = Image.new('RGBA', (w, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cx = w // 2
    for ang in range(0, 360, 30):  # 毛茸茸邊緣
        import math; x = cx + 185 * math.cos(math.radians(ang)); y = 300 + 185 * math.sin(math.radians(ang))
        d.ellipse((x - 42, y - 42, x + 42, y + 42), fill=FLUFF, outline=INK, width=5)
    d.ellipse((cx - 190, 110, cx + 190, 490), fill=FLUFF)
    for ex in (cx - 66, cx + 66):
        if face == 'tame': d.arc((ex - 24, 260, ex + 24, 310), 0, 180, fill=INK, width=8)
        elif face == 'laugh': d.arc((ex - 24, 255, ex + 24, 305), 180, 360, fill=INK, width=8)
        else: d.ellipse((ex - 13, 255, ex + 13, 301), fill=INK)
    if face == 'laugh': d.pieslice((cx - 46, 330, cx + 46, 410), 0, 180, fill=(192, 57, 43), outline=INK, width=5)
    elif face == 'cheeky': d.arc((cx - 46, 330, cx + 46, 390), 20, 160, fill=INK, width=7); d.ellipse((cx + 6, 360, cx + 38, 400), fill=(255, 143, 163), outline=INK, width=4)
    else: d.arc((cx - 38, 330, cx + 38, 380), 20, 160, fill=INK, width=7)
    d.ellipse((cx - 140, 330, cx - 100, 356), fill=(255, 190, 200)); d.ellipse((cx + 100, 330, cx + 140, 356), fill=(255, 190, 200))
    im.save(IMG / f'bian-{face}.png')
def main():
    for f in ('normal', 'laugh', 'cheeky', 'tame'): bian(f)
    bg('bg-baihuling.jpg', (214, 224, 236), (190, 206, 190), (160, 190, 150))
    bg('bg-baihuling-battle.jpg', (206, 218, 232), (186, 204, 186), (160, 190, 150))
    for fn, s, c in (('s', '傘', (255, 200, 150)), ('yu', '雨傘', (170, 200, 235)), ('e', '鵝', (250, 245, 235)), ('ye', '椰子', (210, 190, 150))):
        tile(f'memory-{fn}.png', s, c, (400, 400), 110)
    for s, c in (('傘', (255, 200, 150)), ('絲瓜', (190, 225, 150)), ('雨傘', (170, 200, 235)), ('魚', (150, 200, 235)),
                 ('鵝', (250, 245, 235)), ('蛾', (225, 210, 190)), ('椰子', (210, 190, 150)), ('葉子', (170, 220, 150))):
        tile(f'ex-{s}.png', s, c, sz=130)
    for s, sy, c in (('蘇', 'ㄙㄨ', (190, 225, 170)), ('撒', 'ㄙㄚ', (240, 214, 150)), ('哥', 'ㄍㄜ', (170, 200, 235)),
                     ('河', 'ㄏㄜ', (150, 200, 235)), ('女', 'ㄋㄩ', (255, 190, 200)), ('樂', 'ㄌㄜ', (230, 200, 240))):
        tile(f'blend-{s}.png', s, c, sz=190, sub=sy)
    tile('stamp-level7.png', '白虎嶺', (214, 224, 236), sz=110)
    tile('sticker-level7.png', '小花帽', (255, 205, 215), sz=110)
    (IMG / 'map').mkdir(exist_ok=True); tile('map/station-7.png', '變', (214, 224, 236), sz=260)
if __name__ == '__main__': main()
