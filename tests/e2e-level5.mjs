// 第 5 關（流沙河）E2E：第 5 站解鎖 → 開場旁白 → 教學 8 步 → 搭橋（8 塊木板）＋對岸 2 題＋念經挑戰 → 沙悟淨結局 → 地圖有沙悟淨 → 水簾洞有沙悟淨
// 只測第 5 關（不跑 e2e.mjs 全套）。用法：SHOT_DIR=… node tests/e2e-level5.mjs
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e-level5.mjs
// 產出：SHOT_DIR（預設 screenshots/）下的 l5-*.png、level5-flow.png（搭橋中）、level5-r12.png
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
const page = await ctx.newPage(); watch(page, 'L5');
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4, 5].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 只過第 3 關：第 5 站鎖住；過第 4 關：第 5 站解鎖並發亮
await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(3), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 只過第3關：第 5 站也已開啟');
await setSave({ levels: done(4), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 過第4關後第 5 站開啟');
check((await page.textContent('.station.target')).includes('流沙河'), '發亮的是流沙河');
check((await page.$eval('.station.target .st-ico', n=>n.getAttribute('src'))).includes('station-5.png'), '地圖第 5 站用 station-5.png');
check(await page.$$eval('.pm.wujing', n=>n.length) === 0, '還沒收沙悟淨：隊伍沒有沙悟淨');
await page.click('.station.target'); await phase(page, 'menu');
check((await page.textContent('h1')).includes('流沙河'), '關卡標題流沙河');
const INTRO = '這一關，你和悟空一起搭橋。';
check((await page.textContent('#intro')) === INTRO, '選單出現開場旁白句（畫面）');
check(await page.evaluate(t=>LEVEL5.intro === t, INTRO), '旁白句在 LEVEL5.intro');
await page.click('#learn');

// 2) 教學 8 步
for(let i = 1; i <= 8; i++){
  await phase(page, 'teach-' + i);
  if(i === 1) await page.waitForTimeout(500);
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3) check((await page.$$eval('.card', n=>n.map(x=>x.textContent).join())).includes('氣球'), '找詞：氣球');
  if(i === 3 || i === 4 || i === 5){ for(const c of await page.$$('.card')){ await c.click(); await page.waitForTimeout(250); } }
  if(i === 5){ const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent));
    check(['氣球', '西瓜', '蜘蛛', '車子'].every(w=>lab.includes(w)), 'ㄑㄒㄓㄔ 記憶圖：' + lab.join('/'));
    check(await page.$$eval('.memo img', n=>n.length === 4 && n.every(x=>x.complete && x.naturalWidth > 0)), '4 張記憶圖（占位）載入'); await shot(page, 'l5-05-symbols.png'); }
  if(i === 6){ await page.click('.choice[data-s="ㄔ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄓ"]'); }
  if(i === 7){ for(let k = 0; k < 3; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l5-07-blend.png'); }
  if(i === 8) await shot(page, 'l5-08-song.png');
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[5].learned, SAVE)) === true, '第5關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
const say0 = await page.textContent('.say');
check(say0.includes('你們別弄壞我的沙堡') && say0.includes('我們來搭橋'), '對戰開場台詞（沙沙＋悟空搭橋）');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');

