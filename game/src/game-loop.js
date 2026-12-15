// Route actions through the same case state for mouse, keyboard and archive replays.
import {makeBrush} from './brush.js'
import {openCase,inspect,advance} from './game-state.js'
import {readArchive,saveArchive} from './storage.js'
import {makeAudio} from './audio.js'
import {bindInput} from './input.js'
import {backdrop,drawHunt} from './hud.js'
import {drawCatalogue} from './case-select.js'
import {pulseHintQuadrant} from './hints.js'
import {replayShot} from './shots.js'

export function runGame(query,render){
 const canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
 
 const shot=query.get('shot'),debug=query.has('debug')
 const audio=makeAudio()
 if(shot){canvas.width=1280;canvas.height=800}
 c.scale(canvas.width/1280,canvas.height/800)
 const b=makeBrush(c)
 const archive=shot||debug?{records:[],muted:true}:readArchive()
 const ui={archive,buttons:[],selected:0}
 let s=shot?replayShot(shot):{mode:'title'},previous=performance.now()
 const originals=[]
 function original(level){return originals[level]??=render(level,false)}
 let pair
 function load(){
  canvas.style.cursor='default'
  pair=[original(s.level),render(s.level,true)]
  previous=performance.now()
 }
 function save(){if(!debug&&!shot)saveArchive(archive)}
 function act(id,point){
  if(id===undefined)return
  if(id==='mute'){archive.muted=!archive.muted;save()}
  audio.wake(archive.muted)
  if(id==='cases'){ui.selected=s.level??0;s={mode:'cases'}}
  if(id==='start')id=0
  if(id==='retry')id=s.level
  if(id==='next'){
   if(archive.records.filter(Boolean).length===6){s={mode:'summary'};ui.selected=0}
   else id=s.level<5?s.level+1:Array.from({length:6},(_,i)=>i).find(i=>!archive.records[i])
  }
  if(typeof id==='number'){s=openCase(id);load()}
  if(id==='pause'){
   if(s.mode==='paused')s.mode='play'
   else if(s.mode==='play')s.mode='paused'
   previous=performance.now()
  }
  if(s.mode==='play'){
   if(id==='hint'&&pulseHintQuadrant(s))audio.play('hint')
   if(id==='inspect'){
    const event=inspect(s,point)
    if(s.mode!=='play')canvas.style.cursor='default'
    if(event)audio.play(event)
    if(s.mode==='solved'){
     const old=archive.records[s.level]
     archive.records[s.level]={stars:Math.max(old?.stars||0,s.stars),score:Math.max(old?.score||0,s.score)}
     save()
    }
   }
  }
  draw()
 }
 function draw(){
  ui.buttons=[]
  backdrop(b)
  if(s.mode==='play'||s.mode==='solved')drawHunt(b,s,ui,pair)
  else drawCatalogue(b,s,ui,original)
 }
 function frame(now){
  if(s.mode==='play'){
   const event=advance(s,Math.max(0,(now-previous)/1000))
   if(event)audio.play(event)
  }
  if(s.mode!=='play')canvas.style.cursor='default'
  previous=now;draw();requestAnimationFrame(frame)
 }
 if(shot){load();draw();return}
 bindInput(canvas,ui,()=>s,act)
 if(debug)window.debug={get state(){return s},get muted(){return archive.muted}}
 draw();requestAnimationFrame(frame)
}
