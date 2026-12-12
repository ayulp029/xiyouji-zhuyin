// 第 7 關（白虎嶺）E2E：第 7 站解鎖 → 開場旁白 → 教學 8 步 → 拆裝扮（8 件，答錯不穿回）＋棒戳 2 題＋念經挑戰 → 變變結局 → 地圖 → 水簾洞有變變
// 只測第 7 關（不跑 e2e.mjs 全套）。用法：SHOT_DIR=… node tests/e2e-level7.mjs
//   需要 playwright：專案外安裝即可，例如  npm i -g playwright  或  PLAYWRIGHT_MODULE=/某處/node_modules/playwright node tests/e2e-level7.mjs
// 產出：SHOT_DIR（預設 screenshots/）下的 l7-*.png、level7-flow.png（拆裝扮中）、level7-r16.png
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
const page = await ctx.newPage(); watch(page, 'L7');
const check = (c, msg)=>{ if(!c) errors.push('FAIL ' + msg); else log('OK', msg); };
const setSave = o=>page.evaluate(([k, v])=>localStorage.setItem(k, v), [SAVE, JSON.stringify(o)]);
const done = n=>Object.fromEntries([1, 2, 3, 4, 5, 6, 7].slice(0, n).map(i=>[i, { learned: true, cleared: true, stamps: 2 }]));
await page.goto(URL0); await phase(page, 'start');

// 1) 只過第 4 關：第 6 站鎖住；過第 5 關：第 6 站解鎖並發亮
await page.evaluate(()=>localStorage.clear());
await setSave({ levels: done(5), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 只過第5關：第 7 站也已開啟');
await setSave({ levels: done(6), stickers: [] });
await page.reload(); await phase(page, 'start'); await page.click('#go'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 只過第6關：第 8 站也已開啟（7 站開）');
check((await page.textContent('.station.target')).includes('白虎嶺'), '發亮的是白虎嶺');
check((await page.$eval('.station.target .st-ico', n=>n.getAttribute('src'))).includes('station-7.png'), '地圖第 6 站用 station-7.png');
await page.click('.station.target'); await phase(page, 'menu');
check((await page.textContent('h1')).includes('白虎嶺'), '關卡標題白虎嶺');
const INTRO = '這一關，你和悟空一起認出變變。';
check((await page.textContent('#intro')) === INTRO, '選單出現開場旁白句（畫面）');
check(await page.evaluate(t=>LEVEL7.intro === t, INTRO), '旁白句在 LEVEL7.intro');
await page.click('#learn');

// 2) 教學 8 步
for(let i = 1; i <= 8; i++){
  await phase(page, 'teach-' + i);
  if(i === 1) await page.waitForTimeout(500);
  if(i === 2) await page.waitForTimeout(800);
  if(i === 3) check((await page.$$eval('.card', n=>n.map(x=>x.textContent).join())).includes('雨傘'), '找詞：雨傘');
  if(i === 3 || i === 4 || i === 5){ for(const c of await page.$$('.card')){ await c.click(); await page.waitForTimeout(250); } }
  if(i === 5){ const lab = await page.$$eval('.card small', n=>n.map(x=>x.textContent));
    check(['傘', '雨傘', '鵝', '椰子'].every(w=>lab.includes(w)), 'ㄙㄩㄜㄝ 記憶圖：' + lab.join('/'));
    check(await page.$$eval('.memo img', n=>n.length === 4 && n.every(x=>x.complete && x.naturalWidth > 0)), '4 張記憶圖（占位）載入'); await shot(page, 'l7-05-symbols.png'); }
  if(i === 6){ await page.click('.choice[data-s="ㄜ"]'); await page.waitForTimeout(300); await page.click('.choice[data-s="ㄝ"]'); }
  if(i === 7){ for(let k = 0; k < 3; k++){ await page.waitForSelector('#da'); await page.click('#da'); await page.click('#db'); await page.waitForTimeout(2100); } await shot(page, 'l7-07-blend.png'); }
  if(i === 8) await shot(page, 'l7-08-song.png');
  await tapNext(page);
}
await phase(page, 'rest');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[7].learned, SAVE)) === true, '第7關 learned 存檔');
await page.click('#fight'); await phase(page, 'battle-intro');
const say0 = await page.textContent('.say');
check(say0.includes('你認得出我嗎') && say0.includes('我能認出你'), '對戰開場台詞（變變＋悟空）');
await page.waitForTimeout(300); await page.click('#go'); await phase(page, 'battle-q');

