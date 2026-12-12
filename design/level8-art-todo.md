# 第 8 關：號山 美術占位與待補清單（v1.4.31-test）

占位由 `tools-l8/make_placeholders.py` 產生（PIL 色塊＋大字），**檔名就是正式檔名，正式圖覆蓋同名檔即可**；既有舊檔（如 `ex-貓咪.png`）不覆蓋。
**一律不畫真火、不畫燒傷／嚇人表情**：火花是「閃亮亮的假火」（金黃星形亮片），只會劈啪響。

## 角色
- 火火 4 表情 `img/huo-{normal,laugh,cheeky,tame}.png`（高 512、寬不同）：愛玩仙女棒的小火花男孩，頭上一撮金黃亮片頭髮（不是火焰），愛炫耀；laugh＝得意（被說火花不好看會嘟嘴＝cheeky）；tame＝放下仙女棒。**角色正式圖未定，風格樣張未接入。**
- 沙僧提水桶：沿用既有 `img/wujing.png`（水桶另畫）。

## 背景（2 張）
- `bg-haoshan.jpg`（教學）、`bg-haoshan-battle.jpg`（對戰／熄火花，上半是山路）。目前兩張占位漸層，可先做 1 張（battle）兩處共用，但需先改 `LEVEL8.bg`。

## 道具
- `img/spark.png`：小火花（可複製 8 顆，金黃星形亮片，透底）
- `img/bucket.png`：水桶（沙僧提的）
- `img/sparkler.png`：仙女棒（火火手拿，會縮小，CSS 控制 scale）
- `img/lamp.png`：小燈（結局、洞口玩的安全小燈）

## 學習圖
- 記憶圖 4：`memory-ai.png`（愛心）、`memory-ei.png`（杯子）、`memory-ao.png`（桃子）、`memory-ou.png`（玩偶）
- 例詞 8：`ex-愛心.png` `ex-杯子.png` `ex-桃子.png` `ex-玩偶.png` `ex-海.png` `ex-黑.png` `ex-豆子.png`（＋既有 `ex-貓咪.png` 沿用）
- 拼音 6：`blend-{杯,桃,貓,豆,來,黑}.png`（貓、杯、桃教學前 3 個）

## 獎勵／地圖
- `stamp-level8.png`（號山印章）、`sticker-level8.png`（貼紙「小火花」）、`sticker-bucket.png`（紀念品「小水桶」，做成可蒐集貼紙，目前只存檔 id「小水桶」並顯示圖）、`map/station-8.png`（地圖第 8 站）

## 仍待毛毛（v1.4.44-test）
- 第 8 關正式美術已整合（blend 6、ex 7、bucket、lamp、memory 4、spark、sparkler、stamp、sticker×2、bg×2、map/station-8）；火火 4 表情沿用。本關無缺圖。
- **正式花果山站點圖示 `img/map/station-1.png`**：目前是從 `bg-huaguoshan.jpg`（山＋瀑布）裁的圓形暫代，請毛毛畫與 station-2~8 同風格的正式圖（512×512 透底）。
