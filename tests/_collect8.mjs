// 第 8 關（號山）E2E：第 8 站解鎖 → 開場旁白 → 教學 8 步 → 熄火花（8 顆，答錯不重新點燃）＋仙女棒 2 題＋念經挑戰 → 火火結局 → 地圖 → 水簾洞有火火
// 只測第 7 關（不跑 e2e.mjs 全套）。用法：SHOT_DIR=… node tests/e2e-level8.mjs
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e-level8.mjs
// 產出：SHOT_DIR（預設 screenshots/）下的 l8-*.png、level8-flow.png（拆裝扮中）、level8-r18.png
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT='/tmp/s2';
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
const page = await ctx.newPage(); watch(page, 'L8');
globalThis.KEYS=[];
await page.exposeFunction('__rec',(k,t)=>{KEYS.push([k,t])});
await page.addInitScript(()=>{ setInterval(()=>{
  if(typeof say==='function' && !say.__w){ const o=say; const w=function(p,g){ try{[].concat(p).forEach(x=>window.__rec(String(x),'say'))}catch(e){} return o.apply(this,arguments)}; w.__w=1; window.say=w; try{say=w}catch(e){} }
  if(typeof sayFile==='function' && !sayFile.__w){ const o=sayFile; const w=function(p){ try{window.__rec(String(p),'sayFile')}catch(e){} return o.apply(this,arguments)}; w.__w=1; window.sayFile=w; try{sayFile=w}catch(e){} }
},20); });
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 過第 6 關：第 8 站鎖住；過第 7 關：第 8 站（號山）解鎖並發亮
await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(6), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 7, '只過第6關：第 8 站仍鎖住');
await setSave({ levels: done(7), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 8, '過第8關：第 8 站解鎖（8 站開）');
check((await page.textContent('.station.target')).includes('號山'), '發亮的是號山');
check((await page.$eval('.station.target .st-ico', n=>n.getAttribute('src'))).includes('station-8.png'), '地圖第 8 站用 station-8.png');
await page.click('.station.target'); await phase(page, 'menu');
check((await page.textContent('h1')).includes('號山'), '關卡標題號山');
const INTRO = '這一關，你和悟空一起熄火花。';
check((await page.textContent('#intro')) === INTRO, '選單出現開場旁白句（畫面）');
check(await page.evaluate(t=>LEVEL8.intro === t, INTRO), '旁白句在 LEVEL8.intro');
await page.click('#learn');

// 2) 教學 8 步
for(let i = 1; i <= 8; i++){
  await phase(page, 'teach-' + i);
  if(i === 1) await page.waitForTimeout(500);
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3) check((await page.$$eval('.card', n=>n.map(x=>x.textContent).join())).includes('杯子'), '找詞：杯子');
  if(i === 3 || i === 4 || i === 5){ for(const c of await page.$$('.card')){ await c.click(); await page.waitForTimeout(250); } }
  if(i === 5){ const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent));
    check(['愛心', '杯子', '桃子', '玩偶'].every(w=>lab.includes(w)), 'ㄞㄟㄠㄡ 記憶圖：' + lab.join('/'));
    check(await page.$$eval('.memo img', n=>n.length === 4 && n.every(x=>x.complete && x.naturalWidth > 0)), '4 張記憶圖（占位）載入'); await shot(page, 'l8-05-symbols.png'); }
  if(i === 6){ await page.click('.choice[data-s="ㄞ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄟ"]'); }
  if(i === 7){ for(let k = 0; k < 3; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l8-07-blend.png'); }
  if(i === 8) await shot(page, 'l8-08-song.png');
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[8].learned, SAVE)) === true, '第8關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
const say0 = await page.textContent('.say');
check(say0.includes('看我的小火花') && say0.includes('可是我要看路'), '對戰開場台詞（火火＋悟空）');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');

