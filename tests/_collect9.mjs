// 收集第 9 關所有 say／sayFile 的 key（e2e-level9 加攔截）；輸出 /tmp/xiyouji-level3/keys9.json
// 第 9 關（火焰山）E2E：第 9 站解鎖（正式版規則＋測試版全解鎖）→ 開場旁白 → 教學 8 步 → 搧風降溫（8 格熱地變涼，答錯不倒退）＋山頂 2 題風變小＋念經挑戰 → 扇扇結局（見到火火）→ 地圖 → 水簾洞有扇扇
// 只測第 9 關。用法：SHOT_DIR=… node tests/e2e-level9.mjs   （本機 port 自動挑沒被占用的）
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e-level9.mjs
// 產出：SHOT_DIR（預設 screenshots/）下的 l9-*.png、level9-flow.png（搧風降溫中）、screenshot-level9.png（過關）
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
const ctx = await browser.newContext({ viewport: { width: +(process.env.VW||390), height: +(process.env.VH||844) }, deviceScaleFactor: 2, hasTouch: true, locale: 'zh-TW' });
const page = await ctx.newPage(); watch(page, 'L9');
globalThis.KEYS=[];
await page.exposeFunction('__rec',(k,t)=>{KEYS.push([k,t])});
await page.addInitScript(()=>{ setInterval(()=>{
  if(typeof say==='function' && !say.__w){ const o=say; const w=function(p,g){ try{[].concat(p).forEach(x=>window.__rec(String(x),'say'))}catch(e){} return o.apply(this,arguments)}; w.__w=1; window.say=w; try{say=w}catch(e){} }
  if(typeof sayFile==='function' && !sayFile.__w){ const o=sayFile; const w=function(p){ try{window.__rec(String(p),'sayFile')}catch(e){} return o.apply(this,arguments)}; w.__w=1; window.sayFile=w; try{sayFile=w}catch(e){} }
},20); });
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 解鎖規則：模擬正式版（meta app-version 去掉 -test）時，過第 7 關第 9 站鎖住、過第 8 關解鎖；測試版全解鎖（第 10 站仍鎖）
await page.route(/index\.html$/, async r=>{ const resp = await r.fetch(); const t = (await resp.text()).replace('name="app-version" content="1.4.46-test"', 'name="app-version" content="1.4.46"'); await r.fulfill({ response: resp, body: t }); });
await page.goto(URL0); await phase(page, 'start'); await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(7), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 8, '正式版規則：只過第7關，第 9 站仍鎖住（8 站開）');
await setSave({ levels: done(8), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '正式版規則：過第8關，第 9 站解鎖（9 站開）；雷音寺仍鎖');
check((await page.textContent('.station.target')).includes('火焰山'), '發亮的是火焰山');
check((await page.$eval('.station.target .st-ico', n=>n.getAttribute('src'))).includes('station-9.png'), '地圖第 9 站用 station-9.png');
await page.unroute(/index\.html$/);
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '測試版全解鎖：9 站開（第 10 站雷音寺仍鎖）');
await shot(page, 'l9-map.png');
await setSave({ levels: done(8), stickers: [] }); await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
await page.click('.station.target'); await phase(page, 'menu');
check((await page.textContent('h1')).includes('火焰山'), '關卡標題火焰山');
const INTRO = '這一關，你和悟空一起吹涼風。';
check((await page.textContent('#intro')) === INTRO, '選單出現開場旁白句（畫面）');
check(await page.evaluate(t=>LEVEL9.intro === t, INTRO), '旁白句在 LEVEL9.intro');
await page.click('#learn');

// 2) 教學 8 步
for(let i = 1; i <= 8; i++){
  await phase(page, 'teach-' + i);
  if(i === 1) await page.waitForTimeout(500);
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3) check((await page.$$eval('.card', n=>n.map(x=>x.textContent).join())).includes('糖果'), '找詞：糖果');
  if(i === 3 || i === 4 || i === 5){ for(const c of await page.$$('.card')){ await c.click(); await page.waitForTimeout(250); } }
  if(i === 5){ const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent));
    check(['安全帽', '門', '糖果', '燈'].every(w=>lab.includes(w)), 'ㄢㄣㄤㄥ 記憶圖：' + lab.join('/'));
    check(await page.$$eval('.memo img', n=>n.length === 4 && n.every(x=>x.complete && x.naturalWidth > 0)), '4 張記憶圖（占位）載入'); await shot(page, 'l9-05-symbols.png'); }
  if(i === 6){ await page.click('.choice[data-s="ㄢ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄤ"]'); }
  if(i === 7){ for(let k = 0; k < 3; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l9-07-blend.png'); }
  if(i === 8) await shot(page, 'l9-08-song.png');
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[9].learned, SAVE)) === true, '第9關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
const say0 = await page.textContent('.say');
check(say0.includes('風來了') && say0.includes('請你輕輕搧'), '對戰開場台詞（扇扇＋悟空）');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');

