// 存檔：只存在這台裝置的瀏覽器（localStorage）。鍵不變，只在原結構上擴充（舊存檔沒有的欄位都有預設值）
const SAVE_KEY = 'xiyou-zhuyin-v1';
function loadSave(){ let d=null; try{ d=JSON.parse(localStorage.getItem(SAVE_KEY)); }catch(e){}
  if(!d||typeof d!=='object') d={}; if(!d.levels||typeof d.levels!=='object') d.levels={}; if(!Array.isArray(d.stickers)) d.stickers=[]; return d; }
function saveData(d){ try{ localStorage.setItem(SAVE_KEY, JSON.stringify(d)); }catch(e){} }
function levelState(id){ const d=loadSave(); return Object.assign({learned:false, cleared:false, stamps:0, peaches:0}, d.levels[id]); }
function setLevel(id, patch){ const d=loadSave(); d.levels[id]=Object.assign(levelState(id), patch); saveData(d); }
function addSticker(name){ const d=loadSave(); if(!d.stickers.includes(name)) d.stickers.push(name); saveData(d); }
// ---- 蟠桃：每關 peaches（歷史最高，只升不降）；錢包＝各關最高加總 − 已花掉的 ----
function setPeaches(id, n){ const cur=levelState(id).peaches||0; setLevel(id,{peaches:Math.max(cur, n)}); return Math.max(cur, n); }
// 測試版專用蟠桃補助：cave.testBonus 只在 app-version 以 -test 結尾時才計入；正式版完全忽略
const IS_TEST_BUILD = /-test$/.test((document.querySelector('meta[name="app-version"]')||{}).content||'');
function peachWallet(){ const d=loadSave(); const total=Object.values(d.levels).reduce((a,l)=>a+((l&&l.peaches)|0),0); const bonus=IS_TEST_BUILD?((d.cave&&d.cave.testBonus)|0):0; const rev=(d.cave&&d.cave.reviewPeaches)|0; return Math.max(0, total-((d.cave&&d.cave.spent)|0)+rev+bonus); }
// 洞裡朋友複習：每答對 3 題賺 1 顆蟠桃（正式版、測試版都算）。cave.reviewHits＝目前進度 0–2、cave.reviewPeaches＝累計賺到的蟠桃；舊存檔沒有就是 0
function reviewHits(){ const d=loadSave(); return Math.min(2,Math.max(0,(d.cave&&d.cave.reviewHits)|0)); }
function addReviewHit(){ const d=loadSave(); d.cave=Object.assign({heard:{}, spent:0, owned:[], allHeard:false}, d.cave); let h=((d.cave.reviewHits)|0)+1, gained=false; if(h>=3){ h=0; gained=true; d.cave.reviewPeaches=((d.cave.reviewPeaches)|0)+1; } d.cave.reviewHits=h; saveData(d); return {hits:h, gained}; }
// 測試版載入時把錢包補到 99（只增加 testBonus，不動各關 peaches）；正式版不做任何事
function topUpTestPeaches(){ if(!IS_TEST_BUILD) return; const w=peachWallet(); if(w<99){ const d=loadSave(); d.cave=Object.assign({heard:{}, spent:0, owned:[], allHeard:false}, d.cave); d.cave.testBonus=((d.cave.testBonus)|0)+(99-w); saveData(d); } }
topUpTestPeaches();
// ---- 水簾洞：heard 每個注音聽過幾次、spent 已花蟠桃、owned 已換到的東西、allHeard 是否已慶祝過 ----
function caveState(){ const d=loadSave(); return Object.assign({heard:{}, spent:0, owned:[], allHeard:false}, d.cave); }
function setCave(patch){ const d=loadSave(); d.cave=Object.assign(caveState(), patch); saveData(d); }
// ---- 換裝：cave.equip={outfit:'default'|id, hat, hand, mount, acc, pet:null|id}（各部位互不衝突、可同時穿戴；deco 洞內裝飾不在 equip）。
// 舊存檔：沒有 equip 時，已擁有的帽子／戰袍視為穿著；舊的 equip.weapon 依 id 遷移（cloud→mount、bell→acc、glow／fan→hand），以新欄位為準；只存 id，不動 owned ----
const EQUIP_SLOTS = ['hat','hand','mount','acc','pet'], WEAPON_TO_SLOT = {cloud:'mount', bell:'acc', glow:'hand', fan:'hand'};
function equipState(){ const c=caveState(), o=c.owned||[]; let e=c.equip;
  if(!e||typeof e!=='object') e={outfit:o.includes('robe')?'robe':'default', hat:o.includes('hat')?'hat':null};
  e=Object.assign({outfit:'default'}, e);
  const w=e.weapon, ws=WEAPON_TO_SLOT[w]; if(ws&&!e[ws]) e[ws]=w; delete e.weapon;
  EQUIP_SLOTS.forEach(k=>{ if(!e[k]||!o.includes(e[k])) e[k]=null; });
  if(e.outfit!=='default'&&!o.includes(e.outfit)) e.outfit='default'; return e; }
function setEquip(slot, id){ const e=equipState(); e[slot]=id; setCave({equip:e}); }
// 載入時把舊的 weapon 欄位遷移並寫回（每次載入結果一致；owned 不動）
(function migrateEquip(){ const d=loadSave(); if(d.cave&&d.cave.equip&&typeof d.cave.equip==='object'&&'weapon' in d.cave.equip) setCave({equip:equipState()}); })();
