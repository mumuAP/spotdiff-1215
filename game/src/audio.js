// Synthesized bell chords, a low thump and a quiet moving string bed.
export function makeAudio(){
 let ctx,bus
 function wake(muted){
  if(!window.AudioContext)return
  if(!ctx){
   ctx=new AudioContext()
   bus=ctx.createGain();bus.connect(ctx.destination)
   for(const freq of [146.83,220,293.66,369.99]){
    const tone=ctx.createOscillator(),volume=ctx.createGain()
    tone.frequency.value=freq;volume.gain.value=.009
    const mod=ctx.createOscillator(),depth=ctx.createGain()
    mod.frequency.value=freq/3000;depth.gain.value=.007
    mod.connect(depth).connect(volume.gain);mod.start()
    tone.connect(volume).connect(bus);tone.start()
   }
  }
  ctx.resume();bus.gain.value=muted?0:1
 }
 function play(event){
  if(!ctx)return
  const notes={found:[587,740,880,1175],wrong:[107,74],tick:[880],hint:[440,659],solved:[587,740,880,1175,1480],lost:[293,220,147]}
  notes[event].forEach((hz,i)=>{
   const t=ctx.currentTime+i*(event==='solved'?.11:.047),duration=event==='tick'?.065:.46
   const osc=ctx.createOscillator(),level=ctx.createGain()
   osc.frequency.value=hz
   if(event==='wrong'){osc.type='triangle';osc.frequency.exponentialRampToValueAtTime(45,t+.17)}
   level.gain.setValueAtTime(.0001,t)
   level.gain.linearRampToValueAtTime(event==='wrong'?.28:.095,t+.009)
   level.gain.exponentialRampToValueAtTime(.0001,t+duration)
   osc.connect(level).connect(bus);osc.start(t);osc.stop(t+duration)
  })
 }
 return {wake,play}
}
