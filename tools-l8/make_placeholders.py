#!/usr/bin/env python3
"""第 8 關（號山）占位美術：PIL 色塊＋大字，檔名就是正式檔名，正式圖覆蓋同名檔即可。
火花是「閃亮亮的假火」：金黃星形亮片，不畫真火、不畫燒傷。既有 ex-貓咪.png 不覆蓋。
用法：python3 tools-l8/make_placeholders.py   （只寫入 img/ 的第 8 關檔名；不讀 img/incoming，不使用 style-samples）"""
import sys, math
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools-l5'))
from make_placeholders import IMG, INK, tile, bg
from PIL import Image, ImageDraw
GOLD = (255, 214, 79); SKIN = (255, 224, 190)
def star(d, cx, cy, r, fill, outline=INK, w=5):
    pts = [(cx + (r if i % 2 == 0 else r * .45) * math.sin(math.radians(i * 36)), cy - (r if i % 2 == 0 else r * .45) * math.cos(math.radians(i * 36))) for i in range(10)]
    d.polygon(pts, fill=fill, outline=outline, width=w)
def huo(face):  # 火火：小男孩，頭頂金黃星形亮片頭髮（不是火焰），四表情，寬度不同、高度 512
    w = {'normal': 440, 'laugh': 460, 'cheeky': 450, 'tame': 430}[face]
    im = Image.new('RGBA', (w, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cx = w // 2
    d.rounded_rectangle((cx - 90, 330, cx + 90, 500), 40, fill=(231, 111, 81), outline=INK, width=6)
    d.ellipse((cx - 140, 120, cx + 140, 380), fill=SKIN, outline=INK, width=6)
    for dx, dy, r in ((-90, 100, 46), (0, 70, 56), (90, 100, 46), (-45, 60, 34), (45, 60, 34)): star(d, cx + dx, dy + 30, r, GOLD)
    for ex in (cx - 55, cx + 55):
        if face == 'tame': d.arc((ex - 20, 230, ex + 20, 270), 0, 180, fill=INK, width=7)
        elif face == 'laugh': d.arc((ex - 20, 225, ex + 20, 265), 180, 360, fill=INK, width=7)
        else: d.ellipse((ex - 11, 225, ex + 11, 265), fill=INK)
    if face == 'laugh': d.pieslice((cx - 36, 290, cx + 36, 350), 0, 180, fill=(192, 57, 43), outline=INK, width=5)
    elif face == 'cheeky': d.arc((cx - 30, 300, cx + 30, 340), 200, 340, fill=INK, width=6)  # 嘟嘴
    else: d.arc((cx - 30, 290, cx + 30, 330), 20, 160, fill=INK, width=6)
    d.ellipse((cx - 110, 285, cx - 76, 308), fill=(255, 170, 170)); d.ellipse((cx + 76, 285, cx + 110, 308), fill=(255, 170, 170))
    im.save(IMG / f'huo-{face}.png')
def prop(name, drawer, size=(256, 256)):
    im = Image.new('RGBA', size, (0, 0, 0, 0)); drawer(ImageDraw.Draw(im), *size); im.save(IMG / name)
def spark(d, w, h): star(d, w // 2, h // 2, 100, GOLD, w=6); star(d, w // 2, h // 2, 45, (255, 250, 200), outline=(255, 250, 200), w=1)
def bucket(d, w, h):
    d.polygon([(50, 90), (206, 90), (180, 230), (76, 230)], fill=(120, 170, 220), outline=INK); d.arc((60, 20, 196, 170), 200, 340, fill=INK, width=8)
    d.polygon([(50, 90), (206, 90), (180, 230), (76, 230)], outline=INK, width=6)
def sparkler(d, w, h):
    d.rectangle((w // 2 - 4, 80, w // 2 + 4, h - 10), fill=(150, 150, 160), outline=INK, width=3); star(d, w // 2, 60, 52, GOLD, w=5)
def lamp(d, w, h):
    d.ellipse((60, 40, 196, 176), fill=(255, 240, 160), outline=INK, width=6); d.rectangle((96, 172, 160, 220), fill=(190, 190, 200), outline=INK, width=5)
def main():
    for f in ('normal', 'laugh', 'cheeky', 'tame'): huo(f)
    prop('spark.png', spark); prop('bucket.png', bucket); prop('sparkler.png', sparkler, (128, 256)); prop('lamp.png', lamp)
    bg('bg-haoshan.jpg', (253, 232, 190), (240, 204, 150), (170, 190, 140))
    bg('bg-haoshan-battle.jpg', (250, 226, 180), (236, 200, 150), (170, 190, 140))
    for fn, s, c in (('ai', '愛心', (255, 190, 200)), ('ei', '杯子', (170, 210, 240)), ('ao', '桃子', (255, 205, 180)), ('ou', '玩偶', (230, 200, 160))):
        tile(f'memory-{fn}.png', s, c, (400, 400), 110)
    for s, c in (('愛心', (255, 190, 200)), ('海', (150, 200, 235)), ('杯子', (170, 210, 240)), ('黑', (200, 200, 205)),
                 ('桃子', (255, 205, 180)), ('玩偶', (230, 200, 160)), ('豆子', (200, 225, 160))):
        tile(f'ex-{s}.png', s, c, sz=130)
    for s, sy, c in (('杯', 'ㄅㄟ', (170, 210, 240)), ('桃', 'ㄊㄠ', (255, 205, 180)), ('貓', 'ㄇㄠ', (240, 214, 150)),
                     ('豆', 'ㄉㄡ', (200, 225, 160)), ('來', 'ㄌㄞ', (230, 200, 240)), ('黑', 'ㄏㄟ', (200, 200, 205))):
        tile(f'blend-{s}.png', s, c, sz=190, sub=sy)
    tile('stamp-level8.png', '號山', (253, 232, 190), sz=110); tile('sticker-level8.png', '小火花', (255, 224, 140), sz=100)
    tile('sticker-bucket.png', '小水桶', (170, 210, 240), sz=100)
    (IMG / 'map').mkdir(exist_ok=True); tile('map/station-8.png', '號', (253, 232, 190), sz=260)
if __name__ == '__main__': main()
