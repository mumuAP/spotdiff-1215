// The clockmaker's bench, enamel dials and interlocking brass wheels.
export function paintWorkshop(b,p,d){
 const {path,line,box,oval,dot,at,text,grad,glow,star,ring,ink,ivory,gold,teal,coral,random}=b
 const {shelf,brass,books,jar}=p
 box(0,0,600,556,grad(0,556,'#36192a','#943d36','#3a1d32'),null)
 for(let i=0;i<16;i++)box(i*40,0,40,554,'#b8603918',ink,0,1)
 function gear(x,y,r,color=gold){
  at(x,y,()=>{
   for(let i=0;i<16;i++)at(0,0,()=>box(-4,-42,8,12,color,ink,1,1),1,i*Math.PI/8)
   dot(0,0,35,color,ink);ring(0,0,30,'#9b4d31',2)
   for(let i=0;i<8;i++)at(0,0,()=>dot(0,19,6,ink),1,i*Math.PI/4)
   brass(0,0,10)
  },r/42)
 }
 function clock(x,y,r,hands=true){
  at(x,y,()=>{
   brass(0,0,64);dot(0,0,54,ivory,ink)
   for(let i=0;i<60;i++)at(0,0,()=>line('M0 -51 v'+(i%5?3:7),ink,i%5?1:2),1,i*Math.PI/30)
   for(let i=0;i<12;i++)text(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i],Math.sin(i*Math.PI/6)*36,-Math.cos(i*Math.PI/6)*36,10)
   if(hands){line('M0 -31 V0 L-21 10',ink,3);brass(0,0,6)}
  },r/64)
 }
 for(const x of [72,169,533]){
  line('M'+x+' 0v115',ink,6);line('M'+x+' 0v90',gold,2)
 }
 clock(72,82,58,false);clock(169,48,37);clock(533,95,60)
 d(0,f=>{line(f?'M-10 6L0 0 6 -10':'M10 6L0 0 -6 -10',ink,3);brass(0,0,4)})
 d(3,f=>dot(0,0,10,f?'#087e88':coral,ink))
 for(const [x,y,r] of [[174,132,43],[246,13,46],[299,66,51],[400,37,66],[237,120,31],[35,231,41],[562,216,48]])gear(x,y,r)
 d(1,f=>{if(!f)gear(0,0,14)})
 // Pendulum cabinet.
 box(183,152,216,319,'#763437',ink,13,4)
 box(199,186,184,274,teal,gold,16,3)
 for(let i=0;i<3;i++){
  const x=230+i*61
  line('M'+x+' 260v153',gold,5)
  brass(x,390+i%2*23,21+i%2*12)
 }
 clock(291,242,104)
 d(5,f=>{dot(0,0,13,teal,ink);if(f)ring(0,0,7,gold,3);else star(0,0,11,gold)})
 brass(380,137,21)
 d(2,f=>{for(let i=-1;i<=(f?1:0);i++)box(i*8-3,-8,6,16,ink,null,2)})
 clock(137,241,62)
 d(4,f=>{box(-12,-8,24,16,ivory,null);text(f?'IX':'XI',0,0,15)})
 box(414,169,105,228,teal,ink,8)
 for(let j=0;j<5;j++)for(let i=0;i<2;i++){
  const x=445+i*40,y=198+j*36
  box(x-15,y-14,30,28,ink,gold,3)
  if(y!==270||i===0)dot(x,y,10,j%3?gold:'#864348')
 }
 d(6,f=>dot(0,0,10,f?'#ffe8a1':'#763445'))
 for(let i=0;i<5;i++)gear(548+i%2*37,288+i*37,24,i%2?gold:'#e08851')
 shelf(0,303,184);shelf(408,387,192)
 for(const x of [30,76,125,166]){
  brass(x,328,7);line('M'+x+' 328 v23',gold,2)
  if(x!==76)key(x,369,1.5)
 }
 function key(x,y,s){at(x,y,()=>{ring(0,-6,5,gold,3);line('M0 -1v12h5 M0 6h4',gold,3)},s)}
 d(7,f=>{if(f)key(0,0,1)})
 shelf(0,451,600)
 box(0,469,600,90,'#995137',null)
 for(let i=0;i<6;i++)line('M0 '+(470+i*16)+'h600','#743232')
 books(6,449,7,.73)
 d(8,f=>brass(0,0,f?6:13))
 clock(455,438,45);gear(575,467,44)
 d(10,f=>at(0,0,()=>{line('M-10 -9 L8 8 M-9 -1 L-4 -6',gold,4)},f?-1:1,0,1))
 box(131,465,202,91,'#ffdfa3',ink,8)
 for(let i=0;i<4;i++)ring(185,511,12+i*8,teal,1)
 line('M141 511 h89 M185 470v80',teal)
 for(let i=0;i<7;i++)box(239,481+i*9,63-i%3*9,2,teal,null)
 gear(30,509,48);gear(100,502,26)
 for(let i=0;i<6;i++)brass(369+i*23,531-i%3*8,8)
 d(9,f=>brass(f?-5:5,0,8))
 gear(547,544,47)
}
