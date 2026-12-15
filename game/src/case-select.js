// The title exhibit, case catalogue, archive totals and intermissions.
import {button,frame,cream,brass,night,mint} from './hud.js'
import {cases} from './levels.js'
import {differences} from './difference-spec.js'
export function drawCatalogue(b,s,ui,original){
 const {text,box,line,c,star,ring}=b
 const title=s.mode==='title',summary=s.mode==='summary'
 const tag=(str,x,y,size,color=brass)=>text(str,x,y,size,color,'Arial')
 const archive=ui.archive.records
 if(title){
  frame(b,56,94,552,608)
  c.drawImage(original(0),90,0,1010,1112,56,94,552,608)
  const x=928
  tag('T H E   F O R G E R Y   B U R E A U',x,131,17)
  text('Gilt & Guile',x,217,84,cream)
  star(x,297,15,brass);line('M721 297h175 M960 297h175',brass,1)
  tag('Find the differences in either painting.',x,365,23,cream)
  tag('Click or aim with WASD and press F.',x,419,22,cream)
  tag('Hold Z to zoom. H gives a hint.',x,473,22,cream)
  button(b,ui,x,582,330,'Start inspection    ↵','start',true)
  button(b,ui,x,655,330,'Browse cases','cases')
  return
 }
 if(s.mode==='cases'||summary){
  const count=archive.filter(Boolean).length
  const points=archive.reduce((a,r)=>a+(r?.score||0),0)
  const stars=archive.reduce((a,r)=>a+(r?.stars||0),0)
  text(summary?'Collection complete':'Case files',640,66,56,cream)
  tag(count+' / 6  SOLVED      •      '+stars+' / 18  STARS      •      '+points+'  POINTS',640,126,19)
  cases.forEach(([name,skill],i)=>{
   const x=84+i%3*386,y=177+Math.floor(i/3)*274
   frame(b,x,y,340,221)
   c.drawImage(original(i),0,120,1200,535,x,y,340,151)
   box(x,y+151,340,70,night,null)
   text(name,x+15,y+174,23,cream,'Georgia','bold','left')
   tag('★'.repeat(archive[i]?.stars||0),x+289,y+174,21,brass)
   tag(skill.toUpperCase()+'   /   '+differences[i].length+' FLAWS',x+170,y+204,15,mint)
   if(ui.selected===i)box(x-13,y-13,366,247,null,mint,8,5)
   ui.buttons.push({x:x+170,y:y+110,w:340,h:221,id:i})
  })
  tag('Choose a case   •   Arrow keys to browse   •   Enter to play',640,748,19,cream)
  return
 }
 const lost=s.mode==='lost'
 text(lost?'Time ran out':'Inspection paused',640,300,62,cream)
 tag(cases[s.level][0]+'    /    '+(s.list.length-s.found.length)+' LEFT',640,380,25)
 button(b,ui,640,475,284,lost?'Try again   ↵':'Resume   P',lost?'retry':'pause',true)
 button(b,ui,640,550,284,'Cases   Esc','cases')
}
