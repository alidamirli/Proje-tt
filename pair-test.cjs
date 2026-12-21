const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const base='https://alidamirli.github.io/Proje-tt/'
const a=await b.newPage(),p=await b.newPage({viewport:{width:800,height:1280},hasTouch:true,isMobile:true})
await a.context().grantPermissions(['local-network-access'],{origin:base});for(let x of [a,p]){
 if(!process.argv[2])await x.route(base+'**',r=>r.fulfill({path:r.request().url().split('?')[0].slice(base.length)||'index.html'}))
 x.on('pageerror',console.error)
 x.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))})
}
await a.goto(base+'pc.html')
await a.waitForTimeout(3300)
console.log(await a.locator('#info').innerText(),await a.locator('#tf').innerText())
const u=await a.locator('#url').getAttribute('href')
if(!u)throw Error('no pairing')
await p.goto(u)
await p.tap('#tabletFull',{timeout:6000})
await p.waitForFunction(()=>document.fullscreenElement && $('#tabletFull').hidden && !$('aside').offsetWidth,null,{timeout:5000})
await p.evaluate(()=>document.exitFullscreen())
await p.waitForSelector('#tabletFull',{timeout:3000})
await p.tap('#tabletFull')
await p.waitForTimeout(4000)
console.log(await a.locator('#info').innerText(),await p.locator('#status').innerText())
await a.evaluate(()=>ws.onmessage({data:JSON.stringify({event:'gift',data:{giftName:'Rose',diamondCount:1}})}))
await p.waitForTimeout(500)
console.log(await p.evaluate(()=>state.dist),await a.locator('#receipt').innerText())
const assert=require('node:assert/strict')
await a.reload()
await a.waitForSelector('#url[href]',{timeout:15000})
assert.equal(await a.locator('#url').getAttribute('href'),u)
await a.waitForFunction(()=>document.querySelector('#info').textContent==='Tablet bağlı',null,{timeout:35000})
await a.click('#check')
await a.waitForFunction(()=>document.querySelector('#receipt').textContent.includes('çalışıyor'),null,{timeout:7000})
assert.equal(await p.evaluate(()=>state.dist[0]),1)
console.log('Reconnect and score OK')
}finally{await b.close()}
})()

