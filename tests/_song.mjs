// 兒歌逐句（v1.4.51）：教學第 6 步一次只念一句，念完才出現「▶ 下一句」＋「🔊 再聽一次」，最後一句後才出現教學「下一步」
const vis = (page, sel)=>page.waitForFunction(s=>{ const e=document.querySelector(s); return e && getComputedStyle(e).visibility==='visible'; }, sel, { timeout: 40000 });
const isVis = (page, sel)=>page.evaluate(s=>{ const e=document.querySelector(s); return !!e && getComputedStyle(e).visibility==='visible'; }, sel);
export async function walkSong(page, check, shot, shotName){
  const n = await page.evaluate(()=>document.querySelectorAll('#song .sent').length);
  check(n === 4, '兒歌 4 句');
  for(let k = 0; k < n; k++){
    await page.waitForFunction(i=>document.body.dataset.song === String(i), k, { timeout: 15000 });
    await vis(page, '#srep');
    const hi = await page.evaluate(()=>[...document.querySelectorAll('#song .sent')].map(l=>l.style.background!==''));
    check(hi.filter(Boolean).length === 1 && hi[k], `兒歌第 ${k+1} 句高亮（只有這一句）`);
    check(!(await isVis(page, '#next')) === (k < n-1), `第 ${k+1} 句：下一步${k < n-1 ? '還沒出現' : '出現'}`);
    if(k === 0 && shot) await shot(page, shotName);
    if(k < n-1){ await vis(page, '#snext'); await page.click('#snext'); }
    else check(!(await isVis(page, '#snext')), '最後一句沒有「下一句」');
  }
  await vis(page, '#next');
}
