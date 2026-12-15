// Highlight one quarter of both paintings, never the target itself.
export function pulseHintQuadrant(s){
 if(!s.hints||s.pulse)return false
 const pending=s.list.map((d,i)=>i).filter(i=>!s.found.includes(i))
 const quadrant=d=>(d.x>=300?1:0)+(d.y>=278?2:0)
 const fresh=pending.filter(i=>quadrant(s.list[i])!==s.previousQuadrant)
 const index=fresh.length?fresh[0]:pending[0]
 s.previousQuadrant=quadrant(s.list[index])
 const {x,y}=s.list[index]
 s.pulse={x:x<300?0:300,y:y<278?0:278,start:s.timer.elapsed,index}
 s.hints--;s.score-=50
 return true
}
export function drawHint(b,s){
 if(!s.pulse)return
 const {x,y,start}=s.pulse
 const phase=(1+Math.cos((s.timer.elapsed-start)*6))/2
 b.c.save();b.c.shadowColor='#ffeb59';b.c.shadowBlur=30
 b.box(x+5,y+5,290,268,'rgba(255,226,58,'+(.07+phase*.15)+')','#fff28b',12,4+phase*5)
 b.c.restore()
}
