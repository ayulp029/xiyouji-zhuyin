#!/usr/bin/env python3
"""第 5 關（流沙河）占位美術：用 PIL 畫簡單色塊＋大字，檔名就是正式檔名，正式圖覆蓋同名檔即可。
用法：python3 tools-l5/make_placeholders.py   （只寫入 img/ 的第 5 關檔名；不讀 img/incoming）"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parent.parent; IMG = ROOT / 'img'
FONT = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
INK = (59, 42, 29)
def font(sz):
    for idx in (0, 1, 2):
        try: return ImageFont.truetype(FONT, sz, index=idx)
        except Exception: pass
    return ImageFont.load_default()
def center_text(d, box, t, sz, fill=INK):
    f = font(sz); l, tp, r, b = d.textbbox((0, 0), t, font=f); w, h = r - l, b - tp
    d.text(((box[0] + box[2] - w) / 2 - l, (box[1] + box[3] - h) / 2 - tp), t, font=f, fill=fill)
def tile(name, label, color, size=(512, 512), sz=150, sub=None):
    im = Image.new('RGBA', size, (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((16, 16, size[0] - 16, size[1] - 16), 64, fill=color, outline=INK, width=8)
    center_text(d, (0, 0, size[0], size[1] - (70 if sub else 0)), label, sz)
    if sub: center_text(d, (0, size[1] - 150, size[0], size[1] - 40), sub, 56)
    im.save(IMG / name)
SAND = (236, 207, 140)
def sand(face):  # 沙沙：沙色圓團＋臉，四種表情，寬度不同、高度同 512
    w = {'normal': 480, 'laugh': 500, 'cheeky': 490, 'tame': 470}[face]
    im = Image.new('RGBA', (w, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cx = w // 2
    d.ellipse((cx - 190, 120, cx + 190, 490), fill=SAND, outline=INK, width=8)
    d.polygon([(cx - 60, 130), (cx, 40), (cx + 60, 130)], fill=(244, 224, 170), outline=INK)
    if face in ('normal', 'tame'):
        for ex in (cx - 70, cx + 70):
            if face == 'tame': d.arc((ex - 26, 260, ex + 26, 310), 0, 180, fill=INK, width=8)
            else: d.ellipse((ex - 14, 250, ex + 14, 296), fill=INK)
    elif face == 'laugh':
        for ex in (cx - 70, cx + 70): d.arc((ex - 26, 250, ex + 26, 300), 180, 360, fill=INK, width=8)
    else:
        d.ellipse((cx - 84, 250, cx - 56, 296), fill=INK); d.arc((cx + 44, 250, cx + 96, 300), 180, 360, fill=INK, width=8)
    if face == 'laugh': d.pieslice((cx - 50, 320, cx + 50, 400), 0, 180, fill=(192, 57, 43), outline=INK, width=5)
    elif face == 'cheeky': d.arc((cx - 50, 320, cx + 50, 380), 20, 160, fill=INK, width=7); d.ellipse((cx + 8, 352, cx + 40, 392), fill=(255, 143, 163), outline=INK, width=4)
    else: d.arc((cx - 40, 320, cx + 40, 370), 20, 160, fill=INK, width=7)
    d.ellipse((cx - 150, 320, cx - 108, 346), fill=(255, 159, 178)); d.ellipse((cx + 108, 320, cx + 150, 346), fill=(255, 159, 178))
    im.save(IMG / f'sand-{face}.png')
def wujing():  # 沙悟淨：藍灰色小和尚＋扁擔（占位）
    im = Image.new('RGBA', (420, 512), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.line((30, 140, 390, 190), fill=(150, 100, 60), width=14)
    for x, y in ((40, 150), (380, 196)): d.line((x, y, x, y + 90), fill=INK, width=4); d.ellipse((x - 36, y + 80, x + 36, y + 150), fill=(205, 170, 110), outline=INK, width=6)
    d.rounded_rectangle((110, 250, 310, 480), 50, fill=(96, 140, 190), outline=INK, width=8)
    d.ellipse((130, 90, 290, 260), fill=(222, 190, 150), outline=INK, width=8)
    d.arc((165, 165, 195, 195), 180, 360, fill=INK, width=6); d.arc((225, 165, 255, 195), 180, 360, fill=INK, width=6)
    d.arc((180, 195, 240, 235), 20, 160, fill=INK, width=6)
    im.save(IMG / 'wujing.png')
def bg(name, top, mid, bot):  # 1080×1920 直向：上半河面（battle）或教學景
    im = Image.new('RGB', (1080, 1920)); d = ImageDraw.Draw(im)
    for y in range(1920):
        t = y / 1919; c = top if t < .1 else None
        if t < .58: a, b, k = top, mid, t / .58
        else: a, b, k = mid, bot, (t - .58) / .42
        d.line((0, y, 1080, y), fill=tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3)))
    for i in range(14):  # 河面波紋
        y = 260 + i * 70; d.arc((100 + (i % 3) * 300, y, 400 + (i % 3) * 300, y + 40), 200, 340, fill=(255, 255, 255), width=4)
    im.save(IMG / name, quality=88)
def main():
    for f in ('normal', 'laugh', 'cheeky', 'tame'): sand(f)
    wujing()
    bg('bg-liusha.jpg', (190, 225, 240), (150, 200, 225), (236, 214, 160))
    bg('bg-liusha-battle.jpg', (170, 215, 235), (120, 185, 220), (236, 214, 160))
    for fn, s, c in (('q', '氣球', (255, 150, 160)), ('x', '西瓜', (170, 225, 140)), ('zh', '蜘蛛', (200, 170, 230)), ('ch', '車子', (255, 205, 120))):
        tile(f'memory-{fn}.png', s, c, (400, 400), 110)
    for s, c in (('氣球', (255, 150, 160)), ('企鵝', (170, 200, 235)), ('西瓜', (170, 225, 140)), ('香蕉', (255, 232, 130)),
                 ('蜘蛛', (200, 170, 230)), ('竹子', (150, 215, 160)), ('車子', (255, 205, 120)), ('翅膀', (190, 225, 245))):
        tile(f'ex-{s}.png', s, c, sz=130)
    for s, sy, c in (('七', 'ㄑㄧ', (255, 170, 170)), ('西', 'ㄒㄧ', (170, 225, 140)), ('竹', 'ㄓㄨ', (150, 215, 160)), ('茶', 'ㄔㄚ', (255, 205, 120)), ('出', 'ㄔㄨ', (255, 205, 120))):
        tile(f'blend-{s}.png', s, c, sz=190, sub=sy)
    tile('stamp-level5.png', '流沙河', (240, 214, 150), sz=110)
    tile('sticker-level5.png', '小沙堡', (255, 226, 160), sz=110)
    (IMG / 'map').mkdir(exist_ok=True); tile('map/station-5.png', '沙', (240, 214, 150), sz=260)
if __name__ == '__main__': main()
