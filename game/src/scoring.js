// Close finds build a streak. Three stars require speed and an unaided search.
export function rewardFind(s){
 s.combo=s.timer.elapsed-s.last<7?s.combo+1:1
 s.peak=Math.max(s.peak,s.combo)
 s.last=s.timer.elapsed
 const gain=100+25*(s.combo-1)
 s.score+=gain
 return gain
}
export function rateCase(s){
 if(s.hints===3 && !s.errors && s.timer.left>=s.timer.limit*.25)return 3
 return s.hints>=1 && s.errors<=3 ? 2 : 1
}