// 3) 搭橋：8 塊木板（答對接一塊、隊伍走一格；答錯木板晃一下不掉）→ 對岸 2 題（沙堆縮小）→ 念經
const ptBox = ()=>page.evaluate(()=>{ const r = document.querySelector('#rwk').getBoundingClientRect(); return { y: Math.round(r.top), pos: document.querySelector('#rwk').dataset.pos }; });
const cover = ()=>page.$eval('#sandmound', n=>+n.dataset.cover);
let prev = null;
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const t = await ptBox(), pos = k < 8 ? k : 9;
  check(t.pos === String(pos), `第 ${k + 1} 題隊伍在第 ${pos} 格`);
  check(await page.$$eval('.br-plank.on', n=>n.length) === Math.min(k, 8), `第 ${k + 1} 題已接上 ${Math.min(k, 8)} 塊木板`);
  check(await page.$$eval('.br-plank', n=>n.length) === 8, '河面 8 個木板位（CSS 畫）');
  if(prev && k < 8) check(t.y < prev.y, `隊伍往對岸前進（${prev.y} → ${t.y}）`);
  check(await cover() === (k < 8 ? 3 : 3 - (k - 8)), `沙堆遮住程度 ${k < 8 ? 3 : 3 - (k - 8)}`);
  check((await page.textContent('.count')).includes(k < 8 ? '搭橋' : '沙堡'), '計數文字：' + (await page.textContent('.count')).replace(/\s+/g, ''));
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '沙沙可見');
  if(k === 6) check((await page.textContent('#say')).includes('西瓜'), 'T5 題幹是西瓜的 ㄒ');
  if(k === 0) await shot(page, 'l5-battle.png');
  if(k === 1){ // 答錯：木板晃一下沒掉、沙沙小聲說慢慢來、隊伍不動
    await answer(page, false); await page.waitForTimeout(300);
    const w = await ptBox(); check(w.pos === t.pos && w.y === t.y, '答錯：隊伍原地不動，距離不拉開');
    check(await page.$$eval('.br-plank.on', n=>n.length) === 1, '答錯：木板沒掉（仍 1 塊）');
    check(await page.$eval('.br-plank.on.wob', n=>!!n), '答錯：當前木板晃一下');
    check(await page.$eval('#spray', n=>n.classList.contains('on') && n.textContent === '慢慢來。'), '答錯：沙沙小聲說「慢慢來。」');
    check((await page.textContent('#say')).includes('慢慢來'), '答錯：畫面台詞慢慢來');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(900); await shot(page, 'level5-flow.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l5-shore.png'); await shot(page, 'level5-r12.png'); }
  prev = await ptBox();
  await answer(page, true);
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n + 1), k, { timeout: 20000 });
  if(k < 9) await page.waitForFunction(n=>document.body.dataset.qi === String(n + 1) && document.body.dataset.phase === 'battle-q', k, { timeout: 25000 });
}
// 3b) 念經挑戰（第 11 題）
await phase(page, 'monk-q', 25000);
check((await page.textContent('.count')).includes('念經挑戰') && (await page.textContent('#cnt')) === '10', '念經挑戰是第 11 題（已答對 10）');
check(await page.evaluate(()=>window.__seq.every(s=>['ㄅ','ㄆ','ㄇ','ㄈ','ㄉ','ㄊ','ㄋ','ㄌ','ㄍ','ㄎ','ㄏ','ㄐ','ㄑ','ㄒ','ㄓ','ㄔ','ㄧ','ㄨ','ㄚ','ㄛ'].includes(s))), '念經題從已學的音抽');
for(const sym of await page.evaluate(()=>window.__seq)){ await page.click(`.choice[data-o="${sym}"]`); await page.waitForTimeout(250); }
// 4) 結局：沙沙認輸 → 變沙悟淨 → 過關
await phase(page, 'sand', 70000); await page.waitForTimeout(600); await shot(page, 'l5-sand-1.png');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('師父，我來幫忙挑東西。'), null, { timeout: 20000 });
check(await page.$eval('#sds', n=>n.classList.contains('morph')), '沙沙變成沙悟淨（morph）');
await phase(page, 'victory', 40000); await page.waitForTimeout(500); await shot(page, 'screenshot-level5.png');
check((await page.textContent('#vt')) === '流沙河過關！', '結局標題');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[5].cleared, SAVE)) === true, '第5關 cleared 存檔');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE)).includes('小沙堡'), '貼紙「小沙堡」存檔');
// 5) 回地圖：沙悟淨加入隊伍，五人到齊（悟空、唐僧＋白龍馬、八戒、沙悟淨）
await page.click('#map'); await phase(page, 'map');
check(await page.$$eval('.pm.wujing', n=>n.length) === 1, '第5關過關後地圖隊伍有沙悟淨（.pm.wujing）');
check(await page.$$eval('.party .pm', n=>n.length) === 4, '隊伍 4 張精靈（悟空、唐僧馬、八戒、沙悟淨）');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 過第5關後第 6 站（五莊觀）開啟');
await shot(page, 'l5-map-after.png');
// 6) 水簾洞：沙悟淨小圖出現，點一下出 ㄑㄒㄓㄔ 小複習
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('沙悟淨'), '水簾洞裡有沙悟淨');
await page.click('.cmon[data-m="sand"]'); await phase(page, 'mq');
check(await page.evaluate(()=>['ㄑ', 'ㄒ', 'ㄓ', 'ㄔ'].includes(window.__mq.ans)), '沙悟淨小複習只出 ㄑㄒㄓㄔ');
await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第5關測試通過');
