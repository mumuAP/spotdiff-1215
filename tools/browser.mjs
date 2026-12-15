// Isolated local Chrome with native Node WebSocket and the starter server.
import {spawn} from 'node:child_process'
import {mkdirSync,existsSync,mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {resolve} from 'node:path'
const tmpdir=()=>resolve('out')
import {join} from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'
import assert from 'node:assert/strict'

export async function withBrowser(run){
 const chrome=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)
 mkdirSync(tmpdir(),{recursive:true})
 const profile=mkdtempSync(join(tmpdir(),'guile-test-'))
 const serve=spawn(process.execPath,['serve.ts','--port','8080'],{windowsHide:true})
 let proc,ws
 try{
  await new Promise((ok,no)=>{serve.stdout.once('data',ok);serve.once('exit',()=>no(Error('Port 8080 unavailable')))})
  proc=spawn(chrome,['--headless=new','--disable-gpu','--in-process-gpu','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost','--disable-component-update','--disable-background-networking','--no-default-browser-check','--no-first-run','--disable-sync','--disable-extensions','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true})
  proc.stderr.on('data',data=>{if(/FATAL/.test(data)) console.log(String(data).slice(0,240))})
  proc.on('exit',code=>{if(!proc.killed)console.log('Browser exited',code)})
  const file=join(profile,'DevToolsActivePort')
  for(let i=0;i<150&&!existsSync(file);i++)await wait(100)
  if(!existsSync(file))throw Error('Chrome unavailable: '+proc.stderr.read()?.toString().slice(0,240))
  const port=Number(readFileSync(file,'utf8').split('\n')[0])
  const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl)
  await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no})
  let id=0
  const pending=new Map(),errors=[],urls=[]
  ws.onmessage=({data})=>{
   const m=JSON.parse(data),p=m.params
   if(m.id){pending.get(m.id)?.(m);pending.delete(m.id)}
   if(m.method==='Runtime.exceptionThrown')errors.push(p.exceptionDetails.exception?.description||p.exceptionDetails.text)
   if(m.method==='Runtime.consoleAPICalled'&&p.type==='error')errors.push('console error')
   if(m.method==='Network.requestWillBeSent')urls.push(p.request.url)
   if(m.method==='Network.responseReceived'&&p.response.status>=400)errors.push(p.response.url)
  }
  function send(method,params={}){
   return new Promise((ok,no)=>{
    pending.set(++id,m=>m.error?no(Error(m.error.message)):ok(m.result))
    setTimeout(()=>no(Error('CDP timeout: '+method)),12000).unref()
    ws.send(JSON.stringify({id,method,params}))
   })
  }
  async function evaluate(expression){
   const res=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
   if(res.exceptionDetails)throw Error(res.exceptionDetails.exception.description)
   return res.result.value
  }
  async function resize(width,height){
   await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false})
  }
  async function open(query){
   await send('Page.navigate',{url:'http://localhost:8080/'+query})
   for(let j=0;j<150;j++){
    await wait(50)
    assert.deepEqual(errors,[])
    if(await evaluate('location.search==='+JSON.stringify(query)+'&&!!window.ready'))return
   }
   throw Error('Game did not load')
  }
  
  for(const group of ['Page','Network','Runtime'])await send(group+'.enable')
  await resize(1280,800)
  await run({send,evaluate,resize,open,urls,wait})
  assert.deepEqual(errors,[])
  assert(urls.every(u=>u.startsWith('http://localhost:8080/')||u.startsWith('data:')))
  console.log('No console errors or external requests')
 }finally{
  ws?.close();proc?.kill();serve.kill()
  await wait(400)
  if(profile.startsWith(join(tmpdir(),'guile-test-')))try{rmSync(profile,{recursive:true,force:true,maxRetries:5})}catch{console.warn('Profile cleanup pending')}
 }
}
