// Capture frozen gameplay directly from the browser compositor.
import {withBrowser} from './browser.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
await withBrowser(async({open,send,evaluate})=>{
 for(const {name,query} of JSON.parse(readFileSync('shots.json'))){
  await open(query)
  await evaluate('new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))')
  for(let quality=82;quality>=42;quality-=2){
   const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality})
   const jpg=Buffer.from(data,'base64')
   if(jpg.length<=240000){
    writeFileSync('screenshots/'+name,jpg)
    console.log(name,quality,jpg.length);break
   }
   assert(quality>42)
  }
 }
})
