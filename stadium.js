const surface=$('canvas'),ctx=surface.getContext('2d'),back=document.createElement('canvas')
back.width=1080;back.height=1920
let c=back.getContext('2d');c.scale(10.8,10.8)
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function glow(x,y,r,color){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');rect(x-r,y-r,r*2,r*2,g)
}
function label(s,x,y,size,color){c.fillStyle=color;c.font='italic 900 '+size+'px Arial';c.textAlign='center';c.fillText(s,x,y)}
const topY=56.2,lane=75/codes.length
rect(0,0,100,178,'#081535')
glow(50,10,70,'#184396')
for(let side of [0,1]){
c.save();if(side){c.translate(100,0);c.scale(-1,1)}
c.translate(4,7);c.rotate(.42);glow(0,0,24,'#5abdff')
for(let j=0;j<3;j++)for(let k=-5;k<=5;k++)rect(1.45*k,j*1.5,1,1,'#f2ffff')
c.fillStyle='#91dfff25';c.beginPath();c.moveTo(-6,4);c.lineTo(58,34);c.lineTo(37,7);c.lineTo(5,1);c.fill();c.restore()
}
for(let i=0;i<2300;i++){
let x=Math.random()*100,y=51.6-Math.pow((x-50)/50,2)*5+Math.random()*5
rect(x,y,.45,.35,['#64b5ff','#ff976c','#415daa','#fff'][i%4])
}
rect(0,54.6,100,78,'#4479ed');rect(0,55,100,77,'#122961')
for(let j=0;j<codes.length;j++){
let y=topY+j*lane
rect(0,y,100,lane-.2,j%2?'#112b59':'#17376c')
for(let x=0;x<100;x+=10)rect(x,y,5,lane-.2,'#fff03a06')
rect(0,y,11,lane-.2,'#061536af')

for(let k=0;k<10;k++)rect(11,y+k*lane/10,.3,.68,'#6999d7')
for(let x=14;x<100;x+=5)rect(x,y+lane/2,2,.28,'#a6ceff44')
rect(0,y+lane-.25,100,.25,'#4e72aa')
}
for(let k=0;k<54;k++)for(let col=0;col<3;col++)rect(90+col*1.39,topY+k*1.389,1.42,1.42,(col+k)%2?'#fff':'#081436')
rect(89.5,topY,.5,75,'#e1ff47');rect(94.2,topY,5.8,75,'#dfff40')
c.save();c.translate(96,93.7);c.rotate(Math.PI/2);label('F İ N İ Ş',0,0,3.6,'#0c1941');c.restore()
rect(0,132,100,.4,'#659aff')
c=ctx
let prev=0
function frame(t){
let dt=Math.min(.1,(t-prev)/1000);prev=t
c.setTransform(1,0,0,1,0,0);c.drawImage(back,0,0);c.scale(10.8,10.8)
for(let rank=0;rank<standings.length;rank++){
const i=standings[rank]
const row=topY+lane*rank
rect(0,row,1,lane-.2,colors[i])
label(codes[i].toUpperCase(),5.7,row+4.95,3.6,'white')
let dest=until&&winner>=0?pos[i]:state.dist[i],moving=pos[i]<dest
pos[i]=Math.min(dest,pos[i]+dt*Math.max(goal*.1,(dest-pos[i])*3))
let x=12.5+64*pos[i]/goal,y=row+lane/2,col=colors[i]
label(Math.floor(pos[i]+.00001)+'/'+goal,5.65,y+3.3,2.35,'#aec8ed')
let grad=c.createLinearGradient(11,0,x+5,0);grad.addColorStop(0,col+'0d');grad.addColorStop(1,col+'85')
rect(11.4,y-3,x-7,6,grad)
for(let k=0;k<5;k++)rect(Math.max(11.5,x-2-(k*7%11)),y-2.7+1.3*k,Math.min(x-11,3+k),.16,col)
glow(x+6,y,10,col+'88')
c.save();c.translate(x,y);c.scale(1,.9);c.rotate(-.055)
c.fillStyle='#0006';c.beginPath();c.ellipse(6,4.6,6.8,.85,0,0,7);c.fill()
rect(-.3,-4.65,.55,9.9,'#dbe9ff')
let im=flags[i]
if(im.naturalWidth)for(let k=0;k<80;k++){
let wave=k*.087-t*(moving?.014:.004)+i
let dy=Math.sin(wave)*.55*k/80
c.drawImage(im,k*im.width/80,0,im.width/80,im.height,k*.165,-4+dy,.21,8)
rect(k*.165,-4+dy,.18,8,'rgba(0,0,30,'+(.1+.1*Math.cos(wave))+')')
}
c.restore()
}
finish(t);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
