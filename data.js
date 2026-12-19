// 第 1 關資料：之後新增關卡只要照這個格式加一組
const AUDIO_FILES = ["ㄧ","ㄨ","ㄅ","ㄇ","花果山","點一點發亮的花果山","點一點，我們一起來學注音","想再學一次，還是去打妖怪？","你看，小石猴在做什麼呀？","小石猴拿木頭，鼻子好癢。","小石猴","木頭","鼻子","找一找，木頭在哪裡？","鼻子在哪裡？","木頭的木","鼻子的鼻","點一點每個符號，聽它的聲音","一","烏鴉","包包","門","ㄅ有一個小勾勾，ㄇ是一扇門。","哪個是門？","再看看，門有兩根柱子喔","把兩張卡拖在一起，或是先點左邊，再點右邊","再點右邊這一張","木","鼻","米","ㄅㄅㄅ，鼻子癢","ㄇㄇㄇ，米飯香","ㄧㄧㄧ，一二三","ㄨㄨㄨ，烏鴉唱","教學完成了，你好棒！","要繼續去打妖怪，還是下次再來？","嘿嘿！想離開花果山？先陪我玩注音遊戲！","哪一個是","差一點點！再聽一次","烏龜","媽媽","是什麼開頭的音？","哪一個是門的","拼起來是什麼？","要怎麼拼？","好棒！","答對了！","你好厲害！","分身們，出來吧！","哇，好多個悟空！我被包圍了啦，哈哈，我也要當乖猴子！","看我的金箍棒！","花果山過關！","ㄚ","ㄛ","ㄆ","ㄈ","五指山","點一點發亮的五指山","你看，悟空怎麼了呀？","佛祖壓住悟空，悟空想吃葡萄。","悟空","大山","葡萄","找一找，佛祖在哪裡？","葡萄在哪裡？","佛祖","佛祖的佛","葡萄的葡","阿公","摩托車","盤子","飛機","ㄅ只有一個小勾勾，ㄆ下面有兩隻交叉的腳。","哪個是爬的ㄆ？","再看看，ㄆ有交叉的腳喔","爬","ㄚㄚㄚ，阿公笑哈哈","ㄛㄛㄛ，公雞喔喔叫","ㄆㄆㄆ，葡萄一串串","ㄈㄈㄈ，飛機飛高高","髮","佛","婆","八","媽","螃蟹","房子","哪一個是飛機的","我是五指山的岩岩！悟空想出來？先陪我玩注音遊戲！","哇，好多個悟空！山都搖起來了！好啦好啦，我認輸了！","悟空，師父來救你了。","我把山上的符咒揭開。","師父！我出來了！","五指山過關！","看！發光的那個就是答案喔","ㄉ","ㄊ","ㄋ","ㄌ","ㄍ","ㄎ","ㄏ","ㄐ","ㄑ","ㄒ","ㄓ","ㄔ","ㄕ","ㄖ","ㄗ","ㄘ","ㄙ","ㄩ","ㄜ","ㄝ","ㄞ","ㄟ","ㄠ","ㄡ","ㄢ","ㄣ","ㄤ","ㄥ","ㄦ","爸爸","大象","兔子","牛奶","老虎","狗狗","恐龍","蝴蝶","雞蛋","氣球","西瓜","蜘蛛","車子","獅子","熱狗","嘴巴","草莓","傘","衣服","雨傘","喔喔叫","蘑菇","鵝","椰子","愛心","杯子","桃子","玩偶","安全帽","糖果","燈","耳朵","這一關，你陪唐僧去救悟空。","師父好棒！","哎呀，你爬好快！","我看到符咒了！","到山頂了！"];
// 第 3 關新增台詞（沒有 mp3 的會退回裝置語音，見 design/level3-voice-list.md）
AUDIO_FILES.push(...["哎呀，你爬好快！","我看到符咒了！","這一關，你和悟空一起過河。","你看，小龍在做什麼呀？","小龍愛玩水，大象和老虎來看。","小龍","找一找，大象在哪裡？","老虎在哪裡？","大象的大","老虎的老","哪一個是大象的","哪一個是老虎的","大","兔","梨","拿","泥","路","ㄉㄉㄉ，大象鼻子長","ㄊㄊㄊ，兔子跳跳跳","ㄋㄋㄋ，牛奶白又白","ㄌㄌㄌ，老虎吼吼吼","嘻嘻，我是鷹愁澗的水水！想過河？先陪我玩注音遊戲！","踩荷葉，跳過去！","嘻，我的水花好玩吧！","快到小島了！","到小島了！","哇，好多個悟空！水花都停了！好啦好啦，我認輸了！","對不起，我來載你們。","白龍馬，謝謝你。","鷹愁澗過關！","阿姨","風箏"]);
// 第 4 關新增台詞（全部沒有 mp3，退回裝置語音，見 design/level4-voice-list.md）
AUDIO_FILES.push(...["高老莊","點一點發亮的高老莊","這一關，你和悟空一起追呼嚕嚕。","你看，呼嚕嚕在做什麼呀？","呼嚕嚕愛睡覺，狗狗叫他快來看。","呼嚕嚕","菜園","找一找，狗狗在哪裡？","呼嚕嚕在哪裡？","狗狗的狗","呼嚕嚕的呼","哪一個是狗狗的","哪一個是蝴蝶的","呼","鼓","雞","卡","哈","哭","鴿子","褲子","火車","橘子","ㄍㄍㄍ，狗狗汪汪汪","ㄎㄎㄎ，恐龍大聲吼","ㄏㄏㄏ，蝴蝶飛呀飛","ㄐㄐㄐ，雞蛋圓又圓","呼——別吵我睡覺！","別跑，我們玩注音！","別跑！","快追上了！","我看到他的尾巴了！","追到了！","呼嚕嚕，等一下！","呼嚕嚕跑不動了！好啦，有包子我就去。","我是八戒，包子要給我喔。","高老莊過關！","差一點點！再聽一次，你可以的～"]);
AUDIO_FILES.push(...["你看，沙沙在做什麼呀？","接上一塊了！","走過去！","快到對岸了！","到對岸了！","慢慢來。","好吧，我跟你們走。","流沙河過關！","西瓜在哪裡？","哪一個是氣球的","香蕉"]);
AUDIO_FILES.push(...["我能認出你！", "再一件！", "哎呀，被看穿了！"]); // v1.4.58：含「變變」的舊句（audio/ 的 mp3 保留不動）不再預載、不再被 say() 找到；第 7 關改名「白老虎」的新句等 Freddy 重錄
AUDIO_FILES.push(...["噢"]);
AUDIO_FILES.push(...["椰子在哪裡？"]);
AUDIO_FILES.push(...["師父，我來幫忙挑東西。", "流沙河", "點一點發亮的流沙河", "這一關，你和悟空一起搭橋。", "沙沙愛堆沙堡，氣球和西瓜來看。", "你們別弄壞我的沙堡。", "我們來搭橋！", "找一找，氣球在哪裡？", "氣球的氣", "西瓜的西", "哪一個是西瓜的", "哪一個是蜘蛛的", "ㄑㄑㄑ，氣球飛呀飛", "ㄒㄒㄒ，西瓜甜又甜", "ㄓㄓㄓ，蜘蛛爬呀爬", "ㄔㄔㄔ，車子跑呀跑", "沙沙", "沙堡", "企鵝", "竹子", "翅膀", "七", "西", "竹", "茶", "出", "參參", "參參愛玩躲貓貓，獅子和草莓來看。", "嘻嘻，來抓我呀！我是五莊觀的參參！", "這一關，你和悟空一起接果子。", "找一找，獅子在哪裡？", "獅子的獅", "草莓的草", "哪一個是熱狗的", "我們來接果子！", "接住！", "籃子快滿了！", "八顆都接到了！", "撿起來，再接一次。", "哇，好多個悟空！果子都停住了！好吧，請你們吃。", "謝謝你們陪我玩，我想去水簾洞！", "五莊觀過關！", "ㄕㄕㄕ，獅子跑得快", "ㄖㄖㄖ，熱狗香噴噴", "ㄗㄗㄗ，嘴巴張開來", "ㄘㄘㄘ，草莓紅又紅", "躲貓貓", "手套", "肉圓", "棕熊", "刺蝟", "書", "沙", "乳", "擦", "醋", "雜", "草莓在哪裡？", "哪一個是嘴巴的", "白虎嶺", "點一點發亮的白虎嶺", "找一找，雨傘在哪裡？", "雨傘的雨", "椰子的椰", "哪一個是鵝的", "哪一個是雨傘的", "我認得你！", "快認出來了！", "嘻，你認不出來！", "哇，好多個悟空！我被看穿了啦！好啦，我不騙人了。", "謝謝你們陪我玩，我想去水簾洞玩變裝！", "白虎嶺過關！", "ㄙㄙㄙ，小傘轉圈圈", "ㄩㄩㄩ，小魚游游游", "ㄜㄜㄜ，白鵝游過來", "ㄝㄝㄝ，椰子圓又圓", "絲瓜", "魚", "蛾", "葉子", "蘇", "撒", "哥", "河", "女", "樂", "這一關，你和悟空一起熄火花。", "號山", "點一點發亮的號山", "找一找，杯子在哪裡？", "桃子在哪裡？", "杯子的杯", "桃子的桃", "哪一個是愛心的", "哪一個是桃子的", "看我的小火花！", "嘩，好亮！可是我要看路。", "再潑一次。", "再潑一桶！", "路變亮了！", "快熄完了！", "火花都熄了！", "哇，好多個悟空！好啦，我不玩火花了。", "我搬去水簾洞，在洞口玩小燈！", "號山過關！", "ㄞㄞㄞ，愛心紅通通", "ㄟㄟㄟ，杯子裝水水", "ㄠㄠㄠ，桃子圓又圓", "ㄡㄡㄡ，玩偶抱抱你", "海", "黑", "豆子", "貓", "豆", "來", "杯", "桃"]);
// 圖檔對照表：美術交新圖時，放進 img/ 並改這裡的檔名即可（null = 先用 emoji/CSS 代替）
const IMG = {
  bg:'img/bg-huaguoshan.jpg', bgBattle:'img/bg-battle.jpg', map:'img/map-10.svg', // 10 站 SVG 大地圖底圖（占位美術，tools-l3/make_placeholders.py 產生）；舊的 map.jpg 是 11 站，已不用
  
  wukong:{stand:'img/wukong-stand.png', happy:'img/wukong-happy.png', point:'img/wukong-point.png', cast:'img/wukong-cast.png', spin:'img/wukong-spin.png', trapped:'img/wukong-trapped.png'},
  clone:'img/wukong-clone.png',
  monster:{normal:'img/stone-monkey-normal.png', laugh:'img/stone-monkey-laugh.png', cheeky:'img/stone-monkey-cheeky.png', tame:'img/stone-monkey-tame.png'},
  tangseng:{talk:'img/tangseng-talk.png', praise:'img/tangseng-praise.png', rest:'img/tangseng-rest.png', climb:'img/tangseng-climb.png'},
  stamp:'img/stamp-level1.png', sticker:'img/sticker-level1.png',
  memo:{'ㄧ':'img/memory-yi.png','ㄨ':'img/memory-wu.png','ㄅ':'img/memory-b.png','ㄇ':'img/memory-m.png','ㄚ':'img/memory-a.png','ㄛ':'img/memory-o.png','ㄆ':'img/memory-p.png','ㄈ':'img/memory-f.png','ㄉ':'img/memory-d.png','ㄊ':'img/memory-t.png','ㄋ':'img/memory-n.png','ㄌ':'img/memory-l.png','ㄍ':'img/memory-g.png','ㄎ':'img/memory-k.png','ㄏ':'img/memory-h.png','ㄐ':'img/memory-j.png','ㄑ':'img/memory-q.png','ㄒ':'img/memory-x.png','ㄓ':'img/memory-zh.png','ㄔ':'img/memory-ch.png','ㄕ':'img/memory-sh.png','ㄖ':'img/memory-r.png','ㄗ':'img/memory-z.png','ㄘ':'img/memory-c.png','ㄙ':'img/memory-s.png','ㄩ':'img/memory-yu.png','ㄜ':'img/memory-e.png','ㄝ':'img/memory-ye.png','ㄞ':'img/memory-ai.png','ㄟ':'img/memory-ei.png','ㄠ':'img/memory-ao.png','ㄡ':'img/memory-ou.png','ㄢ':'img/memory-an.png','ㄣ':'img/memory-en.png','ㄤ':'img/memory-ang.png','ㄥ':'img/memory-eng.png','ㄦ':'img/memory-er.png?v=1.4.58-test'},
  ex:Object.fromEntries(['衣服','椅子','烏龜','包子','爸爸','媽媽','貓咪','阿公','阿姨','摩托車','噢','螃蟹','盤子','房子','風箏','大象','蛋糕','兔子','太陽','牛奶','小鳥','老虎','蘿蔔','狗狗','鴿子','恐龍','褲子','蝴蝶','火車','雞蛋','橘子','氣球','企鵝','西瓜','香蕉','蜘蛛','竹子','車子','翅膀','獅子','手套','熱狗','肉圓','嘴巴','棕熊','草莓','刺蝟','傘','絲瓜','雨傘','魚','鵝','蛾','椰子','葉子','愛心','杯子','桃子','玩偶','海','黑','豆子','安全帽','門','枕頭','糖果','燈'].map(w=>[w,'img/ex-'+w+'.png'])),
  blend:Object.fromEntries(['米','木','鼻','布','爬','髮','佛','婆','八','媽','大','兔','梨','拿','泥','路','呼','鼓','雞','卡','哈','哭','七','西','竹','茶','出','書','沙','乳','擦','醋','雜','蘇','撒','哥','河','女','樂','杯','桃','貓','豆','來','黑','糖','盤','山','風'].map(c=>[c,'img/blend-'+c+'.png'])),
  rock:{normal:'img/rock-normal.png', laugh:'img/rock-laugh.png', cheeky:'img/rock-cheeky.png', tame:'img/rock-tame.png'}, // 岩岩定稿第三版（灰色石頭怪、頭頂五座山峰）；四張同高不同寬，排版用高度對齊。換圖只要覆蓋這 4 個檔
  // 第 2 關（五指山）正式美術。注意：pebble.png、climb-stream.png 用的是 v2 內容（小溪兩岸已有黃花），檔名不帶 v2
  talisman:'img/talisman.png', mtnWuzhi:'img/mtn-wuzhishan.png',
  climb:{flower:'img/climb-flower.png', cloud:'img/climb-cloud.png', pine:'img/climb-pine.png', stream:'img/climb-stream.png', pebble:'img/pebble.png'},
  // 第 3 關（鷹愁澗）：水水四表情、荷葉、小島、白龍馬、印章貼紙全是占位 SVG→PNG（檔名是正式檔名，正式美術覆蓋同名檔即可）
  water:{normal:'img/water-normal.png', laugh:'img/water-laugh.png', cheeky:'img/water-cheeky.png', tame:'img/water-tame.png'},
  lotus:'img/lotus.png', island:'img/island.png', baima:'img/baima.png',
  // 第 4 關（高老莊）：呼嚕嚕四表情（normal 跑、laugh＝pig-hide 大包子擋臉／停下來吃一口、cheeky＝pig-sleepy 打呼、tame 開心）、八戒、蘿蔔、大包子。例詞 8 與拼音 6 是占位（design/level4-art-todo.md）
  pig:{normal:'img/pig-normal.png', laugh:'img/pig-hide.png', cheeky:'img/pig-sleepy.png', tame:'img/pig-tame.png'},
  bajie:'img/bajie.png', carrot:'img/carrot.png', baozi:'img/baozi-big.png',
  mapStation:{0:'img/map/station-1.png', 1:'img/map/station-2.png', 2:'img/map/station-3.png', 3:'img/map/station-4.png', 4:'img/map/station-5.png', 5:'img/map/station-6.png', 6:'img/map/station-7.png', 7:'img/map/station-8.png', 8:'img/map/station-9.png'}, // 地圖第 i 站圖示（index，0 起）
  // 第 5 關（流沙河）：沙沙四表情、沙悟淨。全是占位（tools-l5/make_placeholders.py），見 design/level5-art-todo.md；img/incoming/level5/style-samples 未接入
  sand:{normal:'img/sand-normal.png', laugh:'img/sand-laugh.png', cheeky:'img/sand-cheeky.png', tame:'img/sand-tame.png'}, wujing:'img/wujing.png',
  // 第 6 關（五莊觀）：參參四表情全是占位（tools-l6/make_placeholders.py），見 design/level6-art-todo.md；角色正式圖未定，style-samples 未接入
  sansan:{normal:'img/sansan-normal.png', laugh:'img/sansan-laugh.png', cheeky:'img/sansan-cheeky.png', tame:'img/sansan-tame.png'},
  // 第 7 關（白虎嶺）：變變四表情（白色棉球）全是占位（tools-l7/make_placeholders.py），見 design/level7-art-todo.md
  bian:{normal:'img/bian-normal.png?v=1.4.54-test', laugh:'img/bian-laugh.png?v=1.4.54-test', cheeky:'img/bian-cheeky.png?v=1.4.54-test', tame:'img/bian-tame.png?v=1.4.54-test'},
  // 第 8 關（號山）：火火四表情與小火花／水桶／仙女棒／小燈全是占位（tools-l8/make_placeholders.py），見 design/level8-art-todo.md
  huo:{normal:'img/huo-normal.png?v=1.4.54-test', laugh:'img/huo-laugh.png?v=1.4.54-test', cheeky:'img/huo-cheeky.png?v=1.4.54-test', tame:'img/huo-tame.png?v=1.4.54-test'},
  spark:'img/spark.png', bucket:'img/bucket.png', sparkler:'img/sparkler.png', lamp:'img/lamp.png', bucketSticker:'img/sticker-bucket.png',
  // 第 9 關（火焰山）：牛魔王四表情、大扇子、芭蕉扇貼紙全是占位（tools-l9/make_placeholders.py），見 design/level9-art-todo.md；不畫真火（只用紅光、熱氣波紋）
  shan:{normal:'img/shan-normal.png?v=1.4.54-test', laugh:'img/shan-laugh.png?v=1.4.54-test', cheeky:'img/shan-cheeky.png?v=1.4.54-test', tame:'img/shan-tame.png?v=1.4.54-test'},
  fan:'img/fan.png', fanSticker:'img/sticker-fan.png',
  // 第 10 關（雷音寺）：六耳獼猴四表情、背景、取經大合影、真經卷軸、記憶圖、印章貼紙（毛毛正式圖，v1.4.58 接入；同名覆蓋時要一起改下面的 ?v=）
  liuer:{normal:'img/liuer-normal.png?v=1.4.58-test', laugh:'img/liuer-laugh.png?v=1.4.58-test', cheeky:'img/liuer-cheeky.png?v=1.4.58-test', tame:'img/liuer-tame.png?v=1.4.58-test'},
  endingAll:'img/ending-all.png?v=1.4.58-test', scripture:'img/scripture.png?v=1.4.58-test',
  fx:{poof:'img/fx-poof.png', star:'img/fx-star.png'}
};
// 悟空眼睛位置（左, 上, 寬, 高；% 對應圖片本身），用來疊「眼皮」做眨眼。換圖時要重新量；沒列的姿勢就不眨眼
const WK_EYES = { stand:[[42.4,26.0,13.8,7.8],[69.2,25.2,12.7,8.4]], point:[[32.8,26.4,10.1,8.0],[51.5,25.0,8.6,8.2]] };
// 吹毫毛的起點（%，cast 姿勢手指拿毫毛的位置）
const WK_MOUTH = { cast:[60,38] };
// 地圖站點位置（%，對應 map-10.svg；換地圖時調這裡）
// ===== 大地圖（v1.4.39 長卷捲動地圖）=====
// 座標全是「相對地圖圖片」的百分比 [x, y]（0–100，左上為原點）。換毛毛的圖後只要調這裡，不必改程式。
// MAP_CFG.bg：地圖底圖（比例 MAP_CFG.w×h）。占位＝img/map-scroll.svg（tools-map/make_map_scroll.py 讀本檔的 MAP_ROAD 畫路）；
//   v1.4.40：已換毛毛正式圖 img/map-scroll.jpg（1080×3240）；站點＝圖上淡色空地中心，MAP_ROAD 沿圖上畫出的路描點（站點都是路徑點）。
// MAP_ROAD：道路路徑點，由下（花果山）往上（雷音寺）；悟空沿這條折線走。
// MAP_STATIONS_AT：第 i 站在 MAP_ROAD 的第幾個點（站點座標＝該路徑點；標籤放左或右由 side 決定：1 右、-1 左）。
const MAP_CFG={ bg:'img/map-scroll.jpg', w:1080, h:3240 };
const MAP_ROAD=[[43.1,86.2],[49.8,85.0],[56.2,83.8],[58.5,81.4],[53.3,79.6],[49.2,78.3],[55.6,77.0],[62.6,76.2],[68.0,74.4],[65.0,72.2],[58.9,70.7],[52.0,69.6],[42.8,67.9],[49.3,66.6],[56.1,65.6],[53.1,63.3],[60.0,62.3],[53.9,60.9],[49.4,59.2],[54.7,57.5],[48.9,55.9],[42.4,54.6],[36.7,53.0],[44.3,49.6],[49.8,47.9],[56.6,46.9],[53.0,44.8],[59.8,43.6],[53.7,42.1],[48.8,41.1],[54.8,39.6],[62.0,38.8],[68.3,37.4],[67.2,34.9],[61.5,33.3],[54.6,32.2],[45.0,30.8],[51.1,29.3],[57.9,28.3],[53.8,26.3],[60.4,25.1],[55.0,23.4],[58.3,21.1],[54.3,19.0],[48.4,17.5],[55.4,15.1],[48.5,14.1],[50.6,11.7],[46.1,9.7],[49.1,7.7]];
const MAP_STATIONS_AT=[0,5,12,18,23,29,36,39,45,49];
const MAP_SIDE=[1,1,1,1,1,1,1,1,1,-1];
const MAP_POS=MAP_STATIONS_AT.map(k=>MAP_ROAD[k]); // 第 i 站座標（相對地圖圖片 %）
const STATIONS = ['花果山','五指山','鷹愁澗','高老莊','流沙河','五莊觀','白虎嶺','號山','火焰山','雷音寺']; // 10 站（design/story-levels.md 已決定）
const LEVEL1 = {
  id: 1, name: '花果山', syms: ['ㄧ','ㄨ','ㄅ','ㄇ'], bg: IMG.bg, bgBattle: IMG.bgBattle,
  stickerName: '花果山學會了', sticker: IMG.sticker, stamp: IMG.stamp, ending: 'tame',
  pictureAsk: '你看，小石猴在做什麼呀？', pictureHero: 'monster',
  symTag: '木 = ㄇ ㄨˋ　鼻 = ㄅ ㄧˊ', symOrder: ['ㄇ','ㄨ','ㄅ','ㄧ'],
  contrast: { opts:['ㄅ','ㄇ'], ans:'ㄇ', hint:'ㄅ 有一個小勾勾，ㄇ 是一扇門，兩邊都有柱子。哪個是門？',
              voice:['ㄅ有一個小勾勾，ㄇ是一扇門。','哪個是門？'], retry:'再看看，門有兩根柱子喔', win:['ㄇ','門'] },
  t5: { text:'哪一個是門的 ㄇ？', voice:['哪一個是門的','ㄇ'], show:'🚪' },
  monster: { name: '石頭頭', faces: IMG.monster, img: IMG.monster.normal,
    intro: '嘿嘿！想離開花果山？先陪我玩注音遊戲！',
    oops: '差一點點！再聽一次，你可以的～',
    surrender: '哇，好多個悟空！我被包圍了啦，哈哈，我也要當乖猴子！' },
  sentence: [['小','ㄒㄧㄠˇ'],['石','ㄕˊ'],['猴','ㄏㄡˊ'],['拿','ㄋㄚˊ'],['木','ㄇㄨˋ'],['頭','ㄊㄡˊ'],['，',''],['鼻','ㄅㄧˊ'],['子','ㄗ˙'],['好','ㄏㄠˇ'],['癢','ㄧㄤˇ'],['。','']],
  sentenceText: '小石猴拿木頭，鼻子好癢。',
  sceneItems: [{e:'🐒',w:'小石猴'},{e:'🪵',w:'木頭'},{e:'👃',w:'鼻子'}],
  words: [{w:'木頭',e:'🪵',ch:'木'},{w:'鼻子',e:'👃',ch:'鼻'}],
  // 記憶圖：圖名用該音開頭
  memo: { 'ㄧ':{e:'🥢',w:'一根筷子',say:'一'}, 'ㄨ':{e:'🐦‍⬛',w:'烏鴉',say:'烏鴉'},
          'ㄅ':{e:'👜',w:'包包',say:'包包'}, 'ㄇ':{e:'🚪',w:'門',say:'門'} },
  // 例詞（看圖選開頭音 T3 用）
  examples: [{w:'衣服',e:'👕',s:'ㄧ'},{w:'椅子',e:'🪑',s:'ㄧ'},{w:'烏龜',e:'🐢',s:'ㄨ'},{w:'烏鴉',e:'🐦‍⬛',s:'ㄨ'},
             {w:'爸爸',e:'👨',s:'ㄅ'},{w:'包子',e:'🥟',s:'ㄅ'},{w:'媽媽',e:'👩',s:'ㄇ'},{w:'貓咪',e:'🐱',s:'ㄇ'}],
  blends: [{a:'ㄇ',b:'ㄨ',ch:'木',e:'🪵'},{a:'ㄅ',b:'ㄧ',ch:'鼻',e:'👃'},{a:'ㄇ',b:'ㄧ',ch:'米',e:'🍚'},{a:'ㄅ',b:'ㄨ',ch:'布',e:'🧣'}],
  song: [['ㄅ','ㄅㄅㄅ，鼻子癢'],['ㄇ','ㄇㄇㄇ，米飯香'],['ㄧ','ㄧㄧㄧ，一二三'],['ㄨ','ㄨㄨㄨ，烏鴉唱']],
  // 對戰固定順序：T1×2 → T2×2 → T3×2 → T5×1 → T6×2 → T7×1
  battle: [
    {t:'T1',ans:'ㄇ',opts:['ㄇ','ㄧ']}, {t:'T1',ans:'ㄨ',opts:['ㄨ','ㄅ']},
    {t:'T2',ans:'ㄅ',opts:['ㄅ','ㄇ','ㄧ']}, {t:'T2',ans:'ㄧ',opts:['ㄧ','ㄨ','ㄅ']},
    {t:'T3',ex:'烏龜'}, {t:'T3',ex:'媽媽'},
    {t:'T5',ans:'ㄇ',opts:['ㄇ','ㄈ','ㄩ']},
    {t:'T6',blend:'米'}, {t:'T6',blend:'木'},
    {t:'T7',blend:'鼻',opts:['ㄅㄧ','ㄇㄧ','ㄇㄨ']}
  ]
};

