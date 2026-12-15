// Morning under the iron ribs of a conservatory.
export function paintOrchids(b,p,d){
 const {path,line,box,oval,dot,at,text,grad,glow,star,ring,ink,ivory,gold,teal,coral,random}=b
 const {shelf,spray,flower,pot,jar,brass,moth,leaf}=p
 box(0,0,600,556,grad(0,400,'#4ab2bd','#fef0b3','#56975c'),null)
 glow(85,88,125,'#fff8cc')
 d(0,f=>dot(0,0,26,f?'#e3995e':'#fffde3'))
 for(let i=0;i<28;i++)oval(i*24,307,random()*72,random()*135,'#4e997886',null)
 for(let i=0;i<7;i++){
  const x=i*100
  line('M300 -27 L'+x+' 174 v246','#1f5654',10)
  line('M300 -27 L'+x+' 174 v246','#97ba81',3)
  brass(x,174,9)
 }
 line('M0 174H600 M0 258H600',teal,8)
 for(let i=0;i<30;i++){
  const x=random()*610,y=random()*153
  line('M'+x+' '+y+' l-17 25','#fffee44a',3)
 }
 d(1,f=>{if(f)moth(0,0,1,coral)})
 for(const [x,y] of [[419,26],[480,66],[541,39]]){
  line('M'+x+' 0V'+(y+66),ink)
  brass(x,y,31);dot(x,y,25,teal)
  brass(x,y+68,7)
  if(x!==480)star(x,y,18)
 }
 d(2,f=>{if(f)flower(0,0,1.16,ivory);else star(0,0,22)})
 for(let i=0;i<10;i++)spray(i*68,383,1.7)
 line('M252 253 H442',ink,6)
 for(let i=0;i<2;i++){
  const x=292+i*75
  at(x,226,()=>{
   path('M-15 9 L-48 23 L-17 -3 Q-14 -34 14 -22 C40 -9 21 32 -10 20Z',i?gold:coral)
   oval(1,8,18,11,ivory,ink,1)
   line('M-4 19 v8 M5 19 v8')
   if(!i)face()
  })
 }
 function face(){
  path('M16 -14 L27 -6 L13 -5Z',coral)
  dot(8,-11,4,ink);dot(9,-12,1,'white')
  oval(-7,3,14,7,teal,ink,1,-.4)
 }
 d(4,f=>at(0,0,face,f?-1:1,0,1))
 // Hanging vines and orchid spikes.
 for(let i=0;i<7;i++){
  const x=i*22-19,y=212-i*28
  line('M'+x+' 0v'+y,teal,3)
  for(let j=0;j<y;j+=23)if(i<4||j<25||j>90)leaf(x,j,2.4*(j%2?1:-1),.78,j%2?teal:'#6ca545')
 }
 box(0,387,600,169,grad(387,169,'#ab633e','#deb367'),null)
 for(let i=0;i<7;i++)line('M0 '+(404+i*26)+' h600','#855141')
 shelf(0,380,600)
 pot(115,350,1.68,'#1e8986');spray(115,347,1.28)
 line('M111 349 Q160 207 64 201 M122 348 Q151 214 203 199',teal,5)
 for(const [x,y] of [[60,202],[94,226],[163,232],[203,200],[67,279]])flower(x,y,1.45,'#ee7587',5)
 d(3,f=>flower(0,0,1.4,f?ivory:'#e95184',5))
 // Ribbed desert cacti.
 for(const [x,y,s] of [[483,303,1.13],[552,331,.76],[432,355,.66]]){
  at(x,y,()=>{
   box(-26,-60,52,118,'#499660',ink,26)
   for(let i=-1;i<=1;i++)line('M'+(i*14)+' -49 v95','#a6bd58',3)
   for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)star(i*14,j*15-46,4)
   flower(0,-58,.86)
   pot(0,39,1.32)
  },s)
 }
 d(5,f=>{for(let i=0;i<(f?3:1);i++)flower(0,(i-1)*15,.51,ivory)})
 for(let i=0;i<5;i++)jar(191+i*40,416,.88,[gold,teal,coral][i%3])
 box(257,359,86,99,teal,ink,11);box(252,353,96,16,gold,ink,4)
 box(265,379,70,65,ivory,ink,8);text('SEEDS',300,388,13)
 d(6,f=>text(f?'26':'62',0,5,32))
 moth(237,297,1.15);moth(410,178,.6,coral)
 d(7,f=>{if(!f){
  oval(0,11,20,7,'#f5c476');dot(-4,-2,15,'#c56d38',ink)
  line('M-4 -2 q0 -6 6 0 q0 10 -10 7 q-12 -6 -3 -16 M14 9 l5 -18 M17 9 l6 -11')
 }})
 spray(20,569,1.8);spray(379,565,1.9);spray(555,544,2)
 for(let i=0;i<10;i++)flower(338+i*30,532+12*Math.sin(i),.86,i%2?coral:ivory)
 d(8,f=>flower(0,0,f?.5:1.16,coral))
 at(227,513,()=>{
  box(-65,-37,130,74,'#eee0ab',ink,5);box(-58,-31,116,62,null,'#9d6941',3,1)
  line('M0 -35v70','#977643');leaf(-44,20,.5,.85);flower(-27,-10,.55)
  for(let i=0;i<6;i++)box(13,i*8-23,34-i%3*5,2,'#985e49',null)
 },1,-.18)
}
