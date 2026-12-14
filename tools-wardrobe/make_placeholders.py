# 衣櫃暫代美術：python3 tools-wardrobe/make_placeholders.py（輸出 img/wardrobe/*.png，檔名即正式檔名，毛毛的圖同名覆蓋即可）
import os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
import colorsys, math
ROOT=os.path.join(os.path.dirname(__file__),'..'); OUT=os.path.join(ROOT,'img','wardrobe'); os.makedirs(OUT,exist_ok=True)
S=3  # 超取樣
def canvas(w,h): return Image.new('RGBA',(w*S,h*S),(0,0,0,0))
def save(im,name,w,h): im.resize((w,h),Image.LANCZOS).save(os.path.join(OUT,name))
GOLD=(255,200,40,255); DK=(150,90,20,255); RED=(205,55,45,255)

# 戰袍：wukong-stand 的黃色上衣＋袖口 → 藍紫色（暫代；其他姿勢先退回預設圖）
im=Image.open(os.path.join(ROOT,'img','wukong-stand.png')).convert('RGBA'); a=np.array(im).astype(float)/255
h,s,v=np.zeros(a.shape[:2]),np.zeros(a.shape[:2]),np.zeros(a.shape[:2])
import matplotlib.colors as mc
hsv=mc.rgb_to_hsv(a[...,:3]); H=hsv[...,0]*360
yy=np.arange(a.shape[0])[:,None]/a.shape[0]
mask=(H>38)&(H<62)&(hsv[...,1]>.45)&(yy>.3)&(yy<.62)
hsv[...,0]=np.where(mask,(255/360),hsv[...,0]); hsv[...,1]=np.where(mask,np.minimum(1,hsv[...,1]*.9),hsv[...,1])
a[...,:3]=mc.hsv_to_rgb(hsv); Image.fromarray((a*255).astype('uint8'),'RGBA').save(os.path.join(OUT,'outfit-robe-stand.png'))

# 帽子：紅色小圓帽＋金邊＋金色小珠（400x260，底邊在下方）
c=canvas(400,260); d=ImageDraw.Draw(c)
d.pieslice((20*S,30*S,380*S,420*S),180,360,fill=RED,outline=DK,width=6*S)
d.rounded_rectangle((12*S,170*S,388*S,226*S),radius=26*S,fill=GOLD,outline=DK,width=6*S)
d.ellipse((176*S,6*S,224*S,54*S),fill=GOLD,outline=DK,width=5*S)
save(c,'hat.png',400,260)

# 筋斗雲：軟軟的白黃色雲（600x300，不畫火）
c=canvas(600,300); d=ImageDraw.Draw(c)
for x,y,r in [(130,190,80),(230,140,100),(350,130,105),(460,175,85),(300,210,95)]:
    d.ellipse(((x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S),fill=(255,248,225,255),outline=(240,196,90,255),width=6*S)
for x,y,r in [(130,190,80),(230,140,100),(350,130,105),(460,175,85),(300,210,95)]:
    d.ellipse(((x-r+5)*S,(y-r+5)*S,(x+r-5)*S,(y+r-5)*S),fill=(255,248,225,255))
d.ellipse((60*S,205*S,540*S,285*S),fill=(255,248,225,255))
save(c,'cloud.png',600,300)

# 小蒲扇：綠色扇面＋木柄（300x400）
c=canvas(300,400); d=ImageDraw.Draw(c)
d.rounded_rectangle((138*S,230*S,162*S,395*S),radius=10*S,fill=(170,110,50,255),outline=DK,width=4*S)
d.ellipse((30*S,10*S,270*S,250*S),fill=(120,200,90,255),outline=(50,120,50,255),width=7*S)
for k in range(-2,3):
    x=150+k*38; d.line((150*S,235*S,x*S,40*S),fill=(70,150,60,255),width=4*S)
save(c,'fan.png',300,400)

# 金鈴：金色鈴鐺＋紅繩（200x240）
c=canvas(200,240); d=ImageDraw.Draw(c)
d.arc((60*S,0*S,140*S,70*S),180,360,fill=RED,width=8*S)
d.pieslice((30*S,60*S,170*S,220*S),180,360,fill=GOLD,outline=DK,width=6*S)
d.rectangle((30*S,140*S,170*S,185*S),fill=GOLD,outline=DK,width=6*S)
d.rectangle((34*S,140*S,166*S,150*S),fill=GOLD)
d.ellipse((85*S,178*S,115*S,208*S),fill=(255,230,120,255),outline=DK,width=4*S)
save(c,'bell.png',200,240)

# 閃亮金箍棒：星光環繞（500x600，淡淡的星星和亮點，不遮住悟空）
c=canvas(500,600); d=ImageDraw.Draw(c)
def star(cx,cy,r,col):
    pts=[]
    for i in range(8):
        rr=r if i%2==0 else r*.38; ang=math.pi/4*i-math.pi/2; pts.append(((cx+rr*math.cos(ang))*S,(cy+rr*math.sin(ang))*S))
    d.polygon(pts,fill=col)
for cx,cy,r in [(40,90,34),(460,120,28),(20,330,24),(480,380,36),(70,540,30),(430,570,24),(250,30,26),(120,230,18),(400,250,16)]:
    star(cx,cy,r,(255,226,80,235))
for cx,cy in [(80,160),(430,200),(45,430),(455,500),(210,570),(300,50)]:
    d.ellipse(((cx-6)*S,(cy-6)*S,(cx+6)*S,(cy+6)*S),fill=(255,255,255,235))
save(c,'glow.png',500,600)
print('ok')
