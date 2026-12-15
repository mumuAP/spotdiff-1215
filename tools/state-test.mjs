// Exercise scoring, retries, hints and boundary hits without a graphics dependency.
import assert from 'node:assert/strict'
import {openCase,advance,inspect} from '../game/src/game-state.js'
import {replayShot} from '../game/src/shots.js'
import {panelPoint,findDifferenceAt} from '../game/src/hit-test.js'
import {pulseHintQuadrant} from '../game/src/hints.js'
import {cases} from '../game/src/levels.js'
import {readArchive,saveArchive} from '../game/src/storage.js'
import {randomStream} from '../game/src/random.js'
const a=randomStream(7),b=randomStream(7)
for(let i=0;i<1000;i++)assert.equal(a(),b())
let total=0
for(const level of cases.keys()){
 const s=openCase(level)
 total+=s.list.length
 for(const [i,d] of s.list.entries()){
  assert(d.hit>=Math.max(28,d.r+10))
  for(const other of s.list)if(other!==d)assert(Math.hypot(other.x-d.x,other.y-d.y)>=Math.max(70,d.hit+other.hit))
  assert.equal(findDifferenceAt(s.list,d.x+d.hit,d.y),i)
  for(const offset of [26,654]){
   const point=panelPoint(offset+d.x,136+d.y)
   assert.equal(inspect(s,point),offset===654?undefined:i===s.list.length-1?'solved':'found')
  }
  assert.equal(s.combo,i+1)
  if(s.mode==='play')advance(s,1)
 }
 assert.equal(s.mode,'solved');assert.equal(s.stars,3)
 const t=openCase(level)
 inspect(t,{x:2,y:2})
 assert.equal(t.timer.left,t.timer.limit-5)
 for(let j=0;j<3;j++){
  assert(pulseHintQuadrant(t));assert(!pulseHintQuadrant(t))
  advance(t,4)
 }
 assert(!pulseHintQuadrant(t));assert.equal(t.score,-150)
 advance(t,150)
 assert.equal(t.mode,'lost');assert.equal(openCase(level).hints,3)
}
assert.equal(total,57)
for(const [name,left] of Object.entries({hunt:5,expert:3,solved:0,hint:6})){
 const s=replayShot(name)
 assert.equal(s.list.length-s.found.length,left)
 if(name==='hint')assert(s.pulse&&s.miss)
 if(name==='solved')assert.equal(s.stars,3)
}
Object.defineProperty(globalThis,'localStorage',{get(){throw Error('disabled')}})
assert.deepEqual(readArchive().records,[]);saveArchive({})
console.log('Passed 57 paired hits, timing, hints, scoring, shot states and storage denial')
