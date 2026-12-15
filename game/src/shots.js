// Fixed-time examples replay ordinary actions without touching the archive.
import {openCase,inspect,advance} from './game-state.js'
import {pulseHintQuadrant} from './hints.js'
export function replayShot(name){
 const [level,hits,wait]=({
  hunt:[0,[1,3,6,7],51],
  expert:[4,[0,2,3,4,6,8],78],
  solved:[1,[0,1,2,3,4,5,6,7,8],34],
  hint:[3,[0,4,6,8],40]
 })[name]
 const s=openCase(level)
 advance(s,wait)
 for(const i of hits){advance(s,3);inspect(s,s.list[i])}
 if(name==='hint'){
  pulseHintQuadrant(s)
  advance(s,.88)
  inspect(s,{x:342,y:181,side:1})
 }
 if(s.mode==='play')advance(s,name==='hint'?.19:1)
 return s
}
