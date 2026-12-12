// 第 6 關（五莊觀）E2E：第 6 站解鎖 → 開場旁白 → 教學 8 步 → 搭橋（8 塊木板）＋對岸 2 題＋念經挑戰 → 沙悟淨結局 → 地圖有沙悟淨 → 水簾洞有沙悟淨
// 只測第 6 關（不跑 e2e.mjs 全套）。用法：SHOT_DIR=… node tests/e2e-level6.mjs
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e-level6.mjs
// 產出：SHOT_DIR（預設 screenshots/）下的 l6-*.png、level6-flow.png（接果中）、level6-r14.png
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
const page = await ctx.newPage(); watch(page, 'L6');
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4, 5, 6].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 只過第 4 關：第 6 站鎖住；過第 5 關：第 6 站解鎖並發亮
await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(4), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 只過第4關：第 6 站也已開啟');
await setSave({ levels: done(5), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 過第5關後第 6 站開啟');
check((await page.textContent('.station.target')).includes('五莊觀'), '發亮的是五莊觀');
check((await page.$eval('.station.target .st-ico', n=>n.getAttribute('src'))).includes('station-6.png'), '地圖第 6 站用 station-6.png');
await page.click('.station.target'); await phase(page, 'menu');
check((await page.textContent('h1')).includes('五莊觀'), '關卡標題五莊觀');
const INTRO = '這一關，你和悟空一起接果子。';
check((await page.textContent('#intro')) === INTRO, '選單出現開場旁白句（畫面）');
check(await page.evaluate(t=>LEVEL6.intro === t, INTRO), '旁白句在 LEVEL6.intro');
await page.click('#learn');

// 2) 教學 8 步
for(let i = 1; i <= 8; i++){
  await phase(page, 'teach-' + i);
  if(i === 1) await page.waitForTimeout(500);
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3) check((await page.$$eval('.card', n=>n.map(x=>x.textContent).join())).includes('獅子'), '找詞：獅子');
  if(i === 3 || i === 4 || i === 5){ for(const c of await page.$$('.card')){ await c.click(); await page.waitForTimeout(250); } }
  if(i === 5){ const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent));
    check(['獅子', '熱狗', '嘴巴', '草莓'].every(w=>lab.includes(w)), 'ㄕㄖㄗㄘ 記憶圖：' + lab.join('/'));
    check(await page.$$eval('.memo img', n=>n.length === 4 && n.every(x=>x.complete && x.naturalWidth > 0)), '4 張記憶圖（占位）載入'); await shot(page, 'l6-05-symbols.png'); }
  if(i === 6){ await page.click('.choice[data-s="ㄘ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄗ"]'); }
  if(i === 7){ for(let k = 0; k < 3; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l6-07-blend.png'); }
  if(i === 8) await shot(page, 'l6-08-song.png');
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[6].learned, SAVE)) === true, '第6關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
const say0 = await page.textContent('.say');
check(say0.includes('來抓我呀') && say0.includes('我們來接果子'), '對戰開場台詞（參參＋悟空接果子）');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');

// 3) 接果：8 顆（答對一顆進籃；答錯果子彈一下不算掉）→ 樹下 2 題（參參扔果、悟空擋）→ 念經
const caught = ()=>page.$$eval('.cf-fruit.on', n=>n.length);
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const want = Math.min(k, 8);
  check(await caught() === want, `第 ${k + 1} 題籃子裡有 ${want} 顆果子`);
  check((await page.getAttribute('#rwk', 'data-pos')) === String(k < 8 ? k : 9), `第 ${k + 1} 題 #rwk data-pos`);
  check(await page.$$eval('.cf-fruit', n=>n.length) === 8, '樹上 8 顆果子（CSS 畫）');
  check((await page.textContent('.count')).includes(k < 8 ? '接果' : '樹下'), '計數文字：' + (await page.textContent('.count')).replace(/\s+/g, ''));
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '參參可見');
  if(k === 6) check((await page.textContent('#say')).includes('熱狗'), 'T5 題幹是熱狗的 ㄖ');
  if(k === 0) await shot(page, 'l6-battle.png');
  if(k === 1){ // 答錯：果子彈一下掉在地毯上，悟空說撿起來再接一次，不算掉
    await answer(page, false); await page.waitForTimeout(300);
    check(await caught() === 1, '答錯：籃子裡仍 1 顆（不算掉、不倒退）');
    check(await page.$eval('.cf-fruit.wob', n=>!!n), '答錯：果子掉下彈一下（.wob）');
    check((await page.getAttribute('#rwk', 'data-pos')) === '1', '答錯：#rwk 不動');
    check(await page.$eval('#spray', n=>n.classList.contains('on') && n.textContent === '撿起來，再接一次。'), '答錯：悟空說「撿起來，再接一次。」');
    check((await page.textContent('#say')).includes('撿起來，再接一次'), '答錯：畫面台詞');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(900); await shot(page, 'level6-flow.png'); await shot(page, 'level6-r14.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l6-under-tree.png');
    await answer(page, true); await page.waitForTimeout(150);
    check(await page.$eval('#cthrow', n=>n.classList.contains('on')), '後 3 題：參參扔小果子（#cthrow.on）');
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
// 4) 結局：參參認輸「好吧，請你們吃。」→ 過關
await phase(page, 'ginseng', 70000); await page.waitForTimeout(600); await shot(page, 'l6-ginseng-1.png');
check((await page.textContent('#say')).includes('好吧，請你們吃'), '結局：好吧，請你們吃。');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('水簾洞'), null, { timeout: 20000 });
await phase(page, 'victory', 40000); await page.waitForTimeout(500); await shot(page, 'screenshot-level6.png');
check((await page.textContent('#vt')) === '五莊觀過關！', '結局標題');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[6].cleared, SAVE)) === true, '第6關 cleared 存檔');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE)).includes('人參果'), '貼紙「人參果」存檔');
// 5) 回地圖：第 7 站尚無資料仍鎖住；隊伍不新增人（參參進水簾洞）
await page.click('#map'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 過第6關後第 7 站（白虎嶺）開啟');
check(await page.$$eval('.party .pm', n=>n.length) === 4, '隊伍維持 4 張精靈（參參不加入隊伍）');
// 6) 水簾洞：參參小圖出現，點一下出 ㄕㄖㄗㄘ 小複習
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('參參'), '水簾洞裡有參參');
await page.click('.cmon[data-m="ginseng"]'); await phase(page, 'mq');
check(await page.evaluate(()=>['ㄕ', 'ㄖ', 'ㄗ', 'ㄘ'].includes(window.__mq.ans)), '參參小複習只出 ㄕㄖㄗㄘ');
await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第6關測試通過');
