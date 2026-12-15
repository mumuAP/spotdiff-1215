// Run the actual game loop and input handlers with a deterministic clock and inert canvas.
import assert from 'node:assert/strict'
import {runGame} from '../game/src/game-loop.js'
let now=0,frame,width=1280,height=800
const context=new Proxy({addColorStop(){}},{get:(o,k)=>o[k]??(()=>context)})
const canvas={width:1920,height:1200,style:{},getContext:()=>context,getBoundingClientRect:()=>({left:0,top:0,width,height})}
globalThis.Path2D=class {roundRect(){} ellipse(){}}
globalThis.window={}
globalThis.document={querySelector:()=>canvas}
globalThis.performance={now:()=>now}
globalThis.requestAnimationFrame=f=>frame=f
function tick(dt=16){now+=dt;frame(now)}
const key=key=>{window.onkeydown({key,preventDefault(){}});window.onkeyup({key});tick()}
const click=(x,y)=>{canvas.onpointerdown({clientX:x*width/1280,clientY:y*height/800,button:0});tick()}
runGame(new URLSearchParams('debug=1'),()=>canvas)
const state=()=>window.debug.state
assert.equal(state().mode,'title')
key('Enter');click(40,150)
assert(state().errors===1&&state().timer.left<=145)
click(745,248);key('h')
assert.equal(state().hints,2)
key('p');const t=state().timer.left;tick(1500);assert.equal(state().timer.left,t)
key('p');key('m');assert.equal(window.debug.muted,false)
for(const k of ['d','ArrowRight','w','ArrowUp','f'])key(k)
assert(state().found.includes(4))
for(let i=0;i<6;i++){
 assert.equal(state().level,i)
 if(i===1){tick(141000);assert.equal(state().mode,'lost');key('Enter')}
 width=i%2?1366:1920;height=width*5/8
 for(const [j,d] of state().list.entries())if(!state().found.includes(j))click(d.x+(j%2?26:654),d.y+136)
 assert.equal(state().mode,'solved')
 key(' ')
}
assert.equal(state().mode,'summary')
key('Escape');key('ArrowRight');key('Enter')
assert.equal(state().level,1)
console.log('Full input simulation passed, including timeout, retry, summary and replay')
