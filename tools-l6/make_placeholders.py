#!/usr/bin/env python3
"""第 6 關（五莊觀）占位美術：PIL 色塊＋大字，檔名就是正式檔名，正式圖覆蓋同名檔即可。
用法：python3 tools-l6/make_placeholders.py   （只寫入 img/ 的第 6 關檔名；不讀 img/incoming，不使用 style-samples）"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools-l5'))
from make_placeholders import IMG, INK, tile, bg  # 重用第 5 關的畫法
from PIL import Image, ImageDraw
FRUIT = (247, 224, 138)
def sansan(face):  # 參參：淡黃色人參果小娃（占位），四表情，寬度不同、高度 512
    w = {'normal': 440, 'laugh': 460, 'cheeky': 450, 'tame': 430}[face]
    im = Image.new('RGBA', (w, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cx = w // 2
    d.ellipse((cx - 170, 110, cx + 170, 500), fill=FRUIT, outline=INK, width=8)
    d.ellipse((cx - 40, 40, cx + 40, 130), fill=(95, 176, 74), outline=INK, width=6)
    for ex in (cx - 62, cx + 62):
        if face == 'tame': d.arc((ex - 24, 250, ex + 24, 300), 0, 180, fill=INK, width=8)
        elif face == 'laugh': d.arc((ex - 24, 245, ex + 24, 295), 180, 360, fill=INK, width=8)
        else: d.ellipse((ex - 13, 245, ex + 13, 291), fill=INK)
    if face == 'laugh': d.pieslice((cx - 46, 320, cx + 46, 400), 0, 180, fill=(192, 57, 43), outline=INK, width=5)
    elif face == 'cheeky': d.arc((cx - 46, 320, cx + 46, 380), 20, 160, fill=INK, width=7); d.ellipse((cx + 6, 350, cx + 38, 390), fill=(255, 143, 163), outline=INK, width=4)
    else: d.arc((cx - 38, 320, cx + 38, 370), 20, 160, fill=INK, width=7)
    d.ellipse((cx - 140, 320, cx - 100, 346), fill=(255, 159, 178)); d.ellipse((cx + 100, 320, cx + 140, 346), fill=(255, 159, 178))
    im.save(IMG / f'sansan-{face}.png')
def main():
    for f in ('normal', 'laugh', 'cheeky', 'tame'): sansan(f)
    bg('bg-wuzhuang.jpg', (200, 232, 170), (170, 215, 140), (150, 200, 120))
    bg('bg-wuzhuang-battle.jpg', (190, 228, 160), (165, 210, 135), (150, 200, 120))
    for fn, s, c in (('sh', '獅子', (255, 205, 120)), ('r', '熱狗', (255, 160, 130)), ('z', '嘴巴', (255, 170, 190)), ('c', '草莓', (255, 140, 150))):
        tile(f'memory-{fn}.png', s, c, (400, 400), 110)
    for s, c in (('獅子', (255, 205, 120)), ('手套', (170, 200, 235)), ('熱狗', (255, 160, 130)), ('肉圓', (240, 214, 170)),
                 ('嘴巴', (255, 170, 190)), ('棕熊', (205, 160, 110)), ('草莓', (255, 140, 150)), ('刺蝟', (190, 170, 150))):
        tile(f'ex-{s}.png', s, c, sz=130)
    for s, sy, c in (('書', 'ㄕㄨ', (170, 200, 235)), ('沙', 'ㄕㄚ', (240, 214, 150)), ('乳', 'ㄖㄨ', (250, 245, 235)),
                     ('擦', 'ㄘㄚ', (200, 230, 200)), ('醋', 'ㄘㄨ', (230, 190, 130)), ('雜', 'ㄗㄚ', (210, 190, 230))):
        tile(f'blend-{s}.png', s, c, sz=190, sub=sy)
    tile('stamp-level6.png', '五莊觀', (190, 228, 150), sz=110)
    tile('sticker-level6.png', '人參果', (247, 224, 138), sz=110)
    (IMG / 'map').mkdir(exist_ok=True); tile('map/station-6.png', '參', (190, 228, 150), sz=260)
if __name__ == '__main__': main()