// 3) 熄火花：8 顆（答對潑水熄一顆；答錯火花劈啪、已熄的不重新點燃）→ 仙女棒 2 題 → 念經
const outN = ()=>page.$$eval('.sp-spark.out', n=>n.length);
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const want = Math.min(k, 8);
  check(await outN() === want, `第 ${k + 1} 題已熄 ${want} 顆火花`);
  check((await page.getAttribute('#rwk', 'data-pos')) === String(k < 8 ? k : 9), `第 ${k + 1} 題 #rwk data-pos`);
  check(await page.$$eval('.sp-spark', n=>n.length) === 8, '山路 8 顆小火花');
  check((await page.textContent('.count')).includes(k < 8 ? '熄火花' : '仙女棒'), '計數文字：' + (await page.textContent('.count')).replace(/\s+/g, ''));
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '火火可見');
  if(k >= 8) check((await page.getAttribute('#sparkler', 'data-left')) === String(10 - k), `仙女棒剩 ${10 - k}`);
  if(k === 6) check((await page.textContent('#say')).includes('桃子'), 'T5 題幹是桃子的 ㄠ');
  if(k === 0) await shot(page, 'l8-battle.png');
  if(k === 1){ // 答錯：當前火花劈啪，悟空「再潑一次。」，已熄的不重新點燃
    await answer(page, false); await page.waitForTimeout(300);
    check(await outN() === 1, '答錯：已熄火花仍是 1 顆（不重新點燃）');
    check(await page.$eval('.sp-spark[data-i="1"]', n=>n.classList.contains('out')), '答錯：第 1 顆仍是熄的');
    check(await page.$eval('.sp-spark:not(.out).wob', n=>n.dataset.i === '2'), '答錯：當前這顆（第 2 顆）劈啪變大（.wob）');
    check((await page.getAttribute('#rwk', 'data-pos')) === '1', '答錯：#rwk 不動');
    check(await page.$eval('#spray', n=>n.classList.contains('on') && n.textContent === '再潑一次。'), '答錯：悟空說「再潑一次。」');
    check((await page.textContent('#say')).includes('再潑一次'), '答錯：畫面台詞');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(900); await shot(page, 'level8-flow.png'); await shot(page, 'level8-r18b.png'); await shot(page, 'level8-r18.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l8-wand.png');
    await answer(page, true); await page.waitForTimeout(150);
    check(await page.$eval('#cthrow', n=>n.classList.contains('on')), '後 2 題：沙僧潑水（#cthrow.on）');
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
// 4) 結局：火火認輸「好啦，我不玩火花了。」→ 過關
await phase(page, 'huo', 70000); await page.waitForTimeout(600); await shot(page, 'l8-huo-1.png');
check((await page.textContent('#say')).includes('不玩火花了'), '結局：好啦，我不玩火花了。');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('水簾洞'), null, { timeout: 20000 });
await phase(page, 'victory', 40000); await page.waitForTimeout(500); await shot(page, 'screenshot-level8.png');
check((await page.textContent('#vt')) === '號山過關！', '結局標題');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[8].cleared, SAVE)) === true, '第8關 cleared 存檔');
const stk = await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE);
check(stk.includes('小火花') && stk.includes('小水桶'), '貼紙「小火花」「小水桶」存檔');
// 5) 回地圖：第 9 站尚無資料仍鎖住（8 站開）；隊伍不新增人（火火進水簾洞）
await page.click('#map'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 8, '第 9 站（火焰山）仍鎖住（只有 8 站開）');
check(await page.$$eval('.party .pm', n=>n.length) === 4, '隊伍維持 4 張精靈（火火不加入隊伍）');
// 6) 水簾洞：火火小圖出現，點一下出 ㄞㄟㄠㄡ 小複習
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('火火'), '水簾洞裡有火火');
await page.click('.cmon[data-m="huo"]'); await phase(page, 'mq');
check(await page.evaluate(()=>['ㄞ', 'ㄟ', 'ㄠ', 'ㄡ'].includes(window.__mq.ans)), '火火小複習只出 ㄞㄟㄠㄡ');
fs.writeFileSync('/tmp/s2/keys.json',JSON.stringify(KEYS));
await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第8關測試通過');

fs.writeFileSync('/tmp/s2/keys.json',JSON.stringify(KEYS));console.log('KEYS',KEYS.length,'errors',errors.length, errors.slice(0,5));
await browser.close();server.close();
