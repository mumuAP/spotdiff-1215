// Gold mountings, progress seals, alarm dial and actionable controls.
import {cases} from './levels.js'
import {clock} from './countdown-timer.js'
import {drawMarkers} from './markers.js'
import {drawHint} from './hints.js'
export const cream='#fff2cf',brass='#f5c46d',night='#0b2329',mint='#86e3c8'
export function backdrop(b){
 b.box(0,0,1280,800,b.grad(0,800,'#153c40','#08191f','#102d30'),null)
 b.glow(640,5,420,'#34716c80')
 for(let i=0;i<66;i++)b.line('M'+i*20+' 0v800','#ffffff05',1)
}
export function button(b,ui,x,y,w,label,id,hot=false,enabled=true){
 const over=enabled&&ui.mouse&&Math.abs(ui.mouse.x-x)<w/2&&Math.abs(ui.mouse.y-y)<26
 const color=enabled?brass:'#8b9c98'
 b.box(x-w/2,y-26,w,52,hot&&enabled?b.grad(y-26,52,cream,brass):over?'#28545a':night,over?cream:color,11,2)
 b.text(label,x,y+1,19,hot&&enabled?night:enabled?cream:color,'Arial')
 if(enabled)ui.buttons.push({x,y,w,id})
}
export function frame(b,x,y,w,h){
 b.box(x-11,y-11,w+22,h+22,b.grad(y,h,cream,'#99542c',brass,'#934526',brass),'#301a22',6,3)
 b.box(x-7,y-7,w+14,h+14,'#8b4629','#eabc65',2,2)
 b.box(x-4,y-4,w+8,h+8,night,'#ffdd89',2,2)
 for(const a of [x-6,x+w+6])for(const z of [y-6,y+h+6])b.star(a,z,8,cream)
}
export function drawHunt(b,s,ui,images){
 const {text,box,ring,at,dot,line,star,c}=b
 const [name,skill]=cases[s.level],t=s.timer,left=s.list.length-s.found.length
 const label=(str,x,y,size,color=cream,align='center')=>text(str,x,y,size,color,'Arial','bold',align)
 const solved=s.mode==='solved'
 if(!solved){
  label('CASE  0'+(s.level+1)+'  /  06     •     '+skill.toUpperCase(),30,29,17,brass,'left')
  text(name,28,73,39,cream,'Georgia','bold','left')
  const age=t.elapsed-s.last
  at(640,48,()=>{
   label(String(left),left>=10?-75:-65,2,left>=10?76:86,cream)
   label('LEFT',40,5,45,brass)
  },1+.18*Math.exp(-10*age)*Math.sin(24*age))
  s.list.forEach((d,i)=>{
   const x=640+(i-(s.list.length-1)/2)*23
   dot(x,104,6,i<s.found.length?mint:'#091a20',i<s.found.length?mint:'#91a6a0',2)
  })
  for(const x of [491,789]){star(x,57,11,brass);line('M'+x+' 17v20 m0 40v20','#bb9759',1.5)}
  const tint=t.left<10?'#ff6a65':t.left<=t.limit*.2?'#ffb456':mint
  ring(915,47,20,tint,3);line('M915 34v14l10 6 M910 20h10',tint,3)
  label(clock(t.left),948,49,42,tint,'left')
  label(t.left<=t.limit*.2?'HURRY!':'TIME LEFT',1250,50,17,t.left<=t.limit*.2?tint:brass,'right')
  box(891,82,360,16,'#061b1e','#55817d',8,1.5)
  box(894,85,Math.max(.1,354*t.left/t.limit),10,tint,null,5)
  for(let j=1;j<12;j++)box(894+j*29.5,85,2,10,'#08242b88',null)
 }else{
  text('Case solved',27,55,45,cream,'Georgia','bold','left')
  label('★'.repeat(s.stars)+'☆'.repeat(3-s.stars),433,55,49,brass)
  label(clock(t.elapsed)+'   •   '+s.peak+'× COMBO   •   '+s.score+' PTS',791,56,21)
  button(b,ui,1152,56,205,'Continue  →','next',true)
 }
 const age=t.elapsed-s.last
 for(const [side,x] of [26,654].entries()){
  const shake=age<.19?3*Math.sin(age*77)*(1-age/.19):0
  at(x+shake,136,()=>{
   frame(b,0,0,600,556)
   c.drawImage(images[side],0,0,600,556)
   drawHint(b,s)
   drawMarkers(b,s,side,images)
   b.path('M217 548 H383 L397 561 L383 574 H217 L203 561Z',night,brass,2)
   star(223,561,6,brass);star(377,561,6,brass)
   label(side?'F O R G E R Y':'O R I G I N A L',300,561,15,cream)
  })
 }
 if(solved){
  label('FLAW LIST',97,750,20,brass)
  s.list.forEach(({label:name},i)=>label('✓ '+name,269+i%6*176,733+Math.floor(i/6)*34,17,mint))
  return
 }
 button(b,ui,87,751,128,'Cases','cases')
 button(b,ui,264,751,190,'Hint  [H]   ×'+s.hints,'hint',true,s.hints>0&&!s.pulse)
 label(s.pulse?'−50 PTS':'SCORE',430,750,16,s.pulse?'#ff9d89':brass)
 label(String(s.score),521,750,34)
 label((s.combo||0)+'× COMBO',691,750,26,mint)
 if(s.combo>0)box(620,771,142*Math.max(0,1-age/7),4,mint,null,2)
 label('Hold Z to zoom',910,750,18)
 button(b,ui,1085,751,118,ui.archive.muted?'Unmute':'Mute  M','mute')
 button(b,ui,1208,751,100,'Ⅱ   P','pause')
 if(t.left<10){
  c.save();c.shadowColor='#ff2238';c.shadowBlur=44
  box(0,0,1280,800,null,'rgba(255,37,60,'+(.5+.35*Math.cos(t.left*6.28))+')',0,21)
  c.restore()
 }
}
