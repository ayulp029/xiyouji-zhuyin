#!/usr/bin/env python3
"""第 9 關（火焰山）占位美術：PIL 色塊＋大字，檔名就是正式檔名，正式圖覆蓋同名檔即可。
**不畫真火**：背景只有紅橘色天空、紅褐色岩地與山影，熱度靠遊戲內 CSS 的紅光與熱氣波紋。既有 ex-盤子／房子／風箏 不覆蓋。
用法：python3 tools-l9/make_placeholders.py   （只寫入 img/ 的第 9 關檔名；不讀 img/incoming）"""
import sys, math
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools-l5'))
from make_placeholders import IMG, INK, tile
from PIL import Image, ImageDraw
SKIN = (255, 224, 190); HAIR = (70, 52, 60); DRESS = (62, 160, 150)
def shan(face):  # 扇扇：溫柔的大姐姐／媽媽，髮髻＋青綠長裙，四表情，寬度不同、高度 512
    w = {'normal': 420, 'laugh': 440, 'cheeky': 430, 'tame': 420}[face]
    im = Image.new('RGBA', (w, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cx = w // 2
    d.polygon([(cx - 70, 300), (cx + 70, 300), (cx + 150, 505), (cx - 150, 505)], fill=DRESS, outline=INK)
    d.line([(cx - 70, 300), (cx - 150, 505), (cx + 150, 505), (cx + 70, 300)], fill=INK, width=6)
    d.ellipse((cx - 36, 20, cx + 36, 92), fill=HAIR, outline=INK, width=5)            # 髮髻
    d.ellipse((cx - 105, 70, cx + 105, 300), fill=HAIR, outline=INK, width=6)         # 頭髮
    d.ellipse((cx - 85, 110, cx + 85, 295), fill=SKIN, outline=INK, width=5)          # 臉
    for ex in (cx - 38, cx + 38):
        if face == 'tame': d.arc((ex - 16, 190, ex + 16, 222), 0, 180, fill=INK, width=6)
        elif face == 'laugh': d.arc((ex - 16, 186, ex + 16, 218), 180, 360, fill=INK, width=6)
        else: d.ellipse((ex - 8, 188, ex + 8, 218), fill=INK)
    if face == 'laugh': d.pieslice((cx - 26, 235, cx + 26, 275), 0, 180, fill=(192, 57, 43), outline=INK, width=4)
    elif face == 'cheeky': d.arc((cx - 22, 242, cx + 22, 272), 200, 340, fill=INK, width=5)
    else: d.arc((cx - 24, 232, cx + 24, 266), 20, 160, fill=INK, width=5)
    d.ellipse((cx - 70, 232, cx - 44, 250), fill=(255, 170, 170)); d.ellipse((cx + 44, 232, cx + 70, 250), fill=(255, 170, 170))
    im.save(IMG / f'shan-{face}.png')
def fan():  # 大扇子（芭蕉扇）：綠色大葉形＋木柄，透底
    im = Image.new('RGBA', (384, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.line((192, 300, 192, 500), fill=(150, 100, 60), width=16)
    d.ellipse((30, 20, 354, 330), fill=(120, 190, 100), outline=INK, width=8)
    for a in range(-60, 61, 30):
        d.line((192, 300, 192 + 150 * math.sin(math.radians(a)), 300 - 250 * math.cos(math.radians(a))), fill=(70, 140, 70), width=5)
    im.save(IMG / 'fan.png')
def sticker_fan():
    im = Image.new('RGBA', (512, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((16, 16, 496, 496), 64, fill=(214, 240, 255), outline=INK, width=8)
    d.line((256, 330, 256, 460), fill=(150, 100, 60), width=18)
    d.ellipse((110, 60, 402, 360), fill=(120, 190, 100), outline=INK, width=8)
    for a in range(-60, 61, 30):
        d.line((256, 340, 256 + 140 * math.sin(math.radians(a)), 340 - 240 * math.cos(math.radians(a))), fill=(70, 140, 70), width=5)
    im.save(IMG / 'sticker-fan.png')
def bg(name, top, mid, ground):  # 1080×1920：紅橘天空→山影→紅褐岩地（battle 只露出上 55%）；沒有火焰
    im = Image.new('RGB', (1080, 1920)); d = ImageDraw.Draw(im)
    for y in range(1920):
        t = y / 1919
        if t < .2: a, b, k = top, mid, t / .2
        else: a, b, k = mid, ground, min(1, (t - .2) / .12)
        d.line((0, y, 1080, y), fill=tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3)))
    d.polygon([(0, 330), (170, 170), (330, 300), (520, 120), (700, 290), (880, 180), (1080, 320), (1080, 420), (0, 420)], fill=(132, 66, 52))
    d.polygon([(0, 420), (260, 300), (480, 400), (760, 280), (1080, 410), (1080, 520), (0, 520)], fill=(160, 84, 62))
    for x, y, r in ((170, 760, 60), (880, 700, 50), (120, 1000, 46), (940, 960, 66)): d.ellipse((x - r, y - r // 2, x + r, y + r // 2), fill=(150, 76, 58))
    im.save(IMG / name, quality=88)
def main():
    for f in ('normal', 'laugh', 'cheeky', 'tame'): shan(f)
    fan(); sticker_fan()
    bg('bg-huoyan.jpg', (255, 208, 160), (240, 150, 110), (190, 100, 74))
    bg('bg-huoyan-battle.jpg', (255, 200, 150), (238, 140, 100), (186, 96, 72))
    for fn, s, c in (('an', '安全帽', (255, 214, 120)), ('en', '門', (214, 176, 130)), ('ang', '糖果', (255, 190, 210)), ('eng', '燈', (255, 240, 160))):
        tile(f'memory-{fn}.png', s, c, (400, 400), 110 if len(s) < 3 else 90)
    for s, c in (('安全帽', (255, 214, 120)), ('門', (214, 176, 130)), ('枕頭', (200, 215, 245)), ('糖果', (255, 190, 210)), ('燈', (255, 240, 160))):
        tile(f'ex-{s}.png', s, c, sz=130 if len(s) < 3 else 105)
    for s, sy, c in (('門', 'ㄇㄣ', (214, 176, 130)), ('糖', 'ㄊㄤ', (255, 190, 210)), ('燈', 'ㄉㄥ', (255, 240, 160)),
                     ('盤', 'ㄆㄢ', (230, 230, 240)), ('山', 'ㄕㄢ', (190, 170, 150)), ('風', 'ㄈㄥ', (190, 230, 250))):
        tile(f'blend-{s}.png', s, c, sz=190, sub=sy)
    tile('stamp-level9.png', '火焰山', (255, 208, 160), sz=100); tile('sticker-level9.png', '小涼風', (190, 230, 250), sz=100)
    (IMG / 'map').mkdir(exist_ok=True); tile('map/station-9.png', '火焰', (255, 190, 140), sz=150)
if __name__ == '__main__': main()
