const {chromium}=require('playwright');
(async()=>{
let browser=await chromium.launch({channel:'msedge'});try{
let page=await browser.newPage({viewport:{width:1152,height:900},deviceScaleFactor:.8})
page.on('pageerror',console.error);page.on('dialog',d=>d.accept())
await page.addInitScript(()=>{window.WebSocket=class{readyState=1;close(){}}})
await page.goto(require('url').pathToFileURL(process.cwd()+'/Bayrak-Yarisi.html').href)
await page.waitForTimeout(400)
await page.screenshot({path:'preview.png',scale:'device'})
await page.click('#live')
await page.evaluate(()=>{for(let [repeatCount,repeatEnd] of [[1,false],[18,false],[21,true]])ws.onmessage({data:JSON.stringify({event:'gift',data:{giftType:1,giftName:'Rose',repeatCount,repeatEnd}})})})
const immediate=await page.evaluate(()=>{
 const send=(repeatCount,repeatEnd)=>receive({data:JSON.stringify({event:'gift',data:{userId:'x',groupId:'77',giftType:1,giftName:'TikTok',diamondCount:1,repeatCount,repeatEnd}})})
 return [[1,false],[2,false],[5,false],[5,true],[5,true]].map(pair=>{send(...pair);return state.queue.filter(x=>x.i===1).reduce((sum,x)=>sum+x.n,0)})
})
require('node:assert/strict').deepEqual(immediate,[1,2,5,5,5])
await page.waitForFunction(()=>state.round===2&&winner===-1)
const assert=require('node:assert/strict')
const check=async()=>assert.deepEqual(await page.evaluate(()=>[state.score[0],state.dist[0],state.round]),[1,1,2])
await check()
await page.reload()
await page.click('#live')
await check()
await page.click('#demo')
await page.click('#reset')
await page.keyboard.press('2')
assert.equal(await page.evaluate(()=>state.dist[1]),1)
await page.click('#live')
await check()
await page.evaluate(()=>{
for(let giftName of ['Rose','TikTok','GG','Tulip','Ice Cream Cone','Wink wink','Heart Me']){
 for(let diamondCount of [1,5])receive({data:JSON.stringify({event:'gift',data:{giftName,diamondCount}})})
}
})
assert.deepEqual(await page.evaluate(()=>state.dist),[2,6,1,1,1,1,1])
assert.deepEqual(await page.evaluate(()=>standings.slice(0,2)),[0,1])
await page.click('#demo')
await page.keyboard.press('7')
await page.keyboard.press('7')
await page.waitForTimeout(250)
assert.deepEqual(await page.evaluate(()=>[standings[0],document.querySelector('#rank img').alt,state.dist[6],state.dist[1]]),[6,'Rusya',2,1])
console.log('OK')
}finally{await browser.close()}
})()


