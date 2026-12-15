// Wet vermilion seals, flecks, misses and matched inspection lenses.
import {randomStream} from './random.js'
export function drawMarkers(b,s,side,images){
 const {at,ring,oval,line,text,star,c}=b
 const age=s.mode==='solved'?1:s.timer.elapsed-s.last
 if(s.mode==='play'&&s.pointer)drawLoupe(b,s,side,images)
 for(const index of s.found){
  const {x,y,r}=s.list[index]
  const recent=index===s.burst?.index && age<.65
  const radius=Math.max(26,r+5)
  at(x,y,()=>{
   oval(0,1,radius+1,radius-1,null,'#58112c88',12,-.35)
   oval(0,0,radius+1,radius-1,null,'#fffef4',10,-.35)
   oval(0,0,radius+1,radius-1,null,'#ed1434',6,-.35)
   if(recent){
    const rng=randomStream(index+77)
    c.globalAlpha=1-age/.65
    for(let i=0;i<16;i++)at(0,0,()=>star(0,radius+age*(35+rng()*70),rng()*7+3,i%2?'#fff5ae':'#ff3345'),1,i*.393)
    text('+'+s.burst.gain,0,-35-age*40,24,'#fff','Arial')
   }
  },recent?1+.48*Math.exp(-15*age)*Math.cos(age*28):1)
 }
 const m=s.miss,t=s.timer.elapsed-m?.time
 if(t<.9&&m.side===side)at(m.x+Math.sin(50*t)*5,m.y,()=>{
  for(const [color,w] of [['white',14],['#ff1737',9]])line('M-21 -21L21 21 M-21 21L21 -21',color,w)
  b.box(-37,31,74,38,'#bc1732','white',12,3)
  text('−5s',0,50,28,'white','Arial')
 })
 }
function drawLoupe(b,s,side,images){
 const {at,ring,line,c}=b
 const {x,y}=s.pointer
 const zoom=s.zoom||s.right
 at(x,y,()=>{
  const r=zoom?76:23,scale=zoom?2:1.24
  {
   c.save();c.beginPath();c.arc(0,0,r,0,7);c.clip()
   c.drawImage(images[side],-scale*x,-scale*y,600*scale,556*scale);c.restore()
  }
  ring(0,0,r,'#19202b',5);ring(0,0,r,'#fff6c5',2.5)
  line('M-6 0h12 M0 -6v12','#201629',3)
  line('M-6 0h12 M0 -6v12','white',1.5)
 })
}
