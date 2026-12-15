// Active play time excludes pauses. Mistakes only reduce the remaining budget.
export function startCountdown(seconds){
 return {limit:seconds,left:seconds,elapsed:0}
}
export function tick(timer,seconds,penalty=false){
 if(!penalty)timer.elapsed+=seconds
 timer.left=Math.max(0,timer.left-seconds)
}
export function clock(seconds){
 const t=Math.ceil(seconds)
 return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
