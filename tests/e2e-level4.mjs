// 第 4 關（高老莊）E2E：第 4 站解鎖 → 開場旁白 → 教學 8 步 → 追呼嚕嚕（8 排菜）＋面前 2 題＋念經挑戰 → 八戒結局 → 地圖有八戒 → 水簾洞有八戒
// 只測第 4 關（不跑 e2e.mjs 全套）。用法：SHOT_DIR=… node tests/e2e-level4.mjs
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e.mjs
//   瀏覽器：預設用 playwright 內建 chromium；找不到時改用 CHROME_PATH 或系統的 google-chrome / chromium
// 產出：SHOT_DIR（預設 screenshots/）下的 l4-*.png、level4-flow.png（追趕中：菜園、悟空、呼嚕嚕）
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.SHOT_DIR || path.join(ROOT, "screenshots");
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
  '.png':'image/png', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.mp3':'audio/mpeg', '.json':'application/json' };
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
const errors = [];
const log = (...a)=>console.log('  ·', ...a);
function watch(page, tag){
  page.on('console', m=>{ if(m.type() === 'error' && !/audio\//.test(m.location().url || '') && !/status of 404/.test(m.text())) errors.push(`[${tag}] console.error: ${m.text()}`); });
  page.on('pageerror', e=>errors.push(`[${tag}] pageerror: ${e.message}`));
  // ERR_ABORTED = 圖片切換時瀏覽器自己取消舊請求，不算錯誤
  page.on('requestfailed', r=>{ if(!/favicon/.test(r.url()) && !/ERR_ABORTED/.test(r.failure()?.errorText || '')) errors.push(`[${tag}] requestfailed: ${r.url()} ${r.failure()?.errorText}`); });
  // 例外：audio/（沒檔退回 TTS）、img/map|shop|cards/（<img data-fb/data-emo> 缺圖備援，美術未到）
  page.on('response', r=>{ if(r.status() >= 400 && !/\/audio\//.test(r.url()) && !/\/img\/(map|shop|cards)\//.test(r.url())) errors.push(`[${tag}] HTTP ${r.status()}: ${r.url()}`); });
}
const phase = (page, p, timeout = 30000)=>page.waitForFunction(x=>document.body.dataset.phase === x, p, { timeout });
const shot = (page, name)=>page.screenshot({ path: path.join(OUT, name) }).then(()=>log('截圖', name));
async function tapNext(page){
  await page.waitForSelector('#next', { state: 'visible', timeout: 40000 });
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('#next')).visibility === 'visible', null, { timeout: 40000 });
  await page.click('#next');
}
async function answer(page, correct){
  const ans = await page.evaluate(()=>window.__ans);
  const btn = await page.$(correct ? `.choice[data-o="${ans}"]` : `.choice:not([data-o="${ans}"])`);
  await btn.click();
}
async function intoBattle(page){
  await page.click('#fight'); await phase(page, 'battle-intro');
  await page.waitForTimeout(400); await page.click('#go'); await phase(page, 'battle-q');
}
async function finishBattle(page, from, onEach){
  for(let k = from; k < 10; k++){
    await phase(page, 'battle-q');
    await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n), k);
    await answer(page, true);
    if(onEach) await onEach(k);
    if(k < 9) await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n + 1) && document.body.dataset.phase === 'battle-q', k, { timeout: 20000 });
  }
}

// 分身重疊檢查：任兩隻分身框的重疊面積 / 自身面積 的最大值
async function checkOverlap(page, tag){
  const r = await page.evaluate(()=>{ const bs = [...document.querySelectorAll('.clone:not(.hide)')].map(c=>{ const s = c.style; return { x: parseFloat(s.left), y: parseFloat(s.top), w: parseFloat(s.width), h: parseFloat(s.height) }; });
    let m = 0; for(let i = 0; i < bs.length; i++) for(let j = i + 1; j < bs.length; j++){ const a = bs[i], b = bs[j];
      const ox = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)), oy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
      m = Math.max(m, ox * oy / (a.w * a.h)); }
    return { n: bs.length, max: m, size: bs[0] && Math.round(bs[0].h) }; });
  log(`[${tag}] 分身 ${r.n} 隻，高 ${r.size}px，最大重疊 ${(r.max * 100).toFixed(1)}%`);
  if(r.max > .15) errors.push(`[${tag}] 分身重疊過多 ${(r.max * 100).toFixed(1)}%`);
}

