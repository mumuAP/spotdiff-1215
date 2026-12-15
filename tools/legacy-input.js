// Drive each browser handler against a real Canvas using a controlled animation clock.
var simTime=0,scheduled,screenCanvas=document.getElementById('screen')
Array.prototype.findIndex=Array.prototype.findIndex||function(cb){
 for(var i=0;i<this.length;i++)if(cb(this[i],i,this))return i
 return -1
}
Array.prototype.find=Array.prototype.find||function(cb){return this[this.findIndex(cb)]}
Array.prototype.includes=Array.prototype.includes||function(item){return this.indexOf(item)!==-1}
Math.hypot=Math.hypot||function(x,y){return Math.sqrt(x*x+y*y)}
function assertFlow(test,name){if(!test)throw Error(name)}
function step(ms){simTime+=ms;scheduled(simTime)}
function press(k){
 window.onkeydown({key:k,preventDefault:function(){}})
 window.onkeyup({key:k})
 step(16)
}
// Detached MSHTML documents have no viewport. Use the canvas's declared CSS size.
function bounds(el){
 var rect=el.getBoundingClientRect()
 return rect.width?rect:{left:0,top:0,width:parseFloat(el.style.width),height:parseFloat(el.style.height)}
}
function clickAt(x,y){
 var r=bounds(screenCanvas)
 assertFlow(r.width>0,'missing layout')
 screenCanvas.onpointerdown({button:0,clientX:r.left+x*r.width/1280,clientY:r.top+y*r.height/800})
 step(16)
}
runGame({get:function(){return null},has:function(k){return k==='debug'}},drawScene)
function state(){return window.debug.state}
assertFlow(state().mode==='title','title')
press('Enter')
clickAt(40,150)
assertFlow(state().errors===1&&state().timer.left<145,'miss')
clickAt(745,248)
press('h')
assertFlow(state().hints===2&&state().found.length===1,'hint')
press('p')
var remaining=state().timer.left
step(1100)
assertFlow(remaining===state().timer.left,'pause')
press('p')
press('m')
assertFlow(!window.debug.muted,'mute')
press('m')
press('d');press('ArrowRight');press('w');press('ArrowUp');press('f')
assertFlow(state().found.includes(4),'reticle')
for(var level=0;level<6;level++){
 screenCanvas.style.width=(level%2?1228.8:1728)+'px'
 screenCanvas.style.height=(level%2?768:1080)+'px'
 assertFlow(state().level===level,'level '+level)
 if(level===1){
  step(141000)
  assertFlow(state().mode==='lost','timeout')
  press('Enter')
  assertFlow(state().mode==='play'&&state().timer.left>139,'retry')
 }
 for(var j=0;j<state().list.length;j++){
  if(state().found.includes(j))continue
  var point=state().list[j]
  clickAt(point.x+(j%2?26:654),point.y+136)
 }
 assertFlow(state().mode==='solved','solved '+level)
 press(' ')
}
assertFlow(state().mode==='summary','summary')
press('Escape');press('ArrowRight');press('Enter')
assertFlow(state().level===1,'replay')
document.getElementById('result').value='done'
