// v1.4.51 商店分類＋衣櫃換裝 E2E（390×844；買武器／衣服／帽子→衣櫃換裝→換回→重新載入仍在→地圖也套用；另截兒歌逐句畫面）
// 用法：SHOT_DIR=/tmp/xiyouji-level3 node tests/e2e-wardrobe.mjs
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e.mjs
//   瀏覽器：預設用 playwright 內建 chromium；找不到時改用 CHROME_PATH 或系統的 google-chrome / chromium
// 產出：SHOT_DIR/screenshot-cave.png、screenshot-map.png（1180x820 @2x）
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.SHOT_DIR || path.join('/tmp','xiyouji-level3');
fs.mkdirSync(OUT, { recursive: true });

// ---------- 找 playwright ----------
async function loadPlaywright(){
  for(const t of [process.env.PLAYWRIGHT_MODULE, 'playwright']){ if(!t) continue; try{ return await import(t); }catch(e){} }
  const req = createRequire(import.meta.url);
  const dirs = [path.join(os.tmpdir(), 'pw'), '/usr/local/lib', '/usr/lib', path.join(os.homedir(), '.npm-global/lib')];
  try{ dirs.push(req('child_process').execSync('npm root -g').toString().trim()); }catch(e){}
  for(const d of dirs){ for(const name of ['playwright', 'playwright-core']){
    for(const base of [path.join(d, 'node_modules', name), path.join(d, name)]){
      if(fs.existsSync(base)){ try{ return req(base); }catch(e){} }
    } } }
  try{ return await import('playwright-core'); }catch(e){}
  throw new Error('找不到 playwright，請先 npm i -g playwright，或設定 PLAYWRIGHT_MODULE');
}
const pw = await loadPlaywright();
const chromium = pw.chromium || (pw.default && pw.default.chromium);

async function launch(){
  try{ return await chromium.launch({ headless: true }); }catch(e){ /* 版本對不上的話改用系統瀏覽器 */ }
  const cands = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const cache = path.join(os.homedir(), '.cache/ms-playwright');
  if(fs.existsSync(cache)) for(const d of fs.readdirSync(cache).filter(x=>/^chromium-\d+/.test(x)).sort().reverse())
    cands.push(path.join(cache, d, 'chrome-linux64/chrome'), path.join(cache, d, 'chrome-linux/chrome'));
  for(const p of cands){ if(p && fs.existsSync(p)){ try{ return await chromium.launch({ headless: true, executablePath: p }); }catch(e){} } }
  throw new Error('無法啟動 chromium');
}

