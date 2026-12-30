import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const failures=[];
try {
async function checkLayout(page,label){
 const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth, small:[...document.querySelectorAll('.category p,.work-entry p,.collection-heading p')].filter(e=>parseFloat(getComputedStyle(e).fontSize)<(e.matches('.category p') && innerWidth<=600 ? 14 : 16)).map(e=>e.className)}));
 assert.equal(state.overflow,false,`${label} overflows`);assert.deepEqual(state.small,[],`${label} tiny copy`);
 const header=await page.locator('.topbar button, .topbar a, body > header button, body > header a').evaluateAll(es=>es.map(e=>{
   const {left,right,top,bottom}=e.getBoundingClientRect();return {left,right,top,bottom};
 }));
 for(const [i,a] of header.entries()){
  assert.ok(a.left>=0 && a.right<=page.viewportSize().width,`${label} header clipped`);
  for(const b of header.slice(i+1)) assert.ok(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top,`${label} header overlap`);
 }
}
async function checkMotto(page, expected){
 const motto=page.locator('.profile-motto');
 assert.equal(await motto.textContent(),expected);
 const box=await motto.boundingBox();
 const feature=await page.locator('.pan-feature').boundingBox();
 const first=await page.locator('.category-0').boundingBox();
 assert.ok(box.y+box.height<=first.y,'motto overlaps a category');
 assert.ok(box.y+box.height<=feature.y || feature.y+feature.height<=box.y,'motto overlaps the demo');
 assert.ok(await motto.locator('span').evaluateAll(parts=>parts.every(p=>p.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(p).lineHeight)))),'motto breaks mid-phrase');
}
for(const [width,height] of (process.env.INTERACTIONS_ONLY ? [] : [[1440,1000],[1440,768],[1024,600],[768,1024],[700,900],[390,844],[320,568]])){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 page.on('pageerror',e=>failures.push(`${width}: ${e.message}`));
 await page.goto(process.env.BASE_URL || 'http://127.0.0.1:4175');await page.waitForTimeout(400);
 await checkLayout(page,`${width} home`);
 await checkMotto(page,'Stay healthy, get wealthy, seek truth, give love, and create beauty.');
 const theme=page.getByRole('switch');
 assert.equal(await theme.getAttribute('aria-checked'),'true');
 assert.equal(await page.evaluate(()=>localStorage.getItem('portfolio.theme')),null);
 await theme.press('Space');
 assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 assert.equal(await page.evaluate(()=>document.getAnimations().some(a=>a.animationName==='eclipse-reveal')),false);
 const chinese=page.getByRole('button',{name:'中文',exact:true});
 const english=page.getByRole('button',{name:'English',exact:true});
 assert.equal(await english.getAttribute('aria-pressed'),'true');
 await chinese.click();
 assert.equal(await theme.getAttribute('aria-label'),'深色模式');
 assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
 assert.equal(await page.locator('.category-0 h2').getAttribute('aria-label'),'项目');
 await checkLayout(page,`${width} Chinese home`);
 await checkMotto(page,'保持健康，努力赚钱，追求真理，付出爱，创造美。');
 await english.click();
 assert.equal(await page.locator('.category').first().evaluate(e=>getComputedStyle(e).borderRadius),'0px','homepage keeps original unboxed entries');
 const bounds=await page.locator('.size-control').boundingBox();assert.ok(bounds.x>=0 && bounds.x+bounds.width<=width,`${width}: toolbar clipped`);
 const feature=page.locator('.pan-feature');
 const demo=await feature.boundingBox();
 assert.ok(demo.y+demo.height<=Math.min(height,bounds.y),`${width}: demo hidden or overlaps controls`);
 const cards=await page.locator('.category').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};}));
 for(const c of cards)assert.ok(c.right<=demo.x || demo.x+demo.width<=c.x || c.bottom<=demo.y || demo.y+demo.height<=c.y,`${width}: demo overlaps card`);
 assert.equal(await page.locator('video').count(),0);
 await feature.click();
 await page.waitForFunction(()=>document.querySelector('.pan-dialog video')?.currentTime>0);
 await page.keyboard.press('Escape');
 await page.locator('.pan-dialog').waitFor({state:'detached'});
 for(const c of cards) assert.ok(c.right<=bounds.x || bounds.x+bounds.width<=c.x || c.bottom<=bounds.y, `${width}: controls overlap card`);
 for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){const a=cards[i],b=cards[j];assert.ok(a.right<=b.x||b.right<=a.x||a.bottom<=b.y||b.bottom<=a.y,`${width}: categories overlap`);}
 await page.getByRole('button',{name:/about me/i,exact:true}).click();assert.equal(await page.locator('dialog').evaluate(e=>e.open),true);
 await page.keyboard.press('Escape');assert.equal(await page.locator('dialog').evaluate(e=>e.open),false);
 await page.locator('.category-2').click();assert.ok(parseFloat(await page.locator('.work-entry').first().evaluate(e=>getComputedStyle(e).borderRadius))>=24,'collection keeps Apple panels');assert.equal(await page.locator('.work-entry').count(),2);
 const poster=page.locator('.bvi-showcase');
 const movie=poster.locator('video');
 await movie.scrollIntoViewIfNeeded();
 assert.equal(await movie.getAttribute('src'),'/media/bvi/garden.mp4');
 assert.ok(await movie.evaluate(v=>v.paused && v.loop && v.muted),'respect reduced motion');
 assert.equal(await poster.locator('img').count(),0);
 assert.equal(await poster.locator('a[href$="#aaai-27-poster"]').count(),1);
 await checkLayout(page,'BVI highlights');
 await poster.getByRole('button',{name:'Compare'}).click();
 const split=poster.getByRole('slider');
 assert.equal(await poster.locator('strong').innerText(),'21%');
 assert.equal(await poster.locator('a[href$=".pdf"]').getAttribute('href'),'/media/bvi/aaai-27-poster-v1.pdf');
 await split.scrollIntoViewIfNeeded();
 const sizes=await poster.locator('img').evaluateAll(els=>Promise.all(els.map(async img=>{
   await img.decode();
   return [img.naturalWidth,img.naturalHeight];
 })));
 assert.deepEqual(sizes,[[1600,1036],[1600,1036]]);
 await split.press('Home');
 assert.equal(await split.inputValue(),'0');
 await split.press('End');
 assert.equal(await split.inputValue(),'100');
 await chinese.click();
 assert.equal(await split.getAttribute('aria-label'),'拖动对比砖墙和叶缘');
 assert.equal(await split.inputValue(),'100');
 await checkLayout(page,'Chinese poster');
 await english.click();
 for(const [name,count] of [['Projects',11],['Blog',null],['Academic Work',2],['My Skills',1]]){
  await page.getByRole('button',{name,exact:true}).click();
  if(name==='Blog'){
   assert.ok(await page.locator('.post-row').count()>0);
  }else{
   assert.equal(await page.locator('.work-entry').count(),count);
  }
  if(name==='Projects'){
   for(const [label,total] of [['Completed',8],['In development',3],['All',11]]){
    const filter=page.getByRole('group',{name:'Filter by project status'}).getByRole('button',{name:new RegExp('^'+label)});
    await filter.click();
    assert.equal(await filter.getAttribute('aria-pressed'),'true');
    const states=await page.locator('.work-state').allTextContents();
    assert.equal(states.length,total);
    if(label!=='All')assert.ok(states.every(state=>state===label));
    if(label==='In development'){
     await chinese.click();
     assert.deepEqual(await page.locator('.work-state').allTextContents(),Array(total).fill('开发中'));
     await checkLayout(page,'Chinese projects');
     await english.click();
     assert.equal(await filter.getAttribute('aria-pressed'),'true');
    }
    await checkLayout(page,label);
   }
  }
  await checkLayout(page,`${width} ${name}`);
 }
 await page.keyboard.press('Escape');assert.equal(await page.locator('.category').count(),4);
 if(width===390||width===1440 && height===1000){
  await page.locator('.category-1').click();
  const all=await page.locator('.post-row').count();
  const topic=page.getByRole('button',{name:/^Agent systems/});
  await topic.click();
  assert.ok(await page.locator('.post-row').count()>0);
  assert.ok((await page.locator('.post-meta').allTextContents()).every(t=>t.startsWith('Agent systems')));
  const title=await page.locator('.post-row h2').first().innerText();
  await chinese.click();
  assert.ok((await page.locator('.post-meta').allTextContents()).every(t=>t.startsWith('智能体系统')));
  const chineseTitle=await page.locator('.post-row h2').first().innerText();
  await page.locator('.post-row').first().click();
  await page.waitForURL('**/blog/*/');
  await page.reload();
  assert.equal(await theme.getAttribute('aria-checked'),'false');
  await theme.click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await theme.click();
  assert.equal(await page.locator('article:visible h1').innerText(),chineseTitle);
  assert.equal(await page.locator('article:visible').getAttribute('lang'),'zh-CN');
  await checkLayout(page,'Chinese article');
  await english.click();
  assert.equal(await page.locator('article:visible h1').innerText(),title);
  await checkLayout(page,'article');
  await page.getByRole('link',{name:'← All posts'}).click();
  await page.waitForSelector('.post-row');
  assert.equal(await page.locator('.post-row').count(),all);
  await page.getByRole('button',{name:'Projects',exact:true}).click();
  await page.goBack();
  await page.waitForSelector('.post-row');
 }
 await page.close();console.log('PASS responsive',width,height);
}
// Full-motion interaction path: transition, resizing, pointer movement and keyboard focus.
const page=await browser.newPage({viewport:{width:1440,height:1000}});
page.on('pageerror',e=>failures.push(e.message));
await page.goto(process.env.BASE_URL || 'http://127.0.0.1:4175');
await page.waitForFunction(()=>!document.querySelector('.move-toggle').disabled);
assert.equal(await page.locator('.scene iframe').evaluate(f=>getComputedStyle(f).opacity),'1');
const frame=page.frame({url:/experiments\/horizon/});
assert.equal(await frame.evaluate(()=>document.documentElement.dataset.theme),'eclipse');
const initialMass=await frame.evaluate(()=>window.__demo.state.rs);
await page.getByRole('switch').click();
await frame.waitForFunction(()=>document.documentElement.dataset.theme==='paper');
await page.waitForFunction(()=>document.getAnimations().some(a=>a.animationName==='eclipse-reveal'));
assert.ok(await page.locator('html').evaluate(e=>e.hasAttribute('data-eclipse-burst')));
const peak=await frame.evaluate(async rs=>{
 let max=1;
 const deadline=performance.now()+2000;
 while(performance.now()<deadline){
  await new Promise(requestAnimationFrame);
  const ratio=window.__demo.state.rs/rs;
  max=Math.max(max,ratio);
  if(max>1 && ratio===1)break;
 }
 return max;
},initialMass);
assert.ok(peak>1.08 && peak<=1.121,`expected a gentle pulse, got ${peak}`);
await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.animationName==='eclipse-reveal').map(a=>a.finished)));
await frame.waitForFunction(rs=>window.__demo.state.rs===rs,initialMass,{timeout:2000});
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
// Dragging preserves the offset between the pointer and the orbiting centre.
const centre=await frame.evaluate(async()=>{
 const {G,H}=await import('./src/state.js');
 return [innerWidth*(.5+H.x*G.unit/G.W),innerHeight*(.5-H.y*G.unit/G.H)];
});
await page.waitForFunction(([x,y])=>{
 const style=document.querySelector('.universe').style;
 return Math.abs(parseFloat(style.getPropertyValue('--hole-x'))*innerWidth/100-x)<1 &&
        Math.abs(parseFloat(style.getPropertyValue('--hole-y'))*innerHeight/100-y)<1;
},centre,{timeout:2000});
await page.getByRole('switch').click();
await frame.waitForFunction(()=>document.documentElement.dataset.theme==='eclipse');
const origin=await page.locator('html').evaluate(e=>e.style.getPropertyValue('--eclipse-origin').split(' ').map(parseFloat));
assert.ok(origin.every((value,i)=>Math.abs(value-centre[i])<1),'reveal follows the dragged black hole');
assert.deepEqual(await frame.evaluate(()=>window.__demo.state.hole),after,'theme preserves paused manual position');
await page.waitForTimeout(850);
await page.getByRole('button',{name:'Move black hole',exact:true}).click();
await page.locator('.category-0').click();await page.waitForSelector('.collection');assert.equal(await page.locator('.work-entry').count(),11);
const video=page.locator('video').first();await video.evaluate(v=>{v.muted=true;return v.play()});await page.waitForTimeout(250);assert.ok(await video.evaluate(v=>v.currentTime>0),'video playback');
const pan=page.locator('.pan-walkthrough');
assert.equal(await video.evaluate(v=>v.duration),89);
assert.ok((await video.getAttribute('poster')).endsWith('/retry/cover.jpg'));
assert.equal(await pan.locator('.pan-chapters button').count(),14);
await pan.getByText('00:48',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-summary [aria-hidden=false]')?.textContent.includes('one caller'));
await pan.getByText('01:24',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-summary [aria-hidden=false]')?.textContent.includes('e2dc375'));
await pan.getByText('SQLite recovery',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-walkthrough video')?.duration===67);
assert.equal(await pan.locator('.pan-chapters button').count(),11);
await pan.getByText('01:02',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-summary [aria-hidden=false]')?.textContent.includes('Kimi Code'));
await pan.getByText('Quick Start',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-walkthrough video')?.duration===44);
assert.equal(await video.evaluate(v=>v.currentTime),0);
assert.equal(await pan.locator('.pan-chapters button').count(),7);
await pan.getByText('00:29',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-chapters [aria-current]')?.textContent.includes('PNG input'));
await pan.getByText('SQLite recovery',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-walkthrough video')?.duration===67);
assert.equal(await video.evaluate(v=>v.currentTime),0);
await pan.getByText('The $42 retry',{exact:true}).click();
await page.waitForFunction(()=>document.querySelector('.pan-walkthrough video')?.duration===89);
assert.equal(await video.evaluate(v=>v.currentTime),0);
await page.getByRole('button',{name:'Academic Work',exact:true}).click();
const bvi=page.locator('.bvi-showcase');
await bvi.locator('video').scrollIntoViewIfNeeded();
await page.waitForFunction(()=>document.querySelector('.bvi-showcase video')?.currentTime>0);
assert.equal(await bvi.locator('video').evaluate(v=>v.duration),16);
await bvi.getByRole('button',{name:/Full demo/}).click();
await page.waitForFunction(()=>document.querySelector('.bvi-showcase video')?.duration===45);
assert.equal(await bvi.locator('video').evaluate(v=>v.loop),false);
await page.getByRole('button',{name:'Academic Work',exact:true}).focus();await page.keyboard.press('Tab');await page.keyboard.press('Enter');
assert.ok(await page.locator('.collection-heading h1').innerText().then(s=>s.includes('My Skills')),'category keyboard navigation');
await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement?.matches('.category-0'));
await page.close();console.log('PASS interactions');
// CSS fallback still exposes operable controls when WebGL2 is unavailable.
const fallback=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type==='webgl2')return null;return original.call(this,type,...args)}});
await fallback.goto(process.env.BASE_URL || 'http://127.0.0.1:4175');
await fallback.getByRole('switch').click();
assert.equal(await fallback.locator('.scene iframe').evaluate(f=>getComputedStyle(f).opacity),'0');
assert.equal(await fallback.locator('html').getAttribute('data-theme'),'light');
await fallback.getByRole('button',{name:/about me/i,exact:true}).click();assert.equal(await fallback.locator('dialog').evaluate(e=>e.open),true);await fallback.keyboard.press('Escape');await fallback.locator('.category-2').click();await fallback.getByRole('button',{name:'Projects',exact:true}).click();assert.equal(await fallback.locator('.work-entry').count(),11);await checkLayout(fallback,'WebGL fallback');
await fallback.close();console.log('PASS no WebGL2 fallback');
assert.deepEqual(failures,[]);
} finally { await browser.close(); }
