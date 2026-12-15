// Build twice and independently check this static ES-module game and its JPEG evidence.
import {execFileSync} from 'node:child_process'
import {readFileSync,readdirSync,lstatSync,existsSync} from 'node:fs'
import {relative,resolve,dirname,join} from 'node:path'
import assert from 'node:assert/strict'
import {buildDossier} from '../vendor/makefun-game.ts'
const read=readFileSync
const tree=dir=>readdirSync(dir,{recursive:true}).sort()
const file=p=>lstatSync(p).isFile()
const game=tree('game')
let bytes=0
for(const name of game){
 const p=join('game',name)
 assert(Buffer.byteLength(name)<=1000)
 assert(file(p)||lstatSync(p).isDirectory())
 if(file(p))bytes+=lstatSync(p).size
}
assert(game.length<=993&&bytes<=48*1024**2&&bytes<=150*1024)
assert(file('game/index.html')&&read('game/index.html').length<=1024**2)
console.log('game_files',game.length,bytes)
const seen=new Set()
function check(path){
 if(seen.has(path))return
 seen.add(path)
 const src=read(path,'utf8')
 assert(!/https?:|['"]\/\//i.test(src))
 if(path.endsWith('.js'))execFileSync(process.execPath,['--input-type=module','--check'],{input:src})
 const refs=path.endsWith('.html')?[...src.matchAll(/(?:src|href)=["']([^"']+)["']/g)]:[...src.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)['"]([^'"]+)['"]/g)]
 for(const [,ref] of refs){
  if(ref.startsWith('data:'))continue
  assert(ref.startsWith('./')||ref.startsWith('../'),ref)
  const dest=resolve(dirname(path),ref)
  assert(!relative('game',dest).startsWith('..')&&file(dest))
  check(dest)
 }
}
check(resolve('game/index.html'))
assert.equal(seen.size,game.filter(n=>file(join('game',n))).length)
console.log('references, js_parses',seen.size)
const names=tree('screenshots')
assert(names.length>=3&&names.length<=4)
assert.deepEqual(names,JSON.parse(read('shots.json')).map(s=>s.name))
for(const name of names){
 assert(/^[\w][\w.-]{0,127}$/.test(name)&&file(join('screenshots',name)))
 const jpeg=read(join('screenshots',name))
 assert(jpeg.length<=240000&&jpeg.readUInt16BE(0)===65496&&jpeg.readUInt16BE(jpeg.length-2)===65497)
 let pos=2
 while(![0xc0,0xc2].includes(jpeg[pos+1])){
  assert.equal(jpeg[pos],255)
  pos+=2+jpeg.readUInt16BE(pos+2)
 }
 const h=jpeg.readUInt16BE(pos+5),w=jpeg.readUInt16BE(pos+7)
 assert(Math.max(w,h)<=1280&&Math.min(w,h)>=480)
 console.log('screenshots',name,w,h,jpeg.length)
}
for(const out of ['out-a','out-b']){
 const start=performance.now()
 execFileSync(process.execPath,['main.ts'],{env:{...process.env,MAKEFUN_OUTPUT_DIR:out},timeout:10000})
 console.log(out,Math.round(performance.now()-start),'ms')
 for(const dir of ['game','screenshots']){
  const source=tree(dir)
  assert.deepEqual(source,tree(join(out,dir)))
  for(const name of source)if(file(join(dir,name)))assert(read(join(dir,name)).equals(read(join(out,dir,name))))
 }
 const actual=read(join(out,'dossier.json'))
 const expected=buildDossier(resolve(out),{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000})
 assert(actual.length<=1572864&&actual.equals(Buffer.from(expected)))
 console.log('dossier_matches',actual.length)
}
const all=tree('out-a')
assert.deepEqual(all,tree('out-b'))
assert(all.length<=1000)
let total=0
for(const n of all)if(file(join('out-a',n))){
 const a=read(join('out-a',n))
 assert(a.equals(read(join('out-b',n))))
 total+=a.length
}
assert(total<=64*1024**2)
console.log('Outputs identical',total,'bytes')
