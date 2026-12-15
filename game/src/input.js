// Map pointer and keyboard input into the fixed inspection desk.
import {panelPoint} from './hit-test.js'
export function bindInput(canvas,ui,state,act){
 const target=(x,y)=>ui.buttons.find(b=>Math.abs(b.x-x)<=b.w/2&&Math.abs(b.y-y)<=(b.h||52)/2)
 function move(e){
  const r=canvas.getBoundingClientRect()
  const x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*800/r.height
  ui.mouse={x,y}
  const s=state(),point=panelPoint(x,y)
  s.pointer=s.mode==='play'?point:null
  const hover=target(x,y)
  if(typeof hover?.id==='number')ui.selected=hover.id
  canvas.style.cursor=hover?'pointer':s.pointer?'none':'default'
  return hover
 }
 canvas.onpointermove=move
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerleave=()=>{state().pointer=null;ui.mouse=null}
 canvas.onpointerdown=e=>{
  const hover=move(e),s=state()
  if(e.button===2){s.right=true;return}
  if(e.button!==0)return
  if(hover)act(hover.id)
  else if(s.pointer)act('inspect',s.pointer)
 }
 window.onpointerup=()=>state().right=false
 const directions={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}
 window.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.key.toLowerCase(),s=state(),dir=directions[k]
  if(k===' '||dir)e.preventDefault()
  if(dir){
   const [dx,dy]=dir
   if(s.mode==='cases'||s.mode==='summary')ui.selected=(ui.selected+dx+dy*3+6)%6
   if(s.mode==='play'){
    const step=e.shiftKey?3:12
    s.focus.x=Math.max(1,Math.min(599,s.focus.x+step*dx))
    s.focus.y=Math.max(1,Math.min(555,s.focus.y+step*dy))
    s.pointer=s.focus
   }
   return
  }
  if(e.repeat)return
  if(k==='z'){s.zoom=true;if(!s.pointer)s.pointer=s.focus}
  if(k==='p')act('pause')
  if(k==='m')act('mute')
  if(k==='escape')act('cases')
  if(k==='h')act('hint')
  if(s.mode==='play'&&(k==='enter'||k==='f')){s.pointer=s.focus;act('inspect',s.focus)}
  else if(k==='enter'||k===' ')act(({cases:ui.selected,summary:ui.selected,title:'start',solved:'next',lost:'retry',paused:'pause'})[s.mode])
 }
 window.onkeyup=e=>{if(e.key.toLowerCase()==='z')state().zoom=false}
 window.onblur=()=>{const s=state();s.zoom=s.right=false;if(s.mode==='play')s.mode='paused'}
}
