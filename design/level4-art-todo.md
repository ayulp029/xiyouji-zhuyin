# 第 4 關缺圖清單（v1.4.23-test 更新）

**已有官方圖（img/incoming/level4/ 已接入）**：bajie、pig-normal／hide／sleepy／tame、bg-gaolao、bg-gaolao-battle、memory-g／k／h／j（來源 400×400）、stamp-level4、sticker-level4、map/station-4、carrot、baozi-big。

**v1.4.23-test 已接入（毛毛交、Freddy 17:38 驗收，img/ 同名覆蓋，雜湊與 img/incoming/level4 一致）**：例詞 8（ex-狗狗、鴿子、恐龍、褲子、蝴蝶、火車、雞蛋、橘子）、拼音 6（blend-呼、鼓、雞、卡、哈、哭）。褲子偏窄長、火車偏橫長，`.pic` 為 `object-fit:contain`，不變形。下表為歷史紀錄，**已不再是占位**。

**本批沒提供、先用占位**（`tools-l4/make_placeholders.py` 產生，同名檔，正式圖覆蓋即可；占位是圓角色塊＋大字）：

| 類別 | 檔名 | 說明 |
|---|---|---|
| 例詞 8 | ex-狗狗、ex-鴿子、ex-恐龍、ex-褲子、ex-蝴蝶、ex-火車、ex-雞蛋、ex-橘子（.png，512×512） | 與前兩關例詞圖同風格 |
| 拼音 6 | blend-呼、blend-鼓、blend-雞、blend-卡、blend-哈、blend-哭（.png，512×512） | 教學 3 個＋對戰用 |

**其他仍是占位／暫代**
- 地圖隊伍的八戒直接用 bajie.png（420×512）縮小；若要小圖版請另畫 `map/bajie.png`（`MAPIMG.bajie` 指定）。
- 追趕菜排：CSS 畫（高麗菜圓點），不需圖。
- 水簾洞八戒小圖：用 bajie.png。
- `map-10.svg`、隊伍精靈沿用前一關說明（占位）。
