// Check the kit's real static responses against the full local game tree.
import {spawn} from 'node:child_process'
import {readFileSync,readdirSync} from 'node:fs'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const server=spawn(process.execPath,['serve.ts'],{windowsHide:true})
try{
 await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Port 8080 unavailable')})])
 const files=readdirSync('game',{recursive:true,withFileTypes:true}).filter(f=>f.isFile())
 for(const f of files){
  const name=(f.parentPath+'/'+f.name).replaceAll('\\','/').slice(5)
  const r=await fetch('http://localhost:8080/'+(name==='index.html'?'':name))
  assert.equal(r.status,200)
  assert(r.headers.get('content-type').includes(name.endsWith('js')?'javascript':'html'))
  assert(readFileSync('game/'+name).equals(Buffer.from(await r.arrayBuffer())))
 }
 console.log('Served',files.length,'files on loopback, MIME and byte comparison passed')
 const html=readFileSync('game/index.html','utf8')
 assert(html.includes('width:min(100vw,160vh);height:auto')&&html.includes('width="1920" height="1200"'))
 for(const [w,h] of [[1366,768],[1920,1080]]){
  const width=Math.min(w,1.6*h),height=width*1200/1920
  assert(width<=w&&height<=h+.01)
  console.log(w,h,'calculated canvas size',width,height)
 }
}finally{server.kill()}
