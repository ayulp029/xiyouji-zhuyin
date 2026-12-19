// 第 10 關（雷音寺，大結局）E2E：第 10 站解鎖（正式版規則＋測試版全解鎖）→ 教學 6 步（ㄦ 單音＋取經總複習拼讀＋兒歌 4 句）→ 辨真假（8 個破綻亮起，答錯不倒退）＋2 題真假對決＋念經 → 取經大結局 → 水簾洞六耳獼猴
// 用法：SHOT_DIR=… node tests/e2e-level10.mjs   （本機 port 自動挑沒被占用的；需要 playwright，見 e2e-level9.mjs 說明）
// 產出：SHOT_DIR 下的 level10-battle-390x844.png（對戰中）、level10-ending-390x844.png（結局）等
// 產出：SHOT_DIR（預設 screenshots/）下的 l9-*.png、level9-flow.png（搧風降溫中）、screenshot-level9.png（過關）
import http from 'node:http';
import fs from 'node:fs';
import { walkSong } from './_song.mjs';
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
const W = +(process.env.VW||390), H = +(process.env.VH||844);
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, locale: 'zh-TW' });
const page = await ctx.newPage(); watch(page, 'L10');
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 解鎖規則：模擬正式版時，只過第 8 關第 10 站鎖住、過第 9 關解鎖；測試版全解鎖（10 站全開）
await page.route(/index\.html$/, async r=>{ const resp = await r.fetch(); const t = (await resp.text()).replace(/(name="app-version" content=")[^"]*-test"/, (m,a)=>a+'1.1.0"'); await r.fulfill({ response: resp, body: t }); });
await page.goto(URL0); await phase(page, 'start'); await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(8), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '正式版規則：只過第8關，雷音寺仍鎖住（9 站開）');
await setSave({ levels: done(9), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 10, '正式版規則：過第9關，雷音寺解鎖（10 站開）');
check((await page.textContent('.station.target')).includes('雷音寺'), '發亮的是雷音寺');
await page.unroute(/index\.html$/);
await setSave({ levels: done(9), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 10, '測試版全解鎖：10 站全開');
await page.click('.station.target'); await phase(page, 'menu', 20000);
check((await page.textContent('h1')).includes('雷音寺'), '關卡標題雷音寺');
check((await page.textContent('#intro')) === '這一關，你和悟空一起辨真假。', '選單出現開場旁白句');
check(await page.$eval('#mon .mon-img', n=>n.getAttribute('src').includes('liuer-normal')), '選單妖怪是六耳獼猴');
await page.click('#learn');

// 2) 教學 6 步（syms 只有 ㄦ）
for(let i = 1; i <= 6; i++){
  await phase(page, 'teach-' + i);
  if(i === 1){ await page.waitForTimeout(500); const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent)); check(lab.includes('六耳獼猴') && lab.includes('耳朵') && lab.includes('兒童'), '看圖說話卡：' + lab.join('/')); }
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3){ check(await page.$$eval('.card', n=>n.length) === 1, '認符號只有 ㄦ 一張'); await page.click('.card'); await page.waitForTimeout(250);
    check(await page.$$eval('.memo img', n=>n.length === 1 && n[0].complete && n[0].naturalWidth > 0), 'ㄦ 記憶圖（毛毛正式圖）載入'); await shot(page, 'l10-05-symbols.png'); }
  if(i === 4){ await page.click('.choice[data-s="ㄜ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄦ"]'); }
  if(i === 5){ check(await page.evaluate(()=>document.querySelector('.step.tag').textContent.includes('取經總複習拼讀')), '拼音步驟標題＝取經總複習拼讀');
    for(let k = 0; k < 6; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l10-07-blend.png'); }
  if(i === 6){ check(await page.evaluate(()=>LEVEL10.song[0][1].startsWith('ㄦㄦㄦ，小耳朵仔細聽')), '兒歌第 1 句＝ㄦㄦㄦ，小耳朵仔細聽'); await walkSong(page, check, shot, 'l10-08-song.png'); }
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[10].learned, SAVE)) === true, '第10關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
check((await page.textContent('.say')).includes('我才是真悟空'), '對戰開場台詞（六耳獼猴）');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');

// 3) 辨真假：8 個破綻亮起（答錯不倒退）→ 2 題真假對決 → 念經
const lit = ()=>page.$$eval('.rf-flaw.lit', n=>n.length);
let erCount = 0;
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const want = Math.min(k, 8);
  check(await lit() === want, `第 ${k + 1} 題已亮 ${want} 個破綻`);
  check((await page.getAttribute('#rwk', 'data-pos')) === String(k < 8 ? k : 9), `第 ${k + 1} 題 #rwk data-pos`);
  check(await page.$$eval('.rf-flaw', n=>n.length) === 8, '8 個破綻泡泡');
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '六耳獼猴可見');
  const ans = await page.evaluate(()=>window.__ans); if(ans === 'ㄦ') erCount++;
  if(k === 0) await shot(page, 'l10-battle-0.png');
  if(k === 1){ // 答錯：當前泡泡抖、悟空「再仔細聽一聽。」，已亮的不熄、不倒退
    await answer(page, false); await page.waitForTimeout(300);
    check(await lit() === 1, '答錯：已亮仍是 1 個');
    check(await page.$eval('.rf-flaw:not(.lit).wob', n=>n.dataset.i === '2'), '答錯：當前這個（第 2 個）抖');
    check((await page.getAttribute('#rwk', 'data-pos')) === '1', '答錯：#rwk 不動');
    check(await page.$eval('#spray', n=>n.classList.contains('on') && n.textContent === '再仔細聽一聽。'), '答錯：悟空說「再仔細聽一聽。」');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(900); await shot(page, 'level10-battle-390x844.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l10-duel.png');
    check(await page.$eval('#climb', n=>n.classList.contains('golden')), '8 個破綻亮完：金光（.golden）'); }
  await answer(page, true);
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n + 1), k, { timeout: 20000 });
  if(k < 9) await page.waitForFunction(n=>document.body.dataset.qi === String(n + 1) && document.body.dataset.phase === 'battle-q', k, { timeout: 25000 });
}
// 3b) 念經挑戰（第 11 題）
await phase(page, 'monk-q', 25000);
check((await page.textContent('.count')).includes('念經挑戰') && (await page.textContent('#cnt')) === '10', '念經挑戰是第 11 題（已答對 10）');
for(const sym of await page.evaluate(()=>window.__seq)){ await page.click(`.choice[data-o="${sym}"]`); await page.waitForTimeout(250); }
// 4) 大結局
await phase(page, 'scripture', 70000); await page.waitForTimeout(600); await shot(page, 'l10-end-1.png');
check((await page.textContent('#say')).includes('搬去水簾洞'), '結局：六耳獼猴認輸後的話');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('我們取到經了！謝謝大家。'), null, { timeout: 20000 });
check(await page.$eval('#sds', n=>n.classList.contains('got')), '結局：真經卷軸出現（.got）');
check(await page.$eval('#scroll img', n=>n.complete && n.naturalWidth > 0), '真經卷軸圖載入');
await page.waitForTimeout(900); await shot(page, 'l10-end-2.png');
await phase(page, 'victory', 40000); await page.waitForTimeout(700); await shot(page, 'level10-ending-390x844.png');
check((await page.textContent('#vt')) === '雷音寺過關！', '結局標題');
check(await page.$eval('#photo img', n=>n.complete && n.naturalWidth > 0), '取經大合影 ending-all.png 載入');
check(await page.$$eval('#end img.stamp', n=>n.length === 2 && n.every(x=>x.complete && x.naturalWidth > 0)), '過關畫面：印章＋取經成功貼紙 2 張圖載入');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[10].cleared, SAVE)) === true, '第10關 cleared 存檔');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE)).includes('取經成功'), '貼紙「取經成功」存檔');
check(await page.$('#peachrow') !== null, '蟠桃列出現（規則沿用）');
check(erCount === 3, 'ㄦ 共 3 題（實際 ' + erCount + '）');
// 5) 回地圖；水簾洞出現六耳獼猴
await page.click('#map'); await phase(page, 'map');
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('六耳獼猴'), '水簾洞裡有六耳獼猴');
await page.click('.cmon[data-m="liuer"]'); await phase(page, 'mq');
check(await page.$$eval('#mq .choice', n=>n.length) === 3, '六耳獼猴小複習有 3 個選項');
await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第10關測試通過（無 JS 錯誤）');
