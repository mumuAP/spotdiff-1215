// Compile only the drawing modules to the syntax of the installed MSHTML browser.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {replayShot} from '../game/src/shots.js'
import {cases} from '../game/src/levels.js'
import {differences} from '../game/src/difference-spec.js'
const source=n=>readFileSync(n,'utf8')
let id=0
function binding(key,value){
 if(/^\w+$/.test(key))return 'var '+key+'='+value+';'
 const seq=key[0]==='[',tmp='item'+id++
 return 'var '+tmp+'='+value+';'+key.slice(1,-1).split(',').map((name,i)=>{
  const [prop,local]=name.trim().split(':')
  return 'var '+(local||prop)+'='+tmp+(seq?'['+i+']':'.'+prop)+';'
 }).join('')
}
function arrows(s){
 while(s.includes('=>')){
  const at=s.lastIndexOf('=>')
  let args=s.slice(0,at).match(/(\([^()]*\)|\w+)\s*$/)[0]
  let rest=s.slice(at+2).trimStart()
  const head=s.slice(0,at-args.length)+'function'
  args=args.trim()
  if(!args.startsWith('('))args='('+args+')'
  if(rest[0]==='{'){s=head+args+rest;continue}
  let depth=0,i=0,quote=''
  for(;i<rest.length;i++){
   const c=rest[i]
   if(quote){if(c===quote)quote='';continue}
   if(c==="'"||c==='"'){quote=c;continue}
   if(!depth&&',)\n;}'.includes(c))break
   if('([{'.includes(c))depth++
   if(')]}'.includes(c))depth--
  }
  s=head+args+'{return '+rest.slice(0,i)+'}'+rest.slice(i)
 }
 return s
}
function compile(name){
 let s=source('game/src/'+name+'.js').replace(/^import .*$/gm,'').replace(/export /g,'')
 if(name==='hints')s=s.slice(s.indexOf('function drawHint'))
 s=s.replace('for(const z of [y-6,y+h+6])','for(var iz=0,z;iz<2&&(z=iz?y+h+6:y-6,true);iz++)').replace('{x,y,w,id}','{x:x,y:y,w:w,id:id}').replace('{x,y} = specs','{x,y}=specs').replace('grad(0,62,...(i%2?', 'grad.apply(null,[0,62].concat(i%2?').replace("'#ff7951'])),ink","'#ff7951'])),ink").replace('grad(y,h,...colors){','grad(y,h){var colors=Array.prototype.slice.call(arguments,2);').replace('c.fill(path)','path.trace(c);c.fill()').replace('c.stroke(path)','path.trace(c);c.stroke()')
 .replaceAll('?.index',' && s.burst.index').replace('index===s.burst && s.burst.index','s.burst && index===s.burst.index')
 .replace('m?.time','(m?m.time:0)').replace('for(const index of s.found)','for(const index of s.found)')
 .replaceAll('[26,654].entries()','[[0,26],[1,654]]')
 .replace('({label:name},i)=>','(entry,i)=>').replace("'✓ '+name","'✓ '+entry.label")
 .replace(/#([0-9a-f]{8})\b/gi,(_,hex)=>'rgba('+[0,2,4,6].map(i=>parseInt(hex.slice(i,i+2),16)/(i===6?255:1)).join(',')+')')
 .replace(/return \{([\w,]+)\}/g,(_,keys)=>'return {'+keys.split(',').map(k=>k+':'+k).join(',')+'}')
 .replace(/for\(const (\w+|\[[^\]]+\]) of ([^)]+)\)([^{\n]*)/g,(_,key,value,after)=>{
   const list='list'+id++,i='pos'+id++
   const keys=key.replace(/[\[\]]/g,'').split(',')
   const assignments=keys.map((k,n)=>k+'='+list+'['+i+']'+(keys.length===1?'':'['+n+']'))
   return 'for(var '+list+'='+value+','+i+'=0,'+keys+';'+i+'<'+list+'.length&&('+assignments+',true);'+i+'++)'+after
 }).replaceAll('@{','')
 .replace(/const (\{[^\n]+?\}|\[.*?\])=([^\n;]+)/g,(_,key,value)=>binding(key,value))
 .replace(/\b(const|let)\b/g,'var')
 s=arrows(s).replace(/function(\s*\w*)\(([^()]*)\)\s*\{/g,(_,name,args)=>{
  let defaults=''
  const list=args.split(',').map(item=>{
   const [key,value]=item.split('=')
   if(value)defaults+='if('+key+'===undefined)'+key+'='+value+';'
   return key
  })
  return 'function'+name+'('+list.join(',')+'){'+defaults
 })
 try{new Function(s)}catch(e){writeFileSync('out/diagnostic.js',s);throw Error(name+' '+e.message)}
 return s
}
mkdirSync('out',{recursive:true})
const modules=['brush','props','random','difference-applier','scene-bakery','scene-orchid','scene-express','scene-pearl','scene-stars','scene-workshop','scene-renderer','countdown-timer','hints','markers','hud']
const program=source('tools/canvas-compat.js')+'\nvar cases='+JSON.stringify(cases)+',differences='+JSON.stringify(differences)+';\n'+modules.map(compile).join('\n')
const views=JSON.parse(source('shots.json')).map(({query})=>replayShot(new URLSearchParams(query).get('shot')))
for(let level of [2,5])views.push({level,list:differences[level],mode:'play',found:[],timer:{limit:120,left:90,elapsed:30},hints:3,last:0,score:0,combo:0})
for(const [i,state] of views.entries()){
 const draw='var s='+JSON.stringify(state)+',ui={buttons:[],archive:{muted:false}},canvas=document.getElementById("screen"),b=makeBrush(canvas.getContext("2d"));var pair=[drawScene(s.level,false),drawScene(s.level,true)];backdrop(b);drawHunt(b,s,ui,pair);'
 const audit='var pix='+measure.toString()+';document.getElementById("audit").value=JSON.stringify(pix(pair,s.list));'
 const html='<!doctype html><html><head><meta http-equiv="X-UA-Compatible" content="IE=edge"><meta charset="utf-8"></head><body><canvas id="screen" width="1280" height="800"></canvas><input id="result"><input id="audit"><script>window.onerror=function(m,u,l){document.getElementById("result").value=m+" line "+l;return true}</script><script>\n'+program+'\n'+draw+audit+'document.getElementById("result").value="done"</script></body></html>'
 writeFileSync('out/view'+i+'.html','\ufeff'+html)
}
function measure(pair,list){
 var a=pair[0].getContext('2d').getImageData(0,0,1200,1112).data
 var b=pair[1].getContext('2d').getImageData(0,0,1200,1112).data
 var count=list.map(function(){return 0}),spill=0,first=[]
 for(var i=0;i<a.length;i+=4){
  var delta=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]),Math.abs(a[i+3]-b[i+3]))
  if(!delta)continue
  var x=(i/4%1200+.5)/2,y=(Math.floor(i/4800)+.5)/2
  for(var j=0;j<list.length;j++){
   var d=list[j]
   if((x-d.x)*(x-d.x)+(y-d.y)*(y-d.y)<=d.r*d.r)break
  }
  if(j===list.length){if(spill++===0)first=[x,y]}
  else if(delta>=35)count[j]++
 }
 return {pixels:count,spill:spill,first:first}
}
