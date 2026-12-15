// A velvet sleeper car threading an alpine pass at dusk.
export function paintExpress(b,p,d){
 const {path,line,box,oval,dot,at,text,grad,glow,star,ring,ink,ivory,gold,teal,coral,random}=b
 const {shelf,books,brass,flower}=p
 box(0,0,600,556,'#6a3039',null)
 for(let i=0;i<19;i++)box(i*33,0,33,428,grad(0,350,'#361e33','#994839','#402335'))
 for(let j=0;j<3;j++)shelf(-4,10+j*19,608)
 box(22,70,372,251,ink,gold,37,4)
 box(36,86,345,215,grad(86,203,'#393372','#b069a0','#ffb173','#e77b66'),ink,26)
 for(let i=0;i<68;i++)star(55+random()*300,96+random()*92,random()*4)
 dot(169,162,32,'#fff2b1');glow(169,162,64,'#ffdc8777')
 d(1,f=>{if(!f)path('M-20 10 L0 -19 L19 10Z',ivory,'#633858',1)})
 path('M36 191 L89 157 L157 200 L210 162 L226 182 L244 161 L264 171 L323 134 L381 192 V299 H36Z','#755075')
 path('M36 207 L89 157 L75 197 L100 184 L146 222 L206 168 L176 222 L283 189 L323 134 L313 184 L337 164 L381 192 V285 H36Z','#443c67',null)
 path('M36 245 Q89 203 163 240 T381 213 V302 H36Z','#223459',null)
 function pine(x,y,s){at(x,y,()=>path('M0 -21 L9 -6 H5 L14 5 H8 L17 16 H-17 L-8 5 H-14 L-5 -6 H-9Z','#102843',null),s)}
 for(let i=0;i<25;i++)pine(43+i*14,269+16*Math.cos(i),random()+.5)
 d(4,f=>{if(f)path('M0 -21L14 3H8L16 13H-16L-8 3H-14Z','#35675e',ink,1)})
 for(const x of [195,362])box(x,85,10,215,'#9c573b')
 for(let i=0;i<9;i++)at(55+i*35,265+10*Math.sin(i),()=>{
   box(-10,-10,20,16,'#35425b');path('M-13 -9 L0 -21 L13 -9Z',ink);box(-4,-7,6,6,gold,null)
 })
 box(51,61,76,46,ink,gold,12);text('CAR',73,84,10,gold)
 d(0,f=>text(f?'9':'6',8,1,27,ivory))
 for(let i=0;i<5;i++){
  const x=446+i*32
  at(x,0,()=>path('M0 0 Q6 170 82 202 Q43 237 59 321 L103 321 Q74 248 108 196 Q42 161 42 0Z',grad(0,280,'#c84346','#732338','#ab3444')),1)
 }
 line('M512 184 Q553 205 600 176',gold,10)
 line('M532 194v34',gold,3)
 d(3,f=>at(f?-8:8,0,()=>{path('M0 -14 L11 13 H-11Z',gold);brass(0,-11,6)}))
 glow(410,111,117,'#ff9d5088')
 brass(410,111,35);box(386,75,48,63,gold,ink,12)
 d(2,f=>dot(0,0,20,f?'#824346':'#fff5ba',ink))
 line('M382 81h56 M382 129h56',ink,5)
 // Quilted bench with diamond buttons.
 box(-21,280,647,215,'#174955',ink,42,4)
 for(let i=0;i<10;i++){
   const x=34+i*62
   line('M'+x+' 284 l62 70 -62 70 -62 -70Z','#0d303c',4)
   line('M'+x+' 288 l59 66 -59 65','#407678',2)
   brass(x,354,6)
 }
 at(282,345,()=>{
  box(-64,-60,128,132,'#b33441',ink,19);box(-58,-54,116,120,null,gold,16)
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(i||j!==-1)star(i*33,j*33,13)
 },1,-.15)
 d(5,f=>{if(f)flower(0,0,.9,gold);else star(0,0,17)})
 shelf(-4,405,608)
 box(0,424,600,135,grad(424,130,'#de9051','#693640'),null)
 for(let i=0;i<8;i++)line('M0 '+(426+i*19)+'h600','#6c3434')
 books(350,402,3,.97);books(435,402,5,.94)
 box(408,323,24,80,teal,ink,4)
 d(6,f=>{box(-10,-16,20,32,f?coral:teal,null);star(0,0,11)})
 oval(144,477,86,23,ivory);oval(144,473,71,15,ivory,'#ac6743')
 ring(181,424,26,ink,11);ring(181,424,26,ivory,6)
 path('M80 400 H187 Q183 472 137 470 Q87 474 80 400',ivory)
 oval(133,400,53,12,'#7d3929',ink,3);oval(130,400,37,7,'#ae5226',gold)
 for(let j=0;j<3;j++)line('M'+(115+j*20)+' 378 q-12 -13 0 -24 t0 -24','#fff3ccaf',4)
 flower(131,438,.92,coral)
 d(7,f=>at(0,0,()=>{line('M0 18V-7',ink,7);line('M0 18V-7',ivory,4);oval(0,-10,6,10,ivory)},1,f?.56:-.56))
 box(307,439,262,134,'#9c4b30',ink,16,4)
 box(315,447,246,114,null,gold,12)
 line('M304 469 H570',ink,5)
 for(const x of [339,537]){box(x,439,18,119,ink);brass(x+9,470,9)}
 for(let i=0;i<6;i++)brass(376+i*19,485,4)
 d(8,f=>{if(f){brass(-8,0,5);brass(8,0,5)}})
 box(403,454,62,22,gold,ink,6);text('XXIV',434,466,15)
 at(278,512,()=>{box(-67,-28,134,56,ivory,ink,5);text('Nº  084',-11,1,22);line('M35 -26v52');star(50,0,12,coral)},1,-.2)
}