// ---------- 靜態伺服器（audio 要用 http 才能 fetch）----------
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.png':'image/png', '.jpg':'image/jpeg', '.mp3':'audio/mpeg', '.json':'application/json' };
const server = http.createServer((req, res)=>{
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if(p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if(!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r=>server.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${server.address().port}/index.html`;


// ---------- 小工具 ----------
const errors = [], fails = [];
const ok = (c, m)=>{ if(c) console.log('  ✓', m); else { fails.push(m); console.log('  ✗ FAIL', m); } };
const SAVE = 'xiyou-zhuyin-v1';
const CTX = { viewport:{ width:390, height:844 }, deviceScaleFactor:2, hasTouch:true, isMobile:true, locale:'zh-TW' };
const watch = (page, tag)=>{ page.on('pageerror', e=>errors.push(`[${tag}] pageerror: ${e.message}`));
  page.on('console', m=>{ if(m.type() === 'error' && !/status of 404/.test(m.text())) errors.push(`[${tag}] console.error: ${m.text()}`); }); };
const lv = p=>({ learned:true, cleared:true, stamps:2, peaches:p });
async function newPage(browser, seed){
  const ctx = await browser.newContext(CTX); const page = await ctx.newPage(); watch(page, 'p');
  await page.addInitScript(([k, v])=>{ if(v && !localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(v)); }, [SAVE, seed]);
  await page.goto(URL0); return { ctx, page };
}
const stubSay = page=>page.evaluate(()=>{ window.__said = []; window.say = p=>{ window.__said.push([].concat(p).join('|')); return Promise.resolve(true); }; });
const waitPhase = (page, p, t=15000)=>page.waitForFunction(x=>document.body.dataset.phase===x, p, { timeout:t });
const readSave = page=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)), SAVE);
const shot = (page, n)=>page.screenshot({ path: path.join(OUT, n) });
const cnt = (page, sel)=>page.locator(sel).count();
const wkSrc = (page, sel)=>page.evaluate(s=>document.querySelector(s+' .wk-img').getAttribute('src'), sel);
async function buy(page, tab, id){
  await page.click('#shopbtn'); await waitPhase(page, 'shop');
  await page.click(`.stab[data-t="${tab}"]`); await page.click(`.shop-item[data-id="${id}"]`); await page.click('#buy'); await waitPhase(page, 'cave');
}
const browser = await launch();
try{
  // 8 關各 3 顆＝24 顆；第 1、2 關過關有金箍棒、唐僧
  const levels = Object.fromEntries([1,2,3,4,5,6,7,8].map(i=>[i, lv(3)]));
  console.log('A. 買武器／衣服／帽子');
  { const { ctx, page } = await newPage(browser, { levels, stickers:[] }); await stubSay(page);
    await page.click('#go'); await page.waitForSelector('.party'); ok(await cnt(page, '.wk-m.dressed') === 0, '一開始地圖悟空沒穿戴（拿棒原圖）');
    await page.click('#cavego'); await waitPhase(page, 'cave'); await page.waitForTimeout(500);
    ok(await cnt(page, '#wardbtn') === 1, '水簾洞有衣櫃鈕');
    await page.click('#shopbtn'); await waitPhase(page, 'shop');
    ok(await cnt(page, '#stabs .stab') === 4, '商店 4 個圖示分頁（帽子／衣服／武器／裝飾）');
    ok(await cnt(page, '.shop-item') === 1, '帽子頁 1 項');
    await page.click('.stab[data-t="weapon"]');
    ok(await cnt(page, '.shop-item') === 4, '武器頁 4 項（閃亮金箍棒／筋斗雲／小蒲扇／金鈴）');
    const costs = await page.evaluate(()=>CAVE_SHOP.filter(x=>x.slot==='weapon').map(x=>x.cost));
    ok(costs.every(c=>c>=3&&c<=5), '武器價 3–5：' + costs.join(','));
    await page.click('.stab[data-t="deco"]'); ok(await cnt(page, '.shop-item') === 2, '裝飾頁 2 項（燈籠、花叢）');
    await page.click('.stab[data-t="weapon"]'); await page.waitForTimeout(300); await shot(page, 'shop-390x844.png');
    await page.click('#shopx'); await waitPhase(page, 'cave');
    await buy(page, 'hat', 'hat'); ok(await cnt(page, '#cavewk .og.hat') === 1, '買帽子→洞裡悟空戴帽（疊圖）');
    const before = await wkSrc(page, '#cavewk');
    await buy(page, 'outfit', 'robe'); const after = await wkSrc(page, '#cavewk');
    ok(before !== after && /outfit-robe-stand/.test(after), '買戰袍→悟空整張圖換成戰袍：' + after);
    await buy(page, 'weapon', 'cloud'); ok(await cnt(page, '#cavewk .wk-under .og.cloud') === 1, '買筋斗雲→腳下有雲（畫在悟空後面）');
    await buy(page, 'weapon', 'glow'); ok(await cnt(page, '#cavewk .og.glow') === 1 && await cnt(page, '#cavewk .og.cloud') === 0, '武器只能穿一件：換成閃亮金箍棒、雲拿掉');
    await buy(page, 'weapon', 'fan'); await buy(page, 'weapon', 'bell');
    let sv = await readSave(page);
    ok(sv.cave.spent === 20 && sv.cave.owned.length === 6, '花了 20 顆（2+3+5+3+3+4）、擁有 6 件：' + sv.cave.owned);
    ok(sv.cave.equip && sv.cave.equip.outfit === 'robe' && sv.cave.equip.hat === 'hat' && sv.cave.equip.weapon === 'bell', '存檔 equip：' + JSON.stringify(sv.cave.equip));
    ok(sv.levels[1].peaches === 3, '各關蟠桃紀錄不變');

    console.log('B. 衣櫃換裝');
    await page.click('#wardbtn'); await waitPhase(page, 'ward');
    ok(await cnt(page, '#ward .ward-pv .wk') === 1, '衣櫃有悟空大圖');
    ok(/outfit-robe-stand/.test(await wkSrc(page, '#wardpv')) && await cnt(page, '#wardpv .og.hat') === 1 && await cnt(page, '#wardpv .og.bell') === 1, '預覽＝目前穿戴（戰袍＋帽子＋金鈴）');
    ok(await cnt(page, '#wtabs .stab') === 3, '衣櫃 3 個圖示分頁（衣服／帽子／武器）');
    ok(await cnt(page, '#ward .ward-item') === 2 && await cnt(page, '#ward .ward-item.worn') === 1, '衣服頁：原本的樣子＋戰袍，已穿 1 件');
    await page.click('.stab[data-t="weapon"]');
    ok(await cnt(page, '#ward .ward-item') === 5, '武器頁：脫掉＋4 件');
    await page.waitForTimeout(300); await shot(page, 'wardrobe-390x844.png');
    await page.click('#ward .ward-item[data-id="fan"]'); await waitPhase(page, 'ward');
    ok(await cnt(page, '#wardpv .og.fan') === 1 && await cnt(page, '#wardpv .og.bell') === 0, '點小蒲扇→換上、金鈴脫下');
    await page.click('#ward .ward-item[data-id=""]');
    ok(await cnt(page, '#wardpv .og.weapon') === 0, '點「脫掉」→沒有武器（回到原本拿金箍棒）');
    await page.click('.stab[data-t="hat"]'); await page.click('#ward .ward-item[data-id=""]');
    ok(await cnt(page, '#wardpv .og.hat') === 0, '帽子脫掉');
    await page.click('.stab[data-t="outfit"]'); await page.click('#ward .ward-item[data-id="default"]');
    ok(await wkSrc(page, '#wardpv') === 'img/wukong-stand.png', '衣服換回原本的樣子（預設圖）');
    await page.click('#ward .ward-item[data-id="robe"]'); ok(/outfit-robe/.test(await wkSrc(page, '#wardpv')), '舊衣服留在衣櫃，可再換上');
    await page.click('.stab[data-t="weapon"]'); await page.click('#ward .ward-item[data-id="cloud"]');
    await page.click('.stab[data-t="hat"]'); await page.click('#ward .ward-item[data-id="hat"]');
    await page.click('#wardx'); await waitPhase(page, 'cave');
    ok(await cnt(page, '#cavewk .og.hat') === 1 && await cnt(page, '#cavewk .og.cloud') === 1 && /outfit-robe/.test(await wkSrc(page, '#cavewk')), '回水簾洞：悟空＝戰袍＋帽子＋筋斗雲');
    await page.waitForTimeout(400); await shot(page, 'wardrobe-cave-390x844.png');
    sv = await readSave(page);
    ok(JSON.stringify(sv.cave.equip) === JSON.stringify({outfit:'robe',hat:'hat',weapon:'cloud'}), '存檔 equip 更新：' + JSON.stringify(sv.cave.equip));

    console.log('C. 重新載入＋地圖＋其他畫面');
    await page.reload(); await waitPhase(page, 'start');
    ok(/outfit-robe/.test(await wkSrc(page, '#wks')) && await cnt(page, '#wks .og.hat') === 1, '重新載入：開始畫面的悟空仍穿戴（存檔）');
    await page.click('#go'); await page.waitForSelector('.party'); await page.waitForTimeout(600);
    ok(await cnt(page, '.wk-m.dressed') === 1 && await cnt(page, '.wk-m .og.hat') === 1 && await cnt(page, '.wk-m .wk-mu .og.cloud') === 1, '地圖悟空標記：戰袍＋帽子＋雲');
    ok(/outfit-robe/.test(await page.evaluate(()=>document.querySelector('.wk-m>img').getAttribute('src'))), '地圖悟空用戰袍圖');
    await page.evaluate(()=>document.querySelector('.wk-m').scrollIntoView({block:'center'})); await page.waitForTimeout(300); await shot(page, 'wardrobe-map-390x844.png');
    await page.click('.station.target'); await waitPhase(page, 'menu'); await page.click('#learn'); await waitPhase(page, 'teach-1');
    ok(await cnt(page, '#wkt .og.hat') === 1 && /outfit-robe-point/.test(await wkSrc(page, '#wkt')), '教學畫面（point 姿勢）：戰袍 point 圖，帽子／筋斗雲疊上去');
    // 戰袍 6 姿勢都有圖且載得到、不退回預設
    const poses = await page.evaluate(async()=>{ const out={}; for(const p of ['stand','happy','point','cast','spin','trapped']){ const src=wkSrc(p); const ok=await new Promise(r=>{ const i=new Image(); i.onload=()=>r(i.naturalWidth>0); i.onerror=()=>r(false); i.src=src; }); out[p]=[src,ok]; } return out; });
    for(const [p,[src,loaded]] of Object.entries(poses)) ok(new RegExp('outfit-robe-'+p+'\\.png').test(src) && loaded, '戰袍姿勢 '+p+' 有圖且載入：'+src);
    await ctx.close(); }

  console.log('D. 舊存檔（沒有 equip）');
  { const { ctx, page } = await newPage(browser, { levels:{1:lv(3),2:lv(3)}, stickers:[], cave:{ heard:{}, spent:5, owned:['hat','robe'], allHeard:false } });
    ok(await cnt(page, '#wks .og.hat') === 1 && /outfit-robe/.test(await wkSrc(page, '#wks')), '舊存檔已擁有的帽子／戰袍視為穿著');
    await page.click('#go'); await page.waitForSelector('.party'); await page.click('#cavego'); await waitPhase(page, 'cave'); await page.click('#wardbtn'); await waitPhase(page, 'ward');
    await page.click('#ward .ward-item[data-id="default"]'); await page.click('#wardx'); await waitPhase(page, 'cave');
    const sv = await readSave(page); ok(sv.cave.owned.join() === 'hat,robe' && sv.cave.spent === 5 && sv.levels[1].peaches === 3, '換裝不動 owned／spent／關卡進度');
    await ctx.close(); }

  console.log('E. 兒歌逐句截圖');
  { const { ctx, page } = await newPage(browser, null);
    await page.click('#go'); await waitPhase(page, 'map'); await page.click('.station.open'); await waitPhase(page, 'menu');
    await page.evaluate(()=>tutorial(5)); await waitPhase(page, 'teach-6');
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('#snext')).visibility==='visible', null, { timeout:15000 });
    ok(await page.evaluate(()=>document.body.dataset.song) === '0', '第 1 句');
    ok(await page.evaluate(()=>getComputedStyle(document.querySelector('#snext')).animationName) === 'golight', '「下一句」發亮（golight）');
    ok(await page.evaluate(()=>getComputedStyle(document.querySelector('#srep')).animationName) === 'none', '「再聽一次」不發亮');
    await shot(page, 'song-390x844.png'); await ctx.close(); }
}finally{ await browser.close(); server.close(); }
if(errors.length){ console.log('錯誤：'); errors.forEach(e=>console.log(' ', e)); }
console.log(fails.length||errors.length ? `\n❌ 失敗 ${fails.length}、錯誤 ${errors.length}` : '\n✅ 衣櫃測試通過'); process.exit(fails.length||errors.length ? 1 : 0);