// 3) 拆裝扮：8 件（答對掉一件；答錯變變笑、已掉的不穿回）→ 棒戳 2 題 → 念經
const caught = ()=>page.$$eval('.ds-item.off', n=>n.length);
for(let k = 0; k < 10; k++){
  await phase(page, 'battle-q');
  await page.waitForFunction(n=>document.querySelector('#cnt')?.textContent === String(n) && document.body.dataset.qi === String(n), k);
  const want = Math.min(k, 8);
  check(await caught() === want, `第 ${k + 1} 題已掉 ${want} 件裝扮`);
  check((await page.getAttribute('#rwk', 'data-pos')) === String(k < 8 ? k : 9), `第 ${k + 1} 題 #rwk data-pos`);
  check(await page.$$eval('.ds-item', n=>n.length) === 8, '變變身上 8 件裝扮');
  check((await page.textContent('.count')).includes(k < 8 ? '拆裝扮' : '棉球'), '計數文字：' + (await page.textContent('.count')).replace(/\s+/g, ''));
  check(await page.$eval('#mon', n=>n.getBoundingClientRect().height > 20), '變變可見');
  if(k === 6) check((await page.textContent('#say')).includes('雨傘'), 'T5 題幹是雨傘的 ㄩ');
  if(k === 0) await shot(page, 'l7-battle.png');
  if(k === 1){ // 答錯：變變笑「嘻，你認不出來！」，已掉的裝扮不穿回
    await answer(page, false); await page.waitForTimeout(300);
    check(await caught() === 1, '答錯：已掉的裝扮仍是 1 件（不穿回）');
    check(await page.$eval('.ds-item[data-i="1"]', n=>n.classList.contains('off')), '答錯：第 1 件仍在地上（沒重新穿上）');
    check(await page.$eval('.ds-item.wob', n=>!!n), '答錯：當前這件抖一下（.wob）');
    check((await page.getAttribute('#rwk', 'data-pos')) === '1', '答錯：#rwk 不動');
    check(await page.$eval('#spray', n=>n.classList.contains('on') && n.textContent === '嘻，你認不出來！'), '答錯：變變說「嘻，你認不出來！」');
    check((await page.textContent('#say')).includes('嘻，你認不出來'), '答錯：畫面台詞');
    await phase(page, 'battle-q');
  }
  if(k === 5){ await page.waitForTimeout(900); await shot(page, 'level7-flow.png'); await shot(page, 'level7-r14.png'); }
  if(k === 8){ await page.waitForTimeout(500); await shot(page, 'l7-under-tree.png');
    await answer(page, true); await page.waitForTimeout(150);
    check(await page.$eval('#cthrow', n=>n.classList.contains('on')), '後 2 題：悟空棒戳棉球（#cthrow.on）');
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
// 4) 結局：變變認輸「好啦，我不騙人了。」→ 過關
await phase(page, 'bian', 70000); await page.waitForTimeout(600); await shot(page, 'l7-bian-1.png');
check((await page.textContent('#say')).includes('我不騙人了'), '結局：好啦，我不騙人了。');
await page.waitForFunction(()=>document.querySelector('#say')?.textContent.includes('水簾洞'), null, { timeout: 20000 });
await phase(page, 'victory', 40000); await page.waitForTimeout(500); await shot(page, 'screenshot-level7.png');
check((await page.textContent('#vt')) === '白虎嶺過關！', '結局標題');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).levels[7].cleared, SAVE)) === true, '第7關 cleared 存檔');
check((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).stickers, SAVE)).includes('小花帽'), '貼紙「小花帽」存檔');
// 5) 回地圖：第 8 站（號山）尚無資料仍鎖住；隊伍不新增人（變變進水簾洞）
await page.click('#map'); await phase(page, 'map');
check(await page.$$eval('.station.open', n=>n.length) === 9, '[測試版全解鎖] 第 8 站（號山）已解鎖（8 站開）');
check(await page.$$eval('.party .pm', n=>n.length) === 4, '隊伍維持 4 張精靈（變變不加入隊伍）');
// 6) 水簾洞：變變小圖出現，點一下出 ㄙㄩㄜㄝ 小複習
await page.click('#cavego'); await phase(page, 'cave');
check((await page.$$eval('.cmon b', n=>n.map(x=>x.textContent))).includes('變變'), '水簾洞裡有變變');
await page.click('.cmon[data-m="bian"]'); await phase(page, 'mq');
check(await page.evaluate(()=>['ㄙ', 'ㄩ', 'ㄜ', 'ㄝ'].includes(window.__mq.ans)), '變變小複習只出 ㄙㄩㄜㄝ');
await browser.close(); server.close();
if(errors.length){ console.log('\n❌', errors.length, '個問題'); errors.forEach(e=>console.log(' -', e)); process.exit(1); }
console.log('\n✅ 第7關測試通過');
