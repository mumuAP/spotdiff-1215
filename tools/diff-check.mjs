// Count significant pixel deltas per target and reject any spill onto untouched canvas.
import {withBrowser} from './browser.mjs'
import assert from 'node:assert/strict'
await withBrowser(async({open,evaluate})=>{
 await open('?diffcheck=1')
 const report=await evaluate('('+function(){
  return window.audit.map(({list,pair})=>{
   const [a,b]=pair.map(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data)
   const count=list.map(()=>0),outside=[]
   let spill=0
   for(let i=0;i<a.length;i+=4){
    const delta=Math.max(...[0,1,2,3].map(k=>Math.abs(a[i+k]-b[i+k])))
    if(!delta)continue
    const x=(i/4%1200+.5)/2,y=(Math.floor(i/4800)+.5)/2
    const k=list.findIndex(d=>Math.hypot(x-d.x,y-d.y)<=d.r)
    if(k<0){if(!spill++)outside.push(x,y)}
    else if(delta>=35)count[k]++
   }
   return {list,count,spill,outside}
  })
 }+')()')
 for(const [i,r] of report.entries())console.log(i+1,r.count.join(' '),'spill',r.spill,r.outside)
 assert.equal(report.length,6)
 for(const {list,count,spill} of report){
  assert(list.length>=7&&list.length<=11)
  assert.equal(spill,0)
  assert(count.every(n=>n>200))
  for(const a of list){
   assert(a.hit>=Math.max(28,a.r+10))
   assert(Math.min(a.x,a.y,600-a.x,556-a.y)>a.hit)
   for(const b of list)if(a!==b)assert(Math.hypot(a.x-b.x,a.y-b.y)>=Math.max(70,a.hit+b.hit))
  }
 }
})
