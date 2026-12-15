// Nearest eligible target in either painting, with a generous rim.
export function findDifferenceAt(list,x,y){
 return list.findIndex(d=>Math.hypot(d.x-x,d.y-y)<=d.hit)
}
export function panelPoint(x,y){
 for(const [side,left] of [26,654].entries()){
  if(x>=left && x<left+600 && y>=136 && y<692)return {x:x-left,y:y-136,side}
 }
}