// 第 2 關：五指山（新符號 ㄚ ㄛ ㄆ ㄈ，複習 ㄅ ㄇ ㄨ）。美術未到的圖先用 emoji 暫代（見 CLAUDE.md 缺圖清單）
const LEVEL2 = {
  id: 2, name: '五指山', syms: ['ㄚ','ㄛ','ㄆ','ㄈ'], bg: 'img/bg-wuzhishan.jpg', bgBattle: 'img/bg-wuzhishan-battle.jpg',
  stickerName: '五指山學會了', clearSticker: '五指山過關了', sticker: 'img/sticker-level2.png', stamp: 'img/stamp-level2.png', ending: 'rescue',
  pictureAsk: '你看，悟空怎麼了呀？', pictureHero: 'trapped',
  monster: { name: '岩岩', faces: IMG.rock, img: IMG.rock.normal,
    intro: '我是五指山的岩岩！悟空想出來？先陪我玩注音遊戲！',
    oops: '差一點點！再聽一次，你可以的～',
    surrender: '哇，好多個悟空！山都搖起來了！好啦好啦，我認輸了！' },
  // 開場旁白＋爬山：前 8 題每答對一格往上走，之後 2 題＋念經挑戰在山頂（say 只有第 2、4、6、8 格；這 5 句沒有 mp3，退回裝置語音）
  intro: '這一關，你陪唐僧去救悟空。',
  climb: { n: 8, say: {2:'師父好棒！', 4:'哎呀，你爬好快！', 6:'我看到符咒了！', 8:'到山頂了！'} },
  sentence: [['佛','ㄈㄛˊ'],['祖','ㄗㄨˇ'],['壓','ㄧㄚ'],['住','ㄓㄨˋ'],['悟','ㄨˋ'],['空','ㄎㄨㄥ'],['，',''],
             ['悟','ㄨˋ'],['空','ㄎㄨㄥ'],['想','ㄒㄧㄤˇ'],['吃','ㄔ'],['葡','ㄆㄨˊ'],['萄','ㄊㄠˊ'],['。','']],
  sentenceText: '佛祖壓住悟空，悟空想吃葡萄。',
  sceneItems: [{e:'🐒',w:'悟空'},{e:'⛰️',w:'大山'},{e:'🍇',w:'葡萄'}],
  words: [{w:'佛祖',e:'🙏',ch:'佛'},{w:'葡萄',e:'🍇',ch:'葡'}],
  memo: { 'ㄚ':{e:'👴',w:'阿公',say:'阿公'}, 'ㄛ':{e:'🏍️',w:'摩托車',say:'摩托車'},
          'ㄆ':{e:'🍇',w:'葡萄',say:'葡萄'}, 'ㄈ':{e:'✈️',w:'飛機',say:'飛機'} },
  examples: [{w:'阿公',e:'👴',s:'ㄚ'},{w:'阿姨',e:'👩',s:'ㄚ'},{w:'摩托車',e:'🏍️',s:'ㄛ'},{w:'噢',e:'😮',s:'ㄛ'},
             {w:'螃蟹',e:'🦀',s:'ㄆ'},{w:'盤子',e:'🍽️',s:'ㄆ'},{w:'房子',e:'🏠',s:'ㄈ'},{w:'風箏',e:'🪁',s:'ㄈ'}],
  symTag: '佛 = ㄈ ㄛˊ　葡 = ㄆ ㄨˊ', symOrder: ['ㄈ','ㄛ','ㄆ','ㄚ'],
  contrast: { opts:['ㄅ','ㄆ'], ans:'ㄆ', hint:'ㄅ 只有一個小勾勾，ㄆ 下面有兩隻交叉的腳，可以爬爬爬。哪個是爬的 ㄆ？',
              voice:['ㄅ只有一個小勾勾，ㄆ下面有兩隻交叉的腳。','哪個是爬的ㄆ？'], retry:'再看看，ㄆ有交叉的腳喔', win:['ㄆ','爬'] },
  t5: { text:'哪一個是飛機的 ㄈ？', voice:['哪一個是飛機的','ㄈ'], show:'✈️' },
  blends: [{a:'ㄆ',b:'ㄚ',ch:'爬',e:'🧗'},{a:'ㄈ',b:'ㄚ',ch:'髮',e:'💇'},{a:'ㄈ',b:'ㄛ',ch:'佛',e:'🙏'},
           {a:'ㄆ',b:'ㄛ',ch:'婆',e:'👵'},{a:'ㄅ',b:'ㄚ',ch:'八',e:'8️⃣'},{a:'ㄇ',b:'ㄚ',ch:'媽',e:'👩'}],
  song: [['ㄚ','ㄚㄚㄚ，阿公笑哈哈'],['ㄛ','ㄛㄛㄛ，公雞喔喔叫'],['ㄆ','ㄆㄆㄆ，葡萄一串串'],['ㄈ','ㄈㄈㄈ，飛機飛高高']],
  battle: [
    {t:'T1',ans:'ㄆ',opts:['ㄆ','ㄅ']}, {t:'T1',ans:'ㄚ',opts:['ㄚ','ㄛ']},
    {t:'T2',ans:'ㄈ',opts:['ㄈ','ㄆ','ㄇ']}, {t:'T2',ans:'ㄛ',opts:['ㄛ','ㄚ','ㄨ']},
    {t:'T3',ex:'螃蟹'}, {t:'T3',ex:'房子'},
    {t:'T5',ans:'ㄈ',opts:['ㄈ','ㄉ','ㄆ']},
    {t:'T6',blend:'爬'}, {t:'T6',blend:'八'},
    {t:'T7',blend:'佛',opts:['ㄈㄛ','ㄆㄛ','ㄈㄚ']}
  ]
};
// 第 3 關：鷹愁澗（新符號 ㄉ ㄊ ㄋ ㄌ，複習 ㄅ ㄆ ㄇ ㄈ）。悟空過河：8 片荷葉＋小島 2 題＋唐僧念經；水水 → 白龍馬。
// 美術全是占位（img/ 同名檔，正式圖覆蓋即可）；沒有 mp3 的句子退回裝置語音，清單在 design/level3-voice-list.md
const LEVEL3 = {
  id: 3, name: '鷹愁澗', syms: ['ㄉ','ㄊ','ㄋ','ㄌ'], bg: 'img/bg-yingchou.jpg', bgBattle: 'img/bg-yingchou-battle.jpg',
  stickerName: '鷹愁澗學會了', clearSticker: '鷹愁澗過關了', sticker: 'img/sticker-level3.png', stamp: 'img/stamp-level3.png', ending: 'baima',
  pictureAsk: '你看，小龍在做什麼呀？', pictureHero: 'monster',
  monster: { name: '水水', faces: IMG.water, img: IMG.water.normal,
    intro: '嘻嘻，我是鷹愁澗的水水！想過河？先陪我玩注音遊戲！',
    oops: '差一點點！再聽一次，你可以的～',
    surrender: '哇，好多個悟空！水花都停了！好啦好啦，我認輸了！',
    sorry: '對不起，我來載你們。', thanks: '白龍馬，謝謝你。' },
  // 開場旁白（第 3 關起回到「跟悟空一起」）＋過河：前 8 題每答對一片荷葉浮上來、悟空跳過去一格；第 9、10 題在小島上對水水，第 11 題念經
  intro: '這一關，你和悟空一起過河。',
  river: { n: 8, say: {2:'踩荷葉，跳過去！', 4:'嘻，我的水花好玩吧！', 6:'快到小島了！', 8:'到小島了！'} },
  sentence: [['小','ㄒㄧㄠˇ'],['龍','ㄌㄨㄥˊ'],['愛','ㄞˋ'],['玩','ㄨㄢˊ'],['水','ㄕㄨㄟˇ'],['，',''],
             ['大','ㄉㄚˋ'],['象','ㄒㄧㄤˋ'],['和','ㄏㄜˊ'],['老','ㄌㄠˇ'],['虎','ㄏㄨˇ'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '小龍愛玩水，大象和老虎來看。',
  sceneItems: [{e:'🐲',w:'小龍'},{e:'🐘',w:'大象'},{e:'🐯',w:'老虎'}],
  words: [{w:'大象',e:'🐘',ch:'大'},{w:'老虎',e:'🐯',ch:'老'}],
  memo: { 'ㄉ':{e:'🐘',w:'大象',say:'大象'}, 'ㄊ':{e:'🐰',w:'兔子',say:'兔子'},
          'ㄋ':{e:'🥛',w:'牛奶',say:'牛奶'}, 'ㄌ':{e:'🐯',w:'老虎',say:'老虎'} },
  examples: [{w:'大象',e:'🐘',s:'ㄉ'},{w:'蛋糕',e:'🎂',s:'ㄉ'},{w:'兔子',e:'🐰',s:'ㄊ'},{w:'太陽',e:'☀️',s:'ㄊ'},
             {w:'牛奶',e:'🥛',s:'ㄋ'},{w:'小鳥',e:'🐦',s:'ㄋ'},{w:'老虎',e:'🐯',s:'ㄌ'},{w:'蘿蔔',e:'🥕',s:'ㄌ'}],
  symTag: '大 = ㄉ ㄚˋ　老 = ㄌ ㄠˇ', symOrder: ['ㄌ','ㄉ','ㄋ','ㄊ'],
  // 比一比：ㄉ 和 ㄊ 長得像，不描述字形、用耳朵聽（避免說錯筆畫）
  contrast: { opts:['ㄊ','ㄉ'], ans:'ㄉ', hint:'ㄊ 和 ㄉ 長得很像，仔細聽：哪一個是大象的 ㄉ？',
              voice:['哪一個是大象的','ㄉ'], retry:'差一點點！再聽一次', win:['ㄉ','大象'] },
  t5: { text:'哪一個是老虎的 ㄌ？', voice:['哪一個是老虎的','ㄌ'], show:'🐯' },
  blends: [{a:'ㄉ',b:'ㄚ',ch:'大',e:'🐘'},{a:'ㄊ',b:'ㄨ',ch:'兔',e:'🐰'},{a:'ㄌ',b:'ㄧ',ch:'梨',e:'🍐'},
           {a:'ㄋ',b:'ㄚ',ch:'拿',e:'🤲'},{a:'ㄋ',b:'ㄧ',ch:'泥',e:'🟤'},{a:'ㄌ',b:'ㄨ',ch:'路',e:'🛣️'}],
  song: [['ㄉ','ㄉㄉㄉ，大象鼻子長'],['ㄊ','ㄊㄊㄊ，兔子跳跳跳'],['ㄋ','ㄋㄋㄋ，牛奶白又白'],['ㄌ','ㄌㄌㄌ，老虎吼吼吼']],
  battle: [
    {t:'T1',ans:'ㄉ',opts:['ㄉ','ㄊ']}, {t:'T1',ans:'ㄋ',opts:['ㄋ','ㄌ']},
    {t:'T2',ans:'ㄌ',opts:['ㄌ','ㄋ','ㄇ']}, {t:'T2',ans:'ㄊ',opts:['ㄊ','ㄉ','ㄆ']},
    {t:'T3',ex:'兔子'}, {t:'T3',ex:'牛奶'},
    {t:'T5',ans:'ㄌ',opts:['ㄌ','ㄋ','ㄈ']},
    {t:'T6',blend:'大'}, {t:'T6',blend:'兔'},
    {t:'T7',blend:'梨',opts:['ㄌㄧ','ㄋㄧ','ㄌㄨ']}
  ]
};
// 第 4 關：高老莊（新符號 ㄍ ㄎ ㄏ ㄐ，複習前兩關的 ㄅㄆㄇㄈㄉㄊㄋㄌ）。追呼嚕嚕：菜園 8 排菜＋面前 2 題＋念經；呼嚕嚕＝豬八戒本人。
// 語音全是瀏覽器語音；缺圖（例詞、拼音）見 design/level4-art-todo.md
const LEVEL4 = {
  id: 4, name: '高老莊', syms: ['ㄍ','ㄎ','ㄏ','ㄐ'], bg: 'img/bg-gaolao.jpg', bgBattle: 'img/bg-gaolao-battle.jpg',
  stickerName: '高老莊學會了', clearSticker: '菜園小蘿蔔', sticker: 'img/sticker-level4.png', stamp: 'img/stamp-level4.png', ending: 'bajie',
  pictureAsk: '你看，呼嚕嚕在做什麼呀？', pictureHero: 'monster',
  monster: { name: '呼嚕嚕', faces: IMG.pig, img: IMG.pig.normal,
    intro: '呼——別吵我睡覺！', intro2: '別跑，我們玩注音！',
    oops: '差一點點！再聽一次，你可以的～', wait: '呼嚕嚕，等一下！',
    surrender: '呼嚕嚕跑不動了！好啦，有包子我就去。', hello: '我是八戒，包子要給我喔。' },
  intro: '這一關，你和悟空一起追呼嚕嚕。',
  chase: { n: 8, say: {2:'別跑！', 4:'快追上了！', 6:'我看到他的尾巴了！', 8:'追到了！'} },
  sentence: [['呼','ㄏㄨ'],['嚕','ㄌㄨ'],['嚕','ㄌㄨ'],['愛','ㄞˋ'],['睡','ㄕㄨㄟˋ'],['覺','ㄐㄧㄠˋ'],['，',''],
             ['狗','ㄍㄡˇ'],['狗','ㄍㄡˇ'],['叫','ㄐㄧㄠˋ'],['他','ㄊㄚ'],['快','ㄎㄨㄞˋ'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '呼嚕嚕愛睡覺，狗狗叫他快來看。',
  sceneItems: [{e:'🐷',w:'呼嚕嚕'},{e:'🐶',w:'狗狗'},{e:'🥬',w:'菜園'}],
  words: [{w:'狗狗',e:'🐶',ch:'狗'},{w:'呼嚕嚕',e:'🐷',ch:'呼'}],
  memo: { 'ㄍ':{e:'🐶',w:'狗狗',say:'狗狗'}, 'ㄎ':{e:'🦖',w:'恐龍',say:'恐龍'},
          'ㄏ':{e:'🦋',w:'蝴蝶',say:'蝴蝶'}, 'ㄐ':{e:'🥚',w:'雞蛋',say:'雞蛋'} },
  examples: [{w:'狗狗',e:'🐶',s:'ㄍ'},{w:'鴿子',e:'🕊️',s:'ㄍ'},{w:'恐龍',e:'🦖',s:'ㄎ'},{w:'褲子',e:'👖',s:'ㄎ'},
             {w:'蝴蝶',e:'🦋',s:'ㄏ'},{w:'火車',e:'🚂',s:'ㄏ'},{w:'雞蛋',e:'🥚',s:'ㄐ'},{w:'橘子',e:'🍊',s:'ㄐ'}],
  symTag: '狗 = ㄍ ㄡˇ　呼 = ㄏ ㄨ', symOrder: ['ㄍ','ㄏ','ㄐ','ㄎ'],
  // 比一比：ㄍ 和 ㄎ 聽起來很像，只用聽、不描述字形
  contrast: { opts:['ㄎ','ㄍ'], ans:'ㄍ', hint:'ㄍ 和 ㄎ 聽起來很像，仔細聽：哪一個是狗狗的 ㄍ？',
              voice:['哪一個是狗狗的','ㄍ'], retry:'差一點點！再聽一次', win:['ㄍ','狗狗'] },
  t5: { text:'哪一個是蝴蝶的 ㄏ？', voice:['哪一個是蝴蝶的','ㄏ'], show:'🦋' },
  blends: [{a:'ㄏ',b:'ㄨ',ch:'呼',e:'😮‍💨'},{a:'ㄍ',b:'ㄨ',ch:'鼓',e:'🥁'},{a:'ㄐ',b:'ㄧ',ch:'雞',e:'🐔'},
           {a:'ㄎ',b:'ㄚ',ch:'卡',e:'💳'},{a:'ㄏ',b:'ㄚ',ch:'哈',e:'😆'},{a:'ㄎ',b:'ㄨ',ch:'哭',e:'😭'}],
  song: [['ㄍ','ㄍㄍㄍ，狗狗汪汪汪'],['ㄎ','ㄎㄎㄎ，恐龍大聲吼'],['ㄏ','ㄏㄏㄏ，蝴蝶飛呀飛'],['ㄐ','ㄐㄐㄐ，雞蛋圓又圓']],
  battle: [
    {t:'T1',ans:'ㄏ',opts:['ㄏ','ㄍ']}, {t:'T1',ans:'ㄐ',opts:['ㄐ','ㄎ']},
    {t:'T2',ans:'ㄍ',opts:['ㄍ','ㄎ','ㄅ']}, {t:'T2',ans:'ㄎ',opts:['ㄎ','ㄍ','ㄆ']},
    {t:'T3',ex:'恐龍'}, {t:'T3',ex:'橘子'},
    {t:'T5',ans:'ㄏ',opts:['ㄏ','ㄇ','ㄍ']},
    {t:'T6',blend:'呼'}, {t:'T6',blend:'卡'},
    {t:'T7',blend:'雞',opts:['ㄐㄧ','ㄏㄧ','ㄐㄨ']}
  ]
};
// 第 5 關：流沙河（新符號 ㄑ ㄒ ㄓ ㄔ，複習前四關）。搭橋：8 塊木板（river.kind==='bridge'）＋對岸沙堡 2 題＋念經；沙沙 → 沙悟淨。
// 語音全是瀏覽器語音；美術全是占位（design/level5-art-todo.md）
const LEVEL5 = {
  id: 5, name: '流沙河', syms: ['ㄑ','ㄒ','ㄓ','ㄔ'], bg: 'img/bg-liusha.jpg', bgBattle: 'img/bg-liusha-battle.jpg',
  stickerName: '流沙河學會了', clearSticker: '小沙堡', sticker: 'img/sticker-level5.png', stamp: 'img/stamp-level5.png', ending: 'sand',
  pictureAsk: '你看，沙沙在做什麼呀？', pictureHero: 'monster',
  monster: { name: '沙沙', faces: IMG.sand, img: IMG.sand.normal,
    intro: '你們別弄壞我的沙堡。', intro2: '我們來搭橋！',
    oops: '慢慢來。', surrender: '好吧，我跟你們走。', hello: '師父，我來幫忙挑東西。' },
  intro: '這一關，你和悟空一起搭橋。',
  river: { kind: 'bridge', n: 8, lbl: '🌉 搭橋', end: '🏖️ 沙堡', fruit: '🌉', good: '好棒！接上一塊木板！', arrive: '到對岸了！沙沙探出頭來了！', oops: '慢慢來。',
    say: {2:'接上一塊了！', 4:'走過去！', 6:'快到對岸了！', 8:'到對岸了！'} },
  sentence: [['沙','ㄕㄚ'],['沙','ㄕㄚ'],['愛','ㄞˋ'],['堆','ㄉㄨㄟ'],['沙','ㄕㄚ'],['堡','ㄅㄠˇ'],['，',''],
             ['氣','ㄑㄧˋ'],['球','ㄑㄧㄡˊ'],['和','ㄏㄜˊ'],['西','ㄒㄧ'],['瓜','ㄍㄨㄚ'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '沙沙愛堆沙堡，氣球和西瓜來看。',
  sceneItems: [{e:'🏖️',w:'沙沙'},{e:'🏰',w:'沙堡'},{e:'🎈',w:'氣球'}],
  words: [{w:'氣球',e:'🎈',ch:'氣'},{w:'西瓜',e:'🍉',ch:'西'}],
  memo: { 'ㄑ':{e:'🎈',w:'氣球',say:'氣球'}, 'ㄒ':{e:'🍉',w:'西瓜',say:'西瓜'},
          'ㄓ':{e:'🕷️',w:'蜘蛛',say:'蜘蛛'}, 'ㄔ':{e:'🚗',w:'車子',say:'車子'} },
  examples: [{w:'氣球',e:'🎈',s:'ㄑ'},{w:'企鵝',e:'🐧',s:'ㄑ'},{w:'西瓜',e:'🍉',s:'ㄒ'},{w:'香蕉',e:'🍌',s:'ㄒ'},
             {w:'蜘蛛',e:'🕷️',s:'ㄓ'},{w:'竹子',e:'🎋',s:'ㄓ'},{w:'車子',e:'🚗',s:'ㄔ'},{w:'翅膀',e:'🪽',s:'ㄔ'}],
  symTag: '氣 = ㄑ ㄧˋ　西 = ㄒ ㄧ', symOrder: ['ㄒ','ㄑ','ㄔ','ㄓ'],
  // 比一比：ㄓ 和 ㄔ 聽起來很像，只用聽、不描述字形
  contrast: { opts:['ㄔ','ㄓ'], ans:'ㄓ', hint:'ㄓ 和 ㄔ 聽起來很像，仔細聽：哪一個是蜘蛛的 ㄓ？',
              voice:['哪一個是蜘蛛的','ㄓ'], retry:'差一點點！再聽一次', win:['ㄓ','蜘蛛'] },
  t5: { text:'哪一個是西瓜的 ㄒ？', voice:['哪一個是西瓜的','ㄒ'], show:'🍉' },
  blends: [{a:'ㄑ',b:'ㄧ',ch:'七',e:'7️⃣'},{a:'ㄒ',b:'ㄧ',ch:'西',e:'🍉'},{a:'ㄓ',b:'ㄨ',ch:'竹',e:'🎋'},
           {a:'ㄔ',b:'ㄚ',ch:'茶',e:'🍵'},{a:'ㄔ',b:'ㄨ',ch:'出',e:'🚪'}],
  song: [['ㄑ','ㄑㄑㄑ，氣球飛呀飛'],['ㄒ','ㄒㄒㄒ，西瓜甜又甜'],['ㄓ','ㄓㄓㄓ，蜘蛛爬呀爬'],['ㄔ','ㄔㄔㄔ，車子跑呀跑']],
  battle: [
    {t:'T1',ans:'ㄒ',opts:['ㄒ','ㄑ']}, {t:'T1',ans:'ㄔ',opts:['ㄔ','ㄓ']},
    {t:'T2',ans:'ㄑ',opts:['ㄑ','ㄒ','ㄐ']}, {t:'T2',ans:'ㄓ',opts:['ㄓ','ㄔ','ㄍ']},
    {t:'T3',ex:'氣球'}, {t:'T3',ex:'車子'},
    {t:'T5',ans:'ㄒ',opts:['ㄒ','ㄑ','ㄏ']},
    {t:'T6',blend:'七'}, {t:'T6',blend:'茶'},
    {t:'T7',blend:'竹',opts:['ㄓㄨ','ㄔㄨ','ㄓㄚ']}
  ]
};
// 第 6 關：五莊觀（新符號 ㄕ ㄖ ㄗ ㄘ，複習前五關）。接果：樹上 8 顆人參果，答對一顆掉進籃子（八戒和沙悟淨抬著）＋樹下 2 題擋小果子＋念經；參參 → 搬進水簾洞。
// 語音全是瀏覽器語音；美術全是占位（design/level6-art-todo.md）。「參」念 ㄕㄣ，audio.js 的 TTS_ALT 改念「深深」
const LEVEL6 = {
  id: 6, name: '五莊觀', syms: ['ㄕ','ㄖ','ㄗ','ㄘ'], bg: 'img/bg-wuzhuang.jpg', bgBattle: 'img/bg-wuzhuang-battle.jpg',
  stickerName: '五莊觀學會了', clearSticker: '人參果', sticker: 'img/sticker-level6.png', stamp: 'img/stamp-level6.png', ending: 'ginseng',
  pictureAsk: '你看，參參在做什麼呀？', pictureHero: 'monster',
  monster: { name: '參參', faces: IMG.sansan, img: IMG.sansan.normal,
    intro: '嘻嘻，來抓我呀！我是五莊觀的參參！', intro2: '我們來接果子！',
    oops: '撿起來，再接一次。', surrender: '哇，好多個悟空！果子都停住了！好吧，請你們吃。', hello: '謝謝你們陪我玩，我想去水簾洞！', catchme: '來抓我呀！' },
  intro: '這一關，你和悟空一起接果子。',
  river: { kind: 'catch', n: 8, lbl: '🧺 接果', end: '🌳 樹下', fruit: '🧒', good: '好棒！接住一顆人參果！', arrive: '八顆都接到了！參參說：來抓我呀！', oops: '撿起來，再接一次。', oopsWho: '悟空',
    say: {2:'接住！', 4:'穩穩的，接到了！', 6:'籃子快滿了！', 8:'八顆都接到了！'} },
  sentence: [['參','ㄕㄣ'],['參','ㄕㄣ'],['愛','ㄞˋ'],['玩','ㄨㄢˊ'],['躲','ㄉㄨㄛˇ'],['貓','ㄇㄠ'],['貓','ㄇㄠ'],['，',''],
             ['獅','ㄕ'],['子','ㄗ˙'],['和','ㄏㄜˊ'],['草','ㄘㄠˇ'],['莓','ㄇㄟˊ'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '參參愛玩躲貓貓，獅子和草莓來看。',
  sceneItems: [{e:'🧒',w:'參參'},{e:'🦁',w:'獅子'},{e:'🍓',w:'草莓'}],
  words: [{w:'獅子',e:'🦁',ch:'獅'},{w:'草莓',e:'🍓',ch:'草'}],
  memo: { 'ㄕ':{e:'🦁',w:'獅子',say:'獅子'}, 'ㄖ':{e:'🌭',w:'熱狗',say:'熱狗'},
          'ㄗ':{e:'👄',w:'嘴巴',say:'嘴巴'}, 'ㄘ':{e:'🍓',w:'草莓',say:'草莓'} },
  examples: [{w:'獅子',e:'🦁',s:'ㄕ'},{w:'手套',e:'🧤',s:'ㄕ'},{w:'熱狗',e:'🌭',s:'ㄖ'},{w:'肉圓',e:'🍘',s:'ㄖ'},
             {w:'嘴巴',e:'👄',s:'ㄗ'},{w:'棕熊',e:'🐻',s:'ㄗ'},{w:'草莓',e:'🍓',s:'ㄘ'},{w:'刺蝟',e:'🦔',s:'ㄘ'}],
  symTag: '獅 = ㄕ　草 = ㄘ ㄠˇ', symOrder: ['ㄕ','ㄖ','ㄘ','ㄗ'],
  // 比一比：ㄗ 和 ㄘ 聽起來很像，只用聽、不描述字形
  contrast: { opts:['ㄘ','ㄗ'], ans:'ㄗ', hint:'ㄗ 和 ㄘ 聽起來很像，仔細聽：哪一個是嘴巴的 ㄗ？',
              voice:['哪一個是嘴巴的','ㄗ'], retry:'差一點點！再聽一次', win:['ㄗ','嘴巴'] },
  t5: { text:'哪一個是熱狗的 ㄖ？', voice:['哪一個是熱狗的','ㄖ'], show:'🌭' },
  blends: [{a:'ㄕ',b:'ㄨ',ch:'書',e:'📖'},{a:'ㄕ',b:'ㄚ',ch:'沙',e:'🏖️'},{a:'ㄖ',b:'ㄨ',ch:'乳',e:'🥛'},
           {a:'ㄘ',b:'ㄚ',ch:'擦',e:'🧽'},{a:'ㄘ',b:'ㄨ',ch:'醋',e:'🍶'},{a:'ㄗ',b:'ㄚ',ch:'雜',e:'📦'}],
  song: [['ㄕ','ㄕㄕㄕ，獅子跑得快'],['ㄖ','ㄖㄖㄖ，熱狗香噴噴'],['ㄗ','ㄗㄗㄗ，嘴巴張開來'],['ㄘ','ㄘㄘㄘ，草莓紅又紅']],
  battle: [
    {t:'T1',ans:'ㄕ',opts:['ㄕ','ㄖ']}, {t:'T1',ans:'ㄘ',opts:['ㄘ','ㄗ']},
    {t:'T2',ans:'ㄗ',opts:['ㄗ','ㄘ','ㄐ']}, {t:'T2',ans:'ㄖ',opts:['ㄖ','ㄕ','ㄌ']},
    {t:'T3',ex:'獅子'}, {t:'T3',ex:'草莓'},
    {t:'T5',ans:'ㄖ',opts:['ㄖ','ㄕ','ㄌ']},
    {t:'T6',blend:'書'}, {t:'T6',blend:'醋'},
    {t:'T7',blend:'擦',opts:['ㄘㄚ','ㄘㄨ','ㄕㄚ']}
  ]
};
// 第 7 關：白虎嶺（新符號 ㄙ ㄩ ㄜ ㄝ，複習前六關）。拆裝扮：白老虎（舊名變變）身上 8 件裝扮，答對掉一件＋後 2 題棒戳＋念經；白老虎 → 滾進水簾洞。
// 語音：4 句 Yui c1 已接入、其餘瀏覽器語音（design/level7-voice-list.md）；非角色官方圖已接入，角色圖仍占位
const LEVEL7 = {
  id: 7, name: '白虎嶺', syms: ['ㄙ','ㄩ','ㄜ','ㄝ'], bg: 'img/bg-baihuling.jpg', bgBattle: 'img/bg-baihuling-battle.jpg',
  stickerName: '白虎嶺學會了', clearSticker: '小花帽', sticker: 'img/sticker-level7.png', stamp: 'img/stamp-level7.png', ending: 'bian',
  pictureAsk: '你看，白老虎在做什麼呀？', pictureHero: 'monster',
  monster: { name: '白老虎', faces: IMG.bian, img: IMG.bian.normal,
    intro: '嘻嘻，你認得出我嗎？我是白虎嶺的白老虎！', intro2: '我能認出你！',
    oops: '嘻，你認不出來！', surrender: '哇，好多個悟空！我被看穿了啦！好啦，我不騙人了。', hello: '謝謝你們陪我玩，我想去水簾洞玩變裝！', catchme: '嘻，你認不出來！' },
  intro: '這一關，你和悟空一起認出白老虎。',
  river: { kind: 'dress', n: 8, lbl: '🎭 拆裝扮', end: '🐯 白老虎', good: '好棒！掉了一件裝扮！', arrive: '八件都掉了！哎呀，被看穿了！', oops: '嘻，你認不出來！', oopsWho: '白老虎',
    say: {2:'我認得你！', 4:'再一件！', 6:'快認出來了！', 8:'哎呀，被看穿了！'} },
  sentence: [['白','ㄅㄞˊ'],['老','ㄌㄠˇ'],['虎','ㄏㄨˇ'],['愛','ㄞˋ'],['變','ㄅㄧㄢˋ'],['裝','ㄓㄨㄤ'],['，',''],
             ['雨','ㄩˇ'],['傘','ㄙㄢˇ'],['和','ㄏㄜˊ'],['椰','ㄧㄝˊ'],['子','ㄗ˙'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '白老虎愛變裝，雨傘和椰子來看。',
  sceneItems: [{e:'🐯',w:'白老虎'},{e:'☂️',w:'雨傘'},{e:'🥥',w:'椰子'}],
  words: [{w:'雨傘',e:'☂️',ch:'雨'},{w:'椰子',e:'🥥',ch:'椰'}],
  memo: { 'ㄙ':{e:'🌂',w:'傘',say:'傘'}, 'ㄩ':{e:'☂️',w:'雨傘',say:'雨傘'},
          'ㄜ':{e:'🦢',w:'鵝',say:'鵝'}, 'ㄝ':{e:'🥥',w:'椰子',say:'椰子'} },
  examples: [{w:'傘',e:'🌂',s:'ㄙ'},{w:'絲瓜',e:'🥒',s:'ㄙ'},{w:'雨傘',e:'☂️',s:'ㄩ'},{w:'魚',e:'🐟',s:'ㄩ'},
             {w:'鵝',e:'🦢',s:'ㄜ'},{w:'蛾',e:'🦋',s:'ㄜ'},{w:'椰子',e:'🥥',s:'ㄝ'},{w:'葉子',e:'🍃',s:'ㄝ'}],
  symTag: '傘 = ㄙ ㄢˇ　椰 = ㄧ ㄝˊ', symOrder: ['ㄙ','ㄩ','ㄜ','ㄝ'],
  // 比一比：ㄜ 和 ㄝ 聽起來很像，只用聽、不描述字形
  contrast: { opts:['ㄝ','ㄜ'], ans:'ㄜ', hint:'ㄜ 和 ㄝ 聽起來很像，仔細聽：哪一個是鵝的 ㄜ？',
              voice:['哪一個是鵝的','ㄜ'], retry:'差一點點！再聽一次', win:['ㄜ','鵝'] },
  t5: { text:'哪一個是雨傘的 ㄩ？', voice:['哪一個是雨傘的','ㄩ'], show:'☂️' },
  blends: [{a:'ㄙ',b:'ㄨ',ch:'蘇',e:'🌿'},{a:'ㄙ',b:'ㄚ',ch:'撒',e:'🌾'},{a:'ㄍ',b:'ㄜ',ch:'哥',e:'👦'},
           {a:'ㄏ',b:'ㄜ',ch:'河',e:'🏞️'},{a:'ㄋ',b:'ㄩ',ch:'女',e:'👧'},{a:'ㄌ',b:'ㄜ',ch:'樂',e:'🎵'}],
  song: [['ㄙ','ㄙㄙㄙ，小傘轉圈圈'],['ㄩ','ㄩㄩㄩ，小魚游游游'],['ㄜ','ㄜㄜㄜ，白鵝游過來'],['ㄝ','ㄝㄝㄝ，椰子圓又圓']],
  battle: [
    {t:'T1',ans:'ㄙ',opts:['ㄙ','ㄩ']}, {t:'T1',ans:'ㄝ',opts:['ㄝ','ㄜ']},
    {t:'T2',ans:'ㄜ',opts:['ㄜ','ㄝ','ㄍ']}, {t:'T2',ans:'ㄩ',opts:['ㄩ','ㄙ','ㄋ']},
    {t:'T3',ex:'雨傘'}, {t:'T3',ex:'椰子'},
    {t:'T5',ans:'ㄩ',opts:['ㄩ','ㄙ','ㄌ']},
    {t:'T6',blend:'蘇'}, {t:'T6',blend:'哥'},
    {t:'T7',blend:'河',opts:['ㄏㄜ','ㄏㄨ','ㄍㄜ']}
  ]
};
// 第 8 關：號山（新符號 ㄞ ㄟ ㄠ ㄡ，複習前七關）。熄火花：山路 8 顆假火花（閃亮亮、不燙），答對沙僧潑一桶水熄一顆＋後 2 題仙女棒越變越小＋念經；紅孩兒（舊名火火）→ 搬進水簾洞。
// 語音全是瀏覽器語音（design/level8-voice-list.md）；美術全是占位（design/level8-art-todo.md）
const LEVEL8 = {
  id: 8, name: '號山', syms: ['ㄞ','ㄟ','ㄠ','ㄡ'], bg: 'img/bg-haoshan.jpg', bgBattle: 'img/bg-haoshan-battle.jpg',
  stickerName: '號山學會了', clearSticker: '小火花', sticker: 'img/sticker-level8.png', stamp: 'img/stamp-level8.png', ending: 'huo',
  pictureAsk: '你看，紅孩兒在做什麼呀？', pictureHero: 'monster',
  monster: { name: '紅孩兒', faces: IMG.huo, img: IMG.huo.normal,
    intro: '看我的小火花！', intro2: '嘩，好亮！可是我要看路。',
    oops: '再潑一次。', surrender: '哇，好多個悟空！好啦，我不玩火花了。', hello: '我搬去水簾洞，在洞口玩小燈！', catchme: '看我的小火花！' },
  intro: '這一關，你和悟空一起熄火花。',
  river: { kind: 'spark', n: 8, lbl: '💦 熄火花', end: '🪄 仙女棒', good: '好棒！熄掉一顆火花！', arrive: '火花都熄了！紅孩兒只剩一根仙女棒！', oops: '再潑一次。', oopsWho: '悟空',
    say: {2:'再潑一桶！', 4:'路變亮了！', 6:'快熄完了！', 8:'火花都熄了！'} },
  sentence: [['紅','ㄏㄨㄥˊ'],['孩','ㄏㄞˊ'],['兒','ㄦˊ'],['愛','ㄞˋ'],['玩','ㄨㄢˊ'],['小','ㄒㄧㄠˇ'],['火','ㄏㄨㄛˇ'],['花','ㄏㄨㄚ'],['，',''],
             ['杯','ㄅㄟ'],['子','ㄗ˙'],['和','ㄏㄜˊ'],['桃','ㄊㄠˊ'],['子','ㄗ˙'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '紅孩兒愛玩小火花，杯子和桃子來看。',
  sceneItems: [{e:'✨',w:'紅孩兒'},{e:'🥤',w:'杯子'},{e:'🍑',w:'桃子'}],
  words: [{w:'杯子',e:'🥤',ch:'杯'},{w:'桃子',e:'🍑',ch:'桃'}],
  memo: { 'ㄞ':{e:'❤️',w:'愛心',say:'愛心'}, 'ㄟ':{e:'🥤',w:'杯子',say:'杯子'},
          'ㄠ':{e:'🍑',w:'桃子',say:'桃子'}, 'ㄡ':{e:'🧸',w:'玩偶',say:'玩偶'} },
  examples: [{w:'愛心',e:'❤️',s:'ㄞ'},{w:'海',e:'🌊',s:'ㄞ'},{w:'杯子',e:'🥤',s:'ㄟ'},{w:'黑',e:'⚫',s:'ㄟ'},
             {w:'桃子',e:'🍑',s:'ㄠ'},{w:'貓咪',e:'🐱',s:'ㄠ'},{w:'玩偶',e:'🧸',s:'ㄡ'},{w:'豆子',e:'🫘',s:'ㄡ'}],
  symTag: '杯 = ㄅ ㄟ　桃 = ㄊ ㄠˊ', symOrder: ['ㄞ','ㄟ','ㄠ','ㄡ'],
  // 比一比：ㄞ 和 ㄟ 聽起來很像，只用聽、不描述字形
  contrast: { opts:['ㄟ','ㄞ'], ans:'ㄞ', hint:'ㄞ 和 ㄟ 聽起來很像，仔細聽：哪一個是愛心的 ㄞ？',
              voice:['哪一個是愛心的','ㄞ'], retry:'差一點點！再聽一次', win:['ㄞ','愛心'] },
  t5: { text:'哪一個是桃子的 ㄠ？', voice:['哪一個是桃子的','ㄠ'], show:'🍑' },
  blends: [{a:'ㄅ',b:'ㄟ',ch:'杯',e:'🥤'},{a:'ㄊ',b:'ㄠ',ch:'桃',e:'🍑'},{a:'ㄇ',b:'ㄠ',ch:'貓',e:'🐱'},
           {a:'ㄉ',b:'ㄡ',ch:'豆',e:'🫘'},{a:'ㄌ',b:'ㄞ',ch:'來',e:'👋'},{a:'ㄏ',b:'ㄟ',ch:'黑',e:'⚫'}],
  song: [['ㄞ','ㄞㄞㄞ，愛心紅通通'],['ㄟ','ㄟㄟㄟ，杯子裝水水'],['ㄠ','ㄠㄠㄠ，桃子圓又圓'],['ㄡ','ㄡㄡㄡ，玩偶抱抱你']],
  battle: [
    {t:'T1',ans:'ㄞ',opts:['ㄞ','ㄟ']}, {t:'T1',ans:'ㄡ',opts:['ㄡ','ㄠ']},
    {t:'T2',ans:'ㄠ',opts:['ㄠ','ㄡ','ㄇ']}, {t:'T2',ans:'ㄟ',opts:['ㄟ','ㄞ','ㄅ']},
    {t:'T3',ex:'杯子'}, {t:'T3',ex:'桃子'},
    {t:'T5',ans:'ㄠ',opts:['ㄠ','ㄞ','ㄌ']},
    {t:'T6',blend:'杯'}, {t:'T6',blend:'桃'},
    {t:'T7',blend:'貓',opts:['ㄇㄠ','ㄇㄨ','ㄇㄟ']}
  ]
};
// 第 9 關：火焰山（新符號 ㄢ ㄣ ㄤ ㄥ，複習前八關）。搧風降溫：山路 8 格發紅的熱地（紅光＋熱氣波紋，不畫真火），答對一陣涼風吹過、一格變藍，唐僧和悟空往前一格；
// 後 2 題在山頂，牛魔王搧風、答對風變小；第 11 題念經。牛魔王（紅孩兒的爸爸）→ 搬進水簾洞幫大家搧涼風。企劃 design/level9-plan.md
// 語音：缺檔的句子退回裝置語音（只在測試站），待錄清單在 record-lines.json（L9-xx）；美術全是占位（design/level9-art-todo.md）
const LEVEL9 = {
  id: 9, name: '火焰山', syms: ['ㄢ','ㄣ','ㄤ','ㄥ'], bg: 'img/bg-huoyan.jpg', bgBattle: 'img/bg-huoyan-battle.jpg',
  stickerName: '火焰山學會了', clearSticker: '小涼風', sticker: 'img/sticker-level9.png', stamp: 'img/stamp-level9.png', ending: 'shan',
  pictureAsk: '你看，牛魔王在做什麼呀？', pictureHero: 'monster',
  monster: { name: '牛魔王', faces: IMG.shan, img: IMG.shan.normal,
    intro: '呼——風來了！', intro2: '輕一點，請你輕輕搧。',
    oops: '站穩！', surrender: '好吧，我輕輕搧。', hello: '我搬去水簾洞，幫大家搧涼風！', reunion: '兒子，爸爸來看你了。', catchme: '呼——風來了！' },
  intro: '這一關，你和悟空一起吹涼風。',
  river: { kind: 'fan', n: 8, lbl: '🌬️ 吹涼風', end: '⛰️ 山頂', good: '好棒！涼風吹過一格！', arrive: '到山頂了！牛魔王出來了！', oops: '站穩！', oopsWho: '悟空',
    say: {2:'好涼喔！', 4:'路變涼了！', 6:'快到山頂了！', 8:'到山頂了！'} },
  sentence: [['牛','ㄋㄧㄡˊ'],['魔','ㄇㄛˊ'],['王','ㄨㄤˊ'],['愛','ㄞˋ'],['搧','ㄕㄢ'],['涼','ㄌㄧㄤˊ'],['風','ㄈㄥ'],['，',''],
             ['糖','ㄊㄤˊ'],['果','ㄍㄨㄛˇ'],['和','ㄏㄜˊ'],['大','ㄉㄚˋ'],['門','ㄇㄣˊ'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '牛魔王愛搧涼風，糖果和大門來看。',
  sceneItems: [{e:'🌬️',w:'牛魔王'},{e:'🍬',w:'糖果'},{e:'🚪',w:'大門'}],
  words: [{w:'糖果',e:'🍬',ch:'糖'},{w:'大門',e:'🚪',ch:'門'}],
  memo: { 'ㄢ':{e:'⛑️',w:'安全帽',say:'安全帽'}, 'ㄣ':{e:'🚪',w:'門',say:'門'},
          'ㄤ':{e:'🍬',w:'糖果',say:'糖果'}, 'ㄥ':{e:'💡',w:'燈',say:'燈'} },
  examples: [{w:'安全帽',e:'⛑️',s:'ㄢ'},{w:'盤子',e:'🍽️',s:'ㄢ'},{w:'門',e:'🚪',s:'ㄣ'},{w:'枕頭',e:'🛏️',s:'ㄣ'},
             {w:'糖果',e:'🍬',s:'ㄤ'},{w:'房子',e:'🏠',s:'ㄤ'},{w:'燈',e:'💡',s:'ㄥ'},{w:'風箏',e:'🪁',s:'ㄥ'}],
  symTag: '門 = ㄇ ㄣˊ　糖 = ㄊ ㄤˊ', symOrder: ['ㄢ','ㄣ','ㄤ','ㄥ'],
  // 比一比：ㄢ 和 ㄤ 聽起來很像，只用聽、不描述字形
  contrast: { opts:['ㄢ','ㄤ'], ans:'ㄤ', hint:'ㄢ 和 ㄤ 聽起來很像，仔細聽：哪一個是糖果的 ㄤ？',
              voice:['哪一個是糖果的','ㄤ'], retry:'差一點點！再聽一次', win:['ㄤ','糖果'] },
  t5: { text:'哪一個是燈的 ㄥ？', voice:['哪一個是燈的','ㄥ'], show:'💡' },
  blends: [{a:'ㄇ',b:'ㄣ',ch:'門',e:'🚪'},{a:'ㄊ',b:'ㄤ',ch:'糖',e:'🍬'},{a:'ㄉ',b:'ㄥ',ch:'燈',e:'💡'},
           {a:'ㄆ',b:'ㄢ',ch:'盤',e:'🍽️'},{a:'ㄕ',b:'ㄢ',ch:'山',e:'⛰️'},{a:'ㄈ',b:'ㄥ',ch:'風',e:'🌬️'}],
  song: [['ㄢ','ㄢㄢㄢ，安全帽戴頭上'],['ㄣ','ㄣㄣㄣ，大門慢慢開'],['ㄤ','ㄤㄤㄤ，糖果甜又甜'],['ㄥ','ㄥㄥㄥ，小燈亮晶晶']],
  battle: [
    {t:'T1',ans:'ㄢ',opts:['ㄢ','ㄣ']}, {t:'T1',ans:'ㄥ',opts:['ㄥ','ㄤ']},
    {t:'T2',ans:'ㄤ',opts:['ㄤ','ㄢ','ㄊ']}, {t:'T2',ans:'ㄣ',opts:['ㄣ','ㄥ','ㄇ']},
    {t:'T3',ex:'糖果'}, {t:'T3',ex:'門'},
    {t:'T5',ans:'ㄥ',opts:['ㄥ','ㄣ','ㄉ']},
    {t:'T6',blend:'門'}, {t:'T6',blend:'糖'},
    {t:'T7',blend:'燈',opts:['ㄉㄥ','ㄉㄣ','ㄉㄤ']}
  ]
};

// 第 10 關：雷音寺（大結局）。新符號只有 ㄦ，加上前 36 音總複習。六耳獼猴（假悟空）在雷音寺辨真假：
// 8 題「揭開破綻」（每答對一個：露出小耳朵／金光一照，答錯不倒退）＋2 題真假對決（金光照他）＋唐僧念經＝11 題（沿用過河骨架 kind:'reveal'）。
// 結局：六耳獼猴認輸 → 唐僧「我們取到經了！謝謝大家。」＋真經卷軸 → 取經大合影 → 印章＋「取經成功」貼紙，六耳獼猴搬進水簾洞。
// 語音：全部待 Freddy 錄（record-lines.json 的 L10-xx），缺檔退回裝置語音。正式圖 12 張已接入 img/。
const LEVEL10 = {
  id: 10, name: '雷音寺', syms: ['ㄦ'], bg: 'img/bg-leiyin.jpg', bgBattle: 'img/bg-leiyin-battle.jpg',
  stickerName: '雷音寺學會了', clearSticker: '取經成功', sticker: 'img/sticker-level10.png', stamp: 'img/stamp-level10.png', ending: 'scripture',
  pool: [LEVEL1,LEVEL2,LEVEL3,LEVEL4,LEVEL5,LEVEL6,LEVEL7,LEVEL8,LEVEL9].flatMap(l=>l.syms).concat('ㄦ'), // 總複習：干擾選項從 37 音裡抽
  pictureAsk: '你看，哪一個才是真悟空？', pictureHero: 'monster',
  monster: { name: '六耳獼猴', faces: IMG.liuer, img: IMG.liuer.normal,
    intro: '我才是真悟空！', intro2: '你是假的！我們用注音來認一認。',
    oops: '再仔細聽一聽。', surrender: '哇，好多個悟空！我認輸了，我是六耳獼猴。', hello: '我想搬去水簾洞，和大家當朋友！', catchme: '我才是真悟空！' },
  intro: '這一關，你和悟空一起辨真假。',
  river: { kind: 'reveal', n: 8, lbl: '🔍 辨真假', end: '🌟 真假對決', good: '好棒！露出一個破綻！', arrive: '八個破綻都露出來了！假悟空現形了！', oops: '再仔細聽一聽。', oopsWho: '悟空',
    say: {2:'有破綻了！', 4:'金光一照！', 6:'快認出來了！', 8:'假悟空現形了！'} },
  sentence: [['六','ㄌㄧㄡˋ'],['耳','ㄦˇ'],['獼','ㄇㄧˊ'],['猴','ㄏㄡˊ'],['愛','ㄞˋ'],['學','ㄒㄩㄝˊ'],['悟','ㄨˋ'],['空','ㄎㄨㄥ'],['，',''],
             ['耳','ㄦˇ'],['朵','ㄉㄨㄛˇ'],['和','ㄏㄜˊ'],['兒','ㄦˊ'],['童','ㄊㄨㄥˊ'],['來','ㄌㄞˊ'],['看','ㄎㄢˋ'],['。','']],
  sentenceText: '六耳獼猴愛學悟空，耳朵和兒童來看。',
  sceneItems: [{e:'🐒',w:'六耳獼猴'},{e:'👂',w:'耳朵'},{e:'🧒',w:'兒童'}],
  words: [{w:'耳朵',e:'👂',ch:'耳'},{w:'兒童',e:'🧒',ch:'兒'}],
  memo: { 'ㄦ':{e:'👂',w:'耳朵',say:'耳朵'} },
  // 例詞：ㄦ 的耳朵、兒童＋前九關全部例詞（T3 總複習抽考用）
  examples: [{w:'耳朵',e:'👂',s:'ㄦ'},{w:'兒童',e:'🧒',s:'ㄦ'}, ...[LEVEL1,LEVEL2,LEVEL3,LEVEL4,LEVEL5,LEVEL6,LEVEL7,LEVEL8,LEVEL9].flatMap(l=>l.examples)],
  symTag: '耳 = ㄦˇ　兒 = ㄦˊ', symOrder: ['ㄦ'],
  // 比一比：ㄦ 和 ㄜ 聽起來有點像，只用聽、不描述字形
  contrast: { opts:['ㄜ','ㄦ'], ans:'ㄦ', hint:'ㄦ 和 ㄜ 聽起來有點像，仔細聽：哪一個是耳朵的 ㄦ？',
              voice:['哪一個是耳朵的','ㄦ'], retry:'差一點點！再聽一次', win:['ㄦ','耳朵'] },
  t5: { text:'哪一個是耳朵的 ㄦ？', voice:['哪一個是耳朵的','ㄦ'], show:'👂' },
  // 拼音步驟＝取經總複習拼讀：前九關各挑一個經典拼音詞（都有圖、有音檔）
  blendTitle: '取經總複習拼讀',
  blends: [{a:'ㄇ',b:'ㄨ',ch:'木',e:'🪵'},{a:'ㄆ',b:'ㄚ',ch:'爬',e:'🧗'},{a:'ㄉ',b:'ㄚ',ch:'大',e:'🐘'},
           {a:'ㄐ',b:'ㄧ',ch:'雞',e:'🐔'},{a:'ㄒ',b:'ㄧ',ch:'西',e:'🍉'},{a:'ㄊ',b:'ㄤ',ch:'糖',e:'🍬'}],
  song: [['ㄦ','ㄦㄦㄦ，小耳朵仔細聽'],['ㄦ','花果山出發，一路學注音'],['ㄦ','妖怪變朋友，大家一起走'],['ㄦ','來到雷音寺，取經成功了']],
  battle: [
    {t:'T1',ans:'ㄦ',opts:['ㄦ','ㄜ']}, {t:'T3',ex:'耳朵'},
    {t:'T2',ans:'ㄆ',opts:['ㄆ','ㄅ','ㄇ']}, {t:'T3',ex:'大象'},
    {t:'T2',ans:'ㄍ',opts:['ㄍ','ㄎ','ㄏ']}, {t:'T3',ex:'西瓜'},
    {t:'T2',ans:'ㄕ',opts:['ㄕ','ㄗ','ㄖ']},
    {t:'T5',ans:'ㄦ',opts:['ㄦ','ㄜ','ㄛ']},
    {t:'T2',ans:'ㄞ',opts:['ㄞ','ㄟ','ㄠ']},
    {t:'T7',blend:'雞',opts:['ㄐㄧ','ㄐㄩ','ㄑㄧ']}
  ]
};
// 依地圖順序排（第 i 個對應 STATIONS[i]）；沒列在這裡的站仍鎖住
const LEVELS = [LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5, LEVEL6, LEVEL7, LEVEL8, LEVEL9, LEVEL10];

// ===== 水簾洞：37 音卡片（[注音, 卡片詞, 缺圖時的 emoji]；詞見 design/cards-37.md，圖 img/cards/<注音>.png，缺圖自動退回 emoji）=====
const CARDS = [['ㄅ','爸爸','👨'],['ㄆ','葡萄','🍇'],['ㄇ','媽媽','👩'],['ㄈ','飛機','✈️'],['ㄉ','大象','🐘'],['ㄊ','兔子','🐰'],['ㄋ','牛奶','🥛'],['ㄌ','老虎','🐯'],['ㄍ','狗狗','🐶'],['ㄎ','恐龍','🦖'],['ㄏ','蝴蝶','🦋'],['ㄐ','雞蛋','🥚'],['ㄑ','氣球','🎈'],['ㄒ','西瓜','🍉'],['ㄓ','蜘蛛','🕷️'],['ㄔ','車子','🚗'],['ㄕ','獅子','🦁'],['ㄖ','熱狗','🌭'],['ㄗ','嘴巴','👄'],['ㄘ','草莓','🍓'],['ㄙ','傘','🌂'],['ㄧ','衣服','👕'],['ㄨ','烏龜','🐢'],['ㄩ','雨傘','☂️'],['ㄚ','阿公','👴'],['ㄛ','蘑菇','🍄'],['ㄜ','鵝','🦢'],['ㄝ','椰子','🥥'],['ㄞ','愛心','❤️'],['ㄟ','杯子','🥤'],['ㄠ','桃子','🍑'],['ㄡ','玩偶','🧸'],['ㄢ','安全帽','⛑️'],['ㄣ','門','🚪'],['ㄤ','糖果','🍬'],['ㄥ','燈','💡'],['ㄦ','耳朵','👂']].map(([s,w,e])=>({s,w,e}));
const CAVE_GROUPS = [{id:'initial',name:'聲母',list:CARDS.slice(0,21).map(c=>c.s)},{id:'medial',name:'介音',list:['ㄧ','ㄨ','ㄩ']},{id:'final',name:'韻母',list:CARDS.slice(24).map(c=>c.s)}];
const CAVE_SHOP = [ // 兌換：slot＝部位／分頁（outfit 衣服／hat 頭飾／hand 手持／mount 座騎／acc 配飾／pet 小寵物／deco 裝飾；不同部位可同時穿戴）；價格 cost 只改這裡（蟠桃每關最多 3 顆；武器 3–5、和戰袍同級）。圖先用 emoji／暫代 PNG，img 有檔就換成圖
  {id:'hat', slot:'hat', name:'悟空的帽子', cost:2, e:'🎩', img:'img/wardrobe/hat.png'},
  {id:'robe', slot:'outfit', name:'悟空的戰袍', cost:3, e:'🥋', img:'img/wardrobe/outfit-robe-stand.png'},
  {id:'lantern', slot:'deco', name:'洞口燈籠', cost:2, e:'🏮', img:'img/shop/lantern.png'},
  {id:'flowers', slot:'deco', name:'水邊花叢', cost:3, e:'🌸', img:'img/shop/flowers.png'},
  {id:'glow', slot:'hand', name:'閃亮金箍棒', cost:3, e:'✨', img:'img/wardrobe/glow.png'},
  {id:'cloud', slot:'mount', name:'筋斗雲', cost:5, e:'☁️', img:'img/wardrobe/cloud.png'},
  {id:'fan', slot:'hand', name:'小蒲扇', cost:3, e:'🪭', img:'img/wardrobe/fan.png'},
  {id:'bell', slot:'acc', name:'金鈴', cost:4, e:'🔔', img:'img/wardrobe/bell.png'},
  // v1.4.56 毛毛新裝備（價格與現有同級：衣服 3–5、頭飾 2–4、配飾 4、寵物 5；每關最多 3 顆蟠桃）
  {id:'armor', slot:'outfit', name:'美猴王金甲', cost:5, e:'🛡️', img:'img/wardrobe/outfit-armor-stand.png'},
  {id:'crown', slot:'hat', name:'鳳翅紫金冠', cost:4, e:'👑', img:'img/wardrobe/crown.png'},
  {id:'gourd', slot:'acc', name:'小金葫蘆', cost:4, e:'🏺', img:'img/wardrobe/gourd.png'},
  {id:'pmonkey', slot:'pet', name:'小猴寶寶', cost:5, e:'🐵', img:'img/wardrobe/pet-monkey.png'},
  {id:'pdragon', slot:'pet', name:'小金龍', cost:5, e:'🐲', img:'img/wardrobe/pet-dragon.png'}];
// 商店／衣櫃分頁（只用圖示，小孩不用識字）
// pet 分頁：CAVE_SHOP 裡還沒有 slot:'pet' 的商品時整個分頁隱藏（cave.js 的 tabsFor），避免小孩看到空白頁
const SHOP_TABS = [{id:'outfit',icon:'👘'},{id:'hat',icon:'🎩'},{id:'hand',icon:'🪄'},{id:'mount',icon:'☁️'},{id:'acc',icon:'🔔'},{id:'pet',icon:'🐒'},{id:'deco',icon:'🏮'}];
const WARD_TABS = SHOP_TABS.filter(t=>t.id!=='deco');
// 換裝設定（位置全是百分比：相對悟空那張圖的寬高；x,y＝疊圖「中心」，w＝疊圖寬度占悟空圖寬的 %）
// 設計：悟空的基本款（wukong-*.png）本來就拿著金箍棒，所以「原本的樣子」＝預設衣服＋預設金箍棒；
//  · 衣服（outfit）＝整張悟空換圖，戰袍 6 姿勢（stand/happy/point/cast/spin/trapped）都有圖；沒有的姿勢才退回預設圖
//  · 帽子（hat）＝透底疊圖，頭的位置依姿勢不同（pose 覆蓋），沒列的姿勢用 at
//  · 武器（weapon）＝不取代原本的金箍棒，是「加上去」的款式：閃亮金箍棒（星光環繞）、筋斗雲（腳下，under）、小蒲扇、金鈴（在身旁）；每個姿勢位置相同（身旁／腳下）
//  · under:true 畫在悟空後面；skip:[姿勢] 該姿勢不畫（trapped 被壓在石頭裡，不畫筋斗雲）
const WARDROBE = {
  outfit:{ robe:{ img:Object.fromEntries(['stand','happy','point','cast','spin','trapped'].map(p=>[p,'img/wardrobe/outfit-robe-'+p+'.png'])) },
    armor:{ img:Object.fromEntries(['stand','happy','point','cast','spin','trapped'].map(p=>[p,'img/wardrobe/outfit-armor-'+p+'.png'])) } }, // 美猴王金甲：6 姿勢整張換圖（尺寸同 wukong-<pose>.png）
  hat:{ hat:{ src:'img/wardrobe/hat.png', at:{x:57,y:3,w:50}, pose:{stand:{x:57,y:3,w:50}, happy:{x:53,y:4,w:38}, point:{x:42,y:3,w:38}, cast:{x:44,y:3,w:34}, spin:{x:47,y:4,w:34}, trapped:{x:51,y:5,w:40}} },
    // 鳳翅紫金冠 772×440：中間冠身約占寬 57%、兩根長翎羽向外彎。anchor 在「冠底」（css .og.crown translate(-50%,-100%)），y＝冠底落在額頭髮際上方；w＝冠寬（冠身約等於頭寬，翎羽在頭兩側往外）
    crown:{ src:'img/wardrobe/crown.png', at:{x:57,y:18.7,w:95}, pose:{stand:{x:57,y:18.7,w:95}, happy:{x:53,y:20.9,w:72}, point:{x:42,y:20.7,w:72}, cast:{x:44,y:22.6,w:64.5}, spin:{x:47,y:24.2,w:64.5}, trapped:{x:51,y:33.2,w:76}} } },
  // 武器疊圖大小依姿勢圖寬度換算（各姿勢圖寬不同：stand 276、point 406、happy 387、cast 496、spin 512、trapped 596，高都 512），讓實際大小在各姿勢一致
  hand:{ // 手持（不取代原本的金箍棒，是加上去的）
    glow:{ src:'img/wardrobe/glow.png', under:true, at:{x:17,y:59,w:90,k:1.5,rot:-6.6}, skip:['trapped'], pose:{stand:{x:17,y:59,w:90,k:1.5,rot:-6.6}, point:{x:10,y:59,w:59,k:1.5,rot:-6.6}, happy:{x:12,y:35,w:57,k:1.5,rot:13}, cast:{x:21,y:57,w:48,k:1.5,rot:-23}, spin:{x:50,y:45,w:66}} }, // 星光環畫在悟空後面（不擋臉），壓扁拉長成細橢圓（k＝縱向放大、rot＝轉角度）圈住他手上那根金箍棒（量過各姿勢棒子的中心、長度、傾斜）
    fan:{ src:'img/wardrobe/fan.png', at:{x:122,y:66,w:32}, pose:{stand:{x:122,y:66,w:32}, point:{x:92,y:68,w:28}, happy:{x:88,y:70,w:30}, cast:{x:84,y:68,w:23}, spin:{x:88,y:72,w:22}, trapped:{x:88,y:76,w:19}} },
  },
  mount:{ // 座騎：畫在悟空後面；裝上筋斗雲時悟空整個（含疊圖）會輕輕飄浮，答對／施法有專屬動作（game.js wkRide）
    cloud:{ src:'img/wardrobe/cloud.png', at:{x:50,y:97,w:105}, under:true, skip:['trapped'], pose:{stand:{x:50,y:97,w:105}, point:{x:50,y:97,w:72}, happy:{x:50,y:97,w:76}, cast:{x:50,y:97,w:60}, spin:{x:50,y:97,w:58}} },
  },
  acc:{ // 配飾（和座騎、手持互不衝突）
    bell:{ src:'img/wardrobe/bell.png', at:{x:93,y:58,w:26}, pose:{stand:{x:93,y:58,w:26}, point:{x:80,y:62,w:18}, happy:{x:93,y:24,w:19}, cast:{x:84,y:60,w:15}, spin:{x:86,y:70,w:14}, trapped:{x:92,y:52,w:12}} },
    gourd:{ src:'img/wardrobe/gourd.png', at:{x:86,y:68,w:18}, pose:{stand:{x:86,y:68,w:18}, point:{x:72,y:70,w:11}, happy:{x:76,y:62,w:11}, cast:{x:70,y:68,w:9}, spin:{x:68,y:72,w:9}, trapped:{x:90,y:60,w:7}} } }, // 掛在腰帶旁（金鈴同部位，二選一）
  // 小寵物（預留，目前沒商品）：毛毛交圖後在這裡加 id:{src, at:{x,y,w}, pose:{stand:{…},…}, under?:true, skip?:[…]}，再到 CAVE_SHOP 加 {slot:'pet'}；位置規則同其他疊圖（%，相對悟空圖）
  // 小寵物：站在悟空左側、一起飄浮（css .og.pet petFloat）、答對跳一下（.wk.petjump）；trapped（被壓住）不畫；地圖小圖用 pose 'map'（右側、縮小）
  pet:{
    pmonkey:{ src:'img/wardrobe/pet-monkey.png', at:{x:-23,y:74,w:41}, skip:['trapped'], pose:{stand:{x:-23,y:74,w:41}, point:{x:-18,y:74,w:28}, happy:{x:-18,y:74,w:29}, cast:{x:-15,y:74,w:23}, spin:{x:-13,y:74,w:23}, map:{x:112,y:80,w:36}} },
    pdragon:{ src:'img/wardrobe/pet-dragon.png', at:{x:-23,y:66,w:41}, skip:['trapped'], pose:{stand:{x:-23,y:66,w:41}, point:{x:-18,y:66,w:28}, happy:{x:-18,y:66,w:29}, cast:{x:-15,y:66,w:23}, spin:{x:-13,y:66,w:23}, map:{x:112,y:72,w:36}} } } };
// 大地圖隊伍圖（有檔就用；沒檔：悟空用 wukong-stand 加金色棒，唐僧用 tangseng-rest）
const MAPIMG = {wukongStaff:'img/map/wukong-staff.png', tangFollow:'img/map/tangseng-follow.png', tangBaima:'img/map/tangseng-baima.png', bajie:'img/bajie.png', wujing:'img/wujing.png'}; // 悟空拿棒、唐僧跟著走、第 3 關過關後唐僧騎白龍馬（占位 SVG→PNG）
// 蟠桃門檻：total 題（10 或 11）、first 第一輪答對題數 → 1～3 顆
function peachTier(first, total){ const hi=total>10?10:9, mid=total>10?7:6; return first>=hi?3:first>=mid?2:1; }
