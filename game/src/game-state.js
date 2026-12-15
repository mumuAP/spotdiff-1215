// One independent case, with an archive shared across replays.
import {cases} from './levels.js'
import {differences} from './difference-spec.js'
import {findDifferenceAt} from './hit-test.js'
import {startCountdown,tick} from './countdown-timer.js'
import {rewardFind,rateCase} from './scoring.js'

export function openCase(level){
 return {level,mode:'play',timer:startCountdown(cases[level][2]),list:differences[level],
  found:[],hints:3,score:0,combo:0,peak:0,errors:0,last:-10,pulse:null,focus:{x:300,y:278,side:0}}
}
export function inspect(s,point){
 const index=findDifferenceAt(s.list,point.x,point.y)
 if(s.found.includes(index))return
 if(index===-1){
  s.miss={...point,time:s.timer.elapsed}
  s.errors++;s.combo=0;tick(s.timer,5,true)
  if(!s.timer.left)s.mode='lost'
  return 'wrong'
 }
 s.found.push(index)
 if(s.pulse?.index===index)s.pulse=null
 s.burst={index,gain:rewardFind(s)}
 if(s.found.length===s.list.length){
  s.stars=rateCase(s);s.pulse=null;s.miss=null;s.mode='solved'
  return 'solved'
 }
 return 'found'
}
export function advance(s,dt){
 const previous=Math.ceil(s.timer.left)
 tick(s.timer,dt)
 if(s.timer.elapsed-s.last>=7)s.combo=0
 if(s.timer.elapsed-s.pulse?.start>3.4)s.pulse=null
 if(!s.timer.left){s.mode='lost';return 'lost'}
 if(s.timer.left<10&&previous!==Math.ceil(s.timer.left))return 'tick'
}
