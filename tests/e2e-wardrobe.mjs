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
    ok(await cnt(page, '#stabs .stab') === 7, '商店 7 個圖示分頁（衣服／頭飾／手持／座騎／配飾／寵物／裝飾）');
    ok(await cnt(page, '#stabs .stab[data-t="pet"]') === 1, 'pet 分頁有商品後自動出現');
    ok(await cnt(page, '.shop-item') === 2, '衣服頁 2 項（戰袍／美猴王金甲）');
    await page.click('.stab[data-t="hat"]'); ok(await cnt(page, '.shop-item') === 2, '頭飾頁 2 項（帽子／鳳翅紫金冠）');
    await page.click('.stab[data-t="pet"]'); ok(await cnt(page, '.shop-item') === 2, '寵物頁 2 項（小猴寶寶／小金龍）');
    await page.click('.stab[data-t="hand"]'); ok(await cnt(page, '.shop-item') === 2, '手持頁 2 項（閃亮金箍棒／小蒲扇）');
    await page.click('.stab[data-t="mount"]'); ok(await cnt(page, '.shop-item') === 1, '座騎頁 1 項（筋斗雲）');
    await page.click('.stab[data-t="acc"]'); ok(await cnt(page, '.shop-item') === 2, '配飾頁 2 項（金鈴／小金葫蘆）');
    const costs = await page.evaluate(()=>CAVE_SHOP.filter(x=>['hand','mount','acc'].includes(x.slot)).map(x=>x.cost));
    ok(costs.every(c=>c>=3&&c<=5), '手持／座騎／配飾價 3–5：' + costs.join(','));
    await page.click('.stab[data-t="deco"]'); ok(await cnt(page, '.shop-item') === 2, '裝飾頁 2 項（燈籠、花叢）');
    await page.click('.stab[data-t="mount"]'); await page.waitForTimeout(300); await shot(page, 'shop-390x844.png');
    await page.click('#shopx'); await waitPhase(page, 'cave');
    ok(await cnt(page, '#cavewk .wk.mnt-cloud') === 0 && await page.evaluate(()=>getComputedStyle(document.querySelector('#cavewk .wk-fly')).animationName) === 'none', '沒裝筋斗雲：沒有飄浮動畫');
    await buy(page, 'hat', 'hat'); ok(await cnt(page, '#cavewk .og.hat') === 1, '買帽子→洞裡悟空戴帽（疊圖）');
    const before = await wkSrc(page, '#cavewk');
    await buy(page, 'outfit', 'robe'); const after = await wkSrc(page, '#cavewk');
    ok(before !== after && /outfit-robe-stand/.test(after), '買戰袍→悟空整張圖換成戰袍：' + after);
    await buy(page, 'mount', 'cloud'); ok(await cnt(page, '#cavewk .wk-under .og.mount.cloud') === 1, '買筋斗雲→腳下有雲（畫在悟空後面）');
    await buy(page, 'hand', 'fan'); ok(await cnt(page, '#cavewk .og.fan') === 1 && await cnt(page, '#cavewk .og.cloud') === 1, '買小蒲扇→手持有扇、筋斗雲還在（不同部位不衝突）');
    await buy(page, 'hand', 'glow'); ok(await cnt(page, '#cavewk .og.glow') === 1 && await cnt(page, '#cavewk .og.fan') === 0 && await cnt(page, '#cavewk .og.cloud') === 1, '同部位（手持）換成閃亮金箍棒、扇子拿掉、雲還在');
    await buy(page, 'acc', 'bell'); ok(await cnt(page, '#cavewk .og.bell') === 1 && await cnt(page, '#cavewk .og.cloud') === 1 && await cnt(page, '#cavewk .og.glow') === 1, '金鈴與筋斗雲、閃亮金箍棒同時裝備');
    let sv = await readSave(page);
    ok(sv.cave.spent === 20 && sv.cave.owned.length === 6, '花了 20 顆（2+3+5+3+3+4）、擁有 6 件：' + sv.cave.owned);
    ok(sv.cave.equip && JSON.stringify(sv.cave.equip) === JSON.stringify({outfit:'robe',hat:'hat',hand:'glow',mount:'cloud',acc:'bell',pet:null}), '存檔 equip：' + JSON.stringify(sv.cave.equip));
    ok(sv.levels[1].peaches === 3, '各關蟠桃紀錄不變');
    ok(await cnt(page, '#cavewk .wk.mnt-cloud') === 1 && await page.evaluate(()=>getComputedStyle(document.querySelector('#cavewk .wk-fly')).animationName) === 'wkFloat', '裝上筋斗雲：悟空套用飄浮動畫 wkFloat');

    console.log('B. 衣櫃換裝（多部位同時穿）');
    await page.click('#wardbtn'); await waitPhase(page, 'ward');
    ok(await cnt(page, '#ward .ward-pv .wk') === 1, '衣櫃有悟空大圖');
    ok(/outfit-robe-stand/.test(await wkSrc(page, '#wardpv')) && await cnt(page, '#wardpv .og.hat') === 1 && await cnt(page, '#wardpv .og.bell') === 1 && await cnt(page, '#wardpv .og.cloud') === 1 && await cnt(page, '#wardpv .og.glow') === 1, '預覽＝目前穿戴（戰袍＋帽子＋筋斗雲＋閃亮金箍棒＋金鈴）');
    ok(await cnt(page, '#wtabs .stab') === 6, '衣櫃 6 個圖示分頁（衣服／頭飾／手持／座騎／配飾／寵物）');
    ok(await cnt(page, '#ward .ward-item') === 2 && await cnt(page, '#ward .ward-item.worn') === 1, '衣服頁：原本的樣子＋戰袍，已穿 1 件（有 ✔ 標記）');
    await page.click('.stab[data-t="hand"]');
    ok(await cnt(page, '#ward .ward-item') === 3 && await cnt(page, '#ward .ward-item.worn') === 1, '手持頁：脫掉＋2 件，已穿 1 件');
    await page.waitForTimeout(300); await shot(page, 'wardrobe-390x844.png');
    await page.click('#ward .ward-item[data-id="fan"]'); await waitPhase(page, 'ward');
    ok(await cnt(page, '#wardpv .og.fan') === 1 && await cnt(page, '#wardpv .og.glow') === 0 && await cnt(page, '#wardpv .og.bell') === 1 && await cnt(page, '#wardpv .og.cloud') === 1, '點小蒲扇→換掉閃亮金箍棒；金鈴、筋斗雲不受影響');
    await page.click('#ward .ward-item[data-id="fan"]');
    ok(await cnt(page, '#wardpv .og.hand') === 0 && await cnt(page, '#wardpv .og.cloud') === 1, '再點一次已穿的小蒲扇→卸下');
    await page.click('.stab[data-t="acc"]'); await page.click('#ward .ward-item[data-id=""]');
    ok(await cnt(page, '#wardpv .og.acc') === 0 && await cnt(page, '#wardpv .og.cloud') === 1, '配飾點「脫掉」→金鈴脫下、筋斗雲還在');
    await page.click('.stab[data-t="hat"]'); await page.click('#ward .ward-item[data-id=""]');
    ok(await cnt(page, '#wardpv .og.hat') === 0, '帽子脫掉');
    await page.click('.stab[data-t="outfit"]'); await page.click('#ward .ward-item[data-id="default"]');
    ok(await wkSrc(page, '#wardpv') === 'img/wukong-stand.png', '衣服換回原本的樣子（預設圖）');
    await page.click('#ward .ward-item[data-id="robe"]'); ok(/outfit-robe/.test(await wkSrc(page, '#wardpv')), '舊衣服留在衣櫃，可再換上');
    await page.click('#ward .ward-item[data-id="robe"]'); ok(await wkSrc(page, '#wardpv') === 'img/wukong-stand.png', '再點已穿的戰袍→脫回原本');
    await page.click('#ward .ward-item[data-id="robe"]');
    await page.click('.stab[data-t="mount"]'); await page.click('#ward .ward-item[data-id="cloud"]'); await page.click('#ward .ward-item[data-id="cloud"]');
    ok(await cnt(page, '#wardpv .og.cloud') === 1, '座騎點兩次（脫→穿）筋斗雲在');
    await page.click('.stab[data-t="hat"]'); await page.click('#ward .ward-item[data-id="hat"]');
    await page.click('.stab[data-t="acc"]'); await page.click('#ward .ward-item[data-id="bell"]');
    await page.click('.stab[data-t="hand"]'); await page.click('#ward .ward-item[data-id="glow"]');
    await page.click('#wardx'); await waitPhase(page, 'cave');
    ok(await cnt(page, '#cavewk .og.hat') === 1 && await cnt(page, '#cavewk .og.cloud') === 1 && await cnt(page, '#cavewk .og.bell') === 1 && await cnt(page, '#cavewk .og.glow') === 1 && /outfit-robe/.test(await wkSrc(page, '#cavewk')), '回水簾洞：悟空＝戰袍＋帽子＋筋斗雲＋金鈴＋閃亮金箍棒');
    await page.waitForTimeout(400); await shot(page, 'wardrobe-cave-390x844.png');
    sv = await readSave(page);
    ok(JSON.stringify(sv.cave.equip) === JSON.stringify({outfit:'robe',hat:'hat',hand:'glow',mount:'cloud',acc:'bell',pet:null}), '存檔 equip 更新：' + JSON.stringify(sv.cave.equip));

    console.log('C. 重新載入＋地圖＋其他畫面');
    await page.reload(); await waitPhase(page, 'start');
    ok(/outfit-robe/.test(await wkSrc(page, '#wks')) && await cnt(page, '#wks .og.hat') === 1, '重新載入：開始畫面的悟空仍穿戴（存檔）');
    await page.click('#go'); await page.waitForSelector('.party'); await page.waitForTimeout(600);
    ok(await cnt(page, '.wk-m.dressed') === 1 && await cnt(page, '.wk-m .og.hat') === 1 && await cnt(page, '.wk-m .wk-mu .og.cloud') === 1 && await cnt(page, '.wk-m.wkcloud') === 1, '地圖悟空標記：戰袍＋帽子＋雲（全套）');
    ok(await page.evaluate(()=>{ const e=document.querySelector('.wk-m'), r=e.getBoundingClientRect(); return getComputedStyle(e).opacity==='1' && r.width<80 && r.height<80; }), '地圖悟空標記看得見且大小正常（class 不與全域 .fly／.ride 撞名；v1.4.55 的 .fly 曾讓它隱形）');
    ok(/outfit-robe/.test(await page.evaluate(()=>document.querySelector('.wk-m>img').getAttribute('src'))), '地圖悟空用戰袍圖');
    await page.evaluate(()=>document.querySelector('.wk-m').scrollIntoView({block:'center'})); await page.waitForTimeout(300); await shot(page, 'wardrobe-map-390x844.png');
    await page.click('.station.target'); await waitPhase(page, 'menu'); await page.click('#learn'); await waitPhase(page, 'teach-1');
    ok(await cnt(page, '#wkt .og.hat') === 1 && /outfit-robe-point/.test(await wkSrc(page, '#wkt')), '教學畫面（point 姿勢）：戰袍 point 圖，帽子／筋斗雲／金鈴／金箍棒疊上去');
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

  console.log('D2. 舊存檔 equip.weapon 遷移（cloud→mount、bell→acc、glow／fan→hand）');
  for(const [w, slot] of [['cloud','mount'],['bell','acc'],['glow','hand'],['fan','hand']]){
    const { ctx, page } = await newPage(browser, { levels:{1:lv(3),2:lv(3)}, stickers:[], cave:{ heard:{}, spent:5, owned:['hat','robe',w], allHeard:false, equip:{outfit:'robe',hat:'hat',weapon:w} } });
    const sv = await readSave(page);
    ok(sv.cave.equip[slot] === w && !('weapon' in sv.cave.equip) && sv.cave.owned.join() === 'hat,robe,'+w, `weapon:'${w}' → ${slot}:'${w}'，owned 不動：` + JSON.stringify(sv.cave.equip));
    ok(await cnt(page, `#wks .og.${w}`) === 1, `開始畫面悟空穿著 ${w}`);
    await ctx.close(); }
  { const { ctx, page } = await newPage(browser, { levels:{1:lv(3)}, stickers:[], cave:{ heard:{}, spent:0, owned:[], allHeard:false, equip:{outfit:'robe',hat:'hat',weapon:'cloud'} } });
    ok(await cnt(page, '#wks .og') === 0 && (await readSave(page)).cave.equip.mount === null, '沒買的東西不能被穿上（weapon:cloud 但 owned 空）'); await ctx.close(); }

  console.log('F. 全套同時穿戴＋筋斗雲專屬動作');
  { const { ctx, page } = await newPage(browser, { levels:{1:lv(3),2:lv(3)}, stickers:[], cave:{ heard:{}, spent:17, owned:['hat','robe','glow','cloud','bell'], allHeard:false, equip:{outfit:'robe',hat:'hat',hand:'glow',mount:'cloud',acc:'bell',pet:null} } });
    for(const pose of ['stand','point','happy','cast','spin','trapped']){
      const r = await page.evaluate(p=>{ const d=document.createElement('div'); d.id='tw'; d.style.cssText='position:fixed;left:20px;top:20px'; d.innerHTML=wkHTML(p,'lg'); document.body.appendChild(d); return [...d.querySelectorAll('.og')].map(i=>i.className.replace('og ','')); }, pose);
      ok(r.includes('hat hat') && r.includes('acc bell') && (pose==='trapped' ? !r.includes('mount cloud') && !r.includes('hand glow') && r.length===2 : r.includes('mount cloud') && r.includes('hand glow') && r.length===4), `姿勢 ${pose}：疊圖＝${r.join(' | ')}`);
      await page.evaluate(()=>document.getElementById('tw').remove()); }
    await page.evaluate(()=>{ window.__errs=[]; });
    const anim = await page.evaluate(async()=>{ const d=document.createElement('div'); d.id='tw'; d.style.cssText='position:fixed;left:20px;top:20px'; d.innerHTML=wkHTML('stand','lg'); document.body.appendChild(d);
      const w=d.querySelector('.wk'), f=w.querySelector('.wk-fly'); const idle=getComputedStyle(f).animationName; const pr=wkCorrect(w,null); await new Promise(r=>setTimeout(r,200)); const dash=getComputedStyle(f).animationName; const puffs=w.querySelectorAll('.cloud-puff').length; await pr;
      wkPluck(w,[],()=>{}); await new Promise(r=>setTimeout(r,800)); const lift=getComputedStyle(f).animationName;
      d.remove(); const d2=document.createElement('div'); d2.id='tw'; d2.style.cssText='position:fixed;left:20px;top:20px'; d2.innerHTML=wkHTML('trapped','lg'); document.body.appendChild(d2); const trapped=getComputedStyle(d2.querySelector('.wk-fly')).animationName; return {idle,dash,puffs,lift,trapped}; });
    ok(anim.idle==='wkFloat', '站著：飄浮 '+anim.idle);
    ok(anim.dash==='wkDash' && anim.puffs===3, '答對 wkCorrect：衝刺小翻＋雲朵尾跡 '+anim.dash+' puffs='+anim.puffs);
    ok(anim.lift==='wkLift', '施法 wkPluck：乘雲升起 '+anim.lift);
    ok(anim.trapped==='none', 'trapped 姿勢不飄 '+anim.trapped);
    await page.evaluate(()=>{ document.getElementById('tw')?.remove(); });
    await page.evaluate(()=>{ document.getElementById('tw')?.remove(); }); console.log('  phase=', await page.evaluate(()=>document.body.dataset.phase));
    await page.waitForTimeout(300); await page.screenshot({ path: path.join(OUT, 'multi-equip-390x844.png') });
    await page.emulateMedia({ reducedMotion:'reduce' }); await page.waitForTimeout(100);
    ok(await page.evaluate(()=>getComputedStyle(document.querySelector('#wks .wk-fly')).animationName) === 'none', 'prefers-reduced-motion：不飄');
    await ctx.close(); }

  console.log('G. v1.4.56 新裝備：金甲＋鳳翅紫金冠＋筋斗雲＋閃亮金箍棒＋小金龍，再換小猴寶寶、小金葫蘆');
  { const { ctx, page } = await newPage(browser, { levels, stickers:[] }); await stubSay(page);
    for(const u of ['wardrobe/outfit-armor-stand','wardrobe/outfit-armor-point','wardrobe/outfit-armor-happy','wardrobe/outfit-armor-cast','wardrobe/outfit-armor-spin','wardrobe/outfit-armor-trapped','wardrobe/pet-monkey','wardrobe/pet-dragon','wardrobe/crown','wardrobe/gourd']){
      const r = await page.evaluate(async u=>{ const res=await fetch('img/'+u+'.png'); const im=new Image(); im.src='img/'+u+'.png'; await im.decode(); return [res.status, im.naturalWidth]; }, u);
      ok(r[0]===200 && r[1]>0, `圖載入 ${u}（HTTP ${r[0]}, 寬 ${r[1]}）`); }
    await page.click('#go'); await page.waitForSelector('.party'); await page.click('#cavego'); await waitPhase(page, 'cave');
    for(const [t,id] of [['outfit','armor'],['hat','crown'],['mount','cloud'],['hand','glow'],['pet','pdragon']]) await buy(page, t, id);
    let sv = await readSave(page);
    ok(JSON.stringify(sv.cave.equip) === JSON.stringify({outfit:'armor',hat:'crown',hand:'glow',mount:'cloud',acc:null,pet:'pdragon'}), '五件同時穿上：' + JSON.stringify(sv.cave.equip));
    await page.click('#wardbtn'); await waitPhase(page, 'ward'); await page.waitForTimeout(500);
    ok(/outfit-armor-stand/.test(await wkSrc(page, '#wardpv')) && await cnt(page, '#wardpv .og.crown') === 1 && await cnt(page, '#wardpv .og.pdragon') === 1 && await cnt(page, '#wardpv .og.cloud') === 1 && await cnt(page, '#wardpv .og.glow') === 1, '衣櫃預覽：金甲＋冠＋雲＋棒＋小金龍');
    await shot(page, 'armor-wardrobe-390x844.png');
    await page.click('#wardx'); await waitPhase(page, 'cave'); await buy(page, 'pet', 'pmonkey');
    await page.click('#wardbtn'); await waitPhase(page, 'ward'); await page.waitForTimeout(300);
    ok(await cnt(page, '#wardpv .og.pmonkey') === 1 && await cnt(page, '#wardpv .og.pdragon') === 0 && await cnt(page, '#wardpv .og.crown') === 1, '買小猴寶寶自動穿上：只替換寵物，冠還在');
    await page.click('#wardx'); await waitPhase(page, 'cave'); await buy(page, 'acc', 'gourd');
    sv = await readSave(page);
    ok(sv.cave.equip.acc === 'gourd' && sv.cave.equip.pet === 'pmonkey' && sv.cave.equip.outfit === 'armor', '買小金葫蘆自動穿上（配飾部位）：' + JSON.stringify(sv.cave.equip));
    await page.click('#wardbtn'); await waitPhase(page, 'ward'); await page.click('.stab[data-t="acc"]'); await page.click('#ward .ward-item[data-id="gourd"]');
    ok(await cnt(page, '#wardpv .og.gourd') === 0, '點已穿的小金葫蘆＝卸下');
    await page.click('#ward .ward-item[data-id="gourd"]'); ok(await cnt(page, '#wardpv .og.gourd') === 1, '再點＝穿上');
    await page.click('.stab[data-t="pet"]'); await page.click('#ward .ward-item[data-id="pdragon"]'); await page.click('#wardx'); await waitPhase(page, 'cave');
    await page.evaluate(()=>{ window.__errs=[]; });
    // 地圖小圖與答對跳躍
    await page.click('#back'); await waitPhase(page, 'map'); await page.waitForTimeout(600);
    ok(await cnt(page, '.wk-m .og.pdragon') === 1 && await cnt(page, '.wk-m .og.armor, .wk-m .og.crown') >= 1, '地圖悟空小圖有小金龍與冠');
    await shot(page, 'armor-map-390x844.png');
    const jump = await page.evaluate(async()=>{ const d=document.createElement('div'); d.id='tw'; d.style.cssText='position:fixed;left:60px;top:200px'; d.innerHTML=wkHTML('stand','lg'); document.body.appendChild(d); const w=d.querySelector('.wk'); const idle=getComputedStyle(w.querySelector('.og.pet')).animationName; const pr=wkCorrect(w,null); await new Promise(r=>setTimeout(r,200)); const j=getComputedStyle(w.querySelector('.og.pet')).animationName; await pr; d.remove(); return [idle,j]; });
    ok(jump[0]==='petFloat' && jump[1]==='petJump', '小寵物平常飄浮、答對跳躍 '+jump.join('→'));
    await ctx.close(); }
  { const { ctx, page } = await newPage(browser, { levels:{1:lv(3)}, stickers:[], cave:{ heard:{}, spent:0, owned:['armor','crown','glow','cloud','pdragon','gourd'], allHeard:false, equip:{outfit:'armor',hat:'crown',hand:'glow',mount:'cloud',acc:'gourd',pet:'pdragon'} } });
    await page.waitForSelector('#wks .wk-img'); await page.waitForTimeout(800);
    ok(/outfit-armor-stand/.test(await wkSrc(page, '#wks')) && await cnt(page, '#wks .og') === 5, '開始畫面悟空穿全套（5 疊圖）');
    await page.screenshot({ path: path.join(OUT, 'armor-set-390x844.png') });
    const r = await page.evaluate(()=>{ const out={}; for(const p of ['stand','point','happy','cast','spin','trapped']){ const d=document.createElement('div'); d.id='tw'; d.innerHTML=wkHTML(p,'lg'); document.body.appendChild(d); out[p]=[...d.querySelectorAll('.og')].map(i=>i.className.replace('og ','')).length+':'+d.querySelector('.wk-img').getAttribute('src').split('/').pop(); d.remove(); } return out; });
    ok(r.stand.startsWith('5:') && r.trapped.startsWith('2:') && Object.values(r).every((v,i)=>v.includes('armor')), '6 姿勢都是金甲圖；trapped 只畫冠與葫蘆（不畫雲／棒／寵物） '+JSON.stringify(r));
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
