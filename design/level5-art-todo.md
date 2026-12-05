# 第 5 關缺圖清單（v1.4.26-test）

**v1.4.26 已接入 22 張毛毛驗收的非角色官方圖（背景 2、記憶圖 4、例詞 8、拼音 5、印章、貼紙、地圖站圖，見下表標「已接入」）；角色圖（沙沙 4 表情、沙悟淨）仍是占位**（`tools-l5/make_placeholders.py` 產生，檔名就是正式檔名；正式圖覆蓋 img/ 同名檔即可，不必改程式。占位是圓角色塊＋大字／簡單圖形）。
**`img/incoming/level5/style-samples/`（shasha-a/b/c、wujing-a/b/c、preview.png、raw/）是風格樣張，不是已驗收圖，本輪未接入**，也不要複製到 img/。

| 類別 | 檔名 | 說明 |
|---|---|---|
| 沙沙 4 表情 | `sand-normal/laugh/cheeky/tame.png` | 害羞沙堆怪；同高 512、寬度可不同（CSS 以高度對齊） |
| 沙悟淨 | `wujing.png` | 挑擔子（不戴骷髏項鍊），結局＋地圖隊伍＋水簾洞小圖共用 |
| 背景 2（**已接入 v1.4.26**） | `bg-liusha.jpg`（教學）、`bg-liusha-battle.jpg`（搭橋，上半部是河面） | 流沙河；搭橋場景用 battle 圖上半部 |
| 記憶圖 4（**已接入 v1.4.26**） | `memory-q/x/zh/ch.png`（氣球、西瓜、蜘蛛、車子） | （蜘蛛已由毛毛完成） |
| 例詞 8（**已接入 v1.4.26**） | `ex-氣球/企鵝/西瓜/香蕉/蜘蛛/竹子/車子/翅膀.png` | （蜘蛛已由毛毛完成） |
| 拼音 5（**已接入 v1.4.26**） | `blend-七/西/竹/茶/出.png` | 教學前 3 個＋對戰用 |
| 印章貼紙（**已接入 v1.4.26**） | `stamp-level5.png`、`sticker-level5.png`（小沙堡） | |
| 地圖圖示（**已接入 v1.4.26**） | `map/station-5.png`（512×512） | |
| 沙堡 | 沙堆／沙堡（目前 CSS 畫） | 若要正式圖另開 `sandcastle.png`，CSS 再接 |

**不是缺圖（沿用舊圖）**：悟空各姿勢、唐僧、白龍馬（含 `map/tangseng-baima.png`，仍是占位 SVG→PNG）、`map/wukong-staff`、八戒。木板用 CSS 畫，不需圖。
地圖 `map-10.svg` 仍是占位，第 5 站位置已存在。
