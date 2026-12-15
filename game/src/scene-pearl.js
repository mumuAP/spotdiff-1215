// A bathysphere research deck and its visitors from the reef.
export function paintPearl(b,p,d){
 const {path,line,box,oval,dot,at,text,grad,glow,star,ring,ink,ivory,gold,teal,coral,random}=b
 const {shelf,brass,jar,spray}=p
 box(0,0,600,556,'#193d52',null)
 for(let j=0;j<5;j++)for(let i=0;i<6;i++){
  box(i*104,j*115,104,115,'#285064',ink,9)
  brass(i*104+10,j*115+10,4)
 }
 dot(218,212,216,'#b96540',ink,6);ring(218,212,209,gold,3)
 for(let i=0;i<36;i++)at(218,212,()=>brass(0,198,7),1,i*Math.PI/18)
 dot(218,212,183,grad(29,366,'#63ecda','#0f8fac','#24487b','#231f4f'),ink,5)
 at(218,212,()=>{
   b.c.beginPath();b.c.arc(0,0,181,0,Math.PI*2);b.c.clip()
   for(let j=0;j<9;j++)at(-95+random()*260,-180,()=>box(0,0,random()*28,300,'#fffccc19',null),1,.28)
   for(let j=0;j<90;j++)dot(random()*360-180,random()*360-180,random()*2.2,'#c2f7e498')
   for(let j=0;j<15;j++)spray(-180+j*26,165,1.45)
 })
 function jelly(x,y,s){
  at(x,y,()=>{
   for(let i=-2;i<=2;i++)line('M'+i*5+' 0 q-5 5 0 10 t0 10','#ffb1a6',2)
   path('M-17 1 C-17 -22 17 -22 17 1 Q9 6 0 1 Q-8 6 -17 1','#f58ca8',ivory,1)
   oval(-5,-9,4,2,ivory,null)
  },s)
 }
 jelly(281,99,1.4);jelly(243,69,.52)
 d(1,f=>{if(f)jelly(0,0,.93)})
 function fish(x,y,s,col){
  at(x,y,()=>{
   path('M-10 0 L-25 -12 L-25 12Z',gold)
   oval(0,0,19,11,col);oval(-4,0,3,10,ivory,null)
   dot(10,-2,3,ink)
  },s)
 }
 fish(86,202,.9,gold);fish(109,222,.76,coral)
 d(4,f=>fish(0,0,.78,f?'#9af1da':gold))
 // A curious octopus.
 for(let i=0;i<5;i++)at(245,236,()=>{
  line('M0 0 Q11 54 45 47 C76 41 58 10 48 29',ink,18)
  line('M0 0 Q11 54 45 47 C76 41 58 10 48 29','#eb5260',13)
  for(let j=0;j<4;j++)dot(11+j*10,30+Math.sin(j*.55)*15,2,ivory)
 },1,i*.64-.44)
 oval(245,205,62,55,grad(150,106,'#ffad67','#ff686e','#cc3959'),ink,3)
 for(const x of [218,270]){
  dot(x,210,12,ivory,ink);dot(x+1,211,8,ink);dot(x,207,3,'white')
  oval(x,228,8,3,'#bd354f',null)
 }
 line('M239 219 q5 9 12 0',ink,3)
 for(let j=0;j<7;j++)dot(209+j*8,179+Math.cos(j)*6,3,ivory)
 function bubble(x,y,r){ring(x,y,r,'#8afae4',2);dot(x-r*.3,y-r*.45,r*.21,'#ecfff5')}
 for(let j=0;j<12;j++)bubble(339+Math.cos(j)*18,140+j*13,random()*7+2)
 d(5,f=>{if(!f)bubble(0,0,15)})
 box(18,57,115,51,ink,gold,7);text('DEPTH',43,84,10,gold)
 d(0,f=>text(f?'84':'48',0,0,23,ivory))
 for(let j=0;j<3;j++){
  const x=450+52*j
  line('M'+x+' 0v361',ink,34);line('M'+x+' 0v361','#ad5938',27);line('M'+(x-7)+' 0v361',gold,5)
  for(const y of [35,205,284])box(x-20,y,40,16,'#bc6c38',ink,4)
 }
 brass(381,83,34);dot(381,83,22,teal,ink)
 d(2,f=>at(0,0,()=>path('M-17 -3 H3 V-9 L17 0 L3 9 V3 H-17Z',ivory,null),f?-1:1,0,1))
 box(467,92,92,100,'#103548',ink,12)
 for(let j=0;j<3;j++)for(let i=0;i<2;i++)brass(490+i*39,112+j*27,11)
 d(3,f=>{if(f)glow(0,0,19,'#ffef76');dot(0,0,9,f?'#fff178':'#714040',ink)})
 box(405,254,119,121,teal,ink,14);brass(465,324,48);dot(465,324,38,ivory,ink)
 for(let i=0;i<17;i++)at(465,324,()=>line('M0 -34v5'),1,i*.27-2.15)
 d(6,f=>{line(f?'M-10 12L13 -13':'M10 12L-13 -13',coral,5);brass(0,0,5)})
 shelf(-2,385,605)
 box(0,404,600,153,grad(400,150,'#387077','#152941'),null)
 for(let i=0;i<8;i++)line('M0 '+(412+i*23)+' h600','#0f3246')
 for(let i=0;i<5;i++)jar(150+i*42,435,.98,[teal,gold,coral][i%3])
 function scallop(x,y,s){
  at(x,y,()=>{
   for(let i=-3;i<=3;i++)at(0,10,()=>oval(0,-9,4.5,10,i%2?'#fd9b78':ivory,ink,1),1,i*.32)
  },s)
 }
 scallop(71,419,3.8)
 oval(70,457,54,16,'#d06175');oval(70,453,46,10,ivory)
 for(const x of [40,52,92,104])dot(x,447,8,ivory,ink)
 d(7,f=>{for(const x of f?[0]:[-9,9])dot(x,1,9,ivory,ink)})
 for(let i=0;i<3;i++)scallop(96+i*46,508,1.7)
 d(8,f=>scallop(f?6:-6,0,.84))
 for(let i=0;i<3;i++){
  const x=353+i*73
  box(x-30,374,60,144,'#71c8c899',ink,24)
  box(x-31,378,62,17,'#c7763c',ink,7);line('M'+(x-21)+' 409v72',ivory,3)
  if(i!==1)fish(x,457,.84,coral)
  brass(x,499,9)
 }
 d(9,f=>fish(0,0,f?.36:.64,gold))
 spray(595,548,1.7)
}
