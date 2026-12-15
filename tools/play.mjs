// Complete all six cases via browser input, including recoverable mistakes and timeout.
import {withBrowser} from './browser.mjs'
import assert from 'node:assert/strict'
await withBrowser(async({open,send,resize,evaluate,urls,wait})=>{
 await open('?debug=1')
 const state=()=>evaluate('window.debug.state')
 const key=async key=>{
  for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key})
 }
 async function click(x,y){
  for(const type of ['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})
 }
 const steps=async(k,n)=>{while(n-->0)await key(k)}
 assert.equal((await state()).mode,'title')
 const requests=urls.length
 await key('Enter')
 await click(40,150)
 let s=await state()
 assert(s.errors===1&&s.timer.left<=145)
 await click(654+s.list[0].x,136+s.list[0].y)
 assert.equal((await state()).found.length,1)
 await key('h')
 assert.equal((await state()).hints,2)
 await key('p')
 s=await state()
 assert.equal(s.mode,'paused')
 await wait(150)
 assert.equal((await state()).timer.left,s.timer.left)
 await key('p');await key('m')
 assert.equal(await evaluate('window.debug.muted'),false)
 await steps('ArrowRight',2);await steps('w',2);await key('f')
 assert((await state()).found.includes(4))
 for(const [w,h] of [[1366,768],[1920,1080]]){
  await resize(w,h);await wait(100)
  assert(await evaluate('(()=>{const r=document.querySelector("canvas").getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth+.1&&r.bottom<=innerHeight+.1&&document.body.scrollHeight<=innerHeight})()'))
 }
 await resize(1280,800)
 for(let level=0;level<6;level++){
  s=await state()
  assert.equal(s.level,level)
  if(level===1){
   await evaluate('window.debug.state.timer.left=.08')
   await wait(400)
   assert.equal((await state()).mode,'lost')
   await key('Enter')
   assert.equal((await state()).mode,'play')
  }
  for(const [i,{x,y}] of s.list.entries())if(!s.found.includes(i))await click(x+(i%2?26:654),136+y)
  assert.equal((await state()).mode,'solved')
  console.log('Solved',level+1)
  await key(' ')
 }
 assert.equal((await state()).mode,'summary')
 await key('Escape');await key('ArrowRight');await key('Enter')
 assert.equal((await state()).level,1)
 assert.equal(urls.length,requests)
 console.log('All input checks passed, zero requests during play')
})
