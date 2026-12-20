const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const url='http://127.0.0.1:8787/yayin'
const server=http.createServer((req,res)=>{
 if(!['127.0.0.1:8787','localhost:8787'].includes(req.headers.host)||!['/yayin','/'].includes(req.url.split('?')[0])){res.writeHead(404);return res.end()}
 fs.readFile(path.join(__dirname,'Bayrak-Yarisi.html'),(err,html)=>{
 if(err){res.writeHead(500);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
 res.end(html)
 })
})
server.on('error',async err=>{
 if(err.code==='EADDRINUSE'){
  try{
   const response=await fetch(url,{signal:AbortSignal.timeout(3000),redirect:'error'})
   if(response.ok && (await response.text())===fs.readFileSync(path.join(__dirname,'Bayrak-Yarisi.html'),'utf8')){
    console.log('Bayrak Yarisi zaten calisiyor. Bu pencereyi kapatabilirsiniz.\nTikTok LIVE Studio Link: '+url)
    return
   }
  }catch{}
  console.error('8787 portu kullanimda. Bayrak Yarisi baglantisi dogrulanamadi.')
 }else console.error('Yayin sunucusu baslatilamadi:',err.message)
 process.exitCode=1
})
server.listen(8787,'127.0.0.1',()=>console.log('TikTok LIVE Studio Link: '+url+'\nYayin boyunca bu pencereyi acik tutun.'))