const SAVE = 'xiyou-zhuyin-v1';
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, hasTouch: true, locale: 'zh-TW' });
const page = await ctx.newPage(); watch(page, 'L4');
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 只過第 2 關：第 4 站鎖住；過第 3 關：第 4 站解鎖並發亮
await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(2), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 只過第2關：第 4 站也已開啟');
await setSave({ levels: done(3), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 過第3關後第 4 站開啟');
check((await page.textContent('.station.target')).includes('高老莊'), '發亮的是高老莊');
check((await page.$eval('.station.target .st-ico', n=>n.getAttribute('src'))).includes('station-4.png'), '地圖第 4 站用官方圖示 station-4.png');
const ico = await page.$$eval('.station .st-ico', n=>n.map(x=>Math.round(x.getBoundingClientRect().width)));
check(ico.length >= 3 && Math.max(...ico) === Math.min(...ico), '各站圖示同大小：' + ico.join('/'));
check(await page.$$eval('.pm.bajie', n=>n.length) === 0, '還沒收八戒：隊伍沒有八戒');
await page.click('.station.target'); await phase(page, 'menu');
check((await page.textContent('h1')).includes('高老莊'), '關卡標題高老莊');
const INTRO = '這一關，你和悟空一起追呼嚕嚕。';
check((await page.textContent('#intro')) === INTRO, '選單出現開場旁白句（畫面）');
check(await page.evaluate(t=>LEVEL4.intro === t && AUDIO_FILES.includes(t), INTRO), '旁白句在 LEVEL4.intro 與 AUDIO_FILES');
await page.click('#learn');

// 2) 教學 8 步
for(let i = 1; i <= 8; i++){
  await phase(page, 'teach-' + i);
  if(i === 1) await page.waitForTimeout(500);
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3) check((await page.$$eval('.card', n=>n.map(x=>x.textContent).join())).includes('狗狗'), '找詞：狗狗／呼嚕嚕');
  if(i === 3 || i === 4 || i === 5){ for(const c of await page.$$('.card')){ await c.click(); await page.waitForTimeout(250); } }
  if(i === 5){ const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent));
    check(['狗狗', '恐龍', '蝴蝶', '雞蛋'].every(w=>lab.includes(w)), 'ㄍㄎㄏㄐ 記憶圖：' + lab.join('/'));
    check(await page.$$eval('.memo img', n=>n.length === 4 && n.every(x=>x.complete && x.naturalWidth > 0)), '4 張官方記憶圖載入'); await shot(page, 'l4-05-symbols.png'); }
  if(i === 6){ await page.click('.choice[data-s="ㄎ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄍ"]'); }
  if(i === 7){ for(let k = 0; k < 3; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l4-07-blend.png'); }
  if(i === 8) await shot(page, 'l4-08-song.png');
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[4].learned, SAVE)) === true, '第4關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
check((await page.textContent('.say')).includes('別吵我睡覺') && (await page.textContent('.say')).includes('別跑，我們玩注音'), '對戰開場台詞');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');
// 3) 對戰：追 8 排菜（答對悟空跳過一排、呼嚕嚕變大；答錯絆蘿蔔、站穩）→ 面前 2 題 → 念經
const wkBox = ()=>page.evaluate(()=>{ const r = document.querySelector('#gwk').getBoundingClientRect(); return { y: Math.round(r.top), pos: document.querySelector('#gwk').dataset.pos }; });
const pigK = ()=>page.$eval('#gpig', n=>+n.dataset.k);
let prev = null, prevK = -1;
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const t = await wkBox(), pos = Math.min(k, 8), pk = await pigK();
  check(t.pos === String(pos), `第 ${k + 1} 題悟空在第 ${pos} 格`);
  check(await page.$$eval('.gd-row.done', n=>n.length) === pos, `第 ${k + 1} 題已追過 ${pos} 排菜`);
  check(await page.$$eval('.gd-row', n=>n.length) === 8, '菜園 8 排菜（CSS 畫）');
  if(prev && k <= 8) check(t.y < prev.y, `第 ${k} 格悟空比上一格靠前（${prev.y} → ${t.y}）`);
  if(k <= 8) check(pk > prevK, `呼嚕嚕身影變大（${prevK} → ${pk}）`);
  prevK = pk;
  check((await page.textContent('.count')).includes(k < 8 ? '追呼嚕嚕' : '追到了'), '計數文字：' + (await page.textContent('.count')).replace(/\s+/g, ''));
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '呼嚕嚕可見');
  if(k === 6) check((await page.textContent('#say')).includes('蝴蝶'), 'T5 題幹是蝴蝶的 ㄏ');
  if(k === 0) await shot(page, 'l4-battle.png');
  if(k === 1){ // 答錯一次：悟空站穩、絆到蘿蔔、呼嚕嚕停下來吃一口
    await answer(page, false); await page.waitForTimeout(300);
    const w = await wkBox(); check(w.pos === t.pos && w.y === t.y, '答錯：悟空原地站穩，距離不拉開');
    check(await page.$eval('#carrot', n=>n.classList.contains('on')), '答錯：腳邊出現小蘿蔔');
    check((await page.textContent('#say')).includes('呼嚕嚕，等一下'), '答錯：呼嚕嚕，等一下！');
    check((await pigK()) === pk, '答錯：呼嚕嚕大小不變（沒拉開）');
    check((await page.$eval('#mon .mon-img', n=>n.getAttribute('src'))).includes('pig-hide'), '答錯：呼嚕嚕停下來吃包子（pig-hide）');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(700); await shot(page, 'level4-flow.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l4-caught.png');
    check((await page.$eval('#mon .mon-img', n=>n.getAttribute('src'))).includes('pig-hide'), '追上後呼嚕嚕用大包子擋臉'); }
  prev = await wkBox();
  await answer(page, true);
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n + 1), k, { timeout: 20000 });
  if(k < 9) await page.waitForFunction(n=>document.body.dataset.qi === String(n + 1) && document.body.dataset.phase === 'battle-q', k, { timeout: 25000 });
}
// 3b) 念經挑戰（第 11 題）
await phase(page, 'monk-q', 25000);
check((await page.textContent('.count')).includes('念經挑戰') && (await page.textContent('#cnt')) === '10', '念經挑戰是第 11 題（已答對 10）');
await shot(page, 'l4-monk.png');
for(const sym of await page.evaluate(()=>window.__seq)){ await page.click(`.choice[data-o="${sym}"]`); await page.waitForTimeout(250); }
// 4) 結局：呼嚕嚕認輸 → 八戒走進來 → 過關
await phase(page, 'bajie', 70000); await page.waitForTimeout(600); await shot(page, 'l4-bajie-1.png');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('包子要給我'), null, { timeout: 20000 });
await phase(page, 'victory', 40000); await page.waitForTimeout(500); await shot(page, 'screenshot-level4.png');
check((await page.textContent('#vt')) === '高老莊過關！', '結局標題');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[4].cleared, SAVE)) === true, '第4關 cleared 存檔');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE)).includes('菜園小蘿蔔'), '貼紙「菜園小蘿蔔」存檔');
// 5) 回地圖：八戒加入隊伍
await page.click('#map'); await phase(page, 'map');
check(await page.$$eval('.pm.bajie', n=>n.length) === 1, '第4關過關後地圖隊伍有八戒（.pm.bajie）');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 第 4 關過關後第 5 站（流沙河）解鎖');
await shot(page, 'l4-map-after.png');
// 6) 水簾洞：八戒小圖出現，點一下出 ㄍㄎㄏㄐ 小複習
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('八戒'), '水簾洞裡有八戒（呼嚕嚕不另搬進洞）');
check(!(await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('呼嚕嚕'), '洞裡沒有呼嚕嚕');
await page.click('.cmon[data-m="pig"]'); await phase(page, 'mq');
check(await page.evaluate(()=>['ㄍ', 'ㄎ', 'ㄏ', 'ㄐ'].includes(window.__mq.ans)), '八戒小複習只出 ㄍㄎㄏㄐ');
await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第4關測試通過');