// 3) 搧風降溫：8 格熱地（答對一陣涼風、一格變涼；答錯風大一點、已涼的不變熱）→ 山頂 2 題風變小 → 念經
const coolN = ()=>page.$$eval('.fn-tile.cool', n=>n.length);
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const want = Math.min(k, 8);
  check(await coolN() === want, `第 ${k + 1} 題已涼 ${want} 格`);
  check((await page.getAttribute('#rwk', 'data-pos')) === String(k < 8 ? k : 9), `第 ${k + 1} 題 #rwk data-pos`);
  check(await page.$$eval('.fn-tile', n=>n.length) === 8, '山路 8 格熱地');
  check((await page.textContent('.count')).includes(k < 8 ? '吹涼風' : '山頂'), '計數文字：' + (await page.textContent('.count')).replace(/\s+/g, ''));
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '扇扇可見');
  if(k >= 8) check((await page.getAttribute('#fanwind', 'data-wind')) === String(10 - k), `風剩 ${10 - k}`);
  if(k === 6) check((await page.textContent('#say')).includes('燈'), 'T5 題幹是燈的 ㄥ');
  if(k === 0) await shot(page, 'l9-battle.png');
  if(k === 1){ // 答錯：當前這格抖、風大一點大家晃一下，悟空「站穩！」，已涼的不變熱、不倒退
    await answer(page, false); await page.waitForTimeout(300);
    check(await coolN() === 1, '答錯：已涼仍是 1 格（不變熱）');
    check(await page.$eval('.fn-tile[data-i="1"]', n=>n.classList.contains('cool')), '答錯：第 1 格仍是涼的');
    check(await page.$eval('.fn-tile:not(.cool).wob', n=>n.dataset.i === '2'), '答錯：當前這格（第 2 格）抖（.wob）');
    check(await page.$eval('#climb', n=>n.classList.contains('gusty')), '答錯：風大一點，大家晃一下（.gusty）');
    check((await page.getAttribute('#rwk', 'data-pos')) === '1', '答錯：#rwk 不動、不被吹回起點');
    check(await page.$eval('#spray', n=>n.classList.contains('on') && n.textContent === '站穩！'), '答錯：悟空說「站穩！」');
    check((await page.textContent('#say')).includes('站穩'), '答錯：畫面台詞');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(900); await shot(page, 'level9-flow.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l9-summit.png');
    await answer(page, true); await page.waitForTimeout(150);
    check(await page.$eval('#gust', n=>n.classList.contains('on')), '山頂：風吹過（#gust.on）');
    await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n + 1), k, { timeout: 20000 });
    await page.waitForFunction(n=>document.body.dataset.qi === String(n + 1) && document.body.dataset.phase === 'battle-q', k, { timeout: 25000 }); continue; }
  await answer(page, true);
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n + 1), k, { timeout: 20000 });
  if(k < 9) await page.waitForFunction(n=>document.body.dataset.qi === String(n + 1) && document.body.dataset.phase === 'battle-q', k, { timeout: 25000 });
}
// 3b) 念經挑戰（第 11 題）
await phase(page, 'monk-q', 25000);
check((await page.textContent('.count')).includes('念經挑戰') && (await page.textContent('#cnt')) === '10', '念經挑戰是第 11 題（已答對 10）');
for(const sym of await page.evaluate(()=>window.__seq)){ await page.click(`.choice[data-o="${sym}"]`); await page.waitForTimeout(250); }
// 4) 結局：扇扇認輸 → 火火來了「兒子，媽媽來看你了。」→ 搬進水簾洞 → 過關
await phase(page, 'shan', 70000); await page.waitForTimeout(600); await shot(page, 'l9-shan-1.png');
check((await page.textContent('#say')).includes('輕輕搧'), '結局：好吧，我輕輕搧。');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('媽媽來看你了'), null, { timeout: 20000 });
check(await page.$eval('#sds', n=>n.classList.contains('meet')), '結局：火火出現（.meet）');
await page.waitForTimeout(900); await shot(page, 'l9-shan-2.png');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('水簾洞'), null, { timeout: 20000 });
await phase(page, 'victory', 40000); await page.waitForTimeout(500); await shot(page, 'screenshot-level9.png');
check((await page.textContent('#vt')) === '火焰山過關！', '結局標題');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[9].cleared, SAVE)) === true, '第9關 cleared 存檔');
const stk = await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE);
check(stk.includes('小涼風') && stk.includes('芭蕉扇'), '貼紙「小涼風」「芭蕉扇」存檔');
check(await page.$$eval('#end img.stamp', n=>n.length === 3 && n.every(x=>x.complete && x.naturalWidth > 0)), '過關畫面：印章＋小涼風＋芭蕉扇 3 張圖載入');
// 5) 回地圖：第 10 站仍鎖（9 站開）；隊伍不新增人（扇扇進水簾洞）
await page.click('#map'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '第 10 站（雷音寺）仍鎖住（9 站開）');
check(await page.$$eval('.party .pm', n=>n.length) === 4, '隊伍維持 4 張精靈（扇扇不加入隊伍）');
await page.evaluate(()=>document.querySelector('.station[data-i="8"]').scrollIntoView({block:'center'})); await page.waitForTimeout(300); await shot(page, 'l9-map-station.png');
// 6) 水簾洞：扇扇小圖出現，點一下出 ㄢㄣㄤㄥ 小複習
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('扇扇'), '水簾洞裡有扇扇');
await page.click('.cmon[data-m="shan"]'); await phase(page, 'mq');
check(await page.evaluate(()=>['ㄢ', 'ㄣ', 'ㄤ', 'ㄥ'].includes(window.__mq.ans)), '扇扇小複習只出 ㄢㄣㄤㄥ');
fs.writeFileSync('/tmp/xiyouji-level3/keys9.json',JSON.stringify(KEYS)); await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第9關測試通過');
