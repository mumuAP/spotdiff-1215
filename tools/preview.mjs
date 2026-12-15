// Launch only after the starter has successfully bound the loopback port.
import {spawn} from 'node:child_process'
const server=spawn(process.execPath,['serve.ts'],{stdio:['ignore','pipe','inherit'],windowsHide:true})
server.stdout.once('data',async()=>{
 const url='http://localhost:8080/'
 console.log('Gilt & Guile is ready at '+url)
 console.log('Keep this window open while playing. Press Ctrl+C to stop.')
 if(process.argv.includes('--check')){
  try{
   const response=await fetch(url)
   if(!response.ok||!(await response.text()).includes('Gilt &amp; Guile'))throw Error('Failed to load the gallery')
  }finally{server.kill()}
  return
 }
 const browser=spawn('explorer.exe',[url],{windowsHide:true,stdio:'ignore'})
 browser.on('error',()=>console.log('Open '+url+' in Chrome.'))
})
server.on('exit',code=>{if(code)process.exitCode=code})
process.on('SIGINT',()=>server.kill())
