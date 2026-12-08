import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const failures=[];
try {
async function checkLayout(page,label){
 const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth, small:[...document.querySelectorAll('.category p,.work-entry p,.collection-heading p')].filter(e=>parseFloat(getComputedStyle(e).fontSize)<(e.matches('.category p') && innerWidth<=600 ? 14 : 16)).map(e=>e.className)}));
 assert.equal(state.overflow,false,`${label} overflows`);assert.deepEqual(state.small,[],`${label} tiny copy`);
}
for(const [width,height] of (process.env.INTERACTIONS_ONLY ? [] : [[1440,1000],[1440,768],[1024,600],[768,1024],[700,900],[390,844],[320,568]])){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 page.on('pageerror',e=>failures.push(`${width}: ${e.message}`));
 await page.goto(process.env.BASE_URL || 'http://127.0.0.1:4175');await page.waitForTimeout(400);
 await checkLayout(page,`${width} home`);
 assert.equal(await page.locator('.category').first().evaluate(e=>getComputedStyle(e).borderRadius),'0px','homepage keeps original unboxed entries');
 const bounds=await page.locator('.size-control').boundingBox();assert.ok(bounds.x>=0 && bounds.x+bounds.width<=width,`${width}: toolbar clipped`);
 const cards=await page.locator('.category').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};}));
 for(const c of cards) assert.ok(c.right<=bounds.x || bounds.x+bounds.width<=c.x || c.bottom<=bounds.y, `${width}: controls overlap card`);
 for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){const a=cards[i],b=cards[j];assert.ok(a.right<=b.x||b.right<=a.x||a.bottom<=b.y||b.bottom<=a.y,`${width}: categories overlap`);}
 await page.getByRole('button',{name:/about me/i,exact:true}).click();assert.equal(await page.locator('dialog').evaluate(e=>e.open),true);
 await page.keyboard.press('Escape');assert.equal(await page.locator('dialog').evaluate(e=>e.open),false);
 await page.locator('.category-2').click();assert.ok(parseFloat(await page.locator('.work-entry').first().evaluate(e=>getComputedStyle(e).borderRadius))>=24,'collection keeps Apple panels');assert.equal(await page.locator('.work-entry').count(),2);
 for(const [name,count] of [['Previous Work',8],['Current Work',3],['Academic Work',2],['My Skills',1]]){
  await page.getByRole('button',{name,exact:true}).click();assert.equal(await page.locator('.work-entry').count(),count);
  await checkLayout(page,`${width} ${name}`);
 }
 await page.keyboard.press('Escape');assert.equal(await page.locator('.category').count(),4);
 await page.close();console.log('PASS responsive',width,height);
}
// Full-motion interaction path: transition, resizing, pointer movement and keyboard focus.
const page=await browser.newPage({viewport:{width:1440,height:1000}});
page.on('pageerror',e=>failures.push(e.message));
await page.goto(process.env.BASE_URL || 'http://127.0.0.1:4175');
await page.waitForFunction(()=>!document.querySelector('.move-toggle').disabled);
const frame=page.frame({url:/experiments\/horizon/});
await page.getByRole('button',{name:'Pause animation',exact:true}).filter({visible:true}).click();
assert.equal(await frame.evaluate(()=>window.__demo.state.intro>=0),true);
let rs=await frame.evaluate(()=>window.__demo.state.rs);
await page.getByRole('button',{name:'Enlarge black hole',exact:true}).click();
await page.waitForTimeout(200);assert.ok(await frame.evaluate(()=>window.__demo.state.rs)>rs,'size + works');
await page.getByRole('button',{name:'Reset black hole size',exact:true}).click();
await page.getByRole('button',{name:'Move black hole',exact:true}).click();
const before=await frame.evaluate(()=>window.__demo.state.hole);
await page.mouse.move(720,500);await page.mouse.down();await page.mouse.move(790,530,{steps:5});await page.mouse.up();
const after=await frame.evaluate(()=>window.__demo.state.hole);assert.notDeepEqual(after,before,'drag moves scene');
await page.getByRole('button',{name:'Move black hole',exact:true}).click();
await page.locator('.category-1').click();await page.waitForSelector('.collection');assert.equal(await page.locator('.work-entry').count(),3);
const video=page.locator('video').first();await video.evaluate(v=>{v.muted=true;return v.play()});await page.waitForTimeout(250);assert.ok(await video.evaluate(v=>v.currentTime>0),'video playback');
await page.getByRole('button',{name:'Academic Work',exact:true}).click();
await page.getByRole('button',{name:'Academic Work',exact:true}).focus();await page.keyboard.press('Tab');await page.keyboard.press('Enter');
assert.ok(await page.locator('.collection-heading h1').innerText().then(s=>s.includes('My Skills')),'category keyboard navigation');
await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement?.matches('.category-1')); 
await page.close();console.log('PASS interactions');
// CSS fallback still exposes operable controls when WebGL2 is unavailable.
const fallback=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type==='webgl2')return null;return original.call(this,type,...args)}});
await fallback.goto(process.env.BASE_URL || 'http://127.0.0.1:4175');await fallback.getByRole('button',{name:/about me/i,exact:true}).click();assert.equal(await fallback.locator('dialog').evaluate(e=>e.open),true);await fallback.keyboard.press('Escape');await fallback.locator('.category-2').click();await fallback.getByRole('button',{name:'Current Work',exact:true}).click();assert.equal(await fallback.locator('.work-entry').count(),3);await checkLayout(fallback,'WebGL fallback');
await fallback.close();console.log('PASS no WebGL2 fallback');
assert.deepEqual(failures,[]);
} finally { await browser.close(); }
